import type { CourseLesson } from "@/data/course-types";

export const jsUnit2Part2: CourseLesson[] = [
  {
    slug: "maps-sets-weak-collections",
    titleAr:
      "المجموعات المفهرسة: `Map` و`Set` و`WeakMap` و`WeakSet` وأمان المفاتيح",
    titleEn:
      "Keyed collections: `Map`, `Set`, `WeakMap`, `WeakSet`, and key safety",
    summaryAr:
      "لماذا تتفوّق `Map` و`Set` على الكائنات والمصفوفات العادية (`SameValueZero`، المفاتيح المتنوعة، ترتيب الإدراج، البحث `O(1)`، ومقاومة تلوّث النموذج الأولي)، وواجهات البرمجة الخاصة بهما، وطرق المجموعات في ES2025 مع بدائل آمنة، و`WeakMap`/`WeakSet` وجمع القمامة (`GC`) وتنبيه أمني حول المفاتيح غير الموثوقة.",
    summaryEn:
      "Why `Map` and `Set` beat plain objects and arrays (`SameValueZero`, arbitrary keys, insertion order, O(1) lookup, prototype-pollution resistance), their APIs, ES2025 Set methods with fallback notes, `WeakMap`/`WeakSet` and garbage collection, and a security callout on untrusted keys.",
    duration: "45 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Keyed_collections",
    prerequisitesAr: [
      "الكائنات والمصفوفات والمراجع في JavaScript.",
      "مفهوم المساواة الصارمة (`===`) والسلسلة النموذجية (`prototype chain`).",
    ],
    prerequisitesEn: [
      "Objects, arrays, and references in JavaScript.",
      "Strict equality (`===`) and the prototype chain.",
    ],
    objectivesAr: [
      "اختيار `Map` أو `Set` بدل الكائن أو المصفوفة عندما يتطلب التصميم مفاتيح اعتباطية أو ترتيب إدراج دقيقًا أو إزالة تكرار بسرعة `O(1)`.",
      "استخدام واجهات `Map` و`Set` وتوضيح كيف تطابق `SameValueZero` قيم `NaN` و`-0`.",
      "تطبيق عمليات المجموعات الرياضية في ES2025 (`union` و`intersection` و`difference` وغيرها) مع بديل متوافق للبيئات الأقدم.",
      "توظيف `WeakMap` و`WeakSet` للبيانات الوصفية الخاصة وتتبع الدورات دون تسريب ذاكرة، مع تجنّب تلوّث النموذج الأولي.",
    ],
    objectivesEn: [
      "Choose `Map` or `Set` over plain objects or arrays when you need arbitrary keys, exact insertion order, or O(1) deduplication and lookup.",
      "Use the `Map` and `Set` APIs and explain how `SameValueZero` handles `NaN` and `-0`.",
      "Apply ES2025 Set methods (`union`, `intersection`, `difference`, and friends) with compatible fallbacks for older runtimes.",
      "Use `WeakMap` and `WeakSet` for private metadata caches and cycle-safe tracking without memory leaks, while preventing prototype pollution.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا تتفوّق `Map` و`Set` على الكائنات والمصفوفات العادية؟",
          en: "Why `Map` and `Set` outperform plain objects and arrays",
        },
        paragraphs: {
          ar: [
            "اعتاد المطورون قديمًا استخدام الكائن `{}` كقاموس والمصفوفة `[]` كمجموعة فريدة، لكن هذا يفرض قيودًا بنيوية في مواصفة ECMA-262: مفاتيح الكائن لا تكون إلا سلاسل نصية أو `Symbol` (فأي رقم أو كائن يُحوَّل إلى نص مثل `[object Object]`)، كما أن ترتيب المفاتيح يخضع لقواعد هجينة ترفع مفاتيح الفهارس الرقمية أولًا قبل بقية السلاسل، ومعرفة عدد العناصر تحتاج `Object.keys(obj).length` بتكلفة `O(n)`. بالإضافة إلى ذلك يرث الكائن العادي خصائص من `Object.prototype` مثل `toString` و`constructor` و`__proto__` مما قد يسبّب تصادمات أو ثغرات أمنية.",
            "أما **`Map`** فبنية مفتاح-قيمة صُمّمت خصيصًا لهذا الغرض: تقبل **أي قيمة مفتاحًا** (كائنات، دوال، أرقامًا، `NaN`)، وتحفظ **ترتيب الإدراج الحقيقي** لكل المفاتيح بلا استثناء، وتقدّم الخاصية `size` في زمن `O(1)`، وتعمل فيها عمليات `get`/`set`/`has`/`delete` بمتوسط **`O(1)`**، وهي لا ترث مفاتيح نموذج أولي تتصادم مع بيانات المستخدم. وبالمثل تضمن **`Set`** تفرّد العناصر مع بحث `has` بمتوسط `O(1)` مقارنةً بـ`array.includes()` التي تمسح المصفوفة بـ`O(n)`.",
            "تستخدم `Map` و`Set` معًا خوارزمية المقارنة **`SameValueZero`** المعرَّفة في ECMA-262: تشبه `===` باستثناء فارقين جوهريين؛ أولًا **`NaN` يساوي `NaN`** (لذلك لا تتكرر `NaN` داخل `Set` وتعمل كمفتاح موثوق في `Map`)، وثانيًا **`+0` و`-0` متساويان** (وعند إدراج `-0` كمفتاح أو عنصر تطبّعها المواصفة إلى `+0`).",
          ],
          en: [
            "Historically, JavaScript code pressed plain objects `{}` into service as dictionaries and arrays `[]` as unique collections. ECMA-262 imposes structural limits on that workaround: object keys can only be strings or `Symbol`s (so objects coerce to `[object Object]`), property enumeration reorders integer-index keys ahead of other strings, and counting entries requires `Object.keys(obj).length` in O(n) time. Worse, ordinary objects inherit properties such as `toString`, `constructor`, and `__proto__` from `Object.prototype`, risking collisions and security bugs.",
            "A **`Map`** is purpose-built for key-value associations: **any value** (objects, functions, numbers, `NaN`) can be a key, **insertion order** is strictly preserved for every key, `size` is O(1), average `get`/`set`/`has`/`delete` are **O(1)**, and user keys never collide with inherited prototype members. Likewise, a **`Set`** enforces uniqueness with average O(1) `has()` checks, unlike `array.includes()` which scans linearly in O(n).",
            "Both `Map` and `Set` compare keys and values with the ECMA-262 **`SameValueZero`** algorithm. It behaves like `===` with two crucial rules: **`NaN` equals `NaN`** (so `NaN` is deduplicated in a `Set` and works as a lookup key in a `Map`), and **`+0` equals `-0`** (normalized to `+0` when stored).",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const objKeyA = { id: 1 };
const objKeyB = { id: 2 };

// Plain object coerces both object keys to "[object Object]"
const plain = {};
plain[objKeyA] = "first";
plain[objKeyB] = "second";
console.log(plain[objKeyA]); // "second" (overwritten!)

// Map keeps distinct object keys, insertion order, and SameValueZero
const scores = new Map();
scores.set(objKeyA, 90);
scores.set(objKeyB, 75);
scores.set(NaN, "missing");
scores.set(-0, "zero");

console.log(scores.get(objKeyA)); // 90
console.log(scores.get(NaN)); // "missing"
console.log(scores.has(+0)); // true (-0 matches +0)
console.log(scores.size); // 4`,
          explanation: {
            ar: "الكائن العادي يدمج المفتاحين تحت النص `[object Object]`، بينما تحفظ `Map` هوية كل كائن وتتعامل مع `NaN` و`-0` وفق `SameValueZero`.",
            en: 'The plain object collapses both keys into `"[object Object]"`, while `Map` preserves each object\'s identity and handles `NaN` and `-0` via `SameValueZero`.',
          },
          expectedOutput: "second\n90\nmissing\ntrue\n4",
        },
        callout: {
          kind: "security",
          title: {
            ar: "مقاومة تلوّث النموذج الأولي (`Prototype Pollution`)",
            en: "Prototype pollution resistance",
          },
          body: {
            ar: "عند تخزين مفاتيح قادمة من مدخلات مستخدم أو JSON غير موثوق (مثل `__proto__` أو `constructor` أو `toString`) داخل كائن `{}`، فإن الوصول إلى `counts[key]` قد يقرأ دالة موروثة من `Object.prototype` بدل `undefined`، وقد يؤدّي الدمج غير المحقّق إلى تلويث النموذج الأولي. **الحل:** استخدم `Map` افتراضيًا للبيانات الديناميكية المفهرسة؛ وإن اضطررت إلى كائن عادي لأنك تحتاج `JSON.stringify` مباشرةً فأنشئه بـ`Object.create(null)` لقطع سلسلة النموذج الأولي.",
            en: "When storing keys from untrusted user input or parsed JSON (such as `__proto__`, `constructor`, or `toString`) in a plain `{}`, reading `counts[key]` can return an inherited `Object.prototype` member instead of `undefined`, and unchecked merges can pollute the prototype. **Mitigation:** default to `Map` for dynamic keyed dictionaries; if you must use an object for direct JSON serialization, create it with `Object.create(null)` to remove the prototype chain.",
          },
        },
      },
      {
        title: {
          ar: "واجهات `Map` و`Set` والتحويل بين المجموعات",
          en: "`Map` and `Set` APIs and conversions",
        },
        paragraphs: {
          ar: [
            "يقبل مُنشئ `new Map(iterable)` أي قابل للتكرار يُنتج أزواج `[key, value]` (مثل مصفوفة أزواج أو `Object.entries(obj)` أو `Map` أخرى). الواجهة الأساسية متّسقة وواضحة: `set(key, value)` (وتُرجع الـ`Map` نفسها فتسمح بالتسلسل)، `get(key)`، `has(key)`، `delete(key)` (تُرجع `boolean`)، و`clear()`. للتكرار توفّر `keys()` و`values()` و`entries()` (وهي المُكرِّر الافتراضي في `for...of`)، إضافةً إلى `forEach((value, key, map) => ...)`. ولتحويلها إلى كائن عادي عند الحاجة للتسلسل نستخدم `Object.fromEntries(map)`.",
            "أما **`Set`** فتقبل أي قابل للتكرار لتصفية القيم المكررة فورًا: `const unique = [...new Set(items)]`. واجهتها هي `add(value)` (تُرجع الـ`Set` نفسها)، `has(value)`، `delete(value)`، `clear()`، والخاصية `size`. وللحفاظ على تناسقها مع `Map` توفّر `keys()` و`values()` (متماثلتان) و`entries()` التي تُنتج `[value, value]` و`forEach((value, valueAgain, set) => ...)`.",
          ],
          en: [
            "The `new Map(iterable)` constructor accepts any iterable yielding `[key, value]` pairs (such as an array of tuples, `Object.entries(obj)`, or another `Map`). Its core API is small and consistent: `set(key, value)` (returns the `Map` for chaining), `get(key)`, `has(key)`, `delete(key)` (returns a `boolean`), and `clear()`. Iteration uses `keys()`, `values()`, `entries()` (also the default for `for...of`), and `forEach((value, key, map) => ...)`. To convert back to a plain object for serialization, call `Object.fromEntries(map)`.",
            "A **`Set`** accepts any iterable to deduplicate values immediately: `const unique = [...new Set(items)]`. Its API provides `add(value)` (chainable), `has(value)`, `delete(value)`, `clear()`, and `size`. For API symmetry with `Map`, `keys()` and `values()` are identical, `entries()` yields `[value, value]`, and `forEach((value, valueAgain, set) => ...)` passes the value twice.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const roleCounts = new Map();
for (const role of ["learner", "admin", "learner", "__proto__"]) {
  roleCounts.set(role, (roleCounts.get(role) ?? 0) + 1);
}
console.log(roleCounts.get("learner")); // 2
console.log(roleCounts.get("__proto__")); // 1 (just a normal key!)

// Chainable Set deduplication
const tags = new Set(["js", "es2025", "js"]).add("maps");
console.log([...tags]); // ["js", "es2025", "maps"]
console.log(tags.delete("es2025"), tags.size); // true 2`,
          explanation: {
            ar: "لاحظ أن `__proto__` عومل كمفتاح عادي آمن تمامًا داخل `Map`، بينما أزالت `Set` التكرار وأتاحت سلسلة `.add()`.",
            en: "Notice `__proto__` is treated as a completely ordinary, safe key in `Map`, while `Set` deduplicates values and supports chaining `.add()`.",
          },
          expectedOutput: "2\n1\n[ 'js', 'es2025', 'maps' ]\ntrue 2",
        },
        table: {
          title: {
            ar: "مقارنة `Object` و`Map` و`Array` و`Set`",
            en: "Comparison of `Object`, `Map`, `Array`, and `Set`",
          },
          headers: {
            ar: ["المعيار", "`Object`", "`Map`", "`Array` / `Set`"],
            en: ["Criterion", "`Object`", "`Map`", "`Array` / `Set`"],
          },
          rows: [
            {
              cellsAr: [
                "أنواع المفاتيح / القيم",
                "`string` و`Symbol` فقط",
                "أي قيمة (بما فيها الكائنات و`NaN`)",
                "فهارس رقمية / أي قيمة فريدة",
              ],
              cellsEn: [
                "Key / value types",
                "`string` and `Symbol` only",
                "Any value (objects, `NaN`, functions)",
                "Numeric indices / any unique value",
              ],
            },
            {
              cellsAr: [
                "حساب الحجم",
                "`Object.keys(o).length` (`O(n)`)",
                "`map.size` (`O(1)`)",
                "`arr.length` / `set.size` (`O(1)`)",
              ],
              cellsEn: [
                "Size lookup",
                "`Object.keys(o).length` (O(n))",
                "`map.size` (O(1))",
                "`arr.length` / `set.size` (O(1))",
              ],
            },
            {
              cellsAr: [
                "البحث عن وجود عنصر",
                "`Object.hasOwn(o, k)`",
                "`map.has(k)` (`O(1)`)",
                "`arr.includes()` (`O(n)`) / `set.has()` (`O(1)`)",
              ],
              cellsEn: [
                "Membership check",
                "`Object.hasOwn(o, k)`",
                "`map.has(k)` (O(1))",
                "`arr.includes()` (O(n)) / `set.has()` (O(1))",
              ],
            },
            {
              cellsAr: [
                "ترتيب التكرار",
                "أرقام أولًا ثم بقية المفاتيح",
                "ترتيب الإدراج الحقيقي دائمًا",
                "ترتيب الفهارس / ترتيب الإدراج",
              ],
              cellsEn: [
                "Iteration order",
                "Integer keys first, then rest",
                "Strict insertion order always",
                "Index order / insertion order",
              ],
            },
            {
              cellsAr: [
                "خطر التصادم مع `prototype`",
                "مرتفع بدون `Object.create(null)`",
                "معدوم",
                "غير وارد في عناصر `Set`",
              ],
              cellsEn: [
                "Prototype collision risk",
                "High unless `Object.create(null)`",
                "None",
                "None for `Set` members",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عمليات المجموعات الرياضية في ES2025",
          en: "ES2025 Set mathematical methods",
        },
        paragraphs: {
          ar: [
            "أضاف معيار **ES2025** سبع طرق قياسية إلى `Set.prototype` لإجراء عمليات نظرية المجموعات مباشرةً دون تحويل إلى مصفوفات أو كتابة حلقات متكررة. تُرجع الطرق الأربع الأولى `Set` جديدة دون تعديل المجموعتين الأصليتين (غير مدمّرة)، وهي: **`union(other)`** (الاتحاد)، **`intersection(other)`** (التقاطع)، **`difference(other)`** (الفرق `A \\ B`)، و**`symmetricDifference(other)`** (العناصر الموجودة في إحدى المجموعتين دون الأخرى).",
            "وتُرجع الطرق الثلاث الأخرى قيمة منطقية (`boolean`) لفحص العلاقات: **`isSubsetOf(other)`** (هل كل عناصر `A` موجودة في `B`؟)، و**`isSupersetOf(other)`** (هل `A` تحتوي كل عناصر `B`؟)، و**`isDisjointFrom(other)`** (هل لا يوجد أي عنصر مشترك بينهما؟). والميزة الأنيقة في المواصفة أنها تقبل **أي كائن شبيه بالمجموعة (`Set-like`)** يملك `size` و`has()` و`keys()` وليس `Set` فقط (مثل `Map` أو كائن مخصّص).",
          ],
          en: [
            "**ES2025** added seven standard methods to `Set.prototype` for set-theoretic operations without converting to arrays or hand-writing loops. Four return a new `Set` without mutating either input: **`union(other)`**, **`intersection(other)`**, **`difference(other)`** (`A \\ B`), and **`symmetricDifference(other)`** (elements in exactly one of the two sets).",
            "The other three return a `boolean` relation: **`isSubsetOf(other)`** (every element of `A` is in `B`), **`isSupersetOf(other)`** (`A` contains every element of `B`), and **`isDisjointFrom(other)`** (no elements in common). Notably, the specification accepts any **Set-like** object exposing `size`, `has()`, and `keys()` — not strictly a `Set` instance.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const frontend = new Set(["html", "css", "js"]);
const backend = new Set(["js", "python", "sql"]);

// Feature-detect ES2025 Set methods with a clean fallback
const hasES2025 = typeof frontend.intersection === "function";

const shared = hasES2025
  ? frontend.intersection(backend)
  : new Set([...frontend].filter((x) => backend.has(x)));

const onlyFrontend = hasES2025
  ? frontend.difference(backend)
  : new Set([...frontend].filter((x) => !backend.has(x)));

console.log("shared:", [...shared]); // ["js"]
console.log("onlyFrontend:", [...onlyFrontend]); // ["html", "css"]`,
          explanation: {
            ar: "التحقق من وجود الدالة (`feature detection`) يضمن عمل الشيفرة على البيئات الحديثة بالسرعة الأصلية وعلى البيئات الأقدم بالبديل المختصر.",
            en: "Feature detection uses the native ES2025 method when available and falls back cleanly on older runtimes.",
          },
          expectedOutput: "shared: [ 'js' ]\nonlyFrontend: [ 'html', 'css' ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "التوافق والبدائل (Fallback Note)",
            en: "Compatibility and fallback note",
          },
          body: {
            ar: "رغم أن جميع المتصفحات الحديثة وNode.js 22+ تدعم طرق المجموعات في ES2025، إلا أن البيئات الأقدم قد ترمي `TypeError: a.union is not a function`. بديل سريع وآمن: `union` عبر `new Set([...a, ...b])`، و`intersection` عبر `[...a].filter(x => b.has(x))`، و`difference` عبر `[...a].filter(x => !b.has(x))`، و`isSubsetOf` عبر `[...a].every(x => b.has(x))`.",
            en: "Modern browsers and Node.js 22+ support ES2025 Set methods, but older targets can throw `TypeError: a.union is not a function`. Concise fallbacks: `union` = `new Set([...a, ...b])`, `intersection` = `[...a].filter(x => b.has(x))`, `difference` = `[...a].filter(x => !b.has(x))`, and `isSubsetOf` = `[...a].every(x => b.has(x))`.",
          },
        },
      },
      {
        title: {
          ar: "`WeakMap` و`WeakSet` وجمع القمامة (`Garbage Collection`)",
          en: "`WeakMap`, `WeakSet`, and garbage collection",
        },
        paragraphs: {
          ar: [
            "الاحتفاظ بكائن كمفتاح داخل `Map` عادية يشكّل **مرجعًا قويًا (`strong reference`)**: حتى لو حذفت كل المراجع الأخرى لهذا الكائن من تطبيقك، فلن يستطيع جامع القمامة (`GC`) تحرير ذاكرته طالما بقي المفتاح داخل الـ`Map`، مما يُحدث **تسريب ذاكرة (`memory leak`)** صامتًا في الخوادم والتطبيقات طويلة العمر.",
            "تحلّ **`WeakMap`** و**`WeakSet`** هذه المشكلة عبر **مراجع ضعيفة (`weak references`)**: يجب أن تكون المفاتيح (أو عناصر `WeakSet`) **كائنات** أو **رموزًا غير مسجَّلة (`non-registered Symbol`)** منذ ES2023، ومتى أصبح الكائن غير قابل للوصول من أي مكان آخر في البرنامج يُحرِّر جامع القمامة الذاكرة المرتبطة به تلقائيًا. ولأن توقيت جمع القمامة غير حتمي ولا يجوز أن تكشفه اللغة، **لا توجد** خصائص `size` أو `keys()` أو `clear()` ولا يمكن التكرار فوق `WeakMap` أو `WeakSet`.",
            "من أشهر الاستخدامات العملية: (1) **ذاكرة بيانات وصفية خاصة / تخزين مؤقت (`private metadata cache`)** عبر `WeakMap` بحيث تُربط نتيجة حساب مكلف أو حالة داخلية بكائن خارجي دون تعديله أو منعه من التحرير؛ (2) **تتبع الكائنات التي تمت زيارتها (`cycle-safe tracking`)** عبر `WeakSet` أثناء اجتياز الرسوم البيانية أو التجميد العميق أو التسلسل المخصّص.",
          ],
          en: [
            "Holding an object as a key in a regular `Map` creates a **strong reference**: even after every other variable drops that object, the garbage collector (GC) cannot reclaim it while the `Map` stays alive, causing a silent **memory leak** in long-running apps and servers.",
            "**`WeakMap`** and **`WeakSet`** solve this with **weak references**: keys (or `WeakSet` members) must be **objects** or (since ES2023) **non-registered `Symbol`s**. Once no strong reference reaches the key anywhere else, the GC can automatically reclaim both the key and its associated entry. Because GC timing is non-deterministic and must not be observable, neither collection exposes `size`, `keys()`, `clear()`, or iteration.",
            "Two classic real-world patterns are: (1) **private metadata / memoization caches** in a `WeakMap`, attaching computed data or internal state to external objects without mutating them or pinning them in memory; and (2) **cycle-safe visited tracking** in a `WeakSet` while traversing graphs, deep-freezing objects, or running custom serializers.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// Private metadata cache keyed by object identity
const secretToken = new WeakMap();
const user = { name: "Nadia" };
secretToken.set(user, { role: "editor", loginCount: 1 });
console.log(secretToken.get(user).role); // "editor"

// Cycle-safe graph traversal with WeakSet
function countNodes(node, seen = new WeakSet()) {
  if (!node || typeof node !== "object" || seen.has(node)) return 0;
  seen.add(node);
  return 1 + countNodes(node.next, seen);
}

const a = { id: 1 };
const b = { id: 2, next: a };
a.next = b; // circular reference!
console.log("nodes:", countNodes(a)); // 2 (terminates cleanly)`,
          explanation: {
            ar: "`WeakMap` تخزّن بيانات خاصة لا تظهر في `Object.keys(user)`، و`WeakSet` تمنع الحلقة اللانهائية عند اجتياز مراجع دائرية دون إبقاء العقد في الذاكرة بعد انتهاء الدالة.",
            en: "`WeakMap` attaches private data invisible to `Object.keys(user)`, and `WeakSet` prevents infinite loops on circular references without pinning nodes in memory afterward.",
          },
          expectedOutput: "editor\nnodes: 2",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `obj[key] = value` مع `Map`",
          en: "Using bracket notation `map[key] = value` on a `Map`",
        },
        body: {
          ar: "بما أن `Map` كائن في JavaScript فإن `map['x'] = 1` لا يضيف مدخلًا إلى الـ`Map` بل يضيف خاصية عادية على الكائن، فلا يظهر في `map.get('x')` ولا في `map.size`. استخدم دائمًا `set` و`get` و`has`.",
          en: "Because a `Map` is still an object, `map['x'] = 1` sets a regular object property rather than a `Map` entry — `map.get('x')` and `map.size` will ignore it. Always use `set`, `get`, and `has`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "البحث عن كائن جديد مطابق بالشكل داخل `Map` أو `Set`",
          en: "Looking up a freshly created structurally equal object",
        },
        body: {
          ar: "المقارنة للكائنات تتم بالمرجع (`SameValueZero` تقارن الهوية). لذا `new Set([{ a: 1 }]).has({ a: 1 })` تُرجع `false` لأن الكائنين مختلفان في الذاكرة. احتفظ بالمرجع الأصلي أو استخدم مفتاحًا أوليًا معرِّفًا مثل `id`.",
          en: "Objects are compared by reference identity under `SameValueZero`. Thus `new Set([{ a: 1 }]).has({ a: 1 })` returns `false` because they are two distinct allocations. Keep the original reference or key by a primitive ID.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: محلل تكرار الكلمات الآمن باستخدام `Map` و`Set`",
          en: "Exercise: safe word-frequency analyzer with `Map` and `Set`",
        },
        prompt: {
          ar: "اكتب دالة `analyzeWords(words, stopWords)` تستقبل مصفوفة كلمات ومجموعة كلمات مستبعدة (`Set`)، وتُرجع `Map` تحتوي على عدد تكرار كل كلمة غير مستبعدة (بما فيها كلمات حساسة مثل `constructor` أو `__proto__`).",
          en: "Write `analyzeWords(words, stopWords)` taking an array of words and a `Set` of ignored words, returning a `Map` of counts for every non-ignored word (including tricky names like `constructor` or `__proto__`).",
        },
        requirements: {
          ar: [
            "استخدم `Map` لتخزين العدادات لمنع تصادمات النموذج الأولي.",
            "استخدم `stopWords.has(word)` للتحقق بزمن `O(1)`.",
            "لا تعدّل المصفوفة أو المجموعة الأصلية.",
          ],
          en: [
            "Use a `Map` for counts to prevent prototype collisions.",
            "Use `stopWords.has(word)` for O(1) filtering.",
            "Do not mutate the input array or `Set`.",
          ],
        },
        hint: {
          ar: "استخدم `(counts.get(word) ?? 0) + 1` لتحديث العدّاد، وحوّل الكلمة إلى أحرف صغيرة إن أردت تجاهل حالة الأحرف.",
          en: "Update each entry with `(counts.get(word) ?? 0) + 1`, and normalize with `.toLowerCase()` if needed.",
        },
        solution: {
          language: "JavaScript",
          code: `function analyzeWords(words, stopWords) {
  const counts = new Map();
  for (const raw of words) {
    const word = raw.toLowerCase();
    if (stopWords.has(word)) continue;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  return counts;
}

const stop = new Set(["the", "and"]);
const result = analyzeWords(["The", "__proto__", "constructor", "and", "__proto__"], stop);
console.log(Object.fromEntries(result));`,
          explanation: {
            ar: "`Map` تمنع أي تداخل مع `Object.prototype` و`Set.has()` تبقي الزمن الخطي `O(n)` للمدخل كله.",
            en: "`Map` prevents any collision with `Object.prototype`, and `Set.has()` keeps the whole pass linear in O(n).",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `Map` للقاموس الديناميكي ومفاتيح الكائنات، و`Set` للتفرّد والبحث `O(1)`.",
      "`SameValueZero` تجعل `NaN === NaN` وتوحّد `-0` مع `+0`.",
      "توفر ES2025 طرق المجموعات القياسية (`union`، `intersection`، `difference`...) مع بدائل بسيطة للبيئات الأقدم.",
      "`WeakMap` و`WeakSet` تمنعان تسريب الذاكرة للبيانات الوصفية وتتبع الدورات، لكنهما غير قابلتين للتكرار.",
      "استخدم `Map` أو `Object.create(null)` دائمًا مع مفاتيح غير موثوقة لدرء مخاطر تلوّث النموذج الأولي.",
    ],
    takeawaysEn: [
      "Use `Map` for dynamic dictionaries and object keys, and `Set` for O(1) uniqueness and membership checks.",
      "`SameValueZero` treats `NaN` as equal to `NaN` and normalizes `-0` to `+0`.",
      "ES2025 adds standard Set operations (`union`, `intersection`, `difference`, etc.) with simple fallbacks for older targets.",
      "`WeakMap` and `WeakSet` prevent memory leaks for metadata caches and cycle tracking, at the cost of non-enumerability.",
      "Always prefer `Map` or `Object.create(null)` for untrusted keys to mitigate prototype pollution.",
    ],
    glossary: [
      {
        term: "SameValueZero",
        definition: {
          ar: "خوارزمية مساواة في ECMA-262 تُعدّ `NaN` مساويةً لـ`NaN` و`-0` مساويًا لـ`+0`.",
          en: "An ECMA-262 equality algorithm treating `NaN` as equal to `NaN` and `-0` as equal to `+0`.",
        },
      },
      {
        term: "Weak reference",
        definition: {
          ar: "مرجع إلى كائن لا يمنع جامع القمامة من تحريره عند غياب المراجع القوية.",
          en: "A reference to an object that does not prevent garbage collection when no strong references remain.",
        },
      },
      {
        term: "Prototype pollution",
        definition: {
          ar: "ثغرة تحدث عندما تؤثر مفاتيح غير موثوقة مثل `__proto__` على `Object.prototype` وتغيّر سلوك الكائنات.",
          en: "A vulnerability where untrusted keys like `__proto__` alter `Object.prototype` and affect other objects.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `// 1. Map with arbitrary keys & SameValueZero
const userMeta = new Map();
const u1 = { id: 1, name: "Tariq" };
userMeta.set(u1, { role: "mentor" });
userMeta.set(NaN, "not-a-number");
userMeta.set("__proto__", "safe-key");
console.log("Map size:", userMeta.size, "role:", userMeta.get(u1).role);
console.log("NaN lookup:", userMeta.get(NaN), "proto:", userMeta.get("__proto__"));

// 2. Set + ES2025 methods with fallback
const a = new Set([1, 2, 3, 4]);
const b = new Set([3, 4, 5]);
const union = typeof a.union === "function" ? a.union(b) : new Set([...a, ...b]);
const inter = typeof a.intersection === "function"
  ? a.intersection(b)
  : new Set([...a].filter((x) => b.has(x)));
const diff = typeof a.difference === "function"
  ? a.difference(b)
  : new Set([...a].filter((x) => !b.has(x)));
console.log("union:", [...union]);
console.log("intersection:", [...inter]);
console.log("difference:", [...diff]);

// 3. WeakSet cycle-safe check
const seen = new WeakSet();
const nodeA = { name: "A" };
nodeA.self = nodeA;
console.log("already seen?", seen.has(nodeA));
seen.add(nodeA);
console.log("after add:", seen.has(nodeA));`,
    quiz: [
      {
        questionAr:
          "ما قيمة `new Set([NaN, NaN, -0, +0]).size` وفق خوارزمية `SameValueZero`؟",
        questionEn:
          "What is `new Set([NaN, NaN, -0, +0]).size` under `SameValueZero`?",
        optionsAr: ["`4`", "`3`", "`2`", "`1`"],
        optionsEn: ["`4`", "`3`", "`2`", "`1`"],
        answer: 2,
        explanationAr:
          "وفق `SameValueZero` تتساوى `NaN` مع `NaN` ويتساوى `-0` مع `+0`، فيبقى عنصران فقط: `NaN` و`0`.",
        explanationEn:
          "Under `SameValueZero`, `NaN` equals `NaN` and `-0` equals `+0`, leaving only two unique values: `NaN` and `0`.",
      },
      {
        questionAr:
          "لماذا لا تحتوي `WeakMap` على الخاصية `size` أو دالة `keys()`؟",
        questionEn:
          "Why does `WeakMap` have no `size` property or `keys()` method?",
        optionsAr: [
          "لأن توقيت جمع القمامة غير حتمي ولا يجوز أن تكشفه اللغة عبر تعداد المفاتيح الحية.",
          "لأنها تخزّن السلاسل النصية فقط ولا تقبل الكائنات.",
          "لأنها تحذف جميع العناصر بعد كل قراءة.",
          "لأنها مجرد نسخة أبطأ من `Object.freeze`.",
        ],
        optionsEn: [
          "Because garbage collection timing is non-deterministic and must not be observable by enumerating live keys.",
          "Because it only stores strings and rejects objects.",
          "Because it deletes every entry immediately after reading.",
          "Because it is just a slower alias for `Object.freeze`.",
        ],
        answer: 0,
        explanationAr:
          "إتاحة `size` أو التكرار ستجعل حالة جامع القمامة مرئية وغير متوقعة للبرنامج، لذلك تمنعها مواصفة ECMA-262.",
        explanationEn:
          "Exposing `size` or iteration would leak GC state and produce non-deterministic results, so ECMA-262 forbids them.",
      },
      {
        questionAr:
          "أي طريقة ES2025 في `Set` تُرجع `true` فقط إذا لم يشترك مجموعتان في أي عنصر؟",
        questionEn:
          "Which ES2025 `Set` method returns `true` only when two sets share no elements?",
        optionsAr: [
          "`isSubsetOf()`",
          "`symmetricDifference()`",
          "`difference()`",
          "`isDisjointFrom()`",
        ],
        optionsEn: [
          "`isSubsetOf()`",
          "`symmetricDifference()`",
          "`difference()`",
          "`isDisjointFrom()`",
        ],
        answer: 3,
        explanationAr:
          "`isDisjointFrom()` تفحص انعدام التقاطع وتُرجع `boolean`، بينما `difference()` و`symmetricDifference()` تُرجعان `Set` جديدة.",
        explanationEn:
          "`isDisjointFrom()` tests for an empty intersection and returns a `boolean`, whereas `difference()` and `symmetricDifference()` return new sets.",
      },
      {
        questionAr:
          "ما الخيار الأكثر أمانًا لعدّ تكرار مفاتيح نصية قادمة من مدخلات مستخدم (مثل `__proto__` أو `toString`)؟",
        questionEn:
          "Which choice is safest for counting string keys coming from untrusted user input (like `__proto__` or `toString`)?",
        optionsAr: [
          "كائن حرفي عادي `{}` مع الوصول `counts[key]`.",
          "`Map` باستخدام `get()` و`set()` (أو `Object.create(null)` عند الحاجة لكائن).",
          "مصفوفة `[]` مع فهرسة نصية.",
          "دمج المدخلات عبر `Object.assign({}, input)`.",
        ],
        optionsEn: [
          "A plain object literal `{}` accessed via `counts[key]`.",
          "A `Map` using `get()` and `set()` (or `Object.create(null)` when an object is required).",
          "An array `[]` with string keys.",
          "Merging input via `Object.assign({}, input)`.",
        ],
        answer: 1,
        explanationAr:
          "`Map` معزولة تمامًا عن `Object.prototype` وتعامِل `__proto__` و`toString` كمفاتيح بيانات عادية.",
        explanationEn:
          "`Map` is completely isolated from `Object.prototype` and treats `__proto__` and `toString` as ordinary data keys.",
      },
    ],
  },
  {
    slug: "iterators-generators",
    titleAr:
      "المُكرِّرات والمولِّدات: بروتوكولات التكرار و`function*` والتقييم الكسول",
    titleEn:
      "Iterators and generators: iteration protocols, `function*`, and lazy evaluation",
    summaryAr:
      "بروتوكولا `Iterable` و`Iterator` (`[Symbol.iterator]` و`next()`)، مستهلكو التكرار (`for...of` و`spread` والتفكيك)، بناء كائنات قابلة للتكرار، دوال المولِّدات `function*` و`yield` و`yield*` والتواصل ثنائي الاتجاه عبر `next(val)` و`return()`/`throw()`، والتقييم الكسول والمتتاليات اللانهائية ولمحة عن `Iterator Helpers`.",
    summaryEn:
      "The `Iterable` and `Iterator` protocols (`[Symbol.iterator]` and `next()`), consumers (`for...of`, spread, destructuring), custom iterables, generator functions (`function*`, `yield`, `yield*`, two-way `next(val)`, `return()`/`throw()`), lazy evaluation, infinite sequences, memory efficiency vs. eager arrays, and a preview of iterator helpers.",
    duration: "45 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Iterators_and_generators",
    prerequisitesAr: [
      "الدوال والنطاقات و`Symbol` في JavaScript.",
      "حلقات `for...of` وعامل الانتشار (`spread`) وتفكيك المصفوفات.",
    ],
    prerequisitesEn: [
      "Functions, scopes, and `Symbol` in JavaScript.",
      "`for...of` loops, spread syntax, and array destructuring.",
    ],
    objectivesAr: [
      "شرح بروتوكولَي `Iterable` و`Iterator` وكيف يستهلكهما `for...of` و`spread` والتفكيك.",
      "بناء كائن مخصّص قابل للتكرار عبر `[Symbol.iterator]()` يُرجع `next() -> { value, done }`.",
      "كتابة دوال مولِّدة `function*` تستخدم `yield` و`yield*` وتمرير القيم ثنائي الاتجاه عبر `next(val)` و`return()`/`throw()`.",
      "استخدام التقييم الكسول لمعالجة متتاليات ضخمة أو لانهائية بذاكرة ثابتة `O(1)` مقارنةً بالمصفوفات المتحمسة (`eager`).",
    ],
    objectivesEn: [
      "Explain the `Iterable` and `Iterator` protocols and how `for...of`, spread, and destructuring consume them.",
      "Build a custom iterable using `[Symbol.iterator]()` that returns `next() -> { value, done }`.",
      "Write generator functions (`function*`) using `yield`, `yield*`, two-way `next(val)`, and `return()`/`throw()`.",
      "Use lazy evaluation to process huge or infinite sequences in O(1) memory instead of eager arrays.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "بروتوكولا `Iterable` و`Iterator` ومستهلكو التكرار",
          en: "The `Iterable` and `Iterator` protocols and consumers",
        },
        paragraphs: {
          ar: [
            "عرّفت ES2015 طريقة موحّدة للتكرار عبر أي بنية بيانات بالاعتماد على بروتوكولين بسيطين. الأول هو **`Iterable` (قابل للتكرار)**: أي كائن يملك دالة تحت المفتاح الرمزي `[Symbol.iterator]()` تُرجع كائن مُكرِّر. والثاني هو **`Iterator` (مُكرِّر)**: أي كائن يملك دالة `next()` تُرجع في كل استدعاء كائن نتيجة بالشكل `{ value, done }`؛ حيث `done: false` تعني أن هناك قيمة حالية، و`done: true` تعني انتهاء التسلسل (وفي هذه الحالة تكون `value` اختيارية).",
            "المصفوفات والسلاسل النصية و`Map` و`Set` و`TypedArray` كلها `Iterable` افتراضيًا. أمّا **مستهلكو التكرار (`consumers`)** في اللغة فهم كل بناء يستدعي `[Symbol.iterator]()` تلقائيًا ويسحب القيم عبر `next()` حتى `done: true`: حلقة `for...of`، عامل الانتشار `[...x]` و`fn(...x)`، التفكيك `const [a, b] = x`، و`Array.from(x)`، ومُنشئا `new Set(x)` و`new Map(x)`. لاحظ أن الكائنات العادية `{}` ليست `Iterable` افتراضيًا ما لم تضف لها `[Symbol.iterator]`.",
          ],
          en: [
            "ES2015 unified iteration across data structures with two small protocols. An **`Iterable`** is any object implementing a `[Symbol.iterator]()` method that returns an iterator. An **`Iterator`** is any object implementing `next()`, returning a result object `{ value, done }`: `done: false` provides the current value, and `done: true` signals completion (with an optional final `value`).",
            "Arrays, strings, `Map`, `Set`, and typed arrays are all built-in iterables. **Consumers** are language constructs that automatically call `[Symbol.iterator]()` and pull via `next()` until `done: true`: `for...of`, spread (`[...x]`, `fn(...x)`), array destructuring (`const [a, b] = x`), `Array.from(x)`, `new Set(x)`, and `new Map(x)`. Plain objects `{}` are not iterable unless you define `[Symbol.iterator]`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// Custom reusable Iterable (creates a fresh iterator on each loop)
const range = {
  from: 1,
  to: 4,
  [Symbol.iterator]() {
    let current = this.from;
    const end = this.to;
    return {
      next() {
        if (current <= end) return { value: current++, done: false };
        return { value: undefined, done: true };
      },
    };
  },
};

console.log([...range]); // [1, 2, 3, 4]
const [first, second] = range; // pulls only 2 values!
console.log(first, second); // 1 2`,
          explanation: {
            ar: "بما أن `[Symbol.iterator]()` يُنشئ متغيّر `current` جديدًا في كل استدعاء، يمكن تكرار `range` عدة مرات. والتفكيك `[first, second]` لا يسحب إلا أول قيمتين فقط.",
            en: "Because `[Symbol.iterator]()` initializes a fresh `current` variable on each call, `range` is reusable. Destructuring `[first, second]` pulls only the first two values.",
          },
          expectedOutput: "[ 1, 2, 3, 4 ]\n1 2",
        },
      },
      {
        title: {
          ar: "دوال المولِّدات: `function*` و`yield` و`yield*`",
          en: "Generator functions: `function*`, `yield`, and `yield*`",
        },
        paragraphs: {
          ar: [
            "كتابة آلة حالة يدويًا داخل `next()` تصبح مرهقة بسرعة مع المنطق المتفرّع. هنا تأتي **دالة المولِّد (`generator function`)** المعرَّفة بـ`function*`: عند استدعائها **لا يُنفَّذ جسمها فورًا**، بل تُرجع كائن مولِّد (`Generator`) يطبّق البروتوكولين معًا (`Iterable` و`Iterator`). عند أول `next()` يعمل الجسم حتى يصل إلى **`yield value`**، فيُعلَّق سياق التنفيذ (بما فيه المتغيّرات المحلية وموضع السطر) وتُعاد `{ value, done: false }`؛ وعند الاستدعاء التالي يُستأنف التنفيذ من حيث توقف بالضبط.",
            "وتسمح **`yield* iterable`** بتفويض التكرار مباشرةً إلى قابل للتكرار آخر أو مولِّد آخر دون كتابة حلقة `for...of` داخلية. هذا يجعل تسطيح الأشجار أو دمج عدة مصادر بيانات في تدفق واحد واضحًا جدًا وقليل الأخطاء.",
          ],
          en: [
            "Hand-coding a state machine inside `next()` gets tedious as logic branches. A **generator function** (`function*`) automates it: calling it **does not execute the body immediately**; instead it returns a `Generator` object that is both an `Iterable` and an `Iterator`. Each `next()` runs the body until **`yield value`**, suspending its execution context (locals and instruction pointer) and returning `{ value, done: false }`. The next call resumes right where it left off.",
            "**`yield* iterable`** delegates directly to another iterable or generator without writing an inner `for...of` loop. This makes tree flattening and composing multiple streams concise and readable.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function* inner() {
  yield "b";
  yield "c";
}

function* combined() {
  yield "a";
  yield* inner(); // delegate to another generator
  yield* ["d", "e"]; // or any iterable
}

console.log([...combined()]); // ["a", "b", "c", "d", "e"]`,
          explanation: {
            ar: "تفوّض `yield*` كل القيم من مولِّد `inner` ثم من المصفوفة مباشرةً إلى مستهلك `combined()`.",
            en: "`yield*` delegates every value from `inner` and then from the array straight through to the consumer of `combined()`.",
          },
          expectedOutput: "[ 'a', 'b', 'c', 'd', 'e' ]",
        },
      },
      {
        title: {
          ar: "التواصل ثنائي الاتجاه: `next(val)` و`return()` و`throw()`",
          en: "Two-way communication: `next(val)`, `return()`, and `throw()`",
        },
        paragraphs: {
          ar: [
            "لا تكتفي `yield` بإخراج قيمة للمستهلك، بل تعمل أيضًا **كنقطة استقبال**! عندما يستدعي المستهلك `gen.next(arg)` تُستبدل عبارة `yield` التي أُوقف عندها المولِّد بالقيمة `arg`. **تفصيل مهم:** الوسيط الممرَّر إلى **أول** `next()` يُتجاهَل لأن المولِّد لم يصل بعد إلى أي `yield` لاستقباله.",
            "ويملك كائن المولِّد أيضًا طريقتين للتحكم من الخارج: **`gen.return(value)`** تُنهي المولِّد فورًا وتنفّذ كتلة `finally` إن وُجدت ثم تُرجع `{ value, done: true }` (وهذا ما يستدعيه `for...of` تلقائيًا عند `break`). أمّا **`gen.throw(err)`** فتحقن استثناءً عند نقطة `yield` المعلّقة بحيث يمكن التقاطه داخل `try/catch` داخل المولِّد.",
          ],
          en: [
            "`yield` does not only send values out — it also **receives values in**. When the consumer calls `gen.next(arg)`, the suspended `yield` expression evaluates to `arg`. **Important detail:** any argument passed to the **first** `next()` is ignored because execution has not reached any `yield` yet.",
            "Generators expose two additional control methods: **`gen.return(value)`** terminates the generator early (still running any active `finally` block) and returns `{ value, done: true }` — this is what `for...of` triggers automatically on `break`. **`gen.throw(err)`** injects an exception at the suspended `yield` site so the generator can handle it with `try/catch`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function* accumulator() {
  let total = 0;
  try {
    while (true) {
      const input = yield total; // sends total out, receives next input
      if (input === undefined) break;
      total += input;
    }
  } catch (err) {
    yield "recovered:" + err.message;
  } finally {
    console.log("cleanup ran");
  }
}

const acc = accumulator();
console.log(acc.next().value); // 0 (starts generator; arg would be ignored)
console.log(acc.next(10).value); // 10
console.log(acc.next(5).value); // 15
console.log(acc.return("done")); // triggers finally -> { value: "done", done: true }`,
          explanation: {
            ar: "تُظهر التجربة تبادل القيم ذهابًا وإيابًا، وكيف تُشغّل `return()` كتلة `finally` لضمان تنظيف الموارد.",
            en: "This demonstrates two-way value passing and how `return()` still runs the `finally` block for resource cleanup.",
          },
          expectedOutput:
            "0\n10\n15\ncleanup ran\n{ value: 'done', done: true }",
        },
        table: {
          title: {
            ar: "مقارنة المصفوفة المتحمسة (`Eager Array`) مع المولِّد الكسول (`Lazy Generator`)",
            en: "Eager array vs. lazy generator",
          },
          headers: {
            ar: [
              "المعيار",
              "المصفوفة العادية (`Array`)",
              "المولِّد (`Generator`)",
            ],
            en: ["Criterion", "Plain `Array`", "`Generator`"],
          },
          rows: [
            {
              cellsAr: [
                "استهلاك الذاكرة",
                "`O(n)` لكل العناصر دفعةً واحدة",
                "`O(1)` يحسب عنصرًا واحدًا عند الطلب",
              ],
              cellsEn: [
                "Memory usage",
                "O(n) for all elements up front",
                "O(1) — computes one item on demand",
              ],
            },
            {
              cellsAr: [
                "المتتاليات اللانهائية",
                "مستحيلة (نفاد الذاكرة)",
                "طبيعية (`while (true) yield ...`)",
              ],
              cellsEn: [
                "Infinite sequences",
                "Impossible (out of memory)",
                "Natural (`while (true) yield ...`)",
              ],
            },
            {
              cellsAr: ["إعادة التكرار", "نعم دائمًا", "مرة واحدة فقط (يُستهلك)"],
              cellsEn: [
                "Reusable",
                "Yes, always",
                "Single-use (exhausted once iterated)",
              ],
            },
            {
              cellsAr: [
                "الوصول العشوائي `[i]`",
                "`O(1)`",
                "غير متاح (تسلسلي فقط)",
              ],
              cellsEn: [
                "Random access `[i]`",
                "O(1)",
                "Not available (sequential only)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التقييم الكسول والمتتاليات اللانهائية ولمحة عن `Iterator Helpers`",
          en: "Lazy evaluation, infinite sequences, and iterator helpers preview",
        },
        paragraphs: {
          ar: [
            "عند ربط طرق المصفوفات مثل `bigList.map(...).filter(...).slice(0, 5)` يُنفَّذ **التقييم المتحمس (`eager evaluation`)**: تُنشأ مصفوفة وسيطة كاملة من `map` ثم أخرى من `filter` حتى لو لم تحتج في النهاية إلا إلى خمسة عناصر! في المقابل يسمح المولِّد بـ**التقييم الكسول (`lazy evaluation`)**؛ فلا يُحسَب إلا ما يُسحَب فعلًا، ما يجعله مثاليًا لقراءة ملفات ضخمة، أو توليد أرقام Fibonacci لانهائية، أو إيقاف خط المعالجة فور العثور على أول نتيجة مطابقة.",
            "وقد أضاف معيار **ES2025** مجموعة **`Iterator Helpers`** مباشرةً على نموذج المُكرِّرات (`Iterator.prototype`): مثل `.map()` و`.filter()` و`.take(n)` و`.drop(n)` و`.flatMap()` و`.reduce()` و`.toArray()` و`.find()`، وهي **كسولة** ولا تخصّص مصفوفات وسيطة. تحقّق من التوفّر في بيئة التشغيل المستهدفة قبل استخدامها بدون `polyfill`.",
          ],
          en: [
            "Chaining array methods like `bigList.map(...).filter(...).slice(0, 5)` uses **eager evaluation**: it allocates a full intermediate array for `map` and another for `filter`, even if you only need five results. Generators enable **lazy evaluation**: values are computed strictly on demand, making them ideal for huge streams, infinite sequences like Fibonacci, or short-circuiting as soon as a match is found.",
            "**ES2025** adds **Iterator Helpers** directly on `Iterator.prototype`: `.map()`, `.filter()`, `.take(n)`, `.drop(n)`, `.flatMap()`, `.reduce()`, `.toArray()`, `.find()`, and more — all running lazily without intermediate arrays. Check target runtime support or provide a helper fallback before relying on them unconditionally.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function* naturals(start = 1) {
  while (true) yield start++;
}

function* take(iterable, limit) {
  let count = 0;
  for (const item of iterable) {
    if (count++ >= limit) return;
    yield item;
  }
}

// Lazy: pulls only 5 numbers even though naturals() is infinite
console.log([...take(naturals(10), 5)]); // [10, 11, 12, 13, 14]

// ES2025 Iterator Helpers preview (feature-detected)
const firstEvenSquares =
  typeof naturals().map === "function"
    ? naturals(1)
        .filter((n) => n % 2 === 0)
        .map((n) => n * n)
        .take(3)
        .toArray()
    : [4, 16, 36];
console.log("evenSquares:", firstEvenSquares);`,
          explanation: {
            ar: "`naturals()` لا تنتهي أبدًا لكن `take(..., 5)` تتوقف بعد سحب 5 قيم فقط بذاكرة ثابتة `O(1)`. وعند توفر `Iterator Helpers` تعمل السلسلة الكسولة بنفس البساطة.",
            en: "`naturals()` is infinite, yet `take(..., 5)` stops after pulling just 5 values in O(1) memory. When Iterator Helpers are available, the chained pipeline runs lazily too.",
          },
          expectedOutput: "[ 10, 11, 12, 13, 14 ]\nevenSquares: [ 4, 16, 36 ]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استهلاك المولِّد مرتين وتوقع عودة القيم",
          en: "Iterating a generator twice and expecting values again",
        },
        body: {
          ar: "كائن المولِّد `const g = gen()` يُستهلك **مرة واحدة فقط**. بعد انتهائه (`done: true`) فإن أي `for...of` ثانية عليه لن تنفّذ شيئًا. إذا أردت إعادة التكرار فاستدعِ دالة المولِّد مجددًا: `gen()`.",
          en: "A generator object `const g = gen()` is **single-use**. Once exhausted (`done: true`), a second `for...of` loop does zero iterations. Call the generator function `gen()` again for a fresh pass.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توقّع عمل `spread` على مولِّد لانهائي",
          en: "Spreading an infinite generator",
        },
        body: {
          ar: "كتابة `[...naturals()]` أو `Array.from(naturals())` تطلب كل القيم دفعةً واحدة فتتجمّد العملية وتنفد الذاكرة. قيّد المولِّد اللانهائي دائمًا بـ`take()` أو شرط `break` داخل `for...of`.",
          en: "`[...naturals()]` or `Array.from(naturals())` tries to materialize every value eagerly, hanging and exhausting memory. Always bound an infinite generator with `take()` or a `break` inside `for...of`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مولِّد Fibonacci الكسول مع `take`",
          en: "Exercise: lazy Fibonacci generator with `take`",
        },
        prompt: {
          ar: "اكتب مولِّدًا `fibonacci()` ينتج متتالية فيبوناتشي اللانهائية (`0, 1, 1, 2, 3, 5, ...`)، ثم استخدمه لاستخراج أول 8 أرقام دون إنشاء مصفوفة أكبر منها.",
          en: "Write a `fibonacci()` generator yielding the infinite Fibonacci sequence (`0, 1, 1, 2, 3, 5, ...`), then extract only the first 8 numbers without allocating anything larger.",
        },
        requirements: {
          ar: [
            "استخدم `function*` و`yield` داخل `while (true)`.",
            "استهلك أول 8 عناصر فقط باستخدام حلقة مع `break` أو دالة `take`.",
          ],
          en: [
            "Use `function*` and `yield` inside `while (true)`.",
            "Consume only the first 8 items using a loop with `break` or a `take` helper.",
          ],
        },
        hint: {
          ar: "استخدم التفكيك `[a, b] = [b, a + b]` لتحديث القيمتين في سطر واحد بعد `yield a`.",
          en: "Use destructuring `[a, b] = [b, a + b]` to advance both terms cleanly after `yield a`.",
        },
        solution: {
          language: "JavaScript",
          code: `function* fibonacci() {
  let a = 0;
  let b = 1;
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

const first8 = [];
for (const n of fibonacci()) {
  first8.push(n);
  if (first8.length === 8) break;
}
console.log(first8); // [0, 1, 1, 2, 3, 5, 8, 13]`,
          explanation: {
            ar: "لا يُحفظ في الذاكرة إلا متغيران (`a` و`b`)، ويتوقف المولِّد تمامًا عند `break`.",
            en: "Only two variables (`a` and `b`) stay in memory, and the generator stops cleanly on `break`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Iterable` يوفّر `[Symbol.iterator]()` الذي يُرجع `Iterator` بدالة `next() -> { value, done }`.",
      "كل من `for...of` و`spread` والتفكيك و`Array.from` مستهلكون لبروتوكول التكرار.",
      "`function*` يبني مولِّدًا يعلّق التنفيذ عند `yield` ويفوّض عبر `yield*` ويدعم `next(val)` و`return()`/`throw()`.",
      "التقييم الكسول يعالج المتتاليات الضخمة واللانهائية بذاكرة ثابتة `O(1)`، وتُكمّله `Iterator Helpers` في ES2025.",
    ],
    takeawaysEn: [
      "An `Iterable` provides `[Symbol.iterator]()` returning an `Iterator` with `next() -> { value, done }`.",
      "`for...of`, spread, destructuring, and `Array.from` are built-in consumers of the iteration protocol.",
      "`function*` builds a generator that pauses on `yield`, delegates via `yield*`, and supports two-way `next(val)` plus `return()`/`throw()`.",
      "Lazy evaluation handles huge or infinite sequences in O(1) memory, complemented by ES2025 Iterator Helpers.",
    ],
    glossary: [
      {
        term: "Iterable",
        definition: {
          ar: "كائن يطبّق `[Symbol.iterator]()` لإرجاع مُكرِّر يمكن استهلاكه عبر `for...of` أو `spread`.",
          en: "An object implementing `[Symbol.iterator]()` to return an iterator usable with `for...of` or spread.",
        },
      },
      {
        term: "Generator",
        definition: {
          ar: "كائن تُرجعه `function*` يجمع بروتوكولَي `Iterable` و`Iterator` ويُعلَّق ويُستأنف عند `yield`.",
          en: "An object returned by `function*` that is both iterable and an iterator, pausing and resuming at `yield`.",
        },
      },
      {
        term: "Lazy evaluation",
        definition: {
          ar: "استراتيجية تؤجّل حساب كل عنصر حتى يطلبه المستهلك فعليًا لتوفير الوقت والذاكرة.",
          en: "A strategy that defers computing each item until a consumer actually requests it, saving memory and work.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `// 1. Custom Iterable
const countdown = {
  from: 3,
  [Symbol.iterator]() {
    let n = this.from;
    return {
      next: () => (n > 0 ? { value: n--, done: false } : { done: true }),
    };
  },
};
console.log("countdown:", [...countdown]);

// 2. Generator with yield* and lazy take
function* naturals(start = 1) {
  while (true) yield start++;
}
function* take(iter, k) {
  let i = 0;
  for (const v of iter) {
    if (i++ >= k) return;
    yield v;
  }
}
console.log("first 5:", [...take(naturals(), 5)]);

// 3. Two-way next(val)
function* echoMultiplier(factor) {
  let value = yield "ready";
  while (true) {
    value = yield value * factor;
  }
}
const mult = echoMultiplier(3);
console.log(mult.next().value); // "ready"
console.log(mult.next(4).value); // 12
console.log(mult.next(7).value); // 21`,
    quiz: [
      {
        questionAr:
          "ما الشرط المطلوب ليكون كائن ما قابلًا للتكرار (`Iterable`)؟",
        questionEn: "What makes an object an `Iterable`?",
        optionsAr: [
          "أن يملك الخاصية `length` فقط.",
          "أن يطبّق دالة `[Symbol.iterator]()` تُرجع كائن مُكرِّر بدالة `next()`.",
          "أن يرث من `Array.prototype`.",
          "أن يكون مجمّدًا بـ`Object.freeze()`.",
        ],
        optionsEn: [
          "Having a `length` property alone.",
          "Implementing `[Symbol.iterator]()` returning an iterator object with `next()`.",
          "Inheriting from `Array.prototype`.",
          "Being frozen with `Object.freeze()`.",
        ],
        answer: 1,
        explanationAr:
          "بروتوكول `Iterable` في ECMA-262 يعتمد تحديدًا على وجود دالة `[Symbol.iterator]()` تُرجع `Iterator`.",
        explanationEn:
          "The ECMA-262 `Iterable` protocol specifically requires a `[Symbol.iterator]()` method returning an `Iterator`.",
      },
      {
        questionAr:
          "ماذا يحدث للوسيط الممرَّر إلى **أول** استدعاء `gen.next(99)` على مولِّد جديد؟",
        questionEn:
          "What happens to the argument passed to the **first** `gen.next(99)` call on a fresh generator?",
        optionsAr: [
          "يُمرَّر كأول معامل لدالة المولِّد.",
          "يُطبع تلقائيًا في وحدة التحكم.",
          "يرمي `TypeError` دائمًا.",
          "يُتجاهَل لأن التنفيذ لم يصل بعد إلى أي عبارة `yield` لاستقباله.",
        ],
        optionsEn: [
          "It replaces the generator's first parameter.",
          "It is automatically logged to the console.",
          "It always throws a `TypeError`.",
          "It is ignored because execution has not reached any `yield` to receive it yet.",
        ],
        answer: 3,
        explanationAr:
          "أول `next()` تبدأ تنفيذ جسم المولِّد حتى أول `yield`؛ فلا يوجد موضع معلّق لاستقبال قيمة خارجية بعد.",
        explanationEn:
          "The first `next()` only starts the generator body up to the first `yield`; no suspended `yield` exists yet to receive a value.",
      },
      {
        questionAr: "ما فائدة `yield*` داخل دالة مولِّد؟",
        questionEn:
          "What is the purpose of `yield*` inside a generator function?",
        optionsAr: [
          "تفويض التكرار مباشرةً إلى مولِّد أو كائن قابل للتكرار آخر.",
          "إنهاء المولِّد فورًا وتخطّي `finally`.",
          "تحويل المولِّد إلى دالة متزامنة عادية.",
          "نسخ المصفوفة بعمق.",
        ],
        optionsEn: [
          "Delegating iteration directly to another generator or iterable.",
          "Aborting the generator immediately while skipping `finally`.",
          "Converting the generator into a normal function.",
          "Deep-cloning an array.",
        ],
        answer: 0,
        explanationAr:
          "`yield*` تمرّر كل قيم القابل للتكرار الفرعي إلى المستهلك الخارجي دون كتابة حلقة يدوية.",
        explanationEn:
          "`yield*` forwards every yielded value from the inner iterable to the outer consumer without a manual loop.",
      },
      {
        questionAr:
          "ما الميزة الأساسية للتقييم الكسول في المولِّدات مقارنةً بالمصفوفات؟",
        questionEn:
          "What is the main advantage of lazy evaluation in generators over eager arrays?",
        optionsAr: [
          "يتيح الوصول العشوائي `gen[5]` بزمن `O(1)`.",
          "يتيح تكرار البيانات نفسها تلقائيًا بلا إعادة إنشاء.",
          "يحسب عنصرًا واحدًا فقط عند الطلب، ما يتيح معالجة متتاليات ضخمة أو لانهائية بذاكرة `O(1)`.",
          "يعمل بشكل متزامن فقط خارج حلقات `for...of`.",
        ],
        optionsEn: [
          "It allows O(1) random access via `gen[5]`.",
          "It automatically replays the same data without recreating the generator.",
          "It computes one item on demand, enabling huge or infinite sequences in O(1) memory.",
          "It only works outside `for...of` loops.",
        ],
        answer: 2,
        explanationAr:
          "المولِّد لا يخصّص مصفوفات وسيطة بل ينتج كل قيمة لحظة طلبها عبر `next()`.",
        explanationEn:
          "A generator avoids intermediate arrays and produces each value only when requested via `next()`.",
      },
    ],
  },
  {
    slug: "immutability-cloning",
    titleAr:
      "عدم القابلية للتغيير والاستنساخ: `freeze` و`structuredClone` والمشاركة البنيوية",
    titleEn:
      "Immutability and cloning: `freeze`, `structuredClone`, and structural sharing",
    summaryAr:
      "المكدس مقابل الكومة، النسخ السطحي مقابل العميق، `Object.freeze` (السطحي!) مقابل `Object.seal` و`Object.preventExtensions`، كتابة `deepFreeze` آمنة مع الدورات، `structuredClone()` مقابل مخاطر `JSON.parse(JSON.stringify(...))`، وعقلية المشاركة البنيوية (`structural sharing`) لحالة React.",
    summaryEn:
      "Stack vs. heap references, shallow vs. deep cloning, `Object.freeze` (shallow!) vs. `Object.seal` vs. `Object.preventExtensions`, cycle-safe `deepFreeze`, `structuredClone()` vs. `JSON.parse(JSON.stringify(...))` pitfalls, and the structural sharing mindset for React state.",
    duration: "45 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/API/Window/structuredClone",
    prerequisitesAr: [
      "القيم الأولية مقابل المراجع في JavaScript.",
      "عامل الانتشار (`spread`) و`WeakSet` والعمليات الذاتية (`recursion`).",
    ],
    prerequisitesEn: [
      "Primitive vs. reference values in JavaScript.",
      "Spread syntax, `WeakSet`, and recursion.",
    ],
    objectivesAr: [
      "التمييز بين ما يعيش على المكدس وما يعيش على الكومة وتفسير الفرق بين النسخ السطحي والعميق.",
      "مقارنة `Object.preventExtensions` و`Object.seal` و`Object.freeze` وكتابة `deepFreeze` آمنة ضد المراجع الدائرية.",
      "المفاضلة بين `structuredClone()` و`JSON.parse(JSON.stringify(...))` ومعرفة الأنواع المدعومة وما يرمي خطأ أو يضيع.",
      "تطبيق المشاركة البنيوية (`structural sharing`) لتحديث الحالة في React دون نسخ الشجرة كاملةً.",
    ],
    objectivesEn: [
      "Distinguish stack-stored values/references from heap-allocated objects, and shallow vs. deep cloning.",
      "Compare `Object.preventExtensions`, `Object.seal`, and `Object.freeze`, and write a cycle-safe `deepFreeze`.",
      "Choose correctly between `structuredClone()` and `JSON.parse(JSON.stringify(...))`, knowing supported types and throw/loss cases.",
      "Apply structural sharing when updating nested state (such as React state) without cloning the whole tree.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "المكدس والكومة والنسخ السطحي مقابل العميق",
          en: "Stack vs. heap references, and shallow vs. deep cloning",
        },
        paragraphs: {
          ar: [
            "القيم الأولية (`number`, `string`, `boolean`, `null`, `undefined`, `symbol`, `bigint`) غير قابلة للتغيير أصلًا وتُنسخ بالقيمة. أما الكائنات والمصفوفات فتُخصَّص على **الكومة (`heap`)**، بينما يحفظ المتغيّر **مرجعًا** إليها (عادةً في **المكدس `stack`** أو بيئة الإغلاق). لذلك فإن `const b = a` لا تنسخ الكائن بل تنسخ عنوانه فقط، وأي تعديل عبر `b.x = 2` يظهر عبر `a.x`.",
            "**النسخ السطحي (`shallow clone`)** مثل `{ ...obj }` أو `Object.assign({}, obj)` أو `[...arr]` ينشئ حاوية جديدة للمستوى الأول فقط، لكن الكائنات المتداخلة تبقى **مراجع مشتركة** مع الأصل. أما **النسخ العميق (`deep clone`)** فيعيد بناء كل مستوى متداخل بمراجع مستقلة تمامًا بحيث لا يؤثر تعديل النسخة على الأصل مطلقًا.",
          ],
          en: [
            "Primitives (`number`, `string`, `boolean`, `null`, `undefined`, `symbol`, `bigint`) are immutable and copied by value. Objects and arrays live on the **heap**, while variables hold a **reference** (conceptually on the **stack** or in a closure environment). Consequently, `const b = a` copies the reference, not the object, so mutating `b.x = 2` is immediately visible through `a.x`.",
            "A **shallow clone** (`{ ...obj }`, `Object.assign({}, obj)`, `[...arr]`) allocates a new outer container, while nested objects remain **shared references** with the original. A **deep clone** recursively recreates every nested object so mutating any depth of the copy never affects the original.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const original = { name: "Laila", prefs: { theme: "light" } };
const shallow = { ...original };

shallow.name = "Mona"; // isolated (top-level primitive)
shallow.prefs.theme = "dark"; // mutates original.prefs!

console.log(original.name); // "Laila"
console.log(original.prefs.theme); // "dark" (shared nested reference!)`,
          explanation: {
            ar: "المستوى الأول انفصل لأن `shallow` كائن جديد، لكن `prefs` بقيت تشير إلى الكائن المتداخل نفسه.",
            en: "The top-level property stayed isolated, while `prefs` still pointed to the same nested object.",
          },
          expectedOutput: "Laila\ndark",
        },
      },
      {
        title: {
          ar: "تقييد التعديل: `preventExtensions` و`seal` و`freeze` و`deepFreeze`",
          en: "Restricting mutation: `preventExtensions`, `seal`, `freeze`, and `deepFreeze`",
        },
        paragraphs: {
          ar: [
            'يوفّر `Object` ثلاث درجات متصاعدة لقفل خصائص الكائنات: **`Object.preventExtensions(obj)`** تمنع إضافة خصائص جديدة فقط (يمكن تعديل أو حذف الموجودة). **`Object.seal(obj)`** تمنع الإضافة والحذف وتجعل كل خاصية `configurable: false` (لكن تبقى القيم قابلة للتعديل). **`Object.freeze(obj)`** تضيف فوق ذلك جعل خصائص البيانات `writable: false` فلا يمكن إضافتها أو حذفها أو تغيير قيمتها. وفي الوضع الصارم (`"use strict"`) ترمي محاولة التعديل `TypeError`، أما في الوضع غير الصارم فتفشل بصمت.',
            "**الخطأ الأكثر شيوعًا:** جميع هذه الدوال **سطحية (`shallow`)**! أي أنها تقفل المستوى الأول فقط بينما تظل الكائنات المتداخلة قابلة للتعديل. لتحقيق تجميد حقيقي نكتب **`deepFreeze(obj)`** تعيد استدعاء نفسها على كل خاصية كائن، مع **`WeakSet`** لتجنّب الحلقة اللانهائية عند وجود مراجع دائرية.",
          ],
          en: [
            "`Object` provides three escalating integrity levels: **`Object.preventExtensions(obj)`** stops new properties from being added (existing ones can still be edited or deleted). **`Object.seal(obj)`** forbids adding and deleting by marking properties `configurable: false`, while existing values stay writable. **`Object.freeze(obj)`** goes furthest by also marking data properties `writable: false`. In strict mode violations throw a `TypeError`; in sloppy mode they fail silently.",
            "**The classic catch:** all three are **shallow**! Nested objects remain completely mutable. For true recursive immutability, write a **`deepFreeze(obj)`** helper using a **`WeakSet`** so circular references never cause a stack overflow.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function deepFreeze(obj, seen = new WeakSet()) {
  if (obj === null || typeof obj !== "object" || seen.has(obj)) return obj;
  seen.add(obj);
  for (const key of Reflect.ownKeys(obj)) {
    deepFreeze(obj[key], seen);
  }
  return Object.freeze(obj);
}

const config = deepFreeze({ api: { timeout: 3000 } });
try {
  "use strict";
  config.api.timeout = 9999; // throws TypeError in strict mode
} catch (e) {
  console.log(e.name, config.api.timeout); // TypeError 3000
}`,
          explanation: {
            ar: "`Reflect.ownKeys(obj)` تغطي الخصائص غير القابلة للتعداد ومفاتيح `Symbol` أيضًا، و`WeakSet` تحمي الدالة من المراجع الدائرية.",
            en: "`Reflect.ownKeys(obj)` covers non-enumerable and `Symbol` keys as well, while `WeakSet` guards against circular references.",
          },
          expectedOutput: "TypeError 3000",
        },
        table: {
          title: {
            ar: "مقارنة مستويات قفل الكائن في JavaScript",
            en: "Comparison of JavaScript object integrity levels",
          },
          headers: {
            ar: ["الدالة", "إضافة", "حذف / إعادة ضبط", "تعديل القيمة", "العمق"],
            en: [
              "Method",
              "Add",
              "Delete / Reconfigure",
              "Write value",
              "Depth",
            ],
          },
          rows: [
            {
              cellsAr: ["`preventExtensions`", "لا", "نعم", "نعم", "سطحي"],
              cellsEn: ["`preventExtensions`", "No", "Yes", "Yes", "Shallow"],
            },
            {
              cellsAr: ["`seal`", "لا", "لا", "نعم", "سطحي"],
              cellsEn: ["`seal`", "No", "No", "Yes", "Shallow"],
            },
            {
              cellsAr: ["`freeze`", "لا", "لا", "لا", "سطحي"],
              cellsEn: ["`freeze`", "No", "No", "No", "Shallow"],
            },
            {
              cellsAr: ["`deepFreeze` (مخصّص)", "لا", "لا", "لا", "عميق"],
              cellsEn: ["`deepFreeze` (custom)", "No", "No", "No", "Deep"],
            },
          ],
        },
      },
      {
        title: {
          ar: "`structuredClone()` مقابل مخاطر `JSON.parse(JSON.stringify(...))`",
          en: "`structuredClone()` vs. `JSON.parse(JSON.stringify(...))` pitfalls",
        },
        paragraphs: {
          ar: [
            "لجأ كثيرون قديمًا إلى الحيلة `JSON.parse(JSON.stringify(obj))` للنسخ العميق، لكنها ليست مخصّصة للنسخ بل لتحويل البيانات إلى نص JSON، فتُتلف كثيرًا من أنواع JavaScript بصمت: تُحذف الخصائص ذات القيمة `undefined` والدوال و`Symbol`، وتتحوّل `Date` إلى سلسلة ISO نصية، وتتحوّل `NaN` و`Infinity` و`-Infinity` إلى `null`، وتفرغ `Map` و`Set` و`RegExp` إلى `{}`، **وتنهار بخطأ `TypeError`** عند وجود مرجع دائري أو `BigInt`.",
            "أما **`structuredClone(value)`** القياسية (المتوفرة في جميع المتصفحات الحديثة وNode.js 17+) فتستخدم خوارزمية **Structured Clone** المدمجة، وتدعم بسلامة: `Date` و`RegExp` و`Map` و`Set` و`BigInt` و`NaN` و`Infinity` و`undefined` والمصفوفات المطبّعة (`TypedArray` و`ArrayBuffer`) **والمراجع الدائرية**. ومع ذلك فهي **لا تدعم** الدوال (`Function`) و`Symbol` وعناصر DOM و`Proxy` والـgetters (فتُرمى `DataCloneError` عند وجود دوال أو `Symbol` أو عناصر DOM).",
          ],
          en: [
            "The old `JSON.parse(JSON.stringify(obj))` trick was built for JSON serialization, not cloning. It silently corrupts JavaScript values: `undefined` properties, functions, and `Symbol`s are dropped; `Date` becomes an ISO string; `NaN`, `Infinity`, and `-Infinity` turn into `null`; `Map`, `Set`, and `RegExp` collapse into `{}`; and circular references or `BigInt` throw a `TypeError`.",
            "The standard **`structuredClone(value)`** (in modern browsers and Node.js 17+) uses the Structured Clone Algorithm natively. It faithfully copies `Date`, `RegExp`, `Map`, `Set`, `BigInt`, `NaN`, `Infinity`, `undefined`, typed arrays, `ArrayBuffer`, and **circular references**. It does **not** clone functions, `Symbol`s, DOM nodes, or `Proxy` objects — passing them throws a `DataCloneError` (and custom class prototypes become plain `Object`s).",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const sample = {
  when: new Date("2026-01-01T00:00:00Z"),
  missing: undefined,
  badNum: NaN,
  inf: Infinity,
  tags: new Set(["js"]),
};
sample.self = sample; // circular!

// structuredClone preserves types and cycles
const cloned = structuredClone(sample);
console.log(cloned.when instanceof Date); // true
console.log(cloned.badNum, cloned.inf); // NaN Infinity
console.log(cloned.tags instanceof Set); // true
console.log(cloned.self === cloned); // true (cycle preserved!)

// JSON trick crashes on circular refs
try {
  JSON.parse(JSON.stringify(sample));
} catch (e) {
  console.log("JSON failed:", e.name);
}`,
          explanation: {
            ar: "`structuredClone` تحفظ `Date` و`NaN` و`Infinity` و`Set` وحتى المرجع الدائري `cloned.self === cloned`، بينما تنهار `JSON.stringify` على الدورة.",
            en: "`structuredClone` preserves `Date`, `NaN`, `Infinity`, `Set`, and the circular link `cloned.self === cloned`, whereas `JSON.stringify` throws on the cycle.",
          },
          expectedOutput:
            "true\nNaN Infinity\ntrue\ntrue\nJSON failed: TypeError",
        },
      },
      {
        title: {
          ar: "عقلية المشاركة البنيوية (`Structural Sharing`) في React",
          en: "The structural sharing mindset for React state",
        },
        paragraphs: {
          ar: [
            "إذا كانت React تطلب تحديثات غير قابلة للتغيير (`immutable updates`)، فهل يعني ذلك أن نستخدم `structuredClone(state)` عند كل ضغطة زر؟ **لا.** النسخ العميق الكامل مكلف بالزمن والذاكرة، والأهم أنه يغيّر مرجع **كل** فرع في الشجرة، فيجعل مقارنات الهوية السريعة (`===` / `Object.is`) في `React.memo` و`useMemo` تعتقد أن كل شيء قد تغيّر وتعيد رسم مكونات لم تمسّها البيانات.",
            "النهج الاحترافي هو **المشاركة البنيوية (`structural sharing`)**: انسخ فقط **المسار (`spine`)** من الجذر حتى الكائن الذي تغيّر، وأعِد استخدام مراجع الفروع الأخرى التي لم تتبدل كما هي! هكذا تحصل على مرجع جذر جديد يُشعر React بحدوث تغيير، وتحافظ على المراجع القديمة للفروع السليمة فتتجنّب إعادة الرسم غير الضرورية.",
          ],
          en: [
            "React expects immutable state updates, so should you call `structuredClone(state)` on every click? **No.** Full deep cloning wastes CPU and memory, and worse, it replaces the identity of **every** branch in the tree — defeating `===` / `Object.is` bailouts in `React.memo` and `useMemo` so unrelated components needlessly re-render.",
            "The idiomatic approach is **structural sharing**: clone only the **spine** along the path from the root to the changed leaf, and reuse every untouched sibling branch by reference. You get a new root reference so React detects the update, while unchanged branches keep identical references and skip wasted renders.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const state = {
  user: { name: "Ali", theme: "light" },
  courses: [{ id: 1, title: "JS" }], // untouched branch
};

// Structural sharing: copy only root + user
const nextState = {
  ...state,
  user: { ...state.user, theme: "dark" },
};

console.log(nextState !== state); // true (root updated)
console.log(nextState.user !== state.user); // true (changed branch updated)
console.log(nextState.courses === state.courses); // true (unchanged branch reused!)`,
          explanation: {
            ar: "المقارنة `nextState.courses === state.courses` تعطي `true`، ما يتيح لأي مكون يعتمد على `courses` تخطّي إعادة الرسم تمامًا.",
            en: "`nextState.courses === state.courses` is `true`, allowing any component depending only on `courses` to bail out of re-rendering.",
          },
          expectedOutput: "true\ntrue\ntrue",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "متى تستخدم كل أداة؟",
            en: "When to reach for each tool",
          },
          body: {
            ar: "استخدم **المشاركة البنيوية** (عبر `spread` أو مكتبة مثل Immer في التطبيقات الكبيرة) لتحديثات الحالة اليومية، و**`structuredClone()`** عند حاجتك إلى نسخة مستقلة تمامًا لنقلها إلى `Worker` أو عزل كائن تهيئة معقّد، و**`Object.freeze`** لحماية الثوابت البرمجية وقت التطوير.",
            en: "Use **structural sharing** (spread syntax, or a library like Immer for deeply nested trees) for routine state updates; **`structuredClone()`** when you need a truly detached snapshot; and **`Object.freeze`** for protecting constants.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `Object.freeze` لحماية الكائنات المتداخلة",
          en: "Relying on `Object.freeze` to protect nested objects",
        },
        body: {
          ar: "`Object.freeze({ a: { b: 1 } })` لا يمنع `obj.a.b = 2`! لأن التجميد سطحي. استخدم `deepFreeze` إذا كنت بحاجة إلى تجميد كل المستويات.",
          en: "`Object.freeze({ a: { b: 1 } })` does not stop `obj.a.b = 2` because freezing is shallow. Use `deepFreeze` when every nested level must be immutable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `JSON.parse(JSON.stringify(x))` على بيانات تحتوي `Date` أو `undefined`",
          en: "Using `JSON.parse(JSON.stringify(x))` on `Date` or `undefined` values",
        },
        body: {
          ar: "تختفي مفاتيح `undefined` بصمت، وتتحوّل `Date` إلى نصوص، وتصبح `NaN`/`Infinity` قيم `null`. استخدم `structuredClone()` بدلًا منها (ما دام الكائن لا يحتوي دوال أو `Symbol`).",
          en: "`undefined` keys vanish silently, `Date` becomes a string, and `NaN`/`Infinity` turn into `null`. Prefer `structuredClone()` unless the object contains functions or `Symbol`s.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحديث إشعار متداخل بالمشاركة البنيوية",
          en: "Exercise: update a nested notification with structural sharing",
        },
        prompt: {
          ar: "اكتب دالة نقية `markRead(state, notificationId)` تُرجع حالة جديدة تضع `read: true` للإشعار المطلوب فقط، مع الحفاظ على المرجع نفسه لكل من `profile` وباقي عناصر `notifications` غير المتغيّرة.",
          en: "Write a pure function `markRead(state, notificationId)` returning a new state with `read: true` only on the matching notification, keeping the exact same object references for `profile` and every untouched notification.",
        },
        requirements: {
          ar: [
            "لا تعدّل `state` أو أي كائن داخلها.",
            "تحقّق أن `next.profile === state.profile`.",
            "تحقّق أن الإشعار غير المستهدف يحافظ على مرجعه الأصلي.",
          ],
          en: [
            "Do not mutate `state` or any nested object.",
            "Verify `next.profile === state.profile`.",
            "Verify untouched notification items keep their original reference.",
          ],
        },
        hint: {
          ar: "استخدم `state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n))`.",
          en: "Use `state.notifications.map((n) => (n.id === id ? { ...n, read: true } : n))`.",
        },
        solution: {
          language: "JavaScript",
          code: `function markRead(state, notificationId) {
  return {
    ...state,
    notifications: state.notifications.map((n) =>
      n.id === notificationId ? { ...n, read: true } : n
    ),
  };
}

const initial = {
  profile: { name: "Huda" },
  notifications: [
    { id: 1, text: "Welcome", read: false },
    { id: 2, text: "Unit 2 open", read: false },
  ],
};

const updated = markRead(initial, 1);
console.log(updated.profile === initial.profile); // true
console.log(updated.notifications[0] !== initial.notifications[0]); // true
console.log(updated.notifications[1] === initial.notifications[1]); // true`,
          explanation: {
            ar: "نُسخ فقط الجذر والمصفوفة والإشعار المعدّل، وبقيت `profile` والإشعار الثاني بنفس المرجع.",
            en: "Only the root, the array, and the target item were cloned; `profile` and the second item stayed reference-equal.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القيم الأولية تُنسخ بالقيمة، أما الكائنات فتُحفظ على الكومة وتُنسخ مراجعها عند الإسناد العادي.",
      "`Object.freeze` و`seal` و`preventExtensions` كلها سطحية؛ استخدم `deepFreeze` مع `WeakSet` لحماية الأعماق.",
      "`structuredClone()` تتفوّق على `JSON.parse(JSON.stringify(...))` بدعم `Date` و`Map` و`Set` و`NaN` والدورات.",
      "المشاركة البنيوية تحدّث المسار المتغيّر فقط وتحفظ مراجع الفروع الأخرى لأداء أمثل في React.",
    ],
    takeawaysEn: [
      "Primitives copy by value; objects live on the heap and ordinary assignment copies only the reference.",
      "`Object.freeze`, `seal`, and `preventExtensions` are all shallow; use a `WeakSet`-guarded `deepFreeze` for nested immutability.",
      "`structuredClone()` beats `JSON.parse(JSON.stringify(...))` by preserving `Date`, `Map`, `Set`, `NaN`, and circular references.",
      "Structural sharing clones only the modified path and reuses unchanged branches for optimal React updates.",
    ],
    glossary: [
      {
        term: "Shallow clone",
        definition: {
          ar: "نسخ المستوى الأول من كائن أو مصفوفة فقط مع إبقاء الكائنات المتداخلة مراجع مشتركة.",
          en: "Copying only the top level of an object or array while leaving nested objects as shared references.",
        },
      },
      {
        term: "Structured Clone Algorithm",
        definition: {
          ar: "خوارزمية نسخ عميق قياسية تستخدمها `structuredClone()` وتدعم أغلب الأنواع المدمجة والمراجع الدائرية.",
          en: "The standard deep-cloning algorithm behind `structuredClone()`, supporting most built-in types and cycles.",
        },
      },
      {
        term: "Structural sharing",
        definition: {
          ar: "نمط تحديث غير مدمّر ينسخ المسار المتغيّر فقط ويعيد استخدام الفروع السليمة بالمرجع.",
          en: "An immutable update pattern that copies only the changed path and reuses untouched branches by reference.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `// 1. Shallow freeze pitfall vs deepFreeze
const shallowFrozen = Object.freeze({ nested: { count: 1 } });
shallowFrozen.nested.count = 2; // allowed because freeze is shallow!
console.log("shallowFrozen.nested.count:", shallowFrozen.nested.count);

function deepFreeze(obj, seen = new WeakSet()) {
  if (obj === null || typeof obj !== "object" || seen.has(obj)) return obj;
  seen.add(obj);
  for (const key of Reflect.ownKeys(obj)) deepFreeze(obj[key], seen);
  return Object.freeze(obj);
}
const locked = deepFreeze({ nested: { count: 1 } });
console.log("is nested frozen?", Object.isFrozen(locked.nested));

// 2. structuredClone vs JSON pitfalls
const data = {
  date: new Date("2026-06-01T00:00:00Z"),
  missing: undefined,
  nan: NaN,
  inf: Infinity,
  set: new Set([1, 2]),
};
const jsonCopy = JSON.parse(JSON.stringify(data));
const deepCopy = structuredClone(data);
console.log("JSON date type:", typeof jsonCopy.date, "nan:", jsonCopy.nan, "missing in JSON:", "missing" in jsonCopy);
console.log("structuredClone Date?", deepCopy.date instanceof Date, "nan:", deepCopy.nan, "Set?", deepCopy.set instanceof Set);

// 3. Structural sharing
const state = { a: { x: 1 }, b: { y: 2 } };
const next = { ...state, a: { ...state.a, x: 99 } };
console.log("a changed?", next.a !== state.a, "b reused?", next.b === state.b);`,
    quiz: [
      {
        questionAr:
          "ما نتيجة تنفيذ `const o = Object.freeze({ nested: { v: 1 } }); o.nested.v = 2;`؟",
        questionEn:
          "What happens when running `const o = Object.freeze({ nested: { v: 1 } }); o.nested.v = 2;`?",
        optionsAr: [
          "ترمي `TypeError` دائمًا حتى في الوضع غير الصارم.",
          "تُعيد إنشاء `o` تلقائيًا.",
          "تحذف الخاصية `nested`.",
          "تتغيّر `o.nested.v` إلى `2` لأن `Object.freeze` سطحية ولا تجمّد الكائنات المتداخلة.",
        ],
        optionsEn: [
          "It always throws a `TypeError` even in sloppy mode.",
          "It automatically recreates `o`.",
          "It deletes the `nested` property.",
          "`o.nested.v` changes to `2` because `Object.freeze` is shallow and does not freeze nested objects.",
        ],
        answer: 3,
        explanationAr:
          "`Object.freeze` تقفل المستوى الأول فقط، أما `o.nested` فتبقى قابلة للتعديل ما لم نجمّدها هي الأخرى.",
        explanationEn:
          "`Object.freeze` only locks the top level; `o.nested` stays mutable unless explicitly frozen too.",
      },
      {
        questionAr:
          "ما الذي **يرمي خطأ `DataCloneError`** عند تمريره إلى `structuredClone()`؟",
        questionEn:
          "What **throws a `DataCloneError`** when passed to `structuredClone()`?",
        optionsAr: [
          "كائن يحتوي مرجعًا دائريًا.",
          "دالة (`Function`) أو `Symbol`.",
          "`Map` أو `Set`.",
          "`Date` أو `RegExp`.",
        ],
        optionsEn: [
          "An object with a circular reference.",
          "A `Function` or a `Symbol`.",
          "A `Map` or a `Set`.",
          "A `Date` or a `RegExp`.",
        ],
        answer: 1,
        explanationAr:
          "`structuredClone` تدعم `Date` و`RegExp` و`Map` و`Set` والدورات، لكنها لا تستنسخ الدوال أو `Symbol` أو عقد DOM.",
        explanationEn:
          "`structuredClone` handles `Date`, `RegExp`, `Map`, `Set`, and cycles, but rejects functions, `Symbol`s, and DOM nodes.",
      },
      {
        questionAr:
          "ماذا يحدث للقيم `{ a: undefined, b: NaN, c: Infinity }` بعد `JSON.parse(JSON.stringify(obj))`؟",
        questionEn:
          "What happens to `{ a: undefined, b: NaN, c: Infinity }` after `JSON.parse(JSON.stringify(obj))`?",
        optionsAr: [
          "تُحفظ جميعها كما هي تمامًا.",
          "يرمي `JSON.stringify` خطأ `SyntaxError`.",
          "تُحذف `a` وتتحوّل `b` و`c` إلى `null`.",
          'تتحوّل جميعها إلى السلسلة `""`.',
        ],
        optionsEn: [
          "All three values are preserved intact.",
          "`JSON.stringify` throws a `SyntaxError`.",
          "`a` is omitted and both `b` and `c` become `null`.",
          'All three become the empty string `""`.',
        ],
        answer: 2,
        explanationAr:
          "صيغة JSON لا تمثّل `undefined` أو `NaN` أو `Infinity`، فتُسقط `undefined` وتُحوّل `NaN` و`Infinity` إلى `null`.",
        explanationEn:
          "JSON has no representation for `undefined`, `NaN`, or `Infinity`, so `undefined` is dropped and `NaN`/`Infinity` become `null`.",
      },
      {
        questionAr:
          "لماذا نفضّل المشاركة البنيوية (`structural sharing`) على `structuredClone()` في تحديثات حالة React؟",
        questionEn:
          "Why is structural sharing preferred over `structuredClone()` for React state updates?",
        optionsAr: [
          "لأنها تنسخ المسار المتغيّر فقط وتحافظ على مراجع الفروع الأخرى لتجنّب إعادة الرسم غير الضرورية.",
          "لأنها تعدّل الكائن الأصلي مباشرةً في مكانه.",
          "لأن `structuredClone()` لا تعمل مع المصفوفات.",
          "لأنها تحذف الخصائص القديمة تلقائيًا.",
        ],
        optionsEn: [
          "It clones only the modified path and keeps untouched branch references so memoized components avoid needless re-renders.",
          "It mutates the original state object in place.",
          "`structuredClone()` cannot copy arrays.",
          "It automatically deletes unused properties.",
        ],
        answer: 0,
        explanationAr:
          "الحفاظ على مراجع الفروع التي لم تتغيّر يمكّن مقارنات الهوية (`===` / `Object.is`) في React من تخطّي إعادة الرسم.",
        explanationEn:
          "Preserving unchanged branch references lets React's identity checks (`===` / `Object.is`) bail out of unnecessary re-renders.",
      },
    ],
  },
];
