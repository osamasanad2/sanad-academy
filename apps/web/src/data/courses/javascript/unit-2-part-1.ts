import type { CourseLesson } from "@/data/course-types";

export const jsUnit2Part1: CourseLesson[] = [
  {
    slug: "arrays-core",
    titleAr:
      "المصفوفات في العمق: الكائن الغريب (Exotic Object)، المصفوفات الكثيفة والمتناثرة، الدوال المعدِّلة وغير المعدِّلة، ومزالق الترتيب",
    titleEn:
      "Arrays Core: exotic object internals, dense vs sparse arrays, mutating vs non-mutating methods, and sorting pitfalls",
    summaryAr:
      "كيف يعامل معيار ECMA-262 المصفوفة ككائن غريب ذي ثوابت صارمة لخاصية `length`، والفرق بين المصفوفات الكثيفة والمتناثرة ذات الفجوات، والمقارنة بين الدوال المعدِّلة وغير المعدِّلة (بما فيها دوال ES2023 مثل `toSorted` و`toSpliced` و`toReversed` و`with`)، والفهرسة السالبة عبر `at()`، ومزالق `sort()`، وتكلفة الأداء O(1) مقابل O(n).",
    summaryEn:
      "How ECMA-262 specifies arrays as exotic objects with strict `length` invariants, dense vs sparse (holey) arrays, mutating vs non-mutating methods (including ES2023 `toSorted`, `toSpliced`, `toReversed`, and `with`), negative indexing with `at()`, `sort()` pitfalls, and O(1) vs O(n) algorithmic costs.",
    duration: "50 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array",
    prerequisitesAr: [
      "الوحدة الأولى: الأنواع الثمانية، القيم الأولية مقابل المراجع، الدوال، والحلقات، والوضع الصارم.",
    ],
    prerequisitesEn: [
      "Unit 1: the eight types, primitives vs references, functions, loops, and strict mode.",
    ],
    objectivesAr: [
      "تفسير كيف تمثّل ECMA-262 المصفوفة كـ Array Exotic Object، وتحديد تعريف فهرس المصفوفة وثوابت الخاصية `length`.",
      "التمييز بين المصفوفات الكثيفة (Dense) والمتناثرة (Sparse/Holey)، وكيف يتعامل `in` والمحرّك مع الفجوات.",
      "الاختيار الصحيح بين الدوال المعدِّلة (`push/pop/shift/unshift/splice`) وغير المعدِّلة (`slice/concat/toSpliced/toReversed/toSorted/with`) و`at()`.",
      "تجنّب مزالق `sort()` الافتراضية وكتابة دالة مقارنة (Comparator) صحيحة ومستقرة مع فهم تكلفة الأداء O(1) مقابل O(n).",
    ],
    objectivesEn: [
      "Explain how ECMA-262 models arrays as Array Exotic Objects, defining valid array indices and `length` invariants.",
      "Distinguish dense arrays from sparse (holey) arrays, and verify holes using the `in` operator.",
      "Choose accurately between mutating methods (`push/pop/shift/unshift/splice`) and non-mutating alternatives (`slice/concat/toSpliced/toReversed/toSorted/with`), plus `at()`.",
      "Avoid default `sort()` pitfalls by writing valid, stable comparators and reasoning about O(1) vs O(n) costs.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "بنية المصفوفة الداخلية: Array Exotic Object وثوابت `length`",
          en: "Array internals: Array Exotic Object and `length` invariants",
        },
        paragraphs: {
          ar: [
            "في معيار **ECMA-262** ليست المصفوفة بنية بيانات مستقلة عن الكائنات؛ بل هي **كائن غريب (`Array Exotic Object`)** يختلف عن الكائن العادي في سلوك دالته الداخلية `[[DefineOwnProperty]]`. كل مفتاح يُعدّ **فهرس مصفوفة (`array index`)** فقط إذا كان نصًا يمثّل عددًا صحيحًا غير سالب `i` يحقق `0 <= i < 2^32 - 1` (أقصى فهرس ممكن هو `4294967294`، وأقصى `length` هو `2^32 - 1`). أما أي مفتاح آخر مثل `arr[-1]` أو `arr['1.5']` أو `arr['foo']` فهو مجرّد خاصية نصية عادية على الكائن ولا يؤثر في `length` أبدًا.",
            "تحافظ الخاصية `length` على **ثابتين (Invariants)** يفرضهما المحرّك تلقائيًا: أولًا، عند إسناد قيمة عند فهرس `k >= length`، ترتفع `length` تلقائيًا إلى `k + 1`. ثانيًا، عند تقليص `length` يدويًا إلى قيمة أصغر `m`، تُحذف جميع الخصائص ذات الفهارس `>= m` فورًا وبصورة لا رجعة فيها (ما لم تكن الخاصية غير قابلة للتهيئة `configurable: false`).",
            "وإذا حاولت إسناد قيمة غير صالحة لـ `length` — مثل رقم سالب أو عدد عشري أو قيمة لا تطابق `ToUint32(v)` — يرمي المحرّك خطأ `RangeError: Invalid array length`. والجدير بالذكر أن خاصية `length` نفسها تملك الواصف `{ writable: true, enumerable: false, configurable: false }`، لذلك لا تظهر في `Object.keys(arr)` ولا في حلقة `for...in`.",
          ],
          en: [
            "In **ECMA-262**, an array is not a separate primitive data structure — it is an **Array Exotic Object** whose internal `[[DefineOwnProperty]]` method enforces special rules for array indices. A property key counts as an **array index** only if it is a canonical string representation of an integer `i` in the range `0 <= i < 2^32 - 1` (max index `4294967294`, max `length` `2^32 - 1`). Keys like `-1`, `'1.5'`, or `'foo'` are ordinary object properties and never affect `length`.",
            "The engine enforces two strict **`length` invariants**: first, assigning to an index `k >= length` automatically grows `length` to `k + 1`. Second, lowering `length` to `m` immediately deletes every own array-index property `>= m` (unless non-configurable).",
            "Assigning an invalid value to `length` (negative, fractional, `NaN`, or `>= 2^32`) throws a `RangeError: Invalid array length`. Note that `length` itself has descriptor `{ writable: true, enumerable: false, configurable: false }`, so it never shows up in `Object.keys(arr)` or `for...in`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const items = ["a", "b", "c", "d"];
console.log(Object.getOwnPropertyDescriptor(items, "length"));

items[10] = "z"; // Non-contiguous write grows length
console.log(items.length); // 11

items.length = 2; // Truncation deletes indices 2..10
console.log(items); // ["a", "b"]

items[-1] = "meta"; // Ordinary string property "-1", NOT an array index
console.log(items.length, Object.keys(items)); // 2, ["0", "1", "-1"]

try {
  items.length = -5;
} catch (err) {
  console.log(err.name); // RangeError
}`,
          explanation: {
            ar: "المفتاح `'-1'` لا يُعدّ فهرس مصفوفة فلا يغيّر `length`، بينما تقليص `length` يحذف العناصر الزائدة فعليًا.",
            en: "The key `'-1'` is an ordinary property and leaves `length` untouched, while shrinking `length` physically deletes trailing elements.",
          },
          expectedOutput: `{ value: 4, writable: true, enumerable: false, configurable: false }
11
[ 'a', 'b' ]
2 [ '0', '1', '-1' ]
RangeError`,
        },
      },
      {
        title: {
          ar: "المصفوفات الكثيفة (Dense) مقابل المتناثرة ذات الفجوات (Sparse / Holey)",
          en: "Dense vs sparse (holey) arrays",
        },
        paragraphs: {
          ar: [
            "تكون المصفوفة **كثيفة (Dense / Packed)** عندما يمتلك كل فهرس من `0` إلى `length - 1` خاصية فعلية خاصة بالمصفوفة — حتى لو كانت قيمتها `undefined`. أما المصفوفة **المتناثرة (Sparse / Holey)** فتحتوي على **فجوات (Holes)**، أي فهارس غير موجودة أصلًا كخصائص على الكائن. تنشأ الفجوات بأربع طرق شائعة: الفاصلة المزدوجة في الحرفي `[1, , 3]`، أو `new Array(3)`، أو حذف عنصر بـ `delete arr[1]`، أو الكتابة عند فهرس يتجاوز `length` الحالي.",
            "قراءة فجوة مثل `arr[1]` تعيد `undefined` لكنها لا تعني أن الفهرس موجود! للتمييز الدقيق استخدم `1 in arr` (أو `Object.hasOwn(arr, 1)`). الفارق ليس نظريًا فقط: بل إن محرّكات مثل V8 تصنّف المصفوفات داخليًا إلى `PACKED` و`HOLEY`؛ وبمجرد حدوث فجوة تتحوّل المصفوفة إلى `HOLEY` وتضطر لقراءة سلسلة النماذج (`Array.prototype`) في كل عملية وصول مفقودة، ما يبطئ المسارات الساخنة.",
            "كما أن دوال المصفوفات تختلف في معاملتها للفجوات: دوال مثل `map` و`filter` و`forEach` تتجاهل الفجوات وتُبقي عليها في `map`، بينما دوال أخرى مثل `find` و`for...of` و`toReversed` تعامل الفجوة كأنها `undefined`. لذا تجنّب إنشاء الفجوات تمامًا؛ استخدم `Array.from({ length: n }, () => ...)` أو `Array(n).fill(value)` عندما تحتاج مصفوفة بحجم مبدئي.",
          ],
          en: [
            "An array is **dense (packed)** when every index from `0` to `length - 1` is an actual own property — even if its value is `undefined`. A **sparse (holey)** array has **holes**: missing index properties. Holes arise from elisions (`[1, , 3]`), `new Array(3)`, `delete arr[1]`, or assigning past `length - 1`.",
            "Reading a hole returns `undefined`, which disguises the difference! Test presence with `1 in arr` (or `Object.hasOwn(arr, 1)`). This matters for performance too: engines like V8 track `PACKED` vs `HOLEY` element kinds, and a hole forces prototype-chain checks on missing reads.",
            "Methods also disagree on holes: `map`, `filter`, and `forEach` skip them (preserving holes in `map`), whereas `find`, `for...of`, and `toReversed` treat holes as `undefined`. Prefer dense arrays created via `Array.from({ length: n }, ...)` or `new Array(n).fill(...)`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const dense = [1, undefined, 3];
const sparse = [1, , 3]; // elision creates a hole at index 1

console.log(dense[1], 1 in dense);   // undefined, true
console.log(sparse[1], 1 in sparse); // undefined, false

const deleted = ["x", "y", "z"];
delete deleted[1]; // leaves a hole, length stays 3
console.log(deleted.length, 1 in deleted); // 3, false

const filled = Array.from({ length: 4 }, (_, i) => i * 10);
console.log(filled, 2 in filled); // [0, 10, 20, 30], true`,
          explanation: {
            ar: "رغم أن `dense[1]` و`sparse[1]` يعيدان `undefined` معًا، يكشف المعامل `in` الحقيقة. كما أن `delete` يترك فجوة ولا يقلّص `length`.",
            en: "Although both reads evaluate to `undefined`, the `in` operator exposes the hole. `delete` removes the property without shifting or shrinking `length`.",
          },
          expectedOutput: `undefined true
undefined false
3 false
[ 0, 10, 20, 30 ] true`,
        },
      },
      {
        title: {
          ar: "الدوال المعدِّلة مقابل غير المعدِّلة (ES2023) والفهرسة السالبة بـ `at()`",
          en: "Mutating vs non-mutating methods (ES2023) and `at()`",
        },
        paragraphs: {
          ar: [
            "خطأ شائع في JavaScript هو الخلط بين الدوال التي **تعدّل المصفوفة الأصلية في مكانها (Mutating)** والدوال التي **تعيد مصفوفة جديدة دون المساس بالأصل (Non-mutating)**. دوال التعديل الكلاسيكية هي `push` و`pop` و`shift` و`unshift` و`splice` و`reverse` و`sort` و`fill`. في تطبيقات الواجهات الحديثة (مثل React وإدارة الحالة)، يؤدّي التعديل المباشر للمصفوفة إلى أخطاء صامتة لأن مرجع الكائن لا يتغير.",
            "أضاف معيار **ES2023** مجموعة *Change Array by Copy* المكافئة وغير المعدِّلة: **`toSpliced()`** (بديل `splice`)، و**`toReversed()`** (بديل `reverse`)، و**`toSorted()`** (بديل `sort`)، و**`with(index, value)`** (بديل الإسناد المباشر `arr[index] = value`). وإلى جانبها تبقى `slice()` و`concat()` ونسخ الانتشار `[...arr]` أدوات أساسية للعمل غير المعدِّل.",
            "أما للوصول من نهاية المصفوفة فقد قدّم معيار **ES2022** الدالة **`at(index)`**: فبدلًا من `arr[arr.length - 1]` نكتب `arr.at(-1)`. وتذكّر أن `arr[-1]` لا يعمل لأن JavaScript تحوّل `-1` إلى المفتاح النصي `'-1'` فتعيد `undefined`.",
          ],
          en: [
            "A frequent source of bugs in JavaScript is confusing **mutating** methods (which modify the array in place) with **non-mutating** ones (which return a new array). Classic mutators include `push`, `pop`, `shift`, `unshift`, `splice`, `reverse`, `sort`, and `fill`. In immutable UI architectures like React, in-place mutation breaks reference-equality change detection.",
            "**ES2023** introduced *Change Array by Copy* non-mutating counterparts: **`toSpliced()`**, **`toReversed()`**, **`toSorted()`**, and **`with(index, value)`** (immutable replacement of a single index). Together with `slice()`, `concat()`, and spread `[...arr]`, they make non-mutating code concise and explicit.",
            "For reading from either end, **ES2022** added **`at(index)`**, accepting negative integers relative to `length`: `arr.at(-1)` reads the last element cleanly, whereas `arr[-1]` looks up the string property `'-1'` and returns `undefined`.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة الدوال المعدِّلة ونظائرها غير المعدِّلة وتكلفة الزمن",
            en: "Mutating vs non-mutating methods and time complexity",
          },
          headers: {
            ar: [
              "العملية",
              "معدِّلة (In-place)",
              "غير معدِّلة (Copy)",
              "التعقيد الزمني",
            ],
            en: ["Operation", "Mutating", "Non-mutating", "Time complexity"],
          },
          rows: [
            {
              cellsAr: [
                "إضافة / حذف في النهاية",
                "push / pop",
                "[...arr, x] / slice(0, -1)",
                "O(1) مستهلك / O(n) نسخ",
              ],
              cellsEn: [
                "Add / remove at tail",
                "push / pop",
                "[...arr, x] / slice(0, -1)",
                "O(1) amortized / O(n) copy",
              ],
            },
            {
              cellsAr: [
                "إضافة / حذف في البداية",
                "unshift / shift",
                "[x, ...arr] / slice(1)",
                "O(n) (إزاحة الفهارس)",
              ],
              cellsEn: [
                "Add / remove at head",
                "unshift / shift",
                "[x, ...arr] / slice(1)",
                "O(n) (index shift)",
              ],
            },
            {
              cellsAr: [
                "إدراج / حذف في الوسط",
                "splice",
                "toSpliced (ES2023)",
                "O(n)",
              ],
              cellsEn: [
                "Insert / remove anywhere",
                "splice",
                "toSpliced (ES2023)",
                "O(n)",
              ],
            },
            {
              cellsAr: [
                "عكس الترتيب",
                "reverse",
                "toReversed (ES2023)",
                "O(n)",
              ],
              cellsEn: [
                "Reverse order",
                "reverse",
                "toReversed (ES2023)",
                "O(n)",
              ],
            },
            {
              cellsAr: ["ترتيب", "sort", "toSorted (ES2023)", "O(n log n)"],
              cellsEn: ["Sort", "sort", "toSorted (ES2023)", "O(n log n)"],
            },
            {
              cellsAr: [
                "استبدال عنصر واحد",
                "arr[i] = v",
                "with(i, v) (ES2023)",
                "O(1) / O(n)",
              ],
              cellsEn: [
                "Replace single element",
                "arr[i] = v",
                "with(i, v) (ES2023)",
                "O(1) / O(n)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مزالق الترتيب (`sort`) وعقد دالة المقارنة والاستقرار وتكلفة الأداء",
          en: "Sorting pitfalls, comparator contract, stability, and O(1) vs O(n) cost",
        },
        paragraphs: {
          ar: [
            "الدالة `sort()` بدون دالة مقارنة تحوّل كل عنصر إلى نص (`ToString`) وترتّب حسب **وحدات ترميز UTF-16**! لذلك `[10, 2, 1].sort()` يعيد `[1, 10, 2]` لأن `'1'` يسبق `'2'`. لترتيب الأرقام تصاعديًا مرّر دائمًا دالة مقارنة مثل `(a, b) => a - b` (وللقيم الكبيرة أو التي قد تسبب فيضانًا أو `Infinity`، استخدم المقارنة الشرطية `a < b ? -1 : a > b ? 1 : 0`).",
            "يجب أن تلتزم دالة المقارنة `cmp(a, b)` **بعقد ترتيب صارم (Strict Weak Ordering)**: تعيد عددًا سالبًا إذا كان `a` قبل `b`، أو `0` إذا تساويا في الترتيب، أو عددًا موجبًا إذا كان `a` بعد `b`؛ ويجب أن تكون **مضادة للتماثل** (`cmp(a,b)` عكس إشارة `cmp(b,a)`) و**متعدّية (transitive)** وحتمية. تجنّب إرجاع قيمة منطقية (`a > b`) لأن `true` تتحوّل إلى `1` و`false` إلى `0` فيفسد الترتيب! ومنذ **ES2019** يضمن المعيار أن `sort()` **مستقرة (Stable)**، أي أن العناصر المتساوية تحتفظ بترتيبها الأصلي النسبي.",
            "عند ترتيب نصوص لغات بشرية (مثل العربية أو اللغات ذات علامات التشكيل واللهجات)، استخدم `a.localeCompare(b, 'ar')` أو `Intl.Collator` بدل المقارنة المعجمية الخام بـ UTF-16. أخيرًا، انتبه للتكلفة الخوارزمية: الوصول بالفهرس و`push`/`pop` هما **O(1)** (متوسط مستهلك عند توسّع السعة)، بينما `shift` و`unshift` و`splice` و`indexOf` هي **O(n)** لأن المحرّك يعيد ترقيم ونقل جميع العناصر اللاحقة. استخدام `shift()` داخل حلقة من `n` دورة يحوّل الخوارزمية إلى **O(n²)**!",
          ],
          en: [
            "Calling `sort()` without a comparator coerces every element to a string (`ToString`) and compares **UTF-16 code units**. Thus `[10, 2, 1].sort()` produces `[1, 10, 2]`. For numbers always pass a comparator such as `(a, b) => a - b` (or `a < b ? -1 : a > b ? 1 : 0` to stay safe with `Infinity` or huge magnitudes).",
            "A comparator `cmp(a, b)` must satisfy a **strict weak ordering contract**: return negative when `a` precedes `b`, `0` when equal, positive when `a` follows `b`; be deterministic, antisymmetric, and transitive. Never return a boolean (`a > b` coerces to `1`/`0`, breaking symmetry). Since **ES2019**, ECMA-262 guarantees that `Array.prototype.sort` is **stable**, preserving the relative order of equal items.",
            "For human-readable strings (including Arabic and accented Latin characters), use `a.localeCompare(b, 'ar')` or a reusable `Intl.Collator` instead of raw UTF-16 order. Finally, watch Big-O cost: index reads and tail `push`/`pop` are **O(1)** amortized, while `shift`, `unshift`, `splice`, and linear searches are **O(n)** because trailing elements must move. Calling `shift()` inside a loop over `n` items silently degrades performance to **O(n²)**.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const nums = [10, 2, 1, 20];
console.log(nums.toSorted());               // [1, 10, 2, 20] — UTF-16 trap!
console.log(nums.toSorted((a, b) => a - b)); // [1, 2, 10, 20]
console.log(nums);                           // [10, 2, 1, 20] — untouched

// Stable sort (guaranteed since ES2019)
const players = [
  { name: "Zaid", score: 50 },
  { name: "Amal", score: 80 },
  { name: "Lina", score: 50 },
];
const ranked = players.toSorted((a, b) => b.score - a.score);
console.log(ranked.map((p) => p.name)); // ["Amal", "Zaid", "Lina"]

// Locale-aware string sorting
const words = ["é", "z", "a", "b"];
console.log(words.toSorted((a, b) => a.localeCompare(b))); // ["a", "b", "é", "z"]`,
          explanation: {
            ar: "`toSorted` تحمي المصفوفة الأصلية، وتحافظ على استقرار ترتيب `Zaid` قبل `Lina` عند تساوي النقاط، بينما `localeCompare` تتعامل مع الحروف غير الإنجليزية بدقة.",
            en: "`toSorted` leaves the original array untouched, keeps `Zaid` before `Lina` on ties thanks to ES2019 stability, and `localeCompare` handles accented/localized text properly.",
          },
          expectedOutput: `[ 1, 10, 2, 20 ]
[ 1, 2, 10, 20 ]
[ 10, 2, 1, 20 ]
[ 'Amal', 'Zaid', 'Lina' ]
[ 'a', 'b', 'é', 'z' ]`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تجنّب `sort(() => Math.random() - 0.5)` لخلط العناصر",
            en: "Do not use `sort(() => Math.random() - 0.5)` to shuffle",
          },
          body: {
            ar: "هذا النمط يكسر عقد التعدّي في دالة المقارنة ويُنتج توزيعًا غير عادل ومنحازًا. استخدم خوارزمية **Fisher–Yates** ذات التعقيد **O(n)** للحصول على خلط عشوائي متكافئ الاحتمالات.",
            en: "Returning random numbers violates transitivity and produces a biased permutation. Use the O(n) **Fisher–Yates** shuffle for uniform randomness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الخلط بين `new Array(5)` و`[5]`",
          en: "Confusing `new Array(5)` with `[5]`",
        },
        body: {
          ar: "عند تمرير رقم صحيح واحد إلى `new Array(5)` تُنشأ مصفوفة متناثرة بطول `5` وخمس فجوات لا مصفوفة تحتوي العنصر `5`. استخدم الحرفي `[5]` أو `Array.of(5)` لإنشاء عنصر واحد.",
          en: "Passing a single integer to `new Array(5)` creates a sparse array of length `5` with five holes, not `[5]`. Use `[5]` or `Array.of(5)` instead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استعمال `arr.sort()` على أرقام أو توقع ألا تعدّل الأصل",
          en: "Calling `arr.sort()` on numbers or assuming it does not mutate",
        },
        body: {
          ar: "`sort()` تعدّل المصفوفة الأصلية وترتّب نصيًا افتراضيًا. استخدم `arr.toSorted((a, b) => a - b)` للترتيب الرقمي غير المعدِّل.",
          en: "`sort()` mutates in place and sorts lexicographically by default. Use `arr.toSorted((a, b) => a - b)` for safe numeric sorting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تعديل غير معدِّل وبحث من النهاية",
          en: "Exercise 1: Non-mutating update and negative indexing",
        },
        prompt: {
          ar: "اكتب دالة `replaceLast(arr, value)` تعيد مصفوفة جديدة استُبدل فيها آخر عنصر بالقيمة `value` دون تعديل `arr` (وإذا كانت فارغة تعيد نسخة فارغة). ثم اختبرها وتأكد أن المصفوفة الأصلية لم تتغير.",
          en: "Write `replaceLast(arr, value)` returning a new array with its last element replaced by `value` without mutating `arr` (return an empty copy if empty). Verify the original is unchanged.",
        },
        hint: {
          ar: "استفد من `arr.with(-1, value)` وتحقق أولًا من `arr.length === 0` لتجنّب `RangeError`.",
          en: "Use `arr.with(-1, value)` and guard `arr.length === 0` first to avoid a `RangeError`.",
        },
        solution: {
          language: "JavaScript",
          code: `function replaceLast(arr, value) {
  if (arr.length === 0) return [];
  return arr.with(-1, value);
}

const orig = [10, 20, 30];
console.log(replaceLast(orig, 99), orig);
console.log(replaceLast([], 99));`,
          explanation: {
            ar: "`with(-1, value)` تعيد نسخة جديدة معدّلة وتقبل الفهرسة السالبة، بينما الحارس يمنع الخطأ عند المصفوفة الفارغة.",
            en: "`with(-1, value)` returns a new copy supporting negative indices, and the guard prevents a `RangeError` on empty arrays.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ترتيب متعدد المعايير ومستقر",
          en: "Exercise 2: Multi-key stable sorting",
        },
        prompt: {
          ar: "رتّب مصفوفة طلاب `{ name, grade }` دون تعديل الأصل: الدرجة تنازليًا، وعند تساوي الدرجة الاسم تصاعديًا باستخدام `localeCompare`.",
          en: "Sort an array of `{ name, grade }` objects without mutating the original: descending by `grade`, breaking ties ascending by `name` via `localeCompare`.",
        },
        hint: {
          ar: "إذا كان `b.grade - a.grade !== 0` أعده، وإلا أعد `a.name.localeCompare(b.name)`.",
          en: "Return `b.grade - a.grade` when non-zero; otherwise fall back to `a.name.localeCompare(b.name)`.",
        },
        solution: {
          language: "JavaScript",
          code: `const students = [
  { name: "Omar", grade: 90 },
  { name: "Amina", grade: 90 },
  { name: "Yusuf", grade: 95 },
];

const sorted = students.toSorted((a, b) => {
  const diff = b.grade - a.grade;
  return diff !== 0 ? diff : a.name.localeCompare(b.name);
});

console.log(sorted);`,
          explanation: {
            ar: "المقارنة بالفرق الرقمي أولًا ثم `localeCompare` عند التساوي تحقق ترتيبًا حتميًا متعدّيًا وغير معدِّل.",
            en: "Comparing numeric grade first and falling back to `localeCompare` gives a deterministic, transitive, non-mutating sort.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصفوفة في ECMA-262 كائن غريب (Array Exotic Object)؛ الفهارس الصالحة فقط من `0` إلى `2^32 - 2` تؤثر في `length`.",
      "المصفوفات المتناثرة (ذات الفجوات) تبطئ المحرّك وتُربك دوال المصفوفات؛ اختبر الوجود بـ `in` وأنشئ مصفوفات كثيفة دائمًا.",
      "استخدم دوال ES2023 غير المعدِّلة (`toSorted`, `toReversed`, `toSpliced`, `with`) لحماية البيانات و`at(-1)` للوصول من النهاية.",
      "مرّر دالة مقارنة صحيحة لـ `sort()` وانتبه إلى أن `shift`/`unshift` داخل حلقات تؤدي إلى أداء O(n²).",
    ],
    takeawaysEn: [
      "Arrays are ECMA-262 Exotic Objects where only integer indices `0..2^32-2` affect `length`.",
      "Sparse (holey) arrays hurt engine optimizations and behave inconsistently across methods; test with `in` and keep arrays dense.",
      "Prefer ES2023 copy methods (`toSorted`, `toReversed`, `toSpliced`, `with`) for immutability and `at(-1)` for tail indexing.",
      "Always supply a valid comparator to `sort()` and avoid O(n) head operations (`shift`/`unshift`) inside loops.",
    ],
    glossary: [
      {
        term: "Array Exotic Object",
        definition: {
          ar: "كائن ذو دالة داخلية `[[DefineOwnProperty]]` مخصّصة تفرض ثوابت خاصية `length` وفهارس المصفوفة.",
          en: "An object with a custom `[[DefineOwnProperty]]` internal method that enforces array index and `length` invariants.",
        },
      },
      {
        term: "Sparse Array (Holey)",
        definition: {
          ar: "مصفوفة لا يمتلك فيها كل فهرس أقل من `length` خاصية فعلية خاصة بالمصفوفة (تحتوي فجوات).",
          en: "An array where not every index below `length` has an actual own property (contains holes).",
        },
      },
      {
        term: "Stable Sort",
        definition: {
          ar: "خوارزمية ترتيب تحفظ الترتيب النسبي الأصلي للعناصر التي تتساوى بحسب دالة المقارنة (مضمونة منذ ES2019).",
          en: "A sort algorithm preserving the original relative order of elements considered equal by the comparator (guaranteed since ES2019).",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `// 1. length invariants & non-index keys
const arr = ["a", "b", "c"];
arr.length = 2;
arr[-1] = "note";
console.log("length:", arr.length, "at(-1):", arr.at(-1), "arr[-1]:", arr[-1]);

// 2. Dense vs sparse
const holey = [1, , 3];
console.log("hole read:", holey[1], "has index 1:", 1 in holey);

// 3. Non-mutating ES2023 methods
const nums = [10, 2, 30, 4];
console.log("sorted:", nums.toSorted((a, b) => a - b));
console.log("reversed:", nums.toReversed());
console.log("spliced:", nums.toSpliced(1, 1, 99));
console.log("with(0, 7):", nums.with(0, 7));
console.log("original intact:", nums);

// 4. Default sort trap vs numeric comparator
console.log("lexicographical trap:", [10, 2, 1].toSorted());`,
    quiz: [
      {
        questionAr:
          "ما قيمة `arr.length` بعد تنفيذ: `const arr = [1, 2, 3]; arr[-1] = 9; arr[5] = 7;`؟",
        questionEn:
          "What is `arr.length` after `const arr = [1, 2, 3]; arr[-1] = 9; arr[5] = 7;`?",
        optionsAr: ["4", "5", "6", "7"],
        optionsEn: ["4", "5", "6", "7"],
        answer: 2,
        explanationAr:
          "المفتاح `-1` ليس فهرس مصفوفة فلا يغيّر الطول، أما الفهرس `5` فيرفع `length` إلى `5 + 1 = 6`.",
        explanationEn:
          "`-1` is an ordinary property and ignored by `length`; writing index `5` sets `length` to `5 + 1 = 6`.",
      },
      {
        questionAr:
          "أي تعبير يتحقق بدقة مما إذا كان الفهرس `1` فجوة (hole) في مصفوفة `arr`؟",
        questionEn:
          "Which expression accurately checks whether index `1` is a hole in `arr`?",
        optionsAr: [
          "!(1 in arr)",
          "arr[1] === undefined",
          "typeof arr[1] === 'undefined'",
          "arr.at(1) === null",
        ],
        optionsEn: [
          "!(1 in arr)",
          "arr[1] === undefined",
          "typeof arr[1] === 'undefined'",
          "arr.at(1) === null",
        ],
        answer: 0,
        explanationAr:
          "قراءة فجوة تعيد `undefined` كعنصر مخزّن بقيمة `undefined` تمامًا؛ وحده المعامل `in` (أو `Object.hasOwn`) يكشف غياب الخاصية.",
        explanationEn:
          "Reading a hole yields `undefined` just like an explicit `undefined` element; only `in` (or `Object.hasOwn`) detects the missing property.",
      },
      {
        questionAr: "ما ناتج `[10, 2, 1].toSorted()`؟",
        questionEn: "What does `[10, 2, 1].toSorted()` return?",
        optionsAr: ["[1, 2, 10]", "[10, 2, 1]", "[2, 10, 1]", "[1, 10, 2]"],
        optionsEn: ["[1, 2, 10]", "[10, 2, 1]", "[2, 10, 1]", "[1, 10, 2]"],
        answer: 3,
        explanationAr:
          "بدون دالة مقارنة تُحوَّل الأرقام إلى نصوص وتُرتَّب حسب وحدات UTF-16، فتأتي `'10'` قبل `'2'`.",
        explanationEn:
          "Without a comparator, elements are coerced to strings and compared by UTF-16 code units, placing `'10'` before `'2'`.",
      },
      {
        questionAr:
          "أي دالة مما يلي لها تعقيد زمني O(1) (متوسط مستهلك) وتعدّل المصفوفة الأصلية؟",
        questionEn:
          "Which method runs in amortized O(1) time and mutates the original array?",
        optionsAr: ["shift()", "push()", "unshift()", "toSorted()"],
        optionsEn: ["shift()", "push()", "unshift()", "toSorted()"],
        answer: 1,
        explanationAr:
          "`push()` تضيف إلى النهاية دون إزاحة الفهارس فتعقيدها O(1) مستهلك، بينما `shift` و`unshift` تزيحان كل العناصر (O(n)).",
        explanationEn:
          "`push()` appends at the tail without shifting indices (amortized O(1)), whereas `shift` and `unshift` reindex all elements (O(n)).",
      },
    ],
  },
  {
    slug: "functional-array-methods",
    titleAr:
      "الدوال الوظيفية للمصفوفات: `map` و`filter` و`reduce` و`flatMap` والتجميع (`groupBy`)",
    titleEn:
      "Functional Array Methods: `map`, `filter`, `reduce`, `flatMap`, searching, and grouping",
    summaryAr:
      "إتقان البرمجة التصريحية على المصفوفات: `map` و`filter` و`reduce` و`reduceRight` و`flat` و`flatMap` و`find`/`findLast`/`findIndex` و`some`/`every`، مقارنة التسلسل (Chaining) بتمرير `reduce` واحد، بناء `map` و`filter` و`reduce` من الصفر، سلوك الفجوات، التجميع عبر `Object.groupBy` و`Map.groupBy` (ES2024)، وتجنّب تعديل البيانات داخل الـ callback.",
    summaryEn:
      "Master declarative array pipelines: `map`, `filter`, `reduce`, `reduceRight`, `flat`, `flatMap`, `find`/`findLast`/`findIndex`, `some`/`every`, chaining vs single-pass `reduce`, implementing `map`/`filter`/`reduce` from scratch, sparse array skipping, ES2024 `Object.groupBy`/`Map.groupBy`, and keeping callbacks pure.",
    duration: "50 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array",
    prerequisitesAr: [
      "الدرس السابق: المصفوفات الكثيفة والمتناثرة والدوال المعدِّلة وغير المعدِّلة.",
    ],
    prerequisitesEn: [
      "Previous lesson: dense vs sparse arrays and mutating vs non-mutating methods.",
    ],
    objectivesAr: [
      "استخدام `map` و`filter` و`reduce` و`reduceRight` و`flat` و`flatMap` و`find`/`findLast`/`findIndex` و`some`/`every` في مكانها الصحيح.",
      "الموازنة بين وضوح تسلسل الدوال (Chaining) وكفاءة المرور الواحد بـ `reduce` وتنفيذ الدوال الثلاث الأساسية من الصفر.",
      "تمييز الدوال التي تتخطى الفجوات في المصفوفات المتناثرة عن الدوال التي تعاملها كـ `undefined`.",
      "تجميع البيانات عبر `Object.groupBy` و`Map.groupBy` مع الحفاظ على نقاء دوال الاستدعاء (بدون mutation).",
    ],
    objectivesEn: [
      "Apply `map`, `filter`, `reduce`, `reduceRight`, `flat`, `flatMap`, `find`/`findLast`/`findIndex`, `some`, and `every` accurately.",
      "Trade off readable method chaining against single-pass `reduce`, and implement `map`, `filter`, and `reduce` from scratch.",
      "Identify which methods skip holes in sparse arrays vs treating holes as `undefined`.",
      "Group collections with ES2024 `Object.groupBy` / `Map.groupBy` while avoiding side effects and mutation inside callbacks.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "دوال التحويل والبحث والتحقق الكمي",
          en: "Transformation, search, and quantifier methods",
        },
        paragraphs: {
          ar: [
            "تستبدل الدوال الوظيفية حلقات `for` الإجرائية بخطوط معالجة تصريحية توضّح **ماذا** نريد لا **كيف** نعدّ الفهارس: **`map`** تحوّل كل عنصر `1-إلى-1` إلى مصفوفة جديدة بالطول نفسه، و**`filter`** تنتقي العناصر التي تعيد فيها الدالة قيمة صائبة (Truthy)، و**`reduce`** تطوي المصفوفة من اليسار لليمين إلى أي قيمة واحدة (رقم، كائن، مصفوفة، خريطة)، بينما تفعل **`reduceRight`** الشيء نفسه من اليمين إلى اليسار (مفيدة مثلًا في تركيب الدوال `compose`).",
            "للتسطيح: **`flat(depth = 1)`** تزيل مستوى تداخل أو أكثر (أو `Infinity` للتسطيح الكامل). أما **`flatMap(fn)`** فتعادل `map(fn).flat(1)` لكن في تمرير واحد أكثر كفاءة، وهي ممتازة لتحويل عنصر واحد إلى صفر أو عنصر أو عدة عناصر في خطوة واحدة.",
            "للبحث والتحقق المنطقي مع **قصر الدائرة (Short-circuiting)** — أي التوقف فور تحديد النتيجة: **`find`** و**`findLast`** (ES2023) تعيدان أول/آخر عنصر يطابق الشرط (أو `undefined`)، و**`findIndex`** و**`findLastIndex`** تعيدان الفهرس (أو `-1`). أما **`some`** فتعيد `true` إذا حقّق **عنصر واحد على الأقل** الشرط (`false` على مصفوفة فارغة)، و**`every`** تعيد `true` إذا حقّق **جميع العناصر** الشرط (`true` على مصفوفة فارغة — **صدق فراغي Vacuous Truth**).",
          ],
          en: [
            "Functional array methods replace imperative index loops with declarative pipelines: **`map`** transforms each element `1-to-1` into a same-length array; **`filter`** keeps items for which the predicate is truthy; **`reduce`** folds left-to-right into any single value (number, object, array, map); and **`reduceRight`** folds right-to-left (ideal for function composition).",
            "For nested data, **`flat(depth = 1)`** unwraps nested arrays up to `depth` levels (`Infinity` flattens fully). **`flatMap(fn)`** combines `map(fn)` followed by `flat(1)` in a single pass — ideal when each item expands into zero, one, or many outputs.",
            "For searching and boolean checks with **short-circuiting** (stopping as soon as the answer is known): **`find`** / **`findLast`** (ES2023) return the first/last matching element (`undefined` if none), and **`findIndex`** / **`findLastIndex`** return its index (`-1` if none). **`some`** checks if *at least one* element passes (`false` on `[]`), while **`every`** checks if *all* pass (`true` on `[]` — **vacuous truth**).",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const orders = [
  { id: 1, total: 40, paid: true, tags: ["books", "js"] },
  { id: 2, total: 120, paid: false, tags: ["hardware"] },
  { id: 3, total: 60, paid: true, tags: ["js", "css"] },
];

const paidTags = orders.filter((o) => o.paid).flatMap((o) => o.tags);
console.log("paidTags:", paidTags);

const lastBig = orders.findLast((o) => o.total >= 50);
console.log("lastBig id:", lastBig?.id);

console.log("some unpaid:", orders.some((o) => !o.paid));
console.log("every empty:", [].every((x) => x > 100)); // vacuous truth: true

// reduceRight example: compose(f, g)(x) = f(g(x))
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
const double = (n) => n * 2;
const inc = (n) => n + 1;
console.log("compose:", compose(double, inc)(5)); // double(inc(5)) = 12`,
          explanation: {
            ar: "`flatMap` تفكّ تداخل الوسوم في خطوة واحدة، و`findLast` تتوقف عند أول تطابق من النهاية، و`reduceRight` تبني تركيب الدوال من اليمين إلى اليسار.",
            en: "`flatMap` flattens tags in one pass, `findLast` scans from the tail and short-circuits, and `reduceRight` composes functions right-to-left.",
          },
          expectedOutput: `paidTags: [ 'books', 'js', 'js', 'css' ]
lastBig id: 3
some unpaid: true
every empty: true
compose: 12`,
        },
      },
      {
        title: {
          ar: "التسلسل (Chaining) مقابل `reduce` الواحد وبناء الدوال من الصفر",
          en: "Chaining vs single-pass `reduce`, and building from scratch",
        },
        paragraphs: {
          ar: [
            "سلسلة مثل `arr.filter(...).map(...).reduce(...)` واضحة جدًا وسهلة القراءة والصيانة، لكنها تنشئ مصفوفة وسيطة بعد كل `filter` و`map`. في معظم تطبيقات الويب (عشرات أو آلاف العناصر) يُعدّ هذا الفرق غير محسوس، لذا **قدّم الوضوح أولًا**. أما إذا أثبت القياس (Profiling) وجود عنق زجاجة مع ملايين العناصر، فادمِج الخطوات في تمرير واحد باستخدام `reduce` أو حلقة `for...of`.",
            "فهم تنفيذ `map` و`filter` و`reduce` من الصفر يكشف قاعدة مهمة في ECMA-262: جميعها تمرّر `(element, index, array)` إلى دالة الـ callback، وجميعها تفحص `i in arr` قبل استدعاء الدالة — أي أنها **تتخطى الفجوات** في المصفوفات المتناثرة! كما أن `reduce` بدون قيمة مبدئية (`initialValue`) تستخدم أول عنصر **موجود** وتبدأ من الفهرس التالي، وترمي `TypeError` إذا كانت المصفوفة فارغة.",
          ],
          en: [
            "Chaining `arr.filter(...).map(...).reduce(...)` reads cleanly, though it allocates intermediate arrays after each `filter` and `map`. For typical UI data sizes (dozens to thousands of items), clarity wins. Only collapse into a single-pass `reduce` or `for...of` when profiling shows allocation pressure on huge datasets.",
            "Implementing `map`, `filter`, and `reduce` from scratch exposes their exact ECMA-262 contract: each invokes the callback with `(element, index, array)` and checks `i in arr` first — **skipping holes** in sparse arrays. When `initialValue` is omitted, `reduce` uses the first *present* element as accumulator and throws a `TypeError` on an empty array.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function myMap(arr, fn) {
  const out = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    if (i in arr) out[i] = fn(arr[i], i, arr); // preserve holes like spec
  }
  return out;
}

function myFilter(arr, predicate) {
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    if (i in arr && predicate(arr[i], i, arr)) out.push(arr[i]);
  }
  return out;
}

function myReduce(arr, reducer, initialValue) {
  let hasAcc = arguments.length >= 3;
  let acc = initialValue;
  for (let i = 0; i < arr.length; i++) {
    if (!(i in arr)) continue;
    if (!hasAcc) {
      acc = arr[i];
      hasAcc = true;
    } else {
      acc = reducer(acc, arr[i], i, arr);
    }
  }
  if (!hasAcc) throw new TypeError("Reduce of empty array with no initial value");
  return acc;
}

const sample = [1, , 3, 4];
console.log("myMap:", myMap(sample, (x) => x * 2));
console.log("myFilter:", myFilter(sample, (x) => x > 1));
console.log("myReduce:", myReduce(sample, (s, x) => s + x, 0));`,
          explanation: {
            ar: "التحقق بـ `i in arr` يحاكي سلوك المواصفة بدقة: الفجوة في الفهرس `1` تُتخطّى في الدوال الثلاث، وتُحفَظ كفجوة في `myMap`.",
            en: "Checking `i in arr` matches ECMA-262 exactly: the hole at index `1` is skipped by all three functions and preserved in `myMap`.",
          },
          expectedOutput: `myMap: [ 2, <1 empty item>, 6, 8 ]
myFilter: [ 3, 4 ]
myReduce: 8`,
        },
      },
      {
        title: {
          ar: "سلوك الفجوات، التجميع (`Object.groupBy` / `Map.groupBy`)، ونقاء الـ Callback",
          en: "Sparse array skipping, grouping (ES2024), and avoiding callback mutation",
        },
        paragraphs: {
          ar: [
            "ليست كل دوال المصفوفات متفقة على الفجوات: الدوال التكرارية القديمة (`forEach`, `map`, `filter`, `reduce`, `reduceRight`, `some`, `every`, `flatMap`) **تتخطى الفجوات** ولا تستدعي الـ callback عندها. أما دوال البحث الأحدث (`find`, `findIndex`, `findLast`, `findLastIndex`, `includes`) و`for...of` ودوال ES2023 النسخية (`toReversed`, `toSorted`, `toSpliced`, `with`) فتعامل الفجوة كأنها `undefined`.",
            "قدّم معيار **ES2024** دالتين قياسيتين للتجميع بدلًا من كتابة `reduce` متكررة: **`Object.groupBy(items, fn)`** تعيد كائنًا **بلا نموذج (`Object.create(null)`)** لتجنّب تصادم مفاتيح مثل `'toString'` أو `'__proto__'`، وتستخدم المفاتيح النصية أو الرمزية (Symbol). أما **`Map.groupBy(items, fn)`** فتعيد `Map` تسمح بأي نوع مفتاح بما في ذلك الكائنات والأرقام والمنطقيات دون تحويلها لنصوص.",
            "القاعدة الذهبية مع الدوال الوظيفية هي **نقاء دالة الاستدعاء (Purity)**: لا تعدّل عناصر المصفوفة الأصلية ولا تدفع/تحذف منها داخل `map` أو `filter` أو `forEach`. إذا كنت تحوّل كائنًا داخل `map`، فأعِد كائنًا جديدًا `{ ...item, active: true }` بدلًا من `item.active = true; return item;`.",
          ],
          en: [
            "Array methods split into two camps on holes: classic higher-order methods (`forEach`, `map`, `filter`, `reduce`, `reduceRight`, `some`, `every`, `flatMap`) **skip holes**. Newer search methods (`find`, `findIndex`, `findLast`, `findLastIndex`, `includes`), `for...of`, and ES2023 copy methods (`toReversed`, `toSorted`, `toSpliced`, `with`) treat holes as `undefined`.",
            "**ES2024** standardized grouping with **`Object.groupBy(items, fn)`** (returns a **null-prototype object** to avoid collisions with `'toString'` or `'__proto__'` — string/symbol keys) and **`Map.groupBy(items, fn)`** (returns a `Map` that preserves arbitrary key types including objects and numbers).",
            "Keep callbacks **pure**: never mutate the source array (push/pop/splice) or mutate item objects inside `map`/`filter`/`forEach`. Always return a fresh object `{ ...item, flag: true }` when updating properties inside `map`.",
          ],
        },
        table: {
          title: {
            ar: "سلوك دوال المصفوفات مع الفجوات (Sparse Holes)",
            en: "How array methods handle sparse holes",
          },
          headers: {
            ar: ["الفئة", "الدوال", "السلوك عند الفجوة"],
            en: ["Group", "Methods", "Behavior on holes"],
          },
          rows: [
            {
              cellsAr: [
                "متخطّية للفجوات",
                "forEach, map, filter, reduce, some, every, flatMap",
                "لا تستدعي الـ callback للفجوة (و`map` تبقيها فجوة)",
              ],
              cellsEn: [
                "Hole-skipping",
                "forEach, map, filter, reduce, some, every, flatMap",
                "Callback is skipped (`map` preserves the hole)",
              ],
            },
            {
              cellsAr: [
                "معامِلة لها كـ undefined",
                "find, findLast, findIndex, includes, for...of, toReversed",
                "تعامل الفجوة كأنها القيمة `undefined`",
              ],
              cellsEn: [
                "Undefined-treating",
                "find, findLast, findIndex, includes, for...of, toReversed",
                "Treats missing slots as `undefined`",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "متى تستخدم `Object.groupBy` ومتى `Map.groupBy`؟",
            en: "When to pick `Object.groupBy` vs `Map.groupBy`",
          },
          body: {
            ar: "استخدم `Object.groupBy` إذا كانت المفاتيح نصوصًا وستحوّل النتيجة إلى JSON. واستخدم `Map.groupBy` إذا كانت المفاتيح كائنات أو أرقامًا وتحتاج الاحتفاظ بأنواعها الأصلية.",
            en: "Use `Object.groupBy` for string keys you plan to serialize to JSON. Use `Map.groupBy` when grouping by objects, numbers, or booleans without string coercion.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل الكائن الأصلي داخل `map()`",
          en: "Mutating item objects inside `map()`",
        },
        body: {
          ar: "كتابة `users.map(u => { u.active = true; return u; })` تنشئ مصفوفة جديدة لكنها تعدّل نفس الكائنات داخل `users` الأصلية! أعِد دائمًا كائنًا جديدًا: `users.map(u => ({ ...u, active: true }))`.",
          en: "`users.map(u => { u.active = true; return u; })` creates a new array but mutates every original object inside `users`. Return a new object instead: `users.map(u => ({ ...u, active: true }))`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان القيمة المبدئية `initialValue` في `reduce()`",
          en: "Omitting `initialValue` in `reduce()`",
        },
        body: {
          ar: "عند استدعاء `reduce` على مصفوفة فارغة بدون قيمة مبدئية يرمي المحرّك `TypeError`، وعند استدعائها على مصفوفة كائنات قد تجمع كائنًا مع رقم! مرّر `initialValue` دائمًا إلا لسبب واضح جدًا.",
          en: "Calling `reduce` on an empty array without `initialValue` throws a `TypeError`, and on object arrays it can accidentally mix object and numeric accumulators. Always provide `initialValue`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خط معالجة واحد بـ `reduce`",
          en: "Exercise 1: Single-pass `reduce` pipeline",
        },
        prompt: {
          ar: "بمصفوفة منتجات `{ name, price, inStock }`، احسب مجموع أسعار المنتجات المتوفرة بعد ضريبة `10%` باستخدام تمرير `reduce` واحد فقط دون إنشاء مصفوفات وسيطة.",
          en: "Given products `{ name, price, inStock }`, compute the total price of in-stock items including `10%` tax using a single `reduce` pass with no intermediate arrays.",
        },
        hint: {
          ar: "تحقق من `item.inStock` داخل الـ reducer، وإلا أعد `sum` كما هو.",
          en: "Check `item.inStock` inside the reducer; otherwise return `sum` unchanged.",
        },
        solution: {
          language: "JavaScript",
          code: `const products = [
  { name: "Keyboard", price: 50, inStock: true },
  { name: "Monitor", price: 300, inStock: false },
  { name: "Mouse", price: 25, inStock: true },
];

const total = products.reduce(
  (sum, item) => (item.inStock ? sum + item.price * 1.1 : sum),
  0,
);
console.log(Number(total.toFixed(2))); // 82.5`,
          explanation: {
            ar: "تمرير واحد يجمع التصفية والتحويل والحساب دون تخصيص مصفوفات مؤقتة.",
            en: "A single pass fuses filtering, scaling, and summing without allocating temporary arrays.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تجميع الطلبات عبر `Map.groupBy` مع بديل يدوي",
          en: "Exercise 2: Grouping with `Map.groupBy` (or `reduce`)",
        },
        prompt: {
          ar: "اجمع مصفوفة معاملات `{ category, amount }` حسب `category`، ثم اعرض عدد المعاملات في كل فئة.",
          en: "Group transactions `{ category, amount }` by `category`, then log the count per category.",
        },
        hint: {
          ar: "يمكنك استخدام `Map.groupBy(txs, (t) => t.category)` مباشرة.",
          en: "Use `Map.groupBy(txs, (t) => t.category)` directly when supported.",
        },
        solution: {
          language: "JavaScript",
          code: `const txs = [
  { category: "food", amount: 15 },
  { category: "books", amount: 30 },
  { category: "food", amount: 22 },
];

const grouped =
  typeof Map.groupBy === "function"
    ? Map.groupBy(txs, (t) => t.category)
    : txs.reduce((m, t) => {
        const list = m.get(t.category) ?? [];
        list.push(t);
        return m.set(t.category, list);
      }, new Map());

for (const [cat, list] of grouped) {
  console.log(cat, "->", list.length);
}`,
          explanation: {
            ar: "`Map.groupBy` تختصر نمط التجميع المتكرر في سطر واحد مع الحفاظ على ترتيب الإدراج وأنواع المفاتيح.",
            en: "`Map.groupBy` replaces boilerplate grouping logic in one line while preserving key types and insertion order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قدّم الوضوح عبر `filter`/`map`/`flatMap`/`reduce`، وانتقل إلى تمرير `reduce` واحد فقط عند وجود حاجة فعلية للأداء.",
      "دوال البحث (`find`, `findLast`, `some`, `every`) تختصر التنفيذ فور معرفة النتيجة، وتذكّر أن `[].every(...)` يعيد `true`.",
      "`map`/`filter`/`forEach`/`reduce` تتخطى الفجوات في المصفوفات المتناثرة، بينما `find` و`for...of` تعاملها كـ `undefined`.",
      "استخدم `Object.groupBy` أو `Map.groupBy` للتجميع وحافظ دائمًا على نقاء دوال الـ callback دون تعديل البيانات الأصلية.",
    ],
    takeawaysEn: [
      "Prefer readable `filter`/`map`/`flatMap`/`reduce` chains; fuse into single-pass `reduce` only when profiling warrants it.",
      "Search and quantifier methods short-circuit; remember vacuous truth (`[].every(...) === true`).",
      "`map`/`filter`/`forEach`/`reduce` skip sparse holes, whereas `find` and `for...of` treat them as `undefined`.",
      "Use ES2024 `Object.groupBy`/`Map.groupBy` for grouping and keep callbacks pure (never mutate inputs).",
    ],
    glossary: [
      {
        term: "Short-circuiting",
        definition: {
          ar: "توقّف دالة البحث أو التحقق (`find`, `some`, `every`) عن التكرار فور حسم النتيجة النهائية.",
          en: "Stopping iteration in methods like `find`, `some`, or `every` as soon as the outcome is determined.",
        },
      },
      {
        term: "Vacuous Truth",
        definition: {
          ar: "إرجاع `every()` للقيمة `true` على مصفوفة فارغة لأنه لا يوجد أي عنصر يخالف الشرط.",
          en: "`[].every(predicate)` returning `true` because no element fails the predicate.",
        },
      },
      {
        term: "Pure Callback",
        definition: {
          ar: "دالة استدعاء لا تُحدث آثارًا جانبية ولا تعدّل المدخلات، وتعيد النتيجة نفسها لنفس المدخلات دائمًا.",
          en: "A callback with no side effects and no input mutation that always returns the same output for the same input.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `const courses = [
  { id: 1, title: "JS Core", level: "beginner", hours: 8, tags: ["js", "web"] },
  { id: 2, title: "CSS Grid", level: "beginner", hours: 5, tags: ["css", "web"] },
  { id: 3, title: "Async JS", level: "intermediate", hours: 10, tags: ["js", "async"] },
];

// Chaining: filter -> map
const beginnerTitles = courses
  .filter((c) => c.level === "beginner")
  .map((c) => c.title);
console.log("beginnerTitles:", beginnerTitles);

// flatMap unique tags
const uniqueTags = [...new Set(courses.flatMap((c) => c.tags))];
console.log("uniqueTags:", uniqueTags);

// Single-pass reduce
const totalHours = courses.reduce((sum, c) => sum + c.hours, 0);
console.log("totalHours:", totalHours);

// Short-circuiting checks
console.log("has intermediate:", courses.some((c) => c.level === "intermediate"));
console.log("last >= 6h:", courses.findLast((c) => c.hours >= 6)?.title);

// Pure update (no mutation)
const updated = courses.map((c) => (c.id === 1 ? { ...c, hours: 9 } : c));
console.log("orig h:", courses[0].hours, "updated h:", updated[0].hours);

// Grouping (ES2024 with fallback)
const byLevel =
  typeof Object.groupBy === "function"
    ? Object.groupBy(courses, (c) => c.level)
    : courses.reduce((acc, c) => {
        (acc[c.level] ??= []).push(c);
        return acc;
      }, Object.create(null));
console.log("group keys:", Object.keys(byLevel));`,
    quiz: [
      {
        questionAr:
          "ما ناتج `[].every((x) => x > 10)` و`[].some((x) => x > 10)`؟",
        questionEn:
          "What do `[].every((x) => x > 10)` and `[].some((x) => x > 10)` return?",
        optionsAr: [
          "`false` و`false`",
          "`true` و`true`",
          "`true` و`false`",
          "`false` و`true`",
        ],
        optionsEn: [
          "`false` and `false`",
          "`true` and `true`",
          "`true` and `false`",
          "`false` and `true`",
        ],
        answer: 2,
        explanationAr:
          "`every` تعيد `true` صدقًا فراغيًا لأنه لا يوجد عنصر مخالف، بينما `some` تعيد `false` لعدم وجود أي عنصر محقق للشرط.",
        explanationEn:
          "`every` returns `true` vacuously because no item fails, whereas `some` returns `false` because no item matches.",
      },
      {
        questionAr:
          "ماذا تفعل `[1, , 3].map((x) => x * 2)` مقارنة بـ `[1, , 3].find((x) => x === undefined)`؟",
        questionEn:
          "How does `[1, , 3].map((x) => x * 2)` behave compared to `[1, , 3].find((x) => x === undefined)`?",
        optionsAr: [
          "`map` تتخطى الفجوة وتبقيها، بينما `find` تعاملها كـ `undefined` وتطابقها",
          "كلاهما يتخطيان الفجوة ولا يريانها",
          "كلاهما يحوّلان الفجوة إلى `NaN`",
          "`map` ترمي `TypeError` عند الفجوة",
        ],
        optionsEn: [
          "`map` skips and preserves the hole, while `find` treats it as `undefined` and matches it",
          "Both skip the hole completely",
          "Both convert the hole to `NaN`",
          "`map` throws a `TypeError` on holes",
        ],
        answer: 0,
        explanationAr:
          "وفقًا لـ ECMA-262 تتخطى `map` الفجوات وتبقيها، بينما `find` تزور كل الفهارس من `0` إلى `length - 1` وتعامل الفجوة كـ `undefined`.",
        explanationEn:
          "Per ECMA-262, `map` skips missing indices and preserves holes, whereas `find` visits every index and reads holes as `undefined`.",
      },
      {
        questionAr:
          "أي دالة تعيد كائنًا بلا نموذج (`null`-prototype) لتفادي تصادم مفاتيح مثل `'toString'`؟",
        questionEn:
          "Which method returns a null-prototype object to avoid key collisions with `'toString'`?",
        optionsAr: [
          "Object.entries",
          "Array.prototype.flatMap",
          "Map.groupBy",
          "Object.groupBy",
        ],
        optionsEn: [
          "Object.entries",
          "Array.prototype.flatMap",
          "Map.groupBy",
          "Object.groupBy",
        ],
        answer: 3,
        explanationAr:
          "`Object.groupBy` (ES2024) تُنشئ كائنًا بلا نموذج (`null` prototype)، بينما `Map.groupBy` تعيد `Map`.",
        explanationEn:
          "`Object.groupBy` (ES2024) creates a null-prototype object, while `Map.groupBy` returns a `Map`.",
      },
      {
        questionAr:
          "ما النتيجة المتوقعة لاستدعاء `[].reduce((a, b) => a + b)` دون قيمة مبدئية؟",
        questionEn:
          "What happens when calling `[].reduce((a, b) => a + b)` with no initial value?",
        optionsAr: [
          "يعيد `0`",
          "يرمي `TypeError`",
          "يعيد `undefined`",
          "يعيد `NaN`",
        ],
        optionsEn: [
          "Returns `0`",
          "Throws a `TypeError`",
          "Returns `undefined`",
          "Returns `NaN`",
        ],
        answer: 1,
        explanationAr:
          "لا يوجد عنصر أول ليعمل كمُجمِّع مبدئي، فترمي `reduce` خطأ `TypeError` صريحًا.",
        explanationEn:
          "There is no first element to act as the initial accumulator, so `reduce` explicitly throws a `TypeError`.",
      },
    ],
  },
  {
    slug: "objects-destructuring",
    titleAr:
      "الكائنات والتفكيك (Destructuring): الخصائص الخاصة والموروثة، ترتيب التعداد، النسخ السطحي، ونمط كائن الخيارات",
    titleEn:
      "Objects and Destructuring: own vs inherited properties, enumeration order, shallow copy trap, and options objects",
    summaryAr:
      "الفرق بين الخصائص الخاصة والموروثة، وترتيب التعداد في ECMA-262 (`[[OwnPropertyKeys]]`)، وأدوات `Object.keys/values/entries/fromEntries` و`Object.assign` و`Object.hasOwn` مقابل `hasOwnProperty` و`in`، والاختصارات والمفاتيح المحسوبة، والتفكيك المتقدّم للمصفوفات والكائنات، وفخ النسخ السطحي، ونمط كائن الخيارات للدوال.",
    summaryEn:
      "Own vs inherited properties, ECMA-262 `[[OwnPropertyKeys]]` enumeration order, `Object.keys/values/entries/fromEntries`, `Object.assign`, `Object.hasOwn` vs `hasOwnProperty` vs `in`, shorthand and computed keys, array/object destructuring (defaults, renaming, nesting, rest), the shallow-copy trap, and the options-object parameter pattern.",
    duration: "50 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment",
    prerequisitesAr: [
      "الدرس الأول في الوحدة الأولى (الأنواع الثمانية والمراجع) والدروس السابقة من الوحدة الثانية.",
    ],
    prerequisitesEn: [
      "Unit 1 Lesson 1 (types and references) and the previous two lessons of Unit 2.",
    ],
    objectivesAr: [
      "التمييز بين الخصائص الخاصة والموروثة، واختيار الفحص الآمن `Object.hasOwn` بدل `hasOwnProperty` أو `in` عند اللزوم.",
      "شرح ترتيب تعداد الخصائص في ECMA-262 (`[[OwnPropertyKeys]]`) واستخدام `Object.keys/values/entries/fromEntries` و`Object.assign`.",
      "تطبيق اختصارات الكائنات والمفاتيح المحسوبة وتفكيك المصفوفات والكائنات (الافتراضيات، إعادة التسمية، التداخل، الباقي `...rest`).",
      "تجنّب فخ النسخ السطحي (Shallow Copy Trap) وتصميم دوال مرنة باستخدام نمط كائن الخيارات (Options Object Pattern).",
    ],
    objectivesEn: [
      "Distinguish own vs inherited properties and pick safe checks (`Object.hasOwn` vs `hasOwnProperty` vs `in`).",
      "Explain ECMA-262 `[[OwnPropertyKeys]]` enumeration order and use `Object.keys/values/entries/fromEntries` and `Object.assign`.",
      "Write shorthand/computed keys and full destructuring patterns (defaults, renaming, nesting, rest).",
      "Avoid the shallow-copy trap and design clean APIs with the options-object parameter pattern.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "الخصائص الخاصة مقابل الموروثة وفحوص الوجود (`Object.hasOwn` و`hasOwnProperty` و`in`)",
          en: "Own vs inherited properties and existence checks",
        },
        paragraphs: {
          ar: [
            "يمتلك كل كائن في JavaScript **خصائص خاصة (`Own Properties`)** معرَّفة مباشرةً عليه، وقد يرث خصائص أخرى عبر **سلسلة النماذج (`Prototype Chain`)** مثل `toString` القادمة من `Object.prototype`. لفحص وجود خاصية، لديك ثلاث أدوات تختلف جذريًا: المعامل **`in`** يفحص الخصائص الخاصة **والموروثة معًا** (`'toString' in obj` يعيد `true`). أما **`obj.hasOwnProperty(key)`** فتفحص الخاصة فقط لكنها تفشل في حالتين شهيرتين: عندما يُنشأ الكائن بـ `Object.create(null)` (لا يملك الدالة أصلًا!) أو عندما يظلّل الكائن خاصية بالاسم نفسه `{ hasOwnProperty: () => false }`.",
            "لهذا قدّم معيار **ES2022** الدالة الثابتة الآمنة **`Object.hasOwn(obj, key)`**: فهي تعمل على الكائنات بلا نموذج (`null`-prototype) ولا تتأثر بتظليل الأسماء، وهي الخيار القياسي الموصى به في كل كود حديث.",
            "أما ترتيب تعداد الخصائص فموثّق بدقة في العملية الداخلية **`[[OwnPropertyKeys]]`** في ECMA-262: تأتي أولًا **مفاتيح فهارس المصفوفة** (الأعداد الصحيحة غير السالبة مرتّبة تصاعديًا رقميًا)، تليها **بقية المفاتيح النصية بترتيب إنشائها**، ثم **الرموز (`Symbol`) بترتيب إنشائها**. هذا يفسّر لماذا تظهر `{ b: 1, 2: 'two', a: 3, 1: 'one' }` بالترتيب `['1', '2', 'b', 'a']`!",
          ],
          en: [
            "Every object holds **own properties** defined directly on it and may also expose **inherited properties** through its **prototype chain** (like `toString` from `Object.prototype`). Three checks differ sharply: **`in`** searches *both* own and inherited properties (`'toString' in {}` is `true`). **`obj.hasOwnProperty(key)`** checks only own properties, but breaks on `Object.create(null)` (no prototype method) and when an object shadows the key `{ hasOwnProperty: () => false }`.",
            "**ES2022** added **`Object.hasOwn(obj, key)`** as the safe, canonical replacement: it works on null-prototype objects and is immune to shadowing.",
            "Property order is strictly specified by ECMA-262 **`[[OwnPropertyKeys]]`**: first **array-index keys** sorted numerically ascending, then **all other string keys** in insertion order, and finally **symbol keys** in insertion order. That is why `{ b: 1, 2: 'two', a: 3, 1: 'one' }` enumerates as `['1', '2', 'b', 'a']`!",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const bare = Object.create(null); // no Object.prototype
bare.token = "abc";

console.log("in toString:", "toString" in {});           // true (inherited)
console.log("hasOwn toString:", Object.hasOwn({}, "toString")); // false
console.log("hasOwn bare.token:", Object.hasOwn(bare, "token")); // true
// bare.hasOwnProperty("token") would throw TypeError!

// ECMA-262 [[OwnPropertyKeys]] order
const mixed = { b: 1, 2: "two", a: 3, 1: "one" };
console.log(Object.keys(mixed)); // ["1", "2", "b", "a"]`,
          explanation: {
            ar: "`Object.hasOwn` تعمل بأمان على `Object.create(null)` ولا تنخدع بالخصائص الموروثة، بينما `Object.keys` تلتزم بترتيب الأعداد الصحيحة أولًا ثم النصوص بترتيب الإنشاء.",
            en: "`Object.hasOwn` handles null-prototype objects safely and ignores inherited keys, while `Object.keys` places integer indices first in ascending order followed by other string keys in creation order.",
          },
          expectedOutput: `in toString: true
hasOwn toString: false
hasOwn bare.token: true
[ '1', '2', 'b', 'a' ]`,
        },
      },
      {
        title: {
          ar: "`Object.keys/values/entries/fromEntries` و`Object.assign` والاختصارات",
          en: "`Object.keys/values/entries/fromEntries`, `Object.assign`, and shorthand syntax",
        },
        paragraphs: {
          ar: [
            "الدوال الثلاث **`Object.keys(o)`** و**`Object.values(o)`** و**`Object.entries(o)`** تعيد مصفوفات من **الخصائص الخاصة القابلة للتعداد وذات المفاتيح النصية فقط** (تتجاهل الموروثة والـ Symbols وغير القابلة للتعداد مثل `length` في المصفوفة). وبفضل **`Object.fromEntries(pairs)`** يمكنك تحويل الكائن إلى مصفوفة أزواج `[key, value]`، تطبيق `filter`/`map` عليها، ثم إعادتها كائنًا جديدًا في سطر واحد!",
            "أما **`Object.assign(target, ...sources)`** فتنسخ جميع الخصائص الخاصة القابلة للتعداد (**النصية والرمزية `Symbol` معًا**) من المصادر إلى الكائن الهدف **`target`**، وتُعيد `target` بعد تعديله في مكانه (لذلك نمرّر `{}` أولًا لتجنّب التعديل). وانتبه أن `Object.assign` تستدعي دوال `setter`/`getter` أثناء النسخ، بعكس انتشار الكائن `{ ...src }` الذي يعرّف خصائص بيانات مباشرة.",
            "وفي الصياغة الحديثة للكائنات الحرفية: **الاختصار (`{ name, age }`)** عندما يتطابق اسم المتغير والمفتاح، **اختصار الدوال (`{ greet() {} }`)**، و**المفاتيح المحسوبة (`{ [key]: value }`)** لتسمية خاصية ديناميكيًا من تعبير في وقت التشغيل.",
          ],
          en: [
            "**`Object.keys(o)`**, **`Object.values(o)`**, and **`Object.entries(o)`** return arrays of **own, enumerable, string-keyed properties only** (skipping inherited keys, symbols, and non-enumerables). Pairing `Object.entries` with **`Object.fromEntries`** lets you transform objects using `filter`/`map` cleanly in one expression.",
            "**`Object.assign(target, ...sources)`** copies own enumerable **string and symbol** properties onto `target` **mutating `target` in place** (pass `{}` first to avoid mutating an existing object). Unlike spread `{ ...src }`, `Object.assign` invokes setters on `target`.",
            "Modern object literal syntax adds **shorthand properties** (`{ name, age }`), **shorthand methods** (`{ greet() {} }`), and **computed property names** (`{ [dynamicKey]: value }`).",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const prices = { apple: 3, banana: 1, mango: 5 };
const doubledExpensive = Object.fromEntries(
  Object.entries(prices)
    .filter(([, price]) => price >= 3)
    .map(([item, price]) => [item, price * 2]),
);
console.log(doubledExpensive); // { apple: 6, mango: 10 }

// Shorthand + computed property key
const field = "role";
const role = "editor";
const account = {
  id: 7,
  role,
  [\`is_\${field}_active\`]: true,
  label() {
    return \`#\${this.id}:\${this.role}\`;
  },
};
console.log(account.label(), account.is_role_active);`,
          explanation: {
            ar: "`Object.entries` مع `Object.fromEntries` تتيح معالجة الكائنات بأدوات المصفوفات الوظيفية، بينما `[...]` تسمّي المفتاح ديناميكيًا.",
            en: "`Object.entries` paired with `Object.fromEntries` unlocks array methods on objects, while `[...]` evaluates the property name dynamically.",
          },
          expectedOutput: `{ apple: 6, mango: 10 }
#7:editor true`,
        },
      },
      {
        title: {
          ar: "التفكيك (Destructuring) وفخ النسخ السطحي ونمط كائن الخيارات",
          en: "Destructuring, the shallow copy trap, and the options-object pattern",
        },
        paragraphs: {
          ar: [
            "يسمح **التفكيك (Destructuring)** باستخراج قيم من المصفوفات والكائنات مباشرةً إلى متغيرات مع دعم كامل لـ: **إعادة التسمية** (`const { name: fullName } = user`)، **القيم الافتراضية** (تُفعَّل **فقط عندما تكون القيمة `undefined`** لا `null`!)، **التداخل** (`const { address: { city } } = user`)، و**معامل الباقي `...rest`** لالتقاط ما تبقّى في مصفوفة أو كائن جديد (ويجب أن يكون `rest` آخر عنصر في النمط). وفي المصفوفات يمكنك تخطّي عناصر بفاصلة فارغة `const [, second] = arr`.",
            "احذر من **فخ النسخ السطحي (Shallow Copy Trap)**: انتشار الكائن `{ ...original }` أو `Object.assign({}, original)` أو `arr.slice()` تنسخ **المستوى الأول فقط**؛ أي كائن أو مصفوفة متداخلة داخله تبقى **مشاركةً لنفس المرجع**! فتعديل `copy.meta.tags.push('x')` يعدّل `original.meta.tags` أيضًا. لنسخة عميقة حقيقية (من القيم القابلة للتسلسل) استخدم **`structuredClone(original)`**.",
            "أخيرًا، أحد أنظف أنماط تصميم الدوال في JavaScript هو **نمط كائن الخيارات (`Options Object Pattern`)**: بدلًا من دالة بمعاملات موقعية مبهمة `createUser('Sara', true, false, 30)`، نستقبل كائنًا مفكَّكًا بقيم افتراضية `function createUser({ name, isAdmin = false, limit = 10 } = {})`. لاحظ **`= {}`** في النهاية: من دونها يرمي استدعاء `createUser()` بدون وسائط خطأ `TypeError`!",
          ],
          en: [
            "**Destructuring** unpacks values from arrays and objects with **renaming** (`{ name: fullName }`), **defaults** (triggered strictly by `undefined`, *not* `null`!), **nesting** (`{ address: { city } }`), and **`...rest`** to gather remaining items/properties (must be the final element). Array destructuring also supports skipping elements (`const [, second] = arr`).",
            "Watch out for the **shallow-copy trap**: `{ ...original }`, `Object.assign({}, original)`, and `arr.slice()` only copy the **top level**. Nested objects and arrays share the exact same reference, so mutating `copy.nested.x` silently mutates `original.nested.x`. For a deep clone of structured data, use **`structuredClone(original)`**.",
            "The **options-object parameter pattern** keeps function APIs self-documenting: instead of `createUser('Sara', true, false, 30)`, write `function createUser({ name, isAdmin = false, limit = 10 } = {})`. That trailing **`= {}`** ensures calling `createUser()` with no arguments does not throw a `TypeError`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// 1. Destructuring: rename, default (only for undefined!), nested, rest
const payload = {
  id: 42,
  title: null,
  profile: { handle: "sanad" },
  a: 1,
  b: 2,
};
const {
  id: userId,
  title = "Untitled",          // stays null because title !== undefined!
  missing = "Fallback",        // "Fallback" because missing === undefined
  profile: { handle },
  ...rest
} = payload;
console.log({ userId, title, missing, handle, rest });

// 2. Shallow copy trap vs structuredClone
const orig = { name: "Ali", meta: { tags: ["js"] } };
const shallow = { ...orig };
shallow.meta.tags.push("bug");
console.log("orig mutated by shallow:", orig.meta.tags); // ["js", "bug"]

const deep = structuredClone(orig);
deep.meta.tags.push("safe");
console.log("orig untouched by deep:", orig.meta.tags);  // ["js", "bug"]

// 3. Options-object pattern with safe = {} default
function formatPrice({ amount = 0, currency = "USD", decimals = 2 } = {}) {
  return \`\${currency} \${amount.toFixed(decimals)}\`;
}
console.log(formatPrice());
console.log(formatPrice({ amount: 19.5, currency: "SAR" }));`,
          explanation: {
            ar: "لاحظ أن القيمة الافتراضية لم تعمل مع `title: null` لأن التفكيك يفحص `=== undefined` فقط، وأن `shallow` شارك نفس مرجع `meta.tags` بينما عزلته `structuredClone`.",
            en: "Defaults skip `title: null` because destructuring only triggers on `undefined`. `shallow` shared `meta.tags`, while `structuredClone` isolated it completely.",
          },
          expectedOutput: `{
  userId: 42,
  title: null,
  missing: 'Fallback',
  handle: 'sanad',
  rest: { a: 1, b: 2 }
}
orig mutated by shallow: [ 'js', 'bug' ]
orig untouched by deep: [ 'js', 'bug' ]
USD 0.00
SAR 19.50`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "خطر تلوّث النموذج (`Prototype Pollution`) مع المفاتيح القادمة من المستخدم",
            en: "Prototype pollution risk with user-supplied keys",
          },
          body: {
            ar: "لا تنسخ خصائص من JSON غير موثوق مباشرة إلى كائن عادي بمفاتيح ديناميكية مثل `target[key] = val` دون تصفية `'__proto__'` و`'constructor'` و`'prototype'`، أو استخدم `Map` / `Object.create(null)`.",
            en: "Never copy untrusted JSON keys straight into plain objects via `target[key] = val` without rejecting `'__proto__'`, `'constructor'`, and `'prototype'` — or store dynamic keys in a `Map` / `Object.create(null)`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تفكيك معامِل كائن دون القيمة الافتراضية `= {}`",
          en: "Destructuring an options parameter without `= {}`",
        },
        body: {
          ar: "كتابة `function init({ debug = false }) {}` ترمي `TypeError` إذا استُدعيت كـ `init()` بلا وسائط. أضف `= {}` دائمًا.",
          en: "`function init({ debug = false }) {}` throws a `TypeError` when called as `init()`. Always append `= {}`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن `{ ...obj }` ينسخ الكائن بعمق",
          en: "Assuming `{ ...obj }` creates a deep clone",
        },
        body: {
          ar: "الانتشار `...` و`Object.assign` ينسخان المستوى الأول فقط وتظل الكائنات المتداخلة مشتركة بالمرجع. استخدم `structuredClone` أو أعد نسخ كل مستوى متداخل صراحةً.",
          en: "Spread `...` and `Object.assign` perform shallow copies; nested objects still share references. Use `structuredClone` or copy nested levels explicitly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصفية كائن دون تعديل الأصل",
          en: "Exercise 1: Pick/omit object keys non-destructively",
        },
        prompt: {
          ar: "اكتب دالة `omit(obj, keys)` تعيد كائنًا جديدًا يحتوي جميع الخصائص الخاصة القابلة للتعداد في `obj` ما عدا المفاتيح الموجودة في المصفوفة `keys`.",
          en: "Write `omit(obj, keys)` returning a new object with all own enumerable properties of `obj` except the ones listed in `keys`.",
        },
        hint: {
          ar: "حوّل `keys` إلى `Set`، ثم استخدم `Object.entries` مع `filter` و`Object.fromEntries`.",
          en: "Put `keys` in a `Set`, then combine `Object.entries`, `filter`, and `Object.fromEntries`.",
        },
        solution: {
          language: "JavaScript",
          code: `function omit(obj, keys) {
  const blocked = new Set(keys);
  return Object.fromEntries(
    Object.entries(obj).filter(([key]) => !blocked.has(key)),
  );
}

const user = { id: 1, name: "Lina", passwordHash: "secret" };
console.log(omit(user, ["passwordHash"]));`,
          explanation: {
            ar: "`Set.has` تعطي فحصًا O(1) لكل مفتاح وتعيد `Object.fromEntries` كائنًا جديدًا نظيفًا.",
            en: "`Set.has` gives O(1) lookup per key and `Object.fromEntries` builds a clean new object.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة بإعدادات اختيارية عبر Options Object",
          en: "Exercise 2: Function using the options-object pattern",
        },
        prompt: {
          ar: "اكتب دالة `buildTag({ tag = 'div', text = '', attrs = {} } = {})` تعيد نصًا مثل `<div id=\"x\">hi</div>` دون استخدام DOM، وتعمل بأمان عند استدعائها بدون وسائط.",
          en: "Write `buildTag({ tag = 'div', text = '', attrs = {} } = {})` returning a string like `<div id=\"x\">hi</div>` with no DOM dependency, safely callable with zero arguments.",
        },
        hint: {
          ar: 'حوّل `Object.entries(attrs)` إلى أزواج `k="v"` مفصولة بمسافة.',
          en: 'Map `Object.entries(attrs)` to `k="v"` strings joined by spaces.',
        },
        solution: {
          language: "JavaScript",
          code: `function buildTag({ tag = "div", text = "", attrs = {} } = {}) {
  const attrStr = Object.entries(attrs)
    .map(([k, v]) => \` \${k}="\${v}"\`)
    .join("");
  return \`<\${tag}\${attrStr}>\${text}</\${tag}>\`;
}

console.log(buildTag());
console.log(buildTag({ tag: "button", text: "Save", attrs: { type: "submit" } }));`,
          explanation: {
            ar: "نمط كائن الخيارات مع `= {}` يجعل كل المعاملات اختيارية وواضحة بالاسم.",
            en: "The options-object pattern with `= {}` makes every argument optional and self-documenting by name.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `Object.hasOwn(obj, key)` بدل `hasOwnProperty` أو `in` لفحص الخصائص الخاصة بأمان.",
      "ترتيب التعداد في ECMA-262: فهارس المصفوفة الصاعدة، ثم النصوص بترتيب الإنشاء، ثم الرموز (Symbols).",
      "القيم الافتراضية في التفكيك تُفعَّل عند `undefined` فقط لا `null`؛ وأضف `= {}` دائمًا لنمط كائن الخيارات.",
      "الانتشار `{ ...obj }` و`Object.assign` ينسخان سطحيًا فقط؛ استخدم `structuredClone` للنسخ العميق.",
    ],
    takeawaysEn: [
      "Prefer `Object.hasOwn(obj, key)` over `hasOwnProperty` or `in` for safe own-property checks.",
      "ECMA-262 key order: ascending integer indices, then other strings in creation order, then symbols.",
      "Destructuring defaults only trigger on `undefined` (not `null`); always default options parameters to `= {}`.",
      "Spread `{ ...obj }` and `Object.assign` are shallow copies; use `structuredClone` for deep cloning.",
    ],
    glossary: [
      {
        term: "Own Property",
        definition: {
          ar: "خاصية معرّفة مباشرةً على الكائن نفسه وليست موروثة من سلسلة النماذج.",
          en: "A property defined directly on the object itself rather than inherited via its prototype chain.",
        },
      },
      {
        term: "Shallow Copy",
        definition: {
          ar: "نسخة تُنشئ غلافًا جديدًا للمستوى الأول فقط وتُبقي الكائنات المتداخلة تشير إلى نفس المراجع.",
          en: "A copy that duplicates only top-level properties while nested objects continue sharing references.",
        },
      },
      {
        term: "Options Object Pattern",
        definition: {
          ar: "نمط تمرير كائن مفكَّك واحد بقيم افتراضية `= {}` بدلًا من سلسلة طويلة من المعاملات الموقعية.",
          en: "Passing a single destructured object parameter with defaults and `= {}` instead of positional arguments.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `// 1. Own vs inherited & enumeration order
const bare = Object.create(null);
bare.x = 1;
console.log("hasOwn bare.x:", Object.hasOwn(bare, "x"));
console.log("key order:", Object.keys({ b: 1, 10: "ten", a: 2, 2: "two" }));

// 2. entries / fromEntries transform
const scores = { math: 80, science: 95, history: 60 };
const passing = Object.fromEntries(
  Object.entries(scores).filter(([, s]) => s >= 70),
);
console.log("passing:", passing);

// 3. Destructuring (defaults, renaming, nested, rest)
const settings = { theme: "dark", fontSize: null, layout: { rtl: true }, v: 2 };
const {
  theme: mode,
  fontSize = 16, // stays null
  lang = "ar",   // defaults because undefined
  layout: { rtl },
  ...extra
} = settings;
console.log({ mode, fontSize, lang, rtl, extra });

// 4. Shallow copy trap vs structuredClone
const state = { user: { name: "Nora" } };
const shallow = { ...state };
const deep = structuredClone(state);
deep.user.name = "Maha";
console.log("state:", state.user.name, "shallow:", shallow.user.name, "deep:", deep.user.name);

// 5. Options-object pattern
function greet({ name = "Guest", lang: l = "en" } = {}) {
  return l === "ar" ? \`مرحبًا، \${name}\` : \`Hello, \${name}\`;
}
console.log(greet());
console.log(greet({ name: "Sanad", lang: "ar" }));`,
    quiz: [
      {
        questionAr:
          "ما ناتج `Object.keys({ z: 1, 10: 'a', 2: 'b', a: 3 })` وفق ECMA-262؟",
        questionEn:
          "What does `Object.keys({ z: 1, 10: 'a', 2: 'b', a: 3 })` return per ECMA-262?",
        optionsAr: [
          "['2', '10', 'z', 'a']",
          "['z', '10', '2', 'a']",
          "['10', '2', 'a', 'z']",
          "['a', 'z', '2', '10']",
        ],
        optionsEn: [
          "['2', '10', 'z', 'a']",
          "['z', '10', '2', 'a']",
          "['10', '2', 'a', 'z']",
          "['a', 'z', '2', '10']",
        ],
        answer: 0,
        explanationAr:
          "تأتي فهارس الأعداد الصحيحة مرتّبة تصاعديًا رقميًا أولًا (`'2'` ثم `'10'`)، تليها المفاتيح النصية الأخرى بترتيب إنشائها (`'z'` ثم `'a'`).",
        explanationEn:
          "Non-negative integer index keys come first in numeric ascending order (`'2'`, `'10'`), followed by other string keys in creation order (`'z'`, `'a'`).",
      },
      {
        questionAr:
          "لماذا يُفضَّل `Object.hasOwn(obj, key)` على `obj.hasOwnProperty(key)`؟",
        questionEn:
          "Why is `Object.hasOwn(obj, key)` preferred over `obj.hasOwnProperty(key)`?",
        optionsAr: [
          "لأنه يفحص سلسلة النماذج أيضًا",
          "لأنه يحوّل المفاتيح إلى أحرف صغيرة",
          "لأنه يعمل على كائنات `Object.create(null)` ولا يتأثر بتظليل الاسم",
          "لأنه ينسخ الخاصية تلقائيًا",
        ],
        optionsEn: [
          "It also searches the prototype chain",
          "It lowercases keys automatically",
          "It works on `Object.create(null)` objects and resists shadowing",
          "It copies the property automatically",
        ],
        answer: 2,
        explanationAr:
          "الكائنات المنشأة بـ `Object.create(null)` لا ترث `hasOwnProperty` فاستدعاؤها يرمي `TypeError`، كما قد يظلّل الكائن هذا الاسم.",
        explanationEn:
          "Null-prototype objects lack `hasOwnProperty` (throwing `TypeError`), and plain objects can shadow that property name.",
      },
      {
        questionAr: "ما قيمة `x` بعد `const { x = 10 } = { x: null };`؟",
        questionEn: "What is `x` after `const { x = 10 } = { x: null };`?",
        optionsAr: ["10", "null", "undefined", "خطأ TypeError"],
        optionsEn: ["10", "null", "undefined", "TypeError"],
        answer: 1,
        explanationAr:
          "القيم الافتراضية في التفكيك تُفعَّل فقط عندما تكون القيمة `undefined` بالضبط؛ أما `null` فتُقبل كما هي.",
        explanationEn:
          "Destructuring defaults only kick in when the value is strictly `undefined`; `null` is kept as-is.",
      },
      {
        questionAr:
          "إذا كان `const a = { n: { v: 1 } }; const b = { ...a }; b.n.v = 2;` فما قيمة `a.n.v`؟",
        questionEn:
          "Given `const a = { n: { v: 1 } }; const b = { ...a }; b.n.v = 2;`, what is `a.n.v`?",
        optionsAr: ["1", "undefined", "خطأ TypeError", "2"],
        optionsEn: ["1", "undefined", "TypeError", "2"],
        answer: 3,
        explanationAr:
          "الانتشار `{ ...a }` نسخ سطحي فقط، لذا `a.n` و`b.n` يشيران إلى نفس الكائن في الذاكرة.",
        explanationEn:
          "Object spread `{ ...a }` is a shallow copy, so `a.n` and `b.n` reference the exact same nested object.",
      },
    ],
  },
];
