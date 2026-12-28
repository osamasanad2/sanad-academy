import type { CourseLesson } from "@/data/course-types";

export const tsUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "typescript-react-nextjs-patterns",
    titleAr: "أنماط TypeScript مع React 19 وNext.js",
    titleEn: "TypeScript Patterns with React 19 and Next.js",
    summaryAr:
      "تصميم مكونات وخطافات React 19 متينة باستخدام Props وReactNode وComponentProps والأحداث المصنّفة والمكونات العامة، مع ضبط حدود التسلسل بين مكونات الخادم ومكونات العميل في Next.js.",
    summaryEn:
      "Design resilient React 19 components and hooks using explicit Props, ReactNode, ComponentProps, typed events, generic components, and serializable Server/Client Component boundaries in Next.js.",
    duration: "75 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/jsx.html",
    prerequisitesAr: [
      "إتقان الأنواع العامة (Generics) وأنواع التوحيد المميّزة (Discriminated Unions) وأنواع الأدوات (Utility Types) في TypeScript 5.x.",
      "خبرة عملية في بناء مكونات React واستخدام الخطافات الأساسية مثل useState وuseEffect.",
      "إلمام مبدئي بنموذج App Router في Next.js والفرق المعماري بين Server Components وClient Components.",
    ],
    prerequisitesEn: [
      "Solid command of generics, discriminated unions, and utility types in TypeScript 5.x.",
      "Practical experience building React components with core hooks such as useState and useEffect.",
      "Basic familiarity with the Next.js App Router model and the architectural split between Server and Client Components.",
    ],
    objectivesAr: [
      "تعريف واجهات Props دقيقة باستخدام ReactNode وComponentProps دون الإفراط في التكرار أو اللجوء إلى any.",
      "تصنيف أحداث DOM ونماذج الإدخال في React بدقة تمنع أخطاء الخصائص وقت التشغيل.",
      "بناء مكونات وخطافات عامة (Generic Components & Hooks) تعيد استخدام المنطق مع الحفاظ على استدلال الأنواع.",
      "ضبط حد التسلسل (Serialization Boundary) بين مكونات الخادم والعميل في Next.js وتجنّب تمرير الدوال أو الأصناف غير القابلة للتسلسل.",
    ],
    objectivesEn: [
      "Define precise component Props using ReactNode and ComponentProps without duplicating native DOM attributes or falling back to any.",
      "Type DOM and form events in React accurately to eliminate runtime property access errors.",
      "Build generic components and custom hooks that reuse logic while preserving full type inference.",
      "Enforce the serialization boundary between Next.js Server Components and Client Components to avoid passing non-serializable values.",
    ],
    explanationAr: [
      "عندما ينمو تطبيق ويب مبني بـ React 19 وNext.js من بضع صفحات إلى منصة تعليمية متكاملة، تصبح العقود المكتوبة بين المكونات هي خط الدفاع الأول ضد الأعطال الصامتة. في React 19، لم تعد بحاجة إلى لفّ كل مكون بـ React.FC؛ بل يُفضَّل تصريح الدالة مباشرةً مع نوع Props واضح يُعبّر عن المدخلات المطلوبة والاختيارية بدقة.",
      "توفّر حزمة @types/react أدوات بالغة القوة لتقليل الشيفرة المكررة، أبرزها ReactNode لتمثيل أي محتوى قابل للتصيير (نصوص، عناصر JSX، مصفوفات، null)، وComponentProps<\"button\"> لاستيراد جميع سمات عنصر HTML الأصلي مع إمكانية دمجها أو تقييدها عبر Omit.",
      "أما في بيئة التفاعل، فتوفر React كائنات أحداث مصنّفة (Synthetic Events) مثل React.FormEvent<HTMLFormElement> وReact.ChangeEvent<HTMLInputElement>. يضمن تحديد العنصر المستهدف كمعلمة عامة الوصول الآمن إلى e.currentTarget.value أو e.currentTarget.checked دون أي تحويلات قسرية.",
      "في Next.js App Router، يُضاف بُعد معماري حاسم: الحدود الفاصلة بين Server Components التي تُنفَّذ على الخادم فقط وClient Components الموسومة بـ \"use client\". أي قيمة تعبر هذا الحد يجب أن تكون قابلة للتسلسل (Serializable) عبر React Flight Protocol—ما يعني منع تمرير الدوال العادية أو مثيلات الأصناف أو الرموز أو الأسرار، والسماح فقط بالبيانات الأولية والكائنات البسيطة والمصفوفات أو Server Actions.",
    ],
    explanationEn: [
      "As a React 19 and Next.js application grows from a handful of views into a full learning platform, typed contracts between components become the primary safeguard against silent regressions. In React 19, you rarely need React.FC; declaring plain functions with explicit Props types yields clearer inference, simpler generics, and direct access to ref as a regular prop.",
      "The @types/react package provides high-leverage utilities that eliminate duplicated attribute declarations. ReactNode models any renderable child (strings, numbers, elements, fragments, arrays, or null), while ComponentProps<\"button\"> inherits native HTML attributes so your wrapper components stay aligned with standard accessibility and DOM semantics.",
      "For user interactions, React wraps native events in typed Synthetic Events such as React.FormEvent<HTMLFormElement> and React.ChangeEvent<HTMLInputElement>. Passing the exact element type parameter guarantees safe access to e.currentTarget.value or e.currentTarget.checked without unsafe type assertions.",
      "Next.js App Router introduces an essential architectural boundary between Server Components and Client Components marked with \"use client\". Every prop crossing that boundary must be serializable over the React Flight Protocol—primitives, plain objects, arrays, Dates, or bound Server Actions—while arbitrary closures, class instances, and server-only secrets must never cross the wire.",
    ],
    sections: [
      {
        title: {
          ar: "1. تصميم Props باستخدام ReactNode وComponentProps",
          en: "1. Designing Props with ReactNode and ComponentProps",
        },
        paragraphs: {
          ar: [
            "في React 19 أصبح بإمكان المكونات الوظيفية قبول ref كخاصية عادية ضمن Props دون الحاجة إلى forwardRef. ومع دمج ذلك بـ ComponentProps<\"button\">، تحصل على مكون زر قابل لإعادة الاستخدام يرث تلقائيًا خصائص الوصول مثل aria-label وdisabled وtype.",
            "استخدم Omit عند الرغبة في إعادة تعريف خاصية أصلية أو منع تمريرها، واستفد من ReactNode لخاصية children حتى لا تُقيّد المستهلك بنص خام فقط عندما يحتاج لتمرير أيقونة أو عنصر مركّب.",
          ],
          en: [
            "In React 19, function components accept ref as a regular prop without wrapping everything in forwardRef. Combining that with ComponentProps<\"button\"> produces reusable UI primitives that automatically inherit accessibility attributes such as aria-label, disabled, and type.",
            "Reach for Omit when overriding a native attribute or tightening its allowed values, and type children as ReactNode so callers can pass text, icons, fragments, or nested components cleanly.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import type { ComponentProps, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "danger";

interface ActionButtonProps extends Omit<ComponentProps<"button">, "children"> {
  variant?: ButtonVariant;
  isLoading?: boolean;
  children: ReactNode;
}

export function describeButtonProps(props: ActionButtonProps): string {
  const variant = props.variant ?? "primary";
  const disabled = Boolean(props.disabled || props.isLoading);
  return \`variant=\${variant}, disabled=\${disabled}, type=\${props.type ?? "button"}\`;
}

const sample = describeButtonProps({
  variant: "primary",
  isLoading: true,
  type: "submit",
  "aria-label": "Save lesson",
  children: "Save",
});
console.log(sample);`,
          explanation: {
            ar: "يرث ActionButtonProps جميع خصائص زر HTML الأصلية مع تقييد variant وتأمين children كـ ReactNode، ثم يحسب حالة التعطيل بوضوح.",
            en: "ActionButtonProps inherits native button attributes while constraining variant and typing children as ReactNode, then computes the disabled state explicitly.",
          },
          expectedOutput: "variant=primary, disabled=true, type=submit",
        },
        table: {
          title: {
            ar: "أدوات تصنيف Props الأكثر استخدامًا في React 19",
            en: "Common React 19 Prop Utility Types",
          },
          headers: {
            ar: ["النوع", "الاستخدام الأساسي", "مثال عملي"],
            en: ["Type", "Primary Use Case", "Practical Example"],
          },
          rows: [
            {
              cellsAr: ["ReactNode", "أي محتوى قابل للتصيير داخل JSX", "children?: ReactNode"],
              cellsEn: ["ReactNode", "Any renderable JSX content", "children?: ReactNode"],
            },
            {
              cellsAr: ["ComponentProps<\"el\">", "وراثة سمات عنصر HTML أصلي مع ref", "extends ComponentProps<\"input\">"],
              cellsEn: ["ComponentProps<\"el\">", "Inherit native HTML element props including ref", "extends ComponentProps<\"input\">"],
            },
            {
              cellsAr: ["ReactElement", "تمثيل عنصر JSX محدد فقط (لا يقبل null أو نصًا)", "icon: ReactElement"],
              cellsEn: ["ReactElement", "Specifically a JSX element (excludes primitives/null)", "icon: ReactElement"],
            },
            {
              cellsAr: ["Dispatch<SetStateAction<T>>", "توقيع دالة تحديث الحالة الممررة كمكون فرعي", "onSelect: Dispatch<SetStateAction<string>>"],
              cellsEn: ["Dispatch<SetStateAction<T>>", "Typing a state setter passed as a prop", "onSelect: Dispatch<SetStateAction<string>>"],
            },
          ],
        },
      },
      {
        title: {
          ar: "2. تصنيف الأحداث ومعالجة النماذج بأمان",
          en: "2. Typing Events and Handling Forms Safely",
        },
        paragraphs: {
          ar: [
            "يعتمد أمان النماذج في React على التمييز الدقيق بين currentTarget (العنصر المرتبط بمعالج الحدث نفسه) وtarget (العنصر الذي انطلق منه الحدث فعليًا وقد يكون ابنًا متداخلًا). لهذا فإن TypeScript يُصنّف event.currentTarget تلقائيًا بالنوع الذي تمرره كمعلمة عامة.",
            "عند التعامل مع نماذج التحقق، من الأفضل بناء دالة نقية تحوّل بيانات الحدث أو FormData إلى بنية DTO محقّقة بدل تمرير كائن الحدث الخام إلى طبقات المنطق أو الشبكة.",
          ],
          en: [
            "Safe form handling in React hinges on the distinction between currentTarget (the element to which the handler is attached) and target (the deepest element that originated the event). TypeScript types event.currentTarget with the exact element type parameter you supply.",
            "In form submission flows, extract raw values from FormData or typed state into a validated DTO rather than leaking synthetic event objects into business logic or API clients.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type ChangeLikeEvent<T extends { value: string }> = {
  currentTarget: T;
};

interface EmailInputState {
  value: string;
  error: string | null;
}

function validateEmail(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return "Email is required";
  if (!trimmed.includes("@") || !trimmed.includes(".")) {
    return "Enter a valid email address";
  }
  return null;
}

function handleEmailChange(
  event: ChangeLikeEvent<{ value: string; name: string }>
): EmailInputState {
  const value = event.currentTarget.value;
  return { value, error: validateEmail(value) };
}

console.log(handleEmailChange({ currentTarget: { name: "email", value: "sara@sanad.edu" } }));
console.log(handleEmailChange({ currentTarget: { name: "email", value: "invalid" } }));`,
          explanation: {
            ar: "يحاكي هذا المثال عقد ChangeEvent<HTMLInputElement> بالتركيز على currentTarget.value، ويحوّل الإدخال مباشرةً إلى حالة محقّقة.",
            en: "This snippet mirrors React's ChangeEvent<HTMLInputElement> contract by reading currentTarget.value and immediately mapping it to a validated state object.",
          },
          expectedOutput:
            "{ value: 'sara@sanad.edu', error: null }\n{ value: 'invalid', error: 'Enter a valid email address' }",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "استخدم currentTarget بدلًا من target",
            en: "Prefer currentTarget Over target",
          },
          body: {
            ar: "في معالجات React، يضمن event.currentTarget تطابق النوع مع العنصر المرتبط بالمعالج، بينما يكون event.target من نوع EventTarget العام الذي لا يملك الخاصية value دون تضييق.",
            en: "In React handlers, event.currentTarget matches the element owning the handler, whereas event.target is the broader EventTarget interface without a value property unless narrowed.",
          },
        },
      },
      {
        title: {
          ar: "3. المكونات العامة (Generic Components) والخطافات المخصصة",
          en: "3. Generic Components and Custom Hooks",
        },
        paragraphs: {
          ar: [
            "عند بناء قوائم أو جداول أو حقول اختيار قابلة لإعادة الاستخدام، تتيح لك المكونات العامة ربط نوع العناصر items بنوع دالة استخراج المفتاح getKey ومعالج الاختيار onSelect بحيث يستنتج المترجم نوع item تلقائيًا في كل موقع استخدام.",
            "تنطبق الفكرة نفسها على الخطافات المخصصة (Custom Hooks) مثل useSelection<T> أو useAsyncResource<T>: باستخدام المعلمة العامة T وقيم إرجاع ثابتة عبر as const أو واجهة صريحة، تتفادى تحويل المصفوفات إلى اتحادات فضفاضة.",
          ],
          en: [
            "When authoring reusable lists, tables, or select menus, generic components link the element type of items directly to getKey and onSelect so TypeScript infers the item shape automatically at every call site.",
            "The same principle powers custom hooks such as useSelection<T>: pairing a generic parameter T with an explicit return interface (or as const tuple) prevents TypeScript from widening heterogeneous return tuples into loose union arrays.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface SelectOption<T> {
  items: readonly T[];
  getKey: (item: T) => string;
  getLabel: (item: T) => string;
  onSelect: (item: T) => void;
}

function renderOptions<T>(props: SelectOption<T>): string[] {
  return props.items.map((item) => {
    const line = \`[\${props.getKey(item)}] \${props.getLabel(item)}\`;
    return line;
  });
}

interface CourseItem {
  id: string;
  title: string;
  credits: number;
}

const courses: readonly CourseItem[] = [
  { id: "ts-301", title: "TypeScript Architecture", credits: 3 },
  { id: "nx-204", title: "Next.js App Router", credits: 4 },
];

const rendered = renderOptions({
  items: courses,
  getKey: (c) => c.id,
  getLabel: (c) => \`\${c.title} (\${c.credits} cr)\`,
  onSelect: (c) => console.log("Selected:", c.id),
});

console.log(rendered);`,
          explanation: {
            ar: "بمجرد تمرير courses إلى items، يستنتج المترجم نوع المعامل c في كل من getKey وgetLabel وonSelect كـ CourseItem تلقائيًا.",
            en: "Passing courses to items lets TypeScript infer c as CourseItem automatically inside getKey, getLabel, and onSelect with zero manual annotations.",
          },
          expectedOutput:
            "[ '[ts-301] TypeScript Architecture (3 cr)', '[nx-204] Next.js App Router (4 cr)' ]",
        },
      },
      {
        title: {
          ar: "4. حد التسلسل بين Server Components وClient Components",
          en: "4. Server vs Client Component Serialization Boundary",
        },
        paragraphs: {
          ar: [
            "في Next.js App Router، تُنفَّذ مكونات الخادم (Server Components) دون إرسال شيفرتها إلى المتصفح، لذا يمكنها استعلام قاعدة البيانات وقراءة متغيرات البيئة السرية مباشرةً. عند تمرير بيانات من Server Component إلى Client Component، تُسلسَل هذه البيانات عبر الشبكة وتُعاد قراءتها في المتصفح.",
            "يفرض هذا الحد نمط DTO واضحًا للواجهة (View Model DTO): حوّل سجلات قاعدة البيانات أو الأصناف المعقّدة إلى كائنات بسيطة تحتوي فقط على أنواع قابلة للتسلسل (string, number, boolean, null, arrays, plain objects, ISO date strings) قبل تمريرها، وتحقّق من عدم تسرب أي حقول حساسة مثل passwordHash أو رموز الجلسة.",
          ],
          en: [
            "In the Next.js App Router, Server Components execute strictly on the server, allowing direct database access and secret reads without shipping code to the browser. Props passed into a Client Component must be serialized across the network boundary and reconstructed on the client.",
            "Enforce a dedicated View Model DTO at this boundary: convert database records and class instances into plain JSON-safe objects (strings, numbers, booleans, null, arrays, and ISO timestamps) and strip sensitive fields such as passwordHash or session tokens before rendering client trees.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type JsonPrimitive = string | number | boolean | null;
type Serializable =
  | JsonPrimitive
  | readonly Serializable[]
  | { readonly [key: string]: Serializable };

// Server-side record (contains sensitive field that must NOT cross the boundary)
interface UserDbRecord {
  id: string;
  fullName: string;
  role: "student" | "instructor";
  passwordHash: string;
  lastLoginAt: Date;
}

// Public Client Component DTO (strictly Serializable)
interface UserBadgeProps extends Record<string, Serializable> {
  id: string;
  fullName: string;
  role: "student" | "instructor";
  lastLoginIso: string;
}

function toUserBadgeProps(record: UserDbRecord): UserBadgeProps {
  return {
    id: record.id,
    fullName: record.fullName,
    role: record.role,
    lastLoginIso: record.lastLoginAt.toISOString(),
  };
}

const props = toUserBadgeProps({
  id: "u-42",
  fullName: "Nadia Al-Harbi",
  role: "instructor",
  passwordHash: "$2b$12$never-expose-me",
  lastLoginAt: new Date("2026-12-20T09:30:00.000Z"),
});
console.log(JSON.stringify(props));`,
          explanation: {
            ar: "يفرض النوع Serializable مع الدالة المحوّلة toUserBadgeProps تحويل التاريخ إلى ISO string وإسقاط passwordHash قبل عبور حد العميل.",
            en: "The Serializable constraint and toUserBadgeProps mapper convert Date instances to ISO strings and strip passwordHash before crossing the Client Component boundary.",
          },
          expectedOutput:
            '{"id":"u-42","fullName":"Nadia Al-Harbi","role":"instructor","lastLoginIso":"2026-12-20T09:30:00.000Z"}',
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا تمرر سجلات قاعدة البيانات الخام إلى مكونات العميل",
            en: "Never Pass Raw Database Records to Client Components",
          },
          body: {
            ar: "كل خاصية تُمرّر إلى مكون موسوم بـ \"use client\" تُضمَّن حرفيًا في حمولة HTML/Flight المرسلة إلى المتصفح ويمكن لأي مستخدم فحصها في أدوات المطور. اعتمد دائمًا دالة تحويل (Mapper/DTO) صريحة تُدرج الحقول الآمنة فقط (Allowlist).",
            en: "Every prop passed into a \"use client\" component is serialized into the HTML/Flight payload sent to the browser and is trivially readable in DevTools. Always map server records through an explicit allowlist DTO before handing them to client components.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تمرير دوال عادية من Server Component إلى Client Component",
          en: "Passing Plain Functions from Server to Client Components",
        },
        body: {
          ar: "لا يمكن تسلسل الدوال العادية عبر الشبكة بين الخادم والعميل. إذا حاولت تمرير دالة onClick من Server Component إلى Client Component فستفشل عملية التصيير وقت التشغيل. عرّف معالجات التفاعل داخل مكون العميل نفسه، أو استخدم Server Actions الموسومة بـ \"use server\" فقط لعمليات الخادم.",
          en: "Plain JavaScript functions cannot be serialized across the Server/Client boundary. Passing an inline callback from a Server Component to a Client Component throws at runtime. Define interactive handlers inside the Client Component, or use \"use server\" Server Actions for server mutations.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الإفراط في استخدام React.FC أو حذف خصائص key/children",
          en: "Overusing React.FC or Losing Generic Inference",
        },
        body: {
          ar: "كتابة المكونات العامة عبر React.FC تعقّد استدلال الأنواع وتُضعف وضوح التوقيع. عرّف الدوال مباشرةً بمعاملات Props مصنّفة بدقة: function DataList<T>(props: DataListProps<T>).",
          en: "Typing generic components with React.FC obscures inference and adds unnecessary boilerplate. Declare standard functions with typed props instead: function DataList<T>(props: DataListProps<T>).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مكون Badge مصنّف بـ ComponentProps",
          en: "Exercise 1: Typed Badge Component Props",
        },
        prompt: {
          ar: "عرّف واجهة BadgeProps ترث سمات عنصر <span> وتضيف خاصية tone بقيم محددة (\"info\" | \"success\" | \"warning\") وchildren من نوع ReactNode، ثم اكتب دالة formatBadgeClass تعيد صنف CSS المناسب.",
          en: "Define a BadgeProps interface extending <span> attributes with a tone union (\"info\" | \"success\" | \"warning\") and ReactNode children, then write a formatBadgeClass helper returning the mapped CSS class string.",
        },
        requirements: {
          ar: [
            "استخدام ComponentProps<\"span\"> أو Omit عند الحاجة.",
            "منع قبول أي قيمة لـ tone خارج الاتحاد المحدّد.",
            "استخدام Record<BadgeTone, string> لخريطة الأصناف لضمان الشمولية.",
          ],
          en: [
            "Use ComponentProps<\"span\"> (with Omit if overriding).",
            "Restrict tone strictly to the defined string literal union.",
            "Map classes using Record<BadgeTone, string> for exhaustiveness.",
          ],
        },
        hint: {
          ar: "استخدم خريطة Record<BadgeTone, string> ثم اجمع الصنف الأساسي مع صنف النغمة وأي className إضافي.",
          en: "Create a Record<BadgeTone, string> lookup map and combine the base class with the tone class and any optional className.",
        },
        solution: {
          language: "typescript",
          code: `import type { ComponentProps, ReactNode } from "react";

type BadgeTone = "info" | "success" | "warning";

const TONE_CLASSES: Record<BadgeTone, string> = {
  info: "badge-info",
  success: "badge-success",
  warning: "badge-warning",
};

interface BadgeProps extends Omit<ComponentProps<"span">, "children"> {
  tone: BadgeTone;
  children: ReactNode;
}

export function formatBadgeClass(
  props: Pick<BadgeProps, "tone" | "className">
): string {
  return ["badge", TONE_CLASSES[props.tone], props.className]
    .filter(Boolean)
    .join(" ");
}

console.log(formatBadgeClass({ tone: "success", className: "px-2" }));`,
          explanation: {
            ar: "يضمن Record<BadgeTone, string> تغطية كل حالة جديدة تُضاف إلى الاتحاد تلقائيًا وقت الترجمة.",
            en: "Record<BadgeTone, string> guarantees exhaustive class mapping whenever a new tone literal is added.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة تحويل آمنة لحد Server/Client",
          en: "Exercise 2: Safe Server-to-Client DTO Mapper",
        },
        prompt: {
          ar: "لديك سجل CourseRecord يحتوي على secretGradingKey وupdatedAt: Date. اكتب دالة toCourseCardProps تُنتج كائنًا قابلًا للتسلسل يسقط المفتاح السري ويحوّل التاريخ إلى نص ISO.",
          en: "Given a CourseRecord containing secretGradingKey and updatedAt: Date, write a toCourseCardProps mapper that produces a serializable object omitting the secret key and converting the Date to an ISO string.",
        },
        requirements: {
          ar: [
            "تعريف نوع مخرج صريح CourseCardProps بدون الحقل السري.",
            "تحويل updatedAt إلى string باستخدام toISOString().",
            "التأكد من عدم نسخ الكائن بالكامل عبر spread (...record).",
          ],
          en: [
            "Define an explicit CourseCardProps output type excluding the secret field.",
            "Convert updatedAt to a string via toISOString().",
            "Avoid blindly spreading ...record into the returned object.",
          ],
        },
        hint: {
          ar: "استخدم قائمة السماح الصريحة (Explicit Allowlist) بإرجاع كل حقل مسموح بالاسم.",
          en: "Return an explicit allowlist object listing only the approved client-safe properties by name.",
        },
        solution: {
          language: "typescript",
          code: `interface CourseRecord {
  slug: string;
  title: string;
  published: boolean;
  secretGradingKey: string;
  updatedAt: Date;
}

interface CourseCardProps {
  slug: string;
  title: string;
  published: boolean;
  updatedAtIso: string;
}

export function toCourseCardProps(record: CourseRecord): CourseCardProps {
  return {
    slug: record.slug,
    title: record.title,
    published: record.published,
    updatedAtIso: record.updatedAt.toISOString(),
  };
}

console.log(
  toCourseCardProps({
    slug: "ts-core",
    title: "TypeScript Core",
    published: true,
    secretGradingKey: "internal-only",
    updatedAt: new Date("2026-12-22T00:00:00.000Z"),
  })
);`,
          explanation: {
            ar: "بناء الكائن عبر Allowlist يحمي من تسرب أي حقل سري مستقبلي يُضاف إلى جدول قاعدة البيانات.",
            en: "Constructing the DTO with an explicit allowlist prevents accidental leaks even if sensitive columns are added later.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم ComponentProps<\"element\"> وReactNode لكتابة مكونات React 19 مرنة ومتوافقة مع معايير الوصول.",
      "اقرأ بيانات أحداث النماذج من event.currentTarget وليس event.target لضمان دقة النوع.",
      "اعتمد المكونات العامة (Generic Components) للحفاظ على استدلال الأنواع عبر items وgetKey وonSelect.",
      "احترم حد التسلسل بين Server Components وClient Components باستخدام DTOs صريحة (Allowlist) وإسقاط الأسرار.",
    ],
    takeawaysEn: [
      "Use ComponentProps<\"element\"> and ReactNode to craft flexible, accessible React 19 components without boilerplate.",
      "Read typed form event data from event.currentTarget rather than event.target for guaranteed type accuracy.",
      "Leverage generic components and hooks so item shapes flow cleanly into callbacks and selectors.",
      "Enforce the Server/Client serialization boundary with explicit allowlist DTOs that omit secrets and non-serializable values.",
    ],
    glossary: [
      {
        term: "ReactNode",
        definition: {
          ar: "نوع يمثّل أي قيمة تستطيع React تصييرها داخل JSX بما يشمل النصوص والأرقام والعناصر والمصفوفات وnull.",
          en: "A union type representing anything React can render inside JSX, including strings, numbers, elements, arrays, and null.",
        },
      },
      {
        term: "ComponentProps<T>",
        definition: {
          ar: "نوع أداة من @types/react يستخرج جميع خصائص عنصر HTML أصلي أو مكون React آخر.",
          en: "A utility type from @types/react that extracts the full prop surface of a native HTML element or React component.",
        },
      },
      {
        term: "SyntheticEvent",
        definition: {
          ar: "غلاف متوافق عبر المتصفحات توفره React لأحداث DOM مع دعم التصنيف الدقيق عبر معامل عام للعنصر.",
          en: "React's cross-browser wrapper around native DOM events, parameterized by the attached element type.",
        },
      },
      {
        term: "Serialization Boundary",
        definition: {
          ar: "الحد المعماري الفاصل بين Server Components وClient Components الذي لا يُسمح إلا للبيانات القابلة للتسلسل بعبوره.",
          en: "The Next.js architectural boundary between Server and Client Components that only serializable values may cross.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// React 19 & Next.js boundary pattern (framework-free runnable demo)
type CourseLevel = "beginner" | "intermediate" | "advanced";

interface LessonRowDb {
  id: string;
  title: string;
  level: CourseLevel;
  internalNotes: string;
  updatedAt: Date;
}

interface LessonCardDto {
  id: string;
  title: string;
  level: CourseLevel;
  updatedAtIso: string;
}

function mapToClientDto(row: LessonRowDb): LessonCardDto {
  return {
    id: row.id,
    title: row.title,
    level: row.level,
    updatedAtIso: row.updatedAt.toISOString(),
  };
}

function renderList<T>(
  items: readonly T[],
  getKey: (item: T) => string,
  format: (item: T) => string
): string[] {
  return items.map((item) => \`\${getKey(item)}: \${format(item)}\`);
}

const dbRows: readonly LessonRowDb[] = [
  {
    id: "l-1",
    title: "React 19 Props",
    level: "intermediate",
    internalNotes: "Draft review pending",
    updatedAt: new Date("2026-12-22T12:00:00.000Z"),
  },
];

const clientDtos = dbRows.map(mapToClientDto);
console.log(renderList(clientDtos, (d) => d.id, (d) => \`\${d.title} [\${d.level}]\`));`,
    quiz: [
      {
        questionAr: "أي نوع في @types/react يُعدّ الأنسب لتصنيف خاصية children عندما تقبل نصوصًا وعناصر JSX ومصفوفات وnull؟",
        questionEn: "Which type in @types/react is most appropriate for a children prop that accepts text, JSX elements, arrays, and null?",
        optionsAr: ["ReactElement", "ReactNode", "ComponentProps", "EventTarget"],
        optionsEn: ["ReactElement", "ReactNode", "ComponentProps", "EventTarget"],
        answer: 1,
        explanationAr: "يشمل ReactNode جميع القيم القابلة للتصيير في React بينما يقتصر ReactElement على كائنات عناصر JSX فقط.",
        explanationEn: "ReactNode covers every value React can render, whereas ReactElement only allows JSX element objects.",
      },
      {
        questionAr: "لماذا يُفضّل قراءة قيمة حقل الإدخال عبر event.currentTarget.value بدلًا من event.target.value؟",
        questionEn: "Why should you read an input value from event.currentTarget.value instead of event.target.value?",
        optionsAr: [
          "لأن currentTarget مُصنّف بدقة بالعنصر المرتبط بمعالج الحدث",
          "لأن target محذوف في React 19",
          "لأن currentTarget يتجاوز التحقق الأمني",
          "لأن target يعيد دائمًا قيمة رقمية",
        ],
        optionsEn: [
          "Because currentTarget is strictly typed as the element owning the handler",
          "Because target was removed in React 19",
          "Because currentTarget bypasses runtime checks",
          "Because target always returns a number",
        ],
        answer: 0,
        explanationAr: "يحمل event.currentTarget النوع العام الذي تمرره إلى ChangeEvent<HTMLInputElement> بينما يبقى event.target من نوع EventTarget العام.",
        explanationEn: "event.currentTarget carries the exact element type parameter from ChangeEvent<HTMLInputElement>, whereas event.target is the generic EventTarget.",
      },
      {
        questionAr: "أي من القيم التالية يمكن تمريرها بأمان من Server Component إلى Client Component في Next.js؟",
        questionEn: "Which of the following values can safely cross the boundary from a Server Component to a Client Component in Next.js?",
        optionsAr: [
          "دالة callback عادية غير موسومة بـ use server",
          "مثيل من صنف DatabaseClient يحتوي على اتصال مفتوح",
          "كائن DTO بسيط يحتوي على نصوص وأرقام وISO date string",
          "سجل المستخدم الخام المتضمن لحقل passwordHash",
        ],
        optionsEn: [
          "A plain inline callback function",
          "A DatabaseClient class instance holding an open socket",
          "A plain DTO containing strings, numbers, and an ISO date string",
          "A raw database user row including passwordHash",
        ],
        answer: 2,
        explanationAr: "يجب أن تكون الخصائص الممررة إلى Client Components قابلة للتسلسل وخالية من الأسرار أو الدوال العادية أو مثيلات الأصناف المعقّدة.",
        explanationEn: "Props crossing into Client Components must be serializable and stripped of secrets, plain functions, and complex class instances.",
      },
      {
        questionAr: "ما الفائدة الأساسية لاستخدام ComponentProps<\"button\"> عند بناء مكون زر مخصص؟",
        questionEn: "What is the main benefit of extending ComponentProps<\"button\"> when building a custom button component?",
        optionsAr: [
          "تحويل الزر تلقائيًا إلى رابط <a>",
          "وراثة سمات HTML القياسية مثل disabled وtype وaria-label دون تكرارها يدويًا",
          "تعطيل الفحص الصارم للأنواع داخل المكون",
          "منع استخدام المكون داخل Client Components",
        ],
        optionsEn: [
          "Automatically turning the button into an <a> link",
          "Inheriting native HTML attributes such as disabled, type, and aria-label without manually duplicating them",
          "Disabling strict type checking inside the component",
          "Preventing the component from running inside Client Components",
        ],
        answer: 1,
        explanationAr: "تضمن ComponentProps<\"button\"> بقاء المكون متسقًا مع سمات HTML الأصلية وخصائص الوصول.",
        explanationEn: "ComponentProps<\"button\"> keeps custom UI primitives aligned with standard HTML and accessibility attributes.",
      },
    ],
  },
  {
    slug: "typescript-nodejs-api-contracts",
    titleAr: "TypeScript مع Node.js وعقود API",
    titleEn: "TypeScript with Node.js and API Contracts",
    summaryAr:
      "بناء خدمات Node.js موثوقة عبر تصنيف معالجات HTTP، والتحقق من متغيرات البيئة عند الإقلاع، واستخدام نمط Result<T, E> المميّز وعقود DTO الصارمة دون استخدام any مع req.body.",
    summaryEn:
      "Build reliable Node.js services with typed HTTP handlers, validated startup environment configuration, discriminated union Result<T, E> flows, and strict DTOs without using any on req.body.",
    duration: "90 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    prerequisitesAr: [
      "فهم التضييق (Type Narrowing) واستخدام النوع unknown وحراس الأنواع (Type Guards).",
      "إلمام بأساسيات بروتوكول HTTP (الطرق، رموز الحالة، الترويسات، جسم الطلب JSON).",
      "معرفة أساسية بتشغيل تطبيقات Node.js وقراءة process.env.",
    ],
    prerequisitesEn: [
      "Understanding of type narrowing, the unknown type, and custom type guards.",
      "Familiarity with HTTP fundamentals (methods, status codes, headers, JSON bodies).",
      "Basic experience running Node.js services and reading process.env.",
    ],
    objectivesAr: [
      "تصنيف معالجات HTTP وطلبات الخادم مع التعامل مع الأجسام الواردة كـ unknown والتحقق منها وقت التشغيل.",
      "بناء مدقق لمتغيرات البيئة (Validated Env Config) يفشل مبكرًا عند الإقلاع بدل التعطل لاحقًا.",
      "تطبيق اتحاد التمييز Result<T, E> لتمثيل النجاح والفشل المتوقع دون إساءة استخدام الاستثناءات.",
      "منع تسرب بيانات داخلية أو حقول غير متوقعة باستخدام عقود DTO صارمة لمدخلات ومخرجات API.",
    ],
    objectivesEn: [
      "Type HTTP handlers while treating incoming request bodies as unknown and validating them at runtime.",
      "Build a fail-fast environment configuration validator executed at process startup.",
      "Apply the discriminated union Result<T, E> pattern to model expected success and failure outcomes explicitly.",
      "Prevent internal data leakage or unexpected fields using strict request and response DTO contracts.",
    ],
    explanationAr: [
      "تنتهي ضمانات TypeScript عند حدود الترجمة (Compile Time)، لكن خادم Node.js يعيش في عالم وقت التشغيل حيث قد يصل جسم طلب JSON ناقصًا أو معدّلًا، وقد يغيب متغير بيئة حرج عند النشر. لذلك فإن التعامل مع req.body على أنه any يشكّل ثغرة تصميمية تمنحك شعورًا زائفًا بالأمان.",
      "القاعدة الذهبية في تطوير APIs بـ TypeScript هي: اعتبر كل مدخل خارجي (req.body، req.query، ترويسات HTTP، متغيرات process.env) من النوع unknown، ثم مرّره عبر حارس نوع أو مخطط تحقق وقت التشغيل يُرجع عقد DTO صارمًا أو خطأً منظمًا.",
      "وبدلًا من رمي استثناءات عشوائية لأخطاء الأعمال المتوقعة (مثل بريد غير صالح أو مورد غير موجود)، يوفّر نمط Result<T, E> القائم على Discriminated Union تمثيلًا صريحًا لكل نتيجة: { ok: true; value: T } أو { ok: false; error: E }، ما يُجبر المستدعي على معالجة المسارين.",
      "أخيرًا، يجب التحقق من إعدادات البيئة (مثل المنفذ، رابط قاعدة البيانات، المدة الزمنية للمهلة) مرة واحدة عند إقلاع التطبيق وإيقافه برسالة واضحة عند أي نقص، مع عدم تضمين القيم السرية في سجلات الأخطاء أو استجابات العميل.",
    ],
    explanationEn: [
      "TypeScript's static guarantees disappear at compile time, yet a Node.js server operates entirely at runtime where incoming JSON bodies may be malformed and critical environment variables may be missing during deployment. Typing req.body as any creates a dangerous illusion of safety.",
      "The golden rule for TypeScript API engineering is simple: treat every external input (req.body, req.query, headers, and process.env) as unknown, then pass it through a runtime validator or type guard that yields either a strict DTO or a structured error.",
      "Instead of throwing untyped exceptions for expected domain failures (such as invalid email syntax or missing resources), a discriminated union Result<T, E> models both branches explicitly: { ok: true; value: T } or { ok: false; error: E }. The compiler then forces callers to handle failure paths.",
      "Finally, validate environment configuration once at startup and fail fast with clear diagnostics if a required key is missing or malformed—never logging secret values and never exposing raw configuration errors to API clients.",
    ],
    sections: [
      {
        title: {
          ar: "1. التحقق من متغيرات البيئة عند الإقلاع",
          en: "1. Validated Environment Configuration at Startup",
        },
        paragraphs: {
          ar: [
            "في Node.js، يُصنّف كل مفتاح في process.env كـ string | undefined. قراءة process.env.PORT مباشرةً في عمق التطبيق تنشر الفحوصات في كل ملف وتُعرّض الخدمة لأعطال متأخرة بعد بدء استقبال الطلبات.",
            "الحل الاحترافي هو إنشاء وحدة env.ts تُحمّل المتغيرات وتتحقق من نوعها ونطاقها وتصدّر كائنًا مجمدًا (readonly) مضمون الصلاحية لبقية التطبيق.",
          ],
          en: [
            "In Node.js, every property of process.env is typed as string | undefined. Reading process.env.PORT deep inside route handlers scatters null checks across the codebase and delays failures until traffic hits that path.",
            "Instead, centralize startup parsing in a config module that validates presence, format, and numeric ranges once, returning a readonly typed configuration object to the rest of the service.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface AppConfig {
  readonly port: number;
  readonly nodeEnv: "development" | "test" | "production";
  readonly apiTimeoutMs: number;
  readonly databaseUrl: string;
}

type EnvSource = Record<string, string | undefined>;

function loadConfig(env: EnvSource): AppConfig {
  const rawPort = env.PORT ?? "3000";
  const port = Number(rawPort);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid PORT: must be an integer between 1 and 65535");
  }

  const nodeEnv = env.NODE_ENV ?? "development";
  if (nodeEnv !== "development" && nodeEnv !== "test" && nodeEnv !== "production") {
    throw new Error("Invalid NODE_ENV");
  }

  const apiTimeoutMs = Number(env.API_TIMEOUT_MS ?? "5000");
  if (!Number.isFinite(apiTimeoutMs) || apiTimeoutMs < 100) {
    throw new Error("Invalid API_TIMEOUT_MS: must be >= 100");
  }

  const databaseUrl = env.DATABASE_URL;
  if (!databaseUrl || !databaseUrl.startsWith("postgres")) {
    throw new Error("Missing or invalid DATABASE_URL");
  }

  return Object.freeze({ port, nodeEnv, apiTimeoutMs, databaseUrl });
}

const cfg = loadConfig({
  PORT: "8080",
  NODE_ENV: "production",
  DATABASE_URL: "postgres://localhost:5432/sanad",
});
console.log({ port: cfg.port, nodeEnv: cfg.nodeEnv, apiTimeoutMs: cfg.apiTimeoutMs });`,
          explanation: {
            ar: "تحقق loadConfig من كل متغير بيئة دون طباعة القيمة الحساسة DATABASE_URL في رسالة الخطأ أو السجل، ثم تجمد الكائن الناتج.",
            en: "loadConfig validates each environment variable without leaking sensitive values like DATABASE_URL in error messages, then freezes the returned config object.",
          },
          expectedOutput: "{ port: 8080, nodeEnv: 'production', apiTimeoutMs: 5000 }",
        },
      },
      {
        title: {
          ar: "2. نمط Result<T, E> باستخدام Discriminated Unions",
          en: "2. The Result<T, E> Discriminated Union Pattern",
        },
        paragraphs: {
          ar: [
            "يمثّل نمط Result<T, E> عقدًا واضحًا بين طبقات الخدمة: إما نجاح يحمل قيمة مصنّفة أو فشل يحمل كود خطأ ورسالة آمنة للعرض. يعتمد هذا النمط على الخاصية المميِّزة ok: true | false.",
            "يمتاز هذا النمط عن try/catch بأن الأخطاء المتوقعة تصبح جزءًا من توقيع الدالة نفسه، فلا يمكن لأي مطور استهلاك القيمة قبل التحقق من ok.",
          ],
          en: [
            "Result<T, E> establishes an explicit contract between service layers: either success carrying a typed payload or failure carrying a structured error code and user-safe message, discriminated by ok: true | false.",
            "Unlike thrown exceptions, expected errors appear directly in the function signature, forcing callers to narrow on ok before touching value.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type Result<T, E> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

interface ApiError {
  readonly code: "VALIDATION_ERROR" | "NOT_FOUND" | "CONFLICT";
  readonly message: string;
}

function parsePositiveInt(raw: string): Result<number, ApiError> {
  const num = Number(raw);
  if (!Number.isInteger(num) || num <= 0) {
    return err({ code: "VALIDATION_ERROR", message: "Value must be a positive integer" });
  }
  return ok(num);
}

const good = parsePositiveInt("12");
const bad = parsePositiveInt("-3");

console.log(good.ok ? \`count=\${good.value}\` : good.error.code);
console.log(bad.ok ? \`count=\${bad.value}\` : bad.error.code);`,
          explanation: {
            ar: "عند فحص good.ok وbad.ok، يضيّق المترجم النوع تلقائيًا ليتيح الوصول إلى value في فرع النجاح وerror في فرع الفشل فقط.",
            en: "Checking .ok narrows the union automatically so value is only accessible on success and error only on failure.",
          },
          expectedOutput: "count=12\nVALIDATION_ERROR",
        },
        table: {
          title: {
            ar: "مقارنة بين Result<T, E> والاستثناءات (throw)",
            en: "Comparing Result<T, E> vs Thrown Exceptions",
          },
          headers: {
            ar: ["المعيار", "Result<T, E>", "الاستثناءات (throw / catch)"],
            en: ["Criterion", "Result<T, E>", "Exceptions (throw / catch)"],
          },
          rows: [
            {
              cellsAr: ["الظهور في التوقيع", "صريح ومرئي للمترجم", "مخفي؛ لا تصفه TypeScript في توقيع الدالة"],
              cellsEn: ["Signature visibility", "Explicit and compiler-checked", "Hidden; TypeScript does not track thrown types"],
            },
            {
              cellsAr: ["أفضل استخدام", "أخطاء التحقق والمنطق المتوقعة", "الأعطال غير المتوقعة أو فشل البنية التحتية"],
              cellsEn: ["Best suited for", "Expected validation and domain errors", "Unexpected bugs or infrastructure faults"],
            },
            {
              cellsAr: ["التحكم بالتدفق", "خطي وسهل الاختبار", "يقفز إلى أقرب catch وقد يُسقط سياق النوع"],
              cellsEn: ["Control flow", "Linear and easy to unit-test", "Jumps to nearest catch where error starts as unknown"],
            },
          ],
        },
      },
      {
        title: {
          ar: "3. التحقق من req.body وتجنّب any تمامًا",
          en: "3. Validating req.body and Eliminating any",
        },
        paragraphs: {
          ar: [
            "إذا قبل معالج HTTP جسمًا من نوع unknown، فستمنعك TypeScript من قراءة body.email أو body.role مباشرةً. هذا السلوك مقصود لأنه يحمي الخادم من افتراض بنية قد تكون غير صحيحة أو معدّلة عمدًا.",
            "بكتابة دالة تحليل (Parser) صريحة تبني DTO جديدًا من الحقول المسموحة فقط، تحصل على ميزتين في آنٍ واحد: ضمان نوع كامل، ومنع هجمات Mass Assignment التي تحقن حقولًا مثل isAdmin: true في الطلب.",
          ],
          en: [
            "Typing a request body as unknown stops you from accessing body.email or body.role directly. That friction is intentional: it prevents handlers from trusting unverified external payloads.",
            "Writing an explicit parser that constructs a fresh DTO from allowlisted properties achieves two goals simultaneously: runtime-backed type safety and protection against mass-assignment attacks (such as injecting isAdmin: true).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface CreateEnrollmentDto {
  readonly courseSlug: string;
  readonly track: "self-paced" | "cohort";
}

type ParseResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly message: string };

function parseCreateEnrollment(body: unknown): ParseResult<CreateEnrollmentDto> {
  if (typeof body !== "object" || body === null) {
    return { ok: false, message: "Request body must be a JSON object" };
  }

  const candidate = body as Record<string, unknown>;
  const courseSlug = candidate.courseSlug;
  const track = candidate.track;

  if (typeof courseSlug !== "string" || courseSlug.trim().length < 2) {
    return { ok: false, message: "courseSlug must be a non-empty string" };
  }
  if (track !== "self-paced" && track !== "cohort") {
    return { ok: false, message: "track must be 'self-paced' or 'cohort'" };
  }

  return { ok: true, value: { courseSlug: courseSlug.trim(), track } };
}

console.log(parseCreateEnrollment({ courseSlug: "ts-101", track: "cohort", isAdmin: true }));
console.log(parseCreateEnrollment({ courseSlug: "", track: "cohort" }));`,
          explanation: {
            ar: "لاحظ أن الحقل الدخيل isAdmin: true يتم تجاهله كليًا عند بناء CreateEnrollmentDto الصارم.",
            en: "Notice that the injected isAdmin: true property is completely dropped when constructing the strict CreateEnrollmentDto.",
          },
          expectedOutput:
            "{ ok: true, value: { courseSlug: 'ts-101', track: 'cohort' } }\n{ ok: false, message: 'courseSlug must be a non-empty string' }",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحقّق من كل المدخلات غير الموثوقة وقت التشغيل",
            en: "Always Validate Untrusted Request Bodies at Runtime",
          },
          body: {
            ar: "استخدام type assertion مثل req.body as CreateEnrollmentDto لا ينفّذ أي فحص وقت التشغيل ويترك خادمك عرضةً للانهيار أو حقن البيانات أو Mass Assignment. اعتمد التحقق الفعلي (أو مكتبة مخططات) عند كل نقطة نهاية.",
            en: "A bare assertion like req.body as CreateEnrollmentDto emits zero runtime checks and leaves endpoints vulnerable to malformed payloads and mass assignment. Perform real runtime validation on every inbound boundary.",
          },
        },
      },
      {
        title: {
          ar: "4. تصنيف معالجات HTTP واستجاباتها الموحّدة",
          en: "4. Typing HTTP Handlers and Uniform Responses",
        },
        paragraphs: {
          ar: [
            "يمكن توحيد شكل معالجات HTTP عبر واجهتي HttpRequest وHttpResponse محددتين، بحيث يُعيد كل معالج بنية استجابة موحّدة تتضمن رمز الحالة status وجسم JSON مصنّف.",
            "يساعد هذا التصميم في فصل منطق المعالج عن تفاصيل إطار العمل، مما يجعل اختبارات الوحدة سريعة ولا تتطلب تشغيل خادم حقيقي أو محاكاة معقّدة.",
          ],
          en: [
            "Standardizing HTTP handlers around minimal HttpRequest and HttpResponse interfaces ensures every endpoint returns a predictable status code and typed JSON body.",
            "This separation decouples handler logic from framework internals, making unit tests fast and straightforward without spinning up a live network listener.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface HttpRequest {
  readonly method: string;
  readonly body: unknown;
}

interface HttpResponse<T> {
  readonly status: number;
  readonly body: T;
}

type EnrollmentHandlerResponse = HttpResponse<
  | { readonly enrolled: true; readonly courseSlug: string }
  | { readonly error: string }
>;

function handleEnrollment(req: HttpRequest): EnrollmentHandlerResponse {
  if (req.method !== "POST") {
    return { status: 405, body: { error: "Method not allowed" } };
  }
  const parsed =
    typeof req.body === "object" &&
    req.body !== null &&
    "courseSlug" in req.body &&
    typeof (req.body as { courseSlug: unknown }).courseSlug === "string"
      ? (req.body as { courseSlug: string }).courseSlug.trim()
      : null;

  if (!parsed) {
    return { status: 400, body: { error: "Invalid courseSlug" } };
  }
  return { status: 201, body: { enrolled: true, courseSlug: parsed } };
}

console.log(handleEnrollment({ method: "POST", body: { courseSlug: "typescript-core" } }));
console.log(handleEnrollment({ method: "GET", body: null }));`,
          explanation: {
            ar: "يُجبر EnrollmentHandlerResponse المعالج على إرجاع استجابة مهيكلة ومتسقة سواء للنجاح (201) أو لرفض الطريقة (405) أو خطأ التحقق (400).",
            en: "EnrollmentHandlerResponse constrains every exit path to return a consistent status code and structured JSON payload.",
          },
          expectedOutput:
            "{ status: 201, body: { enrolled: true, courseSlug: 'typescript-core' } }\n{ status: 405, body: { error: 'Method not allowed' } }",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تحويل req.body قسريًا باستخدام as DTO",
          en: "Casting req.body Blindly with as DTO",
        },
        body: {
          ar: "تُحذف تعبيرات as بالكامل عند ترجمة TypeScript إلى JavaScript. إذا أرسل العميل رقمًا أو null بدل الكائن المتوقع، فسيقع خطأ وقت التشغيل رغم اختفاء تحذيرات المترجم.",
          en: "Type assertions are completely erased during compilation. If a client sends null or a string instead of an object, your handler will crash at runtime even though tsc reported zero errors.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تسجيل أسرار process.env في رسائل فشل الإقلاع",
          en: "Logging Secret Env Values on Validation Failure",
        },
        body: {
          ar: "عند فشل التحقق من متغير بيئة سري مثل API_SECRET أو DATABASE_URL، اذكر اسم المتغير وسبب الفشل فقط، ولا تطبع قيمته الفعلية في السجلات.",
          en: "When validating secret environment variables like API_SECRET or DATABASE_URL, report only the variable name and validation rule—never interpolate the secret value into the error message.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مدقق جسم طلب إنشاء درس",
          en: "Exercise 1: Create Lesson Request Validator",
        },
        prompt: {
          ar: "اكتب دالة parseCreateLesson(body: unknown) تُرجع Result<CreateLessonDto, string> وتتحقق من وجود title (بطول 3 أحرف على الأقل) وdurationMinutes (عدد صحيح موجب بين 5 و240).",
          en: "Write parseCreateLesson(body: unknown) returning Result<CreateLessonDto, string> that validates title (string, length >= 3) and durationMinutes (integer between 5 and 240).",
        },
        requirements: {
          ar: [
            "معالجة body كـ unknown دون استخدام any.",
            "بناء DTO جديد يحتوي فقط على الحقول المسموحة.",
            "إرجاع رسالة خطأ واضحة لكل شرط فاشل.",
          ],
          en: [
            "Accept body as unknown with zero any usage.",
            "Return a fresh DTO with only allowlisted properties.",
            "Return a clear failure message for each invalid condition.",
          ],
        },
        hint: {
          ar: "افحص أولًا typeof body === \"object\" && body !== null ثم استخرج الحقول وضيّق أنواعها واحدًا تلو الآخر.",
          en: "First guard typeof body === \"object\" && body !== null, then read and narrow each field individually.",
        },
        solution: {
          language: "typescript",
          code: `type Result<T, E> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

interface CreateLessonDto {
  readonly title: string;
  readonly durationMinutes: number;
}

export function parseCreateLesson(body: unknown): Result<CreateLessonDto, string> {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Body must be an object" };
  }
  const obj = body as Record<string, unknown>;
  const title = typeof obj.title === "string" ? obj.title.trim() : "";
  if (title.length < 3) {
    return { ok: false, error: "title must be at least 3 characters" };
  }
  const durationMinutes = obj.durationMinutes;
  if (
    typeof durationMinutes !== "number" ||
    !Number.isInteger(durationMinutes) ||
    durationMinutes < 5 ||
    durationMinutes > 240
  ) {
    return { ok: false, error: "durationMinutes must be an integer between 5 and 240" };
  }
  return { ok: true, value: { title, durationMinutes } };
}

console.log(parseCreateLesson({ title: "API Contracts", durationMinutes: 45 }));`,
          explanation: {
            ar: "تحمي الدالة كل حقل بفحص وقت تشغيل مطابق لنوع CreateLessonDto.",
            en: "Every field in CreateLessonDto is backed by an explicit runtime check matching its static type.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة مساعدة لتحويل Result إلى HttpResponse",
          en: "Exercise 2: Mapping Result<T, E> to HttpResponse",
        },
        prompt: {
          ar: "اكتب دالة resultToResponse تحوّل Result<T, ApiError> إلى استجابة HTTP موحّدة برمز الحالة المناسب (200 للنجاح، 400 لـ VALIDATION_ERROR، و404 لـ NOT_FOUND).",
          en: "Write a resultToResponse helper that maps Result<T, ApiError> to an HTTP response object with the right status code (200 on success, 400 for VALIDATION_ERROR, 404 for NOT_FOUND).",
        },
        requirements: {
          ar: [
            "استخدام switch على result.error.code.",
            "ضمان عدم إرجاع قيمة undefined لأي رمز خطأ.",
            "استخدام دالة عامة <T> للحفاظ على نوع جسم النجاح.",
          ],
          en: [
            "Switch exhaustively on result.error.code.",
            "Guarantee a numeric status code for every branch.",
            "Stay generic over <T> to preserve the success payload type.",
          ],
        },
        hint: {
          ar: "عرّف خريطة Record<ApiError[\"code\"], number> أو switch شامل على الأكواد.",
          en: "Use either a Record<ApiError[\"code\"], number> map or an exhaustive switch statement.",
        },
        solution: {
          language: "typescript",
          code: `type ApiErrorCode = "VALIDATION_ERROR" | "NOT_FOUND";
interface ApiError {
  readonly code: ApiErrorCode;
  readonly message: string;
}

type Result<T, E> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

const STATUS_BY_CODE: Record<ApiErrorCode, number> = {
  VALIDATION_ERROR: 400,
  NOT_FOUND: 404,
};

export function resultToResponse<T>(result: Result<T, ApiError>) {
  if (result.ok) {
    return { status: 200, body: result.value } as const;
  }
  return {
    status: STATUS_BY_CODE[result.error.code],
    body: { error: result.error.message, code: result.error.code },
  } as const;
}

console.log(resultToResponse({ ok: false, error: { code: "NOT_FOUND", message: "Lesson not found" } }));`,
          explanation: {
            ar: "تُبقي الدالة خريطة رموز الحالة مركزية ومتسقة عبر جميع نقاط النهاية.",
            en: "The status lookup keeps HTTP status mapping centralized and exhaustive across all handlers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عامل req.body وreq.query وprocess.env دائمًا كـ unknown وتحقق منها وقت التشغيل.",
      "افشل مبكرًا عند الإقلاع عند غياب متغيرات البيئة الحرجة دون تسريب قيمها السرية في السجلات.",
      "استخدم نمط Result<T, E> لتمثيل الأخطاء المتوقعة صراحةً في توقيع الدالة.",
      "ابنِ DTOs صريحة بقائمة السماح (Allowlist) لحماية الخادم من هجمات Mass Assignment.",
    ],
    takeawaysEn: [
      "Always treat req.body, req.query, and process.env as unknown until validated at runtime.",
      "Fail fast during startup when critical environment variables are missing, without logging secret values.",
      "Use Result<T, E> discriminated unions to represent expected domain failures in function signatures.",
      "Construct explicit allowlist DTOs to prevent mass-assignment vulnerabilities.",
    ],
    glossary: [
      {
        term: "DTO (Data Transfer Object)",
        definition: {
          ar: "كائن بسيط يحدّد بدقة بنية البيانات المنتقلة عبر حدود API أو بين طبقات التطبيق.",
          en: "A plain data contract defining the exact shape of payloads crossing an API or layer boundary.",
        },
      },
      {
        term: "Result<T, E>",
        definition: {
          ar: "اتحاد مميّز يمثّل نتيجتي النجاح أو الفشل صراحةً في نظام الأنواع دون الاعتماد على الاستثناءات للأخطاء المتوقعة.",
          en: "A discriminated union encoding success and failure outcomes directly in the type system.",
        },
      },
      {
        term: "Fail-Fast",
        definition: {
          ar: "مبدأ هندسي يقضي بإيقاف التطبيق فورًا عند اكتشاف إعداد خاطئ وقت الإقلاع بدل انتظار حدوث عطل متأخر.",
          en: "A design principle that aborts startup immediately on invalid configuration rather than failing later under load.",
        },
      },
      {
        term: "Mass Assignment",
        definition: {
          ar: "ثغرة تحدث عند نسخ جسم الطلب بالكامل إلى نموذج قاعدة البيانات مما يسمح للمهاجم بتعديل حقول حساسة مثل role أو isAdmin.",
          en: "A vulnerability where raw request payloads are copied directly into models, letting callers overwrite privileged fields.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `type Result<T, E> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

interface RegisterDto {
  readonly email: string;
  readonly displayName: string;
}

function validateRegister(body: unknown): Result<RegisterDto, string> {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "Invalid JSON object" };
  }
  const input = body as Record<string, unknown>;
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const displayName = typeof input.displayName === "string" ? input.displayName.trim() : "";

  if (!email.includes("@")) return { ok: false, error: "Invalid email" };
  if (displayName.length < 2) return { ok: false, error: "Display name too short" };

  return { ok: true, value: { email, displayName } };
}

const attempt = validateRegister({
  email: "Tariq@Sanad.edu",
  displayName: "Tariq",
  role: "admin", // ignored by explicit DTO
});

console.log(attempt);`,
    quiz: [
      {
        questionAr: "ما النوع الأنسب لاستقبال req.body قبل التحقق منه وقت التشغيل؟",
        questionEn: "What is the safest TypeScript type for req.body before runtime validation?",
        optionsAr: ["any", "unknown", "object", "Record<string, any>"],
        optionsEn: ["any", "unknown", "object", "Record<string, any>"],
        answer: 1,
        explanationAr: "يُجبرك unknown على تضييق النوع والتحقق من الحقول وقت التشغيل قبل استخدامها.",
        explanationEn: "unknown forces explicit narrowing and runtime validation before any property can be read.",
      },
      {
        questionAr: "متى يجب التحقق من صحة متغيرات البيئة الحرجة مثل DATABASE_URL وPORT؟",
        questionEn: "When should critical environment variables such as DATABASE_URL and PORT be validated?",
        optionsAr: [
          "عند أول خطأ 500 في الإنتاج",
          "مرة واحدة عند إقلاع التطبيق (Fail-Fast)",
          "داخل المتصفح فقط",
          "لا حاجة للتحقق لأن process.env مصنّف دائمًا كـ string",
        ],
        optionsEn: [
          "After the first 500 error in production",
          "Once at application startup (fail-fast)",
          "Only inside the browser",
          "Never, because process.env properties are always non-empty strings",
        ],
        answer: 1,
        explanationAr: "التحقق المبكر عند الإقلاع يمنع تشغيل خدمة بإعدادات ناقصة ويسهّل اكتشاف أخطاء النشر فورًا.",
        explanationEn: "Fail-fast startup validation catches missing or malformed deployment settings before serving traffic.",
      },
      {
        questionAr: "ما الميزة الرئيسية لنمط Result<T, E> مقارنةً برمي الاستثناءات للأخطاء المتوقعة؟",
        questionEn: "What is the main advantage of Result<T, E> over throwing exceptions for expected failures?",
        optionsAr: [
          "يحذف الحاجة لكتابة أي اختبارات",
          "يجعل احتمالية الفشل ظاهرة في توقيع الدالة ويجبر المستدعي على معالجتها",
          "يُسرّع اتصال قاعدة البيانات تلقائيًا",
          "يسمح بتجاهل أخطاء التحقق بصمت",
        ],
        optionsEn: [
          "It removes the need for unit tests",
          "It encodes failure directly in the function signature and forces callers to handle it",
          "It speeds up database queries automatically",
          "It lets callers silently ignore validation errors",
        ],
        answer: 1,
        explanationAr: "يضطر المستدعي إلى فحص الخاصية المميِّزة ok قبل الوصول إلى value أو error.",
        explanationEn: "Callers must narrow the discriminated ok flag before accessing either value or error.",
      },
      {
        questionAr: "كيف تحمي نقطة النهاية من ثغرة Mass Assignment عند بناء DTO من req.body؟",
        questionEn: "How do you mitigate mass assignment when creating a DTO from req.body?",
        optionsAr: [
          "باستخدام { ...req.body } لإرجاع جميع الحقول",
          "ببناء كائن DTO جديد يحتوي فقط على الحقول المسموح بها صراحةً (Allowlist)",
          "بتحويل الكائن باستخدام as User",
          "بتخزين الطلب في localStorage",
        ],
        optionsEn: [
          "By spreading { ...req.body } directly into the model",
          "By constructing a fresh DTO using an explicit allowlist of approved fields",
          "By casting the payload with as User",
          "By saving the request in localStorage",
        ],
        answer: 1,
        explanationAr: "القائمة البيضاء الصريحة تسقط أي حقول غير متوقعة مثل isAdmin أو role تلقائيًا.",
        explanationEn: "An explicit allowlist drops unexpected fields such as isAdmin or role automatically.",
      },
    ],
  },
  {
    slug: "typescript-openapi-type-generation",
    titleAr: "توليد الأنواع من OpenAPI ومزامنة العقود",
    titleEn: "OpenAPI Type Generation and Contract Sync",
    summaryAr:
      "اعتماد منهجية Contract-First عبر OpenAPI 3.1 وتوليد أنواع TypeScript DTOs تلقائيًا لمنع الانحراف بين الواجهة والخادم، وبناء غلاف fetch مصنّف ومدرك لحماية CSRF.",
    summaryEn:
      "Adopt a contract-first workflow with OpenAPI 3.1 to generate TypeScript DTOs automatically, eliminate client/server drift, and build a CSRF-aware typed fetch wrapper.",
    duration: "85 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/types-from-types.html",
    prerequisitesAr: [
      "فهم أنواع الأدوات والأنواع المفهرسة (Indexed Access Types) مثل Paths[P][M] في TypeScript.",
      "إلمام ببنية طلبات HTTP وترويسات Content-Type وX-CSRF-Token وآلية الكوكيز.",
      "معرفة أساسيات عقود JSON/YAML ومفهوم DTO.",
    ],
    prerequisitesEn: [
      "Familiarity with utility types and indexed access types such as Paths[P][M] in TypeScript.",
      "Working knowledge of HTTP requests, Content-Type and X-CSRF-Token headers, and cookie credentials.",
      "Basic understanding of JSON/YAML API specifications and DTOs.",
    ],
    objectivesAr: [
      "فهم تدفق العمل القائم على العقد أولًا (Contract-First) وكيف يقلّل الأخطاء بين فرق الواجهة والخلفية.",
      "قراءة واستهلاك أنواع paths وcomponents[\"schemas\"] المولّدة من OpenAPI 3.1 دون تعديل يدوي.",
      "منع انحراف العقد (Client/Server Drift) عبر فحص التوليد التلقائي ضمن خط CI.",
      "بناء غلاف fetch مصنّف بالكامل يرسل بيانات الجلسة credentials: \"include\" وترويسة CSRF للطلبات المعدِّلة.",
    ],
    objectivesEn: [
      "Apply a contract-first workflow so backend and frontend teams evolve APIs from a single source of truth.",
      "Consume generated OpenAPI 3.1 paths and components[\"schemas\"] types accurately without hand-editing output.",
      "Prevent client/server drift by verifying generated type files inside continuous integration.",
      "Implement a typed fetch wrapper that includes session credentials and attaches CSRF headers on mutating requests.",
    ],
    explanationAr: [
      "عندما يكتب فريق الخلفية نماذج Django وفريق الواجهة واجهات TypeScript يدويًا وبشكل منفصل، تظهر حتمًا فجوة صامتة تُعرف بانحراف العقد (Contract Drift): يتغيّر اسم حقل من fullName إلى full_name أو يصبح حقل اختياريًا على الخادم، بينما تستمر الواجهة في الترجمة بنجاح وتنهار عند المستخدم.",
      "تحلّ منهجية Contract-First هذه المشكلة جذريًا: يُوصَّف كل مسار ومعلمة واستجابة في ملف OpenAPI 3.1 واحد يُعدّ مصدر الحقيقة الوحيد (Single Source of Truth). ومن هذا الملف تُولَّد أنواع TypeScript تلقائيًا (مثل schemas وpaths)، ويُحظر تعديل الملف المولّد يدويًا.",
      "تكمن قوة الأداة في الاستفادة من Indexed Access Types في TypeScript: بدلًا من إعادة كتابة UserDto، تستخرج الواجهة النوع مباشرةً عبر components[\"schemas\"][\"UserDto\"]. وعند حذف أو تغيير حقل في عقد OpenAPI وإعادة التوليد، يفشل فحص pnpm type-check فورًا في كل ملف متأثر.",
      "ولتوحيد استهلاك العقد أمنيًا وبرمجيًا، نبني غلاف fetch مصنّفًا يضيف ترويسة Content-Type المناسبة، ويمرّر credentials: \"include\" لدعم الجلسات المعتمدة على الكوكيز، ويرفق ترويسة CSRF تلقائيًا لكل طريقة معدِّلة (POST وPUT وPATCH وDELETE).",
    ],
    explanationEn: [
      "When backend and frontend teams maintain API shapes manually in separate codebases, contract drift is inevitable: a field changes from camelCase to snake_case or becomes nullable on the server while the frontend still compiles cleanly and breaks for users.",
      "A contract-first workflow eliminates drift by placing a single OpenAPI 3.1 specification at the center as the source of truth. TypeScript definitions (paths and components[\"schemas\"]) are generated automatically from that schema, and hand-editing the generated file is forbidden.",
      "TypeScript's indexed access types make consumption effortless: instead of redeclaring CourseSummary, components reference components[\"schemas\"][\"CourseSummary\"]. The moment the spec changes and types regenerate, type-check flags every affected call site across the monorepo.",
      "To enforce security and ergonomics consistently, wrap native fetch in a typed client helper that sets JSON headers, sends credentials: \"include\" for cookie-based sessions, and automatically attaches the CSRF token header on state-changing HTTP methods (POST, PUT, PATCH, DELETE).",
    ],
    sections: [
      {
        title: {
          ar: "1. تدفق العمل القائم على العقد (Contract-First)",
          en: "1. The Contract-First Workflow",
        },
        paragraphs: {
          ar: [
            "يبدأ التطوير بتحديث عقد OpenAPI في مستودع التوثيق (مثل docs/api-contract) قبل كتابة الشيفرة في الخادم أو الواجهة. يراجع الفريقان التغييرات، ثم يُعاد توليد أنواع TypeScript للواجهة، ثم تُنفَّذ نقطة النهاية والمكوّن معًا ضد نفس العقد.",
            "لضمان عدم تآكل المزامنة مع الوقت، يُشغَّل أمر التوليد في خط التكامل المستمر (CI) متبوعًا بـ git diff --exit-code لاكتشاف أي فرق بين ملف العقد والملف المولّد.",
          ],
          en: [
            "Every API change starts in the OpenAPI specification (such as docs/api-contract) before implementing server views or frontend calls. Once reviewed, TypeScript types are regenerated so both sides build against the exact same contract.",
            "To guarantee sync never silently breaks, run the generator in CI followed by git diff --exit-code so any stale generated file fails the build immediately.",
          ],
        },
        table: {
          title: {
            ar: "مراحل مزامنة عقد OpenAPI 3.1 داخل المشروع",
            en: "OpenAPI 3.1 Contract Sync Lifecycle",
          },
          headers: {
            ar: ["المرحلة", "المسؤول", "المخرج"],
            en: ["Stage", "Owner", "Artifact"],
          },
          rows: [
            {
              cellsAr: ["1. تعديل العقد", "مراجعة مشتركة (Backend + Frontend)", "تحديث ملف openapi.yaml"],
              cellsEn: ["1. Update contract", "Shared review (Backend + Frontend)", "Updated openapi.yaml"],
            },
            {
              cellsAr: ["2. توليد الأنواع", "أمر توليد تلقائي (CLI)", "ملف schema.d.ts للقراءة فقط"],
              cellsEn: ["2. Generate types", "Automated generator CLI", "Read-only schema.d.ts"],
            },
            {
              cellsAr: ["3. فحص الانحراف", "خط CI + tsc --noEmit", "رفض أي PR بأنواع قديمة أو غير متطابقة"],
              cellsEn: ["3. Drift check", "CI pipeline + tsc --noEmit", "Fail PR if generated output is stale"],
            },
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Representative shape emitted by an OpenAPI 3.1 -> TypeScript generator
export interface components {
  schemas: {
    LessonSummary: {
      slug: string;
      titleAr: string;
      titleEn: string;
      durationMinutes: number;
    };
    CreateNoteRequest: {
      lessonSlug: string;
      content: string;
    };
  };
}

export interface paths {
  "/api/v1/lessons": {
    get: {
      responses: {
        200: { content: { "application/json": components["schemas"]["LessonSummary"][] } };
      };
    };
  };
  "/api/v1/notes": {
    post: {
      requestBody: components["schemas"]["CreateNoteRequest"];
      responses: {
        201: { content: { "application/json": { id: string; createdAt: string } } };
      };
    };
  };
}

type LessonDto = components["schemas"]["LessonSummary"];
const sampleLesson: LessonDto = {
  slug: "typescript-openapi-type-generation",
  titleAr: "توليد الأنواع من OpenAPI",
  titleEn: "OpenAPI Type Generation",
  durationMinutes: 55,
};
console.log(sampleLesson.slug, sampleLesson.durationMinutes);`,
          explanation: {
            ar: "يمثّل هذا النموذج البنية القياسية التي تولّدها أدوات OpenAPI إلى TypeScript، حيث تُستخرج DTOs عبر components[\"schemas\"].",
            en: "This mirrors the output shape emitted by OpenAPI-to-TypeScript generators, exposing DTOs through components[\"schemas\"].",
          },
          expectedOutput: "typescript-openapi-type-generation 55",
        },
      },
      {
        title: {
          ar: "2. استخراج أنواع الطلب والاستجابة بالأنواع المفهرسة",
          en: "2. Extracting Request/Response Types via Indexed Access",
        },
        paragraphs: {
          ar: [
            "يمكنك بناء أنواع مساعدة عامة (Type Helpers) تقرأ بنية أي مسار وطريقة مباشرةً من واجهة paths دون الحاجة لتكرار اسم النوع في كل مكان.",
            "يُوفّر هذا الأسلوب ربطًا آليًا بين المسار النصي \"/api/v1/lessons\" ونوع البيانات المعادة، بحيث يؤدي أي خطأ إملائي في المسار إلى خطأ ترجمة فوري.",
          ],
          en: [
            "You can author small generic type helpers that extract the exact response or body type for any route and method directly from paths.",
            "This binds the route string literal \"/api/v1/lessons\" directly to its response shape, turning URL typos into immediate compile-time errors.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface ApiPaths {
  "/api/v1/health": {
    get: { response: { status: "ok" } };
  };
  "/api/v1/profile": {
    get: { response: { id: string; fullName: string } };
  };
}

type GetResponse<P extends keyof ApiPaths> =
  ApiPaths[P] extends { get: { response: infer R } } ? R : never;

function formatProfile(data: GetResponse<"/api/v1/profile">): string {
  return \`\${data.id}: \${data.fullName}\`;
}

console.log(formatProfile({ id: "stu-09", fullName: "Lina Mansour" }));`,
          explanation: {
            ar: "تستخلص الأداة الشرطية GetResponse نوع استجابة GET للمسار المحدد فقط، وتمنع تمرير شكل استجابة مسار آخر.",
            en: "The conditional helper GetResponse extracts the exact GET response type for the supplied path literal and rejects mismatched payloads.",
          },
          expectedOutput: "stu-09: Lina Mansour",
        },
      },
      {
        title: {
          ar: "3. بناء غلاف fetch مصنّف ومدرك لحماية CSRF",
          en: "3. Building a CSRF-Aware Typed fetch Wrapper",
        },
        paragraphs: {
          ar: [
            "في التطبيقات التي تعتمد على الكوكيز الآمنة (HttpOnly Session Cookies) لإدارة الجلسات، تصبح الحماية من هجمات تزوير الطلبات عبر المواقع (CSRF) شرطًا أمنيًا غير قابل للتفاوض. يجب إرفاق ترويسة مثل X-CSRF-Token مع كل طلب معدِّل للحالة (POST وPUT وPATCH وDELETE).",
            "بتغليف fetch داخل دالة apiRequest واحدة، تضمن تمرير credentials: \"include\" وإرسال ترويسة CSRF وتعيين Content-Type: application/json بصورة موحّدة في كامل التطبيق.",
          ],
          en: [
            "In web apps relying on HttpOnly session cookies, Cross-Site Request Forgery (CSRF) protection is mandatory. Every state-changing request (POST, PUT, PATCH, DELETE) must carry an anti-CSRF header such as X-CSRF-Token.",
            "Centralizing calls inside a single apiRequest wrapper guarantees that credentials: \"include\", JSON headers, and CSRF tokens are applied consistently everywhere.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

const MUTATING_METHODS: ReadonlySet<HttpMethod> = new Set([
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
]);

interface RequestOptions {
  method?: HttpMethod;
  body?: unknown;
  csrfToken?: string;
}

function buildRequestInit(options: RequestOptions): {
  method: HttpMethod;
  credentials: "include";
  headers: Record<string, string>;
  body?: string;
} {
  const method = options.method ?? "GET";
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (MUTATING_METHODS.has(method)) {
    if (!options.csrfToken) {
      throw new Error("Missing CSRF token for mutating request");
    }
    headers["X-CSRF-Token"] = options.csrfToken;
  }

  return {
    method,
    credentials: "include",
    headers,
    ...(options.body !== undefined ? { body: JSON.stringify(options.body) } : {}),
  };
}

console.log(buildRequestInit({ method: "GET" }));
console.log(
  buildRequestInit({
    method: "POST",
    body: { lessonSlug: "ts-core" },
    csrfToken: "csrf-demo-token",
  })
);`,
          explanation: {
            ar: "ترفض buildRequestInit إرسال أي طلب POST أو PATCH دون توفر csrfToken، وتضبط credentials على \"include\" لإرسال كوكيز الجلسة بأمان.",
            en: "buildRequestInit refuses mutating requests without a CSRF token and enforces credentials: \"include\" for cookie-authenticated sessions.",
          },
          expectedOutput:
            "{ method: 'GET', credentials: 'include', headers: { Accept: 'application/json' } }\n{ method: 'POST', credentials: 'include', headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-CSRF-Token': 'csrf-demo-token' }, body: '{\"lessonSlug\":\"ts-core\"}' }",
        },
        callout: {
          kind: "security",
          title: {
            ar: "حماية CSRF وترويسة credentials: \"include\"",
            en: "CSRF Headers & credentials: \"include\" Are Mandatory Together",
          },
          body: {
            ar: "عند استخدام credentials: \"include\" لإرسال كوكيز الجلسة، قد يرسل المتصفح الكوكيز تلقائيًا مع الطلبات الموجهة للنطاق. لذا يجب التحقق من ترويسة X-CSRF-Token على الخادم لكل طلب معدِّل، كما يجب التحقق من صحة استجابة الخادم وقت التشغيل قبل الوثوق بها.",
            en: "Whenever credentials: \"include\" sends session cookies automatically, the server must validate X-CSRF-Token on every mutating method to block cross-site forgery. Also remember that generated TypeScript types do not validate the response body at runtime—verify critical response shapes before trusting them.",
          },
        },
      },
      {
        title: {
          ar: "4. منع انحراف العقد واختبار توافق الإصدارات",
          en: "4. Preventing Contract Drift and Version Checks",
        },
        paragraphs: {
          ar: [
            "يقع كثير من المطورين في فخ تعديل ملف schema.d.ts المولّد يدويًا لحل مشكلة سريعة. لكن بمجرد إعادة تشغيل التوليد، تُمسح هذه التعديلات وتعود المشكلة مضاعفةً.",
            "احرص على إضافة ترويسة تحذير واضحة في أعلى الملف المولّد، واستخدم قواعد Lint أو خط CI للتأكد من أن التغييرات في عقود API تمر فقط عبر OpenAPI.",
          ],
          en: [
            "A common trap is hand-editing generated schema.d.ts files to unblock a quick frontend fix. The next time generation runs, those edits vanish and drift widens.",
            "Keep a clear do-not-edit banner at the top of generated artifacts and enforce regeneration checks in CI so every contract change flows through OpenAPI first.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface ContractMeta {
  readonly schemaVersion: string;
  readonly apiPrefix: string;
  readonly generatedFrom: string;
}

function assertCompatibleContract(
  clientMeta: ContractMeta,
  serverVersion: string
): void {
  const clientMajor = clientMeta.schemaVersion.split(".")[0];
  const serverMajor = serverVersion.split(".")[0];
  if (clientMajor !== serverMajor) {
    throw new Error(
      \`API contract mismatch: client v\${clientMeta.schemaVersion}, server v\${serverVersion}\`
    );
  }
}

const meta: ContractMeta = {
  schemaVersion: "1.4.0",
  apiPrefix: "/api/v1",
  generatedFrom: "docs/api-contract/openapi.yaml",
};

assertCompatibleContract(meta, "1.6.2");
console.log("Contract compatible:", meta.schemaVersion);`,
          explanation: {
            ar: "يتحقق assertCompatibleContract من تطابق الإصدار الرئيسي (Major Version) بين الواجهة والخادم للكشف المبكر عن أي تغييرات كاسرة.",
            en: "assertCompatibleContract checks major-version parity between client and server to surface breaking drift early.",
          },
          expectedOutput: "Contract compatible: 1.4.0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل الملفات المولّدة يدويًا",
          en: "Hand-Editing Generated Type Files",
        },
        body: {
          ar: "أي تعديل يدوي على ملف .d.ts المولّد من OpenAPI سيُفقد عند إعادة التوليد ويخفي اختلافًا حقيقيًا عن الخادم. عدّل عقد OpenAPI نفسه وأعد التوليد دائمًا.",
          en: "Manual edits inside generated .d.ts files get overwritten on the next run and mask real mismatches with the backend. Always update the OpenAPI spec and regenerate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على الأنواع المولّدة بدل التحقق وقت التشغيل",
          en: "Assuming Generated Types Validate Live HTTP Responses",
        },
        body: {
          ar: "تصف الأنواع المولّدة ما يفترض أن يُرسله الخادم، لكنها لا تفحص JSON القادم من الشبكة. استخدم حراس أنواع أو مدققات خفيفة للاستجابات الحساسة.",
          en: "Generated types describe what the server is supposed to send, not what actually arrives over the wire. Validate critical response payloads at runtime.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: استخراج نوع استجابة من عقد paths",
          en: "Exercise 1: Extract Endpoint Response Type",
        },
        prompt: {
          ar: "اكتب نوع أداة ResponseOf<TPaths, P> يستخرج نوع الاستجابة لعملية GET من واجهة paths مصغّرة، ثم استخدمه في توقيع دالة تنسيق.",
          en: "Write a ResponseOf<TPaths, P> utility type that extracts the GET response type from a minimal paths interface, and use it to type a formatting function.",
        },
        requirements: {
          ar: [
            "استخدام قيد P extends keyof TPaths.",
            "الاعتماد على infer لاستخراج نوع الاستجابة.",
            "استدعاء الدالة مع بيانات مطابقة للعقد.",
          ],
          en: [
            "Constrain P extends keyof TPaths.",
            "Use infer inside a conditional type to extract the response.",
            "Call the formatter with a contract-matching object.",
          ],
        },
        hint: {
          ar: "تحقق من نمط TPaths[P] extends { get: infer R } ? R : never.",
          en: "Check TPaths[P] extends { get: infer R } ? R : never.",
        },
        solution: {
          language: "typescript",
          code: `interface MiniPaths {
  "/api/v1/courses": {
    get: { items: readonly { slug: string; title: string }[] };
  };
}

type ResponseOf<TPaths, P extends keyof TPaths> =
  TPaths[P] extends { get: infer R } ? R : never;

function countCourses(res: ResponseOf<MiniPaths, "/api/v1/courses">): number {
  return res.items.length;
}

console.log(countCourses({ items: [{ slug: "ts", title: "TypeScript" }] }));`,
          explanation: {
            ar: "تتيح ResponseOf إعادة استخدام العقد المولّد مباشرةً في دوال الواجهة دون تكرار الواجهات.",
            en: "ResponseOf lets UI helpers consume generated contracts directly with zero duplicated interfaces.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: توسيع غلاف الطلبات لدعم رمز CSRF",
          en: "Exercise 2: Extending a Request Builder with CSRF Rules",
        },
        prompt: {
          ar: "اكتب دالة needsCsrfToken(method: string): boolean تعيد true فقط للطرق المعدِّلة (POST, PUT, PATCH, DELETE) مع تجاهل حالة الأحرف.",
          en: "Write a needsCsrfToken(method: string): boolean helper that returns true only for mutating methods (POST, PUT, PATCH, DELETE), case-insensitively.",
        },
        requirements: {
          ar: [
            "تحويل الطريقة عبر toUpperCase() قبل المقارنة.",
            "استخدام Set ثابتة للطرق المعدِّلة.",
            "إرجاع false لـ GET وHEAD وOPTIONS.",
          ],
          en: [
            "Normalize the method with toUpperCase() before checking.",
            "Store mutating methods in a ReadonlySet.",
            "Return false for safe methods such as GET, HEAD, and OPTIONS.",
          ],
        },
        hint: {
          ar: "const SAFE_OR_MUTATING = new Set([\"POST\", \"PUT\", \"PATCH\", \"DELETE\"]);",
          en: "const MUTATING = new Set([\"POST\", \"PUT\", \"PATCH\", \"DELETE\"]);",
        },
        solution: {
          language: "typescript",
          code: `const MUTATING: ReadonlySet<string> = new Set([
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
]);

export function needsCsrfToken(method: string): boolean {
  return MUTATING.has(method.toUpperCase());
}

console.log(needsCsrfToken("get"), needsCsrfToken("post"), needsCsrfToken("Patch"));`,
          explanation: {
            ar: "تمنع تسوية حالة الأحرف تجاوز شرط CSRF إذا مرّر أحد المستدعين \"post\" بحروف صغيرة.",
            en: "Normalizing method casing prevents accidentally skipping CSRF checks when a caller passes lowercase \"post\".",
          },
        },
      },
    ],
    takeawaysAr: [
      "اعتماد OpenAPI 3.1 كمصدر الحقيقة الوحيد يمنع انحراف العقود بين الواجهة والخادم.",
      "استخرج أنواع الطلبات والاستجابات عبر Indexed Access Types بدلًا من إعادة تعريف DTOs يدويًا.",
      "مرّر credentials: \"include\" وأرفق ترويسة X-CSRF-Token تلقائيًا عبر غلاف fetch مركزي للطلبات المعدِّلة.",
      "أضف فحص إعادة التوليد في خط CI لمنع أي انحراف صامت مع الوقت.",
    ],
    takeawaysEn: [
      "Using OpenAPI 3.1 as the single source of truth eliminates client/server contract drift.",
      "Extract DTOs with indexed access types instead of manually redeclaring interfaces.",
      "Enforce credentials: \"include\" and X-CSRF-Token headers inside a central typed fetch wrapper for mutating requests.",
      "Verify generated type files in CI to stop silent drift before merge.",
    ],
    glossary: [
      {
        term: "Contract-First",
        definition: {
          ar: "منهجية تطوير تبدأ بتعريف عقد API الرسمي (مثل OpenAPI) قبل كتابة شيفرة الخادم أو العميل.",
          en: "An API development methodology that defines and reviews the formal spec before writing server or client code.",
        },
      },
      {
        term: "Contract Drift",
        definition: {
          ar: "انحراف أو تباعد غير مقصود بين بنية البيانات التي يتوقعها العميل وتلك التي يرسلها الخادم فعليًا.",
          en: "Unintended divergence between the payload shapes expected by a client and those produced by the server.",
        },
      },
      {
        term: "CSRF (Cross-Site Request Forgery)",
        definition: {
          ar: "هجوم يخدع متصفح المستخدم لإرسال طلب غير مرغوب فيه إلى موقع موثوق معتمدًا على الكوكيز المرسلة تلقائيًا.",
          en: "An attack that tricks a browser into sending an authenticated cross-site request using stored session cookies.",
        },
      },
      {
        term: "Indexed Access Type",
        definition: {
          ar: "آلية في TypeScript لاستخراج نوع خاصية داخلية باستخدام صيغة الأقواس المربعة مثل components[\"schemas\"][\"User\"].",
          en: "A TypeScript syntax using brackets to look up a nested property type, such as components[\"schemas\"][\"User\"].",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `interface GeneratedSchemas {
  CourseSummary: { slug: string; title: string; published: boolean };
  EnrollmentAck: { enrolled: true; slug: string };
}

type Schema<K extends keyof GeneratedSchemas> = GeneratedSchemas[K];

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function prepareApiCall(
  path: string,
  method: "GET" | "POST",
  body?: unknown,
  csrfToken?: string
) {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (MUTATING_METHODS.has(method)) {
    if (!csrfToken) throw new Error("CSRF token required");
    headers["X-CSRF-Token"] = csrfToken;
  }
  return { path, method, credentials: "include" as const, headers };
}

const sampleCourse: Schema<"CourseSummary"> = {
  slug: "ts-architecture",
  title: "TypeScript Architecture",
  published: true,
};

console.log(sampleCourse);
console.log(prepareApiCall("/api/v1/enrollments", "POST", { slug: sampleCourse.slug }, "tok-123"));`,
    quiz: [
      {
        questionAr: "ما الهدف الأساسي من اعتماد منهجية Contract-First مع OpenAPI 3.1؟",
        questionEn: "What is the primary goal of adopting a contract-first workflow with OpenAPI 3.1?",
        optionsAr: [
          "الاستغناء عن قاعدة البيانات بالكامل",
          "توفير مصدر حقيقة واحد يمنع الانحراف بين الواجهة والخادم عبر توليد الأنواع تلقائيًا",
          "السماح باستخدام any في جميع ملفات المشروع",
          "إخفاء أخطاء وقت التشغيل عن المستخدم",
        ],
        optionsEn: [
          "Removing the database entirely",
          "Establishing a single source of truth that prevents client/server drift via generated types",
          "Allowing any across the whole repository",
          "Hiding runtime errors from users",
        ],
        answer: 1,
        explanationAr: "عندما تُولّد الأنواع مباشرةً من عقد OpenAPI واحد، تنكشف أي تغييرات متعارضة فورًا أثناء فحص الأنواع.",
        explanationEn: "Generating types directly from one OpenAPI spec surfaces breaking mismatches immediately during type-checking.",
      },
      {
        questionAr: "أي ترويسة يجب إرفاقها مع الطلبات المعدِّلة (POST/PUT/PATCH/DELETE) عند المصادقة عبر كوكيز الجلسة؟",
        questionEn: "Which header should accompany mutating requests (POST/PUT/PATCH/DELETE) when using cookie-based sessions?",
        optionsAr: ["X-Powered-By", "X-CSRF-Token", "Cache-Control", "Accept-Language"],
        optionsEn: ["X-Powered-By", "X-CSRF-Token", "Cache-Control", "Accept-Language"],
        answer: 1,
        explanationAr: "تتحقق ترويسة X-CSRF-Token على الخادم من أن الطلب صادر فعلًا من تطبيقك وليس من موقع خارجي.",
        explanationEn: "Validating X-CSRF-Token on the server confirms the mutating request originated from your application.",
      },
      {
        questionAr: "ماذا يجب فعله إذا احتجت لتغيير اسم حقل في ملف schema.d.ts المولّد من OpenAPI؟",
        questionEn: "What should you do when you need to rename a field inside a generated schema.d.ts file?",
        optionsAr: [
          "تعديل schema.d.ts يدويًا ثم تعطيل CI",
          "تعديل عقد OpenAPI المصدري وإعادة توليد schema.d.ts",
          "حذف الحقل من واجهة المستخدم فقط",
          "تحويل النوع إلى Record<string, unknown>",
        ],
        optionsEn: [
          "Edit schema.d.ts by hand and disable CI",
          "Update the source OpenAPI specification and regenerate schema.d.ts",
          "Delete the field only from the UI component",
          "Replace the type with Record<string, unknown>",
        ],
        answer: 1,
        explanationAr: "أي تعديل يدوي على الملف المولّد سيُمحى في التوليد التالي ويُحدث انحرافًا عن الخادم.",
        explanationEn: "Hand edits in generated files are wiped on regeneration and break contract sync.",
      },
      {
        questionAr: "ما فائدة إضافة credentials: \"include\" في غلاف fetch؟",
        questionEn: "What does credentials: \"include\" achieve inside a fetch wrapper?",
        optionsAr: [
          "تشفير جسم الطلب بتشفير مخصص",
          "إرسال كوكيز الجلسة تلقائيًا مع الطلبات نحو API المحمي",
          "إلغاء مهلة انتظار الشبكة",
          "تحويل POST إلى GET تلقائيًا",
        ],
        optionsEn: [
          "Encrypting the JSON body with custom crypto",
          "Including session cookies on requests to protected API endpoints",
          "Disabling network request timeouts",
          "Converting POST requests to GET automatically",
        ],
        answer: 1,
        explanationAr: "تسمح credentials: \"include\" للمتصفح بإرسال كوكيز HttpOnly الخاصة بالجلسة مع الطلبات.",
        explanationEn: "credentials: \"include\" instructs the browser to attach HttpOnly session cookies to matching API requests.",
      },
    ],
  },
  {
    slug: "typescript-async-error-handling",
    titleAr: "البرمجة غير المتزامنة ومعالجة الأخطاء بأمان",
    titleEn: "Async Programming and Safe Error Handling",
    summaryAr:
      "إتقان Promise<T> وAwaited<T> وخيار useUnknownInCatchVariables وتحويل الأخطاء إلى رسائل آمنة للمستخدم مع إدارة المهل والإلغاء باستخدام AbortSignal.",
    summaryEn:
      "Master Promise<T>, Awaited<T>, useUnknownInCatchVariables, safe error mapping without leaking stack traces, and request timeouts/cancellation via AbortSignal.",
    duration: "85 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#promises",
    prerequisitesAr: [
      "فهم دوال async/await ووعود JavaScript الأساسية (Promise).",
      "معرفة بتضييق النوع unknown وفحص instanceof Error.",
      "إلمام بنمط Result<T, E> وتمييز أخطاء الأعمال عن أعطال البنية التحتية.",
    ],
    prerequisitesEn: [
      "Understanding of async/await syntax and JavaScript Promises.",
      "Familiarity with narrowing unknown and instanceof Error checks.",
      "Knowledge of Result<T, E> and separating domain errors from infrastructure failures.",
    ],
    objectivesAr: [
      "تصنيف الدوال غير المتزامنة باستخدام Promise<T> وفك التغليف المتداخل عبر Awaited<T>.",
      "تطبيق useUnknownInCatchVariables لتضييق كل خطأ داخل catch بأمان دون افتراض كونه Error.",
      "تحويل الأخطاء الداخلية إلى كائنات خطأ آمنة للعميل دون تسريب stack traces أو أسرار.",
      "إضافة مهل زمنية وإلغاء منظم للعمليات غير المتزامنة باستخدام AbortController وAbortSignal.",
    ],
    objectivesEn: [
      "Type asynchronous APIs with Promise<T> and unwrap nested promise results using Awaited<T>.",
      "Apply useUnknownInCatchVariables so every catch binding is safely narrowed before property access.",
      "Map internal exceptions into sanitized public error payloads that never leak stack traces or secrets.",
      "Implement deterministic timeouts and cancellation for async operations using AbortController and AbortSignal.",
    ],
    explanationAr: [
      "تمثل البرمجة غير المتزامنة العمود الفقري لتطبيقات الويب الحديثة، لكنها أيضًا أكثر المواضع عرضةً للأخطاء الخفية عند التعامل مع الشبكات البطيئة أو الطلبات المتزامنة أو الوعود المرفوضة. تمنحنا TypeScript أدوات قوية لجعل هذه المسارات واضحة ومقيدة وقت الترجمة، بدءًا من Promise<T> وحتى Awaited<T>.",
      "عند تفعيل strict في tsconfig.json، يتفعّل تلقائيًا خيار useUnknownInCatchVariables الذي يصنّف المتغير داخل catch (err) كـ unknown بدلًا من any. وذلك لأن JavaScript تسمح برمي أي قيمة (نص، رقم، كائن عادي، null) وليس مثيلات Error فقط.",
      "إلى جانب أمان الأنواع، يفرض الأمن الهندسي قاعدة صارمة عند معالجة الأخطاء: لا ترسل أبدًا err.stack أو رسائل استعلامات قاعدة البيانات أو مسارات الملفات إلى العميل. احتفظ بالتفاصيل الكاملة في سجلات الخادم المنظّمة (مع تنقية الأسرار) وأعد للمستخدم رسالة عامة وكود خطأ مفهومًا.",
      "أخيرًا، يجب ألا ينتظر تطبيقك طلب شبكة إلى الأبد. يوفّر معيار الويب AbortController وAbortSignal آلية موحّدة لفرض مهل زمنية (مثل AbortSignal.timeout(5000)) وإلغاء الطلبات التي لم يعد المستخدم بحاجة إليها عند إغلاق الصفحة أو تغيير البحث.",
    ],
    explanationEn: [
      "Asynchronous code drives modern web applications, yet slow networks, concurrent calls, and rejected promises make it a prime source of subtle bugs. TypeScript provides crisp compile-time contracts for async flows through Promise<T> and the built-in Awaited<T> utility type.",
      "Enabling strict in tsconfig.json automatically activates useUnknownInCatchVariables, typing catch (err) as unknown instead of any. Because JavaScript allows throwing any value—strings, numbers, plain objects, or null—treating err as unknown prevents crashing while reading err.message.",
      "Beyond type safety, security requires strict error sanitization: never expose raw stack traces, SQL errors, or filesystem paths in client-facing responses. Record diagnostics safely on the server (with secrets redacted) and return a concise error code and user-safe message.",
      "Finally, async I/O must never hang indefinitely. AbortController and AbortSignal provide a standard cancellation primitive across browsers and Node.js, letting you enforce timeouts (such as AbortSignal.timeout(5000)) and cancel stale requests cleanly when inputs change.",
    ],
    sections: [
      {
        title: {
          ar: "1. Promise<T> وفك تغليف الأنواع عبر Awaited<T>",
          en: "1. Promise<T> and Unwrapping Types with Awaited<T>",
        },
        paragraphs: {
          ar: [
            "تُرجع كل دالة async كائن Promise<T>. وعندما تتعامل مع دوال مساعدة مثل Promise.all أو ترغب في استخلاص نوع القيمة النهائية من دالة async دون إعادة كتابته، يأتي النوع المدمج Awaited<T>.",
            "يفك Awaited<T> التغليف المتكرر تلقائيًا، فـ Awaited<Promise<Promise<string>>> يساوي string. وهذا مفيد جدًا عند بناء مغلفات (Wrappers) حول دوال غير متزامنة.",
          ],
          en: [
            "Every async function returns a Promise<T>. When composing Promise.all or extracting the resolved value type of an existing async helper without duplicating interfaces, reach for TypeScript's built-in Awaited<T>.",
            "Awaited<T> recursively unwraps nested promise-like types—so Awaited<Promise<Promise<string>>> resolves to string—making it ideal for reusable async combinators.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `async function fetchCourseTitle(slug: string): Promise<string> {
  return slug === "ts-301" ? "TypeScript Architecture" : "Unknown Course";
}

type ResolvedTitle = Awaited<ReturnType<typeof fetchCourseTitle>>;

async function loadPair(
  slugA: string,
  slugB: string
): Promise<readonly [ResolvedTitle, ResolvedTitle]> {
  return Promise.all([fetchCourseTitle(slugA), fetchCourseTitle(slugB)]);
}

async function run(): Promise<void> {
  const titles = await loadPair("ts-301", "other");
  console.log(titles);
}

void run();`,
          explanation: {
            ar: "يستخلص Awaited<ReturnType<typeof fetchCourseTitle>> النوع string مباشرةً من توقيع الدالة غير المتزامنة دون تكراره.",
            en: "Awaited<ReturnType<typeof fetchCourseTitle>> derives string directly from the async function signature without duplication.",
          },
          expectedOutput: "[ 'TypeScript Architecture', 'Unknown Course' ]",
        },
      },
      {
        title: {
          ar: "2. useUnknownInCatchVariables وتضييق الأخطاء",
          en: "2. useUnknownInCatchVariables and Safe Narrowing",
        },
        paragraphs: {
          ar: [
            "مع تفعيل useUnknownInCatchVariables (ضمن strict: true)، يمنعك المترجم من كتابة err.message مباشرةً داخل catch. يجب أولًا التحقق من err instanceof Error أو فحص شكل الكائن يدويًا.",
            "بكتابة دالة مساعدة extractErrorMessage(err: unknown) وتعميمها، تحصل على معالجة متسقة للأخطاء سواء رُمي كائن Error أو نص خام أو قيمة غير متوقعة.",
          ],
          en: [
            "With useUnknownInCatchVariables enabled (part of strict: true), TypeScript forbids accessing err.message directly inside a catch block. You must first narrow err via instanceof Error or explicit shape checks.",
            "Centralizing this narrowing in a small extractErrorMessage(err: unknown) helper handles Error instances, thrown strings, and unexpected values uniformly.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `function getSafeErrorDetail(err: unknown): string {
  if (err instanceof Error) {
    return err.message;
  }
  if (typeof err === "string") {
    return err;
  }
  return "Unexpected non-Error value thrown";
}

function testCatch(throwFn: () => void): string {
  try {
    throwFn();
    return "no-error";
  } catch (err: unknown) {
    return getSafeErrorDetail(err);
  }
}

console.log(testCatch(() => { throw new Error("Connection reset"); }));
console.log(testCatch(() => { throw "string failure"; }));
console.log(testCatch(() => { throw 404; }));`,
          explanation: {
            ar: "تتعامل getSafeErrorDetail بأمان مع ثلاثة أشكال مختلفة يمكن رميها في JavaScript دون أي استخدام لـ any.",
            en: "getSafeErrorDetail safely handles three distinct runtime throw shapes in JavaScript without falling back to any.",
          },
          expectedOutput: "Connection reset\nstring failure\nUnexpected non-Error value thrown",
        },
      },
      {
        title: {
          ar: "3. تحويل الأخطاء الداخلية إلى استجابات آمنة",
          en: "3. Typed Error Mapping Without Leaking Internals",
        },
        paragraphs: {
          ar: [
            "تمثّل فئة الأخطاء المخصّصة (AppError) جسرًا نظيفًا بين منطق الأعمال واستجابة API. تحمل هذه الفئة رمزًا مصنّفًا code ورمز حالة HTTP status ورسالة مناسبة للمستخدم.",
            "أما الأخطاء غير المصنّفة (مثل فشل اتصال PostgreSQL أو خطأ برمجي غير متوقع)، فتُحوَّل دائمًا إلى خطأ عام برمز 500 ورسالة محايدة مثل \"Internal server error\" دون إرفاق stack trace.",
          ],
          en: [
            "A typed AppError class bridges domain failures and HTTP responses cleanly by carrying a constrained error code, HTTP status, and user-safe message.",
            "Any unrecognized exception (such as a raw database error or unexpected bug) must map to a generic 500 response with a neutral message—never attaching stack traces or internal details.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type PublicErrorCode = "TIMEOUT" | "NOT_FOUND" | "INTERNAL_ERROR";

interface PublicErrorDto {
  readonly code: PublicErrorCode;
  readonly message: string;
}

class AppError extends Error {
  readonly code: PublicErrorCode;
  readonly status: number;

  constructor(code: PublicErrorCode, status: number, message: string) {
    super(message);
    this.name = "AppError";
    this.code = code;
    this.status = status;
  }
}

function toPublicError(err: unknown): { status: number; body: PublicErrorDto } {
  if (err instanceof AppError) {
    return { status: err.status, body: { code: err.code, message: err.message } };
  }
  return {
    status: 500,
    body: { code: "INTERNAL_ERROR", message: "An unexpected error occurred" },
  };
}

console.log(toPublicError(new AppError("NOT_FOUND", 404, "Lesson not found")));
console.log(toPublicError(new Error("ECONNREFUSED postgres://secret@db:5432")));`,
          explanation: {
            ar: "تحجب toPublicError تفاصيل الاتصال الحساسة في الخطأ الثاني وتعيد للمستخدم رسالة عامة آمنة برمز 500.",
            en: "toPublicError strips the sensitive database connection string from the unexpected error and returns a safe generic 500 DTO.",
          },
          expectedOutput:
            "{ status: 404, body: { code: 'NOT_FOUND', message: 'Lesson not found' } }\n{ status: 500, body: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' } }",
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا تسرّب stack traces أو الأسرار في استجابات الأخطاء",
            en: "Never Leak Stack Traces or Secrets in Error Responses",
          },
          body: {
            ar: "إرجاع err.stack أو رسائل قاعدة البيانات الخام للمستخدم يكشف بنية الخادم وأسماء الجداول ومسارات الملفات للمهاجمين. سجّل التفاصيل المنقّاة على الخادم فقط، وأعد رمز خطأ ورسالة عامة آمنة للعميل.",
            en: "Returning err.stack or raw database driver messages exposes internal file paths, table names, and library versions to attackers. Log redacted diagnostics server-side only and return a generic safe DTO to clients.",
          },
        },
      },
      {
        title: {
          ar: "4. المهل الزمنية والإلغاء المنظّم باستخدام AbortSignal",
          en: "4. Timeouts and Cancellation with AbortSignal",
        },
        paragraphs: {
          ar: [
            "يسمح AbortController بإنشاء إشارة إلغاء signal تمرَّر إلى fetch أو أي عملية غير متزامنة طويلة. وعند استدعاء controller.abort() أو انتهاء المهلة المحددة، ترفض العملية فورًا بخطأ AbortError أو TimeoutError.",
            "احرص دائمًا على تنظيف مؤقت setTimeout داخل كتلة finally لمنع تسرب الذاكرة (Memory Leak) عند نجاح الطلب قبل انتهاء المهلة.",
          ],
          en: [
            "AbortController creates an AbortSignal that you pass into fetch or any cancellable async operation. When controller.abort() fires—or a timeout elapses—the operation rejects promptly instead of hanging.",
            "Always clear the timeout timer inside a finally block so fast-completing requests do not keep dangling timers alive in memory.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `async function withTimeout<T>(
  operation: (signal: AbortSignal) => Promise<T>,
  timeoutMs: number
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await operation(controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

async function runDemo(): Promise<void> {
  const fastResult = await withTimeout(async (signal) => {
    if (signal.aborted) throw new Error("Aborted");
    return "loaded-in-time";
  }, 200);
  console.log(fastResult);
}

void runDemo();`,
          explanation: {
            ar: "تمرّر withTimeout إشارة AbortSignal إلى العملية وتنظّف المؤقت داخل finally فور انتهائها بنجاح أو بفشل.",
            en: "withTimeout forwards an AbortSignal into the async callback and clears the timer in finally regardless of outcome.",
          },
          expectedOutput: "loaded-in-time",
        },
        table: {
          title: {
            ar: "أنماط معالجة الوعود المتعددة في TypeScript",
            en: "Multi-Promise Coordination Patterns",
          },
          headers: {
            ar: ["الدالة", "السلوك عند الفشل", "حالة الاستخدام المثالية"],
            en: ["Method", "Failure Behavior", "Ideal Use Case"],
          },
          rows: [
            {
              cellsAr: ["Promise.all", "ترفض فور فشل أي وعد واحد", "تحميل بيانات مترابطة مطلوبة معًا"],
              cellsEn: ["Promise.all", "Rejects immediately if any promise rejects", "Fetching interdependent required data"],
            },
            {
              cellsAr: ["Promise.allSettled", "تنتظر الجميع وتُعيد حالة fulfilled أو rejected", "عمليات مستقلة لا ينبغي أن يُسقط فشل إحداها البقية"],
              cellsEn: ["Promise.allSettled", "Waits for all and returns discriminated settlement objects", "Independent tasks where partial success is acceptable"],
            },
            {
              cellsAr: ["Promise.race", "تحسم بأول وعد يكتمل أو يُرفض", "تنفيذ مهلة زمنية بسيطة أو بدائل متسابقة"],
              cellsEn: ["Promise.race", "Settles with the first promise to fulfill or reject", "Racing redundant sources or custom timeout guards"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان await داخل كتلة try/catch",
          en: "Forgetting await Inside try/catch",
        },
        body: {
          ar: "إذا كتبت return fetchData() داخل try دون await، فلن يلتقط catch رفض الوعد لأنه سيُعاد مباشرةً للمستدعي. استخدم return await fetchData() عندما تريد معالجة الرفض محليًا.",
          en: "Returning a promise without await inside try bypasses the local catch block completely. Use return await when the function itself must catch rejections.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عدم مسح مؤقت setTimeout بعد اكتمال العملية",
          en: "Leaving Timeout Timers Running After Completion",
        },
        body: {
          ar: "عدم استدعاء clearTimeout في finally يُبقي المؤقتات معلّقة في الذاكرة وقد يبقي عملية Node.js قيد التشغيل بعد انتهاء المهمة.",
          en: "Skipping clearTimeout inside finally leaks timers in memory and can prevent short-lived Node.js scripts from exiting cleanly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: دالة تصنيف آمنة لنتائج Promise.allSettled",
          en: "Exercise 1: Partitioning Promise.allSettled Results",
        },
        prompt: {
          ar: "اكتب دالة partitionSettled<T> تستقبل نتائج PromiseSettledResult<T>[] وتُعيد كائنًا يحتوي على مصفوفتين مصنّفتين: values: T[] وreasons: unknown[].",
          en: "Write a generic partitionSettled<T> helper that accepts PromiseSettledResult<T>[] and returns typed { values: T[]; reasons: unknown[] }.",
        },
        requirements: {
          ar: [
            "استخدام قيد عام <T> للحفاظ على نوع values.",
            "فحص result.status === \"fulfilled\" لتضييق النوع.",
            "تجنّب استخدام any في مصفوفة reasons.",
          ],
          en: [
            "Stay generic over <T> to preserve value types.",
            "Narrow on result.status === \"fulfilled\".",
            "Keep reasons typed as unknown[].",
          ],
        },
        hint: {
          ar: "كرّر عبر المصفوفة وأضف result.value إلى values في حالة fulfilled وإلا أضف result.reason إلى reasons.",
          en: "Loop through results; push result.value when fulfilled, otherwise push result.reason.",
        },
        solution: {
          language: "typescript",
          code: `export function partitionSettled<T>(
  results: readonly PromiseSettledResult<T>[]
): { values: T[]; reasons: unknown[] } {
  const values: T[] = [];
  const reasons: unknown[] = [];

  for (const result of results) {
    if (result.status === "fulfilled") {
      values.push(result.value);
    } else {
      reasons.push(result.reason);
    }
  }
  return { values, reasons };
}

async function demo(): Promise<void> {
  const settled = await Promise.allSettled([
    Promise.resolve("ok-1"),
    Promise.reject(new Error("boom")),
    Promise.resolve("ok-2"),
  ]);
  const out = partitionSettled(settled);
  console.log(out.values, out.reasons.length);
}

void demo();`,
          explanation: {
            ar: "تحوّل partitionSettled اتحاد PromiseSettledResult<T> إلى مصفوفتين واضحتين وسهلتَي المعالجة.",
            en: "partitionSettled separates fulfilled values and rejection reasons cleanly with full type narrowing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة isAbortError لتحديد الإلغاء",
          en: "Exercise 2: Narrowing AbortError Safely",
        },
        prompt: {
          ar: "اكتب حارس نوع isAbortError(err: unknown): boolean يميّز أخطاء الإلغاء (حيث يكون name === \"AbortError\" أو \"TimeoutError\") دون افتراض أي بنية مسبقة.",
          en: "Write a narrowing helper isAbortError(err: unknown): boolean that identifies cancellation errors where name is \"AbortError\" or \"TimeoutError\" safely.",
        },
        requirements: {
          ar: [
            "معالجة err كـ unknown.",
            "التحقق من typeof err === \"object\" && err !== null && \"name\" in err.",
            "عدم استخدام any أو تحويل قسري غير محمي.",
          ],
          en: [
            "Accept err as unknown.",
            "Guard typeof err === \"object\" && err !== null && \"name\" in err.",
            "Avoid any and unsafe assertions.",
          ],
        },
        hint: {
          ar: "بعد التحقق من \"name\" in err، قارن القيمة مع \"AbortError\" و\"TimeoutError\".",
          en: "After checking \"name\" in err, compare the property value against \"AbortError\" and \"TimeoutError\".",
        },
        solution: {
          language: "typescript",
          code: `export function isAbortError(err: unknown): boolean {
  if (typeof err !== "object" || err === null || !("name" in err)) {
    return false;
  }
  const name = (err as { name: unknown }).name;
  return name === "AbortError" || name === "TimeoutError";
}

console.log(isAbortError({ name: "AbortError" }));
console.log(isAbortError(new Error("Other")));`,
          explanation: {
            ar: "يعمل الحارس عبر كل من المتصفحات وNode.js سواء كان الخطأ مثيل DOMException أو Error عاديًا.",
            en: "This guard works across both browsers and Node.js whether the cancellation throws a DOMException or a standard Error.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم Promise<T> وAwaited<T> لاستخلاص أنواع النتائج غير المتزامنة دون تكرارها.",
      "فعّل useUnknownInCatchVariables وضيّق كل خطأ داخل catch قبل قراءة خصائصه.",
      "حوّل الأخطاء غير المتوقعة إلى رموز ورسائل عامة آمنة دون تسريب stack traces أو أسرار.",
      "استخدم AbortController وAbortSignal مع تنظيف setTimeout في finally لإدارة المهل والإلغاء بأمان.",
    ],
    takeawaysEn: [
      "Use Promise<T> and Awaited<T> to keep async return types derived and duplication-free.",
      "Keep useUnknownInCatchVariables enabled and narrow catch bindings before reading properties.",
      "Map unexpected exceptions to generic public error DTOs without leaking stack traces or secrets.",
      "Manage timeouts and cancellation via AbortController/AbortSignal and clear timers in finally.",
    ],
    glossary: [
      {
        term: "Awaited<T>",
        definition: {
          ar: "نوع أداة مدمج في TypeScript يفك تغليف Promise<T> المتداخل لاستخلاص نوع القيمة النهائية.",
          en: "A built-in TypeScript utility type that recursively unwraps nested Promise-like types to their resolved value.",
        },
      },
      {
        term: "useUnknownInCatchVariables",
        definition: {
          ar: "خيار في tsconfig.json يُصنّف متغير الخطأ في جملة catch كـ unknown بدلًا من any.",
          en: "A tsconfig.json flag that types catch clause error bindings as unknown instead of any.",
        },
      },
      {
        term: "AbortSignal",
        definition: {
          ar: "واجهة قياسية تمرَّر إلى العمليات غير المتزامنة للإبلاغ عن الإلغاء أو انتهاء المهلة الزمنية.",
          en: "A standard Web/Node.js signal passed into async operations to propagate cancellation or timeouts.",
        },
      },
      {
        term: "Error Sanitization",
        definition: {
          ar: "عملية تحويل الأخطاء الداخلية التقنية إلى رسائل عامة آمنة للعميل مع إخفاء الأسرار والتفاصيل الحساسة.",
          en: "Translating internal technical exceptions into safe client-facing error payloads that hide secrets and stack traces.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `type SafeResult<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly code: "TIMEOUT" | "INTERNAL_ERROR"; readonly message: string };

async function runWithTimeout<T>(
  task: (signal: AbortSignal) => Promise<T>,
  timeoutMs: number
): Promise<SafeResult<T>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const data = await task(controller.signal);
    return { ok: true, data };
  } catch (err: unknown) {
    if (controller.signal.aborted) {
      return { ok: false, code: "TIMEOUT", message: "Request timed out" };
    }
    return { ok: false, code: "INTERNAL_ERROR", message: "Unexpected error" };
  } finally {
    clearTimeout(timer);
  }
}

async function main(): Promise<void> {
  const okRes = await runWithTimeout(async () => "lesson-loaded", 200);
  console.log(okRes);
}

void main();`,
    quiz: [
      {
        questionAr: "ما النتيجة التي يساويها النوع Awaited<Promise<Promise<number>>> في TypeScript؟",
        questionEn: "What does Awaited<Promise<Promise<number>>> evaluate to in TypeScript?",
        optionsAr: ["Promise<number>", "number", "unknown", "never"],
        optionsEn: ["Promise<number>", "number", "unknown", "never"],
        answer: 1,
        explanationAr: "يفك Awaited تغليف الوعود المتداخلة بشكل تكراري حتى يصل إلى النوع النهائي number.",
        explanationEn: "Awaited recursively unwraps nested promises until it resolves to number.",
      },
      {
        questionAr: "ماذا يفعل خيار useUnknownInCatchVariables عند تفعيله؟",
        questionEn: "What does enabling useUnknownInCatchVariables change?",
        optionsAr: [
          "يمنع استخدام try/catch في الملفات غير المتزامنة",
          "يجعل متغير الخطأ داخل catch من نوع unknown بدلًا من any",
          "يحوّل جميع الأخطاء تلقائيًا إلى نصوص",
          "يعطّل Promise.reject",
        ],
        optionsEn: [
          "Disallows try/catch inside async functions",
          "Types catch clause error variables as unknown instead of any",
          "Automatically converts all thrown values to strings",
          "Disables Promise.reject",
        ],
        answer: 1,
        explanationAr: "يُلزمك هذا الخيار بتضييق الخطأ (مثل instanceof Error) قبل قراءة خصائصه.",
        explanationEn: "It forces narrowing (for example instanceof Error) before reading properties on caught values.",
      },
      {
        questionAr: "ما الإجراء الأمني الصحيح عند وقوع خطأ غير متوقع في قاعدة البيانات أثناء معالجة طلب API؟",
        questionEn: "What is the secure way to respond when an unexpected database error occurs in an API handler?",
        optionsAr: [
          "إرجاع err.stack ورسالة الاستعلام كاملةً للمستخدم",
          "تسجيل التفاصيل المنقّاة على الخادم وإعادة رسالة عامة آمنة برمز 500 للعميل",
          "إرجاع متغيرات process.env لمساعدة المستخدم في التشخيص",
          "إرجاع رمز 200 مع قيمة null",
        ],
        optionsEn: [
          "Return err.stack and the full SQL query to the client",
          "Log redacted diagnostics on the server and return a generic safe 500 DTO to the client",
          "Include process.env in the response for debugging",
          "Return HTTP 200 with a null body",
        ],
        answer: 1,
        explanationAr: "حجب stack traces وتفاصيل الخادم يمنع كشف معلومات داخلية قد يستغلها المهاجمون.",
        explanationEn: "Suppressing stack traces and internal database errors prevents leaking exploitable details.",
      },
      {
        questionAr: "أين يجب استدعاء clearTimeout عند استخدام AbortController لفرض مهلة زمنية؟",
        questionEn: "Where should clearTimeout be called when implementing timeouts with AbortController?",
        optionsAr: [
          "داخل كتلة catch فقط",
          "داخل كتلة finally لضمان تنظيف المؤقت في حالتَي النجاح والفشل",
          "لا حاجة لاستدعاء clearTimeout أبدًا",
          "قبل استدعاء الدالة غير المتزامنة",
        ],
        optionsEn: [
          "Only inside the catch block",
          "Inside the finally block so the timer is cleared on both success and failure",
          "Never—timers clean themselves up instantly",
          "Before starting the async operation",
        ],
        answer: 1,
        explanationAr: "يضمن finally عدم بقاء المؤقتات معلّقة في الذاكرة بعد انتهاء العملية.",
        explanationEn: "finally guarantees timers are always released once the async operation settles.",
      },
    ],
  },
];
