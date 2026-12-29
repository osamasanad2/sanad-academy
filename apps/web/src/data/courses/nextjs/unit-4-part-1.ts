import type { CourseLesson } from "@/data/course-types";

// الوحدة الرابعة المتقدمة (تدقيق Full Stack 2026-12-28): طبقات التخزين المؤقت الأربع،
// ومكوّنات التخزين المؤقت في Next.js 16، وتعديلات الإنتاج المرنة.
// Advanced unit 4 (Full Stack audit): the four caching layers, Next.js 16
// Cache Components, and resilient production mutations.
export const nextjsUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "nextjs-caching-layers-router-full-route",
    titleAr:
      "طبقات التخزين المؤقت الأربع: Router Cache وFull Route Cache وتشخيص البيانات القديمة",
    titleEn:
      "The four caching layers: Router Cache, Full Route Cache, and diagnosing stale data",
    summaryAr:
      "خريطة دقيقة لطبقات التخزين المؤقت الأربع في Next.js 15/16 (توحيد الطلبات، وذاكرة البيانات، وذاكرة المسار الكامل، وذاكرة الموجّه في المتصفح)، ومتى تُبطل كل طبقة، وضبط `experimental.staleTimes` والجلب المسبق `prefetch`، ومنهجية تشخيص «لماذا أرى بيانات قديمة؟» طبقةً طبقة بدل التخمين.",
    summaryEn:
      'A precise map of the four Next.js 15/16 caching layers (Request Memoization, Data Cache, Full Route Cache, and the client Router Cache), when each layer is invalidated, how `experimental.staleTimes` and `prefetch` behave, and a layer-by-layer method for diagnosing "why am I seeing stale data?" instead of guessing.',
    duration: "100 دقيقة",
    source: "https://nextjs.org/docs/app/getting-started/caching",
    prerequisitesAr: [
      "إنهاء درس جلب البيانات والتخزين المؤقت (`fetch` و`revalidate` والوسوم) ودرس استراتيجيات التصيير SSG/ISR.",
      "فهم الفرق بين التصيير الساكن والديناميكي ودور `<Suspense>`.",
    ],
    prerequisitesEn: [
      "The data-fetching/caching lesson (fetch, revalidate, tags) and the SSG/ISR rendering lesson.",
      "Static vs dynamic rendering and the role of `<Suspense>`.",
    ],
    objectivesAr: [
      "تسمية طبقات التخزين المؤقت الأربع ومكان كل طبقة (خادم/متصفح) وما تخزّنه بالضبط ومدة حياتها.",
      "التمييز بين ذاكرة البيانات (Data Cache) وذاكرة المسار الكامل (Full Route Cache) ولماذا إبطال الأولى يُبطل الثانية.",
      "شرح ذاكرة الموجّه (Router Cache) في المتصفح وسلوك `staleTimes` الافتراضي في Next.js 15/16 للمسارات الديناميكية والساكنة.",
      "اختيار أداة الإبطال الصحيحة لكل سيناريو: `revalidateTag` أو `revalidatePath` أو `router.refresh()` أو إعادة تحميل كاملة.",
      "تشخيص البيانات القديمة بمنهجية طبقةً طبقة مع حماية البيانات الخاصة من أي طبقة مشتركة.",
    ],
    objectivesEn: [
      "Name the four caching layers, where each lives (server/browser), exactly what it stores, and its lifetime.",
      "Distinguish the Data Cache from the Full Route Cache and why invalidating the first invalidates the second.",
      "Explain the client Router Cache and the Next.js 15/16 default `staleTimes` for dynamic vs static routes.",
      "Pick the right invalidation tool per scenario: `revalidateTag`, `revalidatePath`, `router.refresh()`, or a full reload.",
      "Diagnose stale data layer by layer while keeping private data out of every shared layer.",
    ],
    explanationAr: [
      "أكبر مصدر ارتباك في Next.js ليس التخزين المؤقت نفسه، بل أن كلمة «كاش» تُستخدم لأربع طبقات مختلفة تمامًا، لكلٍّ منها مكان وعمر وطريقة إبطال. عندما يقول مطوّر «أبطلت الكاش وما زلت أرى البيانات القديمة» فهو غالبًا أبطل طبقة بينما البيانات القديمة تعيش في طبقة أخرى. هذا الدرس يرسم الخريطة كاملة: **توحيد الطلبات (Request Memoization)** داخل تصيير واحد على الخادم، و**ذاكرة البيانات (Data Cache)** على الخادم عبر الطلبات، و**ذاكرة المسار الكامل (Full Route Cache)** التي تخزّن HTML وحزمة RSC لمسار ساكن كامل على الخادم، و**ذاكرة الموجّه (Router Cache، وتسميها الوثائق الحالية Client Cache)** داخل ذاكرة المتصفح التي تخزّن حزم RSC للمسارات التي زرتها أو جُلبت مسبقًا.",
      "الطبقتان الخادميتان مترابطتان: ذاكرة المسار الكامل هي نتيجة تصيير اعتمد على بيانات ذاكرة البيانات، فإبطال وسم في ذاكرة البيانات يُبطل المسارات الساكنة التي بُنيت منه. أما ذاكرة الموجّه فهي في متصفح كل مستخدم على حدة؛ لا يصلها إبطال خادمي إلا عندما يتنقّل المستخدم أو يُستدعى `router.refresh()` أو ينجح Server Action يُبطل وسمًا أو مسارًا أو يضبط كوكي. لذلك قد يرى ناشر المحتوى النسخة الجديدة فورًا بينما يرى زائر آخر — فتح الصفحة قبل النشر وتنقّل داخل التطبيق — نسخة أقدم لدقائق، وهذا سلوك مقصود لا خلل.",
      "منذ Next.js 15 تغيّرت الافتراضات نحو «طازج افتراضيًا»: `fetch` غير مخزّن ما لم تطلب، و`staleTimes.dynamic` الافتراضي صفر فلا تُحتفظ صفحات ديناميكية في ذاكرة الموجّه، بينما تُحتفظ المسارات الساكنة والجلب المسبق الكامل مدة أطول (افتراضيًا حتى خمس دقائق). فهم هذه الافتراضات يمنع خطأين متقابلين: رفع `staleTimes` بلا حاجة فيرى المستخدم بيانات قديمة، أو إلغاء كل تخزين خوفًا منه فتخسر سرعة التنقّل التي صُمم الإطار لأجلها.",
    ],
    explanationEn: [
      'The biggest source of Next.js confusion is not caching itself but that the word "cache" names four completely different layers, each with its own location, lifetime, and invalidation path. When a developer says "I invalidated the cache and still see old data", they usually invalidated one layer while the stale copy lives in another. This lesson draws the full map: **Request Memoization** inside a single server render, the **Data Cache** on the server across requests, the **Full Route Cache** storing HTML plus the RSC payload of a whole static route on the server, and the **Router Cache** (called the Client Cache in current docs) in browser memory holding RSC payloads of routes you visited or that were prefetched.',
      "The two server layers are linked: the Full Route Cache is the rendered result of data from the Data Cache, so invalidating a tag in the Data Cache invalidates the static routes built from it. The Router Cache, by contrast, lives in each user's browser; a server invalidation reaches it only when the user navigates, `router.refresh()` runs, or a Server Action succeeds that revalidates a tag/path or sets a cookie. That is why the publisher can see the new version immediately while another visitor — who opened the page before publishing and navigates inside the app — sees an older copy for a few minutes. That is intended behavior, not a bug.",
      'Since Next.js 15 the defaults moved to "fresh by default": `fetch` is uncached unless you opt in, and the default `staleTimes.dynamic` is 0 so dynamic pages are not held in the Router Cache, while static routes and full prefetches are held longer (up to five minutes by default). Knowing these defaults prevents two opposite mistakes: raising `staleTimes` without need so users see stale data, or disabling every cache out of fear and losing the navigation speed the framework was designed for.',
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — صفحة واحدة وأربع طبقات",
          en: "Start here: an easy example first — one page, four layers",
        },
        paragraphs: {
          ar: [
            "قبل الخريطة الكاملة، انظر إلى أبسط صفحة قائمة دورات عامة. اسأل نفسك عند كل سطر: أين يمكن أن تُحفظ نتيجته، ومن يراها؟",
            "الشرح سطرًا سطرًا: (1) الاستيراد يجلب مكوّن الرابط الذي يجلب الصفحة التالية مسبقًا عند ظهوره. (2) الدالة غير متزامنة لأنها تنتظر بيانات. (3) `fetch` مع `revalidate: 300` يعني: خزّن هذه الاستجابة في ذاكرة البيانات على الخادم خمس دقائق. (4) تحويل الاستجابة إلى JSON. (5) عرض الروابط؛ كل رابط ظاهر قد يجلب حزمة RSC لصفحته مسبقًا إلى ذاكرة الموجّه في متصفحك. غيّر الرقم 300 إلى 0 ولاحظ الفرق في عدد طلبات الشبكة عند إعادة التحميل.",
          ],
          en: [
            "Before the full map, look at the simplest public course-list page. At each line ask: where can its result be stored, and who sees it?",
            "Line by line: (1) the import brings the link component that prefetches the next page when it appears. (2) the function is async because it awaits data. (3) `fetch` with `revalidate: 300` means: store this response in the server Data Cache for five minutes. (4) parse the JSON. (5) render the links; each visible link may prefetch its page's RSC payload into your browser's Router Cache. Change 300 to 0 and watch the network requests on reload.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import Link from "next/link";\n\nexport default async function CoursesPage() {\n  const res = await fetch("https://api.example.com/courses", {\n    next: { revalidate: 300, tags: ["courses"] },\n  });\n  const courses = (await res.json()) as { slug: string; title: string }[];\n  return (\n    <ul>\n      {courses.map((c) => (\n        <li key={c.slug}>\n          <Link href={"/courses/" + c.slug}>{c.title}</Link>\n        </li>\n      ))}\n    </ul>\n  );\n}',
          explanation: {
            ar: "البيانات العامة تُخزّن على الخادم بوسم `courses`، والتنقّل بين الصفحات يُسرَّع بذاكرة الموجّه في المتصفح. طبقتان مختلفتان في مثال واحد صغير.",
            en: "Public data is cached on the server under the `courses` tag, and navigation is sped up by the browser Router Cache. Two different layers in one small example.",
          },
          expectedOutput:
            "أول زيارة: طلب شبكة واحد لجلب الدورات. إعادة تحميل خلال 5 دقائق: لا طلب جديد لبيانات الدورات (ذاكرة البيانات). النقر على رابط ظاهر: انتقال شبه فوري (ذاكرة الموجّه).",
        },
      },
      {
        title: {
          ar: "من الداخل: خريطة الطبقات الأربع ومتى تُبطل كلٌّ منها",
          en: "Inside: the four-layer map and when each layer is invalidated",
        },
        paragraphs: {
          ar: [
            "توحيد الطلبات من React: طلبا `GET` متطابقان أثناء تصيير واحد يُدمجان، ويموت التوحيد بنهاية الطلب؛ لا يحتاج إبطالًا أبدًا. ذاكرة البيانات على الخادم: نتائج `fetch` المُفعّلة صراحة، تعيش عبر الطلبات والنشرات حتى تنتهي مدتها أو يُبطل وسمها. ذاكرة المسار الكامل على الخادم: HTML وحزمة RSC لمسار صُيّر ساكنًا وقت البناء أو أول طلب، وتُبطل عند إبطال بياناته أو إعادة النشر. ذاكرة الموجّه في المتصفح: حزم RSC للمسارات المزارة والمجلوبة مسبقًا، تُمسح بإعادة تحميل الصفحة كاملة، وتُحدّث بـ`router.refresh()` وبنجاح Server Action يُبطل وسمًا/مسارًا أو يضبط/يحذف كوكي.",
            "الجلب المسبق (`prefetch`) يملأ ذاكرة الموجّه قبل النقر: في الإنتاج يجلب `<Link>` الظاهر في الشاشة المسار الساكن كاملًا، أما المسار الديناميكي فيجلب حتى أقرب حدّ `<Suspense>`/`loading.tsx` فقط، فيظهر الهيكل فورًا وتتدفق البيانات. تعطيله بـ`prefetch={false}` مبرَّر للروابط نادرة النقر أو المكلفة، لا كافتراضي عام.",
          ],
          en: [
            "Request Memoization is React's: identical `GET` requests during one render are merged, and it dies with the request; it never needs invalidation. The Data Cache is on the server: explicitly opted-in `fetch` results, living across requests and deploys until expiry or tag invalidation. The Full Route Cache is on the server: HTML plus RSC payload of a statically rendered route, invalidated when its data is invalidated or on redeploy. The Router Cache is in the browser: RSC payloads of visited and prefetched routes, cleared by a full page reload and refreshed by `router.refresh()` and by a successful Server Action that revalidates a tag/path or sets/deletes a cookie.",
            "Prefetching fills the Router Cache before the click: in production a visible `<Link>` fully prefetches a static route, while for a dynamic route it prefetches only up to the nearest `<Suspense>`/`loading.tsx` boundary, so the shell appears instantly and data streams in. Disabling it with `prefetch={false}` is justified for rarely clicked or expensive links, not as a blanket default.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي طبقة أبطل؟",
            en: "Decision table: which layer do I invalidate?",
          },
          headers: {
            ar: ["السيناريو", "الطبقة المسؤولة", "الأداة الصحيحة"],
            en: ["Scenario", "Responsible layer", "Right tool"],
          },
          rows: [
            {
              cellsAr: [
                "نُشر درس جديد ويجب أن يظهر في القائمة العامة",
                "ذاكرة البيانات + المسار الكامل",
                '`revalidateTag("courses", "max")` من Webhook أو `updateTag` داخل Server Action',
              ],
              cellsEn: [
                "A new lesson published and must appear in the public list",
                "Data Cache + Full Route Cache",
                '`revalidateTag("courses", "max")` from a webhook, or `updateTag` inside a Server Action',
              ],
            },
            {
              cellsAr: [
                "المستخدم عدّل اسمه ولا يرى التغيير في الصفحة الحالية",
                "ذاكرة الموجّه",
                "Server Action يُبطل الوسم ثم يعيد التصيير، أو `router.refresh()` من العميل",
              ],
              cellsEn: [
                "User edited their name and does not see it on the current page",
                "Router Cache",
                "A Server Action that invalidates the tag and re-renders, or client `router.refresh()`",
              ],
            },
            {
              cellsAr: [
                "بيانات تتغير كل ثوانٍ (أسعار لحظية)",
                "لا طبقة مشتركة",
                '`cache: "no-store"` + تصيير ديناميكي داخل `<Suspense>`',
              ],
              cellsEn: [
                "Data changes every few seconds (live prices)",
                "No shared layer",
                '`cache: "no-store"` + dynamic rendering inside `<Suspense>`',
              ],
            },
            {
              cellsAr: [
                "تنقّل الرجوع/التقديم بطيء رغم ثبات المحتوى",
                "ذاكرة الموجّه",
                "اترك الجلب المسبق مفعّلًا؛ ارفع `staleTimes.static` بحذر إن لزم",
              ],
              cellsEn: [
                "Back/forward navigation is slow although content is stable",
                "Router Cache",
                "Keep prefetch on; raise `staleTimes.static` carefully only if needed",
              ],
            },
            {
              cellsAr: [
                "صفحة خاصة تظهر فيها بيانات مستخدم آخر",
                "تسرب إلى طبقة مشتركة (خلل أمني)",
                "أزل أي `revalidate`/`force-cache` عن بيانات الجلسة فورًا واجعلها ديناميكية",
              ],
              cellsEn: [
                "A private page shows another user's data",
                "Leak into a shared layer (security bug)",
                "Remove any `revalidate`/`force-cache` from session data immediately; make it dynamic",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ضبط `staleTimes` وتشخيص البيانات القديمة طبقةً طبقة",
          en: "Tuning `staleTimes` and diagnosing stale data layer by layer",
        },
        paragraphs: {
          ar: [
            "خيار `experimental.staleTimes` يتحكم في مدة اعتبار ذاكرة الموجّه حزمةَ مسارٍ «طازجة»: `dynamic` للمسارات الديناميكية (افتراضيًا 0 منذ Next.js 15) و`static` للساكنة والمجلوبة مسبقًا كاملة (افتراضيًا 300 ثانية). رفعه مقايضة صريحة: تنقّل أسرع مقابل بيانات أقدم؛ لا ترفعه لمسارات تعرض حالة شخصية أو مالية. لاحظ أن صفرًا لا يلغي إعادة استخدام التخطيطات المشتركة وحدود التحميل أثناء التنقّل.",
            "منهجية التشخيص: (1) إعادة تحميل كاملة — إن اختفت القِدَم فالمتهم ذاكرة الموجّه. (2) نافذة خاصة/متصفح آخر — إن ظهرت النسخة الجديدة فالمشكلة محلية بالمتصفح الأول. (3) إن بقيت قديمة للجميع فالمتهم ذاكرة البيانات/المسار الكامل: تحقق من الوسم المستخدم فعليًا في الجلب مقابل الوسم المُبطَل، ومن أن الإبطال حدث في بيئة الإنتاج نفسها لا محليًا. (4) تحقق من ترويسات `Cache-Control` لأي CDN أمام التطبيق فقد تكون طبقة خامسة خارج Next.js.",
          ],
          en: [
            "`experimental.staleTimes` controls how long the Router Cache treats a route payload as fresh: `dynamic` for dynamic routes (default 0 since Next.js 15) and `static` for static and fully prefetched routes (default 300 seconds). Raising it is an explicit trade: faster navigation for older data; never raise it for routes showing personal or financial state. Note that 0 does not disable reuse of shared layouts and loading boundaries during navigation.",
            "Diagnosis method: (1) full reload — if staleness disappears, the Router Cache is the suspect. (2) private window/another browser — if the new version appears, the problem is local to the first browser. (3) if it stays stale for everyone, suspect the Data/Full Route Cache: verify the tag actually used in the fetch versus the tag invalidated, and that invalidation ran in the production environment, not locally. (4) check `Cache-Control` headers of any CDN in front of the app — it may be a fifth layer outside Next.js.",
          ],
        },
        code: {
          language: "ts",
          snippet:
            '// next.config.ts — ارفع بحذر وبقياس، لا تخمينًا\nimport type { NextConfig } from "next";\n\nconst nextConfig: NextConfig = {\n  experimental: {\n    staleTimes: {\n      dynamic: 30, // مسارات ديناميكية عامة فقط؛ لا حالة شخصية\n      static: 300,\n    },\n  },\n};\n\nexport default nextConfig;',
          explanation: {
            ar: "ثلاثون ثانية للمسارات الديناميكية تعني أن التنقّل ذهابًا وعودة خلالها لا يطلب الخادم. إن كانت الصفحة تعرض رصيدًا أو حالة طلب، اترك القيمة صفرًا.",
            en: "Thirty seconds for dynamic routes means back-and-forth navigation within that window skips the server. If the page shows a balance or order state, leave it at 0.",
          },
          expectedOutput:
            "تنقّل بين صفحتين ديناميكيتين عامتين خلال 30 ثانية: لا طلب RSC جديد في تبويب الشبكة. بعد 30 ثانية: طلب جديد واحد.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: لا بيانات خاصة في أي طبقة مشتركة",
            en: "Security rule: no private data in any shared layer",
          },
          body: {
            ar: "ذاكرة البيانات والمسار الكامل مشتركتان بين كل الزوار، وذاكرة الموجّه مشتركة بين كل من يستخدم المتصفح نفسه. أي استجابة تعتمد على كوكي جلسة أو صلاحية يجب أن تكون ديناميكية غير مخزّنة خادميًا، وألا تُجلب مسبقًا لمستخدم آخر على جهاز مشترك. عند الشك: `no-store` أولًا، ثم قِس الأداء.",
            en: "The Data and Full Route Caches are shared across all visitors, and the Router Cache is shared by everyone using the same browser. Any response depending on a session cookie or permission must be dynamic and uncached on the server, and never prefetched for another user on a shared device. When in doubt: `no-store` first, then measure performance.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إبطال وسم ثم انتظار تحديث فوري في متصفح مفتوح أصلًا",
          en: "Invalidating a tag and expecting an already-open browser to update instantly",
        },
        body: {
          ar: "`revalidateTag` من Webhook يُبطل طبقات الخادم، لكنه لا يدفع تحديثًا إلى متصفحات مفتوحة؛ سيرى الزائر النسخة الجديدة عند التنقّل أو إعادة التحميل أو انتهاء `staleTimes`. إن كان التحديث الفوري مطلبًا (لوحة حية) فأنت تحتاج قناة دفع (SSE/WebSocket) لا إبطال كاش.",
          en: "`revalidateTag` from a webhook invalidates server layers; it does not push updates into open browsers. Visitors see the new version on navigation, reload, or `staleTimes` expiry. If instant updates are a requirement (a live dashboard), you need a push channel (SSE/WebSocket), not cache invalidation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رفع `staleTimes.dynamic` عالميًا لإخفاء بطء الخادم",
          en: "Raising `staleTimes.dynamic` globally to hide a slow server",
        },
        body: {
          ar: "هذا يخفي البطء بجعل كل الصفحات الديناميكية قديمة، بما فيها صفحات الحساب والطلبات. عالِج سبب البطء (استعلام، شلال جلب، غياب فهرس) وارفع القيمة فقط لمسارات عامة محددة بعد قياس.",
          en: "This hides slowness by making every dynamic page stale, including account and order pages. Fix the cause (query, fetch waterfall, missing index) and raise the value only for specific public routes after measuring.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "اعتبار ذاكرة الموجّه آمنة لأنها «في متصفح المستخدم»",
          en: 'Treating the Router Cache as safe because it is "in the user\'s browser"',
        },
        body: {
          ar: "على جهاز مشترك (مكتبة، مقهى) قد يرجع مستخدم ثانٍ بزر الرجوع فيرى حزمة RSC لصفحة خاصة بالمستخدم الأول. بعد تسجيل الخروج استدعِ `router.refresh()` ووجّه لصفحة عامة، ولا تعرض أسرارًا في صفحات قابلة للرجوع إليها.",
          en: "On a shared device (library, café) a second user pressing Back can see the RSC payload of the first user's private page. After logout call `router.refresh()` and navigate to a public page, and never render secrets on pages reachable via Back.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: شخّص ثلاث شكاوى بيانات قديمة",
          en: "Exercise 1: diagnose three stale-data complaints",
        },
        prompt: {
          ar: "لديك ثلاث شكاوى: (أ) محرّر نشر درسًا ولا يظهر في القائمة لأي زائر. (ب) طالب عدّل اسمه في الإعدادات ولا يراه محدّثًا في الترويسة حتى يعيد التحميل. (ج) زائر يرى سعرًا قديمًا في صفحة منتج ساكنة رغم تحديث قاعدة البيانات. حدّد الطبقة والأداة لكل شكوى.",
          en: "Three complaints: (a) an editor published a lesson and it appears in the list for no visitor. (b) a student edited their name in settings and does not see it updated in the header until reload. (c) a visitor sees an old price on a static product page despite a database update. Name the layer and tool for each.",
        },
        requirements: {
          ar: [
            "لكل شكوى: الطبقة المسؤولة، والدليل الذي يؤكدها، والإصلاح.",
            "اذكر ما تتحقق منه قبل تغيير أي إعداد.",
          ],
          en: [
            "For each complaint: the responsible layer, the evidence confirming it, and the fix.",
            "State what you verify before changing any setting.",
          ],
        },
        hint: {
          ar: "اسأل أولًا: هل القِدَم عند الجميع أم عند متصفح واحد؟ وهل يزول بإعادة تحميل كاملة؟",
          en: "Ask first: is the staleness for everyone or one browser? Does a full reload clear it?",
        },
        solution: {
          language: "text",
          code: "(أ) الجميع يرى القديم -> ذاكرة البيانات/المسار الكامل. تحقق أن جلب القائمة موسوم فعلًا وأن Webhook النشر يستدعي revalidateTag بالوسم نفسه في الإنتاج.\n(ب) يزول بإعادة التحميل -> ذاكرة الموجّه. اجعل Server Action التعديل يُبطل وسم المستخدم (updateTag) فيعيد التصيير، أو router.refresh() بعد النجاح.\n(ج) صفحة ساكنة بسعر قديم -> المسار الكامل مبني على بيانات لم تُبطل. وسّم جلب المنتج بوسم لكل منتج وأبطله عند تحديث السعر، أو قصّر revalidate الزمني.",
          explanation: {
            ar: "التمييز بين «عند الجميع» و«عند متصفح واحد» يفصل طبقات الخادم عن ذاكرة الموجّه فورًا.",
            en: 'Distinguishing "for everyone" from "for one browser" separates server layers from the Router Cache immediately.',
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: سياسة تخزين مؤقت لمتجر صغير",
          en: "Exercise 2: a caching policy for a small store",
        },
        prompt: {
          ar: "صمّم سياسة تخزين مؤقت لثلاث صفحات: قائمة منتجات عامة، صفحة منتج بسعر ومخزون، وصفحة «طلباتي» الخاصة. لكل صفحة حدّد: وضع `fetch`، الوسوم، `staleTimes` المناسب، وحدث الإبطال.",
          en: 'Design a caching policy for three pages: a public product list, a product page with price and stock, and a private "my orders" page. For each: fetch mode, tags, suitable `staleTimes`, and the invalidation event.',
        },
        requirements: {
          ar: [
            "لا بيانات خاصة في أي طبقة مشتركة.",
            "المخزون لا يظهر متاحًا بعد نفاده أكثر من دقيقة.",
          ],
          en: [
            "No private data in any shared layer.",
            "Stock must not appear available more than a minute after selling out.",
          ],
        },
        hint: {
          ar: "افصل في صفحة المنتج بين الوصف الثابت والمخزون المتقلب بمكوّنين وحدّي تخزين مختلفين.",
          en: "Split the product page into a stable description and volatile stock with two components and two cache policies.",
        },
        solution: {
          language: "ts",
          code: "// قائمة المنتجات: عامة، revalidate 300 + وسم products، إبطال عند إضافة منتج\n// صفحة المنتج: الوصف revalidate 3600 بوسم product:<id>، والمخزون مكوّن ديناميكي no-store داخل Suspense\n// طلباتي: ديناميكية بالكامل no-store، staleTimes.dynamic يبقى 0، لا جلب مسبق خاص",
          explanation: {
            ar: "فصل الثابت عن المتقلب داخل الصفحة الواحدة أفضل من اختيار وضع واحد للصفحة كلها.",
            en: "Splitting stable from volatile inside one page beats choosing one mode for the whole page.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أربع طبقات: توحيد طلبات (تصيير واحد)، ذاكرة بيانات (خادم)، مسار كامل (خادم، HTML+RSC)، موجّه (متصفح).",
      "إبطال ذاكرة البيانات يُبطل المسارات الساكنة المبنية عليها؛ ذاكرة الموجّه لا تتحدث إلا بتنقّل أو تحديث أو Server Action ناجح.",
      "افتراضيًا منذ Next.js 15: `fetch` غير مخزّن و`staleTimes.dynamic` صفر — طازج افتراضيًا، والتخزين قرار صريح.",
      "شخّص القِدَم بسؤالين: عند الجميع أم متصفح واحد؟ ويزول بإعادة تحميل كاملة أم لا؟",
    ],
    takeawaysEn: [
      "Four layers: Request Memoization (one render), Data Cache (server), Full Route Cache (server, HTML+RSC), Router Cache (browser).",
      "Invalidating the Data Cache invalidates static routes built on it; the Router Cache updates only on navigation, refresh, or a successful Server Action.",
      "Defaults since Next.js 15: `fetch` uncached and `staleTimes.dynamic` 0 — fresh by default, caching is an explicit decision.",
      "Diagnose staleness with two questions: for everyone or one browser? Cleared by a full reload or not?",
    ],
    glossary: [
      {
        term: "Router Cache",
        termAr: "ذاكرة الموجّه",
        definition: {
          ar: "ذاكرة في متصفح المستخدم تخزّن حزم RSC للمسارات المزارة والمجلوبة مسبقًا لتسريع التنقّل والرجوع.",
          en: "In-browser memory holding RSC payloads of visited and prefetched routes to speed navigation and back/forward.",
        },
      },
      {
        term: "Full Route Cache",
        termAr: "ذاكرة المسار الكامل",
        definition: {
          ar: "تخزين خادمي لHTML وحزمة RSC لمسار صُيّر ساكنًا، يُبطل عند إبطال بياناته أو إعادة النشر.",
          en: "Server storage of HTML plus RSC payload for a statically rendered route, invalidated when its data is invalidated or on redeploy.",
        },
      },
      {
        term: "Data Cache",
        termAr: "ذاكرة البيانات",
        definition: {
          ar: "تخزين خادمي لنتائج `fetch` المفعّلة صراحة عبر الطلبات حتى انتهاء المدة أو إبطال الوسم.",
          en: "Server storage of explicitly opted-in `fetch` results across requests until expiry or tag invalidation.",
        },
      },
      {
        term: "staleTimes",
        termAr: "أزمنة القِدَم المسموح",
        definition: {
          ar: "إعداد تجريبي يحدد مدة اعتبار ذاكرة الموجّه حزمة مسار طازجة، للمسارات الديناميكية والساكنة منفصلين.",
          en: "Experimental setting for how long the Router Cache treats a route payload as fresh, separately for dynamic and static routes.",
        },
      },
      {
        term: "Prefetch",
        termAr: "الجلب المسبق",
        definition: {
          ar: "جلب حزمة RSC لمسار رابط ظاهر قبل النقر عليه وملء ذاكرة الموجّه بها.",
          en: "Fetching the RSC payload of a visible link's route before the click, filling the Router Cache.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// خريطة الطبقات في كود: عام موسوم على الخادم، خاص ديناميكي، وتنقّل سريع بالمتصفح
import { Suspense } from "react";
import Link from "next/link";

async function PublicCourses() {
  const res = await fetch("https://api.example.com/courses", {
    next: { revalidate: 300, tags: ["courses"] }, // ذاكرة البيانات + المسار الكامل
  });
  const courses = (await res.json()) as { slug: string; title: string }[];
  return (
    <ul>
      {courses.map((c) => (
        <li key={c.slug}>
          <Link href={"/courses/" + c.slug}>{c.title}</Link> {/* جلب مسبق لذاكرة الموجّه */}
        </li>
      ))}
    </ul>
  );
}

async function MyProgress() {
  const res = await fetch("https://api.example.com/me/progress", {
    cache: "no-store", // خاص: لا طبقة مشتركة أبدًا
  });
  const data = (await res.json()) as { percent: number };
  return <p>تقدمك: {data.percent}%</p>;
}

export default function Page() {
  return (
    <main>
      <PublicCourses />
      <Suspense fallback={<p>جارٍ تحميل تقدمك…</p>}>
        <MyProgress />
      </Suspense>
    </main>
  );
}`,
    quiz: [
      {
        questionAr:
          "نشر محرّر درسًا جديدًا واستدعى Webhook الإبطال بنجاح، لكن زائرًا فتح الموقع قبل النشر وتنقّل داخليًا ما زال يرى القائمة القديمة. ما التفسير الأرجح؟",
        questionEn:
          "An editor published a lesson and the invalidation webhook succeeded, but a visitor who opened the site before publishing and navigates internally still sees the old list. Most likely explanation?",
        optionsAr: [
          "ذاكرة الموجّه في متصفح الزائر تحتفظ بحزمة RSC القديمة حتى تنقّل جديد أو انتهاء staleTimes أو إعادة تحميل",
          "ذاكرة البيانات لا تُبطل بالوسوم أبدًا",
          "توحيد الطلبات يحتفظ بالبيانات عبر الجلسات",
          "الجلب المسبق يعطّل الإبطال الخادمي",
        ],
        optionsEn: [
          "The visitor's Router Cache holds the old RSC payload until a new navigation, staleTimes expiry, or reload",
          "The Data Cache is never invalidated by tags",
          "Request Memoization keeps data across sessions",
          "Prefetching disables server invalidation",
        ],
        answer: 0,
        explanationAr:
          "الإبطال الخادمي لا يدفع تحديثًا لمتصفح مفتوح؛ ذاكرة الموجّه محلية.",
        explanationEn:
          "Server invalidation does not push into an open browser; the Router Cache is local.",
      },
      {
        questionAr:
          "ما الذي تخزّنه ذاكرة المسار الكامل (Full Route Cache) بالضبط؟",
        questionEn: "What exactly does the Full Route Cache store?",
        optionsAr: [
          "نتائج fetch الخام فقط",
          "HTML وحزمة RSC لمسار صُيّر ساكنًا على الخادم",
          "كوكيز الجلسة في المتصفح",
          "حزم RSC في ذاكرة المتصفح",
        ],
        optionsEn: [
          "Only raw fetch results",
          "HTML plus the RSC payload of a statically rendered route on the server",
          "Session cookies in the browser",
          "RSC payloads in browser memory",
        ],
        answer: 1,
        explanationAr:
          "نتائج fetch في ذاكرة البيانات، وحزم المتصفح في ذاكرة الموجّه.",
        explanationEn:
          "Fetch results live in the Data Cache; browser payloads in the Router Cache.",
      },
      {
        questionAr:
          "منذ Next.js 15، ما القيمة الافتراضية لـ`staleTimes.dynamic` وما معناها؟",
        questionEn:
          "Since Next.js 15, what is the default `staleTimes.dynamic` and what does it mean?",
        optionsAr: [
          "30 ثانية: تُحتفظ الصفحات الديناميكية نصف دقيقة",
          "300 ثانية: تُحتفظ خمس دقائق",
          "صفر: لا تُحتفظ الصفحات الديناميكية في ذاكرة الموجّه افتراضيًا",
          "لا نهائي حتى إعادة التحميل",
        ],
        optionsEn: [
          "30 seconds: dynamic pages are held for half a minute",
          "300 seconds: held for five minutes",
          "0: dynamic pages are not held in the Router Cache by default",
          "Infinite until reload",
        ],
        answer: 2,
        explanationAr:
          "الافتراضي طازج؛ الرفع قرار صريح بمقايضة قِدَم مقابل سرعة.",
        explanationEn:
          "Fresh by default; raising it trades staleness for speed explicitly.",
      },
      {
        questionAr:
          "شكوى بيانات قديمة تزول فورًا بإعادة تحميل كاملة للصفحة. أي طبقة تتهم أولًا؟",
        questionEn:
          "A stale-data complaint disappears immediately on a full page reload. Which layer do you suspect first?",
        optionsAr: [
          "ذاكرة البيانات على الخادم",
          "ذاكرة المسار الكامل",
          "توحيد الطلبات",
          "ذاكرة الموجّه في المتصفح",
        ],
        optionsEn: [
          "The server Data Cache",
          "The Full Route Cache",
          "Request Memoization",
          "The browser Router Cache",
        ],
        answer: 3,
        explanationAr:
          "إعادة التحميل الكاملة تمسح ذاكرة الموجّه ولا تمس طبقات الخادم.",
        explanationEn:
          "A full reload clears the Router Cache and does not touch server layers.",
      },
    ],
  },
  {
    slug: "nextjs-cache-components-use-cache",
    titleAr:
      "مكوّنات التخزين المؤقت في Next.js 16: ‏'use cache' وcacheLife وupdateTag",
    titleEn:
      "Next.js 16 Cache Components: 'use cache', cacheLife, cacheTag, and updateTag",
    summaryAr:
      "نموذج التخزين المؤقت الجديد في Next.js 16: تفعيل `cacheComponents: true`، وتوجيه `'use cache'` على الدوال والمكوّنات، وأعمار `cacheLife` ووسوم `cacheTag`، والفرق الحاسم بين `updateTag` و`revalidateTag(tag, profile)`، وقاعدة منع بيانات الطلب داخل نطاق مخزّن، وبناء قشرة ساكنة بثقوب ديناميكية (PPR) بأمان، والهجرة من `fetch` cache و`unstable_cache`.",
    summaryEn:
      "The new Next.js 16 caching model: enabling `cacheComponents: true`, the `'use cache'` directive on functions and components, `cacheLife` lifetimes and `cacheTag` tags, the critical difference between `updateTag` and `revalidateTag(tag, profile)`, the rule banning request data inside a cached scope, building a static shell with dynamic holes (PPR) safely, and migrating from fetch cache and `unstable_cache`.",
    duration: "110 دقائق",
    source: "https://nextjs.org/docs/app/getting-started/cache-components",
    prerequisitesAr: [
      "درس طبقات التخزين المؤقت الأربع ودرس Server Actions والنماذج.",
      "فهم الوسوم وإعادة التحقق عند الطلب من درس جلب البيانات.",
    ],
    prerequisitesEn: [
      "The four caching layers lesson and the Server Actions/forms lesson.",
      "Tags and on-demand revalidation from the data-fetching lesson.",
    ],
    objectivesAr: [
      "تفعيل `cacheComponents: true` وشرح قلب الافتراضي: لا شيء مخزّن حتى تطلبه صراحة.",
      "استخدام `'use cache'` على دالة بيانات ومكوّن، مع `cacheLife` و`cacheTag` في كل نطاق مخزّن.",
      "الاختيار بين `updateTag` (قراءة كتاباتك فورًا) و`revalidateTag(tag, 'max')` (تحديث خلفي) و`revalidatePath`.",
      "تطبيق قاعدة منع `cookies()`/`headers()`/`searchParams` داخل نطاق `'use cache'` وتمرير القيم وسيطًا بدلًا من ذلك.",
      "الهجرة من خيارات `fetch` و`unstable_cache` إلى النموذج الجديد دون تسريب بيانات خاصة إلى كاش مشترك.",
    ],
    objectivesEn: [
      "Enable `cacheComponents: true` and explain the inverted default: nothing is cached until you explicitly ask.",
      "Use `'use cache'` on a data function and a component, with `cacheLife` and `cacheTag` in every cached scope.",
      "Choose between `updateTag` (read-your-own-writes) and `revalidateTag(tag, 'max')` (background refresh) and `revalidatePath`.",
      "Apply the rule banning `cookies()`/`headers()`/`searchParams` inside a `'use cache'` scope, passing values as arguments instead.",
      "Migrate from fetch options and `unstable_cache` to the new model without leaking private data into a shared cache.",
    ],
    explanationAr: [
      "حتى Next.js 15 كان التخزين المؤقت يحدث في أماكن متفرقة: خيارات على `fetch`، و`unstable_cache` للدوال، وإعدادات مسار كاملة. في Next.js 16 قدّم الإطار نموذج **مكوّنات التخزين المؤقت (Cache Components)** الذي يقلب الافتراضي قلبًا كاملًا عند تفعيل `cacheComponents: true` في `next.config.ts`: **لا شيء مخزّن افتراضيًا**، وكل جلب بيانات ديناميكي حتى تضع توجيه `'use cache'` صراحة على دالة أو مكوّن أو ملف. يصبح قرار التخزين ظاهرًا في الكود نفسه بجوار البيانات، لا مخفيًا في خيارات طلب بعيد.",
      "داخل النطاق المخزّن تحدد دالتان من `next/cache` سلوكه: `cacheLife(...)` لعمره (ملفات جاهزة مثل `'minutes'` و`'hours'` و`'days'` و`'max'`، أو كائن `{ stale, revalidate, expire }` بالثواني)، و`cacheTag(...)` لوسوم إبطاله. مفتاح الإدخال يُبنى من معرّف البناء وهوية الدالة ووسائطها القابلة للتسلسل، لذلك دالة `getCourse(slug)` تخزّن إدخالًا مستقلًا لكل `slug`. والقاعدة الصارمة: **لا بيانات طلب داخل نطاق مخزّن** — لا `cookies()` ولا `headers()` ولا `searchParams` — لأن النتيجة مشتركة بين الزوار؛ اقرأ قيمة الطلب خارج النطاق ومرّرها وسيطًا إن كانت جزءًا مشروعًا من المفتاح، أو اترك الجزء الشخصي ديناميكيًا داخل `<Suspense>`.",
      "عند تغيّر البيانات توجد أداتان مختلفتا المعنى لا مترادفتان: `updateTag(tag)` داخل Server Action فقط، تُنهي صلاحية الوسم فورًا فينتظر القارئ التالي البيانات الطازجة ويرى صاحب التعديل تغييره في الاستجابة نفسها (قراءة كتاباتك). و`revalidateTag(tag, profile)` من Server Action أو Route Handler، تضع علامة قِدَم وتخدم النسخة القديمة فورًا بينما تُبنى الجديدة في الخلفية (stale-while-revalidate)؛ في Next.js 16 أصبح وسيط الملف الثاني مطلوبًا عمليًا (`'max'` هو الموصى به للويب هوك) والصيغة أحادية الوسيط مهجورة. بهذا النموذج يتحقق التصيير المسبق الجزئي (PPR) طبيعيًا: قشرة ساكنة من المكوّنات المخزّنة، وثقوب ديناميكية داخل `<Suspense>` تتدفق عند الطلب.",
    ],
    explanationEn: [
      "Through Next.js 15, caching happened in scattered places: options on `fetch`, `unstable_cache` for functions, whole-route settings. Next.js 16 introduced **Cache Components**, which inverts the default completely when you enable `cacheComponents: true` in `next.config.ts`: **nothing is cached by default**, and every data fetch is dynamic until you explicitly place the `'use cache'` directive on a function, component, or file. The caching decision becomes visible in the code next to the data, not hidden in a distant request's options.",
      "Inside a cached scope, two functions from `next/cache` define its behavior: `cacheLife(...)` for its lifetime (built-in profiles such as `'minutes'`, `'hours'`, `'days'`, `'max'`, or an object `{ stale, revalidate, expire }` in seconds), and `cacheTag(...)` for its invalidation tags. The entry key is built from the build ID, the function's identity, and its serializable arguments, so `getCourse(slug)` stores an independent entry per `slug`. The strict rule: **no request data inside a cached scope** — no `cookies()`, `headers()`, or `searchParams` — because the result is shared across visitors; read the request value outside the scope and pass it as an argument if it is a legitimate part of the key, or keep the personal part dynamic inside `<Suspense>`.",
      "When data changes there are two tools with different meanings, not synonyms: `updateTag(tag)`, inside a Server Action only, expires the tag immediately so the next reader waits for fresh data and the person who made the change sees it in the same response (read-your-own-writes). `revalidateTag(tag, profile)`, from a Server Action or Route Handler, marks entries stale and serves the old copy instantly while the new one builds in the background (stale-while-revalidate); in Next.js 16 the second profile argument is required in practice (`'max'` is recommended for webhooks) and the one-argument form is deprecated. With this model Partial Prerendering (PPR) falls out naturally: a static shell of cached components, with dynamic holes inside `<Suspense>` streaming at request time.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دالة بيانات واحدة مخزّنة",
          en: "Start here: an easy example first — one cached data function",
        },
        paragraphs: {
          ar: [
            "أصغر مثال كامل: قائمة دورات عامة تُجلب من قاعدة البيانات وتُخزّن ساعة. فعّل أولًا `cacheComponents: true` في `next.config.ts`، ثم اقرأ الدالة سطرًا سطرًا.",
            "الشرح سطرًا سطرًا: (1) الاستيراد يجلب أداتي العمر والوسم من `next/cache`. (2) الدالة غير متزامنة — شرط لكل نطاق `'use cache'`. (3) التوجيه أول سطر داخل الدالة يعلن أن نتيجتها قابلة للتخزين المشترك. (4) `cacheLife('hours')` يعني عمرًا بملف «ساعات»: تُخدم النسخة وتُجدّد في الخلفية بعد ساعة تقريبًا. (5) `cacheTag('courses')` يسمّي الإدخال ليمكن إبطاله عند نشر دورة. (6) الاستعلام الفعلي لا يعمل إلا عند غياب إدخال صالح. غيّر `'hours'` إلى `'minutes'` وراقب متى يتكرر الاستعلام في سجلات الخادم.",
          ],
          en: [
            "The smallest complete example: a public course list fetched from the database and cached for an hour. First enable `cacheComponents: true` in `next.config.ts`, then read the function line by line.",
            "Line by line: (1) the import brings the lifetime and tag helpers from `next/cache`. (2) the function is async — required for every `'use cache'` scope. (3) the directive as the first line declares its result shareable-cacheable. (4) `cacheLife('hours')` sets an hours-profile lifetime: serve the copy, refresh in the background after about an hour. (5) `cacheTag('courses')` names the entry so publishing a course can invalidate it. (6) the actual query runs only when no valid entry exists. Change `'hours'` to `'minutes'` and watch when the query repeats in server logs.",
          ],
        },
        code: {
          language: "ts",
          snippet:
            'import { cacheLife, cacheTag } from "next/cache";\nimport { db } from "@/lib/db"; // وحدة خادمية فقط\n\nexport async function getPublicCourses() {\n  "use cache";\n  cacheLife("hours");\n  cacheTag("courses");\n  return db.course.findMany({ where: { published: true } });\n}',
          explanation: {
            ar: "ثلاثة أسطر تعلن النية كاملة: مخزّن، لعمر ساعات، وبوسم courses. قارن ذلك بخيارات fetch المتفرقة في النموذج السابق.",
            en: "Three lines declare the whole intent: cached, hours lifetime, `courses` tag. Compare that with scattered fetch options in the previous model.",
          },
          expectedOutput:
            "أول طلب: استعلام قاعدة بيانات واحد. طلبات لاحقة خلال العمر: لا استعلام. بعد إبطال وسم courses: استعلام واحد جديد ثم تخزين من جديد.",
        },
      },
      {
        title: {
          ar: "من الداخل: المفتاح، وملفات العمر، وقاعدة منع بيانات الطلب",
          en: "Inside: the key, lifetime profiles, and the request-data ban",
        },
        paragraphs: {
          ar: [
            "مفتاح الإدخال = معرّف البناء + هوية الدالة + الوسائط المسلسلة + القيم الملتقطة من النطاق المحيط. لذلك تمرير `userId` وسيطًا يصنع إدخالًا لكل مستخدم — مشروع فقط إن كانت البيانات قابلة للمشاركة الآمنة بهذا المفتاح ولا تحتوي أسرارًا، وغالبًا الأصح إبقاء بيانات المستخدم ديناميكية. الوسائط يجب أن تكون قابلة للتسلسل؛ تمرير دالة أو كائن اتصال يكسر التخزين.",
            "ملفات `cacheLife` الجاهزة تصاعدية: `'seconds'` و`'minutes'` و`'hours'` و`'days'` و`'weeks'` و`'max'`، ولكل ملف ثلاث قيم: `stale` (مدة الخدمة من العميل دون تحقق) و`revalidate` (متى يُجدّد في الخلفية) و`expire` (متى يجب الانتظار لنسخة جديدة). دون `cacheLife` يطبق ملف افتراضي (نحو 5 دقائق قِدَم و15 دقيقة تجديد) — صرّح بالعمر دائمًا حتى يقرأ المراجع النية. الأعمار القصيرة جدًا (ثوانٍ) قد تُخرج الإدخال من التصيير المسبق فيُحل عند الطلب كثقب ديناميكي.",
            "قاعدة منع بيانات الطلب ليست أسلوبًا بل حماية: لو قرأت `cookies()` داخل نطاق مخزّن لصارت نتيجة مستخدم واحد مخزّنة للجميع. النمط الصحيح: اقرأ الجلسة في مكوّن ديناميكي خارج النطاق، واجلب المحتوى العام المخزّن منفصلًا، وادمجهما في الواجهة. و`draftMode()` استثناء مقصود: عند تفعيله تتجاوز الطلبات الكاش ليرى المحرّر المسودة، دون كتابة المسودة في الكاش المشترك.",
          ],
          en: [
            "The entry key = build ID + function identity + serialized arguments + values captured from the enclosing scope. Passing `userId` as an argument therefore creates an entry per user — legitimate only if the data is safely shareable under that key and contains no secrets; usually keeping user data dynamic is correct. Arguments must be serializable; passing a function or a connection object breaks caching.",
            "Built-in `cacheLife` profiles ascend: `'seconds'`, `'minutes'`, `'hours'`, `'days'`, `'weeks'`, `'max'`, each with three values: `stale` (serve from client without checking), `revalidate` (when to refresh in the background), and `expire` (when a request must wait for a fresh copy). Without `cacheLife` a default profile applies (about 5 minutes stale, 15 minutes revalidate) — always declare the lifetime so reviewers can read the intent. Very short lifetimes (seconds) can exclude an entry from prerendering so it resolves at request time like a dynamic hole.",
            "The request-data ban is protection, not style: reading `cookies()` inside a cached scope would store one user's result for everyone. The correct pattern: read the session in a dynamic component outside the scope, fetch the cached public content separately, and compose them in the UI. `draftMode()` is a deliberate exception: when enabled, requests bypass the cache so an editor sees the draft, without writing the draft into the shared cache.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: updateTag أم revalidateTag أم revalidatePath؟",
            en: "Decision table: updateTag, revalidateTag, or revalidatePath?",
          },
          headers: {
            ar: ["السيناريو", "الأداة", "ما يراه القارئ التالي"],
            en: ["Scenario", "Tool", "What the next reader sees"],
          },
          rows: [
            {
              cellsAr: [
                "مستخدم عدّل ملفه داخل Server Action ويجب أن يرى تغييره فورًا",
                '`updateTag("user:<id>")`',
                "ينتظر لحظة ويرى البيانات الطازجة في الاستجابة نفسها",
              ],
              cellsEn: [
                "User edited their profile in a Server Action and must see it now",
                '`updateTag("user:<id>")`',
                "Waits briefly and sees fresh data in the same response",
              ],
            },
            {
              cellsAr: [
                "Webhook من نظام محتوى نشر مقالًا؛ تأخير ثوانٍ مقبول",
                '`revalidateTag("posts", "max")`',
                "يرى النسخة القديمة فورًا بينما تُبنى الجديدة في الخلفية",
              ],
              cellsEn: [
                "A CMS webhook published an article; seconds of delay are fine",
                '`revalidateTag("posts", "max")`',
                "Sees the old copy instantly while the new one builds in the background",
              ],
            },
            {
              cellsAr: [
                "Webhook يجب أن تختفي معه النسخة القديمة فورًا (تصحيح قانوني)",
                "`revalidateTag(tag, { expire: 0 })`",
                "ينتظر النسخة الطازجة؛ لا تُخدم القديمة",
              ],
              cellsEn: [
                "A webhook where the old copy must vanish at once (legal correction)",
                "`revalidateTag(tag, { expire: 0 })`",
                "Waits for the fresh copy; the old one is not served",
              ],
            },
            {
              cellsAr: [
                "بيانات بلا وسوم أصلًا وتحتاج تحديث مسار كامل",
                '`revalidatePath("/courses")`',
                "يُعاد تصيير المسار عند الطلب التالي",
              ],
              cellsEn: [
                "Untagged data needing a whole route refreshed",
                '`revalidatePath("/courses")`',
                "The route re-renders on the next request",
              ],
            },
            {
              cellsAr: [
                "بيانات ديناميكية غير مخزّنة تحتاج تحديث واجهة العميل فقط",
                "`refresh()` داخل Server Action أو `router.refresh()`",
                "تُجلب الحزمة الديناميكية من جديد دون مساس بالكاش",
              ],
              cellsEn: [
                "Uncached dynamic data needing only the client UI refreshed",
                "`refresh()` in a Server Action or `router.refresh()`",
                "The dynamic payload is refetched without touching the cache",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "القشرة الساكنة والثقوب الديناميكية، والهجرة من النموذج السابق",
          en: "Static shell with dynamic holes, and migrating from the previous model",
        },
        paragraphs: {
          ar: [
            "مع مكوّنات التخزين المؤقت تُصيَّر الصفحة قشرةً ساكنة وقت البناء من كل ما هو مخزّن أو ساكن، ويجب أن يجلس كل جزء ديناميكي (جلسة، `searchParams`، جلب غير مخزّن) داخل حدّ `<Suspense>` وإلا حذّرك التطوير من مسار حاجب (blocking route). النتيجة هي PPR عمليًا: هيكل فوري من الكاش وثقوب تتدفق. تذكّر أن إعداد `experimental.ppr` القديم لم يعد الطريق؛ الطريق هو `cacheComponents: true` (ومعه غالبًا `partialPrefetching`).",
            "الهجرة: `fetch` بخيارات `next: { revalidate, tags }` يصبح دالة `'use cache'` مع `cacheLife` و`cacheTag`؛ و`unstable_cache(fn, keyParts, { revalidate, tags })` يصبح الدالة نفسها بتوجيه `'use cache'` ووسائطها جزء من المفتاح تلقائيًا؛ واستدعاء `revalidateTag(tag)` أحادي الوسيط في كود Next.js 15 يصبح إما `updateTag(tag)` داخل Server Action لقراءة كتاباتك، أو `revalidateTag(tag, 'max')` للتحديث الخلفي — لا تستبدل آليًا بـ`'max'` في كل مكان لأن ذلك يحوّل إبطالًا فوريًا إلى خدمة نسخة قديمة مرة إضافية.",
          ],
          en: [
            "With Cache Components the page prerenders a static shell at build time from everything cached or static, and every dynamic part (session, `searchParams`, uncached fetch) must sit inside a `<Suspense>` boundary or development warns about a blocking route. The result is PPR in practice: an instant shell from cache with streaming holes. Remember the old `experimental.ppr` flag is no longer the path; the path is `cacheComponents: true` (usually with `partialPrefetching`).",
            "Migration: a `fetch` with `next: { revalidate, tags }` becomes a `'use cache'` function with `cacheLife` and `cacheTag`; `unstable_cache(fn, keyParts, { revalidate, tags })` becomes the function itself with the `'use cache'` directive and its arguments automatically part of the key; and a one-argument `revalidateTag(tag)` call from Next.js 15 code becomes either `updateTag(tag)` inside a Server Action for read-your-own-writes, or `revalidateTag(tag, 'max')` for background refresh — do not mechanically replace with `'max'` everywhere, because that turns immediate expiry into serving the old copy once more.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { Suspense } from "react";\nimport { cacheLife, cacheTag, updateTag } from "next/cache";\n\nasync function CourseHeader({ slug }: { slug: string }) {\n  "use cache"; // مكوّن مخزّن: جزء من القشرة الساكنة\n  cacheLife("days");\n  cacheTag("course:" + slug);\n  const course = await getCourseBySlug(slug); // بيانات عامة فقط\n  return <h1>{course.title}</h1>;\n}\n\nasync function MyEnrollment({ slug }: { slug: string }) {\n  const session = await verifySession(); // ديناميكي: خارج أي نطاق مخزّن\n  const enrolled = await isEnrolled(session.userId, slug);\n  return <p>{enrolled ? "أنت مسجّل" : "سجّل الآن"}</p>;\n}\n\nexport default async function Page({ params }: { params: Promise<{ slug: string }> }) {\n  const { slug } = await params;\n  return (\n    <main>\n      <CourseHeader slug={slug} />\n      <Suspense fallback={<p>جارٍ التحقق من تسجيلك…</p>}>\n        <MyEnrollment slug={slug} />\n      </Suspense>\n    </main>\n  );\n}',
          explanation: {
            ar: "العنوان العام مخزّن بوسم لكل دورة، وحالة التسجيل الشخصية ثقب ديناميكي داخل Suspense. لا جلسة داخل النطاق المخزّن أبدًا.",
            en: "The public header is cached with a per-course tag; personal enrollment state is a dynamic hole inside Suspense. No session inside the cached scope, ever.",
          },
          expectedOutput:
            "أول زيارة: قشرة فورية ثم تتدفق حالة التسجيل. زيارات لاحقة: العنوان من الكاش دون استعلام، وحالة التسجيل طازجة لكل مستخدم.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: الوسم والمفتاح جزء من حدود الثقة",
            en: "Security rule: the tag and key are part of the trust boundary",
          },
          body: {
            ar: "لا تضع معرّفات حساسة أو رموزًا في الوسوم أو الوسائط المخزّنة، ولا تخزّن نتيجة تعتمد على صلاحية دون أن تكون الصلاحية جزءًا صريحًا وآمنًا من المفتاح. عند الشك في بيانات شخصية: اتركها ديناميكية؛ سرعة الكاش لا تبرر تسريبًا واحدًا.",
            en: "Never put sensitive identifiers or tokens in tags or cached arguments, and never cache a permission-dependent result unless the permission is an explicit, safe part of the key. When personal data is in doubt: keep it dynamic; cache speed never justifies one leak.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استدعاء `updateTag` داخل Route Handler",
          en: "Calling `updateTag` inside a Route Handler",
        },
        body: {
          ar: "`updateTag` يعمل داخل Server Actions فقط ويرمي خطأ في غيرها. في Webhook داخل Route Handler استخدم `revalidateTag(tag, 'max')` للتحديث الخلفي أو `revalidateTag(tag, { expire: 0 })` للإنهاء الفوري.",
          en: "`updateTag` works only inside Server Actions and throws elsewhere. In a webhook Route Handler use `revalidateTag(tag, 'max')` for background refresh or `revalidateTag(tag, { expire: 0 })` for immediate expiry.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان `cacheLife` والاعتماد على الملف الافتراضي الصامت",
          en: "Forgetting `cacheLife` and relying on the silent default profile",
        },
        body: {
          ar: "دون `cacheLife` يطبق عمر افتراضي لا يظهر في الكود، فيراجع الفريق النية خطأ. صرّح بالعمر والوسم في كل نطاق `'use cache'` حتى يكون القرار مقروءًا وقابلًا للمراجعة.",
          en: "Without `cacheLife` a default lifetime applies invisibly, so reviewers misread the intent. Declare lifetime and tag in every `'use cache'` scope so the decision is readable and reviewable.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "قراءة الجلسة داخل `'use cache'` لتسريع لوحة شخصية",
          en: "Reading the session inside `'use cache'` to speed a personal dashboard",
        },
        body: {
          ar: "النتيجة المخزّنة مشتركة؛ أول مستخدم يملأ الإدخال والباقون يرون بياناته. افصل العام المخزّن عن الشخصي الديناميكي داخل `<Suspense>`، ولا تمرّر أسرار الجلسة وسائطَ للمفتاح.",
          en: "The cached result is shared; the first user fills the entry and everyone else sees their data. Split cached public content from dynamic personal content inside `<Suspense>`, and never pass session secrets as key arguments.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: هاجر دالة `unstable_cache` إلى `'use cache'`",
          en: "Exercise 1: migrate an `unstable_cache` function to `'use cache'`",
        },
        prompt: {
          ar: "لديك `getLesson` ملفوفة بـ`unstable_cache` بمفتاح `['lesson', slug]` و`revalidate: 3600` ووسم `lesson:<slug>`. أعد كتابتها بالنموذج الجديد، واكتب Server Action لنشر الدرس يرى فيه المحرّر تغييره فورًا، وWebhook خارجي يحدّث في الخلفية.",
          en: "You have `getLesson` wrapped in `unstable_cache` with key `['lesson', slug]`, `revalidate: 3600`, and tag `lesson:<slug>`. Rewrite it in the new model, plus a publish Server Action where the editor sees the change immediately, and an external webhook that refreshes in the background.",
        },
        requirements: {
          ar: [
            "`cacheLife` و`cacheTag` صريحان في النطاق المخزّن.",
            "`updateTag` في الإجراء و`revalidateTag(tag, 'max')` في الويب هوك، مع تعليل الفرق.",
          ],
          en: [
            "Explicit `cacheLife` and `cacheTag` in the cached scope.",
            "`updateTag` in the action and `revalidateTag(tag, 'max')` in the webhook, with the difference justified.",
          ],
        },
        hint: {
          ar: "وسيط `slug` يصبح جزءًا من المفتاح تلقائيًا؛ لا حاجة لقائمة مفاتيح يدوية.",
          en: "The `slug` argument becomes part of the key automatically; no manual key list needed.",
        },
        solution: {
          language: "ts",
          code: 'import { cacheLife, cacheTag, revalidateTag, updateTag } from "next/cache";\n\nexport async function getLesson(slug: string) {\n  "use cache";\n  cacheLife("hours");\n  cacheTag("lesson:" + slug);\n  return db.lesson.findUnique({ where: { slug } });\n}\n\n// ملف إجراءات منفصل يبدأ بـ"use server"; في أوله — المحرّر يرى تغييره فورًا\nexport async function publishLesson(slug: string) {\n  await requireEditor();\n  await db.lesson.update({ where: { slug }, data: { published: true } });\n  updateTag("lesson:" + slug);\n}\n\n// ملف route.ts منفصل — Webhook: تحديث خلفي مقبول التأخير\nexport async function POST(req: Request) {\n  const { slug } = await verifyWebhook(req);\n  revalidateTag("lesson:" + slug, "max");\n  return Response.json({ ok: true });\n}',
          explanation: {
            ar: "الفرق ليس شكليًا: updateTag ينهي فورًا لصاحب التعديل، وrevalidateTag بخلفية يخدم القديم لحظة لزوار لا ينتظرون.",
            en: "The difference is semantic: updateTag expires now for the editor; background revalidateTag serves the old copy briefly to visitors who should not wait.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أصلح صفحة تسرّب بيانات شخصية إلى القشرة",
          en: "Exercise 2: fix a page leaking personal data into the shell",
        },
        prompt: {
          ar: "صفحة دورة فيها مكوّن `'use cache'` يقرأ `cookies()` لعرض «أكملت 40%» بجانب عنوان الدورة. اشرح الخطر وأعد الهيكلة بقشرة ساكنة وثقب ديناميكي.",
          en: "A course page has a `'use cache'` component reading `cookies()` to show \"you completed 40%\" beside the course title. Explain the danger and restructure with a static shell and a dynamic hole.",
        },
        requirements: {
          ar: [
            "لا بيانات طلب داخل أي نطاق مخزّن.",
            "الجزء الشخصي داخل `<Suspense>` مع بديل تحميل مناسب.",
          ],
          en: [
            "No request data inside any cached scope.",
            "The personal part inside `<Suspense>` with a suitable fallback.",
          ],
        },
        hint: {
          ar: "اسأل عن كل قيمة: هل هي نفسها لكل الزوار؟ إن لا، فليست في القشرة.",
          en: "Ask of every value: is it identical for all visitors? If not, it does not belong in the shell.",
        },
        solution: {
          language: "tsx",
          code: "// العنوان والوصف: مكوّن مخزّن بوسم course:<slug> وعمر days\n// نسبة الإكمال: مكوّن ديناميكي يقرأ الجلسة خارج الكاش، داخل <Suspense>\n// النتيجة: قشرة فورية للجميع، وتقدم طازج لكل طالب دون مشاركة",
          explanation: {
            ar: "الخطر أن أول طالب يملأ الإدخال بنسبة إكماله فيراها كل زائر لاحق حتى انتهاء العمر أو الإبطال.",
            en: "The danger: the first student fills the entry with their completion percent and every later visitor sees it until expiry or invalidation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`cacheComponents: true` يقلب الافتراضي: لا تخزين حتى `'use cache'` صراحة على دالة/مكوّن/ملف.",
      "كل نطاق مخزّن: `cacheLife` للعمر و`cacheTag` للإبطال، والمفتاح من الوسائط المسلسلة.",
      "`updateTag` لقراءة كتاباتك داخل Server Action؛ `revalidateTag(tag, 'max')` للتحديث الخلفي من Webhook.",
      "لا `cookies()`/`headers()`/`searchParams` داخل نطاق مخزّن؛ الشخصي ثقب ديناميكي داخل `<Suspense>`.",
    ],
    takeawaysEn: [
      "`cacheComponents: true` inverts the default: no caching until an explicit `'use cache'` on a function/component/file.",
      "Every cached scope: `cacheLife` for lifetime, `cacheTag` for invalidation; the key comes from serialized arguments.",
      "`updateTag` for read-your-own-writes in a Server Action; `revalidateTag(tag, 'max')` for background webhook refresh.",
      "No `cookies()`/`headers()`/`searchParams` inside a cached scope; personal content is a dynamic hole in `<Suspense>`.",
    ],
    glossary: [
      {
        term: "Cache Components",
        termAr: "مكوّنات التخزين المؤقت",
        definition: {
          ar: "نموذج Next.js 16 الذي يجعل التخزين صريحًا بتوجيه `'use cache'` ويتيح قشرة ساكنة بثقوب ديناميكية.",
          en: "The Next.js 16 model making caching explicit via the `'use cache'` directive, enabling a static shell with dynamic holes.",
        },
      },
      {
        term: "cacheLife",
        termAr: "عمر التخزين المؤقت",
        definition: {
          ar: "دالة تحدد عمر إدخال مخزّن بملف جاهز أو قيم stale/revalidate/expire بالثواني.",
          en: "Function setting a cached entry's lifetime via a built-in profile or stale/revalidate/expire seconds.",
        },
      },
      {
        term: "updateTag",
        termAr: "تحديث الوسم فورًا",
        definition: {
          ar: "إنهاء فوري لصلاحية وسم داخل Server Action ليرى صاحب التعديل بيانات طازجة فورًا.",
          en: "Immediate tag expiry inside a Server Action so the editor sees fresh data at once.",
        },
      },
      {
        term: "Stale-while-revalidate",
        termAr: "خدمة القديم أثناء التجديد",
        definition: {
          ar: "خدمة النسخة القديمة فورًا بينما تُبنى الجديدة في الخلفية، كما في `revalidateTag(tag, 'max')`.",
          en: "Serving the old copy instantly while the new one builds in the background, as in `revalidateTag(tag, 'max')`.",
        },
      },
      {
        term: "Static shell",
        termAr: "القشرة الساكنة",
        definition: {
          ar: "جزء الصفحة المصيّر مسبقًا من محتوى ساكن/مخزّن ويُخدم فورًا، مع ثقوب ديناميكية تتدفق.",
          en: "The prerendered part of a page from static/cached content served instantly, with dynamic holes streaming in.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// next.config.ts: cacheComponents: true
import { Suspense } from "react";
import { cacheLife, cacheTag, updateTag } from "next/cache";

async function getPublicCourses() {
  "use cache";
  cacheLife("hours");
  cacheTag("courses");
  return db.course.findMany({ where: { published: true } });
}

async function publishCourse(id: string) {
  "use server";
  await requireEditor(); // مصادقة وتفويض قبل أي كتابة
  await db.course.update({ where: { id }, data: { published: true } });
  updateTag("courses"); // المحرّر يرى النشر فورًا
}

async function MyCourses() {
  const session = await verifySession(); // ديناميكي خارج الكاش
  const mine = await db.enrollment.findMany({ where: { userId: session.userId } });
  return <p>دوراتك المسجّلة: {mine.length}</p>;
}

export default async function Page() {
  const courses = await getPublicCourses();
  return (
    <main>
      <h1>الدورات ({courses.length})</h1>
      <Suspense fallback={<p>جارٍ تحميل دوراتك…</p>}>
        <MyCourses />
      </Suspense>
    </main>
  );
}`,
    quiz: [
      {
        questionAr:
          "فعّلت `cacheComponents: true` ولم تضع `'use cache'` في أي مكان. ما سلوك جلب البيانات؟",
        questionEn:
          "You enabled `cacheComponents: true` and placed `'use cache'` nowhere. How does data fetching behave?",
        optionsAr: [
          "كل شيء مخزّن ساعة افتراضيًا",
          "كل جلب ديناميكي طازج؛ لا تخزين حتى تطلبه صراحة",
          "تُخزّن الصفحات الساكنة فقط تلقائيًا بوسوم",
          "يتوقف التطبيق حتى تضيف توجيهًا",
        ],
        optionsEn: [
          "Everything is cached for an hour by default",
          "Every fetch is dynamic and fresh; no caching until you explicitly ask",
          "Only static pages are auto-cached with tags",
          "The app stops until you add a directive",
        ],
        answer: 1,
        explanationAr:
          "قلب الافتراضي هو جوهر النموذج: التخزين قرار صريح ظاهر في الكود.",
        explanationEn:
          "Inverting the default is the model's core: caching is an explicit, visible decision.",
      },
      {
        questionAr:
          "محرّر نشر مقالًا من لوحة التحكم (Server Action) ويجب أن يراه فورًا في القائمة. الأداة الصحيحة؟",
        questionEn:
          "An editor published an article from the dashboard (Server Action) and must see it in the list immediately. The right tool?",
        optionsAr: [
          '`revalidateTag("posts", "max")` لأنها الأسرع دائمًا',
          "`router.refresh()` وحده يكفي لإبطال كاش الخادم",
          '`updateTag("posts")` داخل الإجراء لقراءة كتاباته فورًا',
          "إعادة نشر التطبيق",
        ],
        optionsEn: [
          '`revalidateTag("posts", "max")` because it is always fastest',
          "`router.refresh()` alone invalidates the server cache",
          '`updateTag("posts")` inside the action for read-your-own-writes',
          "Redeploy the app",
        ],
        answer: 2,
        explanationAr:
          "`'max'` يخدم القديم مرة إضافية؛ `updateTag` ينهي فورًا داخل Server Action.",
        explanationEn:
          "`'max'` serves the old copy once more; `updateTag` expires immediately inside a Server Action.",
      },
      {
        questionAr: "لماذا يُمنع قراءة `cookies()` داخل نطاق `'use cache'`؟",
        questionEn:
          "Why is reading `cookies()` inside a `'use cache'` scope forbidden?",
        optionsAr: [
          "لأن الكوكيز بطيئة",
          "لأن النتيجة المخزّنة مشتركة بين الزوار فتتسرب بيانات مستخدم لغيره",
          "لأن التوجيه لا يعمل مع الدوال غير المتزامنة",
          "لأن الكوكيز متاحة في العميل فقط",
        ],
        optionsEn: [
          "Because cookies are slow",
          "Because the cached result is shared across visitors, leaking one user's data to others",
          "Because the directive does not work with async functions",
          "Because cookies exist only on the client",
        ],
        answer: 1,
        explanationAr:
          "اقرأ الجلسة خارج النطاق واجعل الشخصي ديناميكيًا داخل Suspense.",
        explanationEn:
          "Read the session outside the scope and keep personal content dynamic in Suspense.",
      },
      {
        questionAr:
          "Webhook خارجي حدّث محتوى وتأخير ثوانٍ مقبول. ما الاستدعاء الصحيح في Next.js 16؟",
        questionEn:
          "An external webhook updated content and seconds of delay are acceptable. The correct Next.js 16 call?",
        optionsAr: [
          "`updateTag(tag)` داخل Route Handler الويب هوك",
          "`revalidateTag(tag)` بوسيط واحد كما في Next.js 15",
          '`revalidateTag(tag, "max")` لتحديث خلفي يخدم القديم لحظة',
          "`cacheTag(tag)` لإبطال الوسم",
        ],
        optionsEn: [
          "`updateTag(tag)` inside the webhook Route Handler",
          "`revalidateTag(tag)` with one argument as in Next.js 15",
          '`revalidateTag(tag, "max")` for background refresh serving the old copy briefly',
          "`cacheTag(tag)` to invalidate the tag",
        ],
        answer: 2,
        explanationAr:
          "`updateTag` للـServer Actions فقط، والصيغة أحادية الوسيط مهجورة في 16.",
        explanationEn:
          "`updateTag` is Server-Action-only, and the one-argument form is deprecated in 16.",
      },
    ],
  },
  {
    slug: "nextjs-optimistic-mutations-rate-limiting",
    titleAr: "تعديلات إنتاج مرنة: واجهة متفائلة وتحديد معدل وعمل بعد الاستجابة",
    titleEn:
      "Resilient production mutations: optimistic UI, rate limiting, and after-response work",
    summaryAr:
      "إكمال صورة التعديلات في الإنتاج: واجهة متفائلة بـ`useOptimistic` مع تراجع آمن عند الفشل، وتحديد معدل (Rate Limiting) على Server Actions وRoute Handlers برمز 429 وترويسة `Retry-After` ومخزن مشترك، ومفاتيح عدم تكرار (Idempotency) ضد الإرسال المزدوج، وعمل غير حاجب بعد الاستجابة بـ`after()` من `next/server` للتسجيل والتحليلات دون إبطاء المستخدم.",
    summaryEn:
      "Completing the production mutation picture: optimistic UI with `useOptimistic` and safe rollback on failure, rate limiting on Server Actions and Route Handlers with status 429 and `Retry-After` backed by a shared store, idempotency keys against double submission, and non-blocking after-response work with `after()` from `next/server` for logging and analytics without slowing the user.",
    duration: "100 دقيقة",
    source: "https://nextjs.org/docs/app/api-reference/functions/after",
    prerequisitesAr: [
      "درس Server Actions والنماذج ودرس المصادقة والجلسات وDAL.",
      "فهم `useState` و`useTransition` في مكوّنات العميل.",
    ],
    prerequisitesEn: [
      "The Server Actions/forms lesson and the authentication/sessions/DAL lesson.",
      "`useState` and `useTransition` in Client Components.",
    ],
    objectivesAr: [
      "بناء واجهة متفائلة بـ`useOptimistic` تُظهر النتيجة فورًا وتتراجع تلقائيًا عند فشل الخادم.",
      "تحديد معدل الطلبات على الإجراءات ونقاط API الحساسة بمفتاح عادل ورمز 429 و`Retry-After`.",
      "منع التكرار الضار بمفاتيح عدم تكرار (Idempotency-Key) وقيود قاعدة بيانات فريدة.",
      "نقل التسجيل والتحليلات إلى `after()` دون حجب الاستجابة ودون فقدانها عند إغلاق الاتصال.",
      "التمييز بين ما يجب أن ينتظره المستخدم (الكتابة الأساسية) وما يمكن تأجيله بأمان.",
    ],
    objectivesEn: [
      "Build optimistic UI with `useOptimistic` that shows the result instantly and rolls back automatically on server failure.",
      "Rate-limit sensitive actions and API endpoints with a fair key, status 429, and `Retry-After`.",
      "Prevent harmful duplication with idempotency keys and unique database constraints.",
      "Move logging and analytics into `after()` without blocking the response or losing them when the connection closes.",
      "Distinguish what the user must wait for (the core write) from what can safely be deferred.",
    ],
    explanationAr: [
      "درس Server Actions علّمك كتابة تعديل صحيح وآمن؛ هذا الدرس يعلّمك تعديلًا **يتحمل الإنتاج**: مستخدم ينقر مرتين، وشبكة بطيئة، ومهاجم يجرب آلاف كلمات المرور، وسجل تحليلات لا يجب أن يؤخر الاستجابة. أربع أدوات تغطي ذلك: واجهة متفائلة تجعل التطبيق يبدو فوريًا، وتحديد معدل يوقف الإساءة، ومفتاح عدم تكرار يجعل إعادة الإرسال آمنة، وعمل بعد الاستجابة ينقل الثانوي خارج طريق المستخدم.",
      "**الواجهة المتفائلة** بـ`useOptimistic` تعرض الحالة المتوقعة فور النقر — قلب إعجاب، إضافة عنصر — بينما يعمل Server Action في الخلفية داخل `useTransition`. إن نجح الخادم ثبتت الحالة الحقيقية القادمة منه؛ وإن فشل عادت الواجهة تلقائيًا للحالة السابقة لأن القيمة المتفائلة مؤقتة بطبيعتها. القاعدة: تفاؤل في العرض فقط، لا في القرار؛ الخادم يبقى مصدر الحقيقة للمصادقة والتفويض والتحقق، ولا تعرض نجاحًا نهائيًا (دفع، حذف لا رجعة فيه) قبل تأكيد الخادم.",
      "**تحديد المعدل** يحمي نقاطًا حساسة (تسجيل دخول، إعادة تعيين كلمة مرور، إرسال نماذج، إجراءات مكلفة) من القوة الغاشمة والإغراق: عدّاد لكل مفتاح عادل (مستخدم مسجل، أو IP مع بصمة حذرة للزوار) في نافذة زمنية، وعند التجاوز رمز **429** مع ترويسة `Retry-After` ورسالة لا تكشف منطق الحماية. العدّاد في ذاكرة عملية واحدة لا يكفي إنتاجيًا مع نسخ متعددة أو Serverless؛ استخدم مخزنًا مشتركًا (Redis أو قاعدة البيانات) وإلا ضرب المهاجم كل نسخة على حدة. و**مفتاح عدم التكرار** (Idempotency-Key) الذي يولّده العميل لكل محاولة منطقية ويحفظه الخادم مع النتيجة يجعل النقر المزدوج وإعادة الإرسال بعد انقطاع آمنين: المحاولة الثانية تعيد النتيجة الأولى لا تنفّذ كتابة ثانية، وتدعمه قيود فريدة في قاعدة البيانات كخط دفاع أخير.",
      "أخيرًا **`after()`** من `next/server` يجدول عملًا بعد إرسال الاستجابة — تسجيل حدث، إرسال تحليلات، إشعار غير حرج — في Server Components وServer Actions وRoute Handlers والطبقة الوسيطة، مع ضمان تشغيله حتى لو أغلق العميل الاتصال، بخلاف وعد عائم قد يُقتل مع العملية. ما لا ينتمي إليه: الكتابة الأساسية التي يعتمد عليها ردّك، أو أي عمل يجب أن يعرف المستخدم فشله. افصل دائمًا: انتظر الأساسي، وأجّل الثانوي، وسجّل فشل المؤجل في مراقبتك لا في وجه المستخدم.",
    ],
    explanationEn: [
      "The Server Actions lesson taught a correct, safe mutation; this lesson teaches a mutation that **survives production**: a user double-clicking, a slow network, an attacker trying thousands of passwords, and an analytics log that must not delay the response. Four tools cover this: optimistic UI making the app feel instant, rate limiting stopping abuse, an idempotency key making resubmission safe, and after-response work moving the secondary out of the user's path.",
      "**Optimistic UI** with `useOptimistic` shows the expected state immediately on click — a like heart, an added item — while the Server Action runs in the background inside `useTransition`. If the server succeeds, the real state from it settles; if it fails, the UI automatically returns to the previous state because the optimistic value is temporary by nature. The rule: optimism in display only, never in decision; the server remains the source of truth for authentication, authorization, and validation, and never show final success (payment, irreversible deletion) before server confirmation.",
      "**Rate limiting** protects sensitive endpoints (login, password reset, form submission, expensive actions) from brute force and flooding: a counter per fair key (signed-in user, or IP with a careful fingerprint for guests) in a time window, and on excess status **429** with a `Retry-After` header and a message that does not reveal the protection logic. A counter in one process's memory is not enough in production with multiple instances or serverless; use a shared store (Redis or the database) or the attacker hits each instance separately. An **idempotency key** generated by the client per logical attempt and stored by the server with its result makes double clicks and resubmission after a disconnect safe: the second attempt returns the first result instead of performing a second write, backed by unique database constraints as the last line of defense.",
      "Finally, **`after()`** from `next/server` schedules work after the response is sent — logging an event, sending analytics, a non-critical notification — in Server Components, Server Actions, Route Handlers, and middleware, with a guarantee it runs even if the client closes the connection, unlike a floating promise that may be killed with the process. What does not belong there: the core write your reply depends on, or anything whose failure the user must know. Always separate: await the essential, defer the secondary, and log deferred failures in your monitoring, not in the user's face.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — زر إعجاب متفائل",
          en: "Start here: an easy example first — an optimistic like button",
        },
        paragraphs: {
          ar: [
            "أصغر مثال: زر إعجاب يقلب فورًا بينما يحفظ الخادم. اقرأه سطرًا سطرًا قبل أي تفصيل.",
            "الشرح سطرًا سطرًا: (1) `'use client'` لأن الزر تفاعلي. (2) استيراد `useOptimistic` و`useTransition`. (3) القيمة المتفائلة تبدأ من حالة الخادم الحقيقية `liked`. (4) دالة التخفيض تقلب القيمة عند كل إرسال متفائل. (5) عند النقر نبدأ انتقالًا: نعرض القلب الممتلئ فورًا ثم نستدعي إجراء الخادم. (6) إن فشل الإجراء أو رفض، تنتهي القيمة المؤقتة وتعود الواجهة للحالة الحقيقية تلقائيًا. جرّب: اجعل إجراء الخادم يرمي خطأ ولاحظ التراجع دون كود تراجع يدوي.",
          ],
          en: [
            "The smallest example: a like button that flips instantly while the server saves. Read it line by line before any detail.",
            "Line by line: (1) `'use client'` because the button is interactive. (2) import `useOptimistic` and `useTransition`. (3) the optimistic value starts from the server's real `liked` state. (4) the reducer flips the value on each optimistic dispatch. (5) on click we start a transition: show the filled heart immediately, then call the server action. (6) if the action fails or rejects, the temporary value ends and the UI returns to the real state automatically. Try it: make the server action throw and watch the rollback with no manual rollback code.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            '"use client";\nimport { useOptimistic, useTransition } from "react";\nimport { toggleLike } from "./actions";\n\nexport function LikeButton({ lessonId, liked }: { lessonId: string; liked: boolean }) {\n  const [optimisticLiked, setOptimisticLiked] = useOptimistic(\n    liked,\n    (current: boolean) => !current,\n  );\n  const [, startTransition] = useTransition();\n  return (\n    <button\n      aria-pressed={optimisticLiked}\n      onClick={() =>\n        startTransition(async () => {\n          setOptimisticLiked(undefined);\n          await toggleLike(lessonId); // الخادم يتحقق من الجلسة والصلاحية\n        })\n      }\n    >\n      {optimisticLiked ? "♥ أعجبني" : "♡ إعجاب"}\n    </button>\n  );\n}',
          explanation: {
            ar: "العرض متفائل والقرار خادمي: toggleLike يعيد التحقق من الجلسة وملكية السجل، وفشله يعيد القلب لحالته الحقيقية.",
            en: "Display is optimistic, decision is server-side: toggleLike re-verifies session and ownership, and its failure returns the heart to the real state.",
          },
          expectedOutput:
            "النقر: القلب يمتلئ فورًا قبل رد الخادم. فشل الخادم: القلب يعود فارغًا تلقائيًا. نجاحه: يبقى ممتلئًا بالحالة الحقيقية.",
        },
      },
      {
        title: {
          ar: "من الداخل: تحديد المعدل وعدم التكرار و`after()`",
          en: "Inside: rate limiting, idempotency, and `after()`",
        },
        paragraphs: {
          ar: [
            "صمّم تحديد المعدل بثلاثة قرارات: المفتاح (مستخدم أولًا، وIP للزوار مع حذر من NAT المشترك الذي يجمع مئات المستخدمين خلف عنوان واحد)، والنافذة والحدّ (مثلًا 5 محاولات دخول فاشلة في 15 دقيقة، وحدّ أرحم للطلبات الناجحة)، والاستجابة (429 + `Retry-After` بالثواني + رسالة عامة). طبّقه قبل العمل المكلف (فحص كلمة المرور، إرسال بريد) لا بعده، وسجّل التجاوزات في المراقبة كإشارة هجوم. تذكّر أن Server Action نقطة POST عامة: حدّد معدله داخل الإجراء نفسه بعد المصادقة، لا في الواجهة فقط.",
            "عدم التكرار يكمل الصورة: العميل يولّد `Idempotency-Key` عشوائيًا لكل محاولة منطقية (إرسال طلب واحد) ويعيد استعماله عند إعادة المحاولة نفسها، والخادم يحفظ المفتاح مع بصمة الطلب ونتيجته؛ مفتاح مكرر بطلب مختلف خطأ، ومفتاح مكرر بطلب نفسه يعيد النتيجة المحفوظة. قيود `UNIQUE` في قاعدة البيانات (مثلًا مستخدم+دورة للالتحاق) خط الدفاع الأخير عند سباق طلبين متزامنين.",
            "`after()` يجدول عملًا بعد الاستجابة مع ضمان التنفيذ؛ اقرأ بيانات الطلب اللازمة (كوكيز، ترويسات) قبل جدولة العمل لأن سياق الطلب قد لا يبقى متاحًا داخله بنفس الشكل، ومرّر قيمًا بسيطة. لا تضع فيه كتابة يعتمد عليها الردّ، ولا تجعله بديلًا عن قائمة مهام دائمة لعمل يجب ألا يضيع أبدًا (فوترة، بريد تأكيد حرج) — ذاك مكانه طابور مهام مع إعادة محاولة.",
          ],
          en: [
            "Design rate limiting with three decisions: the key (user first; IP for guests with care about shared NAT putting hundreds of users behind one address), the window and limit (for example 5 failed logins in 15 minutes, a gentler limit for successful requests), and the response (429 + `Retry-After` in seconds + a generic message). Apply it before the expensive work (password check, sending email), not after, and log excesses in monitoring as an attack signal. Remember a Server Action is a public POST endpoint: limit inside the action itself after authentication, not only in the UI.",
            "Idempotency completes the picture: the client generates a random `Idempotency-Key` per logical attempt (one order submission) and reuses it when retrying that same attempt; the server stores the key with a request fingerprint and its result. A repeated key with a different request is an error; a repeated key with the same request returns the stored result. `UNIQUE` database constraints (for example user+course for enrollment) are the last defense when two requests race concurrently.",
            "`after()` schedules work after the response with an execution guarantee; read any request data you need (cookies, headers) before scheduling, because request context may not remain available inside it in the same form, and pass simple values. Do not put a write your reply depends on there, and do not make it a substitute for a durable job queue for work that must never be lost (billing, critical confirmation email) — that belongs in a queue with retries.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: انتظر، تفاءل، حدّد، أجّل؟",
            en: "Decision table: await, optimistic, limit, or defer?",
          },
          headers: {
            ar: ["نوع العمل", "الأداة", "لماذا"],
            en: ["Kind of work", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قلب إعجاب، إضافة مفضلة، تبديل حالة خفيفة",
                "واجهة متفائلة `useOptimistic`",
                "فشلها قابل للتراجع البصري ولا يضلل قرارًا ماليًا",
              ],
              cellsEn: [
                "Like heart, add favorite, light state toggle",
                "Optimistic UI `useOptimistic`",
                "Failure rolls back visually and misleads no financial decision",
              ],
            },
            {
              cellsAr: [
                "دفع، حذف حساب، نشر نهائي",
                "انتظر تأكيد الخادم مع حالة انتظار واضحة",
                "لا نجاح معروض قبل الحقيقة في أعمال لا رجعة فيها",
              ],
              cellsEn: [
                "Payment, account deletion, final publish",
                "Await server confirmation with a clear pending state",
                "No displayed success before truth in irreversible acts",
              ],
            },
            {
              cellsAr: [
                "تسجيل دخول، إعادة تعيين، إرسال نموذج عام",
                "تحديد معدل 429 + `Retry-After`",
                "وقف القوة الغاشمة والإغراق قبل العمل المكلف",
              ],
              cellsEn: [
                "Login, password reset, public form submission",
                "Rate limit 429 + `Retry-After`",
                "Stop brute force and flooding before expensive work",
              ],
            },
            {
              cellsAr: [
                "إرسال طلب شراء أو التحاق قد يُعاد إرساله",
                "مفتاح عدم تكرار + قيد فريد",
                "إعادة المحاولة آمنة ولا كتابة مزدوجة",
              ],
              cellsEn: [
                "Order or enrollment submission that may be retried",
                "Idempotency key + unique constraint",
                "Retry is safe with no double write",
              ],
            },
            {
              cellsAr: [
                "تسجيل حدث، تحليلات، إشعار غير حرج",
                "`after()` بعد الاستجابة",
                "لا يؤخر المستخدم ولا يضيع بإغلاق الاتصال",
              ],
              cellsEn: [
                "Event logging, analytics, non-critical notification",
                "`after()` after the response",
                "Does not delay the user and is not lost on disconnect",
              ],
            },
            {
              cellsAr: [
                "بريد تأكيد حرج، فوترة، مزامنة خارجية ملزمة",
                "طابور مهام دائم مع إعادة محاولة",
                "عمل يجب ألا يضيع أبدًا يحتاج ضمانًا أقوى من بعد الاستجابة",
              ],
              cellsEn: [
                "Critical confirmation email, billing, binding external sync",
                "Durable job queue with retries",
                "Work that must never be lost needs a stronger guarantee than after-response",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تجميع عملي: إجراء التحاق محمي من كل الجهات",
          en: "Putting it together: an enrollment action protected on every side",
        },
        paragraphs: {
          ar: [
            "إجراء التحاق واحد يجمع الدرس: مصادقة وتفويض أولًا، تحديد معدل قبل الكتابة، قيد فريد يمنع الالتحاق المزدوج، إبطال وسم فورًا ليرى الطالب دورته، وتسجيل تحليلي في `after()`. الواجهة قد تتفاءل بعرض «جارٍ الالتحاق» لكنها لا تعرض «التحقت» قبل تأكيد الخادم لأن المقاعد محدودة.",
          ],
          en: [
            'One enrollment action gathers the lesson: authentication and authorization first, rate limiting before the write, a unique constraint preventing double enrollment, immediate tag invalidation so the student sees their course, and analytics logging in `after()`. The UI may optimistically show "enrolling" but never "enrolled" before server confirmation because seats are limited.',
          ],
        },
        code: {
          language: "ts",
          snippet:
            '"use server";\nimport { after } from "next/server";\nimport { updateTag } from "next/cache";\n\nexport async function enroll(courseId: string) {\n  const session = await verifySession(); // مصادقة وتفويض في DAL\n  const limit = await rateLimit("enroll:" + session.userId, 10, 60);\n  if (!limit.ok) return { error: "محاولات كثيرة، انتظر قليلًا", retryAfter: limit.retryAfter };\n  try {\n    await db.enrollment.create({ data: { userId: session.userId, courseId } });\n  } catch (e) {\n    if (isUniqueViolation(e)) return { ok: true, already: true }; // نقر مزدوج آمن\n    throw e;\n  }\n  updateTag("my-courses:" + session.userId); // يرى دورته فورًا\n  after(async () => {\n    await analytics.track("enrolled", { courseId }); // لا يؤخر الاستجابة\n  });\n  return { ok: true };\n}',
          explanation: {
            ar: "الترتيب مقصود: هوية، ثم حدّ معدل، ثم كتابة محمية بقيد فريد، ثم إبطال فوري، ثم عمل مؤجل لا يحجب الردّ.",
            en: "The order is deliberate: identity, then rate limit, then a write guarded by a unique constraint, then immediate invalidation, then deferred work that does not block the reply.",
          },
          expectedOutput:
            "نقر مزدوج: التحاق واحد وردّ نجاح واحد. محاولات متكررة سريعة: رسالة انتظار مع retryAfter. الاستجابة لا تنتظر خدمة التحليلات.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: الحدّ والتحقق على الخادم، لا في الواجهة",
            en: "Security rule: limits and validation live on the server, not the UI",
          },
          body: {
            ar: "تعطيل زر أو عدّاد في المتصفح تجربة استخدام فقط؛ المهاجم يستدعي الإجراء أو نقطة API مباشرة. كل حدّ معدل وفحص صلاحية وتحقق مدخلات يجب أن يعمل خادميًا في كل استدعاء، وبمخزن مشترك بين النسخ.",
            en: "A disabled button or a browser counter is only UX; an attacker calls the action or API endpoint directly. Every rate limit, permission check, and input validation must run server-side on every call, with a store shared across instances.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "عدّاد تحديد معدل في ذاكرة عملية واحدة",
          en: "A rate-limit counter in one process's memory",
        },
        body: {
          ar: "مع نسخ متعددة أو Serverless لكل نسخة عدّادها، فيتجاوز المهاجم الحدّ بضرب النسخ بالتناوب، وتضيع العدّادات عند إعادة التشغيل. استخدم Redis أو قاعدة البيانات مخزنًا مشتركًا ذريًا.",
          en: "With multiple instances or serverless each instance has its own counter, so an attacker exceeds the limit by rotating across instances, and counters vanish on restart. Use Redis or the database as an atomic shared store.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تفاؤل في عمل لا رجعة فيه",
          en: "Optimism in an irreversible act",
        },
        body: {
          ar: "عرض «تم الدفع» أو «حُذف الحساب» قبل تأكيد الخادم يضلل المستخدم عند الفشل ويخلق نزاعات دعم. في الأعمال الحرجة اعرض حالة انتظار صريحة وانتظر الحقيقة.",
          en: 'Showing "paid" or "account deleted" before server confirmation misleads the user on failure and creates support disputes. For critical acts show an explicit pending state and wait for truth.',
        },
      },
      {
        kind: "security",
        title: {
          ar: "وضع كتابة أساسية داخل `after()`",
          en: "Putting a core write inside `after()`",
        },
        body: {
          ar: "إن فشل العمل المؤجل لا يعرف المستخدم ولا ردّك يعكس الحقيقة. `after()` للثانوي القابل للفقدان المسجل فقط؛ الأساسي يُنتظر، والملزم الذي لا يضيع يذهب لطابور مهام دائم.",
          en: "If deferred work fails, the user never knows and your reply does not reflect truth. `after()` is only for secondary, loggable-loss work; the essential is awaited, and must-never-lose work goes to a durable queue.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حماية نقطة إعادة تعيين كلمة المرور",
          en: "Exercise 1: protect a password-reset endpoint",
        },
        prompt: {
          ar: "صمّم حماية Route Handler لإعادة تعيين كلمة المرور: مفتاح تحديد معدل، حدّ ونافذة، استجابة التجاوز، وما لا تكشفه الرسالة عن وجود الحساب.",
          en: "Design protection for a password-reset Route Handler: rate-limit key, limit and window, the excess response, and what the message must not reveal about account existence.",
        },
        requirements: {
          ar: [
            "حدّ قبل إرسال أي بريد، بمخزن مشترك.",
            "رسالة موحدة لا تكشف هل الحساب موجود، مع 429 و`Retry-After` عند التجاوز.",
          ],
          en: [
            "Limit before sending any email, with a shared store.",
            "A uniform message not revealing whether the account exists, with 429 and `Retry-After` on excess.",
          ],
        },
        hint: {
          ar: "اجمع بين مفتاح IP ومفتاح البريد المستهدف، وفكّر في NAT المشترك قبل حظر عنوان كامل.",
          en: "Combine an IP key with a target-email key, and think about shared NAT before blocking a whole address.",
        },
        solution: {
          language: "ts",
          code: '// مفتاحان: reset:ip:<ip> بحد 20/ساعة، وreset:email:<hash> بحد 3/ساعة\n// التجاوز: 429 + Retry-After + رسالة عامة\n// الردّ دائمًا: "إن كان الحساب موجودًا فسيصلك بريد" — لا كشف لوجود الحساب\n// العدّادات في Redis ذريًا، والتجاوزات تُسجّل في المراقبة',
          explanation: {
            ar: "حدّ البريد المستهدف يحمي الضحية من إغراق صندوقها، وحدّ IP يوقف المصدر، والرسالة الموحدة تمنع تعداد الحسابات.",
            en: "The target-email limit protects the victim's inbox from flooding, the IP limit stops the source, and the uniform message prevents account enumeration.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قائمة مهام متفائلة بتراجع آمن",
          en: "Exercise 2: an optimistic to-do list with safe rollback",
        },
        prompt: {
          ar: "ابنِ إضافة عنصر لقائمة مهام بواجهة متفائلة: يظهر العنصر فورًا بحالة «جارٍ الحفظ»، وعند فشل الخادم يختفي مع رسالة خطأ، وعند النجاح يثبت بمعرّفه الحقيقي. امنع الإضافة المزدوجة عند النقر المتكرر.",
          en: 'Build adding an item to a to-do list with optimistic UI: the item appears immediately as "saving", on server failure it disappears with an error message, and on success it settles with its real ID. Prevent double-adding on repeated clicks.',
        },
        requirements: {
          ar: [
            "`useOptimistic` داخل `useTransition` دون كود تراجع يدوي للحالة.",
            "مفتاح عدم تكرار لكل محاولة إضافة أو قيد فريد مناسب خادميًا.",
          ],
          en: [
            "`useOptimistic` inside `useTransition` with no manual state rollback code.",
            "An idempotency key per add attempt or a suitable server unique constraint.",
          ],
        },
        hint: {
          ar: "العنصر المؤقت يحتاج معرّفًا مؤقتًا مميزًا عن المعرّفات الحقيقية حتى لا يتصادم المفاتيح في القائمة.",
          en: "The temporary item needs a temporary ID distinct from real IDs so list keys never collide.",
        },
        solution: {
          language: "tsx",
          code: '"use client";\n// const [optimisticItems, addOptimistic] = useOptimistic(items, (cur, item) => [...cur, item]);\n// onSubmit: startTransition(async () => {\n//   addOptimistic({ id: "tmp:" + key, title, saving: true });\n//   const res = await addTodo(title, key); // مفتاح عدم تكرار\n//   if (!res.ok) setError("تعذر الحفظ، حاول مجددًا"); // العنصر المؤقت يزول تلقائيًا\n// });',
          explanation: {
            ar: "زوال العنصر المؤقت عند الفشل تلقائي لأن القيمة المتفائلة تنتهي بانتهاء الانتقال دون حالة خادم جديدة.",
            en: "The temporary item's disappearance on failure is automatic because the optimistic value ends with the transition and no new server state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تفاؤل في العرض فقط: `useOptimistic` يظهر النتيجة فورًا ويتراجع تلقائيًا، والخادم مصدر الحقيقة.",
      "تحديد المعدل خادميًا قبل العمل المكلف، بمخزن مشترك، و429 مع `Retry-After` ورسالة لا تكشف المنطق.",
      "مفتاح عدم التكرار + قيد فريد يجعلان النقر المزدوج وإعادة الإرسال آمنين.",
      "`after()` للثانوي بعد الاستجابة؛ الأساسي يُنتظر والملزم لطابور مهام دائم.",
    ],
    takeawaysEn: [
      "Optimism in display only: `useOptimistic` shows the result instantly and rolls back automatically; the server is the source of truth.",
      "Rate-limit server-side before expensive work, with a shared store, 429 plus `Retry-After`, and a message revealing no logic.",
      "An idempotency key plus a unique constraint make double clicks and resubmission safe.",
      "`after()` for the secondary after the response; the essential is awaited and must-never-lose work goes to a durable queue.",
    ],
    glossary: [
      {
        term: "Optimistic UI",
        termAr: "الواجهة المتفائلة",
        definition: {
          ar: "عرض الحالة المتوقعة فورًا قبل تأكيد الخادم، مع تراجع تلقائي عند الفشل.",
          en: "Showing the expected state immediately before server confirmation, with automatic rollback on failure.",
        },
      },
      {
        term: "Rate limiting",
        termAr: "تحديد المعدل",
        definition: {
          ar: "حدّ عدد الطلبات لكل مفتاح في نافذة زمنية، والردّ بـ429 عند التجاوز.",
          en: "Capping requests per key in a time window, responding 429 on excess.",
        },
      },
      {
        term: "Idempotency key",
        termAr: "مفتاح عدم التكرار",
        definition: {
          ar: "معرّف لكل محاولة منطقية يجعل إعادة إرسالها تعيد النتيجة الأولى دون كتابة ثانية.",
          en: "An identifier per logical attempt making its resubmission return the first result without a second write.",
        },
      },
      {
        term: "after()",
        termAr: "عمل بعد الاستجابة",
        definition: {
          ar: "جدولة عمل غير حاجب بعد إرسال الاستجابة مع ضمان التنفيذ رغم إغلاق العميل الاتصال.",
          en: "Scheduling non-blocking work after the response is sent, guaranteed to run even if the client disconnects.",
        },
      },
      {
        term: "Retry-After",
        termAr: "ترويسة إعادة المحاولة بعد",
        definition: {
          ar: "ترويسة مع 429 تخبر العميل بعد كم ثانية يمكنه إعادة المحاولة.",
          en: "A header with 429 telling the client after how many seconds it may retry.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// تجميع الدرس: تفاؤل في العرض، حدّ وعدم تكرار على الخادم، وثانوي بعد الاستجابة
"use client";
import { useOptimistic, useTransition } from "react";
import { enroll } from "./actions"; // إجراء خادمي: جلسة + حد معدل + قيد فريد + after()

export function EnrollButton({ courseId, enrolled }: { courseId: string; enrolled: boolean }) {
  const [optimistic, setOptimistic] = useOptimistic(enrolled, () => true);
  const [pending, startTransition] = useTransition();
  return (
    <button
      disabled={optimistic || pending}
      onClick={() =>
        startTransition(async () => {
          setOptimistic(undefined); // عرض فوري، والقرار للخادم
          const res = await enroll(courseId);
          if (!res.ok) alert(res.error ?? "تعذر الالتحاق"); // التراجع تلقائي
        })
      }
    >
      {optimistic ? "أنت مسجّل" : pending ? "جارٍ الالتحاق…" : "التحق الآن"}
    </button>
  );
}`,
    quiz: [
      {
        questionAr:
          "زر إعجاب متفائل فشل إجراء خادمه. ماذا يحدث للواجهة دون كود تراجع يدوي؟",
        questionEn:
          "An optimistic like button's server action fails. What happens to the UI with no manual rollback code?",
        optionsAr: [
          "تعود تلقائيًا للحالة الحقيقية لأن القيمة المتفائلة مؤقتة",
          "تبقى ممتلئة حتى إعادة تحميل الصفحة",
          "تنهار الصفحة بخطأ React",
          "يُعاد استدعاء الإجراء تلقائيًا حتى ينجح",
        ],
        optionsEn: [
          "It returns automatically to the real state because the optimistic value is temporary",
          "It stays filled until page reload",
          "The page crashes with a React error",
          "The action is retried automatically until it succeeds",
        ],
        answer: 0,
        explanationAr:
          "انتهاء الانتقال دون حالة خادم جديدة ينهي القيمة المؤقتة.",
        explanationEn:
          "The transition ending without new server state ends the temporary value.",
      },
      {
        questionAr:
          "لماذا لا يكفي عدّاد تحديد معدل في ذاكرة عملية الخادم إنتاجيًا؟",
        questionEn:
          "Why is an in-process-memory rate-limit counter insufficient in production?",
        optionsAr: [
          "لأنه أبطأ من Redis دائمًا",
          "لأن المتصفح يمسحه عند الإغلاق",
          "لأنه لا يدعم ترويسة Retry-After",
          "لأن لكل نسخة عدّادها فيتجاوز المهاجم الحدّ بالتناوب بين النسخ وتضيع العدّادات عند إعادة التشغيل",
        ],
        optionsEn: [
          "Because it is always slower than Redis",
          "Because the browser clears it on close",
          "Because it does not support the Retry-After header",
          "Because each instance has its own counter, so an attacker rotates across instances and counters vanish on restart",
        ],
        answer: 3,
        explanationAr:
          "المخزن المشترك الذري (Redis/قاعدة بيانات) شرط لحدّ حقيقي عبر النسخ.",
        explanationEn:
          "An atomic shared store (Redis/database) is required for a real cross-instance limit.",
      },
      {
        questionAr:
          "مستخدم نقر «إرسال الطلب» مرتين وانقطعت الشبكة بعد الأولى. ما الحماية الصحيحة من طلبين؟",
        questionEn:
          'A user clicked "submit order" twice and the network dropped after the first. The correct protection against two orders?',
        optionsAr: [
          "مفتاح عدم تكرار لكل محاولة منطقية يحفظه الخادم مع النتيجة، مدعومًا بقيد فريد",
          "تعطيل الزر في المتصفح بعد أول نقرة فقط",
          "واجهة متفائلة تعرض نجاحًا فورًا",
          "تحديد معدل بطلب واحد في الساعة لكل المستخدمين",
        ],
        optionsEn: [
          "An idempotency key per logical attempt stored by the server with its result, backed by a unique constraint",
          "Only disabling the button in the browser after the first click",
          "Optimistic UI showing success immediately",
          "A rate limit of one request per hour for all users",
        ],
        answer: 0,
        explanationAr:
          "المحاولة الثانية بالمفتاح نفسه تعيد النتيجة الأولى دون كتابة ثانية.",
        explanationEn:
          "The second attempt with the same key returns the first result without a second write.",
      },
      {
        questionAr: "أي عمل ينتمي إلى `after()` وأيها لا ينتمي؟",
        questionEn: "Which work belongs in `after()` and which does not?",
        optionsAr: [
          "كتابة الطلب الأساسية تنتمي، والتحليلات لا",
          "كلاهما ينتمي دائمًا لتسريع الاستجابة",
          "لا شيء ينتمي؛ `after()` للطبقة الوسيطة فقط",
          "تسجيل حدث تحليلي ينتمي، وكتابة يعتمد عليها الردّ لا تنتمي وتُنتظر",
        ],
        optionsEn: [
          "The core order write belongs; analytics does not",
          "Both always belong, to speed the response",
          "Nothing belongs; `after()` is middleware-only",
          "Analytics event logging belongs; a write the reply depends on does not and is awaited",
        ],
        answer: 3,
        explanationAr:
          "`after()` للثانوي القابل للفقدان المسجل؛ الأساسي يُنتظر والملزم لطابور دائم.",
        explanationEn:
          "`after()` is for secondary loggable-loss work; the essential is awaited and must-never-lose work goes to a durable queue.",
      },
    ],
  },
];
