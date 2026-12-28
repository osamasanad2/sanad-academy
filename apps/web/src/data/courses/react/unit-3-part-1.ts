import type { CourseLesson } from "@/data/course-types";

export const reactUnit3Part1: CourseLesson[] = [
  {
    slug: "server-vs-client-components",
    titleAr:
      "مكوّنات الخادم والعميل (RSC vs Client Components): حدود `'use client'`، التسلسل، والتركيب وإجراءات الخادم",
    titleEn:
      "Server vs Client Components: `'use client'` boundary, serialization, composition, and Server Actions",
    summaryAr:
      "الفرق المعماري بين مكوّنات الخادم (React Server Components) ومكوّنات العميل، وكيف يبقي RSC شيفرة الخادم والمكتبات الثقيلة بحجم حزمة صفري (Zero-Bundle) على المتصفح، ودور التوجيه `'use client'` في رسم حدود الشبكة، وقواعد التسلسل (Serialization) بين الخادم والعميل، ونمط التركيب بتمرير مكوّنات الخادم داخل `children` لأغلفة العميل، ومدخل عملي إلى Server Actions (`'use server'`) مع تنبيه أمني حاسم.",
    summaryEn:
      "The architectural split between React Server Components (RSC) and Client Components, how RSC keeps server-only code and heavy dependencies at zero client bundle cost, how `'use client'` defines the network boundary, serialization rules across the Server-to-Client seam, composing Server Components as `children` inside Client wrappers, and an overview of Server Actions (`'use server'`) with a critical security callout.",
    duration: "85 دقيقة",
    source: "https://react.dev/reference/rsc/server-components",
    prerequisitesAr: [
      "فهم دورة تصيير React والحالة (`useState`) والتأثيرات (`useEffect`) والتركيب عبر `children`.",
      "إلمام أساسي بالفرق بين بيئة الخادم (Node/Edge) وبيئة المتصفح (DOM).",
    ],
    prerequisitesEn: [
      "Solid grasp of React rendering, state (`useState`), Effects (`useEffect`), and `children` composition.",
      "Basic familiarity with the difference between server runtimes (Node/Edge) and the browser (DOM).",
    ],
    objectivesAr: [
      "التمييز الدقيق بين قدرات وقيود مكوّنات الخادم (RSC) ومكوّنات العميل (`'use client'`).",
      "شرح كيف يساهم RSC في تقليل حجم حزمة JavaScript إلى الصفر لمكتبات الخادم وقواعد البيانات.",
      "تطبيق قواعد التسلسل (Serialization) ونمط تمرير Server Components عبر `children` إلى Client wrappers.",
      "تقييم مخاطر الأمان في Server Actions (`'use server'`) بوصفها نقاط HTTP عامة تتطلب مصادقة وتحققًا وتفويضًا.",
    ],
    objectivesEn: [
      "Distinguish precisely between the capabilities and constraints of Server Components (RSC) and Client Components (`'use client'`).",
      "Explain how RSC delivers zero-bundle-size server code for database queries and heavy server-only libraries.",
      "Apply Server-to-Client serialization rules and compose Server Components as `children` inside Client wrappers.",
      "Assess security risks of Server Actions (`'use server'`) as public HTTP endpoints requiring authentication, authorization, and validation.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "مكوّنات الخادم (RSC) مقابل مكوّنات العميل: أين تُنفّذ كل شيفرة؟",
          en: "Server Components (RSC) vs Client Components: where code runs",
        },
        paragraphs: {
          ar: [
            "في أطر React الحديثة الداعمة لـ **React Server Components (RSC)** (مثل Next.js App Router)، تكون المكوّنات **مكوّنات خادم (Server Components)** افتراضيًا. يُنفّذ مكوّن الخادم **على الخادم فقط** (أثناء وقت البناء أو عند كل طلب)، ويمكنه أن يكون `async` ليقرأ مباشرة من قاعدة البيانات أو نظام الملفات أو واجهات داخلية باستخدام مفاتيح سرية، ثم يرسل نتيجة تصييره في صيغة متدفقة (RSC Payload) دون إرسال شيفرة المكوّن نفسه إلى المتصفح.",
            "أما **مكوّنات العميل (Client Components)** فتُعرَّف بوضع التوجيه **`'use client'`** في أول سطر من الملف. هي لا تعني «تُصيَّر في المتصفح فقط» — ففي SSR تُصيَّر مبدئيًا على الخادم إلى HTML أيضًا — لكنها تعني أن شيفرة JavaScript الخاصة بها تُضمَّن في حزمة العميل وتُفعَّل (Hydrated) في المتصفح لتوفير التفاعل: `useState`، `useEffect`، معالجات الأحداث (`onClick`)، وواجهات المتصفح (`window`, `localStorage`).",
          ],
          en: [
            "In RSC-capable frameworks such as the Next.js App Router, components are **Server Components** by default. A Server Component executes **only on the server** (at build time or per request), can be `async`, and can safely access databases, filesystems, or private API keys. Only its rendered description (the RSC payload) crosses the network—its component source and server-only imports never enter the client bundle.",
            "**Client Components** are opted into by placing the **`'use client'`** directive at the top of a file. They are still pre-rendered to HTML during SSR, so `'use client'` does not mean “browser-only”; it marks the **boundary** whose JavaScript ships to the browser and hydrates so you can use interactivity: `useState`, `useEffect`, event handlers (`onClick`), and browser APIs (`window`, `localStorage`).",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين Server Components وClient Components",
            en: "Quick comparison: Server Components vs Client Components",
          },
          headers: {
            ar: [
              "الميزة / القدرة",
              "Server Component",
              "Client Component (`'use client'`)",
            ],
            en: [
              "Capability / Constraint",
              "Server Component",
              "Client Component (`'use client'`)",
            ],
          },
          rows: [
            {
              cellsAr: [
                "دوال `async` وجلب البيانات المباشر من DB",
                "نعم — مدعوم أصليًا على الخادم",
                "لا — استخدم جلبًا عبر الخادم أو Hooks مخصّصة",
              ],
              cellsEn: [
                "`async` component & direct DB access",
                "Yes — natively supported on the server",
                "No — receive data from server or fetch via client cache",
              ],
            },
            {
              cellsAr: [
                "الوصول إلى الأسرار (`process.env.DB_PASSWORD`)",
                "نعم — تبقى على الخادم فقط",
                "لا — لا ترسل أي سر إلى المتصفح",
              ],
              cellsEn: [
                "Private secrets (`process.env.DB_PASSWORD`)",
                "Yes — never leaves the server",
                "No — never expose secrets to client code",
              ],
            },
            {
              cellsAr: [
                "حجم حزمة JavaScript للمتصفح",
                "صفر (Zero-Bundle) — لا يُشحَن للمتصفح",
                "يُشحَن ويُفعَّل (Hydrated) في المتصفح",
              ],
              cellsEn: [
                "Client JS bundle cost",
                "Zero — code stays strictly on the server",
                "Included in the client bundle and hydrated",
              ],
            },
            {
              cellsAr: [
                "`useState`, `useEffect`, أحداث DOM",
                "لا — غير متاحة في بيئة الخادم",
                "نعم — متاحة للتفاعل وإدارة حالة الواجهة",
              ],
              cellsEn: [
                "`useState`, `useEffect`, DOM events",
                "No — unavailable on the server",
                "Yes — enables interactivity and browser APIs",
              ],
            },
            {
              cellsAr: [
                "مكتبات ثقيلة (Markdown parser, syntax highlighter)",
                "تعمل على الخادم دون تضخيم الحزمة",
                "تزيد حجم التحميل على كل زائر",
              ],
              cellsEn: [
                "Heavy libraries (Markdown, syntax highlighters)",
                "Run on the server with zero download cost",
                "Increase JS downloaded by every visitor",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قوة الحزمة الصفرية (Zero-Bundle) وحد `'use client'`",
          en: "Zero-bundle server code and the `'use client'` module boundary",
        },
        paragraphs: {
          ar: [
            "الفائدة الكبرى لـ RSC هي إبقاء العمل الثقيل قريبًا من مصدر البيانات وبعيدًا عن هاتف المستخدم. إذا احتجت إلى مكتبة ضخمة لتحليل Markdown أو تنسيق التواريخ (`date-fns` أو `marked`) داخل صفحة مقال، فتشغيلها داخل Server Component يعني أن المتصفح يتلقى ناتج HTML/RSC الجاهز فقط دون تنزيل كيلوبايت واحد من تلك المكتبة.",
            "يُشكّل `'use client'` **حدّ وحدة (Module Boundary)** وليس مجرد علامة على ملف واحد: أي ملف يُستورد *من داخل* ملف Client Component يصبح تلقائيًا جزءًا من حزمة العميل أيضًا. لذلك من أفضل الممارسات **دفع `'use client'` نحو الأوراق (Leaves)** — أي جعله محصورًا في أصغر مكوّن تفاعلي ممكن (مثل زر إعجاب أو شريط بحث) بدل وضعه على تخطيط الصفحة بالكامل.",
          ],
          en: [
            "RSC's headline win is keeping heavy computation next to your data and off the user's device. If an article page uses a large Markdown parser or sanitizer, running it inside a Server Component means visitors receive rendered markup without downloading a single byte of the parser library.",
            "Crucially, `'use client'` defines a **module graph boundary**: every module *imported by* a Client Component is pulled into the client bundle too. The golden rule is to **push `'use client'` down to the leaves**—keep interactive widgets like a like button or search bar small and isolated instead of marking an entire layout as a Client Component.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// CourseArticle.tsx (مكوّن خادم افتراضيًا — صفر JavaScript عند العميل)
import { parseMarkdown } from "heavy-markdown-lib"; // لا يدخل حزمة العميل أبدًا
import { db } from "@/lib/db";
import { BookmarkButton } from "./BookmarkButton"; // ورقة عميل

export async function CourseArticle({ slug }: { slug: string }) {
  const article = await db.articles.findBySlug(slug);
  if (!article) return <p>Article not found.</p>;

  const renderedBlocks = parseMarkdown(article.body);

  return (
    <article>
      <h1>{article.title}</h1>
      <BookmarkButton articleId={article.id} initialSaved={article.saved} />
      <div>{renderedBlocks}</div>
    </article>
  );
}

// BookmarkButton.tsx (ورقة مكوّن عميل)
"use client";
import { useState } from "react";

export function BookmarkButton({
  articleId,
  initialSaved,
}: {
  articleId: string;
  initialSaved: boolean;
}) {
  const [saved, setSaved] = useState(initialSaved);
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => setSaved((prev) => !prev)}
    >
      {saved ? "Saved" : "Save"}
    </button>
  );
}`,
          expectedOutput: "[يظهر] عنوان المقال + محتواه + زر Save\nالنقر ← Saved وaria-pressed=true\nمقال غير موجود ← Article not found.",
          explanation: {
            ar: "تبقى مكتبة `heavy-markdown-lib` و`db` على الخادم فقط بحجم صفري في المتصفح، بينما يُشحن `BookmarkButton` الصغير فقط لتوفير التفاعل.",
            en: "`heavy-markdown-lib` and `db` stay strictly on the server with zero client bundle cost; only the tiny `BookmarkButton` ships to the browser.",
          },
        },
      },
      {
        title: {
          ar: "قواعد التسلسل (Serialization) عبر حد الخادم → العميل",
          en: "Serialization rules across the Server → Client boundary",
        },
        paragraphs: {
          ar: [
            "كل `prop` تمرّرها من Server Component إلى Client Component يجب أن تكون **قابلة للتسلسل (Serializable)** عبر الشبكة؛ لأن React يشفرها داخل حمولة RSC ثم يعيد بناءها في المتصفح. تشمل القيم المسموحة الأنواع البدائية (`string`, `number`, `boolean`, `null`, `undefined`, `bigint`)، الكائنات والمصفوفات البسيطة، `Date`، `Map`، `Set`، `TypedArray`، الوعود (`Promise`)، عناصر React (JSX)، ومراجع Server Actions.",
            "في المقابل، **لا يمكن تمرير دوال JavaScript العادية (Functions) أو نسخ الفئات (Class instances) أو الرموز المحلية (`Symbol`)** من Server Component إلى Client Component كـ props. إذا حاولت تمرير `onFormat={(x) => x.toUpperCase()}` من الخادم إلى عميل، سيفشل React بخطأ لأن الدالة تحمل closure ولا يمكن تحويلها إلى bytes عبر الشبكة.",
          ],
          en: [
            "Every prop passed from a Server Component to a Client Component must be **serializable** over the network because React encodes it into the RSC payload and reconstructs it in the browser. Supported values include primitives (`string`, `number`, `boolean`, `null`, `undefined`, `bigint`), plain objects and arrays, `Date`, `Map`, `Set`, `TypedArray`, `Promise`s, React elements (JSX), and Server Function references.",
            "Conversely, **regular JavaScript functions, class instances, and local `Symbol`s cannot cross** from Server to Client as props. Passing `onFormat={(x) => x.toUpperCase()}` from a Server Component throws a serialization error because arbitrary closures cannot be turned into bytes.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تصفية الحقول الحساسة قبل التمرير للعميل (Data DTO)",
            en: "Shape minimal DTOs before crossing to the client",
          },
          body: {
            ar: "لا تمرّر صف قاعدة البيانات الكامل (`user`) إلى Client Component. حتى لو لم يعرض العميل حقولًا مثل `passwordHash` أو `roleFlags` أو البريد الإلكتروني الخاص، ستظل موجودة داخل حمولة RSC القابلة للقراءة في المتصفح. استخرج فقط الحقول اللازمة للواجهة في كائن بسيط (DTO).",
            en: "Never pass a raw database row (`user`) directly into a Client Component. Even if the UI only renders `user.name`, extra fields like `passwordHash` or internal tokens still serialize into the readable RSC payload. Pick only the required display fields into a minimal DTO.",
          },
        },
      },
      {
        title: {
          ar: "التركيب (Composition): تمرير Server Components داخل `children` لغلاف عميل",
          en: "Composition: passing Server Components as `children` to Client wrappers",
        },
        paragraphs: {
          ar: [
            "رغم أن Client Component لا يستطيع **استيراد (`import`)** Server Component مباشرة (لأن الاستيراد يسحب الملف إلى حزمة العميل)، يمكنك بحرية تامة **تمرير** Server Component مُصيَّر مسبقًا عبر خاصية `children` (أو أي slot prop مثل `sidebar`) من أب خادمي!",
            "يفهم React هذا النمط لأن الأب الخادمي يقيّم `<ServerStats />` على الخادم أولًا ويحوّله إلى عناصر RSC جاهزة، ثم يمرّر النتيجة فقط إلى `<ClientAccordion>`. هكذا تحصل على تفاعل الفتح والإغلاق في العميل بينما تظل الاستعلامات والمكتبات الثقيلة داخل `<ServerStats />` على الخادم فقط.",
          ],
          en: [
            "A Client Component cannot **import** a Server Component directly because importing pulls the file into the client bundle graph. However, you *can* **compose** them: a Server Component parent renders the Server child and passes it into the Client wrapper via `children` (or any slot prop like `sidebar`).",
            "This works because the Server parent executes `<ServerStats />` on the server first and hands only its serialized React element tree to `<ClientAccordion>`. You get smooth client-side toggle interactivity while keeping `<ServerStats />` completely off the client bundle.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// DashboardPage.tsx (مكوّن خادم — ينسّق التركيب)
import { ExpandablePanel } from "./ExpandablePanel"; // 'use client'
import { ServerRevenueReport } from "./ServerRevenueReport"; // مكوّن خادم

export function DashboardPage() {
  return (
    <ExpandablePanel title="Monthly Revenue">
      {/* يُعرض على الخادم قبل دخول غلاف العميل */}
      <ServerRevenueReport />
    </ExpandablePanel>
  );
}

// ExpandablePanel.tsx (غلاف مكوّن عميل)
"use client";
import { useState, type ReactNode } from "react";

export function ExpandablePanel({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(true);
  return (
    <section>
      <button type="button" onClick={() => setOpen((prev) => !prev)}>
        {title} {open ? "−" : "+"}
      </button>
      {open ? <div>{children}</div> : null}
    </section>
  );
}`,
          expectedOutput: "[يظهر] Monthly Revenue − وتقرير الإيرادات أسفله\nالنقر ← Monthly Revenue + ويختفي التقرير",
          explanation: {
            ar: "`ExpandablePanel` لا يعرف شيئًا عن كيفية جلب بيانات `ServerRevenueReport`؛ هو يستقبل `children` جاهزًا فقط ويعرضه أو يخفيه.",
            en: "`ExpandablePanel` knows nothing about how `ServerRevenueReport` fetches data; it simply receives pre-rendered `children` and toggles visibility.",
          },
        },
      },
      {
        title: {
          ar: "إجراءات الخادم (`'use server'` / Server Actions) ونظرة أمنية حاسمة",
          en: "Server Actions (`'use server'`) overview and critical security model",
        },
        paragraphs: {
          ar: [
            "يسمح التوجيه **`'use server'`** بإنشاء **دوال خادم (Server Functions / Server Actions)** يمكن استدعاؤها مباشرة من `<form action={...}>` أو من داخل Client Components وكأنها دوال غير متزامنة عادية. يقوم المترجم وإطار العمل بتحويلها تلقائيًا إلى استدعاءات `POST` خلف الكواليس وتحديث الواجهة دون كتابة مسار REST يدوي.",
            "لكن تذكّر دائمًا الحقيقة المعمارية الأهم: كل دالة موسومة بـ `'use server'` تُنشئ فعليًا **نقطة نهاية HTTP عامة (Public HTTP Endpoint)**. يمكن لأي شخص لديه معرفة بمعرّف الإجراء استدعاؤه مباشرة خارج واجهتك وبمدخلات مزوّرة تمامًا (حتى لو كانت الحقول مخفية في النموذج أو الزر معطَّلًا بـ `disabled`).",
          ],
          en: [
            "The **`'use server'`** directive marks async **Server Functions (Server Actions)** that Client Components or `<form action={...}>` can call directly. Under the hood, your bundler and framework turn the call into an HTTP `POST` request to the server, letting you handle mutations cleanly without hand-writing boilerplate route handlers.",
            "Never forget the underlying transport: every `'use server'` function compiles into a **publicly reachable HTTP endpoint**. An attacker can invoke it directly with crafted payloads bypassing your client UI, disabled buttons, and HTML `required` attributes.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `"use server";

import { z } from "zod";
import { requireSession } from "@/lib/auth";
import { db } from "@/lib/db";

const UpdateTitleSchema = z.object({
  lessonId: z.string().uuid(),
  title: z.string().trim().min(3).max(120),
});

export async function updateLessonTitle(formData: FormData) {
  // 1. المصادقة: التحقق ممن يستدعي
  const session = await requireSession();

  // 2. التحقق من كل مدخل غير موثوق على الخادم
  const parsed = UpdateTitleSchema.safeParse({
    lessonId: formData.get("lessonId"),
    title: formData.get("title"),
  });
  if (!parsed.success) {
    return { error: "Invalid lesson title." };
  }

  // 3. التفويض: التحقق من الصلاحية على هذا السجل تحديدًا
  const lesson = await db.lessons.findUnique(parsed.data.lessonId);
  if (!lesson || lesson.instructorId !== session.userId) {
    throw new Error("Forbidden");
  }

  await db.lessons.update(parsed.data.lessonId, { title: parsed.data.title });
  return { error: null };
}`,
          expectedOutput: "عنوان صالح ومالك الدرس ← { error: null } ويُحدَّث العنوان\nعنوان قصير ← { error: \"Invalid lesson title.\" }\nغير المالك ← Error: Forbidden",
          explanation: {
            ar: "تُنفَّذ الطبقات الثلاث داخل كل Server Action: المصادقة (`requireSession`)، ثم التحقق من صحة المدخلات (`safeParse`)، ثم التفويض على مستوى السجل (`instructorId === session.userId`).",
            en: "Every Server Action enforces all three checks server-side: authentication (`requireSession`), strict input validation (`safeParse`), and record-level authorization (`instructorId === session.userId`).",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: Server Actions هي نقاط HTTP عامة!",
            en: "Security: Server Actions are public HTTP endpoints",
          },
          body: {
            ar: "لا تثق أبدًا بأي `userId` أو `role` أو `price` قادم من العميل أو من `<input type='hidden'>`. في كل Server Action: (1) تحقّق من الهوية (Authenticate) عبر جلسة الخادم الموقّعة، (2) تحقّق من الصلاحية (Authorize) على المورد المطلوب، (3) تحقّق من صحة كل حقل ونوعه وطوله (Validate)، واستخدم ORM/استعلامات معلمة لمنع حقن SQL.",
            en: "Never trust `userId`, `role`, or `price` values sent from the client or hidden form inputs. Inside **every** Server Action: (1) **authenticate** via the verified server session, (2) **authorize** ownership/permissions for that specific resource, and (3) **validate** every input field's type, shape, and bounds on the server.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع `'use client'` في أعلى شجرة التطبيق (`layout.tsx`)",
          en: "Placing `'use client'` at the root of your layout tree",
        },
        body: {
          ar: "إضافة `'use client'` في ملف جذري تحوّل كل الملفات المستوردة داخله إلى حزمة العميل، فتخسر ميزة zero-bundle وتضطر لتسليم كل منطق البيانات للعميل. ادفع `'use client'` إلى أصغر مكوّن تفاعلي فقط.",
          en: "Marking a top-level layout with `'use client'` pulls every imported module below it into the client bundle, erasing RSC's zero-bundle advantage. Push `'use client'` down to small interactive leaf components.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن Server Action لا تحتاج فحص صلاحيات لأنها غير ظاهرة في UI",
          en: "Skipping authorization checks in Server Actions because the button is hidden",
        },
        body: {
          ar: "إخفاء زر الحذف في الواجهة لا يحمي البيانات إطلاقًا؛ أي مستخدم يمكنه إرسال طلب HTTP POST مباشر إلى Server Action. تحقّق من الجلسة والصلاحية داخل الدالة دائمًا.",
          en: "Hiding a delete button in React does not protect the endpoint—anyone can invoke the Server Action directly over HTTP. Always re-check authentication and authorization inside the action itself.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إعادة هيكلة مكوّن يخلط جلب البيانات بالتفاعل",
          en: "Exercise 1: Split a component that mixes server fetching and client state",
        },
        prompt: {
          ar: "لديك ملف `LessonSidebar.tsx` يقرأ قائمة الدروس من قاعدة البيانات (`db.lessons.list()`) ويعرض حقل بحث فوريًا باستخدام `useState`. لا يعمل الملف لأن Server Component يمنع `useState`، وإضافة `'use client'` تكسر استيراد `db`. افصل الملفين باستخدام نمط التركيب.",
          en: "A `LessonSidebar.tsx` file queries `db.lessons.list()` AND filters them with `useState`. It fails as a Server Component (no `useState`) and fails as a Client Component (cannot import `db`). Refactor it into a Server Component + Client leaf.",
        },
        hint: {
          ar: "اجعل الأب الخادمي يجلب الدروس ويختار الحقول الضرورية فقط (`id`, `title`, `slug`)، ثم مرّر المصفوفة البسيطة إلى مكوّن عميل `<LessonSearchList items={items} />`.",
          en: "Keep `db.lessons.list()` in the Server Component, map rows into a minimal serializable DTO (`id`, `title`, `slug`), and pass that array into a `'use client'` `<LessonSearchList items={items} />`.",
        },
        solution: {
          language: "tsx",
          code: `// LessonSidebar.tsx (Server Component)
import { db } from "@/lib/db";
import { LessonSearchList } from "./LessonSearchList";

export async function LessonSidebar() {
  const rows = await db.lessons.list();
  // Pass only minimal serializable fields (DTO)
  const items = rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
  }));

  return <LessonSearchList items={items} />;
}

// LessonSearchList.tsx (Client Component leaf)
"use client";
import { useState } from "react";

type LessonItem = { id: string; slug: string; title: string };

export function LessonSearchList({ items }: { items: LessonItem[] }) {
  const [query, setQuery] = useState("");
  const visible = items.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <aside>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter lessons..."
      />
      <ul>
        {visible.map((lesson) => (
          <li key={lesson.id}>{lesson.title}</li>
        ))}
      </ul>
    </aside>
  );
}`,
          explanation: {
            ar: "هذا الفصل يبقي اتصال قاعدة البيانات على الخادم، ويحمي الحقول الداخلية عبر DTO بسيط، ويشحن للعميل شيفرة التصفية الصغيرة فقط.",
            en: "This split keeps database access strictly on the server, exposes only safe DTO fields, and ships only the small filtering widget to the client.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مكوّنات الخادم (RSC) هي الافتراضي في أطر RSC وتُنفَّذ على الخادم فقط بحجم حزمة صفري على العميل.",
      "التوجيه `'use client'` يرسم حد وحدة؛ ادفعه نحو المكوّنات التفاعلية الصغيرة (الأوراق) فقط.",
      "يجب أن تكون كل props العابرة من الخادم إلى العميل قابلة للتسلسل وخالية من الأسرار والحقول الحساسة.",
      "يمكن تمرير Server Component جاهز داخل `children` لغلاف Client Component دون استيراده داخل ملف العميل.",
      "تعامل مع كل Server Action (`'use server'`) بوصفها نقطة HTTP عامة: صادق وفوّض وتحقّق من كل مدخل.",
    ],
    takeawaysEn: [
      "Server Components (RSC) run strictly on the server with zero client bundle overhead.",
      "`'use client'` creates a module boundary—push it down to small interactive leaves.",
      "Props crossing Server → Client must be serializable and trimmed to minimal DTOs with no secrets.",
      "You can pass a Server Component into a Client wrapper via `children` without importing it in client code.",
      "Treat every `'use server'` Server Action as a public HTTP endpoint: authenticate, authorize, and validate every input.",
    ],
    glossary: [
      {
        term: "RSC Payload",
        definition: {
          ar: "تمثيل مضغوط وقابل للبث يُنتجه الخادم لوصف شجرة مكوّنات الخادم وحالتها ليُدمج مع مكوّنات العميل في المتصفح.",
          en: "A compact, streamable serialized representation of the rendered Server Component tree sent to the client to reconcile with Client Components.",
        },
      },
      {
        term: "Module Boundary",
        definition: {
          ar: "الخط الفاصل الذي يرسمه `'use client'` بحيث تصبح الوحدة وما تستورده جزءًا من حزمة JavaScript الخاصة بالمتصفح.",
          en: "The line drawn by `'use client'` marking which modules and their imports are included in the client JavaScript bundle.",
        },
      },
      {
        term: "Server Action",
        definition: {
          ar: "دالة خادم غير متزامنة موسومة بـ `'use server'` تُستدعى من النماذج أو العميل عبر HTTP POST وتجب حمايتها كنقطة نهاية عامة.",
          en: "An async server function tagged with `'use server'` callable from forms or client code over HTTP POST; must be secured like any public endpoint.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Composition pattern: Server Component parent wraps Server content in a Client shell
// In a real RSC framework (e.g. Next.js App Router), this splits into two files:
//   - ServerDashboard.tsx (Server Component — zero bundle)
//   - CollapsibleCard.tsx ('use client' — interactive toggle)

import { useState, type ReactNode } from "react";

export function CollapsibleCard({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  const [expanded, setExpanded] = useState(true);
  return (
    <section className="card">
      <button type="button" onClick={() => setExpanded((prev) => !prev)}>
        {heading} {expanded ? "▾" : "▸"}
      </button>
      {expanded ? <div>{children}</div> : null}
    </section>
  );
}

export function ServerDashboardDemo() {
  return (
    <CollapsibleCard heading="Course Overview (Server-rendered children)">
      <p>Heavy formatting and DB queries stay on the server.</p>
      <p>Only CollapsibleCard ships interactive JS to the browser.</p>
    </CollapsibleCard>
  );
}`,
    quiz: [
      {
        questionAr:
          "أي قيمة لا يمكن تمريرها مباشرة كـ `prop` من Server Component إلى Client Component؟",
        questionEn:
          "Which value CANNOT be passed directly as a prop from a Server Component to a Client Component?",
        optionsAr: [
          "دالة JavaScript عادية مثل `(x) => x * 2`",
          "كائن بسيط يحتوي على `string` و`number`",
          "عنصر JSX مُصيَّر عبر `children`",
          "قيمة `Date` أو `boolean`",
        ],
        optionsEn: [
          "A plain JavaScript function like `(x) => x * 2`",
          "A plain object containing `string` and `number` fields",
          "A rendered JSX element passed via `children`",
          "A `Date` or `boolean` value",
        ],
        answer: 0,
        explanationAr:
          "الدوال العادية لا يمكن تسلسلها عبر الشبكة ضمن حمولة RSC، بخلاف الكائنات البسيطة و`Date` وعناصر JSX ومراجع Server Actions.",
        explanationEn:
          "Regular JavaScript functions cannot be serialized over the network in the RSC payload, unlike plain objects, `Date`, JSX elements, and Server Action references.",
      },
      {
        questionAr:
          "كيف تعرض Server Component داخل غلاف تفاعلي مثل `<Modal>` موسوم بـ `'use client'` دون سحب شيفرة الخادم إلى حزمة العميل؟",
        questionEn:
          "How do you render a Server Component inside an interactive `'use client'` `<Modal>` without pulling server code into the client bundle?",
        optionsAr: [
          "استيراد Server Component مباشرة داخل ملف `Modal.tsx`",
          "إضافة `'use client'` في أعلى ملف Server Component أيضًا",
          "تمرير `<ServerContent />` عبر `children` من أب خادمي إلى `<Modal>`",
          "تحويل نتيجة قاعدة البيانات إلى `dangerouslySetInnerHTML`",
        ],
        optionsEn: [
          "Import the Server Component directly inside `Modal.tsx`",
          "Add `'use client'` to the top of the Server Component too",
          "Pass `<ServerContent />` via `children` from a Server parent into `<Modal>`",
          "Serialize database output through `dangerouslySetInnerHTML`",
        ],
        answer: 2,
        explanationAr:
          "نمط التركيب (`children`) يسمح للأب الخادمي بتصيير `<ServerContent />` أولًا على الخادم ثم تمرير الناتج فقط إلى الغلاف العميل.",
        explanationEn:
          "Passing `<ServerContent />` as `children` lets the Server parent render it on the server first and hand only the serialized output to the Client wrapper.",
      },
      {
        questionAr: "ماذا يعني التوجيه `'use client'` في أول سطر من ملف مكوّن؟",
        questionEn:
          "What does the `'use client'` directive at the top of a file actually signify?",
        optionsAr: [
          "أن المكوّن ممنوع من التصيير المبدئي على الخادم (SSR)",
          "أن المكوّن وما يستورده من وحدات يشكلان حدًا يُضمَّن في حزمة العميل للتفاعل",
          "أن المكوّن يستطيع قراءة `process.env` السري مباشرة",
          "أن المكوّن يُنفّذ داخل Web Worker منفصل تلقائيًا",
        ],
        optionsEn: [
          "The component is disabled from server-side HTML pre-rendering (SSR)",
          "It marks the module boundary whose code and imports ship in the client bundle",
          "The component can safely read private server `process.env` secrets",
          "The component automatically runs inside a separate Web Worker",
        ],
        answer: 1,
        explanationAr:
          "`'use client'` لا يمنع SSR، بل يحدد حد الوحدة (module boundary) التي تُشحَن للعميل لتفعيل التفاعل و`useState`/الأحداث.",
        explanationEn:
          "`'use client'` still allows SSR pre-rendering; it declares the module boundary included in the client JS bundle for interactivity.",
      },
      {
        questionAr:
          "ما الممارسة الأمنية الإلزامية في كل دالة Server Action (`'use server'`) تعدّل بيانات؟",
        questionEn:
          "What security check is mandatory inside every `'use server'` Server Action that mutates data?",
        optionsAr: [
          "إخفاء زر النموذج عن المستخدمين غير المصرّح لهم يكفي تمامًا",
          "وضع اسم المستخدم داخل `<input type='hidden'>` لمنع التزوير",
          "الاعتماد على `required` في HTML بدل التحقق على الخادم",
          "المصادقة، والتحقق من صلاحية المستخدم على السجل، والتحقق من صحة كل مدخل على الخادم",
        ],
        optionsEn: [
          "Hiding the submit button in the UI is sufficient protection",
          "Passing `userId` in a hidden `<input type='hidden'>` prevents tampering",
          "Relying on HTML `required` attributes instead of server validation",
          "Authenticating, authorizing access to the record, and validating every input on the server",
        ],
        answer: 3,
        explanationAr:
          "كل Server Action هي نقطة HTTP عامة يمكن استدعاؤها مباشرة خارج المتصفح؛ لذا يجب التحقق من الهوية والصلاحية والمدخلات داخل الخادم دائمًا.",
        explanationEn:
          "Every Server Action is a public HTTP endpoint callable outside your UI, so authentication, authorization, and input validation must always run on the server.",
      },
    ],
  },
  {
    slug: "suspense-error-boundaries",
    titleAr:
      "الحدود التصريحية: `<Suspense>`، البث المتدفق، والـ Error Boundaries ومعالجة الأخطاء",
    titleEn:
      "`<Suspense>`, Streaming SSR, Error Boundaries & Expected vs Unexpected Errors",
    summaryAr:
      "كيف تتيح `<Suspense fallback={...}>` عرض واجهة بديلة تصريحية أثناء انتظار البيانات أو الكود الكسول (`lazy`)، ودور البث المتدفق (Streaming SSR) والتفعيل الانتقائي (Selective Hydration) في تحسين وقت الاستجابة، ومنع شلالات الانتظار بحدود متوازية، وبناء Error Boundary (`getDerivedStateFromError`, `componentDidCatch`, ومفاتيح إعادة الضبط)، والتمييز الحاسم بين أخطاء الاستخدام المتوقعة (`useActionState`) وانهيارات التصيير غير المتوقعة.",
    summaryEn:
      "How `<Suspense fallback={...}>` renders declarative loading states while waiting for data or `lazy` code, how Streaming SSR and Selective Hydration speed up perceived load and interactivity, preventing waterfalls with parallel boundaries, building Error Boundaries (`getDerivedStateFromError`, `componentDidCatch`, and reset keys), and separating expected errors (`useActionState`) from unexpected render crashes.",
    duration: "75 دقيقة",
    source: "https://react.dev/reference/react/Suspense",
    prerequisitesAr: [
      "فهم دورة تصيير React ومكوّنات الخادم والعميل (الدرس السابق).",
      "معرفة أساسية بـ `Promise` ومعالجة الأخطاء (`try`/`catch`) في JavaScript.",
    ],
    prerequisitesEn: [
      "Understanding of React rendering and Server vs Client Components (previous lesson).",
      "Basic familiarity with JavaScript `Promise`s and `try`/`catch` error handling.",
    ],
    objectivesAr: [
      "وضع حدود `<Suspense fallback={...}>` بدقة لعزل الأجزاء البطيئة وتجنّب شلالات التحميل (Waterfalls).",
      "شرح كيف يجمع React بين البث المتدفق (Streaming SSR) والتفعيل الانتقائي (Selective Hydration).",
      "تطبيق مكوّن Error Boundary متكامل باستخدام `getDerivedStateFromError` و`componentDidCatch` ومفاتيح إعادة الضبط.",
      "التمييز بين الأخطاء المتوقعة (تحقق النموذج عبر `useActionState`) وانهيارات التصيير غير المتوقعة.",
    ],
    objectivesEn: [
      "Place `<Suspense fallback={...}>` boundaries strategically to isolate slow data and avoid waterfalls.",
      "Explain how Streaming SSR pairs with Selective Hydration to keep pages responsive during load.",
      "Implement a resilient Error Boundary with `getDerivedStateFromError`, `componentDidCatch`, and reset keys.",
      "Separate expected domain/validation errors (`useActionState`) from unexpected render crashes.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "حدود `<Suspense fallback={...}>` والبث المتدفق (Streaming SSR)",
          en: "`<Suspense fallback={...}>` boundaries and Streaming SSR",
        },
        paragraphs: {
          ar: [
            "يسمح **`<Suspense>`** لك بتصريح «ماذا يجب أن يظهر بينما جزء من الشجرة لم يجهز بعد؟» — سواء كان ذلك مكوّنًا محمّلًا كسولًا (`React.lazy`)، أو Server Component غير متزامن (`async`)، أو موردًا يُقرأ عبر `use(promise)` في React 19. بمجرد جاهزية البيانات، يستبدل React الـ `fallback` بالمحتوى الحقيقي بسلاسة.",
            "مع **البث المتدفق (Streaming SSR)**، لا يضطر الخادم إلى انتظار أبطأ استعلام في الصفحة (مثل توصيات تأخذ 1.5 ثانية) قبل إرسال أول بايت HTML. يرسل الخادم هيكل الصفحة والـ `fallback` فورًا، ثم يبث أجزاء HTML/RSC البطيئة فور انتهائها. ومع **التفعيل الانتقائي (Selective Hydration)**، يبدأ React بتفعيل الأجزاء الظاهرة التي ينقر عليها المستخدم أولًا قبل اكتمال بقية الصفحة!",
          ],
          en: [
            "**`<Suspense>`** lets you declaratively specify a fallback UI while part of the tree is waiting on async work—such as `React.lazy` code splits, `async` Server Components, or promises read with React 19's `use(promise)`. Once ready, React seamlessly swaps the fallback for the real content.",
            "With **Streaming SSR**, the server no longer waits for the slowest query (say a 1.5-second recommendations feed) before sending the first byte of HTML. It flushes the shell and fallbacks immediately, then streams slow chunks as they resolve. Paired with **Selective Hydration**, React prioritizes hydrating whichever `<Suspense>` boundary the user actually clicks or interacts with first.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { Suspense } from "react";

export function CoursePage({ courseId }: { courseId: string }) {
  return (
    <main>
      {/* يُبث فورًا دون انتظار الأشقاء البطيئين */}
      <CourseHeader courseId={courseId} />

      {/* حدود مستقلة متوازية: لا يحجب أحدهما الآخر */}
      <div className="layout-grid">
        <Suspense fallback={<p role="status">Loading syllabus...</p>}>
          <CourseSyllabus courseId={courseId} />
        </Suspense>

        <Suspense fallback={<p role="status">Loading reviews...</p>}>
          <CourseReviews courseId={courseId} />
        </Suspense>
      </div>
    </main>
  );
}`,
          expectedOutput: "فورًا: ترويسة الدورة + Loading syllabus... + Loading reviews...\nثم يُستبدل كل بديل بمحتواه عند جهوزه مستقلًا",
          explanation: {
            ar: "وضع `<CourseSyllabus>` و`<CourseReviews>` داخل حدود `<Suspense>` شقيقة متوازية يمنع أحدهما من حجب عرض الآخر.",
            en: "Putting `<CourseSyllabus>` and `<CourseReviews>` inside sibling `<Suspense>` boundaries lets each resolve and reveal independently in parallel.",
          },
        },
      },
      {
        title: {
          ar: "تجنّب شلالات `<Suspense>` (Waterfalls) بالحدود المتوازية",
          en: "Avoiding `<Suspense>` waterfalls with parallel boundaries",
        },
        paragraphs: {
          ar: [
            "يظهر **شلال Suspense (Waterfall)** عندما تضع مكوّنًا غير متزامن `await` داخل أب يوقف كل شيء قبله، أو تغلّف كامل الصفحة بحد `<Suspense>` واحد فقط. عندها يتأخر عرض الهيدر والشريط الجانبي بسبب أبطأ استعلام في الأسفل.",
            "الحل العملي هو دفع الجلب غير المتزامن (`async`) إلى المكوّنات التي تحتاج البيانات فعلًا ولفّ كل قسم مستقل بحد `<Suspense>` خاص به. إذا كان استعلامان مترابطان (مثال: تحتاج `userId` لجلب `enrollments`) فهذا تتابع منطقي، أما إذا كانا مستقلين فابدأهما بالتوازي في حدود متجاورة أو بـ `Promise.all`.",
          ],
          en: [
            "A **Suspense waterfall** happens when a slow `await` sits too high in the tree or when a single giant `<Suspense>` wraps the whole page—forcing fast headers and sidebars to wait behind the slowest query.",
            "Keep data-fetching components close to where their data renders, and wrap independent regions in sibling `<Suspense>` boundaries. Reserve sequential awaits strictly for genuine dependencies where query B requires the output of query A.",
          ],
        },
      },
      {
        title: {
          ar: "حدود الأخطاء (Error Boundaries) وإعادة الضبط (`resetKey`)",
          en: "Error Boundaries (`getDerivedStateFromError`, `componentDidCatch`) and reset keys",
        },
        paragraphs: {
          ar: [
            "على عكس `<Suspense>` التي تعالج حالة الانتظار، تلتقط **حدود الأخطاء (Error Boundaries)** استثناءات JavaScript **غير المتوقعة** التي تُرمى أثناء التصيير أو دوال دورة الحياة داخل أبنائها، وتعرض واجهة بديلة آمنة بدل انهيار التطبيق كاملًا إلى شاشة بيضاء. في React 19 لا يزال Error Boundary يُكتب كمكوّن فئة (Class Component) — أو يُستخدَم عبر مكتبة مثل `react-error-boundary` — باستخدام دالتَي `static getDerivedStateFromError` (لتحديث الحالة وعرض fallback) و`componentDidCatch` (لتسجيل الخطأ في خدمة مراقبة مثل Sentry دون تسريب أسرار).",
            "لإتاحة التعافي عند تنقل المستخدم إلى درس آخر أو نقر «إعادة المحاولة»، نضيف **مفتاح إعادة ضبط (`resetKey`)** أو زر `resetError` يعيد الحالة `{ hasError: false }`؛ فإذا تغيّر `resetKey` (مثل `lessonSlug`) يعيد React محاولة تصيير الشجرة السليمة تلقائيًا.",
          ],
          en: [
            "While `<Suspense>` handles pending states, **Error Boundaries** catch **unexpected** JavaScript errors thrown during rendering or lifecycle methods in their child tree, showing a safe fallback instead of crashing the whole app to a blank screen. In React 19, Error Boundaries are still implemented as class components (or via a small helper like `react-error-boundary`) defining `static getDerivedStateFromError` (to render fallback UI) and `componentDidCatch` (to log diagnostics safely without leaking secrets).",
            "To recover gracefully when the user navigates or clicks Retry, combine a retry handler with a **`resetKey`** (such as the current `lessonSlug`): when `resetKey` changes, the boundary clears `{ hasError: false }` and retries rendering the new content.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `"use client";
import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  fallback: ReactNode;
  resetKey?: string | number;
};

type State = { hasError: boolean };

export class SectionErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // تسجيل بيانات خطأ مطهّرة؛ لا ترسل رموزًا أو كلمات مرور أبدًا
    console.error("Section render error:", error.message, info.componentStack);
  }

  componentDidUpdate(prevProps: Props) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert">
          {this.props.fallback}
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}`,
          expectedOutput: "عند خطأ في القسم ← رسالة fallback + [Try again]\nوفي وحدة التحكم: Section render error: <الرسالة>\nتغيّر resetKey ← يُعاد عرض الأبناء",
          explanation: {
            ar: "`getDerivedStateFromError` هي دالة نقية تحدّث حالة الـ fallback، بينما `componentDidCatch` مخصصة للآثار الجانبية مثل تسجيل الخطأ. يضمن `componentDidUpdate` تصفير الخطأ تلقائيًا عند تغيّر `resetKey`.",
            en: "`getDerivedStateFromError` is pure and switches the UI to the fallback; `componentDidCatch` handles side effects like logging. `componentDidUpdate` automatically resets when `resetKey` changes.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "ماذا لا يلتقط Error Boundary؟",
            en: "What Error Boundaries do NOT catch",
          },
          body: {
            ar: "لا يلتقط Error Boundary الأخطاء داخل **معالجات الأحداث (`onClick`)**، ولا الشيفرة غير المتزامنة (`setTimeout` / `fetch` داخل `useEffect` دون إعادة رميها أثناء التصيير)، ولا أخطاء Error Boundary نفسه. عالج أخطاء الأحداث بـ `try`/`catch` وحالة محلية.",
            en: "Error Boundaries do NOT catch errors inside **event handlers (`onClick`)**, raw async callbacks (`setTimeout`, unawaited `fetch`), or errors thrown inside the boundary itself. Handle event handler failures with `try`/`catch` and local state.",
          },
        },
      },
      {
        title: {
          ar: "الأخطاء المتوقعة (`useActionState`) مقابل انهيارات التصيير غير المتوقعة",
          en: "Expected errors (`useActionState`) vs unexpected render crashes",
        },
        paragraphs: {
          ar: [
            "في هندسة الواجهات المتينة، ليست كل مشكلة تستحق رمي `throw` نحو Error Boundary. **الأخطاء المتوقعة (Expected Errors)** — مثل بريد إلكتروني غير صالح، أو كلمة مرور قصيرة، أو تعارض اسم مستخدم مكرر — هي جزء طبيعي من تدفق العمل. في React 19، النمط الموصى به هو **إرجاع الخطأ كبيانات** داخل حالة النموذج باستخدام **`useActionState`**، مع الحفاظ على مدخلات المستخدم وظهور رسالة واضحة بجانب الحقل.",
            "أما **الأخطاء غير المتوقعة (Unexpected Errors)** — مثل سقوط خادم قاعدة البيانات، أو تلف بنية بيانات لم يكن يفترض حدوثه، أو خطأ برمجي `TypeError: Cannot read properties of undefined` — فهي الاستثناءات التي يجب رميها ليحتويها أقرب Error Boundary.",
          ],
          en: [
            "Not every failure belongs in an Error Boundary. **Expected errors**—invalid email format, duplicate username, expired coupon—are normal domain outcomes. In React 19, return them as structured data and display them inline with **`useActionState`**, keeping the rest of the form intact so the user can fix the mistake easily.",
            "**Unexpected errors**—database outages, corrupted payloads, or bugs like `TypeError: Cannot read properties of undefined`—should throw and be contained by the nearest Error Boundary.",
          ],
        },
        table: {
          title: {
            ar: "متى ترجع قيمة خطأ ومتى تستخدم Error Boundary؟",
            en: "When to return error state vs throw to an Error Boundary",
          },
          headers: {
            ar: ["النوع", "أمثلة", "آلية المعالجة في React 19"],
            en: ["Category", "Examples", "React 19 handling"],
          },
          rows: [
            {
              cellsAr: [
                "أخطاء متوقعة (Expected)",
                "فشل تحقق الحقل، بريد مكرر، 409 Conflict",
                "إرجاع `{ fieldErrors, message }` عبر `useActionState`",
              ],
              cellsEn: [
                "Expected errors",
                "Validation failure, duplicate email, 409 Conflict",
                "Return `{ fieldErrors, message }` via `useActionState`",
              ],
            },
            {
              cellsAr: [
                "انهيارات غير متوقعة (Unexpected)",
                "انقطاع DB مفاجئ، خطأ برمجي أثناء التصيير",
                "`throw` ليُلتقط في أقرب `ErrorBoundary` مع تسجيل الخطأ",
              ],
              cellsEn: [
                "Unexpected crashes",
                "Sudden DB outage, unhandled render `TypeError`",
                "`throw` to nearest `ErrorBoundary` and report safely",
              ],
            },
            {
              cellsAr: [
                "أخطاء أحداث المستخدم",
                "فشل `fetch` داخل `onClick`",
                "`try`/`catch` داخل المعالج وتحديث حالة إشعار للمستخدم",
              ],
              cellsEn: [
                "Event handler errors",
                "Failed `fetch` inside `onClick`",
                "`try`/`catch` inside handler with inline error/toast state",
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
          ar: "تغليف التطبيق كله بحد `<Suspense>` واحد أو `ErrorBoundary` واحد فقط",
          en: "Using only a single top-level `<Suspense>` or `ErrorBoundary`",
        },
        body: {
          ar: "حدّ واحد على الجذر يعني أن أبطأ ويدجت تحجب الصفحة كلها، وخطأ بسيطًا في قسم التعليقات يُسقط المقال الرئيسي. ضع الحدود حول الأجزاء المستقلة التي يمكنها التحميل أو الفشل بمعزل.",
          en: "A single root boundary means one slow widget blocks the entire page and a crash in comments destroys the article view. Place granular boundaries around independent sections.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رمي أخطاء تحقق النماذج كـ `throw` بدل إرجاعها عبر `useActionState`",
          en: "Throwing validation errors to an Error Boundary instead of returning them",
        },
        body: {
          ar: "رمي خطأ لأن المستخدم نسي `@` في بريده يستبدل النموذج كله بشاشة خطأ ويفقده ما كتبه. أرجع أخطاء التحقق كبيانات واعرضها بجانب الحقل.",
          en: "Throwing because a user typed an invalid email replaces the whole form with a crash screen and wipes their input. Return expected validation failures as data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم حدود `<Suspense>` و`ErrorBoundary` للوحة طالب",
          en: "Exercise 1: Architect `<Suspense>` and `ErrorBoundary` around a student dashboard",
        },
        prompt: {
          ar: "تحتوي صفحة الطالب على 3 أجزاء: هيدر سريع (`ProfileHeader`)، قائمة الدروس (`EnrolledCourses` تستغرق 300ms)، ولوحة توصيات خارجية (`Recommendations` تستغرق 1500ms وقد تتعطل أحيانًا). اكتب هيكل الصفحة بحيث يظهر الهيدر فورًا، ولا تحجب التوصيات قائمة الدروس، ولا يُسقط تعطل التوصيات بقية الصفحة.",
          en: "A student dashboard has a fast `ProfileHeader`, `EnrolledCourses` (300ms), and an external `Recommendations` widget (1500ms, occasionally fails). Compose the page so the header renders immediately, recommendations never block courses, and a recommendations crash stays isolated.",
        },
        hint: {
          ar: "ضع `ErrorBoundary` حول `<Suspense>` الخاص بالتوصيات حتى يحتوي كل حالات الانتظار والأخطاء، وأبقِ `EnrolledCourses` في حد متوازٍ منفصل.",
          en: "Wrap each independent slow/unreliable section in its own `ErrorBoundary` + `<Suspense>` pair as siblings below `ProfileHeader`.",
        },
        solution: {
          language: "tsx",
          code: `import { Suspense } from "react";
import { SectionErrorBoundary } from "./SectionErrorBoundary";

export function StudentDashboard({ studentId }: { studentId: string }) {
  return (
    <main>
      <ProfileHeader studentId={studentId} />

      <SectionErrorBoundary
        resetKey={studentId}
        fallback={<p>Could not load your courses right now.</p>}
      >
        <Suspense fallback={<p role="status">Loading courses...</p>}>
          <EnrolledCourses studentId={studentId} />
        </Suspense>
      </SectionErrorBoundary>

      <SectionErrorBoundary
        resetKey={studentId}
        fallback={<p>Recommendations are temporarily unavailable.</p>}
      >
        <Suspense fallback={<p role="status">Loading recommendations...</p>}>
          <Recommendations studentId={studentId} />
        </Suspense>
      </SectionErrorBoundary>
    </main>
  );
}`,
          explanation: {
            ar: "كل قسم بطيء معزول بحد `ErrorBoundary` و`<Suspense>` مستقلّين مع `resetKey={studentId}` لضمان التعافي التلقائي عند تبديل الحساب.",
            en: "Each slow widget is isolated in its own `ErrorBoundary` + `<Suspense>` pair with `resetKey={studentId}` so failures never leak across sections and reset on navigation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`<Suspense fallback={...}>` يعزل انتظار البيانات أو الكود الكسول دون حجب بقية الصفحة.",
      "الجمع بين Streaming SSR وSelective Hydration يحسّن زمن أول عرض ويجعل الأجزاء التي ينقر عليها المستخدم تتفعّل أولًا.",
      "الحدود الشقيقة المتوازية تمنع شلالات الانتظار (Waterfalls).",
      "Error Boundaries (`getDerivedStateFromError` + `componentDidCatch`) تلتقط انهيارات التصيير فقط — لا معالجات الأحداث.",
      "عالج الأخطاء المتوقعة كبيانات عبر `useActionState` واحتفظ بـ `throw` للانهيارات غير المتوقعة.",
    ],
    takeawaysEn: [
      "`<Suspense fallback={...}>` declaratively isolates pending async UI without blocking sibling sections.",
      "Streaming SSR plus Selective Hydration improves time-to-first-byte and prioritizes hydrating clicked boundaries.",
      "Parallel sibling boundaries prevent Suspense waterfalls.",
      "Error Boundaries (`getDerivedStateFromError` + `componentDidCatch`) catch unexpected render crashes—not event handlers.",
      "Handle expected errors as data via `useActionState` and reserve `throw` for unexpected failures.",
    ],
    glossary: [
      {
        term: "Streaming SSR",
        definition: {
          ar: "إرسال هيكل HTML الأولي للمتصفح فورًا ثم بث الأجزاء البطيئة داخل `<Suspense>` فور جاهزيتها على الخادم.",
          en: "Sending the initial HTML shell immediately and streaming resolved `<Suspense>` chunks over the same connection as they finish.",
        },
      },
      {
        term: "Selective Hydration",
        definition: {
          ar: "تقنية في React تعطي أولوية تفعيل (Hydration) لحد `<Suspense>` الذي يتفاعل معه المستخدم أولًا.",
          en: "React's ability to hydrate `<Suspense>` boundaries independently and prioritize whichever boundary the user interacts with first.",
        },
      },
      {
        term: "Error Boundary",
        definition: {
          ar: "مكوّن React يلتقط الأخطاء غير المتوقعة أثناء التصيير داخل أبنائه ويعرض واجهة بديلة آمنة بدل سقوط الصفحة كلها.",
          en: "A React class component implementing `getDerivedStateFromError` / `componentDidCatch` to catch render crashes in its subtree and show a fallback UI.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useActionState } from "react";

// Expected errors returned as data via React 19 useActionState
type FormState = { error: string | null; savedName: string | null };

async function saveDisplayName(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("displayName") ?? "").trim();
  if (name.length < 3) {
    return { error: "Name must be at least 3 characters.", savedName: null };
  }
  return { error: null, savedName: name };
}

export function ProfileNameForm() {
  const [state, formAction, isPending] = useActionState(saveDisplayName, {
    error: null,
    savedName: null,
  });

  return (
    <form action={formAction}>
      <label>
        Display name
        <input name="displayName" type="text" required />
      </label>
      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save"}
      </button>
      {state.error ? <p role="alert">{state.error}</p> : null}
      {state.savedName ? <p>Saved as {state.savedName}</p> : null}
    </form>
  );
}`,
    quiz: [
      {
        questionAr:
          "ما الذي يفعله `static getDerivedStateFromError` داخل Error Boundary؟",
        questionEn:
          "What is the role of `static getDerivedStateFromError` in an Error Boundary?",
        optionsAr: [
          "إرسال تقرير الخطأ إلى الخادم عبر `fetch`",
          "تحديث حالة المكوّن بشكل نقي لعرض واجهة بديلة (fallback) في التصيير التالي",
          "التقاط الأخطاء المرمية داخل معالجات `onClick`",
          "إعادة تحميل الصفحة بالكامل تلقائيًا",
        ],
        optionsEn: [
          "Sending the error payload to a remote monitoring server via `fetch`",
          "Purely returning updated state so the next render displays a fallback UI",
          "Catching errors thrown inside `onClick` event handlers",
          "Force-reloading the browser tab automatically",
        ],
        answer: 1,
        explanationAr:
          "`getDerivedStateFromError` يجب أن تكون نقية ومخصّصة لإرجاع الحالة الجديدة فقط؛ أما تسجيل الخطأ (side effect) فيُكتب داخل `componentDidCatch`.",
        explanationEn:
          "`getDerivedStateFromError` must stay pure and only compute fallback state; side effects like logging belong in `componentDidCatch`.",
      },
      {
        questionAr:
          "كيف تمنع أبطأ قسم في الصفحة من حجب ظهور الأقسام السريعة مع `<Suspense>`؟",
        questionEn:
          "How do you prevent the slowest section of a page from blocking faster sections when using `<Suspense>`?",
        optionsAr: [
          "وضع كل استعلامات `await` في أعلى مكوّن الصفحة قبل `return`",
          "تغليف الصفحة كلها بحد `<Suspense>` واحد فقط",
          "وضع كل قسم مستقل غير متزامن داخل حد `<Suspense>` خاص به بالتوازي",
          "تعطيل البث المتدفق (Streaming SSR)",
        ],
        optionsEn: [
          "Running every `await` at the very top of the page component before `return`",
          "Wrapping the entire page inside one single `<Suspense>` boundary",
          "Wrapping each independent async section in its own sibling `<Suspense>` boundary",
          "Disabling Streaming SSR",
        ],
        answer: 2,
        explanationAr:
          "الحدود المتوازية الشقيقة تسمح لـ React بعرض كل قسم بمجرد جاهزيته دون انتظار أبطأ شقيق له.",
        explanationEn:
          "Sibling `<Suspense>` boundaries stream and reveal independently as soon as each section resolves.",
      },
      {
        questionAr:
          "أي سيناريو يجب معالجته عبر `useActionState` كخطأ متوقع بدل رميه إلى Error Boundary؟",
        questionEn:
          "Which scenario should be returned via `useActionState` as an expected error rather than thrown to an Error Boundary?",
        optionsAr: [
          "عطل غير متوقع في اتصال قاعدة البيانات أدى لفشل تصيير الصفحة",
          "خطأ برمجي `TypeError: Cannot read properties of undefined`",
          "انهيار تحليل ملف JSX بسبب بنية فاسدة",
          "إدخال المستخدم كلمة مرور أقصر من الحد الأدنى المطلوب في النموذج",
        ],
        optionsEn: [
          "An unexpected database outage during page render",
          "A coding bug causing `TypeError: Cannot read properties of undefined`",
          "A corrupted tree structure that breaks rendering",
          "A user submitting a password shorter than the required minimum length",
        ],
        answer: 3,
        explanationAr:
          "أخطاء تحقق مدخلات النموذج متوقعة ويجب إرجاعها كبيانات وعرضها بجانب الحقل دون هدم النموذج بشاشة خطأ.",
        explanationEn:
          "Form validation failures are expected domain outcomes; returning them as data preserves user input and displays inline feedback.",
      },
      {
        questionAr: "أي خطأ لا يستطيع مكوّن Error Boundary التقاطه؟",
        questionEn: "Which error will an Error Boundary NOT catch?",
        optionsAr: [
          "خطأ مرمي داخل معالج حدث `onClick` غير محاط بـ `try`/`catch`",
          "خطأ مرمي أثناء تصيير مكوّن فرعي عادي",
          "خطأ مرمي أثناء تقييم JSX داخل مكوّن فرعي متداخل",
          "خطأ مرمي في مُنشئ (constructor) مكوّن فئة فرعي",
        ],
        optionsEn: [
          "An error thrown inside an `onClick` event handler without `try`/`catch`",
          "An error thrown during the render of a child component",
          "An error thrown inside a nested component's JSX evaluation",
          "An error thrown inside a child class component's constructor",
        ],
        answer: 0,
        explanationAr:
          "حدود الأخطاء تلتقط أخطاء التصيير ودورة الحياة في الأبناء، ولا تلتقط أخطاء معالجات الأحداث (`onClick`) التي تجب معالجتها بـ `try`/`catch`.",
        explanationEn:
          "Error Boundaries catch rendering and lifecycle errors in descendants, not errors inside event handlers like `onClick`, which need `try`/`catch`.",
      },
    ],
  },
  {
    slug: "routing-and-data-fetching",
    titleAr:
      "التوجيه وجلب البيانات: SPA مقابل App Router، الجلب المتوازي، منع شلالات `useEffect`، والذاكرة المؤقتة",
    titleEn:
      "Routing & Data Fetching: SPA vs App Router, parallel fetches, `useEffect` waterfalls, and server-state caches",
    summaryAr:
      "مقارنة التوجيه في تطبيقات الصفحة الواحدة (SPA) مقابل التوجيه الكامل المكدس (App Router Layouts والمسارات الديناميكية)، وتسريع الجلب بالتوازي عبر `Promise.all` وإلغاء التكرار (Request Deduplication)، ومفاهيم التخزين المؤقت وإعادة التحقق (Caching & Revalidation)، ولماذا يسبب الجلب داخل `useEffect` شلالات وسباقات (Race Conditions) وكيف نمنعها، مع نظرة عملية على مكتبات إدارة حالة الخادم (TanStack Query وSWR).",
    summaryEn:
      "Comparing client-side SPA routing against full-stack App Router layouts and dynamic segments, speeding up requests with `Promise.all` and request deduplication, caching and revalidation fundamentals, avoiding `useEffect` fetch waterfalls and race conditions, and an overview of server-state cache libraries (TanStack Query and SWR).",
    duration: "80 دقيقة",
    source:
      "https://react.dev/learn/you-might-not-need-an-effect#fetching-data",
    prerequisitesAr: [
      "فهم مكوّنات الخادم والعميل وحدود `<Suspense>` (الدرسان السابقان).",
      "معرفة أساسية بـ `fetch` و`Promise.all` و`AbortController` في JavaScript.",
    ],
    prerequisitesEn: [
      "Understanding of Server/Client Components and `<Suspense>` boundaries (previous lessons).",
      "Basic familiarity with `fetch`, `Promise.all`, and `AbortController` in JavaScript.",
    ],
    objectivesAr: [
      "المقارنة بين توجيه SPA على العميل وتوجيه App Router الكامل بالتخطيطات المتداخلة والمسارات الديناميكية.",
      "تنفيذ جلب البيانات بالتوازي (`Promise.all`) وتفسير دور إلغاء تكرار الطلبات (Request Deduplication).",
      "تشخيص شلالات الجلب وحالات السباق (Race Conditions) داخل `useEffect` وإصلاحها بإلغاء الطلب أو تجاهل النتيجة القديمة.",
      "التمييز بين إعادة التحقق من البيانات المخزّنة مؤقتًا (Revalidation) واستخدام TanStack Query أو SWR.",
    ],
    objectivesEn: [
      "Compare client-only SPA routing with full-stack App Router nested layouts and dynamic segments.",
      "Execute parallel data fetches (`Promise.all`) and explain per-request deduplication.",
      "Diagnose and fix `useEffect` fetch waterfalls and race conditions using cleanup guards / `AbortController`.",
      "Explain caching/revalidation concepts and when to adopt server-state caches like TanStack Query or SWR.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "توجيه SPA على العميل مقابل App Router كامل المكدس (Layouts والمسارات الديناميكية)",
          en: "Client SPA routing vs full-stack App Router layouts & dynamic segments",
        },
        paragraphs: {
          ar: [
            "في **تطبيقات الصفحة الواحدة (SPA)** (مثل Vite + React Router)، يرسل الخادم ملف HTML شبه فارغ مع حزمة JavaScript واحدة. يقرأ المتصفح الحزمة، ثم يحلّل المسار، ثم يبدأ طلبات البيانات لكل مكوّن متداخل واحدة تلو الأخرى (**شلال العميل**). يكون التنقل اللاحق سلسًا، لكن التحميل الأول قد يكون بطيئًا ويصعب تحسين SEO دون إعدادات إضافية.",
            "في **App Router الكامل المكدس (مثل Next.js)**، يطابق التوجيه القائم على الملفات المسار على الخادم: يحتضن **`layout.tsx`** الهيكل المشترك (الشريط الجانبي والقائمة العلوية) و**يحتفظ بحالته ولا يُعاد تركيبه** عند التنقل بين المسارات الفرعية، بينما تعالج المسارات الديناميكية مثل **`courses/[slug]/page.tsx`** المعاملات مباشرة على الخادم لجلب البيانات وتصيير HTML متدفقًا فورًا.",
          ],
          en: [
            "In a classic **client-side SPA** (e.g., Vite + React Router), the server sends a mostly empty HTML shell and a JS bundle. The browser downloads and runs JS, matches the route, mounts components, and only *then* begins fetching data—often triggering nested fetch waterfalls. Subsequent client navigations feel snappy, but initial load pays extra round trips.",
            "In a **full-stack App Router** (e.g., Next.js), file-based routing resolves layouts and pages directly on the server. A shared **`layout.tsx`** preserves UI shell state across sibling navigations without remounting, while dynamic segments like **`courses/[slug]/page.tsx`** receive route params right on the server to fetch data and stream HTML immediately.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة التوجيه في SPA مقابل App Router",
            en: "Client SPA routing vs full-stack App Router",
          },
          headers: {
            ar: ["الجانب", "SPA (عميل فقط)", "App Router (كامل المكدس)"],
            en: ["Aspect", "Client SPA", "Full-stack App Router"],
          },
          rows: [
            {
              cellsAr: [
                "التحميل الأول وSEO",
                "HTML فارغ غالبًا؛ يعتمد على JS قبل عرض المحتوى",
                "HTML مُصيَّر ومتدفق من الخادم فورًا",
              ],
              cellsEn: [
                "Initial load & SEO",
                "Often empty HTML until JS executes",
                "Server-rendered streaming HTML out of the box",
              ],
            },
            {
              cellsAr: [
                "موضع جلب البيانات",
                "في المتصفح بعد تركيب المكوّن (أو via loaders)",
                "على الخادم مباشرة بجانب قاعدة البيانات",
              ],
              cellsEn: [
                "Where data loads",
                "Browser after mount (or route loaders)",
                "Directly on the server next to the database",
              ],
            },
            {
              cellsAr: [
                "التخطيطات المتداخلة (`layout`)",
                "تتطلب إعداد Router يدوي",
                "أصلية عبر `layout.tsx` مع الحفاظ على الحالة",
              ],
              cellsEn: [
                "Nested layouts",
                "Configured explicitly via router APIs",
                "Built-in `layout.tsx` preserving shell state",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الجلب المتوازي (`Promise.all`) وإلغاء تكرار الطلبات (Deduplication)",
          en: "Parallel data fetching (`Promise.all`) and request deduplication",
        },
        paragraphs: {
          ar: [
            "الخطأ الشائع في دوال `async` هو كتابة سطور `await` متتالية لبيانات **غير مترابطة**. إذا أخذ جلب الدورة `200ms` وجلب تقييماتها `300ms`، فكتابة `await` تلو الأخرى تستغرق **`500ms`**. أما بدءهما معًا عبر **`Promise.all`** فيختصر الزمن إلى أطول طلب فقط (**`300ms`**)!",
            "كذلك قد يحتاج مكوّنان مستقلان في نفس الشجرة (مثل `Header` و`ProfileCard`) إلى بيانات المستخدم الحالي نفسها. بدل تمريرها عبر عدة مستويات (Prop Drilling) أو ضرب قاعدة البيانات مرتين، تستخدم أطر React 19 **إلغاء تكرار الطلبات لنفس الطلب (Request Deduplication)** — عبر `React.cache(fn)` لدوال قاعدة البيانات أو memoization المدمج لطلبات `fetch` المتطابقة خلال التصيير الواحد.",
          ],
          en: [
            "A frequent async mistake is chaining sequential `await` calls for **independent** queries. If fetching a course takes `200ms` and fetching its reviews takes `300ms`, awaiting them one after another costs **`500ms`**. Firing both together with **`Promise.all`** finishes in the duration of the slowest call (**`300ms`**).",
            "Similarly, two distant Server Components (`Header` and `ProfileCard`) often need the same current user record. Instead of prop drilling or hitting the database twice, React 19 provides per-request **deduplication** via `React.cache(fn)` (plus automatic `fetch` memoization inside RSC frameworks), so the underlying query executes only once per render pass.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { cache } from "react";
import { db } from "@/lib/db";

// إلغاء تكرار لكل طلب: مكوّنات متعددة تستدعي getCourse(slug)
// أثناء العرض نفسه تطلق استعلام قاعدة بيانات واحدًا فقط
export const getCourse = cache(async (slug: string) => {
  return db.courses.findBySlug(slug);
});

export async function CourseOverview({ slug }: { slug: string }) {
  // جلب متوازٍ: يبدأ الطلبين في الوقت نفسه
  const [course, reviews] = await Promise.all([
    getCourse(slug),
    db.reviews.listByCourseSlug(slug),
  ]);

  if (!course) return <p>Course not found.</p>;

  return (
    <section>
      <h1>{course.title}</h1>
      <p>{reviews.length} student reviews</p>
    </section>
  );
}`,
          expectedOutput: "[يظهر] عنوان الدورة و<N> student reviews\nدورة غير موجودة ← Course not found.\n(استعلام واحد للدورة مهما تعدد المستدعون في الطلب)",
          explanation: {
            ar: "`cache()` يمنع تكرار استعلام `getCourse(slug)` عبر عدّة مكوّنات في الطلب الواحد، و`Promise.all` يمنع الانتظار التسلسلي غير الضروري.",
            en: "`cache()` deduplicates `getCourse(slug)` across components in the same request, while `Promise.all` runs independent fetches concurrently.",
          },
        },
      },
      {
        title: {
          ar: "مفاهيم التخزين المؤقت وإعادة التحقق (Caching & Revalidation)",
          en: "Caching and revalidation concepts",
        },
        paragraphs: {
          ar: [
            "التخزين المؤقت (Caching) يوفّر زمن الاستجابة وحمل قاعدة البيانات، لكنه يفرض السؤال الأهم: **متى تصبح البيانات قديمة (Stale) وكيف نُحدّثها؟** في تطبيقات React كاملة المكدس نميّز بين ثلاثة أنماط رئيسية:",
            "1) **إعادة التحقق الزمنية (Time-based Revalidation)**: صلاحية محددة (مثال: كل 60 ثانية) مناسبة للصفحات العامة التي لا تتغير كل ثانية. 2) **إعادة التحقق عند الطلب (On-demand / Tag Revalidation)**: عند تنفيذ Server Action لتعديل عنوان درس، نُبطل وسم `lessons` فورًا ليرى الجميع النسخة الحديثة. 3) **عدم التخزين (Dynamic / No-store)**: للبيانات الخاصة بكل مستخدم (مثل سلة المشتريات أو التقدم اللحظي).",
          ],
          en: [
            "Caching cuts latency and database load, but immediately introduces cache invalidation: **when does data become stale and how do we refresh it?** Modern React stacks rely on three core strategies:",
            "(1) **Time-based revalidation**: serve cached output for a window (e.g., 60s), ideal for semi-static public pages. (2) **On-demand / tag invalidation**: immediately invalidate a cache tag (e.g., `lessons`) inside a mutation/Server Action so edits appear right away. (3) **Dynamic (`no-store`)**: bypass shared caching for private, per-user state like carts or live dashboards.",
          ],
        },
      },
      {
        title: {
          ar: "تجنّب شلالات `useEffect` وحالات السباق (Race Conditions) ومكتبات حالة الخادم",
          en: "Avoiding `useEffect` waterfalls, race conditions, and server-state caches",
        },
        paragraphs: {
          ar: [
            'تحذّر وثائق `react.dev` صراحةً من الجلب الخام داخل `useEffect` لأنها لا تمنحك تخزينًا مؤقتًا أو إلغاءً لتكرار الطلبات أو بثًا من الخادم. الأسوأ من ذلك هو **حالة السباق (Race Condition)**: إذا بحث المستخدم عن `"Re"` ثم `"React"` سريعًا، فقد يعود الطلب الأقدم (`"Re"`) **بعد** الطلب الأحدث (`"React"`) ويكتب نتائج خاطئة فوق الشاشة!',
            "إذا اضطررت لجلب داخل `useEffect` في مكوّن عميل، **لا تنسَ أبدًا دالة التنظيف (`AbortController` أو علم `ignore = true`)** لإلغاء أو تجاهل الاستجابة القديمة. أما في تطبيقات العملاء الغنية بالتفاعل (تصفية لحظية، ترقيم صفحات، تحديث تلقائي عند عودة التبويب)، فالحل العملي هو مكتبات **إدارة حالة الخادم (Server-State Caches)** مثل **TanStack Query** أو **SWR**؛ فهي تتكفّل بالـ cache، وإلغاء التكرار، وحالات السباق، وإعادة المحاولة، و`stale-while-revalidate` تلقائيًا.",
          ],
          en: [
            'The official `react.dev` docs warn against raw `fetch` inside `useEffect`: it lacks caching, deduplication, and server rendering, and easily creates fetch waterfalls. Worse, it invites **race conditions**: if a user types `"Re"` and quickly `"React"`, the older `"Re"` response can arrive *after* `"React"` and overwrite fresh results with stale ones.',
            "Whenever you must fetch inside `useEffect`, **always guard with a cleanup function (`AbortController` or an `ignore = true` flag)** so stale responses never commit state. For rich client-side apps needing pagination, background refetching, mutations, and cache invalidation, adopt a dedicated **server-state cache** library like **TanStack Query** or **SWR**.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `"use client";
import { useEffect, useState } from "react";

export function LessonSearchResults({ query }: { query: string }) {
  const [results, setResults] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    setLoading(true);

    fetch(\`/api/search?q=\${encodeURIComponent(trimmed)}\`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("Search failed");
        return res.json() as Promise<{ titles: string[] }>;
      })
      .then((data) => {
        setResults(data.titles);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setLoading(false);
      });

    // التنظيف يلغي الطلب الجاري عند تغيّر البحث أو الإزالة
    return () => controller.abort();
  }, [query]);

  if (loading) return <p role="status">Searching...</p>;
  return (
    <ul>
      {results.map((title) => (
        <li key={title}>{title}</li>
      ))}
    </ul>
  );
}`,
          expectedOutput: "أثناء البحث ← Searching...\nبعده ← قائمة عناوين النتائج\nquery فارغ ← قائمة فارغة",
          explanation: {
            ar: "`AbortController` داخل دالة التنظيف يلغي الطلب السابق فور تغيّر `query`، فيمنع حالات السباق واستبدال النتائج الحديثة بالقديمة.",
            en: "Returning `controller.abort()` in the cleanup cancels stale in-flight requests as soon as `query` changes, eliminating race conditions.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "متى تختار Server Components ومتى TanStack Query / SWR؟",
            en: "Server Components vs TanStack Query / SWR",
          },
          body: {
            ar: "استخدم **Server Components** لقراءة البيانات الأولية للعرض السريع وSEO والحفاظ على الأسرار. واستخدم **TanStack Query** أو **SWR** عندما يحتاج العميل إلى استعلامات متكررة تفاعلية (polling، تصفية لحظية، infinite scroll، أو تحديث متفائل معقد على حالة المتصفح).",
            en: "Use **Server Components** for initial page data, SEO, and private DB/API access. Reach for **TanStack Query** or **SWR** when the client drives frequent interactive queries (polling, live filters, infinite scrolling, or complex optimistic cache updates).",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إهمال تنظيف `useEffect` عند الجلب مما يسبّب حالات سباق صامتة",
          en: "Omitting cleanup in `useEffect` fetches and shipping silent race conditions",
        },
        body: {
          ar: "لا تظهر حالات السباق غالبًا على `localhost` السريع، بل تظهر لدى المستخدمين على شبكات بطيئة عندما تصل الاستجابة القديمة بعد الجديدة. احمِ كل جلب في `useEffect` بـ `AbortController` أو استخدم TanStack Query / SWR.",
          en: "Race conditions rarely reproduce on fast `localhost`, but break real users on mobile networks when older responses arrive late. Always pair `useEffect` fetches with `AbortController` or use TanStack Query / SWR.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كتابة `await` متسلسلة لبيانات مستقلة ومضاعفة زمن الانتظار",
          en: "Awaiting independent requests sequentially and doubling latency",
        },
        body: {
          ar: "كل `await` غير ضروري قبل إطلاق الطلب الثاني يبني شلالًا زمنيًا. اجمع الاستعلامات المستقلة داخل `Promise.all` أو افصلها في حدود `<Suspense>` متوازية.",
          en: "Every unnecessary `await` before starting the next request adds a full round trip. Group independent fetches with `Promise.all` or sibling `<Suspense>` boundaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل جلب متسلسل داخل Server Component إلى جلب متوازٍ",
          en: "Exercise 1: Refactor a sequential waterfall into parallel fetches",
        },
        prompt: {
          ar: "الدالة التالية تنتظر `getCourse(id)` (200ms) ثم `getInstructor(course.instructorId)` (250ms) ثم `getReviews(id)` (300ms). أي طلبين يمكن تشغيلهما بالتوازي من البداية؟ أعد كتابة الدالة لتقليل إجمالي زمن الانتظار.",
          en: "The function below awaits `getCourse(id)` (200ms), then `getInstructor(course.instructorId)` (250ms), then `getReviews(id)` (300ms). Which requests can run in parallel immediately? Refactor it to cut total latency.",
        },
        hint: {
          ar: "`getReviews(id)` لا يعتمد على نتيجة `getCourse(id)`؛ يمكنك تشغيلهما معًا عبر `Promise.all` ثم جلب `getInstructor` بعد معرفة `instructorId`.",
          en: "`getReviews(id)` only needs `id`, not `course`. Run `getCourse(id)` and `getReviews(id)` together in `Promise.all`, then fetch `getInstructor` once `course.instructorId` is known.",
        },
        solution: {
          language: "tsx",
          code: `export async function loadCourseBundle(id: string) {
  // Start both independent fetches immediately (max(200, 300) = 300ms)
  const [course, reviews] = await Promise.all([
    getCourse(id),
    getReviews(id),
  ]);

  if (!course) return null;

  // Genuine dependency: needs course.instructorId (250ms -> total ~550ms instead of 750ms)
  const instructor = await getInstructor(course.instructorId);
  return { course, reviews, instructor };
}`,
          explanation: {
            ar: "انخفض زمن الانتظار من `750ms` إلى نحو `550ms` لأن `getReviews` لم يعد ينتظر انتهاء `getCourse` بلا داعٍ.",
            en: "Total wait drops from `750ms` to roughly `550ms` because `getReviews` runs concurrently with `getCourse` instead of waiting unnecessarily.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يحافظ `layout.tsx` في App Router على الحالة المشتركة ويجلب البيانات من الخادم مباشرة مقارنة بـ SPA التقليدي.",
      "شغّل الاستعلامات المستقلة بالتوازي عبر `Promise.all` واستخدم `cache()` لإلغاء تكرار الطلبات ضمن التصيير الواحد.",
      "اختر إستراتيجية إعادة التحقق المناسبة: زمنية للمحتوى العام، أو عند الطلب عند التعديل، أو `no-store` للبيانات الخاصة.",
      "امنع حالات السباق في `useEffect` عبر `AbortController`، وفضّل مكتبات حالة الخادم (TanStack Query / SWR) للاستعلامات التفاعلية الغنية.",
    ],
    takeawaysEn: [
      "App Router `layout.tsx` preserves shared shell state while fetching data directly on the server.",
      "Run independent queries in parallel with `Promise.all` and deduplicate shared lookups with `cache()`.",
      "Match caching/revalidation to volatility: time-based for public pages, tag-based on mutations, `no-store` for private data.",
      "Guard raw `useEffect` fetches with `AbortController`, and prefer TanStack Query or SWR for rich client-side server-state.",
    ],
    glossary: [
      {
        term: "Request Deduplication",
        definition: {
          ar: "إلغاء تكرار استعلامات البيانات المتطابقة أثناء دورة تصيير خادم واحدة حتى يُنفَّذ الاتصال الفعلي مرة واحدة فقط.",
          en: "Coalescing identical data lookups during a single server render pass so the underlying query executes only once.",
        },
      },
      {
        term: "Race Condition",
        definition: {
          ar: "خلل يحدث عندما تعود استجابة طلب شبكي قديم بعد طلب أحدث فتكتب بيانات قديمة فوق الحالة الحالية للواجهة.",
          en: "A bug where an older, slower network response arrives after a newer one and overwrites fresh UI state with stale data.",
        },
      },
      {
        term: "Revalidation",
        definition: {
          ar: "عملية تحديث البيانات المخزّنة مؤقتًا (زمنيًا أو عند الطلب عبر وسم) لضمان عدم بقاء الواجهة قديمة.",
          en: "Refreshing cached data—either on a time schedule or on demand via tags—so users never stay stuck on stale results.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useEffect, useState } from "react";

// Parallel fetch + AbortController cleanup pattern
export function CourseDashboardPreview({ courseId }: { courseId: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "ready">("idle");
  const [summary, setSummary] = useState<{ title: string; count: number } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    // In production: replace with Server Component Promise.all or TanStack Query
    Promise.all([
      Promise.resolve({ title: \`React Track #\${courseId}\` }),
      Promise.resolve({ count: 12 }),
    ])
      .then(([course, stats]) => {
        if (controller.signal.aborted) return;
        setSummary({ title: course.title, count: stats.count });
        setStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("idle");
      });

    return () => controller.abort();
  }, [courseId]);

  if (status === "loading" || !summary) {
    return <p role="status">Loading course data...</p>;
  }

  return (
    <section>
      <h3>{summary.title}</h3>
      <p>{summary.count} lessons ready</p>
    </section>
  );
}`,
    quiz: [
      {
        questionAr:
          "لماذا نجمع `getCourse(id)` و`getReviews(id)` داخل `Promise.all` بدل كتابة `await` مرتين متتاليتين؟",
        questionEn:
          "Why combine `getCourse(id)` and `getReviews(id)` inside `Promise.all` instead of two sequential `await` lines?",
        optionsAr: [
          "لضمان عدم عودة أي خطأ من الخادم",
          "لتفعيل `useState` داخل Server Component",
          "لتشغيل الطلبين المستقلين بالتوازي واختصار الزمن إلى أطول طلب فقط",
          "لإلغاء الحاجة إلى تخزين البيانات مؤقتًا",
        ],
        optionsEn: [
          "To prevent the server from ever returning an error",
          "To enable `useState` inside a Server Component",
          "To run both independent requests concurrently and wait only for the slowest one",
          "To eliminate the need for any caching layer",
        ],
        answer: 2,
        explanationAr:
          "الانتظار المتتالي لطلبات مستقلة يجمع أزمنتها (شلال)؛ أما `Promise.all` فيطلقها معًا في التوقيت نفسه.",
        explanationEn:
          "Sequential awaits sum request durations into a waterfall, whereas `Promise.all` starts independent requests at the same time.",
      },
      {
        questionAr:
          "ما المشكلة الأساسية التي تحدث عند الجلب داخل `useEffect` دون `AbortController` أو علم `ignore` عند تغيّر نص البحث بسرعة؟",
        questionEn:
          "What classic bug occurs when fetching in `useEffect` without `AbortController` or an `ignore` flag as a search query changes rapidly?",
        optionsAr: [
          "تعطّل تحويل JSX في وقت البناء",
          "حالة سباق (Race Condition) حيث تتأخر الاستجابة القديمة وتكتب فوق النتائج الحديثة",
          "إلغاء التهريب التلقائي ضد XSS",
          "تضاعف عدد مفاتيح `key` في القوائم",
        ],
        optionsEn: [
          "JSX compilation fails at build time",
          "A race condition where a slower older response overwrites newer results",
          "React disables automatic XSS escaping",
          "List `key` values are duplicated automatically",
        ],
        answer: 1,
        explanationAr:
          "دون تنظيف يلغي الطلب السابق أو يتجاهله، قد تصل الاستجابة القديمة متأخرة فتستبدل حالة الواجهة الحديثة ببيانات قديمة.",
        explanationEn:
          "Without cleanup to abort or ignore stale requests, an older slower response can resolve last and overwrite fresh UI state.",
      },
      {
        questionAr:
          "ما دور `React.cache(fn)` عند استخدامها في طبقة جلب البيانات داخل Server Components؟",
        questionEn:
          "What does `React.cache(fn)` provide for data-fetching helpers in Server Components?",
        optionsAr: [
          "تخزين البيانات في `localStorage` داخل متصفح المستخدم",
          "تحويل الدالة إلى Server Action متاحة عبر HTTP",
          "مشاركة حالة تفاعلية بين عدة مستخدمين مختلفين في الوقت نفسه",
          "إلغاء تكرار الاستدعاءات المتطابقة (`fn(arg)`) ضمن دورة تصيير خادم واحدة",
        ],
        optionsEn: [
          "Persisting responses in the user's browser `localStorage`",
          "Exposing the function as a public HTTP Server Action",
          "Sharing mutable interactive state across different users simultaneously",
          "Deduplicating identical calls (`fn(arg)`) within the same server render pass",
        ],
        answer: 3,
        explanationAr:
          "يمنع `cache()` تنفيذ نفس الاستعلام عدة مرات عندما تستدعيه مكوّنات خادم مختلفة في الطلب الواحد.",
        explanationEn:
          "`cache()` memoizes identical calls for the duration of a single server render pass so multiple components share one lookup.",
      },
      {
        questionAr:
          "متى يكون استخدام مكتبة حالة خادم مثل **TanStack Query** أو **SWR** الخيار الأنسب؟",
        questionEn:
          "When is a server-state cache library like **TanStack Query** or **SWR** the best fit?",
        optionsAr: [
          "عند الحاجة إلى جلب تفاعلي متكرر على العميل مع cache وإلغاء تكرار وإعادة تحقق تلقائية",
          "لتخزين كلمات مرور المستخدمين على المتصفح",
          "لاستبدال `layout.tsx` في عرض ملفات HTML الثابتة",
          "لمنع تشغيل JavaScript تمامًا في المتصفح",
        ],
        optionsEn: [
          "When client components need frequent interactive queries with caching, deduping, and background revalidation",
          "To store user passwords safely in the browser",
          "To replace `layout.tsx` for purely static HTML pages",
          "To prevent JavaScript from running in the browser entirely",
        ],
        answer: 0,
        explanationAr:
          "توفر مكتبات مثل TanStack Query وSWR حلًا جاهزًا للتخزين المؤقت وإعادة التحقق ومنع حالات السباق في استعلامات العميل التفاعلية.",
        explanationEn:
          "TanStack Query and SWR handle caching, request deduplication, race-condition safety, and background revalidation automatically for client queries.",
      },
    ],
  },
];
