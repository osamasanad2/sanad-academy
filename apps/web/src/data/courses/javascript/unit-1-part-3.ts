import type { CourseLesson } from "@/data/course-types";

const prototypesDemo = `// واصفات الخصائص
const user = { name: "Sara" };
Object.defineProperty(user, "id", { value: 7, enumerable: false });
console.log(Object.getOwnPropertyDescriptor(user, "id"));
console.log(Object.keys(user)); // id مخفي من العد
user.id = 99; // يُتجاهل صامتًا في الوضع المتساهل (TypeError في الصارم)
console.log(user.id);

// سلسلة [[Prototype]] بـObject.create
const animal = {
  speak() {
    return this.name + " makes a sound";
  },
};
const dog = Object.create(animal, { name: { value: "Rex", enumerable: true } });
console.log(dog.speak());
console.log(Object.getPrototypeOf(dog) === animal);
console.log(Object.hasOwn(dog, "speak"), "speak" in dog);

// دالة بانية وnew
function Point(x, y) {
  this.x = x;
  this.y = y;
}
Point.prototype.norm = function () {
  return Math.hypot(this.x, this.y);
};
const p = new Point(3, 4);
console.log(p.norm(), p instanceof Point, p.constructor === Point);

// صيغة class: نفس الآلية، سطح ألطف
class Account {
  #balance = 0;
  static count = 0;
  constructor(owner) {
    this.owner = owner;
    Account.count++;
  }
  get balance() {
    return this.#balance;
  }
  set balance(v) {
    if (!Number.isFinite(v) || v < 0) throw new RangeError("Invalid balance");
    this.#balance = v;
  }
  deposit(n) {
    this.balance = this.#balance + n;
    return this;
  }
}
class Savings extends Account {
  constructor(owner, rate) {
    super(owner);
    this.rate = rate;
  }
  deposit(n) {
    return super.deposit(n * (1 + this.rate));
  }
}
const s = new Savings("Omar", 0.1).deposit(100);
console.log(s.balance, s instanceof Account, Account.count);
console.log(typeof Account, Object.hasOwn(Account.prototype, "deposit"));
try {
  s.balance = -5;
} catch (e) {
  console.log(e.name + ": " + e.message);
}

// تركيب فوق وراثة
const canFly = (o) => ({ fly: () => o.name + " flies" });
const bird = { name: "Hawk" };
console.log(Object.assign(bird, canFly(bird)).fly());

// قواميس آمنة
const dict = Object.create(null);
dict["__proto__"] = 1;
console.log(Object.keys(dict), Object.getPrototypeOf(dict));
`;

const projectCode = `// ===== متجر سند: سلة وفاتورة (برنامج وحدة تحكم) =====
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

// --- 1. تحليل آمن من الإكراه (لا تثق بمدخل خام أبدًا) ---
function parseQuantity(raw) {
  if (typeof raw === "string" && raw.trim() === "") {
    throw new ValidationError("Quantity is required", "quantity");
  }
  const n = Number(raw);
  if (!Number.isFinite(n) || !Number.isInteger(n) || n <= 0) {
    throw new ValidationError("Quantity must be a positive integer", "quantity");
  }
  return n;
}

// --- 2. سنتات صحيحة للمال ---
function toCents(raw) {
  if (raw == null || (typeof raw === "string" && raw.trim() === "")) {
    throw new ValidationError("Price is required", "price");
  }
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) {
    throw new ValidationError("Price must be a non-negative number", "price");
  }
  return Math.round(n * 100);
}

function formatMoney(cents) {
  const sign = cents < 0 ? "-" : "";
  const abs = Math.abs(cents);
  return sign + "$" + Math.floor(abs / 100) + "." + String(abs % 100).padStart(2, "0");
}

// --- 3. صنف بحقول خاصة ---
class Invoice {
  #lines;
  #taxBp;
  #discountBp;

  constructor(lines, options) {
    this.#lines = lines.map((l) => Object.freeze({ ...l }));
    // ?? يبقي 0 صريحًا؛ || كان سيستبدله خطأ
    this.#taxBp = options?.taxBp ?? 1500;
    this.#discountBp = options?.discount?.percentBp ?? 0;
  }
  get lines() {
    return this.#lines;
  }
  get subtotal() {
    return this.#lines.reduce((sum, l) => sum + l.unitCents * l.qty, 0);
  }
  get discount() {
    return Math.round((this.subtotal * this.#discountBp) / 10000);
  }
  get tax() {
    return Math.round(((this.subtotal - this.discount) * this.#taxBp) / 10000);
  }
  get total() {
    return this.subtotal - this.discount + this.tax;
  }
  print() {
    this.#lines.forEach((l) => {
      console.log(l.sku + " x" + l.qty + " @ " + formatMoney(l.unitCents) + " = " + formatMoney(l.unitCents * l.qty));
    });
    console.log("Subtotal: " + formatMoney(this.subtotal));
    console.log("Discount: -" + formatMoney(this.discount));
    console.log("Tax:      " + formatMoney(this.tax));
    console.log("TOTAL:    " + formatMoney(this.total));
  }
}

// --- 4. مصنع إغلاق: العناصر خاصة حقًا ---
function createCart() {
  const items = new Map();
  return {
    add(sku, price, qty) {
      if (typeof sku !== "string" || sku.trim() === "") {
        throw new ValidationError("SKU is required", "sku");
      }
      const unitCents = toCents(price);
      const q = parseQuantity(qty);
      const prev = items.get(sku)?.qty ?? 0;
      items.set(sku, { sku, unitCents, qty: prev + q });
      return this;
    },
    remove(sku) {
      return items.delete(sku);
    },
    get size() {
      return items.size;
    },
    checkout(options) {
      if (items.size === 0) throw new ValidationError("Cart is empty", "cart");
      return new Invoice([...items.values()], options);
    },
  };
}

// --- تشغيل عرض ---
const cart = createCart();
cart.add("pen", "1.10", "3").add("book", 19.99, 2);
const invoice = cart.checkout({ discount: { percentBp: 1000 } });
invoice.print();

// --- اختبارات بـconsole.assert (تطبع عند الفشل فقط) ---
console.assert(invoice.subtotal === 4328, "subtotal");
console.assert(invoice.discount === 433, "discount");
console.assert(invoice.tax === 584, "tax");
console.assert(invoice.total === 4479, "total");
console.assert(toCents("0.1") + toCents("0.2") === 30, "cents avoid 0.30000000000000004");
console.assert(cart.checkout({ taxBp: 0 }).tax === 0, "?? keeps explicit zero tax");

function fails(fn, field) {
  try {
    fn();
  } catch (e) {
    return e instanceof ValidationError && e.field === field;
  }
  return false;
}
console.assert(fails(() => createCart().add("x", "abc", 1), "price"), "NaN price");
console.assert(fails(() => createCart().add("x", 1, "2.5"), "quantity"), "fraction qty");
console.assert(fails(() => createCart().add("x", 1, ""), "quantity"), "empty qty");
console.assert(fails(() => createCart().checkout(), "cart"), "empty cart");
console.log("All checks executed (no assertion output above means success).");
`;

