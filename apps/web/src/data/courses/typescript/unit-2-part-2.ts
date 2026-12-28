import type { CourseLesson } from "@/data/course-types";

export const tsUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "typescript-modules-declarations",
    titleAr: "الوحدات وملفات التصريح .d.ts",
    titleEn: "Modules and .d.ts Declaration Files",
    summaryAr:
      "فهم التوافق بين ESM وCommonJS، واستخدام import type وverbatimModuleSyntax، وتوليد ملفات .d.ts و.d.ts.map، وكتابة تصاريح لحزم JavaScript غير المصنّفة وتوسيع الوحدات.",
    summaryEn:
      "Master ESM vs CommonJS interop, import type and verbatimModuleSyntax, declaration and declarationMap generation, ambient .d.ts shims for untyped JS packages, @types/* packages, and module augmentation.",
    duration: "100 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/modules.html",
    prerequisitesAr: [
      "إتقان أساسيات نظام الأنواع في TypeScript بما يشمل الواجهات (Interfaces) ومستعارت الأنواع (Type Aliases).",
      "إلمام عملي بنظامي وحدات JavaScript: وحدات ECMAScript ‏(ESM) ووحدات CommonJS ‏(CJS).",
      "معرفة ببنية ملف package.json وخيارات module وmoduleResolution في tsconfig.json.",
    ],
    prerequisitesEn: [
      "Solid grasp of TypeScript fundamentals including interfaces and type aliases.",
      "Working familiarity with JavaScript's two module systems: ECMAScript Modules (ESM) and CommonJS (CJS).",
      "Understanding of package.json structure and module/moduleResolution settings in tsconfig.json.",
    ],
    objectivesAr: [
      "التمييز الدقيق بين سلوك التحميل والتصدير في ESM وCommonJS وضبط خيارات التوافق في TypeScript 5.x.",
      "تطبيق import type وexport type مع verbatimModuleSyntax لمنع تسرب استيرادات الأنواع إلى مخرجات وقت التشغيل.",
      "تهيئة declaration وdeclarationMap لنشر مكتبات TypeScript بتجربة مطوّر متكاملة.",
      "كتابة ملفات تصريح محيطية (.d.ts) آمنة لحزم JavaScript غير المصنّفة دون إخفاء الأخطاء عبر any الشاملة.",
      "استخدام توسيع الوحدات (Module Augmentation) لإضافة خصائص أو دوال إلى مكتبات خارجية بأسلوب آمن.",
    ],
    objectivesEn: [
      "Distinguish ESM and CommonJS export/import semantics and configure interop settings accurately in TypeScript 5.x.",
      "Apply import type and export type with verbatimModuleSyntax to prevent type imports from leaking into runtime emit.",
      "Configure declaration and declarationMap to publish TypeScript libraries with full IDE go-to-definition support.",
      "Author safe ambient .d.ts shims for untyped JavaScript packages without masking bugs behind broad any declarations.",
      "Use module augmentation to extend third-party module types safely without editing node_modules.",
    ],
    explanationAr: [
      "تُعدّ الوحدات (Modules) الآلية الأساسية لتقسيم تطبيقات TypeScript الحديثة إلى ملفات معزولة النطاق تُعلن صراحةً عمّا تستورده وما تصدّره. ومع تعايش نظامين رئيسيين في بيئة JavaScript—هما وحدات ECMAScript القياسية (ESM) التي تعتمد على import/export الثابتة، ووحدات CommonJS القديمة (CJS) التي تعتمد على require/module.exports الديناميكية—تضطلع TypeScript بدور الجسر التحليلي الذي يضمن توافق الأنواع بين العالمين أثناء الترجمة.",
      "في TypeScript 5.x، أصبح ضبط خيار verbatimModuleSyntax من أفضل الممارسات الهندسية. فعند تفعيله، يُلزمك المترجم بوسم كل استيراد أو تصدير يُستخدم كنوع فقط بالكلمة المفتاحية type، مما يجعل قرار الإبقاء على جملة import أو حذفها واضحًا ومباشرًا لأدوات الترجمة السريعة (مثل esbuild وSWC وBabel) ولبيئة Node.js الحديثة التي تدعم تجريد الأنواع مباشرةً.",
      "عند توزيع حزمة مكتوبة بلغة TypeScript أو التعامل مع مكتبة JavaScript خالصة، تبرز أهمية ملفات التصريح (Declaration Files) ذات الامتداد .d.ts. لا تحتوي هذه الملفات على أي شيفرة قابلة للتنفيذ؛ بل تصف البنية العامة فقط (الدوال، الأصناف، الواجهات، المعلمات، القيم المُرجَعة). وتوفّر خريطة المصدر declarationMap رابطًا مباشرًا من ملف .d.ts إلى ملف .ts الأصلي عند استخدام ميزة الانتقال إلى التعريف في المحرر.",
      "في المشاريع الواقعية، كثيرًا ما تضطر إلى استهلاك حزم لا توفر أنواعًا مدمجة أو توسيع أنواع مكتبات شهيرة (مثل إضافة خاصية user إلى كائن Request في إطار خادم). هنا تتكامل ثلاث آليات: تثبيت حزم @types/* الموثوقة من مشروع DefinitelyTyped، وكتابة ملفات تصريح محيطية دقيقة (.d.ts shims) للحزم الخاصة أو غير المصنّفة، واستخدام توسيع الوحدات (declare module) مع الالتزام بعدم تحويل أي وحدة إلى any عشوائي يُسقط ضمانات الأمان.",
    ],
    explanationEn: [
      "Modules are the foundational mechanism for organizing modern TypeScript applications into isolated scopes with explicit imports and exports. Because the JavaScript ecosystem still spans two module systems—static ECMAScript Modules (ESM) using import/export and dynamic CommonJS (CJS) using require/module.exports—TypeScript acts as the compile-time bridge that enforces contract compatibility across both worlds.",
      "In TypeScript 5.x, enabling verbatimModuleSyntax has become a best practice. It requires every type-only import or export to be explicitly marked with the type keyword, making emit decisions deterministic and trivial for single-file transpilers (such as esbuild, SWC, and Babel) as well as native type-stripping runtimes.",
      "When publishing a TypeScript library or consuming plain JavaScript packages, declaration files (.d.ts) become essential. A .d.ts file contains zero executable code—only the public type surface (functions, classes, interfaces, parameters, and return types). Pairing declaration with declarationMap lets consumers jump straight to the original .ts implementation during debugging and navigation.",
      "Real-world engineering frequently requires integrating untyped packages or augmenting third-party library definitions (for example, attaching a typed currentUser property to a framework request object). Three mechanisms handle this cleanly: installing maintained @types/* packages from DefinitelyTyped, authoring narrow ambient .d.ts shims for internal or untyped JS packages, and applying module augmentation via declare module without resorting to blanket any declarations that disable type safety.",
    ],
    sections: [
      {
        title: {
          ar: "1. التوافق بين ESM وCommonJS وضبط حلّ الوحدات",
          en: "1. ESM vs CommonJS Interop and Module Resolution",
        },
        paragraphs: {
          ar: [
            "يعتمد ESM على تحليل ثابت للمسارات ويدعم التصدير الافتراضي (default) والمسماة (named) على حد سواء، ويشترط عند استخدام moduleResolution: \"NodeNext\" تضمين امتداد الملف الفعلي مثل .js حتى لو كان الملف المصدري .ts. في المقابل، يُصدّر CommonJS كائن module.exports واحدًا قد يكون دالة أو كائنًا مسطحًا.",
            "يُفعّل خيار esModuleInterop (وهو جزء من أفضل الإعدادات في NodeNext وbundler) سلوكًا مساعدًا يتيح استيراد حزم CJS عبر import pkg from \"cjs-pkg\" بسلاسة. وتُظهر المصفوفة التالية الفروق الجوهرية بين النظامين وأثر كل منهما في ملفات TypeScript.",
          ],
          en: [
            "ESM resolves module graphs statically, supports both default and named exports, and under moduleResolution: \"NodeNext\" requires explicit runtime extensions such as .js in relative imports even when the source file is .ts. By contrast, CommonJS exports a single module.exports value that may be a function, class, or plain object.",
            "The esModuleInterop option (enabled by default with NodeNext and modern bundler presets) synthesizes helper logic so CJS packages can be imported ergonomically with import pkg from \"cjs-pkg\". The comparison table below summarizes how both formats behave across resolution, exports, and runtime semantics.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Under moduleResolution: "NodeNext"
// Note: import path ends with .js because Node.js resolves the emitted file.
import { formatCourseCode } from "./course-utils.js";

// Consuming a CommonJS package with esModuleInterop: true
// If a CJS module uses "export = createLogger", default import works safely.
export interface Logger {
  info(message: string): void;
  error(message: string): void;
}

export function bootService(logger: Logger, code: string): string {
  const formatted = formatCourseCode(code);
  logger.info(\`Service ready for \${formatted}\`);
  return formatted;
}

// Type-only re-export for clean ESM output
export type { Logger as ServiceLogger };`,
          explanation: {
            ar: "يوضح المثال سبب كتابة الامتداد .js في استيرادات NodeNext النسبية، وكيفية فصل تصدير الواجهة Logger كنوع فقط للحفاظ على نظافة مخرج ESM.",
            en: "Shows why relative imports under NodeNext use the .js runtime extension and how separating type-only re-exports keeps emitted ESM clean.",
          },
          expectedOutput: "Service ready for TS-201",
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين ESM وCommonJS في TypeScript 5.x",
            en: "ESM vs CommonJS Quick Comparison in TypeScript 5.x",
          },
          headers: {
            ar: ["الجانب", "وحدات ESM", "وحدات CommonJS"],
            en: ["Aspect", "ESM", "CommonJS"],
          },
          rows: [
            {
              cellsAr: [
                "صياغة الاستيراد والتصدير",
                "import / export ثابتة",
                "require() / module.exports ديناميكية",
              ],
              cellsEn: [
                "Import / Export Syntax",
                "Static import / export",
                "Dynamic require() / module.exports",
              ],
            },
            {
              cellsAr: [
                "الامتدادات النسبية (NodeNext)",
                "إلزامية (.js / .mjs)",
                "اختيارية غالبًا في CJS التقليدي",
              ],
              cellsEn: [
                "Relative Extensions (NodeNext)",
                "Mandatory (.js / .mjs)",
                "Often optional in legacy CJS",
              ],
            },
            {
              cellsAr: [
                "التحميل",
                "غير متزامن (Asynchronous)",
                "متزامن (Synchronous)",
              ],
              cellsEn: ["Loading Semantics", "Asynchronous", "Synchronous"],
            },
            {
              cellsAr: [
                "دعم Tree Shaking",
                "ممتاز بسبب التحليل الثابت",
                "محدود بسبب الطبيعة الديناميكية",
              ],
              cellsEn: [
                "Tree Shaking Support",
                "Strong due to static analysis",
                "Limited due to dynamic exports",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "2. import type وexport type وخيار verbatimModuleSyntax",
          en: "2. import type, export type, and verbatimModuleSyntax",
        },
        paragraphs: {
          ar: [
            "قبل TypeScript 5.0، كان المترجم يعتمد أحيانًا على خوارزميات استنتاج (Elision) لحذف استيرادات الأنواع تلقائيًا، مما سبب مفاجآت عند استخدام أدوات تحزيم تحوّل كل ملف على حدة أو عند استيراد وحدة لها أثر جانبي (Side Effect). جاء خيار verbatimModuleSyntax ليُبسط القاعدة إلى مبدأ واحد: أي استيراد لا يحمل الكلمة المفتاحية type يبقى في مخرج JavaScript كما هو، وأي استيراد مسبوق بـ type يُحذف بالكامل.",
            "يمنع هذا الأسلوب أيضًا أخطاء وقت التشغيل الناتجة عن محاولة استيراد interface من ملف JavaScript ناتج. كما يمكنك مزج القيم والأنواع في جملة استيراد واحدة باستخدام inline type modifiers مثل import { parseToken, type TokenPayload } from \"./auth.js\".",
          ],
          en: [
            "Before TypeScript 5.0, import elision relied on usage heuristics that could drop side-effectful imports unexpectedly or diverge from single-file transpilers. verbatimModuleSyntax replaces that complexity with a single rule: any import without the type modifier is emitted verbatim, and any import marked with type is erased completely.",
            "This rule also prevents runtime SyntaxErrors caused by trying to import an erased interface from emitted JavaScript. When importing both runtime values and types from the same module, inline type modifiers keep imports concise: import { parseToken, type TokenPayload } from \"./auth.js\".",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Runtime value + inline type modifier in one statement
import { verifySignature, type VerificationResult } from "./crypto.js";

// Pure type import — completely erased at emit time
import type { CourseLesson } from "@/data/course-types";

// Under verbatimModuleSyntax: true, forgetting "type" for CourseLesson
// produces TS1484: 'CourseLesson' is a type and must be imported using a type-only import.
export function summarizeVerification(
  lesson: CourseLesson,
  payload: string,
  signature: string,
): { slug: string; status: VerificationResult["status"] } {
  const result = verifySignature(payload, signature);
  return { slug: lesson.slug, status: result.status };
}

// Re-exporting types explicitly
export type { VerificationResult };`,
          explanation: {
            ar: "مع تفعيل verbatimModuleSyntax، يُجبرك المترجم على التمييز الصريح بين القيم التنفيذية والأنواع في جمل الاستيراد والتصدير.",
            en: "With verbatimModuleSyntax enabled, the compiler enforces an explicit distinction between runtime values and compile-time types.",
          },
          expectedOutput: "{ slug: 'typescript-modules-declarations', status: 'valid' }",
        },
      },
      {
        title: {
          ar: "3. توليد declaration وdeclarationMap لنشر المكتبات",
          en: "3. Generating declaration and declarationMap for Libraries",
        },
        paragraphs: {
          ar: [
            "عند بناء مكتبة أو حزمة مشتركة داخل مستودع Monorepo، لا يكفي إصدار ملفات .js وحدها لأن المستهلكين يحتاجون إلى عقود الأنواع. تفعيل declaration: true يطلب من tsc توليد ملف .d.ts مقابل كل ملف مصدري. كما أن declarationMap: true يُنتج ملف .d.ts.map يتيح لمحرر الشيفرة القفز مباشرةً إلى ملف .ts الأصلي بدلًا من ملف التصريح المختصر.",
            "يُفضَّل أيضًا تفعيل isolatedDeclarations (المتوفر في TypeScript 5.5+) في الفرق الكبيرة، لأنه يضمن أن كل دالة أو قيمة مصدّرة تحتوي على تعليق نوع صريح، مما يسمح بتوليد ملفات .d.ts بالتوازي بسرعة فائقة دون تشغيل محلل الأنواع الكامل على كامل المستودع.",
          ],
          en: [
            "When publishing a library or sharing an internal package inside a monorepo, emitting .js alone strips away the type contracts consumers rely on. Enabling declaration: true instructs tsc to emit a matching .d.ts file for every source module, while declarationMap: true generates .d.ts.map source maps so IDE go-to-definition lands directly in the original .ts implementation.",
            "For large teams, enabling isolatedDeclarations (TypeScript 5.5+) ensures exported functions and values carry explicit type annotations, enabling ultra-fast parallel .d.ts generation by third-party tools without running the full type checker across the entire module graph.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Example tsconfig.build.json snippet for a publishable package:
// {
//   "compilerOptions": {
//     "declaration": true,
//     "declarationMap": true,
//     "emitDeclarationOnly": false,
//     "outDir": "./dist",
//     "rootDir": "./src",
//     "verbatimModuleSyntax": true
//   }
// }

// Source file: src/slugify.ts
export function slugifyTitle(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Emitted declaration: dist/slugify.d.ts
// export declare function slugifyTitle(input: string): string;
// //# sourceMappingURL=slugify.d.ts.map`,
          explanation: {
            ar: "يبين المثال التطابق بين ملف المصدر src/slugify.ts وملف التصريح الناتج dist/slugify.d.ts المزوّد بخريطة مصدر declarationMap.",
            en: "Illustrates the relationship between src/slugify.ts and its emitted dist/slugify.d.ts linked via declarationMap.",
          },
          expectedOutput: "modules-and-declarations",
        },
      },
      {
        title: {
          ar: "4. حزم @types/* وملفات .d.ts المحيطية وتوسيع الوحدات",
          en: "4. @types/* Packages, Ambient .d.ts Shims, and Module Augmentation",
        },
        paragraphs: {
          ar: [
            "إذا استهلكت مكتبة JavaScript شهيرة لا تضم ملفات .d.ts داخلها، فابحث أولًا عن حزمة التعريفات الرسمية ضمن نطاق @types/* (مثل @types/node أو @types/pg) وثبتها كـ devDependency. أما للحزم الداخلية أو الصغيرة التي لا تملك @types/*، فيمكنك كتابة ملف تصريح محيطي مثل src/types/legacy-slug.d.ts يعلن الدوال المستخدمة فعليًا بتحديد صارم.",
            "يسمح توسيع الوحدات (Module Augmentation) بتوسيع أنواع مكتبة قائمة دون تعديل مجلد node_modules. يتم ذلك عبر استيراد الوحدة ثم فتح declare module بنفس المسار مع interface أو دالة جديدة. تذكّر أن الملف الذي يحتوي على import أو export في مستواه الأعلى يُعد وحدة، مما يمنع تلوث النطاق العام.",
          ],
          en: [
            "When consuming a popular JavaScript package without bundled types, first install its maintained DefinitelyTyped definitions from @types/* (such as @types/node or @types/pg) as a devDependency. For internal or niche untyped packages, author a minimal ambient shim file (for example, src/types/legacy-slug.d.ts) that accurately types only the APIs you actually call.",
            "Module augmentation lets you extend existing library types without patching node_modules. Import the target module first so TypeScript treats your file as a module rather than a global script, then reopen the module with declare module using the exact module specifier and merge new interface members cleanly.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// 1) Ambient .d.ts shim for an untyped internal JS package
declare module "legacy-grade-calc" {
  export interface GradeInput {
    readonly score: number;
    readonly maxScore: number;
  }

  export type LetterGrade = "A" | "B" | "C" | "D" | "F";

  export function computeLetterGrade(input: GradeInput): LetterGrade;
}

// 2) Module augmentation for a hypothetical framework request context
import "http-context-lib";

declare module "http-context-lib" {
  export interface RequestContext {
    readonly requestId: string;
    readonly authenticatedUserId?: string;
  }
}`,
          explanation: {
            ar: "الجزء الأول يصوغ عقدًا دقيقًا لمكتبة JS غير مصنّفة بدلًا من declare module \"legacy-grade-calc\"; الذي يحولها إلى any، والثاني يوسّع RequestContext بأمان.",
            en: "The first block defines a strict contract for an untyped JS package instead of a bare untyped module declaration, while the second safely augments RequestContext.",
          },
          expectedOutput: "Compile-time declaration only (no runtime output)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا تُخفِ غياب الأنواع عبر any الشاملة في .d.ts",
            en: "Security Note: Avoid Blanket any Declarations in .d.ts Shims",
          },
          body: {
            ar: "كتابة تصريح مختصر مثل declare module \"some-untyped-pkg\"; تجعل كل ما يُستورد من الحزمة من النوع any، مما يعطّل فحص الأنواع ويسمح بتمرير مدخلات غير متحقَّق منها أو كائنات مشبوهة إلى مسارات حساسة (مثل الاستعلامات أو المصادقة). ابدأ دائمًا بـ unknown في حدود الثقة وضيّق الأنواع تدريجيًا للواجهات التي تستخدمها فعليًا فقط.",
            en: "Writing a bare ambient declaration like declare module \"some-untyped-pkg\"; types every import from that package as any. This silently disables type checking and lets unvalidated inputs flow straight into sensitive paths such as authentication or database queries. Default unknown parameters to unknown and type only the exact surface your code consumes.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الخلط بين امتداد الملف المصدري .ts والامتداد المطلوب في NodeNext",
          en: "Using .ts Extensions Instead of .js in NodeNext Imports",
        },
        body: {
          ar: "عند تفعيل moduleResolution: \"NodeNext\"، يرفض المترجم استيرادًا مثل import { x } from \"./x.ts\" لأن Node.js سيبحث وقت التشغيل عن الملف المترجَم ./x.js. اكتب المسار النسبي بامتداد .js دائمًا عند الاستهداف المباشر لـ Node.js.",
          en: "Under moduleResolution: \"NodeNext\", TypeScript rejects import { x } from \"./x.ts\" because Node.js resolves the emitted ./x.js file at runtime. Always reference relative paths with .js when targeting native Node.js ESM.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تحويل ملف .d.ts إلى سكربت عام بالخطأ",
          en: "Accidentally Turning a .d.ts File into a Global Script",
        },
        body: {
          ar: "إذا أنشأت ملف .d.ts لتوسيع وحدة خارجية ونسيت وضع جملة import أو export في المستوى الأعلى، فسيعتبره المترجم ملف سكربت عام (Global Script) وقد يستبدل تعريف المكتبة الأصلي بدلًا من دمجه.",
          en: "If you author a .d.ts file intended for module augmentation but omit any top-level import or export statement, TypeScript treats the file as an ambient global script and can overwrite the original module declaration instead of merging with it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل استيرادات وحدة لتوافق verbatimModuleSyntax",
          en: "Exercise 1: Refactor Imports for verbatimModuleSyntax",
        },
        prompt: {
          ar: "لديك وحدة تستورد دالة تنفيذية وواجهتين نوعيتين من ملف ./auth.js، وتعيد تصدير إحدى الواجهات. أعد كتابة الاستيراد والتصدير لتتوافق تمامًا مع verbatimModuleSyntax: true.",
          en: "A module imports one runtime function and two type interfaces from ./auth.js and re-exports one of the interfaces. Refactor the import and export statements so they pass verbatimModuleSyntax: true with zero compiler errors.",
        },
        requirements: {
          ar: [
            "استخدم inline type modifier مع القيمة التنفيذية في جملة الاستيراد الواحدة.",
            "استخدم export type لإعادة تصدير الواجهة المستخدمة كنوع فقط.",
            "تأكد من تضمين امتداد .js في المسار النسبي.",
          ],
          en: [
            "Use an inline type modifier alongside the runtime value in a single import statement.",
            "Use export type to re-export the type-only interface.",
            "Include the .js extension on the relative specifier.",
          ],
        },
        hint: {
          ar: "تُكتب الصياغة المدمجة على الشكل: import { runtimeFn, type TypeA, type TypeB } from \"./auth.js\";.",
          en: "Inline type imports follow the syntax: import { runtimeFn, type TypeA, type TypeB } from \"./auth.js\";.",
        },
        solution: {
          language: "typescript",
          code: `import {
  verifySessionToken,
  type SessionPayload,
  type AuthError,
} from "./auth.js";

export function checkAccess(token: string): SessionPayload | AuthError {
  return verifySessionToken(token);
}

export type { SessionPayload };`,
          explanation: {
            ar: "يُبقي المترجم على استيراد verifySessionToken فقط وقت التشغيل ويحذف SessionPayload وAuthError بالكامل، مع إعادة تصدير آمنة للنوع.",
            en: "The compiler preserves only verifySessionToken at runtime and strips SessionPayload and AuthError completely, while safely re-exporting the type.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: كتابة ملف تصريح محيطي آمن لمكتبة غير مصنّفة",
          en: "Exercise 2: Write a Strict Ambient Shim for an Untyped Package",
        },
        prompt: {
          ar: "اكتب ملف تصريح محيطي لحزمة اسمها \"sanad-hash\" توفر دالتين: hashPassword(plain: string, rounds?: number) تعيد Promise<string>، وverifyPassword(plain: string, digest: string) تعيد Promise<boolean>.",
          en: "Author an ambient declaration shim for a package named \"sanad-hash\" that exports two functions: hashPassword(plain: string, rounds?: number) returning Promise<string>, and verifyPassword(plain: string, digest: string) returning Promise<boolean>.",
        },
        requirements: {
          ar: [
            "لا تستخدم any في أي معلمة أو قيمة مُرجعة.",
            "اجعل rounds معلمة اختيارية من النوع number.",
            "ضمّن أنواعًا واضحة لوسم خيارات التشفير إن رغبت بتوسيعها لاحقًا.",
          ],
          en: [
            "Do not use any for any parameter or return type.",
            "Make rounds an optional parameter of type number.",
            "Keep the module declaration scoped cleanly with declare module \"sanad-hash\".",
          ],
        },
        hint: {
          ar: "استخدم declare module \"sanad-hash\" { export function ... } مع توقيع Promise الصريح.",
          en: "Use declare module \"sanad-hash\" { export function ... } with explicit Promise return types.",
        },
        solution: {
          language: "typescript",
          code: `declare module "sanad-hash" {
  export function hashPassword(
    plain: string,
    rounds?: number,
  ): Promise<string>;

  export function verifyPassword(
    plain: string,
    digest: string,
  ): Promise<boolean>;
}`,
          explanation: {
            ar: "يوفر التصريح المحيطي توقيعًا صارمًا دون تسريب any إلى مسارات المصادقة.",
            en: "This ambient shim provides strict type contracts without leaking any into authentication code.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اضبط module وmoduleResolution ليتطابقا مع بيئة التشغيل الفعلية (NodeNext لـ Node.js وbundler لأدوات التحزيم).",
      "فعّل verbatimModuleSyntax وميّز كل استيراد أو تصدير نوعي بالكلمة المفتاحية type.",
      "فعّل declaration وdeclarationMap عند بناء مكتبات مشتركة لضمان أفضل تجربة تطوير للمستهلكين.",
      "فضّل حزم @types/* الرسمية أو تصاريح .d.ts ضيقة وصارمة بدلًا من declare module غير المصنّفة التي تُنتج any.",
      "استخدم Module Augmentation لإضافة خصائص جديدة لأنواع مكتبات خارجية مع إبقاء الملف كوحدة عبر import.",
    ],
    takeawaysEn: [
      "Match module and moduleResolution to the real runtime target (NodeNext for Node.js, bundler for modern bundlers).",
      "Enable verbatimModuleSyntax and mark every type-only import and export explicitly with type.",
      "Enable declaration and declarationMap when authoring shared libraries to give consumers full IDE navigation.",
      "Prefer maintained @types/* packages or narrow, strictly typed .d.ts shims over blanket any declarations.",
      "Use module augmentation to extend third-party module types safely while ensuring the file remains a module.",
    ],
    glossary: [
      {
        term: "Declaration File (.d.ts)",
        definition: {
          ar: "ملف يصف عقود الأنواع العامة لوحدة أو مكتبة دون احتوائه على شيفرة قابلة للتنفيذ.",
          en: "A file that describes the public type contracts of a module or library without containing executable runtime code.",
        },
      },
      {
        term: "verbatimModuleSyntax",
        definition: {
          ar: "خيار في tsconfig.json يُلزم بوسم استيرادات وتصديرات الأنواع صراحةً بـ type، ويحذفها حرفيًا عند الترجمة.",
          en: "A tsconfig.json flag requiring explicit type modifiers on type-only imports/exports so emit elision is completely deterministic.",
        },
      },
      {
        term: "Ambient Module",
        definition: {
          ar: "تصريح نوعي يُعرَّف عبر declare module لوصف مكتبة JavaScript خارجية تفتقر إلى أنواع مدمجة.",
          en: "A type-only declaration using declare module to describe an external JavaScript package that lacks bundled types.",
        },
      },
      {
        term: "Module Augmentation",
        definition: {
          ar: "آلية دمج تصاريح لإضافة خصائص أو دوال جديدة إلى وحدة خارجية دون تعديل ملفاتها الأصلية.",
          en: "A declaration-merging technique for adding new properties or functions to an existing module without editing its source.",
        },
      },
      {
        term: "declarationMap",
        definition: {
          ar: "ملف خريطة (.d.ts.map) يربط عناصر ملف التصريح بأسطر الشيفرة المصدرية الأصلية في ملف .ts.",
          en: "A source-map file (.d.ts.map) mapping declaration symbols back to their original .ts source lines.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Demonstrates clean type-only module authoring and augmentation concepts
export interface ModuleManifest {
  readonly name: string;
  readonly format: "esm" | "cjs";
  readonly hasDeclarations: boolean;
}

export function validateManifest(manifest: ModuleManifest): string {
  const mode = manifest.format.toUpperCase();
  const typesStatus = manifest.hasDeclarations ? "typed" : "needs .d.ts shim";
  return \`\${manifest.name} [\${mode}] — \${typesStatus}\`;
}

const sample: ModuleManifest = {
  name: "@sanad/core",
  format: "esm",
  hasDeclarations: true,
};

console.log(validateManifest(sample));`,
    quiz: [
      {
        questionAr:
          "ما الهدف الرئيسي من تفعيل خيار verbatimModuleSyntax في TypeScript 5.x؟",
        questionEn:
          "What is the primary purpose of enabling verbatimModuleSyntax in TypeScript 5.x?",
        optionsAr: [
          "تحويل جميع وحدات CommonJS تلقائيًا إلى ESM وقت التشغيل",
          "إلزام المبرمج بوسم استيرادات وتصديرات الأنواع بـ type لجعل الحذف وقت الترجمة حتميًا",
          "ضغط ملفات JavaScript الناتجة وإزالة التعليقات",
          "تعطيل فحص الأنواع في ملفات .d.ts",
        ],
        optionsEn: [
          "Automatically converting all CommonJS modules into ESM at runtime",
          "Requiring explicit type modifiers on type-only imports/exports so emit elision is deterministic",
          "Minifying emitted JavaScript files and stripping comments",
          "Disabling type checking inside .d.ts declaration files",
        ],
        answer: 1,
        explanationAr:
          "يُلزم verbatimModuleSyntax بكتابة import type / export type للأنواع فقط، ما يمنع غموض حذف الاستيرادات لدى أدوات التحزيم.",
        explanationEn:
          "verbatimModuleSyntax enforces explicit type modifiers on type-only imports and exports so transpilers can erase them unambiguously.",
      },
      {
        questionAr:
          "عند استخدام moduleResolution: \"NodeNext\" في مشروع ESM، أي مسار استيراد نسبي صحيح لملف مصدري اسمه utils.ts؟",
        questionEn:
          "When using moduleResolution: \"NodeNext\" in an ESM project, which relative import path is valid for a source file named utils.ts?",
        optionsAr: [
          "import { fn } from \"./utils\"",
          "import { fn } from \"./utils.ts\"",
          "import { fn } from \"./utils.js\"",
          "import { fn } from \"./utils.d.ts\"",
        ],
        optionsEn: [
          "import { fn } from \"./utils\"",
          "import { fn } from \"./utils.ts\"",
          "import { fn } from \"./utils.js\"",
          "import { fn } from \"./utils.d.ts\"",
        ],
        answer: 2,
        explanationAr:
          "تتطلب NodeNext استخدام الامتداد الذي سيُحل وقت التشغيل (.js) حتى وإن كان الملف المصدري .ts.",
        explanationEn:
          "NodeNext requires the runtime extension (.js) in relative specifiers even though the source file is .ts.",
      },
      {
        questionAr:
          "ما المخاطرة الأمنية والهندسية في كتابة declare module \"untyped-pkg\"; دون جسم للوحدة؟",
        questionEn:
          "What is the main safety and security risk of writing a bare declare module \"untyped-pkg\"; shim?",
        optionsAr: [
          "تمنع الحزمة من العمل على أنظمة Linux",
          "تُصنّف كل ما يُستورد من الحزمة كـ any مما يعطّل فحص الأنواع ويسمح بتسرب بيانات غير متحقَّق منها",
          "تزيد حجم حزمة JavaScript النهائية بمقدار الضعف",
          "تُجبر المترجم على توليد ملفات .d.ts.map تلقائيًا",
        ],
        optionsEn: [
          "It prevents the package from running on Linux",
          "It types all imports from the package as any, disabling type checks and letting unvalidated data flow silently",
          "It doubles the size of the emitted JavaScript bundle",
          "It forces the compiler to emit .d.ts.map files automatically",
        ],
        answer: 1,
        explanationAr:
          "التصريح الفارغ يُعامل كل استيراد كـ any، وهو ما يُسقط ضمانات الأمان التحليلية عند حدود المكتبات الخارجية.",
        explanationEn:
          "A bare ambient module declaration types every import as any, silently stripping static type safety at package boundaries.",
      },
      {
        questionAr:
          "ما الفائدة العملية من تفعيل declarationMap إلى جانب declaration عند نشر مكتبة TypeScript؟",
        questionEn:
          "What practical benefit does enabling declarationMap alongside declaration provide for library consumers?",
        optionsAr: [
          "تسريع تنفيذ الدوال داخل المتصفح",
          "توفير ربط مباشر في المحرر من ملف .d.ts إلى الشيفرة المصدرية الأصلية .ts",
          "التحقق من صحة JSON القادمة من الشبكة وقت التشغيل",
          "استبدال الحاجة إلى ملف package.json",
        ],
        optionsEn: [
          "Faster runtime execution inside the browser",
          "Allowing IDE go-to-definition to jump from .d.ts declarations directly to the original .ts source",
          "Validating network JSON payloads at runtime",
          "Eliminating the need for a package.json file",
        ],
        answer: 1,
        explanationAr:
          "تربط ملفات .d.ts.map التصاريح بأسطر المصدر الأصلي، مما يحسّن تجربة التطوير والتنقيح داخل المحرر.",
        explanationEn:
          "Declaration maps link .d.ts declarations back to original .ts source lines, improving navigation and debugging.",
      },
    ],
  },
  {
    slug: "typescript-enums-as-const",
    titleAr: "enum مقابل as const والأنواع الحرفية",
    titleEn: "enum vs as const and Literal Unions",
    summaryAr:
      "مقارنة علمية بين numeric وstring enums، وفهم مفاجآت الخريطة العكسية ومخاطر const enum مع أدوات التحزيم، وإتقان نمط as const ومشغل satisfies لجداول الإعدادات.",
    summaryEn:
      "Compare numeric and string enums, diagnose reverse mapping surprises and const enum bundler pitfalls, and master the as const object pattern with satisfies for configuration tables.",
    duration: "95 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/enums.html",
    prerequisitesAr: [
      "فهم الأنواع الحرفية (Literal Types) وأنواع الاتحاد (Union Types) في TypeScript.",
      "معرفة أساسية بكيفية محو الأنواع (Type Erasure) أثناء الترجمة إلى JavaScript.",
    ],
    prerequisitesEn: [
      "Understanding of literal types and union types in TypeScript.",
      "Basic familiarity with compile-time type erasure when emitting JavaScript.",
    ],
    objectivesAr: [
      "التمييز بين التعدادات الرقمية (Numeric Enums) والتعدادات النصية (String Enums) وأثر كل منهما في الشيفرة المترجمة.",
      "تشخيص مخاطر الخريطة العكسية (Reverse Mapping) في التعدادات الرقمية ومخاطر const enum مع isolatedModules.",
      "تطبيق نمط كائن as const مع اتحاد حرفي مشتق كبديل خفيف ومتوافق مع معيار ECMAScript.",
      "استخدام مشغّل satisfies في TypeScript 4.9+/5.x للتحقق من جداول الإعدادات دون فقدان دقة الأنواع الحرفية.",
    ],
    objectivesEn: [
      "Differentiate numeric and string enums and inspect the runtime JavaScript emitted for each.",
      "Identify reverse mapping surprises in numeric enums and const enum pitfalls under isolatedModules and bundlers.",
      "Implement the as const object pattern with derived literal unions as a lightweight, ECMAScript-standard alternative.",
      "Use the satisfies operator to validate configuration tables while preserving narrow literal inference.",
    ],
    explanationAr: [
      "تُعدّ التعدادات (enums) واحدة من الميزات القليلة في TypeScript التي لا تُمحى بالكامل وقت الترجمة، بل تُنتج كائنًا فعليًا في شيفرة JavaScript الناتجة. وقد أثار ذلك جدلًا معماريًا طويلًا في مجتمع TypeScript 5.x بين من يفضّلها لتنظيم الثوابت المترابطة ومن يختار أنماطًا تتوافق تمامًا مع JavaScript القياسية.",
      "المشكلة الجوهرية في التعداد الرقمي (Numeric Enum) هي توليد خريطة عكسية (Reverse Mapping) تربط الرقم باسم المفتاح، مما يؤدي إلى تضاعف عدد المفاتيح عند استدعاء Object.keys() أو عند التحويل إلى JSON، فضلًا عن سلوكيات تساهلية تاريخية في قبول بعض الأرقام خارج نطاق القيم المعرّفة في الإصدارات القديمة.",
      "أما const enum، فرغم أنها تحاول حذف الكائن وقت التشغيل عبر استبدال القيم مباشرةً (Inlining)، إلا أنها تتعارض مع خيار isolatedModules وتسبب أعطالًا صامتة أو أخطاء ترجمة مع أدوات البناء الحديثة التي تعالج كل ملف على حدة (مثل esbuild وSWC وNext.js وBabel)، وخصوصًا عند تصديرها من مكتبة خارجية.",
      "لذلك، يتجه معظم فرق الهندسة الحديثة إلى نمط كائن as const المقترن بأنواع الاتحاد الحرفية المشتقة: export type Role = (typeof Roles)[keyof typeof Roles]. يمنحك هذا النمط صفر عبء إضافي من مترجم TypeScript، وتوافقًا كاملًا مع Node.js وأدوات التحزيم، وتضييقًا استثنائيًا عند جمعه مع مشغّل satisfies في جداول الإعدادات والصلاحيات.",
    ],
    explanationEn: [
      "Unlike interfaces and type aliases, TypeScript enums are one of the few language features that emit actual runtime JavaScript objects rather than vanishing completely during compilation. This makes enum design an important architectural decision in TypeScript 5.x.",
      "Numeric enums introduce reverse mapping—keys map to numbers and numbers map back to key names inside the same emitted object. Calling Object.keys() or iterating over a numeric enum returns twice as many entries as expected, which routinely surprises developers working with dropdown options, serialization, or validation checks.",
      "const enum attempts to eliminate that runtime object by inlining literal values at call sites. However, cross-file inlining breaks single-file compilation guarantees enforced by isolatedModules and fails or behaves inconsistently across modern transpilers (such as esbuild, SWC, Next.js, and Babel) and published npm libraries.",
      "Consequently, modern TypeScript teams strongly favor the as const object pattern combined with a derived literal union type: export type Role = (typeof Roles)[keyof typeof Roles]. It stays 100% aligned with standard ECMAScript, adds zero compiler-synthesized runtime wrappers, and pairs cleanly with the satisfies operator for strongly validated yet narrowly inferred configuration tables.",
    ],
    sections: [
      {
        title: {
          ar: "1. التعداد الرقمي مقابل النصي ومفاجأة الخريطة العكسية",
          en: "1. Numeric vs String Enums and the Reverse Mapping Surprise",
        },
        paragraphs: {
          ar: [
            "عند تعريف enum رقمي بدون قيم نصية صريحة، يُولّد المترجم دالة فورية الاستدعاء (IIFE) تُسند الاسم إلى الرقم والرقم إلى الاسم في الكائن نفسه. وبالتالي فإن HttpStatus.OK يساوي 200، كما أن HttpStatus[200] يساوي \"OK\".",
            "على النقيض، لا تُولّد التعدادات النصية (String Enums) خريطة عكسية، ما يجعل قيمها أوضح في السجلات (Logs) وأكثر أمانًا عند التكرار على مفاتيحها. ومع ذلك، يظل التعداد النصي اسميًا (Nominal) في نظام الأنواع، مما يمنع تمرير السلسلة الحرفية \"admin\" مباشرةً إلى دالة تتوقع UserRole.Admin.",
          ],
          en: [
            "When you declare a numeric enum without string initializers, tsc emits an IIFE that assigns both name-to-number and number-to-name entries on the same object. Thus HttpStatus.OK equals 200 and HttpStatus[200] equals \"OK\".",
            "String enums omit reverse mapping, making logs more readable and Object.keys() predictable. However, enums remain nominally typed in TypeScript—you cannot pass the plain literal \"admin\" to a function expecting UserRole.Admin without referencing the enum member directly.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `enum NumericStatus {
  Draft = 0,
  Published = 1,
  Archived = 2,
}

// Surprise: reverse mapping doubles Object.keys() length!
console.log(Object.keys(NumericStatus));
// ["0", "1", "2", "Draft", "Published", "Archived"]
console.log(NumericStatus[1]); // "Published"

enum StringRole {
  Student = "student",
  Instructor = "instructor",
  Admin = "admin",
}

// No reverse mapping for string enums
console.log(Object.keys(StringRole));
// ["Student", "Instructor", "Admin"]

// Nominal restriction:
function requireRole(role: StringRole): string {
  return \`Granted: \${role}\`;
}
console.log(requireRole(StringRole.Instructor));
// requireRole("instructor"); // Error TS2345: not assignable to StringRole`,
          explanation: {
            ar: "يوضح المثال تضاعف مفاتيح NumericStatus بسبب الخريطة العكسية، وقيد التصنيف الاسمي في StringRole الذي يرفض السلسلة الحرفية المباشرة.",
            en: "Demonstrates how reverse mapping doubles NumericStatus keys and how nominal typing in StringRole rejects a raw string literal.",
          },
          expectedOutput: `["0", "1", "2", "Draft", "Published", "Archived"]\n"Published"\n["Student", "Instructor", "Admin"]\n"Granted: instructor"`,
        },
      },
      {
        title: {
          ar: "2. مخاطر const enum مع isolatedModules وأدوات التحزيم",
          en: "2. const enum Pitfalls with isolatedModules and Bundlers",
        },
        paragraphs: {
          ar: [
            "يبدو const enum جذابًا للوهلة الأولى لأنه يُدمج القيم الحرفية مباشرةً وقت الترجمة دون إصدار كائن في JavaScript. غير أن هذا الدمج يعتمد على قراءة المترجم للتعريف الأصلي عبر عدة ملفات دفعة واحدة.",
            "عند استخدام أدوات حديثة تعالج كل ملف بمعزل عن الآخر (مثل Next.js/SWC وesbuild وBabel) أو عند تفعيل isolatedModules: true، تفشل عملية الدمج أو ينتج خطأ وقت التشغيل ReferenceError إذا لم يتوفر الكائن الفعلي. يوضح الجدول أدناه مقارنة هندسية شاملة بين الخيارات الثلاثة.",
          ],
          en: [
            "const enum looks tempting because it erases the enum object by inlining literal values at every call site. However, cross-file inlining requires whole-program type analysis.",
            "Single-file transpilers (such as SWC/Next.js, esbuild, and Babel) and projects with isolatedModules: true cannot safely inline values imported from another module, resulting in build errors or runtime ReferenceErrors—especially across published packages. The table below compares all three approaches.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Risky pattern in libraries or isolatedModules / SWC / esbuild setups:
const enum Direction {
  North = "N",
  South = "S",
}

// Under plain tsc, this emits: const heading = "N" /* Direction.North */;
// Under single-file transpilers or external .d.ts consumers,
// const enum can fail with TS2748 or emit invalid runtime lookups.
const heading = Direction.North;
console.log(heading);`,
          explanation: {
            ar: "رغم عمل const enum محليًا في ملف واحد، فإن تصديره عبر حزم أو ترجمته عبر isolatedModules يسبب مشاكل توافق واسعة.",
            en: "Although const enum compiles inside a single file, exporting it across packages or under isolatedModules triggers widespread compatibility issues.",
          },
          expectedOutput: "N",
        },
        table: {
          title: {
            ar: "مقارنة بين enum وconst enum وas const مع الاتحاد الحرفي",
            en: "Comparison: enum vs const enum vs as const Literal Unions",
          },
          headers: {
            ar: ["المعيار", "enum (رقمي/نصي)", "const enum", "كائن as const"],
            en: ["Criterion", "enum (numeric/string)", "const enum", "as const Object"],
          },
          rows: [
            {
              cellsAr: [
                "توافق JavaScript القياسية",
                "ميزة خاصة بـ TypeScript",
                "ميزة خاصة بـ TypeScript",
                "قياسي 100% (ECMAScript)",
              ],
              cellsEn: [
                "Standard JS Compatibility",
                "TypeScript-only extension",
                "TypeScript-only extension",
                "100% standard ECMAScript",
              ],
            },
            {
              cellsAr: [
                "التوافق مع isolatedModules",
                "مدعوم",
                "غير موثوق / مرفوض غالبًا",
                "مدعوم بالكامل",
              ],
              cellsEn: [
                "isolatedModules Support",
                "Supported",
                "Problematic / often disallowed",
                "Fully supported",
              ],
            },
            {
              cellsAr: [
                "الخريطة العكسية",
                "نعم (في الرقمي فقط)",
                "لا",
                "لا (مفاتيح وقيم صريحة فقط)",
              ],
              cellsEn: [
                "Reverse Mapping",
                "Yes (numeric only)",
                "No",
                "No (explicit keys and values only)",
              ],
            },
            {
              cellsAr: [
                "قبول القيمة الحرفية مباشرةً",
                "لا (تصنيف اسمي)",
                "لا (تصنيف اسمي)",
                "نعم (تصنيف بنيوي مرن)",
              ],
              cellsEn: [
                "Accepts Raw Literal Values",
                "No (nominal)",
                "No (nominal)",
                "Yes (structural literal union)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "3. نمط as const المشتق للثوابت والاتحادات الحرفية",
          en: "3. The as const Object Pattern and Derived Literal Unions",
        },
        paragraphs: {
          ar: [
            "يُجمّد مؤكد الثبات as const جميع خصائص الكائن كخصائص للقراءة فقط (readonly) ويضيّق أنواع قيمها من string أو number العامة إلى القيم الحرفية الدقيقة نفسها (مثل \"student\" بدلًا من string).",
            "بعد ذلك نشتق نوع الاتحاد مباشرةً من القيم باستخدام (typeof Roles)[keyof typeof Roles]. وبذلك تحصل على مصدر حقيقة واحد (Single Source of Truth) يوفّر القيم وقت التشغيل، والأنواع وقت الترجمة، وإكمالًا تلقائيًا ممتازًا، وقبولًا طبيعيًا للقيم القادمة من JSON بعد التحقق منها.",
          ],
          en: [
            "The as const assertion marks every property on an object literal as readonly and narrows its inferred type from broad primitives (string or number) down to exact literal types (such as \"student\" instead of string).",
            "You then derive the union type directly from the object's values via (typeof Roles)[keyof typeof Roles]. This yields a single source of truth that supplies runtime values, compile-time types, crisp autocomplete, and seamless interoperability with validated JSON literals.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `export const CourseStatus = {
  Draft: "draft",
  Review: "review",
  Published: "published",
  Archived: "archived",
} as const;

export type CourseStatus = (typeof CourseStatus)[keyof typeof CourseStatus];
// Inferred as: "draft" | "review" | "published" | "archived"

export function canEnroll(status: CourseStatus): boolean {
  return status === CourseStatus.Published;
}

console.log(canEnroll(CourseStatus.Published)); // true
console.log(canEnroll("draft")); // true compiles cleanly — no nominal friction!
console.log(Object.values(CourseStatus)); // ["draft", "review", "published", "archived"]`,
          explanation: {
            ar: "لاحظ تطابق اسم الكائن CourseStatus واسم النوع المشتق في فضاءي القيم والأنواع، مما يتيح كتابة CourseStatus.Published ووضع CourseStatus في تعليقات الأنواع بانسجام تام.",
            en: "Notice that CourseStatus lives harmoniously in both the value namespace (CourseStatus.Published) and the type namespace (status: CourseStatus).",
          },
          expectedOutput: `true\nfalse\n["draft", "review", "published", "archived"]`,
        },
      },
      {
        title: {
          ar: "4. مشغّل satisfies للتحقق من جداول الإعدادات دون توسيع الأنواع",
          en: "4. The satisfies Operator for Validated Config Tables",
        },
        paragraphs: {
          ar: [
            "عند تعريف جدول إعدادات يربط كل حالة أو دور بمعلومات مثل اللون ودرجة الأولوية، فإن إضافة تعليق نوع عام مثل Record<CourseStatus, StatusMeta> تتحقق من اكتمال المفاتيح، لكنها توسّع نوع كل قيمة إلى StatusMeta العام وتُفقدك المعلومات الحرفية الدقيقة.",
            "يحلّ مشغّل satisfies هذه المعضلة: فهو يتحقق أن الكائن يطابق الشكل المطلوب بالكامل (بما يشمل تغطية جميع مفاتيح الاتحاد)، ومع ذلك يحتفظ بالاستنتاج الحرفي الدقيق لكل خاصية، ما يجعل القراءة والتحقق اللاحقين أكثر دقة وأمانًا.",
          ],
          en: [
            "When authoring a configuration map that associates each role or status with metadata, adding an explicit annotation like Record<CourseStatus, StatusMeta> verifies completeness but widens each property back to the generic StatusMeta type, losing narrow literal inference.",
            "The satisfies operator solves this cleanly: it checks that the object conforms to the target contract (including exhaustiveness across union keys) while preserving the exact inferred literal type of every individual entry.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type PermissionLevel = "read" | "write" | "admin";

interface RoleConfig {
  readonly label: string;
  readonly maxUploadMb: number;
  readonly permissions: readonly PermissionLevel[];
}

const ROLE_CONFIG = {
  student: {
    label: "Student",
    maxUploadMb: 10,
    permissions: ["read"],
  },
  instructor: {
    label: "Instructor",
    maxUploadMb: 100,
    permissions: ["read", "write"],
  },
  admin: {
    label: "Administrator",
    maxUploadMb: 500,
    permissions: ["read", "write", "admin"],
  },
} as const satisfies Record<string, RoleConfig>;

// Narrow literal inference is preserved!
const adminLabel = ROLE_CONFIG.admin.label; // type: "Administrator"
const studentMax = ROLE_CONFIG.student.maxUploadMb; // type: 10
console.log(\`\${adminLabel} | student max: \${studentMax}MB\`);`,
          explanation: {
            ar: "جمع as const مع satisfies يحفظ دقة \"Administrator\" والرقم 10 حرفيًا، مع ضمان مطابقة كل مدخل لبنية RoleConfig.",
            en: "Combining as const with satisfies preserves the literal types \"Administrator\" and 10 while guaranteeing every entry conforms to RoleConfig.",
          },
          expectedOutput: "Administrator | student max: 10MB",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: فحص الصلاحيات بالقيم الصريحة لا بالفهارس الرقمية",
            en: "Security Note: Key Authorization Checks by Explicit Literals, Not Numeric Indexes",
          },
          body: {
            ar: "استخدام التعدادات الرقمية لتمثيل الصلاحيات أو الأدوار (مثل 0 و1 و2) يزيد خطر أخطاء الخلط الرقمي والتسريب عبر الخريطة العكسية عند التسلسل إلى JSON. اعتمد دائمًا على قيم نصية صريحة غير قابلة للالتباس عبر as const وتحقق من وجود المفتاح صراحةً باستخدام Object.hasOwn() عند استقباله من الخارج.",
            en: "Representing roles or permissions with numeric enums (0, 1, 2) invites off-by-one authorization bugs and accidental leakage of reverse-mapped keys during serialization. Use explicit string literal unions via as const and verify membership with Object.hasOwn() when matching untrusted external strings.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إدراج const enum داخل حزمة مكتبة منشورة",
          en: "Publishing const enum Inside Shared Libraries",
        },
        body: {
          ar: "إذا نشرت حزمة تحتوي على const enum، فإن المستهلكين الذين يستخدمون Vite/esbuild أو Next.js/SWC أو isolatedModules قد يواجهون فشل بناء كامل لأن أدواتهم لا تقرأ ملفات .d.ts لدمج القيم.",
          en: "If a published package exports a const enum, consumers running Vite/esbuild, Next.js/SWC, or isolatedModules can hit build failures because single-file transpilers do not inline values from external .d.ts files.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن as const يتحقق من البيانات القادمة من الشبكة",
          en: "Assuming as const Validates Runtime Network Data",
        },
        body: {
          ar: "يُجمّد as const القيم المعرّفة داخل الشيفرة المصدرية فقط، ولا يضيف أي طبقة حماية أو Object.freeze() تلقائيًا وقت التشغيل ولا يمنع وصول قيمة خارج الاتحاد من API خارجية.",
          en: "as const is purely a compile-time inference directive—it does not emit Object.freeze() and cannot stop an untrusted API from delivering values outside your literal union.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إعادة هيكلة تعداد رقمي إلى نمط as const",
          en: "Exercise 1: Refactor a Numeric Enum to an as const Pattern",
        },
        prompt: {
          ar: "حوّل التعداد الرقمي التالي `enum TicketPriority { Low, Medium, High }` إلى كائن as const بقيم نصية واضحة مع اشتقاق نوع الاتحاد TicketPriority ودالة ترجع لونًا لكل أولوية باستخدام satisfies.",
          en: "Refactor `enum TicketPriority { Low, Medium, High }` into an as const object with explicit string values, derive the TicketPriority union type, and define a color lookup table validated with satisfies.",
        },
        requirements: {
          ar: [
            "استخدم قيمًا نصية مثل \"low\" و\"medium\" و\"high\".",
            "اشتق النوع TicketPriority من (typeof TicketPriority)[keyof typeof TicketPriority].",
            "تحقق من شمولية جميع المفاتيح في جدول الألوان عبر satisfies Record<TicketPriority, string>.",
          ],
          en: [
            "Use explicit string values: \"low\", \"medium\", and \"high\".",
            "Derive the TicketPriority union type via (typeof TicketPriority)[keyof typeof TicketPriority].",
            "Ensure exhaustiveness on the color map using satisfies Record<TicketPriority, string>.",
          ],
        },
        hint: {
          ar: "ضع `as const satisfies Record<TicketPriority, string>` في نهاية تعريف جدول الألوان.",
          en: "Place `as const satisfies Record<TicketPriority, string>` at the end of the color lookup object.",
        },
        solution: {
          language: "typescript",
          code: `export const TicketPriority = {
  Low: "low",
  Medium: "medium",
  High: "high",
} as const;

export type TicketPriority =
  (typeof TicketPriority)[keyof typeof TicketPriority];

export const PRIORITY_COLORS = {
  low: "#22c55e",
  medium: "#f59e0b",
  high: "#ef4444",
} as const satisfies Record<TicketPriority, string>;

export function getPriorityColor(priority: TicketPriority): string {
  return PRIORITY_COLORS[priority];
}`,
          explanation: {
            ar: "إذا أضفت أولوية رابعة مستقبلًا إلى TicketPriority، فسينبّهك المترجم فورًا بضرورة تحديث جدول PRIORITY_COLORS.",
            en: "If a fourth priority is added to TicketPriority later, the compiler immediately flags PRIORITY_COLORS as incomplete.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة فحص عضوية آمنة لاتحاد as const",
          en: "Exercise 2: Safe Runtime Membership Guard for an as const Union",
        },
        prompt: {
          ar: "اكتب دالة حارسة للنوع isValidLocale(value: unknown): value is AppLocale تتحقق وقت التشغيل أن القيمة القادمة تنتمي إلى قيم الكائن `const AppLocale = { Ar: \"ar\", En: \"en\" } as const` دون استخدام cast أعمى.",
          en: "Write a runtime type guard isValidLocale(value: unknown): value is AppLocale that checks whether an untrusted value belongs to `const AppLocale = { Ar: \"ar\", En: \"en\" } as const` without blind casting.",
        },
        requirements: {
          ar: [
            "تحقق أولًا أن typeof value === \"string\".",
            "استخدم Object.values(AppLocale) أو مجموعة Set للقيم المسموحة.",
            "أعد نوع boolean مع تصريح الحارس value is AppLocale.",
          ],
          en: [
            "Verify typeof value === \"string\" first.",
            "Check membership against Object.values(AppLocale) or a precomputed Set.",
            "Return a type predicate value is AppLocale.",
          ],
        },
        hint: {
          ar: "يمكن إنشاء `const ALLOWED_LOCALES = new Set<string>(Object.values(AppLocale));` لاستعلام O(1).",
          en: "You can precompute `const ALLOWED_LOCALES = new Set<string>(Object.values(AppLocale));` for O(1) lookup.",
        },
        solution: {
          language: "typescript",
          code: `export const AppLocale = {
  Ar: "ar",
  En: "en",
} as const;

export type AppLocale = (typeof AppLocale)[keyof typeof AppLocale];

const ALLOWED_LOCALES = new Set<string>(Object.values(AppLocale));

export function isValidLocale(value: unknown): value is AppLocale {
  return typeof value === "string" && ALLOWED_LOCALES.has(value);
}`,
          explanation: {
            ar: "تضمن هذه الدالة أن أي قيمة من الشبكة أو localStorage تمر عبر تحقق فعلي قبل تضييقها إلى AppLocale.",
            en: "This guard guarantees that external strings from the network or localStorage are verified at runtime before narrowing to AppLocale.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تُنتج التعدادات الرقمية خريطة عكسية تضاعف مفاتيح الكائن المترجم وتُربك التكرار والتسلسل.",
      "يتعارض const enum مع isolatedModules وأدوات التحزيم الحديثة التي تترجم كل ملف على حدة.",
      "يمثّل نمط كائن as const مع الاتحاد الحرفي المشتق البديل القياسي والأنظف في TypeScript 5.x.",
      "يجمع satisfies بين التحقق من مطابقة الشكل والشمولية وبين الاحتفاظ بالدقة الحرفية للقيم.",
      "تذكّر دائمًا أن as const لا يوفر حماية وقت التشغيل أو تجميد الكائنات دون Object.freeze().",
    ],
    takeawaysEn: [
      "Numeric enums emit reverse mappings that double object keys and complicate iteration and serialization.",
      "const enum conflicts with isolatedModules and single-file transpilers such as SWC, esbuild, and Babel.",
      "The as const object pattern with a derived literal union is the cleanest, ECMAScript-standard alternative in TypeScript 5.x.",
      "satisfies combines schema validation and exhaustiveness checks while preserving narrow literal inference.",
      "Remember that as const is compile-time only—it does not emit Object.freeze() or validate untrusted runtime values.",
    ],
    glossary: [
      {
        term: "Reverse Mapping",
        definition: {
          ar: "توليد مفاتيح إضافية في التعداد الرقمي تربط الرقم باسم العضو، مما يضاعف مفاتيح الكائن وقت التشغيل.",
          en: "Additional keys generated on numeric enums mapping each numeric value back to its member name at runtime.",
        },
      },
      {
        term: "const enum",
        definition: {
          ar: "تعداد يُستبدل بقيمه الحرفية وقت الترجمة، لكنه يتعارض مع isolatedModules وأدوات التحزيم الحديثة.",
          en: "An enum inlined at compile time that conflicts with isolatedModules and single-file bundlers.",
        },
      },
      {
        term: "as const Assertion",
        definition: {
          ar: "مؤكد نوعي يحوّل خصائص الكائن إلى readonly ويضيّق أنواع القيم إلى حرفياتها الدقيقة.",
          en: "A const assertion that makes object properties readonly and narrows inferred values to exact literal types.",
        },
      },
      {
        term: "satisfies Operator",
        definition: {
          ar: "مشغّل يتحقق من مطابقة التعبير لنوع معيّن دون توسيع الأنواع الحرفية المستنتجة منه.",
          en: "An operator that verifies an expression matches a type contract without widening its inferred literal types.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `export const LessonState = {
  Locked: "locked",
  InProgress: "in_progress",
  Completed: "completed",
} as const;

export type LessonState = (typeof LessonState)[keyof typeof LessonState];

const STATE_BADGES = {
  locked: { label: "Locked", canOpen: false },
  in_progress: { label: "In Progress", canOpen: true },
  completed: { label: "Completed", canOpen: true },
} as const satisfies Record<LessonState, { label: string; canOpen: boolean }>;

function describeLesson(state: LessonState): string {
  const badge = STATE_BADGES[state];
  return \`\${badge.label} (openable: \${badge.canOpen})\`;
}

console.log(describeLesson(LessonState.InProgress));`,
    quiz: [
      {
        questionAr:
          "ما ناتج Object.keys(Status).length عند تعريف `enum Status { Pending, Active }` (تعداد رقمي)؟",
        questionEn:
          "What is Object.keys(Status).length for the numeric enum `enum Status { Pending, Active }`?",
        optionsAr: ["2", "4", "0", "يحدث خطأ ترجمة"],
        optionsEn: ["2", "4", "0", "Compile-time error"],
        answer: 1,
        explanationAr:
          "يُولّد التعداد الرقمي خريطة عكسية (Pending, Active, \"0\", \"1\")، لذا يبلغ عدد المفاتيح 4 بدلًا من 2.",
        explanationEn:
          "Numeric enums emit reverse mappings (Pending, Active, \"0\", \"1\"), yielding 4 keys instead of 2.",
      },
      {
        questionAr:
          "لماذا يُنصح بتجنب const enum في المشاريع الحديثة التي تستخدم isolatedModules أو SWC/esbuild؟",
        questionEn:
          "Why is const enum discouraged in modern projects using isolatedModules, SWC, or esbuild?",
        optionsAr: [
          "لأنه لا يدعم القيم النصية",
          "لأن دمج القيم عبر الملفات يتطلب تحليل المشروع كاملًا ويتعارض مع الترجمة المستقلة لكل ملف",
          "لأنه يفرض استخدام CommonJS بدلًا من ESM",
          "لأنه يمنع استخدام مشغّل typeof",
        ],
        optionsEn: [
          "It does not support string values",
          "Cross-file inlining requires whole-program analysis and breaks single-file transpilation",
          "It forces CommonJS instead of ESM",
          "It forbids the typeof operator",
        ],
        answer: 1,
        explanationAr:
          "تترجم الأدوات الحديثة كل ملف بمعزل عن غيره، لذلك لا تستطيع استبدال قيم const enum القادمة من ملف آخر بأمان.",
        explanationEn:
          "Modern transpilers transform one file at a time and cannot safely inline const enum values defined in other modules.",
      },
      {
        questionAr:
          "ما الميزة الأساسية لاستخدام `satisfies Record<Role, Config>` بدلًا من `: Record<Role, Config>`؟",
        questionEn:
          "What is the key advantage of using `satisfies Record<Role, Config>` over `: Record<Role, Config>`?",
        optionsAr: [
          "يحذف الكائن بالكامل من ملف JavaScript الناتج",
          "يتحقق من مطابقة البنية وشمولية المفاتيح مع الاحتفاظ بالأنواع الحرفية الدقيقة للقيم",
          "يحوّل جميع الخصائص تلقائيًا إلى any لتقليل الأخطاء",
          "يضيف تحققًا تلقائيًا من بيانات JSON وقت التشغيل",
        ],
        optionsEn: [
          "It removes the object entirely from emitted JavaScript",
          "It validates shape and exhaustiveness while preserving narrow inferred literal types",
          "It widens all properties to any to silence compiler errors",
          "It adds automatic runtime JSON validation",
        ],
        answer: 1,
        explanationAr:
          "يؤدي satisfies فحص التوافق دون مسح دقة الأنواع الحرفية التي استنتجها المترجم.",
        explanationEn:
          "satisfies checks assignability without erasing the narrow literal types inferred from the object literal.",
      },
      {
        questionAr:
          "أي صياغة تشتق اتحادًا حرفيًا صحيحًا من الكائن `const Mode = { Light: \"light\", Dark: \"dark\" } as const`؟",
        questionEn:
          "Which expression derives the literal union \"light\" | \"dark\" from `const Mode = { Light: \"light\", Dark: \"dark\" } as const`?",
        optionsAr: [
          "type Mode = keyof typeof Mode;",
          "type Mode = (typeof Mode)[keyof typeof Mode];",
          "type Mode = typeof Mode[];",
          "type Mode = Readonly<Mode>;",
        ],
        optionsEn: [
          "type Mode = keyof typeof Mode;",
          "type Mode = (typeof Mode)[keyof typeof Mode];",
          "type Mode = typeof Mode[];",
          "type Mode = Readonly<Mode>;",
        ],
        answer: 1,
        explanationAr:
          "يعيد keyof typeof Mode المفاتيح (\"Light\" | \"Dark\")، أما فهرسة typeof Mode بها فتعيد القيم (\"light\" | \"dark\").",
        explanationEn:
          "keyof typeof Mode yields the keys (\"Light\" | \"Dark\"); indexing typeof Mode with it yields the values (\"light\" | \"dark\").",
      },
    ],
  },
  {
    slug: "typescript-runtime-validation-security",
    titleAr: "التحقق وقت التشغيل وأمن الأنواع",
    titleEn: "Runtime Validation and Type Security",
    summaryAr:
      "فهم سبب اختفاء الأنواع الساكنة وقت التشغيل، وبناء حُرّاس أنواع صارمين لبيانات JSON غير الموثوقة، ومفاهيم التحقق بالمخطط (Schema Validation)، والأنواع الموسومة (Branded Types) ومنع تلوث النموذج الأولي.",
    summaryEn:
      "Understand why static types vanish at runtime, write strict type guards for untrusted API JSON, apply schema validation principles, design branded nominal types for security invariants, and prevent prototype pollution.",
    duration: "95 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    prerequisitesAr: [
      "إلمام بالأنواع الخاصة unknown وnever وany في TypeScript.",
      "فهم آلية تضييق الأنواع (Type Narrowing) ودوال Type Predicates (value is T).",
      "معرفة أساسية بتعامل JavaScript مع JSON وحدود الثقة في تطبيقات الويب.",
    ],
    prerequisitesEn: [
      "Familiarity with TypeScript's top and bottom types: unknown, never, and any.",
      "Understanding of type narrowing and type predicate functions (value is T).",
      "Basic awareness of JSON parsing and trust boundaries in web applications.",
    ],
    objectivesAr: [
      "تفسير لماذا لا تحمي الأنواع الساكنة التطبيق من بيانات JSON الخبيثة أو التالفة وقت التشغيل.",
      "كتابة دوال حارسة للنوع (Type Guards) صارمة تفحص الكائنات المجهولة خاصية بخاصية دون استخدام as الأعمى.",
      "تصميم أنواع موسومة (Branded/Nominal Types) للتمييز بين المعرّفات وروابط URL الآمنة والنصوص المعقَّمة.",
      "تطبيق ضوابط دفاعية ضد تلوث النموذج الأولي (Prototype Pollution) وخطر كتابة JSON.parse(...) as User.",
    ],
    objectivesEn: [
      "Explain why erased static types cannot protect an application from malformed or malicious runtime payloads.",
      "Write strict hand-crafted type guards that inspect unknown values property by property without blind casts.",
      "Model branded (nominal) types to enforce security invariants for IDs, validated URLs, and sanitized HTML.",
      "Apply defensive patterns against prototype pollution and blind JSON.parse(...) as T assertions.",
    ],
    explanationAr: [
      "من أكثر المغالطات خطورة في مشاريع TypeScript الافتراض بأن نجاح المترجم tsc دون أخطاء يضمن سلامة البيانات داخل التطبيق وقت التشغيل. الحقيقة الهندسية أن جميع الواجهات والأنواع والتأكيدات تُمحى كليًا عند إنتاج ملفات JavaScript. لذلك، في كل مرة تستقبل فيها طلب HTTP أو تقرأ ملف إعدادات أو تفسّر سلسلة عبر JSON.parse، فإنك تقف عند حد ثقة (Trust Boundary) لا تملك TypeScript أي قدرة تلقائية على حراسته.",
      "الاستخدام الشائع لصياغة `JSON.parse(raw) as UserProfile` يُعادل إخبار المترجم: \"توقف عن التحقق، أنا أضمن شكل هذه البيانات\". إذا أعاد خادم خارجي قيمة null بدلًا من مصفوفة، أو أرسل مهاجم خصائص غير متوقعة أو سلسلة بدل رقم، فلن تكتشف ذلك إلا عبر انهيار غير معالج أو ثغرة منطقية في الإنتاج. النهج الصحيح هو معاملة كل دخل خارجي على أنه unknown حتى يمر عبر دالة تحقق وقت التشغيل.",
      "لتعزيز الأمان المعماري داخل الشيفرة نفسها، تقدّم TypeScript تقنية الأنواع الموسومة (Branded أو Nominal Types). ففي التصنيف البنيوي الافتراضي، يتطابق UserId وCourseId إذا كان كلاهما string، وقد يؤدي تمرير أحدهما مكان الآخر إلى تسريب بيانات بين المستخدمين أو تعديل سجل خاطئ. بإضافة وسم وهمي فريد (unique symbol) لا يُمنح إلا عبر دالة تحقّق مخصصة، يصبح من المستحيل تمرير نص خام إلى مكان يتطلب SafeUrl أو SanitizedHtml.",
      "على مستوى بنية JavaScript نفسها، تشكّل مفاتيح مثل __proto__ وconstructor وprototype خطرًا أمنيًا يُعرف بتلوث النموذج الأولي (Prototype Pollution) عند دمج كائنات JSON غير موثوقة في كائنات داخلية. وتقيّد أدوات التحقق الصارمة—سواء كانت مكتوبة يدويًا أو عبر مكتبات تحقق بالمخطط (Schema Validation)—مفاتيح الكائنات المسموحة وتفصل بين التحقق البنيوي واستخدام البيانات.",
    ],
    explanationEn: [
      "One of the most dangerous misconceptions in TypeScript engineering is assuming that a clean tsc compile guarantees data integrity at runtime. In reality, every interface, type alias, and assertion is erased completely from the emitted JavaScript. Whenever your code consumes an HTTP response, reads localStorage, reads environment variables, or calls JSON.parse, you stand at a trust boundary where static types offer zero automatic protection.",
      "The widespread shortcut `JSON.parse(raw) as UserProfile` effectively silences the compiler by asserting an unverified assumption. If an upstream API changes shape, returns null instead of an array, or an attacker crafts a malformed payload, the program either crashes in production or silently executes a logic flaw. The disciplined baseline is treating every external payload as unknown until a runtime validator narrows it.",
      "Inside your application domain, TypeScript's structural typing creates another subtle risk: UserId and CourseId are indistinguishable if both are plain strings, and an unvalidated string looks identical to a safe HTTPS URL. Branded (nominal) types attach a phantom unique symbol tag that can only be produced by a dedicated constructor or validator function—turning security invariants like SafeUrl, SanitizedHtml, or VerifiedUserId into compile-time proofs.",
      "At the JavaScript runtime layer, untrusted JSON keys such as __proto__, constructor, and prototype can trigger prototype pollution when merged recklessly into internal objects. Strict validators—whether hand-written type guards or schema validation libraries—explicitly reject dangerous keys, verify expected property types, and reject unknown shapes at the boundary.",
    ],
    sections: [
      {
        title: {
          ar: "1. لماذا تفشل التأكيدات العمياء مع JSON.parse وfetch",
          en: "1. Why Blind Casts Fail with JSON.parse and fetch",
        },
        paragraphs: {
          ar: [
            "يُرجع JSON.parse النوع any في المكتبة القياسية التاريخية، مما يجعل من السهل الانزلاق إلى كتابة `as User` دون أي فحص. وبالمثل، يُرجع response.json() النوع Promise<any>. وبما أن any يُعطّل فحص الأنواع بالكامل، تتسلل الأخطاء مباشرةً إلى منطق الأعمال.",
            "الحل الأساسي يبدأ بتغليف JSON.parse بدالة تعيد unknown صراحةً (مثل safeParseJson). بعد ذلك يجبرك المترجم على فحص البيانات قبل الوصول إلى أي خاصية مثل user.role أو user.email.",
          ],
          en: [
            "In TypeScript's standard library, JSON.parse returns any and response.json() returns Promise<any>, making it dangerously easy to slip into blind assertions like `as User`. Because any disables checking entirely, invalid payloads propagate silently deep into business logic.",
            "The defensive baseline is wrapping JSON.parse in a tiny helper that explicitly returns unknown. Once the type is unknown, TypeScript refuses to let you read properties like user.role or user.email until you narrow it with real runtime checks.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// UNSAFE: compiles cleanly, crashes or misbehaves on bad payloads
// const user = JSON.parse(raw) as { id: string; age: number };

// SAFE baseline: force unknown at the trust boundary
export function parseJsonUnknown(raw: string): unknown {
  return JSON.parse(raw) as unknown;
}

const payload = parseJsonUnknown('{"id":"u_1","age":"not-a-number"}');

// TypeScript blocks direct access here:
// console.log(payload.age.toFixed(2)); // Error TS18046: 'payload' is of type 'unknown'.

console.log(typeof payload); // "object" — still requires structural validation`,
          explanation: {
            ar: "تحويل مخرج JSON.parse إلى unknown يغلق ثغرة any ويفرض التحقق الفعلي قبل استخدام أي حقل.",
            en: "Typing JSON.parse output as unknown closes the any escape hatch and forces runtime checks before property access.",
          },
          expectedOutput: "object",
        },
      },
      {
        title: {
          ar: "2. كتابة حُرّاس أنواع صارمين لبيانات API غير الموثوقة",
          en: "2. Hand-Written Strict Type Guards for Untrusted API JSON",
        },
        paragraphs: {
          ar: [
            "يتكوّن الحارس الصارم للنوع (Strict Type Guard) من سلسلة فحوص متدرجة: التأكد أن القيمة object وغير null وليست مصفوفة، والتأكد من وجود الخصائص المطلوبة عبر Object.hasOwn() لا عبر المشغّل in الذي يفتّش سلسلة النموذج الأولي (Prototype Chain)، ثم التحقق من نوع ونطاق كل خاصية.",
            "يمكنك أيضًا بناء دالة مساعدة isRecord لفحص الكائنات البسيطة ثم إعادة استخدامها في جميع حراس النماذج لديك، ما يجعل الشيفرة واضحة وقابلة للاختبار دون إضافة تبعيات خارجية عند الحاجة.",
          ],
          en: [
            "A strict type guard validates unknown payloads step by step: confirming the value is a non-null non-array object, checking own properties with Object.hasOwn() rather than the prototype-walking `in` operator, and verifying the exact runtime type and domain constraints of every field.",
            "Factoring out a small isRecord helper keeps domain guards readable, composable, and completely dependency-free when minimal bundle size or strict auditing is desired.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `export interface CourseProgressPayload {
  readonly courseId: string;
  readonly completedLessons: number;
  readonly finished: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isCourseProgressPayload(
  value: unknown,
): value is CourseProgressPayload {
  if (!isRecord(value)) return false;

  if (
    !Object.hasOwn(value, "courseId") ||
    !Object.hasOwn(value, "completedLessons") ||
    !Object.hasOwn(value, "finished")
  ) {
    return false;
  }

  const { courseId, completedLessons, finished } = value;

  return (
    typeof courseId === "string" &&
    courseId.length > 0 &&
    typeof completedLessons === "number" &&
    Number.isInteger(completedLessons) &&
    completedLessons >= 0 &&
    typeof finished === "boolean"
  );
}

const ok = parseJsonUnknown('{"courseId":"ts-201","completedLessons":3,"finished":false}');
const bad = parseJsonUnknown('{"courseId":"ts-201","completedLessons":-5,"finished":"no"}');

console.log(isCourseProgressPayload(ok)); // true
console.log(isCourseProgressPayload(bad)); // false`,
          explanation: {
            ar: "يتحقق الحارس من الملكية المباشرة عبر Object.hasOwn ومن كون completedLessons عددًا صحيحًا غير سالب، وليس مجرد typeof === \"number\" الذي قد يقبل NaN أو -5.",
            en: "The guard verifies own properties via Object.hasOwn and enforces that completedLessons is a non-negative integer—not just typeof === \"number\" which accepts NaN or negative values.",
          },
          expectedOutput: "true\nfalse",
        },
      },
      {
        title: {
          ar: "3. مفاهيم التحقق بالمخطط (Schema Validation) والأنواع الموسومة",
          en: "3. Schema Validation Concepts and Branded Nominal Types",
        },
        paragraphs: {
          ar: [
            "عندما تنمو واجهات API إلى عشرات النماذج المتداخلة، تصبح كتابة الحُرّاس يدويًا عرضة للنسيان والانجراف عن الأنواع. هنا تُستعمل فكرة التحقق بالمخطط (Schema Validation): تعريف عقد واحد وقت التشغيل (مثل مصفوفة قواعد أو مخطط من مكتبة معتمدة مثل Zod أو Valibot بعد موافقة الفريق)، ثم اشتقاق نوع TypeScript منه تلقائيًا.",
            "أما داخل منطق التطبيق نفسه، فتحمي الأنواع الموسومة (Branded Types) ثوابت الأمان الحساسة. باستخدام خاصية وهمية مبنية على unique symbol، لا يمكنك تمرير string عشوائي إلى دالة تتطلب UserId أو SafeHttpsUrl إلا بعد مروره عبر دالة التحقق التي تمنحه الوسم.",
          ],
          en: [
            "As API surfaces grow to dozens of nested DTOs, manual type guards can drift out of sync with interfaces. Schema validation solves this by making the runtime schema the single source of truth—validating payloads at the boundary and inferring static TypeScript types directly from the same schema definition.",
            "Inside the domain layer, branded (nominal) types protect security invariants. By attaching a phantom property keyed by a unique symbol, TypeScript prevents arbitrary strings from being passed where a validated UserId, SafeHttpsUrl, or SanitizedHtml is required.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `declare const userIdBrand: unique symbol;
declare const safeUrlBrand: unique symbol;

export type UserId = string & { readonly [userIdBrand]: "UserId" };
export type SafeHttpsUrl = string & { readonly [safeUrlBrand]: "SafeHttpsUrl" };

export function parseUserId(input: unknown): UserId {
  if (typeof input !== "string" || !/^usr_[a-zA-Z0-9]{6,24}$/.test(input)) {
    throw new Error("Invalid UserId format");
  }
  return input as UserId;
}

export function parseSafeHttpsUrl(input: unknown): SafeHttpsUrl {
  if (typeof input !== "string") {
    throw new Error("URL must be a string");
  }
  const parsed = new URL(input);
  if (parsed.protocol !== "https:") {
    throw new Error("Only https:// URLs are permitted");
  }
  return parsed.toString() as SafeHttpsUrl;
}

const uid = parseUserId("usr_abc12345");
const url = parseSafeHttpsUrl("https://sanad.academy/docs");
// const wrong: UserId = "usr_abc12345"; // Error TS2322: missing brand!
// const badLink: SafeHttpsUrl = "javascript:alert(1)"; // Error TS2322!

console.log(uid, url);`,
          explanation: {
            ar: "التصريح الوحيد بـ `as UserId` و`as SafeHttpsUrl` معزول داخل دالتي التحقق الصارمتين، مما يضمن أن أي قيمة تحمل هذا النوع قد اجتازت الفحص فعلًا.",
            en: "The only casts to UserId and SafeHttpsUrl live strictly inside their validator functions, guaranteeing every branded value passed real runtime checks.",
          },
          expectedOutput: "usr_abc12345 https://sanad.academy/docs",
        },
        table: {
          title: {
            ar: "مقارنة بين استراتيجيات التعامل مع البيانات الخارجية",
            en: "Comparison of Strategies for Untrusted External Data",
          },
          headers: {
            ar: ["الأسلوب", "الأمان وقت التشغيل", "الجهد الهندسي", "الحالة الأنسب"],
            en: ["Approach", "Runtime Safety", "Maintenance Effort", "Best Fit"],
          },
          rows: [
            {
              cellsAr: [
                "JSON.parse(x) as T",
                "منعدم (خطر مرتفع)",
                "منخفض جدًا",
                "غير موصى به أبدًا عند حدود الثقة",
              ],
              cellsEn: [
                "JSON.parse(x) as T",
                "None (high risk)",
                "Very low",
                "Never recommended at trust boundaries",
              ],
            },
            {
              cellsAr: [
                "حُرّاس أنواع يدويون (Type Guards)",
                "عالٍ عند كتابتها بدقة",
                "متوسط (قد تنجرف مع النمو)",
                "نماذج صغيرة أو بدون تبعيات إضافية",
              ],
              cellsEn: [
                "Hand-written Type Guards",
                "High when written strictly",
                "Moderate (can drift at scale)",
                "Small DTOs or zero-dependency modules",
              ],
            },
            {
              cellsAr: [
                "التحقق بالمخطط (Schema Validation)",
                "عالٍ مع مصدر حقيقة واحد",
                "منخفض على المدى الطويل",
                "واجهات API واسعة ومتعددة النماذج",
              ],
              cellsEn: [
                "Schema Validation",
                "High with single source of truth",
                "Low long-term",
                "Large APIs with nested DTOs",
              ],
            },
            {
              cellsAr: [
                "الأنواع الموسومة (Branded Types)",
                "قوية عند إقرانها بدوال تحقق",
                "منخفض لليانات الحساسة",
                "معرّفات، روابط آمنة، HTML معقَّم",
              ],
              cellsEn: [
                "Branded Types",
                "Strong when paired with parsers",
                "Low for critical primitives",
                "IDs, safe URLs, sanitized HTML",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "4. منع تلوث النموذج الأولي (Prototype Pollution)",
          en: "4. Preventing Prototype Pollution",
        },
        paragraphs: {
          ar: [
            "تحدث ثغرة تلوث النموذج الأولي عندما تنسخ دالة دمج أو تعيين ديناميكي مفاتيح من كائن JSON غير موثوق إلى كائن هدف دون تصفية، فيمرر المهاجم مفتاحًا مثل __proto__ أو constructor أو prototype لتعديل Object.prototype العام لكل الكائنات في العملية.",
            "للوقاية من ذلك: احظر المفاتيح الخطرة صراحةً، واستخدم Map للقاموس الديناميكي بدل الكائن العادي `{}` عند التعامل مع مفاتيح يحددها المستخدم، أو أنشئ كائنًا بلا نموذج أولي عبر Object.create(null)، وتحقق من الملكية المباشرة عبر Object.hasOwn().",
          ],
          en: [
            "Prototype pollution occurs when a merge or dynamic property-assignment helper copies keys from untrusted JSON onto a target object without filtering, allowing an attacker to supply __proto__, constructor, or prototype and mutate Object.prototype across the entire process.",
            "To defend against it: block dangerous keys explicitly, prefer Map for dynamic dictionaries keyed by user input, or use null-prototype objects via Object.create(null), and always check own properties with Object.hasOwn().",
          ],
        },
        code: {
          language: "typescript",
          snippet: `const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

export function safePickStringMap(input: unknown): Map<string, string> {
  const result = new Map<string, string>();
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return result;
  }

  for (const key of Object.keys(input)) {
    if (FORBIDDEN_KEYS.has(key)) {
      continue;
    }
    const val = (input as Record<string, unknown>)[key];
    if (typeof val === "string") {
      result.set(key, val);
    }
  }
  return result;
}

const raw = JSON.parse('{"theme":"dark","__proto__":{"isAdmin":true}}') as unknown;
const prefs = safePickStringMap(raw);
console.log(prefs.get("theme"), prefs.has("__proto__")); // dark false`,
          explanation: {
            ar: "تحويل الإعدادات الديناميكية إلى Map مع رفض المفاتيح الخطرة يمنع تمامًا تعديل النموذج الأولي.",
            en: "Storing dynamic keys in a Map while rejecting forbidden prototype keys prevents prototype pollution completely.",
          },
          expectedOutput: "dark false",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا تثق بأي نوع ساكن عند حدود الشبكة أو التخزين أو المتصفح",
            en: "Security Note: Enforce Parse, Don't Validate at Every Trust Boundary",
          },
          body: {
            ar: "مبدأ «افحص وابنِ نوعًا موثوقًا عند الحدود» (Parse, don't validate) هو خط الدفاع الأول في TypeScript: استقبل البيانات كـ unknown، تحقق من المفاتيح والأنواع والنطاقات والحقول المحظورة وقت التشغيل، ثم مرّر نسخة نظيفة وموسومة إلى قلب التطبيق. واحذر دائمًا من تخزين أسرار أو تنفيذ حقن HTML مباشر دون تعقيم مسبق.",
            en: "Follow \"Parse, don't validate\" at every trust boundary: accept untrusted input as unknown, verify keys, types, ranges, and forbidden properties at runtime, and pass only clean, narrowly typed (or branded) values into your core domain logic. Never interpolate unvalidated strings into HTML sinks or privileged operations.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاكتفاء بـ typeof x === \"number\" عند فحص مدخلات JSON أو النماذج",
          en: "Checking Only typeof x === \"number\" for Numeric Validation",
        },
        body: {
          ar: "في JavaScript، يرجع typeof NaN وtypeof Infinity القيمة \"number\". تحقّق دائمًا باستخدام Number.isFinite(x) أو Number.isInteger(x) مع فحص الحدود الدنيا والعليا.",
          en: "In JavaScript, both typeof NaN and typeof Infinity evaluate to \"number\". Always guard numeric fields with Number.isFinite(x) or Number.isInteger(x) plus explicit min/max bounds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `key in obj` بدلًا من Object.hasOwn(obj, key)",
          en: "Using `key in obj` Instead of Object.hasOwn(obj, key)",
        },
        body: {
          ar: "يبحث المشغّل in داخل سلسلة النموذج الأولي بأكملها، لذا قد يعيد true لمفاتيح مثل toString أو constructor رغم عدم وجودها في بيانات JSON الفعلية.",
          en: "The `in` operator walks the entire prototype chain and can return true for inherited names such as toString or constructor even when absent from the JSON payload.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: كتابة حارس نوع صارم لمستخدم مسجّل",
          en: "Exercise 1: Author a Strict Type Guard for a User DTO",
        },
        prompt: {
          ar: "اكتب حارس نوع `isUserDto(value: unknown): value is UserDto` للواجهة `{ id: string; email: string; role: \"student\" | \"instructor\" }` دون استخدام cast أعمى، مع التأكد أن id غير فارغ وأن email يحتوي على \"@\".",
          en: "Write a type guard `isUserDto(value: unknown): value is UserDto` for `{ id: string; email: string; role: \"student\" | \"instructor\" }` without blind casting, checking that id is non-empty and email includes \"@\".",
        },
        requirements: {
          ar: [
            "ارفض القيم null والمصفوفات وغير الكائنات.",
            "استخدم Object.hasOwn للتحقق من الخصائص الثلاث.",
            "تحقق أن role يساوي إحدى القيمتين المسموحتين فقط.",
          ],
          en: [
            "Reject null, arrays, and non-object primitives.",
            "Use Object.hasOwn to check all three required fields.",
            "Confirm role matches only one of the two allowed literals.",
          ],
        },
        hint: {
          ar: "استخدم `const isRole = role === \"student\" || role === \"instructor\";`.",
          en: "Check literals explicitly with `const isRole = role === \"student\" || role === \"instructor\";`.",
        },
        solution: {
          language: "typescript",
          code: `export interface UserDto {
  readonly id: string;
  readonly email: string;
  readonly role: "student" | "instructor";
}

export function isUserDto(value: unknown): value is UserDto {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }

  if (
    !Object.hasOwn(value, "id") ||
    !Object.hasOwn(value, "email") ||
    !Object.hasOwn(value, "role")
  ) {
    return false;
  }

  const record = value as Record<string, unknown>;
  const { id, email, role } = record;

  return (
    typeof id === "string" &&
    id.trim().length > 0 &&
    typeof email === "string" &&
    email.includes("@") &&
    (role === "student" || role === "instructor")
  );
}`,
          explanation: {
            ar: "تفحص الدالة الشكل والقيم والملكية المباشرة قبل السماح للمترجم بتضييق القيمة إلى UserDto.",
            en: "The guard validates shape, own properties, and domain constraints before narrowing the value to UserDto.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إنشاء نوع موسوم (Branded Type) لرمز دورة دراسية",
          en: "Exercise 2: Build a Branded Type for Course Codes",
        },
        prompt: {
          ar: "أنشئ نوعًا موسومًا باسم CourseCode يمثّل سلاسل نصية مطابقة للنمط `^[A-Z]{2,4}-\\d{3}$` مثل `\"TS-201\"`، مع دالة مصنع `parseCourseCode(raw: unknown): CourseCode` تطرح خطأ إذا لم يطابق المدخل النمط.",
          en: "Create a branded type CourseCode representing strings matching `^[A-Z]{2,4}-\\d{3}$` (such as `\"TS-201\"`), along with a factory parser `parseCourseCode(raw: unknown): CourseCode` that throws on invalid input.",
        },
        requirements: {
          ar: [
            "استخدم unique symbol للوسم كي لا يكون قابلًا للتزوير بنيويًا.",
            "احصر التحويل `as CourseCode` داخل دالة parseCourseCode فقط.",
            "ارفض السلاسل غير المطابقة وأي نوع غير نصي.",
          ],
          en: [
            "Use a unique symbol brand so external strings cannot match structurally.",
            "Confine the `as CourseCode` cast strictly inside parseCourseCode.",
            "Reject non-string values and strings failing the regex.",
          ],
        },
        hint: {
          ar: "عرّف `declare const courseCodeBrand: unique symbol;` ثم اربطه مع `string & { readonly [courseCodeBrand]: true }`.",
          en: "Declare `declare const courseCodeBrand: unique symbol;` and intersect with `string & { readonly [courseCodeBrand]: true }`.",
        },
        solution: {
          language: "typescript",
          code: `declare const courseCodeBrand: unique symbol;

export type CourseCode = string & {
  readonly [courseCodeBrand]: "CourseCode";
};

const COURSE_CODE_PATTERN = /^[A-Z]{2,4}-\\d{3}$/;

export function parseCourseCode(raw: unknown): CourseCode {
  if (typeof raw !== "string" || !COURSE_CODE_PATTERN.test(raw)) {
    throw new Error("CourseCode must match format like TS-201");
  }
  return raw as CourseCode;
}

export function enrollByCode(code: CourseCode): string {
  return \`Enrolled in \${code}\`;
}`,
          explanation: {
            ar: "لا تقبل enrollByCode أي سلسلة خام؛ يجب أن تمر جميع المدخلات عبر parseCourseCode أولًا.",
            en: "enrollByCode rejects raw strings; every caller must pass through parseCourseCode first.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تُمحى جميع أنواع TypeScript وقت التشغيل؛ لذا لا توفر حماية تلقائية ضد بيانات JSON أو الشبكة التالفة.",
      "تعامل دائمًا مع JSON.parse واستجابات fetch على أنها unknown عند حدود الثقة ولا تستخدم as T بشكل أعمى.",
      "اكتب حُرّاس أنواع صارمين يفحصون الملكية المباشرة بـ Object.hasOwn والقيود العددية بـ Number.isFinite/isInteger.",
      "تفرض الأنواع الموسومة (Branded Types) ثوابت أمنية ومعمارية داخل التطبيق تمنع الخلط بين المعرّفات والروابط الآمنة.",
      "امنع تلوث النموذج الأولي بحظر __proto__ وconstructor وprototype وتفضيل Map للمفاتيح الديناميكية.",
    ],
    takeawaysEn: [
      "All TypeScript types are erased at runtime and provide zero automatic protection against malformed network payloads.",
      "Treat JSON.parse and fetch results as unknown at trust boundaries instead of using blind `as T` assertions.",
      "Write strict type guards using Object.hasOwn for property checks and Number.isFinite/isInteger for numeric fields.",
      "Branded nominal types enforce security invariants so raw strings cannot impersonate validated IDs or safe URLs.",
      "Prevent prototype pollution by rejecting __proto__, constructor, and prototype and storing dynamic keys in a Map.",
    ],
    glossary: [
      {
        term: "Trust Boundary",
        definition: {
          ar: "الحد الذي تدخل عنده بيانات خارجية غير موثوقة إلى التطبيق (مثل HTTP أو JSON.parse أو إدخال المستخدم).",
          en: "Any interface where untrusted external data enters an application (HTTP responses, JSON.parse, user input, storage).",
        },
      },
      {
        term: "Type Guard",
        definition: {
          ar: "دالة تعيد قيمة منطقية مع تصريح (value is T) تُنفّذ تحققًا حقيقيًا وقت التشغيل لتضييق نوع القيمة.",
          en: "A function returning a boolean with a `value is T` predicate that performs real runtime checks to narrow a type.",
        },
      },
      {
        term: "Branded Type",
        definition: {
          ar: "نوع مبني على Intersection مع unique symbol لمحاكاة التصنيف الاسمي وحماية ثوابت الأمان.",
          en: "An intersection type carrying a phantom unique symbol tag to emulate nominal typing for domain and security invariants.",
        },
      },
      {
        term: "Prototype Pollution",
        definition: {
          ar: "ثغرة أمنية تسمح لمفاتيح خبيثة مثل __proto__ بتعديل النموذج الأولي العام Object.prototype في JavaScript.",
          en: "A vulnerability where untrusted keys such as __proto__ mutate JavaScript's shared Object.prototype.",
        },
      },
      {
        term: "Schema Validation",
        definition: {
          ar: "أسلوب يعرّف مخطط التحقق وقت التشغيل كمصدر حقيقة واحد ويشتق منه أنواع TypeScript الساكنة.",
          en: "An approach defining a runtime validation schema as the single source of truth from which static TypeScript types are inferred.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `declare const lessonSlugBrand: unique symbol;
export type ValidatedSlug = string & { readonly [lessonSlugBrand]: true };

export function parseSlug(input: unknown): ValidatedSlug {
  if (typeof input !== "string" || !/^[a-z0-9-]+$/.test(input)) {
    throw new Error("Invalid slug");
  }
  return input as ValidatedSlug;
}

const rawJson = '{"slug":"typescript-runtime-validation-security"}';
const parsed = JSON.parse(rawJson) as unknown;

if (
  typeof parsed === "object" &&
  parsed !== null &&
  Object.hasOwn(parsed, "slug")
) {
  const slug = parseSlug((parsed as Record<string, unknown>).slug);
  console.log(\`Verified slug: \${slug}\`);
}`,
    quiz: [
      {
        questionAr:
          "لماذا لا تكفي عبارة `const user = JSON.parse(body) as User;` لحماية التطبيق من البيانات الخاطئة؟",
        questionEn:
          "Why is `const user = JSON.parse(body) as User;` insufficient to protect an application from malformed payloads?",
        optionsAr: [
          "لأن JSON.parse لا يعمل في TypeScript",
          "لأن الأنواع وتأكيدات as تُمحى بالكامل وقت الترجمة ولا تُولّد أي فحص وقت التشغيل",
          "لأن `as User` تحوّل جميع الحقول إلى أرقام تلقائيًا",
          "لأنها تمنع المترجم من بناء ملفات .d.ts",
        ],
        optionsEn: [
          "Because JSON.parse does not work in TypeScript",
          "Because types and `as` assertions are erased at compile time and emit zero runtime checks",
          "Because `as User` coerces all fields to numbers",
          "Because it stops tsc from emitting .d.ts files",
        ],
        answer: 1,
        explanationAr:
          "تأكيد النوع `as User` يغيّر نظرة المترجم فقط دون تنفيذ أي تحقق فعلي على محتوى السلسلة النصية وقت التشغيل.",
        explanationEn:
          "The assertion only tells the compiler to trust your assumption without executing any runtime validation.",
      },
      {
        questionAr:
          "ما الفائدة الأمنية من استخدام الأنواع الموسومة (Branded Types) مثل SafeHttpsUrl؟",
        questionEn:
          "What security benefit do branded types such as SafeHttpsUrl provide?",
        optionsAr: [
          "تشفير الروابط داخل المتصفح تلقائيًا",
          "منع تمرير نص خام غير متحقَّق منه إلى دوال تتطلب رابطًا اجتاز دالة الفحص المخصصة",
          "تسريع طلبات fetch عبر HTTP/3",
          "إزالة الحاجة إلى CSP في ترويسات HTTP",
        ],
        optionsEn: [
          "Automatically encrypting URLs in the browser",
          "Preventing raw unvalidated strings from being passed where a validated URL invariant is required",
          "Speeding up fetch calls over HTTP/3",
          "Eliminating the need for CSP headers",
        ],
        answer: 1,
        explanationAr:
          "يفرض الوسم الوهمي (unique symbol) المرور عبر دالة التحقق التي تصدر النوع الموسوم قبل استخدام القيمة.",
        explanationEn:
          "The phantom unique symbol forces callers to pass through the validator function before obtaining a SafeHttpsUrl.",
      },
      {
        questionAr:
          "أي دالة تُفضَّل للتحقق من وجود خاصية مباشرة على كائن قادم من JSON دون فحص سلسلة النموذج الأولي؟",
        questionEn:
          "Which check verifies an own property on parsed JSON without walking the prototype chain?",
        optionsAr: [
          "\"prop\" in obj",
          "Object.hasOwn(obj, \"prop\")",
          "obj.prop !== null",
          "Boolean(obj)",
        ],
        optionsEn: [
          "\"prop\" in obj",
          "Object.hasOwn(obj, \"prop\")",
          "obj.prop !== null",
          "Boolean(obj)",
        ],
        answer: 1,
        explanationAr:
          "تفحص Object.hasOwn الخصائص المملوكة مباشرةً للكائن فقط، بخلاف `in` الذي يشمل خصائص النموذج الأولي.",
        explanationEn:
          "Object.hasOwn inspects only own properties directly on the object, unlike `in` which walks the prototype chain.",
      },
      {
        questionAr:
          "أي مجموعة مفاتيح يجب حظرها عند معالجة كائنات JSON ديناميكية للوقاية من تلوث النموذج الأولي (Prototype Pollution)؟",
        questionEn:
          "Which set of keys must be blocked when processing dynamic JSON objects to prevent prototype pollution?",
        optionsAr: [
          "id, name, email",
          "__proto__, constructor, prototype",
          "get, set, value",
          "default, export, import",
        ],
        optionsEn: [
          "id, name, email",
          "__proto__, constructor, prototype",
          "get, set, value",
          "default, export, import",
        ],
        answer: 1,
        explanationAr:
          "هذه المفاتيح الثلاثة تسمح بالوصول إلى سلسلة النماذج الأولية وتعديل Object.prototype إذا نُسخت دون تصفية.",
        explanationEn:
          "These three keys expose the prototype chain and allow attackers to mutate Object.prototype if merged unfiltered.",
      },
    ],
  },
];
