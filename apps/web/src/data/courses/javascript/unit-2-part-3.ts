import type { CourseLesson } from "@/data/course-types";

export const jsUnit2Part3: CourseLesson[] = [
  {
    slug: "error-handling-debugging",
    titleAr:
      "معالجة الأخطاء والتنقيح المنهجي (`Error` و`try/catch/finally` و`cause`)",
    titleEn:
      "Error handling and systematic debugging (`Error`, `try/catch/finally`, and `cause`)",
    summaryAr:
      "فهم نموذج الأخطاء في JavaScript بعمق: تسلسل أصناف الأخطاء القياسية (`TypeError`, `RangeError`, `AggregateError`)، دلالات `try/catch/finally` وفخ `return` داخل `finally`، تسلسل الأسباب بـ`{ cause }` (ES2022)، التصميم الدفاعي عند حدود النظام، قراءة تتبّع المكدّس (`stack`)، وأساسيات التنقيح والأمن.",
    summaryEn:
      "Master JavaScript's error model: built-in error subclasses (`TypeError`, `RangeError`, `AggregateError`), `try/catch/finally` semantics and the `finally` return trap, ES2022 error chaining with `{ cause }`, fail-fast boundary validation, reading stack traces, structured debugging, and security hygiene.",
    duration: "75 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
    prerequisitesAr: [
      "إتقان الدوال والأصناف (`class` و`extends`) والوراثة عبر النماذج الأولية.",
      "فهم الكائنات والمصفوفات وتفكيكها (destructuring).",
    ],
    prerequisitesEn: [
      "Comfort with functions, classes (`class` / `extends`), and prototype inheritance.",
      "Familiarity with objects, arrays, and destructuring.",
    ],
    objectivesAr: [
      "التمييز بين أصناف الأخطاء القياسية في JavaScript واختيار النوع الأنسب أو إنشاء فئة خطأ مخصّصة ترث من `Error`.",
      "التنبؤ بدقة بسلوك `try/catch/finally` بما في ذلك استخدام `catch` الاختياري (بدون معامل) وفخ `return` داخل `finally`.",
      "بناء سلاسل أخطاء قابلة للتشخيص باستخدام `{ cause }` (ES2022) دون فقدان السياق الأصلي للخطأ.",
      "تطبيق مبدأ الفشل السريع (fail-fast) عند حدود الإدخال مع منع تسريب تفاصيل `stack` أو الأسرار للمستخدم النهائي.",
    ],
    objectivesEn: [
      "Distinguish JavaScript's built-in error classes and design custom `Error` subclasses with meaningful domain metadata.",
      "Predict `try/catch/finally` control flow accurately, including optional catch binding and the `finally` return override trap.",
      "Chain errors across abstraction layers using ES2022 `{ cause }` without losing root-cause diagnostics.",
      "Apply fail-fast boundary validation while preventing leakage of stack traces or sensitive secrets to end users.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "كيف تعمل الأخطاء كاستثناءات في JavaScript؟",
          en: "How JavaScript models runtime errors as structured exceptions",
        },
        paragraphs: {
          ar: [
            "عندما يحدث خلل غير قابل للاستمرار أثناء التنفيذ، أو عندما تستدعي `throw` صراحةً، يوقف المحرك التسلسل الطبيعي للشيفرة ويبدأ **تفكيك مكدّس الاستدعاء (stack unwinding)** بحثًا عن أقرب كتلة `catch`. إن لم يجد `catch` في أي إطار على المكدّس، يتحوّل الخطأ إلى استثناء غير معالَج يوقف البرنامج أو يسجّل خطأً عامًا في وحدة التحكم.",
            'رغم أن JavaScript تسمح تقنيًا برمي أي قيمة (`throw "oops"` أو `throw 42`)، إلا أن الممارسة الهندسية الصارمة هي **رمي كائنات `Error` (أو أصناف فرعية منها) فقط**. السبب أن كائن `Error` يلتقط تلقائيًا **`name`** و**`message`** و**`stack`** (تتبّع المكدّس حتى السطر والعمود عند لحظة الإنشاء)، وهي البيانات الأساسية التي تعتمد عليها أدوات التنقيح وأنظمة المراقبة (observability) لتحديد سبب العطل بسرعة.',
          ],
          en: [
            "When an unrecoverable runtime fault occurs—or when your code executes `throw`—the engine aborts normal execution and performs **stack unwinding**, walking backward through active call frames until it finds the nearest `catch`. If no frame handles it, the error becomes an uncaught exception.",
            'Although JavaScript syntactically permits throwing any value (`throw "oops"`), disciplined engineering requires **throwing `Error` instances (or subclasses) exclusively**. Only `Error` objects reliably capture **`name`**, **`message`**, and a **`stack`** trace pinpointing the exact file, line, and column where the failure originated—data that debuggers and production observability tools depend on.',
          ],
        },
        table: {
          title: {
            ar: "الأصناف القياسية للأخطاء في ECMA-262 ومتى يُستخدم كل منها",
            en: "Standard ECMA-262 error classes and when to use each",
          },
          headers: {
            ar: ["الصنف", "متى يطلقه المحرك أو يُنصح باستخدامه", "مثال نموذجي"],
            en: ["Class", "When thrown / recommended", "Typical example"],
          },
          rows: [
            {
              cellsAr: [
                "`Error`",
                "الفئة الأساسية للأخطاء العامة أو كأب لفئات الأخطاء المخصّصة.",
                '`new Error("فشل حفظ السجل")`',
              ],
              cellsEn: [
                "`Error`",
                "Base class for general failures and parent of custom domain errors.",
                '`new Error("Failed to save record")`',
              ],
            },
            {
              cellsAr: [
                "`TypeError`",
                "قيمة من نوع غير متوقّع (استدعاء غير دالة، قراءة خاصية من `null`).",
                "`null.name` أو تمرير رقم بدل مصفوفة",
              ],
              cellsEn: [
                "`TypeError`",
                "Value is not of the expected type (calling a non-function, reading off `null`).",
                "`null.name` or passing a number where an array is required",
              ],
            },
            {
              cellsAr: [
                "`RangeError`",
                "قيمة رقمية أو طول خارج النطاق المسموح.",
                "`new Array(-1)` أو `toFixed(200)` أو تكرار لا نهائي",
              ],
              cellsEn: [
                "`RangeError`",
                "Numeric value or length falls outside its allowed range.",
                "`new Array(-1)`, `toFixed(200)`, or stack overflow",
              ],
            },
            {
              cellsAr: [
                "`ReferenceError`",
                "الوصول إلى متغير غير مُعلَن أو قبل تهيئته في TDZ.",
                "قراءة متغير `let` قبل سطر إعلانه",
              ],
              cellsEn: [
                "`ReferenceError`",
                "Referencing an undeclared binding or accessing a `let`/`const` inside TDZ.",
                "Reading a `let` variable before its declaration line",
              ],
            },
            {
              cellsAr: [
                "`SyntaxError`",
                "فشل تحليل نص شيفرة أو JSON غير صالح.",
                '`JSON.parse("{bad}")`',
              ],
              cellsEn: [
                "`SyntaxError`",
                "Invalid JavaScript syntax or malformed JSON payload.",
                '`JSON.parse("{bad}")`',
              ],
            },
            {
              cellsAr: [
                "`AggregateError`",
                "تجميع عدة أخطاء معًا (مثل فشل كل وعود `Promise.any`).",
                '`new AggregateError(errors, "فشلت كل المحاولات")`',
              ],
              cellsEn: [
                "`AggregateError`",
                "Wraps multiple errors together (e.g., when all promises in `Promise.any` reject).",
                '`new AggregateError(errors, "All attempts failed")`',
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "دلالات `try / catch / finally` وفخ `return` داخل `finally`",
          en: "`try / catch / finally` semantics and the `finally` return override trap",
        },
        paragraphs: {
          ar: [
            "يضمن المحرك تنفيذ كتلة **`finally`** دائمًا سواء نجح `try`، أو التقط `catch` خطأً، أو نُفّذ `return` أو `break` أو `continue` داخل أيٍّ منهما. لهذا السبب خُصّصت `finally` لتنظيف الموارد (إغلاق اتصال، تحرير قفل، إلغاء مؤقّت).",
            "لكن انتبه لقاعدة خادعة في المواصفة: إذا احتوت `finally` نفسها على `return` أو `throw`، فإن **نتيجتها تطغى وتُخفي تمامًا** أي `return` سابق أو أي خطأ غير مُلتقَط من `try`/`catch`! كما أن JavaScript منذ ES2019 تدعم **الربط الاختياري لـ`catch`** (`catch { ... }` بدون معامل) عندما لا تحتاج لكائن الخطأ.",
          ],
          en: [
            "The engine guarantees that **`finally`** executes whether `try` completes normally, `catch` handles an error, or control transfers out via `return`, `break`, or `continue`. That makes `finally` ideal for deterministic cleanup (releasing locks, closing handles, clearing timers).",
            "Beware one notorious ECMA-262 rule: if `finally` itself executes a `return` or `throw`, its abrupt completion **silently discards** any earlier `return` value or uncaught exception from `try`/`catch`! Also remember optional catch binding (`catch { ... }`, ES2019) when you intentionally do not inspect the thrown value.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function trickyFinally() {
  try {
    throw new Error("خطأ أصلي مهم!");
  } finally {
    // تحذير: return هنا يبتلع الخطأ تمامًا دون أن يشعر المستدعي!
    return "قيمة طاغية";
  }
}

console.log(trickyFinally()); // "قيمة طاغية" — الخطأ اختفى!

// النمط الصحيح: اترك finally للتنظيف فقط، وأعد رمي ما لا تعرف معالجته
function safeParseConfig(raw) {
  let state = "parsing";
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new TypeError("Configuration must be a plain JSON object.");
    }
    return data;
  } catch (err) {
    throw new Error("Invalid configuration payload", { cause: err });
  } finally {
    state = "done";
    console.log("cleanup state:", state);
  }
}`,
          expectedOutput: `قيمة طاغية`,
          explanation: {
            ar: "المثال الأول يوضح كيف يطغى `return` داخل `finally` على الاستثناء ويُخفيه. المثال الثاني يطبق النمط الاحترافي: `finally` للتنظيف فقط، و`catch` يلف الخطأ مع `{ cause: err }` للحفاظ على السبب الأصلي.",
            en: "The first function demonstrates how returning inside `finally` swallows a thrown error. The second follows best practice: `finally` only cleans up, while `catch` rethrows a contextual error chained via `{ cause: err }`.",
          },
        },
      },
      {
        title: {
          ar: "الأخطاء المخصّصة وتسلسل `{ cause }` والتعامل الآمن مع الخطأ",
          en: "Custom `Error` subclasses, `{ cause }` chaining, and security hygiene",
        },
        paragraphs: {
          ar: [
            'في التطبيقات الحقيقية لا يكفي رمي `new Error("...")` عام، لأن طبقة الاستدعاء قد تحتاج للتمييز برمجيًا بين خطأ تحقق في الإدخال (تعرض رسالة لطيفة للمستخدم) وبين عطل تقني داخلي (تسجّله للمهندسين). الحل هو تعريف **أصناف أخطاء مخصّصة** ترث من `Error` وتضبط `this.name` وربما رمزًا ثابتًا مثل `this.code` وبيانات سياق آمنة.',
            "أضاف معيار **ES2022** خيار **`{ cause }`** كبرامتر ثانٍ لمنشئ `Error`، وهو يربط الخطأ عالي المستوى بالخطأ الأصلي منخفض المستوى في سلسلة قابلة للفحص آليًا، مما يحلّ مشكلة ضياع السبب الجذري عند إعادة التغليف بين طبقات التطبيق.",
          ],
          en: [
            "Production systems rarely rely on generic `Error` messages alone because callers must distinguish user-correctable validation failures from unexpected infrastructure bugs. Define **custom `Error` subclasses** extending `Error`, setting `this.name`, a stable machine-readable `code`, and passing `{ cause }` through `super(message, options)`.",
            "Introduced in **ES2022**, the **`{ cause }`** option preserves the root-cause error object across abstraction boundaries so you can present a clean domain error to callers while keeping full diagnostic fidelity for logs.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `class ValidationError extends Error {
  constructor(message, { field, code = "INVALID_INPUT", cause } = {}) {
    super(message, cause !== undefined ? { cause } : undefined);
    this.name = "ValidationError";
    this.field = field;
    this.code = code;
  }
}

function parsePort(input) {
  const num = Number(input);
  if (!Number.isInteger(num) || num < 1 || num > 65535) {
    throw new ValidationError("Port must be an integer between 1 and 65535", {
      field: "port",
      code: "PORT_OUT_OF_RANGE",
    });
  }
  return num;
}

try {
  parsePort("99999");
} catch (err) {
  if (err instanceof ValidationError) {
    console.log({ name: err.name, field: err.field, code: err.code });
  } else {
    throw err; // لا تبتلع أخطاء غير متوقّعة!
  }
}`,
          expectedOutput: `{ name: 'ValidationError', field: 'port', code: 'PORT_OUT_OF_RANGE' }`,
          explanation: {
            ar: "التحقق عبر `instanceof ValidationError` يسمح بمعالجة أخطاء الإدخال بدقة بينما يُعاد رمي أي خطأ برمجي غير متوقّع (`throw err`) بدل إخفائه.",
            en: "Checking `instanceof ValidationError` handles expected input errors explicitly while rethrowing unexpected bugs so they are never silently swallowed.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا تسرّب تتبّع المكدّس أو الأسرار في رسائل الخطأ",
            en: "Security callout: never leak stack traces or secrets in user-facing errors",
          },
          body: {
            ar: "تحتوي كائنات `stack` ورسائل الأخطاء الداخلية غالبًا على مسارات ملفات الخادم، أو أسماء جداول، أو مقتطفات من استعلامات أو مفاتيح. اعرض للمستخدم رسالة عامة آمنة، وسجّل التفاصيل الكاملة داخليًا فقط بعد تنقيح كلمات المرور والرموز السرية (tokens).",
            en: "Stack traces and raw internal errors often expose server file paths, database schema names, or sensitive tokens. Return safe, generic messages to end users and log full diagnostics server-side only after redacting passwords, cookies, and tokens.",
          },
        },
      },
      {
        title: {
          ar: "أدوات التنقيح المنهجي وقراءة تتبّع المكدّس",
          en: "Systematic debugging tools and reading stack traces",
        },
        paragraphs: {
          ar: [
            "التنقيح المحترف يعتمد على **فرضيات قابلة للاختبار** لا التخمين العشوائي. ابدأ بقراءة `stack` من السطر الأول (مكان الرمي الفعلي) نزولًا عبر سلسلة المستدعين، وميّز بين إطارات شيفرتك وإطارات المكتبات الخارجية.",
            "يوفّر كائن `console` أدوات أبلغ من `console.log` العادي: **`console.assert(cond, msg)`** يتحقق من الثوابت أثناء التشغيل دون تعطيلها، و**`console.table(rows)`** يعرض المصفوفات والكائنات بوضوح، و**`console.group` / `console.groupEnd`** ينظّمان السجلات المتداخلة. ومع ذلك، تبقى نقاط التوقّف (`debugger` أو breakpoints في DevTools) الأداة الأقوى لفحص حالة الذاكرة خطوة بخطوة.",
          ],
          en: [
            "Professional debugging is hypothesis-driven, not trial-and-error. Read a `stack` trace from the top frame (where the error was thrown) downward through its callers, distinguishing your application frames from library frames.",
            "Beyond `console.log`, use **`console.assert(cond, msg)`** for invariant checks, **`console.table(rows)`** for tabular data, and **`console.group` / `console.groupEnd`** to structure nested traces. For complex state bugs, breakpoints (`debugger` / DevTools) let you step through frames and inspect live bindings directly.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ابتلاع الأخطاء في كتلة `catch` فارغة",
          en: "Swallowing errors with an empty `catch` block",
        },
        body: {
          ar: "كتابة `catch (e) {}` تخفي العطل وتحوّله لاحقًا إلى سلوك غريب يصعب تتبّعه بأضعاف. إمّا أن تعالج الخطأ فعلًا بمنطق واضح، أو تسجّله/تعيد رميه.",
          en: "Writing `catch (e) {}` hides bugs and turns them into silent data corruption later. Either handle the specific error meaningfully or log and rethrow it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `try/catch` كبديل عن شروط التحقق العادية",
          en: "Using `try/catch` for routine control flow",
        },
        body: {
          ar: "لا تعتمد على رمي الأخطاء لتفريع المسار الطبيعي (مثل التحقق من وجود خاصية). استخدم شروط `if` و`?.` و`??` أولًا، واجعل الاستثناءات للحالات الاستثنائية فعلًا.",
          en: "Do not throw exceptions for ordinary branching (such as checking whether a property exists). Prefer `if`, `?.`, and `??` for normal flow and reserve exceptions for truly exceptional failures.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: دالة `parseJsonSafe` مع خطأ مخصّص و`cause`",
          en: "Hands-on exercise: `parseJsonSafe` with custom error and `{ cause }`",
        },
        prompt: {
          ar: "أنشئ فئة `ConfigError` ترث من `Error` وتقبل `{ cause }`. اكتب دالة `parseJsonSafe(raw)` تتحقق أن `raw` نص غير فارغ، ثم تحلّله بـ`JSON.parse` وترمي `ConfigError` عند الفشل مع الاحتفاظ بالخطأ الأصلي في `cause`.",
          en: "Create a `ConfigError` subclass extending `Error` that accepts `{ cause }`. Write `parseJsonSafe(raw)` that verifies `raw` is a non-empty string, parses it via `JSON.parse`, and throws `ConfigError` on failure while preserving the original error in `cause`.",
        },
        requirements: {
          ar: [
            'ضبط `this.name = "ConfigError"` وتمرير `{ cause }` إلى `super()`.',
            "رفض القيم غير النصية والنصوص الفارغة بخطأ واضح قبل استدعاء `JSON.parse`.",
            "التحقق من النتيجة باستخدام `err instanceof ConfigError` و`err.cause instanceof SyntaxError`.",
          ],
          en: [
            'Set `this.name = "ConfigError"` and pass `{ cause }` to `super()`.',
            "Reject non-strings and blank strings before calling `JSON.parse`.",
            "Verify both `err instanceof ConfigError` and `err.cause instanceof SyntaxError`.",
          ],
        },
        hint: {
          ar: 'تحقق بـ`typeof raw !== "string" || raw.trim() === ""` أولًا، ثم ضع `JSON.parse(raw)` داخل `try/catch`.',
          en: 'Check `typeof raw !== "string" || raw.trim() === ""` first, then wrap `JSON.parse(raw)` in `try/catch`.',
        },
        solution: {
          language: "JavaScript",
          code: `class ConfigError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = "ConfigError";
  }
}

function parseJsonSafe(raw) {
  if (typeof raw !== "string" || raw.trim() === "") {
    throw new ConfigError("Input must be a non-empty JSON string.");
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new ConfigError("Malformed JSON input.", { cause: err });
  }
}

try {
  parseJsonSafe("{broken");
} catch (err) {
  console.log(err.name, "| cause:", err.cause?.name);
}`,
          explanation: {
            ar: "يحفظ `{ cause: err }` كائن `SyntaxError` الأصلي داخل `ConfigError` دون فقدان السياق التشخيصي.",
            en: "`{ cause: err }` keeps the original `SyntaxError` attached to `ConfigError` for complete diagnostics.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ارمِ دائمًا كائنات `Error` (أو أصنافًا فرعية منها) للحفاظ على `name` و`message` و`stack`.",
      "اجعل `finally` للتنظيف فقط، وتجنّب `return` أو `throw` بداخلها حتى لا تطغى على نتيجة `try`/`catch`.",
      "استخدم `{ cause }` (ES2022) لربط الأخطاء عالية المستوى بأسبابها الجذرية.",
      "لا تبتلع الأخطاء بصمت، ولا تسرّب `stack` أو أسرارًا للمستخدم النهائي.",
    ],
    takeawaysEn: [
      "Always throw `Error` instances (or subclasses) so `name`, `message`, and `stack` are preserved.",
      "Keep `finally` strictly for cleanup—never `return` or `throw` inside it lest you overwrite `try`/`catch` outcomes.",
      "Use ES2022 `{ cause }` to chain high-level domain errors to their root causes.",
      "Never swallow errors silently, and never expose stack traces or secrets to end users.",
    ],
    glossary: [
      {
        term: "Stack unwinding",
        definition: {
          ar: "عملية رجوع المحرك عبر إطارات مكدّس الاستدعاء بحثًا عن أقرب `catch` بعد رمي استثناء.",
          en: "The process of walking backward through active call stack frames to find a matching `catch` after an exception is thrown.",
        },
      },
      {
        term: "Error.cause",
        definition: {
          ar: "خاصية قياسية (ES2022) تحفظ الخطأ الأصلي الذي تسبّب في إطلاق الخطأ الحالي عبر طبقات الشيفرة.",
          en: "A standard ES2022 property holding the underlying error that triggered a higher-level error.",
        },
      },
    ],
    code: `class ValidationError extends Error {
  constructor(message, { field, cause } = {}) {
    super(message, cause !== undefined ? { cause } : undefined);
    this.name = "ValidationError";
    this.field = field;
  }
}

function parseScore(raw) {
  if (raw === null || raw === undefined || raw === "") {
    throw new ValidationError("Score is required", { field: "score" });
  }
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0 || value > 100) {
    throw new ValidationError("Score must be between 0 and 100", {
      field: "score",
    });
  }
  return value;
}

const inputs = ["95", "105", "", "abc", "72.5"];
for (const item of inputs) {
  try {
    console.log("OK:", item, "->", parseScore(item));
  } catch (err) {
    if (err instanceof ValidationError) {
      console.log("ERR:", item, "->", err.name, err.field, err.message);
    } else {
      throw err;
    }
  }
}`,
    quiz: [
      {
        questionAr:
          "ماذا يحدث إذا رمى `try` خطأً ونفّذت `finally` التعليمة `return 42;` بدون وجود `catch`؟",
        questionEn:
          "What happens if `try` throws an error and `finally` executes `return 42;` with no `catch`?",
        optionsAr: [
          "ينطلق الخطأ ويتجاهل المتصفح `return 42`",
          "يتعطل البرنامج بـ`SyntaxError`",
          "تعود الدالة بالقيمة `42` ويُبتلع الخطأ بصمت",
          "تعود الدالة بالقيمة `undefined`",
        ],
        optionsEn: [
          "The error propagates and `return 42` is ignored",
          "A `SyntaxError` is raised at parse time",
          "The function returns `42` and silently discards the error",
          "The function returns `undefined`",
        ],
        answer: 2,
        explanationAr:
          "في مواصفة ECMA-262 تطغى نتيجة `return` أو `throw` داخل `finally` على أي استكمال مفاجئ سابق من `try` أو `catch`.",
        explanationEn:
          "Per ECMA-262, an abrupt completion (`return` or `throw`) inside `finally` overrides any earlier exception or return value from `try`/`catch`.",
      },
      {
        questionAr: 'أي صنف خطأ يطلقه `JSON.parse("{bad")`؟',
        questionEn: 'Which error class does `JSON.parse("{bad")` throw?',
        optionsAr: ["TypeError", "SyntaxError", "RangeError", "ReferenceError"],
        optionsEn: ["TypeError", "SyntaxError", "RangeError", "ReferenceError"],
        answer: 1,
        explanationAr:
          "يُطلق `JSON.parse` الصنف `SyntaxError` عند فشل تحليل نص JSON غير صالح نحويًا.",
        explanationEn:
          "`JSON.parse` throws a `SyntaxError` when given malformed JSON text.",
      },
      {
        questionAr:
          "ما الغرض الأساسي من خيار `{ cause }` عند إنشاء `new Error(msg, { cause })`؟",
        questionEn:
          "What is the primary purpose of `{ cause }` in `new Error(msg, { cause })`?",
        optionsAr: [
          "منع ظهور `stack` في وحدة التحكم",
          "تحويل الخطأ إلى تحذير غير موقِف",
          "تكرار تنفيذ الدالة تلقائيًا",
          "ربط الخطأ الجديد بالخطأ الأصلي للحفاظ على السبب الجذري",
        ],
        optionsEn: [
          "To hide the `stack` trace from dev tools",
          "To downgrade the exception into a warning",
          "To retry the failing function automatically",
          "To chain the new error to the underlying root-cause error",
        ],
        answer: 3,
        explanationAr:
          "خيار `{ cause }` (ES2022) يحفظ الخطأ منخفض المستوى عند إعادة تغليفه برسالة عالية المستوى.",
        explanationEn:
          "ES2022 `{ cause }` preserves the original lower-level error when wrapping it in a higher-level domain error.",
      },
      {
        questionAr: 'لماذا يُفضَّل رمي كائن `Error` بدل رمي نص `throw "error"`؟',
        questionEn:
          'Why should you throw an `Error` instance instead of a raw string like `throw "error"`?',
        optionsAr: [
          "لأن كائن `Error` يحفظ `name` و`message` و`stack` trace للتنقيح",
          "لأن JavaScript تمنع رمي النصوص منذ ES6",
          "لأن النصوص لا تعمل مع `finally`",
          "لأن `Error` أسرع دائمًا من `return`",
        ],
        optionsEn: [
          "Because `Error` captures `name`, `message`, and a `stack` trace for debugging",
          "Because JavaScript forbade throwing strings in ES6",
          "Because strings cannot trigger `finally` blocks",
          "Because `Error` is always faster than returning values",
        ],
        answer: 0,
        explanationAr:
          "لا يلتقط النص العادي تتبّع المكدّس (`stack`)، ما يصعّب تتبّع مصدر العطل في التطبيقات الحقيقية.",
        explanationEn:
          "Raw strings do not capture a `stack` trace, making it far harder to pinpoint where a failure originated.",
      },
    ],
  },
  {
    slug: "js-unit-2-project",
    titleAr: "مشروع الوحدة 2: محرّك سجل الدرجات والتحليلات",
    titleEn: "Unit 2 Project: Student gradebook and analytics engine",
    summaryAr:
      "مشروع ختامي تفاعلي يدمج كل مفاهيم الوحدة الثانية في برنامج Console متكامل: `Map` و`Set` للتخزين الآمن، أنابيب `map`/`filter`/`reduce`، تفكيك الكائنات، مولّد (`generator`) لبث المتفوقين، لقطات غير قابلة للتغيير عبر `structuredClone`، فئة خطأ مخصّصة مع `{ cause }`، واختبارات `console.assert`.",
    summaryEn:
      "A runnable capstone console program uniting Unit 2 concepts: prototype-safe `Map`/`Set` storage, `map`/`filter`/`reduce` pipelines, destructuring, a generator streaming top performers, immutable snapshots via `structuredClone`, a custom error with `{ cause }`, and a `console.assert` test suite.",
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Indexed_collections",
    prerequisitesAr: [
      "إتمام دروس الوحدة الثانية: المصفوفات والدوال الوظيفية والكائنات و`Map`/`Set` والمولّدات وعدم القابلية للتغيير ومعالجة الأخطاء.",
    ],
    prerequisitesEn: [
      "Completion of Unit 2 lessons: arrays, functional methods, objects, `Map`/`Set`, iterators/generators, immutability, and error handling.",
    ],
    objectivesAr: [
      "اختيار البنية البيانية الأنسب لكل متطلب (`Map` للبحث بالمعرّف، `Set` لمنع التكرار، مصفوفة للتحليلات).",
      "بناء أنابيب بيانات نقية (`map`/`filter`/`reduce`/`toSorted`) دون تعديل الحالة الأصلية.",
      "تنفيذ بروتوكول التكرار بمولّد (`function*`) لإنتاج نتائج كسولة (lazy) حسب الطلب.",
      "حماية حدود النظام بتحقق دفاعي وأخطاء مخصّصة مع إثبات الصحة عبر اختبارات `console.assert`.",
    ],
    objectivesEn: [
      "Select the right data structure for each requirement (`Map` for ID lookup, `Set` for deduplication, arrays for analytics).",
      "Compose pure transformation pipelines (`map`/`filter`/`reduce`/`toSorted`) without mutating source state.",
      "Implement lazy reporting via a generator (`function*`) yielding ranked records on demand.",
      "Protect module boundaries with defensive validation, custom errors, and automated `console.assert` checks.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "معمارية المحرّك وتوزيع المسؤوليات",
          en: "Architecture and separation of concerns",
        },
        paragraphs: {
          ar: [
            "بدل تكديس كل البيانات في مصفوفة واحدة متشابكة، يقسّم محرّك **سجل الدرجات** الحالة داخليًا إلى بنيتين واضحتين: **`Map<string, Student>`** للوصول بزمن `O(1)` عبر معرّف الطالب دون مخاطر تلوّث النموذج الأولي (Prototype Pollution)، و**`Set<string>`** داخل كل سجل لتخزين المواد المسجّلة بلا تكرار.",
            "كل عملية قراءة أو تصدير تعتمد على **لقطة غير قابلة للتغيير** عبر **`structuredClone()`** (أو نسخ سطحي محكوم)، بينما تتولّى دالة مولّدة (`function* topStudents`) بثّ الطلاب مرتّبين تنازليًا دون فرض إنشاء مصفوفة كاملة إن لم يحتج المستدعي إلا لأفضل طالبَين مثلًا.",
          ],
          en: [
            "Rather than dumping everything into one tangled array, the **gradebook engine** separates internal state into a **`Map<string, Student>`** for `O(1)` prototype-safe ID lookup and a per-student **`Set<string>`** for duplicate-free course enrollments.",
            "Read/snapshot APIs return **`structuredClone()`** copies so callers cannot accidentally mutate internal state, while a generator (**`function* topStudents`**) lazily yields ranked students one by one so callers can take only the top `k` results.",
          ],
        },
        table: {
          title: {
            ar: "معيار تقييم المشروع (Rubric) وربطه بدروس الوحدة",
            en: "Project rubric mapped to Unit 2 concepts",
          },
          headers: {
            ar: ["المعيار", "المفهوم المطبّق", "دليل الإتقان"],
            en: ["Criterion", "Unit 2 concept", "Evidence of mastery"],
          },
          rows: [
            {
              cellsAr: [
                "تخزين آمن وسريع",
                "`Map` و`Set`",
                "البحث بمعرّف الطالب عبر `Map` ومنع تكرار المساقات عبر `Set`",
              ],
              cellsEn: [
                "Safe, fast storage",
                "`Map` & `Set`",
                "`O(1)` ID lookup via `Map`, unique course enrollments via `Set`",
              ],
            },
            {
              cellsAr: [
                "التحليلات الوظيفية",
                "`map`/`filter`/`reduce`",
                "حساب المتوسطات والتصنيف والتجميع حسب المستوى بدون طفرات",
              ],
              cellsEn: [
                "Functional analytics",
                "`map`/`filter`/`reduce`",
                "Pure averages, filtering, and grouping by tier with zero mutations",
              ],
            },
            {
              cellsAr: [
                "البث الكسول",
                "`function*` (Generator)",
                "إنتاج الطلاب المتفوقين عند الطلب بـ`yield` مع إمكانية التوقف المبكر",
              ],
              cellsEn: [
                "Lazy streaming",
                "`function*` (Generator)",
                "Yielding ranked students on demand so callers can stop early",
              ],
            },
            {
              cellsAr: [
                "الحماية والاختبار",
                "`structuredClone` و`Error` و`console.assert`",
                "منع تسريب المراجع الداخلية ورفض الدرجات غير الصالحة بخطأ مخصّص",
              ],
              cellsEn: [
                "Safety & testing",
                "`structuredClone`, `Error`, `console.assert`",
                "Immutable snapshots, custom validation errors, and passing assertions",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تحديات توسعة اختيارية بعد التشغيل",
          en: "Optional extension challenges",
        },
        paragraphs: {
          ar: [
            "بعد تشغيل البرنامج والتحقق من نجاح جميع اختبارات `console.assert`، جرّب توسيع المحرّك بأحد التحسينات التالية لتثبيت مهاراتك:",
            "1. أضف دالة `getCourseStats(course)` تحسب المتوسط وأعلى وأدنى درجة لمادة محدّدة باستخدام `reduce` في مرور واحد. 2. أضف سجل تدقيق (audit log) باستخدام `WeakMap` لا يسد الذاكرة إذا أُزيلت سجلات الطلاب. 3. أضف دالة `exportJson()` تتحقق من تحويل `Map`/`Set` إلى مصفوفات قياسية قبل `JSON.stringify`.",
          ],
          en: [
            "Once you run the program and confirm every `console.assert` passes, try extending the engine with one of these challenges:",
            "1. Add `getCourseStats(course)` computing mean, min, and max in a single `reduce` pass. 2. Attach non-leaking metadata via a `WeakMap` audit cache. 3. Add `exportJson()` cleanly converting `Map`/`Set` values into JSON-safe arrays.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `JSON.stringify` مباشرة على `Map` أو `Set`",
          en: "Calling `JSON.stringify` directly on a `Map` or `Set`",
        },
        body: {
          ar: "تتحوّل `Map` و`Set` في `JSON.stringify` إلى `{}` فارغ لأن بياناتهما لا تُخزَّن كخصائص عادية. حوّلهما أولًا بـ`Array.from(...)` أو `Object.fromEntries(...)` عند التصدير.",
          en: "`JSON.stringify` turns `Map` and `Set` into `{}` because their entries are not own enumerable properties. Convert them via `Array.from(...)` or `Object.fromEntries(...)` before serializing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "توسعة: إضافة تقرير توزيع التقديرات (`groupByTier`)",
          en: "Extension: add a grade-tier grouping report (`groupByTier`)",
        },
        prompt: {
          ar: "اكتب دالة `groupByTier(records)` تجمع أسماء الطلاب في ثلاث فئات: `excellent` (>= 90)، `good` (>= 75)، و`needsSupport` (< 75) باستخدام `reduce` دون تعديل المصفوفة الأصلية.",
          en: "Write `groupByTier(records)` grouping student names into `excellent` (>= 90), `good` (>= 75), and `needsSupport` (< 75) using `reduce` without mutating the input array.",
        },
        hint: {
          ar: "ابدأ الكائن المجمِّع بالقيم `{ excellent: [], good: [], needsSupport: [] }` وأرجعه في نهاية كل خطوة.",
          en: "Seed the accumulator with `{ excellent: [], good: [], needsSupport: [] }` and return it on every step.",
        },
        solution: {
          language: "JavaScript",
          code: `function groupByTier(records) {
  return records.reduce(
    (acc, { name, average }) => {
      if (average >= 90) acc.excellent.push(name);
      else if (average >= 75) acc.good.push(name);
      else acc.needsSupport.push(name);
      return acc;
    },
    { excellent: [], good: [], needsSupport: [] },
  );
}`,
          explanation: {
            ar: "يستخدم التفكيك `{ name, average }` ويمرّ على البيانات مرة واحدة (`O(n)`) دون تعديل المصفوفة المدخلة.",
            en: "Uses destructuring `{ name, average }` in a single `O(n)` pass without mutating the source array.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختيار البنية البيانية الصحيحة (`Map`/`Set` مقابل `Object`/`Array`) يجعل الكود أبسط وأسرع وأكثر أمانًا.",
      "الجمع بين `structuredClone` والدوال الوظيفية النقية يمنع أعطال تعديل الحالة غير المقصودة.",
      "المولّدات (`function*`) تتيح معالجة القوائم المرتّبة بكفاءة عبر الإنتاج الكسول (`yield`).",
    ],
    takeawaysEn: [
      "Choosing the right structure (`Map`/`Set` vs `Object`/`Array`) yields simpler, faster, safer code.",
      "Combining `structuredClone` with pure functional pipelines prevents accidental shared-state mutations.",
      "Generators (`function*`) enable efficient lazy consumption of ranked datasets via `yield`.",
    ],
    glossary: [
      {
        term: "Snapshot",
        definition: {
          ar: "نسخة مستقلة تمامًا من الحالة تُعاد للمستدعي لمنع التعديل غير المصرّح به على البيانات الداخلية.",
          en: "An isolated copy of internal state returned to callers so external code cannot mutate internal structures.",
        },
      },
    ],
    code: `class GradebookError extends Error {
  constructor(message, { code = "GRADEBOOK_ERROR", cause } = {}) {
    super(message, cause !== undefined ? { cause } : undefined);
    this.name = "GradebookError";
    this.code = code;
  }
}

function createGradebook() {
  const students = new Map();

  function addStudent(id, name) {
    if (typeof id !== "string" || !id.trim()) {
      throw new GradebookError("Student id must be a non-empty string", {
        code: "INVALID_ID",
      });
    }
    if (students.has(id)) {
      throw new GradebookError(\`Duplicate student id: \${id}\`, {
        code: "DUPLICATE_ID",
      });
    }
    students.set(id, {
      id,
      name: String(name).trim(),
      courses: new Set(),
      scores: [],
    });
  }

  function recordScore(id, course, score) {
    const student = students.get(id);
    if (!student) {
      throw new GradebookError(\`Unknown student: \${id}\`, {
        code: "NOT_FOUND",
      });
    }
    const numeric = Number(score);
    if (!Number.isFinite(numeric) || numeric < 0 || numeric > 100) {
      throw new GradebookError("Score must be a finite number in [0, 100]", {
        code: "INVALID_SCORE",
      });
    }
    student.courses.add(course);
    student.scores.push({ course, score: numeric });
  }

  function computeAverage(scores) {
    if (scores.length === 0) return 0;
    const total = scores.reduce((sum, entry) => sum + entry.score, 0);
    return Number((total / scores.length).toFixed(2));
  }

  function snapshot() {
    const list = Array.from(students.values(), ({ id, name, courses, scores }) => ({
      id,
      name,
      courses: Array.from(courses),
      scores: structuredClone(scores),
      average: computeAverage(scores),
    }));
    return list;
  }

  function* topStudents(minAverage = 0) {
    const ranked = snapshot()
      .filter((s) => s.average >= minAverage)
      .sort((a, b) => b.average - a.average);
    for (const student of ranked) {
      yield student;
    }
  }

  function groupByTier() {
    return snapshot().reduce(
      (acc, { name, average }) => {
        if (average >= 90) acc.excellent.push(name);
        else if (average >= 75) acc.good.push(name);
        else acc.needsSupport.push(name);
        return acc;
      },
      { excellent: [], good: [], needsSupport: [] },
    );
  }

  return { addStudent, recordScore, snapshot, topStudents, groupByTier };
}

const book = createGradebook();
book.addStudent("s-1", "أمينة");
book.addStudent("s-2", "كريم");
book.addStudent("s-3", "ليلى");

book.recordScore("s-1", "JS", 94);
book.recordScore("s-1", "CSS", 96);
book.recordScore("s-2", "JS", 82);
book.recordScore("s-2", "HTML", 78);
book.recordScore("s-3", "JS", 68);

// التحقق من عدم إمكانية إفساد الحالة الداخلية عبر اللقطة
const snap = book.snapshot();
snap[0].scores[0].score = 0;
console.assert(
  book.snapshot()[0].average === 95,
  "Snapshot mutation must not affect internal state!",
);

// التحقق من المولّد (Generator) لبث المتفوقين
const top = [];
for (const student of book.topStudents(80)) {
  top.push(\`\${student.name}: \${student.average}\`);
}
console.assert(top.length === 2, "Expected 2 students with avg >= 80");
console.log("Top students (>=80):", top);
console.log("Tiers:", book.groupByTier());

// التحقق من الخطأ المخصّص
let caughtCode = "";
try {
  book.recordScore("s-1", "JS", 150);
} catch (err) {
  caughtCode = err.code;
}
console.assert(caughtCode === "INVALID_SCORE", "Expected INVALID_SCORE error");
console.log("All assertions passed!");`,
    quiz: [
      {
        questionAr:
          "لماذا استُخدم `Map` بدل كائن عادي `{}` لتخزين سجلات الطلاب بمعرّفاتهم؟",
        questionEn:
          "Why does the gradebook use a `Map` instead of a plain `{}` to store students by ID?",
        optionsAr: [
          "لأن `Map` تدعم أي مفتاح، وتحافظ على الترتيب، وتتجنّب تصادم مفاتيح النموذج الأولي",
          "لأن الكائنات لا تدعم القيم الرقمية",
          "لأن `Map` تُحوَّل تلقائيًا إلى JSON",
          "لأن `Object` لا يعمل داخل الدوال المغلقة",
        ],
        optionsEn: [
          "`Map` supports arbitrary keys, preserves insertion order, and avoids prototype collisions",
          "Plain objects cannot store numeric values",
          "`Map` automatically serializes to JSON",
          "Objects do not work inside closures",
        ],
        answer: 0,
        explanationAr:
          "تحمي `Map` من تصادم أسماء مثل `toString` أو `__proto__` وتوفّر `size` و`has`/`get` بوضوح.",
        explanationEn:
          "`Map` prevents collisions with prototype keys like `toString` or `__proto__` and provides clean `size`/`has`/`get` APIs.",
      },
      {
        questionAr:
          "ما فائدة استخدام `structuredClone(scores)` داخل `snapshot()`؟",
        questionEn:
          "What is the benefit of calling `structuredClone(scores)` inside `snapshot()`?",
        optionsAr: [
          "ضغط حجم المصفوفة في الذاكرة",
          "منع المستدعي من تعديل المصفوفات والكائنات الداخلية عبر المراجع المشتركة",
          "ترتيب الدرجات تنازليًا تلقائيًا",
          "تحويل الأرقام إلى نصوص",
        ],
        optionsEn: [
          "Compressing the array footprint in memory",
          "Preventing callers from mutating internal nested objects via shared references",
          "Automatically sorting scores descending",
          "Converting numbers into strings",
        ],
        answer: 1,
        explanationAr:
          "النسخ العميق يفصل المراجع الداخلية عن النسخة المُعادة حتى لا يفسد كود خارجي حالة السجل.",
        explanationEn:
          "Deep cloning severs shared references so external mutations cannot corrupt the gradebook's internal state.",
      },
      {
        questionAr: 'ماذا يفعل `JSON.stringify(new Set(["JS", "CSS"]))`؟',
        questionEn:
          'What does `JSON.stringify(new Set(["JS", "CSS"]))` return?',
        optionsAr: [
          '`["JS","CSS"]`',
          "`null`",
          '`"{}"` (كائن فارغ)',
          "يرمي `TypeError`",
        ],
        optionsEn: [
          '`["JS","CSS"]`',
          "`null`",
          '`"{}"` (an empty object)',
          "Throws a `TypeError`",
        ],
        answer: 2,
        explanationAr:
          "لا يقرأ `JSON.stringify` عناصر `Set` أو `Map` الداخلية، فيرجع `{}` ما لم تُحوَّل إلى مصفوفة أولًا.",
        explanationEn:
          "`JSON.stringify` ignores internal `Set`/`Map` slots and outputs `{}`, so you must convert them to arrays first.",
      },
      {
        questionAr:
          "ما الميزة الرئيسية لجعل `topStudents` دالة مولّدة (`function*`) بدل إرجاع مصفوفة مباشرة؟",
        questionEn:
          "What is the key advantage of implementing `topStudents` as a generator (`function*`)?",
        optionsAr: [
          "تعمل بشكل غير متزامن عبر الشبكة تلقائيًا",
          "تُخفي الأخطاء تلقائيًا دون `try/catch`",
          "تُسرّع `Array.prototype.sort` إلى `O(1)`",
          "تدعم الاستهلاك الكسول عند الطلب مع إمكانية التوقّف المبكر",
        ],
        optionsEn: [
          "It automatically fetches data asynchronously",
          "It suppresses thrown errors without `try/catch`",
          "It speeds up `Array.prototype.sort` to `O(1)`",
          "It enables lazy, on-demand iteration with early stopping",
        ],
        answer: 3,
        explanationAr:
          "تسمح المولّدات للمستدعي بأخذ أول عنصرين فقط أو التوقّف مبكرًا عبر `break` دون معالجة بقية التسلسل.",
        explanationEn:
          "Generators let callers consume items one at a time and exit early with `break` without iterating the entire sequence.",
      },
    ],
  },
];
