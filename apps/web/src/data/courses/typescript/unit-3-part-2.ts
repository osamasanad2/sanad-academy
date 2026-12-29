import type { CourseLesson } from "@/data/course-types";

export const tsUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "typescript-testing-vitest-type-tests",
    titleAr: "الاختبار بـVitest واختبار الأنواع",
    titleEn: "Testing with Vitest and Type-Level Tests",
    summaryAr:
      "كتابة اختبارات وحدة وتكامل موثوقة باستخدام Vitest مع التحقق من الأنواع في وقت الترجمة عبر expectTypeOf وتعليق @ts-expect-error، وتصميم محاكيات (Mocks) آمنة للواجهات، وتطبيق نمط AAA مع إبقاء إعداد tsconfig للاختبارات صارمًا.",
    summaryEn:
      "Write reliable unit and integration tests with Vitest alongside compile-time type assertions via expectTypeOf and @ts-expect-error, craft type-safe interface mocks, apply the AAA pattern, and keep test tsconfig files strictly typed.",
    duration: "95 دقيقة",
    source:
      "https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-9.html",
    prerequisitesAr: [
      "إتقان الأنواع الأساسية والعامة (Generics) وتضييق الأنواع (Narrowing) في TypeScript 5.x.",
      "فهم كتابة الوحدات وتصاريح الأنواع (.d.ts) وإعداد ملف tsconfig.json.",
      "إلمام مبدئي بكتابة اختبارات الوحدات وتشغيل الأوامر عبر pnpm.",
    ],
    prerequisitesEn: [
      "Proficiency with TypeScript 5.x fundamentals, generics, and type narrowing.",
      "Understanding of modules, .d.ts declarations, and tsconfig.json configuration.",
      "Basic familiarity with unit testing concepts and running scripts via pnpm.",
    ],
    objectivesAr: [
      "تطبيق نمط AAA ‏(Arrange-Act-Assert) في اختبارات Vitest مع استدعاءات دقيقة ومقروءة.",
      "التحقق من توافق الأنواع المُرجَعة والمعاملات باستخدام expectTypeOf وassertType.",
      "كتابة اختبارات سلبية في وقت الترجمة باستخدام @ts-expect-error بدلًا من @ts-ignore.",
      "بناء محاكيات (Mocks/Stubs) مصنّفة بالكامل لواجهات المستودعات والخدمات دون استخدام as any.",
      "ضبط tsconfig للاختبارات بحيث يظل strict: true مفعّلًا دون إضعاف فحص شيفرة الإنتاج.",
    ],
    objectivesEn: [
      "Apply the Arrange-Act-Assert (AAA) pattern in Vitest with crisp, readable assertions.",
      "Verify inferred return types and parameters using expectTypeOf and assertType.",
      "Author compile-time negative tests with @ts-expect-error instead of @ts-ignore.",
      "Build strictly typed mocks and stubs for repository and service interfaces without as any.",
      "Configure test tsconfig files so strict: true remains enforced without weakening production checks.",
    ],
    explanationAr: [
      "يضمن مترجم TypeScript اتساق عقود البيانات أثناء التطوير، لكنه لا يتحقق من منطق الأعمال في وقت التشغيل ولا يمنع تلقائيًا انحدار الأنواع العامة (Type Regressions) عندما يطرأ تغيير غير مقصود على توقيع دالة أو نوع مُعمَّم. لذلك تجمع الهندسة البرمجية الحديثة في TypeScript 5.x بين اختبارات السلوك في وقت التشغيل باستخدام Vitest وبين اختبارات مستوى الأنواع (Type-Level Tests) التي تُنفّذ أثناء الترجمة.",
      "يدعم Vitest التحقق المزدوج بسلاسة: اختبارات expect(...) التقليدية تفحص القيم والأخطاء والسلوك الفعلي عند التشغيل، بينما تتيح دوال expectTypeOf(...) وassertType(...) التحقق من أن نوع المتغير أو القيمة المُرجَعة يطابق العقد المتوقع تمامًا (وليس مجرد any أو نوع أوسع مما ينبغي). وعند تفعيل خيار typecheck في Vitest، تُشغَّل ملفات *.test-d.ts عبر المترجم tsc لضمان سلامة النظامين معًا في خط التكامل المستمر.",
      "إلى جانب الاختبارات الإيجابية، يحتاج كل نظام أنواع قوي إلى اختبارات سلبية تثبت أن الاستخدام الخاطئ مرفوض بالفعل من المترجم. هنا يبرز توجيه @ts-expect-error كأداة اختبار رسمية: فهو يُخبر المترجم بأن السطر التالي يجب أن يُنتج خطأً في الأنواع؛ فإذا اختفى الخطأ بسبب اتساع غير مقصود في النوع (مثل تحوله إلى any)، يفشل البناء فورًا. وعلى النقيض، يُعد @ts-ignore خطرًا لأنه يُسكت الأخطاء بصمت حتى لو تغيّر سببها.",
      "تكتمل موثوقية الاختبارات بعزل الاعتماديات عبر محاكيات (Mocks) مصنّفة بالكامل تطبق نفس الواجهة البرمجية (Interface) المستخدمة في الإنتاج، مع تطبيق نمط الترتيب-التنفيذ-التحقق (AAA) وإبقاء ملف tsconfig الخاص بالاختبارات صارمًا (strict: true). فإرخاء قواعد الصرامة داخل الاختبارات يخفي أخطاءً حقيقية في عقود البيانات قبل وصولها إلى المستخدم.",
    ],
    explanationEn: [
      "The TypeScript compiler guarantees contract consistency during development, yet it cannot verify runtime business logic or automatically catch subtle type regressions when a generic signature or helper widens unexpectedly. Modern TypeScript 5.x engineering therefore pairs runtime behavioral tests in Vitest with compile-time type-level tests.",
      "Vitest supports both layers cleanly: standard expect(...) assertions validate runtime values, thrown errors, and side effects, while expectTypeOf(...) and assertType(...) prove that inferred types match the intended contract exactly (not any or an overly wide union). When typecheck is enabled in Vitest, *.test-d.ts files are checked by tsc so runtime and type assertions run together in CI.",
      "Strong type suites also need negative tests confirming that invalid calls are actually rejected by the compiler. The @ts-expect-error directive serves as a compile-time assertion: it requires the next line to produce a type error. If a future refactor accidentally widens a type and the error disappears, compilation fails immediately—unlike @ts-ignore, which silently hides bugs forever.",
      "Reliable test suites round out with strictly typed mocks implementing the exact same interface as production code, clear Arrange-Act-Assert (AAA) structure, and a strict test tsconfig (strict: true). Relaxing compiler strictness inside tests masks real contract drift before code ever reaches production.",
    ],
    sections: [
      {
        title: {
          ar: "1. نمط AAA في Vitest واختبارات السلوك الموثوقة",
          en: "1. The AAA Pattern in Vitest and Reliable Behavioral Tests",
        },
        paragraphs: {
          ar: [
            "ينظّم نمط AAA كل اختبار إلى ثلاث مراحل واضحة ومنفصلة بصريًا: الترتيب (Arrange) لتجهيز البيانات والاعتماديات المعزولة، والتنفيذ (Act) لاستدعاء الوحدة قيد الاختبار مرة واحدة فقط، والتحقق (Assert) لمقارنة النتيجة الفعلية بالمتوقعة. يمنع هذا الفصل تكديس عدة سيناريوهات داخل اختبار واحد ويسهّل تشخيص الأعطال فورًا.",
            "يُنصح بكتابة دوال مصنع (Factories) مصنّفة لبيانات الاختبار مع معامل overrides اختياري من النوع Partial<T>، حتى يتضح في كل اختبار الحقل الذي يؤثر فعلًا في الحالة المختبرة دون تكرار كائنات ضخمة أو اللجوء إلى تحويلات قسرية.",
          ],
          en: [
            "The AAA pattern splits every test into three distinct phases: Arrange prepares inputs and isolated collaborators, Act invokes the unit under test once, and Assert verifies the outcome against expectations. Separating these phases keeps tests focused and makes failures effortless to diagnose.",
            "Typed test factories accepting an optional Partial<T> overrides object highlight only the fields relevant to the scenario under test, eliminating boilerplate while preserving full type checking across fixtures.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { describe, expect, it } from "vitest";

interface EnrollmentRecord {
  id: string;
  studentId: string;
  courseCode: string;
  completedLessons: number;
  totalLessons: number;
}

function calculateProgressPercent(record: EnrollmentRecord): number {
  if (record.totalLessons <= 0) {
    throw new RangeError("totalLessons must be positive");
  }
  const clamped = Math.min(Math.max(record.completedLessons, 0), record.totalLessons);
  return Math.round((clamped / record.totalLessons) * 100);
}

function makeEnrollment(
  overrides: Partial<EnrollmentRecord> = {},
): EnrollmentRecord {
  return {
    id: "enr-101",
    studentId: "stu-01",
    courseCode: "TS-501",
    completedLessons: 5,
    totalLessons: 10,
    ...overrides,
  };
}

describe("calculateProgressPercent", () => {
  it("computes rounded completion percentage", () => {
    // Arrange
    const enrollment = makeEnrollment({ completedLessons: 2, totalLessons: 3 });

    // Act
    const percent = calculateProgressPercent(enrollment);

    // Assert
    expect(percent).toBe(67);
  });

  it("throws RangeError when totalLessons is zero", () => {
    // Arrange
    const invalid = makeEnrollment({ completedLessons: 0, totalLessons: 0 });

    // فعل وتأكيد
    expect(() => calculateProgressPercent(invalid)).toThrow(RangeError);
  });
});`,
          explanation: {
            ar: "تفصل دالة makeEnrollment بيانات التجهيز القياسية عن تفاصيل الحالة المختبرة، مع إبقاء كل اختبار يتبع خطوات AAA بوضوح.",
            en: "The makeEnrollment factory isolates default fixture data so each test highlights only the fields driving the scenario under AAA.",
          },
          expectedOutput:
            "PASS  progress.test.ts (2 tests) — computes rounded completion percentage; throws RangeError when totalLessons is zero",
        },
      },
      {
        title: {
          ar: "2. اختبار مستوى الأنواع عبر expectTypeOf و@ts-expect-error",
          en: "2. Type-Level Tests with expectTypeOf and @ts-expect-error",
        },
        paragraphs: {
          ar: [
            "توفر مكتبة Vitest دالة expectTypeOf (المبنية على الحزمة expect-type) لفحص الأنواع في وقت الترجمة بدقة عالية، مثل التحقق من المساواة التامة toEqualTypeOf وعدم التراجع إلى any عبر not.toBeAny. وتُكتب هذه الاختبارات غالبًا في ملفات تنتهي بـ .test-d.ts حتى لا تتداخل مع مقاييس وقت التشغيل.",
            "أما عند اختبار أن المترجم يرفض مدخلات غير صالحة (مثل تمرير معرّف طالب مكان معرّف دورة، أو نسيان حقل إلزامي)، فيُستخدم التعليق @ts-expect-error مباشرة فوق السطر المرفوض. إذا أزال أحد المطورين القيد النوعي لاحقًا، فسيُبلّغ المترجم فورًا عن Unused '@ts-expect-error' directive.",
          ],
          en: [
            "Vitest exposes expectTypeOf (powered by expect-type) for expressive compile-time assertions such as exact structural equality via toEqualTypeOf and anti-widening checks via not.toBeAny. Keeping these assertions in *.test-d.ts files cleanly separates type checks from runtime execution.",
            "To prove that the compiler rejects invalid usage (for instance, swapping branded IDs or omitting a required property), place @ts-expect-error directly above the invalid line. If a future change widens the type and removes the error, TypeScript immediately fails with an unused directive error.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { describe, expectTypeOf, it } from "vitest";

type CourseId = string & { readonly __brand: "CourseId" };
type StudentId = string & { readonly __brand: "StudentId" };

interface CourseSummary {
  readonly id: CourseId;
  readonly title: string;
  readonly credits: number;
}

declare function fetchCourse(id: CourseId): Promise<CourseSummary>;

describe("Course API type contract", () => {
  it("returns a strongly typed Promise<CourseSummary>", () => {
    const result = fetchCourse("TS-501" as CourseId);

    expectTypeOf(result).not.toBeAny();
    expectTypeOf(result).toEqualTypeOf<Promise<CourseSummary>>();
    expectTypeOf<CourseSummary["id"]>().toEqualTypeOf<CourseId>();
  });

  it("rejects mismatched branded IDs at compile time", () => {
    const studentId = "stu-99" as StudentId;

    // @ts-expect-error StudentId must not be assignable to CourseId
    fetchCourse(studentId);
  });
});`,
          explanation: {
            ar: "يتأكد الاختبار الأول من مطابقة النوع المُرجَع دون انحدار إلى any، بينما يثبت الاختبار الثاني عبر @ts-expect-error أن الخلط بين المعرّفات الموسومة مرفوض في وقت الترجمة.",
            en: "The first test guards the exact return type against widening to any, while @ts-expect-error proves mismatched branded IDs fail compilation.",
          },
          expectedOutput:
            "Typecheck passed: 0 unused @ts-expect-error directives, 2 type assertions verified",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا تُسكت أخطاء النوع بـ @ts-ignore أبدًا",
            en: "Security Callout: Never Silence Real Bugs with @ts-ignore",
          },
          body: {
            ar: "يُخفي @ts-ignore أي خطأ في السطر التالي إلى الأبد حتى بعد تغيّر سببه، مما قد يُخفي ثغرة في التحقق من الصلاحيات أو التحقق من صحة المدخلات عند حدود الثقة. استخدم @ts-expect-error فقط في الاختبارات السلبية مع تعليق يوضح الخطأ المتوقع تحديدًا.",
            en: "@ts-ignore suppresses any error on the next line indefinitely even if its root cause changes, potentially hiding authorization or input-validation bugs at trust boundaries. Reserve @ts-expect-error strictly for negative tests with an explicit rationale.",
          },
        },
      },
      {
        title: {
          ar: "3. محاكاة الواجهات المصنّفة (Type-Safe Mocks) دون as any",
          en: "3. Type-Safe Interface Mocking Without as any",
        },
        paragraphs: {
          ar: [
            "يؤدي استخدام كائنات محاكاة غير مصنّفة مثل {} as any as CourseRepository إلى انفصال الاختبارات عن واقع التطبيق؛ فإذا أُضيفت دالة جديدة إلى الواجهة أو تغيّر نوع معاملها، ستستمر الاختبارات في التمرير ظاهريًا بينما تنهار الشيفرة عند التشغيل.",
            "النهج السليم في TypeScript 5.x هو كتابة محاكاة تحقق الواجهة بالكامل عبر satisfies CourseRepository أو باستخدام دوال vi.fn<InterfaceMethod>() المصنّفة بـVitest. يوضّح الجدول التالي مقارنة عملية بين أساليب المحاكاة الشائعة.",
          ],
          en: [
            "Casting partial objects with {} as any as CourseRepository decouples tests from production contracts. If a method signature changes or a new member is added, tests may keep passing while production fails at runtime.",
            "Instead, satisfy the full interface using satisfies CourseRepository or type individual spies with vi.fn<MethodType>(). The table below compares common mocking approaches and their safety trade-offs.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { describe, expect, it, vi } from "vitest";

interface UserRepo {
  findByEmail(email: string): Promise<{ id: string; role: "student" | "instructor" } | null>;
}

class AuthService {
  constructor(private readonly users: UserRepo) {}

  async isInstructor(email: string): Promise<boolean> {
    const user = await this.users.findByEmail(email.trim().toLowerCase());
    return user?.role === "instructor";
  }
}

describe("AuthService with typed mocks", () => {
  it("normalizes email before querying repository", async () => {
    // Arrange
    const findByEmail = vi.fn<UserRepo["findByEmail"]>().mockResolvedValue({
      id: "u-1",
      role: "instructor",
    });
    const repo = { findByEmail } satisfies UserRepo;
    const service = new AuthService(repo);

    // Act
    const result = await service.isInstructor("  Ada@Sanad.edu ");

    // Assert
    expect(result).toBe(true);
    expect(findByEmail).toHaveBeenCalledOnce();
    expect(findByEmail).toHaveBeenCalledWith("ada@sanad.edu");
  });
});`,
          explanation: {
            ar: "يضمن استخدام vi.fn<UserRepo[\"findByEmail\"]>() مع satisfies UserRepo تطابق كل من توقيع الدالة المحاكاة وهوية الواجهة بالكامل.",
            en: "Pairing vi.fn<UserRepo[\"findByEmail\"]>() with satisfies UserRepo enforces both the spy signature and full interface conformance.",
          },
          expectedOutput:
            "PASS  auth-service.test.ts — normalizes email before querying repository",
        },
        table: {
          title: {
            ar: "مقارنة أساليب المحاكاة في اختبارات TypeScript",
            en: "Comparison of Mocking Approaches in TypeScript Tests",
          },
          headers: {
            ar: ["الأسلوب", "سلامة الأنواع", "اكتشاف تغيّر الواجهة", "مناسب لـ"],
            en: ["Approach", "Type Safety", "Detects Contract Drift", "Best For"],
          },
          rows: [
            {
              cellsAr: [
                "vi.fn<Interface[\"method\"]>() + satisfies",
                "عالية جدًا",
                "نعم، يفشل الترجمة فورًا",
                "اختبارات الوحدة للخدمات والمستودعات",
              ],
              cellsEn: [
                "vi.fn<Interface[\"method\"]>() + satisfies",
                "Very high",
                "Yes, fails compilation immediately",
                "Unit tests for services and repositories",
              ],
            },
            {
              cellsAr: [
                "بديل ذاكرة (In-Memory Fake)",
                "عالية جدًا",
                "نعم، ينفّذ الواجهة كاملة",
                "اختبارات التكامل وسلوك التخزين",
              ],
              cellsEn: [
                "In-memory fake implementation",
                "Very high",
                "Yes, implements the full contract",
                "Integration tests and stateful behavior",
              ],
            },
            {
              cellsAr: [
                "vi.mocked(fn) مع وحدة حقيقية",
                "متوسطة إلى عالية",
                "جزئيًا حسب الاستيراد",
                "عزل وحدات خارجية محددة",
              ],
              cellsEn: [
                "vi.mocked(fn) with real module",
                "Medium to high",
                "Partial, depends on imports",
                "Isolating specific external modules",
              ],
            },
            {
              cellsAr: [
                "{} as any as Repo",
                "منعدمة",
                "لا، يُخفي الأخطاء",
                "غير موصى به مطلقًا",
              ],
              cellsEn: [
                "{} as any as Repo",
                "None",
                "No, masks breaking changes",
                "Never recommended",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "4. إبقاء tsconfig الخاص بالاختبارات صارمًا وفصل المخرجات",
          en: "4. Keeping Test tsconfig Strict and Separating Build Output",
        },
        paragraphs: {
          ar: [
            "يخطئ كثير من الفرق حين يستثني ملفات الاختبار كليًا من tsc عبر exclude ثم يكتفي بأداة esbuild أو Vitest لتشغيلها؛ لأن أدوات التشغيل السريع تزيل الأنواع ولا تفحصها. النتيجة الحتمية هي تراكم أخطاء نوعية داخل الاختبارات دون أن ينتبه أحد.",
            "الحل المعماري النظيف هو الاحتفاظ بملف tsconfig.json للإنتاج يستثني ملفات *.test.ts و*.test-d.ts من مخرجات البناء، وإنشاء ملف tsconfig.test.json يرث منه (extends) مع إبقاء strict: true وnoUncheckedIndexedAccess: true وexactOptionalPropertyTypes: true وإضافة \"vitest/globals\" أو استيرادها صراحةً، وتشغيل tsc -p tsconfig.test.json --noEmit في CI.",
          ],
          en: [
            "A common mistake is excluding test files from tsc and relying solely on Vitest's fast transform runner. Because esbuild-based runners strip types without type-checking them, type errors quietly accumulate inside test suites.",
            "The clean architecture uses a production tsconfig.json that omits *.test.ts and *.test-d.ts from emitted artifacts, paired with a tsconfig.test.json extending the base config while keeping strict: true and noUncheckedIndexedAccess: true enabled. Running tsc -p tsconfig.test.json --noEmit in CI catches drift before merge.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// تمثيل مفاهيمي لإعدادات مقترنة موثّقة في CI:
interface TsConfigSummary {
  readonly extends?: string;
  readonly compilerOptions: {
    readonly strict: true;
    readonly noUncheckedIndexedAccess: true;
    readonly noEmit: true;
    readonly types: readonly string[];
  };
  readonly include: readonly string[];
}

export const testTsConfig: TsConfigSummary = {
  extends: "./tsconfig.json",
  compilerOptions: {
    strict: true,
    noUncheckedIndexedAccess: true,
    noEmit: true,
    types: ["node", "vitest/globals"],
  },
  include: ["src/**/*.ts", "src/**/*.test.ts", "src/**/*.test-d.ts"],
};

// ترتيب أوامر CI:
// 1. pnpm exec tsc -p tsconfig.test.json --noEmit
// 2. pnpm exec vitest run --typecheck`,
          explanation: {
            ar: "يرث tsconfig.test.json كل إعدادات الصرامة من ملف الإنتاج ويضيف ملفات الاختبار والأنواع مع noEmit: true للتحقق دون تلويث مجلد dist.",
            en: "tsconfig.test.json inherits strictness from the base config and includes test and .test-d.ts files with noEmit: true so dist stays clean.",
          },
          expectedOutput:
            "CI check sequence validated: tsc --noEmit -> vitest run --typecheck",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تجاهل تفعيل --typecheck أو tsc للاختبارات",
          en: "Skipping --typecheck or tsc for Tests",
        },
        body: {
          ar: "تشغيل vitest run وحده لا ينفّذ فحص الأنواع في ملفات الاختبار أو ملفات *.test-d.ts؛ قد تمر اختبارات expectTypeOf زائفًا لأنها دوال فارغة في وقت التشغيل.",
          en: "Running vitest run alone does not execute TypeScript type-checking on tests or *.test-d.ts files; expectTypeOf assertions become no-ops at runtime and appear green even when broken.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استبدال @ts-expect-error بـ @ts-ignore",
          en: "Using @ts-ignore Instead of @ts-expect-error",
        },
        body: {
          ar: "عندما يُصلح المطور سبب الخطأ أو يتوسع نوع البيانات إلى any، لا يشتكي @ts-ignore، فيستمر الاختبار السلبي بالمرور دون أن يختبر شيئًا فعليًا.",
          en: "When an underlying bug disappears or a type widens to any, @ts-ignore stays silent, leaving your negative test falsely green while verifying nothing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختبار دالة مصنّفة ورفض المدخلات غير الصالحة",
          en: "Exercise 1: Test a Typed Function and Reject Invalid Inputs",
        },
        prompt: {
          ar: "اكتب اختبارًا سلوكيًا بنمط AAA لدالة formatBadge(role: \"student\" | \"instructor\") واختبارًا نوعيًا يتأكد من أن القيمة المُرجَعة string ومن أن تمرير \"admin\" مرفوض في وقت الترجمة.",
          en: "Write an AAA behavioral test for formatBadge(role: \"student\" | \"instructor\") plus a type-level test proving the return type is string and passing \"admin\" fails compilation.",
        },
        requirements: {
          ar: [
            "استخدام describe وit وexpect من vitest.",
            "استخدام expectTypeOf للتحقق من النوع المُرجَع.",
            "استخدام @ts-expect-error مع تعليق توضيحي لرفض الدور \"admin\".",
          ],
          en: [
            "Use describe, it, and expect from vitest.",
            "Use expectTypeOf to assert the return type.",
            "Use @ts-expect-error with an explanatory comment to reject \"admin\".",
          ],
        },
        hint: {
          ar: "اجمع بين اختبار القيمة الفعلية في وقت التشغيل وفحص التوقيع داخل كتلة منفصلة للأنواع.",
          en: "Separate the runtime expectation from the type assertion block for maximum clarity.",
        },
        solution: {
          language: "typescript",
          code: `import { describe, expect, expectTypeOf, it } from "vitest";

type Role = "student" | "instructor";

function formatBadge(role: Role): string {
  return role === "instructor" ? "INSTRUCTOR" : "STUDENT";
}

describe("formatBadge", () => {
  it("formats instructor role in uppercase", () => {
    // Arrange
    const role: Role = "instructor";

    // Act
    const badge = formatBadge(role);

    // Assert
    expect(badge).toBe("INSTRUCTOR");
  });

  it("enforces role union and return type", () => {
    expectTypeOf(formatBadge).returns.toEqualTypeOf<string>();

    // @ts-expect-error "admin" غير قابل إسناد لـRole
    formatBadge("admin");
  });
});`,
          explanation: {
            ar: "يتحقق الحل من السلوك الفعلي في وقت التشغيل ومن صحة الاتحاد النصي في وقت الترجمة معًا.",
            en: "The solution validates both runtime output and compile-time union enforcement together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إنشاء Mock مصنّف بالكامل لواجهة إشعارات",
          en: "Exercise 2: Create a Fully Typed Mock for a Notification Port",
        },
        prompt: {
          ar: "صمّم واجهة Notifier تحتوي على send(to: string, message: string): Promise<boolean> ثم اكتب اختبارًا باستخدام vi.fn<Notifier[\"send\"]>() وsatisfies Notifier للتحقق من إرسال رسالة ترحيب.",
          en: "Define a Notifier interface with send(to: string, message: string): Promise<boolean>, then write a test using vi.fn<Notifier[\"send\"]>() and satisfies Notifier to verify a welcome message is sent.",
        },
        requirements: {
          ar: [
            "عدم استخدام any أو تحويلات as قسرية.",
            "التحقق من عدد الاستدعاءات والمعاملات الممررة.",
            "اتباع نمط AAA في ترتيب الاختبار.",
          ],
          en: [
            "Avoid any and unsafe type assertions.",
            "Assert call count and passed arguments.",
            "Follow the AAA pattern cleanly.",
          ],
        },
        hint: {
          ar: "اربط دالة mockResolvedValue(true) بوسيط vi.fn المصنّف ثم مرّر الكائن إلى الخدمة.",
          en: "Chain mockResolvedValue(true) onto the typed vi.fn spy and pass the object satisfying Notifier into the service.",
        },
        solution: {
          language: "typescript",
          code: `import { describe, expect, it, vi } from "vitest";

interface Notifier {
  send(to: string, message: string): Promise<boolean>;
}

async function welcomeStudent(notifier: Notifier, email: string): Promise<boolean> {
  return notifier.send(email, "Welcome to Sanad Academy");
}

describe("welcomeStudent", () => {
  it("dispatches a welcome notification", async () => {
    // Arrange
    const send = vi.fn<Notifier["send"]>().mockResolvedValue(true);
    const notifier = { send } satisfies Notifier;

    // Act
    const sent = await welcomeStudent(notifier, "learner@sanad.edu");

    // Assert
    expect(sent).toBe(true);
    expect(send).toHaveBeenCalledOnce();
    expect(send).toHaveBeenCalledWith("learner@sanad.edu", "Welcome to Sanad Academy");
  });
});`,
          explanation: {
            ar: "يحافظ satisfies Notifier على تطابق صارم بين المحاكاة وعقد الواجهة دون أي تحويل قسري.",
            en: "satisfies Notifier preserves strict contract alignment between the spy and the interface without unsafe casts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ادمج اختبارات السلوك في Vitest مع اختبارات مستوى الأنواع (*.test-d.ts) لكشف الانحدارات في وقت التشغيل ووقت الترجمة معًا.",
      "اعتمد نمط AAA ومصانع البيانات المصنّفة لجعل الاختبارات قصيرة وواضحة وسهلة الصيانة.",
      "استخدم @ts-expect-error للاختبارات السلبية وتجنب @ts-ignore لأنه يُخفي الأخطاء بصمت.",
      "ابنِ المحاكيات عبر vi.fn<Interface[\"method\"]>() مع satisfies لمنع انفصال الاختبارات عن عقود الإنتاج.",
      "شغّل tsc -p tsconfig.test.json --noEmit أو vitest --typecheck في CI مع إبقاء strict: true مفعّلًا.",
    ],
    takeawaysEn: [
      "Combine Vitest behavioral tests with *.test-d.ts type-level tests to catch regressions at both runtime and compile time.",
      "Use the AAA pattern and typed fixture factories to keep tests concise, readable, and maintainable.",
      "Prefer @ts-expect-error for compile-time negative tests and avoid @ts-ignore, which hides bugs silently.",
      "Build mocks with vi.fn<Interface[\"method\"]>() plus satisfies so tests never drift from production contracts.",
      "Run tsc -p tsconfig.test.json --noEmit or vitest --typecheck in CI with strict: true enabled.",
    ],
    glossary: [
      {
        term: "AAA Pattern",
        definition: {
          ar: "نمط هيكلة الاختبار إلى ثلاث خطوات منفصلة: Arrange (التجهيز) وAct (التنفيذ) وAssert (التحقق).",
          en: "Test structuring pattern separating Arrange (setup), Act (execution), and Assert (verification).",
        },
      },
      {
        term: "expectTypeOf",
        definition: {
          ar: "دالة تحقق على مستوى الأنواع في Vitest تُثبت أن نوع تعبير معيّن يطابق العقد المتوقع وقت الترجمة.",
          en: "Vitest's compile-time type assertion utility verifying that inferred types match expected contracts.",
        },
      },
      {
        term: "@ts-expect-error",
        definition: {
          ar: "توجيه مترجم يشترط صدور خطأ نوعي في السطر التالي؛ يفشل البناء إذا اختفى الخطأ.",
          en: "A compiler directive requiring the next line to produce a type error; fails the build if the error disappears.",
        },
      },
      {
        term: "Type-Safe Mock",
        definition: {
          ar: "محاكاة لاختبار وحدة تطبّق نفس واجهة الإنتاج وتُفحص توقيعاتها تلقائيًا بواسطة المترجم.",
          en: "A test double implementing the exact production interface with compiler-verified method signatures.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// نمط مساعد اختبار آمن نوع (Vitest + فحوص وقت ترجمة)
type Grade = "A" | "B" | "C" | "F";

interface Submission {
  readonly studentId: string;
  readonly score: number;
}

function toGrade(score: number): Grade {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  return "F";
}

function assertEqual<T>(label: string, actual: T, expected: T): void {
  if (actual !== expected) {
    throw new Error(\`[FAIL] \${label}: expected \${String(expected)}, got \${String(actual)}\`);
  }
  console.log(\`[PASS] \${label}\`);
}

// Arrange
const submission: Submission = { studentId: "stu-42", score: 87 };

// Act
const grade = toGrade(submission.score);

// Assert
assertEqual("score 87 maps to grade B", grade, "B");
assertEqual("score 65 maps to grade F", toGrade(65), "F");`,
    quiz: [
      {
        questionAr: "ما الميزة الجوهرية لـ @ts-expect-error مقارنةً بـ @ts-ignore في الاختبارات السلبية؟",
        questionEn: "What is the key advantage of @ts-expect-error over @ts-ignore in negative tests?",
        optionsAr: [
          "يتحقق @ts-expect-error في وقت التشغيل فقط",
          "يفشل الترجمة تلقائيًا إذا اختفى خطأ النوع المتوقع",
          "يُعطّل فحص strict في كامل الملف",
          "يسمح بتحويل القيم تلقائيًا إلى any",
        ],
        optionsEn: [
          "@ts-expect-error only runs at runtime",
          "Compilation fails automatically if the expected type error disappears",
          "It disables strict checking across the whole file",
          "It automatically casts values to any",
        ],
        answer: 1,
        explanationAr:
          "يضمن @ts-expect-error بقاء السطر المرفوض خطأً فعليًا؛ فإذا اتسع النوع أو أُصلح السبب فسيُبلّغ المترجم فورًا.",
        explanationEn:
          "@ts-expect-error guarantees the targeted line actually errors; if the type widens or the error disappears, the compiler immediately flags the unused directive.",
      },
      {
        questionAr: "لماذا لا يكفي تشغيل vitest run وحده للتحقق من اختبارات *.test-d.ts؟",
        questionEn: "Why is running vitest run alone insufficient to verify *.test-d.ts tests?",
        optionsAr: [
          "لأن Vitest لا يدعم TypeScript إلا في الإصدار 4",
          "لأن أدوات التشغيل السريع تزيل الأنواع دون فحصها ما لم يُفعّل --typecheck أو tsc",
          "لأن ملفات *.test-d.ts تعمل فقط داخل المتصفح",
          "لأن expectTypeOf ترمي استثناءً عند النجاح",
        ],
        optionsEn: [
          "Because Vitest only supports TypeScript 4",
          "Because fast runners strip types without checking them unless --typecheck or tsc runs",
          "Because *.test-d.ts files execute only in browsers",
          "Because expectTypeOf throws when an assertion passes",
        ],
        answer: 1,
        explanationAr:
          "تزيل أدوات مثل esbuild الأنواع للسرعة، لذلك يجب تشغيل tsc --noEmit أو vitest run --typecheck لتنفيذ فحوص الأنواع فعلًا.",
        explanationEn:
          "Transform runners like esbuild strip types for speed, so you must run tsc --noEmit or vitest run --typecheck to execute type assertions.",
      },
      {
        questionAr: "ما الأسلوب الأكثر أمانًا لمحاكاة واجهة UserRepo داخل اختبار وحدة؟",
        questionEn: "Which approach is safest for mocking a UserRepo interface in a unit test?",
        optionsAr: [
          "استخدام {} as any as UserRepo",
          "إضافة @ts-ignore قبل تمرير الكائن",
          "تعريف دوال vi.fn<UserRepo[\"method\"]>() وربط الكائن بـ satisfies UserRepo",
          "تعطيل strictNullChecks في tsconfig.test.json",
        ],
        optionsEn: [
          "Using {} as any as UserRepo",
          "Placing @ts-ignore before passing the object",
          "Defining vi.fn<UserRepo[\"method\"]>() spies and checking the object with satisfies UserRepo",
          "Disabling strictNullChecks in tsconfig.test.json",
        ],
        answer: 2,
        explanationAr:
          "يكتشف satisfies UserRepo أي تغيير في توقيعات الواجهة فورًا أثناء الترجمة دون اللجوء إلى تحويلات غير آمنة.",
        explanationEn:
          "satisfies UserRepo catches interface signature drift immediately at compile time without unsafe casts.",
      },
      {
        questionAr: "ما الترتيب الصحيح لمراحل نمط AAA في اختبار الوحدة؟",
        questionEn: "What is the correct order of phases in the AAA unit testing pattern?",
        optionsAr: [
          "Act ثم Assert ثم Arrange",
          "Assert ثم Arrange ثم Act",
          "Arrange ثم Act ثم Assert",
          "Arrange ثم Assert ثم Act",
        ],
        optionsEn: [
          "Act, Assert, Arrange",
          "Assert, Arrange, Act",
          "Arrange, Act, Assert",
          "Arrange, Assert, Act",
        ],
        answer: 2,
        explanationAr:
          "يبدأ الاختبار بتجهيز البيانات (Arrange)، ثم استدعاء السلوك مرة واحدة (Act)، ثم التحقق من النتيجة (Assert).",
        explanationEn:
          "Tests first set up inputs (Arrange), execute the behavior once (Act), and then verify the result (Assert).",
      },
    ],
  },
  {
    slug: "typescript-performance-project-references",
    titleAr: "أداء المترجم وProject References ومستودعات Monorepo",
    titleEn: "Compiler Performance, Project References, and Monorepos",
    summaryAr:
      "فهم آلية عمل Project References عبر خياري composite وreferences والبناء التزايدي (Incremental Builds)، وموازنة skipLibCheck، وتجنب الأنواع الشرطية أو العودية المرهقة للمترجم، وقياس الأداء باستخدام tsc --extendedDiagnostics.",
    summaryEn:
      "Master TypeScript Project References with composite and references, incremental builds, skipLibCheck trade-offs, avoiding pathological conditional/recursive types, and profiling compilation with tsc --extendedDiagnostics.",
    duration: "95 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/project-references.html",
    prerequisitesAr: [
      "خبرة في تقسيم تطبيقات TypeScript إلى حزم متعددة أو وحدات مستقلة.",
      "معرفة بملفات التصريح .d.ts وإعداد tsconfig.json.",
      "إلمام بالأنواع الشرطية (Conditional Types) والأنواع التخطيطية (Mapped Types).",
    ],
    prerequisitesEn: [
      "Experience splitting TypeScript codebases into multiple modules or workspace packages.",
      "Familiarity with .d.ts declaration files and tsconfig.json configuration.",
      "Understanding of conditional and mapped types.",
    ],
    objectivesAr: [
      "تهيئة Project References عبر composite: true ومصفوفة references وتشغيل البناء بـ tsc --build.",
      "تفسير كيفية تسريع البناء التزايدي عبر ملفات .tsbuildinfo وتجنب مسح الذاكرة المؤقتة دون داعٍ.",
      "تقييم المقايضة الهندسية لخيار skipLibCheck ومتى يكون استخدامه مبررًا أو محفوفًا بالمخاطر.",
      "تشخيص وتبسيط الأنواع العودية والشرطية التي تستنزف ذاكرة المترجم أو زمن الفحص.",
      "تحليل مخرجات tsc --extendedDiagnostics لتحديد عنق الزجاجة (Parse / Bind / Check / Emit).",
    ],
    objectivesEn: [
      "Configure Project References with composite: true and references, building graphs via tsc --build.",
      "Explain how incremental builds leverage .tsbuildinfo files and avoid unnecessary cache invalidation.",
      "Evaluate the engineering trade-offs of skipLibCheck and when enabling it is justified.",
      "Diagnose and simplify pathological recursive or deeply nested conditional types.",
      "Interpret tsc --extendedDiagnostics output to locate bottlenecks across Parse, Bind, Check, and Emit.",
    ],
    explanationAr: [
      "مع نمو المشاريع ومستودعات Monorepo، يتحول زمن فحص الأنواع في TypeScript من ثوانٍ معدودة إلى دقائق تُبطئ دورة التطوير وخطوط التكامل المستمر. السبب المعتاد ليس حجم الأسطر فحسب، بل غياب حدود معمارية واضحة تجبر المترجم على إعادة تحليل الحزمة بأكملها مع كل تعديل صغير، أو وجود أنواع مركبة تسبب انفجارًا توافقيًا في الحساب.",
      "توفّر ميزة Project References الحل المعماري الرسمي لهذا التحدي. عند تفعيل composite: true في كل حزمة داخلية وربطها عبر مصفوفة references، يعامل المترجم كل حزمة كوحدة بناء مستقلة تُنتج ملفات .d.ts وملف حالة .tsbuildinfo. وبأمر tsc --build، لا يعيد المترجم بناء سوى الحزم المتأثرة بتعديل فعلي، مما يقلص زمن البناء وزمن استجابة المحرر بدرجة كبيرة.",
      "لكن تحسين الأداء لا يقتصر على البنية التنظيمية؛ إذ يؤثر تصميم الأنواع نفسه مباشرةً في زمن مرحلة Check. فالأنواع الشرطية المتداخلة، وتفريغ السلاسل النصية العودي غير المقيّد، وتوسيع الاتحادات الضخمة قد تضاعف عدد التجسيدات (Instantiations) عشرات المرات. لذلك يُنصح دائمًا بالقياس الموضوعي قبل التحسين.",
      "يقدّم الأمر tsc --extendedDiagnostics أرقامًا دقيقة تُبيّن توزيع الزمن على مراحل القراءة والتحليل والفحص والذاكرة المستهلكة. كما يساعد فهم مقايضات خيار skipLibCheck على تسريع فحص المكتبات الخارجية مع الإبقاء على فحص صارم لشيفرة المشروع وعقوده العامة.",
    ],
    explanationEn: [
      "As codebases and monorepos grow, TypeScript type-checking time can creep from a few seconds to minutes, dragging down local feedback loops and CI pipelines. The root cause is rarely raw line count alone; more often it stems from missing architectural boundaries or types that trigger combinatorial expansion inside the checker.",
      "Project References provide the compiler's official architectural solution. Enabling composite: true on each internal package and wiring dependencies via references lets tsc --build treat packages as incremental graph nodes that emit .d.ts surfaces and .tsbuildinfo caches. Only packages whose inputs changed get rebuilt.",
      "Structural boundaries alone are not enough—type design directly governs Check time. Deeply nested conditional types, unbounded recursive template literals, and Cartesian union products can multiply type instantiations dramatically. Objective measurement should always precede optimization.",
      "Running tsc --extendedDiagnostics breaks compilation down into Parse, Bind, Check, Emit, and memory metrics. Pairing those measurements with a clear understanding of skipLibCheck trade-offs keeps builds fast without sacrificing contract safety across your own code.",
    ],
    sections: [
      {
        title: {
          ar: "1. تهيئة Project References والبناء التزايدي",
          en: "1. Configuring Project References and Incremental Builds",
        },
        paragraphs: {
          ar: [
            "يتطلب كل مشروع مرجعي في TypeScript ضبط composite: true وتفعيل declaration: true، كما يجب أن يحدد الجذر rootDir ونطاق include بوضوح حتى يعرف المترجم ما يدخل في حساب بصمة البناء. وعند الإشارة إلى الحزمة من حزمة أخرى عبر references، يحقن المترجم ملف .d.ts الناتج بدل إعادة فحص كل ملفات .ts الداخلية.",
            "يدير أمر tsc --build (أو tsc -b) ترتيب الاعتماديات طوبولوجيًا ويستخدم ملفات .tsbuildinfo لتخطي أي مشروع لم يتغير. في مستودعات Monorepo التي تضم حزمًا مثل packages/contracts وpackages/api-client وapps/web، يمنع هذا التصميم الاعتماديات الدائرية ويُحافظ على سرعة المحرر.",
          ],
          en: [
            "Every referenced project must set composite: true and declaration: true, with explicit include/rootDir boundaries so TypeScript can fingerprint its inputs accurately. Downstream packages reference it via the references array and consume emitted .d.ts files instead of re-checking all upstream implementation files.",
            "Running tsc --build (or tsc -b) executes topological ordering and consults .tsbuildinfo caches to skip unchanged projects. In a monorepo spanning packages/contracts, packages/api-client, and apps/web, this also prevents circular dependencies and keeps editor responsiveness sharp.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// tsconfig.json حل جذر (مراجع فقط، files: [])
export const solutionConfig = {
  files: [] as const,
  references: [
    { path: "./packages/contracts" },
    { path: "./packages/api-client" },
    { path: "./apps/web" },
  ],
};

// packages/contracts/tsconfig.json
export const contractsConfig = {
  compilerOptions: {
    composite: true,
    declaration: true,
    declarationMap: true,
    outDir: "./dist",
    rootDir: "./src",
    strict: true,
  },
  include: ["src/**/*.ts"],
};

// packages/api-client/tsconfig.json
export const apiClientConfig = {
  compilerOptions: {
    composite: true,
    declaration: true,
    outDir: "./dist",
    rootDir: "./src",
    strict: true,
  },
  references: [{ path: "../contracts" }],
  include: ["src/**/*.ts"],
};

// أمر بناء: pnpm exec tsc -b --verbose
// إعادة بناء نظيفة: pnpm exec tsc -b --clean`,
          explanation: {
            ar: "يُبقي ملف الحل الجذري files: [] ليكون نقطة تنسيق فقط، بينما تفعّل كل حزمة فرعية composite: true وتعلن اعتمادياتها الصريحة.",
            en: "The root solution config uses files: [] to act purely as a build orchestrator while each sub-package enables composite: true and declares explicit references.",
          },
          expectedOutput:
            "Build order: packages/contracts -> packages/api-client -> apps/web (unchanged projects skipped)",
        },
      },
      {
        title: {
          ar: "2. مقايضة skipLibCheck: متى نستخدمه ومتى نحذر؟",
          en: "2. The skipLibCheck Trade-Off: When to Use It and When to Be Careful",
        },
        paragraphs: {
          ar: [
            "يمنع خيار skipLibCheck: true المترجم من إعادة فحص ملفات التصريح (.d.ts) القادمة من الحزم الخارجية داخل node_modules، مما يوفر زمنًا ملحوظًا في المشاريع الكبيرة ويمنع فشل البناء بسبب تعارضات ثانوية بين إصدارات @types/* لا يستخدمها مشروعك.",
            "ومع ذلك، فهو لا يعفيك من فحص شيفرتك؛ لكنه يوقف فحص ملفات .d.ts التي تكتبها أنت يدويًا أو التي تولّدها لمكتباتك الخاصة. لذلك يُفضّل تفعيله في تطبيقات الويب الكبيرة مع فرض فحص صارم لعقود الحزم الداخلية قبل نشرها أو في اختبار منفصل.",
          ],
          en: [
            "Setting skipLibCheck: true tells TypeScript not to type-check declaration (.d.ts) files inside node_modules. In large applications this saves substantial compile time and prevents unrelated version skew in third-party @types/* packages from blocking delivery.",
            "The trade-off is that manual ambient .d.ts files you author yourself also stop being checked. For applications, enabling skipLibCheck is often pragmatic—provided internal packages are strictly checked with skipLibCheck: false during their own build or CI gate.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// حزمة مكتبة داخلية: امسك تعريفات .d.ts غير صالحة مبكرًا
export const libraryBuildPolicy = {
  skipLibCheck: false,
  strict: true,
  declaration: true,
} as const;

// تطبيق ويب كبير يستهلك مكتبات موثّقة مسبقًا و@types/* طرف ثالث
export const appBuildPolicy = {
  skipLibCheck: true,
  strict: true,
  incremental: true,
} as const;

// ملاحظة: skipLibCheck أبدًا يعطّل فحص ملفات مصدرك .ts / .tsx.
export function greet(name: string): string {
  return \`Hello, \${name}\`;
}`,
          explanation: {
            ar: "التفرقة بين سياسة الحزم الداخلية (skipLibCheck: false) وتطبيق الويب المستهلك (skipLibCheck: true) تمنحك أسرع أداء دون فقدان جودة التصاريح.",
            en: "Splitting policy—false for internal published contracts, true for large consumer apps—balances fast builds with trustworthy declarations.",
          },
          expectedOutput:
            "Policy check: internal contracts validated strictly; app builds skip third-party .d.ts re-checking",
        },
        table: {
          title: {
            ar: "مقارنة خيارات تسريع البناء في TypeScript",
            en: "Comparison of TypeScript Build Optimization Options",
          },
          headers: {
            ar: ["الخيار / الآلية", "الأثر على الأداء", "المخاطر أو المقايضة", "التوصية"],
            en: ["Option / Mechanism", "Performance Impact", "Risk / Trade-Off", "Recommendation"],
          },
          rows: [
            {
              cellsAr: [
                "Project References + tsc -b",
                "كبير جدًا في Monorepo",
                "يتطلب صيانة مصفوفة references",
                "موصى به لكل مستودع متعدد الحزم",
              ],
              cellsEn: [
                "Project References + tsc -b",
                "Very high in monorepos",
                "Requires maintaining references graph",
                "Recommended for all multi-package repos",
              ],
            },
            {
              cellsAr: [
                "incremental + .tsbuildinfo",
                "متوسط إلى كبير محليًا وفي CI",
                "يحتاج تخزين الكاش بشكل سليم",
                "مفعّل افتراضيًا مع composite",
              ],
              cellsEn: [
                "incremental + .tsbuildinfo",
                "Medium to high locally and in CI",
                "Needs proper cache persistence",
                "Enabled automatically with composite",
              ],
            },
            {
              cellsAr: [
                "skipLibCheck: true",
                "متوسط في المشاريع ذات اعتماديات ضخمة",
                "يتجاوز فحص ملفات .d.ts المحلية أيضًا",
                "مناسب للتطبيقات، بحذر للمكتبات",
              ],
              cellsEn: [
                "skipLibCheck: true",
                "Medium with heavy dependencies",
                "Also skips local hand-written .d.ts",
                "Good for apps, cautious for libraries",
              ],
            },
            {
              cellsAr: [
                "أنواع إرجاع صريحة للواجهات العامة",
                "كبير على مرحلة Check والذاكرة",
                "سطور إضافية بسيطة في الدوال المصدّرة",
                "موصى به لكل حدود الحزم",
              ],
              cellsEn: [
                "Explicit return types on public APIs",
                "High impact on Check & memory",
                "Minor extra annotations on exports",
                "Recommended at all package boundaries",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "3. تجنّب الأنواع الشرطية والعودية المرهقة للمترجم",
          en: "3. Avoiding Pathological Conditional and Recursive Types",
        },
        paragraphs: {
          ar: [
            "يستغرق المترجم معظم وقته في مرحلة Check عند استنتاج أنواع معقدة لا تحتوي على توصيف صريح. ومن أبرز مسببات البطء: تمرير اتحادات نصية طويلة داخل Template Literal Types تنتج جداءً ديكارتيًا، أو كتابة أنواع عودية بلا شرط توقف واضح أو بعمق غير مقيّد، أو الاعتماد المفرط على استنتاج نوع الإرجاع في دوال ضخمة مترابطة.",
            "الحل العملي يشمل ثلاث قواعد: إضافة أنواع إرجاع صريحة (Explicit Return Types) على الدوال المصدّرة بين الحزم، وتفضيل extends البسيط والواجهات (Interfaces) على تقاطعات & المتداخلة للأنواع الكائنية الكبيرة، وتبسيط الأنواع المساعدة المعقدة بدل إعادة بنائها عوديًا.",
          ],
          en: [
            "The checker spends most of its time inferring complex, unannotated types. Common culprits include Cartesian products of large template literal unions, unbounded recursive conditional types, and exporting huge functions without explicit return annotations.",
            "Three habits prevent most slowdowns: annotate explicit return types on exported package boundaries, prefer interface extends over deeply nested & intersections for object shapes, and cap or flatten recursive helper types.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// نمط مكلف: قراءة فقط عميقة عودية غير محدودة على رسوم عشوائية
type SlowDeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? SlowDeepReadonly<T[K]> : T[K];
};

// نمط آمن: سطحي + سقف عمق صريح يتجنب إنشاءات هاربة
type Depth = [never, 0, 1, 2, 3];
type BoundedReadonly<T, D extends number = 2> = [D] extends [never]
  ? T
  : T extends readonly unknown[] | Date | RegExp | ((...args: never[]) => unknown)
    ? T
    : T extends object
      ? { readonly [K in keyof T]: BoundedReadonly<T[K], Depth[D]> }
      : T;

// وراثة واجهة صريحة تخزّن أفضل من تقاطعات "&" متسلسلة
interface BaseEntity {
  readonly id: string;
  readonly createdAt: string;
}

interface CourseEntity extends BaseEntity {
  readonly title: string;
  readonly code: string;
}

export type FrozenCourse = BoundedReadonly<CourseEntity>;`,
          explanation: {
            ar: "يمنع عدّاد العمق Depth واستثناء الدوال وDate انفجار عدد التجسيدات في المترجم، كما تتحلى الواجهة extends بسرعة فحص أعلى من التقاطعات المتكررة.",
            en: "The Depth counter and built-in exclusions prevent runaway instantiations, while interface extends caches faster than repeated intersections.",
          },
          expectedOutput:
            "BoundedReadonly<CourseEntity> resolved cleanly within depth 2",
        },
        callout: {
          kind: "note",
          title: {
            ar: "لا تتنازل عن الأمان عند تحسين الأداء",
            en: "Optimize Performance Without Sacrificing Safety",
          },
          body: {
            ar: "تسريع المترجم عبر تعطيل strict أو استخدام any في حدود الحزم ليس تحسينًا حقيقيًا بل تأجيلًا للمشكلة إلى وقت التشغيل. حسّن البنية (Project References، والأنواع الصريحة، وحدود العمق) مع إبقاء الضمانات الأمنية والنوعية كاملة.",
            en: "Speeding up compilation by disabling strict or sprinkling any across boundaries only defers bugs to runtime. Optimize structure (references, explicit return types, recursion bounds) while keeping every safety guarantee intact.",
          },
        },
      },
      {
        title: {
          ar: "4. القياس الموضوعي عبر tsc --extendedDiagnostics",
          en: "4. Objective Profiling with tsc --extendedDiagnostics",
        },
        paragraphs: {
          ar: [
            "قبل تغيير أي إعداد في tsconfig.json أو إعادة كتابة نوع مركّب، شغّل الأمر tsc --noEmit --extendedDiagnostics لقياس الزمن الفعلي لكل مرحلة: قراءة الملفات (Parse)، وربط النطاقات (Bind)، وفحص الأنواع (Check)، وتوليد المخرجات (Emit)، إضافةً إلى عدد التجسيدات (Instantiations) والذاكرة المستخدمة (Memory used).",
            "إذا استأثرت مرحلة Check بأكثر من 70% من الزمن مع رقم instantiations مرتفع جدًا (مثل مئات الآلاف لمشروع متوسط)، فالمشكلة على الأرجح في نوع معقد أو دالة بدون نوع إرجاع صريح. وعندئذٍ يمكنك التعمق باستخدام tsc --generateTrace لتحديد الملف والسطر المسبب للبطء بدقة.",
          ],
          en: [
            "Before tweaking tsconfig.json or rewriting types, run tsc --noEmit --extendedDiagnostics to measure time spent in Parse, Bind, Check, and Emit alongside Instantiations and Memory used.",
            "When Check dominates over 70% of runtime with massive instantiation counts, the culprit is usually an expensive conditional type or unannotated exported function. Follow up with tsc --generateTrace to pinpoint the exact file and symbol.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// تمثيل لقطة --extendedDiagnostics محللة لحراس انحدار CI
interface CompilerDiagnostics {
  readonly parseTimeSec: number;
  readonly bindTimeSec: number;
  readonly checkTimeSec: number;
  readonly emitTimeSec: number;
  readonly instantiations: number;
  readonly memoryUsedMb: number;
}

function summarizeBottleneck(d: CompilerDiagnostics): string {
  const total = d.parseTimeSec + d.bindTimeSec + d.checkTimeSec + d.emitTimeSec;
  const checkShare = total > 0 ? Math.round((d.checkTimeSec / total) * 100) : 0;

  if (checkShare >= 70) {
    return \`Check-bound (\${checkShare}% of \${total.toFixed(2)}s, \${d.instantiations} instantiations)\`;
  }
  return \`Balanced build (\${total.toFixed(2)}s total, \${d.memoryUsedMb}MB RAM)\`;
}

const sample: CompilerDiagnostics = {
  parseTimeSec: 0.9,
  bindTimeSec: 0.4,
  checkTimeSec: 4.8,
  emitTimeSec: 0.5,
  instantiations: 142_000,
  memoryUsedMb: 512,
};

console.log(summarizeBottleneck(sample));`,
          explanation: {
            ar: "تحليل نسبة Check من إجمالي زمن الترجمة يساعد الفريق على التمييز بين بطء قراءة الملفات (I/O) وبطء تعقيد الأنواع نفسها.",
            en: "Tracking Check's share of total compile time separates I/O overhead from genuine type-system complexity.",
          },
          expectedOutput:
            "Check-bound (73% of 6.60s, 142000 instantiations)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام tsc العادي بدل tsc --build مع Project References",
          en: "Running Plain tsc Instead of tsc --build with Project References",
        },
        body: {
          ar: "تشغيل tsc وحده لا يبني الحزم المرجعية بالترتيب الصحيح ولا يستفيد من الرسم البياني للاعتماديات، مما يسبب أخطاء ملفات .d.ts مفقودة أو قديمة.",
          en: "Plain tsc ignores the references build graph and will not compile upstream packages in order, causing missing or stale .d.ts errors.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إهمال نوع الإرجاع في الدوال العامة بين الحزم",
          en: "Omitting Explicit Return Types on Public Package Boundaries",
        },
        body: {
          ar: "عندما يُستنتج نوع الإرجاع تلقائيًا لدالة مصدّرة معقدة، يُجبر المترجم على فحص جسم الدالة بالكامل وتوسيعه داخل ملف .d.ts، ما يضاعف حجم التصريح وزمن Check.",
          en: "Inferred return types on complex exports force TypeScript to materialize deeply expanded types into .d.ts files, bloating declarations and slowing downstream checks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تشخيص مخرجات --extendedDiagnostics",
          en: "Exercise 1: Diagnose an --extendedDiagnostics Report",
        },
        prompt: {
          ar: "اكتب دالة analyzeDiagnostics(report) تستقبل أوقات Parse وBind وCheck وEmit وعدد Instantiations، وتعيد توصية عملية إذا تجاوز Check نسبة 70% أو تجاوز memoryUsedMb قيمة 1500 ميجابايت.",
          en: "Write analyzeDiagnostics(report) accepting Parse, Bind, Check, Emit times, instantiations, and memoryUsedMb, returning an actionable recommendation when Check exceeds 70% or memory exceeds 1500 MB.",
        },
        requirements: {
          ar: [
            "تعريف واجهة CompilerReport بحقول readonly.",
            "إرجاع نص توصية واضح لكل حالة مع الحفاظ على strict: true.",
          ],
          en: [
            "Define a CompilerReport interface with readonly fields.",
            "Return clear recommendation strings while keeping strict: true.",
          ],
        },
        hint: {
          ar: "احسب إجمالي الزمن أولًا وتحقق من كونه أكبر من صفر لتفادي القسمة على صفر.",
          en: "Compute total time first and guard against division by zero.",
        },
        solution: {
          language: "typescript",
          code: `interface CompilerReport {
  readonly parseSec: number;
  readonly bindSec: number;
  readonly checkSec: number;
  readonly emitSec: number;
  readonly instantiations: number;
  readonly memoryUsedMb: number;
}

function analyzeDiagnostics(report: CompilerReport): string {
  const total = report.parseSec + report.bindSec + report.checkSec + report.emitSec;
  if (total <= 0) {
    return "No timing data recorded.";
  }

  const checkRatio = report.checkSec / total;
  if (checkRatio > 0.7 && report.memoryUsedMb > 1500) {
    return "High Check time and memory: run --generateTrace, bound recursive types, and add explicit return types.";
  }
  if (checkRatio > 0.7) {
    return "Check-bound build: inspect instantiations and simplify heavy conditional types.";
  }
  return "Build stages are reasonably balanced.";
}

console.log(
  analyzeDiagnostics({
    parseSec: 0.6,
    bindSec: 0.3,
    checkSec: 5.5,
    emitSec: 0.4,
    instantiations: 420_000,
    memoryUsedMb: 1850,
  }),
);`,
          explanation: {
            ar: "تفحص الدالة النسبة المئوية لمرحلة الفحص واستهلاك الذاكرة معًا لتوجيه المهندس نحو خطوة التحسين الصحيحة.",
            en: "The function combines Check ratio and memory footprint to point engineers toward the highest-leverage optimization.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: استبدال تقاطع كائني بـ interface extends",
          en: "Exercise 2: Replace Chained Intersections with interface extends",
        },
        prompt: {
          ar: "حوّل سلسلة التقاطعات Type A & B & C إلى واجهة نظيفة ترث باستخدام extends دون تغيير الخصائص المطلوبة، ثم أنشئ كائنًا مطابقًا لها.",
          en: "Refactor a chained A & B & C type intersection into a clean interface using extends with identical properties, then create a conforming object.",
        },
        requirements: {
          ar: [
            "تعريف الواجهات الأساسية بخصائص readonly.",
            "استخدام extends للتركيب بدل عامل &.",
          ],
          en: [
            "Define base interfaces with readonly fields.",
            "Use extends instead of the & intersection operator.",
          ],
        },
        hint: {
          ar: "يدعم TypeScript وراثة الواجهة من أكثر من واجهة أساسية مفصولة بفواصل.",
          en: "TypeScript allows an interface to extend multiple base interfaces separated by commas.",
        },
        solution: {
          language: "typescript",
          code: `interface Identifiable {
  readonly id: string;
}

interface Timestamped {
  readonly updatedAt: string;
}

interface ModuleSummary extends Identifiable, Timestamped {
  readonly title: string;
  readonly lessonCount: number;
}

const summary: ModuleSummary = {
  id: "mod-3",
  updatedAt: "2026-12-23T00:00:00Z",
  title: "Architecture & Capstone",
  lessonCount: 7,
};

console.log(summary);`,
          explanation: {
            ar: "تُحسّن وراثة الواجهات وضوح رسائل الأخطاء وأداء التخزين المؤقت داخل المترجم مقارنةً بالتقاطعات الطويلة.",
            en: "Multiple interface extension yields clearer error messages and better internal checker caching than long intersections.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم Project References مع composite: true وأمر tsc --build لتحويل مستودعات Monorepo إلى بناء تزايدي سريع.",
      "احتفظ بـ skipLibCheck: false عند فحص مكتباتك الداخلية، واستفد منه بحذر في التطبيقات الكبيرة.",
      "أضف أنواع إرجاع صريحة عند حدود الحزم وفضّل interface extends على التقاطعات المتداخلة.",
      "قيّد عمق الأنواع العودية لتفادي انفجار عدد التجسيدات في المترجم.",
      "قس أولًا عبر tsc --extendedDiagnostics ثم اتجه نحو التحسين الأعلى أثرًا.",
    ],
    takeawaysEn: [
      "Use Project References with composite: true and tsc --build to unlock fast incremental builds in monorepos.",
      "Keep skipLibCheck: false for internal published contracts, and enable it pragmatically in large apps.",
      "Annotate explicit return types at package boundaries and prefer interface extends over nested intersections.",
      "Bound recursive conditional types to prevent instantiation blowups inside the checker.",
      "Measure first with tsc --extendedDiagnostics before applying targeted optimizations.",
    ],
    glossary: [
      {
        term: "Project References",
        definition: {
          ar: "آلية في TypeScript لتقسيم المشروع الكبير إلى مشاريع فرعية مستقلة ومترابطة تُبنى تزايديًا عبر tsc --build.",
          en: "TypeScript's mechanism for splitting large codebases into linked sub-projects built incrementally via tsc --build.",
        },
      },
      {
        term: "composite",
        definition: {
          ar: "خيار في tsconfig.json يجعل الحزمة مؤهلة للربط كمرجع ويفرض توليد .d.ts وحفظ حالة .tsbuildinfo.",
          en: "A tsconfig.json flag enabling a project to be referenced, enforcing declaration emit and .tsbuildinfo tracking.",
        },
      },
      {
        term: "skipLibCheck",
        definition: {
          ar: "خيار يتجاوز فحص الأنواع داخل ملفات .d.ts لتقليل زمن الترجمة مع مقايضة عدم كشف الأخطاء داخل التصاريح المحلية.",
          en: "A compiler option that skips type-checking .d.ts files for speed at the cost of skipping hand-authored declaration files.",
        },
      },
      {
        term: "--extendedDiagnostics",
        definition: {
          ar: "راية في tsc تعرض إحصائيات تفصيلية عن زمن Parse وBind وCheck وEmit والذاكرة وعدد التجسيدات.",
          en: "A tsc flag reporting detailed timing for Parse, Bind, Check, Emit, memory usage, and type instantiations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// مدقق رسم اعتماديات مستودع أحادي (فحص طوبولوجي)
interface ProjectNode {
  readonly name: string;
  readonly references: readonly string[];
}

const workspace: readonly ProjectNode[] = [
  { name: "contracts", references: [] },
  { name: "api-client", references: ["contracts"] },
  { name: "web", references: ["contracts", "api-client"] },
];

function computeBuildOrder(nodes: readonly ProjectNode[]): string[] {
  const byName = new Map(nodes.map((n) => [n.name, n]));
  const visiting = new Set<string>();
  const visited = new Set<string>();
  const order: string[] = [];

  function visit(name: string): void {
    if (visited.has(name)) return;
    if (visiting.has(name)) {
      throw new Error(\`Circular project reference detected involving "\${name}"\`);
    }
    visiting.add(name);
    const node = byName.get(name);
    if (!node) throw new Error(\`Unknown project "\${name}"\`);
    for (const ref of node.references) visit(ref);
    visiting.delete(name);
    visited.add(name);
    order.push(name);
  }

  for (const node of nodes) visit(node.name);
  return order;
}

console.log("tsc -b order:", computeBuildOrder(workspace).join(" -> "));`,
    quiz: [
      {
        questionAr: "أي خيار إلزامي في tsconfig.json كي يُستخدم المشروع داخل references لمشروع آخر؟",
        questionEn: "Which tsconfig.json option is required for a project to be referenced by another project?",
        optionsAr: [
          "skipLibCheck: true",
          "composite: true",
          "allowJs: true",
          "isolatedModules: false",
        ],
        optionsEn: [
          "skipLibCheck: true",
          "composite: true",
          "allowJs: true",
          "isolatedModules: false",
        ],
        answer: 1,
        explanationAr:
          "يشترط TypeScript تفعيل composite: true وتوليد ملفات .d.ts ليتمكن من تتبّع الحزمة كمرجع بناء مستقل.",
        explanationEn:
          "TypeScript requires composite: true (along with declaration output) to track a sub-project as an incremental reference.",
      },
      {
        questionAr: "ما المقايضة الرئيسية عند تفعيل skipLibCheck: true؟",
        questionEn: "What is the main trade-off of enabling skipLibCheck: true?",
        optionsAr: [
          "يُوقف فحص الأنواع في ملفات .ts العادية أيضًا",
          "يتجاوز فحص جميع ملفات .d.ts بما فيها التصاريح اليدوية الخاصة بمشروعك",
          "يمنع توليد خرائط المصدر sourceMap",
          "يجبر المترجم على العمل في وضع غير صارم",
        ],
        optionsEn: [
          "It disables type-checking on normal .ts files too",
          "It skips checking all .d.ts files, including hand-authored local declarations",
          "It prevents sourceMap generation",
          "It forces the compiler out of strict mode",
        ],
        answer: 1,
        explanationAr:
          "يسرّع skipLibCheck البناء بتخطي فحص node_modules، لكنه يتخطى كذلك ملفات .d.ts التي تكتبها يدويًا ما لم تُفحص في خطوة مستقلة.",
        explanationEn:
          "skipLibCheck speeds up builds by skipping node_modules declarations, but it also skips your own hand-written .d.ts files unless checked separately.",
      },
      {
        questionAr: "ماذا يكشف الأمر tsc --noEmit --extendedDiagnostics؟",
        questionEn: "What does running tsc --noEmit --extendedDiagnostics reveal?",
        optionsAr: [
          "تغطية اختبارات الوحدة فقط",
          "توزيع الزمن على Parse وBind وCheck وEmit والذاكرة وعدد التجسيدات",
          "الثغرات الأمنية في حزم npm",
          "حجم حزمة JavaScript بعد الضغط",
        ],
        optionsEn: [
          "Unit test code coverage only",
          "Timing breakdown across Parse, Bind, Check, Emit, memory usage, and instantiations",
          "Security vulnerabilities in npm dependencies",
          "Minified JavaScript bundle size",
        ],
        answer: 1,
        explanationAr:
          "تُعد هذه الإحصائيات نقطة البداية الموضوعية لمعرفة ما إذا كان البطء ناتجًا عن تعقيد الأنواع (Check) أم القراءة والربط.",
        explanationEn:
          "Those metrics objectively show whether slowdowns come from type-checking complexity (Check) or parsing/binding overhead.",
      },
      {
        questionAr: "أي ممارسة تساعد مباشرةً في تقليل زمن مرحلة Check في مستودعات Monorepo؟",
        questionEn: "Which practice directly reduces Check time in monorepos?",
        optionsAr: [
          "استخدام أنواع عودية غير مقيّدة",
          "حذف أنواع الإرجاع من كل الدوال العامة",
          "كتابة أنواع إرجاع صريحة عند حدود الحزم وتفضيل interface extends",
          "دمج كل الحزم في ملف tsconfig واحد ضخم بدون references",
        ],
        optionsEn: [
          "Using unbounded recursive types",
          "Removing return types from all public functions",
          "Annotating explicit return types at package boundaries and preferring interface extends",
          "Merging every package into one huge tsconfig without references",
        ],
        answer: 2,
        explanationAr:
          "تختصر أنواع الإرجاع الصريحة ووراثة الواجهات عمل المترجم وتبقي ملفات .d.ts صغيرة وسريعة الفحص.",
        explanationEn:
          "Explicit return types and interface extends reduce checker inference work and keep emitted .d.ts files lean and fast to consume.",
      },
    ],
  },
  {
    slug: "typescript-decorators-why-when",
    titleAr:
      "لماذا TypeScript ومتى تُستخدم؟ المزخرفات Decorators الحديثة ودوال التأكيد وحدود الأنواع",
    titleEn:
      "Why TypeScript and when to use it: modern decorators, assertion functions, and the limits of types",
    summaryAr:
      "درس مراجعة ختامي قبل المشروع الختامي يجمع قرار اللغة ويسدّ فجوتها الأوضح: المزخرفات (`Decorators`) التي غابت عن الكورس تمامًا — الفرق بين مزخرفات `TC39` القياسية الحديثة ومزخرفات `experimentalDecorators` القديمة في أطر مثل `Angular` و`NestJS`، وكيف تعمل مزخرفات الكلاسات والدوال والخصائص وبياناتها الوصفية. يضيف دوال التأكيد (`Assertion Functions`) بصيغة `asserts`، وصفحة قرار صريحة: لماذا `TypeScript` ومتى تكون عبئًا، وعلاقتها بـ`React` و`Node`، وحقيقة أن الأنواع تُمحى وقت التشغيل فلا تحمي من بيانات خارجية دون تحقق فعلي.",
    summaryEn:
      "A closing review lesson before the capstone that assembles the language decision and fills its clearest gap: decorators, entirely absent from the course—the difference between modern standard TC39 decorators and the legacy experimentalDecorators in frameworks like Angular and NestJS, and how class, method, and field decorators and their metadata work. It adds assertion functions with asserts, and an explicit decision page: why TypeScript and when it is a burden, its relationship to React and Node, and the truth that types are erased at runtime and do not protect against external data without real validation.",
    duration: "80 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/decorators.html",
    prerequisitesAr: [
      "إتمام وحدات الكورس حتى درس الأداء ومراجع المشاريع؛ هذا درس تجميع وقرار.",
      "راحة مع الكلاسات والأنواع العامة (`Generics`) وتضييق الأنواع (`Narrowing`).",
    ],
    prerequisitesEn: [
      "Completing the course units through performance and project references; this is a synthesis and decision lesson.",
      "Comfort with classes, generics, and narrowing.",
    ],
    objectivesAr: [
      "شرح لماذا تُختار `TypeScript` ومتى تكون كلفتها أعلى من قيمتها، بمعايير معلنة.",
      "التمييز بين مزخرفات `TC39` القياسية و`experimentalDecorators` القديمة وأثر ذلك في اختيار الإطار والإعدادات.",
      "كتابة مزخرف دالة ومزخرف كلاس قياسيين وفهم سياقهما (`context`) وترتيب تطبيقهما.",
      "استخدام دوال تأكيد `asserts` لتضييق الأنواع بعد تحقق فعلي وقت التشغيل.",
      "تفسير محو الأنواع (`Type Erasure`) وحدوده مع بيانات `API` والمستخدم في `React` و`Node`.",
    ],
    objectivesEn: [
      "Explain why TypeScript is chosen and when its cost exceeds its value, with stated criteria.",
      "Distinguish standard TC39 decorators from legacy experimentalDecorators and the effect on framework and configuration choices.",
      "Write standard method and class decorators and understand their context and application order.",
      "Use asserts assertion functions to narrow types after real runtime checks.",
      "Explain type erasure and its limits with API and user data in React and Node.",
    ],
    explanationAr: [
      "لماذا `TypeScript`؟ لأنها تضيف عقدًا قابلًا للفحص الآلي فوق `JavaScript`: إعادة هيكلة آمنة في مشاريع كبيرة، وإكمال وتوثيق حي في المحرر، وأخطاء تُكتشف قبل التشغيل لا عند العميل، وعقود واضحة بين فرق الواجهة والخادم خاصة مع توليد الأنواع من `OpenAPI`. ومتى تكون عبئًا؟ سكربت صغير لمرة واحدة، أو نموذج أولي سريع جدًا، أو فريق لا يعرف `JavaScript` أصلًا فيتعلم لغتين معًا. القاعدة: كلما طال عمر الشيفرة وكبر الفريق وتعددت الواجهات، ربحت الأنواع؛ وكلما قصر العمر وصغُر النطاق، قلّت الحاجة. ولاحظ أن `TypeScript` لا تغيّر سلوك التشغيل: الأنواع تُمحى (`Type Erasure`)، فبيانات `API` كاذبة تمر رغم أنواع جميلة ما لم تتحقق فعليًا بمكتبة مثل `Zod` عند الحدود.",
      "المزخرفات (`Decorators`) دالات تُرفق بكلاس أو دالة أو خاصية بصيغة `@name` لتضيف سلوكًا تصريحيًا: تسجيل، تحقق، حقن تبعيات، توجيه. تاريخها مصدر الالتباس الأكبر: `TypeScript` دعمت مبكرًا صيغة تجريبية خلف علم `experimentalDecorators` بنت عليها `Angular` و`NestJS` و`TypeORM`، ثم نضجت مواصفة `TC39` القياسية بصيغة مختلفة يدعمها `TypeScript 5.0+` دون علم. الصيغتان غير متوافقتين في توقيع الدالة وسياقها؛ فقبل نسخ مثال من الإنترنت اسأل: أي صيغة هذه؟ وأي إعداد في `tsconfig` يفعّلها؟ خطأ هذا الخلط يظهر كأخطاء أنواع غامضة أو سلوك صامت مختلف.",
      "في الصيغة القياسية يستقبل المزخرف القيمة وسياقًا (`context`) يصف نوع العنصر واسمه، ويعيد قيمة بديلة أو لا شيء. مزخرف الدالة يلفّ الدالة الأصلية بسلوك قبل/بعد، ومزخرف الكلاس يستبدل الكلاس أو يوسّعه، ومزخرف الخاصية يحوّل القيمة الابتدائية. الترتيب حاسم: المزخرفات المتعددة تُقيَّم من الأعلى إلى الأسفل وتُطبَّق من الأسفل إلى الأعلى، كمكدس. وبيانات `context.metadata` تتيح تمرير معلومات بين مزخرفات الكلاس الواحد. لا تحتاج مكتبة `reflect-metadata` في الصيغة القياسية؛ تلك من عالم الصيغة القديمة وحقن التبعيات فيها.",
      "دوال التأكيد (`Assertion Functions`) تسد فجوة عملية: دالة تتحقق وقت التشغيل وترمي إن فشل الشرط، وتوقيعها `asserts value is User` أو `asserts condition` يخبر المترجم أن النوع ضُيّق بعدها. هي الجسر الصادق بين عالمين: تحقق فعلي عند الحدود (بيانات شبكة وملفات ومدخلات)، ثم أنواع موثوقة داخل الشيفرة. دونها يلجأ المطورون إلى `as` الكاذبة التي تُسكت المترجم ولا تحمي شيئًا. القاعدة الذهبية للكورس كله: `as` ادعاء، و`asserts` مع تحقق حقيقي دليل.",
    ],
    explanationEn: [
      "Why TypeScript? Because it adds a machine-checkable contract over JavaScript: safe refactoring in large projects, live completion and documentation in the editor, errors caught before runtime rather than at the customer, and clear contracts between frontend and backend teams, especially with types generated from OpenAPI. When is it a burden? A small one-off script, a very fast prototype, or a team that does not know JavaScript yet and would learn two languages at once. The rule: the longer the code lives, the bigger the team, and the more interfaces multiply, the more types win; the shorter the lifetime and smaller the scope, the less they are needed. And note TypeScript does not change runtime behavior: types are erased, so lying API data passes despite beautiful types unless you actually validate with a library like Zod at the boundaries.",
      "Decorators are functions attached to a class, method, or field with @name syntax to add declarative behavior: logging, validation, dependency injection, routing. Their history is the biggest source of confusion: TypeScript early supported an experimental form behind the experimentalDecorators flag, on which Angular, NestJS, and TypeORM built, then the standard TC39 specification matured with a different form that TypeScript 5.0+ supports with no flag. The two forms are incompatible in function signature and context; before copying an example from the internet ask: which form is this, and which tsconfig setting enables it? Mixing them up surfaces as cryptic type errors or silently different behavior.",
      "In the standard form a decorator receives the value and a context describing the element kind and name, and returns a replacement or nothing. A method decorator wraps the original method with before/after behavior, a class decorator replaces or extends the class, and a field decorator transforms the initial value. Order is decisive: multiple decorators evaluate top to bottom and apply bottom to top, like a stack. And context.metadata lets decorators of one class pass information between them. You do not need the reflect-metadata library in the standard form; that belongs to the legacy form and its dependency injection.",
      "Assertion functions fill a practical gap: a function that checks at runtime and throws if the condition fails, whose signature asserts value is User or asserts condition tells the compiler the type is narrowed afterwards. They are the honest bridge between two worlds: real validation at the boundaries (network data, files, inputs), then trusted types inside the code. Without them developers reach for lying as casts that silence the compiler and protect nothing. The golden rule of the whole course: as is a claim; asserts with a real check is evidence.",
    ],
    sections: [
      {
        title: {
          ar: "صفحة القرار: لماذا TypeScript ومتى لا؟",
          en: "The decision page: why TypeScript, and when not?",
        },
        paragraphs: {
          ar: [
            "قرار اللغة قرار عمر فريق لا ذوق فرد. الجدول يلخّص الحكم الذي تدافع عنه في مشروعك الختامي: اذكر المعيار قبل النتيجة، واعترف بكلفة الخيار الفائز.",
          ],
          en: [
            "A language decision is a team-lifetime decision, not individual taste. The table summarizes the judgement you defend in your capstone: state the criterion before the conclusion, and admit the winning option's cost.",
          ],
        },
        table: {
          title: {
            ar: "متى تربح TypeScript ومتى تخسر",
            en: "When TypeScript wins and when it loses",
          },
          headers: {
            ar: ["السياق", "الحكم", "السبب"],
            en: ["Context", "Verdict", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "منتج React/Node طويل العمر وفريق متعدد",
                "TypeScript صارمة",
                "إعادة هيكلة آمنة وعقود واجهات وأخطاء مبكرة",
              ],
              cellsEn: [
                "Long-lived React/Node product, multi-person team",
                "Strict TypeScript",
                "Safe refactoring, interface contracts, early errors",
              ],
            },
            {
              cellsAr: [
                "سكربت أتمتة لمرة واحدة",
                "JavaScript أو TypeScript خفيفة",
                "كلفة الإعداد والأنواع أعلى من قيمة العمر القصير",
              ],
              cellsEn: [
                "A one-off automation script",
                "JavaScript or light TypeScript",
                "Setup and type cost exceeds the short lifetime's value",
              ],
            },
            {
              cellsAr: [
                "مكتبة منشورة للعامة",
                "TypeScript مع ملفات .d.ts",
                "أنواعك توثيق وتجربة استخدام لمستهلكيك",
              ],
              cellsEn: [
                "A publicly published library",
                "TypeScript with .d.ts files",
                "Your types are documentation and UX for your consumers",
              ],
            },
            {
              cellsAr: [
                "فريق لا يعرف JavaScript بعد",
                "JavaScript أولًا ثم ترحيل تدريجي",
                "تعلم لغتين معًا يشتت؛ الترحيل التدريجي مصمم لهذا",
              ],
              cellsEn: [
                "A team that does not know JavaScript yet",
                "JavaScript first, then gradual migration",
                "Learning two languages at once scatters focus; gradual migration exists for this",
              ],
            },
            {
              cellsAr: [
                "بيانات خارجية غير موثوقة",
                "أنواع + تحقق فعلي عند الحدود",
                "الأنواع تُمحى؛ Zod أو asserts وحدهما يحميان وقت التشغيل",
              ],
              cellsEn: [
                "Untrusted external data",
                "Types plus real validation at boundaries",
                "Types are erased; only Zod or asserts protect at runtime",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مزخرف دالة قياسي: تسجيل وقياس دون لمس منطق الدالة",
          en: "A standard method decorator: logging and timing without touching the method's logic",
        },
        paragraphs: {
          ar: [
            "المزخرف القياسي دالة تستقبل الدالة الأصلية وسياقها وتعيد دالة بديلة تلفّها. لاحظ غياب أي علم في `tsconfig` مع `TypeScript 5.0+`، وأن `this` يُمرَّر بأمانة حتى لا ينكسر سياق الكلاس، وأن الأنواع العامة تحفظ توقيع الدالة الأصلية فلا يفقد المستدعي شيئًا.",
          ],
          en: [
            "A standard decorator is a function receiving the original method and its context and returning a replacement that wraps it. Note the absence of any tsconfig flag with TypeScript 5.0+, that this is forwarded faithfully so class context does not break, and that generics preserve the original signature so callers lose nothing.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "function logged<This, Args extends unknown[], Return>(\n  original: (this: This, ...args: Args) => Return,\n  context: ClassMethodDecoratorContext<This, typeof original>,\n) {\n  return function (this: This, ...args: Args): Return {\n    console.log(`استدعاء ${String(context.name)}`, args);\n    return original.call(this, ...args);\n  };\n}\n\nclass CourseService {\n  @logged\n  enroll(studentId: string): string {\n    return `تم تسجيل ${studentId}`;\n  }\n}\n\nconsole.log(new CourseService().enroll('s-7'));",
          explanation: {
            ar: "سطرًا سطرًا: مزخرف عام يحفظ التوقيع، يطبع اسم الدالة ووسائطها من السياق، ثم ينفّذ الأصلية بسياق this الصحيح. أزل @logged ويبقى منطق التسجيل كما هو؛ هذا فصل الاهتمامات التصريحي.",
            en: "Line by line: a generic decorator preserving the signature, printing the method name and arguments from context, then running the original with the correct this. Remove @logged and enrollment logic is untouched; that is declarative separation of concerns.",
          },
          expectedOutput: "استدعاء enroll [ 's-7' ]\nتم تسجيل s-7",
        },
      },
      {
        title: {
          ar: "القياسي أم التجريبي القديم؟ خريطة الأطر والإعدادات",
          en: "Standard or legacy experimental? The framework and configuration map",
        },
        paragraphs: {
          ar: [
            "`Angular` و`NestJS` و`TypeORM` بنت على الصيغة القديمة: علم `experimentalDecorators: true` وغالبًا `emitDecoratorMetadata: true` مع مكتبة `reflect-metadata` لحقن التبعيات بقراءة أنواع المنشئ وقت التشغيل. المشاريع الجديدة بلا إطار فارض تستخدم القياسية. الخلط بينهما أشهر مصدر أخطاء: مثال `NestJS` في مشروع قياسي يفشل، ومزخرف قياسي داخل `Angular` لا يعمل كما تتوقع. اقرأ `tsconfig` المشروع قبل كتابة أول مزخرف، ووثّق الصيغة المعتمدة في دليل فريقك.",
          ],
          en: [
            "Angular, NestJS, and TypeORM built on the legacy form: the experimentalDecorators: true flag and often emitDecoratorMetadata: true with the reflect-metadata library for dependency injection by reading constructor types at runtime. New projects with no imposing framework use the standard form. Mixing them is the most common error source: a NestJS example fails in a standard project, and a standard decorator inside Angular does not behave as expected. Read the project's tsconfig before writing your first decorator, and document the adopted form in your team guide.",
          ],
        },
        code: {
          language: "jsonc",
          snippet:
            '// مشروع قياسي حديث: لا علم مطلوبًا مع TypeScript 5.0+\n{\n  "compilerOptions": {\n    "target": "ES2022",\n    "strict": true\n    // "experimentalDecorators": true  // فقط لأطر الصيغة القديمة\n  }\n}',
          explanation: {
            ar: "غياب العلم هو الإعداد القياسي؛ تفعيله يبدّل الصيغة كلها إلى القديمة. سطر واحد في tsconfig يغيّر معنى كل @ في المشروع.",
            en: "The flag's absence is the standard configuration; enabling it switches the whole form to legacy. One tsconfig line changes the meaning of every @ in the project.",
          },
          expectedOutput: "مزخرفات قياسية مفعّلة افتراضيًا",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "لا تنسخ مزخرفًا قبل معرفة صيغته",
            en: "Never copy a decorator before knowing its form",
          },
          body: {
            ar: "اسأل دائمًا: قياسي TC39 أم تجريبي قديم؟ وأي علم في tsconfig؟ نصف أخطاء المزخرفات في المنتديات خلط صيغتين لا خطأ منطق.",
            en: "Always ask: standard TC39 or legacy experimental? And which tsconfig flag? Half the decorator errors on forums are form-mixing, not logic errors.",
          },
        },
      },
      {
        title: {
          ar: "دوال التأكيد asserts: تحقق حقيقي يضيّق النوع",
          en: "Assertion functions: a real check that narrows the type",
        },
        paragraphs: {
          ar: [
            "عند حدود النظام تصل بيانات `unknown`: من `API` أو ملف أو نموذج. دالة تأكيد تتحقق فعليًا وترمي بخطأ واضح، وتوقيعها يعلّم المترجم أن ما بعدها مضيّق. هكذا تستغني عن `as User` الكاذبة، وتصبح أخطاء البيانات فشلًا صريحًا عند الحد لا انهيارًا غامضًا في العمق.",
          ],
          en: [
            "At system boundaries data arrives as unknown: from an API, a file, or a form. An assertion function really checks and throws a clear error, and its signature teaches the compiler that what follows is narrowed. This replaces the lying as User cast, and turns data errors into explicit failure at the boundary instead of a mysterious crash deep inside.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "interface User { id: string; name: string }\n\nfunction assertUser(value: unknown): asserts value is User {\n  if (\n    typeof value !== 'object' || value === null ||\n    typeof (value as User).id !== 'string' ||\n    typeof (value as User).name !== 'string'\n  ) {\n    throw new Error('بيانات مستخدم غير صالحة');\n  }\n}\n\nconst data: unknown = JSON.parse('{\"id\":\"7\",\"name\":\"سارة\"}');\nassertUser(data);\nconsole.log(data.name); // مضيّق إلى User بلا as",
          explanation: {
            ar: "التحقق فعلي وقت التشغيل، والتوقيع asserts value is User ينقل نتيجة التحقق إلى نظام الأنواع. بعد الاستدعاء يعرف المترجم أن data من نوع User بدليل لا بادعاء.",
            en: "The check is real at runtime, and the asserts value is User signature carries its result into the type system. After the call the compiler knows data is a User by evidence, not by claim.",
          },
          expectedOutput: "سارة",
        },
      },
      {
        title: {
          ar: "TypeScript مع React وNode: أين تنتهي الأنواع وأين يبدأ التحقق",
          en: "TypeScript with React and Node: where types end and validation begins",
        },
        paragraphs: {
          ar: [
            "في `React` تصف الأنواع خصائص المكونات وحالتها وعقود الخطافات، فتُكتشف أخطاء التركيب عند الكتابة. في `Node` تصف عقود الواجهات والخدمات وقواعد البيانات. لكن في كليهما حدود لا تحرسها الأنواع: رد شبكة، ومدخل مستخدم، ومتغير بيئة، وصف قاعدة بيانات قديم. القاعدة العملية: أنواع صارمة داخل الشيفرة، وتحقق فعلي (`Zod` أو `asserts`) عند كل حد، وتوليد أنواع من `OpenAPI` حتى لا تنحرف العقود بين الواجهة والخادم. من يفهم هذا الحد لا يثق بنوع لمجرد أنه مكتوب.",
          ],
          en: [
            "In React, types describe component props, state, and hook contracts, so composition errors surface while writing. In Node, they describe API, service, and database contracts. But in both there are boundaries types do not guard: a network response, user input, an environment variable, an old database row. The practical rule: strict types inside the code, real validation (Zod or asserts) at every boundary, and types generated from OpenAPI so contracts do not drift between frontend and backend. Whoever understands this limit does not trust a type merely because it is written.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خلط صيغتي المزخرفات",
          en: "Mixing the two decorator forms",
        },
        body: {
          ar: "مثال NestJS القديم في مشروع قياسي (أو العكس) ينتج أخطاء غامضة. حدّد الصيغة من tsconfig والإطار قبل الكتابة.",
          en: "A legacy NestJS example in a standard project (or the reverse) produces cryptic errors. Determine the form from tsconfig and the framework before writing.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "الثقة بنوع على بيانات خارجية",
          en: "Trusting a type on external data",
        },
        body: {
          ar: "as User على رد API لا يتحقق من شيء؛ الأنواع تُمحى. تحقق فعليًا عند الحد بـZod أو asserts وإلا مرّت بيانات خبيثة أو ناقصة بثقة زائفة.",
          en: "as User on an API response checks nothing; types are erased. Validate really at the boundary with Zod or asserts, or malicious or missing data passes with false confidence.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مزخرف لكل شيء",
          en: "A decorator for everything",
        },
        body: {
          ar: "المزخرفات تخفي تدفق التحكم؛ استخدمها للاهتمامات العرضية (تسجيل، تحقق، حقن) لا لمنطق العمل الأساسي الذي يجب أن يُقرأ صريحًا.",
          en: "Decorators hide control flow; use them for cross-cutting concerns (logging, validation, injection), not core business logic that should read explicitly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مزخرف قياس زمن ومزخرف تحقق",
          en: "A timing decorator and a validation decorator",
        },
        prompt: {
          ar: "اكتب مزخرفين قياسيين: @timed يقيس زمن الدالة ويطبعه، و@nonEmpty يتحقق أن أول وسيط نصي غير فارغ ويرمي خطأ عند الفشل. طبّقهما معًا على دالة واحدة ووثّق ترتيب التنفيذ.",
          en: "Write two standard decorators: @timed measuring and printing method duration, and @nonEmpty checking the first string argument is non-empty and throwing otherwise. Apply both to one method and document execution order.",
        },
        requirements: {
          ar: [
            "صيغة قياسية دون experimentalDecorators",
            "حفظ توقيع الدالة بالأنواع العامة وthis",
            "توثيق ترتيب التطبيق من الأسفل إلى الأعلى بدليل تشغيل",
          ],
          en: [
            "Standard form with no experimentalDecorators",
            "Signature preserved with generics and this",
            "Bottom-to-top application order documented with run evidence",
          ],
        },
        hint: {
          ar: "ابدأ من مزخرف logged في الدرس ووسّعه؛ اطبع عند الدخول والخروج لترى الترتيب.",
          en: "Start from the lesson's logged decorator and extend it; print on entry and exit to see the order.",
        },
      },
      {
        title: {
          ar: "حدّ آمن لبيانات API",
          en: "A safe boundary for API data",
        },
        prompt: {
          ar: "استبدل كل as على بيانات خارجية في مشروعك السابق بدوال asserts أو مخطط Zod، واكتب اختبارًا يمرّر بيانات ناقصة ويتوقع فشلًا صريحًا عند الحد.",
          en: "Replace every as on external data in your previous project with asserts functions or a Zod schema, and write a test feeding incomplete data expecting explicit failure at the boundary.",
        },
        requirements: {
          ar: [
            "لا as على بيانات خارجية متبقية",
            "اختبار فشل موثق لبيانات ناقصة",
            "رسالة خطأ واضحة عند الحد",
          ],
          en: [
            "No remaining as on external data",
            "A documented failure test for incomplete data",
            "A clear error message at the boundary",
          ],
        },
      },
    ],
    takeawaysAr: [
      "TypeScript تربح مع طول عمر الشيفرة وكبر الفريق وتعدد الواجهات، وتخسر في السكربتات قصيرة العمر.",
      "المزخرفات صيغتان غير متوافقتين: قياسية TC39 حديثة وتجريبية قديمة لأطر Angular وNestJS؛ اقرأ tsconfig أولًا.",
      "المزخرف القياسي يستقبل القيمة والسياق، ويُطبَّق من الأسفل إلى الأعلى عند التعدد.",
      "الأنواع تُمحى وقت التشغيل؛ البيانات الخارجية تحتاج تحققًا فعليًا عند الحدود.",
      "as ادعاء وasserts مع تحقق حقيقي دليل؛ ابنِ حدودك على الثاني.",
    ],
    takeawaysEn: [
      "TypeScript wins as code lifetime, team size, and interface count grow, and loses on short-lived scripts.",
      "Decorators come in two incompatible forms: modern standard TC39 and legacy experimental for Angular and NestJS; read tsconfig first.",
      "A standard decorator receives the value and context, and multiple decorators apply bottom to top.",
      "Types are erased at runtime; external data needs real validation at the boundaries.",
      "as is a claim and asserts with a real check is evidence; build your boundaries on the second.",
    ],
    glossary: [
      {
        term: "Decorator",
        definition: {
          ar: "دالة تُرفق بكلاس أو دالة أو خاصية بصيغة @name لتضيف سلوكًا تصريحيًا.",
          en: "A function attached to a class, method, or field with @name syntax to add declarative behavior.",
        },
      },
      {
        term: "Type Erasure",
        definition: {
          ar: "محو الأنواع عند الترجمة إلى JavaScript؛ لا وجود لها وقت التشغيل.",
          en: "Types being removed when compiling to JavaScript; they do not exist at runtime.",
        },
      },
      {
        term: "Assertion Function",
        definition: {
          ar: "دالة تتحقق وقت التشغيل وترمي عند الفشل، وتوقيع asserts يضيّق النوع بعدها.",
          en: "A function that checks at runtime and throws on failure, whose asserts signature narrows the type afterwards.",
        },
      },
      {
        term: "experimentalDecorators",
        definition: {
          ar: "علم tsconfig يفعّل صيغة المزخرفات التجريبية القديمة التي بنت عليها أطر مثل NestJS.",
          en: "A tsconfig flag enabling the legacy experimental decorator form frameworks like NestJS built on.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// أكاديمية سند — قرار TypeScript قبل المشروع الختامي.\nconst decision: Record<string, string> = {\n  'long-lived React/Node product': 'strict TypeScript',\n  'one-off script': 'JavaScript or light TypeScript',\n  'published library': 'TypeScript with .d.ts',\n  'external data': 'types plus real validation at boundaries',\n  decorators: 'standard TC39 unless a framework imposes legacy',\n};\n\nfor (const [context, verdict] of Object.entries(decision)) {\n  console.log(`${context}: ${verdict}`);\n}",
    quiz: [
      {
        questionAr:
          "مشروع NestJS يعمل بمزخرفات @Injectable وتريد نقل مثال مزخرف قياسي من مقال حديث. الحكم؟",
        questionEn:
          "A NestJS project runs @Injectable decorators and you want to copy a standard decorator example from a modern article. The verdict?",
        optionsAr: [
          "ينسخ كما هو؛ الصيغتان متطابقتان",
          "صيغتان غير متوافقتين؛ التزم صيغة الإطار القديمة أو اعزل القياسي بوعي كامل",
          "احذف tsconfig وسيعمل",
          "المزخرفات لا تعمل في Node",
        ],
        optionsEn: [
          "Copy as is; the two forms are identical",
          "Two incompatible forms; follow the framework's legacy form or isolate the standard one fully consciously",
          "Delete tsconfig and it will work",
          "Decorators do not work in Node",
        ],
        answer: 1,
        explanationAr:
          "القياسية والتجريبية القديمة تختلفان توقيعًا وسياقًا؛ الخلط مصدر أخطاء غامضة.",
        explanationEn:
          "Standard and legacy experimental differ in signature and context; mixing them is a source of cryptic errors.",
      },
      {
        questionAr:
          "رد API حُوّل بـas User ثم انهار التطبيق على حقل مفقود. الدرس؟",
        questionEn:
          "An API response was cast with as User, then the app crashed on a missing field. The lesson?",
        optionsAr: [
          "الأنواع تُمحى؛ تحقق فعليًا عند الحد بـasserts أو Zod",
          "زد عدد as في أماكن أخرى",
          "المشكلة في React وحده",
          "عطّل strict وسيختفي الانهيار",
        ],
        optionsEn: [
          "Types are erased; validate really at the boundary with asserts or Zod",
          "Add more as casts elsewhere",
          "The problem is React alone",
          "Disable strict and the crash disappears",
        ],
        answer: 0,
        explanationAr:
          "as ادعاء لا يفحص شيئًا وقت التشغيل؛ الحماية تحقق فعلي عند الحد.",
        explanationEn:
          "as is a claim that checks nothing at runtime; protection is real validation at the boundary.",
      },
      {
        questionAr: "دالتان مزخرفتان @a فوق @b على دالة واحدة. ترتيب التطبيق؟",
        questionEn:
          "Two decorators @a above @b on one method. The application order?",
        optionsAr: [
          "a ثم b دائمًا",
          "عشوائي حسب المترجم",
          "تقييم من الأعلى للأسفل وتطبيق من الأسفل للأعلى: b ثم a",
          "أبجديًا",
        ],
        optionsEn: [
          "a then b always",
          "Random per compiler",
          "Evaluation top to bottom, application bottom to top: b then a",
          "Alphabetical",
        ],
        answer: 2,
        explanationAr: "المزخرفات مكدس: الأقرب للدالة يُطبَّق أولًا ويلفّه الأبعد.",
        explanationEn:
          "Decorators are a stack: the closest to the method applies first and the farther wraps it.",
      },
      {
        questionAr:
          "سكربت أتمتة لمرة واحدة لفريق صغير. قرار TypeScript الأقرب؟",
        questionEn:
          "A one-off automation script for a small team. The closest TypeScript decision?",
        optionsAr: [
          "TypeScript صارمة كاملة بكل الإعدادات دائمًا",
          "أنواع معقدة شرطية لإثبات المهارة",
          "لا شيفرة إطلاقًا",
          "JavaScript أو TypeScript خفيفة؛ كلفة الأنواع تفوق قيمة العمر القصير",
        ],
        optionsEn: [
          "Full strict TypeScript with every setting, always",
          "Complex conditional types to prove skill",
          "No code at all",
          "JavaScript or light TypeScript; type cost exceeds the short lifetime's value",
        ],
        answer: 3,
        explanationAr:
          "قيمة الأنواع تنمو مع عمر الشيفرة وحجم الفريق؛ القصير لا يحتاجها كاملة.",
        explanationEn:
          "Type value grows with code lifetime and team size; the short-lived does not need it in full.",
      },
    ],
  },
  {
    slug: "typescript-capstone-typed-lms-client",
    titleAr: "المشروع الختامي: عميل LMS موثوق ومُختَبر بـTypeScript 5",
    titleEn: "Capstone: A Type-Safe, Validated LMS API Client",
    summaryAr:
      "بناء عميل API متعدد الطبقات لمنصة إدارة تعلم (LMS) يجمع بين عقود OpenAPI، والمعرّفات الموسومة (Branded IDs)، والتحقق الصارم في وقت التشغيل، ونمط Result<T, ApiError>، وغلاف fetch داعم لحماية CSRF، واختبارات Vitest والأنواع مع قائمة تحقق أمنية.",
    summaryEn:
      "Architect a layered LMS API client combining OpenAPI-aligned DTOs, branded IDs, strict runtime validators, Result<T, ApiError>, a CSRF-aware fetch wrapper, Vitest and type-level tests, and a production security checklist.",
    duration: "120 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    prerequisitesAr: [
      "إتقان جميع دروس الوحدة الثالثة بما فيها تضييق الأنواع، والأنواع العامة، واختبارات Vitest واختبارات الأنواع.",
      "فهم دور عقد OpenAPI في توحيد عقود الواجهة والخادم.",
      "معرفة أساسيات أمن الويب: الجلسات، ورمز CSRF، والتحقق من المدخلات عند حدود الثقة.",
    ],
    prerequisitesEn: [
      "Mastery of Unit 3 concepts including narrowing, generics, Vitest, and type-level tests.",
      "Understanding how OpenAPI aligns frontend and backend API contracts.",
      "Basic web security awareness: sessions, CSRF tokens, and validation at trust boundaries.",
    ],
    objectivesAr: [
      "تصميم عميل API نظيف متعدد الطبقات يفصل بين العقود (DTOs)، والتحقق، والنقل (HTTP)، ونموذج المجال.",
      "منع الخلط بين المعرّفات باستخدام Branded IDs مع دوال مصنع تتحقق من صحة التنسيق.",
      "معالجة الأخطاء صراحةً عبر نمط Result<T, ApiError> بدل الرمي العشوائي للاستثناءات.",
      "إرفاق ترويسة X-CSRFToken تلقائيًا لطلبات التعديل (POST/PATCH/DELETE) وتمرير credentials: \"include\".",
      "كتابة اختبارات وحدة واختبارات أنواع تضمن أمان العميل وتكامل قائمة التحقق الأمنية.",
    ],
    objectivesEn: [
      "Design a clean layered API client separating OpenAPI DTOs, runtime validation, HTTP transport, and domain models.",
      "Prevent ID mix-ups using branded IDs created only through validated constructor helpers.",
      "Represent failures explicitly via Result<T, ApiError> instead of untyped thrown exceptions.",
      "Attach X-CSRFToken headers on state-changing requests (POST/PATCH/DELETE) with credentials: \"include\".",
      "Write unit and type-level tests validating client behavior alongside a concrete security checklist.",
    ],
    explanationAr: [
      "يجمع هذا المشروع الختامي كل المبادئ المعمارية والنوعية والأمنية التي تعلّمناها في المسار لتصميم عميل API جاهز للإنتاج لمنصة تعليمية (LMS). بدل استدعاء fetch مباشرةً داخل مكونات الواجهة وتحويل النتيجة عبر as Course[]، نبني طبقة مستقلة ومختبرة تفرض عقود OpenAPI في وقت الترجمة وتتحقق من صحة كل استجابة قادمة من الشبكة في وقت التشغيل.",
      "ينقسم التصميم إلى أربع طبقات واضحة: طبقة العقود المولّدة من OpenAPI، وطبقة المجال التي تحتوي على المعرّفات الموسومة (Branded IDs) مثل CourseId وEnrollmentId، وطبقة التحقق الصارم (Runtime Validators) التي تُضيّق نوع unknown القادم من response.json() إلى كائن موثوق، وطبقة النقل (Transport) التي تدير CSRF وتوقيت الانتهاء وأخطاء الشبكة.",
      "ولجعل مسارات الفشل واضحة وإلزامية المعالجة، يعيد العميل نوعًا تمييزيًا Result<T, ApiError> يضم حالتين متنافستين (ok: true مع data، أو ok: false مع error مصنّف). يمنع هذا التصميم نسيان معالجة أخطاء 401 أو 403 أو أخطاء تحقق الاستجابة، كما يُسهّل ربط الرسائل بطبقة الترجمة i18n في الواجهة.",
      "تُختتم العمارة باختبارات Vitest مزدوجة (سلوكية ونوعية) وقائمة تحقق أمنية تشمل: عدم الثقة ببيانات الشبكة دون تحقق، وتدوير رموز الجلسة وCSRF بعد تسجيل الدخول أو الخروج، ومنع تسرب الرموز السرية إلى السجلات (Logs) أو localStorage.",
    ],
    explanationEn: [
      "This capstone synthesizes every architectural, type-system, and security principle from the course into a production-ready LMS API client. Rather than scattering raw fetch calls across UI components and asserting responses with as Course[], we construct a dedicated, tested client layer that enforces OpenAPI contracts at compile time and validates network payloads at runtime.",
      "The design separates four focused layers: OpenAPI-aligned DTO contracts, domain primitives with branded IDs (such as CourseId and EnrollmentId), strict runtime validators that narrow unknown JSON payloads into trusted domain types, and an HTTP transport wrapper managing CSRF headers, timeouts, and error mapping.",
      "To make error handling explicit and exhaustive, every client method returns a discriminated union Result<T, ApiError> ({ ok: true, data } | { ok: false, error }). Callers cannot ignore 401, 403, network, or schema-validation failures, and structured error codes map cleanly onto UI i18n keys.",
      "The architecture closes with paired Vitest runtime and type-level tests plus a pragmatic security checklist: validate at trust boundaries, rotate session and CSRF tokens on login/logout, and never persist or log secrets.",
    ],
    sections: [
      {
        title: {
          ar: "1. طبقة العقود (OpenAPI DTOs) والمعرّفات الموسومة",
          en: "1. OpenAPI DTOs and Branded Domain IDs",
        },
        paragraphs: {
          ar: [
            "يمثل عقد OpenAPI مصدر الحقيقة الوحيد بين الخادم والواجهة؛ فتُولّد أنواع الاستجابة (DTOs) تلقائيًا أو تطابق المخطط حرفيًا. لكن المعرّفات النصية مثل id: string تسمح بالخلط العرضي بين معرّف دورة ومعرّف تسجيل.",
            "الحل هو تعريف Branded IDs تبقى نصوصًا عادية في وقت التشغيل دون أي كلفة أداء، بينما يرفض المترجم تمرير أحدها مكان الآخر ما لم يُمرّر عبر دالة مصنع تتحقق من تنسيقه (مثل parseCourseId).",
          ],
          en: [
            "OpenAPI serves as the single source of truth between backend and frontend contracts, so DTOs mirror the schema verbatim. Yet plain string IDs allow callers to swap a course ID for an enrollment ID accidentally.",
            "Branded IDs remain zero-cost strings at runtime while instructing the compiler to forbid mixing distinct entity identifiers. Smart constructors like parseCourseId validate format before minting a branded value.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// طبقة 1: DTOs متوافقة OpenAPI (أشكال نقل خام)
export interface CourseDto {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly published: boolean;
}

// طبقة 2: معرّفات مجال موسومة (صفر عبء تشغيل)
declare const CourseIdBrand: unique symbol;
declare const EnrollmentIdBrand: unique symbol;

export type CourseId = string & { readonly [CourseIdBrand]: true };
export type EnrollmentId = string & { readonly [EnrollmentIdBrand]: true };

export interface Course {
  readonly id: CourseId;
  readonly code: string;
  readonly title: string;
  readonly published: boolean;
}

export function parseCourseId(raw: string): CourseId | null {
  const trimmed = raw.trim();
  return /^crs_[a-zA-Z0-9]{4,32}$/.test(trimmed) ? (trimmed as CourseId) : null;
}

export function parseEnrollmentId(raw: string): EnrollmentId | null {
  const trimmed = raw.trim();
  return /^enr_[a-zA-Z0-9]{4,32}$/.test(trimmed) ? (trimmed as EnrollmentId) : null;
}`,
          explanation: {
            ar: "باستخدام unique symbol، لا يمكن تزوير CourseId عرضيًا عبر كائن آخر، ويمرّ كل معرّف عبر تعبير التحقق قبل اعتماد نوعه.",
            en: "Using a unique symbol prevents accidental brand forgery, and every ID passes regex validation before receiving its branded type.",
          },
          expectedOutput:
            "parseCourseId(\"crs_ts501\") -> valid CourseId; parseCourseId(\"enr_101\") -> null",
        },
      },
      {
        title: {
          ar: "2. التحقق الصارم في وقت التشغيل ونمط Result<T, ApiError>",
          en: "2. Strict Runtime Validation and Result<T, ApiError>",
        },
        paragraphs: {
          ar: [
            "تمثل استجابة response.json() بيانات غير موثوقة (Trust Boundary) ويجب التعامل معها كنوع unknown حتى تُفحص حقولها فعليًا. يضمن هذا الأسلوب عدم انهيار الواجهة بخطأ TypeError إذا غيّر الخادم اسم حقل أو أعاد قيمة null غير متوقعة.",
            "يرجع كل مدقق (Validator) وكل عملية شبكة اتحادًا تمييزيًا Result<T, ApiError>، فتضطر طبقة العرض إلى معالجة كلا الفرعين (ok: true وok: false) بطريقة شاملة يتحقق منها المترجم.",
          ],
          en: [
            "A network response from response.json() crosses a trust boundary and must be treated as unknown until every required field is verified at runtime. This prevents silent crashes when a backend field changes or returns unexpected null values.",
            "Returning a discriminated union Result<T, ApiError> from validators and client methods makes error handling exhaustive and compiler-enforced.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { parseCourseId, type Course, type CourseId } from "./contracts";

export type ApiErrorCode =
  | "NETWORK_ERROR"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "VALIDATION_ERROR"
  | "SERVER_ERROR";

export interface ApiError {
  readonly code: ApiErrorCode;
  readonly message: string;
  readonly status?: number;
}

export type Result<T, E = ApiError> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: E };

export const ok = <T>(data: T): Result<T, never> => ({ ok: true, data });
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

export function validateCourse(input: unknown): Result<Course> {
  if (typeof input !== "object" || input === null) {
    return err({ code: "VALIDATION_ERROR", message: "Course payload must be an object" });
  }
  const record = input as Record<string, unknown>;
  const id: CourseId | null =
    typeof record.id === "string" ? parseCourseId(record.id) : null;

  if (
    id === null ||
    typeof record.code !== "string" ||
    typeof record.title !== "string" ||
    typeof record.published !== "boolean"
  ) {
    return err({
      code: "VALIDATION_ERROR",
      message: "Course payload failed contract validation",
    });
  }

  return ok({
    id,
    code: record.code,
    title: record.title,
    published: record.published,
  });
}`,
          explanation: {
            ar: "لا يفترض المدقق سلامة أي حقل من الشبكة؛ بل يعيد VALIDATION_ERROR واضحًا عند أي انحراف عن عقد OpenAPI.",
            en: "The validator trusts zero fields from the wire, returning a structured VALIDATION_ERROR whenever payloads drift from the OpenAPI contract.",
          },
          expectedOutput:
            "validateCourse(validDto) -> { ok: true, data: Course }; validateCourse({}) -> { ok: false, error: VALIDATION_ERROR }",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قائمة تحقق أمنية إلزامية عند حدود الثقة",
            en: "Mandatory Security Checklist at Trust Boundaries",
          },
          body: {
            ar: "1) تحقّق من كل استجابة شبكة كنوع unknown قبل استخدامها. 2) دوّر رمز الجلسة ورمز CSRF بعد كل عملية تسجيل دخول أو خروج، ولا تخزن رموز الجلسة في localStorage. 3) لا تسجّل الترويسات الحساسة أو الرموز السرية في console أو السجلات. 4) استخدم cookies من نوع HttpOnly + Secure + SameSite على الخادم.",
            en: "1) Validate every network payload from unknown before use. 2) Rotate session and CSRF tokens on every login and logout, never storing session tokens in localStorage. 3) Never log sensitive headers or tokens. 4) Pair client CSRF handling with HttpOnly, Secure, SameSite cookies on the server.",
          },
        },
      },
      {
        title: {
          ar: "3. غلاف fetch الداعم لـ CSRF ومعالجة حالات HTTP",
          en: "3. A CSRF-Aware Fetch Wrapper and HTTP Error Mapping",
        },
        paragraphs: {
          ar: [
            "يُغلّف عميل HTTP عملية fetch خلف واجهة قابلة للحقن (FetchLike) مما يتيح استبدالها بسهولة في اختبارات الوحدة. عند تنفيذ أي طلب يُعدّل الحالة (POST أو PUT أو PATCH أو DELETE)، يجلب الغلاف رمز CSRF من مزوّد مخصص ويضعه في ترويسة X-CSRFToken مع تمرير credentials: \"include\" لدعم ملفات تعريف الارتباط الآمنة.",
            "يُحوّل الغلاف أكواد الحالة HTTP إلى ApiErrorCode واضحة، ويُغلق أي استثناء شبكة داخل NETWORK_ERROR حتى يبقى توقيع الدالة صادقًا تمامًا ولا يُفاجأ المستدعي برمي استثناء غير موثق.",
          ],
          en: [
            "The HTTP wrapper abstracts fetch behind an injectable FetchLike interface, making unit tests straightforward without global monkey-patching. For state-changing methods (POST, PUT, PATCH, DELETE), it reads the current CSRF token and attaches X-CSRFToken alongside credentials: \"include\".",
            "HTTP status codes are mapped into typed ApiErrorCode values, and network rejections are caught into NETWORK_ERROR so every caller deals with a single, honest Result<T, ApiError> return type.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { err, ok, validateCourse, type ApiError, type Result } from "./validation";
import type { Course, CourseId } from "./contracts";

export interface HttpClientOptions {
  readonly baseUrl: string;
  readonly getCsrfToken: () => string | null;
  readonly fetchImpl?: typeof fetch;
}

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function mapStatusToError(status: number): ApiError {
  if (status === 401) return { code: "UNAUTHORIZED", message: "Authentication required", status };
  if (status === 403) return { code: "FORBIDDEN", message: "Permission denied", status };
  if (status === 404) return { code: "NOT_FOUND", message: "Resource not found", status };
  return { code: "SERVER_ERROR", message: \`HTTP error \${status}\`, status };
}

export class LmsApiClient {
  private readonly baseUrl: string;
  private readonly getCsrfToken: () => string | null;
  private readonly fetchImpl: typeof fetch;

  constructor(options: HttpClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\\/+$/, "");
    this.getCsrfToken = options.getCsrfToken;
    this.fetchImpl = options.fetchImpl ?? fetch;
  }

  private async requestJson<T>(
    method: "GET" | "POST" | "PATCH" | "DELETE",
    path: string,
    validate: (raw: unknown) => Result<T>,
    body?: unknown,
  ): Promise<Result<T>> {
    const headers: Record<string, string> = { Accept: "application/json" };

    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
    }
    if (MUTATING_METHODS.has(method)) {
      const csrf = this.getCsrfToken();
      if (!csrf) {
        return err({ code: "FORBIDDEN", message: "Missing CSRF token" });
      }
      headers["X-CSRFToken"] = csrf;
    }

    try {
      const response = await this.fetchImpl(\`\${this.baseUrl}\${path}\`, {
        method,
        credentials: "include",
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });

      if (!response.ok) {
        return err(mapStatusToError(response.status));
      }

      const raw: unknown = await response.json();
      return validate(raw);
    } catch {
      return err({ code: "NETWORK_ERROR", message: "Network request failed" });
    }
  }

  getCourse(id: CourseId): Promise<Result<Course>> {
    return this.requestJson("GET", \`/api/v1/courses/\${encodeURIComponent(id)}\`, validateCourse);
  }
}`,
          explanation: {
            ar: "يرفض العميل تنفيذ أي طلب تعديل عند غياب رمز CSRF ويُشفّر المعرّف عبر encodeURIComponent لمنع حقن المسارات.",
            en: "The client fails closed when a CSRF token is missing on mutating requests and URI-encodes path parameters to prevent path injection.",
          },
          expectedOutput:
            "GET /api/v1/courses/crs_ts501 -> Promise<Result<Course, ApiError>>",
        },
        table: {
          title: {
            ar: "مسؤوليات طبقات عميل LMS",
            en: "Layer Responsibilities in the LMS Client",
          },
          headers: {
            ar: ["الطبقة", "المسؤولية الأساسية", "الضمان الأمني / النوعي"],
            en: ["Layer", "Primary Responsibility", "Security / Type Guarantee"],
          },
          rows: [
            {
              cellsAr: [
                "Contracts / DTOs",
                "مطابقة مخطط OpenAPI وتعريف Branded IDs",
                "منع خلط المعرّفات في وقت الترجمة",
              ],
              cellsEn: [
                "Contracts / DTOs",
                "Mirror OpenAPI schemas and define Branded IDs",
                "Prevents ID confusion at compile time",
              ],
            },
            {
              cellsAr: [
                "Validation",
                "تضييق unknown وإرجاع Result<T, ApiError>",
                "حماية الواجهة من استجابات الشبكة المشوّهة",
              ],
              cellsEn: [
                "Validation",
                "Narrow unknown payloads into Result<T, ApiError>",
                "Shields UI from malformed network data",
              ],
            },
            {
              cellsAr: [
                "Transport (LmsApiClient)",
                "تنفيذ fetch وإرفاق CSRF وترجمة أكواد HTTP",
                "منع طلبات CSRF وحجب تفاصيل الأعطال الداخلية",
              ],
              cellsEn: [
                "Transport (LmsApiClient)",
                "Execute fetch, attach CSRF, map HTTP codes",
                "Blocks missing-CSRF writes and avoids leaking internals",
              ],
            },
            {
              cellsAr: [
                "Tests (Vitest + Type)",
                "اختبار السلوك والعقود السلبية والإيجابية",
                "منع الانحدارات قبل النشر",
              ],
              cellsEn: [
                "Tests (Vitest + Type)",
                "Verify runtime behavior and type contracts",
                "Prevents regressions before release",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "4. حزمة الاختبارات المزدوجة (Vitest + Type Tests)",
          en: "4. Dual Test Suite: Vitest Runtime and Type Tests",
        },
        paragraphs: {
          ar: [
            "يُختبر العميل بثلاث فئات أساسية من الحالات: المسار الناجح الذي يتحقق من عودة Result ناجح وإرسال الترويسات الصحيحة، ومسارات الفشل (غياب رمز CSRF، أو استجابة JSON غير مطابقة للعقد، أو حالة 401)، وأخيرًا اختبار نوعي يثبت عبر @ts-expect-error أن تمرير نص خام مكان CourseId مرفوض تمامًا.",
            "باستخدام حقن fetchImpl داخل constructor، تعمل كل الاختبارات في أجزاء من الثانية دون الحاجة إلى خادم حقيقي أو تعديل الكائن العالمي fetch.",
          ],
          en: [
            "Three test categories lock down the client: the happy path verifying typed data and headers, failure paths (missing CSRF, malformed JSON payload, HTTP 401), and compile-time negative tests proving raw strings cannot substitute for CourseId.",
            "Injecting fetchImpl through the constructor keeps the suite fast, deterministic, and free from global mocking hacks.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { parseCourseId, type Course } from "./contracts";
import { LmsApiClient } from "./client";
import type { Result } from "./validation";

describe("LmsApiClient", () => {
  it("returns validated Course on 200 OK", async () => {
    // Arrange
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          id: "crs_ts501",
          code: "TS-501",
          title: "Advanced TypeScript",
          published: true,
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    const client = new LmsApiClient({
      baseUrl: "https://lms.sanad.edu",
      getCsrfToken: () => "csrf-token-123",
      fetchImpl: mockFetch,
    });
    const courseId = parseCourseId("crs_ts501");
    if (!courseId) throw new Error("Fixture ID must be valid");

    // Act
    const result = await client.getCourse(courseId);

    // Assert
    expectTypeOf(result).toEqualTypeOf<Result<Course>>();
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.code).toBe("TS-501");
    }
  });

  it("returns VALIDATION_ERROR on malformed response payload", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(JSON.stringify({ id: "bad", title: 123 }), { status: 200 }),
    );
    const client = new LmsApiClient({
      baseUrl: "https://lms.sanad.edu",
      getCsrfToken: () => "csrf-token-123",
      fetchImpl: mockFetch,
    });
    const courseId = parseCourseId("crs_ts501")!;

    const result = await client.getCourse(courseId);

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.code).toBe("VALIDATION_ERROR");
    }
  });

  it("rejects raw unbranded string at compile time", () => {
    const client = new LmsApiClient({
      baseUrl: "https://lms.sanad.edu",
      getCsrfToken: () => null,
    });

    // @ts-expect-error سلسلة خام يجب توثّق عبر parseCourseId أولًا
    void client.getCourse("crs_ts501");
  });
});`,
          explanation: {
            ar: "يتحقق الاختبار من السلوك الصحيح والفشل المهيكل ومنع تمرير نصوص خام مكان CourseId في وقت الترجمة.",
            en: "The suite verifies happy-path parsing, structured validation errors, and compile-time rejection of unbranded strings.",
          },
          expectedOutput:
            "PASS  lms-client.test.ts (3 tests) + typecheck passed",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تحويل response.json() مباشرةً باستخدام as Course",
          en: "Casting response.json() Directly with as Course",
        },
        body: {
          ar: "يتخلى as Course عن التحقق في وقت التشغيل، مما يسمح بمرور بيانات مشوّهة من الشبكة إلى قلب التطبيق رغم صرامة tsconfig.",
          en: "Using as Course bypasses runtime validation, allowing malformed wire payloads straight into application logic despite strict tsconfig settings.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان تدوير رموز الجلسة وCSRF أو حفظها في localStorage",
          en: "Failing to Rotate Session/CSRF Tokens or Storing Them in localStorage",
        },
        body: {
          ar: "حفظ رموز الجلسة في localStorage يجعلها عرضة للسرقة عند أي ثغرة XSS؛ استخدم HttpOnly cookies مع تدوير الرموز بعد تسجيل الدخول والخروج.",
          en: "Storing session tokens in localStorage exposes them to any XSS payload; prefer HttpOnly cookies and rotate tokens on login/logout.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إضافة دالة enrollInCourse مع حماية CSRF",
          en: "Exercise 1: Add an enrollInCourse Method with CSRF Protection",
        },
        prompt: {
          ar: "أضف دالة محاكاة enrollInCourse(courseId, csrfToken) ترفض الطلب فورًا برمز FORBIDDEN عند غياب csrfToken، وتعيد EnrollmentId موثّقًا عند النجاح.",
          en: "Implement enrollInCourse(courseId, csrfToken) returning FORBIDDEN immediately if csrfToken is empty, and returning a validated EnrollmentId on success.",
        },
        requirements: {
          ar: [
            "استخدام نمط Result<T, ApiError>.",
            "رفض رمز CSRF الفارغ قبل استدعاء الشبكة.",
            "عدم استخدام any في التوقيع أو التنفيذ.",
          ],
          en: [
            "Use the Result<T, ApiError> pattern.",
            "Reject empty CSRF tokens before issuing a request.",
            "Avoid any in both signature and implementation.",
          ],
        },
        hint: {
          ar: "تحقق من csrfToken.trim().length === 0 أولًا وأعد err({ code: \"FORBIDDEN\", ... }).",
          en: "Check csrfToken.trim().length === 0 first and return err({ code: \"FORBIDDEN\", ... }).",
        },
        solution: {
          language: "typescript",
          code: `type Result<T, E> = { ok: true; data: T } | { ok: false; error: E };
type ApiError = { code: "FORBIDDEN" | "VALIDATION_ERROR"; message: string };
type CourseId = string & { readonly __brand: "CourseId" };
type EnrollmentId = string & { readonly __brand: "EnrollmentId" };

async function enrollInCourse(
  courseId: CourseId,
  csrfToken: string | null,
): Promise<Result<EnrollmentId, ApiError>> {
  if (!csrfToken || csrfToken.trim().length === 0) {
    return {
      ok: false,
      error: { code: "FORBIDDEN", message: "CSRF token is required for enrollment" },
    };
  }
  const generated = \`enr_\${courseId.replace("crs_", "")}\` as EnrollmentId;
  return { ok: true, data: generated };
}

void enrollInCourse("crs_ts501" as CourseId, "csrf-xyz").then(console.log);`,
          explanation: {
            ar: "تفشل الدالة بأمان (Fail Closed) إذا غاب رمز CSRF وتُعيد نتيجة مهيّأة دون رمي استثناءات.",
            en: "The function fails closed when CSRF is absent and returns a typed Result instead of throwing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: كتابة مدقق لمصفوفة دورات",
          en: "Exercise 2: Write a Strict Array Validator for Courses",
        },
        prompt: {
          ar: "اكتب دالة validateCourseList(input: unknown) تتحقق أن القيمة مصفوفة وتمرّر كل عنصر على validateCourse؛ وتعيد VALIDATION_ERROR عند أول عنصر غير صالح.",
          en: "Implement validateCourseList(input: unknown) checking Array.isArray and validating every item, returning VALIDATION_ERROR on the first invalid entry.",
        },
        requirements: {
          ar: [
            "معالجة input كنوع unknown.",
            "إرجاع Result<Course[], ApiError>.",
            "التحقق من id وtitle على الأقل.",
          ],
          en: [
            "Accept input as unknown.",
            "Return Result<Course[], ApiError>.",
            "Validate at least id and title fields.",
          ],
        },
        hint: {
          ar: "استخدم حلقة for..of مع إرجاع مبكر عند فشل أي عنصر.",
          en: "Use a for..of loop with early return whenever an element fails validation.",
        },
        solution: {
          language: "typescript",
          code: `type Result<T, E> = { ok: true; data: T } | { ok: false; error: E };
type ApiError = { code: "VALIDATION_ERROR"; message: string };
type SimpleCourse = { readonly id: string; readonly title: string };

function validateCourseList(input: unknown): Result<SimpleCourse[], ApiError> {
  if (!Array.isArray(input)) {
    return {
      ok: false,
      error: { code: "VALIDATION_ERROR", message: "Expected an array of courses" },
    };
  }

  const parsed: SimpleCourse[] = [];
  for (const item of input) {
    if (
      typeof item !== "object" ||
      item === null ||
      typeof (item as Record<string, unknown>).id !== "string" ||
      typeof (item as Record<string, unknown>).title !== "string"
    ) {
      return {
        ok: false,
        error: { code: "VALIDATION_ERROR", message: "Invalid course item in list" },
      };
    }
    const rec = item as Record<string, unknown>;
    parsed.push({ id: rec.id as string, title: rec.title as string });
  }
  return { ok: true, data: parsed };
}

console.log(validateCourseList([{ id: "crs_1", title: "TypeScript 5" }]));`,
          explanation: {
            ar: "يتأكد المدقق من بنية المصفوفة ومن كل عنصر داخلها قبل إتاحتها لطبقة الواجهة.",
            en: "The validator verifies both the outer array and each individual record before exposing data to the UI.",
          },
        },
      },
    ],
    takeawaysAr: [
      "افصل عميل API إلى طبقات واضحة: عقود OpenAPI، معرّفات موسومة، مدققات وقت تشغيل، وغلاف HTTP.",
      "لا تثق بأي استجابة شبكة دون تمريرها عبر مدقق يُضيّق unknown إلى نوع المجال.",
      "اعتمد Result<T, ApiError> لإجبار المستدعي على معالجة حالات الفشل بشكل شامل ومُفحوص بالنوع.",
      "اربط طلبات التعديل بحماية X-CSRFToken وcredentials: \"include\" ودوّر الرموز بعد تسجيل الدخول والخروج.",
      "حصّن العميل باختبارات Vitest السلوكية واختبارات الأنواع باستخدام @ts-expect-error.",
    ],
    takeawaysEn: [
      "Separate API clients into clear layers: OpenAPI contracts, branded IDs, runtime validators, and HTTP transport.",
      "Never trust wire responses without narrowing unknown payloads through runtime validators.",
      "Use Result<T, ApiError> to force exhaustive, compiler-checked error handling at every call site.",
      "Protect mutating requests with X-CSRFToken and credentials: \"include\", rotating tokens on login/logout.",
      "Lock down the client with paired Vitest behavioral tests and @ts-expect-error type tests.",
    ],
    glossary: [
      {
        term: "Branded ID",
        definition: {
          ar: "نوع نصي موسوم بـ unique symbol يمنع الخلط بين معرّفات الكيانات المختلفة وقت الترجمة دون كلفة وقت التشغيل.",
          en: "A string type tagged with a unique symbol to forbid mixing distinct entity IDs at compile time with zero runtime cost.",
        },
      },
      {
        term: "Trust Boundary",
        definition: {
          ar: "نقطة دخول بيانات خارجية (مثل الشبكة أو نموذج المستخدم) حيث يلزم التحقق الصارم قبل اعتماد البيانات.",
          en: "A boundary where external data enters the application (e.g., network JSON or user input) requiring strict runtime validation.",
        },
      },
      {
        term: "Result<T, E>",
        definition: {
          ar: "اتحاد تمييزي يُمثّل النجاح (ok: true) أو الفشل (ok: false) صراحةً كبديل آمن للاستثناءات غير المصنّفة.",
          en: "A discriminated union representing explicit success (ok: true) or failure (ok: false) instead of untyped exceptions.",
        },
      },
      {
        term: "CSRF Token",
        definition: {
          ar: "رمز أمان يُرسل في ترويسة الطلبات المعدّلة للحالة لمنع هجمات تزوير الطلبات عبر المواقع.",
          en: "A security token attached to state-changing requests to prevent Cross-Site Request Forgery attacks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// محاكاة مصغرة قابلة تشغيل كاملة لعميل API LMS طبقي
type CourseId = string & { readonly __brand: "CourseId" };
type ApiErrorCode = "FORBIDDEN" | "NOT_FOUND" | "VALIDATION_ERROR";
type ApiError = { readonly code: ApiErrorCode; readonly message: string };
type Result<T, E = ApiError> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: E };

interface Course {
  readonly id: CourseId;
  readonly code: string;
  readonly title: string;
}

function parseCourseId(raw: string): CourseId | null {
  return /^crs_[a-zA-Z0-9]{4,32}$/.test(raw) ? (raw as CourseId) : null;
}

function validateCourse(input: unknown): Result<Course> {
  if (typeof input !== "object" || input === null) {
    return { ok: false, error: { code: "VALIDATION_ERROR", message: "Not an object" } };
  }
  const r = input as Record<string, unknown>;
  const id = typeof r.id === "string" ? parseCourseId(r.id) : null;
  if (!id || typeof r.code !== "string" || typeof r.title !== "string") {
    return { ok: false, error: { code: "VALIDATION_ERROR", message: "Invalid fields" } };
  }
  return { ok: true, data: { id, code: r.code, title: r.title } };
}

function handleGetCourse(rawPayload: unknown, csrfPresent: boolean): Result<Course> {
  if (!csrfPresent) {
    return { ok: false, error: { code: "FORBIDDEN", message: "Missing CSRF token" } };
  }
  return validateCourse(rawPayload);
}

console.log(
  "Valid:",
  handleGetCourse({ id: "crs_ts501", code: "TS-501", title: "TypeScript 5" }, true),
);
console.log("Invalid:", handleGetCourse({ id: "bad", title: 99 }, true));
console.log("No CSRF:", handleGetCourse({ id: "crs_ts501" }, false));`,
    quiz: [
      {
        questionAr: "لماذا نعامل نتيجة response.json() كنوع unknown داخل عميل API؟",
        questionEn: "Why should response.json() be treated as unknown inside an API client?",
        optionsAr: [
          "لأن JSON لا يدعم السلاسل النصية",
          "لأن البيانات القادمة من الشبكة تعبر حدّ ثقة ويجب التحقق منها في وقت التشغيل",
          "لأن unknown أسرع من string في محرك JavaScript",
          "لتعطيل التحقق من الأنواع في باقي الملف",
        ],
        optionsEn: [
          "Because JSON does not support strings",
          "Because network payloads cross a trust boundary and must be validated at runtime",
          "Because unknown is faster than string in JS engines",
          "To disable type checking in the rest of the file",
        ],
        answer: 1,
        explanationAr:
          "تختفي أنواع TypeScript وقت التشغيل، لذلك يفرض unknown فحصًا فعليًا للبنية قبل تمرير البيانات إلى الواجهة.",
        explanationEn:
          "TypeScript types are erased at runtime, so typing wire payloads as unknown forces real structural validation before use.",
      },
      {
        questionAr: "ما الفائدة الأساسية لاستخدام نمط Result<T, ApiError> بدل رمي استثناءات عشوائية؟",
        questionEn: "What is the main benefit of Result<T, ApiError> over throwing untyped exceptions?",
        optionsAr: [
          "يجبر المستدعي على معالجة النجاح والفشل صراحةً وبفحص المترجم",
          "يزيد سرعة الشبكة بنسبة 50%",
          "يلغي الحاجة إلى رموز CSRF",
          "يسمح بتجاهل أخطاء HTTP 401 تلقائيًا",
        ],
        optionsEn: [
          "It forces callers to handle success and failure explicitly with compiler checking",
          "It speeds up network requests by 50%",
          "It removes the need for CSRF tokens",
          "It lets callers ignore HTTP 401 errors automatically",
        ],
        answer: 0,
        explanationAr:
          "يجعل الاتحاد التمييزي Result<T, ApiError> جميع مسارات الفشل واضحة في التوقيع ومُفحوصة في وقت الترجمة.",
        explanationEn:
          "The Result<T, ApiError> discriminated union puts failure modes directly in the signature and enables exhaustive checking.",
      },
      {
        questionAr: "أي طلبات HTTP تتطلب إرفاق ترويسة X-CSRFToken في غلاف fetch؟",
        questionEn: "Which HTTP requests require attaching the X-CSRFToken header in the fetch wrapper?",
        optionsAr: [
          "طلبات GET فقط",
          "طلبات تعديل الحالة مثل POST وPUT وPATCH وDELETE",
          "طلبات تحميل الصور الثابتة فقط",
          "لا حاجة لأي ترويسة عند استخدام JSON",
        ],
        optionsEn: [
          "GET requests only",
          "State-changing requests such as POST, PUT, PATCH, and DELETE",
          "Static image downloads only",
          "No header is needed when sending JSON",
        ],
        answer: 1,
        explanationAr:
          "تحمي ترويسة CSRF جميع العمليات المعدّلة للحالة ضد هجمات تزوير الطلبات عبر المواقع مع استخدام ملفات تعريف ارتباط آمنة.",
        explanationEn:
          "CSRF tokens protect state-changing operations against cross-site request forgery alongside HttpOnly session cookies.",
      },
      {
        questionAr: "أي ممارسة تُعد غير آمنة عند إدارة جلسة المستخدم في عميل LMS؟",
        questionEn: "Which practice is insecure when managing user sessions in an LMS client?",
        optionsAr: [
          "تدوير رمز الجلسة وCSRF بعد تسجيل الدخول والخروج",
          "تمرير credentials: \"include\" مع cookies من نوع HttpOnly",
          "تخزين رمز الجلسة السري في localStorage أو تسجيله في console",
          "تشفير المعرّفات عبر encodeURIComponent في مسار URL",
        ],
        optionsEn: [
          "Rotating session and CSRF tokens after login and logout",
          "Sending credentials: \"include\" with HttpOnly cookies",
          "Storing session tokens in localStorage or logging them to the console",
          "Encoding IDs with encodeURIComponent in URL paths",
        ],
        answer: 2,
        explanationAr:
          "تخزين الرموز في localStorage يعرّضها لثغرات XSS، وتسجيلها في console يسرّب بيانات اعتماد حساسة إلى السجلات.",
        explanationEn:
          "Storing session tokens in localStorage exposes them to XSS, and logging them leaks sensitive credentials.",
      },
    ],
  },
];
