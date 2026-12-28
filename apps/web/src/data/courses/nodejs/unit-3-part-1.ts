import type { CourseLesson } from "@/data/course-types";

export const nodejsUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "nodejs-testing-node-test-mocks-coverage",
    titleAr: "الاختبار في Node.js بـ`node:test` والبدائل الاختبارية والتغطية",
    titleEn: "Testing in Node.js with node:test, test doubles, and coverage",
    summaryAr:
      "بناء مجموعة اختبارات وحدة (`Unit Tests`) سريعة وموثوقة في Node.js 22 دون أي مكتبات خارجية باستخدام مشغّل الاختبارات المدمج `node:test` ومكتبة التأكيدات `node:assert/strict`: تنظيم الاختبارات بـ`describe` و`it` و`test`، اختبار الدوال غير المتزامنة والأخطاء المرفوضة، إدارة الإعداد والتنظيف بـ`beforeEach` و`after`، إنشاء بدائل اختبارية (`Test Doubles`) عبر `mock.fn` و`mock.method` و`mock.timers` مع حقن التبعيات (`Dependency Injection`)، وقياس تغطية الشيفرة (`Code Coverage`) بفرض حدود دنيا في خط CI ووضع المراقبة (`Watch Mode`) أثناء التطوير.",
    summaryEn:
      "Building a fast, trustworthy unit-test suite in Node.js 22 with zero external dependencies using the built-in `node:test` runner and `node:assert/strict`: organizing suites with `describe`, `it`, and `test`, testing async functions and rejected promises, managing setup and teardown with `beforeEach` and `after`, creating test doubles with `mock.fn`, `mock.method`, and `mock.timers` alongside dependency injection, and measuring code coverage with enforced CI thresholds and watch mode during development.",
    duration: "125 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/test.html",
    prerequisitesAr: [
      "إتقان دوال `async`/`await` والوعود (`Promise`) ومعالجة الأخطاء في Node.js 22 كما في الوحدة الأولى.",
      "فهم فصل منطق الأعمال عن طبقة HTTP وقاعدة البيانات، بحيث يمكن استدعاء الدوال مباشرة دون خادم.",
      "معرفة أساسية بوحدات ESM (`import`/`export`) وتشغيل ملفات `.mjs` من الطرفية.",
    ],
    prerequisitesEn: [
      "Fluency with `async`/`await`, promises, and error handling in Node.js 22 from Unit 1.",
      "Understanding how to separate business logic from the HTTP and database layers so functions can be called directly.",
      "Basic ESM knowledge (`import`/`export`) and running `.mjs` files from the terminal.",
    ],
    objectivesAr: [
      "كتابة اختبارات وحدة بمشغّل `node:test` المدمج وتنظيمها بـ`describe` و`it` مع تأكيدات `node:assert/strict`.",
      "اختبار الدوال غير المتزامنة وحالات الرفض (`assert.rejects`) والأخطاء المتزامنة (`assert.throws`) دون وعود معلّقة.",
      "استخدام خطافات دورة الحياة (`beforeEach` و`afterEach` و`after`) لبناء حالة نظيفة ومعزولة لكل اختبار.",
      "إنشاء بدائل اختبارية (`Stub` و`Spy` و`Fake`) عبر `t.mock.fn` و`t.mock.method` و`t.mock.timers` وحقن التبعيات.",
      "قياس تغطية الشيفرة بـ`--experimental-test-coverage` وفرض حدود دنيا للأسطر والفروع والدوال تمنع تراجع الجودة.",
    ],
    objectivesEn: [
      "Write unit tests with the built-in `node:test` runner, organized with `describe` and `it`, using `node:assert/strict` assertions.",
      "Test async functions, rejected promises (`assert.rejects`), and synchronous throws (`assert.throws`) without dangling promises.",
      "Use lifecycle hooks (`beforeEach`, `afterEach`, `after`) to give every test clean, isolated state.",
      "Create test doubles (stubs, spies, fakes) with `t.mock.fn`, `t.mock.method`, and `t.mock.timers`, plus dependency injection.",
      "Measure code coverage with `--experimental-test-coverage` and enforce minimum line, branch, and function thresholds.",
    ],
    explanationAr: [
      "في الوحدتين السابقتين بنينا خوادم HTTP وواجهات REST وطبقات بيانات وأمان كاملة، لكن كل تعديل جديد على هذه الشيفرة يحمل سؤالًا مقلقًا: هل كسرتُ شيئًا كان يعمل؟ الاختبارات الآلية هي الإجابة الهندسية عن هذا السؤال؛ فهي تحوّل التحقق اليدوي البطيء والمتقلب إلى شبكة أمان تعمل في ثوانٍ معدودة عند كل تغيير. والخبر الجيد أن Node.js 22 يضم مشغّل اختبارات ناضجًا مدمجًا في الوحدة **`node:test`**، فلا تحتاج إلى تثبيت `Jest` أو `Vitest` أو أي تبعية خارجية لتبدأ: تكتب ملفًا ينتهي بـ`.test.mjs`، وتستورد `describe` و`it`، وتشغّل الأمر `node --test` فيكتشف المشغّل ملفات الاختبار تلقائيًا وينفّذها ويعرض تقريرًا واضحًا بالنجاح والفشل.",
      "يقترن المشغّل بمكتبة التأكيدات **`node:assert/strict`** التي تفرض مقارنة صارمة (`===`) بدل المقارنة المرنة، وتوفر دوال معبّرة مثل `assert.equal` و`assert.deepEqual` و`assert.throws` و`assert.rejects`. والقاعدة الذهبية في اختبار الشيفرة غير المتزامنة هي أن **تُعيد الدالة الاختبارية الوعد أو تستخدم `async`/`await`** حتى يعرف المشغّل متى ينتهي الاختبار فعلًا؛ فالاختبار الذي يطلق وعدًا دون انتظاره قد يُعلن نجاحه قبل أن يفشل التأكيد أصلًا، وهو أخطر أنواع الاختبارات لأنه يمنح ثقة زائفة. وبالمثل، يجب أن يختبر كل اختبار سلوكًا واحدًا واضحًا، وأن يصف اسمه السلوك المتوقع لا تفاصيل التنفيذ، بحيث يقرأ الفشل كجملة مفهومة: «يرفض التسجيل عند تكرار البريد الإلكتروني».",
      "لكن منطق الأعمال الحقيقي نادرًا ما يعمل وحيدًا: فهو يستدعي قاعدة بيانات، ويرسل بريدًا، ويقرأ الساعة، ويولّد أرقامًا عشوائية. هنا تأتي **البدائل الاختبارية (`Test Doubles`)**، وهي كائنات تحل محل التبعيات الحقيقية أثناء الاختبار: فالـ**`Stub`** يعيد قيمًا مُعدّة سلفًا، والـ**`Spy`** يسجل كيفية استدعائه للتحقق منها لاحقًا، والـ**`Fake`** تنفيذ مبسّط يعمل فعليًا مثل مخزن في الذاكرة يحل محل PostgreSQL. يوفر `node:test` أدوات مدمجة لهذا الغرض عبر سياق الاختبار `t.mock`: فالدالة `t.mock.fn()` تنشئ دالة وهمية قابلة للتتبع، و`t.mock.method()` تستبدل منهجًا على كائن قائم وتستعيده تلقائيًا بعد الاختبار، و`t.mock.timers` تجمّد الساعة والمؤقّتات لتختبر منطق انتهاء الصلاحية دون انتظار حقيقي. وشرط نجاح كل ذلك هو **حقن التبعيات (`Dependency Injection`)**: أن تستقبل الدالة تبعياتها كمعاملات بدل إنشائها داخليًا، وهو تصميم يجعل الشيفرة قابلة للاختبار أصلًا.",
      "أخيرًا، تأتي **تغطية الشيفرة (`Code Coverage`)** لتجيب عن سؤال: ما نسبة الأسطر والفروع والدوال التي مرّت بها الاختبارات فعلًا؟ يفعّل العلم `--experimental-test-coverage` قياس التغطية المدمج، ويمكن فرض حدود دنيا عبر `--test-coverage-lines` و`--test-coverage-branches` و`--test-coverage-functions` بحيث يفشل التشغيل إذا هبطت التغطية عنها، وهو ما يجعلها بوابة جودة في CI. لكن احذر فخ الرقم الواحد: تغطية بنسبة 100% لا تعني غياب الأخطاء، لأن اختبارًا يستدعي الدالة دون تأكيدات جادة يرفع النسبة دون أن يتحقق من أي سلوك؛ فالتغطية أداة لاكتشاف المناطق غير المُختبَرة، لا هدفًا بحد ذاته. وأثناء التطوير اليومي، يختصر وضع المراقبة `node --test --watch` دورة التغذية الراجعة بإعادة تشغيل الاختبارات المتأثرة عند كل حفظ.",
    ],
    explanationEn: [
      "In the previous units we built HTTP servers, REST APIs, data layers, and security hardening, but every new change raises an anxious question: did I break something that used to work? Automated tests are the engineering answer: they turn slow, flaky manual verification into a safety net that runs in seconds on every change. The good news is that Node.js 22 ships a mature built-in test runner in the **`node:test`** module, so you need no `Jest`, `Vitest`, or any external dependency to start: write a file ending in `.test.mjs`, import `describe` and `it`, and run `node --test`; the runner discovers test files automatically, executes them, and reports passes and failures clearly.",
      "The runner pairs with **`node:assert/strict`**, which enforces strict equality (`===`) instead of loose comparison and provides expressive helpers such as `assert.equal`, `assert.deepEqual`, `assert.throws`, and `assert.rejects`. The golden rule for async code is that **the test function must return the promise or use `async`/`await`** so the runner knows when the test truly finishes; a test that fires a promise without awaiting it can report success before its assertion even fails, and that false confidence is the most dangerous kind of test. Likewise, each test should verify one clear behavior, and its name should describe the expected behavior rather than implementation details, so a failure reads like a sentence: “rejects registration when the email already exists.”",
      "Real business logic rarely runs alone, though: it queries a database, sends email, reads the clock, and generates random values. That is where **test doubles** come in—objects that stand in for real dependencies during tests. A **stub** returns pre-arranged values, a **spy** records how it was called so you can verify interactions afterwards, and a **fake** is a simplified working implementation, such as an in-memory store replacing PostgreSQL. `node:test` provides built-in tools through the test context `t.mock`: `t.mock.fn()` creates a trackable fake function, `t.mock.method()` replaces a method on an existing object and restores it automatically after the test, and `t.mock.timers` freezes the clock and timers so expiry logic can be tested without real waiting. All of this depends on **dependency injection**: functions receive their dependencies as parameters instead of constructing them internally, which is precisely what makes code testable in the first place.",
      "Finally, **code coverage** answers the question: what share of lines, branches, and functions did the tests actually execute? The `--experimental-test-coverage` flag enables the built-in measurement, and minimum thresholds can be enforced with `--test-coverage-lines`, `--test-coverage-branches`, and `--test-coverage-functions`, failing the run when coverage drops below them—a quality gate for CI. Beware the single-number trap, however: 100% coverage does not mean bug-free code, because a test that calls a function without serious assertions inflates the percentage while verifying no behavior at all. Coverage is a tool for discovering untested areas, not a goal in itself. During daily development, watch mode (`node --test --watch`) shortens the feedback loop by re-running affected tests on every save.",
    ],
    sections: [
      {
        title: {
          ar: "المشغّل المدمج `node:test` والتأكيدات الصارمة والاختبارات غير المتزامنة",
          en: "The built-in `node:test` runner, strict assertions, and async tests",
        },
        paragraphs: {
          ar: [
            "يكتشف الأمر `node --test` ملفات الاختبار تلقائيًا وفق أنماط معروفة: أي ملف ينتهي بـ`.test.js` أو `.test.mjs` أو `.test.cjs`، أو يبدأ بـ`test-`، أو يقع داخل مجلد `test`. وينفّذ المشغّل كل ملف اختبار في عملية فرعية مستقلة افتراضيًا (`Process Isolation`)، فلا تتسرب الحالة العامة أو التعديلات على الكائنات المشتركة من ملف إلى آخر. داخل الملف، تنظّم `describe` الاختبارات في مجموعات منطقية، وتعرّف `it` (وهي اسم بديل لـ`test`) كل حالة على حدة، بينما تدير خطافات `beforeEach` و`afterEach` و`after` الإعداد والتنظيف حول كل اختبار أو المجموعة كاملة.",
            'أما ملفات TypeScript بصيغة `*.test.ts` فتحتاج انتباهًا خاصًا: فإصدارات Node.js 22 الحديثة تدعم تجريد الأنواع (`Type Stripping`) لتشغيل ملفات `.ts` مباشرة، لكن هذا الدعم يقتصر على الصياغات القابلة للمحو (`Erasable Syntax`) ولا يشمل `enum` أو خصائص المعاملات في المنشئ (`Parameter Properties`) دون علم إضافي للتحويل. لذلك تبقى الممارسة الأسلم في هذا الدرس هي كتابة الأمثلة بصيغة `.mjs` خالصة تعمل على أي إصدار 22، أو تجميع TypeScript أولًا ثم تشغيل الاختبارات على الناتج. وفي كل الأحوال، استخدم دائمًا `node:assert/strict` لا `node:assert`، لأن النسخة الصارمة تمنع نجاح مقارنات مضللة مثل مساواة `1` بـ`"1"`.',
          ],
          en: [
            "Running `node --test` discovers test files automatically using known patterns: any file ending in `.test.js`, `.test.mjs`, or `.test.cjs`, starting with `test-`, or located inside a `test` directory. By default the runner executes each test file in its own child process (**process isolation**), so global state or mutations of shared objects cannot leak from one file into another. Inside a file, `describe` groups tests logically, `it` (an alias of `test`) defines each case, and the `beforeEach`, `afterEach`, and `after` hooks manage setup and teardown around each test or the whole suite.",
            'TypeScript files named `*.test.ts` need extra care: recent Node.js 22 releases support **type stripping** to run `.ts` files directly, but only for erasable syntax—it does not cover `enum` or constructor parameter properties without an additional transform flag. The safest practice in this lesson is therefore plain `.mjs` examples that run on any 22 release, or compiling TypeScript first and testing the output. Either way, always import `node:assert/strict` rather than `node:assert`, because the strict variant prevents misleading passes such as `1` equaling `"1"`.',
          ],
        },
        code: {
          language: "javascript",
          snippet: `// pricing.test.mjs — run with: node --test
import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";

// Pure business logic under test (normally imported from ./pricing.mjs)
function applyDiscount(priceCents, percent) {
  if (!Number.isInteger(priceCents) || priceCents < 0) {
    throw new TypeError("priceCents must be a non-negative integer");
  }
  if (percent < 0 || percent > 90) {
    throw new RangeError("percent must be between 0 and 90");
  }
  return Math.round(priceCents * (1 - percent / 100));
}

async function fetchCoupon(code, lookup) {
  const coupon = await lookup(code);
  if (!coupon) throw new Error(\`Unknown coupon: \${code}\`);
  return coupon;
}

describe("applyDiscount", () => {
  let basePrice;
  beforeEach(() => {
    basePrice = 10_000; // fresh state before every test
  });

  it("applies a percentage discount and rounds to whole cents", () => {
    assert.equal(applyDiscount(basePrice, 25), 7_500);
    assert.equal(applyDiscount(999, 10), 899);
  });

  it("returns the original price for a 0% discount", () => {
    assert.equal(applyDiscount(basePrice, 0), basePrice);
  });

  it("throws on invalid input instead of returning NaN", () => {
    assert.throws(() => applyDiscount(-5, 10), TypeError);
    assert.throws(() => applyDiscount(1_000, 95), /between 0 and 90/);
  });
});

describe("fetchCoupon", () => {
  it("resolves with the coupon returned by the lookup", async () => {
    const coupon = await fetchCoupon("WELCOME10", async () => ({ percent: 10 }));
    assert.deepEqual(coupon, { percent: 10 });
  });

  it("rejects when the coupon code is unknown", async () => {
    await assert.rejects(
      () => fetchCoupon("NOPE", async () => null),
      /Unknown coupon: NOPE/,
    );
  });
});`,
          explanation: {
            ar: "يجمع المثال بين `describe` للتنظيم و`beforeEach` لحالة نظيفة و`assert.throws` للأخطاء المتزامنة و`assert.rejects` للوعود المرفوضة، مع `await` صريح حتى لا ينتهي الاختبار قبل اكتمال التأكيد. لاحظ أن `fetchCoupon` تستقبل دالة البحث كمعامل (حقن تبعية) فلا تحتاج قاعدة بيانات حقيقية.",
            en: "The example combines `describe` for organization, `beforeEach` for clean state, `assert.throws` for synchronous errors, and `assert.rejects` for rejected promises, with explicit `await` so no test ends before its assertion completes. Note that `fetchCoupon` receives its lookup as a parameter (dependency injection), so no real database is needed.",
          },
          expectedOutput: `▶ applyDiscount
  ✔ applies a percentage discount and rounds to whole cents
  ✔ returns the original price for a 0% discount
  ✔ throws on invalid input instead of returning NaN
▶ fetchCoupon
  ✔ resolves with the coupon returned by the lookup
  ✔ rejects when the coupon code is unknown
ℹ tests 5
ℹ pass 5
ℹ fail 0`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الاختبار غير المتزامن دون `await` ينجح كذبًا",
            en: "Warning: an async test without `await` passes dishonestly",
          },
          body: {
            ar: 'إذا كتبت `it("...", () => { assert.rejects(...) })` دون `return` أو `await`، سينتهي الاختبار فورًا بنجاح قبل أن يُحسم الوعد، ولن يظهر الفشل أبدًا. اجعل كل اختبار غير متزامن دالة `async` وانتظر كل وعد وتأكيد داخله.',
            en: 'Writing `it("...", () => { assert.rejects(...) })` without `return` or `await` ends the test immediately with a pass before the promise settles, and the failure never surfaces. Make every async test an `async` function and await every promise and assertion inside it.',
          },
        },
      },
      {
        title: {
          ar: "البدائل الاختبارية: `Stub` و`Spy` و`Fake` مع `t.mock` وحقن التبعيات",
          en: "Test doubles: stubs, spies, and fakes with `t.mock` and dependency injection",
        },
        paragraphs: {
          ar: [
            "التمييز بين أنواع البدائل ليس ترفًا مصطلحيًا، بل يحدد ما تتحقق منه فعلًا: الـ**`Stub`** يتحكم في **المدخلات** التي تتلقاها الشيفرة (ماذا يعيد البحث في قاعدة البيانات؟)، والـ**`Spy`** يتحقق من **المخرجات الجانبية** (هل أُرسل البريد فعلًا؟ وبأي عنوان؟)، والـ**`Fake`** يستبدل تبعية كاملة بتنفيذ مبسّط له حالة حقيقية (مخزن `Map` في الذاكرة بدل PostgreSQL). والقاعدة العملية: فضّل التحقق من النتيجة المرئية (القيمة المعادة أو الحالة النهائية) على التحقق من الاستدعاءات الداخلية، لأن الاختبارات المرتبطة بتفاصيل التنفيذ تنكسر عند كل إعادة هيكلة حتى لو بقي السلوك صحيحًا.",
            'يوفر سياق الاختبار `t` أدوات البدائل المدمجة: فالدالة `t.mock.fn(implementation)` تنشئ دالة وهمية تسجل كل استدعاء في `mock.calls` مع وسائطه، وتعيد ما تحدده دالة التنفيذ؛ و`t.mock.method(object, "name", implementation)` تستبدل منهجًا موجودًا على كائن حقيقي ثم **تستعيده تلقائيًا** عند انتهاء الاختبار، فلا تحتاج تنظيفًا يدويًا؛ و`t.mock.timers.enable({ apis: ["setTimeout", "Date"] })` تجمّد المؤقّتات والساعة بحيث يقدّم `t.mock.timers.tick(ms)` الزمن افتراضيًا. لكن هذه الأدوات لا تنفع إذا كانت الشيفرة تنشئ تبعياتها داخليًا (`new Database()` داخل الدالة)؛ لذلك صمّم الدوال لتستقبل تبعياتها من الخارج، وهو مبدأ يجعل الشيفرة الإنتاجية أنظف والاختبارات ممكنة أصلًا.',
          ],
          en: [
            "Distinguishing double types is not terminological pedantry—it determines what you actually verify. A **stub** controls the **inputs** your code receives (what does the database lookup return?), a **spy** verifies **side effects** (was the email really sent, and to which address?), and a **fake** replaces a whole dependency with a simplified stateful implementation (a `Map` in memory instead of PostgreSQL). The practical rule: prefer asserting on visible outcomes (return values or final state) over asserting on internal calls, because tests coupled to implementation details break on every refactor even when behavior stays correct.",
            'The test context `t` provides the built-in double tools: `t.mock.fn(implementation)` creates a fake function that records every call with its arguments in `mock.calls` and returns whatever the implementation defines; `t.mock.method(object, "name", implementation)` replaces a method on a real object and **restores it automatically** when the test ends, so no manual cleanup is needed; and `t.mock.timers.enable({ apis: ["setTimeout", "Date"] })` freezes timers and the clock so `t.mock.timers.tick(ms)` advances time virtually. None of this helps if the code constructs its own dependencies internally (`new Database()` inside the function), so design functions to receive dependencies from outside—a principle that makes production code cleaner and tests possible at all.',
          ],
        },
        code: {
          language: "javascript",
          snippet: `// registration.test.mjs — run with: node --test
import { describe, it } from "node:test";
import assert from "node:assert/strict";

// Dependencies arrive as parameters: the function is testable by design.
async function registerUser(email, { users, mailer }) {
  const existing = await users.findByEmail(email);
  if (existing) throw new Error("Email already registered");
  const user = await users.insert({ email, createdAt: new Date() });
  await mailer.sendWelcome(email);
  return user;
}

describe("registerUser", () => {
  it("inserts the user and sends exactly one welcome email", async (t) => {
    // Fake: a working in-memory replacement for the users repository
    const store = new Map();
    const users = {
      findByEmail: async (email) => store.get(email) ?? null,
      insert: async (record) => {
        store.set(record.email, record);
        return record;
      },
    };
    // Spy: records calls while doing nothing real
    const sendWelcome = t.mock.fn(async () => {});

    const user = await registerUser("sara@example.com", {
      users,
      mailer: { sendWelcome },
    });

    assert.equal(user.email, "sara@example.com");
    assert.equal(store.size, 1);
    assert.equal(sendWelcome.mock.callCount(), 1);
    assert.deepEqual(sendWelcome.mock.calls[0].arguments, ["sara@example.com"]);
  });

  it("rejects duplicates and never sends an email", async (t) => {
    // Stub: pre-arranged answer, no state at all
    const users = {
      findByEmail: async () => ({ email: "sara@example.com" }),
      insert: t.mock.fn(async () => {
        throw new Error("insert must not be called");
      }),
    };
    const sendWelcome = t.mock.fn(async () => {});

    await assert.rejects(
      () => registerUser("sara@example.com", { users, mailer: { sendWelcome } }),
      /already registered/,
    );
    assert.equal(sendWelcome.mock.callCount(), 0);
    assert.equal(users.insert.mock.callCount(), 0);
  });

  it("expires a verification code after 10 minutes of virtual time", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout", "Date"] });
    let expired = false;
    setTimeout(() => {
      expired = true;
    }, 10 * 60 * 1000);

    t.mock.timers.tick(9 * 60 * 1000);
    assert.equal(expired, false);
    t.mock.timers.tick(60 * 1000);
    assert.equal(expired, true);
    // Timers are restored automatically when the test finishes.
  });
});`,
          explanation: {
            ar: "يُظهر المثال الأنواع الثلاثة في سياق واحد: `Fake` بمخزن `Map` له حالة حقيقية، و`Spy` عبر `t.mock.fn` يتحقق من عدد الاستدعاءات ووسائطها، و`Stub` يعيد إجابة مُعدّة سلفًا، إضافة إلى تجميد الزمن بـ`t.mock.timers` لاختبار انتهاء الصلاحية دون انتظار عشر دقائق حقيقية.",
            en: "The example shows all three double types in one context: a stateful `Map`-backed fake, a `t.mock.fn` spy verifying call count and arguments, a stub returning a pre-arranged answer, plus frozen time via `t.mock.timers` to test expiry without waiting ten real minutes.",
          },
          expectedOutput: `▶ registerUser
  ✔ inserts the user and sends exactly one welcome email
  ✔ rejects duplicates and never sends an email
  ✔ expires a verification code after 10 minutes of virtual time
ℹ tests 3
ℹ pass 3
ℹ fail 0`,
        },
        table: {
          title: {
            ar: "أنواع البدائل الاختبارية ومتى تستخدم كلًا منها",
            en: "Test-double types and when to use each",
          },
          headers: {
            ar: ["النوع", "ما يفعله", "مثال في Node.js", "متى تفضّله"],
            en: [
              "Type",
              "What it does",
              "Node.js example",
              "When to prefer it",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`Stub`",
                "يعيد قيمًا مُعدّة سلفًا للتحكم في مدخلات الشيفرة",
                "`findByEmail: async () => null`",
                "عند اختبار مسار واحد محدد (نجاح أو فشل) دون حالة",
              ],
              cellsEn: [
                "`Stub`",
                "Returns pre-arranged values to control code inputs",
                "`findByEmail: async () => null`",
                "Testing one specific path (success or failure) with no state",
              ],
            },
            {
              cellsAr: [
                "`Spy`",
                "يسجل الاستدعاءات ووسائطها للتحقق من الآثار الجانبية",
                "`t.mock.fn()` ثم فحص `mock.calls`",
                "عندما يكون الأثر الجانبي هو السلوك المطلوب (إرسال بريد، تسجيل حدث)",
              ],
              cellsEn: [
                "`Spy`",
                "Records calls and arguments to verify side effects",
                "`t.mock.fn()`, then inspect `mock.calls`",
                "When the side effect is the behavior (sending mail, emitting an event)",
              ],
            },
            {
              cellsAr: [
                "`Fake`",
                "تنفيذ مبسّط يعمل فعليًا وله حالة داخلية",
                "مخزن `Map` يحل محل مستودع PostgreSQL",
                "عند اختبار تسلسلات عمليات (إدراج ثم قراءة ثم حذف)",
              ],
              cellsEn: [
                "`Fake`",
                "A simplified working implementation with real state",
                "A `Map` store replacing the PostgreSQL repository",
                "Testing operation sequences (insert, then read, then delete)",
              ],
            },
            {
              cellsAr: [
                "`Mock` صارم",
                "يفرض توقعات مسبقة على الاستدعاءات ويفشل عند مخالفتها",
                '`t.mock.method(obj, "save")` مع فحص الاستدعاءات',
                "نادرًا؛ فقط لبروتوكولات صارمة، لأنه يربط الاختبار بالتنفيذ",
              ],
              cellsEn: [
                "Strict `Mock`",
                "Sets up-front expectations on calls and fails when violated",
                '`t.mock.method(obj, "save")` plus call assertions',
                "Rarely; only for strict protocols, since it couples tests to implementation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التغطية ووضع المراقبة وعزل الاختبارات وبوابات الجودة",
          en: "Coverage, watch mode, test isolation, and quality gates",
        },
        paragraphs: {
          ar: [
            "يفعّل الأمر `node --experimental-test-coverage --test` قياس التغطية المدمج في Node.js 22، فيعرض بعد انتهاء الاختبارات جدولًا بنسبة الأسطر والفروع والدوال المغطاة لكل ملف، مع أرقام الأسطر غير المغطاة تحديدًا. هذه القائمة الأخيرة هي القيمة الحقيقية: فهي تشير إلى مسارات خطأ لم تُختبر قط، مثل فرع رفض الدفع أو معالج انتهاء المهلة. ولتحويل القياس إلى بوابة جودة، أضف حدودًا دنيا مثل `--test-coverage-lines=85 --test-coverage-branches=75 --test-coverage-functions=85`؛ عندها يخرج المشغّل برمز فشل إذا هبطت أي نسبة عن حدها، فيرفض خط CI دمج التغيير. اختر حدودًا واقعية تبدأ من مستواك الحالي وترتفع تدريجيًا، فحدٌّ مستحيل يدفع الفريق لكتابة اختبارات شكلية بلا تأكيدات.",
            "أما عزل الاختبارات فهو شرط موثوقيتها: يجب أن ينجح كل اختبار وحيدًا وبأي ترتيب وبالتوازي مع غيره. عمليًا يعني ذلك ألا تتشارك الاختبارات حالة قابلة للتعديل (متغيرات عامة، ملفات مؤقتة بالاسم نفسه، سجلات قاعدة بيانات ثابتة)، وأن يبني كل اختبار بياناته الخاصة في `beforeEach` وينظّفها في `afterEach` أو `after`. ويساعدك المشغّل هنا بعزل كل ملف في عملية مستقلة افتراضيًا وبإمكانية تحديد التزامن عبر `--test-concurrency` عند الحاجة. وأثناء التطوير، شغّل `node --test --watch` ليعيد المشغّل تنفيذ الاختبارات المتأثرة تلقائيًا عند كل حفظ، فتحصل على تغذية راجعة فورية دون إعادة التشغيل يدويًا.",
          ],
          en: [
            "Running `node --experimental-test-coverage --test` enables Node.js 22's built-in coverage measurement, printing a per-file table of line, branch, and function percentages together with the exact uncovered line numbers. That last list is the real value: it points at error paths never exercised, such as a payment-declined branch or a timeout handler. To turn measurement into a quality gate, add minimum thresholds such as `--test-coverage-lines=85 --test-coverage-branches=75 --test-coverage-functions=85`; the runner then exits with a failure code if any percentage drops below its floor, and CI rejects the change. Pick realistic thresholds that start at your current level and ratchet upward—an impossible bar pushes teams toward hollow tests without assertions.",
            "Test isolation is the precondition for trustworthiness: every test must pass alone, in any order, and in parallel with the others. In practice that means tests must not share mutable state (global variables, same-named temp files, fixed database rows), and each test should build its own data in `beforeEach` and clean up in `afterEach` or `after`. The runner helps by isolating each file in its own process by default and letting you cap parallelism with `--test-concurrency` when needed. During development, run `node --test --watch` so the runner re-executes affected tests automatically on every save, giving instant feedback without manual restarts.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// package.json — test scripts for a Node.js 22 service
// {
//   "type": "module",
//   "scripts": {
//     "test": "node --test",
//     "test:watch": "node --test --watch",
//     "test:coverage": "node --experimental-test-coverage --test-coverage-lines=85 --test-coverage-branches=75 --test-coverage-functions=85 --test"
//   }
// }

// quota.mjs — logic whose branches coverage will audit
export function checkQuota(used, limit) {
  if (limit <= 0) return { allowed: false, reason: "no-plan" };
  if (used >= limit) return { allowed: false, reason: "exhausted" };
  if (used >= limit * 0.8) return { allowed: true, reason: "near-limit" };
  return { allowed: true, reason: "ok" };
}

// quota.test.mjs — one test per branch, including the error paths
import { describe, it } from "node:test";
import assert from "node:assert/strict";
// (separate test file) import { checkQuota } from "./quota.mjs";

describe("checkQuota", () => {
  it("denies access when the plan has no quota", () => {
    assert.deepEqual(checkQuota(0, 0), { allowed: false, reason: "no-plan" });
  });

  it("denies access once the quota is exhausted", () => {
    assert.deepEqual(checkQuota(100, 100), { allowed: false, reason: "exhausted" });
  });

  it("warns when usage crosses 80% of the limit", () => {
    assert.deepEqual(checkQuota(85, 100), { allowed: true, reason: "near-limit" });
  });

  it("allows normal usage well below the limit", () => {
    assert.deepEqual(checkQuota(10, 100), { allowed: true, reason: "ok" });
  });
});`,
          explanation: {
            ar: "تربط نصوص `package.json` بين التشغيل اليومي ووضع المراقبة وبوابة التغطية بحدود دنيا صريحة، بينما يغطي كل اختبار فرعًا واحدًا من فروع `checkQuota` بما فيها مسارات الرفض، فتصل تغطية الفروع إلى نسبة كاملة بتأكيدات حقيقية لا باستدعاءات شكلية.",
            en: "The `package.json` scripts wire together daily runs, watch mode, and a coverage gate with explicit minimums, while each test covers exactly one branch of `checkQuota` including the denial paths—reaching full branch coverage through real assertions rather than hollow calls.",
          },
          expectedOutput: `ℹ tests 4
ℹ pass 4
ℹ fail 0
ℹ start of coverage report
ℹ file      | line % | branch % | funcs % | uncovered lines
ℹ quota.mjs | 100.00 |   100.00 |  100.00 |
ℹ end of coverage report`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: التغطية خريطة للمناطق المجهولة لا شهادة جودة",
            en: "Tip: coverage is a map of unknown territory, not a quality certificate",
          },
          body: {
            ar: "استخدم تقرير الأسطر غير المغطاة لاكتشاف مسارات الخطأ المنسية، وركّز اختباراتك على المنطق الحرج (الأموال والصلاحيات والتحقق من المدخلات) بدل مطاردة نسبة مئوية موحدة عبر المشروع كله.",
            en: "Use the uncovered-lines report to find forgotten error paths, and concentrate tests on critical logic (money, permissions, input validation) instead of chasing one uniform percentage across the whole project.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختبارات تتشارك حالة قابلة للتعديل فتنجح بترتيب وتفشل بآخر",
          en: "Tests sharing mutable state pass in one order and fail in another",
        },
        body: {
          ar: "إذا عدّل اختبارٌ كائنًا عامًا أو سجلًا مشتركًا واعتمد اختبار آخر على قيمته الأصلية، صارت النتيجة رهينة ترتيب التنفيذ والتزامن. ابنِ بيانات كل اختبار داخل `beforeEach` أو داخل الاختبار نفسه، ولا تعتمد على آثار اختبار سابق.",
          en: "If one test mutates a global object or shared record and another depends on its original value, results become hostage to execution order and parallelism. Build each test's data inside `beforeEach` or the test itself, and never rely on a previous test's side effects.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الإفراط في البدائل يختبر الوهم لا الشيفرة الحقيقية",
          en: "Over-mocking tests the illusion instead of the real code",
        },
        body: {
          ar: "حين تستبدل كل تبعية ببديل، قد تنجح الاختبارات كلها بينما ينهار التكامل الحقيقي لأن البدائل لا تطابق سلوك المكونات الفعلية. اختبر المنطق الخالص ببدائل خفيفة، واترك التحقق من التكامل الحقيقي لاختبارات التكامل في الدرس التالي.",
          en: "When every dependency is replaced by a double, all tests can pass while real integration collapses because the doubles do not match actual component behavior. Test pure logic with light doubles and leave real integration verification to the integration tests in the next lesson.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تسريب أسرار أو بيانات حقيقية داخل ملفات الاختبار",
          en: "Leaking secrets or real data inside test files",
        },
        body: {
          ar: "لا تضع مفاتيح API حقيقية أو بيانات مستخدمين فعلية في الاختبارات أو لقطاتها؛ فهي تُحفظ في Git وتُنسخ إلى CI. استخدم قيمًا وهمية واضحة مثل `sara@example.com` ومتغيرات بيئة مخصصة للاختبار منفصلة تمامًا عن الإنتاج.",
          en: "Never place real API keys or actual user data in tests or their fixtures; they are committed to Git and copied into CI. Use clearly fake values such as `sara@example.com` and test-only environment variables fully separate from production.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اختبار دالة تحقق من كلمة المرور بكل فروعها",
          en: "Test a password-validation function across all its branches",
        },
        prompt: {
          ar: "اكتب دالة `validatePassword(password)` تعيد `{ valid, errors }` وتتحقق من الطول الأدنى 10 محارف ووجود رقم وحرف كبير، ثم اكتب مجموعة اختبارات بـ`node:test` تغطي كل فرع بما فيه المدخلات غير النصية.",
          en: "Write `validatePassword(password)` returning `{ valid, errors }`, checking a minimum length of 10 plus at least one digit and one uppercase letter, then write a `node:test` suite covering every branch including non-string input.",
        },
        requirements: {
          ar: [
            "إرجاع مصفوفة `errors` بأسماء قواعد ثابتة مثل `too-short` و`no-digit` و`no-uppercase`.",
            "رمي `TypeError` عند تمرير قيمة ليست نصًا، واختبار ذلك بـ`assert.throws`.",
            "اختبار مستقل لكل قاعدة، واختبار لكلمة مرور صحيحة تعيد `valid: true` ومصفوفة فارغة.",
          ],
          en: [
            "Return an `errors` array with stable rule names such as `too-short`, `no-digit`, and `no-uppercase`.",
            "Throw `TypeError` for non-string input and verify it with `assert.throws`.",
            "One independent test per rule, plus a valid password returning `valid: true` and an empty array.",
          ],
        },
        hint: {
          ar: "اجمع الأخطاء في مصفوفة بدل الإرجاع المبكر، حتى يستطيع الاختبار التحقق من اجتماع أكثر من خطأ في كلمة مرور واحدة قصيرة بلا رقم.",
          en: "Collect errors into an array instead of returning early, so a test can verify multiple failures combining in one short, digit-less password.",
        },
        solution: {
          language: "javascript",
          code: `// password.mjs
export function validatePassword(password) {
  if (typeof password !== "string") {
    throw new TypeError("password must be a string");
  }
  const errors = [];
  if (password.length < 10) errors.push("too-short");
  if (!/[0-9]/.test(password)) errors.push("no-digit");
  if (!/[A-Z]/.test(password)) errors.push("no-uppercase");
  return { valid: errors.length === 0, errors };
}

// password.test.mjs — run with: node --test
import { describe, it } from "node:test";
import assert from "node:assert/strict";
// (separate test file) import { validatePassword } from "./password.mjs";

describe("validatePassword", () => {
  it("accepts a strong password", () => {
    assert.deepEqual(validatePassword("Sanad2026!x"), {
      valid: true,
      errors: [],
    });
  });

  it("reports every broken rule at once", () => {
    const result = validatePassword("abc");
    assert.equal(result.valid, false);
    assert.deepEqual(result.errors, ["too-short", "no-digit", "no-uppercase"]);
  });

  it("flags a long password that lacks a digit", () => {
    assert.deepEqual(validatePassword("LongPassword!").errors, ["no-digit"]);
  });

  it("throws TypeError for non-string input", () => {
    assert.throws(() => validatePassword(12345678901), TypeError);
    assert.throws(() => validatePassword(undefined), TypeError);
  });
});`,
          explanation: {
            ar: "تجمع الدالة كل الأخطاء بدل التوقف عند أولها، وتغطي الاختبارات النجاح الكامل واجتماع الأخطاء وكل قاعدة منفردة ومسار رمي الاستثناء، فتصل تغطية الفروع إلى حدها الأقصى بتأكيدات دقيقة على القيم المعادة.",
            en: "The function collects all errors instead of stopping at the first, and the tests cover full success, combined failures, an individual rule, and the throw path—maximizing branch coverage with precise assertions on returned values.",
          },
        },
      },
      {
        title: {
          ar: "بديل `Spy` للتحقق من إعادة المحاولة مع تراجع زمني",
          en: "Spy on retry behavior with backoff using virtual timers",
        },
        prompt: {
          ar: "اكتب دالة `fetchWithRetry(fn, { retries, delayMs })` تعيد محاولة استدعاء `fn` عند الفشل حتى عدد محدد، واختبرها بـ`t.mock.fn` و`t.mock.timers` دون أي انتظار حقيقي.",
          en: "Write `fetchWithRetry(fn, { retries, delayMs })` that retries calling `fn` on failure up to a fixed count, and test it with `t.mock.fn` and `t.mock.timers` without any real waiting.",
        },
        requirements: {
          ar: [
            "إرجاع نتيجة أول محاولة ناجحة فورًا دون استدعاءات إضافية.",
            "رمي آخر خطأ بعد استنفاد المحاولات، مع التحقق من عدد الاستدعاءات الكلي عبر `mock.callCount()`.",
            "استخدام `t.mock.timers` لتقديم زمن التأخير افتراضيًا بدل انتظار حقيقي في الاختبار.",
          ],
          en: [
            "Return the first successful attempt's result immediately with no extra calls.",
            "Throw the last error after exhausting retries, verifying total call count via `mock.callCount()`.",
            "Use `t.mock.timers` to advance the delay virtually instead of real waiting in the test.",
          ],
        },
        hint: {
          ar: "بعد بدء الوعد، قدّم المؤقّتات بـ`tick` داخل حلقة صغيرة مع `await Promise.resolve()` بين الخطوات حتى تستقر سلسلة الوعود، أو اجعل `delayMs` صفرًا في اختبار الاستنفاد وركّز المؤقّتات على اختبار التأخير نفسه.",
          en: "After starting the promise, advance timers with `tick` in a small loop with `await Promise.resolve()` between steps so the promise chain settles, or use `delayMs: 0` for the exhaustion test and reserve timers for the delay test itself.",
        },
        solution: {
          language: "javascript",
          code: `// retry.mjs
import { setTimeout as delay } from "node:timers/promises";

export async function fetchWithRetry(fn, { retries = 3, delayMs = 100 } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastError = err;
      if (attempt < retries) await delay(delayMs);
    }
  }
  throw lastError;
}

// retry.test.mjs — run with: node --test
import { describe, it } from "node:test";
import assert from "node:assert/strict";
// (separate test file) import { fetchWithRetry } from "./retry.mjs";

describe("fetchWithRetry", () => {
  it("returns immediately when the first attempt succeeds", async (t) => {
    const fn = t.mock.fn(async () => "ok");
    assert.equal(await fetchWithRetry(fn, { retries: 3, delayMs: 0 }), "ok");
    assert.equal(fn.mock.callCount(), 1);
  });

  it("succeeds after transient failures", async (t) => {
    let calls = 0;
    const fn = t.mock.fn(async () => {
      calls += 1;
      if (calls < 3) throw new Error("transient");
      return "recovered";
    });
    const result = await fetchWithRetry(fn, { retries: 3, delayMs: 0 });
    assert.equal(result, "recovered");
    assert.equal(fn.mock.callCount(), 3);
  });

  it("throws the last error after exhausting retries", async (t) => {
    const fn = t.mock.fn(async () => {
      throw new Error("permanent failure");
    });
    await assert.rejects(
      () => fetchWithRetry(fn, { retries: 2, delayMs: 0 }),
      /permanent failure/,
    );
    assert.equal(fn.mock.callCount(), 3); // 1 initial + 2 retries
  });
});`,
          explanation: {
            ar: "تتحقق الاختبارات من النجاح الفوري والتعافي بعد فشل عابر واستنفاد المحاولات، مع عدّ الاستدعاءات بدقة عبر `mock.callCount()` واستخدام تأخير صفري حتى تبقى المجموعة سريعة وحتمية.",
            en: "The tests verify immediate success, recovery after transient failures, and retry exhaustion, counting calls precisely with `mock.callCount()` and using zero delay so the suite stays fast and deterministic.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشغّل `node:test` المدمج مع `node:assert/strict` يكفي لبناء مجموعة اختبارات وحدة احترافية دون أي تبعيات خارجية.",
      "كل اختبار غير متزامن يجب أن ينتظر وعوده بـ`await`، وإلا نجح كذبًا قبل أن يفشل تأكيده.",
      "ميّز بين `Stub` للمدخلات و`Spy` للآثار الجانبية و`Fake` للتنفيذ المبسّط ذي الحالة، وفضّل التحقق من النتائج المرئية.",
      "حقن التبعيات هو شرط قابلية الاختبار: الدالة التي تنشئ تبعياتها داخليًا لا يمكن عزلها ببدائل.",
      "استخدم التغطية بحدود دنيا كبوابة جودة لاكتشاف مسارات الخطأ المنسية، لا كمطاردة لرقم مئوي شكلي.",
    ],
    takeawaysEn: [
      "The built-in `node:test` runner with `node:assert/strict` is enough for a professional unit-test suite with zero external dependencies.",
      "Every async test must `await` its promises, or it passes dishonestly before its assertion can fail.",
      "Distinguish stubs for inputs, spies for side effects, and fakes for stateful simplified implementations, preferring assertions on visible outcomes.",
      "Dependency injection is the precondition for testability: a function that constructs its own dependencies cannot be isolated with doubles.",
      "Use coverage thresholds as a quality gate to discover forgotten error paths, not as a chase for a cosmetic percentage.",
    ],
    glossary: [
      {
        term: "Unit Test",
        definition: {
          ar: "اختبار آلي يتحقق من سلوك وحدة صغيرة معزولة (دالة أو صنف) مع استبدال تبعياتها الخارجية ببدائل اختبارية.",
          en: "An automated test verifying one small isolated unit (a function or class) with its external dependencies replaced by test doubles.",
        },
      },
      {
        term: "Test Double",
        definition: {
          ar: "اسم جامع لأي كائن يحل محل تبعية حقيقية أثناء الاختبار، ويشمل `Stub` و`Spy` و`Fake` و`Mock`.",
          en: "An umbrella term for any object standing in for a real dependency during tests, covering stubs, spies, fakes, and mocks.",
        },
      },
      {
        term: "Dependency Injection",
        definition: {
          ar: "تصميم تستقبل فيه الدالة تبعياتها كمعاملات من الخارج بدل إنشائها داخليًا، مما يتيح استبدالها ببدائل في الاختبارات.",
          en: "A design where a function receives its dependencies as parameters from outside instead of constructing them, enabling substitution in tests.",
        },
      },
      {
        term: "Code Coverage",
        definition: {
          ar: "قياس لنسبة الأسطر والفروع والدوال التي نفّذتها الاختبارات فعلًا، يُستخدم لاكتشاف المناطق غير المُختبَرة لا لإثبات غياب الأخطاء.",
          en: "A measurement of the share of lines, branches, and functions tests actually executed, used to find untested areas rather than prove correctness.",
        },
      },
      {
        term: "Process Isolation",
        definition: {
          ar: "تنفيذ كل ملف اختبار في عملية فرعية مستقلة افتراضيًا في `node:test`، فلا تتسرب الحالة العامة بين الملفات.",
          en: "Running each test file in its own child process by default in `node:test`, preventing global state from leaking between files.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// complete-testing-demo.mjs (Node.js 22 LTS ESM)
// A self-contained tour: pure logic + doubles + frozen timers, no test runner needed.
import assert from "node:assert/strict";

// --- Logic under test: dependencies injected, never constructed inside ---
async function enrollStudent(studentId, courseId, { enrollments, mailer, now }) {
  const existing = await enrollments.find(studentId, courseId);
  if (existing) throw new Error("Already enrolled");
  const record = { studentId, courseId, enrolledAt: now().toISOString() };
  await enrollments.insert(record);
  await mailer.sendConfirmation(studentId, courseId);
  return record;
}

function discountForPlan(plan, priceCents) {
  const rates = { free: 0, pro: 20, team: 35 };
  if (!(plan in rates)) throw new RangeError(\`Unknown plan: \${plan}\`);
  return Math.round(priceCents * (1 - rates[plan] / 100));
}

// --- Fake repository with real state ---
const store = new Map();
const enrollments = {
  find: async (s, c) => store.get(\`\${s}:\${c}\`) ?? null,
  insert: async (record) => {
    store.set(\`\${record.studentId}:\${record.courseId}\`, record);
    return record;
  },
};

// --- Spy mailer recording its calls ---
const sentMail = [];
const mailer = {
  sendConfirmation: async (studentId, courseId) => {
    sentMail.push({ studentId, courseId });
  },
};

// --- Frozen clock: deterministic timestamps ---
const fixedNow = () => new Date("2026-12-26T10:00:00.000Z");

const record = await enrollStudent("u_42", "nodejs-101", {
  enrollments,
  mailer,
  now: fixedNow,
});
assert.equal(record.enrolledAt, "2026-12-26T10:00:00.000Z");
assert.deepEqual(sentMail, [{ studentId: "u_42", courseId: "nodejs-101" }]);
console.log("Enrolled:", record);
console.log("Confirmation emails sent:", sentMail.length);

await assert.rejects(
  () => enrollStudent("u_42", "nodejs-101", { enrollments, mailer, now: fixedNow }),
  /Already enrolled/,
);
assert.equal(sentMail.length, 1, "duplicate enrollment must not send mail");
console.log("Duplicate enrollment correctly rejected, no extra email.");

assert.equal(discountForPlan("pro", 10_000), 8_000);
assert.equal(discountForPlan("team", 10_000), 6_500);
assert.throws(() => discountForPlan("enterprise", 10_000), RangeError);
console.log("Plan discounts verified: pro=8000, team=6500 (cents).");
console.log("All demo assertions passed.");`,
    quiz: [
      {
        questionAr:
          "ما الخطر الأكبر في كتابة اختبار غير متزامن دون `await` أو `return` للوعد؟",
        questionEn:
          "What is the biggest danger of writing an async test without `await` or returning the promise?",
        optionsAr: [
          "يصبح الاختبار أبطأ من اللازم فيبطئ مجموعة الاختبارات كلها.",
          "ينتهي الاختبار بنجاح قبل حسم الوعد، فلا يظهر فشل التأكيد أبدًا وتمنح النتيجة ثقة زائفة.",
          "يرفض مشغّل `node:test` تشغيل الملف بالكامل ويعرض خطأ صياغة.",
          "تتحول التأكيدات الصارمة تلقائيًا إلى تأكيدات مرنة.",
        ],
        optionsEn: [
          "The test becomes too slow and drags down the whole suite.",
          "The test ends with a pass before the promise settles, so assertion failures never surface and the result gives false confidence.",
          "The `node:test` runner refuses to run the file and reports a syntax error.",
          "Strict assertions automatically degrade into loose ones.",
        ],
        answer: 1,
        explanationAr:
          "دون انتظار الوعد لا يعرف المشغّل أن العمل لم ينتهِ بعد، فيُسجّل الاختبار ناجحًا بينما قد يفشل التأكيد لاحقًا دون أن يراه أحد.",
        explanationEn:
          "Without awaiting the promise, the runner cannot know work is still pending, so it records a pass while the assertion may fail later unseen.",
      },
      {
        questionAr:
          "أي بديل اختباري يناسب التحقق من أن بريد الترحيب أُرسل مرة واحدة إلى العنوان الصحيح؟",
        questionEn:
          "Which test double fits verifying that a welcome email was sent exactly once to the right address?",
        optionsAr: [
          "`Spy` عبر `t.mock.fn` يسجل الاستدعاءات ووسائطها لفحصها بعد التنفيذ.",
          "`Stub` يعيد قيمة ثابتة عند استدعاء دالة الإرسال.",
          "قاعدة بيانات PostgreSQL حقيقية في بيئة الإنتاج.",
          "تعطيل إرسال البريد نهائيًا في الشيفرة الإنتاجية.",
        ],
        optionsEn: [
          "A spy via `t.mock.fn` that records calls and arguments for inspection after execution.",
          "A stub returning a fixed value when the send function is called.",
          "A real production PostgreSQL database.",
          "Disabling email sending entirely in production code.",
        ],
        answer: 0,
        explanationAr:
          "إرسال البريد أثر جانبي، والتحقق منه يكون بتسجيل الاستدعاءات ووسائطها عبر `Spy`، بينما يتحكم `Stub` في القيم المعادة إلى الشيفرة.",
        explanationEn:
          "Sending email is a side effect, verified by recording calls and arguments with a spy, whereas a stub controls values returned to the code.",
      },
      {
        questionAr: "لماذا يُعدّ حقن التبعيات شرطًا أساسيًا لقابلية الاختبار؟",
        questionEn:
          "Why is dependency injection a precondition for testability?",
        optionsAr: [
          "لأنه يسرّع تنفيذ الاختبارات عبر التزامن التلقائي.",
          "لأنه يلغي الحاجة إلى التأكيدات في الاختبارات.",
          "لأن الدالة التي تنشئ تبعياتها داخليًا لا تتيح استبدالها ببدائل اختبارية معزولة.",
          "لأنه يرفع تغطية الشيفرة تلقائيًا إلى نسبة كاملة.",
        ],
        optionsEn: [
          "Because it speeds up test execution through automatic parallelism.",
          "Because it eliminates the need for assertions in tests.",
          "Because a function that constructs its own dependencies offers no seam to substitute isolated test doubles.",
          "Because it automatically raises code coverage to one hundred percent.",
        ],
        answer: 2,
        explanationAr:
          "حين تستقبل الدالة تبعياتها كمعاملات يستطيع الاختبار تمرير `Fake` أو `Stub`، أما الإنشاء الداخلي فيربطها بالمكونات الحقيقية دائمًا.",
        explanationEn:
          "When a function receives dependencies as parameters, tests can pass fakes or stubs; internal construction permanently binds it to real components.",
      },
      {
        questionAr:
          "ما الاستخدام الصحيح لحدود التغطية الدنيا مثل `--test-coverage-branches=75`؟",
        questionEn:
          "What is the correct use of coverage minimums such as `--test-coverage-branches=75`?",
        optionsAr: [
          "ضمان خلو الشيفرة من الأخطاء تمامًا عند تجاوز الحد.",
          "بوابة جودة تفشل عند تراجع التغطية، مع استخدام تقرير الأسطر غير المغطاة لاكتشاف مسارات الخطأ المنسية.",
          "استبدال اختبارات التكامل بالكامل بتقرير التغطية.",
          "تسريع تشغيل الاختبارات عبر تخطي الفروع غير المغطاة.",
        ],
        optionsEn: [
          "Guaranteeing the code is completely bug-free once the threshold is passed.",
          "A quality gate that fails when coverage regresses, while the uncovered-lines report reveals forgotten error paths.",
          "Replacing integration tests entirely with the coverage report.",
          "Speeding up test runs by skipping uncovered branches.",
        ],
        answer: 1,
        explanationAr:
          "التغطية تقيس ما نُفّذ لا ما تُحقق منه؛ قيمتها في منع التراجع وكشف المناطق غير المُختبَرة، لا في إثبات الصحة.",
        explanationEn:
          "Coverage measures what executed, not what was verified; its value lies in preventing regression and exposing untested areas, not proving correctness.",
      },
    ],
  },
  {
    slug: "nodejs-integration-api-testing-ci",
    titleAr: "اختبار التكامل وواجهات API وخطوط CI",
    titleEn: "Integration and API testing with CI pipelines",
    summaryAr:
      "الانتقال من اختبارات الوحدة المعزولة إلى اختبارات تكامل (`Integration Tests`) تتحقق من تعاون المكونات الحقيقية في Node.js 22: توزيع الجهد وفق هرم الاختبار (`Test Pyramid`)، تشغيل خادم HTTP فعلي على منفذ عابر (`listen(0)`) واختباره بـ`fetch` العالمي مع تأكيدات على الحالة والترويسات والجسم، بذر البيانات وتنظيفها (`Seeding`/`Teardown`)، توفير PostgreSQL وRedis عابرين عبر حاويات الاختبار (`Test Containers`) أو `docker compose` مخصص، أساسيات اختبار العقود (`Contract Testing`)، تشخيص الاختبارات المتقلبة (`Flaky Tests`) الناتجة عن الزمن والترتيب والحالة المشتركة، وبناء خط CI يثبّت التبعيات بملف قفل مجمّد ويفحص الأنواع والتنسيق ويشغّل الاختبارات وبوابة التغطية مع إدارة آمنة للأسرار.",
    summaryEn:
      "Moving from isolated unit tests to integration tests that verify real components cooperating in Node.js 22: distributing effort by the test pyramid, booting a real HTTP server on an ephemeral port (`listen(0)`) and probing it with global `fetch` while asserting on status, headers, and body, seeding and tearing down data, provisioning ephemeral PostgreSQL and Redis via test containers or a dedicated `docker compose` stack, contract-testing basics, diagnosing flaky tests caused by time, ordering, and shared state, and building a CI pipeline that installs from a frozen lockfile, lints, type-checks, runs tests behind a coverage gate, and handles secrets safely.",
    duration: "130 دقيقة",
    source: "https://docs.github.com/en/actions",
    prerequisitesAr: [
      "إتقان اختبارات الوحدة بـ`node:test` والبدائل الاختبارية من الدرس السابق.",
      "بناء خوادم `node:http` وواجهات REST مع التحقق من المدخلات وأكواد الحالة من الوحدة الثانية.",
      "معرفة أساسية بـPostgreSQL وRedis ومتغيرات البيئة، ومفهوم الحاويات (`Docker`) على مستوى التشغيل لا البناء.",
    ],
    prerequisitesEn: [
      "Mastery of `node:test` unit tests and test doubles from the previous lesson.",
      "Building `node:http` servers and REST APIs with input validation and status codes from Unit 2.",
      "Basic PostgreSQL, Redis, and environment-variable knowledge, plus containers (`Docker`) at the run-it level rather than the build-it level.",
    ],
    objectivesAr: [
      "توزيع الاختبارات وفق هرم الاختبار: وحدة كثيرة سريعة، تكامل أقل، وشاملة (`E2E`) قليلة للمسارات الحرجة فقط.",
      "تشغيل خادم HTTP حقيقي على منفذ عابر `listen(0)` واختباره بـ`fetch` مع إغلاق نظيف لا يعلّق العملية.",
      "بذر بيانات اختبار معزولة وتنظيفها بحيث يعمل كل اختبار مستقلًا وبأي ترتيب وبالتوازي.",
      "توفير PostgreSQL وRedis عابرين للاختبارات عبر حاويات أو `docker compose` دون لمس بيانات التطوير أو الإنتاج.",
      "بناء خط CI حتمي: تثبيت بملف قفل مجمّد، فحص تنسيق وأنواع، اختبارات وبوابة تغطية، وأسرار بأقل صلاحيات.",
    ],
    objectivesEn: [
      "Distribute tests by the test pyramid: many fast unit tests, fewer integration tests, and a handful of end-to-end tests for critical paths only.",
      "Boot a real HTTP server on an ephemeral port with `listen(0)`, probe it with `fetch`, and shut it down cleanly without hanging the process.",
      "Seed and tear down isolated test data so every test runs independently, in any order, and in parallel.",
      "Provision ephemeral PostgreSQL and Redis for tests via containers or `docker compose` without touching development or production data.",
      "Build a deterministic CI pipeline: frozen-lockfile install, lint and type-check, tests with a coverage gate, and least-privilege secrets.",
    ],
    explanationAr: [
      "أثبت الدرس السابق أن اختبارات الوحدة تحرس المنطق الخالص بسرعة مذهلة، لكنها تعمل في عالم مثالي من البدائل: فالـ`Fake` الذي يحل محل PostgreSQL لن يخبرك أن استعلام SQL فيه خطأ صياغي، ولا أن ترويسة `Content-Type` مفقودة، ولا أن وسيط المصادقة يرفض كل الطلبات بسبب ترتيب تسجيله. هذه الفجوة بين «كل وحدة صحيحة وحدها» و«النظام يعمل معًا» هي مجال **اختبارات التكامل (`Integration Tests`)**: اختبارات تشغّل مكونات حقيقية متعاونة — خادم HTTP فعلي، قاعدة بيانات فعلية، عميل Redis حقيقي — وتتحقق من السلوك عند الحدود بينها. سيناريو واقعي: غيّرت اسم عمود في قاعدة البيانات وحدّثت الاستعلامات، ونجحت اختبارات الوحدة كلها لأنها تستخدم بدائل، ثم انهار أول طلب حقيقي في الإنتاج؛ اختبار تكامل واحد يضرب نقطة النهاية فعليًا كان سيكشف ذلك قبل النشر.",
      "لكن اختبارات التكامل أبطأ وأكثر هشاشة من اختبارات الوحدة، لذلك يوزّع المهندسون الجهد وفق **هرم الاختبار (`Test Pyramid`)**: قاعدة عريضة من اختبارات وحدة سريعة تُشغّل بالمئات في ثوانٍ، وطبقة وسطى من اختبارات تكامل تغطي الحدود الحرجة (HTTP مع قاعدة البيانات، الطوابير مع العمال)، وقمة ضيقة من اختبارات شاملة (`End-to-End`) تحاكي رحلة مستخدم كاملة عبر المتصفح للمسارات التي لا تحتمل الكسر كالتسجيل والدفع. قلب الهرم — اختبارات شاملة كثيرة ووحدة قليلة — ينتج مجموعة بطيئة متقلبة يتجاهلها الفريق تدريجيًا حتى تفقد قيمتها. القاعدة القرارية: اختبر كل سلوك في **أدنى طبقة تستطيع كشفه**؛ فحساب الخصم يُختبر وحدةً، ورفض الطلب غير المصادَق يُختبر تكاملًا، ورحلة الشراء الكاملة تُختبر شاملًا مرة واحدة.",
      'تقنيًا، يعتمد اختبار API في Node.js 22 على حيلة بسيطة وأنيقة: تشغيل الخادم على **منفذ عابر (`Ephemeral Port`)** عبر `server.listen(0, "127.0.0.1")` فيختار نظام التشغيل منفذًا حرًا عشوائيًا، ثم قراءة المنفذ الفعلي من `server.address().port` وبناء عنوان الأساس منه. بهذا لا تتصادم الاختبارات المتوازية على منفذ ثابت مثل `3000`، ولا تحتاج انتظار خادم خارجي. بعدها يرسل `fetch` العالمي طلبات حقيقية عبر الشبكة المحلية، وتؤكد على رمز الحالة والترويسات والجسم معًا — لا على الجسم وحده، لأن عقد API يشمل الثلاثة. ويُغلق الخادم في `after` عبر `server.close()` مع `server.closeAllConnections()` حتى لا تُبقي اتصالات `keep-alive` العملية حيّة وتعلّق مجموعة الاختبارات إلى الأبد، وهو عطل كلاسيكي يظهر كـ«الاختبارات تنجح لكن العملية لا تنتهي».',
      "يبقى تحديان يجعلان اختبارات التكامل موثوقة أو متقلبة: **البيانات** و**البيئة**. فكل اختبار يحتاج بياناته الخاصة المزروعة (`Seeding`) قبل التنفيذ والمنظّفة بعده (`Teardown`)، أو الأفضل: معرّفات فريدة لكل اختبار تجعله لا يرى بيانات غيره أصلًا. وتعمل الاختبارات على خدمات عابرة (`Ephemeral Services`): حاويات PostgreSQL وRedis تُنشأ لهذا التشغيل فقط وتُدمّر بعده — عبر مكتبات حاويات الاختبار (`Test Containers`) التي تدير دورة حياة الحاوية من الشيفرة، أو عبر ملف `docker compose` مخصص للاختبارات بمنافذ وأحجام منفصلة — فلا تلمس بيانات التطوير أبدًا. وأخيرًا يحوّل **خط CI** كل هذا إلى بوابة تلقائية عند كل دفع: تثبيت حتمي بملف قفل مجمّد، فحص تنسيق وأنواع، ثم الاختبارات وبوابة التغطية، بأسرار محدودة الصلاحية لا تظهر في السجلات. الاختبار الذي لا يعمل في CI لا يحرس شيئًا، لأنه لن يُشغّل يوم يُحتاج إليه فعلًا.",
    ],
    explanationEn: [
      "The previous lesson showed unit tests guarding pure logic at remarkable speed, but they operate in an idealized world of doubles: the fake replacing PostgreSQL will never tell you a SQL query has a syntax error, that a `Content-Type` header is missing, or that the auth middleware rejects every request because of registration order. That gap between “every unit is correct alone” and “the system works together” is the domain of **integration tests**: tests that run real cooperating components—an actual HTTP server, a real database, a genuine Redis client—and verify behavior at the boundaries between them. A realistic scenario: you rename a database column and update the queries, every unit test passes because they use doubles, then the first real production request collapses; a single integration test hitting the endpoint for real would have caught it before deployment.",
      "Integration tests are slower and more fragile than unit tests, however, so engineers distribute effort by the **test pyramid**: a broad base of fast unit tests running by the hundreds in seconds, a middle layer of integration tests covering critical boundaries (HTTP with the database, queues with workers), and a narrow top of end-to-end tests simulating a full user journey through a browser for paths that must never break, such as registration and payment. Inverting the pyramid—many end-to-end tests, few unit tests—produces a slow, flaky suite the team gradually ignores until it loses all value. The decision rule: test each behavior at the **lowest layer capable of detecting it**; discount math is a unit test, rejecting unauthenticated requests is an integration test, and the full purchase journey is one end-to-end test.",
      'Technically, API testing in Node.js 22 rests on a simple, elegant trick: booting the server on an **ephemeral port** via `server.listen(0, "127.0.0.1")` so the operating system picks a free random port, then reading the actual port from `server.address().port` and building the base URL from it. Parallel tests never collide on a fixed port like `3000`, and no external server needs to be running. Global `fetch` then sends real requests over the loopback network, and you assert on status code, headers, and body together—not the body alone, because the API contract includes all three. The server is closed in `after` via `server.close()` plus `server.closeAllConnections()` so `keep-alive` connections cannot keep the process alive and hang the suite forever, the classic “tests pass but the process never exits” failure.',
      "Two challenges decide whether integration tests are trustworthy or flaky: **data** and **environment**. Every test needs its own seeded data before execution and cleanup afterwards—or better, unique identifiers per test so it never sees another test's data at all. Tests run against **ephemeral services**: PostgreSQL and Redis containers created for this run only and destroyed afterwards, either through test-containers libraries that manage the container lifecycle from code, or a dedicated `docker compose` file with separate ports and volumes—never touching development data. Finally, a **CI pipeline** turns all of this into an automatic gate on every push: deterministic frozen-lockfile install, lint and type-check, then tests with a coverage gate, using least-privilege secrets that never appear in logs. A test that does not run in CI guards nothing, because it will not be run on the day it is actually needed.",
    ],
    sections: [
      {
        title: {
          ar: "هرم الاختبار وتشغيل خادم حقيقي على منفذ عابر مع `fetch`",
          en: "The test pyramid and booting a real server on an ephemeral port with `fetch`",
        },
        paragraphs: {
          ar: [
            "شرط اختبار API نظيف هو أن تُصدّر شيفرة الخادم دالة إنشاء (`createServer(deps)`) تعيد خادمًا غير مستمع بعد، بدل أن تبدأ الاستماع فور الاستيراد على منفذ ثابت. بهذا يستطيع الاختبار حقن تبعيات اختبارية (مستودع بيانات عابر، ساعة ثابتة) ثم الاستماع على المنفذ `0`. هذا الفصل بين «بناء التطبيق» و«تشغيله» هو نفسه ما يسهّل الإغلاق الرشيق في الإنتاج، فالتصميم الجيد للاختبار والتصميم الجيد للإنتاج وجهان لعملة واحدة غالبًا.",
            "عند كتابة التأكيدات، عامل الاستجابة كعقد كامل: رمز الحالة أولًا (`201` للإنشاء لا `200`)، ثم الترويسات الحاسمة (`content-type`، و`location` عند الإنشاء، وترويسات الأمان)، ثم شكل الجسم وحقوله. واختبر مسارات الخطأ بنفس الجدية: جسم غير صالح يعيد `400` مع رسالة منظمة، وطلب بلا مصادقة يعيد `401`، ومورد غير موجود يعيد `404` دون تسريب تفاصيل داخلية. وأضف مهلة لكل طلب عبر `AbortSignal.timeout(2000)` حتى يفشل الاختبار برسالة واضحة بدل التعليق الصامت عند تجمّد الخادم.",
          ],
          en: [
            "A clean API test requires the server code to export a factory (`createServer(deps)`) returning a server that is not yet listening, instead of listening immediately on import on a fixed port. The test can then inject test dependencies (an ephemeral data store, a fixed clock) and listen on port `0`. This separation between “building the app” and “running it” is the same one that enables graceful shutdown in production—good test design and good production design are usually two sides of one coin.",
            "When writing assertions, treat the response as a full contract: status code first (`201` for creation, not `200`), then decisive headers (`content-type`, `location` on creation, security headers), then body shape and fields. Test error paths with equal seriousness: an invalid body returns `400` with a structured message, an unauthenticated request returns `401`, and a missing resource returns `404` without leaking internals. Add a per-request deadline with `AbortSignal.timeout(2000)` so a frozen server fails the test with a clear message instead of hanging silently.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// courses-api.test.mjs — run with: node --test
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";

// Factory pattern: build the app without listening (normally in ./app.mjs)
function createApp({ store }) {
  return createServer(async (req, res) => {
    const send = (status, payload, headers = {}) => {
      res.writeHead(status, { "content-type": "application/json", ...headers });
      res.end(JSON.stringify(payload));
    };
    const url = new URL(req.url, "http://127.0.0.1");

    if (req.method === "POST" && url.pathname === "/courses") {
      if (req.headers.authorization !== "Bearer test-token") {
        return send(401, { error: "unauthorized" });
      }
      let raw = "";
      for await (const chunk of req) raw += chunk;
      let body;
      try {
        body = JSON.parse(raw);
      } catch {
        return send(400, { error: "invalid-json" });
      }
      if (typeof body.title !== "string" || body.title.trim() === "") {
        return send(400, { error: "title-required" });
      }
      const course = { id: \`c_\${store.size + 1}\`, title: body.title.trim() };
      store.set(course.id, course);
      return send(201, course, { location: \`/courses/\${course.id}\` });
    }

    const match = url.pathname.match(/^\\/courses\\/([\\w-]+)$/);
    if (req.method === "GET" && match) {
      const course = store.get(match[1]);
      if (!course) return send(404, { error: "not-found" });
      return send(200, course);
    }

    return send(404, { error: "not-found" });
  });
}

describe("courses API (integration)", () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createApp({ store: new Map() });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    baseUrl = \`http://127.0.0.1:\${server.address().port}\`;
  });

  after(async () => {
    server.closeAllConnections(); // drop keep-alive sockets first
    await new Promise((resolve) => server.close(resolve));
  });

  const request = (path, options = {}) =>
    fetch(\`\${baseUrl}\${path}\`, {
      ...options,
      signal: AbortSignal.timeout(2_000),
    });

  it("creates a course and returns 201 with a Location header", async () => {
    const res = await request("/courses", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: "Bearer test-token",
      },
      body: JSON.stringify({ title: "Node.js Testing" }),
    });
    assert.equal(res.status, 201);
    assert.match(res.headers.get("content-type"), /application\\/json/);
    const course = await res.json();
    assert.equal(course.title, "Node.js Testing");
    assert.equal(res.headers.get("location"), \`/courses/\${course.id}\`);

    const fetched = await request(\`/courses/\${course.id}\`);
    assert.equal(fetched.status, 200);
    assert.deepEqual(await fetched.json(), course);
  });

  it("rejects unauthenticated creation with 401", async () => {
    const res = await request("/courses", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "Nope" }),
    });
    assert.equal(res.status, 401);
    assert.deepEqual(await res.json(), { error: "unauthorized" });
  });

  it("returns 400 for an empty title and 404 for a missing course", async () => {
    const bad = await request("/courses", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: "Bearer test-token",
      },
      body: JSON.stringify({ title: "   " }),
    });
    assert.equal(bad.status, 400);

    const missing = await request("/courses/c_9999");
    assert.equal(missing.status, 404);
    assert.deepEqual(await missing.json(), { error: "not-found" });
  });
});`,
          explanation: {
            ar: "يبني `createApp` الخادم دون استماع، فيحقن الاختبار مخزنًا عابرًا ويستمع على منفذ عابر يقرأ رقمه من `server.address().port`، ثم يختبر العقد كاملًا: الحالة والترويسات والجسم ومسارات `401` و`400` و`404`، ويغلق الاتصالات صراحة حتى تنتهي العملية.",
            en: "`createApp` builds the server without listening, so the test injects an ephemeral store, listens on an ephemeral port read from `server.address().port`, then verifies the full contract—status, headers, body, and the `401`/`400`/`404` paths—and closes connections explicitly so the process exits.",
          },
          expectedOutput: `▶ courses API (integration)
  ✔ creates a course and returns 201 with a Location header
  ✔ rejects unauthenticated creation with 401
  ✔ returns 400 for an empty title and 404 for a missing course
ℹ tests 3
ℹ pass 3
ℹ fail 0`,
        },
        table: {
          title: {
            ar: "أين تختبر كل سلوك؟ قرار الطبقة وفق هرم الاختبار",
            en: "Where should each behavior be tested? Layer decisions by the pyramid",
          },
          headers: {
            ar: ["السلوك", "الطبقة المناسبة", "السبب", "مثال"],
            en: ["Behavior", "Right layer", "Why", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "حساب خصم أو تحقق من مدخل",
                "وحدة (`Unit`)",
                "منطق خالص سريع بلا حدود خارجية",
                "`applyDiscount(10000, 25) === 7500`",
              ],
              cellsEn: [
                "Discount math or input validation",
                "Unit",
                "Pure logic, fast, no external boundaries",
                "`applyDiscount(10000, 25) === 7500`",
              ],
            },
            {
              cellsAr: [
                "استعلام SQL وقيود قاعدة البيانات",
                "تكامل (`Integration`)",
                "البدائل لا تكشف أخطاء SQL أو القيود الحقيقية",
                "إدراج بريد مكرر يرفضه قيد `UNIQUE` فعليًا",
              ],
              cellsEn: [
                "SQL queries and database constraints",
                "Integration",
                "Doubles cannot reveal real SQL or constraint errors",
                "Duplicate email rejected by an actual `UNIQUE` constraint",
              ],
            },
            {
              cellsAr: [
                "عقد HTTP: حالة وترويسات وجسم",
                "تكامل (`Integration`)",
                "يتحقق من تعاون الوسائط والتوجيه والتسلسل معًا",
                "`POST /courses` يعيد `201` وترويسة `Location`",
              ],
              cellsEn: [
                "HTTP contract: status, headers, body",
                "Integration",
                "Verifies middleware, routing, and serialization together",
                "`POST /courses` returns `201` and a `Location` header",
              ],
            },
            {
              cellsAr: [
                "رحلة شراء كاملة عبر المتصفح",
                "شامل (`E2E`) — قليل جدًا",
                "بطيء وهش، فيُحجز للمسارات التي لا تحتمل الكسر",
                "تسجيل ثم دفع ثم تأكيد طلب واحد",
              ],
              cellsEn: [
                "Full purchase journey in a browser",
                "End-to-end — very few",
                "Slow and fragile, reserved for must-not-break paths",
                "Register, pay, and confirm one order",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "البيانات والخدمات العابرة: البذر والعزل وPostgreSQL وRedis للاختبار",
          en: "Ephemeral data and services: seeding, isolation, and test PostgreSQL/Redis",
        },
        paragraphs: {
          ar: [
            "القاعدة الذهبية لبيانات الاختبار: **كل اختبار يملك بياناته**. عمليًا تتحقق بثلاث استراتيجيات مرتبة بالأفضلية: معرّفات فريدة لكل اختبار (بريد إلكتروني يتضمن `randomUUID`) بحيث لا يصطدم اختباران أبدًا حتى مع التوازي الكامل؛ أو إعادة بناء الحالة قبل كل اختبار بمسح الجداول وبذر بيانات أساسية (`TRUNCATE ... RESTART IDENTITY CASCADE` في PostgreSQL و`FLUSHDB` على قاعدة Redis مخصصة للاختبار فقط)؛ أو لفّ كل اختبار في معاملة (`Transaction`) تُرجع (`ROLLBACK`) في النهاية فلا يبقى أثر. الاستراتيجية الأولى هي الأقوى لأنها تسمح بالتوازي الحقيقي، بينما المسح الشامل يفرض تنفيذًا متسلسلًا ويبطئ المجموعة كلما نمت.",
            "أما الخدمات نفسها فيجب أن تكون عابرة ومعزولة عن بيئة التطوير: إما حاويات تُدار من شيفرة الاختبار (`Test Containers`) فتُنشأ PostgreSQL وRedis بصور وإصدارات مطابقة للإنتاج ثم تُدمّر بعد التشغيل، أو ملف `docker compose` منفصل للاختبارات بمنافذ مختلفة وأحجام مؤقتة وبيانات اعتماد وهمية. وفي الحالتين تأتي عناوين الاتصال من متغيرات بيئة خاصة بالاختبار (`TEST_DATABASE_URL`)، ويتحقق الاختبار قبل البذر أنه متصل بقاعدة اسمها يحتوي `test` صراحة — حارس بسيط يمنع كارثة مسح قاعدة التطوير أو الإنتاج بخطأ إعداد واحد. وينطبق المبدأ نفسه على Redis: قاعدة مرقمة مخصصة أو حاوية مستقلة، لا قاعدة الجلسات الحقيقية أبدًا.",
          ],
          en: [
            "The golden rule of test data: **every test owns its data**. In practice this is achieved by three strategies in order of preference: unique identifiers per test (an email embedding `randomUUID`) so two tests never collide even under full parallelism; rebuilding state before each test by truncating tables and seeding baseline data (`TRUNCATE ... RESTART IDENTITY CASCADE` in PostgreSQL, `FLUSHDB` on a test-only Redis database); or wrapping each test in a transaction rolled back at the end, leaving no trace. The first strategy is strongest because it permits true parallelism, while full truncation forces serial execution and slows the suite as it grows.",
            "The services themselves must be ephemeral and isolated from development: either containers managed from test code (**test containers**) that spin up PostgreSQL and Redis with production-matching images and versions and destroy them after the run, or a separate `docker compose` file for tests with different ports, temporary volumes, and fake credentials. Either way, connection strings come from test-specific environment variables (`TEST_DATABASE_URL`), and before seeding, the test verifies it is connected to a database whose name explicitly contains `test`—a simple guard preventing the catastrophe of wiping development or production through one configuration mistake. The same principle applies to Redis: a dedicated numbered database or separate container, never the real session store.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// test-db.mjs — helpers shared by integration tests (Node.js 22 ESM)
import { randomUUID } from "node:crypto";

// Guard rail: refuse to seed or truncate anything that is not a test DB.
export function assertTestDatabase(url) {
  const { pathname } = new URL(url);
  const dbName = pathname.replace(/^\\//, "");
  if (!dbName.includes("test")) {
    throw new Error(
      \`Refusing to run integration tests against database "\${dbName}": \` +
        "name must contain 'test'. Check TEST_DATABASE_URL.",
    );
  }
  return dbName;
}

// Unique identity per test: parallel-safe without any truncation.
export function uniqueEmail(prefix = "user") {
  return \`\${prefix}-\${randomUUID()}@example.com\`;
}

// Seed helper: insert exactly what this test needs, return the rows.
export async function seedUser(pool, overrides = {}) {
  const email = overrides.email ?? uniqueEmail();
  const { rows } = await pool.query(
    "INSERT INTO users (email, role) VALUES ($1, $2) RETURNING id, email, role",
    [email, overrides.role ?? "student"],
  );
  return rows[0];
}

// Teardown helper: delete only what this test created (by id).
export async function deleteUsers(pool, ids) {
  if (ids.length === 0) return;
  await pool.query("DELETE FROM users WHERE id = ANY($1::uuid[])", [ids]);
}

// Full reset for suites that truly need a clean slate (serial only).
export async function resetDatabase(pool) {
  await pool.query(
    "TRUNCATE TABLE enrollments, courses, users RESTART IDENTITY CASCADE",
  );
}

// Redis: always a dedicated test database index, flushed between suites.
export async function resetTestRedis(redis) {
  const dbIndex = Number(process.env.TEST_REDIS_DB ?? "15");
  if (dbIndex === 0) {
    throw new Error("Refusing to FLUSHDB Redis database 0 (likely real data).");
  }
  await redis.select(dbIndex);
  await redis.flushDb();
}`,
          explanation: {
            ar: "يجمع الملف أربع طبقات حماية وعزل: التحقق من اسم قاعدة الاختبار قبل أي مسح، معرّفات فريدة تسمح بالتوازي، بذر وحذف جراحي بمعرّفات الصفوف المنشأة فقط، ورفض مسح قاعدة Redis رقم صفر التي غالبًا تحمل بيانات حقيقية.",
            en: "The file layers four isolation and safety mechanisms: verifying the test database name before any destructive operation, unique identifiers enabling parallelism, surgical seed/delete by created row ids only, and refusing to flush Redis database 0, which likely holds real data.",
          },
          expectedOutput: `assertTestDatabase("postgres://localhost/sanad_test") -> "sanad_test"
assertTestDatabase("postgres://localhost/sanad_prod") -> throws (refused)
uniqueEmail() -> "user-3f9c1e2a-...@example.com" (different every call)`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: اختبارات التكامل يجب ألا تلمس بيانات حقيقية أبدًا",
            en: "Security: integration tests must never touch real data",
          },
          body: {
            ar: "متغير بيئة واحد خاطئ قد يوجّه `TRUNCATE` أو `FLUSHDB` إلى قاعدة الإنتاج. افصل بيانات اعتماد الاختبار تمامًا، وتحقق برمجيًا من اسم القاعدة قبل أي عملية مدمرة، وامنح مستخدم قاعدة الاختبار صلاحيات على قاعدة الاختبار فقط.",
            en: "One wrong environment variable can point `TRUNCATE` or `FLUSHDB` at production. Fully separate test credentials, programmatically verify the database name before any destructive operation, and grant the test database user rights on the test database only.",
          },
        },
      },
      {
        title: {
          ar: "اختبار العقود والاختبارات المتقلبة وخط CI الحتمي",
          en: "Contract testing, flaky tests, and a deterministic CI pipeline",
        },
        paragraphs: {
          ar: [
            "حين تستهلك واجهةٌ أمامية أو خدمة أخرى واجهةَ API الخاصة بك، يصبح شكل الاستجابة عقدًا (`Contract`): حذف حقل أو تغيير نوعه يكسر المستهلك حتى لو نجحت اختباراتك الداخلية. **اختبار العقود (`Contract Testing`)** في صورته المبسطة يعني تثبيت هذا الشكل باختبارات تؤكد وجود الحقول وأنواعها ودلالات أكواد الحالة، ومراجعة أي تغيير كاسر بوصفه قرار إصدار واعٍ (`Versioning`) لا حادثًا. سيناريو واقعي: أعدت تسمية `displayName` إلى `name` في الاستجابة ونجحت كل الاختبارات لأنها كانت تقرأ الحقل الجديد، بينما انهار تطبيق الجوال المنشور قبل شهر؛ اختبار عقد يؤكد الشكل المتفق عليه مع المستهلكين كان سيوقف التغيير عند المراجعة.",
            "أما **الاختبارات المتقلبة (`Flaky Tests`)** — تنجح وتفشل دون تغيير في الشيفرة — فهي سمّ الثقة بالمجموعة كلها، وأسبابها شبه محصورة: اعتماد على الزمن الحقيقي (انتهاء صلاحية أثناء الاختبار)، أو على ترتيب تنفيذ الاختبارات وحالة مشتركة، أو على شبكة وخدمات خارجية حقيقية، أو سباقات تزامن كقراءة سجل قبل اكتمال كتابته غير المتزامنة. علاجها منهجي: تجميد الساعة أو حقنها، عزل البيانات بمعرّفات فريدة، استبدال الخدمات الخارجية بخوادم وهمية محلية، وانتظار الشروط (`Polling` بمهلة) بدل النوم الثابت `sleep(1000)`. والاختبار المتقلب يُعزل ويُصلح فورًا أو يُحذف؛ فتركه يدرّب الفريق على تجاهل الفشل الأحمر، وعندها يمر الكسر الحقيقي دون انتباه.",
          ],
          en: [
            "When a frontend or another service consumes your API, the response shape becomes a **contract**: removing a field or changing its type breaks the consumer even if your internal tests pass. **Contract testing** in its simplest form means pinning that shape with tests asserting field presence, types, and status-code semantics, and reviewing any breaking change as a deliberate versioning decision rather than an accident. A realistic scenario: you rename `displayName` to `name` in the response and every test passes because they read the new field, while the mobile app shipped a month ago crashes; a contract test asserting the shape agreed with consumers would have stopped the change at review.",
            "**Flaky tests**—passing and failing with no code change—are poison to trust in the whole suite, and their causes are nearly enumerable: dependence on real time (expiry firing mid-test), on execution order and shared state, on real external network services, or on race conditions such as reading a record before its async write completes. The cure is systematic: freeze or inject the clock, isolate data with unique identifiers, replace external services with local fake servers, and poll for conditions with a deadline instead of fixed `sleep(1000)`. A flaky test is quarantined and fixed immediately or deleted; leaving it trains the team to ignore red failures, and then a real breakage slips through unnoticed.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# .github/workflows/ci.yml — deterministic CI for a Node.js 22 service
name: CI
on:
  push:
    branches: [main]
  pull_request:

# Least privilege: the pipeline only needs to read the repository.
permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15

    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_USER: sanad_test
          POSTGRES_PASSWORD: test-only-password
          POSTGRES_DB: sanad_test
        ports: ["5432:5432"]
        options: >-
          --health-cmd "pg_isready -U sanad_test"
          --health-interval 5s
          --health-timeout 3s
          --health-retries 10
      redis:
        image: redis:7
        ports: ["6379:6379"]
        options: >-
          --health-cmd "redis-cli ping"
          --health-interval 5s
          --health-timeout 3s
          --health-retries 10

    env:
      TEST_DATABASE_URL: postgres://sanad_test:test-only-password@127.0.0.1:5432/sanad_test
      TEST_REDIS_DB: "15"
      NODE_ENV: test

    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - name: Install pnpm
        run: corepack enable && corepack prepare pnpm@latest --activate
      - name: Install dependencies (frozen lockfile)
        run: pnpm install --frozen-lockfile
      - name: Lint
        run: pnpm lint
      - name: Type-check
        run: pnpm type-check
      - name: Unit and integration tests with coverage gate
        run: >-
          node --experimental-test-coverage
          --test-coverage-lines=85
          --test-coverage-branches=75
          --test
      # Secrets come from the CI secret store, never from the repository,
      # and are only exposed to the steps that truly need them.`,
          explanation: {
            ar: "يُظهر خط CI التسلسل الحتمي كاملًا: خدمات PostgreSQL وRedis عابرة بفحوص صحة قبل بدء الاختبارات، تثبيت بملف قفل مجمّد يفشل عند أي انحراف عن `pnpm-lock.yaml`، فحص تنسيق وأنواع قبل الاختبارات الأبطأ، وبوابة تغطية، وصلاحيات قراءة فقط للوظيفة كلها.",
            en: "The pipeline shows the full deterministic sequence: ephemeral PostgreSQL and Redis services with health checks before tests start, a frozen-lockfile install that fails on any drift from `pnpm-lock.yaml`, lint and type-check before the slower tests, a coverage gate, and read-only permissions for the whole job.",
          },
          expectedOutput: `✓ Install dependencies (frozen lockfile)
✓ Lint
✓ Type-check
✓ Unit and integration tests with coverage gate
  ℹ tests 128  ℹ pass 128  ℹ fail 0
  ℹ line % 88.4  branch % 79.1 (above gates: 85 / 75)`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تُصلح الاختبار المتقلب بإعادة تشغيله حتى ينجح",
            en: "Warning: never fix a flaky test by re-running until it passes",
          },
          body: {
            ar: "إعادة التشغيل التلقائية عند الفشل تخفي سباق تزامن أو اعتمادًا على الزمن قد يكون عطلًا حقيقيًا في الإنتاج لا في الاختبار وحده. اعزل الاختبار المتقلب، شخّص سببه الجذري، وأصلحه أو احذفه؛ فالمجموعة التي «تنجح غالبًا» لا تحرس شيئًا.",
            en: "Automatic retries on failure hide race conditions or time dependencies that may be real production bugs, not just test bugs. Quarantine the flaky test, diagnose its root cause, and fix or delete it—a suite that “usually passes” guards nothing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاستماع على منفذ ثابت في الاختبارات فيتصادم التشغيل المتوازي",
          en: "Listening on a fixed port in tests so parallel runs collide",
        },
        body: {
          ar: "منفذ ثابت مثل `3000` يجعل اختبارين متوازيين أو تشغيلين متزامنين على جهاز واحد يفشلان بخطأ `EADDRINUSE` المتقلب. استمع دائمًا على المنفذ `0` واقرأ المنفذ الفعلي من `server.address().port`.",
          en: "A fixed port such as `3000` makes parallel tests or simultaneous runs on one machine fail with flaky `EADDRINUSE` errors. Always listen on port `0` and read the actual port from `server.address().port`.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نسيان إغلاق الخادم والاتصالات فيعلّق المشغّل بعد نجاح الاختبارات",
          en: "Forgetting to close the server and connections so the runner hangs after passing",
        },
        body: {
          ar: "اتصالات `keep-alive` من `fetch` تُبقي حلقة الأحداث حيّة، فيبدو CI متجمدًا حتى انتهاء المهلة. أغلق في `after` عبر `server.closeAllConnections()` ثم `server.close()`، وأغلق مجمعات قاعدة البيانات وعملاء Redis بالمثل.",
          en: "`fetch` keep-alive connections keep the event loop alive, so CI appears frozen until its timeout. Close in `after` with `server.closeAllConnections()` then `server.close()`, and likewise close database pools and Redis clients.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "أسرار CI واسعة الصلاحية أو مطبوعة في السجلات",
          en: "Over-privileged CI secrets or secrets printed into logs",
        },
        body: {
          ar: "لا تضع أسرار الإنتاج في خط اختبار، ولا تمرر الأسرار إلا للخطوات التي تحتاجها فعلًا، وقيّد صلاحيات الوظيفة بالقراءة افتراضيًا. تذكّر أن سجلات CI قد تكون مرئية لفريق واسع، فأي سر يُطبع فيها يُعدّ مسرّبًا ويجب تدويره فورًا.",
          en: "Never put production secrets in a test pipeline, expose secrets only to steps that truly need them, and default job permissions to read-only. CI logs may be visible to a wide team, so any secret printed there counts as leaked and must be rotated immediately.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اختبار تكامل لنقطة نهاية تسجيل الدخول بكل مساراتها",
          en: "Integration-test a login endpoint across all its paths",
        },
        prompt: {
          ar: "ابنِ تطبيقًا مصغرًا فيه `POST /login` يتحقق من بريد وكلمة مرور مقابل مخزن مستخدمين محقون، واكتب اختبارات تكامل على منفذ عابر تغطي النجاح وكلمة المرور الخاطئة والبريد غير الموجود والجسم الناقص، مع تأكيد أن رسائل الخطأ لا تكشف أي الحقلين خاطئ.",
          en: "Build a minimal app with `POST /login` checking email and password against an injected user store, and write ephemeral-port integration tests covering success, wrong password, unknown email, and missing fields—asserting error messages never reveal which field was wrong.",
        },
        requirements: {
          ar: [
            "إعادة `200` مع رمز جلسة وهمي عند صحة البيانات، وترويسة `content-type: application/json`.",
            "إعادة `401` برسالة موحدة `invalid-credentials` لكل من كلمة المرور الخاطئة والبريد غير الموجود.",
            "إعادة `400` عند غياب حقل مطلوب، وإغلاق الخادم والاتصالات في `after` حتى تنتهي العملية.",
          ],
          en: [
            "Return `200` with a fake session token on valid credentials and a `content-type: application/json` header.",
            "Return `401` with the identical `invalid-credentials` message for both wrong password and unknown email.",
            "Return `400` when a required field is missing, and close server and connections in `after` so the process exits.",
          ],
        },
        hint: {
          ar: "قارن جسمي استجابتي الخطأ بـ`assert.deepEqual` لإثبات تطابقهما حرفيًا، فهذا هو جوهر منع تعداد المستخدمين (`User Enumeration`) الذي درسته في وحدة الأمان.",
          en: "Compare the two error response bodies with `assert.deepEqual` to prove they are byte-identical—the essence of preventing user enumeration from the security unit.",
        },
        solution: {
          language: "javascript",
          code: `// login-api.test.mjs — run with: node --test
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";

function createLoginApp({ users }) {
  return createServer(async (req, res) => {
    const send = (status, payload) => {
      res.writeHead(status, { "content-type": "application/json" });
      res.end(JSON.stringify(payload));
    };
    if (req.method !== "POST" || req.url !== "/login") {
      return send(404, { error: "not-found" });
    }
    let raw = "";
    for await (const chunk of req) raw += chunk;
    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return send(400, { error: "invalid-json" });
    }
    if (typeof body.email !== "string" || typeof body.password !== "string") {
      return send(400, { error: "email-and-password-required" });
    }
    const user = users.get(body.email);
    // One identical error for unknown email AND wrong password.
    if (!user || user.password !== body.password) {
      return send(401, { error: "invalid-credentials" });
    }
    return send(200, { sessionToken: \`sess_\${user.id}\` });
  });
}

describe("POST /login (integration)", () => {
  let server;
  let baseUrl;
  const users = new Map([
    ["sara@example.com", { id: "u_1", password: "correct-horse" }],
  ]);

  before(async () => {
    server = createLoginApp({ users });
    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    baseUrl = \`http://127.0.0.1:\${server.address().port}\`;
  });

  after(async () => {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  });

  const login = (payload) =>
    fetch(\`\${baseUrl}/login\`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(2_000),
    });

  it("returns 200 and a session token for valid credentials", async () => {
    const res = await login({ email: "sara@example.com", password: "correct-horse" });
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type"), /application\\/json/);
    assert.deepEqual(await res.json(), { sessionToken: "sess_u_1" });
  });

  it("returns identical 401 bodies for wrong password and unknown email", async () => {
    const wrongPassword = await login({ email: "sara@example.com", password: "nope" });
    const unknownEmail = await login({ email: "ghost@example.com", password: "nope" });
    assert.equal(wrongPassword.status, 401);
    assert.equal(unknownEmail.status, 401);
    assert.deepEqual(await wrongPassword.json(), await unknownEmail.json());
  });

  it("returns 400 when a required field is missing", async () => {
    const res = await login({ email: "sara@example.com" });
    assert.equal(res.status, 400);
    assert.deepEqual(await res.json(), { error: "email-and-password-required" });
  });
});`,
          explanation: {
            ar: "يختبر المثال العقد الأمني كاملًا عبر HTTP حقيقي: نجاح `200`، وتطابق جسمي خطأ `401` لمنع تعداد المستخدمين، و`400` للمدخلات الناقصة، مع إغلاق نظيف للخادم والاتصالات.",
            en: "The example verifies the full security contract over real HTTP: `200` on success, byte-identical `401` bodies preventing user enumeration, `400` for missing fields, and clean server/connection shutdown.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص اختبار متقلب وإصلاحه بالعزل والمعرّفات الفريدة",
          en: "Diagnose and fix a flaky test with isolation and unique identifiers",
        },
        prompt: {
          ar: "لديك اختبار تسجيل يفشل عشوائيًا عند تشغيل المجموعة بالتوازي لأنه يستخدم البريد الثابت `test@example.com` ويعتمد على أن قاعدة البيانات فارغة. أعد كتابته بحيث ينجح دائمًا وبأي ترتيب، واشرح سبب التقلب الأصلي.",
          en: "A registration test fails randomly under parallel runs because it uses the fixed email `test@example.com` and assumes an empty database. Rewrite it so it always passes in any order, and explain the original flakiness.",
        },
        requirements: {
          ar: [
            "توليد بريد فريد لكل تشغيل عبر `randomUUID` بدل البريد الثابت المشترك.",
            "عدم افتراض فراغ قاعدة البيانات أو ترتيب تنفيذ أي اختبار آخر.",
            "التحقق من النتيجة بقراءة السجل المنشأ بمعرّفه، لا بعدّ كل السجلات في الجدول.",
          ],
          en: [
            "Generate a unique email per run with `randomUUID` instead of the shared fixed address.",
            "Assume neither an empty database nor any other test's execution order.",
            "Verify by reading back the created record by its id, not by counting all rows in the table.",
          ],
        },
        hint: {
          ar: "اسأل نفسك: ما الحالة المشتركة التي يتنازعها اختباران متوازيان هنا؟ إزالة التنازع بمعرّف فريد أبسط وأسرع من فرض التنفيذ المتسلسل على المجموعة كلها.",
          en: "Ask what shared state two parallel tests are fighting over here. Removing the contention with a unique identifier is simpler and faster than forcing the whole suite to run serially.",
        },
        solution: {
          language: "javascript",
          code: `// registration.integration.test.mjs — run with: node --test
// Requires TEST_DATABASE_URL pointing at an ephemeral test database.
import { describe, it, before, after } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
// import { Pool } from "pg"; // real driver in the project

// Stand-in pool illustrating the exact query shapes used below.
function createFakePool() {
  const rows = new Map();
  return {
    rows,
    async query(sql, params) {
      if (sql.startsWith("INSERT")) {
        const [email, role] = params;
        for (const row of rows.values()) {
          if (row.email === email) {
            const err = new Error("duplicate key value violates unique constraint");
            err.code = "23505";
            throw err;
          }
        }
        const row = { id: randomUUID(), email, role };
        rows.set(row.id, row);
        return { rows: [row] };
      }
      if (sql.startsWith("SELECT")) {
        const row = rows.get(params[0]);
        return { rows: row ? [row] : [] };
      }
      throw new Error(\`Unexpected SQL in fake pool: \${sql}\`);
    },
    async end() {},
  };
}

async function registerUser(pool, email) {
  const { rows } = await pool.query(
    "INSERT INTO users (email, role) VALUES ($1, $2) RETURNING id, email, role",
    [email, "student"],
  );
  return rows[0];
}

describe("registerUser (integration)", () => {
  let pool;
  before(() => {
    pool = createFakePool(); // in CI: new Pool({ connectionString: TEST_DATABASE_URL })
  });
  after(async () => {
    await pool.end();
  });

  it("registers a new user and reads it back by id", async () => {
    // Unique per run: no collision with parallel tests or previous runs.
    const email = \`user-\${randomUUID()}@example.com\`;
    const created = await registerUser(pool, email);
    assert.equal(created.email, email);

    const { rows } = await pool.query(
      "SELECT id, email, role FROM users WHERE id = $1",
      [created.id],
    );
    assert.deepEqual(rows[0], created);
  });

  it("rejects a duplicate email via the UNIQUE constraint", async () => {
    const email = \`dup-\${randomUUID()}@example.com\`;
    await registerUser(pool, email);
    await assert.rejects(
      () => registerUser(pool, email),
      (err) => err.code === "23505",
    );
  });
});`,
          explanation: {
            ar: "كان التقلب سببه تنازع اختبارات متوازية على البريد الثابت نفسه وافتراض قاعدة فارغة؛ فالبريد الفريد لكل تشغيل والقراءة بالمعرّف المنشأ يزيلان التنازع والافتراض معًا، ويبقى اختبار قيد `UNIQUE` الحقيقي ممكنًا دون أي مسح شامل.",
            en: "The flakiness came from parallel tests contending for the same fixed email and assuming an empty database; a unique email per run plus read-back by created id removes both the contention and the assumption, while still exercising the real `UNIQUE` constraint with no global truncation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وزّع الجهد وفق هرم الاختبار واختبر كل سلوك في أدنى طبقة تستطيع كشفه: وحدة للمنطق، تكامل للحدود، وشامل قليل للرحلات الحرجة.",
      "شغّل خادم الاختبار على منفذ عابر `listen(0)` واختبر عقد HTTP كاملًا: الحالة والترويسات والجسم ومسارات الخطأ.",
      "كل اختبار يملك بياناته بمعرّفات فريدة، والخدمات عابرة معزولة مع حارس يمنع لمس قواعد غير مخصصة للاختبار.",
      "الاختبار المتقلب يُشخّص ويُصلح من جذره — زمن أو ترتيب أو حالة مشتركة أو سباق — ولا يُخفى بإعادة التشغيل.",
      "خط CI الحتمي يثبّت بملف قفل مجمّد ويفحص التنسيق والأنواع ثم يشغّل الاختبارات وبوابة التغطية بأسرار أقل صلاحية.",
    ],
    takeawaysEn: [
      "Distribute effort by the test pyramid and test each behavior at the lowest layer that can detect it: unit for logic, integration for boundaries, few end-to-end for critical journeys.",
      "Boot the test server on an ephemeral port with `listen(0)` and verify the full HTTP contract: status, headers, body, and error paths.",
      "Every test owns its data through unique identifiers, services are ephemeral and isolated, and a guard prevents touching non-test databases.",
      "Flaky tests are diagnosed and fixed at the root—time, ordering, shared state, or races—never hidden by retries.",
      "A deterministic CI pipeline installs from a frozen lockfile, lints and type-checks, then runs tests behind a coverage gate with least-privilege secrets.",
    ],
    glossary: [
      {
        term: "Integration Test",
        definition: {
          ar: "اختبار يشغّل مكونات حقيقية متعاونة (خادم HTTP وقاعدة بيانات مثلًا) ويتحقق من السلوك عند الحدود بينها.",
          en: "A test running real cooperating components (such as an HTTP server and a database) and verifying behavior at their boundaries.",
        },
      },
      {
        term: "Test Pyramid",
        definition: {
          ar: "نموذج لتوزيع الاختبارات: وحدة كثيرة سريعة في القاعدة، تكامل أقل في الوسط، وشاملة قليلة جدًا في القمة.",
          en: "A model for distributing tests: many fast unit tests at the base, fewer integration tests in the middle, very few end-to-end tests at the top.",
        },
      },
      {
        term: "Ephemeral Port",
        definition: {
          ar: "منفذ حر يختاره نظام التشغيل عند الاستماع على المنفذ `0`، يمنع تصادم الاختبارات المتوازية على منفذ ثابت.",
          en: "A free port chosen by the operating system when listening on port `0`, preventing parallel tests from colliding on a fixed port.",
        },
      },
      {
        term: "Contract Testing",
        definition: {
          ar: "تثبيت شكل واجهة API المتفق عليه مع مستهلكيها باختبارات تؤكد الحقول وأنواعها ودلالات أكواد الحالة.",
          en: "Pinning the API shape agreed with consumers through tests asserting fields, types, and status-code semantics.",
        },
      },
      {
        term: "Flaky Test",
        definition: {
          ar: "اختبار ينجح ويفشل دون تغيير في الشيفرة بسبب الزمن أو الترتيب أو الحالة المشتركة أو سباقات التزامن.",
          en: "A test that passes and fails with no code change due to time, ordering, shared state, or race conditions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// complete-integration-demo.mjs (Node.js 22 LTS ESM)
// Boots a real HTTP server on an ephemeral port and tests it with fetch.
import { createServer } from "node:http";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

// --- App factory: dependencies injected, not yet listening ---
function createApp({ store }) {
  return createServer(async (req, res) => {
    const send = (status, payload, headers = {}) => {
      res.writeHead(status, { "content-type": "application/json", ...headers });
      res.end(JSON.stringify(payload));
    };
    const url = new URL(req.url, "http://127.0.0.1");

    if (req.method === "POST" && url.pathname === "/enrollments") {
      let raw = "";
      for await (const chunk of req) raw += chunk;
      let body;
      try {
        body = JSON.parse(raw);
      } catch {
        return send(400, { error: "invalid-json" });
      }
      if (typeof body.email !== "string" || !body.email.includes("@")) {
        return send(400, { error: "valid-email-required" });
      }
      for (const record of store.values()) {
        if (record.email === body.email) {
          return send(409, { error: "already-enrolled" });
        }
      }
      const record = { id: randomUUID(), email: body.email };
      store.set(record.id, record);
      return send(201, record, { location: \`/enrollments/\${record.id}\` });
    }

    const match = url.pathname.match(/^\\/enrollments\\/([\\w-]+)$/);
    if (req.method === "GET" && match) {
      const record = store.get(match[1]);
      return record ? send(200, record) : send(404, { error: "not-found" });
    }
    return send(404, { error: "not-found" });
  });
}

// --- Boot on an ephemeral port: the OS picks a free one ---
const server = createApp({ store: new Map() });
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const baseUrl = \`http://127.0.0.1:\${server.address().port}\`;
console.log("Test server listening at", baseUrl);

const request = (path, options = {}) =>
  fetch(\`\${baseUrl}\${path}\`, { ...options, signal: AbortSignal.timeout(2_000) });

try {
  // Unique data per run: parallel-safe by construction.
  const email = \`student-\${randomUUID()}@example.com\`;

  const created = await request("/enrollments", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email }),
  });
  assert.equal(created.status, 201);
  const record = await created.json();
  assert.equal(created.headers.get("location"), \`/enrollments/\${record.id}\`);
  console.log("Created enrollment:", record);

  const duplicate = await request("/enrollments", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email }),
  });
  assert.equal(duplicate.status, 409);
  console.log("Duplicate enrollment rejected with 409:", await duplicate.json());

  const invalid = await request("/enrollments", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "not-an-email" }),
  });
  assert.equal(invalid.status, 400);
  console.log("Invalid email rejected with 400:", await invalid.json());

  const fetched = await request(\`/enrollments/\${record.id}\`);
  assert.equal(fetched.status, 200);
  assert.deepEqual(await fetched.json(), record);
  console.log("Read-back by id matches the created record.");
  console.log("All integration assertions passed.");
} finally {
  server.closeAllConnections();
  await new Promise((resolve) => server.close(resolve));
  console.log("Server closed cleanly; process can exit.");
}`,
    quiz: [
      {
        questionAr:
          "نجحت كل اختبارات الوحدة بعد إعادة تسمية عمود في PostgreSQL، لكن أول طلب إنتاجي انهار. ما الدرس الهندسي؟",
        questionEn:
          "All unit tests passed after renaming a PostgreSQL column, yet the first production request crashed. What is the engineering lesson?",
        optionsAr: [
          "اختبارات الوحدة عديمة القيمة ويجب حذفها كلها.",
          "البدائل لا تكشف أخطاء الحدود الحقيقية؛ يلزم اختبار تكامل يضرب نقطة النهاية وقاعدة البيانات الفعلية.",
          "إعادة تسمية الأعمدة ممنوعة دائمًا في قواعد البيانات الإنتاجية.",
          "الحل هو رفع تغطية اختبارات الوحدة إلى نسبة كاملة.",
        ],
        optionsEn: [
          "Unit tests are worthless and should all be deleted.",
          "Doubles cannot reveal real boundary errors; an integration test hitting the endpoint and the actual database is required.",
          "Renaming columns is always forbidden in production databases.",
          "The fix is raising unit-test coverage to one hundred percent.",
        ],
        answer: 1,
        explanationAr:
          "اختبارات الوحدة تتحقق من المنطق عبر بدائل، فلا ترى SQL الحقيقي ولا قيود القاعدة؛ اختبار التكامل وحده يغطي هذا الحد.",
        explanationEn:
          "Unit tests verify logic through doubles and never see real SQL or database constraints; only an integration test covers that boundary.",
      },
      {
        questionAr:
          "لماذا يستمع خادم الاختبار على المنفذ `0` بدل منفذ ثابت مثل `3000`؟",
        questionEn:
          "Why does the test server listen on port `0` instead of a fixed port such as `3000`?",
        optionsAr: [
          "لأن نظام التشغيل يختار منفذًا حرًا، فلا تتصادم الاختبارات المتوازية ولا تعتمد على بيئة الجهاز.",
          "لأن المنفذ `0` أسرع في معالجة الطلبات من بقية المنافذ.",
          "لأن `fetch` لا يعمل إلا مع المنفذ `0` في Node.js 22.",
          "لأن المنافذ الثابتة محجوزة لخوادم الإنتاج فقط قانونيًا.",
        ],
        optionsEn: [
          "Because the operating system picks a free port, so parallel tests never collide and do not depend on machine state.",
          "Because port `0` processes requests faster than other ports.",
          "Because `fetch` only works with port `0` in Node.js 22.",
          "Because fixed ports are legally reserved for production servers.",
        ],
        answer: 0,
        explanationAr:
          "المنفذ العابر يزيل مصدرًا كاملًا للتقلب: تصادم `EADDRINUSE` بين اختبارات متوازية أو خادم تطوير يعمل على الجهاز نفسه.",
        explanationEn:
          "An ephemeral port removes an entire flakiness source: `EADDRINUSE` collisions between parallel tests or a dev server on the same machine.",
      },
      {
        questionAr:
          "اختبار تسجيل يفشل مرة من كل عشر مرات عند التشغيل المتوازي فقط. ما التشخيص والعلاج الأرجح؟",
        questionEn:
          "A registration test fails roughly one run in ten, only under parallel execution. What is the most likely diagnosis and cure?",
        optionsAr: [
          "المعالج بطيء؛ العلاج رفع مهلة الاختبار إلى عشر دقائق.",
          "تنازع على حالة مشتركة كبريد ثابت أو سجل مشترك؛ العلاج معرّفات فريدة لكل اختبار وعزل بياناته.",
          "مشغّل `node:test` معطوب؛ العلاج العودة إلى مكتبة اختبار خارجية.",
          "قاعدة البيانات تحتاج فهارس إضافية لتسريع الاستعلامات.",
        ],
        optionsEn: [
          "The CPU is slow; the cure is raising the test timeout to ten minutes.",
          "Contention over shared state such as a fixed email or shared row; the cure is unique identifiers per test and data isolation.",
          "The `node:test` runner is broken; the cure is returning to an external test library.",
          "The database needs extra indexes to speed up queries.",
        ],
        answer: 1,
        explanationAr:
          "الفشل المرتبط بالتوازي وحده بصمة كلاسيكية للحالة المشتركة؛ العزل بالمعرّفات الفريدة يزيل التنازع دون التضحية بسرعة التوازي.",
        explanationEn:
          "Failure correlated only with parallelism is the classic fingerprint of shared state; isolation via unique identifiers removes contention without sacrificing parallel speed.",
      },
      {
        questionAr:
          "لماذا يثبّت خط CI التبعيات بأمر مجمّد ملف القفل (`--frozen-lockfile`) بدل تثبيت عادي؟",
        questionEn:
          "Why does CI install dependencies with a frozen lockfile (`--frozen-lockfile`) instead of a plain install?",
        optionsAr: [
          "لأنه يثبّت التبعيات بسرعة أكبر عبر تخطي التحقق من السلامة.",
          "لأنه يحدّث التبعيات تلقائيًا إلى أحدث إصداراتها عند كل تشغيل.",
          "لأنه يضمن تثبيت الإصدارات الدقيقة المسجلة في ملف القفل ويفشل عند أي انحراف، فتكون النتيجة حتمية قابلة للتكرار.",
          "لأنه يلغي الحاجة إلى ملف قفل في المستودع أصلًا.",
        ],
        optionsEn: [
          "Because it installs faster by skipping integrity verification.",
          "Because it automatically updates dependencies to their latest versions on every run.",
          "Because it installs the exact versions recorded in the lockfile and fails on any drift, making results deterministic and reproducible.",
          "Because it removes the need for a lockfile in the repository at all.",
        ],
        answer: 2,
        explanationAr:
          "التثبيت العادي قد يحدّث ملف القفل صامتًا فيختبر CI شيفرة مختلفة عما اختبرته محليًا؛ التجميد يجعل البيئتين متطابقتين أو يفشل بصوت عالٍ.",
        explanationEn:
          "A plain install can silently update the lockfile, so CI tests different code than you tested locally; freezing makes both environments identical or fails loudly.",
      },
    ],
  },
  {
    slug: "nodejs-observability-logging-metrics-tracing",
    titleAr: "قابلية المراقبة: السجلات المنظّمة والمقاييس والتتبع وفحوص الصحة",
    titleEn:
      "Observability: structured logging, metrics, tracing, and health checks",
    summaryAr:
      "بناء قابلية مراقبة (`Observability`) إنتاجية لخدمات Node.js 22 تجيب عن سؤال «ماذا يحدث داخل النظام الآن؟» دون إعادة نشر: سجلات منظّمة بصيغة JSON مع مستويات خطورة ومعرّفات ارتباط (`Correlation IDs`) تنتشر عبر الطلب كاملًا بواسطة `AsyncLocalStorage`، قواعد صارمة لعدم تسجيل الأسرار والبيانات الشخصية، مقاييس (`Metrics`) وفق نموذجي RED وUSE مع مدرّجات تكرارية (`Histograms`) ونسب مئوية `p95`/`p99` بدل المتوسطات المضللة، مفاهيم التتبع الموزع (`Distributed Tracing`) في OpenTelemetry من آثار وامتدادات وانتشار سياق دون اختراع واجهات، قنوات التشخيص المدمجة `diagnostics_channel`، والتمييز الحاسم بين فحص الحياة `/healthz` وفحص الجاهزية `/readyz` مع تنبيهات على الأعراض التي يراها المستخدم لا على الأسباب الداخلية.",
    summaryEn:
      "Building production observability for Node.js 22 services that answers “what is happening inside the system right now?” without redeploying: structured JSON logging with severity levels and correlation IDs propagated across the whole request via `AsyncLocalStorage`, strict rules against logging secrets and personal data, metrics following the RED and USE models with histograms and `p95`/`p99` percentiles instead of misleading averages, OpenTelemetry distributed-tracing concepts—traces, spans, and context propagation—without inventing APIs, the built-in `diagnostics_channel`, and the critical distinction between `/healthz` liveness and `/readyz` readiness checks with alerting on user-visible symptoms rather than internal causes.",
    duration: "135 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/async_context.html",
    prerequisitesAr: [
      "بناء خوادم HTTP وواجهات REST في Node.js 22 مع فهم دورة الطلب والوسائط من الوحدة الثانية.",
      "معرفة `async`/`await` وسلسلة الاستدعاءات غير المتزامنة، ولماذا تضيع المتغيرات العامة بين الطلبات المتزامنة.",
      "إلمام بأساسيات النشر: موازن أحمال أو منسّق حاويات يرسل حركة المرور إلى نسخ متعددة من الخدمة.",
    ],
    prerequisitesEn: [
      "Building HTTP servers and REST APIs in Node.js 22 with the request lifecycle and middleware from Unit 2.",
      "Understanding `async`/`await` and async call chains, and why global variables get mixed up between concurrent requests.",
      "Basic deployment literacy: a load balancer or container orchestrator sending traffic to multiple service replicas.",
    ],
    objectivesAr: [
      "كتابة سجلات منظّمة JSON بمستويات خطورة ومعرّف ارتباط واحد يرافق الطلب من الدخول حتى الاستجابة عبر `AsyncLocalStorage`.",
      "تطبيق قواعد منع تسجيل الأسرار والبيانات الشخصية مع تنقيح (`Redaction`) الحقول الحساسة قبل الكتابة.",
      "تصميم مقاييس RED للخدمات وUSE للموارد، وقراءة زمن الاستجابة بالمدرّجات والنسب `p95`/`p99` لا بالمتوسط.",
      "شرح مفاهيم OpenTelemetry: الأثر والامتداد وانتشار السياق، ومتى يكفي `diagnostics_channel` المدمج.",
      "تنفيذ `/healthz` للحياة و`/readyz` للجاهزية بفصل صحيح، وبناء تنبيهات على الأعراض المرئية للمستخدم.",
    ],
    objectivesEn: [
      "Write structured JSON logs with severity levels and one correlation ID following the request from entry to response via `AsyncLocalStorage`.",
      "Apply rules preventing secret and personal-data logging, with redaction of sensitive fields before writing.",
      "Design RED metrics for services and USE metrics for resources, reading latency through histograms and `p95`/`p99` instead of averages.",
      "Explain OpenTelemetry concepts—trace, span, context propagation—and when the built-in `diagnostics_channel` suffices.",
      "Implement `/healthz` liveness and `/readyz` readiness with correct separation, and alert on user-visible symptoms.",
    ],
    explanationAr: [
      "تخيّل مكالمة الساعة الثالثة فجرًا: «الموقع بطيء والمستخدمون يشتكون». دون قابلية مراقبة، أنت أعمى: لا تعرف أي نقطة نهاية بطيئة، ولا منذ متى، ولا هل المشكلة في قاعدة البيانات أم في شيفرتك أم في خدمة خارجية. **قابلية المراقبة (`Observability`)** هي قدرة النظام على الإجابة عن أسئلة جديدة حول حالته الداخلية من مخرجاته الخارجية فقط، دون إعادة نشر أو إضافة طباعة مؤقتة. وتقوم عمليًا على ثلاث ركائز متكاملة: **السجلات (`Logs`)** تجيب «ماذا حدث في هذا الطلب تحديدًا؟»، و**المقاييس (`Metrics`)** تجيب «كيف يتصرف النظام ككل عبر الزمن؟»، و**التتبع (`Traces`)** يجيب «أين قضى هذا الطلب وقته عبر الخدمات؟». إتقان الركائز الثلاث — لا شراء أداة بعينها — هو المهارة التي يبنيها هذا الدرس.",
      'تبدأ الركيزة الأولى بـ**السجلات المنظّمة (`Structured Logging`)**: بدل نص حر مثل `console.log("user logged in")` لا تستطيع الآلات تحليله، اكتب كل سجل كائن JSON واحدًا فيه الطابع الزمني والمستوى والرسالة وحقول منظّمة (`userId` و`durationMs` و`statusCode`). عندها تصبح الأسئلة قابلة للاستعلام: «كل أخطاء `5xx` في آخر ساعة مجمّعة حسب نقطة النهاية». وترتّب **مستويات الخطورة** الضجيج: `debug` للتطوير، و`info` للأحداث الطبيعية المهمة، و`warn` لما يستحق الانتباه دون فشل، و`error` للفشل الفعلي. والعنصر الذي يربط كل شيء هو **معرّف الارتباط (`Correlation ID` / `Request ID`)**: معرّف فريد يُولّد أو يُستقبل عند دخول الطلب ويرافق كل سجل ينتجه، فيمكنك إعادة بناء قصة طلب واحد من آلاف السجلات المتداخلة. وفي Node.js ينتشر هذا المعرّف عبر سلسلة الاستدعاءات غير المتزامنة دون تمريره يدويًا في كل دالة بواسطة **`AsyncLocalStorage`** من وحدة `node:async_hooks`.',
      "أما **المقاييس** فهي أرقام مجمّعة عبر الزمن، وتصميمها الجيد يتبع نموذجين مجرّبين: **RED** لكل خدمة أو نقطة نهاية — المعدل (`Rate`: طلبات في الثانية)، والأخطاء (`Errors`: نسبة الفشل)، والمدة (`Duration`: توزيع زمن الاستجابة) — و**USE** لكل مورد — الاستخدام (`Utilization`)، والتشبع (`Saturation`: طول الطوابير)، والأخطاء. والنقطة الإحصائية الحاسمة هي أن **المتوسط يكذب**: إذا استجاب 99 طلبًا في 10ms وطلب واحد في 10 ثوانٍ، فالمتوسط 110ms يبدو مقبولًا بينما عانى مستخدم من تجربة كارثية. لذلك تُقاس المدة بـ**مدرّجات تكرارية (`Histograms`)** تتيح حساب النسب المئوية: `p95` يعني أن 95% من الطلبات أسرع من هذه القيمة، و`p99` يكشف ذيل البطء الذي يصيب أكثر المستخدمين نشاطًا تحديدًا، لأن من يرسل طلبات أكثر يصادف الذيل أكثر.",
      "وتكمل **التتبعات الموزعة** الصورة حين يعبر الطلب خدمات متعددة: فالأثر (`Trace`) شجرة من الامتدادات (`Spans`)، كل امتداد عملية موقوتة (استعلام قاعدة بيانات، استدعاء HTTP خارجي) لها بداية ونهاية وسمات. المعيار المفتوح لهذا كله هو **OpenTelemetry**: مفاهيمه الأساسية هي انتشار السياق (`Context Propagation`) عبر ترويسات مثل `traceparent` حتى تتصل امتدادات الخدمات المختلفة في أثر واحد، وأخذ العينات (`Sampling`) للاحتفاظ بجزء من الآثار فقط تحت الحمل العالي. وداخل عملية Node.js واحدة، توفر الوحدة المدمجة **`diagnostics_channel`** قنوات نشر واشتراك خفيفة تنشر عليها المكتبات والأطر أحداثًا تشخيصية دون اقتران مباشر. وأخيرًا تترجم فحوص الصحة كل هذا إلى قرارات آلية: `/healthz` يجيب «هل العملية حية؟» و`/readyz` يجيب «هل تستطيع استقبال حركة مرور الآن؟»، والخلط بينهما يحوّل عطل قاعدة بيانات مؤقتًا إلى حلقة إعادة تشغيل لا نهائية، كما سنرى.",
    ],
    explanationEn: [
      "Imagine the 3 a.m. phone call: “the site is slow and users are complaining.” Without observability you are blind: you do not know which endpoint is slow, since when, or whether the problem is the database, your code, or an external service. **Observability** is a system's ability to answer new questions about its internal state from its external outputs alone, without redeploying or adding temporary print statements. In practice it rests on three complementary pillars: **logs** answer “what happened in this specific request?”, **metrics** answer “how is the system as a whole behaving over time?”, and **traces** answer “where did this request spend its time across services?”. Mastering the three pillars—not buying a particular tool—is the skill this lesson builds.",
      'The first pillar starts with **structured logging**: instead of free text like `console.log("user logged in")` that machines cannot analyze, write each log entry as one JSON object carrying timestamp, level, message, and structured fields (`userId`, `durationMs`, `statusCode`). Questions then become queryable: “all `5xx` errors in the last hour grouped by endpoint.” **Severity levels** sort the noise: `debug` for development, `info` for important normal events, `warn` for what deserves attention without failure, and `error` for actual failures. The element tying everything together is the **correlation ID (request ID)**: a unique identifier generated or accepted when the request enters and attached to every log line it produces, so one request\'s story can be reconstructed from thousands of interleaved lines. In Node.js this ID propagates through the async call chain without manual passing into every function, via **`AsyncLocalStorage`** from `node:async_hooks`.',
      "**Metrics** are numbers aggregated over time, and good design follows two battle-tested models: **RED** for every service or endpoint—Rate (requests per second), Errors (failure ratio), Duration (latency distribution)—and **USE** for every resource—Utilization, Saturation (queue lengths), Errors. The decisive statistical point is that **the average lies**: if 99 requests answer in 10ms and one takes 10 seconds, the 110ms average looks acceptable while one user suffered a catastrophic experience. Duration is therefore measured with **histograms** enabling percentiles: `p95` means 95% of requests were faster than that value, and `p99` exposes the slow tail that hits your most active users specifically, because whoever sends more requests meets the tail more often.",
      "**Distributed tracing** completes the picture when a request crosses multiple services: a trace is a tree of spans, each span a timed operation (a database query, an outbound HTTP call) with start, end, and attributes. The open standard for all of this is **OpenTelemetry**: its core concepts are context propagation via headers such as `traceparent` so spans from different services join into one trace, and sampling to retain only a fraction of traces under high load. Inside a single Node.js process, the built-in **`diagnostics_channel`** module provides lightweight publish/subscribe channels on which libraries and frameworks emit diagnostic events without direct coupling. Finally, health checks translate all of this into automated decisions: `/healthz` answers “is the process alive?” and `/readyz` answers “can it accept traffic right now?”, and confusing the two turns a temporary database outage into an infinite restart loop, as we will see.",
    ],
    sections: [
      {
        title: {
          ar: "سجلات JSON منظّمة ومعرّفات ارتباط عبر `AsyncLocalStorage` وتنقيح الأسرار",
          en: "Structured JSON logs, correlation IDs via `AsyncLocalStorage`, and secret redaction",
        },
        paragraphs: {
          ar: [
            "يعمل `AsyncLocalStorage` كمتغير «عام لكل طلب»: تنشئ مخزنًا واحدًا، وتغلّف معالجة الطلب داخل `als.run(context, handler)`، فتقرأ أي دالة في سلسلة الاستدعاءات — مهما عمقت ومهما تفرعت الوعود — السياق نفسه عبر `als.getStore()` دون تمريره في تواقيع الدوال. هذا هو الأساس الذي تبني عليه مكتبات التسجيل والتتبع في منظومة Node.js كلها. وعند دخول الطلب، اقبل معرّف ارتباط واردًا من ترويسة `x-request-id` إن وجد وطابق صيغة آمنة (حتى تتصل سجلات الوكيل والخدمة)، وإلا ولّد `randomUUID` جديدًا، وأعد المعرّف في ترويسة الاستجابة حتى يستطيع المستخدم أو الدعم الإشارة إليه عند الإبلاغ عن مشكلة.",
            "والقاعدة الأمنية غير القابلة للتفاوض: **السجلات تُنسخ وتُحفظ وتُقرأ من فرق واسعة، فعاملها كبيانات شبه عامة**. لا تسجل أبدًا كلمات المرور أو رموز الجلسات أو مفاتيح API أو ترويسة `Authorization` أو أجسام طلبات كاملة قد تحمل بيانات شخصية. عمليًا يعني ذلك قائمة سماح للحقول المسجلة لا قائمة منع، وتنقيحًا (`Redaction`) تلقائيًا يستبدل قيم المفاتيح الحساسة بـ`[REDACTED]` قبل الكتابة مهما كان مصدرها. سيناريو واقعي متكرر: مطوّر يسجل جسم طلب تسجيل الدخول كاملًا لتصحيح عطل، فتستقر كلمات مرور المستخدمين بنص صريح في نظام سجلات يُحتفظ به لشهور — خرق أمني كامل سببه سطر تصحيح واحد.",
          ],
          en: [
            "`AsyncLocalStorage` works like a “global per request”: you create one store, wrap request handling in `als.run(context, handler)`, and any function in the call chain—however deep, however the promises branch—reads the same context via `als.getStore()` without it appearing in function signatures. This is the foundation on which logging and tracing libraries across the Node.js ecosystem are built. On request entry, accept an incoming correlation ID from the `x-request-id` header if present and matching a safe format (so proxy and service logs join up), otherwise generate a fresh `randomUUID`, and return the ID in the response header so users or support can reference it when reporting a problem.",
            "The non-negotiable security rule: **logs are copied, retained, and read by wide teams, so treat them as semi-public data**. Never log passwords, session tokens, API keys, the `Authorization` header, or full request bodies that may carry personal data. In practice that means an allowlist of logged fields rather than a denylist, plus automatic redaction replacing sensitive key values with `[REDACTED]` before writing, whatever their source. A recurring real scenario: a developer logs the full login request body to debug a failure, and user passwords settle in plaintext in a log system retained for months—a complete security breach caused by one debug line.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// logger.mjs — structured JSON logging with correlation IDs (Node.js 22)
import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";

const als = new AsyncLocalStorage();
const LEVELS = { debug: 10, info: 20, warn: 30, error: 40 };
const MIN_LEVEL = LEVELS[process.env.LOG_LEVEL ?? "info"] ?? LEVELS.info;

const SENSITIVE_KEYS = new Set([
  "password", "token", "sessiontoken", "authorization",
  "apikey", "api_key", "secret", "cookie",
]);

function redact(value, depth = 0) {
  if (depth > 4 || value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map((item) => redact(item, depth + 1));
  const out = {};
  for (const [key, val] of Object.entries(value)) {
    out[key] = SENSITIVE_KEYS.has(key.toLowerCase())
      ? "[REDACTED]"
      : redact(val, depth + 1);
  }
  return out;
}

function write(level, msg, fields = {}) {
  if (LEVELS[level] < MIN_LEVEL) return;
  const context = als.getStore() ?? {};
  const entry = {
    ts: new Date().toISOString(),
    level,
    msg,
    requestId: context.requestId,
    userId: context.userId,
    ...redact(fields),
  };
  // One JSON object per line: machines parse it, humans grep it.
  const line = JSON.stringify(entry);
  if (level === "error") console.error(line);
  else console.log(line);
}

export const logger = {
  debug: (msg, fields) => write("debug", msg, fields),
  info: (msg, fields) => write("info", msg, fields),
  warn: (msg, fields) => write("warn", msg, fields),
  error: (msg, fields) => write("error", msg, fields),
};

// Wrap each HTTP request: context flows through every await automatically.
export function withRequestContext(req, res, handler) {
  const incoming = req.headers["x-request-id"];
  const requestId =
    typeof incoming === "string" && /^[\\w-]{8,64}$/.test(incoming)
      ? incoming
      : randomUUID();
  res.setHeader("x-request-id", requestId);
  return als.run({ requestId }, () => handler(req, res));
}

export function setContextUser(userId) {
  const store = als.getStore();
  if (store) store.userId = userId;
}`,
          explanation: {
            ar: "يجمع المسجّل ثلاث طبقات: سياق طلب ينتشر بـ`AsyncLocalStorage` دون تمرير يدوي، تنقيح تلقائي للمفاتيح الحساسة في أي عمق، وإخراج JSON بسطر واحد لكل حدث مع تصفية حسب المستوى. لاحظ قبول معرّف الارتباط الوارد بعد التحقق من صيغته وإعادته في الاستجابة.",
            en: "The logger layers three mechanisms: request context propagating via `AsyncLocalStorage` with no manual passing, automatic redaction of sensitive keys at any depth, and one-JSON-object-per-line output filtered by level. Note the validated acceptance of an incoming correlation ID and its return in the response.",
          },
          expectedOutput: `{"ts":"2026-12-26T19:00:00.000Z","level":"info","msg":"request completed","requestId":"9f2c...","userId":"u_42","method":"POST","path":"/login","statusCode":200,"durationMs":38}
{"ts":"2026-12-26T19:00:01.000Z","level":"warn","msg":"login failed","requestId":"b71a...","email":"sara@example.com","password":"[REDACTED]"}`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: السجل الذي يحمل سرًا هو تسريب مؤجل",
            en: "Security: a log line carrying a secret is a delayed leak",
          },
          body: {
            ar: "السجلات تُشحن إلى أنظمة خارجية وتُحتفظ بها طويلًا وتُقرأ من فرق كثيرة، فأي كلمة مرور أو رمز يصل إليها يجب اعتباره مسرّبًا وتدويره. امنع ذلك هيكليًا بقائمة سماح للحقول وتنقيح تلقائي، لا بانتباه المطوّر وحده.",
            en: "Logs are shipped to external systems, retained for long periods, and read by many teams, so any password or token reaching them must be treated as leaked and rotated. Prevent it structurally with a field allowlist and automatic redaction, not developer vigilance alone.",
          },
        },
      },
      {
        title: {
          ar: "المقاييس: RED وUSE والمدرّجات التكرارية والنسب المئوية",
          en: "Metrics: RED, USE, histograms, and percentiles",
        },
        paragraphs: {
          ar: [
            "تُبنى المقاييس من ثلاث لبنات: **العدادات (`Counters`)** التي لا تزيد إلا صعودًا (عدد الطلبات، عدد الأخطاء) ويُشتق منها المعدل، و**المقاييس اللحظية (`Gauges`)** التي تصعد وتهبط (الاتصالات المفتوحة، حجم الطابور، ذاكرة العملية)، و**المدرّجات التكرارية (`Histograms`)** التي توزع القيم على حزم (`Buckets`) لاشتقاق النسب المئوية لاحقًا. قرار تصميمي حاسم: **وسوم (`Labels`) المقاييس يجب أن تكون محدودة العدد** — نقطة النهاية ورمز الحالة واسم الخدمة وسوم جيدة، بينما معرّف المستخدم أو معرّف الطلب وسوم كارثية لأن كل قيمة جديدة تنشئ سلسلة زمنية جديدة حتى ينفجر نظام المقاييس (`Cardinality Explosion`). التفاصيل عالية التعدد مكانها السجلات والآثار، لا المقاييس.",
            "سيناريو قراري يوضح قيمة النسب المئوية: لوحة مراقبة تعرض متوسط زمن استجابة 120ms فتبدو الخدمة سليمة، بينما `p99` عند 4 ثوانٍ يعني أن واحدًا من كل مئة طلب — وهم غالبًا أنشط مستخدميك — يعاني تجربة شبه معطلة. لذلك تُبنى أهداف مستوى الخدمة (`SLO`) على النسب لا المتوسطات: «99% من الطلبات أسرع من 300ms خلال 30 يومًا». وحين يتدهور `p99` دون المتوسط، ابحث عن أسباب الذيل الكلاسيكية: استعلام قاعدة بيانات بلا فهرس يصيب بيانات نادرة، تجميع قمامة (`GC`) طويل، إعادة محاولات متسلسلة، أو تشبع مجمع اتصالات يجعل طلبات قليلة تنتظر طويلًا.",
          ],
          en: [
            "Metrics are built from three primitives: **counters**, which only increase (request count, error count) and from which rates are derived; **gauges**, which rise and fall (open connections, queue depth, process memory); and **histograms**, which distribute values into buckets so percentiles can be derived later. A decisive design rule: **metric labels must be low-cardinality**—endpoint, status code, and service name are good labels, while user ID or request ID are catastrophic because every new value creates a new time series until the metrics system explodes (**cardinality explosion**). High-cardinality detail belongs in logs and traces, not metrics.",
            "A decision scenario shows why percentiles matter: a dashboard showing 120ms average latency looks healthy, while `p99` at 4 seconds means one in every hundred requests—usually your most active users—suffers a near-broken experience. Service-level objectives (SLOs) are therefore built on percentiles, not averages: “99% of requests faster than 300ms over 30 days.” When `p99` degrades while the average does not, hunt the classic tail causes: an unindexed database query hitting rare data, a long garbage-collection pause, cascading retries, or a saturated connection pool making a few requests wait a long time.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// metrics.mjs — RED metrics with a latency histogram (Node.js 22 ESM)
// In production, export these via your metrics library / OpenTelemetry;
// the shapes below are the concepts every such library implements.

const BUCKETS_MS = [5, 10, 25, 50, 100, 250, 500, 1000, 2500, 5000];

class Histogram {
  #counts = new Array(BUCKETS_MS.length + 1).fill(0); // last = +Inf
  #sum = 0;
  #total = 0;

  observe(valueMs) {
    this.#sum += valueMs;
    this.#total += 1;
    const index = BUCKETS_MS.findIndex((bound) => valueMs <= bound);
    this.#counts[index === -1 ? BUCKETS_MS.length : index] += 1;
  }

  // Approximate percentile from bucket counts (upper bound of the bucket).
  percentile(p) {
    if (this.#total === 0) return 0;
    const target = Math.ceil((p / 100) * this.#total);
    let seen = 0;
    for (let i = 0; i < this.#counts.length; i += 1) {
      seen += this.#counts[i];
      if (seen >= target) {
        return i < BUCKETS_MS.length ? BUCKETS_MS[i] : Infinity;
      }
    }
    return Infinity;
  }

  get count() {
    return this.#total;
  }
  get mean() {
    return this.#total === 0 ? 0 : this.#sum / this.#total;
  }
}

// RED per route template (low-cardinality label: "/courses/:id", never raw ids)
const routes = new Map();
function routeMetrics(route) {
  if (!routes.has(route)) {
    routes.set(route, { requests: 0, errors: 0, latency: new Histogram() });
  }
  return routes.get(route);
}

export function recordRequest(route, statusCode, durationMs) {
  const m = routeMetrics(route);
  m.requests += 1; // Rate (counter)
  if (statusCode >= 500) m.errors += 1; // Errors (counter)
  m.latency.observe(durationMs); // Duration (histogram)
}

export function snapshot() {
  const out = {};
  for (const [route, m] of routes) {
    out[route] = {
      requests: m.requests,
      errorRatio: m.requests === 0 ? 0 : m.errors / m.requests,
      meanMs: Math.round(m.latency.mean),
      p50Ms: m.latency.percentile(50),
      p95Ms: m.latency.percentile(95),
      p99Ms: m.latency.percentile(99),
    };
  }
  return out;
}

// USE gauges for process resources, sampled on an interval:
export function resourceGauges() {
  const memory = process.memoryUsage();
  return {
    heapUsedMb: Math.round(memory.heapUsed / 1024 / 1024),
    rssMb: Math.round(memory.rss / 1024 / 1024),
    uptimeSec: Math.round(process.uptime()),
  };
}`,
          explanation: {
            ar: "يطبق المثال نموذج RED لكل قالب مسار منخفض التعدد: عدادا طلبات وأخطاء ومدرّج زمن استجابة تُشتق منه النسب المئوية، مع مقاييس لحظية لموارد العملية وفق USE. لاحظ أن الوسم هو قالب المسار `/courses/:id` لا المعرّف الفعلي.",
            en: "The example implements RED per low-cardinality route template: request and error counters plus a latency histogram from which percentiles derive, alongside USE-style process resource gauges. Note the label is the route template `/courses/:id`, never the actual ID.",
          },
          expectedOutput: `{
  "/courses/:id": {
    "requests": 10240, "errorRatio": 0.004,
    "meanMs": 118, "p50Ms": 50, "p95Ms": 250, "p99Ms": 2500
  }
}
// Mean looks fine (118ms) while p99 exposes a 2.5s tail.`,
        },
        table: {
          title: {
            ar: "الركائز الثلاث: أي سؤال تجيب عنه كل ركيزة ومتى تستخدمها",
            en: "The three pillars: which question each answers and when to use it",
          },
          headers: {
            ar: [
              "الركيزة",
              "السؤال الذي تجيب عنه",
              "التعدد المسموح",
              "مثال قراري",
            ],
            en: [
              "Pillar",
              "Question it answers",
              "Allowed cardinality",
              "Decision example",
            ],
          },
          rows: [
            {
              cellsAr: [
                "السجلات (`Logs`)",
                "ماذا حدث في هذا الطلب أو الحدث تحديدًا؟",
                "عالٍ: معرّفات طلب ومستخدم في كل سطر",
                "إعادة بناء قصة طلب فاشل بمعرّف ارتباطه",
              ],
              cellsEn: [
                "Logs",
                "What happened in this specific request or event?",
                "High: request and user IDs on every line",
                "Reconstructing one failed request by its correlation ID",
              ],
            },
            {
              cellsAr: [
                "المقاييس (`Metrics`)",
                "كيف يتصرف النظام ككل عبر الزمن؟",
                "منخفض صارم: مسار وحالة وخدمة فقط",
                "تنبيه حين تتجاوز نسبة أخطاء `5xx` حدًا لدقائق",
              ],
              cellsEn: [
                "Metrics",
                "How is the system as a whole behaving over time?",
                "Strictly low: route, status, service only",
                "Alerting when the `5xx` error ratio breaches a threshold for minutes",
              ],
            },
            {
              cellsAr: [
                "الآثار (`Traces`)",
                "أين قضى الطلب وقته عبر الخدمات؟",
                "عالٍ: امتداد لكل عملية بسماتها",
                "اكتشاف أن 80% من زمن الطلب في استعلام واحد",
              ],
              cellsEn: [
                "Traces",
                "Where did the request spend its time across services?",
                "High: a span per operation with attributes",
                "Discovering 80% of request time sits in one query",
              ],
            },
            {
              cellsAr: [
                "فحوص الصحة (`Health`)",
                "هل أرسل حركة مرور إلى هذه النسخة الآن؟",
                "ثنائي: حي/جاهز أو لا",
                "إخراج نسخة فقدت اتصال قاعدة البيانات من الموازن",
              ],
              cellsEn: [
                "Health checks",
                "Should traffic go to this replica right now?",
                "Binary: alive/ready or not",
                "Removing a replica that lost its database connection from the balancer",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التتبع و`diagnostics_channel` وفحصا الحياة والجاهزية والتنبيه على الأعراض",
          en: "Tracing, `diagnostics_channel`, liveness vs readiness, and symptom alerting",
        },
        paragraphs: {
          ar: [
            "في **OpenTelemetry** — المعيار المفتوح الذي تتبناه أدوات التتبع الحديثة — الأثر شجرة امتدادات يربطها معرّف أثر واحد (`Trace ID`)، وينتشر السياق بين الخدمات عبر ترويسة `traceparent` القياسية فتتصل امتدادات الواجهة والخادم وقاعدة البيانات في قصة واحدة. ولأن تسجيل كل أثر تحت حمل عالٍ مكلف، تُستخدم **العينات (`Sampling`)**: الاحتفاظ بنسبة من الآثار الطبيعية وبكل الآثار الخاطئة أو البطيئة إن أمكن. لا تحتاج في هذه المرحلة حفظ واجهات مكتبة بعينها؛ المهم فهم النموذج: امتداد لكل عملية ذات معنى، سمات منظّمة بلا أسرار، وسياق ينتشر عبر الحدود. وداخل العملية الواحدة، تتيح **`diagnostics_channel`** المدمجة في Node.js نشر أحداث تشخيصية على قنوات مسماة تشترك فيها أدوات المراقبة عند الحاجة فقط، فلا تدفع الشيفرة كلفة القياس حين لا يستمع أحد (`channel.hasSubscribers`).",
            "أما فحصا الصحة فالخلط بينهما من أخطر أخطاء النشر: **`/healthz` (الحياة `Liveness`)** يجب أن يكون رخيصًا ومستقلًا عن التبعيات — يجيب `200` ما دامت العملية تستطيع الرد أصلًا، وفشله يعني «أعد تشغيل هذه النسخة». و**`/readyz` (الجاهزية `Readiness`)** يتحقق من التبعيات الحاسمة (قاعدة البيانات، Redis) بمهل قصيرة، وفشله يعني «أخرج هذه النسخة من موازن الأحمال مؤقتًا دون قتلها». سيناريو الكارثة الكلاسيكي: جعل فحص الحياة يعتمد على قاعدة البيانات، فعند تعطل القاعدة لدقيقة تفشل كل النسخ في فحص الحياة فتُعاد تشغيلها كلها معًا، وعند عودة القاعدة تضربها عاصفة إعادة اتصال وبذر متزامنة فتسقط مجددًا. وبالمثل تُبنى **التنبيهات على الأعراض** التي يراها المستخدم (نسبة أخطاء مرتفعة، `p99` متدهور) لا على كل سبب داخلي ممكن (معالج مرتفع، قرص ممتلئ جزئيًا)؛ فالأعراض تستحق إيقاظ إنسان، والأسباب مكانها لوحات التشخيص بعد الاستيقاظ.",
          ],
          en: [
            "In **OpenTelemetry**—the open standard modern tracing tools adopt—a trace is a tree of spans joined by one trace ID, and context propagates between services via the standard `traceparent` header so frontend, server, and database spans connect into one story. Because recording every trace under high load is expensive, **sampling** retains a fraction of normal traces and, where possible, all error or slow ones. At this stage you need not memorize a specific library's API; what matters is the model: a span per meaningful operation, structured attributes without secrets, and context propagating across boundaries. Inside a single process, Node.js's built-in **`diagnostics_channel`** lets code publish diagnostic events on named channels that monitoring tools subscribe to only when needed, so the code pays no measurement cost when nobody listens (`channel.hasSubscribers`).",
            "Confusing the two health checks is among the most dangerous deployment mistakes: **`/healthz` (liveness)** must be cheap and dependency-free—answering `200` as long as the process can respond at all, with failure meaning “restart this replica.” **`/readyz` (readiness)** checks critical dependencies (database, Redis) with short deadlines, with failure meaning “remove this replica from the load balancer temporarily without killing it.” The classic disaster scenario: making liveness depend on the database, so when the database hiccups for a minute every replica fails liveness and restarts simultaneously, and when the database returns, a synchronized reconnection-and-seeding storm knocks it down again. Likewise, **alerts are built on symptoms** users see (elevated error ratio, degrading `p99`), not on every possible internal cause (high CPU, partially full disk); symptoms deserve waking a human, causes belong on diagnostic dashboards after waking.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// health-and-diagnostics.mjs (Node.js 22 ESM)
import diagnosticsChannel from "node:diagnostics_channel";

// --- diagnostics_channel: publish only when someone is listening ---
const queryChannel = diagnosticsChannel.channel("sanad:db:query");

export async function timedQuery(name, run) {
  const startedAt = performance.now();
  try {
    const result = await run();
    if (queryChannel.hasSubscribers) {
      queryChannel.publish({
        name,
        durationMs: Math.round(performance.now() - startedAt),
        ok: true,
      });
    }
    return result;
  } catch (err) {
    if (queryChannel.hasSubscribers) {
      queryChannel.publish({
        name,
        durationMs: Math.round(performance.now() - startedAt),
        ok: false,
        errorName: err.name, // never publish secrets or raw SQL with values
      });
    }
    throw err;
  }
}

// A monitoring tool subscribes without the app importing it:
diagnosticsChannel.subscribe("sanad:db:query", (message) => {
  if (message.durationMs > 500) {
    console.warn(JSON.stringify({ level: "warn", msg: "slow query", ...message }));
  }
});

// --- Health endpoints: liveness is dependency-free, readiness is not ---
export function createHealthHandlers({ checkDatabase, checkRedis }) {
  return {
    // Liveness: the process can answer at all. No dependency checks here,
    // or a database outage would restart every replica simultaneously.
    healthz(req, res) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ status: "alive", uptimeSec: Math.round(process.uptime()) }));
    },

    // Readiness: dependencies reachable within a short deadline?
    // Failure removes this replica from the balancer; it is NOT killed.
    async readyz(req, res) {
      const checks = {};
      const probe = async (name, fn) => {
        try {
          await Promise.race([
            fn(),
            new Promise((_, reject) =>
              setTimeout(() => reject(new Error("timeout")), 1_000).unref(),
            ),
          ]);
          checks[name] = "ok";
        } catch {
          checks[name] = "failed";
        }
      };
      await Promise.all([
        probe("database", checkDatabase),
        probe("redis", checkRedis),
      ]);
      const ready = Object.values(checks).every((value) => value === "ok");
      res.writeHead(ready ? 200 : 503, { "content-type": "application/json" });
      res.end(JSON.stringify({ status: ready ? "ready" : "not-ready", checks }));
    },
  };
}`,
          explanation: {
            ar: "ينشر `timedQuery` أحداثًا تشخيصية على قناة مسماة فقط عند وجود مشتركين فلا كلفة عند غيابهم، بينما يفصل معالجا الصحة فصلًا صارمًا: حياة رخيصة بلا تبعيات، وجاهزية تتحقق من قاعدة البيانات وRedis بمهلة ثانية واحدة وتعيد `503` دون قتل العملية.",
            en: "`timedQuery` publishes diagnostic events on a named channel only when subscribers exist, costing nothing otherwise, while the health handlers enforce strict separation: cheap dependency-free liveness, and readiness probing database and Redis with a one-second deadline returning `503` without killing the process.",
          },
          expectedOutput: `GET /healthz -> 200 {"status":"alive","uptimeSec":3600}
GET /readyz  -> 200 {"status":"ready","checks":{"database":"ok","redis":"ok"}}
GET /readyz  -> 503 {"status":"not-ready","checks":{"database":"failed","redis":"ok"}}
// Replica leaves the balancer but keeps running until the DB recovers.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فحص حياة يعتمد على قاعدة البيانات يحوّل العطل إلى عاصفة إعادة تشغيل",
            en: "Warning: a liveness check depending on the database turns an outage into a restart storm",
          },
          body: {
            ar: "إذا فشل `/healthz` عند تعطل التبعيات، أعاد المنسّق تشغيل كل النسخ معًا، فتضرب عودةُ الخدمةِ بعاصفة اتصالات متزامنة. اجعل الحياة مستقلة تمامًا، وحصر فحص التبعيات في الجاهزية `/readyz`.",
            en: "If `/healthz` fails when dependencies fail, the orchestrator restarts every replica at once, and recovery is met by a synchronized connection storm. Keep liveness fully independent and confine dependency checks to readiness `/readyz`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وسوم مقاييس عالية التعدد كمعرّف المستخدم تنفجر بنظام المقاييس",
          en: "High-cardinality metric labels such as user ID explode the metrics system",
        },
        body: {
          ar: "كل قيمة وسم جديدة تنشئ سلسلة زمنية مستقلة؛ فوسم `userId` بمليون مستخدم يعني مليون سلسلة تستهلك ذاكرة نظام المقاييس وماله. احصر الوسوم في المسار والحالة والخدمة، وضع المعرّفات في السجلات والآثار.",
          en: "Every new label value creates an independent time series; a `userId` label with a million users means a million series consuming the metrics system's memory and budget. Confine labels to route, status, and service, and put identifiers in logs and traces.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "التنبيه على كل سبب داخلي يغرق الفريق حتى يتجاهل التنبيهات كلها",
          en: "Alerting on every internal cause drowns the team until all alerts are ignored",
        },
        body: {
          ar: "معالج مرتفع أو قرص عند 70% ليسا بالضرورة مشكلة للمستخدم. نبّه على الأعراض المرئية (نسبة أخطاء، تدهور `p99`، فشل جاهزية واسع) واترك الأسباب للوحات التشخيص، وإلا صار التنبيه الحقيقي ضجيجًا آخر.",
          en: "High CPU or a disk at 70% is not necessarily a user problem. Alert on visible symptoms (error ratio, `p99` degradation, widespread readiness failure) and leave causes to diagnostic dashboards, or the real alert becomes just more noise.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تسجيل أجسام الطلبات والترويسات كاملة بحجة التصحيح",
          en: "Logging full request bodies and headers in the name of debugging",
        },
        body: {
          ar: "أجسام الطلبات تحمل كلمات مرور وبيانات شخصية، والترويسات تحمل رموز جلسات. سجّل حقولًا منتقاة بقائمة سماح (المسار والحالة والمدة والمعرّفات) ونقّح الباقي تلقائيًا، واحذف أي سجل تصحيح مؤقت قبل النشر.",
          en: "Request bodies carry passwords and personal data, and headers carry session tokens. Log allowlisted fields only (route, status, duration, identifiers), redact the rest automatically, and remove any temporary debug logging before deployment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مسجّل طلبات بمعرّف ارتباط ومدة وحالة دون تسريب",
          en: "A request logger with correlation ID, duration, and status—without leaks",
        },
        prompt: {
          ar: "اكتب وسيطًا (`Middleware`) لخادم `node:http` يولّد أو يقبل معرّف ارتباط، ويقيس مدة الطلب، ويكتب سطر JSON واحدًا عند اكتمال الاستجابة يتضمن المسار والحالة والمدة والمعرّف، دون تسجيل الترويسات أو الجسم أبدًا.",
          en: "Write `node:http` middleware that generates or accepts a correlation ID, measures request duration, and writes one JSON line on response completion containing route, status, duration, and ID—never logging headers or body.",
        },
        requirements: {
          ar: [
            "قبول `x-request-id` الوارد بعد التحقق من صيغته أو توليد `randomUUID`، وإعادته في ترويسة الاستجابة.",
            "قياس المدة بـ`performance.now()` وكتابة السجل عند حدث `finish` على الاستجابة.",
            "تضمين قالب المسار لا العنوان الخام بمعرّفاته، واستبعاد الترويسات والجسم استبعادًا كاملًا.",
          ],
          en: [
            "Accept a validated incoming `x-request-id` or generate a `randomUUID`, returning it in the response header.",
            "Measure duration with `performance.now()` and log on the response `finish` event.",
            "Include the route template, not the raw URL with identifiers, and exclude headers and body entirely.",
          ],
        },
        hint: {
          ar: "حدث `finish` على كائن الاستجابة يضمن معرفة رمز الحالة النهائي والمدة الكاملة، وهو أنسب من التسجيل عند بدء الطلب حيث لا تعرف النتيجة بعد.",
          en: "The response `finish` event guarantees the final status code and full duration are known, making it the right logging point rather than request start, where the outcome is unknown.",
        },
        solution: {
          language: "javascript",
          code: `// request-logger.mjs (Node.js 22 ESM)
import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";

const als = new AsyncLocalStorage();

export function getRequestId() {
  return als.getStore()?.requestId;
}

// routeTemplate: e.g. "/courses/:id" — passed by the router, never raw ids.
export function requestLogger(routeTemplate, handler) {
  return (req, res) => {
    const incoming = req.headers["x-request-id"];
    const requestId =
      typeof incoming === "string" && /^[\\w-]{8,64}$/.test(incoming)
        ? incoming
        : randomUUID();
    res.setHeader("x-request-id", requestId);
    const startedAt = performance.now();

    res.on("finish", () => {
      const entry = {
        ts: new Date().toISOString(),
        level: res.statusCode >= 500 ? "error" : "info",
        msg: "request completed",
        requestId,
        method: req.method,
        route: routeTemplate,
        statusCode: res.statusCode,
        durationMs: Math.round(performance.now() - startedAt),
        // Deliberately absent: headers, body, query string, cookies.
      };
      console.log(JSON.stringify(entry));
    });

    return als.run({ requestId }, () => handler(req, res));
  };
}

// Usage with node:http:
// const server = createServer(requestLogger("/courses/:id", handler));`,
          explanation: {
            ar: "يلتقط الوسيط معرّف الارتباط أو يولّده، وينشره بـ`AsyncLocalStorage` لبقية السلسلة، ويكتب عند `finish` سطرًا واحدًا بالحقول الآمنة فقط، فيستحيل هيكليًا تسرب الترويسات أو الجسم.",
            en: "The middleware accepts or generates the correlation ID, propagates it via `AsyncLocalStorage` to the rest of the chain, and writes one line on `finish` with safe fields only, making header or body leakage structurally impossible.",
          },
        },
      },
      {
        title: {
          ar: "فحصا حياة وجاهزية لخدمة تعتمد على قاعدة بيانات وRedis",
          en: "Liveness and readiness checks for a service depending on a database and Redis",
        },
        prompt: {
          ar: "نفّذ معالجي `/healthz` و`/readyz` لخدمة لها مجمع PostgreSQL وعميل Redis محقونان، بحيث لا يلمس فحص الحياة أي تبعية، ويتحقق فحص الجاهزية من كليهما بمهلة قصيرة ويعيد تفاصيل كل فحص مع `503` عند أي فشل.",
          en: "Implement `/healthz` and `/readyz` handlers for a service with an injected PostgreSQL pool and Redis client, so liveness touches no dependency while readiness probes both with a short deadline and returns per-check detail with `503` on any failure.",
        },
        requirements: {
          ar: [
            "`/healthz` يعيد `200` فورًا دون أي استدعاء خارجي مهما كانت حالة التبعيات.",
            "`/readyz` ينفّذ `SELECT 1` و`PING` بمهلة لا تتجاوز ثانية واحدة لكل فحص.",
            "الاستجابة تتضمن حالة كل فحص على حدة، و`503` إذا فشل أي منها دون إسقاط العملية.",
          ],
          en: [
            "`/healthz` returns `200` immediately with no external call regardless of dependency state.",
            "`/readyz` runs `SELECT 1` and `PING` with a deadline of at most one second per check.",
            "The response includes each check's individual status, and `503` if any fails, without crashing the process.",
          ],
        },
        hint: {
          ar: "استخدم `Promise.race` بين الفحص ومهلة، أو `AbortSignal.timeout` إن دعمها عميلك، واجعل `setTimeout` غير مُبقٍ للعملية عبر `unref()` حتى لا يؤخر الإغلاق.",
          en: "Race each probe against a deadline with `Promise.race`, or use `AbortSignal.timeout` if your client supports it, and `unref()` the timer so it never delays shutdown.",
        },
        solution: {
          language: "javascript",
          code: `// health.mjs (Node.js 22 ESM) — pool and redis are injected dependencies.

function withDeadline(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error("health check timeout")), ms).unref();
    }),
  ]);
}

export function createHealthHandlers({ pool, redis }) {
  const sendJson = (res, status, payload) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(payload));
  };

  return {
    // Liveness: process alive? No dependencies, ever.
    healthz(req, res) {
      sendJson(res, 200, { status: "alive" });
    },

    // Readiness: can this replica serve traffic right now?
    async readyz(req, res) {
      const checks = { database: "ok", redis: "ok" };
      const probes = [
        ["database", () => pool.query("SELECT 1")],
        ["redis", () => redis.ping()],
      ];
      await Promise.all(
        probes.map(async ([name, probe]) => {
          try {
            await withDeadline(probe(), 1_000);
          } catch {
            checks[name] = "failed";
          }
        }),
      );
      const ready = Object.values(checks).every((value) => value === "ok");
      sendJson(res, ready ? 200 : 503, {
        status: ready ? "ready" : "not-ready",
        checks,
      });
    },
  };
}

// Wire into the router before auth middleware: health checks must stay
// reachable by the load balancer without credentials, and must reveal
// nothing beyond ok/failed (no versions, no connection strings).`,
          explanation: {
            ar: "يفصل الحل الفحصين فصلًا كاملًا: حياة فورية بلا تبعيات تمنع عاصفة إعادة التشغيل، وجاهزية بمهلة ثانية لكل تبعية تعيد تفاصيل آمنة و`503` تُخرج النسخة من الموازن دون قتلها.",
            en: "The solution separates the checks completely: instant dependency-free liveness preventing restart storms, and readiness with a one-second deadline per dependency returning safe detail and `503` that removes the replica from the balancer without killing it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قابلية المراقبة ثلاث ركائز: سجلات لقصة الطلب، مقاييس لصحة النظام عبر الزمن، وآثار لمسار الطلب عبر الخدمات.",
      "سجّل JSON منظّمًا بمستويات خطورة ومعرّف ارتباط ينتشر بـ`AsyncLocalStorage`، ولا تسجل الأسرار أو البيانات الشخصية أبدًا.",
      "صمّم المقاييس بـRED للخدمات وUSE للموارد، واقرأ زمن الاستجابة بـ`p95`/`p99` لأن المتوسط يخفي ذيل البطء.",
      "وسوم المقاييس منخفضة التعدد حتمًا؛ المعرّفات عالية التعدد مكانها السجلات والآثار لا السلاسل الزمنية.",
      "افصل `/healthz` للحياة بلا تبعيات عن `/readyz` للجاهزية بالتبعيات، ونبّه على الأعراض المرئية لا الأسباب الداخلية.",
    ],
    takeawaysEn: [
      "Observability has three pillars: logs for one request's story, metrics for system health over time, traces for the request path across services.",
      "Log structured JSON with severity levels and a correlation ID propagated by `AsyncLocalStorage`, and never log secrets or personal data.",
      "Design metrics with RED for services and USE for resources, reading latency via `p95`/`p99` because averages hide the slow tail.",
      "Metric labels must be low-cardinality; high-cardinality identifiers belong in logs and traces, not time series.",
      "Separate dependency-free `/healthz` liveness from dependency-checking `/readyz` readiness, and alert on visible symptoms, not internal causes.",
    ],
    glossary: [
      {
        term: "Structured Logging",
        definition: {
          ar: "كتابة كل سجل كائن JSON بحقول منظّمة (مستوى وطابع زمني ومعرّفات) قابلة للاستعلام الآلي بدل نص حر.",
          en: "Writing each log entry as a JSON object with structured fields (level, timestamp, identifiers) that machines can query, instead of free text.",
        },
      },
      {
        term: "Correlation ID",
        definition: {
          ar: "معرّف فريد يرافق الطلب عبر كل سجلاته وخدماته لإعادة بناء قصته من سجلات متداخلة كثيرة.",
          en: "A unique identifier accompanying a request across all its logs and services so its story can be reconstructed from interleaved lines.",
        },
      },
      {
        term: "Histogram / Percentile",
        definition: {
          ar: "توزيع القيم على حزم لاشتقاق نسب مثل `p95` تعني أن 95% من الطلبات أسرع من القيمة المذكورة.",
          en: "Distributing values into buckets to derive percentiles such as `p95`, meaning 95% of requests were faster than the stated value.",
        },
      },
      {
        term: "Span / Trace",
        definition: {
          ar: "الامتداد عملية موقوتة واحدة، والأثر شجرة امتدادات مترابطة تصف رحلة طلب واحد عبر الخدمات.",
          en: "A span is one timed operation; a trace is the connected tree of spans describing one request's journey across services.",
        },
      },
      {
        term: "Liveness vs Readiness",
        definition: {
          ar: "الحياة تسأل هل العملية حية أصلًا وفشلها يعني إعادة تشغيل، والجاهزية تسأل هل تستقبل حركة مرور الآن وفشلها يعني الإخراج المؤقت من الموازن.",
          en: "Liveness asks whether the process is alive at all and failure means restart; readiness asks whether it can accept traffic now and failure means temporary removal from the balancer.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// complete-observability-demo.mjs (Node.js 22 LTS ESM)
// Structured logs + correlation IDs + RED metrics + health semantics.
import { AsyncLocalStorage } from "node:async_hooks";
import { randomUUID } from "node:crypto";
import assert from "node:assert/strict";

const als = new AsyncLocalStorage();
const SENSITIVE = new Set(["password", "token", "authorization"]);

function redact(fields) {
  const out = {};
  for (const [key, value] of Object.entries(fields)) {
    out[key] = SENSITIVE.has(key.toLowerCase()) ? "[REDACTED]" : value;
  }
  return out;
}

function log(level, msg, fields = {}) {
  const { requestId, userId } = als.getStore() ?? {};
  console.log(
    JSON.stringify({
      ts: new Date().toISOString(),
      level,
      msg,
      requestId,
      userId,
      ...redact(fields),
    }),
  );
}

// --- RED metrics: counters + latency samples per route template ---
const metrics = new Map();
function record(route, statusCode, durationMs) {
  if (!metrics.has(route)) {
    metrics.set(route, { requests: 0, errors: 0, samples: [] });
  }
  const m = metrics.get(route);
  m.requests += 1;
  if (statusCode >= 500) m.errors += 1;
  m.samples.push(durationMs);
}
function percentile(samples, p) {
  const sorted = [...samples].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
  return sorted[index];
}

// --- Simulated request handling inside a correlation context ---
async function handleLogin(email, password) {
  const startedAt = performance.now();
  log("info", "login attempt", { email, password }); // password redacted
  await new Promise((resolve) => setTimeout(resolve, 5));
  const ok = password === "correct-horse";
  const statusCode = ok ? 200 : 401;
  const durationMs = Math.round(performance.now() - startedAt);
  record("POST /login", statusCode, durationMs);
  log(ok ? "info" : "warn", "login completed", { statusCode, durationMs });
  return statusCode;
}

for (let i = 0; i < 20; i += 1) {
  await als.run({ requestId: randomUUID(), userId: "u_42" }, () =>
    handleLogin("sara@example.com", i === 19 ? "wrong" : "correct-horse"),
  );
}

// One slow outlier to expose why the average lies:
record("POST /login", 200, 4_000);
const login = metrics.get("POST /login");
const mean = login.samples.reduce((a, b) => a + b, 0) / login.samples.length;
console.log("RED snapshot for POST /login:");
console.log({
  requests: login.requests,
  errorRatio: login.errors / login.requests,
  meanMs: Math.round(mean),
  p50Ms: percentile(login.samples, 50),
  p95Ms: percentile(login.samples, 95),
  p99Ms: percentile(login.samples, 99),
});
assert.ok(percentile(login.samples, 99) > mean * 5, "p99 exposes the tail");

// --- Health semantics in miniature ---
const dependencies = { database: true, redis: false };
const healthz = () => ({ status: 200, body: { status: "alive" } });
const readyz = () => {
  const checks = {
    database: dependencies.database ? "ok" : "failed",
    redis: dependencies.redis ? "ok" : "failed",
  };
  const ready = Object.values(checks).every((v) => v === "ok");
  return { status: ready ? 200 : 503, body: { status: ready ? "ready" : "not-ready", checks } };
};
console.log("GET /healthz ->", healthz());
console.log("GET /readyz  ->", readyz());
assert.equal(healthz().status, 200, "alive even while Redis is down");
assert.equal(readyz().status, 503, "not ready until dependencies recover");
console.log("Observability demo assertions passed.");`,
    quiz: [
      {
        questionAr:
          "متوسط زمن الاستجابة 120ms لكن شكاوى البطء تتزايد و`p99` عند 4 ثوانٍ. ما التفسير والخطوة التالية؟",
        questionEn:
          "Average latency is 120ms yet slowness complaints grow and `p99` sits at 4 seconds. What is the explanation and next step?",
        optionsAr: [
          "المستخدمون مخطئون لأن المتوسط سليم؛ لا خطوة مطلوبة.",
          "المتوسط يخفي ذيل بطء يصيب أنشط المستخدمين؛ حقّق في أسباب الذيل كاستعلام بلا فهرس أو تشبع مجمع اتصالات.",
          "الحل رفع عدد النسخ فورًا دون تشخيص.",
          "يجب حذف مقياس `p99` لأنه يبالغ في المشكلات.",
        ],
        optionsEn: [
          "Users are mistaken because the average is healthy; no action needed.",
          "The average hides a slow tail hitting the most active users; investigate tail causes such as an unindexed query or saturated connection pool.",
          "The fix is immediately adding replicas without diagnosis.",
          "The `p99` metric should be deleted because it exaggerates problems.",
        ],
        answer: 1,
        explanationAr:
          "واحد من كل مئة طلب بطيء جدًا يعني أن من يرسل طلبات أكثر يصادف البطء أكثر؛ النسب المئوية تكشف ما يخفيه المتوسط.",
        explanationEn:
          "One in a hundred requests being very slow means whoever sends more requests meets slowness more often; percentiles reveal what averages hide.",
      },
      {
        questionAr:
          "تعطلت قاعدة البيانات دقيقة واحدة فأعاد المنسّق تشغيل كل نسخ الخدمة معًا ثم سقطت القاعدة مجددًا عند عودتها. ما خطأ التصميم الأرجح؟",
        questionEn:
          "The database hiccuped for one minute, the orchestrator restarted every replica at once, and the database fell again on recovery. What design error is most likely?",
        optionsAr: [
          "فحص الحياة `/healthz` كان يعتمد على قاعدة البيانات، فحوّل عطلًا مؤقتًا إلى عاصفة إعادة تشغيل واتصال متزامنة.",
          "عدد النسخ كان كبيرًا أكثر من اللازم.",
          "السجلات كانت منظّمة بصيغة JSON بدل نص حر.",
          "معرّفات الارتباط كانت طويلة فأبطأت الطلبات.",
        ],
        optionsEn: [
          "The `/healthz` liveness check depended on the database, turning a temporary outage into a synchronized restart-and-reconnect storm.",
          "There were too many replicas.",
          "Logs were structured JSON instead of free text.",
          "Correlation IDs were too long and slowed requests.",
        ],
        answer: 0,
        explanationAr:
          "فحص الحياة يجب أن يكون مستقلًا عن التبعيات؛ فحص التبعيات مكانه الجاهزية التي تُخرج النسخة من الموازن دون قتلها.",
        explanationEn:
          "Liveness must be dependency-free; dependency probing belongs in readiness, which removes replicas from the balancer without killing them.",
      },
      {
        questionAr:
          "لماذا يُمنع استخدام معرّف المستخدم وسمًا (`Label`) في مقاييس زمن الاستجابة؟",
        questionEn:
          "Why must user ID not be used as a label on latency metrics?",
        optionsAr: [
          "لأن المعرّفات أرقام والمقاييس تقبل النصوص فقط.",
          "لأن كل قيمة وسم جديدة تنشئ سلسلة زمنية مستقلة، فينفجر عدد السلاسل مع نمو المستخدمين.",
          "لأن زمن الاستجابة لا يختلف بين المستخدمين أبدًا.",
          "لأن الوسوم تظهر في السجلات فتسرب البيانات الشخصية حتمًا.",
        ],
        optionsEn: [
          "Because IDs are numbers and metrics accept only text.",
          "Because every new label value creates an independent time series, so series count explodes as users grow.",
          "Because latency never differs between users.",
          "Because labels appear in logs and inevitably leak personal data.",
        ],
        answer: 1,
        explanationAr:
          "انفجار التعدد (`Cardinality Explosion`) يستهلك ذاكرة نظام المقاييس وكلفته؛ المعرّفات عالية التعدد مكانها السجلات والآثار.",
        explanationEn:
          "Cardinality explosion consumes the metrics system's memory and budget; high-cardinality identifiers belong in logs and traces.",
      },
      {
        questionAr:
          "مطوّر سجّل جسم طلب تسجيل الدخول كاملًا لتصحيح عطل ثم نسي حذفه قبل النشر. ما التقييم الصحيح؟",
        questionEn:
          "A developer logged the full login request body to debug a failure and forgot to remove it before deploying. What is the correct assessment?",
        optionsAr: [
          "ممارسة مقبولة ما دامت السجلات داخلية.",
          "خرق أمني: كلمات المرور الآن بنص صريح في نظام سجلات واسع الوصول وطويل الاحتفاظ، ويجب إيقاف التسجيل وتدوير المتأثر وتطهير السجلات.",
          "مشكلة أداء فقط لأن السجلات أصبحت أطول.",
          "لا مشكلة إن كان مستوى السجل `debug` لأن أحدًا لا يقرأه.",
        ],
        optionsEn: [
          "Acceptable practice as long as logs are internal.",
          "A security breach: passwords now sit in plaintext in a widely accessible, long-retained log system; stop the logging, rotate affected credentials, and purge the logs.",
          "Only a performance issue because log lines became longer.",
          "No problem if the log level is `debug`, since nobody reads it.",
        ],
        answer: 1,
        explanationAr:
          "السجلات تُنسخ وتُحتفظ وتُقرأ على نطاق واسع؛ أي سر يصلها يُعامل كمسرب، والمنع يكون هيكليًا بقائمة سماح وتنقيح تلقائي.",
        explanationEn:
          "Logs are copied, retained, and widely read; any secret reaching them is treated as leaked, and prevention must be structural via allowlists and automatic redaction.",
      },
    ],
  },
  {
    slug: "nodejs-performance-profiling-memory",
    titleAr: "قياس الأداء والتنميط وتسربات الذاكرة وتأخر حلقة الأحداث",
    titleEn: "Performance profiling, memory leaks, and event-loop lag",
    summaryAr:
      "تشخيص مشكلات أداء Node.js 22 بمنهجية قياس قبل تحسين: قياس زمن التنفيذ بـ`performance.now` من `node:perf_hooks`، مراقبة تأخر حلقة الأحداث (`Event-Loop Lag`) بـ`monitorEventLoopDelay` واكتشاف الشيفرة الحاجبة (`Blocking`)، تنميط المعالج (`CPU Profiling`) بالعلمين `--cpu-prof` و`--prof` مع `--prof-process` لقراءة أين يذهب وقت المعالج فعلًا، تحليل الذاكرة بـ`process.memoryUsage` ولقطات الكومة (`Heap Snapshots`) عبر `v8.writeHeapSnapshot` والعلم `--heapsnapshot-signal` لاصطياد التسربات الناتجة عن ذواكر مؤقتة بلا حدود ومستمعي أحداث متراكمين وإغلاقات (`Closures`) تحتفظ بمراجع، وأساسيات اختبار الحمل (`Load Testing`) بمفاهيم `autocannon` و`k6` مع ربط الضغط الخلفي (`Backpressure`) من وحدة التدفقات.",
    summaryEn:
      "Diagnosing Node.js 22 performance problems with a measure-before-optimizing methodology: timing execution with `performance.now` from `node:perf_hooks`, monitoring event-loop lag with `monitorEventLoopDelay` and detecting blocking code, CPU profiling with `--cpu-prof` and `--prof` plus `--prof-process` to see where CPU time actually goes, analyzing memory with `process.memoryUsage` and heap snapshots via `v8.writeHeapSnapshot` and `--heapsnapshot-signal` to hunt leaks from unbounded caches, accumulating event listeners, and reference-retaining closures, and load-testing basics with `autocannon` and `k6` concepts tied back to stream backpressure from the streams unit.",
    duration: "130 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/perf_hooks.html",
    prerequisitesAr: [
      "فهم معمارية Node.js وحلقة الأحداث والفرق بين العمل الحاجب وغير الحاجب من الوحدة الأولى.",
      "معرفة التدفقات (`Streams`) والضغط الخلفي (`Backpressure`) ومستمعي `EventEmitter` من الوحدة الأولى.",
      "إلمام بمقاييس قابلية المراقبة والنسب المئوية `p95`/`p99` من الدرس السابق.",
    ],
    prerequisitesEn: [
      "Understanding Node.js architecture, the event loop, and blocking versus non-blocking work from Unit 1.",
      "Knowledge of streams, backpressure, and `EventEmitter` listeners from Unit 1.",
      "Familiarity with observability metrics and `p95`/`p99` percentiles from the previous lesson.",
    ],
    objectivesAr: [
      "تطبيق قاعدة القياس قبل التحسين: خط أساس رقمي، فرضية واحدة، تغيير واحد، ثم إعادة قياس بنفس الشروط.",
      "قياس تأخر حلقة الأحداث بـ`monitorEventLoopDelay` وتمييز الحجب المتزامن عن بطء التبعيات الخارجية.",
      "تنميط المعالج بـ`--cpu-prof` و`--prof`/`--prof-process` وقراءة الدوال الساخنة بدل التخمين.",
      "تشخيص تسربات الذاكرة بلقطات كومة متقارنة و`process.memoryUsage` وتحديد المراجع المحتجزة.",
      "تصميم اختبار حمل واقعي بمفاهيم `autocannon`/`k6` وقراءة نتائجه بالنسب المئوية ومعدل الأخطاء.",
    ],
    objectivesEn: [
      "Apply measure-before-optimizing: a numeric baseline, one hypothesis, one change, then re-measurement under identical conditions.",
      "Measure event-loop lag with `monitorEventLoopDelay` and distinguish synchronous blocking from slow external dependencies.",
      "Profile CPU with `--cpu-prof` and `--prof`/`--prof-process`, reading hot functions instead of guessing.",
      "Diagnose memory leaks with comparative heap snapshots and `process.memoryUsage`, identifying retained references.",
      "Design a realistic load test with `autocannon`/`k6` concepts and read results via percentiles and error rate.",
    ],
    explanationAr: [
      "أغلى جملة في هندسة الأداء هي «أظن أن البطء من هنا». فالحدس عن مواضع الاختناق يخطئ بانتظام مدهش: تُعاد كتابة خوارزمية بعناية بينما 80% من الزمن في تسلسل JSON، أو تُضاف ذاكرة مؤقتة معقدة بينما المشكلة استعلام بلا فهرس. لذلك تبدأ المنهجية الاحترافية بقاعدة صارمة: **قِس قبل أن تحسّن**. عمليًا يعني ذلك أربعة عناصر: خط أساس رقمي قابل للتكرار (زمن `p95` لنقطة نهاية تحت حمل محدد)، وفرضية واحدة قابلة للدحض («تسلسل JSON يستهلك معظم زمن المعالج»)، وتغيير واحد في كل مرة، ثم إعادة القياس بالشروط نفسها تمامًا. التحسين دون قياس قبلي وبعدي ليس هندسة بل مقامرة، وقد يجعل النظام أبطأ وأعقد معًا دون أن يعرف أحد.",
      "في Node.js تحديدًا، أول مقياس يجب فهمه هو **تأخر حلقة الأحداث (`Event-Loop Lag`)**: فحلقة الأحداث خيط واحد ينفّذ كل ردات النداء (`Callbacks`)، فإذا احتلته دالة متزامنة ثقيلة — حلقة حسابية طويلة، `JSON.parse` لجسم ضخم، تعبير نمطي كارثي التراجع (`Catastrophic Backtracking`)، أو تشفير متزامن — تأخرت كل الطلبات الأخرى مهما كانت خفيفة، لأنها تنتظر دورها خلف الحاجب. توفر وحدة `node:perf_hooks` أداة `monitorEventLoopDelay` التي تقيس هذا التأخر بمدرّج تكراري، فتقرأ متوسطه ونسبه المئوية القصوى كما تعلمت في درس المراقبة. القاعدة التشخيصية: تأخر حلقة مرتفع مع معالج مشبع يعني شيفرة حاجبة داخل عمليتك؛ تأخر منخفض مع زمن استجابة مرتفع يعني الانتظار خارج عمليتك (قاعدة بيانات، شبكة، خدمة خارجية) وعلاجُه مختلف تمامًا.",
      "حين يشير القياس إلى المعالج، يأتي **التنميط (`Profiling`)** ليجيب أين يذهب وقت المعالج فعلًا لا ظنًا. يقدم Node.js 22 طريقين مدمجين: العلم `--cpu-prof` الذي يكتب ملف تنميط بصيغة `.cpuprofile` تفتحه أدوات مطوّر Chrome لعرض مخطط لهب (`Flame Graph`) يريك الدوال الساخنة وسلاسل استدعائها، والعلم `--prof` الذي يكتب سجل عينات منخفض المستوى (`isolate-*.log`) يعالجه الأمر `node --prof-process` إلى ملخص نصي بالدوال الأكثر استهلاكًا. والفكرة الجوهرية في كليهما هي **أخذ العينات (`Sampling`)**: تسجيل مكدس الاستدعاء آلاف المرات في الثانية، فالدالة التي تظهر في عينات أكثر تستهلك زمنًا أكثر، دون إبطاء البرنامج بقياس كل استدعاء على حدة.",
      "أما الذاكرة فقصتها مختلفة: **تسرب الذاكرة (`Memory Leak`)** في لغة ذات تجميع قمامة (`Garbage Collection`) لا يعني ذاكرة منسية بلا مرجع، بل مراجع حية تحتجز كائنات لم تعد لازمة فلا يستطيع المجمّع تحريرها. المتهمون الكلاسيكيون ثلاثة: ذاكرة مؤقتة (`Cache`) تنمو بلا حد ولا انتهاء صلاحية، ومستمعو أحداث (`Event Listeners`) يُضافون لكل طلب دون إزالة، وإغلاقات (`Closures`) تحتفظ بنطاق ضخم كامل من أجل متغير صغير واحد. أداة التشخيص هي **لقطة الكومة (`Heap Snapshot`)**: صورة كاملة لكائنات الذاكرة ومراجعها، تُؤخذ برمجيًا بـ`v8.writeHeapSnapshot()` أو عند إشارة عبر العلم `--heapsnapshot-signal=SIGUSR2`، وتُقارن لقطتان بينهما حملٌ معروف فتظهر الكائنات المتراكمة ومسارات احتجازها. ويكمل `process.memoryUsage()` الصورة بمؤشرات سريعة: `heapUsed` للكومة الحية و`rss` لذاكرة العملية الكلية. وأخيرًا يتحقق **اختبار الحمل** من أن الإصلاح يصمد تحت ضغط واقعي، بأدوات مثل `autocannon` و`k6` تولّد طلبات متزامنة وتقيس النسب المئوية ومعدل الأخطاء لا المتوسطات.",
    ],
    explanationEn: [
      "The most expensive sentence in performance engineering is “I think the slowness is here.” Intuition about bottlenecks is wrong with remarkable regularity: an algorithm gets carefully rewritten while 80% of the time sits in JSON serialization, or a complex cache is added while the problem is an unindexed query. Professional methodology therefore starts with a strict rule: **measure before optimizing**. In practice that means four elements: a reproducible numeric baseline (`p95` latency of an endpoint under a defined load), one falsifiable hypothesis (“JSON serialization consumes most CPU time”), one change at a time, then re-measurement under exactly the same conditions. Optimization without before-and-after measurement is not engineering but gambling, and can make the system slower and more complex at once without anyone knowing.",
      "In Node.js specifically, the first metric to understand is **event-loop lag**: the event loop is a single thread executing every callback, so if a heavy synchronous function occupies it—a long computational loop, `JSON.parse` of a huge body, a catastrophic-backtracking regular expression, or synchronous cryptography—every other request is delayed however light it is, because it waits its turn behind the blocker. The `node:perf_hooks` module provides `monitorEventLoopDelay`, measuring this lag as a histogram whose mean and high percentiles you read as learned in the observability lesson. The diagnostic rule: high loop lag with a saturated CPU means blocking code inside your process; low lag with high response latency means waiting outside your process (database, network, external service), whose cure is entirely different.",
      "When measurement points at the CPU, **profiling** answers where CPU time actually goes rather than where it is guessed to go. Node.js 22 offers two built-in routes: the `--cpu-prof` flag writing a `.cpuprofile` file that Chrome DevTools opens as a flame graph showing hot functions and their call chains, and the `--prof` flag writing a low-level sampling log (`isolate-*.log`) that `node --prof-process` turns into a textual summary of the most consuming functions. The core idea in both is **sampling**: recording the call stack thousands of times per second, so functions appearing in more samples consume more time, without slowing the program by timing every individual call.",
      "Memory tells a different story: a **memory leak** in a garbage-collected language does not mean forgotten memory with no reference, but live references retaining objects no longer needed so the collector cannot free them. The classic culprits are three: a cache growing without bound or expiry, event listeners added per request without removal, and closures retaining an entire huge scope for one small variable. The diagnostic tool is the **heap snapshot**: a complete picture of memory objects and their references, taken programmatically with `v8.writeHeapSnapshot()` or on a signal via `--heapsnapshot-signal=SIGUSR2`; comparing two snapshots with known load between them reveals accumulating objects and their retention paths. `process.memoryUsage()` completes the picture with quick indicators: `heapUsed` for the live heap and `rss` for total process memory. Finally, **load testing** verifies the fix holds under realistic pressure, with tools such as `autocannon` and `k6` generating concurrent requests and measuring percentiles and error rate, not averages.",
    ],
    sections: [
      {
        title: {
          ar: "القياس أولًا: `performance.now` وتأخر حلقة الأحداث بـ`monitorEventLoopDelay`",
          en: "Measure first: `performance.now` and event-loop lag via `monitorEventLoopDelay`",
        },
        paragraphs: {
          ar: [
            "توفر وحدة `node:perf_hooks` ساعة رتيبة عالية الدقة عبر `performance.now()` تعيد مللي ثوانٍ كسرية منذ بدء العملية، وهي الأداة الصحيحة لقياس مدد التنفيذ لأنها لا تتأثر بتعديل ساعة النظام كما تتأثر `Date.now()`. قِس بها العمليات المرشحة للبطء — تسلسل الاستجابة، تحويل البيانات، حسابات الأعمال — وسجّل المدد في سجلاتك المنظّمة ومقاييسك كما في الدرس السابق، فتحصل على خط أساس مستمر لا قياس لمرة واحدة. واحذر قياس عملية واحدة معزولة واستنتاج حكم عام؛ فالقياسات المفردة تتلوث بتجميع القمامة وتسخين محرك V8 (`JIT Warm-up`)، والصواب توزيعٌ من عينات كثيرة يُقرأ بالنسب المئوية.",
            "أما `monitorEventLoopDelay({ resolution: 20 })` فينشئ مدرّجًا يقيس كل 20 مللي ثانية كم تأخر تنفيذ رد نداء مجدول عن موعده، أي كم احتلت الشيفرة المتزامنة الحلقة. فعّله بـ`enable()` عند بدء العملية، واقرأ دوريًا `mean` و`percentile(99)` و`max` (بالنانوثانية، اقسم على مليون للمللي ثانية) وانشرها كمقاييس، ثم `reset()` لبدء نافذة جديدة. سيناريو قراري: نقطة نهاية تصدير تقارير تحسب تجميعات ثقيلة متزامنًا فترفع تأخر الحلقة إلى 800ms، فيتأخر معها حتى فحص `/healthz` فيظن المنسّق أن النسخة ميتة. العلاج ليس خادمًا أكبر بل إخراج الحساب من الحلقة: تقسيمه دفعات تتخللها `await` تتيح التنفس، أو نقله إلى عامل خلفي وطابور كما في وحدة المهام، أو إلى خيط عامل (`Worker Thread`) — وهو موضوع الدرس التالي.",
          ],
          en: [
            "The `node:perf_hooks` module provides a high-resolution monotonic clock via `performance.now()`, returning fractional milliseconds since process start—the correct tool for measuring durations because, unlike `Date.now()`, it is unaffected by system-clock adjustments. Measure candidate slow operations with it—response serialization, data transformation, business calculations—and record durations in your structured logs and metrics as in the previous lesson, giving a continuous baseline rather than a one-off measurement. Beware timing one isolated run and generalizing: single measurements are polluted by garbage collection and V8 JIT warm-up, and the correct reading is a distribution of many samples read by percentiles.",
            "`monitorEventLoopDelay({ resolution: 20 })` creates a histogram measuring every 20 milliseconds how late a scheduled callback ran—how long synchronous code occupied the loop. Enable it with `enable()` at process start, periodically read `mean`, `percentile(99)`, and `max` (in nanoseconds; divide by a million for milliseconds), publish them as metrics, then `reset()` for a fresh window. A decision scenario: a report-export endpoint computing heavy aggregations synchronously pushes loop lag to 800ms, delaying even `/healthz` so the orchestrator thinks the replica is dead. The cure is not a bigger server but getting computation off the loop: chunking it with interleaved `await`s that let the loop breathe, moving it to a background worker and queue as in the jobs unit, or to a worker thread—the next lesson's topic.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// event-loop-monitor.mjs (Node.js 22 ESM)
import { monitorEventLoopDelay, performance } from "node:perf_hooks";

// resolution: sample the loop every 20ms
const lagHistogram = monitorEventLoopDelay({ resolution: 20 });
lagHistogram.enable();

export function eventLoopLagSnapshot() {
  const toMs = (ns) => Math.round((ns / 1e6) * 10) / 10;
  const snapshot = {
    meanMs: toMs(lagHistogram.mean),
    p50Ms: toMs(lagHistogram.percentile(50)),
    p95Ms: toMs(lagHistogram.percentile(95)),
    p99Ms: toMs(lagHistogram.percentile(99)),
    maxMs: toMs(lagHistogram.max),
  };
  lagHistogram.reset(); // start a fresh measurement window
  return snapshot;
}

// Time a candidate operation with the monotonic clock.
export async function timed(name, operation) {
  const startedAt = performance.now();
  try {
    return await operation();
  } finally {
    const durationMs = Math.round((performance.now() - startedAt) * 10) / 10;
    console.log(JSON.stringify({ level: "info", msg: "operation timed", name, durationMs }));
  }
}

// --- Demonstration: blocking vs yielding the same total work ---
function blockingSum(limit) {
  let total = 0;
  for (let i = 0; i < limit; i += 1) total += Math.sqrt(i);
  return total;
}

async function yieldingSum(limit, chunkSize = 200_000) {
  let total = 0;
  for (let start = 0; start < limit; start += chunkSize) {
    const end = Math.min(limit, start + chunkSize);
    for (let i = start; i < end; i += 1) total += Math.sqrt(i);
    // Yield: let timers, I/O callbacks, and health checks run.
    await new Promise((resolve) => setImmediate(resolve));
  }
  return total;
}

const LIMIT = 60_000_000;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// Let the histogram collect baseline samples before measuring either run;
// resetting immediately before blocking work would hide the delayed sample.
await sleep(100);
lagHistogram.reset();
await sleep(100);
await timed("blockingSum", () => blockingSum(LIMIT));
await sleep(60); // let the delayed sample land in the histogram
console.log("Lag after blocking work:", eventLoopLagSnapshot());

await sleep(100);
await timed("yieldingSum", () => yieldingSum(LIMIT));
await sleep(60);
console.log("Lag after yielding work:", eventLoopLagSnapshot());
// Same arithmetic, same total time roughly — but the yielding version
// never starves other requests, timers, or /healthz.`,
          explanation: {
            ar: "يقيس المثال العمل الحسابي نفسه بطريقتين: حاجبة تحتكر حلقة الأحداث فيرتفع تأخرها إلى مئات المللي ثوانٍ، ومقسّمة تتنازل بـ`setImmediate` بين الدفعات فيبقى التأخر منخفضًا، مع توقيت رتيب بـ`performance.now` لا يتأثر بساعة النظام.",
            en: "The example measures identical arithmetic two ways: blocking, monopolizing the event loop and pushing lag to hundreds of milliseconds, and chunked, yielding via `setImmediate` between batches so lag stays low—with monotonic `performance.now` timing immune to system-clock changes.",
          },
          expectedOutput: `{"level":"info","msg":"operation timed","name":"blockingSum","durationMs":312.6}
Lag after blocking work: { meanMs: 48.3, p50Ms: 20.1, p95Ms: 332.4, p99Ms: 332.4, maxMs: 332.4 }
{"level":"info","msg":"operation timed","name":"yieldingSum","durationMs":328.1}
Lag after yielding work: { meanMs: 20.6, p50Ms: 20.1, p95Ms: 24.8, p99Ms: 25.1, maxMs: 25.1 }
// Values vary by machine; the pattern is what matters: max lag tracks
// the blocking duration, while yielding keeps max near the resolution.`,
        },
        table: {
          title: {
            ar: "تشخيص البطء من تركيبة المؤشرات: أين المشكلة وأين العلاج",
            en: "Diagnosing slowness from indicator combinations: where the problem and cure lie",
          },
          headers: {
            ar: [
              "التركيبة المرصودة",
              "التشخيص الأرجح",
              "العلاج المناسب",
              "ما لا ينفع",
            ],
            en: [
              "Observed combination",
              "Likely diagnosis",
              "Right cure",
              "What will not help",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تأخر حلقة مرتفع + معالج مشبع",
                "شيفرة متزامنة حاجبة داخل عمليتك",
                "تقسيم العمل أو `Worker Thread` أو عامل خلفي",
                "زيادة نسخ الخادم دون إصلاح الحجب",
              ],
              cellsEn: [
                "High loop lag + saturated CPU",
                "Blocking synchronous code inside your process",
                "Chunk the work, a worker thread, or a background worker",
                "Adding replicas without fixing the blocking",
              ],
            },
            {
              cellsAr: [
                "تأخر حلقة منخفض + زمن استجابة مرتفع",
                "انتظار تبعية خارجية بطيئة",
                "فهرس قاعدة بيانات، ذاكرة مؤقتة، مهل وإعادة محاولة مضبوطة",
                "تنميط معالج عمليتك التي تنتظر أصلًا",
              ],
              cellsEn: [
                "Low loop lag + high response latency",
                "Waiting on a slow external dependency",
                "Database index, caching, tuned timeouts and retries",
                "Profiling your own CPU, which is mostly waiting",
              ],
            },
            {
              cellsAr: [
                "ذاكرة `heapUsed` تصعد ولا تهبط بعد الحمل",
                "تسرب: مراجع محتجزة بلا تحرير",
                "لقطتا كومة متقارنتان وتتبع مسارات الاحتجاز",
                "رفع حد الذاكرة `--max-old-space-size` وحده",
              ],
              cellsEn: [
                "`heapUsed` climbs and never falls after load",
                "Leak: retained references never released",
                "Two comparative heap snapshots, trace retention paths",
                "Only raising `--max-old-space-size`",
              ],
            },
            {
              cellsAr: [
                "`p50` سليم و`p99` كارثي",
                "ذيل بطء: مسار نادر مكلف أو تشبع متقطع",
                "تحليل الآثار البطيئة وتتبع المسار النادر",
                "تحسين المسار الشائع السريع أصلًا",
              ],
              cellsEn: [
                "Healthy `p50`, catastrophic `p99`",
                "Slow tail: a rare expensive path or intermittent saturation",
                "Analyze slow traces and hunt the rare path",
                "Optimizing the already-fast common path",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تنميط المعالج بـ`--cpu-prof` و`--prof` وقراءة الدوال الساخنة",
          en: "CPU profiling with `--cpu-prof` and `--prof`, reading hot functions",
        },
        paragraphs: {
          ar: [
            "لتنميط عملية قصيرة العمر أو سكربت، شغّله بالعلم `--cpu-prof` فيكتب Node.js عند الانتهاء ملف `.cpuprofile` تفتحه في أدوات مطوّر Chrome (تبويب Performance) فيعرض مخطط لهب: عرض كل شريط يتناسب مع زمن الدالة شاملًا ما تستدعيه، فتقفز الدوال الساخنة إلى العين فورًا. ويمكن توجيه الإخراج بمجلد عبر `--cpu-prof-dir`. أما `--prof` فيكتب سجل عينات خامًا باسم `isolate-*.log` يحوّله `node --prof-process isolate-*.log` إلى ملخص نصي يصنّف الزمن بين JavaScript وC++ ومجمّع القمامة، وهو مفيد في بيئات بلا واجهة رسومية كالحاويات وCI. وفي الحالتين تذكّر أن التنميط تحت حمل غير واقعي يعطي صورة غير واقعية؛ نمّط بحمل يشبه الإنتاج حجمًا وبيانات.",
            "قراءة النتائج مهارة قرارية: ابحث أولًا عن **الدوال الساخنة ذات الزمن الذاتي المرتفع** (`Self Time`) لا الشامل فقط، فالدالة التي تستدعي كل شيء تظهر شاملًا دائمًا دون أن تكون هي المشكلة. ثم اسأل عن كل دالة ساخنة: هل عملها ضروري أصلًا؟ هل يُعاد حساب نتيجة ثابتة في كل طلب فتصلح ذاكرة مؤقتة؟ هل الخوارزمية تربيعية على بيانات تنمو؟ سيناريو واقعي: مخطط لهب يُظهر أن 60% من المعالج في تعبير نمطي واحد للتحقق من البريد يعاني تراجعًا كارثيًا على مدخلات خبيثة طويلة؛ العلاج تحقق أبسط وحد لطول المدخل، لا خادم أقوى. وبعد الإصلاح أعد التنميط والقياس نفسهما لإثبات التحسن رقميًا، فالملف قبل وبعد هو دليلك في مراجعة الشيفرة.",
          ],
          en: [
            "To profile a short-lived process or script, run it with `--cpu-prof`; on exit Node.js writes a `.cpuprofile` file that Chrome DevTools (Performance tab) opens as a flame graph: each bar's width is proportional to the function's time including what it calls, so hot functions leap out immediately. Output can be directed with `--cpu-prof-dir`. The `--prof` flag instead writes a raw sampling log named `isolate-*.log`, which `node --prof-process isolate-*.log` converts into a textual summary classifying time between JavaScript, C++, and the garbage collector—useful in headless environments such as containers and CI. In both cases, profiling under unrealistic load yields an unrealistic picture; profile with production-like volume and data.",
            "Reading results is a decision skill: look first for **hot functions with high self time**, not just total time, because a function that calls everything always looks large in total without being the problem. Then ask of each hot function: is its work necessary at all? Is a constant result recomputed per request, making it cacheable? Is the algorithm quadratic over growing data? A realistic scenario: a flame graph shows 60% of CPU in one email-validation regular expression suffering catastrophic backtracking on long malicious inputs; the cure is simpler validation plus an input-length cap, not a stronger server. After fixing, repeat the same profiling and measurement to prove the improvement numerically—the before-and-after profile is your evidence in code review.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// profile-target.mjs — a deliberately mixed workload to profile.
// Run:  node --cpu-prof --cpu-prof-dir=./profiles profile-target.mjs
//   or: node --prof profile-target.mjs
//       node --prof-process isolate-*.log > profile.txt

import { performance } from "node:perf_hooks";

// Hot path A: repeated JSON serialization of a large payload.
function serializeCatalog(courses) {
  let bytes = 0;
  for (let i = 0; i < 200; i += 1) {
    bytes += JSON.stringify(courses).length;
  }
  return bytes;
}

// Hot path B: quadratic duplicate scan (the real bug to find).
function findDuplicatesQuadratic(ids) {
  const duplicates = [];
  for (let i = 0; i < ids.length; i += 1) {
    for (let j = i + 1; j < ids.length; j += 1) {
      if (ids[i] === ids[j]) duplicates.push(ids[i]);
    }
  }
  return duplicates;
}

// The linear fix the profile should lead you to:
function findDuplicatesLinear(ids) {
  const seen = new Set();
  const duplicates = new Set();
  for (const id of ids) {
    if (seen.has(id)) duplicates.add(id);
    else seen.add(id);
  }
  return [...duplicates];
}

const courses = Array.from({ length: 500 }, (_, i) => ({
  id: \`course-\${i}\`,
  title: \`Course number \${i}\`,
  lessons: Array.from({ length: 20 }, (_, j) => \`lesson-\${j}\`),
}));
const ids = Array.from({ length: 8_000 }, (_, i) => \`user-\${i % 7_900}\`);

let startedAt = performance.now();
console.log("Serialized bytes:", serializeCatalog(courses));
console.log("serializeCatalog ms:", Math.round(performance.now() - startedAt));

startedAt = performance.now();
console.log("Duplicates (quadratic):", findDuplicatesQuadratic(ids).length);
console.log("quadratic ms:", Math.round(performance.now() - startedAt));

startedAt = performance.now();
console.log("Duplicates (linear):", findDuplicatesLinear(ids).length);
console.log("linear ms:", Math.round(performance.now() - startedAt));
// Profile first, then fix the hottest self-time function, then re-profile.
// Guessing would likely have optimized JSON; measuring finds the O(n^2).`,
          explanation: {
            ar: "يخلط السكربت عملين مكلفين — تسلسل JSON متكرر وفحص تكرار تربيعي — فيكشف التنميط أيهما يهيمن على الزمن الذاتي بدل تخمين المطوّر، ويعرض الإصلاح الخطي بـ`Set` الذي يثبته إعادة القياس.",
            en: "The script mixes two expensive workloads—repeated JSON serialization and a quadratic duplicate scan—so profiling reveals which dominates self time instead of developer guessing, and shows the linear `Set` fix that re-measurement then proves.",
          },
          expectedOutput: `Serialized bytes: 24800000
serializeCatalog ms: 180
Duplicates (quadratic): 100
quadratic ms: 640
Duplicates (linear): 100
linear ms: 2
// --cpu-prof flame graph: findDuplicatesQuadratic owns ~75% self time.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نمّط بحمل يشبه الإنتاج وإلا حسّنت المكان الخاطئ",
            en: "Tip: profile under production-like load or you will optimize the wrong place",
          },
          body: {
            ar: "بيانات اختبار صغيرة تخفي الخوارزميات التربيعية وتضخّم كلفة البدء. استخدم أحجام بيانات وتوزيعات طلبات قريبة من الواقع، وكرر القياس حتى تستقر الأرقام قبل الحكم.",
            en: "Small test data hides quadratic algorithms and inflates startup costs. Use data sizes and request distributions close to reality, and repeat measurements until numbers stabilize before judging.",
          },
        },
      },
      {
        title: {
          ar: "تسربات الذاكرة ولقطات الكومة واختبار الحمل والضغط الخلفي",
          en: "Memory leaks, heap snapshots, load testing, and backpressure",
        },
        paragraphs: {
          ar: [
            "يبدأ تشخيص التسرب بالملاحظة لا باللقطات: راقب `process.memoryUsage().heapUsed` عبر الزمن مع الحمل؛ فالنمط السليم صعود وهبوط كأسنان المنشار مع تجميع القمامة، ونمط التسرب صعود درجّي لا يعود إلى خط الأساس بعد انتهاء الحمل. عند التأكد، خذ **لقطة كومة** أولى بعد تسخين العملية، ثم طبّق حملًا معروفًا (ألف طلب مثلًا)، ثم لقطة ثانية، وقارنهما في أدوات مطوّر Chrome: الكائنات التي نمت بعدد وحجم يتناسبان مع الحمل هي المشتبه بها، ومسار الاحتجاز (`Retainers`) يريك من يمسكها — ذاكرة مؤقتة عالمية، مصفوفة مستمعين، إغلاق في طابور. برمجيًا تستدعي `v8.writeHeapSnapshot()` من وحدة `node:v8` فتكتب ملف `.heapsnapshot` وتعيد اسمه، وفي الإنتاج يتيح العلم `--heapsnapshot-signal=SIGUSR2` أخذ لقطة بإشارة نظام دون إعادة تشغيل أو فتح منفذ تصحيح.",
            "ويتحقق **اختبار الحمل (`Load Testing`)** من السلوك تحت ضغط متزامن واقعي: أداة `autocannon` سريعة من سطر الأوامر لقياس نقطة نهاية واحدة بعدد اتصالات ومدة محددين، و`k6` لسيناريوهات مكتوبة بمراحل تصاعدية وحدود نجاح (`Thresholds`) تفشل عند تجاوز `p95` أو معدل الأخطاء. اقرأ النتائج دائمًا بالنسب المئوية ومعدل الأخطاء معًا، واختبر في بيئة تشبه الإنتاج ببيانات واقعية الحجم، ولا تختبر حملًا على إنتاج حقيقي دون تنسيق وحدود إيقاف. ويرتبط هذا كله بدرس التدفقات: فحين ينتج مصدرٌ أسرع مما يستهلك مصرفٌ دون **ضغط خلفي (`Backpressure`)** — تجاهل قيمة `write()` المعادة وحدث `drain` — تتكدس البيانات في الذاكرة حتى تنفجر العملية؛ وكثير من «تسربات الذاكرة» المزعومة هي في الحقيقة ضغط خلفي مهمل يظهر فقط تحت الحمل.",
          ],
          en: [
            "Leak diagnosis starts with observation, not snapshots: watch `process.memoryUsage().heapUsed` over time alongside load; the healthy pattern is a sawtooth rising and falling with garbage collection, while a leak climbs in steps and never returns to baseline after load ends. Once confirmed, take a first **heap snapshot** after warm-up, apply known load (a thousand requests, say), take a second snapshot, and compare them in Chrome DevTools: objects that grew in count and size proportionally to load are the suspects, and the retainers path shows who holds them—a global cache, a listeners array, a closure in a queue. Programmatically, `v8.writeHeapSnapshot()` from `node:v8` writes a `.heapsnapshot` file and returns its name, and in production the `--heapsnapshot-signal=SIGUSR2` flag takes a snapshot on an OS signal without restarting or opening a debug port.",
            "**Load testing** verifies behavior under realistic concurrent pressure: `autocannon` is a fast command-line tool measuring one endpoint with defined connections and duration, while `k6` supports scripted scenarios with ramp stages and thresholds that fail when `p95` or error rate is breached. Always read results as percentiles together with error rate, test in a production-like environment with realistic data sizes, and never load-test real production without coordination and stop limits. All of this connects back to the streams lesson: when a source produces faster than a sink consumes without **backpressure**—ignoring `write()`'s return value and the `drain` event—data piles up in memory until the process bursts; many alleged “memory leaks” are really neglected backpressure appearing only under load.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// memory-diagnostics.mjs (Node.js 22 ESM)
// Production snapshot on demand: node --heapsnapshot-signal=SIGUSR2 app.mjs
// then: kill -SIGUSR2 <pid>  (writes a .heapsnapshot file)
import v8 from "node:v8";

export function memorySnapshot(label) {
  const usage = process.memoryUsage();
  const toMb = (bytes) => Math.round((bytes / 1024 / 1024) * 10) / 10;
  const snapshot = {
    label,
    rssMb: toMb(usage.rss), // total process memory held from the OS
    heapTotalMb: toMb(usage.heapTotal), // V8 heap reserved
    heapUsedMb: toMb(usage.heapUsed), // live JS objects (watch this trend)
    externalMb: toMb(usage.external), // Buffers and other off-heap memory
    arrayBuffersMb: toMb(usage.arrayBuffers),
  };
  console.log(JSON.stringify({ level: "info", msg: "memory", ...snapshot }));
  return snapshot;
}

export function takeHeapSnapshot(tag) {
  // Returns the file name; compare two snapshots in Chrome DevTools
  // (Memory tab) to find objects that grew with the applied load.
  const fileName = v8.writeHeapSnapshot(\`heap-\${tag}.heapsnapshot\`);
  console.log(\`Heap snapshot written: \${fileName}\`);
  return fileName;
}

// --- The three classic leak shapes, and their fixes ---

// 1) Unbounded cache: grows forever. Fix: cap size + TTL eviction.
class BoundedCache {
  #map = new Map();
  constructor(maxEntries = 1_000) {
    this.maxEntries = maxEntries;
  }
  set(key, value) {
    if (this.#map.size >= this.maxEntries) {
      // Evict the oldest entry (Map preserves insertion order).
      this.#map.delete(this.#map.keys().next().value);
    }
    this.#map.set(key, value);
  }
  get(key) {
    return this.#map.get(key);
  }
  get size() {
    return this.#map.size;
  }
}

// 2) Listener accumulation: emitter.on(...) per request without removal.
//    Fix: register once, or remove with emitter.off / { once: true }.
// 3) Closure retention: a small callback capturing a huge array.
//    Fix: extract the needed fields before creating the closure.

const cache = new BoundedCache(3);
for (let i = 0; i < 10; i += 1) cache.set(\`key-\${i}\`, { payload: i });
console.log("Bounded cache size after 10 inserts (cap 3):", cache.size);
memorySnapshot("after-demo");
// Load-test the fixed service, for example:
//   npx autocannon -c 50 -d 30 http://127.0.0.1:3000/courses
// Read p95/p99 and the error count together — never the average alone.`,
          explanation: {
            ar: "يجمع المثال مؤشرات `process.memoryUsage` الخمسة مع تفسير كل منها، وأخذ لقطة كومة برمجيًا للمقارنة، وإصلاح الذاكرة المؤقتة غير المحدودة بسقف وإخلاء الأقدم، مع تذكير بشكلَي التسرب الآخرين وأمر اختبار حمل عملي.",
            en: "The example combines all five `process.memoryUsage` indicators with their meanings, programmatic heap-snapshot capture for comparison, and the bounded-cache fix with oldest-first eviction, plus reminders of the other two leak shapes and a practical load-test command.",
          },
          expectedOutput: `Bounded cache size after 10 inserts (cap 3): 3
{"level":"info","msg":"memory","label":"after-demo","rssMb":48.2,"heapTotalMb":12.5,"heapUsedMb":8.1,"externalMb":1.4,"arrayBuffersMb":0.1}`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رفع حد الذاكرة يؤجل التسرب ولا يعالجه",
            en: "Warning: raising the memory limit postpones a leak, it does not cure it",
          },
          body: {
            ar: "العلم `--max-old-space-size` يمنح العملية كومة أكبر فيتأخر الانهيار ساعات أو أيامًا ثم يعود أكبر. عالج سبب الاحتجاز بلقطات الكومة، واستخدم رفع الحد فقط كإجراء مؤقت موثق أثناء الإصلاح.",
            en: "The `--max-old-space-size` flag gives the process a larger heap, delaying the crash by hours or days before it returns bigger. Fix the retention cause with heap snapshots, using a raised limit only as a documented temporary measure during the fix.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "التحسين بالتخمين دون خط أساس وقياس قبلي وبعدي",
          en: "Optimizing by guessing without a baseline and before/after measurement",
        },
        body: {
          ar: "إعادة كتابة شيفرة «تبدو بطيئة» قد تعقّد النظام دون أي مكسب قابل للإثبات، وتمنع معرفة هل تحسن شيء أصلًا. قِس أولًا، وغيّر شيئًا واحدًا، وأعد القياس بالشروط نفسها، واحتفظ بالأرقام في وصف التغيير.",
          en: "Rewriting code that “looks slow” can complicate the system with no provable gain and leaves no way to know whether anything improved. Measure first, change one thing, re-measure under identical conditions, and keep the numbers in the change description.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "عمل متزامن ثقيل في معالج طلب يجمّد كل الطلبات وفحوص الصحة",
          en: "Heavy synchronous work in a request handler freezes all requests and health checks",
        },
        body: {
          ar: "حلقة حسابية أو `JSON.parse` ضخم أو تعبير نمطي كارثي يحتكر حلقة الأحداث فيتأخر كل شيء خلفه بما فيه `/healthz`. قسّم العمل دفعات متنازلة، أو انقله إلى طابور وعامل خلفي أو `Worker Thread`، وحدّد حجم المدخلات دائمًا.",
          en: "A computational loop, huge `JSON.parse`, or catastrophic regex monopolizes the event loop, delaying everything behind it including `/healthz`. Chunk work with yields, move it to a queue with a background worker or a worker thread, and always cap input sizes.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "لقطات الكومة وملفات التنميط قد تحمل أسرارًا وبيانات مستخدمين",
          en: "Heap snapshots and profile files may contain secrets and user data",
        },
        body: {
          ar: "لقطة الكومة صورة كاملة لذاكرة العملية بما فيها رموز الجلسات والبيانات الشخصية قيد المعالجة. عاملها كملفات حساسة: لا ترفعها إلى مستودعات أو خدمات عامة، وشاركها داخل الفريق فقط، واحذفها بعد انتهاء التشخيص.",
          en: "A heap snapshot is a complete picture of process memory, including session tokens and personal data being processed. Treat it as sensitive: never upload it to repositories or public services, share only within the team, and delete it after diagnosis.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قياس تأخر حلقة الأحداث وإصلاح معالج حاجب",
          en: "Measure event-loop lag and fix a blocking handler",
        },
        prompt: {
          ar: "لديك دالة `buildReport(rows)` تجمّع مئات آلاف الصفوف متزامنًا فتجمّد الخادم. قِس تأخر حلقة الأحداث قبلها وبعدها، ثم أعد كتابتها دفعات متنازلة بـ`setImmediate` بحيث يبقى التأخر منخفضًا مع النتيجة نفسها.",
          en: "A `buildReport(rows)` function aggregates hundreds of thousands of rows synchronously, freezing the server. Measure event-loop lag around it, then rewrite it in yielding chunks with `setImmediate` so lag stays low with identical results.",
        },
        requirements: {
          ar: [
            "استخدام `monitorEventLoopDelay` وقراءة `p99` بالمللي ثانية قبل الإصلاح وبعده.",
            "معالجة الصفوف دفعات محدودة الحجم مع تنازل `setImmediate` بين الدفعات.",
            "التحقق بتأكيد أن نتيجة النسخة المقسّمة تساوي نتيجة النسخة الحاجبة تمامًا.",
          ],
          en: [
            "Use `monitorEventLoopDelay` and read `p99` in milliseconds before and after the fix.",
            "Process rows in bounded chunks, yielding with `setImmediate` between chunks.",
            "Assert the chunked version's result exactly equals the blocking version's.",
          ],
        },
        hint: {
          ar: "اختر حجم دفعة يوازن بين كلفة التنازل المتكرر ومدة احتكار الحلقة؛ جرّب قيمًا وقِس بدل اختيار رقم سحري واحد.",
          en: "Choose a chunk size balancing repeated-yield overhead against loop monopolization time; try values and measure instead of picking one magic number.",
        },
        solution: {
          language: "javascript",
          code: `// report-lag.mjs (Node.js 22 ESM) — run: node report-lag.mjs
import { monitorEventLoopDelay } from "node:perf_hooks";
import assert from "node:assert/strict";

const lag = monitorEventLoopDelay({ resolution: 10 });
lag.enable();
const lagP99Ms = () => {
  const value = Math.round((lag.percentile(99) / 1e6) * 10) / 10;
  lag.reset();
  return value;
};

const rows = Array.from({ length: 400_000 }, (_, i) => ({
  courseId: \`course-\${i % 50}\`,
  amountCents: (i * 37) % 10_000,
}));

// Blocking version: one synchronous pass monopolizes the loop.
function buildReportBlocking(input) {
  const totals = new Map();
  for (const row of input) {
    // Simulate per-row work (validation, formatting, tax math).
    let acc = 0;
    for (let k = 0; k < 200; k += 1) acc += Math.sqrt(k + row.amountCents);
    totals.set(row.courseId, (totals.get(row.courseId) ?? 0) + row.amountCents);
    if (acc === -1) throw new Error("unreachable");
  }
  return totals;
}

// Chunked version: identical math, yields between bounded chunks.
async function buildReportChunked(input, chunkSize = 5_000) {
  const totals = new Map();
  for (let start = 0; start < input.length; start += chunkSize) {
    const end = Math.min(input.length, start + chunkSize);
    for (let i = start; i < end; i += 1) {
      const row = input[i];
      let acc = 0;
      for (let k = 0; k < 200; k += 1) acc += Math.sqrt(k + row.amountCents);
      totals.set(row.courseId, (totals.get(row.courseId) ?? 0) + row.amountCents);
      if (acc === -1) throw new Error("unreachable");
    }
    await new Promise((resolve) => setImmediate(resolve));
  }
  return totals;
}

// Warm up sampling first: resetting immediately before blocking work
// would hide the delayed sample from the histogram.
await new Promise((resolve) => setTimeout(resolve, 100));
lag.reset();
await new Promise((resolve) => setTimeout(resolve, 100));
const blockingResult = buildReportBlocking(rows);
await new Promise((resolve) => setTimeout(resolve, 60));
console.log("Event-loop lag p99 after BLOCKING report (ms):", lagP99Ms());

await new Promise((resolve) => setTimeout(resolve, 100));
const chunkedResult = await buildReportChunked(rows);
await new Promise((resolve) => setTimeout(resolve, 60));
console.log("Event-loop lag p99 after CHUNKED report (ms):", lagP99Ms());

assert.deepEqual(chunkedResult, blockingResult);
console.log("Results identical; only responsiveness changed.");`,
          explanation: {
            ar: "يقارن الحل النسختين بقياس `p99` لتأخر الحلقة نفسه وتأكيد تطابق النتائج، فيثبت أن التقسيم المتنازل يصلح الاستجابة دون تغيير المنطق، وهو جوهر إصلاح الحجب قبل اللجوء إلى خيوط عاملة.",
            en: "The solution compares both versions with the same lag `p99` measurement and an identical-results assertion, proving chunked yielding fixes responsiveness without changing logic—the essence of fixing blocking before reaching for worker threads.",
          },
        },
      },
      {
        title: {
          ar: "اصطياد تسرب ذاكرة بذاكرة مؤقتة محدودة ومستمعين منضبطين",
          en: "Hunt a memory leak with a bounded cache and disciplined listeners",
        },
        prompt: {
          ar: 'خدمة تحتفظ بنتائج بحث في `Map` عالمي بلا حد، وتضيف مستمع `on("update")` لكل اتصال دون إزالته عند الإغلاق، فتصعد ذاكرتها حتى الانهيار. أعد تصميم الجزأين بحيث تستقر الذاكرة، واشرح كيف تثبت الإصلاح بلقطتي كومة.',
          en: 'A service caches search results in an unbounded global `Map` and adds an `on("update")` listener per connection without removing it on close, so memory climbs until crash. Redesign both parts so memory stabilizes, and explain how two heap snapshots prove the fix.',
        },
        requirements: {
          ar: [
            "ذاكرة مؤقتة بسقف عدد عناصر وإخلاء للأقدم، أو مدة صلاحية لكل مدخل.",
            "إزالة مستمع الاتصال عند حدث الإغلاق أو تسجيله بـ`once` حيث يناسب.",
            "وصف إجراء لقطتين: بعد التسخين، ثم بعد حمل معروف، ومقارنة نمو الكائنات ومسارات احتجازها.",
          ],
          en: [
            "A cache with an entry cap and oldest-first eviction, or a TTL per entry.",
            "Removing each connection's listener on close, or registering with `once` where appropriate.",
            "Describing the two-snapshot procedure: after warm-up, then after known load, comparing object growth and retention paths.",
          ],
        },
        hint: {
          ar: "كل مرجع طويل العمر إلى بيانات قصيرة العمر هو تسرب محتمل؛ اسأل عن كل بنية عالمية: ما حد نموها؟ ومن يزيل عناصرها ومتى؟",
          en: "Every long-lived reference to short-lived data is a potential leak; ask of every global structure: what bounds its growth, and who removes its entries, when?",
        },
        solution: {
          language: "javascript",
          code: `// leak-fixes.mjs (Node.js 22 ESM)
import { EventEmitter } from "node:events";
import v8 from "node:v8";

// --- Fix 1: bounded cache with TTL instead of an ever-growing Map ---
class TtlBoundedCache {
  #entries = new Map(); // key -> { value, expiresAt }
  constructor({ maxEntries = 500, ttlMs = 60_000 } = {}) {
    this.maxEntries = maxEntries;
    this.ttlMs = ttlMs;
  }
  get(key) {
    const entry = this.#entries.get(key);
    if (!entry) return undefined;
    if (Date.now() >= entry.expiresAt) {
      this.#entries.delete(key);
      return undefined;
    }
    return entry.value;
  }
  set(key, value) {
    if (this.#entries.size >= this.maxEntries) {
      this.#entries.delete(this.#entries.keys().next().value); // evict oldest
    }
    this.#entries.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }
  get size() {
    return this.#entries.size;
  }
}

// --- Fix 2: listener removed when its connection closes ---
const bus = new EventEmitter();
bus.setMaxListeners(0); // we manage cleanup explicitly below

function attachConnection(connection) {
  const onUpdate = (payload) => connection.send(payload);
  bus.on("update", onUpdate);
  connection.once("close", () => {
    bus.off("update", onUpdate); // no retention after disconnect
  });
}

// Simulate many short-lived connections:
for (let i = 0; i < 1_000; i += 1) {
  const connection = new EventEmitter();
  connection.send = () => {};
  attachConnection(connection);
  connection.emit("close");
}
console.log("Listeners after 1000 closed connections:", bus.listenerCount("update"));

const cache = new TtlBoundedCache({ maxEntries: 100, ttlMs: 5_000 });
for (let i = 0; i < 10_000; i += 1) cache.set(\`q-\${i}\`, { results: [i] });
console.log("Cache size after 10000 inserts (cap 100):", cache.size);

// --- Proving it with heap snapshots ---
// 1) Warm up, then: v8.writeHeapSnapshot("before.heapsnapshot")
// 2) Apply known load (e.g. 10k searches + 1k connections).
// 3) v8.writeHeapSnapshot("after.heapsnapshot")
// 4) Compare in Chrome DevTools > Memory: with the fixes, Map entries
//    and listener closures no longer grow proportionally to load, and
//    heapUsed returns near baseline after garbage collection.
console.log("Snapshot helper ready:", typeof v8.writeHeapSnapshot === "function");`,
          explanation: {
            ar: "يعالج الحل سببي الاحتجاز معًا: سقف وصلاحية للذاكرة المؤقتة فلا تنمو بلا حد، وإزالة مستمع كل اتصال عند إغلاقه فلا تتراكم الإغلاقات، مع إجراء لقطتين يثبت استقرار النمو بعد حمل معروف.",
            en: "The solution fixes both retention causes: a cap and TTL so the cache cannot grow unboundedly, and per-connection listener removal on close so closures never accumulate—with a two-snapshot procedure proving growth stabilizes after known load.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قِس قبل أن تحسّن دائمًا: خط أساس وفرضية وتغيير واحد وإعادة قياس بالشروط نفسها، وإلا فالتحسين مقامرة.",
      "تأخر حلقة الأحداث بـ`monitorEventLoopDelay` يفصل الحجب المتزامن داخل عمليتك عن بطء التبعيات الخارجية.",
      "نمّط المعالج بـ`--cpu-prof` أو `--prof`/`--prof-process` وطارد الدوال الساخنة ذات الزمن الذاتي لا التخمينات.",
      "التسرب مراجع محتجزة: ذاكرة مؤقتة بلا حد أو مستمعون متراكمون أو إغلاقات واسعة، وتشخيصه بلقطتي كومة متقارنتين.",
      "اختبر الحمل بأدوات مثل `autocannon` و`k6` واقرأ `p95`/`p99` ومعدل الأخطاء، واحترم الضغط الخلفي في التدفقات.",
    ],
    takeawaysEn: [
      "Always measure before optimizing: baseline, hypothesis, one change, re-measurement under identical conditions—or optimization is gambling.",
      "Event-loop lag via `monitorEventLoopDelay` separates synchronous blocking inside your process from slow external dependencies.",
      "Profile CPU with `--cpu-prof` or `--prof`/`--prof-process` and chase hot functions by self time, not guesses.",
      "A leak is retained references: an unbounded cache, accumulating listeners, or wide closures—diagnosed with two comparative heap snapshots.",
      "Load-test with tools such as `autocannon` and `k6`, read `p95`/`p99` with error rate, and respect stream backpressure.",
    ],
    glossary: [
      {
        term: "Event-Loop Lag",
        definition: {
          ar: "تأخر تنفيذ ردات النداء عن موعدها لأن شيفرة متزامنة احتلت حلقة الأحداث، ويُقاس بـ`monitorEventLoopDelay`.",
          en: "How late callbacks run because synchronous code occupied the event loop, measured with `monitorEventLoopDelay`.",
        },
      },
      {
        term: "CPU Profiling / Sampling",
        definition: {
          ar: "تسجيل مكدس الاستدعاء آلاف المرات في الثانية لمعرفة الدوال الأكثر استهلاكًا لزمن المعالج دون قياس كل استدعاء.",
          en: "Recording the call stack thousands of times per second to find the functions consuming the most CPU time without timing every call.",
        },
      },
      {
        term: "Flame Graph",
        definition: {
          ar: "عرض بصري لنتائج التنميط يتناسب فيه عرض شريط كل دالة مع زمنها شاملًا ما تستدعيه، فتبرز الدوال الساخنة.",
          en: "A visual profile where each function's bar width is proportional to its time including callees, making hot functions stand out.",
        },
      },
      {
        term: "Heap Snapshot",
        definition: {
          ar: "صورة كاملة لكائنات ذاكرة العملية ومراجعها، تُقارن لقطتان منها لاكتشاف الكائنات المتراكمة ومسارات احتجازها.",
          en: "A complete picture of process memory objects and references; comparing two reveals accumulating objects and their retention paths.",
        },
      },
      {
        term: "Load Testing",
        definition: {
          ar: "توليد طلبات متزامنة واقعية الحجم لقياس النسب المئوية لزمن الاستجابة ومعدل الأخطاء تحت الضغط قبل الإنتاج.",
          en: "Generating realistic concurrent requests to measure latency percentiles and error rate under pressure before production.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// complete-performance-demo.mjs (Node.js 22 LTS ESM)
// Measure first: lag histogram + timing + memory + a bounded cache.
import { monitorEventLoopDelay, performance } from "node:perf_hooks";
import assert from "node:assert/strict";

const lag = monitorEventLoopDelay({ resolution: 10 });
lag.enable();

function lagSnapshot(label) {
  const toMs = (ns) => Math.round((ns / 1e6) * 10) / 10;
  const snapshot = {
    label,
    meanMs: toMs(lag.mean),
    p95Ms: toMs(lag.percentile(95)),
    p99Ms: toMs(lag.percentile(99)),
    maxMs: toMs(lag.max),
  };
  lag.reset();
  console.log("Event-loop lag:", snapshot);
  return snapshot;
}

function memoryMb() {
  const usage = process.memoryUsage();
  const toMb = (bytes) => Math.round((bytes / 1024 / 1024) * 10) / 10;
  return { rssMb: toMb(usage.rss), heapUsedMb: toMb(usage.heapUsed) };
}

// --- Baseline: identical work, blocking vs yielding ---
function blockingWork(limit) {
  let total = 0;
  for (let i = 0; i < limit; i += 1) total += Math.sqrt(i);
  return total;
}
async function yieldingWork(limit, chunkSize = 250_000) {
  let total = 0;
  for (let start = 0; start < limit; start += chunkSize) {
    const end = Math.min(limit, start + chunkSize);
    for (let i = start; i < end; i += 1) total += Math.sqrt(i);
    await new Promise((resolve) => setImmediate(resolve));
  }
  return total;
}

const LIMIT = 60_000_000;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
// Warm up sampling first: resetting immediately before blocking work
// would hide the delayed sample from the histogram.
await sleep(100);
lag.reset();
await sleep(100);
let startedAt = performance.now();
const blockingTotal = blockingWork(LIMIT);
console.log("blockingWork ms:", Math.round(performance.now() - startedAt));
await sleep(60);
const blockingLag = lagSnapshot("after blocking work");

await sleep(100);
startedAt = performance.now();
const yieldingTotal = await yieldingWork(LIMIT);
console.log("yieldingWork ms:", Math.round(performance.now() - startedAt));
await sleep(60);
const yieldingLag = lagSnapshot("after yielding work");

assert.equal(yieldingTotal, blockingTotal, "same math, same result");
assert.ok(blockingLag.maxMs > 100, "blocking work shows up as loop lag");
assert.ok(
  yieldingLag.maxMs < blockingLag.maxMs,
  "yielding keeps the event loop responsive",
);
console.log("Same result, far lower lag: responsiveness fixed by chunking.");

// --- Bounded cache: memory stabilizes instead of leaking ---
class BoundedCache {
  #map = new Map();
  constructor(maxEntries) {
    this.maxEntries = maxEntries;
  }
  set(key, value) {
    if (this.#map.size >= this.maxEntries) {
      this.#map.delete(this.#map.keys().next().value);
    }
    this.#map.set(key, value);
  }
  get size() {
    return this.#map.size;
  }
}
const cache = new BoundedCache(100);
for (let i = 0; i < 50_000; i += 1) {
  cache.set(\`search-\${i}\`, { results: [i, i + 1, i + 2] });
}
assert.equal(cache.size, 100);
console.log("Cache size after 50k inserts (cap 100):", cache.size);
console.log("Process memory:", memoryMb());
console.log("Performance demo assertions passed.");`,
    quiz: [
      {
        questionAr:
          "زمن استجابة API مرتفع، لكن تأخر حلقة الأحداث منخفض والمعالج شبه خامل. أين تبحث أولًا؟",
        questionEn:
          "API latency is high, but event-loop lag is low and the CPU is nearly idle. Where do you look first?",
        optionsAr: [
          "تنميط معالج العملية للعثور على دالة ساخنة.",
          "رفع حد ذاكرة العملية فورًا.",
          "التبعيات الخارجية: استعلام قاعدة بيانات بطيء أو خدمة خارجية أو تشبع مجمع اتصالات، لأن العملية تنتظر لا تحسب.",
          "إعادة كتابة الخوارزميات الداخلية كلها.",
        ],
        optionsEn: [
          "Profile the process CPU to find a hot function.",
          "Immediately raise the process memory limit.",
          "External dependencies: a slow database query, external service, or saturated connection pool, because the process is waiting, not computing.",
          "Rewrite all internal algorithms.",
        ],
        answer: 2,
        explanationAr:
          "تأخر حلقة منخفض مع معالج خامل يعني أن الزمن يُقضى في الانتظار خارج العملية، فالتشخيص والعلاج عند التبعيات لا عند شيفرتك الحسابية.",
        explanationEn:
          "Low loop lag with an idle CPU means time is spent waiting outside the process, so diagnosis and cure lie with dependencies, not your computational code.",
      },
      {
        questionAr:
          "ذاكرة `heapUsed` تصعد درجّيًا ولا تعود لخط الأساس بعد انتهاء الحمل كل ليلة حتى تنهار العملية أسبوعيًا. ما الإجراء التشخيصي الصحيح؟",
        questionEn:
          "`heapUsed` climbs in steps, never returns to baseline after nightly load, and the process crashes weekly. What is the correct diagnostic procedure?",
        optionsAr: [
          "رفع `--max-old-space-size` كل أسبوع حتى يستقر النظام.",
          "لقطة كومة بعد التسخين ثم أخرى بعد حمل معروف، ومقارنة الكائنات النامية ومسارات احتجازها لتعيين سبب التسرب.",
          "إعادة تشغيل العملية كل ليلة واعتبار المشكلة محلولة.",
          "حذف الذاكرة المؤقتة كلها دون قياس أثرها في الأداء.",
        ],
        optionsEn: [
          "Raise `--max-old-space-size` every week until the system stabilizes.",
          "A heap snapshot after warm-up and another after known load, comparing growing objects and their retention paths to identify the leak cause.",
          "Restart the process nightly and consider the problem solved.",
          "Delete the entire cache without measuring its performance effect.",
        ],
        answer: 1,
        explanationAr:
          "النمط الدرجّي بصمة تسرب مراجع محتجزة؛ مقارنة لقطتين حول حمل معروف تعيّن الكائنات المتراكمة ومن يحتجزها بدل التخمين أو تأجيل الانهيار.",
        explanationEn:
          "The step pattern is the fingerprint of retained-reference leaks; comparing two snapshots around known load identifies accumulating objects and their retainers instead of guessing or postponing the crash.",
      },
      {
        questionAr:
          "مخطط لهب يُظهر دالة توجيه (`Router`) بعرض شامل ضخم، ودالة تعبير نمطي بزمن ذاتي يبلغ 60% من المعالج. أين يبدأ الإصلاح؟",
        questionEn:
          "A flame graph shows a router function with huge total width and a regex function with 60% self time. Where does the fix start?",
        optionsAr: [
          "الدالة ذات الزمن الذاتي المرتفع؛ فالعرض الشامل للموجه يشمل كل ما يستدعيه ولا يعني أنه هو المشكلة.",
          "دالة التوجيه لأن عرضها الشامل هو الأكبر.",
          "كلتاهما معًا بإعادة كتابة الخادم كاملًا.",
          "لا إصلاح، فمخططات اللهب للعرض فقط.",
        ],
        optionsEn: [
          "The high self-time function; the router's total width includes everything it calls and does not make it the problem.",
          "The router function, because its total width is largest.",
          "Both together by rewriting the whole server.",
          "No fix; flame graphs are only for display.",
        ],
        answer: 0,
        explanationAr:
          "الزمن الذاتي يحدد أين يُستهلك المعالج فعلًا؛ الدوال المستدعية لكل شيء تبدو ضخمة شاملًا دائمًا دون أن تكون موضع الخلل.",
        explanationEn:
          "Self time pinpoints where CPU is actually consumed; functions that call everything always look huge in total without being the fault site.",
      },
      {
        questionAr:
          "فريق حسّن نقطة نهاية «بحدسه» دون قياس قبلي، ثم قال إنها صارت أسرع لأن الشيفرة أقصر. ما الاعتراض المهني؟",
        questionEn:
          "A team optimized an endpoint “by intuition” with no prior measurement, then claimed it is faster because the code is shorter. What is the professional objection?",
        optionsAr: [
          "لا اعتراض، فالشيفرة الأقصر أسرع دائمًا.",
          "دون خط أساس وإعادة قياس بالشروط نفسها لا دليل على أي تحسن، وقد يكون التغيير أبطأ أو معقّدًا بلا مكسب.",
          "الاعتراض الوحيد أن التحسين كان يجب أن يكون أكبر.",
          "القياس مطلوب فقط في الأنظمة المالية.",
        ],
        optionsEn: [
          "No objection; shorter code is always faster.",
          "Without a baseline and re-measurement under identical conditions there is no evidence of improvement, and the change may be slower or needlessly complex.",
          "The only objection is that the optimization should have been bigger.",
          "Measurement is required only in financial systems.",
        ],
        answer: 1,
        explanationAr:
          "قاعدة القياس قبل التحسين تجعل كل ادعاء أداء قابلًا للدحض بالأرقام؛ طول الشيفرة ليس مقياس سرعة بأي حال.",
        explanationEn:
          "Measure-before-optimizing makes every performance claim falsifiable with numbers; code length is not a speed metric in any case.",
      },
    ],
  },
];
