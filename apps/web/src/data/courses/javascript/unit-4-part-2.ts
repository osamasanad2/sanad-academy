import type { CourseLesson } from "@/data/course-types";

export const jsUnit4Part2: CourseLesson[] = [
  {
    slug: "es-modules-architecture",
    titleAr:
      "معمارية وحدات ES (`ESM`): من السكربتات العامة إلى الشيفرة القابلة للتحليل الساكن",
    titleEn:
      "ES Modules (`ESM`) architecture: from global scripts to statically analyzable code",
    summaryAr:
      "لماذا استبدلت وحدات ES السكربتات العامة وأنماط `IIFE`، صيغ `import`/`export` الساكنة (المسمّاة، الافتراضية، `namespace`، وإعادة التصدير `barrel`)، الروابط الحيّة للقراءة فقط مقابل نُسَخ `CommonJS`، النمط الصارم التلقائي والاعتماديات الدائرية و`TDZ`، الاستيراد الديناميكي `import()` و`import.meta` وأساسيات `tree-shaking`، مع تنبيه أمني حول `CORS` والاستيراد الديناميكي غير الموثوق.",
    summaryEn:
      "Why ES modules replaced global scripts and IIFEs, static `import`/`export` syntax (named, default, namespace, and barrel re-exports), live read-only bindings vs. CommonJS copies, automatic strict mode and circular dependencies with TDZ, dynamic `import()` code splitting, `import.meta`, tree-shaking basics, and a security callout on CORS and untrusted dynamic imports.",
    duration: "105 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
    prerequisitesAr: [
      "النطاقات المعجمية والإغلاقات (`closures`) والنمط الصارم (`strict mode`).",
      "الوعود (`Promises`) وأساسيات `async`/`await`.",
    ],
    prerequisitesEn: [
      "Lexical scopes, closures, and strict mode.",
      "Promises and basic `async`/`await` usage.",
    ],
    objectivesAr: [
      "تفسير كيف تحلّ وحدات ES مشاكل تلوّث النطاق العام وهشاشة ترتيب `<script>` وأعباء أنماط `IIFE`.",
      "استخدام صيغ `import` و`export` الساكنة بدقة (المسمّاة والافتراضية و`namespace` وملفات التجميع `barrel`).",
      "التمييز بين الروابط الحيّة للقراءة فقط في `ESM` ونُسخ القيم في `CommonJS`، وفهم سلوك الاعتماديات الدائرية و`TDZ`.",
      "توظيف الاستيراد الديناميكي `import()` و`import.meta` لتقسيم الشيفرة (`code splitting`) و`tree-shaking` بأمان.",
    ],
    objectivesEn: [
      "Explain how ES modules solve global namespace pollution, fragile `<script>` ordering, and IIFE boilerplate.",
      "Use static `import` and `export` forms accurately (named, default, namespace, and barrel re-exports).",
      "Distinguish live read-only bindings in ESM from value copies in CommonJS, and reason about circular dependencies and TDZ.",
      "Apply dynamic `import()`, `import.meta`, and tree-shaking principles safely for code splitting.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا استبدلت وحدات ES السكربتات العامة وأنماط `IIFE`؟",
          en: "Why ES modules replaced global scripts and IIFEs",
        },
        paragraphs: {
          ar: [
            "في بدايات JavaScript كانت كل ملفات `<script>` التقليدية تتشارك **نطاقًا عامًا واحدًا** (`globalThis` / `window`). أي متغيّر أو دالة تُعرَّف في المستوى الأعلى في ملف قد تكتب فوق متغيّر بالاسم نفسه في ملف آخر، كما كان ترتيب وسوم `<script>` في HTML عقدًا ضمنيًا هشًّا: نقل وسم سطرًا واحدًا يكفي لتعطيل التطبيق بخطأ `ReferenceError`.",
            "للحدّ من الفوضى لجأ المطورون إلى نمط **`IIFE`** (`Immediately Invoked Function Expression`) وإلى نمط الوحدة الكاشفة (`Revealing Module Pattern`) لعزل التفاصيل الداخلية وإرجاع واجهة عامة واحدة. رغم نجاحه في إخفاء المتغيرات، بقي عاجزًا عن التعبير عن **رسم بياني صريح للاعتماديات (`dependency graph`)** تفهمه المتصفحات وأدوات البناء قبل التنفيذ، مما أدى لظهور أنظمة مجتمعية مثل `CommonJS` و`AMD`.",
            "جاء معيار **ES2015** بوحدات JavaScript الأصلية (**`ESM`**) كجزء رسمي من مواصفة ECMA-262: كل ملف له نطاق مستقل، والاعتماديات مُصرَّح بها ساكنًا في أعلى الملف. يسمح هذا للمحرك والأدوات ببناء رسم الاعتماديات في مرحلة التحليل (`Parsing`) قبل تنفيذ سطر واحد، ويمنح المتصفح وNode.js لغة موحّدة للوحدات.",
          ],
          en: [
            "Historically, classic `<script>` tags all executed in a single shared **global scope** (`globalThis` / `window`). Any top-level binding in one file could silently overwrite a binding in another, and the order of `<script>` tags in HTML formed a fragile implicit contract: reordering a single tag could crash the app with a `ReferenceError`.",
            "To contain that chaos, developers wrapped files in **IIFEs** (Immediately Invoked Function Expressions) and used the Revealing Module Pattern to keep helpers private and expose one public object. That hid internal state, yet it still lacked a **declarative dependency graph** that browsers and bundlers could analyze ahead of time—leading to competing community systems like `CommonJS` and `AMD`.",
            "**ES2015** standardized native **ES Modules (`ESM`)** directly in ECMA-262: every module has its own isolated scope, and dependencies are declared statically. Engines and bundlers can resolve the entire dependency graph during parsing before evaluating a single line, unifying module authoring across browsers and Node.js.",
          ],
        },
        table: {
          title: {
            ar: "تطوّر أنظمة الوحدات في JavaScript",
            en: "Evolution of JavaScript module systems",
          },
          headers: {
            ar: ["النظام", "عزل النطاق", "تحليل ساكن", "التنفيذ والتحميل"],
            en: [
              "System",
              "Scope isolation",
              "Static analysis",
              "Loading & evaluation",
            ],
          },
          rows: [
            {
              cellsAr: [
                "سكربتات `<script>` العامة",
                "معدوم (الكل في `globalThis`)",
                "لا يوجد",
                "تتابعي يعتمد على ترتيب HTML",
              ],
              cellsEn: [
                "Global `<script>` tags",
                "None (shared `globalThis`)",
                "No",
                "Sequential based on HTML order",
              ],
            },
            {
              cellsAr: [
                "نمط `IIFE`",
                "نطاق دالة يدوي",
                "لا يوجد",
                "يعتمد على كائنات عامة للتبادل",
              ],
              cellsEn: [
                "IIFE pattern",
                "Manual function scope",
                "No",
                "Relies on global namespaces to share APIs",
              ],
            },
            {
              cellsAr: [
                "`CommonJS` (`require`)",
                "معزول لكل ملف",
                "محدود (الاستيراد ديناميكي)",
                "متزامن (مناسب للخادم، ليس للمتصفح)",
              ],
              cellsEn: [
                "`CommonJS` (`require`)",
                "Isolated per file",
                "Limited (dynamic calls)",
                "Synchronous (server-oriented)",
              ],
            },
            {
              cellsAr: [
                "`ES Modules` (`ESM`)",
                "معزول مع `strict mode` تلقائي",
                "كامل (يمكّن `tree-shaking`)",
                "غير متزامن للتحميل + ترتيب حتمي للتقييم",
              ],
              cellsEn: [
                "`ES Modules` (`ESM`)",
                "Isolated + automatic strict mode",
                "Full (enables tree-shaking)",
                "Async fetching + deterministic evaluation order",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "صيغ `import` و`export` الساكنة وملفات `barrel`",
          en: "Static `import`/`export` syntax and barrel re-exports",
        },
        paragraphs: {
          ar: [
            "يفرض `ESM` أن تكون تصريحات `import` و`export` الساكنة في المستوى الأعلى للوحدة فقط، ولا يمكن وضعها داخل `if` أو دالة لأن المحرك يحتاج لمعرفة جميع التبعيات قبل التنفيذ. يوفّر المعيار نوعين رئيسيين للتصدير: **التصدير المسمّى (`named export`)** حيث يمكن للوحدة تصدير عدة رموز بأسمائها الصريحة، و**التصدير الافتراضي (`default export`)** بحد أقصى واحد لكل وحدة لتمثيل المسؤولية الرئيسية.",
            "عند الاستيراد يمكنك اختيار الأسماء المطلوبة فقط (`import { add, sub as subtract } from './math.js'`)، أو تجميع كل الصادرات داخل كائن فضاء أسماء (`import * as math from './math.js'`)، أو استيراد وحدة لتنفيذ آثارها الجانبية فقط (`import './init.js'`). أمّا **ملف التجميع (`barrel file`)** مثل `index.js` فيعيد تصدير عدة وحدات فرعية عبر `export { formatDate } from './date.js'` لتبسيط مسارات الاستيراد للمستهلك.",
          ],
          en: [
            "Static `import` and `export` declarations in ESM must sit at the top level of a module—never inside an `if` block or function—so the engine can map every dependency before running code. ESM provides two primary export styles: **named exports** (any number of explicit identifiers per file) and **default export** (at most one per module representing its main value).",
            "Importers can pull specific bindings (`import { add, sub as subtract } from './math.js'`), collect every export onto a namespace object (`import * as math from './math.js'`), or run a module purely for side effects (`import './init.js'`). A **barrel file** (commonly `index.js`) re-exports from submodules via `export { formatDate } from './date.js'` to offer a clean public entry point.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// --- math.js ---
export const PI = 3.14159;
export function add(a, b) {
  return a + b;
}
export default function multiply(a, b) {
  return a * b;
}

// --- utils/index.js (barrel re-export) ---
export { PI, add } from "./math.js";
export { default as multiply } from "./math.js";
export * from "./strings.js"; // re-exports named exports only (skips default)

// --- app.js ---
import multiply, { add, PI as pi } from "./math.js";
import * as utils from "./utils/index.js";
console.log(multiply(2, add(3, 4)), pi, typeof utils.add);`,
          expectedOutput: "14 3.14159 'function'",
          explanation: {
            ar: "لاحظ أن `export * from` لا يعيد تصدير الـ`default export` تلقائيًا، لذا نعيد تصديره صراحةً بـ`export { default as ... }` عند الحاجة.",
            en: "Notice that `export * from` does not re-export the `default` export automatically; re-export it explicitly with `export { default as ... }` when needed.",
          },
        },
      },
      {
        title: {
          ar: "الروابط الحيّة للقراءة فقط مقابل نُسَخ `CommonJS`",
          en: "Live read-only bindings vs. CommonJS copies",
        },
        paragraphs: {
          ar: [
            "أحد أدقّ فروق مواصفة ECMA-262 هو أن استيراد `ESM` لا ينشئ نسخة من القيمة، بل ينشئ **رابطًا حيًّا للقراءة فقط (`live read-only binding`)** في بيئة الوحدة (`Module Environment Record`) يشير مباشرةً إلى الخانة الذاكرية للمتغيّر في الوحدة المصدِّرة. فإذا قامت الوحدة المصدِّرة بتحديث متغيّر مُصدَّر بـ`let count = 0` عبر دالة `increment()`، فإن جميع المستوردين يرون القيمة الجديدة فورًا.",
            "بالمقابل فإن هذا الرابط **للقراءة فقط من جهة المستورد**: محاولة كتابة `count = 10` أو `count++` في الملف المستورد تطلق `TypeError` أو خطأ صياغة وقت التحليل. أما في **`CommonJS`** فتنفّذ `require()` الدالة وتنسخ قيم الخصائص البدائية وقت الاستيراد داخل `module.exports`، لذا لا تتحدّث القيم البدائية المستوردة بالتفكيك (`const { count } = require(...)`) عندما يتغيّر المتغيّر الداخلي لاحقًا.",
          ],
          en: [
            "A subtle but fundamental ECMA-262 guarantee is that an ESM import does **not** copy the exported value; it creates a **live, read-only binding** in the `Module Environment Record` pointing straight to the exporter's lexical slot. If the exporting module mutates `export let count = 0` through an exported `increment()` function, every importer immediately observes the updated value.",
            "However, the binding is **read-only from the importer's side**: attempting `count = 10` or `count++` in an importing module fails with a syntax error / `TypeError`. By contrast, **CommonJS** copies primitive property values at `require()` time, so destructuring `const { count } = require('./counter')` captures a frozen snapshot that will not reflect later updates to the internal variable.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// Simulated live read-only binding (how ESM exposes exported 'let')
function createCounterModule() {
  let count = 0;
  function increment() {
    count += 1;
  }
  return Object.freeze({
    get count() { return count; }, // live getter, no setter (read-only!)
    increment,
  });
}

// Simulated CommonJS snapshot copy of a primitive
const cjsSnapshot = { count: 0 };
const cjsCopiedValue = cjsSnapshot.count;

const esm = createCounterModule();
esm.increment();
console.log("ESM live binding:", esm.count); // 1
console.log("CommonJS copied primitive:", cjsCopiedValue); // 0 (stale snapshot)`,
          explanation: {
            ar: "تحاكي دالة `get count()` داخل كائن مجمّد سلوك الرابط الحيّ للقراءة فقط في `ESM`، حيث يظهر التحديث فورًا للمستورد بينما يظلّ ممنوعًا من إعادة الإسناد.",
            en: "A getter on a frozen object illustrates ESM's live read-only binding: updates made inside the module are visible immediately, while external reassignment is blocked.",
          },
          expectedOutput: "ESM live binding: 1\nCommonJS copied primitive: 0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "تنبيه حول تصدير الكائنات",
            en: "A nuance with exported objects",
          },
          body: {
            ar: "صفة «للقراءة فقط» تنطبق على **الرابط نفسه** (لا يمكنك إعادة إسناد `config = {}`)، لكنها لا تجمّد خصائص الكائن تلقائيًا إن كان الكائن قابلًا للتعديل؛ إن أردت منع تعديل الخصائص فاستخدم `Object.freeze(config)`.",
            en: "Read-only applies to the **binding itself** (you cannot reassign `config = {}`), not deep immutability of an exported object. Call `Object.freeze(config)` if you want to prevent property mutations.",
          },
        },
      },
      {
        title: {
          ar: "النمط الصارم التلقائي ونطاق الوحدة والاعتماديات الدائرية و`TDZ`",
          en: "Automatic strict mode, module scope, circular dependencies, and TDZ",
        },
        paragraphs: {
          ar: [
            'تعمل كل وحدة `ESM` في **`strict mode` تلقائيًا** دون الحاجة لكتابة `"use strict"`. نتيجةً لذلك تكون قيمة `this` في المستوى الأعلى للوحدة **`undefined`** بدلًا من `globalThis`، وتُلقي المحاولات الخاطئة مثل الكتابة إلى متغيّر غير معرَّف أو خاصية للقراءة فقط أخطاءً صريحة فورًا. كما أن المتغيّرات والدوال المعرَّفة في المستوى الأعلى لا تضاف إلى الكائن العام.',
            "تمرّ دورة حياة الوحدات في ECMA-262 بثلاث مراحل: **التحليل وبناء الرسم (`Construction / Parsing`)**، ثم **التهيئة والربط (`Instantiation`)** حيث تُحجز الروابط الحيّة دون تنفيذ الأجسام وتُرفع تصريحات الدوال (`function`), ثم **التقييم (`Evaluation`)** بترتيب العمق أولًا (`depth-first post-order`). وعند وجود **اعتمادية دائرية (`circular dependency`)** (الملف `A` يستورد `B` و`B` يستورد `A`)، يُسمح بالاستيراد لأن الربط يسبق التنفيذ، لكن الوصول إلى `export const` أو `export let` في الوحدة التي لم يُقيَّم سطر تهيئتها بعد يرمي خطأ **`ReferenceError`** بسبب المنطقة الزمنية الميتة (**`TDZ`**).",
          ],
          en: [
            'Every ES module runs in **strict mode automatically**—no `"use strict"` directive needed. Consequently, top-level `this` is **`undefined`** instead of `globalThis`, accidental undeclared assignments throw immediately, and top-level declarations never leak onto the global object.',
            "ECMA-262 evaluates modules in three phases: **Construction (Parsing)**, **Instantiation** (linking live bindings in memory and hoisting exported `function` declarations before running bodies), and **Evaluation** (depth-first post-order execution). **Circular dependencies** (`A` imports `B` and `B` imports `A`) are supported because linking precedes execution, yet reading an exported `const` or `let` before its declaring module finishes evaluating that line throws a **`ReferenceError`** due to the **Temporal Dead Zone (TDZ)**.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// Illustrating why hoisted function declarations survive circular imports
// while 'const' triggers TDZ if accessed eagerly during module evaluation.

function simulateCircular() {
  // Phase 1 (Instantiation): function declaration is already initialized
  function greetB() {
    return "Hello from A (safe inside function)";
  }

  // Attempting to read a 'const' before its declaration line throws ReferenceError
  try {
    console.log(tokenFromA);
  } catch (err) {
    console.log("TDZ caught:", err.name);
  }

  const tokenFromA = "ready";
  return { greetB, tokenFromA };
}

const modA = simulateCircular();
console.log(modA.greetB(), "|", modA.tokenFromA);`,
          explanation: {
            ar: "عند حدوث دورة بين وحدتين، تبقى الدوال المعرّفة بـ`function` آمنةً للاستدعاء داخل الدوال بعد التقييم، بينما قراءة `const` مبكرًا تقع في فخ `TDZ`.",
            en: "In circular imports, hoisted `function` declarations are already initialized, whereas eagerly reading a `const` before its module evaluates that line triggers a TDZ `ReferenceError`.",
          },
          expectedOutput:
            "TDZ caught: ReferenceError\nHello from A (safe inside function) | ready",
        },
      },
      {
        title: {
          ar: "الاستيراد الديناميكي `import()` و`import.meta` وأساسيات `tree-shaking`",
          en: "Dynamic `import()`, `import.meta`, and tree-shaking basics",
        },
        paragraphs: {
          ar: [
            "رغم أن `import` الساكن مثالي للتبعيات الأساسية، نحتاج أحيانًا لتحميل شيفرة عند الطلب فقط (مثل نافذة إعدادات ثقيلة أو ترجمة لغة محددة). هنا نستخدم التعبير **`import(specifier)`**: هو شبه دالة يُرجع **`Promise`** تُحلّ بكائن `namespace` للوحدة. هذا يمكّن **تقسيم الشيفرة (`code splitting`)** بحيث يطلب المتصفح الحزمة فقط عند وصول المستخدم إلى الميزة.",
            "ويوفّر المعيار كائن البيانات الوصفية **`import.meta`** الذي يصف سياق الوحدة الحالية—وأشهر خاصية قياسية فيه هي **`import.meta.url`** (العنوان المطلق للوحدة الحالية). وفي الوقت نفسه، فإن ساكنية `import`/`export` تُمكّن أدوات الحزم مثل Vite وRollup وWebpack من تطبيق **`tree-shaking`**: إزالة الصادرات غير المستخدمة فعليًا أثناء البناء لتقليل حجم JavaScript المرسَل للمتصفح.",
          ],
          en: [
            "While static `import` is ideal for core dependencies, some features should load only on demand (such as a heavy chart library or a specific locale pack). Dynamic **`import(specifier)`** returns a **`Promise`** resolving to the module's namespace object, enabling **code splitting** so browsers download chunks only when needed.",
            "The standard **`import.meta`** object exposes module-specific metadata; the most widely supported standard property is **`import.meta.url`**, the resolved URL of the current module. Meanwhile, static `import`/`export` structure empowers bundlers (Vite, Rollup, Webpack) to perform **`tree-shaking`**: eliminating unreachable unused exports during the production build to ship smaller bundles.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// Safe allowlist pattern for lazy loading features (no raw user URLs!)
const loaders = {
  summary: async () => ({ render: (n) => "Summary: " + n + " lessons" }),
  quiz: async () => ({ render: (n) => "Quiz: " + n + " questions" }),
};

async function loadFeature(featureName, count) {
  const loader = Object.hasOwn(loaders, featureName) ? loaders[featureName] : null;
  if (!loader) throw new Error("Unsupported feature: " + featureName);
  const mod = await loader();
  return mod.render(count);
}

loadFeature("summary", 8).then((msg) => console.log(msg));`,
          explanation: {
            ar: "تُظهر التجربة نمط القائمة البيضاء (`allowlist`) مع التحميل الكسول: نتحقّق بـ`Object.hasOwn` قبل استدعاء المحمّل لضمان عدم تمرير أسماء خطرة أو مفاتيح موروثة.",
            en: "This demonstrates an allowlisted lazy loader: checking `Object.hasOwn` before invoking the loader prevents both inherited-key surprises and arbitrary module loads.",
          },
          expectedOutput: "Summary: 8 lessons",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان الوحدات: `CORS` وحظر الاستيراد الديناميكي غير الموثوق",
            en: "Module security: CORS and untrusted dynamic imports",
          },
          body: {
            ar: 'في المتصفح تُجلَب وحدات `<script type="module">` دائمًا بوضع **`CORS`** حتى لو كانت من نطاق آخر؛ لذا يفشل تحميل وحدة من CDN أو خادم خارجي لا يرسل ترويسة `Access-Control-Allow-Origin` الصحيحة. **والأهم أمنيًا:** لا تمرّر أبدًا نصًا أو رابطًا قادمًا من مدخلات المستخدم أو معاملات URL مباشرةً إلى **`import(userInput)`**؛ فقد يؤدي ذلك إلى تحميل وتنفيذ شيفرة خبيثة (`XSS` / تنفيذ شيفرة عن بُعد في الخادم) أو تسريب ملفات محلية. استخدم دائمًا قائمة بيضاء ثابتة (`allowlist`).',
            en: 'Browsers always fetch `<script type="module">` using **CORS**, so cross-origin modules fail unless the server sends valid `Access-Control-Allow-Origin` headers. **More critically:** never pass untrusted user input or URL parameters straight into **`import(userInput)`**. That enables arbitrary code execution (XSS in browsers or RCE on servers) and unintended file loading. Always map user choices through an explicit static **allowlist**.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إسقاط امتداد الملف في المتصفح أو Node.js الأصلي",
          en: "Omitting file extensions in native browser or Node.js ESM",
        },
        body: {
          ar: "في وحدات `ESM` الأصلية (بدون مُجمِّع) يجب كتابة المسار والامتداد كاملَين مثل `'./math.js'` لا `'./math'`؛ تجاهل الامتداد يرمي خطأ تحميل `ERR_MODULE_NOT_FOUND` أو `404`.",
          en: "In native ESM (without a bundler), relative specifiers require explicit extensions like `'./math.js'`, not `'./math'`. Omitting them causes `ERR_MODULE_NOT_FOUND` or HTTP `404`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الافراط في ملفات `barrel` قد يبطئ البناء ويكسر `tree-shaking`",
          en: "Overusing barrel files can slow builds and hurt tree-shaking",
        },
        body: {
          ar: "استيراد دالة واحدة من ملف `index.js` يعيد تصدير مئات الوحدات يجبر الأدوات أحيانًا على تحليل كل الوحدات الفرعية، وقد يمنع حذفها إذا كانت إحدى الوحدات تحتوي على آثار جانبية.",
          en: "Importing one helper from a giant `index.js` barrel forces tools to parse hundreds of submodules and can defeat tree-shaking if any re-exported file has side effects.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "نسيان فحص نوع الملف أو قائمة السماح مع `import()`",
          en: "Skipping allowlist validation before dynamic `import()`",
        },
        body: {
          ar: "حتى استخدام قالب نصي مثل ``import(`./plugins/${name}.js`)`` خطير إن لم يُقيَّد `name` بقائمة بيضاء صارمة، إذ قد يُستغَلّ بمسارات `../` للوصول إلى وحدات غير مقصودة.",
          en: "Even template paths like ``import(`./plugins/${name}.js`)`` are risky unless `name` is validated against a strict allowlist, because path traversal (`../`) can load unintended modules.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محاكاة وحدة بربط حيّ للقراءة فقط",
          en: "Exercise 1: Simulate a module with a live read-only binding",
        },
        prompt: {
          ar: "حوّل عدّادًا عامًا (`let total = 0`) إلى دالة مصنّع `createScoreModule()` تُرجع واجهة مجمّدة فيها الخاصية `total` للقراءة فقط (تحدَّث حيًّا)، ودالتان `addPoints(n)` و`reset()`.",
          en: "Refactor a global counter (`let total = 0`) into a `createScoreModule()` factory returning a frozen interface with a live read-only `total` getter plus `addPoints(n)` and `reset()`.",
        },
        requirements: {
          ar: [
            "يجب ألا يتمكن المستدعي من تعديل `mod.total = 999` مباشرةً.",
            "يجب أن يظهر أثر `addPoints(n)` فورًا عند قراءة `mod.total`.",
            "ارفض القيم غير الرقمية أو السالبة داخل `addPoints(n)`.",
          ],
          en: [
            "Callers must not be able to reassign `mod.total = 999`.",
            "Reading `mod.total` must reflect `addPoints(n)` immediately.",
            "Reject non-numeric or negative inputs in `addPoints(n)`.",
          ],
        },
        hint: {
          ar: "استخدم `Object.freeze({ get total() { return total; }, ... })` للربط الحيّ ومنع التعديل الخارجي.",
          en: "Use `Object.freeze({ get total() { return total; }, ... })` to expose a live read-only view.",
        },
        solution: {
          language: "JavaScript",
          code: `function createScoreModule() {
  let total = 0;

  function addPoints(points) {
    if (typeof points !== "number" || !Number.isFinite(points) || points < 0) {
      throw new RangeError("points must be a non-negative finite number");
    }
    total += points;
  }

  function reset() {
    total = 0;
  }

  return Object.freeze({
    get total() {
      return total;
    },
    addPoints,
    reset,
  });
}

const score = createScoreModule();
score.addPoints(15);
score.addPoints(10);
console.log("score.total:", score.total); // 25`,
          explanation: {
            ar: "تحمي الإغلاقة المتغيّر `total` وتمنح دالة `get` سلوك الرابط الحيّ للقراءة فقط كما تفعل وحدات `ESM`.",
            en: "The closure keeps `total` private, and the getter mirrors ESM's live read-only binding behavior.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: محمّل وحدات ديناميكي آمن بقائمة بيضاء",
          en: "Exercise 2: Allowlisted safe dynamic module loader",
        },
        prompt: {
          ar: "اكتب دالة غير متزامنة `loadFormatter(name)` تقبل فقط `'upper'` أو `'trim'` وتُرجع Promise لدالة تنسيق نص، وترفض أي اسم آخر (بما في ذلك `__proto__` أو رابط خارجي `https://...`).",
          en: "Write an async `loadFormatter(name)` that only allows `'upper'` or `'trim'`, returning a Promise to a formatting function and rejecting anything else (including `'__proto__'` or `'https://...'`).",
        },
        requirements: {
          ar: [
            "استخدم خريطة `Map` أو `Object.hasOwn` لمنع التصادم مع خصائص النموذج الأولي.",
            "لا تنفّذ أي `import()` أو `eval()` لنص المستخدم.",
          ],
          en: [
            "Use a `Map` or `Object.hasOwn` to block inherited prototype keys.",
            "Never pass raw user strings to `import()` or `eval()`.",
          ],
        },
        hint: {
          ar: "خزّن المحمّلات في `new Map([['upper', async () => ...], ['trim', async () => ...]])` ثم تحقّق عبر `loaders.get(name)`.",
          en: "Store loaders in a `new Map([['upper', async () => ...], ['trim', async () => ...]])` and look up with `loaders.get(name)`.",
        },
        solution: {
          language: "JavaScript",
          code: `const formatterLoaders = new Map([
  ["upper", async () => (text) => text.toUpperCase()],
  ["trim", async () => (text) => text.trim()],
]);

async function loadFormatter(name) {
  const loader = formatterLoaders.get(name);
  if (!loader) {
    throw new Error("Blocked or unknown formatter: " + String(name));
  }
  return loader();
}

loadFormatter("upper").then((fn) => console.log(fn("sanad")));
loadFormatter("https://evil.example/x.js").catch((err) => console.log(err.message));`,
          explanation: {
            ar: "`Map` تضمن عزل المفاتيح وتقيّد التحميل بالوظائف المصرَّح بها فقط.",
            en: "`Map` prevents prototype key collisions and restricts loading strictly to explicitly registered factories.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وحدات `ESM` تعزل النطاق وتفرض `strict mode` تلقائيًا وتبني رسمًا صريحًا للاعتماديات قبل التنفيذ.",
      "التصريحات الساكنة (`named`/`default`/`namespace`/re-exports) هي أساس `tree-shaking` والتحليل الساكن.",
      "الاستيراد في `ESM` رابط حيّ للقراءة فقط، بعكس النسخ البدائية التي تلتقطها `CommonJS` وقت الاستدعاء.",
      "الاعتماديات الدائرية قد تصطدم بـ`TDZ` عند قراءة `const`/`let` مبكرًا؛ عالجها بتفكيك التصميم أو استدعاءات الدوال.",
      "استخدم `import()` لتقسيم الشيفرة عند الطلب، لكن لا تمرّر لها مدخلات مستخدم غير موثوقة وتذكّر متطلبات `CORS`.",
    ],
    takeawaysEn: [
      "ESM isolates scope, enforces strict mode automatically, and builds a static dependency graph prior to evaluation.",
      "Static exports/imports (named, default, namespace, re-exports) enable reliable tree-shaking and tooling.",
      "ESM imports are live read-only bindings, unlike CommonJS primitive copies taken at `require()` time.",
      "Circular dependencies trigger TDZ `ReferenceError`s if `const`/`let` exports are read before initialization.",
      "Use dynamic `import()` for code splitting, enforce CORS on module scripts, and guard dynamic keys with an allowlist.",
    ],
    glossary: [
      {
        term: "Module Environment Record",
        definition: {
          ar: "البنية الداخلية في ECMA-262 التي تخزّن نطاق الوحدة وتربط الاستيرادات بالمتغيرات الحيّة في الوحدات الأخرى.",
          en: "The ECMA-262 record holding a module's scope and linking imported identifiers to live bindings in exporting modules.",
        },
      },
      {
        term: "Live binding",
        definition: {
          ar: "مرجع مباشر للقراءة فقط إلى المتغيّر المصدَّر، يظهر أي تحديث تجريه الوحدة المصدِّرة فورًا للمستورد.",
          en: "A direct, read-only reference to an exported variable so updates made by the exporter appear immediately to importers.",
        },
      },
      {
        term: "Barrel file",
        definition: {
          ar: "ملف مثل `index.js` يجمع ويعيد تصدير رموز من عدة وحدات فرعية لتوفير نقطة دخول موحّدة.",
          en: "A file (often `index.js`) that re-exports symbols from multiple submodules through a single entry point.",
        },
      },
      {
        term: "Tree-shaking",
        definition: {
          ar: "عملية تحليل ساكن تقوم بها أدوات البناء لحذف الصادرات غير المستخدمة وتصغير حجم الحزمة النهائية.",
          en: "Static dead-code elimination performed by bundlers to drop unused exports from production bundles.",
        },
      },
      {
        term: "Temporal Dead Zone (TDZ)",
        definition: {
          ar: "الفترة بين دخول النطاق/تهيئة الوحدة وتنفيذ سطر التصريح بـ`let`/`const`، وأي قراءة فيها ترمي `ReferenceError`.",
          en: "The window between scope/module instantiation and evaluating a `let`/`const` declaration, where access throws `ReferenceError`.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `"use strict";
// Interactive simulation of ESM concepts (no DOM / no module syntax needed)

// 1. Live read-only binding vs CommonJS copy
function createThemeModule() {
  let current = "light";
  return Object.freeze({
    get current() { return current; },
    setTheme(next) { current = next; },
  });
}

const themeESM = createThemeModule();
const themeCJSCopy = themeESM.current; // primitive snapshot
themeESM.setTheme("dark");
console.log("ESM live:", themeESM.current, "| CJS copy:", themeCJSCopy);

// 2. Module-scoped strict mode behavior
const checkTopThis = () => (typeof this === "undefined" ? "undefined" : "defined");
console.log("Strict mode top-level this (arrow check):", (function () { return this; })());

// 3. Safe allowlisted dynamic loader (simulating import())
const chunkRegistry = new Map([
  ["analytics", async () => ({ track: (e) => "tracked:" + e })],
  ["i18n-ar", async () => ({ dir: "rtl", label: "العربية" })],
]);

async function dynamicLoad(chunkName) {
  const loader = chunkRegistry.get(chunkName);
  if (!loader) throw new Error("Rejected untrusted chunk: " + chunkName);
  return loader();
}

(async () => {
  const locale = await dynamicLoad("i18n-ar");
  console.log("Loaded chunk:", locale.dir, locale.label);
  try {
    await dynamicLoad("https://untrusted.example/malicious.js");
  } catch (err) {
    console.log("Security guard:", err.message);
  }
})();`,
    quiz: [
      {
        questionAr:
          "ما الفرق الجوهري بين استيراد متغيّر بدائي في `ESM` واستيراده بالتفكيك في `CommonJS`؟",
        questionEn:
          "What is the key difference between importing a primitive in ESM and destructuring it from CommonJS `require()`?",
        optionsAr: [
          "كلاهما ينشئ نسخة ثابتة لا تتغير أبدًا.",
          "يُنشئ `ESM` رابطًا حيًّا للقراءة فقط يعكس تحديثات الوحدة المصدِّرة، بينما تنسخ `CommonJS` القيمة وقت الاستيراد.",
          "يسمح `ESM` للمستورد بإعادة إسناد قيمة المتغيّر المصدَّر مباشرةً.",
          "لا تدعم `CommonJS` تصدير الأرقام أو السلاسل النصية.",
        ],
        optionsEn: [
          "Both create a static copy that never updates.",
          "ESM creates a live read-only binding that reflects exporter updates, whereas CommonJS copies the value at `require()` time.",
          "ESM allows importers to directly reassign the exported variable.",
          "CommonJS cannot export numbers or strings.",
        ],
        answer: 1,
        explanationAr:
          "بحسب ECMA-262، يرتبط المستورد في `ESM` بالخانة الأصلية للمصدِّر كرابط حيّ للقراءة فقط، أما `CommonJS` فتقرأ خاصية الكائن وقت الاستدعاء فتنتج نسخة بدائية ثابتة.",
        explanationEn:
          "Per ECMA-262, ESM links directly to the exporter's binding slot as read-only and live, whereas CommonJS copies the primitive property value when required.",
      },
      {
        questionAr:
          "ما الخطر الأمني الرئيسي عند تمرير رابط قادم من المستخدم مباشرةً إلى `import(userUrl)`؟",
        questionEn:
          "What is the primary security risk of passing an untrusted user string straight to `import(userUrl)`?",
        optionsAr: [
          "تعطيل `strict mode` داخل الملف الحالي.",
          "منع `CORS` من العمل مع ملفات CSS.",
          "إلغاء ميزة `Object.freeze` في الذاكرة.",
          "إمكانية تحميل وتنفيذ شيفرة خبيثة عشوائية؛ لذلك يجب استخدام قائمة بيضاء ثابتة (`allowlist`).",
        ],
        optionsEn: [
          "Disabling strict mode in the current file.",
          "Breaking CORS for CSS stylesheets.",
          "Disabling `Object.freeze` across memory.",
          "Arbitrary malicious module loading and code execution; always enforce a static allowlist.",
        ],
        answer: 3,
        explanationAr:
          "تنفّذ `import()` الشيفرة المحمَّلة فورًا، لذا تمرير رابط غير موثوق يفتح باب تنفيذ شيفرة عشوائية.",
        explanationEn:
          "`import()` executes whatever module it fetches, so untrusted specifiers open the door to arbitrary code execution.",
      },
      {
        questionAr: "ما قيمة `this` في المستوى الأعلى لوحدة `ES Module`؟",
        questionEn: "What is the value of top-level `this` in an ES module?",
        optionsAr: [
          "`undefined` (لأن الوحدات تعمل في `strict mode` تلقائيًا).",
          "`globalThis` دائمًا.",
          "كائن الوحدة `module.exports`.",
          'سلسلة فارغة `""`.',
        ],
        optionsEn: [
          "`undefined` (because ES modules are automatically in strict mode).",
          "Always `globalThis`.",
          "The `module.exports` object.",
          'An empty string `""`.',
        ],
        answer: 0,
        explanationAr:
          "تُنفَّذ وحدات `ESM` تلقائيًا في النمط الصارم، ما يجعل `this` في المستوى الأعلى يساوي `undefined`.",
        explanationEn:
          "ES modules are implicitly strict, so top-level `this` is `undefined` rather than the global object.",
      },
      {
        questionAr:
          "لماذا يُعدّ فحص التبعيات الدائرية مهمًا عند تصدير `const` بين وحدتين؟",
        questionEn:
          "Why do circular dependencies matter when two modules export `const` bindings?",
        optionsAr: [
          "لأن `const` لا يمكن تصديره إطلاقًا في `ESM`.",
          "لأن JavaScript تمنع أكثر من استيراد واحد في الملف.",
          "لأن قراءة `const` قبل وصول التقييم إلى سطر تعريفه ترمي `ReferenceError` بسبب `TDZ`.",
          "لأن المتصفح يحذف جميع ملفات `barrel` تلقائيًا.",
        ],
        optionsEn: [
          "Because `const` cannot be exported in ESM.",
          "Because JavaScript forbids more than one import per file.",
          "Because reading an exported `const` before its module evaluates that declaration throws a TDZ `ReferenceError`.",
          "Because browsers automatically delete barrel files.",
        ],
        answer: 2,
        explanationAr:
          "في مرحلة التهيئة تُربَط `const`/`let` دون قيمة أولية، فإذا قرأتها وحدة أخرى أثناء دورة التقييم قبل تهيئتها يحدث خطأ `TDZ`.",
        explanationEn:
          "During instantiation, `const`/`let` bindings are uninitialized; accessing them from a cyclic partner before evaluation hits the Temporal Dead Zone.",
      },
    ],
  },
  {
    slug: "testing-code-quality",
    titleAr:
      "الاختبارات وجودة الشيفرة: هرم الاختبارات و`AAA` وقابلية الاختبار وأدوات التحليل الساكن",
    titleEn:
      "Testing and code quality: the testing pyramid, AAA, testability, and static tooling",
    summaryAr:
      "هرم الاختبارات (`Unit` و`Integration` و`E2E`)، نمط `Arrange-Act-Assert (AAA)`، الدوال النقية وحقن الاعتماديات (`Dependency Injection`) لقابلية الاختبار، مفاهيم `mocks`/`stubs`/`spies`، اختبارات الحدود والحالات الحدية، مطبّات الاختبار غير المتزامن، مشغّل اختبارات مصغّر يعتمد `console.assert`، وأساسيات `ESLint` و`Prettier` و`TypeScript` كجسر إلى React.",
    summaryEn:
      "The testing pyramid (unit, integration, E2E), Arrange-Act-Assert (AAA), pure functions and dependency injection for testability, mocks/stubs/spies concepts, boundary and edge-case tests, async test pitfalls, a runnable mini test runner using `console.assert`-style checks, and linting/formatting/type-checking basics (ESLint, Prettier, TypeScript bridge to React).",
    duration: "95 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Tooling",
    prerequisitesAr: [
      "الدوال النقية والإغلاقات وتمرير الدوال كمعاملات.",
      "الوعود (`Promises`) وأساسيات `async`/`await` ومعالجة الأخطاء بـ`try`/`catch`.",
    ],
    prerequisitesEn: [
      "Pure functions, closures, and passing functions as arguments.",
      "Promises, basic `async`/`await`, and `try`/`catch` error handling.",
    ],
    objectivesAr: [
      "التمييز بين مستويات هرم الاختبارات (`Unit` و`Integration` و`E2E`) واختيار المستوى المناسب لكل ميزة.",
      "كتابة اختبارات واضحة وموثّقة بنمط `Arrange-Act-Assert` تغطّي الحالات العادية والحدّية.",
      "إعادة تصميم الدوال غير النقية باستخدام حقن الاعتماديات (`Dependency Injection`) و`stubs`/`spies`/`mocks` دون المبالغة في المحاكاة.",
      "تجنّب مطبّات الاختبارات غير المتزامنة، وفهم أدوار `Prettier` و`ESLint` و`TypeScript` قبل الانتقال إلى React.",
    ],
    objectivesEn: [
      "Distinguish unit, integration, and E2E layers of the testing pyramid and pick the right layer for each requirement.",
      "Write readable, single-behavior tests using Arrange-Act-Assert (AAA) that cover boundary and edge cases.",
      "Refactor impure code with dependency injection and apply stubs, spies, and mocks judiciously.",
      "Avoid common async testing pitfalls and differentiate Prettier, ESLint, and TypeScript heading into React.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "هرم الاختبارات: `Unit` و`Integration` و`E2E`",
          en: "The testing pyramid: unit, integration, and E2E",
        },
        paragraphs: {
          ar: [
            "ليست كل الاختبارات متساوية في السرعة أو التكلفة أو الثقة التي تمنحها. يصف **هرم الاختبارات (`testing pyramid`)** توزيعًا متوازنًا: قاعدة عريضة من **اختبارات الوحدة (`Unit tests`)** السريعة والمعزولة التي تتحقق من دوال ووحدات صغيرة في أجزاء من المللي ثانية، فوقها طبقة متوسطة من **اختبارات التكامل (`Integration tests`)** التي تفحص تعاون عدة وحدات معًا (مثل خدمة مع قاعدة بيانات أو مكوّن مع حالة)، ثم قمة صغيرة من **الاختبارات الطرفية (`End-to-End / E2E`)** التي تشغّل المسارات الحرجة من منظور المستخدم الحقيقي.",
            "المبالغة في اختبارات `E2E` تجعل خط أنابيب `CI` بطيئًا وهشًّا (`flaky`) يصعب تتبّع سبب فشله، بينما الاكتفاء باختبارات الوحدة فقط قد يُخفي أخطاء التوصيل بين الأجزاء. الهدف هو وضع أكبر قدر من التحقق المنطقي في القاعدة السريعة، وتغطية نقاط التفاعل بـ`Integration`، وحجز `E2E` للرحلات الأساسية مثل التسجيل وإتمام الطلب.",
          ],
          en: [
            "Tests vary widely in speed, maintenance cost, and confidence. The **testing pyramid** recommends a balanced portfolio: a wide base of fast, isolated **unit tests** verifying small functions in milliseconds; a middle layer of **integration tests** verifying how multiple units collaborate (such as a service talking to a database or a component updating state); and a lean top of **end-to-end (E2E) tests** exercising critical user journeys through the full application.",
            "Relying heavily on E2E tests makes CI slow and flaky while obscuring the root cause of failures; relying solely on unit tests can miss wiring bugs between modules. Push pure logic down to the fast base, verify seams with integration tests, and reserve E2E for mission-critical flows.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة مستويات هرم الاختبارات",
            en: "Comparing testing pyramid layers",
          },
          headers: {
            ar: ["المستوى", "النطاق", "السرعة والتكلفة", "متى نستخدمه؟"],
            en: ["Layer", "Scope", "Speed & cost", "Best used for"],
          },
          rows: [
            {
              cellsAr: [
                "`Unit` (وحدة)",
                "دالة أو وحدة معزولة",
                "فائقة السرعة، رخيصة الصيانة",
                "الخوارزميات، التحقق من المدخلات، حالات الحدود",
              ],
              cellsEn: [
                "Unit",
                "Single function or module",
                "Very fast, low cost",
                "Business logic, validation, edge cases",
              ],
            },
            {
              cellsAr: [
                "`Integration` (تكامل)",
                "تعاون وحدتين أو أكثر",
                "متوسطة السرعة والتكلفة",
                "العقود بين الطبقات، `API` + تخزين، تدفّق الحالة",
              ],
              cellsEn: [
                "Integration",
                "Two or more modules together",
                "Moderate speed and cost",
                "Layer contracts, API + store, state flows",
              ],
            },
            {
              cellsAr: [
                "`E2E` (طرف إلى طرف)",
                "التطبيق كاملًا كما يراه المستخدم",
                "بطيئة ومكلفة، أكثر عرضة للتقلّب",
                "الرحلات الحرجة (تسجيل الدخول، إتمام المهام)",
              ],
              cellsEn: [
                "E2E",
                "Full app from a user perspective",
                "Slow, higher cost, flakier",
                "Critical journeys (sign-in, checkout, submit)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نمط `Arrange-Act-Assert (AAA)` واختبارات الحدود والحالات الحدية",
          en: "Arrange-Act-Assert (AAA) and boundary / edge-case tests",
        },
        paragraphs: {
          ar: [
            "يساعد نمط **`AAA`** على جعل كل اختبار قصةً واضحة تقرأها في ثوانٍ: في مرحلة **`Arrange`** نجهّز المدخلات والاعتماديات المطلوبة، وفي **`Act`** نستدعي السلوك المُراد اختباره مرة واحدة، وفي **`Assert`** نتحقق من النتيجة المتوقعة. فصل المراحل يمنع تداخل المنطق ويجعل تشخيص أي فشل مباشرًا.",
            "ولا تكتفِ بـ«المسار السعيد» (`happy path`)! غالبية الأخطاء الحقيقية تختبئ عند **الحدود والحالات الحدية (`boundary & edge cases`)**: مصفوفة فارغة، القيمة `0`، أعداد سالبة، `NaN`، نصوص ذات مسافات زائدة، أو حدود شاملة/غير شاملة (`off-by-one` مثل `<` بدل `<=`).",
          ],
          en: [
            "The **Arrange-Act-Assert (AAA)** pattern turns every test into a clear three-beat story: **Arrange** sets up inputs and collaborators, **Act** triggers the single behavior under test, and **Assert** verifies the outcome. Keeping these phases distinct makes failures trivial to diagnose.",
            "Never stop at the happy path! Real defects cluster around **boundaries and edge cases**: empty arrays, `0`, negative numbers, `NaN`, whitespace-only strings, and off-by-one thresholds (`<` vs. `<=`).",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function calcDiscount(price, percent) {
  if (price < 0 || percent < 0 || percent > 100) {
    throw new RangeError("Invalid price or discount percent");
  }
  return Number((price * (1 - percent / 100)).toFixed(2));
}

// AAA pattern covering happy path AND boundaries
// Arrange
const price = 200;
const percent = 0; // boundary: 0% discount

// Act
const result = calcDiscount(price, percent);

// Assert
console.assert(result === 200, "Expected 0% discount to preserve price");`,
          expectedOutput: "لا خرج (ينجح التأكيد صامتًا): result === 200\nعند كسره يظهر: Assertion failed: Expected 0% discount to preserve price",
          explanation: {
            ar: "تُظهر الخطوات الثلاث `Arrange` و`Act` و`Assert` بوضوح ما نُختبره، مع التركيز على الحدّ `0%` بجانب الاختبار العادي.",
            en: "The three explicit phases show exactly what is being tested, highlighting the `0%` boundary case.",
          },
        },
      },
      {
        title: {
          ar: "الدوال النقية وحقن الاعتماديات لقابلية الاختبار",
          en: "Pure functions and dependency injection for testability",
        },
        paragraphs: {
          ar: [
            "أسهل دالة للاختبار هي **الدالة النقية (`pure function`)**: تُعطي المخرج نفسه دائمًا للمدخل نفسه ولا تُحدث آثارًا جانبية. في المقابل، تصبح الدالة التي تستدعي `Date.now()` أو `Math.random()` أو `fetch()` مباشرةً في داخلها **غير حتمية** وبطيئة ومعتمدة على الوقت أو الشبكة.",
            "الحل العملي هو **حقن الاعتماديات (`Dependency Injection`)**: مرّر الساعة (`now = () => Date.now()`) أو مولّد المعرّفات أو دالة الجلب (`fetcher`) كمعامل اختياري بقيمة افتراضية للإنتاج. في الاختبار، مرّر دالة بسيطة تُرجع قيمة ثابتة فتصبح النتيجة حتمية 100% وفورية دون تعديل الحالة العالمية.",
          ],
          en: [
            "The easiest code to test is a **pure function**: identical inputs always yield identical outputs with zero side effects. By contrast, code that reaches directly for `Date.now()`, `Math.random()`, or global `fetch()` becomes non-deterministic and coupled to the clock or network.",
            "The practical remedy is **dependency injection**: accept the clock (`now = () => Date.now()`), ID generator, or `fetcher` as a parameter with a sensible production default. Tests simply inject a deterministic function, running instantly with zero flakiness.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// Hard to test: hidden Date.now() dependency
// function isExpired(expiresAt) { return Date.now() > expiresAt; }

// Easy to test: inject the clock with a production default
function isExpired(expiresAt, now = () => Date.now()) {
  return now() > expiresAt;
}

const fixedNow = () => 1000;
console.assert(isExpired(1000, fixedNow) === false, "Boundary: exact expiry is still valid");
console.assert(isExpired(999, fixedNow) === true, "Past expiry should be true");`,
          expectedOutput: "لا خرج (ينجح التأكيدان صامتًا):\nisExpired(1000, () => 1000) === false\nisExpired(999, () => 1000) === true",
          explanation: {
            ar: "بمجرد تمرير `now` كمعامل اختياري، استطعنا اختبار الحدّ الدقيق `expiresAt === now()` بثبات كامل في أي يوم وساعة.",
            en: "Injecting `now` lets us deterministically test the exact `expiresAt === now()` boundary regardless of when the test runs.",
          },
        },
      },
      {
        title: {
          ar: "بدائل الاختبار: `Stub` و`Spy` و`Mock`",
          en: "Test doubles: stubs, spies, and mocks",
        },
        paragraphs: {
          ar: [
            "عند اختبار وحدة تتفاعل مع اعتماد خارجي (مثل مُرسِل بريد أو `API`)، نستخدم **بدائل الاختبار (`test doubles`)** لعزل السلوك. كثيرًا ما تُخلط المصطلحات الثلاثة، لكن لكل منها دور محدد: **`Stub`** يوفّر ردودًا جاهزة مسبقة لتسيير مسار الاختبار، و**`Spy`** يسجّل عدد مرّات الاستدعاء والوسائط الممرَّرة دون اشتراط استبدال المنطق، و**`Mock`** يجمع بين الاستبدال والتحقق المسبق من أن الدالة استُدعيت بالطريقة المتوقعة.",
            "قاعدة ذهبية: لا تفرط في استخدام `mocks`! محاكاة تفاصيل التنفيذ الداخلية تُنتج اختبارات هشة تنكسر مع كل إعادة هيكلة (`refactor`) رغم أن السلوك الخارجي صحيح. اختبر **السلوك والمخرجات** لا الترتيب الداخلي لكل سطر.",
          ],
          en: [
            "When isolating code from external collaborators (an email sender or HTTP API), we use **test doubles**. The three most common kinds are distinct: a **stub** returns canned answers so the test can proceed; a **spy** records calls and arguments for later inspection; and a **mock** pre-configures expectations about how it must be called.",
            "Rule of thumb: avoid over-mocking. Mocking internal implementation details creates brittle tests that break during harmless refactors even when behavior stays right. Assert on **observable outcomes**.",
          ],
        },
        table: {
          title: {
            ar: "الفرق بين `Stub` و`Spy` و`Mock`",
            en: "Stub vs. spy vs. mock",
          },
          headers: {
            ar: ["النوع", "الوظيفة الأساسية", "مثال عملي"],
            en: ["Double", "Primary role", "Practical example"],
          },
          rows: [
            {
              cellsAr: [
                "`Stub`",
                "إرجاع بيانات ثابتة أو رمي خطأ محدد",
                "دالة `getUser` تُرجع `{ role: 'student' }` دائمًا",
              ],
              cellsEn: [
                "Stub",
                "Return canned values or throw a preset error",
                "A `getUser` stub always returning `{ role: 'student' }`",
              ],
            },
            {
              cellsAr: [
                "`Spy`",
                "مراقبة وتسجيل الاستدعاءات والوسائط",
                "التحقق من أن `logger.warn` استُدعي مرة واحدة بنص الخطأ",
              ],
              cellsEn: [
                "Spy",
                "Record call count and passed arguments",
                "Checking `logger.warn` was called once with the error message",
              ],
            },
            {
              cellsAr: [
                "`Mock`",
                "استبدال الاعتماد مع فرض توقعات صارمة",
                "بوابة دفع وهمية تفشل الاختبار إن لم تُستدعَ بمبلغ محدد",
              ],
              cellsEn: [
                "Mock",
                "Replace dependency with strict call expectations",
                "A payment gateway mock asserting exact charge arguments",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مطبّات الاختبار غير المتزامن وأدوات جودة الشيفرة (`ESLint` و`Prettier` و`TypeScript`)",
          en: "Async testing pitfalls and quality tooling (ESLint, Prettier, TypeScript)",
        },
        paragraphs: {
          ar: [
            "أكثر خطأ شيوعًا في الاختبارات غير المتزامنة هو **نسيان `await` أو `return` قبل الـ`Promise`**. عندها ينتهي الاختبار ويُسجَّل **ناجحًا بالخطأ (`false positive`)** قبل أن تصل دالة `assert` داخل `.then()` أو قبل أن يرفض الوعد! كذلك عند اختبار دالة يُفترض أن ترفض (`reject`)، يجب استخدام علم `let threw = false` داخل `try/catch` أو مساعد مثل `assertRejects` للتأكد من وقوع الرفض فعلًا.",
            "وتكتمل منظومة الجودة قبل تشغيل الاختبارات بثلاث أدوات تحليل ساكن متكاملة سترافقك بقوة في مشاريع **React**: **`Prettier`** يوحّد التنسيق (المسافات، الفواصل، طول السطر) تلقائيًا لإنهاء الجدل الشكلي؛ **`ESLint`** يلتقط الأخطاء المنطقية المحتملة، والأنماط غير الآمنة، ومشاكل إتاحة الوصول (`a11y`)؛ و**`TypeScript`** يفحص أنواع البيانات وعقود الوحدات وخصائص مكوّنات React (`props`) قبل تشغيل الشيفرة أصلًا.",
          ],
          en: [
            "The single most common async testing bug is **forgetting to `await` or `return` a Promise**. The test finishes and reports a **false positive** before the assertion inside `.then()` runs—or before a rejection fires. When asserting that an async function rejects, track `let threw = false` in `try/catch` (or use a helper like `assertRejects`) so a silent resolve fails the test.",
            "Three complementary static tools form the quality pipeline that carries straight into **React** projects: **Prettier** enforces consistent formatting automatically; **ESLint** catches bug-prone patterns, security issues, and accessibility (`a11y`) mistakes; and **TypeScript** verifies data shapes, module contracts, and React component `props` at compile time before code ever reaches the browser.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "لا تخلط بين `Prettier` و`ESLint` و`TypeScript`",
            en: "Keep Prettier, ESLint, and TypeScript roles separate",
          },
          body: {
            ar: "دع `Prettier` يتولى الشكل فقط، و`ESLint` يتولى جودة المنطق والقواعد (مثل تجنّب المتغيرات غير المستخدمة أو قواعد `React Hooks`)، و`TypeScript` يتولى صحة الأنواع عبر ملفات المشروع. تشغيلها جميعًا مع الاختبارات في `CI` يشكّل شبكة أمان متينة.",
            en: "Let Prettier own formatting, ESLint own logic/safety/React-Hooks rules, and TypeScript own type correctness across module boundaries. Running all three alongside tests in CI creates a reliable safety net.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان `await` في اختبارات `Promise`",
          en: "Forgetting `await` in Promise-based tests",
        },
        body: {
          ar: "الاختبار غير المنتظَر قد ينجح زائفًا لأن المشغّل يغادر دالة الاختبار قبل أن تُنفَّذ عبارات التحقق داخل `Promise`.",
          en: "An unawaited assertion can silently pass because the test runner exits the test function before the Promise settles.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على الوقت الحقيقي أو العشوائية داخل الاختبارات",
          en: "Depending on wall-clock time or randomness inside tests",
        },
        body: {
          ar: "قراءة `Date.now()` أو `Math.random()` مباشرةً تصنع اختبارات متقلّبة قد تنجح محليًا وتفشل في `CI`. احقن الاعتماد دائمًا.",
          en: "Reading `Date.now()` or `Math.random()` directly breeds flaky tests that pass locally and fail in CI. Inject them instead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اختبار تفاصيل التنفيذ بدل السلوك",
          en: "Testing implementation details instead of behavior",
        },
        body: {
          ar: "التحقق من أسماء الدوال الداخلية أو عدد استدعاءات `map` يجعل الاختبارات تنكسر مع أي تحسين بسيط في بنية الشيفرة.",
          en: "Asserting on private helper calls or loop internals forces you to rewrite tests on every harmless refactor.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختبارات `AAA` وحالات الحدود لدالة `clamp`",
          en: "Exercise 1: AAA and boundary tests for `clamp`",
        },
        prompt: {
          ar: "اكتب دالة `clamp(value, min, max)` تحصر الرقم بين `min` و`max`، ثم اكتب أربعة اختبارات `AAA` باستخدام `console.assert` تغطي: قيمة داخل النطاق، أقل من `min`، أكبر من `max`، وتساوي الحدّين تمامًا.",
          en: "Write `clamp(value, min, max)` to restrict a number to `[min, max]`, then write four AAA checks using `console.assert` covering inside range, below `min`, above `max`, and exact boundary values.",
        },
        requirements: {
          ar: [
            "ارمِ `RangeError` إذا كان `min > max`.",
            "استخدم بنية `Arrange` / `Act` / `Assert` بوضوح.",
          ],
          en: [
            "Throw a `RangeError` when `min > max`.",
            "Organize each check cleanly as Arrange / Act / Assert.",
          ],
        },
        hint: {
          ar: "يمكن تنفيذها ببساطة عبر `Math.min(Math.max(value, min), max)` بعد التحقق من `min > max`.",
          en: "After validating `min > max`, `Math.min(Math.max(value, min), max)` handles clamping cleanly.",
        },
        solution: {
          language: "JavaScript",
          code: `function clamp(value, min, max) {
  if (min > max) throw new RangeError("min cannot exceed max");
  return Math.min(Math.max(value, min), max);
}

// 1. Inside range
let res = clamp(5, 0, 10);
console.assert(res === 5, "Expected 5");

// 2. Below min
res = clamp(-3, 0, 10);
console.assert(res === 0, "Expected clamped min 0");

// 3. Above max
res = clamp(25, 0, 10);
console.assert(res === 10, "Expected clamped max 10");

// 4. Exact boundary
res = clamp(10, 0, 10);
console.assert(res === 10, "Expected exact boundary 10");
console.log("All clamp checks executed.");`,
          explanation: {
            ar: "تغطي الاختبارات الحالات العادية والحدود الدقيقة `0` و`10` دون تعقيد.",
            en: "These checks cover normal inputs as well as exact boundaries `0` and `10`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إعادة هيكلة دالة معتمدة على الوقت بـ`Dependency Injection`",
          en: "Exercise 2: Refactor a time-dependent function using dependency injection",
        },
        prompt: {
          ar: "حوّل دالة `formatGreeting(name)` التي تقرأ `new Date().getHours()` مباشرةً إلى دالة قابلة للاختبار تقبل `getHour` كمعامل اختياري، واختبر حالتي الصباح (`9`) والمساء (`20`).",
          en: "Refactor `formatGreeting(name)` so instead of calling `new Date().getHours()` directly, it accepts an optional `getHour` function, and test both morning (`9`) and evening (`20`).",
        },
        requirements: {
          ar: [
            "القيمة الافتراضية لـ`getHour` هي `() => new Date().getHours()`.",
            "أرجع `'صباح الخير، ' + name` قبل الساعة `12` و`'مساء الخير، ' + name` بعد ذلك.",
          ],
          en: [
            "Default `getHour` to `() => new Date().getHours()`.",
            "Return `'Good morning, ' + name` before hour `12` and `'Good evening, ' + name` otherwise.",
          ],
        },
        hint: {
          ar: "مرّر `() => 9` و`() => 20` كـ`stub` في الاختبار.",
          en: "Pass `() => 9` and `() => 20` as stub functions in your test assertions.",
        },
        solution: {
          language: "JavaScript",
          code: `function formatGreeting(name, getHour = () => new Date().getHours()) {
  const hour = getHour();
  return hour < 12 ? "Good morning, " + name : "Good evening, " + name;
}

console.assert(
  formatGreeting("Ali", () => 9) === "Good morning, Ali",
  "Morning greeting failed"
);
console.assert(
  formatGreeting("Ali", () => 20) === "Good evening, Ali",
  "Evening greeting failed"
);
console.log("Greeting DI tests executed.");`,
          explanation: {
            ar: "حقن `getHour` جعل الاختبار سريعًا وحتميًا تمامًا في أي وقت.",
            en: "Injecting `getHour` makes the greeting test fast and 100% deterministic at any time of day.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هرم الاختبارات يوازن بين السرعة والثقة: قاعدة واسعة `Unit`، وسط `Integration`، وقمة صغيرة `E2E`.",
      "نمط `AAA` (تجهيز - تنفيذ - تحقق) يوضح هدف الاختبار ويسرّع كشف الأعطال.",
      "الدوال النقية وحقن الاعتماديات يحوّلان الشيفرة المرتبطة بالوقت أو الشبكة إلى وحدات حتمية سهلة الاختبار.",
      "`Stub` يعطي ردودًا ثابتة، و`Spy` يراقب الاستدعاءات، و`Mock` يتحقق من توقعات الاستدعاء؛ لا تفرط في استخدامها.",
      "انتبه لنسيان `await` في الاختبارات غير المتزامنة، واعتمد تكامل `Prettier` و`ESLint` و`TypeScript` قبل React.",
    ],
    takeawaysEn: [
      "The testing pyramid balances speed and confidence: wide unit base, moderate integration layer, lean E2E top.",
      "AAA (Arrange-Act-Assert) clarifies test intent and speeds up failure diagnosis.",
      "Pure functions and dependency injection turn clock- or network-bound code into deterministic units.",
      "Stubs provide canned answers, spies record calls, mocks enforce expectations—avoid over-mocking internals.",
      "Always `await` async assertions, and pair Prettier, ESLint, and TypeScript as your foundation for React.",
    ],
    glossary: [
      {
        term: "Testing pyramid",
        definition: {
          ar: "نموذج لتوزيع الاختبارات بين عدد كبير من اختبارات الوحدة السريعة، وطبقة تكامل متوسطة، وعدد محدود من اختبارات `E2E`.",
          en: "A model favoring many fast unit tests, a moderate layer of integration tests, and a small set of E2E tests.",
        },
      },
      {
        term: "Arrange-Act-Assert (AAA)",
        definition: {
          ar: "نمط هيكلة للاختبارات يقسمها إلى تجهيز المدخلات، تنفيذ السلوك، ثم التحقق من النتيجة.",
          en: "A test structure splitting each case into setup (Arrange), execution (Act), and verification (Assert).",
        },
      },
      {
        term: "Dependency injection",
        definition: {
          ar: "تمرير الاعتماديات (مثل الساعة أو `fetcher`) من الخارج كمعاملات بدل استدعائها مباشرةً داخل الدالة.",
          en: "Passing collaborators (such as a clock or fetcher) in as parameters instead of hard-coding them inside a function.",
        },
      },
      {
        term: "Test double",
        definition: {
          ar: "مظلة تشمل `stub` و`spy` و`mock` تُستخدم لاستبدال اعتماد خارجي أثناء الاختبار.",
          en: "An umbrella term for stubs, spies, and mocks used to replace or observe collaborators during testing.",
        },
      },
      {
        term: "Static analysis",
        definition: {
          ar: "فحص الشيفرة دون تشغيلها (مثل `ESLint` و`TypeScript`) لاكتشاف الأخطاء والأنماط الخطرة مبكرًا.",
          en: "Inspecting source code without executing it (via tools like ESLint and TypeScript) to catch defects early.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `// Runnable mini test runner using console.assert-style checks (no DOM)
function createRunner() {
  const results = { passed: 0, failed: 0 };

  function assertEqual(actual, expected, label) {
    const ok = Object.is(actual, expected);
    if (ok) {
      results.passed += 1;
      console.log("PASS:", label);
    } else {
      results.failed += 1;
      console.assert(ok, "FAIL:", label, "| expected:", expected, "got:", actual);
    }
  }

  async function assertRejects(asyncFn, label) {
    let rejected = false;
    try {
      await asyncFn();
    } catch {
      rejected = true;
    }
    assertEqual(rejected, true, label);
  }

  function summary() {
    console.log("Summary -> passed:", results.passed, "| failed:", results.failed);
  }

  return { assertEqual, assertRejects, summary };
}

// System under test (pure + dependency injection)
function calculateSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function isTokenExpired(expiresAt, now = () => Date.now()) {
  return now() > expiresAt;
}

async function fetchScore(id, fetcher) {
  if (!id) throw new Error("Missing id");
  return fetcher(id);
}

// Spy helper
function createSpy(fn) {
  const calls = [];
  const wrapped = (...args) => {
    calls.push(args);
    return fn(...args);
  };
  wrapped.calls = calls;
  return wrapped;
}

(async () => {
  const t = createRunner();

  // 1. AAA + boundary tests
  const emptyTotal = calculateSubtotal([]);
  t.assertEqual(emptyTotal, 0, "empty cart subtotal is 0");
  t.assertEqual(calculateSubtotal([{ price: 12, qty: 3 }]), 36, "single item subtotal");

  // 2. Dependency injection with stubbed clock
  const stubClock = () => 5000;
  t.assertEqual(isTokenExpired(5000, stubClock), false, "exact expiry boundary is valid");
  t.assertEqual(isTokenExpired(4999, stubClock), true, "past expiry is expired");

  // 3. Spy check
  const stubFetcher = createSpy(async (id) => ({ id, score: 95 }));
  const res = await fetchScore("u1", stubFetcher);
  t.assertEqual(res.score, 95, "fetched score matches stub");
  t.assertEqual(stubFetcher.calls.length, 1, "fetcher spy called exactly once");

  // 4. Proper async rejection test (awaited!)
  await t.assertRejects(() => fetchScore("", stubFetcher), "empty id rejects");

  t.summary();
})();`,
    quiz: [
      {
        questionAr:
          "أي طبقة في هرم الاختبارات ينبغي أن تشكّل القاعدة الأكبر لأنها الأسرع والأقل تكلفة؟",
        questionEn:
          "Which layer of the testing pyramid should form the largest base because it is fastest and cheapest?",
        optionsAr: [
          "اختبارات الطرف إلى الطرف (`E2E`).",
          "الاختبارات اليدوية في المتصفح فقط.",
          "اختبارات الوحدة (`Unit tests`).",
          "اختبارات الأداء تحت الضغط فقط.",
        ],
        optionsEn: [
          "End-to-end (E2E) tests.",
          "Manual browser checks only.",
          "Unit tests.",
          "Load testing only.",
        ],
        answer: 2,
        explanationAr:
          "اختبارات الوحدة سريعة ومعزولة وموثوقة، لذلك تشكّل قاعدة هرم الاختبارات لتغطية المنطق والحالات الحدّية.",
        explanationEn:
          "Unit tests are fast, isolated, and deterministic, forming the wide base of the testing pyramid.",
      },
      {
        questionAr: "ما الفرق الدقيق بين `Stub` و`Spy` في اختبارات JavaScript؟",
        questionEn:
          "What is the precise difference between a stub and a spy in JavaScript tests?",
        optionsAr: [
          "يوفّر `Stub` ردودًا ثابتة مسبقة، بينما يسجّل `Spy` الاستدعاءات والوسائط للتحقق منها.",
          "`Stub` يُستعمل مع `E2E` فقط و`Spy` مع `TypeScript` فقط.",
          "كلاهما نفس الأداة لتنسيق الشيفرة.",
          "`Spy` يستبدل قاعدة البيانات الإنتاجية تلقائيًا.",
        ],
        optionsEn: [
          "A stub supplies canned return values, while a spy records call counts and arguments for inspection.",
          "Stubs work only in E2E tests and spies only in TypeScript.",
          "Both are identical formatting utilities.",
          "A spy automatically replaces a production database.",
        ],
        answer: 0,
        explanationAr:
          "الـ`Stub` يتحكم في المدخلات الراجعة للوحدة المُختبَرة، أما الـ`Spy` فيراقب كيف تم استدعاء الدالة وبأي وسائط.",
        explanationEn:
          "A stub controls canned responses returned to the code under test, whereas a spy observes how and with what arguments a function was called.",
      },
      {
        questionAr: "لماذا قد ينجح اختبار `Promise` بالخطأ (`false positive`)؟",
        questionEn:
          "Why can an async Promise-based test produce a false positive?",
        optionsAr: [
          "بسبب استخدام `console.log` داخل الاختبار.",
          "بسبب تفعيل `Prettier` قبل الاختبار.",
          "لأن `Object.is` لا تعمل مع الأرقام.",
          "بسبب نسيان `await` أو `return` قبل الـ`Promise` فينتهي الاختبار قبل تنفيذ عبارات التحقق.",
        ],
        optionsEn: [
          "Because `console.log` was used inside the test.",
          "Because Prettier ran before the test.",
          "Because `Object.is` does not work on numbers.",
          "Because `await` or `return` was omitted, letting the test exit before assertions settle.",
        ],
        answer: 3,
        explanationAr:
          "عند عدم انتظار الـ`Promise`، يعتقد مشغّل الاختبارات أن الاختبار انتهى دون أخطاء قبل أن يعمل `assert` أو يحدث الرفض.",
        explanationEn:
          "Without `await` or returning the Promise, the runner finishes the test before deferred assertions execute or reject.",
      },
      {
        questionAr:
          "ما الدور الدقيق لكل من `Prettier` و`ESLint` و`TypeScript`؟",
        questionEn:
          "What are the distinct roles of Prettier, ESLint, and TypeScript?",
        optionsAr: [
          "جميعها تنفّذ اختبارات `E2E` في المتصفح.",
          "`Prettier` للتنسيق الشكلي، `ESLint` لكشف الأخطاء وقواعد الجودة، و`TypeScript` لفحص صحة الأنواع ساكنًا.",
          "`TypeScript` للتنسيق فقط و`Prettier` لحقن الاعتماديات.",
          "`ESLint` بديل كامل عن اختبارات الوحدة.",
        ],
        optionsEn: [
          "All three execute E2E tests in the browser.",
          "Prettier handles formatting, ESLint catches bugs and quality/a11y rules, and TypeScript checks static types.",
          "TypeScript only formats code and Prettier performs dependency injection.",
          "ESLint completely replaces unit tests.",
        ],
        answer: 1,
        explanationAr:
          "تتكامل الأدوات الثلاث دون تداخل: التنسيق لـ`Prettier`، وقواعد الجودة والأمان لـ`ESLint`، وعقود الأنواع لـ`TypeScript`.",
        explanationEn:
          "Each tool owns a clean layer: formatting (Prettier), logic/safety/a11y rules (ESLint), and static type contracts (TypeScript).",
      },
    ],
  },
];
