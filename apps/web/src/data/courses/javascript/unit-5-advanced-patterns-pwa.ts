import type { CourseLesson } from "@/data/course-types";

export const jsUnit5Lessons: CourseLesson[] = [
  {
    slug: "design-patterns-solid-js",
    titleAr:
      "أنماط التصميم ومبادئ SOLID في JavaScript: Strategy وObserver وFactory وحقن الاعتماديات",
    titleEn:
      "Design patterns and SOLID in JavaScript: Strategy, Observer, Factory, and dependency injection",
    summaryAr:
      "وحدة متقدمة بعد المشروع الختامي: متى يفيد النمط ومتى يكون تعقيدًا زائدًا، أنماط Strategy وObserver وFactory وSingleton عبر الوحدات، وتطبيق مبادئ SOLID الخمسة بروح JavaScript الديناميكية لا بنسخ لغات أخرى حرفيًا.",
    summaryEn:
      "An advanced unit after the capstone: when a pattern helps and when it is over-engineering, Strategy/Observer/Factory/module-singleton patterns, and the five SOLID principles adapted to dynamic JavaScript rather than copied from class-heavy languages.",
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects",
    prerequisitesAr: [
      "إتمام وحدات JavaScript الأربع: الدوال والإغلاقات والأصناف والوحدات ES.",
      "القدرة على تمرير دالة كوسيط (callback) وقراءة كائن خيارات.",
    ],
    prerequisitesEn: [
      "Completion of the four JavaScript units: functions, closures, classes, and ES modules.",
      "Comfort passing a function as an argument (callback) and reading an options object.",
    ],
    objectivesAr: [
      "التمييز بين مشكلة تصميم حقيقية وتعقيد زائد، واختيار أبسط حل يعمل أولًا.",
      "تنفيذ نمط Strategy باستبدال سلسلة شروط متكررة بخريطة دوال قابلة للإضافة دون تعديل المستدعي.",
      "تنفيذ Observer (نشر/اشتراك) مع إلغاء اشتراك آمن ومنع تسرب المستمعين.",
      "شرح Factory وSingleton عبر وحدة ES وحدود كل منهما في الاختبار والحالة العامة.",
      "تطبيق مبادئ SOLID الخمسة في JavaScript: مسؤولية واحدة، فتح للإضافة، استبدال آمن، واجهات صغيرة، وحقن الاعتماديات.",
    ],
    objectivesEn: [
      "Distinguish a real design problem from over-engineering and choose the simplest working solution first.",
      "Implement Strategy by replacing a growing conditional chain with a map of functions extendable without editing the caller.",
      "Implement Observer (pub/sub) with safe unsubscription and no leaked listeners.",
      "Explain Factory and the ES-module singleton, including their testing and global-state limits.",
      "Apply the five SOLID principles in JavaScript: single responsibility, open for extension, safe substitution, small interfaces, and dependency injection.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خصم بلا سلسلة شروط طويلة",
          en: "Start here: an easy example first — a discount without a long conditional chain",
        },
        paragraphs: {
          ar: [
            "تخيّل متجرًا يمنح خصمًا حسب نوع العميل. الحل الأول الذي يخطر بالبال هو سلسلة `if/else` داخل دالة الحساب، وكل نوع جديد يعني تعديل الدالة نفسها والمخاطرة بكسر الأنواع القديمة. نمط **Strategy (الاستراتيجية)** يقول: ضع كل طريقة حساب في دالة صغيرة مستقلة، وخزّن الدوال في كائن، ثم اختر الدالة بالاسم.",
            "شرح سطرًا سطرًا: (1) نعرّف كائن `strategies` ومفاتيحه أسماء الأنواع وقيمه دوال. (2) الدالة `none` تُرجع السعر كما هو. (3) الدالة `student` تضرب في `0.9` أي خصم 10%. (4) الدالة `vip` تضرب في `0.8` أي خصم 20%. (5) الدالة `priceFor` تأخذ السعر واسم النوع. (6) تبحث عن الدالة بالاسم وتستدعيها بالسعر. (7) نطبع سعر طالب اشترى بـ100. (8) نطبع سعر عميل VIP اشترى بـ100. جرّب بنفسك: غيّر `0.9` إلى `0.5` ولاحظ أن سطر الطباعة لا يتغير إطلاقًا — هذا هو جوهر النمط.",
          ],
          en: [
            "Imagine a shop discounting by customer type. The first idea is an `if/else` chain inside the pricing function, so every new type means editing that function and risking the old types. The **Strategy** pattern says: put each calculation in its own small function, store the functions in an object, and pick one by name.",
            "Line by line: (1) define the `strategies` object whose keys are type names and whose values are functions. (2) `none` returns the price unchanged. (3) `student` multiplies by `0.9`, a 10% discount. (4) `vip` multiplies by `0.8`, a 20% discount. (5) `priceFor` takes a price and a type name. (6) it looks the function up by name and calls it with the price. (7) print a student buying at 100. (8) print a VIP buying at 100. Try it yourself: change `0.9` to `0.5` and notice the print lines do not change at all — that is the heart of the pattern.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const strategies = {
  none: (price) => price,
  student: (price) => price * 0.9,
  vip: (price) => price * 0.8,
};
const priceFor = (price, kind) => strategies[kind](price);
console.log(priceFor(100, "student"));
console.log(priceFor(100, "vip"));`,
          expectedOutput: "90\n80",
          explanation: {
            ar: "إضافة نوع جديد (مثل `employee`) تعني إضافة سطر واحد في الكائن، دون لمس `priceFor` ولا أي مستدعٍ لها.",
            en: "Adding a new type (say `employee`) means adding one line to the object, without touching `priceFor` or any caller.",
          },
        },
      },
      {
        title: {
          ar: "كيف يعمل من الداخل: Observer وFactory وSingleton عبر الوحدة",
          en: "How it works inside: Observer, Factory, and the module singleton",
        },
        paragraphs: {
          ar: [
            "نمط **Observer (المراقب / نشر واشتراك)**: كائن يحتفظ بمجموعة مستمعين `Set`، و`subscribe` تضيف مستمعًا وتُرجع دالة إلغاء، و`emit` تستدعي كل مستمع بالحدث. هذا هو نفس نموذج `addEventListener` في DOM وأحداث Node. القاعدة الذهبية: كل اشتراك يجب أن يقابله إلغاء عند انتهاء عمر المكوّن، وإلا بقي المستمع حيًا في الذاكرة (تسرب) واستُدعي بعد زوال صاحبه.",
            "نمط **Factory (المصنع)**: دالة تُنشئ كائنات مهيأة بدل تكرار `new` وإعدادات في كل مكان، مثل `createNotifier(channel)` التي تُرجع كائنًا له `send`. أما **Singleton (النسخة الوحيدة)** في JavaScript فلا يحتاج صنفًا خاصًا: وحدة ES تُقيَّم مرة واحدة وتُخزَّن، فكل من يستورد `export const config = {...}` يشارك النسخة نفسها. هذا مريح للإعدادات، لكنه حالة عامة خفية تصعّب الاختبار إن حمل حالة متغيرة — فضّل تمرير الاعتماديات صراحة (حقن) على استيراد نسخة عامة متغيرة من كل مكان.",
          ],
          en: [
            "The **Observer** pattern (pub/sub): an object keeps a `Set` of listeners, `subscribe` adds one and returns an unsubscribe function, and `emit` calls every listener with the event. This is the same model as DOM `addEventListener` and Node events. The golden rule: every subscription needs a matching unsubscribe when the component dies, or the listener leaks in memory and fires after its owner is gone.",
            "The **Factory** pattern: a function that creates pre-configured objects instead of repeating `new` plus setup everywhere, e.g. `createNotifier(channel)` returning an object with `send`. A **Singleton** in JavaScript needs no special class: an ES module is evaluated once and cached, so everyone importing `export const config = {...}` shares the same instance. That is convenient for configuration, but mutable global state hides dependencies and hurts testing — prefer passing dependencies explicitly (injection) over importing a mutable global everywhere.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function createBus() {
  const listeners = new Set();
  return {
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    emit(event) {
      for (const fn of [...listeners]) fn(event);
    },
  };
}
const bus = createBus();
const off = bus.subscribe((e) => console.log("A:", e));
bus.subscribe((e) => console.log("B:", e));
bus.emit("saved");
off();
bus.emit("deleted");`,
          expectedOutput: "A: saved\nB: saved\nB: deleted",
          explanation: {
            ar: "نسخ `[...listeners]` قبل التكرار يحمي من تعديل المجموعة أثناء الإرسال (مستمع يلغي اشتراكه داخل الحدث). بعد `off()` لم يعد المستمع الأول يُستدعى.",
            en: "Copying `[...listeners]` before iterating protects against mutation during dispatch (a listener unsubscribing itself inside the event). After `off()`, the first listener no longer fires.",
          },
        },
      },
      {
        title: {
          ar: "مبادئ SOLID بروح JavaScript",
          en: "The SOLID principles, the JavaScript way",
        },
        paragraphs: {
          ar: [
            "**S — المسؤولية الواحدة (Single Responsibility)**: وحدة أو دالة لها سبب واحد للتغيير؛ دالة تحسب المجموع لا ترسل بريدًا ولا تكتب في DOM. **O — مفتوح للإضافة مغلق للتعديل (Open/Closed)**: أضف سلوكًا جديدًا بإضافة دالة/استراتيجية جديدة لا بتعديل شيفرة مستقرة مختبرة. **L — الاستبدال (Liskov)**: أي بديل يجب أن يفي بعقد الأصل؛ في JavaScript العقد هو شكل الكائن وسلوكه (duck typing): مُشعِر وهمي للاختبار له `send` بنفس التوقيع يجب أن يعمل مكان الحقيقي دون مفاجآت (لا يرمي حيث لا يرمي الأصل، ولا يُرجع نوعًا مختلفًا).",
            "**I — فصل الواجهات (Interface Segregation)**: لا تجبر مستهلكًا على اعتماد كائن ضخم؛ مرّر فقط ما يحتاجه (`{ send }` لا كائن خدمة كامل بعشرين طريقة). **D — عكس الاعتماد (Dependency Inversion)**: الشيفرة العليا تعتمد على عقد مجرد (دالة/كائن بشكل متفق عليه) لا على تنفيذ محدد؛ عمليًا: **حقن الاعتماديات** — مرّر `notify` و`now` و`fetchFn` كوسائط بدل استدعاء `Date.now()` و`fetch` العالميين داخل المنطق، فيصبح الاختبار حتميًا بلا شبكة ولا انتظار.",
          ],
          en: [
            "**S — Single Responsibility**: a module or function has one reason to change; a function computing a total does not also send email or write to the DOM. **O — Open/Closed**: add behavior by adding a new function/strategy, not by editing stable tested code. **L — Liskov substitution**: any substitute must honor the original contract; in JavaScript the contract is object shape and behavior (duck typing): a fake notifier for tests with the same `send` signature must work in place of the real one without surprises (no throwing where the original does not, no different return type).",
            "**I — Interface Segregation**: do not force a consumer to depend on a huge object; pass only what it needs (`{ send }`, not a twenty-method service). **D — Dependency Inversion**: high-level code depends on an abstract contract (an agreed function/object shape), not a concrete implementation; in practice: **dependency injection** — pass `notify`, `now`, and `fetchFn` as arguments instead of calling the globals `Date.now()` and `fetch` inside the logic, making tests deterministic with no network and no waiting.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const priceFor = (price, kind) =>
  ({ student: price * 0.9, vip: price * 0.8 })[kind] ?? price;
function checkout(price, kind, notify) {
  const total = priceFor(price, kind);
  notify("total=" + total);
  return total;
}
const sent = [];
const total = checkout(100, "student", (msg) => sent.push(msg));
console.log(total);
console.log(sent.join(","));`,
          expectedOutput: "90\ntotal=90",
          explanation: {
            ar: "حقن `notify` جعل الدالة قابلة للاختبار بمصفوفة بسيطة بدل إرسال حقيقي؛ في الإنتاج تمرّر مُشعِرًا حقيقيًا بنفس الشكل.",
            en: "Injecting `notify` made the function testable with a plain array instead of real sending; in production you pass a real notifier with the same shape.",
          },
        },
        table: {
          title: {
            ar: "جدول قرار: أي نمط لأي مشكلة؟",
            en: "Decision table: which pattern for which problem?",
          },
          headers: {
            ar: ["المشكلة المتكررة", "النمط المناسب", "متى لا تستخدمه"],
            en: ["Recurring problem", "Fitting pattern", "When to skip it"],
          },
          rows: [
            {
              cellsAr: [
                "سلسلة شروط تنمو مع كل نوع جديد",
                "Strategy: خريطة دوال",
                "حالتان ثابتتان فقط: `if` أبسط وأوضح",
              ],
              cellsEn: [
                "A conditional chain growing with each new type",
                "Strategy: a map of functions",
                "Only two fixed cases: a plain `if` is clearer",
              ],
            },
            {
              cellsAr: [
                "أجزاء كثيرة يجب أن تعرف بحدث واحد",
                "Observer: نشر/اشتراك مع إلغاء",
                "مستهلك واحد معروف: استدعِه مباشرة",
              ],
              cellsEn: [
                "Many parts must react to one event",
                "Observer: pub/sub with unsubscribe",
                "One known consumer: call it directly",
              ],
            },
            {
              cellsAr: [
                "إنشاء كائنات بإعدادات متكررة معقدة",
                "Factory: دالة إنشاء مهيأة",
                "كائن حرفي بسيط يكفي",
              ],
              cellsEn: [
                "Creating objects with repeated complex setup",
                "Factory: a configuring creator function",
                "A plain object literal suffices",
              ],
            },
            {
              cellsAr: [
                "إعدادات ثابتة واحدة للتطبيق كله",
                "Singleton عبر وحدة ES",
                "حالة متغيرة مشتركة: احقنها صراحة بدل إخفائها",
              ],
              cellsEn: [
                "One fixed configuration for the whole app",
                "Singleton via an ES module",
                "Shared mutable state: inject it explicitly instead of hiding it",
              ],
            },
            {
              cellsAr: [
                "منطق صعب الاختبار بسبب شبكة/وقت/عشوائية",
                "حقن الاعتماديات (D في SOLID)",
                "دالة نقية بلا آثار جانبية أصلًا",
              ],
              cellsEn: [
                "Logic hard to test due to network/time/randomness",
                "Dependency injection (the D in SOLID)",
                "An already-pure function with no side effects",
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
          ar: "النمط قبل المشكلة (تعقيد استباقي)",
          en: "Pattern before problem (speculative complexity)",
        },
        body: {
          ar: "بناء مصنع واستراتيجيات وواجهات لحالة واحدة ثابتة يضيف ملفات وقفزات ذهنية بلا فائدة. القاعدة: اكتب الحل البسيط، وعندما يتكرر التعديل المؤلم في المكان نفسه مرتين أو ثلاثًا، عندها استخرج النمط.",
          en: "Building factories, strategies, and interfaces for one fixed case adds files and mental jumps for nothing. Rule: write the simple solution, and extract a pattern only when the same painful edit recurs two or three times.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اشتراك بلا إلغاء = تسرب واستدعاءات شبحية",
          en: "Subscribing without unsubscribing leaks and haunts",
        },
        body: {
          ar: "كل `subscribe` أو `addEventListener` داخل مكوّن يجب أن يقابله إلغاء عند التدمير (أو `AbortController` في DOM). وإلا تراكمت المستمعات مع كل إعادة إنشاء واستُدعيت على حالة ميتة.",
          en: "Every `subscribe` or `addEventListener` inside a component needs a matching teardown (or `AbortController` in the DOM), or listeners accumulate on every re-creation and fire on dead state.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "Singleton متغير يخفي الاعتماديات ويكسر عزل الاختبارات",
          en: "A mutable singleton hides dependencies and breaks test isolation",
        },
        body: {
          ar: "حالة عامة يعدّلها الجميع تجعل ترتيب الاختبارات مؤثرًا والسبب بعيدًا عن العرض. اجعل النسخة الوحيدة ثابتة (إعدادات)، ومرّر الحالة المتغيرة كوسيط صريح لمن يحتاجها.",
          en: "Global state mutated by everyone makes test order matter and separates cause from symptom. Keep the singleton immutable (configuration) and pass mutable state explicitly to whoever needs it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أضف استراتيجية شحن دون تعديل المستدعي",
          en: "Exercise 1: add a shipping strategy without editing the caller",
        },
        prompt: {
          ar: "لديك خريطة `shipping` فيها `standard` تضيف 30 و`free` تضيف 0. أضف `express` تضيف 80، واحسب مجموع طلب 200 مع شحن سريع، دون تغيير دالة `orderTotal`.",
          en: "You have a `shipping` map with `standard` adding 30 and `free` adding 0. Add `express` adding 80 and compute a 200 order total with express shipping, without changing `orderTotal`.",
        },
        hint: {
          ar: "الإضافة سطر واحد في الكائن؛ `orderTotal` تبحث بالاسم فقط.",
          en: "The addition is one line in the object; `orderTotal` only looks up by name.",
        },
        solution: {
          language: "JavaScript",
          code: `const shipping = {
  standard: (sum) => sum + 30,
  free: (sum) => sum,
  express: (sum) => sum + 80,
};
const orderTotal = (sum, kind) => shipping[kind](sum);
console.log(orderTotal(200, "express")); // 280
console.log(orderTotal(200, "free")); // 200`,
          explanation: {
            ar: "هذا مبدأ Open/Closed عمليًا: سلوك جديد بإضافة لا بتعديل شيفرة مستقرة.",
            en: "This is Open/Closed in practice: new behavior by addition, not by editing stable code.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اجعل دالة قابلة للاختبار بحقن الوقت",
          en: "Exercise 2: make a function testable by injecting time",
        },
        prompt: {
          ar: "دالة `isExpired(expiresAt)` تستخدم `Date.now()` داخليًا فلا يمكن اختبارها حتميًا. أعد كتابتها لتأخذ `now` وسيطًا، واختبرها بقيمتين ثابتتين.",
          en: "`isExpired(expiresAt)` uses `Date.now()` internally, so it cannot be tested deterministically. Rewrite it to take `now` as an argument and test it with two fixed values.",
        },
        hint: {
          ar: "الوسيط الثاني رقم ملي ثانية؛ في الإنتاج مرّر `Date.now()` عند الاستدعاء.",
          en: "The second argument is a millisecond number; in production pass `Date.now()` at the call site.",
        },
        solution: {
          language: "JavaScript",
          code: `const isExpired = (expiresAt, now) => now >= expiresAt;
console.log(isExpired(1000, 999)); // false
console.log(isExpired(1000, 1000)); // true`,
          explanation: {
            ar: "حقن الوقت حوّل دالة تعتمد على العالم الخارجي إلى دالة نقية تُختبر بقيم ثابتة فورًا.",
            en: "Injecting time turned a function depending on the outside world into a pure function testable instantly with fixed values.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النمط حل لمشكلة متكررة مؤلمة، لا زخرفة استباقية؛ ابدأ بالأبسط.",
      "Strategy تستبدل سلسلة شروط بخريطة دوال تُضاف إليها الأنواع دون تعديل المستدعي.",
      "Observer يحتاج دائمًا إلغاء اشتراك مقابلًا، وإلا تسربت المستمعات.",
      "Singleton في JavaScript هو وحدة ES؛ اجعله ثابتًا واحقن الحالة المتغيرة صراحة.",
      "SOLID في JavaScript يعني عقود شكل وسلوك وحقن اعتماديات، لا نسخ أصناف لغات أخرى.",
    ],
    takeawaysEn: [
      "A pattern solves a recurring painful problem, not decoration in advance; start simplest.",
      "Strategy replaces a conditional chain with a function map extended without editing callers.",
      "Observer always needs a matching unsubscribe, or listeners leak.",
      "A JavaScript singleton is an ES module; keep it immutable and inject mutable state explicitly.",
      "SOLID in JavaScript means shape/behavior contracts and dependency injection, not copied class hierarchies.",
    ],
    glossary: [
      {
        term: "Strategy pattern",
        definition: {
          ar: "تغليف كل طريقة حساب في دالة مستقلة واختيارها بالاسم وقت التشغيل بدل سلسلة شروط.",
          en: "Encapsulating each algorithm in its own function and selecting it by name at runtime instead of a conditional chain.",
        },
      },
      {
        term: "Observer / pub-sub",
        definition: {
          ar: "ناشر يبث حدثًا لمشتركين مسجلين دون معرفة هوياتهم، مع إلغاء اشتراك صريح.",
          en: "A publisher broadcasting an event to registered subscribers without knowing who they are, with explicit unsubscription.",
        },
      },
      {
        term: "Dependency injection",
        definition: {
          ar: "تمرير الاعتماديات (دوال/خدمات) من الخارج كوسائط بدل إنشائها أو استدعاء العالميات داخل المنطق.",
          en: "Passing dependencies (functions/services) in from outside as arguments instead of creating them or calling globals inside the logic.",
        },
      },
      {
        term: "SOLID",
        definition: {
          ar: "خمسة مبادئ تصميم: مسؤولية واحدة، فتح للإضافة، استبدال آمن، واجهات صغيرة، عكس الاعتماد.",
          en: "Five design principles: single responsibility, open/closed, Liskov substitution, interface segregation, dependency inversion.",
        },
      },
      {
        term: "Duck typing",
        definition: {
          ar: "العقد في JavaScript هو شكل الكائن وسلوكه الفعلي لا اسم صنفه؛ إن كان له `send` صحيحة فهو مُشعِر.",
          en: "The contract in JavaScript is an object's actual shape and behavior, not its class name; if it has a correct `send`, it is a notifier.",
        },
      },
    ],
    code: `const strategies = {
  none: (price) => price,
  student: (price) => price * 0.9,
  vip: (price) => price * 0.8,
};
const priceFor = (price, kind) => strategies[kind](price);

function checkout(price, kind, notify) {
  const total = priceFor(price, kind);
  notify("total=" + total);
  return total;
}

const sent = [];
console.log(checkout(100, "student", (msg) => sent.push(msg)));
console.log(checkout(100, "vip", (msg) => sent.push(msg)));
console.log(sent.join(" | "));`,
    quiz: [
      {
        questionAr:
          "دالة تسعير فيها سلسلة `if/else` تنمو مع كل نوع عميل جديد وتُعدَّل كل أسبوع. ما الإصلاح الأنسب؟",
        questionEn:
          "A pricing function has an `if/else` chain growing with every new customer type, edited weekly. Best fix?",
        optionsAr: [
          "نسخ الدالة لكل نوع عميل",
          "تغليفها في `try/catch` أوسع",
          "Strategy: خريطة دوال يُضاف إليها نوع جديد دون تعديل المستدعي",
          "تحويلها إلى صنف بطرق static كثيرة",
        ],
        optionsEn: [
          "Copy the function per customer type",
          "Wrap it in a wider `try/catch`",
          "Strategy: a function map extended with new types without editing callers",
          "Turn it into a class with many static methods",
        ],
        answer: 2,
        explanationAr:
          "المشكلة متكررة ومؤلمة فعلًا، وStrategy تجعل الإضافة سطرًا في خريطة لا تعديلًا في منطق مستقر (Open/Closed).",
        explanationEn:
          "The pain is real and recurring; Strategy makes extension one map entry instead of editing stable logic (Open/Closed).",
      },
      {
        questionAr:
          "مكوّن يشترك في ناقل أحداث عند إنشائه ولا يلغي اشتراكه أبدًا، ويُعاد إنشاؤه مع كل تنقل. ما العرض المتوقع؟",
        questionEn:
          "A component subscribes to an event bus on creation, never unsubscribes, and is re-created on every navigation. Expected symptom?",
        optionsAr: [
          "تتراكم المستمعات وتُستدعى نسخ ميتة متعددة مع كل حدث",
          "يتوقف الناقل عن العمل فورًا",
          "تُحذف المستمعات تلقائيًا بواسطة GC",
          "يتحول الحدث إلى متزامن قسريًا",
        ],
        optionsEn: [
          "Listeners accumulate and multiple dead copies fire on each event",
          "The bus stops working immediately",
          "GC deletes the listeners automatically",
          "The event is forced to become synchronous",
        ],
        answer: 0,
        explanationAr:
          "المستمع مرجع حي في مجموعة الناقل فلا يجمعه GC؛ كل إنشاء يضيف نسخة جديدة تستجيب للحدث.",
        explanationEn:
          "The listener is a live reference in the bus's set, so GC cannot collect it; each creation adds another copy responding to the event.",
      },
      {
        questionAr:
          "لماذا يفضَّل حقن `fetchFn` و`now` في منطق الأعمال بدل استدعاء العالميات داخله؟",
        questionEn:
          "Why inject `fetchFn` and `now` into business logic instead of calling the globals inside it?",
        optionsAr: [
          "لأنه يجعل الشيفرة أسرع دائمًا",
          "لأنه يلغي الحاجة إلى معالجة الأخطاء",
          "لأنه يخفي الاعتماديات عن القارئ",
          "لأنه يجعل الاختبار حتميًا ببدائل وهمية بلا شبكة ولا انتظار، ويُظهر الاعتماديات صراحة",
        ],
        optionsEn: [
          "It always makes the code faster",
          "It removes the need for error handling",
          "It hides dependencies from the reader",
          "It makes tests deterministic with fakes, no network or waiting, and shows dependencies explicitly",
        ],
        answer: 3,
        explanationAr:
          "هذا عكس الاعتماد عمليًا: المنطق يعتمد على عقد دالة، والتنفيذ الحقيقي أو الوهمي يُمرَّر من الخارج.",
        explanationEn:
          "That is dependency inversion in practice: logic depends on a function contract, and the real or fake implementation is passed in.",
      },
      {
        questionAr: "أي وصف يطابق Singleton الصحي في JavaScript؟",
        questionEn: "Which description matches a healthy JavaScript singleton?",
        optionsAr: [
          "صنف يمنع `new` ويرمي عند المحاولة الثانية",
          "وحدة ES تصدّر إعدادات ثابتة واحدة يشاركها المستوردون، والحالة المتغيرة تُحقن صراحة",
          "متغير عام `window.state` يعدّله الجميع",
          "نسخة جديدة تُنشأ عند كل استيراد",
        ],
        optionsEn: [
          "A class that forbids `new` and throws on the second attempt",
          "An ES module exporting one immutable configuration shared by importers, with mutable state injected explicitly",
          "A global `window.state` everyone mutates",
          "A fresh instance created on every import",
        ],
        answer: 1,
        explanationAr:
          "الوحدة تُقيَّم مرة وتُخزَّن، فالتصدير نسخة واحدة؛ الصحة في ثباتها لا في منع الإنشاء قسرًا.",
        explanationEn:
          "A module is evaluated once and cached, so the export is one instance; health lies in its immutability, not in forcibly blocking construction.",
      },
    ],
  },
  {
    slug: "service-workers-pwa-intro",
    titleAr:
      "مدخل Service Workers وPWA: دورة الحياة واستراتيجيات الكاش والعمل دون اتصال",
    titleEn:
      "Service Workers and PWA intro: lifecycle, cache strategies, and offline support",
    summaryAr:
      "وحدة متقدمة بعد المشروع الختامي: ما Service Worker وكيف يختلف عن Web Worker، التسجيل والنطاق وشرط HTTPS، دورة install/activate/fetch، استراتيجيات الكاش الخمس، التحديث الآمن للإصدارات، وحدود الأمان والخصوصية.",
    summaryEn:
      "An advanced unit after the capstone: what a Service Worker is and how it differs from a Web Worker, registration/scope/HTTPS requirements, the install/activate/fetch lifecycle, the five cache strategies, safe version updates, and security/privacy limits.",
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API",
    prerequisitesAr: [
      "إتمام وحدة المتصفح: DOM والأحداث و`fetch` والتخزين في المتصفح.",
      "فهم الوعود (Promises) و`async/await` وحلقة الأحداث.",
    ],
    prerequisitesEn: [
      "Completion of the browser unit: DOM, events, `fetch`, and browser storage.",
      "Understanding of Promises, `async/await`, and the event loop.",
    ],
    objectivesAr: [
      "التمييز بين Service Worker وWeb Worker من حيث الغرض والعمر والوصول إلى الشبكة والصفحة.",
      "تسجيل Service Worker وشرح النطاق (scope) وشرط السياق الآمن HTTPS أو localhost.",
      "تتبع دورة الحياة: install ثم activate ثم التحكم في الصفحات عبر fetch، وسبب انتظار الإصدار الجديد.",
      "اختيار استراتيجية كاش مناسبة لكل نوع مورد: cache-first وnetwork-first وstale-while-revalidate وغيرها.",
      "تحديث إصدارات الكاش بأمان وحذف القديم، مع قواعد أمان: GET فقط، لا أسرار في الكاش، وحذر من المحتوى الشخصي.",
    ],
    objectivesEn: [
      "Distinguish a Service Worker from a Web Worker by purpose, lifetime, and access to network and page.",
      "Register a Service Worker and explain scope plus the secure-context requirement (HTTPS or localhost).",
      "Trace the lifecycle: install, then activate, then controlling pages via fetch, and why a new version waits.",
      "Pick a fitting cache strategy per resource type: cache-first, network-first, stale-while-revalidate, and others.",
      "Update cache versions safely and delete old ones, with security rules: GET only, no secrets in cache, care with personal content.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اختيار استراتيجية الكاش بدالة بسيطة",
          en: "Start here: an easy example first — choosing a cache strategy with a simple function",
        },
        paragraphs: {
          ar: [
            "قبل أي شيفرة متصفح، الفكرة كلها قرار واحد: عندما تطلب الصفحة موردًا، هل نجيب من الكاش (نسخة محفوظة على الجهاز) أم من الشبكة أم من الكاش مع تحديث خلفي؟ **Service Worker** هو سكربت يعمل في الخلفية بين صفحتك والشبكة ويتخذ هذا القرار لكل طلب، فيعمل التطبيق دون اتصال ويُفتح فورًا. جرّب القرار وحده أولًا بدالة عادية.",
            "شرح سطرًا سطرًا: (1) نعرّف دالة تأخذ رابط المورد. (2) إن انتهى الرابط بـ`.html` فهي صفحة: أعد `network-first` لأن الصفحة يجب أن تكون حديثة والكاش بديل عند انقطاع الشبكة. (3) إن احتوى الرابط `/assets/` فهو ملف ثابت (خط/صورة): أعد `cache-first` لأنه نادرًا ما يتغير. (4) غير ذلك أعد `stale-while-revalidate`: اعرض المحفوظ فورًا وحدّثه في الخلفية. (5) نطبع قرار صفحة رئيسية. (6) نطبع قرار صورة ثابتة. (7) نطبع قرار بيانات API. غيّر أحد الروابط ولاحظ تغير القرار فورًا.",
          ],
          en: [
            "Before any browser code, the whole idea is one decision: when the page requests a resource, do we answer from cache (a copy stored on the device), from the network, or from cache with a background refresh? A **Service Worker** is a background script sitting between your page and the network making that decision per request, so the app works offline and opens instantly. Try the decision alone first as a plain function.",
            "Line by line: (1) define a function taking the resource URL. (2) If it ends with `.html` it is a page: return `network-first`, because pages should be fresh with cache as offline fallback. (3) If it contains `/assets/` it is a static file (font/image): return `cache-first`, since it rarely changes. (4) Otherwise return `stale-while-revalidate`: show the stored copy instantly and refresh it in the background. (5) Print the decision for a home page. (6) Print it for a static image. (7) Print it for API data. Change one URL and watch the decision change immediately.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function chooseStrategy(url) {
  if (url.endsWith(".html")) return "network-first";
  if (url.includes("/assets/")) return "cache-first";
  return "stale-while-revalidate";
}
console.log(chooseStrategy("/index.html"));
console.log(chooseStrategy("/assets/logo.png"));
console.log(chooseStrategy("/api/courses"));`,
          expectedOutput: "network-first\ncache-first\nstale-while-revalidate",
          explanation: {
            ar: "هذا القرار المصغر هو قلب الدرس كله؛ بقية الشيفرة مجرد تنفيذ له داخل أحداث Service Worker الحقيقية.",
            en: "This miniature decision is the heart of the lesson; the rest is just executing it inside real Service Worker events.",
          },
        },
      },
      {
        title: {
          ar: "كيف يعمل من الداخل: التسجيل ودورة الحياة والنطاق",
          en: "How it works inside: registration, lifecycle, and scope",
        },
        paragraphs: {
          ar: [
            "يُسجَّل Service Worker من الصفحة بـ`navigator.serviceWorker.register('/sw.js')`، ويشترط المتصفح **سياقًا آمنًا**: HTTPS في الإنتاج أو `localhost` في التطوير، لأنه يعترض طلبات الشبكة فلا يجوز أن يزرعه مهاجم عبر اتصال مكشوف. **النطاق (scope)** هو مجلد ملف `sw.js` وما تحته افتراضيًا: ملف في الجذر يتحكم في الموقع كله، وملف في `/app/` يتحكم في `/app/` فقط. لا وصول له إلى DOM إطلاقًا؛ يتواصل مع الصفحات بالرسائل، ويُوقَظ عند حدث ثم قد يُنهيه المتصفح عند الخمول — فلا حالة عامة دائمة في ذاكرته، والتخزين الدائم مكانه Cache Storage وIndexedDB.",
            "دورة الحياة: عند أول تسجيل أو تغيّر ملف `sw.js` بايتًا واحدًا، يُثبَّت الإصدار الجديد في حدث **install** (هنا تُحفظ الأصول الأساسية في كاش مُسمّى بالإصدار)، ثم ينتظر حتى تُغلق كل الصفحات التي يتحكم فيها الإصدار القديم — حتى لا تختلط نسختان في جلسة واحدة — ثم يأتي **activate** (هنا تُحذف الكاشات القديمة)، وبعدها يعترض طلبات الصفحات في حدث **fetch** ويقرر: كاش أم شبكة. `skipWaiting()` و`clients.claim()` تختصران الانتظار لكنهما قد يبدّلان السلوك تحت مستخدم نشط، فاستخدمهما بوعي مع إشعار تحديث في الواجهة.",
          ],
          en: [
            "A Service Worker is registered from the page with `navigator.serviceWorker.register('/sw.js')`, and the browser requires a **secure context**: HTTPS in production or `localhost` in development, because it intercepts network requests and must never be plantable over a plaintext connection. The **scope** defaults to the folder containing `sw.js` and below: a root file controls the whole site, `/app/sw.js` controls only `/app/`. It has no DOM access at all; it talks to pages via messages, wakes on events, and may be terminated when idle — so no durable in-memory state; persistent storage belongs in Cache Storage and IndexedDB.",
            "Lifecycle: on first registration, or when `sw.js` changes by even one byte, the new version installs in the **install** event (precache core assets into a version-named cache), then waits until every page controlled by the old version closes — so two versions never mix in one session — then **activate** fires (delete old caches here), after which it intercepts page requests in **fetch** and decides cache vs network. `skipWaiting()` and `clients.claim()` shortcut the wait but can swap behavior under an active user, so use them deliberately with an update notice in the UI.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// في الصفحة (main.js):
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js");
}

// في ملف sw.js:
const CACHE = "sanad-v1";
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(["/", "/index.html"]))
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
});
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((hit) => hit || fetch(event.request))
  );
});`,
          expectedOutput:
            "في متصفح HTTPS أو localhost: يُسجَّل sw.js، ويُحفظ / و/index.html في كاش sanad-v1، وتُجاب الطلبات المحفوظة من الكاش دون شبكة.",
          explanation: {
            ar: "هذا مثال cache-first مبسط للتوضيح؛ الإنتاج يفرّق الاستراتيجية حسب نوع المورد كما في جدول القرار، ولا يخزّن ردودًا شخصية أو غير GET.",
            en: "This is a simplified cache-first illustration; production varies strategy by resource type as in the decision table, and never stores personal or non-GET responses.",
          },
        },
        table: {
          title: {
            ar: "جدول قرار: استراتيجية الكاش لكل نوع مورد",
            en: "Decision table: cache strategy per resource type",
          },
          headers: {
            ar: ["نوع المورد", "الاستراتيجية", "السبب"],
            en: ["Resource type", "Strategy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أصول ثابتة ببصمة إصدار (JS/CSS/خطوط/صور)",
                "cache-first",
                "لا تتغير أبدًا بنفس الرابط؛ السرعة القصوى ودون اتصال",
              ],
              cellsEn: [
                "Version-fingerprinted static assets (JS/CSS/fonts/images)",
                "cache-first",
                "Never change at the same URL; maximum speed and offline",
              ],
            },
            {
              cellsAr: [
                "صفحات HTML والتنقل",
                "network-first مع بديل كاش/صفحة دون اتصال",
                "الحداثة أولًا، والكاش ينقذ عند انقطاع الشبكة",
              ],
              cellsEn: [
                "HTML pages and navigations",
                "network-first with cache/offline fallback",
                "Freshness first; cache rescues when the network fails",
              ],
            },
            {
              cellsAr: [
                "بيانات API تتغير ببطء (قائمة كورسات)",
                "stale-while-revalidate",
                "عرض فوري من الكاش وتحديث خلفي للزيارة التالية",
              ],
              cellsEn: [
                "Slowly changing API data (course list)",
                "stale-while-revalidate",
                "Instant display from cache, background refresh for next visit",
              ],
            },
            {
              cellsAr: [
                "بيانات حساسة/شخصية أو لحظية (رصيد، رسائل)",
                "network-only: لا كاش إطلاقًا",
                "الكاش قد يعرض بيانات مستخدم سابق على جهاز مشترك",
              ],
              cellsEn: [
                "Sensitive/personal or real-time data (balance, messages)",
                "network-only: never cache",
                "Cache could show a previous user's data on a shared device",
              ],
            },
            {
              cellsAr: [
                "طلبات POST/PUT/DELETE",
                "لا اعتراض للتخزين؛ مرّرها للشبكة",
                "الكاش للقراءة GET فقط؛ الكتابة دون اتصال تحتاج مزامنة خلفية مدروسة",
              ],
              cellsEn: [
                "POST/PUT/DELETE requests",
                "Do not store; pass through to network",
                "Cache is for GET reads; offline writes need deliberate background sync",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "Service Worker مقابل Web Worker، وحدود الأمان",
          en: "Service Worker vs Web Worker, and security limits",
        },
        paragraphs: {
          ar: [
            "لا تخلط بينهما: **Web Worker** (درس الأداء) خيط حسابي تملكه صفحة، يعيش بعمرها، هدفه ألا يتجمد الخيط الرئيسي. **Service Worker** وكيل شبكة وكاش يملكه المتصفح للموقع، يعيش بعد إغلاق الصفحة، هدفه العمل دون اتصال والإشعارات والمزامنة الخلفية، وهو أساس **PWA** (تطبيق ويب تقدمي قابل للتثبيت مع ملف manifest). كلاهما بلا DOM ويتواصل بالرسائل، لكن الغرض والعمر مختلفان تمامًا.",
            "أمانًا: لا تخزّن في الكاش أسرارًا أو ردودًا مصادقًا عليها شخصية؛ الكاش على جهاز المستخدم وقد يقرأه مستخدم لاحق على الجهاز نفسه. خزّن فقط GET ناجحة من مصدرك، وتحقق من حالة الرد قبل `cache.put` حتى لا تحفظ صفحة خطأ 500 كأنها محتوى. وعند تسجيل الخروج امسح كاشات المستخدم. تذكّر أيضًا أن كاشًا قديمًا عنيدًا قد يحبس المستخدمين في نسخة مكسورة: رقّم الكاش بالإصدار دائمًا واحذف القديم في `activate`، واختبر التحديث قبل النشر.",
          ],
          en: [
            "Do not confuse them: a **Web Worker** (performance lesson) is a compute thread owned by a page, living as long as the page, keeping the main thread unfrozen. A **Service Worker** is a network/cache proxy owned by the browser for the site, living after the page closes, enabling offline use, push, and background sync — the foundation of a **PWA** (installable progressive web app with a manifest). Both lack DOM and use messages, but purpose and lifetime differ completely.",
            "Security: never cache secrets or personal authenticated responses; the cache sits on the user's device and a later user of the same device could read it. Store only successful GET responses from your own origin, and check response status before `cache.put` so a 500 error page is not saved as content. Clear user caches on logout. Remember a stubborn old cache can trap users on a broken version: always version cache names, delete old ones in `activate`, and test the update path before shipping.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كاش بلا إصدار يحبس المستخدمين في نسخة قديمة",
          en: "An unversioned cache traps users on an old version",
        },
        body: {
          ar: "اسم كاش ثابت مع cache-first يعني أن الأصول القديمة تُقدَّم للأبد. رقّم الاسم (`app-v3`)، واحذف كل كاش لا يطابق الإصدار الحالي في `activate`، وغيّر ملف `sw.js` نفسه مع كل إصدار حتى يكتشف المتصفح التحديث.",
          en: "A fixed cache name with cache-first serves stale assets forever. Version the name (`app-v3`), delete every non-current cache in `activate`, and change `sw.js` itself each release so the browser detects the update.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخزين ردود شخصية أو أخطاء في الكاش",
          en: "Caching personal responses or error pages",
        },
        body: {
          ar: "حفظ رد API مصادق عليه قد يعرض بيانات مستخدم لآخر على جهاز مشترك، وحفظ رد 500 يقدّم الخطأ كمحتوى حتى بعد إصلاح الخادم. خزّن فقط GET ناجحة (200) عامة من مصدرك، وامسح كاش المستخدم عند تسجيل الخروج.",
          en: "Storing an authenticated API response can expose one user's data to another on a shared device, and storing a 500 serves the error as content even after the server is fixed. Cache only successful (200) public GET responses from your origin, and clear user caches on logout.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توقع حالة دائمة في ذاكرة Service Worker",
          en: "Expecting durable state in Service Worker memory",
        },
        body: {
          ar: "المتصفح ينهي Service Worker عند الخمول ويعيد تشغيله عند الحدث التالي، فأي متغير عام يضيع. ضع الحالة الدائمة في Cache Storage أو IndexedDB، واقرأها عند كل حدث بدل افتراض بقائها.",
          en: "The browser terminates an idle Service Worker and restarts it on the next event, so any global variable is lost. Put durable state in Cache Storage or IndexedDB and read it per event instead of assuming it persists.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نظّف الكاشات القديمة عند التفعيل",
          en: "Exercise 1: clean old caches on activation",
        },
        prompt: {
          ar: "اكتب دالة `staleCaches(keys, current)` تُرجع أسماء الكاشات التي يجب حذفها (كل ما لا يطابق الإصدار الحالي)، واختبرها بقائمة فيها إصداران قديمان والحالي.",
          en: "Write `staleCaches(keys, current)` returning the cache names to delete (everything not matching the current version), and test it with a list containing two old versions and the current one.",
        },
        hint: {
          ar: "`filter` مع مقارنة عدم المساواة تكفي؛ في `activate` تمرّر الناتج إلى `caches.delete`.",
          en: "`filter` with an inequality check suffices; in `activate` you pass the result to `caches.delete`.",
        },
        solution: {
          language: "JavaScript",
          code: `const staleCaches = (keys, current) => keys.filter((k) => k !== current);
console.log(staleCaches(["app-v1", "app-v2", "app-v3"], "app-v3").join(",")); // app-v1,app-v2`,
          explanation: {
            ar: "هذه الدالة النقية هي منطق التنظيف نفسه المستخدم داخل حدث `activate`، قابلة للاختبار دون متصفح.",
            en: "This pure function is the very cleanup logic used inside `activate`, testable without a browser.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قرّر الاستراتيجية لثلاثة طلبات",
          en: "Exercise 2: decide the strategy for three requests",
        },
        prompt: {
          ar: "باستخدام قواعد جدول القرار، حدّد استراتيجية: خط ثابت ببصمة إصدار، صفحة درس HTML، ورصيد حساب شخصي. علّل كل اختيار بجملة.",
          en: "Using the decision-table rules, choose strategies for: a fingerprinted font, an HTML lesson page, and a personal account balance. Justify each in one sentence.",
        },
        hint: {
          ar: "اسأل عن كل مورد: هل يتغير؟ هل هو شخصي؟ ماذا يحدث دون اتصال؟",
          en: "Ask of each resource: does it change? Is it personal? What happens offline?",
        },
        solution: {
          language: "JavaScript",
          code: `const decisions = {
  "font.woff2 (fingerprinted)": "cache-first",
  "lesson.html": "network-first + offline fallback",
  "account balance": "network-only, never cache",
};
for (const [resource, strategy] of Object.entries(decisions)) {
  console.log(resource + " -> " + strategy);
}`,
          explanation: {
            ar: "الثابت يُخزَّن بثقة، والصفحة تُحدَّث أولًا مع بديل، والشخصي لا يدخل الكاش أبدًا حمايةً للخصوصية.",
            en: "Static assets cache confidently, pages refresh first with a fallback, and personal data never enters the cache, protecting privacy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Service Worker وكيل شبكة وكاش بين الصفحة والإنترنت، يعيش بعد إغلاقها؛ Web Worker خيط حساب بعمر الصفحة.",
      "التسجيل يشترط HTTPS أو localhost، والنطاق افتراضيًا مجلد ملف sw.js وما تحته.",
      "الدورة: install للحفظ المسبق، انتظار إغلاق الصفحات القديمة، activate لتنظيف الكاش، ثم fetch للقرار.",
      "الاستراتيجية حسب المورد: ثابت cache-first، صفحة network-first، بيانات بطيئة stale-while-revalidate، شخصي network-only.",
      "رقّم الكاش بالإصدار، خزّن GET ناجحة عامة فقط، ولا حالة دائمة في ذاكرة Service Worker.",
    ],
    takeawaysEn: [
      "A Service Worker is a network/cache proxy between page and internet, outliving the page; a Web Worker is a compute thread with the page's lifetime.",
      "Registration requires HTTPS or localhost; scope defaults to the sw.js folder and below.",
      "Lifecycle: install to precache, wait for old pages to close, activate to clean caches, then fetch to decide.",
      "Strategy by resource: static cache-first, pages network-first, slow data stale-while-revalidate, personal network-only.",
      "Version cache names, store only successful public GET responses, and keep no durable state in Service Worker memory.",
    ],
    glossary: [
      {
        term: "Service Worker",
        definition: {
          ar: "سكربت خلفي يسجّله الموقع فيعترض طلبات الشبكة ويدير الكاش والإشعارات، بلا وصول إلى DOM.",
          en: "A background script a site registers to intercept network requests and manage cache and push, with no DOM access.",
        },
      },
      {
        term: "Cache Storage",
        definition: {
          ar: "مخزن متصفح لأزواج طلب/رد HTTP بأسماء كاش مُصدَّرة، يديره Service Worker صراحة.",
          en: "Browser storage for HTTP request/response pairs in named, versioned caches, managed explicitly by the Service Worker.",
        },
      },
      {
        term: "Stale-while-revalidate",
        definition: {
          ar: "عرض النسخة المحفوظة فورًا مع جلب نسخة حديثة في الخلفية للزيارة التالية.",
          en: "Serving the stored copy instantly while fetching a fresh copy in the background for the next visit.",
        },
      },
      {
        term: "Scope",
        definition: {
          ar: "نطاق الصفحات التي يتحكم فيها Service Worker، افتراضيًا مجلد ملفه وما تحته.",
          en: "The set of pages a Service Worker controls, by default its file's folder and below.",
        },
      },
      {
        term: "PWA (Progressive Web App)",
        definition: {
          ar: "تطبيق ويب قابل للتثبيت يعمل دون اتصال بفضل Service Worker وملف manifest.",
          en: "An installable web app that works offline thanks to a Service Worker and a manifest file.",
        },
      },
    ],
    code: `function chooseStrategy(url) {
  if (url.endsWith(".html")) return "network-first";
  if (url.includes("/assets/")) return "cache-first";
  if (url.includes("/account/")) return "network-only";
  return "stale-while-revalidate";
}
const staleCaches = (keys, current) => keys.filter((k) => k !== current);

console.log(chooseStrategy("/index.html"));
console.log(chooseStrategy("/assets/logo.png"));
console.log(chooseStrategy("/api/courses"));
console.log(chooseStrategy("/account/balance"));
console.log(staleCaches(["app-v1", "app-v2"], "app-v2").join(","));`,
    quiz: [
      {
        questionAr: "ما الفرق الجوهري بين Service Worker وWeb Worker؟",
        questionEn:
          "What is the essential difference between a Service Worker and a Web Worker?",
        optionsAr: [
          "الأول يعمل في Node فقط والثاني في المتصفح",
          "الأول وكيل شبكة وكاش يعيش بعد إغلاق الصفحة، والثاني خيط حساب بعمر الصفحة",
          "الأول يصل إلى DOM والثاني لا يصل",
          "لا فرق، اسمان لشيء واحد",
        ],
        optionsEn: [
          "The first runs only in Node, the second in the browser",
          "The first is a network/cache proxy outliving the page; the second is a compute thread with the page's lifetime",
          "The first accesses the DOM, the second does not",
          "No difference; two names for one thing",
        ],
        answer: 1,
        explanationAr:
          "كلاهما بلا DOM، لكن الغرض والعمر مختلفان: شبكة وكاش دائم للموقع مقابل حساب ثقيل لصفحة واحدة.",
        explanationEn:
          "Neither has DOM access, but purpose and lifetime differ: durable network/cache for the site vs heavy compute for one page.",
      },
      {
        questionAr:
          "نشرت إصدارًا جديدًا من sw.js لكن المستخدمين ما زالوا يرون السلوك القديم في جلساتهم المفتوحة. لماذا؟",
        questionEn:
          "You shipped a new sw.js but users still see old behavior in their open sessions. Why?",
        optionsAr: [
          "المتصفح لا يكتشف تغير الملف أبدًا",
          "الكاش يحذف نفسه عند كل تحديث",
          "HTTPS يمنع تحديث Service Worker",
          "الإصدار الجديد ينتظر إغلاق كل الصفحات التي يتحكم فيها القديم قبل التفعيل",
        ],
        optionsEn: [
          "The browser never detects file changes",
          "The cache deletes itself on every update",
          "HTTPS blocks Service Worker updates",
          "The new version waits until every page controlled by the old one closes before activating",
        ],
        answer: 3,
        explanationAr:
          "الانتظار مقصود حتى لا تختلط نسختان في جلسة واحدة؛ `skipWaiting` يختصره مع مخاطرة تبديل السلوك تحت مستخدم نشط.",
        explanationEn:
          "The wait is deliberate so two versions never mix in one session; `skipWaiting` shortcuts it at the risk of swapping behavior under an active user.",
      },
      {
        questionAr:
          "أي استراتيجية تناسب خطًا ثابتًا برابط مبصوم بالإصدار مثل font.a1b2.woff2؟",
        questionEn:
          "Which strategy fits a static font at a version-fingerprinted URL like font.a1b2.woff2?",
        optionsAr: [
          "cache-first: لا يتغير بنفس الرابط أبدًا",
          "network-only: لا كاش إطلاقًا",
          "network-first مع مهلة طويلة",
          "حذفه من الكاش عند كل زيارة",
        ],
        optionsEn: [
          "cache-first: it never changes at the same URL",
          "network-only: never cache",
          "network-first with a long timeout",
          "Delete it from cache on every visit",
        ],
        answer: 0,
        explanationAr:
          "البصمة في الرابط تعني أن أي تغيير يأتي برابط جديد، فالنسخة المحفوظة آمنة للأبد وسريعة ودون اتصال.",
        explanationEn:
          "The fingerprint means any change arrives at a new URL, so the stored copy is safe forever, fast, and offline-capable.",
      },
      {
        questionAr:
          "لماذا لا يجوز تخزين رد رصيد الحساب المصادق عليه في كاش Service Worker؟",
        questionEn:
          "Why must an authenticated account-balance response never be stored in the Service Worker cache?",
        optionsAr: [
          "لأن الكاش لا يقبل JSON",
          "لأن الرد أكبر من حد الكاش دائمًا",
          "لأنه قد يُعرض لمستخدم لاحق على الجهاز نفسه، ولأنه بيانات لحظية تصبح خاطئة فورًا",
          "لأن Service Worker لا يعترض طلبات API",
        ],
        optionsEn: [
          "Because the cache cannot hold JSON",
          "Because the response always exceeds cache limits",
          "Because it could be shown to a later user on the same device, and it is real-time data that goes stale instantly",
          "Because a Service Worker cannot intercept API requests",
        ],
        answer: 2,
        explanationAr:
          "البيانات الشخصية مكانها الشبكة فقط (network-only) حماية للخصوصية وصحة المعلومة معًا.",
        explanationEn:
          "Personal data belongs to network-only, protecting both privacy and correctness.",
      },
    ],
  },
];