export const jsUnit1Part3: CourseLesson[] = [
  {
    slug: "prototypes-classes",
    titleAr:
      "الكائنات والنماذج الأولية (`[[Prototype]]`) والأصناف (`class`) والوراثة",
    titleEn: "Objects, prototypes (`[[Prototype]]`), classes, and inheritance",
    summaryAr:
      "نفهم كيف تعمل الكائنات فعليًا في المحرّك: واصفات الخصائص، سلسلة `[[Prototype]]`، `Object.create` والدوال البانية و`new`، ثم نرى أن `class` غلاف نحوي فوق الآلية نفسها، مع `extends` و`super` و`static` والحقول الخاصة `#` والمحصّلات والمعدّلات، وأخيرًا التركيب مقابل الوراثة وأمن تلوّث النماذج الأولية.",
    summaryEn:
      "Learn how objects really work inside the engine: property descriptors, the `[[Prototype]]` chain, `Object.create`, constructor functions and `new`, then see that `class` is syntactic sugar over the same machinery, with `extends`, `super`, `static`, private `#` fields, accessors, composition vs inheritance, and prototype-pollution security.",
    duration: "100 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
    prerequisitesAr: [
      "الدوال والنطاق (`scope`) والإغلاقات (`closures`) وقيمة `this` الأساسية.",
      "الأنواع الأولية مقابل الكائنات والمقارنة بالمرجع.",
    ],
    prerequisitesEn: [
      "Functions, scope, closures, and the basics of `this`.",
      "Primitives versus objects and comparison by reference.",
    ],
    objectivesAr: [
      "قراءة واصفات الخصائص (`writable` و`enumerable` و`configurable`) وضبطها بـ`Object.defineProperty` وتجميد الكائنات.",
      "تتبّع سلسلة `[[Prototype]]` عند قراءة الخاصية وكتابتها، وإنشاء كائنات بها عبر `Object.create` والدوال البانية و`new`.",
      "كتابة أصناف باستخدام `class` و`extends` و`super` و`static` والحقول الخاصة `#` والمحصّلات، وتفسير أنها تُترجم إلى النماذج الأولية.",
      "الموازنة بين الوراثة والتركيب والوقاية من تلوّث النماذج الأولية (`prototype pollution`).",
    ],
    objectivesEn: [
      "Read and configure property descriptors (`writable`, `enumerable`, `configurable`) and freeze objects.",
      "Trace the `[[Prototype]]` chain for property reads and writes and build objects with `Object.create`, constructor functions, and `new`.",
      "Write classes with `extends`, `super`, `static`, private `#` fields, and accessors, and explain how they desugar to prototypes.",
      "Weigh inheritance against composition and defend against prototype pollution.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "الكائن في المحرّك: خصائص وواصفات",
          en: "The object inside the engine: properties and descriptors",
        },
        paragraphs: {
          ar: [
            "يُعرّف ECMA-262 الكائن بأنه مجموعة من **الخصائص** مفتاحها سلسلة نصية أو `Symbol`، إضافةً إلى **فتحات داخلية** (`internal slots`) مثل `[[Prototype]]` و`[[Extensible]]` لا تظهر مباشرة للشيفرة. كل خاصية إما **خاصية بيانات** (`value` + `writable`) أو **خاصية وصول** (`get` + `set`)، ولكليهما `enumerable` و`configurable`. تُنشأ الخصائص بالتعيين المباشر بالقيم الافتراضية `true` للثلاثة، أما `Object.defineProperty` فتكون الافتراضيات `false` ما لم تحدّدها.",
            'هذه الواصفات هي أساس الكثير من السلوك: الخاصية غير القابلة للعدّ لا تظهر في `Object.keys` ولا `for...in` ولا `JSON.stringify`، وغير القابلة للكتابة ترفض التعيين (بصمت في الوضع العادي وبـ`TypeError` في الوضع الصارم `"use strict"` والأصناف دائمًا صارمة)، وغير القابلة للضبط لا تُحذف ولا تُعاد تعريفها. و`Object.freeze` تضبط `writable: false` و`configurable: false` لكل الخصائص وتمنع الإضافة، لكنها **سطحية** فلا تجمّد الكائنات المتداخلة.',
          ],
          en: [
            "ECMA-262 defines an object as a collection of **properties** keyed by strings or `Symbol`s, plus hidden **internal slots** such as `[[Prototype]]` and `[[Extensible]]`. A property is either a **data property** (`value` + `writable`) or an **accessor property** (`get` + `set`), and both have `enumerable` and `configurable`. Plain assignment creates properties with all three flags `true`, whereas `Object.defineProperty` defaults missing flags to `false`.",
            "Descriptors explain a lot of observable behavior: non-enumerable properties vanish from `Object.keys`, `for...in`, and `JSON.stringify`; non-writable ones reject assignment (silently in sloppy mode, with a `TypeError` in strict mode, and class bodies are always strict); non-configurable ones cannot be deleted or redefined. `Object.freeze` sets `writable: false` and `configurable: false` on every property and blocks additions, but it is **shallow**: nested objects stay mutable.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `const o = {};
Object.defineProperty(o, "id", { value: 1 }); // كل الأعلام false
console.log(Object.getOwnPropertyDescriptor(o, "id"));
const cfg = Object.freeze({ db: { host: "x" } });
cfg.db.host = "y"; // مسموح: التجميد سطحي
console.log(cfg.db.host, Object.isFrozen(cfg));`,
          explanation: {
            ar: "الواصف المطبوع يُظهر `writable: false` و`enumerable: false` و`configurable: false`؛ والتجميد لم يمنع تعديل الكائن الداخلي.",
            en: "The printed descriptor shows all flags `false`; freezing did not stop mutation of the nested object.",
          },
          expectedOutput:
            "{ value: 1, writable: false, enumerable: false, configurable: false }\ny true",
        },
        table: {
          title: {
            ar: "مستويات منع التعديل",
            en: "Levels of mutation protection",
          },
          headers: {
            ar: ["الدالة", "إضافة", "حذف", "تعديل القيم"],
            en: ["Function", "Add", "Delete", "Change values"],
          },
          rows: [
            {
              cellsAr: ["`preventExtensions`", "ممنوع", "مسموح", "مسموح"],
              cellsEn: ["`preventExtensions`", "No", "Yes", "Yes"],
            },
            {
              cellsAr: ["`seal`", "ممنوع", "ممنوع", "مسموح"],
              cellsEn: ["`seal`", "No", "No", "Yes"],
            },
            {
              cellsAr: ["`freeze`", "ممنوع", "ممنوع", "ممنوع (سطحيًا)"],
              cellsEn: ["`freeze`", "No", "No", "No (shallow)"],
            },
          ],
        },
      },
      {
        title: {
          ar: "سلسلة `[[Prototype]]` و`Object.create`",
          en: "The `[[Prototype]]` chain and `Object.create`",
        },
        paragraphs: {
          ar: [
            "لكل كائن فتحة داخلية `[[Prototype]]` تشير إلى كائن آخر أو إلى `null`. عند قراءة `obj.key` تنفّذ العملية الداخلية `[[Get]]`: تبحث عن الخاصية في الكائن نفسه، فإن لم تجدها انتقلت إلى `[[Prototype]]`، وهكذا حتى تجدها أو تصل إلى `null` فتُرجع `undefined`. هذه هي **سلسلة النماذج الأولية**. تذكّر أن **القراءة** تصعد السلسلة، أما **الكتابة** فتُنشئ (في الغالب) خاصية **خاصة بالكائن نفسه** تُظلّل ما في النموذج. والاستثناء: إن وُجد في السلسلة محصّل بلا معدّل أو خاصية `writable: false` فالكتابة تفشل، وإن وُجد معدّل فهو يُستدعى مع `this` الكائن الأصلي.",
            "تُنشئ `Object.create(proto, descriptors?)` كائنًا جديدًا فتحته `[[Prototype]]` هي `proto` مباشرة، وهي أنقى أداة لفهم الوراثة. ولقراءة النموذج استخدم `Object.getPrototypeOf` وللتعيين `Object.setPrototypeOf` (تجنّبها في المسارات الحرجة لأنها تُبطل تحسينات المحرّك). أما الخاصية `__proto__` فهي محصّل/معدّل قديم على `Object.prototype` وُحّد للتوافق فقط. ولفحص الملكية الذاتية استخدم `Object.hasOwn(obj, key)` بدل `obj.hasOwnProperty`، والعامل `in` يفحص السلسلة كلها.",
          ],
          en: [
            "Every object has an internal `[[Prototype]]` slot pointing to another object or `null`. Reading `obj.key` runs the internal `[[Get]]`: look on the object itself, otherwise follow `[[Prototype]]`, and so on until found or `null` yields `undefined`. That is the **prototype chain**. **Reads** climb the chain, but **writes** usually create an **own** property that shadows the inherited one. Exceptions: an inherited accessor with no setter, or an inherited `writable: false` data property, makes the write fail; an inherited setter is invoked with `this` set to the original receiver.",
            "`Object.create(proto, descriptors?)` creates an object whose `[[Prototype]]` is exactly `proto`, the purest way to see inheritance at work. Use `Object.getPrototypeOf` to read it and `Object.setPrototypeOf` to change it (avoid the latter on hot paths since it deoptimizes engine inline caches). `__proto__` is a legacy accessor on `Object.prototype`, standardized only for compatibility. For own-property checks prefer `Object.hasOwn(obj, key)` over `obj.hasOwnProperty`; the `in` operator checks the whole chain.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `const base = { kind: "base", hello() { return "hi " + this.name; } };
const child = Object.create(base);
child.name = "Lina";
console.log(child.hello());          // وُجد على القاعدة، this = الابن
child.kind = "child";                // ينشئ خاصية خاصة
console.log(base.kind, child.kind);  // base child
delete child.kind;
console.log(child.kind);             // base again (chain visible)`,
          expectedOutput: `hi Lina
base child
base`,
          explanation: {
            ar: "الكتابة ظلّلت `kind` ولم تغيّر `base`؛ وحذف الخاصية الذاتية أعاد كشف الموروثة.",
            en: "The write shadowed `kind` without touching `base`; deleting the own property re-exposed the inherited one.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "`[[Prototype]]` ليس `prototype`",
            en: "`[[Prototype]]` is not `.prototype`",
          },
          body: {
            ar: "الخاصية `.prototype` توجد على **الدوال** فقط، وهي الكائن الذي سيصبح `[[Prototype]]` للكائنات المُنشأة بـ`new` على تلك الدالة. أما `[[Prototype]]` فهو الرابط الداخلي لأي كائن. الخلط بينهما أشهر لبس في الموضوع.",
            en: "`.prototype` exists on **functions** only and is the object that becomes the `[[Prototype]]` of instances created with `new`. `[[Prototype]]` is the internal link every object has. Confusing the two is the classic mistake.",
          },
        },
      },
      {
        title: {
          ar: "الدوال البانية و`new` وصيغة `class` كسكّر نحوي",
          en: "Constructor functions, `new`, and `class` as syntactic sugar",
        },
        paragraphs: {
          ar: [
            "عند تنفيذ `new F(args)` تقوم اللغة بأربع خطوات: (1) تُنشئ كائنًا فارغًا `obj` فتحته `[[Prototype]]` هي `F.prototype`، (2) تستدعي `F` مع `this = obj`، (3) إن أرجعت `F` **كائنًا** صريحًا يُستخدم هو نتيجةً، وإلا (4) يُرجَع `obj`. لذلك تُوضع الحالة الخاصة بكل نسخة في الباني (`this.x = x`) وتُوضع الدوال المشتركة على `F.prototype` لتُخزَّن مرة واحدة لا نسخة لكل كائن. وكل دالة عادية تملك `prototype` يحوي `constructor` يشير إليها.",
            'صيغة `class` (ES2015) تُنتج دالة بانية حقيقية: `typeof Account` تُعطي `"function"`، والتوابع المعرّفة في جسم الصنف توضع على `Account.prototype` وهي **غير قابلة للعدّ**. الفروق عن الدوال البانية القديمة مهمة: جسم الصنف **صارم دائمًا**، واستدعاء الصنف دون `new` يرمي `TypeError`، والأصناف تخضع لـ**منطقة الموت المؤقتة** (`TDZ`) مثل `let` فلا تُرفع كالدوال، وتدعم `static` والحقول الخاصة اللتين لا مقابل مباشرًا لهما في الشكل القديم. إذن `class` ليست نموذج كائنات جديدًا بل واجهة أنظف للنماذج الأولية.',
          ],
          en: [
            "`new F(args)` performs four steps: (1) create an empty object `obj` whose `[[Prototype]]` is `F.prototype`, (2) call `F` with `this = obj`, (3) if `F` explicitly returns an **object**, that object is the result, otherwise (4) return `obj`. Per-instance state therefore belongs in the constructor (`this.x = x`), while shared behavior lives on `F.prototype` and is stored once, not copied per object. Every ordinary function has a `prototype` object with a `constructor` back-reference.",
            '`class` syntax (ES2015) yields a real constructor function: `typeof Account` is `"function"`, and methods in the class body are placed on `Account.prototype` as **non-enumerable** properties. The differences from old constructor functions matter: class bodies are **always strict**, calling a class without `new` throws a `TypeError`, classes live in the **temporal dead zone** like `let` (not hoisted like functions), and they support `static` members and private fields which have no direct legacy equivalent. So `class` is not a new object model, it is a cleaner interface to prototypes.',
          ],
        },
        code: {
          language: "javascript",
          snippet: `function Legacy(n) { this.n = n; }
Legacy.prototype.twice = function () { return this.n * 2; };

class Modern {
  constructor(n) { this.n = n; }
  twice() { return this.n * 2; }
}
console.log(new Legacy(2).twice(), new Modern(2).twice());
console.log(Object.keys(Modern.prototype));         // [] غير قابلة للعد
console.log(Object.keys(Legacy.prototype));         // ["twice"]
try { Modern(1); } catch (e) { console.log(e.name); } // TypeError`,
          expectedOutput: `4 4
[]
[ 'twice' ]
TypeError`,
          explanation: {
            ar: "النتيجتان متطابقتان وظيفيًا، لكن توابع الصنف غير قابلة للعدّ والاستدعاء دون `new` مرفوض.",
            en: "Both behave the same functionally, yet class methods are non-enumerable and calling without `new` is rejected.",
          },
        },
      },
      {
        title: {
          ar: "`extends` و`super` و`static` والحقول الخاصة والمحصّلات",
          en: "`extends`, `super`, `static`, private fields, and accessors",
        },
        paragraphs: {
          ar: [
            "`class B extends A` تضبط رابطين: `B.prototype.[[Prototype]] = A.prototype` (لوراثة توابع النسخ) و`B.[[Prototype]] = A` (لوراثة الأعضاء `static`). في باني الصنف المشتق **يجب استدعاء `super(...)` قبل لمس `this`**، لأن الكائن في الأصناف المشتقة يُنشأ داخل باني الأب؛ وإلا حدث `ReferenceError`. ويتيح `super.method()` استدعاء تنفيذ الأب مع إبقاء `this` الحالي. الأعضاء `static` تعيش على الصنف نفسه لا على النسخ، وهي مكان مناسب للدوال المصنعية ('factory') والعدّادات.",
            "الحقول الخاصة `#name` (ES2022) **خصوصية حقيقية** يفرضها المحرّك: الوصول إليها خارج جسم الصنف خطأ نحوي، ولا تظهر في `Object.keys` أو `JSON.stringify` ولا يمكن الوصول إليها بالانعكاس (`reflection`)، وتختلف جذريًا عن عُرف `_name` الذي هو مجرد خاصية عامة بتسمية. ويمكن فحص وجودها بـ`#x in obj`. أما **المحصّلات والمعدّلات** (`get`/`set`) فتتيح واجهة تبدو كخاصية لكنها تنفّذ منطق تحقق؛ وهي تُوضع على النموذج الأولي كخصائص وصول. ملاحظة: الحقول الخاصة تُخزَّن لكل نسخة، فلا تعمل الأصناف المقلّدة (`Proxy`) معها دائمًا بسلاسة لأن `this` يجب أن يكون النسخة الأصلية.",
          ],
          en: [
            "`class B extends A` wires two links: `B.prototype.[[Prototype]] = A.prototype` (inherit instance methods) and `B.[[Prototype]] = A` (inherit `static` members). In a derived constructor you **must call `super(...)` before touching `this`**, because in derived classes the object is created inside the parent constructor; otherwise a `ReferenceError` is thrown. `super.method()` calls the parent implementation while keeping the current `this`. `static` members live on the class itself rather than instances, a good home for factories and counters.",
            "Private fields `#name` (ES2022) provide **real privacy** enforced by the engine: accessing them outside the class body is a syntax error, they never appear in `Object.keys` or `JSON.stringify`, and reflection cannot reach them, unlike the `_name` convention which is just a public property. Presence can be tested with `#x in obj`. **Getters and setters** (`get`/`set`) offer a property-like interface that runs validation logic; they sit on the prototype as accessor properties. Note that private fields are stored per instance and require `this` to be the real instance, so wrapping instances in a `Proxy` can break method calls.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `class Shape {
  static created = 0;
  #id;
  constructor() { this.#id = ++Shape.created; }
  get id() { return this.#id; }
  area() { return 0; }
  toString() { return this.constructor.name + "#" + this.#id + " area=" + this.area(); }
}
class Circle extends Shape {
  constructor(r) { super(); this.r = r; }
  area() { return +(Math.PI * this.r ** 2).toFixed(2); }
}
const c = new Circle(2);
console.log(String(c));
console.log(Object.getPrototypeOf(Circle) === Shape, "id" in c, Object.keys(c));`,
          expectedOutput: `Circle#1 area=12.57
true true [ 'r' ]`,
          explanation: {
            ar: "`#id` غير ظاهر في `Object.keys`؛ والمحصّل `id` هو الواجهة العامة. تعدّد الأشكال (`polymorphism`) يظهر عبر `area()` المعاد تعريفها.",
            en: "`#id` is invisible to `Object.keys`; the `id` getter is the public interface. Polymorphism appears through the overridden `area()`.",
          },
        },
        callout: {
          kind: "warning",
          title: { ar: "`this` قبل `super`", en: "`this` before `super`" },
          body: {
            ar: "كتابة `this.r = r` قبل `super()` في صنف مشتق ترمي `ReferenceError`. ضع `super(...)` أول سطر (أو بعد حسابات لا تستخدم `this`).",
            en: "Writing `this.r = r` before `super()` in a derived class throws a `ReferenceError`. Put `super(...)` first (or after computations that don't use `this`).",
          },
        },
      },
      {
        title: {
          ar: "`instanceof` والتركيب مقابل الوراثة",
          en: "`instanceof` and composition versus inheritance",
        },
        paragraphs: {
          ar: [
            "العامل `obj instanceof C` يفحص هل `C.prototype` موجود في سلسلة `[[Prototype]]` للكائن `obj` (وفق `Symbol.hasInstance` إن عُرّف). وهو لا يفحص 'من أنشأ الكائن' بل **الارتباط البنيوي**؛ لذلك يعطي نتائج غير متوقعة عبر `iframe`/النوافذ المختلفة التي لكل منها `Array` خاص بها، وتُستخدم `Array.isArray` لذلك. وإن غيّرت `C.prototype` بعد إنشاء النسخ تتغير النتيجة.",
            "الوراثة تُنتج علاقة **'هو نوع من'** وثيقة الاقتران: تغيير الأب قد يكسر الأبناء ('مشكلة الصنف الأب الهش')، ويُجبرك التسلسل الهرمي الصلب على وراثة ما لا تحتاج. أما **التركيب** فيبني الكائن من قدرات صغيرة مستقلة ('لديه' بدل 'هو') فيكون أسهل للاختبار والتغيير. القاعدة العملية: استخدم الوراثة حين تكون العلاقة 'هو نوع من' حقيقية وعمقها مستويان على الأكثر، وإلا فمرّر التبعيات للباني أو ركّب الدوال (`mixins` أو كائنات مساعدة).",
          ],
          en: [
            "`obj instanceof C` tests whether `C.prototype` appears in `obj`'s `[[Prototype]]` chain (honoring a custom `Symbol.hasInstance`). It checks **structural linkage**, not who created the object, so it misleads across realms such as iframes where each has its own `Array`; that's why `Array.isArray` exists. Reassigning `C.prototype` after creating instances changes the answer.",
            "Inheritance models an **'is-a'** relationship with tight coupling: a change in the parent can break children (the *fragile base class* problem) and rigid hierarchies force you to inherit what you don't need. **Composition** builds objects from small independent capabilities ('has-a'), which is easier to test and evolve. Rule of thumb: inherit only for a genuine is-a relationship at most two levels deep; otherwise inject collaborators into constructors or compose behavior with helper objects and mixins.",
          ],
        },
        table: {
          title: { ar: "مقارنة", en: "Comparison" },
          headers: {
            ar: ["المعيار", "الوراثة", "التركيب"],
            en: ["Criterion", "Inheritance", "Composition"],
          },
          rows: [
            {
              cellsAr: ["الاقتران", "عالٍ", "منخفض"],
              cellsEn: ["Coupling", "High", "Low"],
            },
            {
              cellsAr: [
                "إعادة الاستخدام",
                "عبر التسلسل الهرمي",
                "عبر قطع صغيرة",
              ],
              cellsEn: ["Reuse", "Via hierarchy", "Via small parts"],
            },
            {
              cellsAr: [
                "سهولة الاختبار",
                "تحتاج الأب",
                "تحاكي التبعيات بسهولة",
              ],
              cellsEn: [
                "Testability",
                "Needs the parent",
                "Dependencies mockable",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الأمن: تلوّث النماذج الأولية (`prototype pollution`)",
          en: "Security: prototype pollution",
        },
        paragraphs: {
          ar: [
            'بما أن `Object.prototype` في نهاية كل سلسلة تقريبًا، فإن أي شيفرة تسمح للمهاجم بكتابة `obj["__proto__"].isAdmin = true` أو `obj.constructor.prototype.x` تُغيّر **كل** الكائنات في التطبيق. يحدث هذا غالبًا في دوال الدمج العميق (`deepMerge`) والنسخ وتحليل سلاسل الاستعلام التي تنسخ المفاتيح دون تصفية، وقد أنتجت ثغرات حقيقية في مكتبات شهيرة، وتؤدي إلى تجاوز التحقق من الصلاحيات أو تنفيذ شيفرة في الخادم.',
            "الوقاية: ارفض المفاتيح `__proto__` و`constructor` و`prototype` عند الدمج، واستخدم `Object.create(null)` أو `Map` للقواميس المبنية على مدخلات المستخدم، وتحقق من البنية بمخطط (`schema`) على الخادم، وجمّد النماذج الحساسة بـ`Object.freeze(Object.prototype)` حيث يمكن، وفحص الملكية بـ`Object.hasOwn` بدل `in`، وحدّث التبعيات باستمرار.",
          ],
          en: [
            'Because `Object.prototype` sits at the end of almost every chain, code that lets an attacker write `obj["__proto__"].isAdmin = true` or `obj.constructor.prototype.x` changes **every** object in the application. It typically happens in recursive merge (`deepMerge`), clone, and query-string parsing utilities that copy keys unfiltered, has caused real vulnerabilities in popular libraries, and can lead to authorization bypass or server-side code execution.',
            "Defenses: reject the keys `__proto__`, `constructor`, and `prototype` while merging; use `Object.create(null)` or `Map` for dictionaries keyed by user input; validate shapes with a server-side schema; freeze critical prototypes where feasible; test ownership with `Object.hasOwn` rather than `in`; and keep dependencies updated.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `function safeMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
    const v = source[key];
    if (v && typeof v === "object" && !Array.isArray(v)) {
      target[key] = safeMerge(Object.hasOwn(target, key) ? target[key] : {}, v);
    } else target[key] = v;
  }
  return target;
}
const evil = JSON.parse('{"__proto__": {"isAdmin": true}}');
safeMerge({}, evil);
console.log({}.isAdmin); // undefined: غير ملوث`,
          expectedOutput: `undefined`,
          explanation: {
            ar: "`JSON.parse` ينشئ `__proto__` كخاصية ذاتية عادية، لذلك تعتمد الحماية على تصفية المفاتيح أثناء الدمج.",
            en: "`JSON.parse` creates `__proto__` as an ordinary own key, so safety depends on filtering keys while merging.",
          },
        },
        callout: {
          kind: "security",
          title: { ar: "لا تثق بالمفاتيح", en: "Never trust keys" },
          body: {
            ar: "تعامل مع **أسماء** الخصائص القادمة من المستخدم كما تتعامل مع قيمها: تحقّق منها على الخادم وفق قائمة سماح.",
            en: "Treat user-supplied property **names** as untrusted as their values: validate them server-side against an allow-list.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع مصفوفة أو كائن على النموذج الأولي",
          en: "Putting arrays or objects on the prototype",
        },
        body: {
          ar: "`F.prototype.items = []` يجعل المصفوفة **مشتركة** بين كل النسخ، فيظهر تعديل واحد عند الجميع. ضع الحالة القابلة للتغيير في الباني.",
          en: "`F.prototype.items = []` shares one array across **all** instances, so one mutation shows up everywhere. Keep mutable state in the constructor.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فقدان `this` عند تمرير التابع كمعاملة",
          en: "Losing `this` when passing a method as a callback",
        },
        body: {
          ar: "`const f = obj.method; f()` يفقد `this` (يصبح `undefined` في الوضع الصارم). استخدم `obj.method.bind(obj)` أو دالة سهمية أو حقل صنف يساوي دالة سهمية.",
          en: "`const f = obj.method; f()` loses `this` (it becomes `undefined` in strict mode). Use `bind`, an arrow wrapper, or an arrow-function class field.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "لا تُعدِّل `Object.prototype` أو النماذج المدمجة",
          en: "Don't extend `Object.prototype` or built-in prototypes",
        },
        body: {
          ar: "إضافة خصائص قابلة للعدّ إلى النماذج المدمجة تكسر `for...in` وقد تتعارض مع المواصفة المستقبلية. اكتب دوال مساعدة مستقلة.",
          en: "Adding enumerable properties to built-in prototypes breaks `for...in` and may collide with future spec additions. Write standalone helpers instead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنف `Stack` بحالة خاصة ورفض الأخطاء",
          en: "Exercise: a `Stack` class with private state and error handling",
        },
        prompt: {
          ar: "اكتب صنف `Stack` يخزّن عناصره في حقل خاص `#items` ويوفر `push` و`pop` و`peek` والمحصّل `size`. ارمِ `RangeError` عند `pop` على مكدّس فارغ. ثم اكتب `LimitedStack extends Stack` بسعة قصوى تتجاوز `push` وتستدعي `super.push`.",
          en: "Write a `Stack` class that stores items in a private `#items` field and exposes `push`, `pop`, `peek`, and a `size` getter. Throw a `RangeError` when popping an empty stack. Then write `LimitedStack extends Stack` with a maximum capacity that overrides `push` and calls `super.push`.",
        },
        requirements: {
          ar: [
            "الحالة داخل `#items` فقط.",
            "`LimitedStack` يستدعي `super(...)` أولًا.",
            "اختبر الحالتين الناجحة والفاشلة بـ`console.log`.",
          ],
          en: [
            "State lives only in `#items`.",
            "`LimitedStack` calls `super(...)` first.",
            "Test the success and failure cases with `console.log`.",
          ],
        },
        hint: {
          ar: "للوصول إلى `size` الأب من الابن استخدم `this.size` فالمحصّل موروث، أما `#items` فخاص بصنف `Stack` ولا يصله الابن مباشرة.",
          en: "Inside the child use the inherited `this.size` getter; `#items` is private to `Stack` and invisible to the subclass.",
        },
        solution: {
          language: "javascript",
          code: `class Stack {
  #items = [];
  push(x) { this.#items.push(x); return this; }
  pop() {
    if (this.#items.length === 0) throw new RangeError("Stack is empty");
    return this.#items.pop();
  }
  peek() { return this.#items.at(-1); }
  get size() { return this.#items.length; }
}
class LimitedStack extends Stack {
  #max;
  constructor(max) { super(); this.#max = max; }
  push(x) {
    if (this.size >= this.#max) throw new RangeError("Stack is full");
    return super.push(x);
  }
}
const s = new LimitedStack(2).push(1).push(2);
try { s.push(3); } catch (e) { console.log(e.message); }
console.log(s.pop(), s.size);`,
          explanation: {
            ar: "الابن يعتمد على الواجهة العامة للأب (`size`, `push`) لا على تفاصيله الخاصة، وهذا يقلّل الاقتران.",
            en: "The child relies on the parent's public interface (`size`, `push`), not its private details, which reduces coupling.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حوّل صنفًا إلى تركيب",
          en: "Exercise: replace an inheritance chain with composition",
        },
        prompt: {
          ar: "لديك `Duck extends Bird` و`Penguin extends Bird` حيث `Bird` لديه `fly()` لا يصلح للبطريق. أعد التصميم بدوال قدرات `withFly(o)` و`withSwim(o)` تُركَّب على كائنات عادية.",
          en: "You have `Duck extends Bird` and `Penguin extends Bird` where `Bird` defines `fly()`, which is wrong for penguins. Redesign it with capability functions `withFly(o)` and `withSwim(o)` composed onto plain objects.",
        },
        hint: {
          ar: "كل دالة قدرة تُرجع كائنًا جديدًا عبر `Object.assign` أو الانتشار `...`.",
          en: "Each capability function returns a new object via `Object.assign` or spread `...`.",
        },
        solution: {
          language: "javascript",
          code: `const withFly = (o) => ({ ...o, fly: () => o.name + " flies" });
const withSwim = (o) => ({ ...o, swim: () => o.name + " swims" });
const duck = withSwim(withFly({ name: "Duck" }));
const penguin = withSwim({ name: "Penguin" });
console.log(duck.fly(), duck.swim());
console.log("fly" in penguin, penguin.swim());`,
          explanation: {
            ar: "البطريق لا يرث `fly` أصلًا؛ والقدرات تُضاف حسب الحاجة.",
            en: "The penguin never inherits `fly`; capabilities are added as needed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الكائنات خصائص بواصفات، والقراءة تصعد سلسلة `[[Prototype]]` بينما الكتابة تنشئ خاصية ذاتية غالبًا.",
      "`new` ينشئ كائنًا مرتبطًا بـ`F.prototype` ويستدعي الباني؛ و`class` سكّر نحوي أكثر صرامة فوق الآلية نفسها.",
      "استدعِ `super()` قبل `this` في الأصناف المشتقة؛ و`#field` خصوصية حقيقية بخلاف `_field`.",
      "فضّل التركيب عند غياب علاقة 'هو نوع من' واضحة، واحمِ تطبيقك من تلوّث النماذج الأولية بتصفية المفاتيح.",
    ],
    takeawaysEn: [
      "Objects are properties with descriptors; reads climb the `[[Prototype]]` chain while writes usually create own properties.",
      "`new` creates an object linked to `F.prototype` and runs the constructor; `class` is stricter syntactic sugar over the same mechanism.",
      "Call `super()` before `this` in derived classes; `#field` is real privacy unlike `_field`.",
      "Prefer composition unless a clear is-a relationship exists, and defend against prototype pollution by filtering keys.",
    ],
    glossary: [
      {
        term: "Prototype chain",
        definition: {
          ar: "سلسلة الكائنات المرتبطة عبر `[[Prototype]]` التي يبحث فيها المحرّك عن الخاصية.",
          en: "The linked sequence of objects via `[[Prototype]]` that the engine searches for a property.",
        },
      },
      {
        term: "Property descriptor",
        definition: {
          ar: "كائن يصف خاصية: `value`/`get`/`set` و`writable` و`enumerable` و`configurable`.",
          en: "An object describing a property: `value`/`get`/`set`, `writable`, `enumerable`, `configurable`.",
        },
      },
      {
        term: "Private field (`#x`)",
        definition: {
          ar: "حقل صنف خاص يفرض المحرّك عدم الوصول إليه من خارج جسم الصنف.",
          en: "A class field whose access outside the class body is rejected by the engine.",
        },
      },
      {
        term: "Prototype pollution",
        definition: {
          ar: "تعديل `Object.prototype` عبر مفاتيح خبيثة مثل `__proto__` فتتأثر كل الكائنات.",
          en: "Modifying `Object.prototype` through malicious keys like `__proto__`, affecting every object.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: prototypesDemo,
    quiz: [
      {
        questionAr:
          'ما الذي يحدث عند تنفيذ `child.kind = "x"` إذا كانت `kind` موجودة فقط على النموذج الأولي (خاصية بيانات قابلة للكتابة)؟',
        questionEn:
          'What happens on `child.kind = "x"` if `kind` exists only on the prototype (a writable data property)?',
        optionsAr: [
          "تتغير القيمة على النموذج الأولي لكل الكائنات.",
          "تُنشأ خاصية ذاتية في `child` تُظلّل الموروثة.",
          "يُرمى `TypeError` دائمًا.",
          "تُتجاهل العملية بصمت.",
        ],
        optionsEn: [
          "The prototype value changes for all objects.",
          "An own property is created on `child`, shadowing the inherited one.",
          "A `TypeError` is always thrown.",
          "The operation is silently ignored.",
        ],
        answer: 1,
        explanationAr:
          "الكتابة تُنشئ خاصية ذاتية على المستقبِل؛ أما القراءة فهي التي تصعد السلسلة.",
        explanationEn:
          "Writes create an own property on the receiver; only reads climb the chain.",
      },
      {
        questionAr: "أي عبارة صحيحة عن `class` في JavaScript؟",
        questionEn: "Which statement about JavaScript `class` is correct?",
        optionsAr: [
          "تُنشئ نموذج كائنات جديدًا لا علاقة له بالنماذج الأولية.",
          "يمكن استدعاؤها دون `new` بأمان.",
          "هي دالة بانية، وتوابعها على `prototype` غير قابلة للعدّ وجسمها صارم.",
          "تُرفع (`hoisted`) وتُستخدم قبل تعريفها كالدوال.",
        ],
        optionsEn: [
          "It creates a new object model unrelated to prototypes.",
          "It can be safely called without `new`.",
          "It is a constructor function whose prototype methods are non-enumerable and whose body is strict.",
          "It is hoisted and usable before its declaration like functions.",
        ],
        answer: 2,
        explanationAr:
          "الأصناف سكّر نحوي فوق الدوال والنماذج الأولية مع قيود إضافية مثل الصرامة وTDZ.",
        explanationEn:
          "Classes are sugar over functions and prototypes with extra restrictions such as strictness and the TDZ.",
      },
      {
        questionAr:
          "ما سبب `ReferenceError` في باني صنف مشتق يكتب `this.r = r` قبل `super()`؟",
        questionEn:
          "Why does a derived constructor throw a `ReferenceError` when it writes `this.r = r` before `super()`?",
        optionsAr: [
          "لأن `this` يُنشأ داخل باني الأب في الأصناف المشتقة فلا يكون مهيّأً بعد.",
          "لأن `r` متغير غير معرّف.",
          "لأن `super` كلمة محجوزة للتوابع الساكنة فقط.",
          "لأن الحقول الخاصة تمنع ذلك.",
        ],
        optionsEn: [
          "Because in derived classes `this` is created inside the parent constructor and is not yet initialized.",
          "Because `r` is an undefined variable.",
          "Because `super` is reserved for static methods only.",
          "Because private fields forbid it.",
        ],
        answer: 0,
        explanationAr:
          "يرتبط `this` بالكائن الذي يُنشئه باني الأب الأساسي، لذا يجب تنفيذ `super()` أولًا.",
        explanationEn:
          "`this` is bound to the object produced by the base constructor, so `super()` must run first.",
      },
      {
        questionAr:
          "أي إجراء يمنع تلوّث النماذج الأولية عند دمج كائن JSON قادم من المستخدم؟",
        questionEn:
          "Which measure helps prevent prototype pollution when merging user-supplied JSON?",
        optionsAr: [
          "استخدام `==` بدل `===`.",
          "تحويل الكائن إلى نص ثم إعادته.",
          "تجاهل المفاتيح `__proto__` و`constructor` و`prototype` واستعمال `Object.hasOwn`.",
          "استخدام `var` بدل `let`.",
        ],
        optionsEn: [
          "Using `==` instead of `===`.",
          "Stringifying and re-parsing the object.",
          "Skipping the keys `__proto__`, `constructor`, `prototype` and using `Object.hasOwn`.",
          "Using `var` instead of `let`.",
        ],
        answer: 2,
        explanationAr:
          "تصفية المفاتيح الخطرة والتحقق من الملكية الذاتية يمنعان الكتابة في `Object.prototype`.",
        explanationEn:
          "Filtering dangerous keys and checking own-ness prevents writes into `Object.prototype`.",
      },
    ],
  },
  {
    slug: "js-unit-1-project",
    titleAr: "مشروع الوحدة: سلة تسوّق وفاتورة بالـ JavaScript",
    titleEn: "Unit project: a shopping cart and invoice in JavaScript",
    summaryAr:
      "مشروع ختامي يدمج ما تعلمناه: تحويل المدخلات بأمان (`Number` و`Number.isFinite`)، والتعامل مع المال بالسنتات الصحيحة، والدوال والإغلاقات (`createCart`)، وصنف بحقول خاصة، والعاملين `??` و`?.` للضريبة والخصم، والتحقق الدفاعي بـ`try/catch` وصنف خطأ مخصّص، مع اختبارات `console.assert` وتمارين توسعة.",
    summaryEn:
      "A capstone integrating the unit: coercion-safe parsing (`Number`, `Number.isFinite`), integer-cents money, functions and closures (`createCart`), a class with private fields, `??` and `?.` for tax and discounts, defensive validation with `try/catch` and a custom `Error` subclass, plus `console.assert` tests and extension exercises.",
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite",
    prerequisitesAr: [
      "الأنواع والتحويل الضمني والصريح، والعوامل (`??` و`?.`).",
      "الدوال والإغلاقات والأصناف والحقول الخاصة.",
    ],
    prerequisitesEn: [
      "Types, implicit and explicit coercion, operators (`??`, `?.`).",
      "Functions, closures, classes, and private fields.",
    ],
    objectivesAr: [
      "تصميم برنامج صغير بطبقات: تحقق المدخلات، ثم المنطق، ثم العرض.",
      "تطبيق حساب المال بالسنتات الصحيحة وفهم لماذا يفشل `0.1 + 0.2`.",
      "استخدام الإغلاقات لإخفاء الحالة، والأصناف ذات الحقول الخاصة لحماية الثوابت.",
      "كتابة اختبارات بسيطة بـ`console.assert` وتقييم الحل وفق معيار تقييم.",
    ],
    objectivesEn: [
      "Design a small layered program: input validation, logic, then presentation.",
      "Apply integer-cents money arithmetic and understand why `0.1 + 0.2` fails.",
      "Use closures to hide state and classes with private fields to protect invariants.",
      "Write simple `console.assert` tests and evaluate the solution against a rubric.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "المتطلبات وتصميم البرنامج",
          en: "Requirements and program design",
        },
        paragraphs: {
          ar: [
            'المطلوب برنامج وحدة تحكم (`console`) يدير سلة تسوّق: إضافة منتج بسعر وكمية، حذفه، ثم إصدار **فاتورة** فيها المجموع الفرعي والخصم والضريبة والإجمالي. تأتي المدخلات عادةً **نصوصًا** من نموذج (`"3"` و`"19.99"`)، ولذلك تبدأ كل المسارات بطبقة تحقق. نقسّم البرنامج إلى أربع مسؤوليات: (1) **التحليل والتحقق** (`parseQuantity`, `toCents`)، (2) **حالة السلة** داخل إغلاق (`createCart`)، (3) **الحساب والفاتورة** في صنف (`Invoice`)، (4) **العرض** (`print`, `formatMoney`). فصل المسؤوليات يجعل كل جزء قابلًا للاختبار وحده.',
            "قرارات التصميم الأساسية: **المال أعداد صحيحة بالسنتات**، لأن الأعداد في JavaScript هي `IEEE 754 double` ولا يمكنها تمثيل `0.1` بدقة (`0.1 + 0.2 === 0.30000000000000004`)؛ و**التقريب** يحدث في نقاط محددة فقط (`Math.round`) عند الخصم والضريبة؛ و**الأخطاء المتوقعة** (مدخل خاطئ) تُمثَّل بصنف `ValidationError` فيه اسم الحقل، لنميّزها عن الأخطاء البرمجية؛ و**القيم الافتراضية** تُحسم بـ`??` لأن `0` قيمة مشروعة (ضريبة صفرية) ولا يصح أن يستبدلها `||`.",
          ],
          en: [
            'We need a console program that manages a shopping cart: add an item with price and quantity, remove it, then issue an **invoice** with subtotal, discount, tax, and total. Inputs usually arrive as **strings** from a form (`"3"`, `"19.99"`), so every path starts with validation. We split responsibilities into four parts: (1) **parsing and validation** (`parseQuantity`, `toCents`), (2) **cart state** in a closure (`createCart`), (3) **calculation and the invoice** in a class (`Invoice`), (4) **presentation** (`print`, `formatMoney`). Separating concerns makes each part testable on its own.',
            "Key design decisions: **money is stored as integer cents**, because JavaScript numbers are `IEEE 754 doubles` that cannot represent `0.1` exactly (`0.1 + 0.2 === 0.30000000000000004`); **rounding** happens only at defined points (`Math.round`) for discount and tax; **expected failures** (bad input) use a `ValidationError` class carrying the field name, distinguishing them from programming bugs; and **defaults** use `??` because `0` is a legitimate value (zero tax) that `||` would wrongly replace.",
          ],
        },
        table: {
          title: { ar: "خريطة المفاهيم", en: "Concept map" },
          headers: {
            ar: ["الجزء", "المفهوم المستخدم", "السبب"],
            en: ["Part", "Concept used", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "`parseQuantity`",
                "`Number` و`Number.isFinite`",
                "رفض `NaN` و`Infinity` والنص الفارغ",
              ],
              cellsEn: [
                "`parseQuantity`",
                "`Number`, `Number.isFinite`",
                "Reject `NaN`, `Infinity`, empty text",
              ],
            },
            {
              cellsAr: [
                "`toCents`",
                "`Math.round`",
                "تجنب أخطاء الفاصلة العائمة",
              ],
              cellsEn: [
                "`toCents`",
                "`Math.round`",
                "Avoid floating-point drift",
              ],
            },
            {
              cellsAr: [
                "`createCart`",
                "الإغلاق",
                "إخفاء `items` عن العالم الخارجي",
              ],
              cellsEn: [
                "`createCart`",
                "Closure",
                "Hide `items` from outside code",
              ],
            },
            {
              cellsAr: [
                "`Invoice`",
                "حقول `#` و`get`",
                "حماية الثوابت وتجميد الأسطر",
              ],
              cellsEn: [
                "`Invoice`",
                "`#` fields, `get`",
                "Protect invariants, frozen lines",
              ],
            },
            {
              cellsAr: [
                "الخيارات",
                "`??` و`?.`",
                "قيم افتراضية آمنة لخيارات اختيارية",
              ],
              cellsEn: [
                "Options",
                "`??`, `?.`",
                "Safe defaults for optional settings",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التحقق الدفاعي: `Number` و`Number.isFinite` و`ValidationError`",
          en: "Defensive validation: `Number`, `Number.isFinite`, and `ValidationError`",
        },
        paragraphs: {
          ar: [
            'الدالة `Number(x)` تنفّذ العملية الداخلية `ToNumber`: النص الفارغ أو المسافات يصبح `0` (فخّ!)، و`null` يصبح `0`، و`undefined` يصبح `NaN`، و`"12px"` يصبح `NaN`. لذلك نفحص النص الفارغ يدويًا أولًا. وبعد التحويل نستخدم `Number.isFinite` **وليس** الدالة العامة `isFinite` لأن الأخيرة تحوّل معاملها ضمنيًا فتقبل `"5"`، بينما `Number.isFinite` لا تحوّل وترجع `true` فقط لعدد حقيقي محدود (ترفض `NaN` و`±Infinity`). ثم `Number.isInteger` تضمن أن الكمية ليست `2.5`.',
            "تُعرَّف الأخطاء المخصّصة بوراثة `Error`: نستدعي `super(message)` ونضبط `name` ليظهر في الرسائل والمكدّس، ونضيف الحقل `field`. في موضع الاستدعاء نستخدم `try/catch` ونفحص `e instanceof ValidationError`: نعالج أخطاء المستخدم بإظهار رسالة، ونعيد رمي أي خطأ آخر (`throw e`) كي لا نخفي الأخطاء البرمجية. وهذا أيضًا مثال أمني: التحقق من المدخلات يجب أن يُنفَّذ **على الخادم** حتى لو وُجد تحقق في الواجهة.",
          ],
          en: [
            '`Number(x)` runs the internal `ToNumber`: an empty or whitespace-only string becomes `0` (a trap!), `null` becomes `0`, `undefined` becomes `NaN`, and `"12px"` becomes `NaN`. So we check for empty text manually first. After converting we use `Number.isFinite` **not** the global `isFinite`, because the global one coerces its argument and accepts `"5"`, whereas `Number.isFinite` does no coercion and returns `true` only for a real finite number (rejecting `NaN` and `±Infinity`). `Number.isInteger` then ensures the quantity is not `2.5`.',
            "Custom errors extend `Error`: call `super(message)`, set `name` so it appears in messages and stack traces, and add a `field` property. At the call site use `try/catch` and test `e instanceof ValidationError`: handle user mistakes by showing a message, but rethrow anything else (`throw e`) so programming bugs are not swallowed. Security note: validation must also run **on the server** even when the UI validates.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `console.log(Number(""), Number(" "), Number(null), Number(undefined), Number("12px"));
console.log(isFinite("5"), Number.isFinite("5"), Number.isFinite(5));
console.log(0.1 + 0.2, Math.round(0.1 * 100) + Math.round(0.2 * 100));
class ValidationError extends Error {
  constructor(message, field) { super(message); this.name = "ValidationError"; this.field = field; }
}
try { throw new ValidationError("bad qty", "quantity"); }
catch (e) { console.log(e instanceof ValidationError, e instanceof Error, e.name, e.field); }`,
          expectedOutput: `0 0 0 NaN NaN
true false true
0.30000000000000004 30
true true ValidationError quantity`,
          explanation: {
            ar: "الأسطر الثلاثة الأولى تُظهر فخاخ التحويل؛ والرابع يُظهر أن الخطأ المخصّص يبقى `Error` أيضًا.",
            en: "The first lines show coercion traps; the last shows the custom error is still an `Error`.",
          },
        },
        callout: {
          kind: "warning",
          title: { ar: '`Number("")` تساوي `0`', en: '`Number("")` is `0`' },
          body: {
            ar: "عدم فحص النص الفارغ يعني أن سعرًا فارغًا يُقبل كـ`0` وتُباع المنتجات مجانًا.",
            en: "Skipping the empty-string check means a blank price is accepted as `0` and items sell for free.",
          },
        },
      },
      {
        title: {
          ar: "النقود بالسنتات، والإغلاق `createCart`، والصنف `Invoice`",
          en: "Cents arithmetic, the `createCart` closure, and the `Invoice` class",
        },
        paragraphs: {
          ar: [
            "نحوّل السعر إلى سنتات مرة واحدة عند الدخول: `Math.round(n * 100)` (الضرب قد يعطي `1998.9999999999998` لذلك التقريب ضروري). بعدها كل الجمع والضرب أعداد صحيحة دقيقة حتى حدود `Number.MAX_SAFE_INTEGER`. النسب تُخزَّن بـ**نقاط أساس** (`basis points`: `1500` = ‎15%‎) ويُحسب الخصم بـ`Math.round(subtotal * bp / 10000)`، فلا نتعامل مع كسور عشرية في النسب نفسها. وعند العرض فقط نقسم على `100` ونملأ بالأصفار بـ`padStart`.",
            "الدالة المصنعية `createCart()` تعرّف `items` كمتغير محلي، وتُرجع كائنًا من دوال تُغلق عليه (**الإغلاق**). لا يوجد أي مسار خارجي لقراءة `items` أو تعديله مباشرة، وهذا يضمن أن كل إضافة تمرّ عبر التحقق. ويستخدم `checkout` الصنف `Invoice` الذي يحفظ `#lines` و`#taxBp` و`#discountBp` كحقول خاصة وينسخ الأسطر ويجمّد كلًا منها بـ`Object.freeze`، فلا يمكن تغيير الفاتورة بعد إصدارها. الخيارات تُقرأ بـ`options?.taxBp ?? 1500`: إن لم تُمرَّر `options` أو لم تُحدَّد القيمة نأخذ الافتراضي، وإن مُرِّرت `0` نحترمها.",
          ],
          en: [
            "Convert the price to cents once at the boundary: `Math.round(n * 100)` (the multiplication can yield `1998.9999999999998`, hence the rounding). After that all additions and multiplications are exact integer operations up to `Number.MAX_SAFE_INTEGER`. Rates are stored as **basis points** (`1500` = 15%) and discount is `Math.round(subtotal * bp / 10000)`, so rates themselves never need decimal fractions. Only on output do we divide by `100` and pad with `padStart`.",
            "The factory `createCart()` declares `items` as a local variable and returns an object of functions closing over it (the **closure**). No outside path can read or mutate `items` directly, guaranteeing every addition passes through validation. `checkout` builds an `Invoice` that keeps `#lines`, `#taxBp`, and `#discountBp` as private fields, copies each line and freezes it with `Object.freeze`, so an issued invoice cannot be altered. Options are read as `options?.taxBp ?? 1500`: when `options` is missing or the value is unset we use the default, and an explicit `0` is respected.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `const options = { taxBp: 0 };
console.log(options?.taxBp ?? 1500, options?.taxBp || 1500); // 0 1500
console.log(undefined?.taxBp ?? 1500);                       // 1500
const price = 19.99;
console.log(price * 100, Math.round(price * 100));          // انجراف مقابل دقيق`,
          expectedOutput: `0 1500
1500
1998.9999999999998 1999`,
          explanation: {
            ar: "`??` تحترم الصفر بينما `||` تستبدله بالافتراضي وهذا خطأ في حساب الضريبة.",
            en: "`??` respects zero while `||` replaces it with the default, a bug in tax logic.",
          },
        },
      },
      {
        title: {
          ar: "البرنامج الكامل واختباراته وجدول التقييم",
          en: "The full program, its tests, and the rubric",
        },
        paragraphs: {
          ar: [
            "التعليمة البرمجية الكاملة في خانة **المختبر** أسفل الدرس وهي تعمل كما هي في وحدة تحكم معزولة. تأمل ترتيبها: الأخطاء والتحقق أولًا، ثم الصنف، ثم المصنع، ثم التشغيل، ثم الاختبارات. و`console.assert(cond, msg)` **لا تطبع شيئًا عند النجاح** وتطبع الرسالة عند الفشل فقط (وبعض البيئات ترمي)، وهذا يناسب اختبارات صغيرة سريعة، وللمشاريع الكبيرة تُستخدم أطر اختبار مثل `Vitest`.",
            "الأرقام المتوقعة في الاختبار: السطر الأول `1.10 × 3 = 330` سنتًا، والثاني `19.99 × 2 = 3998` ⇒ المجموع الفرعي `4328`؛ الخصم `10%` ⇒ `Math.round(432.8) = 433`؛ الضريبة `15%` على `3895` ⇒ `Math.round(584.25) = 584`؛ الإجمالي `3895 + 584 = 4479` أي `$44.79`. جرّب تغيير الأرقام وتتبّع كل خطوة بيدك قبل التشغيل، فهذا هو التمرين الذهني الأهم.",
          ],
          en: [
            "The full program is in the **playground** below the lesson and runs unchanged in a sandboxed console. Note its order: errors and validation first, then the class, then the factory, then the run, then the tests. `console.assert(cond, msg)` **prints nothing on success** and logs the message only on failure (some environments throw), which suits quick small tests; larger projects use frameworks such as `Vitest`.",
            "Expected numbers: line one `1.10 × 3 = 330` cents, line two `19.99 × 2 = 3998`, so the subtotal is `4328`; the `10%` discount is `Math.round(432.8) = 433`; `15%` tax on `3895` is `Math.round(584.25) = 584`; total `3895 + 584 = 4479`, i.e. `$44.79`. Change the numbers and compute each step by hand before running; that mental exercise is the most valuable part.",
          ],
        },
        code: {
          language: "javascript",
          snippet: "// Compact createCart from the lesson code, so this check runs alone.\nclass ValidationError extends Error {\n  constructor(field) { super(\"invalid \" + field); this.field = field; }\n}\nfunction createCart() {\n  const items = [];\n  return {\n    add(name, price, quantity) {\n      const cents = Math.round(Number(price) * 100);\n      const qty = Number(quantity);\n      if (!Number.isFinite(cents) || cents <= 0) throw new ValidationError(\"price\");\n      if (!Number.isInteger(qty) || qty <= 0) throw new ValidationError(\"quantity\");\n      items.push({ name, cents, qty });\n      return this;\n    },\n    checkout({ discount } = {}) {\n      const subtotal = items.reduce((sum, i) => sum + i.cents * i.qty, 0);\n      const afterDiscount = subtotal * (1 - (discount?.percentBp ?? 0) / 10000);\n      return { total: Math.floor(afterDiscount * 1.15) }; // +15% tax\n    },\n  };\n}\nconst cart = createCart();\ncart.add(\"pen\", \"1.10\", \"3\").add(\"book\", 19.99, 2);\nconst invoice = cart.checkout({ discount: { percentBp: 1000 } });\nconsole.assert(invoice.total === 4479, \"total mismatch\");\ntry {\n  cart.add(\"x\", \"abc\", 1);\n} catch (e) {\n  if (!(e instanceof ValidationError)) throw e; // أعد رمي الأخطاء\n  console.log(\"Rejected field: \" + e.field);\n}\nconsole.log(\"total:\", invoice.total);",
          expectedOutput: "Rejected field: price\ntotal: 4479",
          explanation: {
            ar: "نعالج `ValidationError` فقط ونعيد رمي غيرها كي لا تختفي الأخطاء البرمجية.",
            en: "We handle only `ValidationError` and rethrow everything else so bugs stay visible.",
          },
        },
        table: {
          title: { ar: "جدول التقييم (100 درجة)", en: "Rubric (100 points)" },
          headers: {
            ar: ["المعيار", "الدرجة", "المستوى الممتاز"],
            en: ["Criterion", "Points", "Excellent level"],
          },
          rows: [
            {
              cellsAr: [
                "صحة الحسابات",
                "30",
                "كل الاختبارات تنجح ولا استخدام لأعداد عشرية في المال",
              ],
              cellsEn: [
                "Correct calculations",
                "30",
                "All tests pass, no floats for money",
              ],
            },
            {
              cellsAr: [
                "التحقق ومعالجة الأخطاء",
                "25",
                "رفض `NaN` والفارغ والكسور، و`ValidationError` مع `field`",
              ],
              cellsEn: [
                "Validation and errors",
                "25",
                "Rejects `NaN`, empty, fractions; `ValidationError` with `field`",
              ],
            },
            {
              cellsAr: [
                "الإغلاق والتغليف",
                "20",
                "لا وصول خارجي إلى `items`، وحقول `#` للثوابت",
              ],
              cellsEn: [
                "Closure and encapsulation",
                "20",
                "No outside access to `items`, `#` fields for invariants",
              ],
            },
            {
              cellsAr: ["استخدام `??` و`?.`", "10", "افتراضات صحيحة تحترم `0`"],
              cellsEn: [
                "Use of `??` and `?.`",
                "10",
                "Correct defaults that honor `0`",
              ],
            },
            {
              cellsAr: [
                "جودة الشيفرة والاختبارات",
                "15",
                "تسمية واضحة وفصل المسؤوليات واختبارات للحالات الحدّية",
              ],
              cellsEn: [
                "Code quality and tests",
                "15",
                "Clear naming, separation of concerns, edge-case tests",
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
          ar: "تخزين المال كأعداد عشرية",
          en: "Storing money as floating-point numbers",
        },
        body: {
          ar: "تراكم أخطاء `0.1 + 0.2` يعطي فواتير بفروق سنتات. استخدم السنتات الصحيحة أو `BigInt` للمبالغ الضخمة.",
          en: "Accumulated `0.1 + 0.2` errors produce invoices off by cents. Use integer cents, or `BigInt` for huge amounts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `||` للقيم الافتراضية",
          en: "Using `||` for defaults",
        },
        body: {
          ar: '`||` تعتبر `0` و`""` و`false` قيمًا خاطئة فتستبدلها. استخدم `??` حين تكون هذه القيم صحيحة.',
          en: '`||` treats `0`, `""`, and `false` as falsy and replaces them. Use `??` when those values are legitimate.',
        },
      },
      {
        kind: "security",
        title: {
          ar: "الثقة بالسعر القادم من العميل",
          en: "Trusting a client-supplied price",
        },
        body: {
          ar: "في تطبيق حقيقي لا تقبل السعر من المتصفح؛ أرسل `sku` وكمية فقط واقرأ السعر من قاعدة البيانات على الخادم، ثم أعد التحقق من كل مدخل.",
          en: "In a real application never accept the price from the browser; send only `sku` and quantity, read the price from the database on the server, and re-validate every input.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين توسعة 1: كوبون خصم بمبلغ ثابت وحدّ أدنى",
          en: "Extension 1: a fixed-amount coupon with a minimum spend",
        },
        prompt: {
          ar: "أضف الخيار `options.discount.fixedCents` و`options.discount.minSubtotalCents`. يُطبَّق الخصم الثابت فقط إن بلغ المجموع الفرعي الحد الأدنى، ولا يتجاوز الخصم المجموع الفرعي أبدًا. استخدم `?.` و`??`.",
          en: "Add `options.discount.fixedCents` and `options.discount.minSubtotalCents`. Apply the fixed discount only when the subtotal reaches the minimum, and never let the discount exceed the subtotal. Use `?.` and `??`.",
        },
        requirements: {
          ar: [
            "لا تغيّر الحقول الخاصة من الخارج.",
            "أضف 3 اختبارات `console.assert`.",
          ],
          en: [
            "Do not expose private fields.",
            "Add three `console.assert` tests.",
          ],
        },
        hint: {
          ar: "احسب `Math.min(subtotal, fixed)` وطبّق الشرط قبله.",
          en: "Compute `Math.min(subtotal, fixed)` after checking the condition.",
        },
        solution: {
          language: "javascript",
          code: `function couponDiscount(subtotal, discount) {
  const fixed = discount?.fixedCents ?? 0;
  const min = discount?.minSubtotalCents ?? 0;
  if (subtotal < min) return 0;
  return Math.min(subtotal, fixed);
}
console.assert(couponDiscount(5000, { fixedCents: 700, minSubtotalCents: 4000 }) === 700);
console.assert(couponDiscount(3000, { fixedCents: 700, minSubtotalCents: 4000 }) === 0);
console.assert(couponDiscount(500, { fixedCents: 700 }) === 500);
console.log("ok");`,
          explanation: {
            ar: "ضع هذه الدالة داخل `Invoice.discount` وجمعها مع نسبة الخصم ثم قيّد الناتج بالمجموع الفرعي.",
            en: "Call this inside `Invoice.discount`, add it to the percentage discount, then clamp the sum to the subtotal.",
          },
        },
      },
      {
        title: {
          ar: "تمرين توسعة 2: عملات متعددة وتنسيق عبر `Intl`",
          en: "Extension 2: multiple currencies and `Intl` formatting",
        },
        prompt: {
          ar: "بدّل `formatMoney` بدالة تستخدم `Intl.NumberFormat` وتقبل رمز العملة، مع بقاء التخزين بأصغر وحدة. فكّر: ماذا عن عملات بلا كسور مثل `JPY`؟",
          en: "Replace `formatMoney` with a function using `Intl.NumberFormat` that accepts a currency code while storage stays in minor units. Think: what about zero-decimal currencies such as `JPY`?",
        },
        hint: {
          ar: "اقرأ `maximumFractionDigits` من `resolvedOptions()` وقسّم على `10 ** digits`.",
          en: "Read `maximumFractionDigits` from `resolvedOptions()` and divide by `10 ** digits`.",
        },
        solution: {
          language: "javascript",
          code: `function formatMinor(minor, currency, locale = "en-US") {
  const f = new Intl.NumberFormat(locale, { style: "currency", currency });
  const digits = f.resolvedOptions().maximumFractionDigits;
  return f.format(minor / 10 ** digits);
}
console.log(formatMinor(4479, "USD"));
console.log(formatMinor(4479, "JPY"));`,
          explanation: {
            ar: "القسمة للعرض فقط؛ الحساب يبقى بأعداد صحيحة.",
            en: "Division happens for display only; calculations stay integer.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حوّل المدخلات وتحقق منها عند الحدود: افحص الفارغ، ثم `Number`، ثم `Number.isFinite`/`isInteger`.",
      "خزّن المال بأصغر وحدة صحيحة وقرّب في نقاط محددة فقط.",
      "الإغلاق والحقول الخاصة يحميان الثوابت؛ و`??` و`?.` تعطيان افتراضات آمنة تحترم `0`.",
      "ميّز أخطاء المستخدم (`ValidationError`) عن الأخطاء البرمجية، وأعد رمي ما لا تعرف معالجته.",
    ],
    takeawaysEn: [
      "Validate at the boundary: check empty first, then `Number`, then `Number.isFinite`/`isInteger`.",
      "Store money in the smallest integer unit and round only at defined points.",
      "Closures and private fields protect invariants; `??` and `?.` give safe defaults that honor `0`.",
      "Distinguish user errors (`ValidationError`) from bugs and rethrow what you can't handle.",
    ],
    glossary: [
      {
        term: "Basis point",
        definition: {
          ar: "جزء من عشرة آلاف؛ `100` نقطة أساس تساوي 1%.",
          en: "One ten-thousandth; `100` basis points equal 1%.",
        },
      },
      {
        term: "Closure",
        definition: {
          ar: "دالة تحتفظ بالوصول إلى متغيرات نطاقها الخارجي حتى بعد انتهاء تنفيذ الدالة الخارجية.",
          en: "A function that keeps access to its outer scope variables after the outer function has returned.",
        },
      },
      {
        term: "Nullish coalescing (`??`)",
        definition: {
          ar: "عامل يعيد الطرف الأيمن فقط إذا كان الأيسر `null` أو `undefined`.",
          en: "An operator returning the right side only when the left is `null` or `undefined`.",
        },
      },
      {
        term: "Custom error",
        definition: {
          ar: "صنف يرث `Error` لتمثيل فئة محددة من الإخفاقات بمعلومات إضافية.",
          en: "A class extending `Error` that represents a specific failure category with extra data.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: projectCode,
    quiz: [
      {
        questionAr:
          "لماذا نفحص النص الفارغ يدويًا قبل `Number(raw)` في `parseQuantity`؟",
        questionEn:
          "Why does `parseQuantity` check for an empty string before `Number(raw)`?",
        optionsAr: [
          'لأن `Number("")` تعطي `NaN`.',
          'لأن `Number("")` تعطي `0` فتمرّ كقيمة صالحة بصمت.',
          "لأن `Number` ترمي خطأ مع النص الفارغ.",
          "لأن النص الفارغ يساوي `Infinity`.",
        ],
        optionsEn: [
          'Because `Number("")` is `NaN`.',
          'Because `Number("")` is `0`, which would silently pass as valid.',
          "Because `Number` throws on empty strings.",
          "Because an empty string equals `Infinity`.",
        ],
        answer: 1,
        explanationAr:
          "العملية `ToNumber` تحوّل النص الفارغ إلى `0`، ولذلك يلزم فحص صريح.",
        explanationEn:
          "`ToNumber` converts an empty string to `0`, so an explicit check is required.",
      },
      {
        questionAr: 'ما الفرق بين `isFinite("5")` و`Number.isFinite("5")`؟',
        questionEn:
          'What is the difference between `isFinite("5")` and `Number.isFinite("5")`?',
        optionsAr: [
          "كلاهما يعطي `true`.",
          "الأولى `false` والثانية `true`.",
          "الأولى `true` لأنها تحوّل المعامل، والثانية `false` لأنها لا تحوّل.",
          "كلاهما يعطي `false`.",
        ],
        optionsEn: [
          "Both return `true`.",
          "The first is `false`, the second `true`.",
          "The first is `true` because it coerces; the second is `false` because it does not.",
          "Both return `false`.",
        ],
        answer: 2,
        explanationAr:
          "`Number.isFinite` لا تُجري تحويلًا ضمنيًا فترفض النصوص حتى لو كانت أرقامًا.",
        explanationEn:
          "`Number.isFinite` performs no coercion, so it rejects strings even numeric ones.",
      },
      {
        questionAr:
          "ما نتيجة `({ taxBp: 0 })?.taxBp ?? 1500` وما نتيجة `({ taxBp: 0 })?.taxBp || 1500`؟",
        questionEn:
          "What are `({ taxBp: 0 })?.taxBp ?? 1500` and `({ taxBp: 0 })?.taxBp || 1500`?",
        optionsAr: [
          "`1500` و`1500`.",
          "`0` و`0`.",
          "`1500` و`0`.",
          "`0` و`1500`.",
        ],
        optionsEn: [
          "`1500` and `1500`.",
          "`0` and `0`.",
          "`1500` and `0`.",
          "`0` and `1500`.",
        ],
        answer: 3,
        explanationAr:
          "`??` تتجاوز `null`/`undefined` فقط فتحترم `0`، أما `||` فتستبدل كل قيمة خاطئة.",
        explanationEn:
          "`??` only falls back for `null`/`undefined` so it keeps `0`; `||` replaces every falsy value.",
      },
      {
        questionAr:
          "أي تصميم يضمن أن الكود الخارجي لا يستطيع تعديل `items` في السلة دون المرور بالتحقق؟",
        questionEn:
          "Which design ensures outside code cannot modify the cart's `items` without passing validation?",
        optionsAr: [
          "تخزينها في خاصية عامة `cart.items` وتوثيق عدم تعديلها.",
          "إبقاؤها متغيرًا محليًا داخل `createCart` تُغلق عليه الدوال المعروضة.",
          "تسميتها `_items` فقط.",
          "تخزينها في متغير عام `window.items`.",
        ],
        optionsEn: [
          "Store them in a public `cart.items` property and document not to modify it.",
          "Keep them a local variable inside `createCart` that the exposed functions close over.",
          "Just name them `_items`.",
          "Store them in a global `window.items` variable.",
        ],
        answer: 1,
        explanationAr:
          "الإغلاق يجعل `items` غير قابلة للوصول إلا عبر الدوال التي تتحقق من المدخلات.",
        explanationEn:
          "The closure makes `items` reachable only through functions that validate input.",
      },
    ],
  },
];
