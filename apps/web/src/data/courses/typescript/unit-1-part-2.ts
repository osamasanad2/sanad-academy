import type { CourseLesson } from "@/data/course-types";

export const tsUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "typescript-functions-overloads",
    titleAr: "الدوال وتوقيعات الاستدعاء وتحميل التوقيعات وthis",
    titleEn: "Functions, Call Signatures, Overloads, and this",
    summaryAr:
      "فهم دقيق لكتابة أنواع الدوال في TypeScript 5.x، والمعاملات الاختيارية والافتراضية والمتبقية، وتوقيعات الاستدعاء، ومتى نستخدم Overloads مقابل Union Types، وكتابة أنواع رد النداء وthis.",
    summaryEn:
      "A rigorous guide to typing functions in TypeScript 5.x, including optional, default, and rest parameters, call signatures, overloads versus unions, callbacks, and explicit this typing.",
    duration: "100 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/functions.html",
    prerequisitesAr: [
      "إتقان الأنواع الأساسية والمشتركة (Unions) والتضييق (Narrowing) في TypeScript.",
      "فهم الدوال السهمية والدوال التقليدية وقيمة this في JavaScript.",
    ],
    prerequisitesEn: [
      "Fluency with primitive types, union types, and type narrowing in TypeScript.",
      "Solid understanding of arrow functions, regular functions, and runtime this binding in JavaScript.",
    ],
    objectivesAr: [
      "تصميم تواقيع دوال دقيقة بمعاملات اختيارية وافتراضية ومتبقية وإرجاع صريح.",
      "التمييز بين توقيعات التحميل الزائد (Overloads) وأنواع الاتحاد (Unions) واختيار الأنسب.",
      "كتابة أنواع دوال رد النداء (Callbacks) غير العامة والعامة مع الحفاظ على الاستدلال.",
      "ضبط نوع المعامل الوهمي this لمنع أخطاء ربط السياق أثناء التنفيذ.",
    ],
    objectivesEn: [
      "Design strict function signatures with optional, default, rest, and explicit return types.",
      "Decide accurately between function overloads and union types for polymorphic APIs.",
      "Type non-generic and generic callbacks while preserving type inference.",
      "Constrain the pseudo-parameter this to prevent context-binding bugs at runtime.",
    ],
    explanationAr: [
      "تُعدّ الدوال حجر الأساس في أي تطبيق TypeScript، غير أن قيمتها المعمارية لا تظهر إلا عندما تعبّر تواقيعها (Signatures) بدقة عن العقد بين المُستدعي والتنفيذ. في TypeScript 5.x، لا تقتصر كتابة أنواع الدوال على إضافة نوع للمعاملات وقيمة الإرجاع؛ بل تشمل تمثيل الدالة كقيمة من الدرجة الأولى عبر تعبيرات نوع الدالة وتوقيعات الاستدعاء (Call Signatures) للكائنات القابلة للاستدعاء.",
      "عند تصميم معاملات الدالة، يفرّق المترجم بوضوح بين المعامل الاختياري (`param?: T`) الذي يقبل `undefined`، والمعامل ذي القيمة الافتراضية (`param = defaultValue`) الذي يُعامل كاختياري من جهة المُستدعي ومضمون الوجود داخل جسم الدالة، والمعاملات المتبقية (`...args: T[]`) التي تجمع عدداً متغيراً من الوسائط في مصفوفة مصنّفة.",
      "عندما تقبل الدالة أنماطاً متعددة من المدخلات وتُرجع أنواعاً مرتبطة بها، يبرز قرار تصميمي محوري: هل نستخدم تحميل التوقيعات (Function Overloads) أم أنواع الاتحاد (Union Types)؟ توصي وثائق TypeScript الرسمية بتفضيل Unions كلما أمكن، لأنها أبسط في القراءة والصيانة وتدعم استدعاء الدالة بقيمة اتحاد جاهزة، بينما نلجأ إلى Overloads فقط عندما تعتمد قيمة الإرجاع بشكل حتمي على نوع الوسائط أو على عددها.",
      "أخيراً، يعالج TypeScript نقطتين شائعتين في الكود العملي: كتابة دوال رد النداء (Callbacks) دون المبالغة في استخدام المعاملات الاختيارية أو الأنواع العامة غير الضرورية، وتحديد نوع `this` صراحةً كأول معامل في التوقيع. يُحذف هذا المعامل تماماً عند الترجمة إلى JavaScript، لكنه يمنح المترجم قدرة فائقة على كشف فقدان السياق عند تمرير التوابع كدوال مستقلة.",
    ],
    explanationEn: [
      "Functions form the behavioral backbone of TypeScript applications, yet their full architectural value emerges only when their signatures accurately capture the contract between caller and implementation. In TypeScript 5.x, typing functions goes beyond annotating parameters and return values; it extends to modeling first-class functions via function type expressions and callable objects via call signatures.",
      "When specifying parameters, the compiler draws crisp semantic lines between optional parameters (`param?: T`) that may be `undefined`, default parameters (`param = defaultValue`) that appear optional to callers yet stay non-undefined inside the body, and rest parameters (`...args: T[]`) that collect variadic arguments into a typed array.",
      "Whenever a function accepts multiple input shapes and returns correlated output types, a central design choice arises: function overloads or union types? The TypeScript Handbook advises preferring unions whenever possible because they are simpler, easier to maintain, and naturally accept pre-existing union values. Overloads are reserved for cases where the return type strictly depends on the input type or argument arity.",
      "Finally, TypeScript addresses two perennial JavaScript pain points: typing callbacks without gratuitous optionality or unnecessary generics, and declaring an explicit `this` pseudo-parameter as the first parameter in a signature. That `this` parameter is completely erased in emitted JavaScript, yet it lets the compiler catch lost-context bugs before code ever runs.",
    ],
    sections: [
      {
        title: {
          ar: "توقيعات الدوال والمعاملات الاختيارية والافتراضية والمتبقية",
          en: "Function Signatures, Optional, Default, and Rest Parameters",
        },
        paragraphs: {
          ar: [
            "يمكن وصف نوع الدالة بتعبير دالة (`(a: number) => string`) أو داخل كائن بتوقيع استدعاء (`{ (a: number): string; label: string }`) عندما تحمل الدالة خصائص إضافية. ويُنصح في الواجهات العامة بتثبيت نوع الإرجاع صراحةً لمنع تغيّر العقد عن غير قصد عند تعديل التنفيذ.",
            "يؤثر وضع `strictNullChecks` مباشرة على المعاملات الاختيارية، إذ يضيف تلقائياً `| undefined` إلى نوعها. كما يشترط TypeScript أن تأتي المعاملات الاختيارية والمتبقية بعد المعاملات الإلزامية، بينما يمكن للمعامل الافتراضي أن يظهر قبل معامل إلزامي إذا مرّر المُستدعي `undefined` صراحةً.",
          ],
          en: [
            "A function type can be written as a function type expression (`(a: number) => string`) or as a call signature inside an object type (`{ (a: number): string; label: string }`) when the callable carries metadata properties. On public APIs, declaring explicit return types prevents accidental contract drift during refactoring.",
            "Under `strictNullChecks`, optional parameters automatically include `| undefined`. TypeScript also requires optional and rest parameters to follow required parameters, while a default parameter may precede a required one when callers pass `undefined` explicitly.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type TaggedFormatter = {
  (value: number, precision?: number): string;
  unit: string;
};

function formatCurrency(
  amount: number,
  currency: string = "USD",
  ...notes: string[]
): string {
  const base = \`\${amount.toFixed(2)} \${currency}\`;
  return notes.length > 0 ? \`\${base} (\${notes.join(", ")})\` : base;
}

const formatter: TaggedFormatter = Object.assign(
  (value: number, precision = 2) => \`\${value.toFixed(precision)} \${formatter.unit}\`,
  { unit: "pts" }
);

console.log(formatCurrency(120.5));
console.log(formatCurrency(99, "YER", "invoice", "paid"));
console.log(formatter(42.126, 1));`,
          explanation: {
            ar: "تُظهر الشيفرة الفرق بين توقيع الاستدعاء مع خاصية مرفقة، والمعامل الافتراضي `currency`، والمعامل المتبقي `...notes`.",
            en: "The snippet contrasts a callable object with a metadata property, a default `currency` parameter, and a variadic `...notes` rest parameter.",
          },
          expectedOutput: `120.50 USD\n99.00 YER (invoice, paid)\n42.1 pts`,
        },
      },
      {
        title: {
          ar: "تحميل التوقيعات (Overloads) مقابل أنواع الاتحاد (Unions)",
          en: "Function Overloads vs. Union Types",
        },
        paragraphs: {
          ar: [
            "في TypeScript، يتكوّن تحميل التوقيعات من توقيع واحد أو أكثر من تواقيع التحميل (Overload Signatures) يتبعها توقيع تنفيذ واحد (Implementation Signature) لا يُرى للمُستدعي. يجب أن يكون توقيع التنفيذ متوافقاً مع جميع التواقيع التي تسبقه.",
            "يقع كثير من المطورين في خطأ كتابة Overload عندما يكفي Union Type. على سبيل المثال، إذا كانت دالة تقبل `string | string[]` وتُرجع `number` (الطول)، فإن Union أبسط ويسمح بتمرير متغير نوعه `string | string[]` مباشرة، على عكس Overload الذي يفشل مع الاتحادات ما لم يُصرّح بتوقيع يغطيها.",
          ],
          en: [
            "In TypeScript, function overloads consist of one or more public overload signatures followed by a single hidden implementation signature. The implementation signature must be assignable from every preceding overload signature, and callers can only see the overload signatures.",
            "Engineers often reach for overloads when a union type is strictly better. If a function accepts `string | string[]` and always returns `number`, a single union signature works even when a caller holds a value typed as `string | string[]`, whereas separate overloads reject that union unless explicitly listed.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة بين Overloads وUnion Types",
            en: "Comparison: Function Overloads vs. Union Types",
          },
          headers: {
            ar: ["المعيار", "Union Types", "Function Overloads"],
            en: ["Criterion", "Union Types", "Function Overloads"],
          },
          rows: [
            {
              cellsAr: [
                "ترابط نوع الإرجاع بنوع الإدخال",
                "ضعيف إذا لم يُستخدم نوع شرطي",
                "دقيق ومباشر لكل حالة",
              ],
              cellsEn: [
                "Input-to-output correlation",
                "Weak without conditional types",
                "Exact and direct per case",
              ],
            },
            {
              cellsAr: [
                "تمرير متغير من نوع اتحاد جاهز",
                "مدعوم تلقائياً",
                "يفشل إلا بتوقيع اتحاد إضافي",
              ],
              cellsEn: [
                "Passing an existing union value",
                "Supported automatically",
                "Fails unless an explicit union overload exists",
              ],
            },
            {
              cellsAr: [
                "اختلاف عدد المعاملات (Arity)",
                "يُحلّ بمعاملات اختيارية فقط",
                "مثالي للعلاقات المتبادلة بين المعاملات",
              ],
              cellsEn: [
                "Different argument counts (arity)",
                "Requires loose optional params",
                "Ideal for mutually exclusive arities",
              ],
            },
            {
              cellsAr: [
                "تكلفة القراءة والصيانة",
                "منخفضة جداً",
                "أعلى وتتطلب ترتيباً دقيقاً للتواقيع",
              ],
              cellsEn: [
                "Maintenance overhead",
                "Very low",
                "Higher; overload order matters",
              ],
            },
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Prefer union when output does not depend on input branch
function getLength(input: string | readonly string[]): number {
  return input.length;
}

// Use overload when output type strictly correlates with input arity/type
function parseTimestamp(epochMs: number): Date;
function parseTimestamp(year: number, month: number, day: number): Date;
function parseTimestamp(a: number, b?: number, c?: number): Date {
  if (b !== undefined && c !== undefined) {
    return new Date(Date.UTC(a, b - 1, c));
  }
  return new Date(a);
}

console.log(getLength("sanad"));
console.log(getLength(["ts", "js"]));
console.log(parseTimestamp(2026, 12, 22).toISOString().slice(0, 10));`,
          explanation: {
            ar: "نستخدم Union لـ `getLength` لأن المخرج دائماً `number`، ونستخدم Overloads لـ `parseTimestamp` لأن عدد الوسائط المسموح إما 1 أو 3 فقط.",
            en: "We use a union for `getLength` because the output is always `number`, and overloads for `parseTimestamp` because only 1 or 3 arguments are valid.",
          },
          expectedOutput: `5\n2\n2026-12-22`,
        },
      },
      {
        title: {
          ar: "كتابة أنواع دوال رد النداء (Callbacks) ورد النداء العام",
          en: "Typing Callbacks and Generic Callbacks",
        },
        paragraphs: {
          ar: [
            "عند تعريف دالة تقبل `callback`، تجنّب جعل معاملات رد النداء اختيارية ما لم تكن تنوي استدعاءها بالفعل بدون تمريرها. فجعل الفهرس `index?: number` في `myForEach` يجبر كل مستخدم للـ callback على التحقق من وجوده بلا داعٍ.",
            "كذلك راقب نوع الإرجاع `void` في أنواع رد النداء: في TypeScript، يقبل الموضع المتوقع لـ `() => void` أي دالة حتى لو أرجعت قيمة (مثل `Array.prototype.push`)، بشرط ألا يعتمد مستدعي الـ callback على تلك القيمة. أما عند تحويل عنصر من نوع `T` إلى نوع `U`، فتُعدّ دوال رد النداء العامة (`(item: T) => U`) الأداة القياسية لبناء خطوط معالجة آمنة النوع.",
          ],
          en: [
            "When typing a callback parameter, avoid marking callback arguments as optional unless your implementation truly invokes the callback without them. Marking `index?: number` forces every caller's callback to handle `undefined` unnecessarily.",
            "Be mindful of contextual `void` return assignability: a function returning any value is assignable to `() => void` so helpers like `arr.forEach((x) => out.push(x))` compile cleanly, provided the caller ignores the returned value. For data pipelines transforming `T` into `U`, generic callbacks keep full inference across stages.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `function mapItems<T, U>(
  items: readonly T[],
  transform: (item: T, index: number) => U
): U[] {
  const result: U[] = [];
  for (let i = 0; i < items.length; i++) {
    result.push(transform(items[i], i));
  }
  return result;
}

const scores = [82, 91, 74];
const labels = mapItems(scores, (score, index) => \`#\${index + 1}:\${score >= 80 ? "PASS" : "REVIEW"}\`);

// Contextual void assignability allows concise callbacks like push()
const log: string[] = [];
labels.forEach((entry) => log.push(entry));

console.log(labels.join(" | "));
console.log(log.length);`,
          explanation: {
            ar: "يستدل المترجم تلقائياً على أن `score` من نوع `number` و`index` من نوع `number` دون كتابة أنواع يدوية عند الاستدعاء.",
            en: "The compiler contextually infers `score: number` and `index: number` without requiring redundant caller annotations.",
          },
          expectedOutput: `#1:PASS | #2:PASS | #3:REVIEW\n3`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة TypeScript الرسمية للمعاملات العامة",
            en: "Official Rule for Generic Function Parameters",
          },
          body: {
            ar: "ادفع المعامل العام للأسفل قدر الإمكان: لا تُضف معامل نوع `<T>` إذا لم يظهر في موضعين على الأقل يربط بينهما عقد الدالة (مثل مدخل ومخرج أو معاملين مترابطين).",
            en: "Push type parameters down: avoid adding a generic `<T>` unless it relates at least two values in the function signature (such as an input and an output, or two correlated parameters).",
          },
        },
      },
      {
        title: {
          ar: "تحديد نوع this والتحقق من سلامة السياق الأمني",
          en: "Explicit this Typing and Context-Safety Guarantees",
        },
        paragraphs: {
          ar: [
            "في JavaScript، تتحدد قيمة `this` ديناميكياً عند لحظة الاستدعاء لا عند لحظة التعريف. لذلك، إذا استخرجت تابعاً من كائن ومرّرته كـ callback، قد تصبح `this` غير معرّفة (`undefined` في الوضع الصارم) أو تشير إلى كائن آخر.",
            "يسمح TypeScript بكتابة `this` كأول معامل شكلي في الدالة (مثال: `function check(this: AuthContext, token: string)`). وعند كتابة دالة رد نداء لا تحتاج إلى `this` إطلاقاً، يمكنك تحديد `this: void` لمنع أي دالة تعتمد على حالة الكائن من التسرب إليها.",
          ],
          en: [
            "In JavaScript, `this` is bound dynamically at the call site rather than at declaration time. Extracting a method and passing it as a callback can therefore leave `this` as `undefined` in strict mode or pointed at an unintended receiver.",
            "TypeScript lets you declare `this` as a pseudo-parameter first in the parameter list (for example, `function check(this: AuthContext, token: string)`). Conversely, annotating a callback with `this: void` prevents methods that depend on instance state from being passed where no receiver is provided.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface Session {
  readonly userId: string;
  readonly role: "student" | "instructor";
  hasRole(this: Session, expected: Session["role"]): boolean;
}

const session: Session = {
  userId: "usr_101",
  role: "instructor",
  hasRole(this: Session, expected) {
    return this.role === expected;
  },
};

function runGuard(check: (this: void) => boolean): boolean {
  return check();
}

// Safe: bound explicitly so runtime receiver is guaranteed
console.log(session.hasRole("instructor"));
console.log(runGuard(() => session.hasRole("student")));`,
          explanation: {
            ar: "تمرير `session.hasRole` مباشرة إلى `runGuard` يولّد خطأ ترجمة لأن `this` غير متوافقة مع `this: void`؛ بينما لفه بدالة سهمية أو ربطه بـ `bind` يضمن السياق.",
            en: "Passing `session.hasRole` directly to `runGuard` fails type-checking because its `this: Session` requirement conflicts with `this: void`; wrapping it in an arrow function preserves the receiver.",
          },
          expectedOutput: `true\nfalse`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: لا تعتمد على تواقيع الأنواع وحدها لحماية الدوال",
            en: "Security Warning: Type Signatures Do Not Enforce Runtime Authorization",
          },
          body: {
            ar: "تُمحى جميع أنواع الدوال ومعامل `this` والتحميل الزائد تماماً بعد الترجمة إلى JavaScript. لذلك، إذا استدعت جهة خارجية دالة حساسة ببيانات غير مصدّقة أو سياق مزيّف، فلن يمنع TypeScript ذلك أثناء التشغيل؛ تحقّق دائماً من المدخلات وصلاحية الجلسة في وقت التشغيل.",
            en: "All parameter types, `this` annotations, and overload signatures are completely erased at compile time. Untrusted callers can still invoke JavaScript functions with forged arguments or wrong receivers at runtime; always validate inputs and session authorization at runtime.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توقيع التنفيذ غير مرئي للمُستدعي",
          en: "The Implementation Signature Is Invisible to Callers",
        },
        body: {
          ar: "عند كتابة Overloads، يرى المُستدعي تواقيع التحميل فقط. خطأ شائع هو نسيان توقيع عام ثم التعجب من رفض المترجم للوسيط رغم أن توقيع التنفيذ يقبله.",
          en: "When defining overloads, callers only see the overload signatures, never the implementation signature. A frequent bug is expecting the implementation signature to accept a union that no public overload lists.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "معاملات اختيارية في توقيع Callback",
          en: "Over-Marking Optional Parameters in Callbacks",
        },
        body: {
          ar: "لا تكتب `(item: T, index?: number) => void` إذا كانت دالتك تمرر `index` دائماً. اتركها `(item: T, index: number) => void` حتى لا تضطر دوال رد النداء لتضييق نوع `index` بلا سبب.",
          en: "Avoid writing `(item: T, index?: number) => void` when your higher-order function always passes `index`. Keeping it required lets callers use or ignore `index` cleanly without null checks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم دالة تطبيع مع تحميل تواقيع مبرّر",
          en: "Exercise 1: Correlated Overload for ID Formatting",
        },
        prompt: {
          ar: "اكتب دالة `normalizeId` تقبل إما رقماً فتُرجع نصاً بصيغة `ID-0042`، أو مصفوفة أرقام فتُرجع مصفوفة نصوص بنفس الصيغة.",
          en: "Write a `normalizeId` function that accepts either a single number and returns a string like `ID-0042`, or a number array and returns a formatted string array.",
        },
        requirements: {
          ar: [
            "عرّف توقيعي تحميل واضحين (رقم → نص، ومصفوفة أرقام → مصفوفة نصوص).",
            "استخدم توقيع تنفيذ واحداً يقبل `number | readonly number[]`.",
            "تحقق من أن الناتج يملأ الأصفار حتى 4 خانات باستخدام `padStart(4, '0')`.",
          ],
          en: [
            "Declare two explicit overload signatures (number -> string, readonly number[] -> string[]).",
            "Provide a single compatible implementation signature accepting `number | readonly number[]`.",
            "Zero-pad numeric IDs to 4 digits using `padStart(4, '0')`.",
          ],
        },
        hint: {
          ar: "استخدم `Array.isArray(input)` داخل جسم التنفيذ لتضييق نوع المدخل بأمان.",
          en: "Use `Array.isArray(input)` inside the implementation body to narrow the input safely.",
        },
        solution: {
          language: "typescript",
          code: `function normalizeId(input: number): string;
function normalizeId(input: readonly number[]): string[];
function normalizeId(input: number | readonly number[]): string | string[] {
  const format = (n: number) => \`ID-\${String(n).padStart(4, "0")}\`;
  if (Array.isArray(input)) {
    return input.map(format);
  }
  return format(input);
}

const single: string = normalizeId(42);
const batch: string[] = normalizeId([1, 25]);
console.log(single, batch);`,
          explanation: {
            ar: "يتطابق نوع الإرجاع تلقائياً مع نوع المدخل، فيُستدل على `single` كـ `string` و`batch` كـ `string[]`.",
            en: "The return type correlates directly with the input overload, inferring `single: string` and `batch: string[]`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة فلترة عامة مع التحقق من this",
          en: "Exercise 2: Generic Predicate Helper with Explicit this",
        },
        prompt: {
          ar: "أنشئ دالة `applyPolicy` تستقبل كائن سياق `PolicyContext` ودالة شرط `(this: PolicyContext, item: T) => boolean` ومصفوفة عناصر `readonly T[]`، وتُرجع العناصر المطابقة.",
          en: "Create an `applyPolicy` helper accepting a `PolicyContext`, a predicate `(this: PolicyContext, item: T) => boolean`, and a `readonly T[]`, returning the matching items.",
        },
        requirements: {
          ar: [
            "عرّف `PolicyContext` بخاصية `readonly minScore: number`.",
            "نفّذ الاستدعاء باستخدام `predicate.call(ctx, item)`.",
            "أضف تعليقاً قصيراً يوضح لماذا لا يُفضّل تمرير دالة لا تطلب السياق بطريقة تكسر `this`.",
          ],
          en: [
            "Define `PolicyContext` with `readonly minScore: number`.",
            "Invoke the predicate via `predicate.call(ctx, item)`.",
            "Ensure full generic inference for `T` at the call site.",
          ],
        },
        hint: {
          ar: "لا تحتاج لتحديد `T` يدوياً عند الاستدعاء؛ المترجم يستدله من المصفوفة `items`.",
          en: "You do not need to pass `<T>` manually at the call site; TypeScript infers it from `items`.",
        },
        solution: {
          language: "typescript",
          code: `interface PolicyContext {
  readonly minScore: number;
}

function applyPolicy<T>(
  ctx: PolicyContext,
  items: readonly T[],
  predicate: (this: PolicyContext, item: T) => boolean
): T[] {
  return items.filter((item) => predicate.call(ctx, item));
}

const results = applyPolicy(
  { minScore: 75 },
  [{ id: "a", score: 60 }, { id: "b", score: 88 }],
  function (candidate) {
    return candidate.score >= this.minScore;
  }
);

console.log(results);`,
          explanation: {
            ar: "تستخدم الدالة العادية `function` لربط `this` ديناميكياً عبر `.call(ctx, item)`، ويُستدل على نوع `candidate` تلقائياً.",
            en: "A regular function expression allows dynamic `this` binding via `.call(ctx, item)`, while `candidate` is inferred automatically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فضّل Union Types على Overloads ما لم يعتمد نوع الإرجاع أو عدد المعاملات على الفرع المختار.",
      "ثبّت أنواع الإرجاع صراحةً في الدوال العامة لتفادي تغيّر العقد أثناء إعادة الهيكلة.",
      "اكتب نوع `this` صراحةً لمنع أخطاء فقدان السياق عند تمرير التوابع كدوال رد نداء.",
      "تذكّر أن نوع `() => void` يسمح بردّ قيمة مهملة، وهو تصميم مقصود لدعم دوال مثل `push`.",
      "التحقق الثابت في TypeScript لا يغني عن التحقق الأمني من المدخلات وصلاحيات التنفيذ.",
    ],
    takeawaysEn: [
      "Prefer union types over overloads unless return type or arity strictly correlates with the input.",
      "Annotate explicit return types on public functions to prevent silent contract drift.",
      "Declare explicit `this` parameters to catch detached-method context bugs early.",
      "Remember that `() => void` permits returning a value that callers ignore.",
      "Static typing never replaces runtime validation or authorization checks.",
    ],
    glossary: [
      {
        term: "Call Signature",
        definition: {
          ar: "وصف نوع لدالة داخل نوع كائن، يتيح تمثيل دوال قابلة للاستدعاء تحمل خصائص إضافية.",
          en: "A type-level member describing how an object value can be invoked as a function while carrying properties.",
        },
      },
      {
        term: "Overload Signature",
        definition: {
          ar: "توقيع عام يصف إحدى طرق استدعاء دالة محمّلة بالزائد، دون احتواء جسم التنفيذ.",
          en: "A public signature declaring one valid way to call an overloaded function without an implementation body.",
        },
      },
      {
        term: "Contextual Typing",
        definition: {
          ar: "آلية يستدل بها المترجم على أنواع معاملات الدالة من السياق المحيط مثل توقيع دالة أعلى مرتبة.",
          en: "Type inference driven by the surrounding location, such as a callback passed to a typed higher-order function.",
        },
      },
      {
        term: "Rest Parameter",
        definition: {
          ar: "معامل مسبوق بـ `...` يجمع عدداً متغيراً من الوسائط المتبقية في مصفوفة مصنّفة.",
          en: "A parameter prefixed with `...` that gathers remaining variadic arguments into a typed array.",
        },
      },
      {
        term: "this Parameter",
        definition: {
          ar: "أول معامل شكلي في توقيع دالة يحدد نوع السياق `this` أثناء التحقق ويُمحى عند الترجمة.",
          en: "A pseudo-parameter placed first in a signature to type-check `this` binding; erased in emitted JavaScript.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `type Validator<T> = (value: T) => boolean;

function sanitize(input: string): string;
function sanitize(input: readonly string[]): string[];
function sanitize(input: string | readonly string[]): string | string[] {
  const clean = (s: string) => s.trim().toLowerCase();
  return Array.isArray(input) ? input.map(clean) : clean(input);
}

function filterValid<T>(
  items: readonly T[],
  isValid: Validator<T>,
  ...fallback: T[]
): T[] {
  const passed = items.filter(isValid);
  return passed.length > 0 ? passed : fallback;
}

const tags = sanitize(["  TypeScript ", "OVERLOADS"]);
console.log(tags);
console.log(filterValid(tags, (t) => t.length > 4, "default"));`,
    quiz: [
      {
        questionAr:
          "في دالة تستخدم Function Overloads، أي توقيع يراه المترجم للمُستدعي عند التحقق من الاستدعاءات؟",
        questionEn:
          "In a function with overloads, which signatures are visible to callers during type checking?",
        optionsAr: [
          "توقيع التنفيذ فقط",
          "تواقيع التحميل العامة فقط (Overload Signatures)",
          "تواقيع التحميل مضافة إلى توقيع التنفيذ",
          "لا يرى المترجم أياً منها إلا باستخدام as",
        ],
        optionsEn: [
          "Only the implementation signature",
          "Only the public overload signatures",
          "Both the overload signatures and the implementation signature",
          "None of them without type assertions",
        ],
        answer: 1,
        explanationAr:
          "يخفي TypeScript توقيع التنفيذ عن المُستدعي؛ ولا يُقبل إلا الاستدعاء المطابق لأحد تواقيع التحميل المعلنة.",
        explanationEn:
          "TypeScript hides the implementation signature from callers; only calls matching a declared overload signature are accepted.",
      },
      {
        questionAr:
          "متى يُفضّل استخدام Union Type بدلاً من Function Overloads؟",
        questionEn:
          "When is a union type preferred over function overloads?",
        optionsAr: [
          "عندما يختلف عدد الوسائط بشكل متبادل",
          "عندما لا يعتمد نوع الإرجاع على فرع نوع المدخل",
          "عندما نحتاج لمنع تمرير متغير من نوع اتحاد",
          "لا يُفضّل Union إطلاقاً في TypeScript 5.x",
        ],
        optionsEn: [
          "When argument counts are mutually exclusive",
          "When the return type does not depend on the input branch",
          "When callers must be prevented from passing a union variable",
          "Unions are never preferred in TypeScript 5.x",
        ],
        answer: 1,
        explanationAr:
          "توصي وثائق TypeScript بتفضيل Unions كلما أمكن لأنها أبسط وتسمح بتمرير قيم اتحاد موجودة مسبقاً دون تواقيع إضافية.",
        explanationEn:
          "The TypeScript Handbook advises preferring unions whenever possible because they are simpler and accept pre-existing union values directly.",
      },
      {
        questionAr:
          "ماذا يحدث للمعامل الشكلي `this: Session` عند ترجمة TypeScript إلى JavaScript؟",
        questionEn:
          "What happens to the pseudo-parameter `this: Session` when TypeScript compiles to JavaScript?",
        optionsAr: [
          "يتحول إلى فحص instanceof أثناء التشغيل",
          "يتحول إلى دالة bind تلقائية",
          "يُمحى تماماً من الشيفرة المترجمة",
          "يُضاف كخاصية غير قابلة للتعداد على الكائن",
        ],
        optionsEn: [
          "It compiles to a runtime instanceof check",
          "It compiles to an automatic bind call",
          "It is completely erased from the emitted JavaScript",
          "It becomes a non-enumerable property on the receiver",
        ],
        answer: 2,
        explanationAr:
          "معامل `this` أداة تحقق ثابتة فقط وقت الترجمة وتُزال تماماً في مخرجات JavaScript.",
        explanationEn:
          "The `this` pseudo-parameter exists solely for compile-time verification and is erased in emitted JavaScript.",
      },
      {
        questionAr:
          "لماذا يقبل TypeScript الدالة `(x: string) => arr.push(x)` (التي تُرجع `number`) عندما يكون المطلوب `(x: string) => void`؟",
        questionEn:
          "Why does TypeScript allow `(x: string) => arr.push(x)` (which returns `number`) where `(x: string) => void` is expected?",
        optionsAr: [
          "لأن number نوع فرعي من void",
          "بسبب قابلية إسناد الإرجاع السياقية للنوع void في دوال رد النداء",
          "لأن Array.prototype.push تُرجع undefined في TypeScript",
          "بسبب تعطيل strictNullChecks تلقائياً في الدوال السهمية",
        ],
        optionsEn: [
          "Because number is a subtype of void",
          "Because of contextual void return assignability for callbacks",
          "Because Array.prototype.push is typed as returning undefined",
          "Because strictNullChecks is disabled inside arrow functions",
        ],
        answer: 1,
        explanationAr:
          "تسمح قابلية الإسناد السياقية لـ `() => void` بتجاهل القيمة المرجعة طالما لم يُستخدم نوع الإرجاع من طرف المُستدعي.",
        explanationEn:
          "Contextual `void` assignability lets callbacks return values that the caller contractually ignores.",
      },
    ],
  },
  {
    slug: "typescript-classes-interfaces",
    titleAr: "الأصناف والواجهات ومحددات الوصول والحقول الخاصة",
    titleEn: "Classes, Interfaces, Access Modifiers, and Private Fields",
    summaryAr:
      "دراسة مقارنة لمحددات الوصول في TypeScript (`public`, `private`, `protected`, `readonly`) مقابل حقول ECMAScript الخاصة (`#field`)، واستخدام `implements` والأصناف المجردة وخصائص المعاملات.",
    summaryEn:
      "A rigorous comparison of TypeScript access modifiers (`public`, `private`, `protected`, `readonly`) versus ECMAScript `#private` fields, plus `implements`, abstract classes, and parameter properties.",
    duration: "90 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/classes.html",
    prerequisitesAr: [
      "فهم البرمجة كائنية التوجه في JavaScript (الأصناف والبوانئ والوراثة).",
      "التمييز بين الفحص وقت الترجمة والتنفيذ الفعلي في وقت التشغيل.",
    ],
    prerequisitesEn: [
      "Familiarity with JavaScript ES2022 classes, constructors, and inheritance.",
      "Clear distinction between compile-time type erasure and runtime behavior.",
    ],
    objectivesAr: [
      "التمييز الدقيق بين إخفاء TypeScript وقت الترجمة (`private`) والإخفاء الحقيقي وقت التشغيل (`#private`).",
      "تطبيق `implements` للتحقق من توافق الصنف مع عقد واجهة دون وراثة التنفيذ.",
      "تصميم أصناف مجردة (Abstract Classes) وخصائص معاملات (Parameter Properties) لثوابت البناء.",
      "منع تسرب الأسرار أو كسر الثوابت عبر فهم حدود `readonly` و`private`.",
    ],
    objectivesEn: [
      "Distinguish compile-time TypeScript `private` erasure from runtime ECMAScript `#private` encapsulation.",
      "Use `implements` to verify interface conformance without inheriting implementation.",
      "Apply abstract classes and parameter properties to enforce constructor invariants.",
      "Avoid leaking secrets or violating invariants by understanding the runtime limits of `readonly` and `private`.",
    ],
    explanationAr: [
      "توفر الأصناف (Classes) في TypeScript 5.x طبقة تعبيرية غنية فوق أصناف ECMAScript القياسية. تُستخدم محددات الوصول `public` و`protected` و`private` بالإضافة إلى `readonly` لضبط حدود القراءة والكتابة بين الكائن والأصناف المشتقة والمستخدمين الخارجيين.",
      "لكن التمييز الأهم معمارياً وأمنياً هو أن محددات TypeScript (`private`, `protected`, `readonly`) تُعدّ «خصوصية ناعمة» (Soft Privacy) تُمحى كلياً في JavaScript الناتجة. أما الحقول المسبوقة بـ `#` (ECMAScript Private Fields) فهي «خصوصية صلبة» (Hard Privacy) يفرضها محرك JavaScript نفسه وتمنع الوصول حتى عبر `Object.keys` أو الوصول الديناميكي بالأقواس.",
      "على مستوى تصميم العقود، تسمح الكلمة المفتاحية `implements` بالتحقق من أن الصنف يغطي كل خصائص وتوابع واجهة أو أكثر. ومن الجدير بالانتباه أن `implements` لا تغيّر نوع الصنف ولا تورّث أي شيفرة؛ إنها فحص تطابق فقط، حتى إن معاملات التوابع في الصنف لا ترث أنواعها تلقائياً من الواجهة ويجب كتابتها أو استدلالها.",
      "عند الحاجة لمشاركة منطق أساسي مع إجبار الأصناف الفرعية على تنفيذ خطوات محددة، نستخدم الأصناف المجردة (`abstract class`). وبالتكامل مع خصائص المعاملات (`constructor(private readonly id: string)`) والتحقق من الثوابت داخل الباني، نحصل على كائنات متينة يصعب بناؤها في حالة غير صالحة.",
    ],
    explanationEn: [
      "TypeScript 5.x layers expressive static contracts atop standard ECMAScript classes. The modifiers `public`, `protected`, `private`, and `readonly` regulate visibility and reassignability across external consumers and subclasses.",
      "The single most consequential architectural and security distinction is soft privacy versus hard privacy. TypeScript modifiers (`private`, `protected`, `readonly`) are soft: they exist only at compile time and vanish in emitted JavaScript. ECMAScript `#private` fields are hard: the JavaScript engine enforces them at runtime, hiding them from bracket access, `Object.keys`, and reflection.",
      "For contract enforcement, `implements` checks that a class conforms to one or more interfaces. Crucially, `implements` does not alter the class's type or copy implementation code—nor does it contextually type method parameters inside the class body.",
      "When subclasses share baseline logic while supplying specialized steps, `abstract class` models that template cleanly. Combined with parameter properties (`constructor(private readonly id: string)`) and constructor invariant checks, classes become hard to construct in an invalid state.",
    ],
    sections: [
      {
        title: {
          ar: "محددات الوصول مقابل الحقول الخاصة `#private`",
          en: "Access Modifiers vs. ECMAScript `#private` Fields",
        },
        paragraphs: {
          ar: [
            "يسمح TypeScript بالوصول إلى الخاصية `private` عبر الوصول بالأقواس (`instance['secret']`) في الحالات التي لا يُفعّل فيها المنع الصارم، وبالتأكيد بعد الترجمة إلى JavaScript تصبح خاصية عادية تماماً. كما أن `readonly` يمنع إعادة الإسناد في TypeScript فقط ولا يمنع تعديل الخصائص الداخلية لكائن متغير أو حذفه في JavaScript.",
            "في المقابل، ترتبط حقول `#private` بصلاحية معجمية (Lexical Scope) داخل جسم الصنف نفسه ولا تُورّث حتى للأصناف الفرعية، وتمنع أي قراءة عرضية عند تسلسل الكائن بـ `JSON.stringify`.",
          ],
          en: [
            "In TypeScript, `private` is erased after compilation, turning the field into an ordinary own property on the instance. Likewise, `readonly` blocks compile-time reassignment on the reference, not runtime mutation or property deletion.",
            "By contrast, ECMAScript `#private` fields are lexically scoped to the declaring class body, invisible even to subclasses, and excluded from `JSON.stringify` serialization by design.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة TS `private` مع ECMAScript `#private`",
            en: "Comparison: TypeScript `private` vs. ECMAScript `#private`",
          },
          headers: {
            ar: ["الخاصية", "TS `private`", "ECMAScript `#private`"],
            en: ["Characteristic", "TS `private`", "ECMAScript `#private`"],
          },
          rows: [
            {
              cellsAr: ["وقت الفرض", "الترجمة فقط (يُمحى)", "التنفيذ الفعلي (محرك JS)"],
              cellsEn: ["Enforcement time", "Compile time only (erased)", "Runtime (JS engine)"],
            },
            {
              cellsAr: ["الظهور في `Object.keys` / JSON", "نعم، خاصية عادية", "لا، مخفي كلياً"],
              cellsEn: ["Visible in `Object.keys` / JSON", "Yes, ordinary property", "No, completely hidden"],
            },
            {
              cellsAr: ["الوصول عبر `obj['field']`", "ممكن مع تحايل أو بعد الترجمة", "ممنوع نحوياً وتشغيلياً"],
              cellsEn: ["Bracket access `obj['field']`", "Possible via escape/runtime", "Syntax/runtime impossible"],
            },
            {
              cellsAr: ["الوصول من الصنف الفرعي", "ممنوع في TS (يُمحى تشغيلياً)", "ممنوع نحوياً في كلا الوقتين"],
              cellsEn: ["Subclass access", "Blocked in TS (erased at runtime)", "Statically & runtime blocked"],
            },
          ],
        },
        code: {
          language: "typescript",
          snippet: `class AccountVault {
  // Soft privacy: erased in JavaScript output
  private label: string;
  // Hard privacy: enforced by the JS runtime
  #balance: number;

  constructor(label: string, initialBalance: number) {
    if (initialBalance < 0) {
      throw new Error("Initial balance cannot be negative");
    }
    this.label = label;
    this.#balance = initialBalance;
  }

  deposit(amount: number): number {
    if (amount <= 0) throw new Error("Deposit must be positive");
    this.#balance += amount;
    return this.#balance;
  }

  getSummary(): string {
    return \`\${this.label}: \${this.#balance}\`;
  }
}

const vault = new AccountVault("Tuition", 500);
console.log(vault.deposit(150));
console.log(Object.keys(vault));`,
          explanation: {
            ar: "لاحظ أن `Object.keys(vault)` يُظهر `label` فقط بينما يظل `#balance` مخفياً كلياً عن التعداد والتسلسل.",
            en: "Notice that `Object.keys(vault)` reveals only `label`, while `#balance` remains completely hidden from enumeration.",
          },
          expectedOutput: `650\n[ 'label' ]`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا تحفظ أسراراً داخل حقول TS `private` فقط",
            en: "Security Alert: Never Rely on TS `private` to Protect Secrets",
          },
          body: {
            ar: "إذا وضعت مفتاح API أو رمز جلسة داخل `private apiKey` ثم طبعت الكائن في logs أو أرسلته عبر `JSON.stringify`، فسيظهر السر واضحاً. استخدم `#private` لإخفاء الحالة الداخلية عن التسلسل العرضي، والأهم: لا ترسل أسرار الخادم إلى الواجهة الأمامية أصلاً.",
            en: "If you store an API key or session token in `private apiKey`, logging the instance or calling `JSON.stringify` exposes it verbatim. Use `#private` to reduce accidental serialization leaks—and never ship server secrets to client bundles at all.",
          },
        },
      },
      {
        title: {
          ar: "تطبيق العقود عبر `implements` وتنبيه الاستدلال",
          en: "Contract Conformance with `implements`",
        },
        paragraphs: {
          ar: [
            "يمكن للصنف تطبيق عدة واجهات في آنٍ واحد (`class Report implements Printable, Exportable`). يعمل المترجم هنا كمدقق جودة يتأكد من وجود جميع الأعضاء المطلوبة بتوقيعاتها المتوافقة.",
            "انتبه إلى قاعدة مهمة يغفل عنها الكثيرون: `implements` لا يضيف أنواعاً تلقائية لمعاملات التوابع داخل الصنف. إذا عرّفت واجهة فيها `verify(code: string): boolean` ثم كتبت داخل الصنف `verify(code) { ... }` دون نوع لـ `code`، فسيُعامل `code` كـ `any` (ويُرفض تحت `noImplicitAny`).",
          ],
          en: [
            "A class can implement multiple interfaces simultaneously (`class Report implements Printable, Exportable`). The compiler checks that every required member is present with a compatible signature.",
            "A subtle rule trips up many developers: `implements` does not change the contextual type of the class body. If an interface declares `verify(code: string): boolean` and the class writes `verify(code) { ... }` unannotated, `code` defaults to `any` and triggers an error under `noImplicitAny`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface Serializable {
  toRecord(): Record<string, string | number>;
}

interface Identifiable {
  readonly id: string;
}

class CourseEnrollment implements Identifiable, Serializable {
  constructor(
    public readonly id: string,
    private readonly studentCode: string,
    private progress: number
  ) {}

  toRecord(): Record<string, string | number> {
    return {
      id: this.id,
      studentCode: this.studentCode,
      progress: this.progress,
    };
  }
}

const enrollment = new CourseEnrollment("enr-1", "S-204", 78);
console.log(enrollment.toRecord());`,
          explanation: {
            ar: "تجمع الشيفرة بين تطبيق واجهتين واختصار خصائص المعاملات (`public readonly id`) داخل الباني.",
            en: "The example combines multiple `implements` clauses with constructor parameter properties (`public readonly id`).",
          },
          expectedOutput: `{ id: 'enr-1', studentCode: 'S-204', progress: 78 }`,
        },
      },
      {
        title: {
          ar: "الأصناف المجردة (`abstract class`) وتوارث القالب",
          en: "Abstract Classes and Template Inheritance",
        },
        paragraphs: {
          ar: [
            "على عكس الواجهة التي تختفي كلياً في JavaScript، يجمع الصنف المجرد بين شيفرة تنفيذية مشتركة وبين توقيعات مجردة (`abstract`) لا يجوز إنشاء نسخة مباشرة منها. يضمن المترجم أن كل صنف فرعي غير مجرد ينفذ جميع الأعضاء المجردة.",
            "استخدم `override` صراحةً (يفضل تفعيل `noImplicitOverride` في `tsconfig.json`) عند إعادة تعريف تابع من الصنف الأب؛ فذلك يمنع كسر الوراثة الصامت إذا تغيّر اسم التابع في الصنف الأساسي لاحقاً.",
          ],
          en: [
            "Unlike interfaces, which are erased entirely, an abstract class mixes shared runtime behavior with `abstract` member contracts that cannot be instantiated directly. The compiler guarantees every concrete subclass implements the abstract members.",
            "Pair inheritance with the `override` keyword (and `noImplicitOverride` in `tsconfig.json`) so renaming a base method immediately flags stale subclasses rather than silently introducing a separate method.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `abstract class GradingRule {
  abstract readonly weight: number;
  abstract compute(rawScore: number): number;

  weightedScore(rawScore: number): number {
    return Number((this.compute(rawScore) * this.weight).toFixed(2));
  }
}

class QuizRule extends GradingRule {
  readonly weight = 0.3;

  override compute(rawScore: number): number {
    return Math.min(100, Math.max(0, rawScore));
  }
}

const quiz = new QuizRule();
console.log(quiz.weightedScore(85));`,
          explanation: {
            ar: "يشارك `GradingRule` منطق `weightedScore` ويُلزم `QuizRule` بتنفيذ `weight` و`compute` باستخدام `override`.",
            en: "`GradingRule` shares `weightedScore` while requiring `QuizRule` to supply `weight` and `compute` with `override`.",
          },
          expectedOutput: `25.5`,
        },
      },
      {
        title: {
          ar: "ثوابت الباني (Constructor Invariants) ومصانع الكائنات",
          en: "Constructor Invariants and Static Factory Methods",
        },
        paragraphs: {
          ar: [
            "يفيد الجمع بين `private constructor` وتابع مصنع ثابت (`static create(...)`) في فرض ثوابت المجال قبل إنشاء أي نسخة. فلا يستطيع أي مستهلك إنشاء كائن بقيم فارغة أو خارج النطاق المسموح.",
            "كما تضمن هذه التقنية مع `readonly` بقاء الكائن في حالة متسقة طوال دورة حياته، وهو نمط مثالي لكائنات القيمة (Value Objects) مثل البريد الإلكتروني أو المبلغ المالي.",
          ],
          en: [
            "Combining a `private constructor` with a static factory method (`static create(...)`) enforces domain invariants before any instance can exist. Callers cannot construct an object with empty or out-of-range values.",
            "Paired with `readonly` fields, this pattern yields immutable value objects—ideal for emails, monetary amounts, or validated slugs.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `class EmailAddress {
  private constructor(public readonly value: string) {}

  static create(raw: string): EmailAddress {
    const normalized = raw.trim().toLowerCase();
    if (!normalized.includes("@") || normalized.length < 5) {
      throw new Error("Invalid email address");
    }
    return new EmailAddress(normalized);
  }
}

const email = EmailAddress.create("  Student@Sanad.edu ");
console.log(email.value);`,
          explanation: {
            ar: "لا يمكن استدعاء `new EmailAddress(...)` مباشرة من الخارج؛ يمر كل إنشاء عبر `EmailAddress.create` للتحقق والتطبيع.",
            en: "`new EmailAddress(...)` is inaccessible externally; every instance must pass validation and normalization through `EmailAddress.create`.",
          },
          expectedOutput: `student@sanad.edu`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان أن `implements` لا يفرض أنواع المعاملات",
          en: "Assuming `implements` Contextually Types Parameters",
        },
        body: {
          ar: "لا تنسَ كتابة أنواع معاملات التوابع في الصنف الذي ينفّذ واجهة، وإلا فستحصل على خطأ `noImplicitAny` أو تسرب نوع `any`.",
          en: "Always annotate method parameters in an implementing class; `implements` only checks compatibility and does not infer parameter types.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `erasableSyntaxOnly` مع خصائص المعاملات",
          en: "Parameter Properties Emit Runtime Code",
        },
        body: {
          ar: "خصائص المعاملات (`constructor(public x: number)`) تولّد إسناد `this.x = x` في JavaScript. لذلك ترفضها أوضاع إزالة الأنواع البحتة مثل `--erasableSyntaxOnly` أو Node type stripping.",
          en: "Parameter properties (`constructor(public x: number)`) emit runtime assignments (`this.x = x`) and are rejected under `--erasableSyntaxOnly` and native Node type stripping.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صنف خزينة بمجال خاص `#token`",
          en: "Exercise 1: Hard-Private Token Store",
        },
        prompt: {
          ar: "أنشئ صنفاً باسم `ApiClientConfig` يخزّن رمز المصادقة داخل حقل خاص `#token` ويعرض تابعاً `getMaskedToken()` يُرجع آخر 4 محارف فقط.",
          en: "Create an `ApiClientConfig` class storing an auth token inside a `#token` hard-private field and exposing `getMaskedToken()` returning only the last 4 characters.",
        },
        requirements: {
          ar: [
            "ارفض أي رمز يقل طوله عن 8 محارف داخل الباني.",
            "تحقق أن `Object.keys(instance)` لا يحتوي على الرمز.",
            "عرّف خاصية `public readonly endpoint: string`.",
          ],
          en: [
            "Reject tokens shorter than 8 characters in the constructor.",
            "Verify `Object.keys(instance)` does not contain the token.",
            "Expose `public readonly endpoint: string`.",
          ],
        },
        hint: {
          ar: "استخدم `this.#token.slice(-4)` مع `padStart` لإخفاء البداية.",
          en: "Use `this.#token.slice(-4)` with `padStart` to mask the prefix.",
        },
        solution: {
          language: "typescript",
          code: `class ApiClientConfig {
  #token: string;
  public readonly endpoint: string;

  constructor(endpoint: string, token: string) {
    if (token.trim().length < 8) {
      throw new Error("Token must be at least 8 characters");
    }
    this.endpoint = endpoint;
    this.#token = token.trim();
  }

  getMaskedToken(): string {
    return \`***\${this.#token.slice(-4)}\`;
  }
}

const cfg = new ApiClientConfig("https://api.sanad.edu", "demo-token-9876");
console.log(cfg.getMaskedToken());
console.log(Object.keys(cfg));`,
          explanation: {
            ar: "تظهر `endpoint` فقط في مفاتيح الكائن بينما يظل `#token` مخفياً بالكامل أثناء التشغيل.",
            en: "Only `endpoint` appears in object keys while `#token` remains completely unenumerable at runtime.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: صنف مجرد وتنفيذ مع `override`",
          en: "Exercise 2: Abstract Notification Channel",
        },
        prompt: {
          ar: "صمم صنفاً مجرداً `NotificationChannel` بدالة مجردة `format(message: string): string` وتابع مشترك `preview(message: string): string`، ثم أنشئ صنفاً فرعياً `EmailChannel`.",
          en: "Design an abstract `NotificationChannel` with abstract `format(message: string): string` and shared `preview(message: string): string`, then implement `EmailChannel`.",
        },
        requirements: {
          ar: [
            "استخدم الكلمة المفتاحية `override` في `EmailChannel`.",
            "تحقق من عدم قبول رسالة فارغة داخل `preview`.",
          ],
          en: [
            "Use the `override` keyword in `EmailChannel`.",
            "Guard against blank messages inside `preview`.",
          ],
        },
        hint: {
          ar: "استدعِ `this.format(trimmed)` من داخل `preview`.",
          en: "Call `this.format(trimmed)` from inside `preview`.",
        },
        solution: {
          language: "typescript",
          code: `abstract class NotificationChannel {
  abstract format(message: string): string;

  preview(message: string): string {
    const trimmed = message.trim();
    if (!trimmed) throw new Error("Message cannot be empty");
    return this.format(trimmed);
  }
}

class EmailChannel extends NotificationChannel {
  override format(message: string): string {
    return \`[EMAIL] \${message}\`;
  }
}

console.log(new EmailChannel().preview("  Welcome to Sanad  "));`,
          explanation: {
            ar: "يضمن `NotificationChannel` التحقق الموحد قبل التنسيق الخاص بكل قناة.",
            en: "`NotificationChannel` guarantees shared validation before channel-specific formatting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `#private` عندما تحتاج عزلاً فعلياً وقت التشغيل ومنع تسرب الحقل إلى JSON و`Object.keys`.",
      "محددات TypeScript (`private`, `protected`, `readonly`) تُمحى بعد الترجمة وليست حدوداً أمنية.",
      "الكلمة المفتاحية `implements` تفحص التطابق فقط ولا تورّث تنفيذاً ولا تستدل على أنواع المعاملات.",
      "فعّل `noImplicitOverride` واستخدم `override` لحماية تسلسل الوراثة عند إعادة التسمية.",
      "اجمع بين `private constructor` ومصانع ثابتة لضمان عدم إنشاء كائنات في حالة غير صالحة.",
    ],
    takeawaysEn: [
      "Use `#private` for true runtime encapsulation and protection from accidental JSON/enumeration leaks.",
      "TypeScript modifiers (`private`, `protected`, `readonly`) are erased at compile time and are not security boundaries.",
      "`implements` checks conformance only—it neither inherits code nor contextually types method parameters.",
      "Enable `noImplicitOverride` and mark subclass overrides explicitly.",
      "Combine `private constructor` with static factories to guarantee valid object invariants.",
    ],
    glossary: [
      {
        term: "Hard Privacy (`#private`)",
        definition: {
          ar: "إخفاء حقيقي يفرضه محرك JavaScript وقت التشغيل ويمنع الوصول للحقل خارج الصنف المعرّف له.",
          en: "Runtime-enforced encapsulation guaranteed by the JavaScript engine, inaccessible outside the declaring class.",
        },
      },
      {
        term: "Soft Privacy (`private`)",
        definition: {
          ar: "قيد ترجمة فقط في TypeScript يُمحى تماماً في شيفرة JavaScript الناتجة.",
          en: "Compile-time-only visibility constraint in TypeScript that is completely erased in emitted JavaScript.",
        },
      },
      {
        term: "Parameter Property",
        definition: {
          ar: "صيغة مختصرة تعرّف خاصية صنف وتُسندها من معامل الباني بكتابة محدد وصول قبل المعامل.",
          en: "Shorthand syntax declaring and assigning a class field directly via a modifier on a constructor parameter.",
        },
      },
      {
        term: "Abstract Class",
        definition: {
          ar: "صنف أساسي لا يمكن إنشاء نسخة منه مباشرة، وقد يجمع تنفيذاً مشتركاً مع أعضاء مجردة.",
          en: "A base class that cannot be instantiated directly and may mix shared implementation with abstract contracts.",
        },
      },
      {
        term: "Constructor Invariant",
        definition: {
          ar: "شرط مجال يُفرض داخل الباني أو المصنع الثابت لضمان بقاء الكائن في حالة صحيحة.",
          en: "A domain rule enforced at construction time so an instance cannot enter an invalid state.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `interface Auditable {
  readonly createdAt: string;
  auditLine(): string;
}

class SecureRecord implements Auditable {
  #secretChecksum: string;
  public readonly createdAt: string;

  constructor(public readonly id: string, secretChecksum: string) {
    this.createdAt = new Date().toISOString();
    this.#secretChecksum = secretChecksum;
  }

  auditLine(): string {
    return \`\${this.id} @ \${this.createdAt} (chk:\${this.#secretChecksum.slice(0, 4)})\`;
  }
}

const rec = new SecureRecord("rec-01", "a9f8c7b6e5");
console.log(rec.auditLine());
console.log("Visible keys:", Object.keys(rec));`,
    quiz: [
      {
        questionAr:
          "أي خيار يمنع ظهور خاصية داخل `JSON.stringify(instance)` و`Object.keys(instance)` وقت التشغيل؟",
        questionEn:
          "Which syntax hides a field from `JSON.stringify(instance)` and `Object.keys(instance)` at runtime?",
        optionsAr: [
          "private secret: string",
          "protected readonly secret: string",
          "#secret: string",
          "readonly secret: string",
        ],
        optionsEn: [
          "private secret: string",
          "protected readonly secret: string",
          "#secret: string",
          "readonly secret: string",
        ],
        answer: 2,
        explanationAr:
          "حقل ECMAScript الخاص `#secret` معزول على مستوى محرك JavaScript ولا يظهر ضمن مفاتيح الكائن أو التسلسل.",
        explanationEn:
          "ECMAScript `#secret` fields are hidden by the JS engine and excluded from enumeration and JSON serialization.",
      },
      {
        questionAr:
          "ما السلوك الصحيح للعبارة `class A implements B` في TypeScript؟",
        questionEn:
          "What does `class A implements B` do in TypeScript?",
        optionsAr: [
          "تورّث شيفرة تنفيذ الدوال من B إلى A",
          "تتحقق فقط من أن A يطابق عقد B دون تغيير نوع A أو استدلال معاملات توابعه",
          "تُنشئ تحقق instanceof تلقائياً في وقت التشغيل",
          "تمنع إضافة أي خصائص إضافية إلى A",
        ],
        optionsEn: [
          "It copies method implementations from B into A",
          "It only verifies A satisfies B's contract without altering A or typing its parameters",
          "It emits runtime instanceof checks",
          "It forbids adding extra properties to A",
        ],
        answer: 1,
        explanationAr:
          "عبارة `implements` أداة فحص توافق وقت الترجمة فقط ولا تضيف سلوكاً أو تغيّر نوع معاملات التوابع داخل الصنف.",
        explanationEn:
          "`implements` is strictly a compile-time conformance check; it does not inherit code or contextually type parameters.",
      },
      {
        questionAr:
          "لماذا لا يجوز الاعتماد على `private` في TypeScript كحماية أمنية لرمز سري؟",
        questionEn:
          "Why must TypeScript `private` never be treated as a security boundary for secrets?",
        optionsAr: [
          "لأنها تُحذف تماماً عند الترجمة وتصبح خاصية عادية في JavaScript",
          "لأنها تعمل فقط مع الأصناف المجردة",
          "لأنها تمنع استخدام strictNullChecks",
          "لأنها تجعل الخاصية ثابتة (static)",
        ],
        optionsEn: [
          "Because it is completely erased at compile time into an ordinary JS property",
          "Because it only applies to abstract classes",
          "Because it disables strictNullChecks",
          "Because it turns the field into a static property",
        ],
        answer: 0,
        explanationAr:
          "تتم إزالة `private` عند الترجمة إلى JavaScript، لذا تبقى القيمة مكشوفة بالكامل في وقت التشغيل.",
        explanationEn:
          "`private` is erased during compilation, leaving the property fully exposed at runtime.",
      },
      {
        questionAr:
          "ما الفائدة العملية من تفعيل الخيار `noImplicitOverride`؟",
        questionEn:
          "What practical safeguard does `noImplicitOverride` provide?",
        optionsAr: [
          "منع الوراثة المتعددة للواجهات",
          "إلزام كتابة `override` حتى يكتشف المترجم تغيّر اسم التابع في الصنف الأساسي",
          "تحويل خصائص المعاملات تلقائياً إلى `#private`",
          "إلغاء الحاجة إلى الباني في الصنف الفرعي",
        ],
        optionsEn: [
          "Blocking multiple interface implementations",
          "Requiring `override` so renamed base methods fail loudly in subclasses",
          "Automatically converting parameter properties to `#private`",
          "Removing the need for subclass constructors",
        ],
        answer: 1,
        explanationAr:
          "مع `noImplicitOverride`، إذا أُعيدت تسمية تابع في الصنف الأب، ينبّهك المترجم فوراً في كل صنف فرعي يستخدم `override`.",
        explanationEn:
          "With `noImplicitOverride`, renaming a base method immediately flags subclasses marked with `override`.",
      },
    ],
  },
  {
    slug: "typescript-generics-constraints",
    titleAr: "الأنواع العامة والقيود والاستدلال والتباين",
    titleEn: "Generics, Constraints, Inference, and Variance Intuition",
    summaryAr:
      "بناء واجهات برمجية قابلة لإعادة الاستخدام وآمنة النوع عبر الدوال والواجهات والأصناف العامة، والقيود (`extends`)، والوصول المفهرس (`keyof` و`T[K]`)، والقيم الافتراضية، وفهم التباين (Variance).",
    summaryEn:
      "Building reusable, type-safe APIs using generic functions, interfaces, and classes, `extends` constraints, `keyof` and indexed access `T[K]`, default type parameters, and variance intuition.",
    duration: "85 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/generics.html",
    prerequisitesAr: [
      "فهم أنواع الدوال والكائنات والواجهات والأصناف في TypeScript.",
      "إتقان استخدام أنواع الاتحاد (Unions) والتضييق.",
    ],
    prerequisitesEn: [
      "Comfort with TypeScript functions, object types, interfaces, and classes.",
      "Familiarity with union types and type narrowing.",
    ],
    objectivesAr: [
      "كتابة دوال وواجهات وأصناف عامة تحافظ على دقة النوع دون اللجوء إلى `any`.",
      "تقييد المعاملات العامة بـ `extends` وربط المفاتيح بقيمها عبر `keyof` و`T[K]`.",
      "استخدام المعاملات العامة الافتراضية لتبسيط تجربة المستدعي.",
      "فهم حدس التباين (Covariance / Contravariance) والتحقق التشغيلي من حمولات API العامة.",
    ],
    objectivesEn: [
      "Author generic functions, interfaces, and classes that preserve type precision without `any`.",
      "Constrain type parameters with `extends` and link keys to value types via `keyof` and `T[K]`.",
      "Provide default generic parameters to keep API ergonomics clean.",
      "Build practical intuition for covariance and contravariance, plus runtime validation for generic API payloads.",
    ],
    explanationAr: [
      "الأنواع العامة (Generics) هي أداة TypeScript لبناء شيفرة قابلة لإعادة الاستخدام دون التضحية بأمان الأنواع. فبدلاً من إرجاع `any` أو تكرار الدالة لكل نوع، نربط بين المدخلات والمخرجات عبر معامل نوع مثل `<T>` يحتفظ بهوية النوع الفعلية التي مرّرها المُستدعي.",
      "غير أن النوع العام غير المقيّد (`<T>`) لا يضمن وجود أي خاصية عليه؛ وهنا تأتي القيود (`T extends Constraint`). وعند دمج `extends` مع المعامل `keyof` ونوع الوصول المفهرس `T[K]`، نستطيع التعبير عن علاقات دقيقة مثل: «المفتاح `K` يجب أن ينتمي فعلاً إلى مفاتيح الكائن `T`، وقيمة الإرجاع هي بالضبط نوع تلك الخاصية».",
      "كما تسمح المعاملات العامة الافتراضية (`<TData = unknown, TError = Error>`) بتبسيط استهلاك المكتبات والواجهات البرمجية في الحالات الشائعة، مع إبقاء الباب مفتوحاً لتخصيص الأنواع عند الحاجة. ويستطيع المترجم أيضاً استدلال الأنواع العامة تلقائياً في أغلب الاستدعاءات دون إرهاق المطور.",
      "وأخيراً، يساعد حدس التباين (Variance) في فهم سبب نجاح أو فشل إسناد الأنواع العامة: فالمُنتجات (قراءة/إرجاع القيم) متغيرة طردياً (Covariant)، بينما المُستهلكات (معاملات الدوال) متغيرة عكسياً (Contravariant) تحت `strictFunctionTypes`. وتذكّر أن `<T>` في دوال جلب البيانات من الشبكة وعدٌ ثابت فقط ويجب التحقق منه تشغيلياً.",
    ],
    explanationEn: [
      "Generics are TypeScript's core mechanism for reusable, type-safe abstractions. Instead of falling back to `any` or duplicating logic per type, a type parameter `<T>` threads the caller's concrete type cleanly from inputs to outputs.",
      "An unconstrained `<T>` guarantees almost nothing about its structure; `extends` constraints restore the minimum contract required by your implementation. Pairing `extends` with `keyof` and indexed access `T[K]` lets you state exact relationships: key `K` must exist on `T`, and the return value has precisely the type stored at `T[K]`.",
      "Default generic parameters (`<TData = unknown, TError = Error>`) keep common call sites concise while preserving full customizability for advanced consumers. Coupled with strong type inference, callers rarely need to spell out angle brackets explicitly.",
      "Finally, variance intuition explains assignability for generic containers: output positions (producers) are covariant, while function parameter positions (consumers) are contravariant under `strictFunctionTypes`. Crucially, a generic `fetchJson<T>()` return type is only a compile-time assertion until validated at runtime.",
    ],
    sections: [
      {
        title: {
          ar: "الدوال والواجهات والأصناف العامة واستدلال المترجم",
          en: "Generic Functions, Interfaces, and Classes",
        },
        paragraphs: {
          ar: [
            "يمكن تعريف المعاملات العامة على الدوال والواجهات والأسماء المستعارة والأصناف. يُفضّل اختيار أسماء دالة مثل `TItem` أو `TKey` في الواجهات المعقدة بدلاً من `T, U, V` لتحسين قابلية القراءة.",
            "يعتمد الاستدلال على موقع القيمة في الاستدعاء. فإذا مرّرت مصفوفة أرقام إلى `firstElement(nums)`، يستدل TypeScript تلقائياً على `T = number` ويُرجع `number | undefined` (مع أخذ احتمالية المصفوفة الفارغة بعين الاعتبار).",
          ],
          en: [
            "Type parameters work uniformly across functions, interfaces, type aliases, and classes. In multi-parameter public APIs, descriptive names like `TItem` and `TKey` improve readability over bare `T, U, V`.",
            "TypeScript infers type arguments directly from call-site values. Passing a number array to `firstElement(nums)` infers `T = number` and preserves the empty-array case as `number | undefined`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface PageResult<TItem> {
  readonly items: readonly TItem[];
  readonly total: number;
}

class MemoryStore<TEntity extends { readonly id: string }> {
  private readonly records = new Map<string, TEntity>();

  save(entity: TEntity): void {
    this.records.set(entity.id, entity);
  }

  getAll(): PageResult<TEntity> {
    const items = Array.from(this.records.values());
    return { items, total: items.length };
  }
}

const store = new MemoryStore<{ readonly id: string; title: string }>();
store.save({ id: "c1", title: "TypeScript Fundamentals" });
console.log(store.getAll());`,
          explanation: {
            ar: "يضمن القيد `{ readonly id: string }` أن أي كيان يخزنه `MemoryStore` يملك معرّفاً نصياً للقراءة فقط مع الحفاظ على بقية حقوله.",
            en: "The constraint `{ readonly id: string }` guarantees every stored entity carries a string `id` while preserving all additional fields.",
          },
          expectedOutput: `{ items: [ { id: 'c1', title: 'TypeScript Fundamentals' } ], total: 1 }`,
        },
      },
      {
        title: {
          ar: "القيود (`extends`) و`keyof` والوصول المفهرس `T[K]`",
          en: "Constraints, `keyof`, and Indexed Access (`T[K]`)",
        },
        paragraphs: {
          ar: [
            "تتيح الدالة `pluckProperty<T, K extends keyof T>(obj: T, key: K): T[K]` قراءة أي خاصية من كائن دون السماح بأسماء مفاتيح خاطئة، وبنوع إرجاع مطابق تماماً لتلك الخاصية.",
            "هذا النمط شائع في بناء أدوات الترتيب (`sortBy`)، ومخططات الجداول، وتحديثات الحالة الجزئية في تطبيقات الويب.",
          ],
          en: [
            "The signature `getProperty<T, K extends keyof T>(obj: T, key: K): T[K]` rejects misspelled keys at compile time and returns the exact property type for that key.",
            "This pattern powers type-safe sorting helpers (`sortBy`), table column definitions, and immutable state updaters across modern web codebases.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

function groupByKey<T, K extends keyof T>(
  items: readonly T[],
  key: K
): Map<T[K], T[]> {
  const groups = new Map<T[K], T[]>();
  for (const item of items) {
    const groupKey = item[key];
    const bucket = groups.get(groupKey) ?? [];
    bucket.push(item);
    groups.set(groupKey, bucket);
  }
  return groups;
}

const lessons = [
  { slug: "ts-1", level: "core" },
  { slug: "ts-2", level: "advanced" },
  { slug: "ts-3", level: "core" },
];

console.log(getProperty(lessons[0], "slug"));
console.log(groupByKey(lessons, "level").get("core")?.length);`,
          explanation: {
            ar: "يُستدل على نتيجة `getProperty(lessons[0], 'slug')` بأنها `string`، بينما مفتاح الـ `Map` في `groupByKey` هو نوع `level` بالضبط.",
            en: "`getProperty(lessons[0], 'slug')` infers `string`, and the `Map` keys in `groupByKey` match the exact type of `level`.",
          },
          expectedOutput: `ts-1\n2`,
        },
      },
      {
        title: {
          ar: "المعاملات الافتراضية وحدس التباين (Variance Intuition)",
          en: "Default Generic Parameters and Variance Intuition",
        },
        paragraphs: {
          ar: [
            "تقلل المعاملات الافتراضية (`type ApiResponse<T = unknown>`) من تكرار كتابة الأنواع عند استهلاك الاستجابات العامة، وتعمل بالطريقة نفسها تماماً التي تعمل بها القيم الافتراضية لمعاملات الدوال.",
            "لفهم التباين عملياً: إذا كان `Instructor` نوعاً فرعياً من `User`، فإن `readonly User[]` أو `() => User` يقبل `Instructor` (تباين طردي / Covariance لأن القيمة تخرج فقط). أما `(u: User) => void` فلا يُقبل حيث يُتوقع `(i: Instructor) => void`؟ بل العكس: يمكن تمرير معالج عام `(u: User) => void` إلى موضع يتوقع `(i: Instructor) => void` (تباين عكسي / Contravariance لأن القيمة تدخل فقط).",
          ],
          en: [
            "Default type parameters (`type ApiResponse<T = unknown>`) reduce boilerplate at call sites, behaving just like default parameter values for functions.",
            "For variance intuition: suppose `Instructor` is a subtype of `User`. A producer such as `() => Instructor` is assignable to `() => User` (covariant: output position). A consumer such as `(u: User) => void` is assignable to `(i: Instructor) => void` (contravariant: input position), because a handler that handles any `User` can safely handle an `Instructor`.",
          ],
        },
        table: {
          title: {
            ar: "ملخص حدس التباين في TypeScript",
            en: "Variance Intuition Summary in TypeScript",
          },
          headers: {
            ar: ["الموضع", "النوع", "قاعدة الإسناد (حيث `Sub` فرعي من `Super`)"],
            en: ["Position", "Variance", "Assignability (`Sub extends Super`)"],
          },
          rows: [
            {
              cellsAr: ["قيمة إرجاع / قراءة فقط", "طردي (Covariant)", "`Producer<Sub>` → `Producer<Super>`"],
              cellsEn: ["Return / readonly output", "Covariant", "`Producer<Sub>` -> `Producer<Super>`"],
            },
            {
              cellsAr: ["معامل دالة (إدخال)", "عكسي (Contravariant)", "`Consumer<Super>` → `Consumer<Sub>`"],
              cellsEn: ["Function parameter input", "Contravariant", "`Consumer<Super>` -> `Consumer<Sub>`"],
            },
            {
              cellsAr: ["قراءة وكتابة معاً", "ثابت (Invariant)", "لا يُسند أحد الاتجاهين بأمان"],
              cellsEn: ["Mutable read & write", "Invariant", "Neither direction is safely assignable"],
            },
          ],
        },
        code: {
          language: "typescript",
          snippet: `type ApiResult<TData = unknown, TError = string> =
  | { readonly ok: true; readonly data: TData }
  | { readonly ok: false; readonly error: TError };

interface User {
  readonly id: string;
}
interface Instructor extends User {
  readonly department: string;
}

type Handler<in T> = (value: T) => void;
type Producer<out T> = () => T;

const logUser: Handler<User> = (u) => console.log("user:", u.id);
// Contravariant: Handler<User> fits where Handler<Instructor> is expected
const handleInstructor: Handler<Instructor> = logUser;
const produceInstructor: Producer<Instructor> = () => ({ id: "i-1", department: "CS" });
// Covariant: Producer<Instructor> fits where Producer<User> is expected
const produceUser: Producer<User> = produceInstructor;

const result: ApiResult<number> = { ok: true, data: 42 };
handleInstructor({ id: "i-9", department: "SE" });
console.log(produceUser().id, result.ok ? result.data : result.error);`,
          explanation: {
            ar: "يوضح TypeScript 4.7+ التباين صراحةً بتعليقي `in` (عكسي) و`out` (طردي)؛ وهذا يسرّع الفحص ويمنع أخطاء الإسناد الدقيقة.",
            en: "Explicit `in` (contravariant) and `out` (covariant) annotations document variance intent and help the compiler catch unsafe assignments.",
          },
          expectedOutput: `user: i-9\ni-1 42`,
        },
      },
      {
        title: {
          ar: "تصميم API عامة آمنة مع التحقق التشغيلي",
          en: "Designing Reusable Generic APIs with Runtime Validation",
        },
        paragraphs: {
          ar: [
            "الخطأ الأمني الأكثر شيوعاً مع Generics هو كتابة `async function fetchJson<T>(url: string): Promise<T>` وإرجاع `response.json() as Promise<T>`. هذا الإسناد يوهم المترجم بأن الخادم التزم بالعقد، بينما أي حقل ناقص أو مزيّف سيمر بلا كشف!",
            "التصميم السليم يمرّر دالة حراسة نوع (Type Guard / Parser) `(raw: unknown) => raw is T` تتحقق من البيانات الفعلية القادمة من الشبكة قبل إرجاع `T`.",
          ],
          en: [
            "The most common security flaw with generics is writing `async function fetchJson<T>(url: string): Promise<T>` and returning `response.json() as Promise<T>`. That assertion silences the compiler without checking a single field at runtime.",
            "A resilient generic API requires a runtime guard or parser `(raw: unknown) => raw is T`, validating the untrusted payload before promoting it to `T`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type Guard<T> = (value: unknown) => value is T;

function parsePayload<T>(raw: unknown, guard: Guard<T>): T {
  if (!guard(raw)) {
    throw new Error("Invalid payload shape received at runtime");
  }
  return raw;
}

interface CourseSummary {
  readonly slug: string;
  readonly hours: number;
}

function isCourseSummary(value: unknown): value is CourseSummary {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.slug === "string" &&
    typeof candidate.hours === "number" &&
    Number.isFinite(candidate.hours)
  );
}

const validated = parsePayload({ slug: "typescript", hours: 12 }, isCourseSummary);
console.log(validated);`,
          explanation: {
            ar: "لا يُرجع `parsePayload<T>` نوع `T` إلا بعد نجاح الحارس التشغيلي `guard(raw)` على القيمة المجهولة `unknown`.",
            en: "`parsePayload<T>` refuses to promote `unknown` into `T` unless the runtime guard confirms the payload structure.",
          },
          expectedOutput: `{ slug: 'typescript', hours: 12 }`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: Generic `<T>` لا يفحص JSON القادم من الشبكة",
            en: "Security Warning: Generic `<T>` Does Not Validate Network JSON",
          },
          body: {
            ar: "تُمحى `<T>` بالكامل بعد الترجمة؛ استخدام `as T` على استجابة API أو مدخلات المستخدم يفتح ثغرة ثقة عمياء (Implicit Trust). استقبل المدخلات الخارجية كـ `unknown` وتحقق منها تشغيلياً دائماً.",
            en: "Type parameter `<T>` is erased after compilation. Asserting `as T` on API responses or user input creates an implicit-trust flaw. Always treat external payloads as `unknown` and validate them at runtime.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الإفراط في استخدام Generics بلا علاقة بين المعاملات",
          en: "Gratuitous Generics with No Type Relationship",
        },
        body: {
          ar: "إذا ظهر `<T>` مرة واحدة فقط في توقيع دالة مثل `function log<T>(x: T): void`، فاستخدم `unknown` أو نوعاً مباشراً بدلاً من تعقيد التوقيع.",
          en: "If `<T>` appears only once in a signature like `function log<T>(x: T): void`, prefer `unknown` or a concrete type instead of unnecessary genericity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الثقة العمياء في `response.json() as T`",
          en: "Blindly Asserting `response.json() as T`",
        },
        body: {
          ar: "التحويل القسري `as T` لا يغيّر البيانات في وقت التشغيل ولا يمنع الأخطاء عند تغيّر استجابة الخادم. اربطه دائماً بحارس نوع أو مكتبة تحقق.",
          en: "Casting `as T` performs zero runtime verification. Always pair generic deserialization helpers with a runtime type guard or schema validator.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: دالة `pick` آمنة النوع عبر `keyof`",
          en: "Exercise 1: Type-Safe `pick` Helper",
        },
        prompt: {
          ar: "اكتب دالة `pick<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K>` تُرجع كائناً جديداً يحتوي فقط على المفاتيح المطلوبة.",
          en: "Write a `pick<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K>` helper returning a new object containing only the requested keys.",
        },
        requirements: {
          ar: [
            "ارفض أي مفتاح غير موجود في `T` أثناء الترجمة.",
            "لا تعدّل الكائن الأصلي `obj`.",
          ],
          en: [
            "Reject keys not present on `T` at compile time.",
            "Do not mutate the original `obj`.",
          ],
        },
        hint: {
          ar: "ابدأ بكائن `{} as Pick<T, K>` ثم املأه داخل حلقة `for...of`.",
          en: "Initialize `const out = {} as Pick<T, K>` and assign each key inside a `for...of` loop.",
        },
        solution: {
          language: "typescript",
          code: `function pick<T extends object, K extends keyof T>(
  obj: T,
  keys: readonly K[]
): Pick<T, K> {
  const result = {} as Pick<T, K>;
  for (const key of keys) {
    result[key] = obj[key];
  }
  return result;
}

const user = { id: "u1", name: "Tariq", passwordHash: "secret" };
const publicUser = pick(user, ["id", "name"]);
console.log(publicUser);`,
          explanation: {
            ar: "نوع `publicUser` هو `{ id: string; name: string }` دون حقل `passwordHash`.",
            en: "The inferred type of `publicUser` is `{ id: string; name: string }`, omitting `passwordHash`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فك تغليف مصنّف باستخدام حارس نوع عام",
          en: "Exercise 2: Generic Safe Array Parser",
        },
        prompt: {
          ar: "اكتب دالة `parseArray<T>(raw: unknown, itemGuard: (v: unknown) => v is T): T[]` تتحقق من أن `raw` مصفوفة وأن كل عنصر فيها يطابق الحارس.",
          en: "Write `parseArray<T>(raw: unknown, itemGuard: (v: unknown) => v is T): T[]` verifying that `raw` is an array and every element satisfies the guard.",
        },
        requirements: {
          ar: [
            "ارمِ خطأ إذا لم تكن `raw` مصفوفة أو إذا فشل أي عنصر في الحارس.",
            "استخدم `Array.isArray(raw)` لتضييق `unknown`.",
          ],
          en: [
            "Throw an error if `raw` is not an array or if any element fails `itemGuard`.",
            "Narrow `unknown` via `Array.isArray(raw)`.",
          ],
        },
        hint: {
          ar: "يمكنك التحقق بـ `if (!itemGuard(item)) throw new Error(...)` داخل الحلقة.",
          en: "Validate each element with `if (!itemGuard(item)) throw new Error(...)` in a loop.",
        },
        solution: {
          language: "typescript",
          code: `function parseArray<T>(
  raw: unknown,
  itemGuard: (value: unknown) => value is T
): T[] {
  if (!Array.isArray(raw)) {
    throw new Error("Expected an array");
  }
  const output: T[] = [];
  for (const item of raw) {
    if (!itemGuard(item)) {
      throw new Error("Array element failed runtime validation");
    }
    output.push(item);
  }
  return output;
}

const isString = (v: unknown): v is string => typeof v === "string";
console.log(parseArray(["ts", "generics"], isString));`,
          explanation: {
            ar: "تحمي الدالة التطبيق من استلام مصفوفة تحوي عناصر غير متوقعة في وقت التشغيل.",
            en: "The helper guards applications against arrays containing unexpected runtime element types.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم Generics عندما يربط معامل النوع بين مدخل ومخرج أو بين معاملين على الأقل.",
      "اربط المفاتيح بقيمها باستخدام `K extends keyof T` وإرجاع `T[K]` لمنع أخطاء الكتابة.",
      "استفد من المعاملات العامة الافتراضية لتحسين قابلية استخدام الواجهات البرمجية.",
      "مواضع الإرجاع طردية التباين (Covariant) ومواضع معاملات الدوال عكسية التباين (Contravariant).",
      "تحقق تشغيلياً دائماً من الحمولات القادمة من الشبكة قبل ترقيتها من `unknown` إلى `T`.",
    ],
    takeawaysEn: [
      "Introduce a generic type parameter only when it relates two or more positions in the signature.",
      "Link object keys to values with `K extends keyof T` and indexed access `T[K]`.",
      "Use default generic parameters to keep common call sites concise.",
      "Output positions are covariant while function parameter positions are contravariant.",
      "Always validate external network payloads at runtime before promoting `unknown` to `T`.",
    ],
    glossary: [
      {
        term: "Generic Constraint",
        definition: {
          ar: "شرط يُكتب بصيغة `T extends U` ليضمن توفر خصائص أو بنية دنيا في المعامل العام.",
          en: "A bound written as `T extends U` guaranteeing a minimum shape or contract on a type parameter.",
        },
      },
      {
        term: "Indexed Access Type (`T[K]`)",
        definition: {
          ar: "نوع يستخرج نوع الخاصية المسماة `K` داخل النوع `T`.",
          en: "A lookup type that resolves to the type of property `K` on type `T`.",
        },
      },
      {
        term: "keyof Operator",
        definition: {
          ar: "معامل على مستوى الأنواع يُنتج اتحاداً بجميع أسماء مفاتيح النوع المعطى.",
          en: "A type-level operator yielding the union of all property keys of a given type.",
        },
      },
      {
        term: "Covariance",
        definition: {
          ar: "تباين طردي يحافظ على اتجاه الوراثة في مواضع الإرجاع والقراءة فقط.",
          en: "Variance preserving subtype direction in read-only/output (producer) positions.",
        },
      },
      {
        term: "Contravariance",
        definition: {
          ar: "تباين عكسي يعكس اتجاه الوراثة في مواضع معاملات الدوال (المستهلكات).",
          en: "Variance reversing subtype direction in function parameter (consumer) positions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `type KeySelector<T, K extends keyof T> = (obj: T, key: K) => T[K];

function pluck<T, K extends keyof T>(
  items: readonly T[],
  key: K,
  select: KeySelector<T, K> = (obj, k) => obj[k]
): Array<T[K]> {
  return items.map((item) => select(item, key));
}

const modules = [
  { id: 1, title: "Functions" },
  { id: 2, title: "Classes" },
  { id: 3, title: "Generics" },
];

console.log(pluck(modules, "id"));
console.log(pluck(modules, "title"));`,
    quiz: [
      {
        questionAr:
          "ما نوع الإرجاع المستدل من `function get<T, K extends keyof T>(obj: T, key: K): T[K]` عند استدعائها بـ `get({ name: 'Ali', age: 21 }, 'age')`؟",
        questionEn:
          "What return type is inferred from `get({ name: 'Ali', age: 21 }, 'age')` when `get` is typed as `<T, K extends keyof T>(obj: T, key: K): T[K]`?",
        optionsAr: ["string | number", "number", "unknown", "keyof T"],
        optionsEn: ["string | number", "number", "unknown", "keyof T"],
        answer: 1,
        explanationAr:
          "يستدل المترجم على `K = 'age'`، وبذلك يُحسم النوع المفهرس `T['age']` إلى `number` بدقة.",
        explanationEn:
          "TypeScript infers `K = 'age'`, resolving the indexed access type `T['age']` precisely to `number`.",
      },
      {
        questionAr:
          "لماذا يُقبل إسناد `Handler<User>` إلى `Handler<Instructor>` إذا كان `Instructor` نوعاً فرعياً من `User`؟",
        questionEn:
          "Why is `Handler<User>` assignable to `Handler<Instructor>` when `Instructor` extends `User`?",
        optionsAr: [
          "لأن معاملات الدوال متغيرة عكسياً (Contravariant)",
          "لأن معاملات الدوال متغيرة طردياً (Covariant)",
          "لأن Generics تُعامل كـ any في المعاملات",
          "لأن Instructor يحتوي على خصائص أقل من User",
        ],
        optionsEn: [
          "Because function parameters are contravariant",
          "Because function parameters are covariant",
          "Because generics widen to any inside parameters",
          "Because Instructor has fewer properties than User",
        ],
        answer: 0,
        explanationAr:
          "أي دالة تستطيع معالجة `User` عام تستطيع بأمان معالجة `Instructor` الأخص، وهذا هو التباين العكسي.",
        explanationEn:
          "A function capable of handling any `User` can safely handle a more specific `Instructor`; this is contravariance.",
      },
      {
        questionAr:
          "ما المخاطرة الأمنية في كتابة `async function load<T>(url: string): Promise<T>` مع `return res.json() as Promise<T>`؟",
        questionEn:
          "What is the security risk of `async function load<T>(url: string): Promise<T>` returning `res.json() as Promise<T>`?",
        optionsAr: [
          "تُبطئ عملية التصيير في المتصفح",
          "لا يوجد أي تحقق في وقت التشغيل من تطابق بيانات الشبكة مع `T`",
          "تمنع استخدام await مع الدالة",
          "تُحوّل الاستجابة إلى نص تلقائياً",
        ],
        optionsEn: [
          "It slows down browser rendering",
          "It performs zero runtime validation that network JSON matches `T`",
          "It prevents calling the function with await",
          "It automatically stringifies the response",
        ],
        answer: 1,
        explanationAr:
          "النوع `<T>` يُمحى بعد الترجمة؛ لذا فإن `as Promise<T>` يمنح ثقة وهمية تجاه مدخلات خارجية غير موثوقة.",
        explanationEn:
          "Type `<T>` is erased at compile time, so `as Promise<T>` creates false confidence over untrusted external payloads.",
      },
      {
        questionAr:
          "ما فائدة المعامل العام الافتراضي مثل `interface Response<T = unknown>`؟",
        questionEn:
          "What is the benefit of a default generic parameter like `interface Response<T = unknown>`?",
        optionsAr: [
          "يجبر كل مستدعٍ على كتابة `<T>` صراحةً",
          "يتيح استخدام `Response` دون معامل نوع عند الاكتفاء بالقيمة الافتراضية",
          "يجعل جميع خصائص `T` اختيارية تلقائياً",
          "يمنع تمرير أي نوع غير `unknown`",
        ],
        optionsEn: [
          "It forces every caller to specify `<T>` explicitly",
          "It allows using `Response` without a type argument when the default suffices",
          "It automatically makes all properties of `T` optional",
          "It forbids passing any type other than `unknown`",
        ],
        answer: 1,
        explanationAr:
          "يعمل النوع الافتراضي للمعامل العام مثل القيمة الافتراضية لمعامل الدالة، مما يقلل التكرار في مواضع الاستخدام الشائعة.",
        explanationEn:
          "Default generic parameters work like default function parameters, reducing boilerplate in common call sites.",
      },
    ],
  },
];
