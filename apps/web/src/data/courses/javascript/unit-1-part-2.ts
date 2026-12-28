import type { CourseLesson } from "@/data/course-types";

export const jsUnit1Part2: CourseLesson[] = [
  {
    slug: "functions",
    titleAr:
      "الدوال في JavaScript: التصريح والتعبير والسهم، والمعاملات، والاستدعاء الذاتي",
    titleEn:
      "Functions in JavaScript: declarations, expressions, arrows, parameters, and recursion",
    summaryAr:
      "الدالة كائن من الدرجة الأولى: الفرق بين `function declaration` و`function expression` و`arrow function`، المعاملات الافتراضية و`rest` و`spread`، الدوال النقية، مكدس الاستدعاءات (`call stack`) وتجاوزه في الاستدعاء الذاتي، و`IIFE` والدوال الراجعة `callbacks`.",
    summaryEn:
      "Functions as first-class objects: declarations vs. expressions vs. arrows, default/rest parameters and spread, pure functions, the call stack and stack overflow in recursion, IIFEs, and callbacks.",
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions",
    prerequisitesAr: [
      "المتغيرات وأنواع البيانات الأولية والمراجع (`object`) والعوامل والتحكم في التدفق في JavaScript.",
    ],
    prerequisitesEn: [
      "Variables, primitive vs. reference types, operators, and control flow in JavaScript.",
    ],
    objectivesAr: [
      "التمييز بين التصريح والتعبير والدالة السهمية من حيث الرفع (`hoisting`) والاسم وإمكانية الاستدعاء قبل التعريف.",
      "استخدام المعاملات الافتراضية و`rest` و`spread` بشكل صحيح وفهم أن الوسائط تُمرَّر بالقيمة (وأن المرجع نفسه هو القيمة).",
      "تتبع مكدس الاستدعاءات أثناء الاستدعاء الذاتي وتفسير `RangeError: Maximum call stack size exceeded`.",
      "كتابة دوال نقية و`IIFE` ودوال راجعة (`callbacks`) تُعامِل الدوال كقيم.",
    ],
    objectivesEn: [
      "Distinguish declarations, expressions, and arrow functions in terms of hoisting, naming, and callability before definition.",
      "Use default parameters, rest, and spread correctly, and understand that arguments are passed by value (where the value of an object is its reference).",
      "Trace the call stack during recursion and explain `RangeError: Maximum call stack size exceeded`.",
      "Write pure functions, IIFEs, and callbacks that treat functions as ordinary values.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ثلاث طرق لتعريف الدالة والفرق بينها في الرفع",
          en: "Three ways to define a function and how hoisting differs",
        },
        paragraphs: {
          ar: [
            "في ECMA-262 كل دالة هي **كائن دالة (`Function Object`)** يملك الفتحة الداخلية `[[Call]]`، وبعض الدوال تملك أيضًا `[[Construct]]`. أما **`function declaration`** مثل `function add(a, b) {}` فتُنشأ أثناء مرحلة *إنشاء سجل البيئة* قبل تنفيذ أي سطر، فيربط المحرّك اسم `add` بالكائن الجاهز في أعلى النطاق؛ ولهذا يمكن استدعاؤها قبل موضع كتابتها.",
            "أما **`function expression`** مثل `const add = function (a, b) {}` فهي تعبير يُقيَّم وقت التنفيذ ثم تُسند نتيجته إلى متغير؛ والمتغير نفسه يخضع لقواعد `let`/`const` أي المنطقة الميتة الزمنية (`TDZ`) قبل سطر التصريح. و**الدالة السهمية** `(a, b) => a + b` صيغة مختصرة لتعبير دالة لكنها بلا `this` و`arguments` و`prototype` خاصة بها ولا يمكن استخدامها مع `new`، وسنفصل ذلك في درس `this`.",
          ],
          en: [
            "In ECMA-262 every function is a **function object** with the internal slot `[[Call]]`; some also have `[[Construct]]`. A **function declaration** such as `function add(a, b) {}` is instantiated during *environment record creation*, before any line runs, so the name `add` is already bound to a ready function object at the top of its scope. That is why you can call it before its textual position.",
            "A **function expression** like `const add = function (a, b) {}` is evaluated at run time and its result is assigned to a variable; that variable follows `let`/`const` rules, so touching it earlier hits the Temporal Dead Zone (`TDZ`). An **arrow function** `(a, b) => a + b` is a compact function expression that has no own `this`, `arguments`, or `prototype`, and cannot be used with `new`; the `this` details come in the next lessons.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `console.log(declared(2, 3)); // 5 - hoisted with its body

function declared(a, b) {
  return a + b;
}

try {
  console.log(expr(2, 3));
} catch (e) {
  console.log(e.name); // ReferenceError (TDZ)
}

const expr = function (a, b) {
  return a + b;
};
const arrow = (a, b) => a + b;

console.log(declared.name, expr.name, arrow.name); // declared expr arrow`,
          explanation: {
            ar: "الدالة المصرّحة تعمل قبل تعريفها، بينما التعبير يسقط في `TDZ`. لاحظ أن المحرّك يستنتج الخاصية `name` للتعبير المجهول من اسم المتغير الذي أُسند إليه.",
            en: "The declaration works before its definition while the expression falls into the `TDZ`. Note that the engine infers `name` for an anonymous expression from the variable it is assigned to.",
          },
          expectedOutput: "5\nReferenceError\ndeclared expr arrow",
        },
        table: {
          title: {
            ar: "مقارنة أنماط تعريف الدالة",
            en: "Comparison of function definition forms",
          },
          headers: {
            ar: ["الميزة", "Declaration", "Expression", "Arrow"],
            en: ["Feature", "Declaration", "Expression", "Arrow"],
          },
          rows: [
            {
              cellsAr: [
                "الرفع",
                "كاملة مع الجسم",
                "المتغير فقط (`TDZ`/`undefined`)",
                "المتغير فقط",
              ],
              cellsEn: [
                "Hoisting",
                "Fully with body",
                "Variable only (`TDZ`/`undefined`)",
                "Variable only",
              ],
            },
            {
              cellsAr: ["`this` خاص بها", "نعم", "نعم", "لا (لغوي)"],
              cellsEn: ["Own `this`", "Yes", "Yes", "No (lexical)"],
            },
            {
              cellsAr: ["تعمل مع `new`", "نعم", "نعم", "لا"],
              cellsEn: ["Usable with `new`", "Yes", "Yes", "No"],
            },
            {
              cellsAr: ["كائن `arguments`", "نعم", "نعم", "لا"],
              cellsEn: ["`arguments` object", "Yes", "Yes", "No"],
            },
          ],
        },
      },
      {
        title: {
          ar: "الدوال من الدرجة الأولى والدوال الراجعة والـ IIFE",
          en: "First-class functions, callbacks, and IIFEs",
        },
        paragraphs: {
          ar: [
            "تُوصف الدالة بأنها **من الدرجة الأولى (`first-class`)** لأنها قيمة كأي قيمة: تُخزَّن في متغير أو مصفوفة أو خاصية كائن، وتُمرَّر وسيطًا، وتُعاد من دالة أخرى. هذا هو أساس **الدوال عالية الرتبة (`higher-order functions`)** مثل `map` و`filter` و`reduce`. والدالة التي تُمرَّر لتُستدعى لاحقًا تسمى **دالة راجعة (`callback`)**، وهي حجر الأساس لمعالجة الأحداث والعمليات غير المتزامنة.",
            "**`IIFE`** (تعبير دالة يُستدعى فورًا) هو `(function () { ... })()`: الأقواس تحوّل الكلمة `function` من تصريح إلى تعبير ثم يُنفَّذ فورًا، فتنشأ بيئة جديدة خاصة بمتغيراتها لا تلوّث النطاق الخارجي. كانت ضرورية قبل ES2015 لعزل المتغيرات، واليوم تحل الوحدات (`modules`) وكتل `let`/`const` معظم الحاجة لكنها تبقى مفيدة مثلًا مع `async` سريع في أعلى الملف.",
          ],
          en: [
            "A function is **first-class** because it is a value like any other: store it in a variable, array, or object property, pass it as an argument, or return it from another function. This underpins **higher-order functions** such as `map`, `filter`, and `reduce`. A function passed in to be invoked later is a **callback**, the building block of event handling and asynchronous work.",
            "An **IIFE** (Immediately Invoked Function Expression) is `(function () { ... })()`: the parentheses turn `function` from a declaration into an expression, which is then called at once, creating a fresh environment whose variables do not pollute the outer scope. It was essential before ES2015 for isolation; modules and block-scoped `let`/`const` now cover most needs, but IIFEs remain handy, for example for a quick top-level `async` wrapper.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const double = (n) => n * 2;
const apply = (fn, list) => list.map(fn); // fn is a callback
console.log(apply(double, [1, 2, 3])); // [2, 4, 6]

const makeAdder = (x) => (y) => x + y; // returns a function
console.log(makeAdder(10)(5)); // 15

(function () {
  const secret = 42; // private to the IIFE
  console.log("inside", secret);
})();
console.log(typeof secret); // undefined`,
          explanation: {
            ar: "`apply` تستقبل دالة، و`makeAdder` تُرجع دالة، و`secret` لا يخرج من الـ`IIFE`.",
            en: "`apply` receives a function, `makeAdder` returns one, and `secret` never leaves the IIFE.",
          },
          expectedOutput: "[ 2, 4, 6 ]\n15\ninside 42\nundefined",
        },
        callout: {
          kind: "note",
          title: { ar: "الدالة كائن", en: "A function is an object" },
          body: {
            ar: "بما أن الدالة كائن فيمكن أن تحمل خصائص (`fn.count = 0`) وتملك `name` و`length` (عدد المعاملات قبل أول قيمة افتراضية).",
            en: "Because a function is an object it can carry properties (`fn.count = 0`) and has `name` and `length` (the number of parameters before the first default value).",
          },
        },
      },
      {
        title: {
          ar: "المعاملات والوسائط: الافتراضية و`rest` و`spread`",
          en: "Parameters and arguments: default, rest, and spread",
        },
        paragraphs: {
          ar: [
            "**المعامل (`parameter`)** هو الاسم في تعريف الدالة، و**الوسيط (`argument`)** هو القيمة الممرَّرة عند الاستدعاء. تمرّر JavaScript الوسائط **بالقيمة دائمًا**؛ لكن قيمة الكائن هي مرجع إليه، لذا تعديل خصائص كائن داخل الدالة يظهر خارجها بينما إعادة إسناد المعامل نفسه لا يؤثر. تُقيَّم **القيم الافتراضية** `function f(a, b = a * 2)` عند كل استدعاء ولا تُفعَّل إلا عندما تكون القيمة `undefined` (وليس `null`)، ويمكنها الإشارة إلى معاملات سابقة.",
            "**`rest`** `...args` يجمع الوسائط المتبقية في مصفوفة حقيقية (على خلاف `arguments` الشبيه بالمصفوفة) ويجب أن يكون آخر معامل. و**`spread`** `f(...list)` يفعل العكس: ينشر عناصر قابلة للتكرار (`iterable`) وسائط منفصلة، كما ينسخ سطحيًا في `[...a, ...b]` و`{...obj}`. الصيغتان تتشابهان في الشكل لكن موضعهما يحدد المعنى: في تعريف الدالة هو `rest`، وفي الاستدعاء أو القالب هو `spread`.",
          ],
          en: [
            "A **parameter** is the name in the function definition; an **argument** is the value supplied at the call. JavaScript always passes arguments **by value**, but an object's value is a reference to it, so mutating an object's properties inside a function is visible outside while reassigning the parameter itself is not. **Default values** `function f(a, b = a * 2)` are evaluated on every call, apply only when the value is `undefined` (not `null`), and may refer to earlier parameters.",
            "**Rest** `...args` gathers the remaining arguments into a real array (unlike the array-like `arguments`) and must be the last parameter. **Spread** `f(...list)` does the opposite: it expands an iterable into separate arguments, and also makes shallow copies in `[...a, ...b]` and `{...obj}`. The syntax looks the same; position decides meaning: in a definition it is rest, in a call or literal it is spread.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function greet(name = "guest", greeting = "Hello") {
  return greeting + ", " + name;
}
console.log(greet()); // Hello, guest
console.log(greet(undefined, "Hi")); // Hi, guest
console.log(greet(null)); // Hello, null  (null does NOT trigger default)

const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(sum(1, 2, 3, 4)); // 10
console.log(Math.max(...[3, 9, 4])); // 9

function rename(user) {
  user.name = "Sara"; // visible outside (same reference)
  user = { name: "Other" }; // rebinding the local name only
}
const u = { name: "Ali" };
rename(u);
console.log(u.name); // Sara`,
          explanation: {
            ar: "`null` لا يفعّل القيمة الافتراضية، و`spread` يحوّل المصفوفة إلى وسائط، وإعادة إسناد `user` لا تغيّر `u` الخارجي.",
            en: "`null` does not trigger the default, spread turns the array into arguments, and rebinding `user` does not change the outer `u`.",
          },
          expectedOutput: "Hello, guest\nHi, guest\nHello, null\n10\n9\nSara",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "فضّل `rest` على `arguments`",
            en: "Prefer rest over `arguments`",
          },
          body: {
            ar: "`rest` مصفوفة حقيقية تعمل مع الدوال السهمية وتوثّق نيّة الدالة في توقيعها.",
            en: "`rest` is a real array, works in arrow functions, and documents intent in the signature.",
          },
        },
      },
      {
        title: {
          ar: "الدوال النقية ومكدس الاستدعاءات والاستدعاء الذاتي",
          en: "Pure functions, the call stack, and recursion",
        },
        paragraphs: {
          ar: [
            "**الدالة النقية (`pure function`)** تُرجع النتيجة نفسها للمدخلات نفسها ولا تُحدث **أثرًا جانبيًا** (لا تعدّل متغيرًا خارجيًا ولا تطبع ولا تكتب في شبكة أو قرص). النقاء يجعل الاختبار والتخزين المؤقت (`memoization`) والتفكير في الشيفرة أسهل. لا يعني ذلك منع الآثار الجانبية بل عزلها في أطراف البرنامج.",
            "عند كل استدعاء ينشئ المحرّك **سياق تنفيذ (`execution context`)** ويدفعه إلى **مكدس الاستدعاءات (`call stack`)**؛ وعند `return` يُسحب. **الاستدعاء الذاتي (`recursion`)** هو أن تستدعي الدالة نفسها، ويلزمها **حالة أساسية (`base case`)** تُنهي السلسلة. بدونها أو مع عمق كبير جدًا يمتلئ المكدس (حجمه محدود ويختلف بين المحرّكات) فيُرمى `RangeError: Maximum call stack size exceeded`. تعريف الدعم في ES2015 للـ`tail call optimization` لم تطبّقه معظم المحرّكات، فلا تعتمد عليه؛ حوّل الاستدعاء الذاتي العميق إلى حلقة أو استخدم مكدسًا صريحًا.",
          ],
          en: [
            "A **pure function** returns the same output for the same input and causes no **side effects** (no mutating outer variables, logging, network, or disk). Purity makes testing, caching (`memoization`), and reasoning easier. It does not forbid effects; it pushes them to the edges of the program.",
            "Every call makes the engine create an **execution context** and push it on the **call stack**; `return` pops it. **Recursion** is a function calling itself and needs a **base case** to stop. Without one, or with extreme depth, the bounded stack (its size varies by engine) overflows and throws `RangeError: Maximum call stack size exceeded`. ES2015 specified tail call optimization but most engines never shipped it, so do not rely on it; convert deep recursion into a loop or an explicit stack.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `let total = 0;
const impureAdd = (n) => (total += n); // side effect on outer state
const pureAdd = (t, n) => t + n; // same input, same output

function factorial(n) {
  if (n <= 1) return 1; // base case
  return n * factorial(n - 1);
}
console.log(factorial(5)); // 120

function forever(n) {
  return forever(n + 1); // no base case
}
try {
  forever(0);
} catch (e) {
  console.log(e instanceof RangeError, e.name);
}`,
          explanation: {
            ar: "يستعمل `factorial` المكدس بعمق `n`، أما `forever` فتستهلك المكدس حتى تُرمى `RangeError` التي يمكن التقاطها.",
            en: "`factorial` uses stack depth `n`, while `forever` exhausts the stack until a catchable `RangeError` is thrown.",
          },
          expectedOutput: "120\ntrue RangeError",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام قيمة افتراضية قابلة للتغيير بتوقع المشاركة",
          en: "Expecting a mutable default to be shared",
        },
        body: {
          ar: "على عكس بعض اللغات، `function f(list = [])` تنشئ مصفوفة **جديدة** عند كل استدعاء. لا تعتمد على مشاركتها بين الاستدعاءات، ولا تظن أنها تُنشأ مرة واحدة وقت التعريف.",
          en: "Unlike some languages, `function f(list = [])` creates a **new** array on every call. Do not rely on it being shared across calls or created once at definition time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إرجاع كائن حرفي من دالة سهمية بدون أقواس",
          en: "Returning an object literal from an arrow without parentheses",
        },
        body: {
          ar: "`() => { a: 1 }` تُفسَّر كجسم دالة بوسم (`label`) وتُرجع `undefined`. اكتب `() => ({ a: 1 })`.",
          en: "`() => { a: 1 }` is parsed as a function body with a label and returns `undefined`. Write `() => ({ a: 1 })`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دالة `compose` ودالة `sumAll` نقيتان",
          en: "Exercise: pure `compose` and `sumAll`",
        },
        prompt: {
          ar: "اكتب `sumAll(...nums)` تُرجع المجموع (وصفر عند عدم وجود وسائط)، ثم `compose(f, g)` تُرجع دالة جديدة `x => f(g(x))`. جرّب `compose(double, sumAll)`.",
          en: "Write `sumAll(...nums)` returning the sum (0 with no arguments), then `compose(f, g)` returning a new function `x => f(g(x))`. Try `compose(double, sumAll)`.",
        },
        requirements: {
          ar: [
            "استخدم `rest`.",
            "لا تُعدِّل أي متغير خارجي.",
            "أرجع دالة من `compose`.",
          ],
          en: [
            "Use rest.",
            "Mutate no outer variable.",
            "Return a function from `compose`.",
          ],
        },
        hint: {
          ar: "`compose` ستأخذ دالتين وتُرجع سهمية تستدعيهما بالترتيب من الداخل للخارج. تذكر أن `sumAll` تأخذ وسيطًا واحدًا فقط عند التركيب هنا.",
          en: "`compose` takes two functions and returns an arrow calling them inside-out. Note `sumAll` receives a single argument in this composition.",
        },
        solution: {
          language: "JavaScript",
          code: `const sumAll = (...nums) => nums.reduce((a, b) => a + b, 0);
const double = (n) => n * 2;
const compose = (f, g) => (x) => f(g(x));

console.log(sumAll()); // 0
console.log(sumAll(1, 2, 3)); // 6
console.log(compose(double, sumAll)(5)); // 10`,
          explanation: {
            ar: "كل الدوال نقية، و`compose` دالة عالية الرتبة تُرجع دالة.",
            en: "All functions are pure and `compose` is a higher-order function returning a function.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التصريح يُرفع بجسمه، أما التعبير والسهمية فيرفع متغيرهما فقط ويخضع لـ`TDZ`.",
      "الدوال قيم من الدرجة الأولى؛ منها تُبنى الدوال عالية الرتبة و`callbacks`.",
      "الوسائط تمرَّر بالقيمة، وقيمة الكائن مرجع؛ القيمة الافتراضية تعمل مع `undefined` فقط.",
      "كل استدعاء يدفع سياقًا إلى المكدس، فاحرص على الحالة الأساسية وتجنّب العمق الكبير.",
    ],
    takeawaysEn: [
      "Declarations hoist with their body; expressions and arrows hoist only their variable and obey the `TDZ`.",
      "Functions are first-class values; higher-order functions and callbacks are built from that.",
      "Arguments pass by value, an object's value being a reference; defaults trigger only on `undefined`.",
      "Each call pushes a context on the stack, so keep a base case and avoid huge depth.",
    ],
    glossary: [
      {
        term: "First-class function",
        definition: {
          ar: "دالة تُعامَل كقيمة عادية: تُخزَّن وتُمرَّر وتُرجَع.",
          en: "A function treated as an ordinary value: stored, passed, and returned.",
        },
      },
      {
        term: "Call stack",
        definition: {
          ar: "بنية LIFO تحتفظ بسياقات التنفيذ النشطة.",
          en: "A LIFO structure holding the active execution contexts.",
        },
      },
      {
        term: "IIFE",
        definition: {
          ar: "تعبير دالة يُستدعى فور تعريفه لعزل النطاق.",
          en: "A function expression invoked immediately to isolate scope.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `function declared(a, b) {
  return a + b;
}
const arrow = (...nums) => nums.reduce((s, n) => s + n, 0);
const withDefault = (name = "guest") => "Hi " + name;

console.log(declared(1, 2));
console.log(arrow(1, 2, 3, 4));
console.log(withDefault(), withDefault("Sara"));

function countDown(n) {
  if (n === 0) return "done";
  return countDown(n - 1);
}
console.log(countDown(5));

(function () {
  console.log("IIFE ran");
})();

[1, 2, 3].forEach((n) => console.log("cb", n * 2));`,
    quiz: [
      {
        questionAr: "ما الناتج؟ `console.log(f()); function f() { return 1 }`",
        questionEn:
          "What is the output? `console.log(f()); function f() { return 1 }`",
        optionsAr: ["`ReferenceError`", "`1`", "`undefined`", "`TypeError`"],
        optionsEn: ["`ReferenceError`", "`1`", "`undefined`", "`TypeError`"],
        answer: 1,
        explanationAr:
          "تصريح الدالة يُنشأ مع جسمه قبل تنفيذ الشيفرة فيصح الاستدعاء المبكر.",
        explanationEn:
          "A function declaration is instantiated with its body before execution, so an early call works.",
      },
      {
        questionAr:
          "أي استدعاء يُفعّل القيمة الافتراضية للمعامل `x` في `function f(x = 5)`؟",
        questionEn:
          "Which call triggers the default value of `x` in `function f(x = 5)`?",
        optionsAr: ["`f(null)`", "`f(0)`", "`f(undefined)`", "`f('')`"],
        optionsEn: ["`f(null)`", "`f(0)`", "`f(undefined)`", "`f('')`"],
        answer: 2,
        explanationAr:
          "القيمة الافتراضية تُطبَّق فقط عندما يكون الوسيط `undefined` أو محذوفًا.",
        explanationEn:
          "Defaults apply only when the argument is `undefined` or omitted.",
      },
      {
        questionAr:
          "ما سبب `Maximum call stack size exceeded` في دالة ذاتية الاستدعاء؟",
        questionEn:
          "What causes `Maximum call stack size exceeded` in a self-calling function?",
        optionsAr: [
          "نفاد ذاكرة الكومة (`heap`) فقط.",
          "غياب `async`.",
          "استخدام `let`.",
          "غياب حالة أساسية أو عمق يفوق سعة المكدس فيمتلئ بسياقات التنفيذ.",
        ],
        optionsEn: [
          "Running out of heap only.",
          "A missing `async`.",
          "Using `let`.",
          "A missing base case or depth beyond capacity, filling the stack with execution contexts.",
        ],
        answer: 3,
        explanationAr: "كل استدعاء يدفع سياقًا جديدًا والمكدس محدود الحجم.",
        explanationEn:
          "Each call pushes a new context and the stack is bounded.",
      },
      {
        questionAr: "ما الفرق الصحيح بين `rest` و`spread`؟",
        questionEn: "What is the correct difference between rest and spread?",
        optionsAr: [
          "`rest` يجمع الوسائط في مصفوفة في التعريف، و`spread` ينشر العناصر في الاستدعاء أو القالب.",
          "`rest` ينشر و`spread` يجمع.",
          "كلاهما يعملان في التعريف فقط.",
          "لا فرق إطلاقًا.",
        ],
        optionsEn: [
          "`rest` gathers arguments into an array in a definition; `spread` expands elements in a call or literal.",
          "`rest` expands and `spread` gathers.",
          "Both only work in definitions.",
          "There is no difference.",
        ],
        answer: 0,
        explanationAr: "الموضع يحدد الدور: التعريف يجمع، والاستدعاء ينشر.",
        explanationEn:
          "Position decides the role: definitions gather, calls expand.",
      },
    ],
  },
  {
    slug: "scope-closures",
    titleAr: "النطاق والإغلاقات (Closures): سلسلة النطاق وسجلات البيئة",
    titleEn: "Scope and closures: the scope chain and environment records",
    summaryAr:
      "النطاق اللغوي (`lexical scope`)، سلسلة النطاق، سياقات التنفيذ وسجلات البيئة في ECMA-262، الإغلاق (`closure`) وكيف يحتفظ بالمتغيرات، خطأ الحلقة الكلاسيكي بين `var` و`let`، نمط الوحدة، وآثار الذاكرة، والعدّادات و`memoization`.",
    summaryEn:
      "Lexical scope, the scope chain, execution contexts and environment records per ECMA-262, closures and variable retention, the classic loop bug with `var` vs. `let`, the module pattern, memory implications, counters, and memoization.",
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures",
    prerequisitesAr: [
      "الدرس السابق عن الدوال، و`let`/`const`/`var` والرفع و`TDZ`.",
    ],
    prerequisitesEn: [
      "The previous lesson on functions, plus `let`/`const`/`var`, hoisting, and the `TDZ`.",
    ],
    objectivesAr: [
      "شرح النطاق اللغوي وكيف يبحث المحرّك عن المعرّفات صعودًا في سلسلة النطاق.",
      "وصف سجلات البيئة (`Environment Records`) والحقل `[[OuterEnv]]` وعلاقتهما بالإغلاق.",
      "تفسير خطأ الحلقة مع `var` ولماذا يحلّه `let` بإنشاء ربط جديد لكل تكرار.",
      "بناء عدّاد ونمط وحدة و`memoize` مع إدراك أثر الإغلاقات على الذاكرة.",
    ],
    objectivesEn: [
      "Explain lexical scope and how the engine resolves identifiers up the scope chain.",
      "Describe Environment Records and the `[[OuterEnv]]` field and their relation to closures.",
      "Explain the loop bug with `var` and why `let` fixes it by creating a fresh binding per iteration.",
      "Build a counter, a module pattern, and `memoize` while understanding closures' memory impact.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "النطاق اللغوي وسلسلة النطاق",
          en: "Lexical scope and the scope chain",
        },
        paragraphs: {
          ar: [
            "**النطاق اللغوي (`lexical scope`)** يعني أن موضع تعريف الدالة في الشيفرة المصدرية — لا موضع استدعائها — هو ما يحدد المتغيرات المرئية لها. هناك نطاقات: عام (`global`)، ودالة (`function`)، وكتلة (`block`) لـ`let`/`const`/`class`، ونطاق وحدة (`module`). يرى `var` نطاق الدالة بينما `let` و`const` يرون أقرب كتلة `{}`.",
            "عند قراءة معرّف يبدأ المحرّك من النطاق الحالي ثم يصعد إلى الخارجي حتى العام؛ هذه هي **سلسلة النطاق (`scope chain`)**، وإن لم يجد المعرّف رمى `ReferenceError`. **التظليل (`shadowing`)** يحدث عندما يعرّف نطاق داخلي المعرّف نفسه فيحجب الخارجي. لاحظ أن الإسناد لمعرّف غير مُعلَن في الوضع الصارم يرمي خطأ، وفي الوضع غير الصارم ينشئ خاصية على الكائن العام (ممارسة سيئة).",
          ],
          en: [
            "**Lexical scope** means that where a function is *written* in source — not where it is called — determines which variables it can see. Scopes are: global, function, block (for `let`/`const`/`class`), and module. `var` is function-scoped while `let` and `const` are scoped to the nearest `{}` block.",
            "To read an identifier the engine starts in the current scope and walks outward to the global one; this is the **scope chain**, and failing to find it throws `ReferenceError`. **Shadowing** happens when an inner scope declares the same name, hiding the outer one. Assigning to an undeclared identifier throws in strict mode, while in sloppy mode it silently creates a global property (bad practice).",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const level = "global";

function outer() {
  const level = "outer"; // shadows global
  function inner() {
    return level; // resolved lexically -> "outer"
  }
  return inner;
}

function caller() {
  const level = "caller";
  return outer()(); // inner still sees 'outer', not 'caller'
}
console.log(caller()); // outer

{
  let blockScoped = 1;
  var functionScoped = 2;
}
console.log(typeof blockScoped, functionScoped); // undefined 2`,
          explanation: {
            ar: "`inner` يرى `outer` لأنه كُتب داخلها، رغم أن استدعاءه تم من `caller`. و`var` يتسرّب من الكتلة بينما `let` لا.",
            en: "`inner` sees `outer` because it was written inside it, though it was invoked from `caller`. `var` leaks out of the block while `let` does not.",
          },
          expectedOutput: "outer\nundefined 2",
        },
      },
      {
        title: {
          ar: "سجلات البيئة وسياقات التنفيذ تحت الغطاء",
          en: "Environment records and execution contexts under the hood",
        },
        paragraphs: {
          ar: [
            "تصف ECMA-262 كل نطاق بـ**سجل بيئة (`Environment Record`)**: جدول يربط الأسماء بالقيم، ولكل سجل حقل **`[[OuterEnv]]`** يشير إلى السجل الخارجي؛ وسلسلة هذه المؤشرات هي سلسلة النطاق. لكل **سياق تنفيذ** مكوّنات منها `LexicalEnvironment` (لـ`let`/`const` والدوال) و`VariableEnvironment` (لـ`var`). وعند إنشاء كائن دالة يخزّن المحرّك في الفتحة الداخلية **`[[Environment]]`** البيئة الجارية وقت إنشائها.",
            "عند استدعاء الدالة ينشئ المحرّك سجل بيئة دالة جديدًا يكون `[[OuterEnv]]` له هو `[[Environment]]` المخزَّن في كائن الدالة — لا بيئة المستدعي. هذه الحلقة الواحدة هي التفسير الكامل للنطاق اللغوي وللإغلاق. المحرّكات الحديثة (V8 وغيرها) تحسّن ذلك فتخزن على المكدس المتغيرات التي لا تُلتقط وتنقل إلى الكومة المتغيرات التي تلتقطها دوال داخلية فقط.",
          ],
          en: [
            "ECMA-262 describes every scope as an **Environment Record**: a table mapping names to values, with an **`[[OuterEnv]]`** field pointing to the enclosing record; that chain of pointers *is* the scope chain. Each **execution context** has components including `LexicalEnvironment` (for `let`/`const`/functions) and `VariableEnvironment` (for `var`). When a function object is created, the engine stores the current environment in its internal slot **`[[Environment]]`**.",
            "When the function is called, the engine creates a fresh function environment record whose `[[OuterEnv]]` is the `[[Environment]]` saved on the function object — not the caller's environment. This single link fully explains both lexical scope and closures. Modern engines (V8 and others) optimize this: variables never captured can live on the stack, while those captured by inner functions are moved to the heap.",
          ],
        },
        table: {
          title: {
            ar: "مفاهيم المواصفة والمعنى العملي",
            en: "Spec concepts and practical meaning",
          },
          headers: { ar: ["المفهوم", "المعنى"], en: ["Concept", "Meaning"] },
          rows: [
            {
              cellsAr: [
                "`Environment Record`",
                "جدول ربط الأسماء بالقيم لنطاق واحد",
              ],
              cellsEn: [
                "`Environment Record`",
                "Name-to-value bindings for one scope",
              ],
            },
            {
              cellsAr: [
                "`[[OuterEnv]]`",
                "مؤشر إلى النطاق الخارجي (سلسلة النطاق)",
              ],
              cellsEn: [
                "`[[OuterEnv]]`",
                "Pointer to the enclosing scope (the chain)",
              ],
            },
            {
              cellsAr: [
                "`[[Environment]]`",
                "البيئة المحفوظة في الدالة وقت إنشائها",
              ],
              cellsEn: [
                "`[[Environment]]`",
                "Environment saved on the function at creation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الإغلاق (Closure) وخطأ الحلقة الكلاسيكي",
          en: "Closures and the classic loop bug",
        },
        paragraphs: {
          ar: [
            "**الإغلاق** هو دالة مع بيئتها اللغوية التي أُنشئت فيها؛ يبقى بإمكانها قراءة وتعديل المتغيرات الخارجية حتى بعد انتهاء تنفيذ الدالة الخارجية، لأن `[[Environment]]` يُبقي السجل حيًّا ما دام هناك مرجع إليه. المتغيرات **تُلتقط بالربط (`binding`) لا بالقيمة**، فإذا تغيّرت لاحقًا رأت الدالة القيمة الجديدة.",
            "في الحلقة `for (var i = 0; i < 3; i++) { fns.push(() => i) }` يوجد ربط **واحد** للمتغير `i` على مستوى الدالة تلتقطه كل الدوال، وعند تنفيذها بعد الحلقة تكون `i === 3` فتُطبع `3, 3, 3`. أما `for (let i ...)` فتحدد المواصفة (`CreatePerIterationEnvironment`) إنشاء **نسخة جديدة** من الربط لكل تكرار تنسخ القيمة السابقة، فتلتقط كل دالة `i` خاصتها وتطبع `0, 1, 2`. الحل القديم كان `IIFE` يمرّر `i` وسيطًا.",
          ],
          en: [
            "A **closure** is a function together with the lexical environment it was created in; it can still read and modify outer variables after the outer function has returned, because `[[Environment]]` keeps that record alive while referenced. Variables are captured by **binding, not by value**, so later changes are seen by the function.",
            "In `for (var i = 0; i < 3; i++) { fns.push(() => i) }` there is **one** function-scoped binding of `i` shared by every closure, and when they run after the loop `i === 3`, printing `3, 3, 3`. With `for (let i ...)` the spec (`CreatePerIterationEnvironment`) creates a **fresh copy** of the binding for each iteration, copying the previous value, so each closure captures its own `i` and prints `0, 1, 2`. The old fix was an IIFE passing `i` as an argument.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const withVar = [];
for (var i = 0; i < 3; i++) {
  withVar.push(() => i);
}
console.log(withVar.map((f) => f())); // [3, 3, 3]

const withLet = [];
for (let j = 0; j < 3; j++) {
  withLet.push(() => j);
}
console.log(withLet.map((f) => f())); // [0, 1, 2]

const withIife = [];
for (var k = 0; k < 3; k++) {
  withIife.push((function (copy) { return () => copy; })(k));
}
console.log(withIife.map((f) => f())); // [0, 1, 2]`,
          explanation: {
            ar: "`var` يشارك ربطًا واحدًا، و`let` يعطي ربطًا لكل تكرار، والـ`IIFE` ينسخ القيمة يدويًا.",
            en: "`var` shares one binding, `let` gives one per iteration, and the IIFE copies the value by hand.",
          },
          expectedOutput: "[ 3, 3, 3 ]\n[ 0, 1, 2 ]\n[ 0, 1, 2 ]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "لا تحتاج `setTimeout` لرؤية الخطأ",
            en: "You do not need `setTimeout` to see the bug",
          },
          body: {
            ar: "المثال الشهير يستخدم `setTimeout` فقط ليؤجل التنفيذ إلى ما بعد الحلقة؛ الجوهر هو الربط المشترك.",
            en: "The famous example uses `setTimeout` only to defer execution until after the loop; the essence is the shared binding.",
          },
        },
      },
      {
        title: {
          ar: "التطبيقات: العدّاد، ونمط الوحدة، و`memoize`، والذاكرة",
          en: "Applications: counters, module pattern, memoize, and memory",
        },
        paragraphs: {
          ar: [
            "يتيح الإغلاق **حالة خاصة (`private state`)**: متغير لا يمكن الوصول إليه إلا عبر الدوال المُعادة. **نمط الوحدة (`module pattern`)** يجمع `IIFE` يُرجع كائنًا بالواجهة العامة فقط، بينما تبقى التفاصيل مخفية. وكذلك `memoize(fn)` تحتفظ بـ`Map` للنتائج داخل إغلاق فتتجنب إعادة حساب نتائج دالة نقية لنفس المدخلات.",
            "للإغلاقات **كلفة ذاكرة**: كل ما تلتقطه دالة حية يبقى حيًّا (لا يجمعه `garbage collector`) ما دامت الدالة قابلة للوصول، وقد تلتقط بيئة كبيرة بسبب متغير واحد مستخدم. تسرّب شائع هو معالج حدث طويل العمر يلتقط بيانات ضخمة، أو ذاكرة `memoize` تنمو بلا حد. الحل: اقطع المراجع (`= null`) أو استخدم `WeakMap` أو حدّ سعة الذاكرة المؤقتة.",
          ],
          en: [
            "Closures enable **private state**: a variable reachable only through the returned functions. The **module pattern** wraps an IIFE that returns an object exposing only the public API while internals stay hidden. Likewise `memoize(fn)` keeps a `Map` of results inside a closure to avoid recomputing a pure function for the same input.",
            "Closures have a **memory cost**: anything captured by a reachable function stays alive (the garbage collector cannot free it), and one used variable may keep a large environment alive. A common leak is a long-lived event handler capturing big data, or a `memoize` cache growing unbounded. Mitigate by dropping references (`= null`), using `WeakMap`, or capping cache size.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function makeCounter() {
  let count = 0; // private
  return {
    inc: () => ++count,
    get: () => count,
  };
}
const c = makeCounter();
c.inc();
c.inc();
console.log(c.get(), c.count); // 2 undefined

function memoize(fn) {
  const cache = new Map();
  return (n) => {
    if (!cache.has(n)) cache.set(n, fn(n));
    return cache.get(n);
  };
}
let calls = 0;
const square = memoize((n) => { calls++; return n * n; });
square(4); square(4); square(5);
console.log(calls); // 2`,
          explanation: {
            ar: "`count` و`cache` متغيران خاصان محفوظان في الإغلاق، ولا يصل إليهما الخارج مباشرة.",
            en: "`count` and `cache` are private variables held in the closure, unreachable from outside directly.",
          },
          expectedOutput: "2 undefined\n2",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ظن أن الإغلاق ينسخ القيمة",
          en: "Assuming a closure copies the value",
        },
        body: {
          ar: "الإغلاق يحتفظ بمرجع إلى الربط لا لقطة منه؛ تغيّر المتغير لاحقًا يغيّر ما تراه الدالة.",
          en: "A closure keeps a reference to the binding, not a snapshot; later changes to the variable are visible to the function.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تسرب الذاكرة بإغلاق يحتفظ ببيانات كبيرة",
          en: "Memory leak from closures retaining big data",
        },
        body: {
          ar: "معالج طويل العمر قد يبقي مصفوفة ضخمة حية. أزل المعالج أو أعد المتغير إلى `null` عند الانتهاء.",
          en: "A long-lived handler can keep a huge array alive. Remove the handler or set the variable to `null` when done.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عدّاد بخطوة وإعادة ضبط",
          en: "Exercise: a counter with step and reset",
        },
        prompt: {
          ar: "اكتب `createCounter(step = 1)` تُرجع `{ next, reset }` بحيث تزيد `next` القيمة بمقدار `step` وتُرجعها، وتعيد `reset` العدّاد إلى الصفر، دون كشف المتغير.",
          en: "Write `createCounter(step = 1)` returning `{ next, reset }` where `next` adds `step` and returns the value and `reset` sets it back to zero, without exposing the variable.",
        },
        requirements: {
          ar: ["حالة خاصة في إغلاق.", "قيمة افتراضية للخطوة."],
          en: ["Private state in a closure.", "Default value for step."],
        },
        hint: {
          ar: "عرّف `let value = 0` داخل الدالة وأرجع كائنًا بدالتين تقرآنها وتكتبانها.",
          en: "Declare `let value = 0` inside the function and return an object with two functions that read and write it.",
        },
        solution: {
          language: "JavaScript",
          code: `function createCounter(step = 1) {
  let value = 0;
  return {
    next: () => (value += step),
    reset: () => { value = 0; },
  };
}
const c = createCounter(5);
console.log(c.next(), c.next()); // 5 10
c.reset();
console.log(c.next()); // 5`,
          explanation: {
            ar: "كل استدعاء لـ`createCounter` ينشئ بيئة جديدة وبالتالي عدّادًا مستقلًا.",
            en: "Each call to `createCounter` creates a new environment and therefore an independent counter.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النطاق اللغوي يحدده مكان كتابة الدالة لا مكان استدعائها.",
      "سلسلة النطاق هي سلسلة `[[OuterEnv]]` بين سجلات البيئة.",
      "الإغلاق = دالة + `[[Environment]]`، ويلتقط الربط لا القيمة.",
      "`let` ينشئ ربطًا لكل تكرار، وللإغلاقات كلفة ذاكرة يجب ضبطها.",
    ],
    takeawaysEn: [
      "Lexical scope is decided by where a function is written, not called.",
      "The scope chain is the `[[OuterEnv]]` chain between environment records.",
      "Closure = function + `[[Environment]]`; it captures the binding, not the value.",
      "`let` creates a binding per iteration, and closures have a memory cost to manage.",
    ],
    glossary: [
      {
        term: "Closure",
        definition: {
          ar: "دالة تحتفظ بالوصول إلى بيئتها اللغوية بعد انتهاء النطاق الذي أُنشئت فيه.",
          en: "A function retaining access to its lexical environment after the creating scope has finished.",
        },
      },
      {
        term: "Environment Record",
        definition: {
          ar: "بنية في المواصفة تربط المعرّفات بالقيم لنطاق واحد.",
          en: "A specification structure binding identifiers to values for one scope.",
        },
      },
      {
        term: "Shadowing",
        definition: {
          ar: "تعريف معرّف في نطاق داخلي يحجب معرّفًا بالاسم نفسه في نطاق خارجي.",
          en: "Declaring an identifier in an inner scope that hides one of the same name outside.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `function makeCounter() {
  let count = 0;
  return { inc: () => ++count, get: () => count };
}
const a = makeCounter();
const b = makeCounter();
a.inc(); a.inc(); b.inc();
console.log("a:", a.get(), "b:", b.get());

const fnsVar = [];
for (var i = 0; i < 3; i++) fnsVar.push(() => i);
const fnsLet = [];
for (let j = 0; j < 3; j++) fnsLet.push(() => j);
console.log("var:", fnsVar.map((f) => f()));
console.log("let:", fnsLet.map((f) => f()));

const memo = (fn) => {
  const cache = new Map();
  return (x) => cache.has(x) ? cache.get(x) : (cache.set(x, fn(x)), cache.get(x));
};
const slowSquare = memo((x) => { console.log("computing", x); return x * x; });
console.log(slowSquare(6), slowSquare(6));`,
    quiz: [
      {
        questionAr:
          "ماذا تطبع `[3,3,3]` أم `[0,1,2]` للحلقة `for (var i=0;i<3;i++) fns.push(() => i)` عند تنفيذ الدوال بعد الحلقة؟",
        questionEn:
          "For `for (var i=0;i<3;i++) fns.push(() => i)`, what do the functions return when run after the loop?",
        optionsAr: [
          "`[0,1,2]`",
          "`[undefined ×3]`",
          "`ReferenceError`",
          "`[3,3,3]`",
        ],
        optionsEn: [
          "`[0,1,2]`",
          "`[undefined ×3]`",
          "`ReferenceError`",
          "`[3,3,3]`",
        ],
        answer: 3,
        explanationAr:
          "`var` ينشئ ربطًا واحدًا مشتركًا تكون قيمته `3` بعد انتهاء الحلقة.",
        explanationEn:
          "`var` creates one shared binding whose value is `3` once the loop ends.",
      },
      {
        questionAr:
          "أي حقل في كائن الدالة يخزّن البيئة التي يعتمد عليها الإغلاق وفق المواصفة؟",
        questionEn:
          "Which function-object slot stores the environment that closures rely on, per the spec?",
        optionsAr: [
          "`[[Prototype]]`",
          "`[[Environment]]`",
          "`[[Call]]`",
          "`[[Realm]]`",
        ],
        optionsEn: [
          "`[[Prototype]]`",
          "`[[Environment]]`",
          "`[[Call]]`",
          "`[[Realm]]`",
        ],
        answer: 1,
        explanationAr:
          "يُحفظ فيه السجل الجاري وقت إنشاء الدالة ويصبح `[[OuterEnv]]` عند كل استدعاء.",
        explanationEn:
          "It stores the current record at creation and becomes `[[OuterEnv]]` on every call.",
      },
      {
        questionAr: "ما سبب أن `let` يحل مشكلة الحلقة؟",
        questionEn: "Why does `let` fix the loop problem?",
        optionsAr: [
          "لأنه يُرفع أسرع.",
          "لأنه ينشئ ربطًا جديدًا لكل تكرار تلتقطه كل دالة على حدة.",
          "لأنه يجعل الدوال متزامنة.",
          "لأنه يمنع الإغلاقات.",
        ],
        optionsEn: [
          "Because it hoists faster.",
          "Because it creates a new binding per iteration captured separately by each function.",
          "Because it makes functions synchronous.",
          "Because it prevents closures.",
        ],
        answer: 1,
        explanationAr: "هذا ما تنص عليه خطوة إنشاء بيئة لكل تكرار في المواصفة.",
        explanationEn:
          "That is what the per-iteration environment creation step in the spec mandates.",
      },
      {
        questionAr: "ما الخطر الرئيسي لذاكرة `memoize` بدون حد أعلى؟",
        questionEn: "What is the main risk of an unbounded `memoize` cache?",
        optionsAr: [
          "تنمو الذاكرة بلا حد لأن الإغلاق يُبقي الذاكرة المؤقتة حية.",
          "تتحول الدالة إلى غير نقية تلقائيًا.",
          "تتوقف الدالة عن العمل بعد 100 استدعاء.",
          "تمنع `strict mode`.",
        ],
        optionsEn: [
          "Memory grows unbounded because the closure keeps the cache alive.",
          "The function automatically becomes impure.",
          "The function stops after 100 calls.",
          "It blocks strict mode.",
        ],
        answer: 0,
        explanationAr:
          "ما دام الإغلاق قابلًا للوصول تبقى بيانات `Map` كلها حية.",
        explanationEn:
          "While the closure is reachable, the whole `Map` stays alive.",
      },
    ],
  },
  {
    slug: "this-binding",
    titleAr: "الكلمة `this`: قواعد الربط الأربع والدوال السهمية والوضع الصارم",
    titleEn: "`this`: the four binding rules, arrow functions, and strict mode",
    summaryAr:
      "كيف تُحدَّد قيمة `this` وقت الاستدعاء: الربط الافتراضي، الضمني، الصريح (`call`/`apply`/`bind`)، و`new`؛ وكيف تأخذ الدوال السهمية `this` لغويًا، وفقدان `this` في الدوال الراجعة، وأثر `strict mode`، و`globalThis`.",
    summaryEn:
      "How `this` is determined at call time: default, implicit, explicit (`call`/`apply`/`bind`), and `new` binding; arrows with lexical `this`, losing `this` in callbacks, strict mode effects, and `globalThis`.",
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this",
    prerequisitesAr: [
      "الدوال والنطاق والإغلاقات والكائنات والنماذج الأولية (`prototype`) الأساسية.",
    ],
    prerequisitesEn: [
      "Functions, scope, closures, and basic objects and prototypes.",
    ],
    objectivesAr: [
      "تحديد قيمة `this` لأي استدعاء بتطبيق قواعد الربط بترتيب أولوياتها.",
      "استخدام `call` و`apply` و`bind` وفهم أن `bind` يُنشئ دالة جديدة مربوطة نهائيًا.",
      "تفسير لماذا ترث الدوال السهمية `this` من النطاق المحيط ولا يمكن تغييرها.",
      "التعامل مع فقدان `this` في `callbacks` ومع اختلاف السلوك في `strict mode` و`globalThis`.",
    ],
    objectivesEn: [
      "Determine `this` for any call by applying the binding rules in priority order.",
      "Use `call`, `apply`, and `bind`, knowing `bind` creates a new permanently bound function.",
      "Explain why arrows inherit `this` from the enclosing scope and cannot be rebound.",
      "Handle lost `this` in callbacks and the behavior differences in strict mode and `globalThis`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "`this` يُحدَّد وقت الاستدعاء: الربط الافتراضي والضمني",
          en: "`this` is set at call time: default and implicit binding",
        },
        paragraphs: {
          ar: [
            "على عكس المتغيرات العادية التي تُحَل لغويًا، فإن `this` في الدوال العادية تحدده **طريقة الاستدعاء** لا موضع التعريف. في المواصفة يُمرَّر `thisValue` إلى `[[Call]]` ويُربط عند إنشاء سجل بيئة الدالة. **الربط الافتراضي (`default`)**: استدعاء مجرد `f()` يجعل `this` هو الكائن العام (`globalThis`) في الوضع غير الصارم، و`undefined` في الوضع الصارم.",
            "**الربط الضمني (`implicit`)**: عند الاستدعاء كطريقة `obj.method()` يكون `this` هو الكائن الذي على يسار النقطة مباشرة؛ في سلسلة `a.b.c()` هو `b` فقط. لكن تخزين الدالة في متغير `const m = obj.method; m()` يفصلها عن الكائن فتعود إلى الربط الافتراضي، وهذا هو أشهر مصدر لفقدان `this`.",
          ],
          en: [
            "Unlike ordinary variables, which resolve lexically, `this` in regular functions is decided by **how the function is called**, not where it is defined. In the spec a `thisValue` is passed to `[[Call]]` and bound when the function environment record is created. **Default binding**: a bare `f()` makes `this` the global object (`globalThis`) in sloppy mode and `undefined` in strict mode.",
            "**Implicit binding**: a method call `obj.method()` sets `this` to the object immediately left of the dot; in `a.b.c()` it is `b` only. But storing the function in a variable `const m = obj.method; m()` detaches it and falls back to default binding, the best-known source of lost `this`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `"use strict";
const user = {
  name: "Sara",
  hello() {
    return this && this.name;
  },
};
console.log(user.hello()); // Sara (implicit)

const detached = user.hello;
console.log(detached()); // undefined (strict default binding)

function show() {
  return typeof this;
}
console.log(show()); // undefined in strict mode`,
          explanation: {
            ar: "استدعاء `user.hello()` يربط `this` بـ`user`، أما النسخة المنفصلة فتفقده، وفي الوضع الصارم يكون `undefined` بدل الكائن العام.",
            en: "`user.hello()` binds `this` to `user`, the detached copy loses it, and in strict mode it is `undefined` instead of the global object.",
          },
          expectedOutput: "Sara\nundefined\nundefined",
        },
        callout: {
          kind: "note",
          title: { ar: "الوضع الصارم", en: "Strict mode" },
          body: {
            ar: "وحدات ES (`module`) والأصناف (`class`) تعمل دائمًا في الوضع الصارم، لذا `this` فيها `undefined` عند الفصل بدل تسريب الكائن العام.",
            en: "ES modules and classes always run in strict mode, so detached `this` is `undefined` rather than leaking the global object.",
          },
        },
      },
      {
        title: {
          ar: "الربط الصريح و`new`",
          en: "Explicit binding and `new`",
        },
        paragraphs: {
          ar: [
            "**الربط الصريح (`explicit`)**: `fn.call(thisArg, a, b)` تستدعي فورًا وتمرر الوسائط منفصلة، و`fn.apply(thisArg, [a, b])` تأخذ مصفوفة، أما `fn.bind(thisArg, ...preset)` فتُرجع **دالة جديدة** ثابتة `this` (يمكنها أيضًا ضبط وسائط جزئيًا `partial application`). لا يغيّر `bind` الدالة الأصلية ولا يمكن إعادة ربط الدالة المربوطة بـ`call` لاحقًا، رغم أن `new` يتجاوز الربط.",
            "**ربط `new`**: `new F(args)` ينفّذ `[[Construct]]` فينشئ كائنًا جديدًا مرتبط النموذج الأولي بـ`F.prototype` ويجعله `this` ثم يُرجعه ما لم تُرجع الدالة كائنًا آخر. **ترتيب الأولوية** من الأعلى: `new` ثم الصريح (`bind`/`call`/`apply`) ثم الضمني (`obj.f()`) ثم الافتراضي. وإذا مرّرت `null` أو `undefined` كـ`thisArg` في الوضع غير الصارم استُبدل بالكائن العام.",
          ],
          en: [
            "**Explicit binding**: `fn.call(thisArg, a, b)` invokes immediately with separate arguments, `fn.apply(thisArg, [a, b])` takes an array, and `fn.bind(thisArg, ...preset)` returns a **new function** with a fixed `this` (and optionally preset arguments, i.e. partial application). `bind` does not alter the original and a bound function cannot be re-bound by a later `call`, although `new` overrides the binding.",
            "**`new` binding**: `new F(args)` runs `[[Construct]]`, creating a fresh object whose prototype is `F.prototype`, making it `this`, and returning it unless the function returns another object. **Priority**, highest first: `new`, explicit (`bind`/`call`/`apply`), implicit (`obj.f()`), default. In sloppy mode a `null`/`undefined` `thisArg` is replaced by the global object.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function intro(greeting, punct) {
  return greeting + ", " + this.name + punct;
}
const ali = { name: "Ali" };
console.log(intro.call(ali, "Hi", "!")); // Hi, Ali!
console.log(intro.apply(ali, ["Hey", "?"])); // Hey, Ali?

const bound = intro.bind(ali, "Yo");
console.log(bound("...")); // Yo, Ali...
console.log(bound.call({ name: "Other" }, "...")); // still Ali

function Person(name) {
  this.name = name;
}
const p = new Person("Noor");
console.log(p.name, p instanceof Person); // Noor true`,
          explanation: {
            ar: "الدالة المربوطة تتجاهل `call` اللاحق، و`new` ينشئ كائنًا جديدًا يصير هو `this`.",
            en: "The bound function ignores a later `call`, and `new` creates a fresh object that becomes `this`.",
          },
          expectedOutput:
            "Hi, Ali!\nHey, Ali?\nYo, Ali...\nYo, Ali...\nNoor true",
        },
        table: {
          title: { ar: "قواعد الربط بالترتيب", en: "Binding rules in order" },
          headers: {
            ar: ["القاعدة", "الصيغة", "قيمة `this`"],
            en: ["Rule", "Form", "`this` value"],
          },
          rows: [
            {
              cellsAr: ["1. `new`", "`new F()`", "الكائن الجديد"],
              cellsEn: ["1. `new`", "`new F()`", "The new object"],
            },
            {
              cellsAr: ["2. صريح", "`f.call(o)` / `f.bind(o)`", "`o`"],
              cellsEn: ["2. Explicit", "`f.call(o)` / `f.bind(o)`", "`o`"],
            },
            {
              cellsAr: ["3. ضمني", "`o.f()`", "`o`"],
              cellsEn: ["3. Implicit", "`o.f()`", "`o`"],
            },
            {
              cellsAr: ["4. افتراضي", "`f()`", "`globalThis` أو `undefined`"],
              cellsEn: ["4. Default", "`f()`", "`globalThis` or `undefined`"],
            },
          ],
        },
      },
      {
        title: {
          ar: "الدوال السهمية و`this` اللغوي وفقدانه في `callbacks`",
          en: "Arrow functions, lexical `this`, and losing it in callbacks",
        },
        paragraphs: {
          ar: [
            "الدالة السهمية لا تملك ربط `this` خاصًا بها؛ فيُحَل `this` داخلها **لغويًا** كأي متغير عبر سلسلة النطاق إلى أقرب دالة عادية (أو الوحدة). لذلك لا تتغير بـ`call`/`apply`/`bind` (يُتجاهل `thisArg`)، ولا بـ`new`. هذا مثالي لـ`callbacks` داخل الطرق، لأنها ترث `this` من الطريقة.",
            "عندما تمرّر طريقة كـ`callback` مثل `setTimeout(obj.method)` أو `arr.map(obj.method)` فإن من يستدعيها هو المحرّك لا `obj`، فيُفقد `this`. الحلول: غلاف سهمي `() => obj.method()`، أو `obj.method.bind(obj)`، أو معامل `thisArg` الذي تقبله بعض الدوال مثل `map`. وتجنّب استخدام الدالة السهمية كطريقة في كائن حرفي إن احتجت `this` الكائن، لأنه سيكون `this` للنطاق الخارجي.",
          ],
          en: [
            "An arrow function has no `this` binding of its own; `this` inside is resolved **lexically** like any variable, through the scope chain to the nearest regular function (or module). Hence `call`/`apply`/`bind` ignore `thisArg` for arrows, and `new` throws. This is ideal for callbacks inside methods because they inherit the method's `this`.",
            "When you pass a method as a callback, such as `setTimeout(obj.method)` or `arr.map(obj.method)`, the engine invokes it rather than `obj`, so `this` is lost. Fixes: an arrow wrapper `() => obj.method()`, `obj.method.bind(obj)`, or the `thisArg` parameter some functions accept like `map`. Avoid arrows as object-literal methods if you need the object's `this`, since it would be the outer scope's `this`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const timer = {
  label: "T1",
  regular() {
    return [1].map(function () { return this === undefined; });
  },
  arrowInside() {
    return [1].map(() => this.label); // inherits method's this
  },
  arrowMethod: () => typeof this, // 'this' of outer scope, not timer
};
console.log(timer.regular()); // [true] in strict, else [false]
console.log(timer.arrowInside()); // ['T1']
console.log(timer.arrowMethod()); // not the timer object

console.log(typeof globalThis); // object`,
          expectedOutput: `[ true ]
[ 'T1' ]
undefined
object`,
          explanation: {
            ar: "`map` تستدعي الدالة العادية بلا `this` فتفقده، أما السهمية فترثه. والطريقة السهمية على كائن حرفي لا تحصل على `timer`.",
            en: "`map` calls the regular function without a `this` so it is lost, while the arrow inherits it. The arrow method on an object literal does not get `timer`.",
          },
        },
        callout: {
          kind: "tip",
          title: { ar: "`globalThis` موحّد", en: "`globalThis` is universal" },
          body: {
            ar: "تختلف أسماء الكائن العام بين البيئات (`window` و`self` و`global`)، أما `globalThis` فهو الاسم القياسي في كل مكان منذ ES2020.",
            en: "The global object has different names across environments (`window`, `self`, `global`), but `globalThis` is the standard name everywhere since ES2020.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تمرير الطريقة مباشرة كـ`callback`",
          en: "Passing a method directly as a callback",
        },
        body: {
          ar: "`button.on('click', obj.handle)` يفقد `this`. استخدم `obj.handle.bind(obj)` أو غلافًا سهميًا.",
          en: "`button.on('click', obj.handle)` loses `this`. Use `obj.handle.bind(obj)` or an arrow wrapper.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على الكائن العام في الوضع غير الصارم",
          en: "Relying on the global object in sloppy mode",
        },
        body: {
          ar: "الاستدعاء المنفصل قد ينشئ متغيرات عامة بالخطأ (`this.x = 1`). فعّل `'use strict'` أو استخدم الوحدات لتحويل الخطأ إلى استثناء ظاهر.",
          en: "A detached call can accidentally create globals (`this.x = 1`). Enable `'use strict'` or use modules so the mistake becomes a visible exception.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إصلاح فقدان `this` بثلاث طرق",
          en: "Exercise: fix a lost `this` three ways",
        },
        prompt: {
          ar: "الكائن `{ n: 3, show() { return this.n } }` يُنتج `undefined` عند `const f = obj.show; f()` في الوضع الصارم. أصلحه باستخدام: `bind`، ثم غلاف سهمي، ثم `call`.",
          en: "The object `{ n: 3, show() { return this.n } }` yields an error/`undefined` for `const f = obj.show; f()` in strict mode. Fix it with `bind`, then an arrow wrapper, then `call`.",
        },
        requirements: {
          ar: ["ثلاث حلول مختلفة.", "اطبع `3` في كل حالة."],
          en: ["Three different fixes.", "Print `3` each time."],
        },
        hint: {
          ar: "`bind` تُرجع دالة جديدة، و`call` تستدعي فورًا، والغلاف السهمي يستدعي الطريقة عبر الكائن.",
          en: "`bind` returns a new function, `call` invokes immediately, and the arrow wrapper calls through the object.",
        },
        solution: {
          language: "JavaScript",
          code: `const obj = { n: 3, show() { return this.n; } };
const viaBind = obj.show.bind(obj);
const viaArrow = () => obj.show();
console.log(viaBind()); // 3
console.log(viaArrow()); // 3
console.log(obj.show.call(obj)); // 3`,
          explanation: {
            ar: "كلها تضمن أن يكون الاستدعاء بربط صريح أو ضمني صحيح.",
            en: "All ensure the call uses a correct explicit or implicit binding.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`this` يُحدَّد وقت الاستدعاء (للدوال العادية) وفق: `new` > صريح > ضمني > افتراضي.",
      "`bind` يُنتج دالة جديدة ثابتة `this`، و`call`/`apply` يستدعيان فورًا.",
      "الدوال السهمية تحل `this` لغويًا ولا تتأثر بالربط الصريح أو `new`.",
      "في الوضع الصارم يكون `this` الافتراضي `undefined`، و`globalThis` هو الاسم القياسي للكائن العام.",
    ],
    takeawaysEn: [
      "`this` is set at call time (for regular functions) by: `new` > explicit > implicit > default.",
      "`bind` produces a new function with fixed `this`; `call`/`apply` invoke immediately.",
      "Arrows resolve `this` lexically and ignore explicit binding and `new`.",
      "In strict mode default `this` is `undefined`, and `globalThis` is the standard global object name.",
    ],
    glossary: [
      {
        term: "thisArg",
        definition: {
          ar: "القيمة التي تُمرَّر إلى `call`/`apply`/`bind` لتصبح `this` داخل الدالة.",
          en: "The value passed to `call`/`apply`/`bind` that becomes `this` inside the function.",
        },
      },
      {
        term: "Lexical this",
        definition: {
          ar: "`this` الذي يُحَل من النطاق المحيط كمتغير عادي، كما في الدوال السهمية.",
          en: "A `this` resolved from the enclosing scope like a normal variable, as in arrow functions.",
        },
      },
      {
        term: "globalThis",
        definition: {
          ar: "خاصية قياسية تشير إلى الكائن العام في أي بيئة JavaScript.",
          en: "A standard property referring to the global object in any JavaScript environment.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `const user = {
  name: "Sara",
  hello() { return "Hello " + this.name; },
  later() { return [1].map(() => this.name); },
};
console.log(user.hello());
console.log(user.later());

function whoAmI() { return this && this.name; }
const other = { name: "Ali" };
console.log(whoAmI.call(other));
console.log(whoAmI.bind(other)());

function Box(v) { this.v = v; }
const b = new Box(7);
console.log(b.v, b instanceof Box);

const lost = user.hello;
try {
  console.log(lost());
} catch (e) {
  console.log("lost this:", e.name);
}
console.log(typeof globalThis);`,
    quiz: [
      {
        questionAr:
          "ما قيمة `this` داخل دالة عادية تُستدعى `f()` في الوضع الصارم؟",
        questionEn:
          "What is `this` inside a regular function called as `f()` in strict mode?",
        optionsAr: ["الكائن العام", "`null`", "`undefined`", "الدالة نفسها"],
        optionsEn: [
          "The global object",
          "`null`",
          "`undefined`",
          "The function itself",
        ],
        answer: 2,
        explanationAr:
          "الربط الافتراضي في الوضع الصارم لا يستبدل `undefined` بالكائن العام.",
        explanationEn:
          "Default binding in strict mode does not substitute the global object.",
      },
      {
        questionAr: "أي قاعدة لها أعلى أولوية؟",
        questionEn: "Which rule has the highest priority?",
        optionsAr: ["الافتراضي", "الضمني", "`new`", "التعريف اللغوي"],
        optionsEn: ["Default", "Implicit", "`new`", "Lexical definition"],
        answer: 2,
        explanationAr:
          "`new` يتجاوز حتى `bind` لأنه ينشئ كائنًا جديدًا ويجعله `this`.",
        explanationEn:
          "`new` overrides even `bind` because it creates a fresh object as `this`.",
      },
      {
        questionAr: "ماذا يحدث عند `arrow.call(obj)`؟",
        questionEn: "What happens with `arrow.call(obj)`?",
        optionsAr: [
          "يصبح `this` هو `obj`.",
          "يُرمى `TypeError`.",
          "يُتجاهل `obj` ويبقى `this` لغويًا من النطاق المحيط.",
          "يصبح `this` هو `undefined` دائمًا.",
        ],
        optionsEn: [
          "`this` becomes `obj`.",
          "A `TypeError` is thrown.",
          "`obj` is ignored and `this` stays lexical from the enclosing scope.",
          "`this` is always `undefined`.",
        ],
        answer: 2,
        explanationAr:
          "الدالة السهمية لا ربط `this` لها فلا تتأثر بـ`thisArg`.",
        explanationEn:
          "Arrow functions have no `this` binding so `thisArg` has no effect.",
      },
      {
        questionAr: "كيف تُصلح فقدان `this` في `setTimeout(obj.method, 0)`؟",
        questionEn:
          "How do you fix the lost `this` in `setTimeout(obj.method, 0)`?",
        optionsAr: [
          "`setTimeout(obj.method.bind(obj), 0)` أو غلاف سهمي.",
          "إضافة `var` قبل الدالة.",
          "تمرير `null` كوسيط ثالث.",
          "لا يمكن إصلاحه.",
        ],
        optionsEn: [
          "`setTimeout(obj.method.bind(obj), 0)` or an arrow wrapper.",
          "Adding `var` before the function.",
          "Passing `null` as a third argument.",
          "It cannot be fixed.",
        ],
        answer: 0,
        explanationAr:
          "`bind` أو الغلاف يضمن أن الاستدعاء يتم عبر `obj` فيعود الربط الصحيح.",
        explanationEn:
          "`bind` or the wrapper guarantees the call goes through `obj`, restoring the correct binding.",
      },
    ],
  },
];
