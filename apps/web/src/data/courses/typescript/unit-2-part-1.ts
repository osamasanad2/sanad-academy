import type { CourseLesson } from "@/data/course-types";

export const tsUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "typescript-utility-types",
    titleAr: "الأنواع المساعدة المدمجة في TypeScript",
    titleEn: "Built-in Utility Types in TypeScript",
    summaryAr:
      "إتقان تحويلات الأنواع الجاهزة في TypeScript 5.x مثل Partial وRequired وReadonly وPick وOmit وRecord وExclude وExtract وNonNullable وReturnType وParameters وAwaited وتأليفها في نماذج DTO والنماذج التفاعلية.",
    summaryEn:
      "Master TypeScript 5.x built-in type transformations including Partial, Required, Readonly, Pick, Omit, Record, Exclude, Extract, NonNullable, ReturnType, Parameters, and Awaited, and compose them for real-world DTOs and forms.",
    duration: "95 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/utility-types.html",
    prerequisitesAr: [
      "فهم متين للأنواع البدائية والكائنات والواجهات (Interfaces) والأنواع البديلة (Type Aliases).",
      "الإلمام بالأنواع العامة (Generics) وعوامل keyof وtypeof والاتحادات (Union Types).",
      "معرفة أساسية بالوعد غير المتزامن Promise ودوال TypeScript.",
    ],
    prerequisitesEn: [
      "Solid understanding of primitives, object types, interfaces, and type aliases.",
      "Familiarity with generics, keyof, typeof, and union types.",
      "Basic knowledge of Promise and typed functions in TypeScript.",
    ],
    objectivesAr: [
      "تطبيق محوِّلات خصائص الكائنات: Partial وRequired وReadonly وPick وOmit وRecord.",
      "تصفية أنواع الاتحادات بدقة باستخدام Exclude وExtract وNonNullable.",
      "استخلاص تواقيع الدوال والوعود باستخدام ReturnType وParameters وAwaited.",
      "تأليف أنواع DTO ونماذج التحديث (Patch/Update Forms) انطلاقًا من نموذج نطاق واحد (Single Source of Truth).",
    ],
    objectivesEn: [
      "Apply object-property transformers: Partial, Required, Readonly, Pick, Omit, and Record.",
      "Filter union types precisely with Exclude, Extract, and NonNullable.",
      "Extract function signatures and unwrapped promises via ReturnType, Parameters, and Awaited.",
      "Compose DTOs and patch/update form types from a single domain source of truth.",
    ],
    explanationAr: [
      "في الأنظمة البرمجية الواقعية، نادرًا ما يكون لنموذج البيانات شكل واحد ثابت طوال دورة حياته؛ فكائن المستخدم في قاعدة البيانات يختلف عمّا يُرسَل عند الإنشاء (Create DTO)، وعن البيانات الجزئية المسموح بتعديلها (Patch DTO)، وعن الكائن العام الآمن المعروض في واجهة المستخدم (Public Profile). إذا أعدنا كتابة هذه الأشكال يدويًا في كل طبقة، فسيتفكك التزامن بينها سريعًا وتظهر أخطاء صامتة عند إضافة حقل جديد.",
      "توفر TypeScript مجموعة غنية من الأنواع المساعدة المدمجة (Built-in Utility Types) تُعرَّف جميعها في ملفات المكتبة القياسية `lib.es5.d.ts` وتُبنى فوق الأنواع المُعيَّنة والشرطية. تسمح هذه الأدوات باشتقاق أنواع جديدة برمجيًا من نوع أساسي واحد أثناء وقت الترجمة، مما يحقق مبدأ المصدر الوحيد للحقيقة (Single Source of Truth) دون أي تكلفة على حجم الحزمة أو أداء وقت التشغيل.",
      "تُصنَّف الأنواع المساعدة عمليًا إلى ثلاث عائلات رئيسية: أولها عائلة تحويل خصائص الكائنات (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`)، وثانيها عائلة تصفية الاتحادات (`Exclude`, `Extract`, `NonNullable`)، وثالثها عائلة استبطان الدوال والوعود (`ReturnType`, `Parameters`, `Awaited`). إن فهم الفارق الدقيق بين عملها على الكائنات وعملها على الاتحادات يمنع أغلب الأخطاء الشائعة لدى المطورين.",
      "مع ذلك، يجب التذكير دائمًا بمبدأ محو الأنواع (Type Erasure): جميع الأنواع المساعدة تُحلَّل وتُمحى بالكامل قبل تشغيل JavaScript. وبالتالي فإن استخدام `Omit<User, \"passwordHash\">` يمنع الوصول إلى الحقل في محرر الشيفرة فقط، ولا يحذفه من الكائن الفعلي وقت التشغيل عند إرساله عبر الشبكة. الأمان الحقيقي يتطلب تحويلًا صريحًا أو تحققًا وقت التشغيل.",
    ],
    explanationEn: [
      "In real-world applications, a domain entity rarely keeps a single shape throughout its lifecycle. A database User record differs from the payload accepted during creation (Create DTO), the sparse patch sent during updates (Update DTO), and the safe public projection exposed to browsers. Manually duplicating these shapes quickly drifts out of sync and introduces subtle defects whenever fields evolve.",
      "TypeScript ships a standard suite of built-in utility types—declared in the standard library files and powered by mapped and conditional types. They derive new types declaratively from an existing base type at compile time, preserving a single source of truth with zero runtime cost or bundle overhead.",
      "Practically, utility types fall into three families: object-property transformers (`Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`), union filters (`Exclude`, `Extract`, `NonNullable`), and function/promise introspectors (`ReturnType`, `Parameters`, `Awaited`). Recognizing whether a utility operates on object keys or distributes over union members prevents the most common modeling mistakes.",
      "Finally, remember type erasure: every utility type vanishes completely before JavaScript executes. Writing `Omit<User, \"passwordHash\">` protects your code at compile time, not your network boundary at runtime. Sensitive fields must always be stripped explicitly via runtime projection or schema parsing before serializing API responses.",
    ],
    sections: [
      {
        title: {
          ar: "1. محوِّلات خصائص الكائنات: Partial وRequired وReadonly وPick وOmit وRecord",
          en: "1. Object Property Transformers: Partial, Required, Readonly, Pick, Omit, and Record",
        },
        paragraphs: {
          ar: [
            "تُعد الأدوات `Partial<T>` و`Required<T>` و`Readonly<T>` تحويلات سطحية (Shallow) على المستوى الأول من خصائص الكائن. فإذا احتوى الكائن على كائن متداخل مثل `address: { city: string; zip: string }`، فإن `Partial<User>` يجعل `address` اختياريًا لكنه يُبقي `city` و`zip` مطلوبَين بمجرد توفير `address`. وبالمثل، `Readonly<T>` يمنع إعادة إسناد الخصائص العلوية لكنه لا يجمّد المصفوفات أو الكائنات الداخلية.",
            "أما `Pick<T, K>` و`Omit<T, K>` فيستخدمان لانتقاء مجموعة فرعية من المفاتيح أو استبعادها. ويُفضَّل غالبًا `Pick` في نماذج API العامة لأنه يتبع منهج القائمة البيضاء (Allowlist)، فلا تتسرب أي خاصية جديدة تُضاف لاحقًا إلى النموذج الأساسي تلقائيًا إلى الواجهة العامة. كما يُستخدم `Record<K, V>` لبناء خرائط مفاتيح متجانسة تتحقق TypeScript من شمولها لجميع أعضاء الاتحاد `K`.",
          ],
          en: [
            "`Partial<T>`, `Required<T>`, and `Readonly<T>` apply shallow transformations to the top-level properties of `T`. If a property holds a nested object such as `address: { city: string; zip: string }`, `Partial<User>` marks `address` optional while leaving `city` and `zip` required once `address` is provided. Similarly, `Readonly<T>` prevents top-level reassignment without freezing nested objects or arrays.",
            "`Pick<T, K>` and `Omit<T, K>` select or remove specific keys from an object type. For public API responses, `Pick` is generally safer because it acts as an allowlist: newly added sensitive columns on the base model will not leak automatically into the public type. `Record<K, V>` constructs dictionary types whose keys exhaustively cover a union `K`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface CourseRecord {
  id: string;
  title: string;
  summary: string;
  level: "beginner" | "intermediate" | "advanced";
  published: boolean;
  internalNotes?: string;
}

type CourseStatus = "draft" | "review" | "published";

type CoursePatch = Partial<Omit<CourseRecord, "id">>;
type CourseCard = Pick<CourseRecord, "id" | "title" | "level">;
type CompletedMeta = Required<Pick<CourseRecord, "id" | "internalNotes">>;
type ImmutableCard = Readonly<CourseCard>;

const statusLabels: Record<CourseStatus, string> = {
  draft: "Draft",
  review: "In Review",
  published: "Live",
};

const card: ImmutableCard = {
  id: "ts-201",
  title: "Type System Mastery",
  level: "intermediate",
};

const patch: CoursePatch = { published: true };
const meta: CompletedMeta = { id: "ts-201", internalNotes: "Reviewed by faculty" };

console.log(card.id, statusLabels.published, patch.published, meta.internalNotes);`,
          explanation: {
            ar: "تشتق الأنواع الأربعة مباشرة من CourseRecord وCourseStatus دون تكرار الحقول، مع ضمان الشمول الكامل في statusLabels ومنع تعديل card.",
            en: "All four derived types stay synchronized with CourseRecord and CourseStatus without duplication, enforcing exhaustive keys in statusLabels and immutability on card.",
          },
          expectedOutput: "ts-201 Live true Reviewed by faculty",
        },
        table: {
          title: {
            ar: "ملخص الأنواع المساعدة الأساسية وعمق تأثيرها",
            en: "Summary of Core Utility Types and Transformation Scope",
          },
          headers: {
            ar: ["النوع المساعد", "الفئة", "الوظيفة الأساسية", "ملاحظة مهمة"],
            en: ["Utility Type", "Category", "Primary Purpose", "Key Caveat"],
          },
          rows: [
            {
              cellsAr: [
                "`Partial<T>`",
                "كائن",
                "تحويل جميع الخصائص العلوية إلى اختيارية",
                "سطحي (Shallow) ولا يؤثر في الكائنات المتداخلة",
              ],
              cellsEn: [
                "`Partial<T>`",
                "Object",
                "Makes all top-level properties optional",
                "Shallow only; nested objects keep their rules",
              ],
            },
            {
              cellsAr: [
                "`Required<T>`",
                "كائن",
                "إزالة الاختيارية `?` عن جميع الخصائص",
                "لا يزيل `| undefined` إذا كانت جزءًا صريحًا من النوع",
              ],
              cellsEn: [
                "`Required<T>`",
                "Object",
                "Removes `?` optionality from top-level keys",
                "Does not strip explicit `| undefined` value unions",
              ],
            },
            {
              cellsAr: [
                "`Readonly<T>`",
                "كائن",
                "إضافة `readonly` لمنع إعادة الإسناد",
                "تحقق وقت الترجمة فقط ولا يعادل `Object.freeze`",
              ],
              cellsEn: [
                "`Readonly<T>`",
                "Object",
                "Marks top-level properties `readonly`",
                "Compile-time only; does not call `Object.freeze`",
              ],
            },
            {
              cellsAr: [
                "`Pick<T, K>`",
                "كائن",
                "انتقاء مفاتيح محددة (قائمة بيضاء)",
                "يفضّل للأجوبة العامة لمنع تسرب حقول جديدة",
              ],
              cellsEn: [
                "`Pick<T, K>`",
                "Object",
                "Selects a subset of keys (allowlist)",
                "Preferred for public DTOs to avoid accidental leaks",
              ],
            },
            {
              cellsAr: [
                "`Omit<T, K>`",
                "كائن",
                "استبعاد مفاتيح محددة من النوع",
                "لا يحذف الخاصية من الكائن الفعلي وقت التشغيل",
              ],
              cellsEn: [
                "`Omit<T, K>`",
                "Object",
                "Removes specified keys from the type",
                "Does not strip keys from runtime objects",
              ],
            },
            {
              cellsAr: [
                "`Record<K, V>`",
                "كائن",
                "بناء قاموس بمفاتيح `K` وقيم `V`",
                "يتحقق من تغطية كل عضو في اتحاد `K`",
              ],
              cellsEn: [
                "`Record<K, V>`",
                "Object",
                "Builds a dictionary mapping keys `K` to values `V`",
                "Enforces exhaustiveness for finite union keys",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "2. تصفية الاتحادات: Exclude وExtract وNonNullable",
          en: "2. Filtering Unions: Exclude, Extract, and NonNullable",
        },
        paragraphs: {
          ar: [
            "يخلط كثير من المطورين بين `Omit` و`Exclude`. القاعدة الفاصلة بسيطة: `Pick` و`Omit` يعملان على **مفاتيح الكائنات** (Object Properties)، بينما `Extract` و`Exclude` يعملان على **أعضاء الاتحادات** (Union Members). إذا مررت نوع كائن مفرد إلى `Exclude` فغالبًا لن تحصل على النتيجة التي تتوقعها.",
            "يُستخدم `NonNullable<T>` لإزالة `null` و`undefined` من نوع اتحاد، وهو في جوهره اختصار للتعبير `T & {}` (أو تاريخيًا `Exclude<T, null | undefined>`). يفيد هذا النوع عند كتابة دوال تصفية أو عند اشتقاق نوع القيمة النظيفة بعد التحقق من وجودها.",
          ],
          en: [
            "A frequent source of confusion is mixing up `Omit` and `Exclude`. The rule is straightforward: `Pick` and `Omit` operate on **object property keys**, whereas `Extract` and `Exclude` filter **members of a union type**. Passing a single object type to `Exclude` rarely achieves key removal.",
            "`NonNullable<T>` removes `null` and `undefined` from a type (implemented internally as `T & {}` in modern TypeScript). It is especially helpful when typing validated values or narrowing optional API fields after a guard.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type ApiEvent =
  | { type: "user.created"; userId: string }
  | { type: "user.deleted"; userId: string }
  | { type: "order.paid"; amount: number }
  | { type: "order.refunded"; amount: number };

type UserRole = "guest" | "student" | "instructor" | "admin";
type PrivilegedRole = Extract<UserRole, "instructor" | "admin">;
type PublicRole = Exclude<UserRole, "admin">;

type OrderEvent = Extract<ApiEvent, { type: \`order.\${string}\` }>;
type MaybeToken = string | null | undefined;
type ValidToken = NonNullable<MaybeToken>;

function authorize(role: PrivilegedRole, token: ValidToken): string {
  return \`\${role}:\${token.slice(0, 4)}\`;
}

const sampleOrder: OrderEvent = { type: "order.paid", amount: 95 };
const viewerRole: PublicRole = "student";

console.log(authorize("instructor", "tok_9f2a"), sampleOrder.type, viewerRole);`,
          explanation: {
            ar: "نجح Extract في تصفية أعضاء الاتحاد المميّز ApiEvent بالاعتماد على البادئة، بينما أزال NonNullable احتمالي null وundefined من نوع الرمز.",
            en: "Extract narrows the discriminated union ApiEvent by literal prefix, and NonNullable strips null and undefined from the token type.",
          },
          expectedOutput: "instructor:tok_ order.paid student",
        },
      },
      {
        title: {
          ar: "3. استبطان الدوال والوعود: ReturnType وParameters وAwaited",
          en: "3. Introspecting Functions and Promises: ReturnType, Parameters, and Awaited",
        },
        paragraphs: {
          ar: [
            "عند استهلاك دوال من مكتبات خارجية أو وحدات داخلية لا تصدّر أنواعها صراحةً، نلجأ إلى `ReturnType<typeof fn>` و`Parameters<typeof fn>` لالتقاط نوع الإرجاع ومجموعة المعلمات (على شكل Tuple). تضمن هذه الطريقة أن تتحدث شيفرتك المستهلكة تلقائيًا بمجرد تعديل توقيع الدالة الأصلية.",
            "ومع الدوال غير المتزامنة (`async`)، يعيد `ReturnType<typeof fetchUser>` النوع `Promise<User>` لا `User`. هنا يأتي دور `Awaited<T>` (الذي أُضيف في TypeScript 4.5) لفك تغليف الوعود المتداخلة بشكل تكراري حتى الوصول إلى النوع النهائي المحلول، مما يحاكي بدقة سلوك العامل `await` في JavaScript.",
          ],
          en: [
            "When integrating functions from third-party packages or internal modules that do not export explicit interfaces, `ReturnType<typeof fn>` and `Parameters<typeof fn>` extract the return type and parameter tuple directly from the implementation. Whenever the source signature changes, downstream types update automatically.",
            "For `async` functions, `ReturnType<typeof fetchUser>` yields `Promise<User>` rather than `User`. `Awaited<T>` (introduced in TypeScript 4.5) recursively unwraps nested promises and thenables to mirror the exact runtime behavior of `await`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `async function fetchEnrollment(studentId: string, courseId: string) {
  return {
    studentId,
    courseId,
    progressPercent: 72,
    completed: false,
  };
}

type FetchArgs = Parameters<typeof fetchEnrollment>;
type RawPromise = ReturnType<typeof fetchEnrollment>;
type EnrollmentData = Awaited<RawPromise>;
type NestedUnwrapped = Awaited<Promise<Promise<string | number>>>;

async function loadSummary(...args: FetchArgs): Promise<string> {
  const data: EnrollmentData = await fetchEnrollment(...args);
  const label: NestedUnwrapped = \`\${data.courseId}: \${data.progressPercent}%\`;
  return label;
}

loadSummary("stu_1", "ts-201").then((msg) => console.log(msg));`,
          explanation: {
            ar: "تستخلص الأنواع معلمات الدالة fetchEnrollment ونوعها المحلول دون كتابة واجهة يدوية مكررة، ويفك Awaited الوعود المتداخلة تلقائيًا.",
            en: "The types derive fetchEnrollment's argument tuple and resolved payload automatically, while Awaited recursively unwraps nested Promise layers.",
          },
          expectedOutput: "ts-201: 72%",
        },
      },
      {
        title: {
          ar: "4. تأليف نماذج DTO الآمنة وتجنب التسريب الأمني",
          en: "4. Composing Safe DTOs and Preventing Accidental Data Exposure",
        },
        paragraphs: {
          ar: [
            "القوة الحقيقية للأنواع المساعدة تظهر عند تأليفها معًا: فمثلًا يمكن تعريف `UpdateUserDTO` كـ `Partial<Pick<User, \"fullName\" | \"locale\" | \"bio\">>`، وتعريف `PublicUserDTO` كـ `Readonly<Pick<User, \"id\" | \"fullName\" | \"role\">>`. هذا النمط يمنع تمرير حقول حساسة مثل `role` أو `passwordHash` في نموذج تحديث الملف الشخصي.",
            "تنبيه معماري مهم: استخدام `Omit<User, \"passwordHash\">` قد يبدو جذابًا لإخفاء كلمة المرور، لكن إذا أضاف زميل لاحقًا حقل `mfaSecret` أو `resetToken` إلى `User`، فسيبقى موجودًا تلقائيًا في النوع المشتق ما لم يُستبعَد صراحةً. لذلك اعتمد `Pick` للواجهات العامة، واقترنه بدالة إسقاط وقت التشغيل (Runtime Projection Function).",
          ],
          en: [
            "Utility types shine when composed: you can express `UpdateUserDTO` as `Partial<Pick<User, \"fullName\" | \"locale\" | \"bio\">>` and `PublicUserDTO` as `Readonly<Pick<User, \"id\" | \"fullName\" | \"role\">>`. This prevents callers from mutating privileged fields like `role` or `passwordHash` through a profile-update endpoint.",
            "From a security perspective, `Omit<User, \"passwordHash\">` acts as a denylist: if another engineer later adds `mfaSecret` or `resetToken` to `User`, it silently flows into the omitted type. Always prefer allowlist-style `Pick` for public APIs and pair it with an explicit runtime projection function.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface UserEntity {
  id: string;
  email: string;
  fullName: string;
  role: "student" | "instructor";
  passwordHash: string;
  mfaSecret?: string;
}

// Allowlist DTO: future sensitive columns are NOT leaked automatically
type PublicUserDTO = Readonly<Pick<UserEntity, "id" | "fullName" | "role">>;
type UpdateProfileDTO = Partial<Pick<UserEntity, "fullName">>;

// Runtime projection: actually strips sensitive fields before serialization
function toPublicUser(user: UserEntity): PublicUserDTO {
  return {
    id: user.id,
    fullName: user.fullName,
    role: user.role,
  };
}

const dbUser: UserEntity = {
  id: "u-42",
  email: "amal@example.edu",
  fullName: "Amal Hassan",
  role: "student",
  passwordHash: "$argon2id$redacted",
  mfaSecret: "SECRET_TOTP",
};

const safePayload = toPublicUser(dbUser);
const patch: UpdateProfileDTO = { fullName: "Amal A. Hassan" };
console.log(Object.keys(safePayload).join(","), patch.fullName);`,
          explanation: {
            ar: "يجمع الحل بين أمان وقت الترجمة عبر Pick وأمان وقت التشغيل عبر دالة toPublicUser التي تنشئ كائنًا جديدًا يحتوي على الحقول المصرّح بها فقط.",
            en: "Combining allowlist Pick with the explicit toPublicUser runtime projection ensures sensitive fields never reach serialized responses.",
          },
          expectedOutput: "id,fullName,role Amal A. Hassan",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: الأنواع المساعدة لا تحذف الحقول الحساسة وقت التشغيل",
            en: "Security Warning: Utility Types Do Not Strip Sensitive Fields at Runtime",
          },
          body: {
            ar: "كتابة `Omit<User, \"passwordHash\">` أو `Partial<User>` لا تعدّل الكائن الفعلي في JavaScript عند إرجاعه من الخادم عبر `JSON.stringify`. لا تعتمد أبدًا على التحويلات النوعية وحدها لإخفاء `passwordHash` أو الرموز السرية؛ استعمل `Pick` كقائمة بيضاء في الأنواع، وانسخ الحقول المسموح بها صراحةً (أو تحقّق منها عبر مخطط runtime مثل Zod) قبل إرسال الاستجابة.",
            en: "Typing a response as `Omit<User, \"passwordHash\">` or `Partial<User>` never removes properties from the live JavaScript object passed to `JSON.stringify`. Never rely on compile-time utility types to hide `passwordHash` or secret tokens; use allowlist `Pick` types together with explicit runtime projection or schema validation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على Partial وReadonly على أنهما عميقان (Deep)",
          en: "Assuming Partial and Readonly Are Recursive (Deep)",
        },
        body: {
          ar: "كلا النوعَين يعمل على المستوى الأول فقط من خصائص الكائن. تعديل `readonlyUser.profile.name = \"X\"` يمر دون خطأ رغم تغليف `User` بـ`Readonly`. ستتعلم في الدرس التالي كيفية بناء `DeepReadonly` و`DeepPartial` باستخدام الأنواع المُعيَّنة.",
          en: "Both utilities transform only the first level of properties. Mutating `readonlyUser.profile.name = \"X\"` compiles cleanly unless you write a recursive mapped type such as `DeepReadonly`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الخلط بين Omit/Pick وExclude/Extract",
          en: "Confusing Omit/Pick with Exclude/Extract",
        },
        body: {
          ar: "استخدم `Pick`/`Omit` مع مفاتيح الكائنات، و`Extract`/`Exclude` مع أعضاء الاتحادات. تمرير مفتاح غير موجود إلى `Omit<User, \"passwrd\">` لا يُطلق خطأ افتراضيًا لأن معلمة المفتاح الثانية في `Omit` نوعها `keyof any` لتسهيل التركيب، ما قد يخفي أخطاء إملائية خطيرة!",
          en: "Use `Pick`/`Omit` for object keys and `Extract`/`Exclude` for union members. Note that TypeScript's built-in `Omit<T, K extends keyof any>` permits typos like `Omit<User, \"passwrd\">` without raising a compile error.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "التمرين 1: تصميم عائلة DTO لكيان مقال تعليمي",
          en: "Exercise 1: Designing a DTO Family for an Article Entity",
        },
        prompt: {
          ar: "انطلاقًا من واجهة `Article` المعطاة، اشتق ثلاثة أنواع باستخدام الأنواع المساعدة المدمجة فقط: `CreateArticleDTO` و`UpdateArticleDTO` و`ArticleSummary`.",
          en: "Starting from the provided `Article` interface, derive three types using only built-in utility types: `CreateArticleDTO`, `UpdateArticleDTO`, and `ArticleSummary`.",
        },
        requirements: {
          ar: [
            "`CreateArticleDTO`: يحتوي على جميع الحقول عدا `id` و`createdAt` و`internalAuditId`.",
            "`UpdateArticleDTO`: يسمح بتعديل `title` أو `body` أو `tags` بشكل اختياري فقط.",
            "`ArticleSummary`: كائن للقراءة فقط يعرض `id` و`title` و`tags` و`createdAt`.",
          ],
          en: [
            "`CreateArticleDTO`: includes every field except `id`, `createdAt`, and `internalAuditId`.",
            "`UpdateArticleDTO`: allows optionally updating only `title`, `body`, or `tags`.",
            "`ArticleSummary`: a readonly projection containing `id`, `title`, `tags`, and `createdAt`.",
          ],
        },
        hint: {
          ar: "ركّب `Omit` لإنشاء النموذج الأول، واستخدم `Partial<Pick<...>>` للثاني، و`Readonly<Pick<...>>` للثالث.",
          en: "Use `Omit` for the creation payload, `Partial<Pick<...>>` for updates, and `Readonly<Pick<...>>` for the summary.",
        },
        solution: {
          language: "typescript",
          code: `interface Article {
  id: string;
  title: string;
  body: string;
  tags: string[];
  createdAt: string;
  internalAuditId: string;
}

type CreateArticleDTO = Omit<Article, "id" | "createdAt" | "internalAuditId">;
type UpdateArticleDTO = Partial<Pick<Article, "title" | "body" | "tags">>;
type ArticleSummary = Readonly<Pick<Article, "id" | "title" | "tags" | "createdAt">>;`,
          explanation: {
            ar: "تحافظ جميع الأنواع الثلاثة على ارتباطها المباشر بالواجهة Article، ويمنع UpdateArticleDTO أي محاولة لتعديل id أو internalAuditId.",
            en: "All three types stay coupled to Article, and UpdateArticleDTO forbids callers from tampering with id or internalAuditId.",
          },
        },
      },
      {
        title: {
          ar: "التمرين 2: استخلاص نوع نتيجة خدمة غير متزامنة وتصفية الحالات",
          en: "Exercise 2: Extracting Async Service Result and Filtering States",
        },
        prompt: {
          ar: "لديك دالة `async function getSession(id: string)` تعيد كائن جلسة أو `null`، واتحاد حالات `JobStatus`. اشتق نوع الجلسة غير القابلة للإلغاء ونوع المعلمات ونوع الحالات النشطة.",
          en: "Given `async function getSession(id: string)` returning a session object or `null`, and a `JobStatus` union, derive the non-null resolved session type, parameter tuple, and active statuses.",
        },
        requirements: {
          ar: [
            "اشتق `SessionArgs` باستخدام `Parameters`.",
            "اشتق `ValidSession` باستخدام `NonNullable` و`Awaited` و`ReturnType`.",
            "اشتق `ActiveStatus` بإزالة `\"completed\"` و`\"failed\"` من `JobStatus`.",
          ],
          en: [
            "Derive `SessionArgs` using `Parameters`.",
            "Derive `ValidSession` using `NonNullable`, `Awaited`, and `ReturnType`.",
            "Derive `ActiveStatus` by removing `\"completed\"` and `\"failed\"` from `JobStatus`.",
          ],
        },
        hint: {
          ar: "اجمع العوامل من الداخل للخارج: `ReturnType` ثم `Awaited` ثم `NonNullable`.",
          en: "Compose from inside out: `ReturnType` -> `Awaited` -> `NonNullable`.",
        },
        solution: {
          language: "typescript",
          code: `async function getSession(sessionId: string) {
  if (!sessionId) return null;
  return { sessionId, userId: "u-1", expiresIn: 3600 };
}

type JobStatus = "queued" | "running" | "retrying" | "completed" | "failed";

type SessionArgs = Parameters<typeof getSession>;
type ValidSession = NonNullable<Awaited<ReturnType<typeof getSession>>>;
type ActiveStatus = Exclude<JobStatus, "completed" | "failed">;`,
          explanation: {
            ar: "تُنتج هذه التركيبة `SessionArgs = [sessionId: string]` و`ValidSession = { sessionId: string; userId: string; expiresIn: number }` و`ActiveStatus = \"queued\" | \"running\" | \"retrying\"`.",
            en: "This yields `SessionArgs = [sessionId: string]`, `ValidSession = { sessionId: string; userId: string; expiresIn: number }`, and `ActiveStatus = \"queued\" | \"running\" | \"retrying\"`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأنواع المساعدة المدمجة تشتق نماذج جديدة من مصدر حقيقة واحد دون تكلفة وقت التشغيل.",
      "اعتمد `Pick` كقائمة بيضاء للواجهات العامة، واقترنه دائمًا بإسقاط فعلي وقت التشغيل لحماية الحقول الحساسة.",
      "فرّق بين عمل `Pick`/`Omit` على مفاتيح الكائنات وعمل `Extract`/`Exclude` على أعضاء الاتحادات.",
      "تذكّر أن `Partial` و`Required` و`Readonly` سطحية (Shallow) وتؤثر في المستوى الأول فقط.",
      "يحل `Awaited<ReturnType<typeof fn>>` محل التعريف اليدوي المتكرر لنتائج الدوال غير المتزامنة.",
    ],
    takeawaysEn: [
      "Built-in utility types derive new models from a single source of truth with zero runtime cost.",
      "Prefer allowlist `Pick` for public APIs and pair it with explicit runtime projection for sensitive data.",
      "Keep `Pick`/`Omit` (object keys) distinct from `Extract`/`Exclude` (union members).",
      "Remember that `Partial`, `Required`, and `Readonly` are shallow by default.",
      "Use `Awaited<ReturnType<typeof fn>>` to keep async consumer types synchronized with implementations.",
    ],
    glossary: [
      {
        term: "DTO (Data Transfer Object)",
        definition: {
          ar: "كائن مخصص لنقل بيانات محددة بين طبقات النظام أو عبر واجهة برمجة التطبيقات دون كشف الكيان الداخلي كاملًا.",
          en: "A focused data shape transferred across application boundaries or APIs without exposing the entire internal entity.",
        },
      },
      {
        term: "Shallow Transformation",
        definition: {
          ar: "تحويل نوعي يؤثر في خصائص المستوى الأول فقط ويترك الكائنات المتداخلة على حالها.",
          en: "A type transformation affecting only top-level properties while leaving nested objects untouched.",
        },
      },
      {
        term: "Allowlist vs. Denylist",
        definition: {
          ar: "القائمة البيضاء (`Pick`) تسمح فقط بما يُذكر صراحةً، بينما السوداء (`Omit`) تحظر ما يُذكر فقط وقد تسرّب حقولًا جديدة.",
          en: "An allowlist (`Pick`) permits only explicitly named keys, while a denylist (`Omit`) blocks only named keys and may leak newly added fields.",
        },
      },
      {
        term: "Type Erasure",
        definition: {
          ar: "إزالة جميع تعريفات الأنواع بالكامل عند ترجمة TypeScript إلى JavaScript بحيث لا يبقى لها أثر وقت التشغيل.",
          en: "The complete removal of TypeScript type annotations during compilation, leaving zero runtime type enforcement.",
        },
      },
      {
        term: "Thenable",
        definition: {
          ar: "أي كائن يمتلك دالة `then` متوافقة مع الوعود، ويفك `Awaited<T>` تغليفه تلقائيًا كما يفعل `await`.",
          en: "Any object exposing a Promise-compatible `then` method, recursively unwrapped by `Awaited<T>` just like runtime `await`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: "student" | "instructor" | "admin";
  passwordHash: string;
}

type PublicProfile = Readonly<Pick<UserAccount, "id" | "name" | "role">>;
type ProfilePatch = Partial<Pick<UserAccount, "name" | "email">>;
type NonAdminRole = Exclude<UserAccount["role"], "admin">;

async function loadAccount(id: string): Promise<UserAccount | null> {
  return {
    id,
    name: "Tariq",
    email: "tariq@example.edu",
    role: "student",
    passwordHash: "$redacted",
  };
}

type LoadedAccount = NonNullable<Awaited<ReturnType<typeof loadAccount>>>;

function toPublic(account: LoadedAccount): PublicProfile {
  return { id: account.id, name: account.name, role: account.role };
}

loadAccount("u-10").then((acc) => {
  if (!acc) return;
  const dto = toPublic(acc);
  const patch: ProfilePatch = { name: "Tariq Ali" };
  const role: NonAdminRole = "student";
  console.log(dto.name, patch.name, role);
});`,
    quiz: [
      {
        questionAr:
          "لماذا يُفضَّل `Pick<User, \"id\" | \"name\">` على `Omit<User, \"passwordHash\">` عند بناء استجابة API عامة؟",
        questionEn:
          "Why is `Pick<User, \"id\" | \"name\">` generally preferred over `Omit<User, \"passwordHash\">` for public API responses?",
        optionsAr: [
          "لأن `Pick` يحذف الحقول فعليًا وقت التشغيل تلقائيًا.",
          "لأن `Pick` يعمل كقائمة بيضاء فلا تتسرب الحقول الحساسة الجديدة تلقائيًا.",
          "لأن `Omit` لا يدعم واجهات TypeScript.",
          "لأن `Pick` أسرع بكثير أثناء تنفيذ JavaScript في المتصفح.",
        ],
        optionsEn: [
          "Because `Pick` strips fields automatically at runtime.",
          "Because `Pick` acts as an allowlist so newly added sensitive fields do not leak automatically.",
          "Because `Omit` does not work on TypeScript interfaces.",
          "Because `Pick` executes faster in the browser at runtime.",
        ],
        answer: 1,
        explanationAr:
          "كلاهما يُمحى وقت التشغيل، لكن `Pick` يضمن أن أي حقل حساس جديد يُضاف إلى `User` لن يُدرج ضمن الاستجابة العامة دون تعديل صريح.",
        explanationEn:
          "Both are erased at runtime, yet `Pick` guarantees that any newly added sensitive property on `User` will not enter the public DTO implicitly.",
      },
      {
        questionAr:
          "ما النوع الناتج عن `Awaited<ReturnType<typeof fn>>` إذا كانت `fn` دالة `async` تعيد `Promise<string>`؟",
        questionEn:
          "What type does `Awaited<ReturnType<typeof fn>>` evaluate to if `fn` is an `async` function returning `Promise<string>`?",
        optionsAr: [
          "`Promise<Promise<string>>`",
          "`Promise<string>`",
          "`string`",
          "`unknown`",
        ],
        optionsEn: [
          "`Promise<Promise<string>>`",
          "`Promise<string>`",
          "`string`",
          "`unknown`",
        ],
        answer: 2,
        explanationAr:
          "يعيد `ReturnType` النوع `Promise<string>`، ثم يفك `Awaited` تغليف الوعد ليصل إلى `string`.",
        explanationEn:
          "`ReturnType` yields `Promise<string>`, and `Awaited` unwraps the promise to `string`.",
      },
      {
        questionAr:
          "أي نوع مساعد يُستخدم لإزالة عضو معين من اتحاد نصوص مثل `\"a\" | \"b\" | \"c\"`؟",
        questionEn:
          "Which utility type removes a specific member from a string union like `\"a\" | \"b\" | \"c\"`?",
        optionsAr: ["`Omit`", "`Pick`", "`Exclude`", "`Partial`"],
        optionsEn: ["`Omit`", "`Pick`", "`Exclude`", "`Partial`"],
        answer: 2,
        explanationAr:
          "`Exclude<Union, Excluded>` يعمل على أعضاء الاتحادات، بينما `Omit` يعمل على مفاتيح الكائنات.",
        explanationEn:
          "`Exclude<Union, Excluded>` filters union members, whereas `Omit` operates on object property keys.",
      },
      {
        questionAr: "ما تأثير `Readonly<Config>` إذا احتوى `Config` على خاصية `db: { host: string }`؟",
        questionEn:
          "What is the effect of `Readonly<Config>` when `Config` has a nested property `db: { host: string }`?",
        optionsAr: [
          "يمنع إعادة إسناد `config.db` لكنه يترك `config.db.host` قابلًا للتعديل.",
          "يجمّد الكائن وجميع الكائنات الداخلية وقت التشغيل عبر `Object.freeze`.",
          "يمنع تعديل `config.db.host` وقت الترجمة فقط.",
          "يحذف الخاصية `db` من النوع الناتج.",
        ],
        optionsEn: [
          "It prevents reassigning `config.db` while leaving `config.db.host` mutable.",
          "It deeply freezes all nested objects at runtime via `Object.freeze`.",
          "It forbids mutating `config.db.host` at compile time only.",
          "It removes the `db` property from the resulting type.",
        ],
        answer: 0,
        explanationAr:
          "`Readonly<T>` تحويل سطحي (Shallow) يطبّق المعدِّل على المستوى الأول فقط ولا يمنع تعديل خصائص الكائنات المتداخلة.",
        explanationEn:
          "`Readonly<T>` is shallow and applies `readonly` only to top-level properties, leaving nested properties mutable.",
      },
    ],
  },
  {
    slug: "typescript-mapped-types",
    titleAr: "الأنواع المُعيَّنة والمحوِّلات",
    titleEn: "Mapped Types and Key Remapping",
    summaryAr:
      "فهم آلية عمل الأنواع المُعيَّنة `[K in keyof T]` والتحكم في معدّلات `+readonly`/`-readonly` و`+?`/`-?` وإعادة تعيين المفاتيح عبر `as` وتصفيتها باستخدام `never` لبناء محوّلات Getters وValidators.",
    summaryEn:
      "Understand mapped types `[K in keyof T]`, modifier flags `+readonly`/`-readonly` and `+?`/`-?`, key remapping with `as`, key filtering via `never`, and building typed getter and validator transforms.",
    duration: "90 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html",
    prerequisitesAr: [
      "إتقان الأنواع المساعدة المدمجة من الدرس السابق (`Partial`, `Readonly`, `Record`).",
      "فهم أنواع الفهرسة `T[K]` وعامل `keyof T`.",
      "معرفة أساسية بأنواع القوالب النصية البسيطة `get${string}` (سيُتوسَّع فيها لاحقًا).",
    ],
    prerequisitesEn: [
      "Familiarity with the built-in utility types covered in the previous lesson.",
      "Understanding of indexed access types `T[K]` and the `keyof T` operator.",
      "Basic awareness of string literal unions and `Capitalize`.",
    ],
    objectivesAr: [
      "كتابة أنواع مُعيَّنة مخصصة باستخدام الصيغة `{ [K in keyof T]: ... }`.",
      "إضافة أو إزالة معدِّلات `readonly` و`?` صراحةً باستخدام `+` و`-`.",
      "إعادة تسمية المفاتيح وتصفيتها باستخدام جملة `as` ونوع `never`.",
      "بناء محوّلات عملية مثل `DeepReadonly` وكائنات التحقق (`Validators`) ودوال القراءة (`Getters`).",
    ],
    objectivesEn: [
      "Author custom mapped types using `{ [K in keyof T]: ... }`.",
      "Explicitly add or strip `readonly` and `?` modifiers using `+` and `-`.",
      "Rename and filter keys dynamically via `as` key remapping and `never`.",
      "Build practical type transforms including `DeepReadonly`, `Validators`, and `Getters`.",
    ],
    explanationAr: [
      "تُشكّل الأنواع المُعيَّنة (Mapped Types) المحرك الداخلي الذي تُبنى عليه معظم الأنواع المساعدة في TypeScript؛ فإذا نظرت إلى تعريف `Partial<T>` في المكتبة القياسية، ستجده سطرًا واحدًا هو `{ [P in keyof T]?: T[P] }`. تعتمد الفكرة على التكرار البرمجي فوق اتحاد مفاتيح لإنشاء نوع كائن جديد بقواعد تحويل موحدة.",
      "من أهم مزايا الأنواع المُعيَّنة قدرتها على الحفاظ على المعدِّلات الموجودة أصلًا (Homomorphic Mapped Types) أو تعديلها بدقة باستخدام البادئتين `+` (إضافة) و`-` (إزالة). فمثلًا يمكن بناء نوع `Mutable<T>` يزيل قيد `readonly` عن كل خاصية باستخدام `-readonly`، أو نوع `Concrete<T>` يزيل الاختيارية باستخدام `-?`.",
      "أضافت TypeScript 4.1 ميزة إعادة تعيين المفاتيح (Key Remapping) عبر الكلمة المفتاحية `as` داخل قوسَي النوع المُعيَّن. تفتح هذه القدرة بابًا واسعًا لتحويل أسماء الخصائص تلقائيًا—مثل تحويل `name` إلى `getName`—أو حذف خصائص معينة تمامًا عندما تقيَّم عبارة `as` إلى النوع `never`.",
      "يُعد استخدام الأنواع المُعيَّنة بشكل مدروس أداة ممتازة لتوليد عقود نماذج الإدخال (Form State) وقواعد التحقق (Field Validators) وواجهات المستودعات (Repositories) تلقائيًا من نموذج البيانات الأساسي، لكن الإفراط في التداخل والتعقيد يضر بقابلية القراءة ويزيد زمن فحص الأنواع.",
    ],
    explanationEn: [
      "Mapped types are the engine powering most built-in TypeScript utility types. Inside the standard library, `Partial<T>` is literally `{ [P in keyof T]?: T[P] }`. Conceptually, a mapped type iterates over a union of property keys and emits a transformed object type with uniform rules.",
      "A key strength of homomorphic mapped types (`[K in keyof T]`) is that they preserve existing property modifiers while letting you explicitly add (`+`) or remove (`-`) `readonly` and `?`. Thus, a `Mutable<T>` helper strips immutability via `-readonly`, and `Concrete<T>` removes optionality via `-?`.",
      "TypeScript 4.1 introduced key remapping via the `as` clause inside mapped types. This unlocks automated key renaming—for instance turning `name` into `getName`—and conditional key filtering whenever the `as` expression evaluates to `never`.",
      "Used thoughtfully, mapped types eliminate boilerplate for form state wrappers, field validators, and typed event maps derived directly from domain models. Overly nested mappings, however, can hurt readability and slow down editor diagnostics.",
    ],
    sections: [
      {
        title: {
          ar: "1. البنية الأساسية للأنواع المُعيَّنة والأنواع المتماثلة (Homomorphic)",
          en: "1. Basic Syntax and Homomorphic Mapped Types",
        },
        paragraphs: {
          ar: [
            "الصيغة العامة للنوع المُعيَّن هي `{ [K in Keys]: ValueType }` حيث يجب أن يكون `Keys` نوعًا قابلًا للإسناد إلى `string | number | symbol`. وعندما نكتب `K in keyof T` فإن النوع يصبح متماثلًا (Homomorphic)، ما يعني أن TypeScript تنسخ صفات `readonly` و`?` والتعليقات التوثيقية JSDoc من الخصائص الأصلية تلقائيًا.",
            "يسمح ذلك بتحويل كل قيمة إلى بنية غنية؛ مثل تغليف كل حقل في نموذج بيانات بكائن حالة يتضمن `value` و`touched` و`error`، فيبقى كل نوع متسقًا تمامًا مع نوع الحقل الأصلي في النموذج.",
          ],
          en: [
            "The general syntax of a mapped type is `{ [K in Keys]: ValueType }`, where `Keys` must be assignable to `string | number | symbol`. When written as `K in keyof T`, the mapping is homomorphic: TypeScript automatically preserves existing `readonly`, `?`, and JSDoc metadata from `T`.",
            "This lets you wrap every field consistently—for example converting a plain model into a form-state object where each field tracks `value`, `touched`, and an optional `error` message.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type FieldState<T> = {
  value: T;
  touched: boolean;
  error?: string;
};

type FormState<T> = {
  [K in keyof T]: FieldState<T[K]>;
};

interface LoginInput {
  email: string;
  rememberMe: boolean;
}

const loginForm: FormState<LoginInput> = {
  email: { value: "sara@example.edu", touched: true },
  rememberMe: { value: false, touched: false },
};

console.log(loginForm.email.value, loginForm.rememberMe.touched);`,
          explanation: {
            ar: "تُحفظ أنواع الحقول الفردية (`string` و`boolean`) داخل FieldState تلقائيًا بفضل التعبير `T[K]`.",
            en: "Each field's original value type (`string` and `boolean`) is preserved inside FieldState via indexed access `T[K]`.",
          },
          expectedOutput: "sara@example.edu false",
        },
      },
      {
        title: {
          ar: "2. التحكم في المعدِّلات: +readonly و-readonly و+? و-?",
          en: "2. Modifier Flags: +readonly, -readonly, +?, and -?",
        },
        paragraphs: {
          ar: [
            "تتيح TypeScript إضافة معدِّلات الخصائص أو إزالتها صراحةً باستخدام `+` و`-`. إذا لم تكتب إشارة قبل `readonly` أو `?`، فالمفترض افتراضيًا هو الإضافة (`+`). أما استخدام `-` فهو الطريقة الوحيدة لإلغاء `readonly` أو تحويل خاصية اختيارية إلى إلزامية داخل نوع مُعيَّن.",
            "لاحظ الفرق الجوهري بين `-?` و`NonNullable`: إزالة الاختيارية بـ`-?` تجبر المستخدم على تمرير الخاصية (فلا يجوز حذف المفتاح من الكائن)، لكنها تظل تسمح بـ`undefined` إذا كانت قيمة الخاصية نفسها `string | undefined`.",
          ],
          en: [
            "TypeScript supports explicitly adding (`+`) or stripping (`-`) property modifiers in mapped types. Omitting the sign defaults to `+`, whereas `-` is required to remove `readonly` or make optional properties mandatory.",
            "Keep the distinction between `-?` and `NonNullable` clear: `-?` forbids omitting the property key, but if the value type explicitly includes `| undefined`, callers can still pass `undefined` unless you also narrow the value type.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type Mutable<T> = {
  -readonly [K in keyof T]: T[K];
};

type StrictRequired<T> = {
  [K in keyof T]-?: NonNullable<T[K]>;
};

interface DraftConfig {
  readonly endpoint: string;
  timeoutMs?: number;
  retries?: number | undefined;
}

const editable: Mutable<DraftConfig> = { endpoint: "https://api.example.edu" };
editable.endpoint = "https://v2.example.edu";

const production: StrictRequired<DraftConfig> = {
  endpoint: editable.endpoint,
  timeoutMs: 5000,
  retries: 3,
};

console.log(production.endpoint, production.timeoutMs, production.retries);`,
          explanation: {
            ar: "أزال Mutable قيد readonly فسمح بإعادة تعيين endpoint، بينما ضمن StrictRequired حضور جميع المفاتيح وعدم كون أي منها undefined أو null.",
            en: "Mutable removes readonly so endpoint can be updated, and StrictRequired enforces both key presence and non-nullish values.",
          },
          expectedOutput: "https://v2.example.edu 5000 3",
        },
        table: {
          title: {
            ar: "مرجع معدِّلات الأنواع المُعيَّنة",
            en: "Mapped Type Modifier Reference",
          },
          headers: {
            ar: ["الصيغة", "الأثر على الخصائص", "مثال عملي"],
            en: ["Syntax", "Effect on Properties", "Common Use Case"],
          },
          rows: [
            {
              cellsAr: [
                "`+readonly [K in keyof T]`",
                "يفرض للقراءة فقط على كل خاصية",
                "نسخة غير قابلة للتعديل (`Readonly<T>`)",
              ],
              cellsEn: [
                "`+readonly [K in keyof T]`",
                "Adds readonly to every property",
                "Immutable view (`Readonly<T>`)",
              ],
            },
            {
              cellsAr: [
                "`-readonly [K in keyof T]`",
                "يزيل قيد للقراءة فقط",
                "كائن قابل للتحديث أثناء التهيئة (`Mutable<T>`)",
              ],
              cellsEn: [
                "`-readonly [K in keyof T]`",
                "Removes readonly from every property",
                "Builder or test fixture (`Mutable<T>`)",
              ],
            },
            {
              cellsAr: [
                "`[K in keyof T]+?`",
                "يجعل كل خاصية اختيارية",
                "نموذج تحديث جزئي (`Partial<T>`)",
              ],
              cellsEn: [
                "`[K in keyof T]+?`",
                "Marks every property optional",
                "Patch payload (`Partial<T>`)",
              ],
            },
            {
              cellsAr: [
                "`[K in keyof T]-?`",
                "يزيل علامة الاختيارية `?`",
                "ضمان تمرير جميع الإعدادات (`Required<T>`)",
              ],
              cellsEn: [
                "`[K in keyof T]-?`",
                "Removes optionality `?`",
                "Finalized config (`Required<T>`)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "3. إعادة تعيين المفاتيح بـ as وتصفيتها باستخدام never",
          en: "3. Key Remapping with `as` and Key Filtering via `never`",
        },
        paragraphs: {
          ar: [
            "يمكن استخدام عبارة `as NewKey` بعد `in keyof T` لتحويل اسم المفتاح نفسه مع الاحتفاظ بنوع القيمة الأصلي `T[K]`. يفيد ذلك في توليد واجهات `Getters` تلقائيًا مثل تحويل `{ name: string; age: number }` إلى `{ getName: () => string; getAge: () => number }`.",
            "وعندما يُقيَّم تعبير `as` إلى النوع `never`، فإن TypeScript تستبعد ذلك المفتاح تمامًا من النوع الناتج. بهذه الطريقة يمكنك تصفية الكائن لا حسب اسم المفتاح فحسب، بل حسب **نوع قيمته** أيضًا (مثل استخراج الخصائص التي قيمتها `string` فقط لبناء دوال البحث النصي).",
          ],
          en: [
            "Appending `as NewKey` after `in keyof T` remaps each property key while still letting the value reference `T[K]`. This enables automated getter interfaces such as transforming `{ name: string; age: number }` into `{ getName: () => string; getAge: () => number }`.",
            "Whenever the `as` clause evaluates to `never`, TypeScript drops that property completely from the output type. That allows filtering objects not just by key name, but by **value type**—for example selecting only string-valued fields for full-text search.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};

type OnlyType<T, Target> = {
  [K in keyof T as T[K] extends Target ? K : never]: T[K];
};

interface Student {
  id: number;
  name: string;
  email: string;
  gpa: number;
}

type StudentGetters = Getters<Student>;
type StudentTextFields = OnlyType<Student, string>;

const getters: StudentGetters = {
  getId: () => 101,
  getName: () => "Lina",
  getEmail: () => "lina@example.edu",
  getGpa: () => 3.9,
};

const searchable: StudentTextFields = {
  name: "Lina",
  email: "lina@example.edu",
};

console.log(getters.getName(), searchable.email);`,
          explanation: {
            ar: "تولّد `Getters` أسماء دوال تبدأ بـ`get` مع تكبير أول حرف، وتستبعد `OnlyType` الحقول الرقمية تلقائيًا بتحويل مفاتيحها إلى `never`.",
            en: "`Getters` synthesizes capitalized accessor names, while `OnlyType` drops numeric properties by remapping them to `never`.",
          },
          expectedOutput: "Lina lina@example.edu",
        },
      },
      {
        title: {
          ar: "4. محوّلات التحقق (Validators) وDeepReadonly",
          en: "4. Practical Validator Transforms and DeepReadonly",
        },
        paragraphs: {
          ar: [
            "يمكن دمج الأنواع المُعيَّنة مع العودية (Recursion) لبناء `DeepReadonly<T>` الذي يحمي الكائنات المتداخلة وقت الترجمة. وفي المقابل، يجب استثناء الدوال والمصفوفات المدمجة أو التعامل معها بحذر حتى لا تُفسد TypeScript توقيعها الداخلي.",
            "ومن الأنماط الصناعية الشائعة أيضًا بناء `Validators<T>` بحيث يضمن المترجم أن كل خاصية في نموذج الإدخال تملك دالة تحقق تستقبل القيمة من النوع المطابق تمامًا وتعيد `string | null` (رسالة خطأ أو نجاح).",
          ],
          en: [
            "Combining mapped types with recursion yields `DeepReadonly<T>` to protect nested configuration objects at compile time. Always exclude function values from recursive mapping so their call signatures remain intact.",
            "Another widely used pattern is `Validators<T>`, which ensures every field on a form model owns a validator accepting that exact field's type and returning `string | null` (error message or valid).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type ValidatorFn<V> = (value: V) => string | null;

type Validators<T> = {
  [K in keyof T]: ValidatorFn<T[K]>;
};

type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

interface CourseInput {
  title: string;
  credits: number;
  meta: { department: string };
}

const courseValidators: Validators<CourseInput> = {
  title: (v) => (v.trim().length >= 3 ? null : "Title too short"),
  credits: (v) => (v >= 1 && v <= 6 ? null : "Credits must be 1..6"),
  meta: (v) => (v.department ? null : "Department required"),
};

const frozen: DeepReadonly<CourseInput> = {
  title: "Algorithms",
  credits: 4,
  meta: { department: "CS" },
};

console.log(
  courseValidators.title(frozen.title),
  courseValidators.credits(0),
  frozen.meta.department
);`,
          explanation: {
            ar: "يفرض `Validators<CourseInput>` دالة تحقق متطابقة النوع لكل حقل، بينما يمنع `DeepReadonly` تعديل `frozen.meta.department` وقت الترجمة.",
            en: "`Validators<CourseInput>` enforces a type-matched validator per field, while `DeepReadonly` guards `frozen.meta.department` against reassignment at compile time.",
          },
          expectedOutput: "null Credits must be 1..6 CS",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان التحقق: Validator<T> عقد تطويري وليس حاجز حماية نهائي",
            en: "Validation Security: `Validators<T>` Is a Contract, Not a Runtime Guard",
          },
          body: {
            ar: "لا يُنفّذ النوع `Validators<T>` تلقائيًا عند وصول طلب HTTP؛ إنه يفرض فقط أن المطور كتب دالة تحقق لكل حقل. يجب استدعاء دوال التحقق فعليًا على الخادم لكل مدخل غير موثوق، وعدم تمرير كائنات `req.body` مباشرةً إلى قاعدة البيانات اعتمادًا على TypeScript وحدها.",
            en: "`Validators<T>` does not execute automatically when an HTTP request arrives; it only forces developers to supply a validator function per field. Always invoke validation on the server for untrusted input and never persist raw `req.body` objects based solely on TypeScript types.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تطبيق النوع المُعيَّن بشكل عودي على الدوال أو كائنات Date",
          en: "Recursively Mapping Functions or Built-in Objects like Date",
        },
        body: {
          ar: "إذا طبّقت `{ readonly [K in keyof T]: DeepReadonly<T[K]> }` دون استبعاد الدوال أو `Date` أو `RegExp`، فستفقد تلك القيم تواقيعها الاستدعائية أو أساليبها القياسية. تحقّق دائمًا من الحالة الأساسية قبل التكرار.",
          en: "Applying `{ readonly [K in keyof T]: DeepReadonly<T[K]> }` without guarding functions, `Date`, or `RegExp` strips call signatures or breaks built-in methods. Always handle non-plain objects in the base case.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان تقييد `K` إلى `string & K` داخل القوالب النصية",
          en: "Forgetting `string & K` Inside Template Literal Key Remapping",
        },
        body: {
          ar: "في TypeScript قد يكون `keyof T` متضمنًا للنوع `symbol`، ولذلك يرفض المترجم كتابة `` `get${Capitalize<K>}` `` مباشرةً. استخدم `string & K` لاستبعاد المفاتيح الرمزية بأمان.",
          en: "Because `keyof T` can include `symbol` keys, TypeScript rejects `` `get${Capitalize<K>}` `` directly. Intersect with `string & K` to narrow to string keys safely.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "التمرين 1: بناء محوّل Setter لكل خاصية غير للقراءة فقط",
          en: "Exercise 1: Building a Setter Transform for Every Property",
        },
        prompt: {
          ar: "اكتب نوعًا عامًا `Setters<T>` يحوّل كل خاصية `foo: V` في الكائن إلى دالة `setFoo: (value: V) => void` باستخدام إعادة تعيين المفاتيح `as`.",
          en: "Write a generic type `Setters<T>` that transforms every property `foo: V` into `setFoo: (value: V) => void` using `as` key remapping.",
        },
        requirements: {
          ar: [
            "يجب التعامل مع مفاتيح `symbol` بأمان عبر `string & K`.",
            "يجب أن يستقبل كل `setter` قيمة من النوع الدقيق `T[K]` ويعيد `void`.",
          ],
          en: [
            "Handle `symbol` keys safely with `string & K`.",
            "Each setter must accept `T[K]` and return `void`.",
          ],
        },
        hint: {
          ar: "استعمل `` `set${Capitalize<string & K>}` `` داخل جملة `as`.",
          en: "Use `` `set${Capitalize<string & K>}` `` inside the `as` clause.",
        },
        solution: {
          language: "typescript",
          code: `type Setters<T> = {
  [K in keyof T as \`set\${Capitalize<string & K>}\`]: (value: T[K]) => void;
};

interface Profile {
  displayName: string;
  age: number;
}

const setters: Setters<Profile> = {
  setDisplayName: (value) => console.log("name:", value),
  setAge: (value) => console.log("age:", value),
};`,
          explanation: {
            ar: "يحوّل `Setters<Profile>` الكائن إلى `{ setDisplayName: (value: string) => void; setAge: (value: number) => void }` بدقة كاملة.",
            en: "`Setters<Profile>` maps cleanly to `{ setDisplayName: (value: string) => void; setAge: (value: number) => void }`.",
          },
        },
      },
      {
        title: {
          ar: "التمرين 2: استبعاد الحقول التي تبدأ بشرطة سفلية (`_`)",
          en: "Exercise 2: Filtering Out Internal Underscore-Prefixed Keys",
        },
        prompt: {
          ar: "اكتب نوعًا عامًا `PublicFields<T>` يزيل أي مفتاح يبدأ بـ`_` باستخدام `as` و`never`.",
          en: "Write a generic type `PublicFields<T>` that removes any key starting with `_` using `as` remapping and `never`.",
        },
        requirements: {
          ar: [
            "استخدم نوع قالب نصي مثل `` `_${string}` `` في الشرط.",
            "أبقِ على جميع الخصائص الأخرى بأنواعها الأصلية.",
          ],
          en: [
            "Use a template literal pattern `` `_${string}` `` in the conditional check.",
            "Preserve all remaining properties with their original value types.",
          ],
        },
        hint: {
          ar: "اكتب `K extends `_${string}` ? never : K` بعد كلمة `as`.",
          en: "Write `K extends `_${string}` ? never : K` after `as`.",
        },
        solution: {
          language: "typescript",
          code: `type PublicFields<T> = {
  [K in keyof T as K extends \`_\${string}\` ? never : K]: T[K];
};

interface InternalDoc {
  id: string;
  title: string;
  _rev: string;
  _deleted: boolean;
}

type SafeDoc = PublicFields<InternalDoc>;
// Result: { id: string; title: string }`,
          explanation: {
            ar: "أي مفتاح يطابق النمط `_${string}` يُعيَّن إلى `never` فيُستبعَد تلقائيًا من النوع الناتج (مع تذكّر ضرورة الحذف الفعلي وقت التشغيل).",
            en: "Any key matching `_${string}` remaps to `never` and is dropped from the resulting type (remember to strip it at runtime as well).",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأنواع المُعيَّنة `{ [K in keyof T]: ... }` هي الأساس الذي تُبنى عليه معظم الأنواع المساعدة في TypeScript.",
      "استخدم `+`/`-` مع `readonly` و`?` لتعديل قيود الخصائص بدقة داخل التحويلات.",
      "تسمح جملة `as` بإعادة تسمية المفاتيح ديناميكيًا، بينما يؤدي إرجاع `never` إلى حذف المفتاح.",
      "احرص على تضييق المفاتيح بـ`string & K` عند استخدامها مع القوالب النصية.",
      "لا تطبّق العودية العميقة دون استثناء الدوال والكائنات القياسية مثل `Date`.",
    ],
    takeawaysEn: [
      "Mapped types `{ [K in keyof T]: ... }` power most built-in utility types in TypeScript.",
      "Use `+`/`-` modifiers with `readonly` and `?` for exact property-constraint control.",
      "Key remapping with `as` renames keys dynamically, and mapping to `never` filters them out.",
      "Narrow with `string & K` before passing keys to string template helpers like `Capitalize`.",
      "Always guard recursive mappings against functions and built-in objects like `Date`.",
    ],
    glossary: [
      {
        term: "Homomorphic Mapped Type",
        definition: {
          ar: "نوع مُعيَّن يكرر فوق `keyof T` فيحفظ تلقائيًا معدِّلات `readonly` و`?` الأصلية للخصائص.",
          en: "A mapped type iterating over `keyof T` that automatically preserves the original `readonly` and `?` modifiers.",
        },
      },
      {
        term: "Key Remapping (`as`)",
        definition: {
          ar: "آلية لتحويل اسم كل مفتاح أثناء بناء النوع المُعيَّن أو استبعاده عبر `never`.",
          en: "A mapped-type clause that transforms each property key name or drops it when evaluating to `never`.",
        },
      },
      {
        term: "Indexed Access Type (`T[K]`)",
        definition: {
          ar: "تعبير نوعي يستخرج نوع القيمة المقابلة للمفتاح `K` داخل الكائن `T`.",
          en: "A type-level lookup that retrieves the value type of property `K` on type `T`.",
        },
      },
      {
        term: "Modifier Flag (`+` / `-`)",
        definition: {
          ar: "بادئة تحدد إضافة أو إزالة `readonly` أو `?` صراحةً داخل الأنواع المُعيَّنة.",
          en: "A prefix explicitly adding (`+`) or removing (`-`) `readonly` or `?` modifiers in mapped types.",
        },
      },
      {
        term: "Validator Map",
        definition: {
          ar: "نوع مُعيَّن يربط كل حقل في نموذج بيانات بدالة تحقق متطابقة النوع.",
          en: "A mapped type associating every property of a model with a type-matched validation function.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<string & K>}\`]: () => T[K];
};
type StringFields<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};

interface Course {
  readonly code: string;
  title: string;
  credits: number;
}

const draft: Mutable<Course> = { code: "CS101", title: "Intro", credits: 3 };
draft.code = "CS102";

const api: Getters<Course> = {
  getCode: () => draft.code,
  getTitle: () => draft.title,
  getCredits: () => draft.credits,
};

const texts: StringFields<Course> = { code: draft.code, title: draft.title };
console.log(api.getCode(), api.getCredits(), texts.title);`,
    quiz: [
      {
        questionAr: "ماذا يحدث عندما يُقيَّم تعبير `as` داخل نوع مُعيَّن إلى `never`؟",
        questionEn: "What happens when a mapped type's `as` clause evaluates to `never`?",
        optionsAr: [
          "يتحول نوع قيمة الخاصية إلى `never` وتبقى الخاصية موجودة.",
          "يُطلق مترجم TypeScript خطأ ترجمة فوري.",
          "يُحذف المفتاح تمامًا من النوع الكائني الناتج.",
          "يُعاد تسمية المفتاح إلى السلسلة `\"never\"`.",
        ],
        optionsEn: [
          "The property value becomes `never` while the key remains.",
          "TypeScript emits an immediate compile error.",
          "The property key is filtered out and omitted from the resulting type.",
          "The key is renamed to the literal string `\"never\"`.",
        ],
        answer: 2,
        explanationAr:
          "في إعادة تعيين المفاتيح، يعمل `never` كمرشّح لحذف المفتاح من الكائن الناتج.",
        explanationEn:
          "In key remapping, returning `never` filters the key out of the resulting object type.",
      },
      {
        questionAr: "أي صيغة تزيل قيد القراءة فقط (`readonly`) عن جميع خصائص النوع `T`؟",
        questionEn: "Which syntax strips the `readonly` modifier from all properties of `T`?",
        optionsAr: [
          "`{ !readonly [K in keyof T]: T[K] }`",
          "`{ -readonly [K in keyof T]: T[K] }`",
          "`{ mutable [K in keyof T]: T[K] }`",
          "`{ [K in keyof T]-readonly: T[K] }`",
        ],
        optionsEn: [
          "`{ !readonly [K in keyof T]: T[K] }`",
          "`{ -readonly [K in keyof T]: T[K] }`",
          "`{ mutable [K in keyof T]: T[K] }`",
          "`{ [K in keyof T]-readonly: T[K] }`",
        ],
        answer: 1,
        explanationAr:
          "توضع البادئة `-readonly` قبل قوس المفتاح لإزالة قيد القراءة فقط في الأنواع المُعيَّنة.",
        explanationEn:
          "`-readonly` placed before `[K in keyof T]` removes the `readonly` modifier.",
      },
      {
        questionAr: "لماذا نكتب `string & K` داخل `Capitalize<string & K>` في الأنواع المُعيَّنة؟",
        questionEn: "Why do we write `string & K` inside `Capitalize<string & K>` in mapped types?",
        optionsAr: [
          "لأن `keyof T` قد يحتوي على مفاتيح `symbol` أو `number` لا يقبلها `Capitalize`.",
          "لتحويل القيمة إلى نص وقت التشغيل.",
          "لمنع ظهور أخطاء `strictNullChecks`.",
          "لجعل المفتاح اختياريًا.",
        ],
        optionsEn: [
          "Because `keyof T` may include `symbol` or `number` keys that `Capitalize` does not accept.",
          "To convert property values to strings at runtime.",
          "To bypass `strictNullChecks`.",
          "To make the remapped key optional.",
        ],
        answer: 0,
        explanationAr:
          "يشترط `Capitalize<S>` أن يكون `S extends string`؛ لذا يضيق `string & K` نوع المفتاح بأمان.",
        explanationEn:
          "`Capitalize<S>` requires `S extends string`, so `string & K` narrows away non-string keys.",
      },
      {
        questionAr:
          "ماذا يفعل `[K in keyof T]-?: T[K]` لخاصية معرّفة بـ`name?: string | undefined`؟",
        questionEn:
          "What does `[K in keyof T]-?: T[K]` produce for a property declared as `name?: string | undefined`?",
        optionsAr: [
          "تصبح `name: string` تلقائيًا.",
          "تصبح `name: string | undefined` (المفتاح إلزامي لكن القيمة ما زالت تقبل `undefined`).",
          "تحذف الخاصية `name`.",
          "لا تتغير أبدًا.",
        ],
        optionsEn: [
          "It becomes `name: string` automatically.",
          "It becomes `name: string | undefined` (key is required, value still allows `undefined`).",
          "It removes the `name` property.",
          "It leaves the property unchanged.",
        ],
        answer: 1,
        explanationAr:
          "`-?` يزيل علامة الاختيارية عن المفتاح فقط ولا يزيل `| undefined` من اتحاد القيمة الصريح.",
        explanationEn:
          "`-?` removes key optionality only; it does not strip explicit `| undefined` from the value union.",
      },
    ],
  },
  {
    slug: "typescript-conditional-types-infer",
    titleAr: "الأنواع الشرطية والاستنتاج بـ infer",
    titleEn: "Conditional Types and `infer`",
    summaryAr:
      "فهم المنطق الشرطي على مستوى الأنواع `T extends U ? X : Y` والتوزيع التلقائي على الاتحادات وكيفية منعه بقوسَي المصفوفة `[T]` واستخراج الأنواع الداخلية بـ`infer` للوعود والمصفوفات والدوال مع حدود العودية.",
    summaryEn:
      "Master type-level branching with `T extends U ? X : Y`, distributive conditional behavior and the `[T]` tuple guard, type extraction with `infer` for promises, arrays, and functions, and recursion depth limits.",
    duration: "90 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/conditional-types.html",
    prerequisitesAr: [
      "إلمام قوي بالأنواع العامة (Generics) وقيود `extends`.",
      "فهم الأنواع المساعدة المدمجة والأنواع المُعيَّنة من الدرسين السابقين.",
      "معرفة أساسية بعلاقة التوافق البنيوي والاتحادات والأنواع `never` و`unknown`.",
    ],
    prerequisitesEn: [
      "Strong grasp of generics and `extends` constraints.",
      "Understanding of built-in utility types and mapped types from the previous lessons.",
      "Familiarity with structural assignability, unions, `never`, and `unknown`.",
    ],
    objectivesAr: [
      "كتابة أنواع شرطية بصيغة `T extends U ? X : Y` لتمثيل العلاقات بين المدخلات والمخرجات.",
      "تفسير التوزيع التلقائي (Distributivity) على الاتحادات وإيقافه عند الحاجة باستخدام `[T] extends [U]`.",
      "استخراج أنواع داخلية مجهولة باستخدام `infer` من المصفوفات والوعود والدوال.",
      "التعرف على حدود عمق العودية (Recursion Limits) في TypeScript 5.x واستعمال Tail-Call Optimization.",
    ],
    objectivesEn: [
      "Author conditional types `T extends U ? X : Y` to encode input-to-output relationships.",
      "Explain distributive conditional types over unions and disable distribution with `[T] extends [U]`.",
      "Extract inner types with `infer` from arrays, promises, and function signatures.",
      "Recognize TypeScript 5.x recursion depth limits and apply tail-recursive patterns.",
    ],
    explanationAr: [
      "تمنح الأنواع الشرطية (Conditional Types) لغة TypeScript قدرة اتخاذ القرار على مستوى الأنواع عبر الصيغة المألوفة `T extends U ? X : Y`. فإذا كان النوع `T` قابلًا للإسناد إلى `U` يختار المترجم الفرع `X`، وإلا يختار `Y`. تتيح هذه البنية الاستغناء عن عدد كبير من التحميلات الزائدة (Overloads) المعقدة.",
      "إحدى أهم الخصائص الدقيقة في الأنواع الشرطية هي التوزيع التلقائي (Distributivity): فعندما يكون `T` معاملًا نوعيًا مجردًا (Naked Type Parameter) ويُمرَّر له اتحاد مثل `string | number`، فإن TypeScript تطبق الشرط على كل عضو على حدة ثم تجمع النتائج في اتحاد جديد. هذه الآلية بالضبط هي التي تجعل `Exclude` و`Extract` يعملان بسلاسة.",
      "ومع ذلك، قد يسبب التوزيع التلقائي سلوكًا مفاجئًا عند مقارنة اتحاد ككل أو عند فحص `never` (إذ يتوزع الشرط على اتحاد فارغ فيعيد `never`!). لتعطيل التوزيع ومقارنة النوع ككتلة واحدة، نغلّف الطرفين بقوسَي Tuple: `[T] extends [U] ? X : Y`.",
      "أما الكلمة المفتاحية `infer` فتسمح بإعلان متغير نوعي مؤقت داخل شرط `extends` ليقوم المترجم باستنتاج النوع الداخلي تلقائيًا—كما يحدث في `ReturnType` و`Awaited` واستخراج نوع عنصر المصفوفة. ومنذ TypeScript 4.5+ أصبحت العودية الذيلية (Tail Recursion) مدعومة بكفاءة أعلى لتفادي خطأ العمق الأقصى للتكرار.",
    ],
    explanationEn: [
      "Conditional types bring branching logic to TypeScript's type system using the ternary form `T extends U ? X : Y`. If `T` is assignable to `U`, the type evaluates to `X`; otherwise it evaluates to `Y`. This removes the need for brittle chains of function overloads.",
      "A defining behavior of conditional types is distributivity: when `T` is a naked type parameter and receives a union such as `string | number`, TypeScript evaluates the condition separately for each union member and unions the results back together. This exact mechanism powers `Exclude` and `Extract`.",
      "Distributivity can surprise you when comparing a union as a whole or checking `never` (distributing over the empty union immediately yields `never`). Wrapping both sides in single-element tuples—`[T] extends [U] ? X : Y`—disables distribution and evaluates the type atomically.",
      "The `infer` keyword introduces a type variable inside the `extends` clause so the compiler extracts nested types automatically, as seen in `ReturnType`, `Awaited`, and array element extractors. Combined with tail-recursive helpers (supported efficiently since TypeScript 4.5+), you can model rich recursive transformations safely.",
    ],
    sections: [
      {
        title: {
          ar: "1. الصيغة الأساسية والتفريع على مستوى الأنواع",
          en: "1. Basic Syntax and Type-Level Branching",
        },
        paragraphs: {
          ar: [
            "يمكن استخدام النوع الشرطي لربط نوع المعامل بنوع القيمة المعادة بدقة. فمثلًا دالة `formatId` تقبل `number` أو `string`؛ لكننا نعلم أنها تعيد نوع كائن مختلفًا لكل حالة. بدل كتابة عدة overloads متكررة، يعبّر نوع شرطي واحد عن القاعدة كاملةً.",
            "يُقيَّم الفرع المختار كسلًا (Lazily) عند توفر النوع الفعلي؛ لذا أثناء كتابة دالة عامة قد تبقى القيمة غير قابلة للإسناد مباشرةً إلى الفرع دون تحقق وقت التشغيل أو cast مدروس عند حد التنفيذ الداخلي.",
          ],
          en: [
            "Conditional types express input-to-output relationships cleanly. Rather than duplicating function overload signatures, a single conditional alias maps each input branch to its corresponding result type.",
            "When a type parameter is unresolved inside a generic function body, TypeScript defers evaluating the conditional type—meaning runtime narrowing still governs the actual execution path.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type IdRecord<T extends number | string> = T extends number
  ? { kind: "numeric"; value: number }
  : { kind: "slug"; value: string };

function normalizeId<T extends number | string>(input: T): IdRecord<T> {
  if (typeof input === "number") {
    return { kind: "numeric", value: input } as IdRecord<T>;
  }
  return { kind: "slug", value: input.toLowerCase() } as IdRecord<T>;
}

const numId = normalizeId(42);
const slugId = normalizeId("TS-201");

console.log(numId.kind, numId.value, slugId.kind, slugId.value);`,
          explanation: {
            ar: "تُستنتج قيمة `numId` بنوع `{ kind: \"numeric\"; value: number }` وقيمة `slugId` بنوع `{ kind: \"slug\"; value: string }` مباشرةً من نوع المدخل.",
            en: "`numId` is inferred as `{ kind: \"numeric\"; value: number }` and `slugId` as `{ kind: \"slug\"; value: string }` directly from the argument type.",
          },
          expectedOutput: "numeric 42 slug ts-201",
        },
      },
      {
        title: {
          ar: "2. التوزيع التلقائي على الاتحادات وحارس القوسين [T]",
          en: "2. Distributive Behavior Over Unions and the `[T]` Tuple Guard",
        },
        paragraphs: {
          ar: [
            "قارن بين `ToArray<string | number>` المعرَّف كـ `T extends unknown ? T[] : never` وبين `ToArrayNonDist<string | number>` المعرَّف كـ `[T] extends [unknown] ? T[] : never`. الأول يعطي `string[] | number[]` (مصفوفة متجانسة من أحد النوعين)، أما الثاني فيعطي `(string | number)[]` (مصفوفة واحدة مختلطة).",
            "وتتجلى أهمية الحارس `[T]` بشكل صارخ عند فحص `IsNever<T>`: الصيغة الساذجة `T extends never ? true : false` تعيد `never` لا `true` عند تمرير `never` لأن الاتحاد الفارغ لا ينفذ الفرع أصلًا! الحل القياسي هو `[T] extends [never] ? true : false`.",
          ],
          en: [
            "Compare `ToArray<string | number>` written as `T extends unknown ? T[] : never` against `ToArrayNonDist<string | number>` written as `[T] extends [unknown] ? T[] : never`. The distributive form yields `string[] | number[]`, whereas the tuple-guarded form yields `(string | number)[]`.",
            "This distinction is essential for `IsNever<T>`: the naive `T extends never ? true : false` evaluates to `never` instead of `true` when given `never`, because distributing over the empty union produces zero branches. Wrapping in tuples—`[T] extends [never] ? true : false`—evaluates correctly.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type ToArrayDist<T> = T extends unknown ? T[] : never;
type ToArrayNonDist<T> = [T] extends [unknown] ? T[] : never;

type IsNeverBad<T> = T extends never ? true : false;
type IsNever<T> = [T] extends [never] ? true : false;

const distExample: ToArrayDist<string | number> = ["a", "b"];
const nonDistExample: ToArrayNonDist<string | number> = ["a", 1];

const checkNever: IsNever<never> = true;
const checkString: IsNever<string> = false;

console.log(distExample.length, nonDistExample.length, checkNever, checkString);`,
          explanation: {
            ar: "تُظهر الأمثلة كيف يغيّر وضع القوسين `[T]` النتيجة من اتحاد مصفوفات إلى مصفوفة اتحاد، وكيف يحلّ مشكلة فحص `never`.",
            en: "The snippet contrasts distributive versus non-distributive array wrapping and demonstrates the standard tuple guard for `IsNever<T>`.",
          },
          expectedOutput: "2 2 true false",
        },
        table: {
          title: {
            ar: "مقارنة سلوك التوزيع مع أنواع الإدخال المختلفة",
            en: "Distributive vs. Non-Distributive Evaluation Matrix",
          },
          headers: {
            ar: ["النوع المُمرَّر `T`", "موزَّع (`T extends ...`)", "غير موزَّع (`[T] extends [...]`)"],
            en: ["Input `T`", "Distributive (`T extends ...`)", "Tuple-Guarded (`[T] extends [...]`)"],
          },
          rows: [
            {
              cellsAr: [
                "`string | number` مع `T[]`",
                "`string[] | number[]`",
                "`(string | number)[]`",
              ],
              cellsEn: [
                "`string | number` with `T[]`",
                "`string[] | number[]`",
                "`(string | number)[]`",
              ],
            },
            {
              cellsAr: [
                "`never` مع `IsNever`",
                "`never` (فخ شائع)",
                "`true` (النتيجة الصحيحة)",
              ],
              cellsEn: [
                "`never` with `IsNever`",
                "`never` (common pitfall)",
                "`true` (correct result)",
              ],
            },
            {
              cellsAr: [
                "`any` مع `T extends string ? 1 : 2`",
                "`1 | 2`",
                "`1` أو حسب فرع القابلية للإسناد",
              ],
              cellsEn: [
                "`any` with `T extends string ? 1 : 2`",
                "`1 | 2`",
                "`1` (single branch evaluation)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "3. الاستنتاج بـ infer للمصفوفات والوعود والدوال",
          en: "3. Type Extraction with `infer` for Arrays, Promises, and Functions",
        },
        paragraphs: {
          ar: [
            "يُستخدم `infer R` حصريًا داخل جملة `extends` الخاصة بنوع شرطي لتلتقط TypeScript نوعًا فرعيًا مجهولًا وتتيح استخدامه في الفرع الإيجابي فقط. وبذلك تستطيع فك تغليف `Promise<infer V>` أو استخراج عنصر المصفوفة `Array<infer E>` أو التقاط أول معامل في دالة `(first: infer A, ...rest: unknown[]) => unknown`.",
            "وفي TypeScript 4.7+ يمكنك إضافة قيد مباشرةً مع `infer` بالصيغة `infer R extends string` لتبسيط الشروط المتداخلة وضمان مطابقة النوع المستخرج دون تكرار شرط ثانٍ.",
          ],
          en: [
            "`infer R` can only appear in the `extends` clause of a conditional type, allowing TypeScript to bind an inner type to `R` for use in the true branch. This cleanly unwraps `Promise<infer V>`, array elements `(infer E)[]`, or function parameters `(first: infer A, ...rest: unknown[]) => unknown`.",
            "Since TypeScript 4.7, `infer` also supports inline constraints such as `infer R extends string`, avoiding nested conditional checks when narrowing extracted subtypes.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type ElementOf<T> = T extends readonly (infer E)[] ? E : T;
type FirstArg<T> = T extends (first: infer A, ...rest: never[]) => unknown ? A : never;
type UnwrapOnce<T> = T extends Promise<infer V> ? V : T;
type ExtractStringProp<T> = T extends { data: infer D extends string } ? D : never;

function greet(user: { name: string }, excited: boolean): string {
  return excited ? \`Hello, \${user.name}!\` : \`Hello, \${user.name}\`;
}

type Tag = ElementOf<readonly ["ts", "types"]>;
type GreetUser = FirstArg<typeof greet>;
type ApiPayload = UnwrapOnce<Promise<{ ok: boolean }>>;
type Msg = ExtractStringProp<{ data: "ready" }>;

const tag: Tag = "ts";
const user: GreetUser = { name: "Mona" };
const payload: ApiPayload = { ok: true };
const status: Msg = "ready";

console.log(greet(user, payload.ok), tag, status);`,
          explanation: {
            ar: "يستخلص كل نوع مساعد الجزء الداخلي المطلوب عبر `infer`، وتوضح `ExtractStringProp` استخدام القيد المباشر `infer D extends string`.",
            en: "Each helper extracts a nested type with `infer`, and `ExtractStringProp` demonstrates inline constraints (`infer D extends string`).",
          },
          expectedOutput: "Hello, Mona! ts ready",
        },
      },
      {
        title: {
          ar: "4. حدود العودية (Recursion Limits) والتحسين بالعودية الذيلية",
          en: "4. Recursion Depth Limits and Tail-Recursive Conditional Types",
        },
        paragraphs: {
          ar: [
            "يفرض مترجم TypeScript حدًا أقصى لعمق إنشاء الأنواع التكرارية لتفادي تجمد المحرر أو نفاد الذاكرة (الخطأ الشهير: `Type instantiation is excessively deep and possibly infinite`). عند كتابة نوع تكراري يراكم النتيجة **خارج** الاستدعاء العودي، يُحتسَب الحد الأقصى حول ~50 مستوى.",
            "الحل الهندسي المعتمد هو استخدام العودية الذيلية (Tail Recursion) عبر تمرير متراكم (Accumulator) مثل `Acc extends unknown[] = []` بحيث يكون الاستدعاء العودي هو النتيجة المباشرة للفرع. تُمكّن TypeScript 5.x هذه الصيغة من الوصول إلى مئات الخطوات دون تجاوز الحد، لكن الأفضل عمليًا إبقاء منطق الأنواع بسيطًا ومقروءًا.",
          ],
          en: [
            "TypeScript caps recursive type instantiation to keep the compiler responsive and avoid out-of-memory failures (`Type instantiation is excessively deep and possibly infinite`). Non-tail-recursive helpers hit that ceiling after roughly ~50 nested calls.",
            "Rewriting recursive types in tail position with an accumulator parameter (e.g. `Acc extends unknown[] = []`) lets TypeScript 5.x optimize instantiation up to ~1,000 steps. Still, prefer concise types over deeply clever type-level programs that hurt team maintainability.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Tail-recursive tuple reversal (scales far better than naive recursion)
type Reverse<T extends readonly unknown[], Acc extends unknown[] = []> =
  T extends readonly [infer Head, ...infer Tail]
    ? Reverse<Tail, [Head, ...Acc]>
    : Acc;

// Deep promise unwrap similar to built-in Awaited
type DeepUnwrap<T> = T extends PromiseLike<infer Inner>
  ? DeepUnwrap<Inner>
  : T;

type Reversed = Reverse<[1, 2, 3]>;
type FinalValue = DeepUnwrap<Promise<Promise<number>>>;

const tuple: Reversed = [3, 2, 1];
const value: FinalValue = 2026;

console.log(tuple.join("-"), value);`,
          explanation: {
            ar: "يستعمل `Reverse` المتراكم `Acc` في موضع العودية الذيلية، بينما يفك `DeepUnwrap` جميع طبقات `PromiseLike` المتداخلة.",
            en: "`Reverse` places the recursive call directly in tail position using `Acc`, and `DeepUnwrap` recursively unwraps nested `PromiseLike` layers.",
          },
          expectedOutput: "3-2-1 2026",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه هندسي وأمني: تجنّب تعقيد الأنواع المفرط وهجمات زمن الترجمة",
            en: "Engineering & Safety Note: Avoid Unbounded Type Complexity",
          },
          body: {
            ar: "الأنواع الشرطية التكرارية شديدة التعقيد قد تؤدي إلى تباطؤ شديد في CI وبيئات التطوير (Build-Time Denial of Service) عند دمجها مع قوالب نصية واسعة. اختبر حدود الأداء وتذكّر أن الأنواع الشرطية لا تستبدل التحقق من صحة البنية وقت التشغيل (مثل التحقق من JSON القادم من المستخدم).",
            en: "Overly complex recursive conditional types can severely degrade CI and editor latency, creating build-time slowdowns when combined with large unions. Keep recursion bounded and remember that conditional type inference never replaces runtime validation for untrusted payloads.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان التوزيع التلقائي مع `never`",
          en: "Getting Tripped Up by Distributivity on `never`",
        },
        body: {
          ar: "التعبير `T extends never ? true : false` لا يعيد `true` عندما يكون `T = never`، بل يعيد `never`. استخدم دائمًا `[T] extends [never] ? true : false` للتحقق الصحيح.",
          en: "`T extends never ? true : false` evaluates to `never` when `T` is `never` because `never` is an empty union. Always wrap both sides as `[T] extends [never]`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كتابة `infer` خارج جملة `extends`",
          en: "Placing `infer` Outside an `extends` Clause",
        },
        body: {
          ar: "لا يمكن استخدام `infer` في الفرع الإيجابي أو السلبي أو في تعريف واجهة مستقلة؛ موضعه القانوني الوحيد هو داخل شرط `extends` للنوع الشرطي.",
          en: "`infer` is only valid inside the `extends` clause of a conditional type—never in the result branches or standalone type aliases.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "التمرين 1: بناء بديل مخصص لـ ReturnType وParameters",
          en: "Exercise 1: Re-implementing `MyReturnType` and `MyParameters`",
        },
        prompt: {
          ar: "أعد كتابة النوعَين المساعدَين `MyReturnType<T>` و`MyParameters<T>` باستخدام الأنواع الشرطية وكلمة `infer` دون الاستعانة بنظيريهما المدمجين.",
          en: "Re-implement `MyReturnType<T>` and `MyParameters<T>` from scratch using conditional types and `infer`.",
        },
        requirements: {
          ar: [
            "قيد `T` بحيث يقبل الدوال فقط: `T extends (...args: never[]) => unknown`.",
            "استخدم `infer R` لنوع الإرجاع و`infer P` لقائمة المعلمات.",
          ],
          en: [
            "Constrain `T` to callable signatures using `T extends (...args: never[]) => unknown`.",
            "Use `infer R` for the return type and `infer P` for the parameter tuple.",
          ],
        },
        hint: {
          ar: "استعمل `(...args: infer P) => unknown` لاستخلاص المعلمات، و`(...args: never[]) => infer R` لاستخلاص الإرجاع.",
          en: "Match `(...args: infer P) => unknown` for parameters and `(...args: never[]) => infer R` for return types.",
        },
        solution: {
          language: "typescript",
          code: `type MyReturnType<T extends (...args: never[]) => unknown> =
  T extends (...args: never[]) => infer R ? R : never;

type MyParameters<T extends (...args: never[]) => unknown> =
  T extends (...args: infer P) => unknown ? P : never;

const add = (a: number, b: number): number => a + b;
type AddResult = MyReturnType<typeof add>; // number
type AddParams = MyParameters<typeof add>; // [a: number, b: number]`,
          explanation: {
            ar: "تستخدم الصيغة `never[]` بدل `any[]` لضمان توافق عكسي سليم (Contravariance) مع أي توقيع دالة صارم.",
            en: "Using `never[]` rather than `any[]` avoids `any` while remaining contravariantly compatible with any function signature.",
          },
        },
      },
      {
        title: {
          ar: "التمرين 2: دمج حارس `[T]` لبناء `IsUnion<T>`",
          en: "Exercise 2: Writing `IsUnion<T>`",
        },
        prompt: {
          ar: "اكتب النوع الشرطي `IsUnion<T>` الذي يعيد `true` إذا كان `T` اتحادًا من أكثر من عضو (مثل `\"a\" | \"b\"`) و`false` إذا كان نوعًا مفردًا (مثل `string` أو `never`).",
          en: "Write a conditional type `IsUnion<T>` that evaluates to `true` for multi-member unions (e.g. `\"a\" | \"b\"`) and `false` for single types or `never`.",
        },
        requirements: {
          ar: [
            "تعامل مع `never` أولًا ليعيد `false`.",
            "استخدم معاملًا مساعدًا `Original = T` لمقارنة العضو الموزَّع بالاتحاد الكلي غير الموزَّع.",
          ],
          en: [
            "Guard `never` first so `IsUnion<never>` returns `false`.",
            "Keep a copy `Original = T` to compare each distributed member against the full wrapped union.",
          ],
        },
        hint: {
          ar: "عند توزيع `T` في اتحاد متعدد الأعضاء، يصبح `[Original] extends [T]` خاطئًا لأن `Original` يحتوي أعضاءً أكثر من العضو المفرد `T`.",
          en: "When `T` distributes over a union, `[Original] extends [T]` becomes false because `Original` holds the full union while `T` is a single member.",
        },
        solution: {
          language: "typescript",
          code: `type IsUnion<T, Original = T> = [T] extends [never]
  ? false
  : T extends unknown
    ? [Original] extends [T]
      ? false
      : true
    : never;

type A = IsUnion<"a" | "b">; // true
type B = IsUnion<"a">;       // false
type C = IsUnion<never>;     // false`,
          explanation: {
            ar: "تُظهر هذه المسألة التفاعل الدقيق بين التوزيع التلقائي وإيقافه باستخدام قوسَي المصفوفة `[...]`.",
            en: "This classic exercise showcases the interplay between distributive and tuple-guarded conditional evaluation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تسمح الأنواع الشرطية `T extends U ? X : Y` بنمذجة علاقات دقيقة بين المدخلات والمخرجات.",
      "يتوزع الشرط تلقائيًا على أعضاء الاتحاد عندما يكون `T` معاملًا مجردًا؛ أوقفه عبر `[T] extends [U]`.",
      "استخدم `infer` داخل جملة `extends` فقط لاستخراج الأنواع الفرعية من المصفوفات والوعود والدوال.",
      "افحص `never` دائمًا بالصيغة `[T] extends [never]` لتفادي عودة `never` الصامتة.",
      "استعمل العودية الذيلية بمتراكم (Accumulator) عند الحاجة إلى تحويلات تكرارية طويلة.",
    ],
    takeawaysEn: [
      "Conditional types `T extends U ? X : Y` encode exact input-to-output relationships at compile time.",
      "Naked type parameters distribute over unions automatically; wrap in `[T] extends [U]` to disable distribution.",
      "Use `infer` exclusively inside `extends` clauses to extract nested array, promise, and function types.",
      "Always guard `never` with `[T] extends [never]` rather than `T extends never`.",
      "Use tail-recursive accumulators for deeper recursive helpers while keeping complexity bounded.",
    ],
    glossary: [
      {
        term: "Distributive Conditional Type",
        definition: {
          ar: "نوع شرطي يطبّق الشرط على كل عضو من أعضاء الاتحاد على حدة ثم يوحّد النتائج.",
          en: "A conditional type that applies its check individually to each union member and unions the resulting branches.",
        },
      },
      {
        term: "Naked Type Parameter",
        definition: {
          ar: "معامل نوعي يظهر مباشرةً على يسار `extends` دون تغليفه داخل `[]` أو كائن آخر، ما يفعّل التوزيع.",
          en: "A type parameter placed directly before `extends` unwrapped by tuples or objects, enabling distributivity.",
        },
      },
      {
        term: "`infer` Keyword",
        definition: {
          ar: "كلمة مفتاحية تلتقط نوعًا فرعيًا مجهولًا داخل شرط `extends` لاستخدامه في الفرع الإيجابي.",
          en: "A keyword introducing a locally inferred type variable inside a conditional `extends` clause.",
        },
      },
      {
        term: "Tuple Guard (`[T]`)",
        definition: {
          ar: "تغليف الطرفين بقوسَي مصفوفة أحادية العنصر لإيقاف التوزيع التلقائي على الاتحادات.",
          en: "Wrapping both sides of `extends` in single-element tuples to evaluate unions atomically without distribution.",
        },
      },
      {
        term: "Tail Recursion",
        definition: {
          ar: "صياغة عودية يكون فيها الاستدعاء الذاتي هو التعبير النهائي المباشر، مما يتيح للمترجم تحسين العمق.",
          en: "A recursive form where the self-reference is the direct result of a branch, enabling compiler depth optimization.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `type ElementOf<T> = T extends readonly (infer E)[] ? E : T;
type IsNever<T> = [T] extends [never] ? true : false;
type NonDistArray<T> = [T] extends [unknown] ? T[] : never;
type UnwrapDeep<T> = T extends PromiseLike<infer R> ? UnwrapDeep<R> : T;

type Item = ElementOf<readonly [10, 20, 30]>;
type Mixed = NonDistArray<string | number>;
type Resolved = UnwrapDeep<Promise<Promise<string>>>;

const item: Item = 20;
const mixed: Mixed = ["ts", 5];
const neverCheck: IsNever<never> = true;

Promise.resolve<Resolved>("ready").then((res) => {
  console.log(item, mixed.length, neverCheck, res);
});`,
    quiz: [
      {
        questionAr: "ما ناتج النوع `type R = never extends never ? true : false` مقارنةً بـ `type IsNever<T> = T extends never ? true : false; IsNever<never>`؟",
        questionEn: "What is the result of `never extends never ? true : false` compared to `IsNever<never>` where `type IsNever<T> = T extends never ? true : false`?",
        optionsAr: [
          "كلاهما يعيد `true`.",
          "الأول يعيد `true`، والثاني يعيد `never` بسبب التوزيع على اتحاد فارغ.",
          "الأول يعيد `false`، والثاني يعيد `true`.",
          "كلاهما يعيد `never`.",
        ],
        optionsEn: [
          "Both evaluate to `true`.",
          "The first evaluates to `true`, while the second evaluates to `never` due to distribution over an empty union.",
          "The first evaluates to `false`, while the second evaluates to `true`.",
          "Both evaluate to `never`.",
        ],
        answer: 1,
        explanationAr:
          "في `IsNever<T>`، يُعد `T` معاملًا مجردًا فيتوزع على `never` (اتحاد من صفر أعضاء) لينتج `never`؛ أما استخدام `[T] extends [never]` فيمنع التوزيع ويعيد `true`.",
        explanationEn:
          "In `IsNever<T>`, the naked parameter distributes over the zero-member union `never` and yields `never`. Guarding with `[T] extends [never]` yields `true`.",
      },
      {
        questionAr: "أين يُسمح بكتابة الكلمة المفتاحية `infer` في TypeScript؟",
        questionEn: "Where is the `infer` keyword legally allowed in TypeScript?",
        optionsAr: [
          "في الفرع الإيجابي (`X`) للنوع الشرطي.",
          "في توقيع المتغيرات وقت التشغيل.",
          "داخل جملة `extends` الخاصة بالنوع الشرطي فقط.",
          "داخل أي `interface` مباشرةً.",
        ],
        optionsEn: [
          "In the true branch (`X`) of a conditional type.",
          "In runtime variable declarations.",
          "Only inside the `extends` clause of a conditional type.",
          "Directly inside any `interface` body.",
        ],
        answer: 2,
        explanationAr:
          "لا يجوز إعلان `infer` إلا ضمن موضع القيد `extends` في النوع الشرطي، ويُستخدم المتغير المستنتَج في الفرع الإيجابي فقط.",
        explanationEn:
          "`infer` can only be declared inside a conditional type's `extends` clause, and its binding is scoped to the true branch.",
      },
      {
        questionAr: "ما الناتج المتوقع لـ `Wrap<\"a\" | \"b\">` إذا كان `type Wrap<T> = T extends unknown ? { value: T } : never`؟",
        questionEn: "What does `Wrap<\"a\" | \"b\">` evaluate to for `type Wrap<T> = T extends unknown ? { value: T } : never`?",
        optionsAr: [
          "`{ value: \"a\" | \"b\" }`",
          "`{ value: \"a\" } | { value: \"b\" }`",
          "`{ value: \"a\" & \"b\" }`",
          "`never`",
        ],
        optionsEn: [
          "`{ value: \"a\" | \"b\" }`",
          "`{ value: \"a\" } | { value: \"b\" }`",
          "`{ value: \"a\" & \"b\" }`",
          "`never`",
        ],
        answer: 1,
        explanationAr:
          "بما أن `T` معامل مجرد، يُوزَّع الشرط على `\"a\"` و`\"b\"` كلٌ على حدة فينتج `{ value: \"a\" } | { value: \"b\" }`.",
        explanationEn:
          "Because `T` is a naked type parameter, it distributes over `\"a\"` and `\"b\"` to produce `{ value: \"a\" } | { value: \"b\" }`.",
      },
      {
        questionAr: "ما الهدف الرئيسي من كتابة الأنواع التكرارية بطريقة العودية الذيلية (Tail Recursion)؟",
        questionEn: "What is the main benefit of writing recursive types in tail-recursive form?",
        optionsAr: [
          "تقليل حجم ملف JavaScript الناتج وقت التشغيل.",
          "رفع حد عمق التكرار المسموح به في المترجم وتجنّب خطأ `excessively deep`.",
          "تمكين التحقق من البيانات وقت التشغيل تلقائيًا.",
          "تحويل جميع الاتحادات إلى كائنات.",
        ],
        optionsEn: [
          "Shrinking emitted JavaScript bundle size.",
          "Increasing compiler recursion depth tolerance and avoiding `excessively deep` errors.",
          "Enabling automatic runtime schema validation.",
          "Converting all union types into objects.",
        ],
        answer: 1,
        explanationAr:
          "تُمكّن العودية الذيلية مترجم TypeScript من تحسين التكرار بدل مراكمة إطارات عميقة لكل خطوة.",
        explanationEn:
          "Tail recursion allows TypeScript to optimize type instantiation rather than stacking deep intermediate frames.",
      },
    ],
  },
  {
    slug: "typescript-template-literal-types",
    titleAr: "أنواع القوالب النصية",
    titleEn: "Template Literal Types",
    summaryAr:
      "بناء سلاسل نصية مصنّفة بقوة عبر دمج الاتحادات النصية، واستخدام المحوّلات الجوهرية Uppercase وLowercase وCapitalize وUncapitalize، وتمثيل أسماء الأحداث ومعلمات المسارات ورموز التصميم (CSS Design Tokens) مع تجنب فخ الانفجار التوافقي.",
    summaryEn:
      "Build strongly typed string patterns by combining string literal unions, applying intrinsic helpers (`Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`), typing event names, route parameters, and CSS design tokens, while avoiding combinatorial explosion.",
    duration: "85 دقيقة",
    source:
      "https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html",
    prerequisitesAr: [
      "فهم الأنواع الحرفية (Literal Types) والاتحادات (Unions).",
      "إلمام بالأنواع المُعيَّنة وإعادة تعيين المفاتيح `as` من الدرس الثاني.",
      "معرفة بالأنواع الشرطية والاستنتاج بـ`infer` من الدرس الثالث.",
    ],
    prerequisitesEn: [
      "Understanding of literal types and union types.",
      "Familiarity with mapped types and `as` key remapping.",
      "Knowledge of conditional types and `infer` from the previous lesson.",
    ],
    objectivesAr: [
      "توليد حاصل ديكارتي (Cartesian Product) منظم من اتحادات النصوص باستخدام `` `${A}-${B}` ``.",
      "استخدام المحوّلات الجوهرية الأربع: `Uppercase` و`Lowercase` و`Capitalize` و`Uncapitalize`.",
      "نمذجة أسماء الأحداث (`onClick` / `user:created`)، واستخلاص معلمات المسارات (`:id`)، ورموز التصميم CSS.",
      "تشخيص مخاطر الانفجار التوافقي (Combinatorial Explosion) والتحكم فيها بفعالية.",
    ],
    objectivesEn: [
      "Compose structured string unions via Cartesian expansion using `` `${A}-${B}` ``.",
      "Apply the four intrinsic helpers: `Uppercase`, `Lowercase`, `Capitalize`, and `Uncapitalize`.",
      "Model typed event names, extract dynamic route parameters (`:id`), and enforce CSS design tokens.",
      "Diagnose and prevent combinatorial explosion pitfalls in large template literal unions.",
    ],
    explanationAr: [
      "تستند أنواع القوالب النصية (Template Literal Types) إلى صيغة القوالب النصية في JavaScript، ولكن على مستوى الأنواع. فبدل كتابة `string` فضفاض يقبل أي نص عشوائي، تستطيع تقييد القيمة بنمط دقيق مثل `` `/api/v${number}/${string}` `` أو قائمة مغلقة من الرموز المشتقة آليًا.",
      "عندما تضع اتحادَين داخل قالب نصي واحد، تحسب TypeScript تلقائيًا الحاصل الديكارتي لجميع التوليفات الممكنة. هذه الميزة قوية جدًا لوصف أنظمة التصميم (مثل ألوان Tailwind أو درجات المسافات) وأسماء الأحداث وأحداث DOM، لكنها سلاح ذو حدين إذا كبرت الاتحادات بسرعة.",
      "تقدم TypeScript أربعة أنواع جوهرية (Intrinsic String Manipulation Types) مدمجة في قلب المترجم نفسه ولا يمكن كتابتها بلغة الأنواع العادية: `Uppercase<S>` و`Lowercase<S>` و`Capitalize<S>` و`Uncapitalize<S>`. تتكامل هذه المحوّلات ببراعة مع إعادة تعيين المفاتيح `as` في الأنواع المُعيَّنة.",
      "وبجمع القوالب النصية مع `infer` داخل الأنواع الشرطية، يمكن تحليل السلاسل النصية وقت الترجمة! أشهر تطبيق عملي لهذا الدمج هو استخراج معلمات المسار من نص مثل `\"/courses/:courseId/lessons/:lessonId\"` إلى كائن `{ courseId: string; lessonId: string }` دون أي أخطاء إملائية.",
    ],
    explanationEn: [
      "Template literal types mirror JavaScript template literal syntax inside the type system. Instead of accepting an unconstrained `string`, you can specify exact structural patterns such as `` `/api/v${number}/${string}` `` or automatically derived finite unions.",
      "Placing multiple unions inside a single template literal triggers Cartesian product expansion across every combination. This excels at typing design tokens, CSS utility keys, and event names—yet becomes hazardous when union sizes multiply uncontrollably.",
      "To transform casing at compile time, TypeScript provides four compiler-intrinsic helpers: `Uppercase<S>`, `Lowercase<S>`, `Capitalize<S>`, and `Uncapitalize<S>`. These cannot be expressed using pure mapped or conditional types and pair naturally with `as` key remapping.",
      "Combining template literal types with `infer` enables compile-time string parsing. A classic production application is extracting typed path parameters from strings like `\"/courses/:courseId/lessons/:lessonId\"` directly into `{ courseId: string; lessonId: string }`.",
    ],
    sections: [
      {
        title: {
          ar: "1. دمج الاتحادات النصية والمحوّلات الجوهرية الأربع",
          en: "1. String Literal Combinations and Intrinsic Case Helpers",
        },
        paragraphs: {
          ar: [
            "إذا كان لدينا `type Lang = \"ar\" | \"en\"` و`type Dir = \"rtl\" | \"ltr\"`، فإن `` `${Lang}-${Dir}` `` يولّد تلقائيًا الاتحاد الرباعي `\"ar-rtl\" | \"ar-ltr\" | \"en-rtl\" | \"en-ltr\"`. وإذا تغيّر أحد الاتحادين، تتحدث كل الأماكن المعتمدة عليه فورًا.",
            "وتتيح المحوّلات الجوهرية (`Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`) توحيد أنماط التسمية بين الطبقات؛ كتحويل أسماء أحداث صغيرة مثل `\"focus\"` إلى خصائص معالجات مثل `\"onFocus\"`.",
          ],
          en: [
            "Given `type Lang = \"ar\" | \"en\"` and `type Dir = \"rtl\" | \"ltr\"`, writing `` `${Lang}-${Dir}` `` expands into `\"ar-rtl\" | \"ar-ltr\" | \"en-rtl\" | \"en-ltr\"`. Updating either union updates every downstream signature immediately.",
            "The intrinsic helpers (`Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`) bridge naming conventions cleanly—for example transforming event names like `\"focus\"` into React-style handler props like `\"onFocus\"`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type HttpVerb = "get" | "post" | "put" | "delete";
type UpperVerb = Uppercase<HttpVerb>;

type Locale = "ar" | "en";
type Theme = "light" | "dark";
type ThemeKey = \`\${Locale}:\${Theme}\`;

type RawEvent = "click" | "focus" | "submit";
type HandlerProp = \`on\${Capitalize<RawEvent>}\`;

const method: UpperVerb = "POST";
const key: ThemeKey = "ar:dark";
const prop: HandlerProp = "onSubmit";

console.log(method, key, prop);`,
          explanation: {
            ar: "تحوّل المحوّلات الجوهرية حالة الأحرف وقت الترجمة وتولّد اتحادات مغلقة لا تقبل أخطاء إملائية مثل `onSubmt`.",
            en: "Intrinsic helpers adjust casing at compile time while generating closed unions that reject typos like `onSubmt`.",
          },
          expectedOutput: "POST ar:dark onSubmit",
        },
        table: {
          title: {
            ar: "المحوّلات الجوهرية لحالة الأحرف في TypeScript",
            en: "TypeScript Intrinsic String Manipulation Types",
          },
          headers: {
            ar: ["النوع المساعد", "مثال الإدخال", "الناتج"],
            en: ["Intrinsic Type", "Input Example", "Result"],
          },
          rows: [
            {
              cellsAr: ["`Uppercase<S>`", "`\"post\"`", "`\"POST\"`"],
              cellsEn: ["`Uppercase<S>`", "`\"post\"`", "`\"POST\"`"],
            },
            {
              cellsAr: ["`Lowercase<S>`", "`\"Content-Type\"`", "`\"content-type\"`"],
              cellsEn: ["`Lowercase<S>`", "`\"Content-Type\"`", "`\"content-type\"`"],
            },
            {
              cellsAr: ["`Capitalize<S>`", "`\"submit\"`", "`\"Submit\"`"],
              cellsEn: ["`Capitalize<S>`", "`\"submit\"`", "`\"Submit\"`"],
            },
            {
              cellsAr: ["`Uncapitalize<S>`", "`\"UserName\"`", "`\"userName\"`"],
              cellsEn: ["`Uncapitalize<S>`", "`\"UserName\"`", "`\"userName\"`"],
            },
          ],
        },
      },
      {
        title: {
          ar: "2. أنظمة الأحداث المقيَّدة بالأنواع (Typed Event Names)",
          en: "2. Strongly Typed Event Names and Handlers",
        },
        paragraphs: {
          ar: [
            "يمكنك بناء ناقل أحداث (Event Bus) أو مستمع تغييرات يضمن أن اسم الحدث من النمط `` `${keyof T}Changed` `` وأن نوع القيمة الجديدة `newValue` في ردّ النداء يطابق تمامًا نوع الخاصية الأصلية.",
            "يمنع هذا النمط فئة كاملة من الأخطاء الصامتة في التطبيقات التفاعلية مثل الاستماع إلى `\"emialChanged\"` أو معاملة خاصية رقمية كنص.",
          ],
          en: [
            "You can build an event watcher whose event name strictly matches `` `${keyof T}Changed` `` and whose callback receives the exact value type of that changed property.",
            "This eliminates silent bugs such as subscribing to `\"emialChanged\"` or treating a numeric field as a string inside a listener.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type PropChangedEvent<T> = {
  on<K extends string & keyof T>(
    eventName: \`\${K}Changed\`,
    callback: (newValue: T[K]) => void
  ): void;
};

function makeWatched<T extends object>(initial: T): T & PropChangedEvent<T> {
  const listeners = new Map<string, Array<(v: unknown) => void>>();
  return {
    ...initial,
    on(eventName, callback) {
      const list = listeners.get(eventName) ?? [];
      list.push(callback as (v: unknown) => void);
      listeners.set(eventName, list);
      const prop = eventName.slice(0, -"Changed".length) as keyof T;
      callback(initial[prop]);
    },
  };
}

const student = makeWatched({ fullName: "Nadia", score: 94 });
student.on("scoreChanged", (val) => console.log("score:", val));
student.on("fullNameChanged", (val) => console.log("name:", val.toUpperCase()));`,
          explanation: {
            ar: "يربط `on` اسم الحدث بالخاصية الأصلية تلقائيًا، فاستُنتج `val` كـ`number` في الحدث الأول وكـ`string` في الثاني.",
            en: "`on` binds each event literal back to its property key, inferring `val` as `number` for `scoreChanged` and `string` for `fullNameChanged`.",
          },
          expectedOutput: "score: 94\nname: NADIA",
        },
      },
      {
        title: {
          ar: "3. استخلاص معلمات المسارات (Route Parameters) وقت الترجمة",
          en: "3. Compile-Time Route Parameter Extraction",
        },
        paragraphs: {
          ar: [
            "من أقوى تطبيقات القوالب النصية تحليل المسارات الديناميكية عبر `infer`. يفحص النوع التكراري النص بحثًا عن المقطع `:${infer Param}/${infer Rest}`؛ فإذا وجده يلتقط اسم المعلمة ويواصل التحليل في الجزء المتبقي، وإلا يتحقق من آخر مقطع في المسار.",
            "يمنح هذا الأسلوب دوال التوجيه وبناء الروابط (`buildPath`) حماية فورية ضد نسيان معلمة مطلوبة أو تمرير معلمة غير موجودة في المسار.",
          ],
          en: [
            "A standout real-world application of template literals is parsing dynamic URL routes with `infer`. A recursive conditional type matches `:${infer Param}/${infer Rest}`, records `Param`, and continues through `Rest` until hitting the final segment.",
            "Helper functions like `buildPath` then enforce at compile time that callers supply every required route parameter and no extraneous ones.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type ExtractParams<Path extends string> =
  Path extends \`\${string}:\${infer Param}/\${infer Rest}\`
    ? Param | ExtractParams<\`/\${Rest}\`>
    : Path extends \`\${string}:\${infer LastParam}\`
      ? LastParam
      : never;

type RouteParams<Path extends string> = [ExtractParams<Path>] extends [never]
  ? Record<string, never>
  : { [K in ExtractParams<Path>]: string };

function buildPath<P extends string>(template: P, params: RouteParams<P>): string {
  return template.replace(/:([a-zA-Z0-9_]+)/g, (_, key: string) => {
    const raw = (params as Record<string, string>)[key] ?? "";
    return encodeURIComponent(raw);
  });
}

const url = buildPath("/courses/:courseId/lessons/:lessonId", {
  courseId: "ts-201",
  lessonId: "template literals",
});

console.log(url);`,
          explanation: {
            ar: "استخلص النوع `RouteParams` المعلمتَين `courseId` و`lessonId` تلقائيًا، وطبّقت دالة `buildPath` ترميز `encodeURIComponent` وقت التشغيل لحماية المسار.",
            en: "`RouteParams` extracts `courseId` and `lessonId` automatically, while `buildPath` encodes parameter values with `encodeURIComponent` at runtime.",
          },
          expectedOutput: "/courses/ts-201/lessons/template%20literals",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: القوالب النصية لا تطهّر الروابط أو CSS أو SQL",
            en: "Security Warning: Template Literal Types Do Not Sanitize URLs, CSS, or SQL",
          },
          body: {
            ar: "تقييد نوع المسار أو الرمز اللوني عبر القوالب النصية لا يمنع حقن المحارف الخبيثة (مثل `../` Path Traversal أو XSS أو حقن SQL) عند تمرير مدخلات ديناميكية وقت التشغيل. استعمل دائمًا `encodeURIComponent` لبناء الروابط، والاستعلامات المعلَّمة (Parameterized Queries) لقواعد البيانات، وتحقّق من القيم القادمة من المستخدم على الخادم.",
            en: "Typing a route or CSS token with template literals never prevents runtime injection such as path traversal (`../`), XSS, or SQL injection. Always encode dynamic URL segments with `encodeURIComponent`, use parameterized queries for databases, and validate untrusted values on the server.",
          },
        },
      },
      {
        title: {
          ar: "4. رموز التصميم (CSS Design Tokens) وتفادي الانفجار التوافقي",
          en: "4. CSS Design Tokens and Avoiding Combinatorial Explosion",
        },
        paragraphs: {
          ar: [
            "يمكنك نمذجة وحدات CSS ورموز نظام التصميم بدقة مثل `` `${number}${\"px\" | \"rem\" | \"%\"}` `` أو `` `var(--color-${ColorName}-${Shade})` ``. يمنح هذا المطور إكمالًا تلقائيًا ممتازًا ويمنع استخدام مسافات أو ألوان خارج دليل الهوية.",
            "انتبه جيدًا لفخ **الانفجار التوافقي (Combinatorial Explosion)**: إذا دمجت 4 اتحادات كل منها يضم 20 عضوًا في قالب واحد، سينتج `20 × 20 × 20 × 20 = 160,000` عضو! ستُطلق TypeScript الخطأ الشهير `Expression produces a union type that is too complex to represent` (الحد الأقصى للاتحاد قرابة ~100,000 عضو). لتجنب ذلك، استخدم `string` مع بادئة ضيقة أو قسّم النوع إلى أجزاء أصغر.",
          ],
          en: [
            "Template literal types cleanly encode CSS units and design-system tokens such as `` `${number}${\"px\" | \"rem\" | \"%\"}` `` or `` `var(--color-${ColorName}-${Shade})` ``, giving teams instant autocomplete and preventing off-palette values.",
            "Watch out for **combinatorial explosion**: combining four unions of 20 members each yields `160,000` members, triggering `Expression produces a union type that is too complex to represent` (TypeScript limits unions to roughly ~100,000 members). Keep combinations compact or widen one segment to `string` when needed.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type CssUnit = "px" | "rem" | "%";
type SpacingValue = \`\${number}\${CssUnit}\` | "0";

type ColorFamily = "slate" | "blue" | "emerald";
type ColorShade = 100 | 300 | 500 | 700;
type ColorToken = \`var(--color-\${ColorFamily}-\${ColorShade})\`;

// Safe finite union: 3 * 4 = 12 members (fast compiler performance)
interface BadgeStyle {
  padding: SpacingValue;
  background: ColorToken;
}

const badge: BadgeStyle = {
  padding: "0.75rem",
  background: "var(--color-emerald-500)",
};

console.log(badge.padding, badge.background);`,
          explanation: {
            ar: "يولّد `ColorToken` اثني عشر رمزًا لونيًا فقط (3 × 4)، مما يحقق إكمالًا تلقائيًا سريعًا دون الضغط على المترجم.",
            en: "`ColorToken` produces only 12 union members (3 × 4), delivering instant autocomplete with negligible compiler overhead.",
          },
          expectedOutput: "0.75rem var(--color-emerald-500)",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الانفجار التوافقي في اتحادات القوالب النصية الكبيرة",
          en: "Combinatorial Explosion in Multi-Union Template Literals",
        },
        body: {
          ar: "دمج عدة اتحادات كبيرة في قالب واحد يضرب أحجامها معًا، ما يؤدي إلى بطء المحرر أو فشل الترجمة بحد الـ~100,000 عضو. قسّم الأنواع أو استبدل الجزء المفتوح بـ`string` أو `number` عند اللزوم.",
          en: "Interpolating multiple large unions multiplies their cardinalities, degrading editor latency or exceeding TypeScript's union-size ceiling (~100,000 members). Split types or generalize open-ended segments.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن `` `${number}px` `` يرفض القيم غير الصالحة منطقيًا",
          en: "Assuming `` `${number}px` `` Rejects Logically Invalid Values",
        },
        body: {
          ar: "يقبل `` `${number}px` `` القيمة `\"-999px\"` أو `\"0.0001px\"`؛ وإذا أردت التحقق من مدى رقمي معين أو صيغة مدخلات قادمة من الشبكة، فلا غنى عن التحقق وقت التشغيل.",
          en: "`` `${number}px` `` happily accepts `\"-999px\"` or extreme values. Enforce numeric bounds and validate external values at runtime.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "التمرين 1: مولّد أسماء نقاط النهاية (API Endpoint Map)",
          en: "Exercise 1: Generating Typed API Endpoint Keys",
        },
        prompt: {
          ar: "باستخدام اتحاد الأفعال `\"get\" | \"post\"` واتحاد الموارد `\"users\" | \"courses\"`، كوّن نوعًا `EndpointKey` بصيغة `\"GET /users\"` إلى آخره، ثم استعمله كمفاتيح في `Record`.",
          en: "Using methods `\"get\" | \"post\"` and resources `\"users\" | \"courses\"`, compose an `EndpointKey` union formatted like `\"GET /users\"` and use it as keys of a `Record`.",
        },
        requirements: {
          ar: [
            "حوّل اسم الفعل إلى أحرف كبيرة باستخدام `Uppercase`.",
            "تحقق من أن `Record<EndpointKey, boolean>` يجبر على تعريف المفاتيح الأربعة جميعها.",
          ],
          en: [
            "Uppercase the HTTP method via `Uppercase`.",
            "Ensure `Record<EndpointKey, boolean>` requires all four endpoint keys.",
          ],
        },
        hint: {
          ar: "اكتب `` `${Uppercase<Method>} /${Resource}` ``.",
          en: "Write `` `${Uppercase<Method>} /${Resource}` ``.",
        },
        solution: {
          language: "typescript",
          code: `type Method = "get" | "post";
type Resource = "users" | "courses";
type EndpointKey = \`\${Uppercase<Method>} /\${Resource}\`;

const authRequired: Record<EndpointKey, boolean> = {
  "GET /users": true,
  "POST /users": true,
  "GET /courses": false,
  "POST /courses": true,
};`,
          explanation: {
            ar: "يتوسع `EndpointKey` إلى 4 مفاتيح دقيقة، فيكشف المترجم فورًا أي مسار منسي أو خطأ إملائي.",
            en: "`EndpointKey` expands to four exact endpoint strings so TypeScript catches missing routes or typos immediately.",
          },
        },
      },
      {
        title: {
          ar: "التمرين 2: دالة `StripPrefix` باستخدام القوالب النصية و`infer`",
          en: "Exercise 2: Writing `StripPrefix<S, Prefix>` with `infer`",
        },
        prompt: {
          ar: "اكتب نوعًا عامًا `StripPrefix<S extends string, P extends string>` يزيل البادئة `P` من بداية `S` إذا كانت موجودة، ويترك `S` كما هو إن لم تكن موجودة.",
          en: "Write a generic helper `StripPrefix<S extends string, P extends string>` that strips prefix `P` from the start of `S` when present, leaving `S` unchanged otherwise.",
        },
        requirements: {
          ar: [
            "استخدم `infer Rest` في الفرع الشرطي.",
            "اختبره على `\"api_users\"` مع البادئة `\"api_\"` وعلى `\"courses\"` مع البادئة `\"api_\"`.",
          ],
          en: [
            "Use `infer Rest` inside the conditional template literal pattern.",
            "Verify it against `\"api_users\"` (stripping `\"api_\"`) and `\"courses\"` (unchanged).",
          ],
        },
        hint: {
          ar: "طابق `` S extends `${P}${infer Rest}` ? Rest : S ``.",
          en: "Match `` S extends `${P}${infer Rest}` ? Rest : S ``.",
        },
        solution: {
          language: "typescript",
          code: `type StripPrefix<S extends string, P extends string> =
  S extends \`\${P}\${infer Rest}\` ? Rest : S;

type Clean1 = StripPrefix<"api_users", "api_">; // "users"
type Clean2 = StripPrefix<"courses", "api_">;   // "courses"`,
          explanation: {
            ar: "يوضح هذا النوع قوة الجمع بين القوالب النصية و`infer` لإعادة تشكيل السلاسل النصية في وقت الترجمة.",
            en: "This showcases how template literals combine with `infer` for concise compile-time string slicing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أنواع القوالب النصية تقيّد النصوص بأنماط دقيقة وتولّد حاصلًا ديكارتيًا تلقائيًا من الاتحادات.",
      "توفر TypeScript أربعة محوّلات جوهرية لحالة الأحرف: `Uppercase` و`Lowercase` و`Capitalize` و`Uncapitalize`.",
      "الدمج بين القوالب النصية و`infer` يمكّن تحليل معلمات المسارات وبادئات المفاتيح وقت الترجمة.",
      "انتبه للانفجار التوافقي عند ضرب عدة اتحادات كبيرة داخل قالب نصي واحد.",
      "لا تغني القوالب النصية أبدًا عن ترميز الروابط أو تعقيم المدخلات وقت التشغيل.",
    ],
    takeawaysEn: [
      "Template literal types constrain strings to structured patterns and expand unions via Cartesian product.",
      "Use the four intrinsic helpers (`Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`) for compile-time casing.",
      "Combining template literals with `infer` enables compile-time route parsing and prefix stripping.",
      "Guard against combinatorial explosion when multiplying multiple large unions inside one template.",
      "Template literal types never replace runtime URL encoding, sanitization, or input validation.",
    ],
    glossary: [
      {
        term: "Template Literal Type",
        definition: {
          ar: "نوع نصي يُبنى بصيغة backticks مع إدراج أنواع أخرى لتوليد أنماط نصية مصنّفة.",
          en: "A string type written with backticks and interpolated types to produce strongly typed string patterns.",
        },
      },
      {
        term: "Intrinsic String Type",
        definition: {
          ar: "نوع مساعد مدمج داخل نواة المترجم لتحويل حالة الأحرف (`Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`).",
          en: "A compiler-implemented string case transformer (`Uppercase`, `Lowercase`, `Capitalize`, `Uncapitalize`).",
        },
      },
      {
        term: "Cartesian Expansion",
        definition: {
          ar: "توليد جميع التوليفات الممكنة عند دمج اتحادين أو أكثر داخل قالب نصي واحد.",
          en: "Generating every possible combination when interpolating two or more unions into a template literal type.",
        },
      },
      {
        term: "Combinatorial Explosion",
        definition: {
          ar: "تضخم هائل في عدد أعضاء الاتحاد الناتج يؤدي إلى إبطاء المترجم أو تجاوز حده الأقصى.",
          en: "Rapid multiplicative growth in union cardinality that slows down type checking or hits compiler limits.",
        },
      },
      {
        term: "Design Token",
        definition: {
          ar: "ثابت مسمّى لخصائص الواجهة مثل الألوان والمسافات يُفرض استخدامه عبر نظام تصميم موحد.",
          en: "A named constant representing visual attributes like color or spacing enforced across a design system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `type Method = "get" | "post";
type Domain = "courses" | "users";
type RouteKey = \`\${Uppercase<Method>} /\${Domain}\`;

type ExtractParams<Path extends string> =
  Path extends \`\${string}:\${infer Param}/\${infer Rest}\`
    ? Param | ExtractParams<\`/\${Rest}\`>
    : Path extends \`\${string}:\${infer Last}\`
      ? Last
      : never;

function buildUrl<P extends string>(
  template: P,
  params: Record<ExtractParams<P>, string>
): string {
  return template.replace(/:([a-zA-Z0-9_]+)/g, (_, k: string) =>
    encodeURIComponent(params[k as ExtractParams<P>])
  );
}

const key: RouteKey = "GET /courses";
const url = buildUrl("/courses/:courseId/units/:unitId", {
  courseId: "ts-201",
  unitId: "unit-2",
});
console.log(key, "->", url);`,
    quiz: [
      {
        questionAr:
          "كم عدد الأعضاء في الاتحاد الناتج عن `` type T = `${\"a\" | \"b\" | \"c\"}-${1 | 2}` ``؟",
        questionEn:
          "How many members are in `` type T = `${\"a\" | \"b\" | \"c\"}-${1 | 2}` ``?",
        optionsAr: ["3 أعضاء", "5 أعضاء", "6 أعضاء", "9 أعضاء"],
        optionsEn: ["3 members", "5 members", "6 members", "9 members"],
        answer: 2,
        explanationAr:
          "تحسب TypeScript الحاصل الديكارتي `3 × 2 = 6` توليفات: `a-1, a-2, b-1, b-2, c-1, c-2`.",
        explanationEn:
          "TypeScript computes the Cartesian product `3 × 2 = 6` literal strings.",
      },
      {
        questionAr: "أي من الأنواع التالية ليس من المحوّلات الجوهرية المدمجة في TypeScript؟",
        questionEn: "Which of the following is NOT an intrinsic string manipulation type built into TypeScript?",
        optionsAr: [
          "`Uppercase`",
          "`Capitalize`",
          "`CamelCase`",
          "`Uncapitalize`",
        ],
        optionsEn: [
          "`Uppercase`",
          "`Capitalize`",
          "`CamelCase`",
          "`Uncapitalize`",
        ],
        answer: 2,
        explanationAr:
          "المحوّلات الجوهرية الأربع هي `Uppercase` و`Lowercase` و`Capitalize` و`Uncapitalize`؛ ولا يوجد نوع مدمج باسم `CamelCase`.",
        explanationEn:
          "The four intrinsic helpers are `Uppercase`, `Lowercase`, `Capitalize`, and `Uncapitalize`; `CamelCase` is not built in.",
      },
      {
        questionAr: "ما الخطر الرئيسي عند دمج أربعة اتحادات كبيرة كل منها يحوي 20 عضوًا داخل قالب نصي واحد؟",
        questionEn: "What is the main risk of combining four 20-member unions inside one template literal type?",
        optionsAr: [
          "تحوّل الكائنات إلى `null` وقت التشغيل.",
          "انفجار توافقي (160,000 عضو) يبطئ المترجم أو يتجاوز حد تمثيل الاتحادات.",
          "إلغاء فحص `strictNullChecks`.",
          "تضخم حجم ملف CSS النهائي.",
        ],
        optionsEn: [
          "Objects turning into `null` at runtime.",
          "Combinatorial explosion (160,000 members) slowing down tsc or exceeding union representation limits.",
          "Disabling `strictNullChecks`.",
          "Inflating emitted CSS bundle size.",
        ],
        answer: 1,
        explanationAr:
          "`20^4 = 160,000` عضو يتجاوز حد TypeScript للاتحادات (~100,000) فيفشل المترجم في تمثيل النوع.",
        explanationEn:
          "`20^4 = 160,000` exceeds TypeScript's union-size limit (~100,000), causing type-checking failure.",
      },
      {
        questionAr:
          "هل يكفي استخدام `` type SafePath = `/courses/${string}` `` لمنع هجمات Path Traversal مثل `../admin`؟",
        questionEn:
          "Is `` type SafePath = `/courses/${string}` `` sufficient to prevent path traversal attacks like `../admin`?",
        optionsAr: [
          "نعم، لأنه يمنع `..` تلقائيًا.",
          "نعم، لأن القوالب النصية تُنفّذ وقت التشغيل.",
          "لا، لأنه يُمحى وقت الترجمة ويقبل أي نص بعد البادئة؛ يلزم التحقق والترميز وقت التشغيل.",
          "لا، إلا إذا استعملنا `Uppercase` معه.",
        ],
        optionsEn: [
          "Yes, it blocks `..` automatically.",
          "Yes, template literal types enforce security at runtime.",
          "No, it is erased at compile time and accepts any suffix; runtime validation and encoding are required.",
          "No, unless combined with `Uppercase`.",
        ],
        answer: 2,
        explanationAr:
          "يقبل النمط `` `/courses/${string}` `` القيمة `\"/courses/../admin\"`، ويجب التحقق وتطبيع المسارات وترميز المعلمات وقت التشغيل.",
        explanationEn:
          "`` `/courses/${string}` `` still accepts `\"/courses/../admin\"` and disappears at runtime; always validate and encode paths dynamically.",
      },
    ],
  },
];
