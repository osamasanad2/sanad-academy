import type { CourseLesson } from "@/data/course-types";

export const jsUnit3Part2: CourseLesson[] = [
  {
    slug: "browser-storage-urls",
    titleAr:
      "التخزين في المتصفح والروابط: `localStorage` و`sessionStorage` وCookies و`IndexedDB` و`URL` و`History`",
    titleEn:
      "Browser storage and URLs: `localStorage`, `sessionStorage`, cookies, `IndexedDB`, `URL`, and `History`",
    summaryAr:
      "مقارنة شاملة بين آليات التخزين في المتصفح (`localStorage`، `sessionStorage`، ملفات تعريف الارتباط Cookies، و`IndexedDB`) من حيث السعة والعمر والتزامن والأمن (XSS/CSRF)، وأنماط التخزين الآمن بصيغة JSON مع `try/catch`، وحدث `storage` عبر التبويبات، وتحليل الروابط والتحقق من البروتوكول عبر `URL` و`URLSearchParams` لمنع روابط `javascript:`، ونظرة عامة على `history.pushState`.",
    summaryEn:
      "A comprehensive comparison of browser storage mechanisms (`localStorage`, `sessionStorage`, cookies, and `IndexedDB`) across capacity, lifetime, sync vs. async execution, and XSS/CSRF security, plus safe JSON storage wrapped in `try/catch`, the cross-tab `storage` event, URL parsing and protocol allowlisting with `URL` and `URLSearchParams` to block `javascript:` URLs, and an overview of `history.pushState`.",
    duration: "80 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API",
    prerequisitesAr: [
      "كائنات JavaScript والتحويل عبر `JSON.stringify` و`JSON.parse`.",
      "معالجة الأخطاء بـ`try/catch` وأحداث المتصفح الأساسية (`addEventListener`).",
    ],
    prerequisitesEn: [
      "JavaScript objects and serialization with `JSON.stringify` and `JSON.parse`.",
      "Error handling with `try/catch` and basic browser events (`addEventListener`).",
    ],
    objectivesAr: [
      "اختيار آلية التخزين المناسبة (`localStorage` أو `sessionStorage` أو Cookies أو `IndexedDB`) بناءً على السعة والعمر ونمط الأمان.",
      "تنفيذ طبقة قراءة وكتابة آمنة لـJSON تحمي التطبيق من أخطاء امتلاء الحصة (`QuotaExceededError`) والوضع الخاص وتلف البيانات.",
      "مزامنة الحالة بين التبويبات باستخدام حدث `storage` دون الوقوع في افتراض أنه يعمل داخل التبويب نفسه.",
      "تحليل وبناء الروابط عبر `URL` و`URLSearchParams` مع التحقق الصارم من البروتوكول لمنع روابط `javascript:`، وفهم دور `history.pushState`.",
    ],
    objectivesEn: [
      "Choose the right storage mechanism (`localStorage`, `sessionStorage`, cookies, or `IndexedDB`) based on capacity, lifetime, and security trade-offs.",
      "Implement a safe JSON storage helper wrapped in `try/catch` to survive quota errors, private mode restrictions, and corrupted payloads.",
      "Synchronize state across tabs using the `storage` event without assuming it fires in the originating tab.",
      "Parse and construct URLs safely with `URL` and `URLSearchParams` while allowlisting protocols to block `javascript:` links, and understand `history.pushState`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "مقارنة آليات التخزين في المتصفح (`Web Storage` وCookies و`IndexedDB`)",
          en: "Comparing browser storage mechanisms (Web Storage, cookies, and `IndexedDB`)",
        },
        paragraphs: {
          ar: [
            "يوفّر المتصفح أربع آليات رئيسية لتخزين البيانات على جهاز المستخدم، وكل واحدة منها تخضع لنفس الأصل (**Same-Origin Policy**: البروتوكول + المضيف + المنفذ) مع اختلافات جوهرية في السعة، ومدة البقاء، وطبيعة التنفيذ (متزامن أم غير متزامن)، ومخاطر الأمان.",
            "كلّ من **`localStorage`** و**`sessionStorage`** جزء من **Web Storage API**، ويخزنان أزواج `string -> string` بشكل **متزامن (`synchronous`)** مما قد يوقف الخيط الرئيسي إذا خزّنت كميات كبيرة. تبقى بيانات `localStorage` حتى بعد إغلاق المتصفح وتُشارَك بين كل تبويبات نفس الأصل، بينما تنعزل `sessionStorage` لكل تبويب وتُحذف فور إغلاقه. أما **Cookies** فتُرسل تلقائيًا مع كل طلب HTTP مطابق، ولذلك تُستخدم أساسًا للجلسات عند ضبطها بالرايات الأمنية **`HttpOnly; Secure; SameSite=Lax`** (وهذا يحمي رمز الجلسة من القراءة عبر JavaScript عند وقوع XSS). وأخيرًا توفّر **`IndexedDB`** قاعدة بيانات كائنات غير متزامنة بسعة كبيرة جدًا ومناسبة للتطبيقات التي تعمل دون اتصال (`offline-first`).",
          ],
          en: [
            "Browsers provide four primary client-side storage mechanisms. Each is scoped by the **Same-Origin Policy** (scheme + host + port), yet they differ sharply in capacity, lifetime, synchronous vs. asynchronous execution, and XSS/CSRF exposure.",
            "Both **`localStorage`** and **`sessionStorage`** belong to the **Web Storage API** and store `string -> string` pairs **synchronously**, which can block the main thread for large payloads. `localStorage` persists across browser restarts and is shared across same-origin tabs, whereas `sessionStorage` is isolated per tab and cleared when the tab closes. **Cookies** are sent automatically with matching HTTP requests, making them suited for server sessions when locked down with **`HttpOnly; Secure; SameSite=Lax`**. Finally, **`IndexedDB`** is an asynchronous object store built for large structured datasets and offline-first applications.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة `localStorage` و`sessionStorage` وCookies و`IndexedDB`",
            en: "Comparison of `localStorage`, `sessionStorage`, cookies, and `IndexedDB`",
          },
          headers: {
            ar: [
              "الآلية",
              "السعة النموذجية",
              "العمر / النطاق",
              "متزامن / غير متزامن",
              "مخاطر XSS / CSRF",
            ],
            en: [
              "Mechanism",
              "Typical capacity",
              "Lifetime / scope",
              "Sync / async",
              "XSS / CSRF exposure",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`localStorage`",
                "~5–10 MiB لكل أصل",
                "دائم حتى الحذف؛ مشترك بين تبويبات الأصل",
                "متزامن (`sync`)",
                "مكشوف لـXSS (لا يُنصح بالتوكنات)؛ غير مرسل تلقائيًا لذا لا يسبّب CSRF وحده",
              ],
              cellsEn: [
                "`localStorage`",
                "~5–10 MiB per origin",
                "Persists until cleared; shared across origin tabs",
                "Synchronous",
                "Readable by XSS (avoid secrets); not auto-sent, so not directly CSRF-prone",
              ],
            },
            {
              cellsAr: [
                "`sessionStorage`",
                "~5 MiB لكل أصل",
                "عمر التبويب فقط؛ معزول لكل تبويب",
                "متزامن (`sync`)",
                "مكشوف لـXSS داخل التبويب؛ غير مرسل تلقائيًا",
              ],
              cellsEn: [
                "`sessionStorage`",
                "~5 MiB per origin",
                "Tab lifetime only; isolated per tab",
                "Synchronous",
                "Readable by XSS in that tab; not auto-sent",
              ],
            },
            {
              cellsAr: [
                "Cookies",
                "~4 KiB لكل كوكي",
                "جلسة أو `Max-Age`/`Expires`؛ تُرسل مع HTTP",
                "متزامن عبر `document.cookie` (غير متاح مع `HttpOnly`)",
                "`HttpOnly` يحجب القراءة من XSS؛ معرّض لـCSRF ما لم تُضبط `SameSite` ورموز الحماية",
              ],
              cellsEn: [
                "Cookies",
                "~4 KiB per cookie",
                "Session or `Max-Age`/`Expires`; sent on HTTP",
                "Sync via `document.cookie` (blocked by `HttpOnly`)",
                "`HttpOnly` shields from XSS reads; CSRF-prone unless mitigated with `SameSite` / tokens",
              ],
            },
            {
              cellsAr: [
                "`IndexedDB`",
                "عشرات الميغابايت إلى نسبة من القرص (خاضع للحصة)",
                "دائم (قد يُمسح تحت ضغط التخزين)؛ لكل أصل",
                "غير متزامن (`async` / أحداث)",
                "مكشوف لـXSS؛ غير مرسل تلقائيًا مع HTTP",
              ],
              cellsEn: [
                "`IndexedDB`",
                "Tens of MiB to disk quota fraction",
                "Persistent (subject to eviction); per origin",
                "Asynchronous (event/request-based)",
                "Readable by XSS; not auto-sent with HTTP requests",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا تخزّن رموز المصادقة الحساسة في `localStorage` إن أمكن",
            en: "Avoid storing sensitive session tokens in `localStorage`",
          },
          body: {
            ar: "وفق إرشادات **OWASP**، أي ثغرة XSS واحدة في تطبيقك أو في سكربت طرف ثالث تمنح المهاجم صلاحية قراءة كل محتوى `localStorage` و`sessionStorage` فورًا. للجلسات والرموز الحساسة، فضّل ملفات تعريف ارتباط **`HttpOnly; Secure; SameSite=Lax`** (أو `Strict`) تُدار من الخادم.",
            en: "Per **OWASP** guidance, a single XSS bug in your app or a third-party script lets an attacker read every key in `localStorage` and `sessionStorage`. For session tokens and sensitive credentials, prefer server-set **`HttpOnly; Secure; SameSite=Lax`** (or `Strict`) cookies.",
          },
        },
      },
      {
        title: {
          ar: "التخزين الآمن بصيغة JSON مع `try/catch`",
          en: "Safe JSON storage wrapped in `try/catch`",
        },
        paragraphs: {
          ar: [
            "واجهة `localStorage` لا ترمي أخطاء فقط عند امتلاء الحصة (**`QuotaExceededError`**)، بل قد ترمي **`SecurityError`** أيضًا في الوضع الخاص المقيّد، أو داخل `iframe` معزول (`sandbox` بأصل `null` بلا `allow-same-origin`)، أو عند تعطيل التخزين في إعدادات المتصفح. كما أن `JSON.parse()` ترمي `SyntaxError` إذا كانت القيمة المخزنة تالفة أو عُدِّلت يدويًا.",
            "لذلك من الممارسات القياسية تغليف عمليات `getItem` و`setItem` و`removeItem` بدوال مساعدة تستخدم `try/catch` مع قيمة افتراضية (`fallback`) أو ذاكرة بديلة داخل `Map` (`in-memory fallback`) حتى لا يتعطّل التطبيق أبدًا.",
          ],
          en: [
            "`localStorage` does not only throw when full (**`QuotaExceededError`**); accessing it can also throw **`SecurityError`** in restricted private browsing, inside a sandboxed null-origin `iframe` (without `allow-same-origin`), or when users block storage. In addition, `JSON.parse()` throws `SyntaxError` if a stored string is corrupted or manually altered.",
            "As a standard defensive pattern, wrap `getItem`, `setItem`, and `removeItem` in helper functions with `try/catch` and an explicit fallback (either a default value or an in-memory `Map`) so your app degrades gracefully instead of crashing.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// غلاف رشيق: ينجو من QuotaExceededError وSecurityError وJSON سيئ
const memoryFallback = new Map();

function readJson(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return memoryFallback.has(key) ? memoryFallback.get(key) : fallback;
    return JSON.parse(raw);
  } catch {
    return memoryFallback.has(key) ? memoryFallback.get(key) : fallback;
  }
}

function writeJson(key, value) {
  memoryFallback.set(key, value);
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return { ok: true, persisted: true };
  } catch (err) {
    // حصة تجاوزت أو تخزين محظور — احتفظ بالقيمة في الذاكرة لهذه الجلسة
    return { ok: true, persisted: false, reason: err instanceof Error ? err.name : "StorageError" };
  }
}

writeJson("prefs", { theme: "dark", lang: "ar" });
console.log(readJson("prefs", { theme: "light" }));`,
          expectedOutput: "{ theme: 'dark', lang: 'ar' }",
          explanation: {
            ar: "تحمي هذه الدالتان التطبيق من الأخطاء المتوقعة في المتصفحات المقيدة، وتفصلان بين نجاح الحفظ في الذاكرة ونجاح الحفظ الدائم في القرص.",
            en: "These helpers protect the app in restricted browsers and clearly distinguish in-memory success from durable persistence.",
          },
        },
      },
      {
        title: {
          ar: "مزامنة التبويبات عبر حدث `storage`",
          en: "Cross-tab synchronization with the `storage` event",
        },
        paragraphs: {
          ar: [
            "عندما يعدّل تبويب ما قيمةً في `localStorage`، يطلق المتصفح حدث **`storage`** على الكائن `window` في **جميع التبويبات الأخرى** المفتوحة على نفس الأصل، **وليس** في التبويب الذي أجرى التعديل نفسه. هذا التصميم يمنع حلقات التحديث اللانهائية داخل الصفحة الواحدة.",
            "يحتوي كائن الحدث `StorageEvent` على الخصائص: `key` (المفتاح الذي تغيّر، أو `null` عند استدعاء `clear()`)، و`oldValue`، و`newValue`، و`url`، و`storageArea`. تذكّر أن تمرّر `newValue` عبر `try/catch` قبل تحليله بـ`JSON.parse()` لأن أي تبويب أو إضافة قد تعدّل المفتاح بقيمة نصية غير متوقعة.",
          ],
          en: [
            "Whenever a tab mutates `localStorage`, the browser dispatches a **`storage`** event on `window` in **every other same-origin tab** — **not** in the tab that made the change. That prevents self-triggering update loops inside the originating document.",
            "The `StorageEvent` object exposes `key` (or `null` after `clear()`), `oldValue`, `newValue`, `url`, and `storageArea`. Always parse `newValue` inside `try/catch` because another tab or browser extension may write unexpected text.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `window.addEventListener("storage", (event) => {
  if (event.storageArea !== window.localStorage) return;
  if (event.key !== "theme") return;

  // ينطلق في تبويبات أخرى لنفس الأصل فقط
  console.log("Theme synced from another tab:", event.oldValue, "->", event.newValue);
  if (event.newValue === "dark" || event.newValue === "light") {
    document.documentElement.dataset.theme = event.newValue;
  }
});`,
          expectedOutput: "في التبويب الآخر فقط عند تغيير السمة إلى dark:\nTheme synced from another tab: light -> dark\nويصبح <html data-theme=\"dark\">",
          explanation: {
            ar: "التحقق من `event.storageArea` و`event.key` وتقييد القيم المسموحة (`dark` أو `light`) يمنع أخطاء غير متوقعة أو تعديلات غير صالحة من التبويبات الأخرى.",
            en: "Checking `event.storageArea`, `event.key`, and allowlisting expected values prevents unexpected state changes from other tabs.",
          },
        },
      },
      {
        title: {
          ar: "تحليل الروابط بـ`URL` و`URLSearchParams` وحظر `javascript:`",
          en: "Parsing URLs with `URL` and `URLSearchParams` (blocking `javascript:` URLs)",
        },
        paragraphs: {
          ar: [
            "تقطيع الروابط يدويًا بـ`split('?')` أو التعبيرات النمطية مصدر شائع للأخطاء والثغرات. يوفّر معيار **WHATWG URL** الكائن **`URL`** لتحليل وبناء الروابط بدقة، مع الكائن **`URLSearchParams`** لإدارة معاملات الاستعلام (`query parameters`) والترميز التلقائي (`percent-encoding`).",
            "من الناحية الأمنية، إذا قبلت رابطًا من مدخلات مستخدم أو استجابة API ثم وضعته في `a.href`، يجب أن **تحلّله بـ`new URL(input, window.location.origin)` وتتحقق من قائمة البروتوكولات المسموحة (`allowlist`)** مثل `https:` و`http:` (و`mailto:` عند الحاجة). إغفال هذا الفحص يسمح بروابط خطرة مثل `javascript:alert(1)` أو `data:text/html,...`.",
          ],
          en: [
            "Hand-parsing URLs with `split('?')` or regular expressions is fragile and security-prone. The **WHATWG URL Standard** provides **`URL`** for accurate parsing and resolution, paired with **`URLSearchParams`** for safe query string manipulation and automatic percent-encoding.",
            "Security-wise, whenever you accept a URL from user input or an API response and assign it to `a.href`, **parse it with `new URL(input, window.location.origin)` and check a strict protocol allowlist** such as `https:` and `http:` (plus `mailto:` if needed). Skipping this check allows dangerous `javascript:` or `data:` URLs.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const ALLOWED_PROTOCOLS = new Set(["https:", "http:"]);

function getSafeHttpUrl(rawInput, base = "https://sanad.academy") {
  try {
    const parsed = new URL(rawInput, base);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return null; // يحظر javascript: وdata: وvbscript: وغيرها
    }
    return parsed;
  } catch {
    return null;
  }
}

const searchUrl = getSafeHttpUrl("/courses?track=js");
if (searchUrl) {
  searchUrl.searchParams.set("page", "2");
  searchUrl.searchParams.set("q", "arrays & maps");
  console.log(searchUrl.toString());
  // "https://sanad.academy/courses?track=js&page=2&q=arrays+%26+maps"
}

console.log(getSafeHttpUrl("javascript:alert(1)")); // null`,
          expectedOutput: `https://sanad.academy/courses?track=js&page=2&q=arrays+%26+maps
null`,
          explanation: {
            ar: "`new URL()` يطبّع البروتوكول إلى أحرف صغيرة ويفرغ المسافات الخبيثة، لذا فإن التحقق من `ALLOWED_PROTOCOLS.has(parsed.protocol)` يغلق باب روابط `javascript:` و`data:`.",
            en: "`new URL()` normalizes the scheme to lowercase and strips control whitespace, so checking `ALLOWED_PROTOCOLS.has(parsed.protocol)` reliably blocks `javascript:` and `data:` links.",
          },
        },
      },
      {
        title: {
          ar: "نظرة عامة على `history.pushState` وتنقل تطبيقات الصفحة الواحدة (SPA)",
          en: "Overview of `history.pushState` and SPA navigation",
        },
        paragraphs: {
          ar: [
            'تتيح **History API** تعديل شريط عنوان المتصفح وإضافة مدخلات في سجل التصفح دون إعادة تحميل الصفحة بالكامل، وهو الأساس الذي تقوم عليه موجّهات تطبيقات الصفحة الواحدة (`SPA routers`). تستقبل الدالة **`history.pushState(state, unused, url)`** كائن حالة قابلًا للنسخ الهيكلي (`structured clone`)، ومعامل عنوان تاريخي يُمرَّر عادةً `""`، ومسارًا نسبيًا **يجب أن ينتمي إلى نفس الأصل** وإلا رمى المتصفح `SecurityError`.',
            "لا يطلق `pushState` الحدث `popstate` تلقائيًا؛ يُطلق **`popstate`** فقط عندما يضغط المستخدم زر الرجوع أو التقدّم في المتصفح (أو عند استدعاء `history.back()`). أما لتعديل الحالة الحالية دون إضافة خطوة جديدة في السجل فتُستخدم **`history.replaceState()`**.",
          ],
          en: [
            'The **History API** lets scripts update the address bar and add entries to session history without a full page reload — the foundation of single-page application (`SPA`) routers. **`history.pushState(state, unused, url)`** accepts a structured-cloneable state object, a legacy unused title parameter (pass `""`), and a URL that **must be same-origin** or the browser throws `SecurityError`.',
            "`pushState` does not fire the `popstate` event; **`popstate`** only fires when the user clicks Back/Forward (or when `history.back()`/`go()` runs). Use **`history.replaceState()`** to update the current history entry without adding a new one.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// حدّث مرشح استعلام URL دون إعادة تحميل الصفحة
function navigateToFilter(level) {
  const next = new URL(window.location.href);
  next.searchParams.set("level", level);
  // أبقِ URL نفس الأصل؛ مرّر "" لوسيط العنوان القديم غير المستخدم
  window.history.pushState({ level }, "", next);
}

window.addEventListener("popstate", (event) => {
  const level = event.state?.level ?? "all";
  console.log("Restored filter from history:", level);
});`,
          expectedOutput: "navigateToFilter('advanced') ← يصبح الرابط ?level=advanced دون إعادة تحميل\nعند زر الرجوع:\nRestored filter from history: advanced",
          explanation: {
            ar: "نمرّر كائن `URL` من نفس الأصل إلى `pushState` ونستمع لحدث `popstate` لإعادة مزامنة الواجهة عند استخدام زري الرجوع والتقدم.",
            en: "Passing a same-origin `URL` to `pushState` and handling `popstate` keeps UI state synchronized with Back and Forward navigation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تخزين كائن مباشرةً في `localStorage` دون `JSON.stringify`",
          en: "Storing an object directly without `JSON.stringify`",
        },
        body: {
          ar: "لأن Web Storage يقبل سلاسل نصية فقط، فإن `localStorage.setItem('user', { name: 'Ali' })` سيحفظ النص `\"[object Object]\"` وتضيع البيانات. استخدم `JSON.stringify` عند الكتابة و`JSON.parse` داخل `try/catch` عند القراءة.",
          en: "Because Web Storage only holds strings, `localStorage.setItem('user', { name: 'Ali' })` stores `\"[object Object]\"`. Always serialize with `JSON.stringify` and parse inside `try/catch`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توقع إطلاق حدث `storage` في نفس التبويب",
          en: "Expecting the `storage` event to fire in the same tab",
        },
        body: {
          ar: "لا يُطلق المتصفح `storage` في التبويب الذي استدعى `setItem`؛ بل في التبويبات الأخرى من نفس الأصل فقط. لتحديث نفس التبويب حدّث الحالة محليًا أو أطلق حدثًا مخصّصًا (`CustomEvent`).",
          en: "The `storage` event only fires in other same-origin tabs, never in the tab that called `setItem`. Update the current tab directly or dispatch a `CustomEvent`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مُحقّق روابط آمن وباني استعلام",
          en: "Exercise: safe URL validator and query builder",
        },
        prompt: {
          ar: "اكتب دالة `buildSafeCourseUrl(rawBase, params)` تتحقق من أن الرابط ينتمي إلى `http:` أو `https:` فقط، ثم تضيف كل أزواج `[key, value]` غير الفارغة من الكائن `params` عبر `URLSearchParams` وتُرجع الرابط النصي أو `null` إذا كان الرابط غير صالح أو خطيرًا.",
          en: "Write `buildSafeCourseUrl(rawBase, params)` that accepts only `http:` or `https:` URLs, appends every non-empty `[key, value]` pair from `params` using `URLSearchParams`, and returns the resulting URL string or `null` if invalid or unsafe.",
        },
        requirements: {
          ar: [
            "ارفض `javascript:` و`data:` وأي بروتوكول آخر غير `http:` و`https:`.",
            "استخدم `URL` و`URLSearchParams` ولا تجمع النصوص يدويًا بـ`?` و`&`.",
            "التقط الأخطاء في `try/catch` وأرجع `null` للروابط التالفة.",
          ],
          en: [
            "Reject `javascript:`, `data:`, and any scheme other than `http:` or `https:`.",
            "Use `URL` and `URLSearchParams` rather than manual string concatenation.",
            "Catch malformed input in `try/catch` and return `null`.",
          ],
        },
        hint: {
          ar: "تحقق من `new Set(['https:', 'http:']).has(url.protocol)` واستخدم `Object.entries(params)` مع `url.searchParams.set`.",
          en: "Check `new Set(['https:', 'http:']).has(url.protocol)` and iterate `Object.entries(params)` with `url.searchParams.set`.",
        },
        solution: {
          language: "JavaScript",
          code: `function buildSafeCourseUrl(rawBase, params = {}) {
  const allowed = new Set(["https:", "http:"]);
  try {
    const url = new URL(rawBase, "https://sanad.academy");
    if (!allowed.has(url.protocol)) return null;
    for (const [key, value] of Object.entries(params)) {
      if (value !== null && value !== undefined && String(value) !== "") {
        url.searchParams.set(key, String(value));
      }
    }
    return url.toString();
  } catch {
    return null;
  }
}

console.log(buildSafeCourseUrl("/learn", { course: "js", topic: "url & storage", empty: "" }));
console.log(buildSafeCourseUrl("javascript:alert(1)", { x: 1 }));`,
          explanation: {
            ar: "`URL` تضمن تحليلًا قياسيًا وفحصًا موثوقًا للبروتوكول، و`URLSearchParams` تتولى الترميز الصحيح تلقائيًا.",
            en: "`URL` guarantees standard parsing and reliable scheme checking, while `URLSearchParams` handles encoding automatically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختر `localStorage` للتفضيلات غير الحساسة، و`sessionStorage` لحالة التبويب المؤقتة، وCookies بـ`HttpOnly; Secure; SameSite` للجلسات، و`IndexedDB` للبيانات الكبيرة غير المتزامنة.",
      "غلّف دائمًا `localStorage` و`JSON.parse` بـ`try/catch` مع بديل في الذاكرة.",
      "حدث `storage` يُطلق في التبويبات الأخرى من نفس الأصل فقط.",
      "استخدم `URL` و`URLSearchParams` مع قائمة بيضاء للبروتوكولات (`https:`/`http:`) لحظر روابط `javascript:`.",
      "`history.pushState` يحدّث المسار ضمن نفس الأصل دون إعادة تحميل الصفحة، بينما يطلق الرجوع/التقدم الحدث `popstate`.",
    ],
    takeawaysEn: [
      "Use `localStorage` for non-sensitive preferences, `sessionStorage` for per-tab state, `HttpOnly; Secure; SameSite` cookies for sessions, and `IndexedDB` for large async data.",
      "Always wrap `localStorage` and `JSON.parse` in `try/catch` with an in-memory fallback.",
      "The `storage` event fires only in other same-origin tabs.",
      "Use `URL` and `URLSearchParams` with a strict protocol allowlist (`https:`/`http:`) to block `javascript:` URLs.",
      "`history.pushState` updates same-origin URLs without reloading; Back/Forward triggers `popstate`.",
    ],
    glossary: [
      {
        term: "Same-Origin Policy",
        definition: {
          ar: "سياسة أمنية في المتصفح تقيّد وصول الصفحات إلى البيانات التي تشترك في نفس البروتوكول والمضيف والمنفذ.",
          en: "A browser security policy restricting access to data and scripts sharing the same scheme, host, and port.",
        },
      },
      {
        term: "QuotaExceededError",
        definition: {
          ar: "استثناء يُرمى عندما تتجاوز عملية الكتابة المساحة المخصصة للتخزين في المتصفح.",
          en: "An exception thrown when a storage write exceeds the browser's allocated quota.",
        },
      },
      {
        term: "Protocol allowlist",
        definition: {
          ar: "قائمة صريحة بالبروتوكولات الآمنة المسموح بها (مثل `https:` و`http:`) لرفض كل ما عداها كـ`javascript:`.",
          en: "An explicit list of permitted URL schemes (such as `https:` and `http:`) that rejects everything else, including `javascript:`.",
        },
      },
    ],
    playgroundMode: "html",
    code: `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: system-ui, sans-serif; margin: 1rem; background: #0f172a; color: #e2e8f0; }
      .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 1rem; margin-bottom: 1rem; }
      input, select, button { padding: 0.45rem 0.65rem; border-radius: 6px; border: 1px solid #475569; background: #0f172a; color: #f8fafc; }
      button { background: #2563eb; border-color: #2563eb; cursor: pointer; }
      .row { display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center; margin-top: 0.5rem; }
      .ok { color: #4ade80; }
      .bad { color: #f87171; }
      pre { background: #020617; padding: 0.75rem; border-radius: 6px; overflow-x: auto; direction: ltr; text-align: left; }
    </style>
  </head>
  <body>
    <div class="card">
      <h3>1. تخزين JSON آمن (مع بديل في الذاكرة)</h3>
      <div class="row">
        <input id="noteInput" placeholder="اكتب ملاحظة..." value="تعلم Web Storage" />
        <button id="saveBtn">حفظ</button>
        <button id="loadBtn">قراءة</button>
      </div>
      <pre id="storageOut"></pre>
    </div>

    <div class="card">
      <h3>2. فاحص الروابط الآمن (URL + Protocol Allowlist)</h3>
      <div class="row">
        <input id="urlInput" style="min-width: 260px" value="javascript:alert(1)" />
        <input id="queryInput" placeholder="بحث q" value="js & html" />
        <button id="checkUrlBtn">تحقق وابنِ الرابط</button>
      </div>
      <pre id="urlOut"></pre>
    </div>

    <script>
      const mem = new Map();
      const storageOut = document.getElementById("storageOut");
      const urlOut = document.getElementById("urlOut");

      function safeWrite(key, val) {
        mem.set(key, val);
        try {
          window.localStorage.setItem(key, JSON.stringify(val));
          return { persisted: true, mode: "localStorage" };
        } catch (err) {
          return { persisted: false, mode: "memory-fallback", reason: err.name || "Blocked" };
        }
      }

      function safeRead(key, fallback) {
        try {
          const raw = window.localStorage.getItem(key);
          if (raw !== null) return JSON.parse(raw);
        } catch {
          // صندوق رمل مقيد / وضع خاص يرجع لـMap
        }
        return mem.has(key) ? mem.get(key) : fallback;
      }

      document.getElementById("saveBtn").addEventListener("click", () => {
        const payload = { text: document.getElementById("noteInput").value, at: new Date().toISOString() };
        const status = safeWrite("sanad_demo_note", payload);
        storageOut.textContent = JSON.stringify({ status, payload }, null, 2);
      });

      document.getElementById("loadBtn").addEventListener("click", () => {
        const data = safeRead("sanad_demo_note", { text: "(لا يوجد بعد)" });
        storageOut.textContent = JSON.stringify(data, null, 2);
      });

      document.getElementById("checkUrlBtn").addEventListener("click", () => {
        const raw = document.getElementById("urlInput").value.trim();
        const q = document.getElementById("queryInput").value.trim();
        const allowed = new Set(["https:", "http:"]);
        try {
          const parsed = new URL(raw, "https://sanad.academy");
          if (!allowed.has(parsed.protocol)) {
            urlOut.className = "bad";
            urlOut.textContent = "BLOCKED unsafe protocol: " + parsed.protocol;
            return;
          }
          if (q) parsed.searchParams.set("q", q);
          urlOut.className = "ok";
          urlOut.textContent = "SAFE URL: " + parsed.toString();
        } catch {
          urlOut.className = "bad";
          urlOut.textContent = "INVALID URL format";
        }
      });

      document.getElementById("checkUrlBtn").click();
      document.getElementById("saveBtn").click();
    </script>
  </body>
</html>`,
    quiz: [
      {
        questionAr:
          "أي آلية تخزين توفّر واجهة غير متزامنة بسعة كبيرة ومناسبة للتطبيقات التي تعمل دون اتصال؟",
        questionEn:
          "Which storage mechanism provides an asynchronous API with large capacity suited for offline-first apps?",
        optionsAr: [
          "`localStorage`",
          "`IndexedDB`",
          "Cookies",
          "`sessionStorage`",
        ],
        optionsEn: [
          "`localStorage`",
          "`IndexedDB`",
          "Cookies",
          "`sessionStorage`",
        ],
        answer: 1,
        explanationAr:
          "`IndexedDB` هي قاعدة بيانات كائنات غير متزامنة بسعة أكبر بكثير من Web Storage وCookies، بينما البقية متزامنة أو محدودة الحجم.",
        explanationEn:
          "`IndexedDB` is an asynchronous object database with far larger capacity than Web Storage or cookies.",
      },
      {
        questionAr:
          "متى يُطلق حدث `storage` عند استدعاء `localStorage.setItem('theme', 'dark')`؟",
        questionEn:
          "When does the `storage` event fire after calling `localStorage.setItem('theme', 'dark')`?",
        optionsAr: [
          "في التبويبات الأخرى المفتوحة على نفس الأصل فقط.",
          "في نفس التبويب الذي استدعى `setItem` فقط.",
          "في كل النطاقات المفتوحة في المتصفح.",
          "لا يُطلق إلا بعد إعادة تحميل الصفحة.",
        ],
        optionsEn: [
          "Only in other open tabs of the same origin.",
          "Only in the tab that called `setItem`.",
          "Across all origins open in the browser.",
          "Only after reloading the page.",
        ],
        answer: 0,
        explanationAr:
          "وفق مواصفة Web Storage لا يُطلق `storage` في الوثيقة التي أجرت التعديل لتفادي حلقات التحديث الذاتية.",
        explanationEn:
          "Per the Web Storage spec, `storage` fires only in other same-origin documents, never the tab that performed the write.",
      },
      {
        questionAr:
          "لماذا نتحقق من `parsed.protocol` عبر قائمة بيضاء مثل `https:` و`http:` بعد `new URL(input)`؟",
        questionEn:
          "Why do we validate `parsed.protocol` against an allowlist like `https:` and `http:` after `new URL(input)`?",
        optionsAr: [
          "لتقليل حجم ملفات CSS.",
          "لتفعيل حدث `popstate` تلقائيًا.",
          "لحظر روابط خطرة مثل `javascript:` أو `data:` قبل وضعها في `href`.",
          "لأن `URLSearchParams` لا يعمل مع `https:`.",
        ],
        optionsEn: [
          "To reduce CSS bundle size.",
          "To trigger the `popstate` event automatically.",
          "To block dangerous schemes like `javascript:` or `data:` before assigning them to `href`.",
          "Because `URLSearchParams` does not support `https:`.",
        ],
        answer: 2,
        explanationAr:
          "إنشاء `new URL('javascript:alert(1)')` ينجح نحويًا لأنها URL صالحة، لذا لا بد من قائمة بيضاء للبروتوكولات المسموحة.",
        explanationEn:
          "`new URL('javascript:alert(1)')` parses as a valid URL, so checking an explicit protocol allowlist is essential.",
      },
      {
        questionAr:
          "أي رايات cookies هي الأنسب لحماية رمز جلسة من القراءة عبر XSS وتقليل خطر CSRF؟",
        questionEn:
          "Which cookie attributes best protect a session token from XSS reads and reduce CSRF risk?",
        optionsAr: [
          "`SameSite=None` فقط بدون `Secure`.",
          "تخزين الرمز في `localStorage` بدل الكوكي.",
          "إضافة `Max-Age=999999999` فقط.",
          "`HttpOnly; Secure; SameSite=Lax` (أو `Strict`).",
        ],
        optionsEn: [
          "`SameSite=None` without `Secure`.",
          "Storing the token in `localStorage` instead of a cookie.",
          "Setting only `Max-Age=999999999`.",
          "`HttpOnly; Secure; SameSite=Lax` (or `Strict`).",
        ],
        answer: 3,
        explanationAr:
          "`HttpOnly` تمنع `document.cookie` من قراءته، و`Secure` تقصره على HTTPS، و`SameSite=Lax/Strict` تقيد إرساله عبر المواقع.",
        explanationEn:
          "`HttpOnly` blocks JS access via `document.cookie`, `Secure` restricts transport to HTTPS, and `SameSite=Lax/Strict` limits cross-site sending.",
      },
    ],
  },
  {
    slug: "fetch-and-http-basics",
    titleAr:
      "أساسيات HTTP و`fetch()`: الاستجابات، CORS، الإلغاء بـ`AbortController` وإعادة المحاولة",
    titleEn:
      "HTTP basics and `fetch()`: responses, CORS, `AbortController`, and retries",
    summaryAr:
      "تشريح طلب واستجابة HTTP (الطرق، الترويسات، رموز الحالة، وخاصية `Idempotency`)، واستخدام `fetch()` ولماذا لا ترفض الوعود عند `404`/`500` (ضرورة فحص `res.ok`)، وطرق قراءة الجسم (`json`/`text`/`blob`)، وفهم سياسة الأصل الواحد وCORS وطلبات `OPTIONS` المسبقة و`credentials`، والمهل والإلغاء بـ`AbortController`، ومفهوم التراجع الأسي (`exponential backoff`)، وتنبيه أمني بعدم تضمين أسرار API في شيفرة الواجهة.",
    summaryEn:
      "HTTP anatomy (methods, headers, status codes, idempotency), using `fetch()` and why HTTP 404/500 responses do not reject (always check `res.ok`), reading bodies with `json()`/`text()`/`blob()`, CORS and the Same-Origin Policy including `OPTIONS` preflights and `credentials`, cancellation and timeouts via `AbortController`, an overview of exponential backoff, and a security callout against embedding API secrets in frontend JS.",
    duration: "80 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
    prerequisitesAr: [
      "الوعود (`Promise`) و`async`/`await` ومعالجة الأخطاء بـ`try/catch`.",
      "مفهوم JSON وأساسيات كائنات JavaScript.",
    ],
    prerequisitesEn: [
      "Promises, `async`/`await`, and `try/catch` error handling.",
      "JSON serialization and basic JavaScript objects.",
    ],
    objectivesAr: [
      "تمييز طرق HTTP الرئيسية (`GET`/`POST`/`PUT`/`PATCH`/`DELETE`) ومفهوم الـ`Idempotency` وفئات رموز الحالة (`2xx`، `4xx`، `5xx`).",
      "كتابة طلبات `fetch()` صحيحة تتحقق من `res.ok` وتقرأ الجسم بالطريقة المناسبة (`json()`/`text()`/`blob()`).",
      "تفسير أخطاء CORS ومتى يرسل المتصفح طلب `OPTIONS` المسبق (`preflight`) وكيف يؤثر `credentials`.",
      "تطبيق مهلة زمنية وإلغاء للطلبات عبر `AbortController` وفهم متى نستخدم إعادة المحاولة بتراجع أسي دون تسريب أسرار API.",
    ],
    objectivesEn: [
      "Distinguish core HTTP methods (`GET`/`POST`/`PUT`/`PATCH`/`DELETE`), idempotency, and status code classes (`2xx`, `4xx`, `5xx`).",
      "Write robust `fetch()` calls that check `res.ok` and consume response bodies with `json()`, `text()`, or `blob()`.",
      "Diagnose CORS errors, understand when browsers send an `OPTIONS` preflight, and configure `credentials` safely.",
      "Cancel and time out requests with `AbortController`, apply exponential backoff conceptually, and keep API secrets out of frontend bundles.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        "title": {
          "ar": "تمهيد لازم: Promise في خمس دقائق قبل fetch",
          "en": "Essential primer: Promise in five minutes before fetch"
        },
        "paragraphs": {
          "ar": [
            "دالة fetch لا تعيد البيانات فورًا بل تعيد وعدًا (Promise): كائنًا يمثل نتيجة ستأتي لاحقًا، إما نجاحًا بقيمة أو فشلًا بخطأ. كلمة await تعني: انتظر هذا الوعد حتى يستقر ثم تابع، وهي لا تعمل إلا داخل دالة معلّمة بـasync. بهاتين الكلمتين فقط تستطيع قراءة كل أمثلة هذا الدرس، والتعمق في داخل الوعد يأتي في درسه المخصص لاحقًا.",
            "جرّب المثال أدناه في Console المتصفح أو Node: الدالة تنتظر ثانية واحدة محاكاةً لطلب شبكة ثم تطبع النتيجة، ولاحظ أن سطر البداية يطبع فورًا قبل النتيجة؛ هذا هو جوهر عدم التزامن: الكود لا يتجمد منتظرًا، بل يسجّل ما سيفعله عند وصول النتيجة ويكمل."
          ],
          "en": [
            "fetch does not return data immediately; it returns a Promise—an object representing a result that arrives later, either fulfilled with a value or rejected with an error. The await keyword means: wait for this promise to settle, then continue, and it works only inside a function marked async. With just these two words you can read every example in this lesson; the deep dive into promise internals comes in its dedicated lesson later.",
            "Try the example below in the browser Console or Node: the function waits one second simulating a network request, then prints the result—and notice the start line prints immediately, before the result. That is the essence of asynchrony: code does not freeze waiting; it registers what to do when the result arrives and moves on."
          ]
        },
        "code": {
          "language": "javascript",
          "snippet": "// وعد يتحقق بعد ثانية واحدة، محاكاة لطلب شبكة\nfunction fakeFetch() {\n  return new Promise((resolve) => {\n    setTimeout(() => resolve(\"وصلت البيانات\"), 1000);\n  });\n}\n\nasync function main() {\n  console.log(\"بدأ الطلب\");\n  const result = await fakeFetch(); // انتظر الوعد هنا\n  console.log(result);\n}\nmain();",
          "explanation": {
            "ar": "وعد واحد وانتظار واحد؛ وترتيب الطباعة هو الدرس: البداية فورًا، والنتيجة عند وصولها، دون تجميد بقية الصفحة.",
            "en": "One promise, one await; and the print order is the lesson: the start immediately, the result when it arrives, without freezing the rest of the page."
          },
          "expectedOutput": "بدأ الطلب\nوصلت البيانات"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "إذا نسيت await ستحصل على كائن الوعد نفسه مطبوعًا بدل البيانات؛ هذا الخطأ الشهير علامته أنك طبعت الوعد لا نتيجته.",
            "en": "If you forget await you will print the promise object itself instead of the data; that famous mistake's signature is printing the promise, not its result."
          }
        }
      },
      {
        title: {
          ar: "تشريح HTTP: الطرق، الترويسات، رموز الحالة، و`Idempotency`",
          en: "HTTP anatomy: methods, headers, status codes, and idempotency",
        },
        paragraphs: {
          ar: [
            "يتكوّن طلب HTTP من **طريقة (`method`)** ورابط وترويسات (**headers** مثل `Content-Type` و`Accept` و`Authorization`) وجسم اختياري (`body`). وتُرجع الاستجابة رمز حالة رقمي (**status code**) وترويسات وجسمًا. تُعدّ الطريقة **`idempotent`** إذا كان تكرار نفس الطلب عدة مرات يُنتج نفس حالة الخادم النهائية (مثل `GET` و`PUT` و`DELETE`)؛ أما `POST` فليست `idempotent` في العادة لأن تكرارها قد ينشئ سجلًا مكررًا أو يكرر عملية دفع.",
            "تنقسم رموز الحالة إلى خمس فئات: `1xx` معلوماتية، `2xx` نجاح (`200 OK`، `201 Created`، `204 No Content`)، `3xx` إعادة توجيه (`304 Not Modified`)، `4xx` أخطاء العميل (`400 Bad Request`، `401 Unauthorized`، `403 Forbidden`، `404 Not Found`، `429 Too Many Requests`)، و`5xx` أخطاء الخادم (`500 Internal Server Error`، `503 Service Unavailable`).",
          ],
          en: [
            "An HTTP request consists of a **method**, target URL, **headers** (such as `Content-Type`, `Accept`, and `Authorization`), and an optional body. The response returns a numeric **status code**, headers, and body. A method is **idempotent** when repeating the identical request leaves server state the same as executing it once (`GET`, `PUT`, `DELETE`); `POST` is typically non-idempotent because repeating it can create duplicate records or payments.",
            "Status codes fall into five classes: `1xx` informational, `2xx` success (`200 OK`, `201 Created`, `204 No Content`), `3xx` redirection (`304 Not Modified`), `4xx` client errors (`400`, `401`, `403`, `404`, `429 Too Many Requests`), and `5xx` server errors (`500`, `503`).",
          ],
        },
        table: {
          title: {
            ar: "طرق HTTP الشائعة وخاصية التكرار الآمن (`Idempotency`)",
            en: "Common HTTP methods and idempotency",
          },
          headers: {
            ar: ["الطريقة", "الغرض", "آمنة (`Safe`)", "`Idempotent`"],
            en: ["Method", "Purpose", "Safe", "Idempotent"],
          },
          rows: [
            {
              cellsAr: [
                "`GET`",
                "قراءة مورد دون تغيير حالة الخادم",
                "نعم",
                "نعم",
              ],
              cellsEn: [
                "`GET`",
                "Read a resource without side effects",
                "Yes",
                "Yes",
              ],
            },
            {
              cellsAr: [
                "`POST`",
                "إنشاء مورد أو تشغيل إجراء",
                "لا",
                "لا (عادةً)",
              ],
              cellsEn: [
                "`POST`",
                "Create a resource or trigger an action",
                "No",
                "No (typically)",
              ],
            },
            {
              cellsAr: ["`PUT`", "استبدال مورد بالكامل", "لا", "نعم"],
              cellsEn: ["`PUT`", "Replace a resource completely", "No", "Yes"],
            },
            {
              cellsAr: [
                "`PATCH`",
                "تحديث جزئي لمورد",
                "لا",
                "ليس مضمونًا دائمًا",
              ],
              cellsEn: [
                "`PATCH`",
                "Partially update a resource",
                "No",
                "Not guaranteed",
              ],
            },
            {
              cellsAr: ["`DELETE`", "حذف مورد", "لا", "نعم"],
              cellsEn: ["`DELETE`", "Delete a resource", "No", "Yes"],
            },
          ],
        },
      },
      {
        title: {
          ar: "استخدام `fetch()`: لماذا لا ترفض عند `404`/`500` وقراءة الجسم",
          en: "Using `fetch()`: why 404/500 don't reject and reading response bodies",
        },
        paragraphs: {
          ar: [
            "أكثر مفاجأة تواجه المبتدئين مع `fetch()` وفق مواصفة **WHATWG Fetch**: الوعد **لا يُرفض (`reject`) إلا عند فشل الشبكة أو الإلغاء** (انقطاع الإنترنت، فشل DNS، حظر CORS، أو `AbortController`). أما استجابة `404 Not Found` أو `500 Internal Server Error` فهي استجابة HTTP مكتملة، لذا يُحلّ الوعد بنجاح (**fulfill**) وتكون قيمة **`res.ok === false`** (لأن `res.ok` تكون `true` فقط للحالات من `200` إلى `299`).",
            "لقراءة جسم الاستجابة (`ReadableStream`) يجب استدعاء إحدى الطرق غير المتزامنة: **`res.json()`** لبيانات JSON، أو **`res.text()`** للنص/HTML، أو **`res.blob()`** للصور والملفات الثنائية. تذكّر أن **جسم الاستجابة يُستهلك مرة واحدة فقط**؛ إذا ناديت `res.json()` ثم `res.text()` على نفس الكائن سيرمي خطأ `TypeError` ما لم تستخدم `res.clone()` مسبقًا.",
          ],
          en: [
            "The biggest surprise in the **WHATWG Fetch** spec is that the promise returned by `fetch()` **only rejects on network failures or aborts** (offline, DNS failure, CORS block, or `AbortController`). HTTP `404 Not Found` or `500 Internal Server Error` are valid HTTP responses, so `fetch()` **resolves** with **`res.ok === false`** (`res.ok` is `true` only for status `200–299`).",
            "To read the response body stream, call **`res.json()`**, **`res.text()`**, or **`res.blob()`**. Remember a response body can be **consumed only once**; calling `res.json()` and then `res.text()` throws a `TypeError` unless you call `res.clone()` beforehand.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: "// Toy fetch so this sketch runs without a server.\nglobalThis.fetch = async (url) => url.includes(\"missing\")\n  ? { ok: false, status: 404, statusText: \"Not Found\", text: async () => \"no such course\" }\n  : { ok: true, status: 200, json: async () => ({ slug: \"javascript\", title: \"JavaScript\" }) };\nasync function fetchCourse(slug) {\n  const res = await fetch(`/api/courses/${encodeURIComponent(slug)}`, {\n    headers: { Accept: \"application/json\" },\n  });\n\n  // افحص res.ok دائمًا — 404 و500 لا يرميان تلقائيًا!\n  if (!res.ok) {\n    const errorText = await res.text();\n    throw new Error(`HTTP ${res.status}: ${errorText || res.statusText}`);\n  }\n\n  return res.json();\n}\nconsole.log(await fetchCourse(\"javascript\"));\ntry { await fetchCourse(\"missing\"); } catch (e) { console.log(e.message); }",
          expectedOutput: "{ slug: 'javascript', title: 'JavaScript' }\nHTTP 404: no such course",
          explanation: {
            ar: "نستخدم `encodeURIComponent` لمنع حقن مسارات أو معاملات، ونفحص `res.ok` صراحةً قبل استدعاء `res.json()`.",
            en: "We encode path segments with `encodeURIComponent` and explicitly check `res.ok` before calling `res.json()`.",
          },
        },
      },
      {
        title: {
          ar: "سياسة الأصل الواحد وCORS وطلبات `OPTIONS` المسبقة و`credentials`",
          en: "Same-Origin Policy, CORS, preflight `OPTIONS`, and `credentials`",
        },
        paragraphs: {
          ar: [
            "تمنع **سياسة الأصل الواحد (`Same-Origin Policy`)** JavaScript من قراءة استجابات أصل مختلف (مختلف في البروتوكول أو المضيف أو المنفذ). تسمح آلية **CORS (`Cross-Origin Resource Sharing`)** للخادم بإعلان الأصول المسموح لها عبر ترويسة `Access-Control-Allow-Origin`. لاحظ أن CORS حماية **يفرضها المتصفح**، لا الخادم؛ لذا لا تحمي واجهة API من أدوات سطر الأوامر مثل `curl`.",
            'إذا كان الطلب غير بسيط (مثل إرسال `Content-Type: application/json`، أو ترويسة `Authorization` مخصّصة، أو طريقة `PUT`/`DELETE`)، يرسل المتصفح أولًا **طلب فحص مسبق (`preflight`)** بطريقة **`OPTIONS`** للتأكد من سماح الخادم قبل إرسال الطلب الفعلي. وإذا احتاج الطلب إرسال cookies عبر أصل مختلف، يجب ضبط **`credentials: "include"`** في الواجهة، وعلى الخادم إرجاع `Access-Control-Allow-Credentials: true` مع **أصل صريح محدد** (يُحظر استخدام النجمة `*` مع `credentials`).',
          ],
          en: [
            "The **Same-Origin Policy** stops JavaScript from reading responses from a different origin (scheme, host, or port). **CORS** lets servers opt in by sending headers like `Access-Control-Allow-Origin`. Remember CORS is enforced by the **browser**, not by the server — it does not replace authentication or protect APIs from `curl`.",
            'When a request is not a simple request (for instance, using `Content-Type: application/json`, a custom `Authorization` header, or `PUT`/`DELETE`), the browser first sends an **`OPTIONS` preflight** check. To send cookies cross-origin, pass **`credentials: "include"`** and have the server reply with `Access-Control-Allow-Credentials: true` and an **exact origin** (wildcard `*` is forbidden with credentials).',
          ],
        },
      },
      {
        title: {
          ar: "`AbortController` للمهل والإلغاء ونظرة عامة على `Exponential Backoff`",
          en: "`AbortController` timeouts/cancellation and exponential backoff overview",
        },
        paragraphs: {
          ar: [
            "لا يفرض `fetch()` مهلة زمنية افتراضية قصيرة، وقد يبقى طلب عالقًا طويلًا أو تتأخر استجابة قديمة فتستبدل نتيجة بحث أحدث (**race condition**). الحل القياسي هو **`AbortController`**: تمرّر `controller.signal` إلى `fetch()` وتستدعي `controller.abort()` عند تغيّر البحث أو مغادرة الصفحة أو انتهاء مؤقّت (أو استخدام **`AbortSignal.timeout(ms)`** في المتصفحات الحديثة).",
            "وعند حدوث أخطاء مؤقتة عابرة مثل **`429 Too Many Requests`** أو **`503 Service Unavailable`** في طلبات **`idempotent`** فقط (مثل `GET`)، نستخدم إعادة المحاولة بتراجع أسي مع عشوائية (**exponential backoff + jitter**): أي مضاعفة زمن الانتظار مع كل محاولة (مثل `200ms` ← `400ms` ← `800ms`) وإضافة تشتيت عشوائي صغير لمنع تدفق كل العملاء على الخادم في نفس اللحظة (`thundering herd`).",
          ],
          en: [
            "`fetch()` has no short built-in timeout, and slow stale requests can overwrite newer UI results (**race condition**). **`AbortController`** is the standard fix: pass `controller.signal` to `fetch()` and call `controller.abort()` when a search changes, a component unmounts, or a timer expires (modern browsers also support **`AbortSignal.timeout(ms)`**).",
            "For transient errors like **`429 Too Many Requests`** or **`503 Service Unavailable`** on **idempotent** requests (such as `GET`), apply **exponential backoff with jitter**: double the delay per retry (`200ms` → `400ms` → `800ms`) plus a small random offset so clients do not slam the recovering server all at once.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: "globalThis.fetch = async () => ({ ok: true, status: 200, json: async () => ({ ok: true }) });\nasync function fetchWithTimeout(url, { timeoutMs = 4000, ...options } = {}) {\n  const controller = new AbortController();\n  const timer = setTimeout(() => controller.abort(new DOMException(\"Timeout\", \"TimeoutError\")), timeoutMs);\n\n  try {\n    const res = await fetch(url, { ...options, signal: controller.signal });\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    return await res.json();\n  } finally {\n    clearTimeout(timer); // نظّف المؤقتات دائمًا لتجنب التسرب\n  }\n}\nconsole.log(await fetchWithTimeout(\"https://example.com/api\", { timeoutMs: 4000 }));",
          expectedOutput: "{ ok: true }",
          explanation: {
            ar: "`finally` تضمن إلغاء المؤقت سواء نجح الطلب أم فشل، وتمرير `controller.signal` يلغي الطلب فعليًا في المتصفح.",
            en: "`finally` ensures the timer is always cleared whether the request succeeds or fails, and `controller.signal` aborts the in-flight request.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا تضمّن أسرار ومفاتيح API الخاصة في شيفرة الواجهة أبدًا",
            en: "Never embed private API secrets in frontend JavaScript",
          },
          body: {
            ar: "كل شيفرة JavaScript تصل إلى المتصفح (بما في ذلك متغيرات البيئة المجمَّعة وقت البناء مثل `NEXT_PUBLIC_*`) **مرئية بالكامل لأي مستخدم** عبر أدوات المطور (`DevTools`). ضع المفاتيح السرية على الخادم فقط، واجعل الواجهة تستدعي نقطة نهاية وسيطة (`Backend Proxy / Route Handler`) تتحقق من صلاحيات المستخدم.",
            en: "All JavaScript shipped to the browser (including build-time public env vars like `NEXT_PUBLIC_*`) is **completely visible to every user** in DevTools. Keep private API keys strictly on the server and call a backend proxy endpoint from the frontend.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إهمال `res.ok` والاعتماد على `catch` فقط",
          en: "Ignoring `res.ok` and relying only on `catch`",
        },
        body: {
          ar: "الاعتماد على `try/catch` وحده لا يلتقط أخطاء `401` و`404` و`500`؛ ستحاول شيفرتك تحليل صفحة خطأ HTML كـJSON وتنهار برسالة مربكة. افحص `if (!res.ok)` دائمًا.",
          en: "`try/catch` alone will not catch `401`, `404`, or `500` responses; your code will attempt to parse an HTML error page as JSON. Always check `if (!res.ok)`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة محاولة طلب `POST` غير `idempotent` تلقائيًا",
          en: "Automatically retrying non-idempotent `POST` requests",
        },
        body: {
          ar: "إعادة المحاولة التلقائية عند انقطاع الاتصال بعد إرسال `POST` قد تنشئ طلبيتين أو عمليتي دفع مكررتين ما لم يدعم الخادم مفتاح `Idempotency-Key`.",
          en: "Blindly retrying a `POST` request after a timeout can create duplicate orders or charges unless the server supports an `Idempotency-Key`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دالة جلب مع إعادة محاولة بتراجع أسي (مع محاكاة محلية)",
          en: "Exercise: fetch helper with exponential backoff (mocked locally)",
        },
        prompt: {
          ar: "اكتب دالة `getWithRetry(fetcher, maxRetries)` تعيد المحاولة فقط عند رموز الحالة العابرة (`429` و`503`) أو خطأ شبكة، وتتوقف فورًا عند أخطاء العميل الدائمة مثل `404` أو `400`.",
          en: "Write `getWithRetry(fetcher, maxRetries)` that retries only transient status codes (`429`, `503`) or network errors, and fails immediately on permanent client errors like `404` or `400`.",
        },
        requirements: {
          ar: [
            "افحص `res.ok` ولا تعيد المحاولة عند `400`/`404`.",
            "احسب مدة الانتظار بالتراجع الأسي `base * 2 ** attempt`.",
            "أرجع استجابة JSON عند النجاح أو ارمِ الخطأ الأخير بعد نفاد المحاولات.",
          ],
          en: [
            "Check `res.ok` and fail fast on `400`/`404`.",
            "Compute exponential delay via `base * 2 ** attempt`.",
            "Return parsed JSON on success or throw the last error when retries are exhausted.",
          ],
        },
        hint: {
          ar: "أنشئ خطأً مخصّصًا يحمل الخاصية `retryable: res.status === 429 || res.status >= 500` لتميزه داخل `catch`.",
          en: "Tag thrown HTTP errors with `retryable = res.status === 429 || res.status >= 500` so `catch` knows whether to retry.",
        },
        solution: {
          language: "JavaScript",
          code: `async function getWithRetry(fetcher, maxRetries = 3, baseMs = 150) {
  let lastError;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetcher();
      if (res.ok) return await res.json();
      const err = new Error(\`HTTP \${res.status}\`);
      err.retryable = res.status === 429 || res.status >= 500;
      throw err;
    } catch (err) {
      lastError = err;
      const canRetry = err.retryable !== false && attempt < maxRetries;
      if (!canRetry) throw err;
      const wait = baseMs * 2 ** attempt + Math.floor(Math.random() * 50);
      await new Promise((r) => setTimeout(r, wait));
    }
  }
  throw lastError;
}`,
          explanation: {
            ar: "تفصل الدالة بين الأخطاء القابلة لإعادة المحاولة (`429`/`5xx`/شبكة) وأخطاء العميل الدائمة (`404`/`400`) وتضيف تشتيتًا عشوائيًا (`jitter`).",
            en: "The helper distinguishes retryable transient errors (`429`/`5xx`/network) from permanent client errors (`404`/`400`) and adds random jitter.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`fetch()` لا يرفض عند `404` أو `500`؛ افحص `res.ok` دائمًا قبل استدعاء `res.json()`.",
      "جسم الاستجابة يُقرأ مرة واحدة فقط (`json()` أو `text()` أو `blob()`).",
      "CORS سياسة يفرضها المتصفح، وقد يسبق الطلبات غير البسيطة طلب `OPTIONS`؛ مع `credentials: 'include'` يمنع الخادم استخدام `*`.",
      "استخدم `AbortController` للمهل والإلغاء، وأعد المحاولة بتراجع أسي فقط للطلبات `idempotent` والأخطاء العابرة.",
      "لا تضع أسرار API الخاصة في شيفرة الواجهة أبدًا.",
    ],
    takeawaysEn: [
      "`fetch()` does not reject on `404` or `500`; always check `res.ok` before `res.json()`.",
      "A response body stream can be consumed only once (`json()`, `text()`, or `blob()`).",
      "CORS is browser-enforced and triggers `OPTIONS` preflights on non-simple requests; `credentials: 'include'` forbids `*`.",
      "Use `AbortController` for timeouts/cancellation, and retry with exponential backoff only on idempotent transient failures.",
      "Never embed private API secrets in frontend JavaScript.",
    ],
    glossary: [
      {
        term: "Idempotency",
        definition: {
          ar: "خاصية تعني أن تنفيذ نفس الطلب عدة مرات يُحدث نفس أثر تنفيذه مرة واحدة.",
          en: "The property that repeating the same request produces the same server state as performing it once.",
        },
      },
      {
        term: "Preflight request",
        definition: {
          ar: "طلب `OPTIONS` يرسله المتصفح تلقائيًا قبل الطلبات غير البسيطة عبر الأصول للتحقق من سماح CORS.",
          en: "An automatic `OPTIONS` request sent by browsers before non-simple cross-origin requests to verify CORS permissions.",
        },
      },
      {
        term: "Exponential backoff",
        definition: {
          ar: "استراتيجية إعادة محاولة تضاعف زمن الانتظار بعد كل فشل لتقليل الضغط على الخادم المتعافي.",
          en: "A retry strategy that doubles the wait interval after each failure to avoid overwhelming a recovering server.",
        },
      },
    ],
    playgroundMode: "html",
    code: `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: system-ui, sans-serif; margin: 1rem; background: #0f172a; color: #e2e8f0; }
      .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 1rem; }
      .row { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.75rem; }
      button { padding: 0.45rem 0.75rem; border-radius: 6px; border: 0; background: #2563eb; color: #fff; cursor: pointer; }
      button.warn { background: #d97706; }
      button.danger { background: #dc2626; }
      pre { background: #020617; padding: 0.75rem; border-radius: 6px; min-height: 120px; direction: ltr; text-align: left; white-space: pre-wrap; }
    </style>
  </head>
  <body>
    <div class="card">
      <h3>محاكي <code>fetch()</code> المحلي (بدون أي اتصال خارجي)</h3>
      <div class="row">
        <button id="okBtn">200 OK</button>
        <button id="notFoundBtn" class="warn">404 (لا يرفض Promise!)</button>
        <button id="slowBtn">بطيء + AbortController</button>
        <button id="abortBtn" class="danger">إلغاء الطلب</button>
        <button id="backoffBtn">محاكاة Backoff (503 → 200)</button>
      </div>
      <pre id="out">اضغط أي زر لمشاهدة سلوك fetch() وres.ok وAbortController.</pre>
    </div>

    <script>
      const out = document.getElementById("out");
      let activeController = null;

      function log(line) {
        out.textContent += "\\n" + line;
      }

      // fetch وهمي محلي — صفر استدعاءات شبكة خارجية
      function mockFetch(mode, { signal } = {}) {
        return new Promise((resolve, reject) => {
          const delay = mode === "slow" ? 4000 : 180;
          const timer = setTimeout(() => {
            if (mode === "404") {
              resolve(new Response(JSON.stringify({ error: "Course not found" }), { status: 404, headers: { "Content-Type": "application/json" } }));
            } else if (mode === "503") {
              resolve(new Response("Service Unavailable", { status: 503 }));
            } else {
              resolve(new Response(JSON.stringify({ slug: "fetch-and-http-basics", status: "ok" }), { status: 200, headers: { "Content-Type": "application/json" } }));
            }
          }, delay);

          if (signal) {
            signal.addEventListener("abort", () => {
              clearTimeout(timer);
              reject(new DOMException("The operation was aborted.", "AbortError"));
            }, { once: true });
          }
        });
      }

      async function runScenario(mode) {
        out.textContent = "-> mockFetch(\\"" + mode + "\\")";
        activeController = new AbortController();
        try {
          const res = await mockFetch(mode, { signal: activeController.signal });
          log("Promise RESOLVED! status=" + res.status + ", res.ok=" + res.ok);
          if (!res.ok) {
            log("Checked !res.ok -> handling HTTP error safely.");
            return;
          }
          const data = await res.json();
          log("JSON body: " + JSON.stringify(data));
        } catch (err) {
          log("Promise REJECTED! name=" + err.name + " message=" + err.message);
        }
      }

      document.getElementById("okBtn").onclick = () => runScenario("ok");
      document.getElementById("notFoundBtn").onclick = () => runScenario("404");
      document.getElementById("slowBtn").onclick = () => runScenario("slow");
      document.getElementById("abortBtn").onclick = () => {
        if (activeController) activeController.abort();
      };
      document.getElementById("backoffBtn").onclick = async () => {
        out.textContent = "-> Exponential backoff demo (503 twice, then 200)";
        for (let attempt = 0; attempt < 3; attempt++) {
          const mode = attempt < 2 ? "503" : "ok";
          const res = await mockFetch(mode);
          log("Attempt " + (attempt + 1) + ": status=" + res.status);
          if (res.ok) {
            log("Succeeded: " + JSON.stringify(await res.json()));
            return;
          }
          const wait = 150 * 2 ** attempt;
          log("Waiting " + wait + "ms before retry...");
          await new Promise((r) => setTimeout(r, wait));
        }
      };
    </script>
  </body>
</html>`,
    quiz: [
      {
        questionAr:
          "ماذا يحدث للوعد الذي تُرجعه `fetch()` عندما يرد الخادم برمز حالة `404 Not Found`؟",
        questionEn:
          "What happens to the promise returned by `fetch()` when the server replies with `404 Not Found`?",
        optionsAr: [
          "يُرفض تلقائيًا ويرمي `HTTPError`.",
          "يتوقف للأبد حتى تنتهي المهلة.",
          "يُحلّ بنجاح (`resolve`) مع `res.ok === false` و`res.status === 404`.",
          "يحذف جميع ملفات تعريف الارتباط.",
        ],
        optionsEn: [
          "It automatically rejects with an `HTTPError`.",
          "It hangs indefinitely until timed out.",
          "It resolves with `res.ok === false` and `res.status === 404`.",
          "It clears all cookies.",
        ],
        answer: 2,
        explanationAr:
          "`fetch()` لا يرفض إلا عند أخطاء الشبكة أو الإلغاء؛ لذا يجب دائمًا فحص `res.ok` للتعامل مع `4xx` و`5xx`.",
        explanationEn:
          "`fetch()` rejects only on network errors or aborts, so always inspect `res.ok` to handle `4xx`/`5xx`.",
      },
      {
        questionAr:
          "ما الغرض من طلب `OPTIONS` الذي يرسله المتصفح تلقائيًا في CORS؟",
        questionEn:
          "What is the purpose of an automatic `OPTIONS` request in CORS?",
        optionsAr: [
          "إجراء فحص مسبق (`preflight`) للتأكد من سماح الخادم بالطريقة والترويسات قبل إرسال الطلب الفعلي.",
          "ضغط جسم الاستجابة بصيغة gzip.",
          "تخزين مفاتيح API داخل المتصفح.",
          "تجاوز سياسة الأصل الواحد بدون إذن الخادم.",
        ],
        optionsEn: [
          "To perform a preflight check verifying the server allows the method and headers before sending the actual request.",
          "To compress the response body with gzip.",
          "To cache API keys inside the browser.",
          "To bypass the Same-Origin Policy without server approval.",
        ],
        answer: 0,
        explanationAr:
          "يرسل المتصفح طلب `OPTIONS` مسبق للطلبات غير البسيطة (مثل `PUT` أو `Content-Type: application/json`) ليتحقق من ترويسات `Access-Control-Allow-*`.",
        explanationEn:
          "Browsers send an `OPTIONS` preflight for non-simple requests (e.g., `PUT` or `application/json`) to check `Access-Control-Allow-*` headers.",
      },
      {
        questionAr:
          "أي أداة قياسية تُستخدم لإلغاء طلب `fetch()` عالق أو فرض مهلة زمنية عليه؟",
        questionEn:
          "Which standard API cancels an in-flight `fetch()` request or enforces a timeout?",
        optionsAr: [
          "`history.pushState`",
          "`AbortController` (وتمرير `controller.signal`)",
          "`URLSearchParams`",
          "`StorageEvent`",
        ],
        optionsEn: [
          "`history.pushState`",
          "`AbortController` (passing `controller.signal`)",
          "`URLSearchParams`",
          "`StorageEvent`",
        ],
        answer: 1,
        explanationAr:
          "بتمرير `controller.signal` إلى خيارات `fetch()` يمكن إلغاء الطلب فورًا باستدعاء `controller.abort()`.",
        explanationEn:
          "Passing `controller.signal` into `fetch()` lets you abort the request cleanly by calling `controller.abort()`.",
      },
      {
        questionAr:
          "أين يجب الاحتفاظ بمفاتيح API الخاصة بالخدمات المدفوعة أو الحساسة؟",
        questionEn:
          "Where should private API keys for paid or sensitive services be stored?",
        optionsAr: [
          "في ثابت داخل ملف JavaScript بالواجهة.",
          "في `localStorage`.",
          "في معاملات الرابط `URLSearchParams`.",
          "على الخادم فقط، مع تمرير الطلبات عبر نقطة نهاية وسيطة (`backend proxy`).",
        ],
        optionsEn: [
          "In a constant inside frontend JavaScript.",
          "In `localStorage`.",
          "In URL query parameters (`URLSearchParams`).",
          "Strictly on the server, accessed through a backend proxy endpoint.",
        ],
        answer: 3,
        explanationAr:
          "أي سر يُشحن للمتصفح يمكن لأي مستخدم استخراجه من DevTools؛ لذا مكانه الصحيح هو الخادم فقط.",
        explanationEn:
          "Any secret shipped to the browser is trivial to inspect in DevTools; secrets must stay on the server.",
      },
    ],
  },
  {
    slug: "frontend-security-xss",
    titleAr:
      "أمان الواجهة الأمامية: XSS والمصارف الخطرة، CSP، CSRF، وتلوّث النموذج الأولي",
    titleEn:
      "Frontend security: XSS, dangerous sinks, CSP, CSRF, and prototype pollution",
    summaryAr:
      "مخاطر الواجهة الأمامية وفق OWASP: أنواع XSS (المنعكس والمخزّن والمبني على DOM)، والمصارف الخطرة (`innerHTML`، `outerHTML`، `document.write`، `eval`، وروابط `javascript:`) مقابل الآمنة (`textContent`، `createElement`، وقائمة بيضاء للبروتوكولات)، ونظرة عامة على DOMPurify وSanitizer API، والدفاع بالعمق عبر CSP، وحماية CSRF و`SameSite` cookies، والدفاع ضد تلوّث النموذج الأولي (`Object.hasOwn`، `Object.create(null)`، `Map`)، و`noopener noreferrer` وسلامة الموارد الفرعية `SRI`.",
    summaryEn:
      "OWASP frontend security risks: Reflected, Stored, and DOM-based XSS; dangerous sinks (`innerHTML`, `outerHTML`, `document.write`, `eval`, `javascript:` hrefs) vs. safe sinks (`textContent`, `createElement`, protocol allowlists); DOMPurify and Sanitizer API overview; CSP defense in depth; CSRF and `SameSite` cookies; prototype pollution defense (`Object.hasOwn`, `Object.create(null)`, `Map`); and `noopener noreferrer` plus SRI.",
    duration: "75 دقيقة",
    source:
      "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
    prerequisitesAr: [
      "التعامل مع DOM وإنشاء العناصر والأحداث في JavaScript.",
      "مفاهيم Cookies و`URL` و`Map` و`Object.prototype` من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "DOM manipulation, element creation, and events in JavaScript.",
      "Cookies, `URL`, `Map`, and `Object.prototype` from earlier lessons.",
    ],
    objectivesAr: [
      "التمييز بين أنواع XSS الثلاثة (Reflected وStored وDOM-based) وتحديد المصارف الخطرة مقابل الآمنة.",
      "بناء واجهات آمنة باستخدام `textContent` و`createElement` وقائمة بيضاء للبروتوكولات، ومعرفة دور DOMPurify وCSP كدفاع بالعمق.",
      "شرح كيف تحمي رايات `SameSite` cookies ورموز CSRF الطلبات المغيّرة للحالة.",
      'تطبيق دفاعات ضد تلوّث النموذج الأولي واستخدام `rel="noopener noreferrer"` و`integrity` (SRI).',
    ],
    objectivesEn: [
      "Distinguish Reflected, Stored, and DOM-based XSS and identify dangerous vs. safe DOM sinks.",
      "Render untrusted data safely with `textContent`, `createElement`, and protocol allowlists, and explain DOMPurify and CSP defense in depth.",
      "Explain how `SameSite` cookies and CSRF tokens protect state-changing requests.",
      'Apply prototype pollution defenses and use `rel="noopener noreferrer"` plus Subresource Integrity (SRI).',
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "أنواع XSS الثلاثة والمصارف الخطرة مقابل الآمنة",
          en: "The three XSS types and dangerous vs. safe DOM sinks",
        },
        paragraphs: {
          ar: [
            "تحدث ثغرة **XSS (`Cross-Site Scripting`)** وفق **OWASP** عندما تُعامَل بيانات غير موثوقة كشيفرة قابلة للتنفيذ داخل متصفح الضحية. وتنقسم إلى ثلاثة أنواع رئيسية: (1) **XSS المنعكس (`Reflected`)** حيث تأتي الحمولة ضمن الطلب نفسه (مثل معامل بحث في الرابط) ويُرجعها الخادم مباشرةً؛ (2) **XSS المخزّن (`Stored`)** حيث تُحفظ الحمولة في قاعدة البيانات (مثل تعليق أو ملف شخصي) وتُعرض لكل زائر لاحقًا؛ و(3) **XSS المبني على DOM (`DOM-based`)** حيث تقع الثغرة بالكامل داخل JavaScript في المتصفح عند تمرير مصدر غير موثوق (`location.search`، `location.hash`) إلى **مصرف خطر (`sink`)**.",
            "أخطر المصارف في الواجهة الأمامية: **`innerHTML`** و**`outerHTML`** و**`insertAdjacentHTML`** و**`document.write()`** (لأنها تحلل HTML وتشغّل معالجات أحداث مثل `onerror`)، إضافةً إلى **`eval()`** و`new Function()` و`setTimeout(string)`، وتعيين روابط **`javascript:`** إلى `href` أو `src`. البديل الافتراضي الآمن دائمًا هو **`textContent`** للنصوص و**`document.createElement()`** مع `setAttribute()` وقائمة بيضاء للبروتوكولات.",
          ],
          en: [
            "According to **OWASP**, **Cross-Site Scripting (XSS)** happens when untrusted data is interpreted as executable code inside a victim's browser. There are three classic forms: (1) **Reflected XSS**, echoed directly from a request (such as a query parameter); (2) **Stored XSS**, persisted in a database (such as a comment) and served to future visitors; and (3) **DOM-based XSS**, where client-side JavaScript reads an untrusted source (`location.search`, `location.hash`) and passes it into a **dangerous sink**.",
            "The highest-risk frontend sinks are **`innerHTML`**, **`outerHTML`**, **`insertAdjacentHTML`**, **`document.write()`** (which parse HTML and fire handlers like `onerror`), **`eval()`** / `new Function()` / string `setTimeout()`, and **`javascript:`** URLs in `href`/`src`. The safe defaults are **`textContent`**, **`document.createElement()`**, and strict protocol allowlists.",
          ],
        },
        table: {
          title: {
            ar: "المصارف الخطرة مقابل البدائل الآمنة في DOM",
            en: "Dangerous sinks vs. safe DOM alternatives",
          },
          headers: {
            ar: [
              "مصرف خطر (تجنّبه مع بيانات المستخدم)",
              "البديل الآمن",
              "السبب",
            ],
            en: [
              "Dangerous sink (avoid with user data)",
              "Safe alternative",
              "Why",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`el.innerHTML = userInput`",
                "`el.textContent = userInput`",
                "يتعامل مع المدخل كنص خام لا كعقد HTML أو سكربت",
              ],
              cellsEn: [
                "`el.innerHTML = userInput`",
                "`el.textContent = userInput`",
                "Inserts plain text without parsing HTML or event handlers",
              ],
            },
            {
              cellsAr: [
                "`el.outerHTML` / `document.write()`",
                "`document.createElement()` + `append()`",
                "يبني عناصر DOM برمجيًا بدون تحليل HTML غير موثوق",
              ],
              cellsEn: [
                "`el.outerHTML` / `document.write()`",
                "`document.createElement()` + `append()`",
                "Constructs DOM nodes programmatically without parsing untrusted HTML",
              ],
            },
            {
              cellsAr: [
                "`eval(expr)` / `new Function(expr)`",
                "`JSON.parse()` أو منطق صريح",
                "يمنع تنفيذ شيفرة JavaScript اعتباطية",
              ],
              cellsEn: [
                "`eval(expr)` / `new Function(expr)`",
                "`JSON.parse()` or explicit logic",
                "Prevents arbitrary JavaScript execution",
              ],
            },
            {
              cellsAr: [
                "`a.href = userUrl`",
                "تحقق بـ`new URL()` + قائمة `https:`/`http:`",
                "يحظر روابط `javascript:` و`data:`",
              ],
              cellsEn: [
                "`a.href = userUrl`",
                "`new URL()` + `https:`/`http:` allowlist",
                "Blocks `javascript:` and `data:` links",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "DOMPurify وSanitizer API وCSP كدفاع بالعمق",
          en: "DOMPurify, the Sanitizer API, and CSP defense in depth",
        },
        paragraphs: {
          ar: [
            "إذا اضطررت حقًا إلى عرض HTML غني قادم من المستخدم (مثل محرر مقالات)، فلا تكتب معقّم HTML يدويًا بالتعبيرات النمطية أبدًا لأن تجاوزها سهل. استخدم مكتبة مراجَعة ومصانة مثل **`DOMPurify`** لتنقية HTML وحذف الوسوم والسمات الخطرة (`<script>`، `onerror`، `javascript:`). كما تتطور واجهة المتصفح القياسية **`Sanitizer API`** (`el.setHTML()`) لتقديم تنقية أصلية مدمجة في المستقبل.",
            "أما **سياسة أمان المحتوى (`CSP — Content Security Policy`)** فهي طبقة **دفاع بالعمق (`defense in depth`)** تُرسل عبر ترويسة HTTP من الخادم لتحديد المصادر المسموح بتحميل السكربتات والأنماط والصور منها. مثال صارم: `Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-...'; object-src 'none'; base-uri 'self'`؛ هذه السياسة تمنع تنفيذ السكربتات المضمّنة (`inline`) المحقونة حتى لو تسربت ثغرة XSS.",
          ],
          en: [
            "When you genuinely must render rich user-authored HTML (such as a blog editor), never hand-roll regex sanitizers — attackers bypass them trivially. Use a well-audited library like **`DOMPurify`** to strip dangerous tags and attributes (`<script>`, `onerror`, `javascript:`). The emerging browser **`Sanitizer API`** (`el.setHTML()`) aims to offer built-in native sanitization as support matures.",
            "**Content Security Policy (CSP)** is a **defense-in-depth** HTTP response header that tells the browser which script, style, and image sources are permitted. A strong policy like `Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-...'; object-src 'none'; base-uri 'self'` blocks injected inline scripts even if an XSS bug slips through.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "CSP ليست بديلًا عن الترميز الآمن",
            en: "CSP is not a substitute for safe rendering",
          },
          body: {
            ar: "لا تعتمد على CSP وحدها لقبول `innerHTML` مع مدخلات غير موثوقة. القاعدة الأولى هي منع الثغرة باستخدام `textContent` و`createElement` (أو React JSX الافتراضي)، وتبقى CSP طبقة حماية ثانية لتقليل الأثر إن وقع خطأ.",
            en: "Never rely on CSP alone while passing untrusted input into `innerHTML`. Safe rendering (`textContent` / `createElement`) is the primary defense; CSP limits blast radius if a bug slips through.",
          },
        },
      },
      {
        title: {
          ar: "حماية CSRF و`SameSite` Cookies وتلوّث النموذج الأولي",
          en: "CSRF with `SameSite` cookies and prototype pollution defense",
        },
        paragraphs: {
          ar: [
            "في هجوم **CSRF (`Cross-Site Request Forgery`)** يستغل موقع خبيث حقيقة أن المتصفح يرسل ملفات تعريف الارتباط تلقائيًا مع الطلبات نحو موقعك الذي سجّل فيه المستخدم دخوله. الحماية القياسية تجمع بين: ضبط **`SameSite=Lax`** (أو `Strict`) على cookies الجلسة بحيث لا تُرسل مع طلبات `POST` العابرة للمواقع، و**رموز CSRF (`Anti-CSRF tokens`)** للنماذج والطلبات المغيّرة للحالة، والتحقق من ترويستي `Origin`/`Referer` على الخادم.",
            "أما **تلوّث النموذج الأولي (`Prototype Pollution`)** فيحدث عند دمج مفاتيح غير موثوقة مثل `__proto__` أو `constructor` أو `prototype` داخل كائن عادي `{}` مما قد يغيّر سلوك الكائنات الأخرى في التطبيق. خطوات الدفاع الثلاث الأساسية: (1) استخدم **`Object.hasOwn(obj, key)`** بدل `key in obj` أو `obj.hasOwnProperty`، (2) أنشئ القواميس الديناميكية عبر **`Object.create(null)`** أو الأفضل **`Map`**، و(3) ارفض المفاتيح الخطرة (`__proto__`، `constructor`، `prototype`) صراحةً في أي دالة دمج كائنات.",
          ],
          en: [
            "In **Cross-Site Request Forgery (CSRF)**, a malicious site abuses the browser's automatic attachment of cookies to trigger unwanted state-changing requests on a site where the user is logged in. Standard defenses combine **`SameSite=Lax`** (or `Strict`) session cookies, **Anti-CSRF tokens** for state-changing requests, and server-side `Origin`/`Referer` checks.",
            "**Prototype Pollution** occurs when untrusted keys like `__proto__`, `constructor`, or `prototype` are merged into plain objects `{}`, potentially altering properties inherited across the runtime. Three core defenses: (1) check own properties with **`Object.hasOwn(obj, key)`** instead of `in`, (2) store dynamic keys in **`Map`** or **`Object.create(null)`**, and (3) explicitly blocklist `__proto__`, `constructor`, and `prototype` in any merge utility.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

// دمج سطحي آمن يقاوم تلوث النموذج الأولي
function safeMerge(target, source) {
  const out = Object.create(null);
  for (const [k, v] of Object.entries(target)) {
    if (!FORBIDDEN_KEYS.has(k)) out[k] = v;
  }
  for (const key of Object.keys(source)) {
    if (FORBIDDEN_KEYS.has(key) || !Object.hasOwn(source, key)) continue;
    out[key] = source[key];
  }
  return out;
}

const untrusted = JSON.parse('{"role":"student","__proto__":{"isAdmin":true}}');
const clean = safeMerge({ role: "guest" }, untrusted);
console.log(clean.role, ({}).isAdmin); // "student" undefined`,
          expectedOutput: `student undefined`,
          explanation: {
            ar: "`Object.create(null)` تقطع السلسلة النموذجية، و`FORBIDDEN_KEYS` تمنع أي تلوّث عند التعامل مع مفاتيح قادمة من JSON غير موثوق.",
            en: "`Object.create(null)` breaks the prototype chain, and `FORBIDDEN_KEYS` blocks dangerous keys parsed from untrusted JSON.",
          },
        },
      },
      {
        title: {
          ar: "حماية الروابط الخارجية (`noopener noreferrer`) وسلامة الموارد (`SRI`)",
          en: "Safe external links (`noopener noreferrer`) and Subresource Integrity (SRI)",
        },
        paragraphs: {
          ar: [
            'عند فتح رابط خارجي في تبويب جديد عبر `target="_blank"`، أضف دائمًا **`rel="noopener noreferrer"`**. تقوم `noopener` بمنع الصفحة الخارجية من الوصول إلى نافذة تطبيقك عبر `window.opener` (هجوم `reverse tabnabbing` في المتصفحات القديمة)، وتمنع `noreferrer` إرسال ترويسة `Referer` التي قد تكشف مسارات خاصة أو معاملات داخلية في الرابط.',
            'وعند تحميل سكربت أو ملف CSS من شبكة توصيل محتوى خارجية (`CDN`)، استخدم سمة **سلامة الموارد الفرعية (`SRI — Subresource Integrity`)** عبر `integrity="sha384-..."` مع `crossorigin="anonymous"`. يتحقق المتصفح من بصمة الملف قبل تنفيذه؛ فإن اختُرق الـCDN وتغيّر بايت واحد يرفض المتصفح تشغيل الملف فورًا.',
          ],
          en: [
            'When opening external links with `target="_blank"`, always include **`rel="noopener noreferrer"`**. `noopener` blocks access to `window.opener` (mitigating reverse tabnabbing in older browsers), and `noreferrer` prevents leaking the `Referer` header and any private URL paths or query parameters.',
            'When loading scripts or stylesheets from an external CDN, add **Subresource Integrity (`SRI`)** using `integrity="sha384-..."` and `crossorigin="anonymous"`. The browser checks the cryptographic hash before executing the resource and refuses to run tampered files.',
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كتابة معقّم HTML باستخدام `replace(/<script>/g, '')`",
          en: "Attempting HTML sanitization with `replace(/<script>/g, '')`",
        },
        body: {
          ar: "المهاجم يتجاوز هذا بسهولة عبر `<img src=x onerror=alert(1)>` أو `<ScRiPt>`. استخدم `textContent` دائمًا أو مكتبة معيارية مثل `DOMPurify` عند الحاجة الفعلية لـHTML غني.",
          en: "Attackers trivially bypass regex stripping with `<img src=x onerror=alert(1)>` or mixed casing. Always use `textContent` or a vetted sanitizer like `DOMPurify`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام العامل `in` لفحص المفاتيح القادمة من المستخدم",
          en: "Using the `in` operator to check untrusted user keys",
        },
        body: {
          ar: "العامل `in` يبحث في سلسلة النموذج الأولي بأكملها، لذا `'toString' in {}` تُرجع `true`. استخدم دائمًا `Object.hasOwn(obj, key)` أو `map.has(key)`.",
          en: "The `in` operator walks the entire prototype chain (`'toString' in {}` is `true`). Always use `Object.hasOwn(obj, key)` or `map.has(key)`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رسم بطاقة تعليق آمنة باستخدام DOM APIs فقط",
          en: "Exercise: render a safe comment card using DOM APIs only",
        },
        prompt: {
          ar: 'اكتب دالة `renderComment(comment)` تأخذ `{ author, text, website }` وتُرجع عنصر `<article>` مبنيًا بـ`document.createElement` و`textContent`، ولا تُنشئ عنصر `<a>` إلا إذا كان `website` يبدأ ببروتوكول `https:` أو `http:` وتضيف له `rel="noopener noreferrer"`.',
          en: 'Write `renderComment(comment)` taking `{ author, text, website }` and returning an `<article>` built with `document.createElement` and `textContent`. Only create an `<a>` link if `website` uses `https:` or `http:`, with `rel="noopener noreferrer"`.',
        },
        requirements: {
          ar: [
            "يُمنع استخدام `innerHTML` أو `outerHTML`.",
            "تحقق من `website` عبر `new URL()` وقائمة بيضاء `https:`/`http:`.",
            'أضف `target="_blank"` مع `rel="noopener noreferrer"` للرابط الخارجي.',
          ],
          en: [
            "Do not use `innerHTML` or `outerHTML`.",
            "Validate `website` using `new URL()` and an `https:`/`http:` allowlist.",
            'Set `target="_blank"` and `rel="noopener noreferrer"` on external links.',
          ],
        },
        hint: {
          ar: "استخدم `createElement` لكل من `article` و`strong` و`p` و`a` وأسند النصوص عبر `textContent`.",
          en: "Create `article`, `strong`, `p`, and `a` via `createElement` and assign user text via `textContent`.",
        },
        solution: {
          language: "JavaScript",
          code: `function renderComment({ author, text, website }) {
  const card = document.createElement("article");
  const title = document.createElement("strong");
  title.textContent = String(author ?? "Anonymous");

  const body = document.createElement("p");
  body.textContent = String(text ?? "");

  card.append(title, body);

  if (website) {
    try {
      const parsed = new URL(website);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        const link = document.createElement("a");
        link.href = parsed.toString();
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = parsed.hostname;
        card.append(link);
      }
    } catch {
      // URL غير صالح — احذف الرابط بأمان
    }
  }
  return card;
}`,
          explanation: {
            ar: "كل نص يُعرض عبر `textContent` ولا يُقبل أي رابط إلا بعد التحقق من البروتوكول عبر `new URL()`.",
            en: "All user strings go through `textContent`, and links are rendered only after strict protocol verification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `textContent` و`createElement` افتراضيًا وتجنّب `innerHTML` و`outerHTML` و`document.write` و`eval` مع بيانات غير موثوقة.",
      "تحقق من البروتوكول (`https:`/`http:`) قبل إسناد أي رابط إلى `href`.",
      "استخدم `DOMPurify` لـHTML الغني و`CSP` كطبقة دفاع بالعمق.",
      "احمِ الطلبات المغيّرة للحالة من CSRF عبر `SameSite` cookies ورموز CSRF.",
      "امنَع تلوّث النموذج الأولي عبر `Map` أو `Object.create(null)` و`Object.hasOwn`، وأضف `noopener noreferrer` و`SRI` للموارد الخارجية.",
    ],
    takeawaysEn: [
      "Default to `textContent` and `createElement`; avoid `innerHTML`, `outerHTML`, `document.write`, and `eval` on untrusted data.",
      "Validate protocols (`https:`/`http:`) before assigning any URL to `href`.",
      "Use `DOMPurify` for rich HTML and `CSP` as defense in depth.",
      "Mitigate CSRF with `SameSite` cookies and anti-CSRF tokens.",
      "Prevent prototype pollution with `Map`, `Object.create(null)`, and `Object.hasOwn`, and add `noopener noreferrer` plus SRI for external resources.",
    ],
    glossary: [
      {
        term: "XSS (Cross-Site Scripting)",
        definition: {
          ar: "ثغرة تُنفَّذ فيها شيفرة خبيثة في متصفح الضحية بسبب إدراج بيانات غير موثوقة دون ترميز أو تنقية.",
          en: "A vulnerability where untrusted input executes as script in a victim's browser.",
        },
      },
      {
        term: "CSP (Content Security Policy)",
        definition: {
          ar: "ترويسة HTTP تحدّد المصادر المسموح للمتصفح بتحميل السكربتات والموارد منها لتقليل خطر XSS.",
          en: "An HTTP header restricting which sources scripts and resources may load from, mitigating XSS impact.",
        },
      },
      {
        term: "SRI (Subresource Integrity)",
        definition: {
          ar: "سمة أمان (`integrity`) تتحقق من بصمة تشفيرية لملفات CDN قبل تنفيذها.",
          en: "A security attribute (`integrity`) verifying a cryptographic hash of external CDN files before execution.",
        },
      },
    ],
    playgroundMode: "html",
    code: `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: system-ui, sans-serif; margin: 1rem; background: #0f172a; color: #e2e8f0; }
      .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 1rem; margin-bottom: 1rem; }
      input, button { padding: 0.45rem 0.65rem; border-radius: 6px; border: 1px solid #475569; background: #0f172a; color: #f8fafc; }
      button { background: #2563eb; border-color: #2563eb; cursor: pointer; }
      .row { display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center; margin-bottom: 0.5rem; }
      .safe-box { background: #020617; border: 1px solid #22c55e; border-radius: 6px; padding: 0.65rem; margin-top: 0.5rem; }
      pre { background: #020617; padding: 0.65rem; border-radius: 6px; direction: ltr; text-align: left; overflow-x: auto; }
    </style>
  </head>
  <body>
    <div class="card">
      <h3>1. عرض آمن بـ<code>textContent</code> و<code>createElement</code></h3>
      <div class="row">
        <input id="commentInput" style="min-width: 260px" value='<img src=x onerror="alert(1)"> مرحبًا' />
        <input id="linkInput" style="min-width: 210px" value="javascript:alert(1)" />
        <button id="renderBtn">ارسم بأمان</button>
      </div>
      <div id="safeOutput" class="safe-box"></div>
      <pre id="linkStatus"></pre>
    </div>

    <div class="card">
      <h3>2. فحص تلوّث النموذج الأولي (<code>Object.hasOwn</code> + <code>Map</code>)</h3>
      <div class="row">
        <input id="keyInput" value="__proto__" />
        <button id="keyCheckBtn">افحص المفتاح</button>
      </div>
      <pre id="keyStatus"></pre>
    </div>

    <script>
      const FORBIDDEN = new Set(["__proto__", "constructor", "prototype"]);
      const ALLOWED_SCHEMES = new Set(["https:", "http:"]);
      const store = new Map([["role", "student"]]);
      const safeOutput = document.getElementById("safeOutput");
      const linkStatus = document.getElementById("linkStatus");
      const keyStatus = document.getElementById("keyStatus");

      function renderSafe() {
        const text = document.getElementById("commentInput").value;
        const rawLink = document.getElementById("linkInput").value.trim();

        // نظّف وابنِ عقدًا بأمان عبر textContent دائمًا (أبدًا innerHTML)
        safeOutput.replaceChildren();
        const p = document.createElement("p");
        p.textContent = text;
        safeOutput.append(p);

        try {
          const parsed = new URL(rawLink, "https://sanad.academy");
          if (ALLOWED_SCHEMES.has(parsed.protocol)) {
            const a = document.createElement("a");
            a.href = parsed.toString();
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.textContent = parsed.hostname;
            a.style.color = "#60a5fa";
            safeOutput.append(a);
            linkStatus.textContent = "ALLOWED link with rel=\\"noopener noreferrer\\": " + parsed.toString();
          } else {
            linkStatus.textContent = "BLOCKED dangerous protocol: " + parsed.protocol;
          }
        } catch {
          linkStatus.textContent = "INVALID URL omitted.";
        }
      }

      document.getElementById("renderBtn").addEventListener("click", renderSafe);
      document.getElementById("keyCheckBtn").addEventListener("click", () => {
        const key = document.getElementById("keyInput").value.trim();
        const plain = { role: "student" };
        keyStatus.textContent = JSON.stringify({
          key,
          inOperator: key in plain,
          objectHasOwn: Object.hasOwn(plain, key),
          blockedByAllowlist: FORBIDDEN.has(key),
          mapSafeLookup: store.has(key)
        }, null, 2);
      });

      renderSafe();
      document.getElementById("keyCheckBtn").click();
    </script>
  </body>
</html>`,
    quiz: [
      {
        questionAr:
          "أي خاصية تُعدّ الافتراض الآمن لعرض نص قادم من المستخدم دون تفسيره كـHTML؟",
        questionEn:
          "Which property is the safe default for displaying user-provided text without parsing it as HTML?",
        optionsAr: [
          "`element.innerHTML`",
          "`element.outerHTML`",
          "`element.textContent`",
          "`document.write()`",
        ],
        optionsEn: [
          "`element.innerHTML`",
          "`element.outerHTML`",
          "`element.textContent`",
          "`document.write()`",
        ],
        answer: 2,
        explanationAr:
          "`textContent` تدرج السلسلة كنص حرفي دون تحليل وسوم أو معالجات أحداث، بخلاف `innerHTML` و`outerHTML`.",
        explanationEn:
          "`textContent` inserts literal text without parsing HTML tags or event handlers.",
      },
      {
        questionAr:
          "ما نوع ثغرة XSS التي تقع بالكامل داخل JavaScript في المتصفح عند تمرير `location.hash` إلى `innerHTML`؟",
        questionEn:
          "Which type of XSS occurs purely in client-side JavaScript when `location.hash` flows into `innerHTML`?",
        optionsAr: [
          "DOM-based XSS",
          "CSRF",
          "SQL Injection",
          "Prototype Pollution",
        ],
        optionsEn: [
          "DOM-based XSS",
          "CSRF",
          "SQL Injection",
          "Prototype Pollution",
        ],
        answer: 0,
        explanationAr:
          "عندما يقرأ المتصفح مصدرًا غير موثوق مثل `location.hash` ويكتبه في مصرف خطر مثل `innerHTML` تُسمى DOM-based XSS.",
        explanationEn:
          "Reading an untrusted DOM source like `location.hash` and writing it to a dangerous sink like `innerHTML` is DOM-based XSS.",
      },
      {
        questionAr:
          'ما الفائدة الأمنية من إضافة `integrity="sha384-..."` عند تحميل سكربت من CDN خارجي؟',
        questionEn:
          'What security benefit does adding `integrity="sha384-..."` provide on an external CDN script?',
        optionsAr: [
          "منع المتصفح من إرسال `cookies` مع أي رابط خارجي.",
          "التحقق من بصمة الملف ورفض تشغيله إذا تم التلاعب بمحتواه على الـCDN (SRI).",
          "تمكين `localStorage` داخل النطاقات الأخرى.",
          "إلغاء الحاجة إلى HTTPS.",
        ],
        optionsEn: [
          "Preventing cookies from being sent on external links.",
          "Verifying the file's cryptographic hash and refusing to run it if tampered with on the CDN (SRI).",
          "Enabling cross-origin `localStorage`.",
          "Eliminating the need for HTTPS.",
        ],
        answer: 1,
        explanationAr:
          "تقنية Subresource Integrity (SRI) تمنع تنفيذ ملفات طرف ثالث تم اختراقها أو تعديلها.",
        explanationEn:
          "Subresource Integrity (SRI) blocks execution of third-party files whose contents no longer match the expected hash.",
      },
      {
        questionAr:
          "أي خيار يقلّل خطر تلوّث النموذج الأولي (`Prototype Pollution`) عند التحقق من وجود مفتاح قادم من المستخدم داخل كائن؟",
        questionEn:
          "Which check reduces prototype pollution risk when testing for an untrusted user key on an object?",
        optionsAr: [
          "`if (key in obj)`",
          "`eval('obj.' + key)`",
          "`Object.assign({}, userJson)` دون تصفية",
          "`Object.hasOwn(obj, key)` (أو استخدام `Map.has(key)`)",
        ],
        optionsEn: [
          "`if (key in obj)`",
          "`eval('obj.' + key)`",
          "`Object.assign({}, userJson)` without filtering",
          "`Object.hasOwn(obj, key)` (or `Map.has(key)`)",
        ],
        answer: 3,
        explanationAr:
          "`Object.hasOwn` تفحص الخصائص الذاتية فقط دون سلسلة النموذج الأولي، كما أن `Map` معزولة تمامًا عن `Object.prototype`.",
        explanationEn:
          "`Object.hasOwn` checks only own properties (ignoring the prototype chain), and `Map` is completely isolated from `Object.prototype`.",
      },
    ],
  },
];
