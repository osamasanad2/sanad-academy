import type { CourseLesson } from "@/data/course-types";

export const nextjsUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "nextjs-server-actions-forms",
    titleAr: "إجراءات الخادم `Server Actions` والنماذج والتعديل الآمن",
    titleEn: "Server Actions, forms, and mutations",
    summaryAr:
      "دراسة معمّقة لإجراءات الخادم (`Server Actions`) في Next.js 15/16 وReact 19 بوصفها آلية التعديل الآمن للبيانات (Mutations): استخدام التوجيه `\"use server\"`، وربط النماذج عبر `<form action={...}>` مع التحسين التدريجي، وإدارة الحالة المعلّقة ورسائل الأخطاء عبر `useActionState` و`useFormStatus`، وتحديث الذاكرة المخبّأة انتقائيًا بـ `revalidatePath` و`revalidateTag`، وتجنّب فخ استدعاء `redirect()` داخل `try/catch`، مع قاعدة ذهبية أمنية تعامل كل Server Action كنقطة نهاية `POST` عامة تتطلب المصادقة والتفويض والتحقق الصارم من المدخلات.",
    summaryEn:
      "An in-depth study of Server Actions in Next.js 15/16 and React 19 for secure data mutations: authoring `\"use server\"` modules, wiring progressive-enhancement `<form action={...}>` flows, managing pending and error states with `useActionState` and `useFormStatus`, selectively refreshing cached views via `revalidatePath` and `revalidateTag`, avoiding the `redirect()`-inside-`try/catch` trap, and enforcing the core security rule that every Server Action is a public HTTP `POST` endpoint requiring authentication, authorization, and strict server-side input validation.",
    duration: "115 دقيقة",
    source: "https://nextjs.org/docs/app/getting-started/updating-data",
    prerequisitesAr: [
      "فهم واضح للفارق بين مكوّنات الخادم (Server Components) ومكوّنات العميل (Client Components) وحدود التسلسل (Serialization Boundary) في App Router.",
      "إلمام بأساسيات نماذج HTML (`FormData`) وHTTP `POST` وTypeScript بالوضع الصارم (`strict`).",
      "معرفة مبادئ التخزين المؤقت وإعادة التحقق في Next.js (`fetch` cache ووسوم التخزين المؤقت).",
    ],
    prerequisitesEn: [
      "Clear understanding of Server Components, Client Components, and the React serialization boundary in the App Router.",
      "Familiarity with HTML forms (`FormData`), HTTP `POST` requests, and strict TypeScript.",
      "Foundational knowledge of Next.js caching and cache tags.",
    ],
    objectivesAr: [
      "تأليف إجراءات خادم (`Server Actions`) نظيفة ومكتوبة بـ TypeScript صارم باستخدام `\"use server\"` وربطها مباشرة بـ `<form action={...}>`.",
      "بناء نماذج تفاعلية متدرّجة التحسين باستخدام خطافات React 19 (`useActionState` و`useFormStatus`) لعرض الأخطاء الحقلية وحالة الإرسال دون تعطيل العمل الأساسي للنموذج.",
      "تنسيق دورة حياة التعديل وإعادة التحقق باستخدام `revalidatePath` و`revalidateTag` واستدعاء `redirect()` بشكل صحيح خارج كتل `try/catch`.",
      "تطبيق نموذج دفاعي يعامل كل Server Action كنقطة نهاية `POST` عامة، مع التحقق من الجلسة والصلاحيات (Authorization) وصحة المدخلات على الخادم قبل أي كتابة في قاعدة البيانات.",
    ],
    objectivesEn: [
      "Author strictly typed Server Actions using `\"use server\"` and wire them directly to `<form action={...}>` elements.",
      "Build progressively enhanced interactive forms with React 19 hooks (`useActionState` and `useFormStatus`) for field-level validation feedback and pending indicators.",
      "Orchestrate post-mutation cache invalidation with `revalidatePath` and `revalidateTag`, and invoke `redirect()` safely outside `try/catch` blocks.",
      "Apply a defensive security model that treats every Server Action as a public `POST` endpoint requiring session verification, authorization checks, and server-side schema validation.",
    ],
    explanationAr: [
      "تُقدّم **إجراءات الخادم (Server Actions)** في React 19 وNext.js 15/16 نموذجًا معماريًا موحّدًا لإجراء عمليات التعديل على الخادم (Mutations) مثل إنشاء سجل أو تحديث ملف شخصي أو حذف عنصر دون الحاجة إلى كتابة مسار `route.ts` تقليدي واستدعاء `fetch` يدويًا من المتصفح في كل مرة. عند وضع التوجيه `\"use server\"` في أعلى ملف مخصّص (مثل `actions.ts`) أو داخل دالة غير متزامنة في مكوّن خادم، يُحوّل المجمّع تلك الدالة إلى مرجع خادم مشفّر يُستدعى عبر طلب `POST` إلى المسار الحالي، بحيث تبقى شيفرة الوصول لقاعدة البيانات والأسرار محصورة بالكامل على الخادم ولا تدخل حزمة المتصفح أبدًا.",
      "تتجلى قوة Server Actions بشكل خاص عند ربطها مباشرة بخاصية `action` في عنصر `<form>` القياسي، لأن النموذج يدعم **التحسين التدريجي (Progressive Enhancement)**: حتى قبل اكتمال تمييه JavaScript (Hydration) في المتصفح، يرسل النموذج بيانات `FormData` عبر `POST` إلى الخادم ويُنفّذ الإجراء ويعيد رسم المسار. وعندما تصبح JavaScript جاهزة، يتكامل الإجراء بسلاسة مع خطافات React 19 مثل `useActionState` (لإرجاع حالة مهيكلة تشمل أخطاء التحقق ورسائل النجاح وحالة `isPending`) و`useFormStatus` (لتعطيل زر الإرسال ومنع التكرار أثناء التنفيذ).",
      "بعد نجاح عملية الكتابة في قاعدة البيانات، لا يكفي تعديل الصف في PostgreSQL فحسب، بل يجب مزامنة ذاكرة Next.js المخبّأة وواجهة المستخدم في جولة شبكة واحدة (Single Round-Trip). تتيح الدالتان `revalidatePath` و`revalidateTag` إبطال المسار أو الوسم المتأثر بدقة، مما يدفع Next.js إلى إعادة تصيير شجرة مكوّنات الخادم المحدّثة وإرجاع حمولتها في الاستجابة نفسها. وإذا أردت تحويل المستخدم إلى صفحة جديدة بعد الإنشاء، تستخدم `redirect()`، مع قاعدة تقنية حرجة: يعمل `redirect()` داخليًا عبر رمي خطأ تحكم خاص (`NEXT_REDIRECT`) يلتقطه إطار العمل؛ لذلك فإن استدعاءه داخل `try/catch` سيؤدي إلى ابتلاع التحويل ومعاملته كخطأ غير متوقع.",
      "من المنظور الأمني، يقع كثير من المطورين في وهم أن Server Actions «دوال داخلية خاصة» لا يصل إليها إلا تطبيق الواجهة. الحقيقة التقنية مختلفة تمامًا: كل دالة مُصدَّرة في ملف `\"use server\"` تتحول إلى **نقطة نهاية HTTP `POST` عامة** يمكن لأي مهاجم استدعاؤها مباشرة باستخدام `curl` وبحمولات مزوّرة أو حقول مخفية مُعدّلة. ورغم أن Next.js يوفر حماية أساسية ضد CSRF عبر التحقق من ترويستي `Origin` و`Host` ويُشفّر معرفات الإجراءات، إلا أن هذا لا يغني إطلاقًا عن التحقق الصريح من هوية المستخدم، وتفويض الملكية (Ownership/RBAC)، والتحقق الصارم من بنية المدخلات داخل كل Server Action.",
    ],
    explanationEn: [
      "**Server Actions** in React 19 and Next.js 15/16 establish a unified architecture for executing server-side mutations—creating records, updating profiles, or toggling enrollment—without hand-writing boilerplate `route.ts` endpoints and manual client `fetch` wrappers for every form. Marking a module with `\"use server\"` at the top (or an inline `async` function inside a Server Component) instructs the compiler to keep the implementation strictly on the server while exposing an opaque action reference invoked over an HTTP `POST` request.",
      "Wiring a Server Action directly to `<form action={...}>` unlocks native **Progressive Enhancement**: even before client JavaScript hydrates, submitting the form dispatches a standard `POST` payload containing `FormData`, executes the mutation on the server, and renders the updated page. Once hydrated, React 19 hooks layer rich interactivity cleanly on top: `useActionState` tracks structured return values (field errors, status messages, and `isPending`), while `useFormStatus` lets nested submit buttons read pending status automatically to prevent duplicate submissions.",
      "Mutating PostgreSQL alone leaves cached server renders stale unless Next.js is told what changed. Calling `revalidatePath` or `revalidateTag` immediately invalidates the affected route or cache tag so Next.js re-renders the updated Server Component payload and streams it back in the **same network round-trip**. When a mutation should navigate away afterward, `redirect()` triggers a server redirect by intentionally throwing a framework control-flow error (`NEXT_REDIRECT`); calling `redirect()` inside a `try/catch` block swallows that signal unless you rethrow or invoke `redirect()` strictly after the `try/catch` completes.",
      "From a security engineering standpoint, never mistake a Server Action for a private internal function. Every exported function in a `\"use server\"` module compiles into a **publicly reachable HTTP `POST` endpoint** that anyone can invoke directly with forged `FormData` or tampered arguments. While Next.js provides built-in `Origin`/`Host` checks for CSRF mitigation and unguessable action IDs, every Server Action must still authenticate the caller, verify resource-level authorization, and validate every input field on the server before touching persistent state.",
    ],
    sections: [
      {
        title: {
          ar: "تأليف إجراءات الخادم `\"use server\"` والتحقق المهيكَل من `FormData`",
          en: "Authoring `\"use server\"` actions and structured `FormData` validation",
        },
        paragraphs: {
          ar: [
            "النمط الموصى به في التطبيقات الإنتاجية هو عزل إجراءات الخادم داخل ملفات مخصّصة تحمل التوجيه `\"use server\"` في السطر الأول (مثل `app/courses/actions.ts`). هذا الفصل يجعل مراجعة السطح الأمني سهلة، لأن كل دالة `export async function` في ذلك الملف تُعدّ نقطة دخول خارجية تستدعى عبر الشبكة.",
            "لا تعتمد أبدًا على التحويل القسري بالنوع مثل `formData.get(\"title\") as string` لأن القيمة قد تكون `null` أو `File` أو نصًا فارغًا أو ضخمًا جدًا. بدلًا من ذلك، افحص القيم عند التشغيل (Runtime Validation) وأرجع نوع حالة موحّد ومميّز (Discriminated Union) يصف النجاح أو أخطاء كل حقل بوضوح، مما يتكامل مباشرة مع TypeScript الصارم و`useActionState`.",
          ],
          en: [
            "In production codebases, colocate Server Actions in dedicated modules beginning with the `\"use server\"` directive (such as `app/courses/actions.ts`). Concentrating exported mutations in dedicated action files makes security auditing straightforward because every exported `async` function represents a network-callable entry point.",
            "Never cast `formData.get(\"title\") as string` blindly: `FormDataEntryValue | null` can be `null`, a `File`, whitespace, or an oversized payload. Validate every field at runtime and return a typed discriminated state object containing structured field errors so both strict TypeScript and `useActionState` handle failure states predictably.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";

export type CreateNoteState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"title" | "body", string>>;
};

function readTrimmedString(formData: FormData, key: string): string {
  const raw = formData.get(key);
  return typeof raw === "string" ? raw.trim() : "";
}

export async function createLessonNoteAction(
  _prevState: CreateNoteState,
  formData: FormData,
): Promise<CreateNoteState> {
  // 1. Authenticate and authorize on the server before reading business logic
  const session = await verifySession();
  if (!session) {
    return { status: "error", message: "Authentication required." };
  }

  // 2. Validate untrusted FormData on the server
  const lessonSlug = readTrimmedString(formData, "lessonSlug");
  const title = readTrimmedString(formData, "title");
  const body = readTrimmedString(formData, "body");

  const fieldErrors: CreateNoteState["fieldErrors"] = {};
  if (title.length < 3 || title.length > 120) {
    fieldErrors.title = "Title must be between 3 and 120 characters.";
  }
  if (body.length < 10 || body.length > 2000) {
    fieldErrors.body = "Note body must be between 10 and 2000 characters.";
  }
  if (!/^[a-z0-9-]+$/.test(lessonSlug)) {
    return { status: "error", message: "Invalid lesson identifier." };
  }
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors };
  }

  // 3. Persist using session.userId (NEVER a client-supplied userId)
  let createdNoteId: string;
  try {
    const note = await db.lessonNote.create({
      data: {
        authorId: session.userId,
        lessonSlug,
        title,
        body,
      },
      select: { id: true },
    });
    createdNoteId = note.id;
  } catch {
    return { status: "error", message: "Unable to save note right now." };
  }

  // 4. Revalidate cache and call redirect() OUTSIDE try/catch
  revalidateTag(\`notes:\${session.userId}:\${lessonSlug}\`);
  redirect(\`/lessons/\${lessonSlug}/notes/\${createdNoteId}\`);
}`,
          explanation: {
            ar: "يتبع الإجراء تسلسلًا دفاعيًا صارمًا: التحقق من الجلسة أولًا، ثم فحص المدخلات عند التشغيل، ثم الكتابة بمعرّف المستخدم المشتق من الجلسة فقط، وأخيرًا إبطال الوسم واستدعاء `redirect()` خارج `try/catch`.",
            en: "The action follows a strict defensive pipeline: authenticate first, validate runtime input types and bounds, write using `session.userId` exclusively, then revalidate and invoke `redirect()` outside `try/catch`.",
          },
          expectedOutput:
            "On invalid fields, returns `{ status: \"error\", fieldErrors: { ... } }` without touching the database; on success, invalidates `notes:<userId>:<lessonSlug>` and redirects to the created note URL.",
        },
      },
      {
        title: {
          ar: "إدارة حالة النموذج في React 19 عبر `useActionState` و`useFormStatus`",
          en: "Managing form state in React 19 with `useActionState` and `useFormStatus`",
        },
        paragraphs: {
          ar: [
            "يستبدل React 19 الخطاف الأقدم `useFormState` بالخطاف القياسي **`useActionState(action, initialState)`** الذي يُرجع ثلاثية `[state, formAction, isPending]`. تُمرَّر `formAction` مباشرة إلى `<form action={formAction}>`، بينما يعكس `state` آخر نتيجة أرجعها الخادم (مثل أخطاء التحقق لكل حقل) مع دعم إمكانية الوصول عبر `aria-invalid` و`aria-describedby` ومنطقة `role=\"alert\"`.",
            "أما الخطاف **`useFormStatus()`** (المستورد من `react-dom`) فيُستخدم داخل مكوّن ابن مباشر أو متداخل داخل `<form>`—مثل زر `SubmitButton`—لقراءة `pending` تلقائيًا دون تمرير خاصية `isPending` عبر مستويات متعددة. تذكّر قاعدة React الحاسمة: لا يقرأ `useFormStatus()` حالة `<form>` المُصيَّر داخل نفس المكوّن، بل يقرأ حالة أقرب `<form>` أب فوقه في الشجرة.",
          ],
          en: [
            "React 19 standardizes **`useActionState(action, initialState)`** (superseding the older `useFormState`), returning `[state, formAction, isPending]`. Passing `formAction` to `<form action={formAction}>` wires the server return payload directly into component state so field errors can drive accessible `aria-invalid`, `aria-describedby`, and `role=\"alert\"` announcements.",
            "**`useFormStatus()`** (from `react-dom`) lets reusable child controls inside a `<form>`—such as a dedicated `SubmitButton`—observe `pending` without prop drilling. A critical React rule applies: `useFormStatus()` inspects the status of a *parent* `<form>`, never a `<form>` rendered within the same component.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  createLessonNoteAction,
  type CreateNoteState,
} from "./actions";

const INITIAL_STATE: CreateNoteState = { status: "idle" };

function SubmitNoteButton() {
  // Reads status of the nearest ancestor <form>
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
    >
      {pending ? "Saving note..." : "Save note"}
    </button>
  );
}

export function LessonNoteForm({ lessonSlug }: { lessonSlug: string }) {
  const [state, formAction, isPending] = useActionState(
    createLessonNoteAction,
    INITIAL_STATE,
  );

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <input type="hidden" name="lessonSlug" value={lessonSlug} />

      <div>
        <label htmlFor="note-title" className="block text-sm font-medium">
          Title
        </label>
        <input
          id="note-title"
          name="title"
          type="text"
          required
          aria-invalid={Boolean(state.fieldErrors?.title)}
          aria-describedby={state.fieldErrors?.title ? "title-error" : undefined}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
        {state.fieldErrors?.title ? (
          <p id="title-error" role="alert" className="mt-1 text-xs text-red-600">
            {state.fieldErrors.title}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="note-body" className="block text-sm font-medium">
          Notes
        </label>
        <textarea
          id="note-body"
          name="body"
          rows={4}
          required
          aria-invalid={Boolean(state.fieldErrors?.body)}
          aria-describedby={state.fieldErrors?.body ? "body-error" : undefined}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
        {state.fieldErrors?.body ? (
          <p id="body-error" role="alert" className="mt-1 text-xs text-red-600">
            {state.fieldErrors.body}
          </p>
        ) : null}
      </div>

      {state.message ? (
        <p role="alert" className="text-sm font-medium text-red-700">
          {state.message}
        </p>
      ) : null}

      <div className="flex items-center gap-3">
        <SubmitNoteButton />
        {isPending ? (
          <span className="text-xs text-slate-500" aria-live="polite">
            Syncing with server...
          </span>
        ) : null}
      </div>
    </form>
  );
}`,
          explanation: {
            ar: "يربط `LessonNoteForm` الإجراء بـ `useActionState` لعرض أخطاء الحقول بطريقة ميسّرة (`aria-invalid` و`role=\"alert\"`)، بينما يقرأ `SubmitNoteButton` حالة الإرسال من الأب `<form>` عبر `useFormStatus`.",
            en: "`LessonNoteForm` binds the Server Action via `useActionState` to surface accessible validation messages, while the nested `SubmitNoteButton` reads pending state from its parent `<form>` using `useFormStatus`.",
          },
          expectedOutput:
            "Submitting disables the button with \"Saving note...\", displays accessible inline errors if validation fails, and navigates to the new note page when the server redirects.",
        },
        table: {
          title: {
            ar: "مقارنة أدوات التعديل وإعادة التحقق في Server Actions",
            en: "Comparison of Server Action state and cache revalidation primitives",
          },
          headers: {
            ar: ["الأداة / الواجهة", "مكان التنفيذ", "الدور الأساسي"],
            en: ["API / Primitive", "Execution context", "Primary responsibility"],
          },
          rows: [
            {
              cellsAr: [
                "`\"use server\"`",
                "الخادم فقط",
                "تحويل الدوال المصدّرة إلى Server Actions تُنفَّذ حصريًا على الخادم عبر HTTP `POST`",
              ],
              cellsEn: [
                "`\"use server\"`",
                "Server only",
                "Marks exported async functions as server-only mutations callable over HTTP `POST`",
              ],
            },
            {
              cellsAr: [
                "`useActionState`",
                "مكوّن عميل (`\"use client\"`)",
                "ربط Server Action بحالة النموذج وإرجاع `[state, formAction, isPending]`",
              ],
              cellsEn: [
                "`useActionState`",
                "Client Component",
                "Connects a Server Action to form UI state, returning `[state, formAction, isPending]`",
              ],
            },
            {
              cellsAr: [
                "`useFormStatus`",
                "مكوّن عميل ابن لـ `<form>`",
                "قراءة حالة `pending` لأقرب نموذج `<form>` أب لتعطيل أزرار الإرسال ومنع التكرار",
              ],
              cellsEn: [
                "`useFormStatus`",
                "Client child of `<form>`",
                "Reads `pending` status from the nearest ancestor `<form>` to disable submit controls",
              ],
            },
            {
              cellsAr: [
                "`revalidatePath(path)`",
                "الخادم (داخل Action / Route Handler)",
                "إبطال التخزين المؤقت لمسار أو تخطيط محدد وإعادة تصييره في نفس الاستجابة",
              ],
              cellsEn: [
                "`revalidatePath(path)`",
                "Server (Action / Route Handler)",
                "Invalidates cached renders for a specific route or layout segment in the same round-trip",
              ],
            },
            {
              cellsAr: [
                "`revalidateTag(tag)`",
                "الخادم (داخل Action / Route Handler)",
                "إبطال انتقائي دقيق لجميع استعلامات البيانات الموسومة بوسم معين عبر عدة مسارات",
              ],
              cellsEn: [
                "`revalidateTag(tag)`",
                "Server (Action / Route Handler)",
                "Surgically invalidates all cached data entries sharing a tag across multiple routes",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعادة التحقق الانتقائية (`revalidatePath`/`revalidateTag`) وفخ `redirect()` داخل `try/catch`",
          en: "Selective revalidation (`revalidatePath`/`revalidateTag`) and the `redirect()`-in-`try/catch` trap",
        },
        paragraphs: {
          ar: [
            "اختيار أداة إعادة التحقق يوازن بين البساطة والدقة: `revalidatePath(\"/courses/nextjs\")` يبطل مسارًا بعينه (أو التخطيط بالكامل عند تمرير `\"layout\"` كمعامل ثانٍ)، وهو مثالي عندما يظهر التغيير في صفحة واحدة معروفة. أما `revalidateTag(\"course:nextjs\")` فيتألق عندما تُعرض البيانات نفسها في عدة مسارات (مثل الكتالوج ولوحة الطالب وبطاقة الملخص)، إذ يحدّث كل المواضع الموسومة بدقة دون مسح ذاكرة مسارات غير مرتبطة.",
            "أما الدالة `redirect(url)` فتعمل بآلية خاصة في Next.js: فهي لا تُرجع قيمة، بل **ترمي كائن خطأ داخلي** يحمل العلامة `NEXT_REDIRECT` كي يُوقف تنفيذ الدالة فورًا ويُصدر استجابة تحويل HTTP/RSC. إذا وضعت `redirect()` داخل كتلة `try { ... } catch (err) { return { status: \"error\" }; }` فستلتقط كتلة `catch` هذا الخطأ الداخلي وتبتلع التحويل وتعرض للمستخدم رسالة خطأ زائفة رغم نجاح الحفظ! الحل الأنظف هو حصر `try/catch` حول عملية قاعدة البيانات فقط واستدعاء `redirect()` بعدها، أو استخدام `isRedirectError(err)` لإعادة رمي أخطاء التوجيه.",
          ],
          en: [
            "Choosing between `revalidatePath` and `revalidateTag` balances simplicity against precision: `revalidatePath(\"/courses/nextjs\")` purges a single route (or an entire layout branch when given `\"layout\"`), ideal for page-scoped updates. `revalidateTag(\"course:nextjs\")` excels when the same entity renders across multiple pages (catalog, dashboard, and sidebar summaries), refreshing every tagged consumer without evicting unrelated routes.",
            "Critically, `redirect(url)` never returns—it **throws an internal framework error** tagged with `NEXT_REDIRECT` to abort execution and instruct Next.js to navigate. Placing `redirect()` inside a broad `try { ... } catch { return { error: ... }; }` swallows that control-flow signal and shows a bogus error message even though the write succeeded. Keep `try/catch` tightly scoped around I/O and invoke `redirect()` strictly afterward.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";

export async function archiveCourseNoteAction(noteId: string): Promise<{
  ok: boolean;
  error?: string;
}> {
  const session = await verifySession();
  if (!session) {
    return { ok: false, error: "Unauthorized" };
  }

  let lessonSlug: string | null = null;

  try {
    // Authorization enforced inside the WHERE clause (ownership check)
    const deleted = await db.lessonNote.deleteMany({
      where: {
        id: noteId,
        authorId: session.userId,
      },
    });

    if (deleted.count === 0) {
      return { ok: false, error: "Note not found or forbidden." };
    }

    lessonSlug = "nextjs-server-actions-forms";
  } catch {
    return { ok: false, error: "Database error while archiving note." };
  }

  // Revalidate both targeted tag and list route
  revalidateTag(\`notes:\${session.userId}:\${lessonSlug}\`);
  revalidatePath(\`/lessons/\${lessonSlug}/notes\`);

  // Safe: invoked OUTSIDE try/catch so NEXT_REDIRECT propagates to Next.js
  redirect(\`/lessons/\${lessonSlug}/notes\`);
}`,
          explanation: {
            ar: "يُنفَّذ الحذف مع شرط الملكية `authorId: session.userId` داخل `try/catch`، بينما يُنفَّذ `revalidateTag` و`revalidatePath` و`redirect()` بعد انتهاء `try/catch` لضمان عدم ابتلاع خطأ التحويل.",
            en: "The ownership-scoped delete runs inside `try/catch`, while `revalidateTag`, `revalidatePath`, and `redirect()` execute strictly afterward so `NEXT_REDIRECT` propagates cleanly.",
          },
          expectedOutput:
            "Deletes only if the note belongs to the signed-in user, refreshes both tagged queries and the notes listing page, and cleanly redirects without triggering the catch block.",
        },
      },
      {
        title: {
          ar: "الأمن في Server Actions: عامل كل إجراء كنقطة نهاية `POST` عامة",
          en: "Server Action security: treat every action as a public `POST` endpoint",
        },
        paragraphs: {
          ar: [
            "أخطر ثغرة أمنية في تطبيقات App Router هي الثقة بواجهة المستخدم لإخفاء زر «حذف» أو «ترقية مستخدم» دون تكرار فحص الصلاحية داخل Server Action نفسه. بمجرد تصدير دالة داخل ملف `\"use server\"`، تصبح قابلة للاستدعاء مباشرة عبر HTTP `POST` إذا عرف المهاجم معرّف الإجراء (الذي يظهر في حزمة العميل المرسلة للمتصفح). كما أن أي قيمة ممرّرة كمعامل أو كحقل `<input type=\"hidden\">`—مثل `role` أو `price` أو `ownerId`—تُعدّ مدخلًا غير موثوق يمكن تزويره بسهولة.",
            "لإغلاق هذه الثغرات، التزم بقاعدة الأربع خطوات في كل Server Action: (1) استدعاء `verifySession()` لقراءة الهوية من جلسة خادم موقّعة أو مشفّرة، (2) التحقق من التفويض (هل يحق لهذا المستخدم تعديل هذا المورد تحديدًا؟)، (3) التحقق من صحة ونطاق جميع المدخلات على الخادم، (4) استخدام معرفات الكيان من الجلسة والقاعدة لا من النموذج، وتمرير أخطاء عامة للمستخدم دون تسريب تفاصيل SQL أو تتبع المكدس (Stack Trace).",
          ],
          en: [
            "The most dangerous vulnerability in App Router apps is relying on the UI to hide an \"Admin Delete\" button while omitting authorization inside the Server Action itself. Every exported function in a `\"use server\"` file is network-accessible via HTTP `POST` using its action ID from the client bundle. Likewise, bound arguments and `<input type=\"hidden\">` values—such as `userId`, `role`, or `priceCents`—are completely attacker-controlled.",
            "Eliminate this class of flaws with a four-step checklist in every Server Action: (1) call `verifySession()` to derive identity from a server-verified session, (2) enforce resource-level authorization (RBAC and ownership), (3) validate all inputs strictly on the server, and (4) return safe, generic error messages without leaking raw database errors or stack traces.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `"use server";

import { revalidatePath } from "next/cache";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";

const ALLOWED_ROLES = new Set(["student", "instructor"] as const);
type AssignableRole = "student" | "instructor";

// Defense-in-depth admin Server Action: never trusts hidden fields or client UI checks
export async function updateMemberRoleAction(
  targetUserId: string,
  requestedRole: string,
): Promise<{ ok: boolean; error?: string }> {
  const session = await verifySession();
  if (!session || session.role !== "admin") {
    return { ok: false, error: "Forbidden: administrator privileges required." };
  }

  if (!/^[a-zA-Z0-9_-]{8,64}$/.test(targetUserId)) {
    return { ok: false, error: "Invalid target user ID." };
  }

  if (!ALLOWED_ROLES.has(requestedRole as AssignableRole)) {
    return { ok: false, error: "Unsupported role value." };
  }

  // Prevent an admin from accidentally locking themselves out
  if (targetUserId === session.userId) {
    return { ok: false, error: "Cannot change your own administrative role." };
  }

  await db.user.update({
    where: { id: targetUserId },
    data: { role: requestedRole as AssignableRole },
  });

  revalidatePath("/admin/members");
  return { ok: true };
}`,
          explanation: {
            ar: "يتحقق الإجراء صراحةً من الجلسة ودور `admin` وصحة صيغة المعرّف وقائمة الأدوار المسموح بها قبل لمس قاعدة البيانات.",
            en: "The action explicitly verifies the server session, `admin` role, ID format, and role allowlist before executing the database update.",
          },
          expectedOutput:
            "Rejects unauthenticated or non-admin POST calls with `Forbidden`, rejects arbitrary role strings, and updates only valid allowlisted roles.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: كل Server Action هو نقطة نهاية `POST` عامة",
            en: "Security rule: every Server Action is a public `POST` endpoint",
          },
          body: {
            ar: "لا تفترض أبدًا أن إخفاء النموذج في الواجهة أو حماية الصفحة عبر Middleware يحمي Server Action. افحص دائمًا المصادقة (`verifySession`) والتفويض على مستوى المورد (Ownership/RBAC) وتحقق من جميع المعاملات و`FormData` على الخادم داخل الإجراء نفسه، وتجنّب إغلاق أسرار حساسة داخل دالة `\"use server\"` مضمّنة (inline closure) تُمرَّر كمرجع مشفّر قديم عبر الشبكة.",
            en: "Never assume that hiding a button in the UI or gating a page in Middleware protects a Server Action. Always enforce authentication (`verifySession`), resource-level authorization (ownership/RBAC), and strict server-side input validation inside the action itself—and avoid capturing sensitive secrets inside inline `\"use server\"` closures.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استدعاء `redirect()` أو `notFound()` داخل كتلة `try/catch`",
          en: "Calling `redirect()` or `notFound()` inside a `try/catch` block",
        },
        body: {
          ar: "تعتمد `redirect()` و`notFound()` في Next.js على رمي أخطاء تحكم داخلية لإيقاف المسار وتوجيه الاستجابة. وضعها داخل `try/catch` عامة يؤدي إلى ابتلاع التحويل وإظهار رسالة خطأ للمستخدم رغم نجاح التعديل. استدعِ `redirect()` دائمًا بعد انتهاء `try/catch`.",
          en: "Next.js implements `redirect()` and `notFound()` by throwing internal control-flow errors. Invoking them inside a broad `try/catch` catches and suppresses the redirect, showing a failure state even after a successful write. Always call `redirect()` outside `try/catch`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استدعاء `useFormStatus()` في نفس المكوّن الذي يُصيّر `<form>`",
          en: "Calling `useFormStatus()` in the same component that renders `<form>`",
        },
        body: {
          ar: "يبحث `useFormStatus()` عن حالة أقرب عنصر `<form>` **أب** في شجرة React؛ فإذا استدعيته داخل المكوّن الذي يحتوي على `<form>` نفسه فستبقى `pending` دائمًا `false`. استخرج زر الإرسال إلى مكوّن ابن مستقل مثل `SubmitButton` أو استخدم القيمة الثالثة `isPending` من `useActionState`.",
          en: "`useFormStatus()` reads pending state only from an **ancestor** `<form>`. Calling it in the same component that renders `<form>` always returns `pending: false`. Extract the button into a child component (e.g., `SubmitButton`) or use the `isPending` boolean returned by `useActionState`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إجراء خادم لتحديث عنوان الملف الشخصي مع التحقق وإعادة التحقق",
          en: "Exercise 1: Build a validated profile-update Server Action with revalidation",
        },
        prompt: {
          ar: "اكتب ملف `app/settings/actions.ts` يحتوي على إجراء خادم `updateDisplayNameAction` يعمل مع `useActionState` للتحقق من جلسة المستخدم وفحص طول الاسم (من 2 إلى 60 حرفًا) وتحديث سجل المستخدم الحالي فقط ثم إبطال المسار `/settings`.",
          en: "Write `app/settings/actions.ts` exporting `updateDisplayNameAction` compatible with `useActionState` that verifies the user session, validates `displayName` length (2–60 chars), updates only the signed-in user's record, and revalidates `/settings`.",
        },
        requirements: {
          ar: [
            "ابدأ الملف بالتوجيه `\"use server\"` وعرّف نوع الحالة `ProfileActionState`.",
            "استمد `userId` حصريًا من `verifySession()` وليس من `FormData`.",
            "أرجع أخطاء حقلية مهيكلة إذا كان `displayName` غير نصي أو خارج النطاق `2..60`.",
            "استدعِ `revalidatePath(\"/settings\")` بعد نجاح التحديث.",
          ],
          en: [
            "Start the file with `\"use server\"` and define a strict `ProfileActionState` type.",
            "Derive `userId` strictly from `verifySession()`, never from `FormData`.",
            "Return structured `fieldErrors` when `displayName` is missing or outside 2–60 characters.",
            "Invoke `revalidatePath(\"/settings\")` after the update succeeds.",
          ],
        },
        hint: {
          ar: "استقبل المعامل الأول `_prevState: ProfileActionState` والثاني `formData: FormData` ليتوافق توقيع الدالة مع `useActionState`.",
          en: "Accept `_prevState: ProfileActionState` as the first parameter and `formData: FormData` as the second so the signature matches `useActionState`.",
        },
        solution: {
          language: "typescript",
          code: `"use server";

import { revalidatePath } from "next/cache";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";

export type ProfileActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: {
    displayName?: string;
  };
};

export async function updateDisplayNameAction(
  _prevState: ProfileActionState,
  formData: FormData,
): Promise<ProfileActionState> {
  const session = await verifySession();
  if (!session) {
    return { status: "error", message: "Please sign in to update your profile." };
  }

  const rawName = formData.get("displayName");
  const displayName = typeof rawName === "string" ? rawName.trim() : "";

  if (displayName.length < 2 || displayName.length > 60) {
    return {
      status: "error",
      fieldErrors: {
        displayName: "Display name must be between 2 and 60 characters.",
      },
    };
  }

  try {
    await db.user.update({
      where: { id: session.userId },
      data: { displayName },
    });
  } catch {
    return { status: "error", message: "Could not save profile changes." };
  }

  revalidatePath("/settings");
  return { status: "success", message: "Profile updated." };
}`,
          explanation: {
            ar: "يضمن الإجراء ربط التحديث بـ `session.userId` حصريًا، والتحقق من نوع القيمة وطولها قبل الوصول لقاعدة البيانات، وإبطال المسار `/settings` فور النجاح.",
            en: "The action scopes the update strictly to `session.userId`, validates runtime type and length before hitting the database, and revalidates `/settings` upon success.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نموذج عميل متاح للجميع (Accessible) يستخدم `useActionState` و`useFormStatus`",
          en: "Exercise 2: Accessible Client Form powered by `useActionState` and `useFormStatus`",
        },
        prompt: {
          ar: "أنشئ مكوّن عميل `ProfileNameForm` يربط `updateDisplayNameAction` عبر `useActionState`، مع مكوّن زر ابن مستقل `SaveProfileButton` يستخدم `useFormStatus` لتعطيل الزر أثناء الإرسال وإعلان الأخطاء أو النجاح لقارئات الشاشة.",
          en: "Create a `ProfileNameForm` Client Component wiring `updateDisplayNameAction` via `useActionState`, paired with a child `SaveProfileButton` using `useFormStatus` to disable submission while pending and announce status to screen readers.",
        },
        requirements: {
          ar: [
            "استخرج `SaveProfileButton` كمكوّن ابن داخل `<form>` حتى يعمل `useFormStatus` بشكل صحيح.",
            "اربط رسالة خطأ الحقل عبر `aria-invalid` و`aria-describedby`.",
            "اعرض حالة النجاح أو الخطأ العام داخل عنصر `aria-live=\"polite\"` أو `role=\"alert\"`.",
          ],
          en: [
            "Extract `SaveProfileButton` as a child component inside `<form>` so `useFormStatus` detects pending state.",
            "Associate field errors using `aria-invalid` and `aria-describedby`.",
            "Announce success or top-level error messages with `aria-live=\"polite\"` or `role=\"alert\"`.",
          ],
        },
        hint: {
          ar: "مرّر `defaultValue={currentName}` إلى حقل الإدخال غير المضبوط (Uncontrolled input) حتى يعمل النموذج بسلاسة مع التحسين التدريجي.",
          en: "Use `defaultValue={currentName}` on an uncontrolled `<input>` so the form degrades gracefully with progressive enhancement.",
        },
        solution: {
          language: "tsx",
          code: `"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import {
  updateDisplayNameAction,
  type ProfileActionState,
} from "./actions";

const INITIAL_STATE: ProfileActionState = { status: "idle" };

function SaveProfileButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
    >
      {pending ? "Saving..." : "Save changes"}
    </button>
  );
}

export function ProfileNameForm({ currentName }: { currentName: string }) {
  const [state, formAction] = useActionState(
    updateDisplayNameAction,
    INITIAL_STATE,
  );
  const nameError = state.fieldErrors?.displayName;

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="display-name" className="block text-sm font-medium">
          Display name
        </label>
        <input
          id="display-name"
          name="displayName"
          type="text"
          defaultValue={currentName}
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? "display-name-error" : undefined}
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2"
        />
        {nameError ? (
          <p id="display-name-error" role="alert" className="mt-1 text-xs text-red-600">
            {nameError}
          </p>
        ) : null}
      </div>

      {state.message ? (
        <p
          role={state.status === "error" ? "alert" : "status"}
          aria-live="polite"
          className={
            state.status === "success"
              ? "text-sm text-emerald-700"
              : "text-sm text-red-700"
          }
        >
          {state.message}
        </p>
      ) : null}

      <SaveProfileButton />
    </form>
  );
}`,
          explanation: {
            ar: "يحافظ النموذج على التوافق مع الإرسال القياسي ويدعم قارئات الشاشة ويمنع النقر المزدوج عبر `useFormStatus` في المكوّن الابن.",
            en: "The form preserves native submission semantics, announces validation and completion states accessibly, and prevents double submits via `useFormStatus` in the child button.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل دالة مُصدّرة في ملف `\"use server\"` تُنفَّذ على الخادم فقط وتُعدّ نقطة نهاية `POST` عامة يجب حمايتها بالمصادقة والتفويض والتحقق من المدخلات.",
      "ربط Server Action بـ `<form action={...}>` يوفر تحسينًا تدريجيًا أصليًا، ويتكامل مع `useActionState` و`useFormStatus` في React 19.",
      "يجب وضع المكوّن الذي يستدعي `useFormStatus()` كابن داخل `<form>` وإلا فستبقى `pending` دائمًا `false`.",
      "استخدم `revalidatePath` أو `revalidateTag` بعد التعديل لتحديث الذاكرة المخبّأة في نفس جولة الشبكة.",
      "استدعِ `redirect()` دائمًا خارج `try/catch` لأنه يعمل عبر رمي خطأ تحكم داخلي (`NEXT_REDIRECT`).",
    ],
    takeawaysEn: [
      "Every exported function in a `\"use server\"` module runs solely on the server and acts as a public `POST` endpoint requiring auth, authorization, and validation.",
      "Binding a Server Action to `<form action={...}>` delivers native progressive enhancement and integrates seamlessly with React 19 `useActionState` and `useFormStatus`.",
      "`useFormStatus()` must be called inside a child component rendered beneath `<form>`; otherwise `pending` stays `false`.",
      "Call `revalidatePath` or `revalidateTag` after mutations to refresh cached views within the same network round-trip.",
      "Always call `redirect()` outside `try/catch` blocks because it relies on throwing an internal `NEXT_REDIRECT` control error.",
    ],
    glossary: [
      {
        term: "Server Action (`\"use server\"`)",
        definition: {
          ar: "دالة غير متزامنة تُنفّذ على الخادم فقط وتُستدعى من النماذج أو مكوّنات العميل عبر طلب `POST` يديره Next.js وReact 19.",
          en: "An async function that executes exclusively on the server and is invoked from forms or Client Components over a Next.js/React-managed HTTP `POST` request.",
        },
      },
      {
        term: "`useActionState`",
        definition: {
          ar: "خطاف في React 19 يربط إجراء خادم بحالة واجهة مستخدم ويُرجع `[state, formAction, isPending]` لتتبع الأخطاء وحالة التنفيذ.",
          en: "A React 19 hook that binds a form action to component state, returning `[state, formAction, isPending]` for validation feedback and pending UI.",
        },
      },
      {
        term: "`useFormStatus`",
        definition: {
          ar: "خطاف في `react-dom` يقرأ حالة الإرسال (`pending`) لأقرب نموذج `<form>` أب في شجرة المكوّنات.",
          en: "A `react-dom` hook that reads the submission status (`pending`) of the nearest ancestor `<form>` element.",
        },
      },
      {
        term: "Cache Revalidation (`revalidatePath` / `revalidateTag`)",
        definition: {
          ar: "إبطال مخرجات التخزين المؤقت لمسار أو وسم بيانات محدد بعد التعديل حتى تتزامن واجهة المستخدم مع الحالة الجديدة.",
          en: "Invalidating cached route outputs or tagged data fetches after a mutation so subsequent renders reflect fresh state.",
        },
      },
      {
        term: "Progressive Enhancement",
        definition: {
          ar: "تصميم النماذج بحيث تعمل وظيفيتها الأساسية عبر HTML وHTTP حتى قبل تحميل أو تمييه شيفرة JavaScript في المتصفح.",
          en: "Designing forms so core submission works via standard HTML and HTTP even before client-side JavaScript loads or hydrates.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// End-to-end Server Action pattern (Next.js 15/16 + React 19)
// File 1: app/bookmarks/actions.ts
"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/dal";
import { db } from "@/lib/db";

export type BookmarkActionState = {
  status: "idle" | "error";
  message?: string;
};

export async function addBookmarkAction(
  _prevState: BookmarkActionState,
  formData: FormData,
): Promise<BookmarkActionState> {
  // Every Server Action is a public POST endpoint: verify auth first
  const session = await verifySession();
  if (!session) {
    return { status: "error", message: "Sign in required." };
  }

  const rawSlug = formData.get("lessonSlug");
  const lessonSlug = typeof rawSlug === "string" ? rawSlug.trim() : "";
  if (!/^[a-z0-9-]{3,80}$/.test(lessonSlug)) {
    return { status: "error", message: "Invalid lesson slug." };
  }

  try {
    await db.bookmark.upsert({
      where: {
        userId_lessonSlug: { userId: session.userId, lessonSlug },
      },
      create: { userId: session.userId, lessonSlug },
      update: {},
    });
  } catch {
    return { status: "error", message: "Could not save bookmark." };
  }

  // Revalidate cache and call redirect() outside try/catch
  revalidateTag(\`bookmarks:\${session.userId}\`);
  redirect(\`/bookmarks?added=\${encodeURIComponent(lessonSlug)}\`);
}`,
    quiz: [
      {
        questionAr:
          "لماذا يجب تجنّب استدعاء `redirect()` داخل كتلة `try { ... } catch (err) { ... }` عامة في Server Action؟",
        questionEn:
          "Why should you avoid calling `redirect()` inside a broad `try { ... } catch (err) { ... }` block in a Server Action?",
        optionsAr: [
          "لأن `redirect()` لا يعمل إلا داخل مكوّنات العميل فقط",
          "لأن `redirect()` يرمي خطأ تحكم داخليًا (`NEXT_REDIRECT`) ستلتقطه كتلة `catch` وتمنع حدوث التحويل",
          "لأن `redirect()` يمسح جميع ملفات تعريف الارتباط في الجلسة تلقائيًا",
          "لأن TypeScript يمنع كتابة `redirect()` داخل `try/catch` وقت الترجمة",
        ],
        optionsEn: [
          "Because `redirect()` only works inside Client Components",
          "Because `redirect()` throws an internal `NEXT_REDIRECT` control-flow error that `catch` would swallow and suppress",
          "Because `redirect()` automatically clears all session cookies",
          "Because TypeScript rejects `redirect()` inside `try/catch` at compile time",
        ],
        answer: 1,
        explanationAr:
          "ينفّذ Next.js التحويل عبر رمي خطأ تحكم خاص (`NEXT_REDIRECT`)؛ وإذا التقطته كتلة `catch` دون إعادة رميه فسيتوقف التحويل وتظهر رسالة خطأ زائفة.",
        explanationEn:
          "Next.js triggers redirects by throwing an internal `NEXT_REDIRECT` error; catching it without rethrowing suppresses navigation and triggers your error path.",
      },
      {
        questionAr:
          "لماذا يجب التحقق من المصادقة والتفويض وصحة المدخلات داخل كل Server Action حتى لو كان الزر مخفيًا في واجهة المستخدم؟",
        questionEn:
          "Why must authentication, authorization, and input validation be enforced inside every Server Action even when the triggering button is hidden in the UI?",
        optionsAr: [
          "لأن React يُعيد تشغيل جميع Server Actions تلقائيًا أثناء البناء",
          "لأن كل دالة مُصدَّرة في ملف `\"use server\"` تُعدّ نقطة نهاية HTTP `POST` عامة يمكن استدعاؤها مباشرة بحمولات مزوّرة",
          "لأن المتصفح يحذف ترويسة `Origin` في جميع طلبات النماذج",
          "لأن `FormData` لا يدعم النصوص العربية دون فحص يدوي",
        ],
        optionsEn: [
          "Because React automatically invokes all Server Actions during static builds",
          "Because every exported function in a `\"use server\"` module compiles to a publicly reachable HTTP `POST` endpoint that attackers can invoke directly with forged payloads",
          "Because browsers strip the `Origin` header on all form submissions",
          "Because `FormData` cannot serialize non-ASCII characters without validation",
        ],
        answer: 1,
        explanationAr:
          "إخفاء عنصر في الواجهة لا يحمي الخادم؛ أي مستخدم يمكنه إرسال طلب `POST` مباشر إلى معرف الإجراء، لذلك يجب فرض التحقق الكامل على الخادم داخل الإجراء نفسه.",
        explanationEn:
          "UI visibility is never a security control; attackers can send direct `POST` requests to the action ID, so auth, authz, and validation must run inside the Server Action.",
      },
      {
        questionAr:
          "أين يجب استدعاء خطاف `useFormStatus()` كي تعكس الخاصية `pending` حالة إرسال النموذج بشكل صحيح؟",
        questionEn:
          "Where must `useFormStatus()` be called so that `pending` accurately reflects the form's submission status?",
        optionsAr: [
          "داخل ملف `actions.ts` الذي يحتوي على `\"use server\"`",
          "في أعلى المكوّن نفسه الذي يُصيّر عنصر `<form>`",
          "داخل مكوّن عميل ابن مُصيّر داخل عنصر `<form>` (مثل مكوّن `SubmitButton`)",
          "داخل `app/layout.tsx` الجذري فقط",
        ],
        optionsEn: [
          "Inside the `\"use server\"` `actions.ts` module",
          "At the top of the same component that renders the `<form>` element",
          "Inside a child Client Component rendered within the `<form>` (such as `SubmitButton`)",
          "Only inside the root `app/layout.tsx`",
        ],
        answer: 2,
        explanationAr:
          "يقرأ `useFormStatus()` حالة أقرب نموذج `<form>` أب في الشجرة؛ لذلك يجب استدعاؤه في مكوّن ابن داخل `<form>`.",
        explanationEn:
          "`useFormStatus()` subscribes to the nearest ancestor `<form>`, so it must be invoked inside a child component rendered within that form.",
      },
      {
        questionAr:
          "متى يُفضَّل استخدام `revalidateTag` على `revalidatePath` بعد تعديل سجل مقرر دراسي؟",
        questionEn:
          "When is `revalidateTag` preferable to `revalidatePath` after mutating a course record?",
        optionsAr: [
          "عندما تظهر بيانات المقرر نفسه في عدة مسارات مختلفة وكلها تشترك في وسم تخزين مؤقت واحد",
          "عندما نريد منع المتصفح من إرسال ملفات تعريف الارتباط",
          "عندما يكون النموذج مكتوبًا بدون TypeScript",
          "عندما نريد تحويل المستخدم إلى موقع خارجي",
        ],
        optionsEn: [
          "When the same course data is rendered across multiple routes that share a common cache tag",
          "When you want to stop the browser from sending cookies",
          "When the form is authored without TypeScript",
          "When you want to redirect the user to an external origin",
        ],
        answer: 0,
        explanationAr:
          "يُبطل `revalidateTag` جميع الاستعلامات والصفحات الموسومة بالوسم نفسه دفعة واحدة دون الحاجة لسرد كل مسار أو مسح ذاكرة مسارات غير متعلقة.",
        explanationEn:
          "`revalidateTag` selectively invalidates all cached entries tagged with that identifier across routes without enumerating paths or purging unrelated cache entries.",
      },
    ],
  },
  {
    slug: "nextjs-middleware-proxy-routing",
    titleAr: "الطبقة الوسيطة `Middleware`/`Proxy` والتوجيه والـHeaders",
    titleEn: "Middleware/Proxy, redirects, rewrites, and security headers",
    summaryAr:
      "فهم دور الطبقة الوسيطة على حافة الطلبات في Next.js 15/16 (اتفاقية `middleware.ts` وتطورها إلى `proxy.ts` في Next.js 16): ضبط النطاق بدقة عبر `config.matcher` لاستبعاد الأصول الثابتة، وإدارة التوجيه المسبق وإعادة الكتابة (`NextResponse.redirect` و`NextResponse.rewrite`)، والتفاوض على اللغة عبر `Accept-Language` وملفات تعريف الارتباط، وحقن ترويسات الأمان (`CSP` و`HSTS` و`X-Content-Type-Options`)، مع بيان السبب المعماري والأمني لعدم الاكتفاء بهذه الطبقة كحدود مصادقة وتفويض وحيدة.",
    summaryEn:
      "Mastering the request-interception layer in Next.js 15/16 (`middleware.ts` and its Next.js 16 `proxy.ts` convention): scoping execution tightly with `config.matcher` to bypass static assets, orchestrating `NextResponse.redirect` and `NextResponse.rewrite`, negotiating user locales from cookies and `Accept-Language`, injecting browser security headers (`CSP`, `HSTS`, `X-Content-Type-Options`), and understanding why Middleware/Proxy must never be your sole authorization boundary.",
    duration: "110 دقيقة",
    source: "https://nextjs.org/docs/app/api-reference/file-conventions/proxy",
    prerequisitesAr: [
      "فهم دورة حياة طلب واستجابة HTTP بما في ذلك رموز الحالة `307`/`308` وترويسات الطلب والاستجابة.",
      "إلمام ببنية مسارات App Router والفرق بين التنقل والتحويل (Redirect) وإعادة الكتابة الداخلية (Rewrite).",
    ],
    prerequisitesEn: [
      "Understanding of HTTP request/response lifecycles, status codes (`307`/`308`), and HTTP headers.",
      "Familiarity with App Router route matching and the distinction between redirects and rewrites.",
    ],
    objectivesAr: [
      "إعداد ملف الطبقة الوسيطة (`proxy.ts` في Next.js 16 أو `middleware.ts` في Next.js 15) وتقييد تشغيله بدقة باستخدام `config.matcher`.",
      "التمييز العملي بين `NextResponse.redirect()` (تغيير عنوان URL في المتصفح) و`NextResponse.rewrite()` (تقديم مسار داخلي دون تغيير URL) و`NextResponse.next()`.",
      "تطبيق التفاوض على اللغة (Locale Negotiation) وحقن ترويسات أمنية دفاعية (`Content-Security-Policy` و`Strict-Transport-Security` و`X-Content-Type-Options` و`Referrer-Policy`).",
      "شرح سبب اعتبار الطبقة الوسيطة خط دفاع تفاؤلي (Optimistic) فقط، وضرورة تنفيذ المصادقة والتفويض الكاملين داخل طبقة الوصول للبيانات (`DAL`).",
    ],
    objectivesEn: [
      "Configure the request-interception layer (`proxy.ts` in Next.js 16 / `middleware.ts` in Next.js 15) and scope it tightly with `config.matcher`.",
      "Distinguish `NextResponse.redirect()` (browser URL changes), `NextResponse.rewrite()` (internal path masking), and `NextResponse.next()` (pass-through with headers).",
      "Implement deterministic locale negotiation and attach defense-in-depth HTTP security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`).",
      "Explain why Middleware/Proxy serves only as an optimistic routing layer and why authorization must always be enforced in the Data Access Layer (`DAL`).",
    ],
    explanationAr: [
      "تعمل **الطبقة الوسيطة للطلبات**—المعروفة باسم `middleware.ts` في Next.js 15 والتي أُعيدت تسميتها وتوضيح دورها المعماري إلى **`proxy.ts`** في Next.js 16—كخط اعتراض خفيف وسريع يعمل قبل مطابقة المسار وتصيير الصفحات أو نقاط نهاية API. جاء هذا التطور في التسمية ليعكس الغرض الحقيقي لهذه الطبقة بدقة: فهي تعمل كـ «وكيل توجيه» (Network Boundary Proxy) مخصّص للمهام السريعة التي لا تتطلب استعلامات ثقيلة من قاعدة البيانات، مثل إعادة التوجيه المبكر، والتفاوض على اللغة، وتجارب A/B، وحقن ترويسات HTTP الأمنية.",
      "ولأن هذه الدالة تُستدعى على كل طلب يطابقها قبل وصوله إلى App Router، فإن ضبط الخاصية **`config.matcher`** يمثّل ضرورة أداء وصحة في آنٍ واحد. بدون `matcher` محكم، ستُشغّل الطبقة الوسيطة على كل ملف JavaScript وCSS وصورة وأيقونة داخل `/_next/static` و`/_next/image`، مما يهدر الموارد وقد يكسر تحميل الأصول الثابتة إذا قمت بتحويلها خطأً إلى `/ar/_next/static/...`. باستخدام تعبير قياسي سلبي (Negative Lookahead) أو قائمة مسارات صريحة، نضمن تشغيل الشيفرة على مسارات المستندات المطلوبة فقط.",
      "داخل دالة `proxy` (أو `middleware`)، توفّر `NextResponse` ثلاث عمليات أساسية: **`NextResponse.next()`** لتمرير الطلب إلى وجهته مع إمكانية إضافة ترويسات استجابة أو تمرير ترويسات طلب معدّلة (مثل `x-nonce` لسياسة CSP)، و**`NextResponse.redirect(url)`** لإصدار تحويل صريح يغيّر عنوان URL في شريط المتصفح (مفيد لتوجيه `/` إلى `/ar` أو `/en`)، و**`NextResponse.rewrite(url)`** لتقديم محتوى مسار داخلي آخر بشفافية تامة مع إبقاء عنوان URL الأصلي ظاهرًا للمستخدم (مفيد لتوجيه النطاقات الفرعية أو اختبارات الإصدارات).",
      "الدرس المعماري الأهم في Next.js 15/16 هو أن **الطبقة الوسيطة ليست حدود أمان مكتملة أبدًا**. تاريخيًا، أثبتت ثغرات تجاوز الطبقة الوسيطة (مثل أخطاء ترويسات التوجيه الداخلية أو تغيّر أنماط `matcher` أو الوصول المباشر عبر Server Actions) أن الاعتماد على Middleware/Proxy وحدها لحماية البيانات الخاصة يُشكّل نقطة فشل واحدة (Single Point of Failure). لذلك يُعدّ استخدامها للتحقق السريع من وجود ملف تعريف ارتباط الجلسة (Cookie) وتوجيه المستخدم غير المسجّل إلى `/login` مجرد **فحص تفاؤلي (Optimistic Check)** لتحسين التجربة، بينما تبقى المصادقة الكاملة والتفويض التزامًا غير قابل للتفاوض داخل **طبقة الوصول للبيانات (DAL)** وكل Server Action وكل Route Handler.",
    ],
    explanationEn: [
      "The **request-interception layer**—named `middleware.ts` in Next.js 15 and renamed in Next.js 16 to **`proxy.ts`** to clarify its architectural boundary—executes in front of route matching, rendering, and Route Handlers. The rename reflects its intended role: a lightweight network boundary proxy focused on fast, stateless routing decisions such as early redirects, locale negotiation, A/B bucket routing, and response header injection rather than heavy database queries.",
      "Because this function runs ahead of matching routes, configuring **`config.matcher`** carefully is essential for both performance and correctness. Without an explicit matcher, the proxy intercepts `/_next/static`, `/_next/image`, and `favicon.ico` requests—wasting compute and potentially breaking asset loads if a locale redirect rewrites `/_next/static/...` into `/ar/_next/static/...`. Scoping `matcher` via explicit path arrays or negative lookahead regexes keeps static assets fast and untouched.",
      "Inside `proxy(request: NextRequest)` (or `middleware` in Next.js 15), `NextResponse` exposes three core primitives: **`NextResponse.next()`** forwards the request while letting you attach response headers or forward request headers (such as a per-request CSP nonce), **`NextResponse.redirect(url)`** instructs the browser to navigate to a new visible URL (ideal for `/` -> `/ar`), and **`NextResponse.rewrite(url)`** transparently serves an internal route while keeping the browser's URL unchanged (ideal for multi-tenant subdomains or staged rollouts).",
      "The single most important security principle in modern Next.js architecture is that **Middleware/Proxy alone is never a complete security boundary**. Misconfigured matchers, bypass bugs, or direct calls to Server Actions and API endpoints mean that relying solely on Middleware/Proxy creates a brittle single point of failure. Treat cookie-presence checks in `proxy.ts`/`middleware.ts` strictly as **optimistic UX redirects**, and always verify real session validity and resource authorization inside your **Data Access Layer (DAL)**, Server Actions, and Route Handlers.",
    ],
    sections: [
      {
        title: {
          ar: "اتفاقية `proxy.ts` / `middleware.ts` وضبط `config.matcher` بدقة",
          en: "`proxy.ts` / `middleware.ts` convention and precise `config.matcher` scoping",
        },
        paragraphs: {
          ar: [
            "يوضع ملف الطبقة الوسيطة في جذر المشروع (أو داخل `src/` إذا كنت تستخدم `src/app/`): يُسمى `proxy.ts` مع تصدير الدالة `proxy` في Next.js 16، و`middleware.ts` مع تصدير `middleware` في Next.js 15. يجب أن يكون كائن `config` ثابتًا (Static Literal) حتى يتمكّن المجمّع من تحليله وقت البناء (Build Time)؛ فلا يمكنك بناء قيم `matcher` ديناميكيًا من متغيرات بيئة أو دوال مساعدة.",
            "يُفضَّل استبعاد مسارات `/_next/static` و`/_next/image` و`favicon.ico` وملفات الأصول العامة، كما يمكن استخدام خاصية `missing` داخل عناصر `matcher` لتخطي طلبات الجلب المسبق (`next-router-prefetch`) عند توليد ترويسات مكلفة مثل CSP Nonce.",
          ],
          en: [
            "Place the file at the project root (or inside `src/` when using `src/app/`): export `proxy` from `proxy.ts` in Next.js 16 (or `middleware` from `middleware.ts` in Next.js 15). The `config` export must consist of static literals so Next.js can analyze route matchers at build time—dynamic expressions or runtime variables inside `matcher` are ignored or rejected.",
            "Exclude `/_next/static`, `/_next/image`, `favicon.ico`, and static asset extensions by default. When generating per-request headers such as CSP nonces, you can also attach `missing` header filters to skip unnecessary execution on router prefetch requests.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Next.js 16: src/proxy.ts (export function proxy)
// Next.js 15: src/middleware.ts (export function middleware)
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  // Example: permanent redirect for a retired legacy route
  if (pathname === "/old-syllabus") {
    const target = new URL("/en/courses/nextjs", request.url);
    return NextResponse.redirect(target, 308);
  }

  // Example: internal rewrite without changing the browser URL
  if (pathname === "/health") {
    return NextResponse.rewrite(new URL("/api/health", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths EXCEPT:
     * - api routes (if handled separately)
     * - _next/static (compiled JS/CSS chunks)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt
     */
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};`,
          explanation: {
            ar: "يوضح المثال الفارق بين `redirect` (يُغيّر الرابط في المتصفح مع رمز `308`) و`rewrite` (يعرض `/api/health` تحت `/health`) مع `matcher` يستثني أصول Next.js الثابتة.",
            en: "Demonstrates `redirect` (updates browser URL with HTTP 308) versus `rewrite` (serves `/api/health` transparently at `/health`) alongside a `matcher` excluding static Next.js internals.",
          },
          expectedOutput:
            "Requests to `/old-syllabus` receive HTTP 308 to `/en/courses/nextjs`; `/health` renders `/api/health` while keeping `/health` in the address bar; `/_next/static/*` bypasses the proxy completely.",
        },
      },
      {
        title: {
          ar: "التفاوض على اللغة (`Locale Negotiation`) وإعادة التوجيه الحتمي",
          en: "Locale negotiation and deterministic redirects",
        },
        paragraphs: {
          ar: [
            "عند بناء منصة ثنائية اللغة (`ar` و`en`) تحت مسار ديناميكي `/[locale]`, يحتاج الزائر الذي يدخل على `/` أو `/courses` إلى توجيه سلس نحو لغته المفضلة. ترتيب الأولوية المعياري هو: (1) وجود بادئة لغة صالحة في المسار بالفعل (تمرير مباشر بلا تحويل)، (2) ملف تعريف ارتباط تفضيل صريحة اختارها المستخدم سابقًا مثل `NEXT_LOCALE`، (3) تحليل ترويسة المتصفح `Accept-Language` ومقارنتها بقائمة اللغات المدعومة فقط، (4) اللغة الافتراضية للتطبيق (`ar`).",
            "انتبه إلى ضرورة فحص المسار مقابل قائمة بيضاء صارمة (`SUPPORTED_LOCALES`) قبل التحويل حتى لا تدخل في حلقة تحويل لا نهائية (Infinite Redirect Loop) أو تحوّل مسارات خاطئة. كما أن الاحتفاظ بسلسلة الاستعلام `request.nextUrl.search` يضمن عدم ضياع معاملات التصفية أو البحث أثناء التوجيه.",
          ],
          en: [
            "In a bilingual (`ar`/`en`) app structured under `/[locale]`, visitors hitting `/` or `/courses` should be routed smoothly to their preferred locale. The standard precedence order is: (1) an already-valid locale prefix in the URL (pass through), (2) an explicit user preference cookie such as `NEXT_LOCALE`, (3) matching the browser's `Accept-Language` header against a fixed allowlist, and (4) the default fallback locale (`ar`).",
            "Always validate against a strict `SUPPORTED_LOCALES` allowlist to prevent infinite redirect loops, and preserve `request.nextUrl.search` so query parameters survive locale redirection.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { NextResponse, type NextRequest } from "next/server";

const SUPPORTED_LOCALES = ["ar", "en"] as const;
type Locale = (typeof SUPPORTED_LOCALES)[number];
const DEFAULT_LOCALE: Locale = "ar";

function isSupportedLocale(value: string | undefined): value is Locale {
  return value === "ar" || value === "en";
}

function negotiateLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
  if (isSupportedLocale(cookieLocale)) {
    return cookieLocale;
  }

  const acceptLanguage = request.headers.get("accept-language") ?? "";
  const preferredTags = acceptLanguage
    .split(",")
    .map((entry) => entry.trim().split(";")[0]?.toLowerCase() ?? "");

  for (const tag of preferredTags) {
    if (tag.startsWith("ar")) return "ar";
    if (tag.startsWith("en")) return "en";
  }

  return DEFAULT_LOCALE;
}

export function applyLocaleRouting(request: NextRequest): NextResponse | null {
  const { pathname, search } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  if (isSupportedLocale(firstSegment)) {
    return null; // Already localized; let request continue
  }

  const locale = negotiateLocale(request);
  const localizedUrl = new URL(\`/\${locale}\${pathname}\${search}\`, request.url);
  return NextResponse.redirect(localizedUrl, 307);
}`,
          explanation: {
            ar: "تحترم الدالة اختيار المستخدم المحفوظ في ملف تعريف الارتباط أولًا، ثم ترويسة `Accept-Language`، ثم تعود إلى `ar` مع الحفاظ على معاملات الاستعلام ومنع حلقات التحويل.",
            en: "Prioritizes the explicit `NEXT_LOCALE` cookie, falls back to `Accept-Language` parsing against an allowlist, and preserves query parameters while avoiding redirect loops.",
          },
          expectedOutput:
            "A request to `/courses?level=intro` with `Accept-Language: en-US,en;q=0.9` redirects (307) to `/en/courses?level=intro`; `/ar/courses` passes through untouched.",
        },
        table: {
          title: {
            ar: "مقارنة استجابات `NextResponse` وحالات استخدامها",
            en: "Comparison of `NextResponse` routing primitives",
          },
          headers: {
            ar: ["الدالة", "تُغيّر URL في المتصفح؟", "الاستخدام المثالي"],
            en: ["Method", "Changes browser URL?", "Ideal use case"],
          },
          rows: [
            {
              cellsAr: [
                "`NextResponse.next()`",
                "لا",
                "تمرير الطلب مع حقن ترويسات الأمان (`CSP`/`HSTS`) أو تمرير `x-nonce` للمكوّنات",
              ],
              cellsEn: [
                "`NextResponse.next()`",
                "No",
                "Continue to route while attaching security headers (`CSP`/`HSTS`) or forwarding request headers",
              ],
            },
            {
              cellsAr: [
                "`NextResponse.redirect(url, 307|308)`",
                "نعم",
                "توجيه اللغة (`/ -> /ar`)، روابط قديمة، أو تحويل تفاؤلي لصفحة تسجيل الدخول",
              ],
              cellsEn: [
                "`NextResponse.redirect(url, 307|308)`",
                "Yes",
                "Locale redirects (`/ -> /ar`), legacy URL migrations, or optimistic login redirects",
              ],
            },
            {
              cellsAr: [
                "`NextResponse.rewrite(url)`",
                "لا",
                "تقديم مسار داخلي بديل (مثل تعدد المستأجرين أو اختبارات A/B) مع إبقاء URL الأصلي",
              ],
              cellsEn: [
                "`NextResponse.rewrite(url)`",
                "No",
                "Serving an alternate internal route (multi-tenancy, A/B variants) while keeping the public URL",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حقن ترويسات الأمان (`CSP` و`HSTS` و`X-Content-Type-Options`) عبر الطبقة الوسيطة",
          en: "Injecting security headers (`CSP`, `HSTS`, `X-Content-Type-Options`) in Middleware/Proxy",
        },
        paragraphs: {
          ar: [
            "بينما يمكن ضبط ترويسات الأمان الثابتة في `next.config.ts`، تتفوّق الطبقة الوسيطة عندما تحتاج إلى **سياسة أمان محتوى ديناميكية (`Content-Security-Policy`) تحتوي على `nonce` عشوائي فريد لكل طلب**. يولّد الخادم قيمة عشوائية مشفّرة باستخدام `crypto.randomUUID()`، ويُدرجها في ترويسة الاستجابة `Content-Security-Policy` وفي ترويسة الطلب `x-nonce` حتى يلتقطها Next.js لتوسيم السكربتات الموثوقة فقط ومنع تنفيذ شيفرات XSS المحقونة.",
            "إلى جانب CSP، يُوصى بإضافة حزمة ترويسات دفاعية قياسية على كل استجابة: `Strict-Transport-Security` (HSTS) لإجبار المتصفح على استخدام HTTPS فقط في الإنتاج، و`X-Content-Type-Options: nosniff` لمنع المتصفح من تخمين نوع MIME للملفات المرفوعة، و`Referrer-Policy: strict-origin-when-cross-origin` لتقليص تسرب عناوين URL الداخلية، و`Permissions-Policy` لتعطيل الكاميرا والميكروفون والموقع الجغرافي عندما لا يحتاجها التطبيق.",
          ],
          en: [
            "While static security headers can live in `next.config.ts`, Middleware/Proxy shines when you need a **dynamic `Content-Security-Policy` (CSP) with a unique per-request cryptographic nonce**. Generating a fresh nonce per request and attaching it to both the forwarded request headers (`x-nonce`) and response `Content-Security-Policy` header lets Next.js stamp trusted scripts while blocking injected XSS scripts.",
            "Pair CSP with baseline browser hardening headers: `Strict-Transport-Security` (HSTS) in production to enforce HTTPS, `X-Content-Type-Options: nosniff` to stop MIME-sniffing attacks, `Referrer-Policy: strict-origin-when-cross-origin` to curb URL leakage, and `Permissions-Policy` to disable unused browser sensors such as camera, microphone, and geolocation.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { NextResponse, type NextRequest } from "next/server";

export function applySecurityHeaders(request: NextRequest): NextResponse {
  // Generate a fresh cryptographic nonce per request
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");

  const cspDirectives = [
    "default-src 'self'",
    \`script-src 'self' 'nonce-\${nonce}' 'strict-dynamic'\`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", cspDirectives);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  response.headers.set("Content-Security-Policy", cspDirectives);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );

  if (process.env.NODE_ENV === "production") {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=63072000; includeSubDomains; preload",
    );
  }

  return response;
}`,
          explanation: {
            ar: "تولّد الدالة `nonce` فريدًا لكل طلب وتمرّره في ترويسات الطلب والاستجابة مع ترويسات `nosniff` و`Referrer-Policy` و`Permissions-Policy` و`HSTS` في الإنتاج.",
            en: "Generates a per-request nonce, forwards `x-nonce` and CSP to the render pipeline, and attaches `nosniff`, `Referrer-Policy`, `Permissions-Policy`, and production-only HSTS.",
          },
          expectedOutput:
            "Every HTML response carries a unique `nonce-...` CSP header, `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'`, and HSTS in production.",
        },
      },
      {
        title: {
          ar: "الدفاع بالعمق: لماذا لا تكفي الطبقة الوسيطة كحدود أمان وحيدة؟",
          en: "Defense in depth: why Middleware/Proxy is never a complete security boundary",
        },
        paragraphs: {
          ar: [
            "يُغري وجود ملف واحد مركزي مثل `proxy.ts` أو `middleware.ts` بكتابة شرط `if (pathname.startsWith(\"/admin\") && !hasCookie) redirect(\"/login\")` والاعتقاد بأن قسم الإدارة بأكمله محمي. لكن هذا التصميم هش لعدة أسباب هندسية وأمنية: أولًا، قد يستدعي المهاجم Server Action أو Route Handler خارج المسارات المشمولة في `matcher`. ثانيًا، الفحص السطحي لوجود ملف تعريف الارتباط لا يتحقق من صلاحيتها في قاعدة البيانات ولا من سحب الجلسة (Revocation) ولا من امتلاك المستخدم لصلاحية هذا المورد بالذات (Object-Level Authorization). ثالثًا، أي خطأ بسيط في تعبير `matcher` المنتظم قد يُسقط الحماية عن مسار جديد بالكامل دون إنذار.",
            "الحل المعماري المعتمد في توثيق Next.js الرسمي هو **الدفاع بالعمق (Defense in Depth)**: استخدم الطبقة الوسيطة لفحص تفاؤلي سريع يمنع وميض الصفحات المحمية ويوجّه الزائر مبكرًا، ثم اجعل **طبقة الوصول للبيانات (Data Access Layer - DAL)** وكل Server Action وكل Route Handler تتحقق فعليًا من الجلسة والصلاحيات قبل قراءة أو تعديل أي بايت من البيانات.",
          ],
          en: [
            "Having a single central file like `proxy.ts` or `middleware.ts` tempts teams into writing `if (pathname.startsWith(\"/admin\") && !hasCookie) redirect(\"/login\")` and considering the admin area secured. That assumption fails for multiple reasons: attackers can invoke Server Actions or Route Handlers outside the matcher, a cookie-existence check cannot verify revocation or object-level ownership, and a single regex mistake in `matcher` can silently unprotect newly added routes.",
            "Next.js recommends **Defense in Depth**: use Middleware/Proxy strictly for fast, optimistic UX redirects and header hardening, while enforcing real session verification and fine-grained authorization right next to your data inside the **Data Access Layer (DAL)**, every Server Action, and every Route Handler.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Layer 1 (proxy.ts / middleware.ts): Optimistic redirect ONLY
import { NextResponse, type NextRequest } from "next/server";

const PROTECTED_PREFIXES = ["/ar/dashboard", "/en/dashboard"];

export function optimisticAuthRedirect(
  request: NextRequest,
): NextResponse | null {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  // Fast presence check for UX only — NOT cryptographic or DB verification
  const hasSessionCookie = Boolean(request.cookies.get("session")?.value);

  if (isProtected && !hasSessionCookie) {
    const loginUrl = new URL("/en/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return null;
}

// Layer 2 (inside Server Component / DAL / Server Action): Real security boundary
// const session = await verifySession(); // Validates signature, expiry, and role
// if (!session) redirect("/en/login");`,
          explanation: {
            ar: "تفصل الشيفرة بوضوح بين الطبقة الأولى التفاؤلية في `proxy.ts` (لتحسين تجربة المستخدم فقط) وبين الطبقة الثانية الإلزامية داخل `DAL` التي تُجري التحقق التشفيري والتفويض الحقيقي.",
            en: "Clearly separates Layer 1 (optimistic cookie-presence redirect in `proxy.ts` for UX) from Layer 2 (authoritative cryptographic session and authorization checks inside the DAL).",
          },
          expectedOutput:
            "Unauthenticated browser requests to `/en/dashboard` redirect immediately to `/en/login`, while direct API/Action/RSC requests are still blocked authoritatively by `verifySession()` in the DAL.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: الدفاع بالعمق يتجاوز الطبقة الوسيطة دائمًا",
            en: "Security warning: defense in depth always extends beyond Middleware/Proxy",
          },
          body: {
            ar: "لا تعتمد على `middleware.ts` أو `proxy.ts` كجدار حماية وحيد للمصادقة أو التفويض أبدًا. اعتبر أي فحص فيها فحصًا تفاؤليًا للتوجيه فقط، وتحقق دائمًا من الجلسة والصلاحيات (RBAC والملكية) داخل طبقة الوصول للبيانات (`DAL`) وفي كل `Server Action` و`Route Handler`. احذر أيضًا من تمرير معامل `next` في التحويل دون التحقق من أنه مسار نسبي آمن يبدأ بـ `/` واحدة فقط لمنع ثغرة التحويل المفتوح (Open Redirect).",
            en: "Never treat `middleware.ts` or `proxy.ts` as your sole authentication or authorization wall. Treat proxy checks as optimistic routing hints only, and always enforce verified session and ownership checks inside your Data Access Layer (`DAL`), every Server Action, and every Route Handler. Also validate any `?next=` return path to ensure it is a safe relative path (single leading `/`) to prevent open-redirect attacks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إهمال استبعاد `/_next/static` و`/_next/image` في `config.matcher`",
          en: "Forgetting to exclude `/_next/static` and `/_next/image` in `config.matcher`",
        },
        body: {
          ar: "تشغيل منطق تحويل اللغة أو المصادقة على أصول Next.js الداخلية يؤدي إلى تحويل طلبات ملفات CSS وJS والصور إلى صفحات HTML (مثل `/ar/_next/static/...`)، فينهار تنسيق التطبيق وتفشل عملية التمييه كليًا. استبعد الأصول الثابتة دائمًا في `matcher`.",
          en: "Running locale or auth redirects against Next.js internal assets redirects CSS, JS, and image fetches to HTML routes (like `/ar/_next/static/...`), breaking styling and hydration completely. Always exclude static internals in `matcher`.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إجراء استعلامات قاعدة بيانات ثقيلة أو اعتبار فحص ملف تعريف الارتباط تفويضًا كاملًا داخل `proxy.ts`",
          en: "Running heavy database queries or treating cookie checks as full authorization in `proxy.ts`",
        },
        body: {
          ar: "الطبقة الوسيطة تقع على المسار الحرج لكل طلب؛ إبطاؤها باستعلامات معقدة يرفع زمن الاستجابة لكل الصفحات، والاعتماد عليها وحدها يخلق ثغرات خطيرة عند استدعاء Server Actions أو تبدل مسارات `matcher`. أبقِها خفيفة وانقل التفويض الحقيقي إلى `DAL`.",
          en: "Middleware/Proxy sits on the hot path of every matched request: slow database queries penalize global latency, while trusting it as the only auth check leaves Server Actions and unmatched paths vulnerable. Keep it fast and enforce authorization inside your DAL.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إعداد `proxy.ts` للتفاوض على اللغة وحقن ترويسات الأمان",
          en: "Exercise 1: Compose `proxy.ts` for locale negotiation and baseline security headers",
        },
        prompt: {
          ar: "اكتب ملف `src/proxy.ts` يجمع بين التفاوض على اللغة (`ar` و`en` مع افتراضي `ar`) وإضافة ترويسات `X-Content-Type-Options` و`Referrer-Policy` و`Permissions-Policy`، مع `config.matcher` يستبعد `/_next/static` و`/_next/image` و`favicon.ico` و`/api`.",
          en: "Write `src/proxy.ts` combining bilingual locale routing (`ar`/`en`, default `ar`) with `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` headers, scoped via `config.matcher` to exclude `/_next/static`, `/_next/image`, `favicon.ico`, and `/api`.",
        },
        requirements: {
          ar: [
            "لا تُعد توجيه المسار إذا بدأ بالفعل بـ `/ar` أو `/en` (مرّره مع ترويسات الأمان).",
            "احفظ سلسلة الاستعلام `search` عند إعادة التوجيه بـ `307`.",
            "استخدم قائمة بيضاء صريحة للغات المدعومة فقط.",
            "اضبط `config.matcher` كقيمة ثابتة تستبعد المسارات التقنية.",
          ],
          en: [
            "Pass through requests already prefixed with `/ar` or `/en` while still attaching security headers.",
            "Preserve query strings (`search`) on `307` redirects.",
            "Validate locales strictly against an explicit allowlist.",
            "Define a static `config.matcher` excluding internal Next.js and `/api` paths.",
          ],
        },
        hint: {
          ar: "أنشئ دالة مساعدة `withSecurityHeaders(response)` تُطبَّق على كل من `NextResponse.redirect(...)` و`NextResponse.next()` حتى لا تفوت الترويسات أي استجابة.",
          en: "Write a helper `withSecurityHeaders(response)` and apply it to both `NextResponse.redirect(...)` and `NextResponse.next()` responses.",
        },
        solution: {
          language: "typescript",
          code: `// src/proxy.ts
import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["ar", "en"] as const;
type Locale = (typeof LOCALES)[number];

function isLocale(value: string | undefined): value is Locale {
  return value === "ar" || value === "en";
}

function withSecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()",
  );
  return response;
}

function detectLocale(request: NextRequest): Locale {
  const saved = request.cookies.get("NEXT_LOCALE")?.value;
  if (isLocale(saved)) return saved;

  const header = request.headers.get("accept-language")?.toLowerCase() ?? "";
  return header.includes("en") && !header.startsWith("ar") ? "en" : "ar";
}

export function proxy(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  if (isLocale(firstSegment)) {
    return withSecurityHeaders(NextResponse.next());
  }

  const locale = detectLocale(request);
  const destination = new URL(\`/\${locale}\${pathname}\${search}\`, request.url);
  return withSecurityHeaders(NextResponse.redirect(destination, 307));
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};`,
          explanation: {
            ar: "يضمن التطبيق إضافة ترويسات الأمان سواء انتهى الطلب بالتمرير أو بالتحويل اللغوي، مع استبعاد `/api` والأصول الثابتة في `matcher`.",
            en: "Ensures security headers are attached on both pass-through and locale-redirect responses while bypassing `/api` and static assets via `matcher`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة تطهير معامل العودة `?next=` لمنع التحويل المفتوح (Open Redirect)",
          en: "Exercise 2: Sanitize `?next=` return URLs to prevent open redirects",
        },
        prompt: {
          ar: "اكتب دالة TypeScript صارمة `sanitizeReturnPath(rawPath, fallback)` تتحقق من أن رابط العودة الممرّر بعد تسجيل الدخول هو مسار داخلي آمن فقط، وترفض أي رابط خارجي مثل `https://evil.example` أو `//evil.example` أو `/\\evil.example`.",
          en: "Author a strict TypeScript utility `sanitizeReturnPath(rawPath, fallback)` that accepts only safe same-origin relative paths and rejects external URLs such as `https://evil.example`, protocol-relative `//evil.example`, or backslash tricks like `/\\evil.example`.",
        },
        requirements: {
          ar: [
            "اقبل فقط المسارات التي تبدأ بـ `/` واحدة ولا تليها `/` ثانية أو `\\`.",
            "تحقق من أن المسار لا يحتوي على أحرف تحكم أو بروتوكول خارجي.",
            "أرجع `fallback` الآمن عند أي قيمة مفقودة أو غير صالحة.",
          ],
          en: [
            "Accept only paths starting with a single `/` not followed by `/` or `\\`.",
            "Reject control characters and external schemes.",
            "Return the safe `fallback` path for any missing or invalid value.",
          ],
        },
        hint: {
          ar: "يمكنك أيضًا تحليل المسار النسبي ضد أصل وهمي ثابت مثل `new URL(candidate, \"https://safe.local\")` والتأكد من بقاء `parsed.origin === \"https://safe.local\"`.",
          en: "Parse the candidate against a dummy fixed origin (`new URL(candidate, \"https://safe.local\")`) and verify that `parsed.origin === \"https://safe.local\"`.",
        },
        solution: {
          language: "typescript",
          code: `export function sanitizeReturnPath(
  rawPath: string | null | undefined,
  fallback = "/ar/dashboard",
): string {
  if (!rawPath) return fallback;

  const candidate = rawPath.trim();
  // Reject protocol-relative URLs (//evil.com), backslashes, and control chars
  if (
    !candidate.startsWith("/") ||
    candidate.startsWith("//") ||
    candidate.includes("\\\\") ||
    /[\\u0000-\\u001F\\u007F]/.test(candidate)
  ) {
    return fallback;
  }

  try {
    const parsed = new URL(candidate, "https://safe.local");
    if (parsed.origin !== "https://safe.local") {
      return fallback;
    }
    return \`\${parsed.pathname}\${parsed.search}\${parsed.hash}\`;
  } catch {
    return fallback;
  }
}`,
          explanation: {
            ar: "تغلق الدالة جميع حيل التحويل المفتوح الشائعة (`//` و`\\` و`https://`) وتُعيد مسارًا نسبيًا منظّفًا مضمون الانتماء للأصل نفسه.",
            en: "Closes common open-redirect bypasses (`//`, backslashes, and absolute schemes) and returns a normalized same-origin path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الطبقة الوسيطة (`proxy.ts` في Next.js 16 / `middleware.ts` في Next.js 15) مخصّصة لقرارات التوجيه السريعة والتفاوض على اللغة وترويسات الأمان قبل تصيير المسار.",
      "اضبط `config.matcher` بعناية كقيمة ثابتة لاستبعاد `/_next/static` و`/_next/image` والأصول العامة.",
      "استخدم `NextResponse.redirect()` لتغيير عنوان URL في المتصفح، و`NextResponse.rewrite()` لتبديل المسار داخليًا بشفافية.",
      "ترويسات مثل `CSP` (مع `nonce` لكل طلب) و`HSTS` و`X-Content-Type-Options: nosniff` ترفع مستوى الحماية على مستوى المتصفح.",
      "لا تعتمد أبدًا على Middleware/Proxy وحدها للأمان؛ نفّذ المصادقة والتفويض الحقيقيين داخل `DAL` وServer Actions وRoute Handlers.",
    ],
    takeawaysEn: [
      "Middleware/Proxy (`proxy.ts` in Next.js 16 / `middleware.ts` in Next.js 15) handles fast pre-route redirects, rewrites, locale negotiation, and security headers.",
      "Always declare a static `config.matcher` that excludes `/_next/static`, `/_next/image`, and public static assets.",
      "Use `NextResponse.redirect()` when the browser URL should change and `NextResponse.rewrite()` for transparent internal routing.",
      "Attach defense-in-depth headers such as per-request nonce `CSP`, production `HSTS`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy`.",
      "Never rely on Middleware/Proxy as your sole security boundary; always verify sessions and authorization inside your DAL, Server Actions, and Route Handlers.",
    ],
    glossary: [
      {
        term: "`proxy.ts` / `middleware.ts`",
        definition: {
          ar: "ملف الطبقة الوسيطة في Next.js الذي يعترض الطلبات الواردة قبل مطابقة مسارات App Router لإجراء التحويلات أو إعادة الكتابة أو إضافة الترويسات.",
          en: "The Next.js request-interception convention (`proxy.ts` in Next.js 16, `middleware.ts` in Next.js 15) executed before App Router route matching.",
        },
      },
      {
        term: "`config.matcher`",
        definition: {
          ar: "قائمة أنماط مسارات ثابتة تُحدّد الطلبات التي تُنفَّذ عليها الطبقة الوسيطة وتستبعد الأصول الثابتة.",
          en: "A static build-time path filter specifying which incoming requests invoke Middleware/Proxy while bypassing static assets.",
        },
      },
      {
        term: "Rewrite vs. Redirect",
        definition: {
          ar: "التحويل (Redirect) يُغيّر عنوان URL الظاهر للمستخدم عبر استجابة `3xx`، بينما إعادة الكتابة (Rewrite) تعرض مسارًا داخليًا دون تغيير عنوان URL في المتصفح.",
          en: "A redirect changes the browser's visible URL via a `3xx` response, whereas a rewrite transparently serves another internal route under the original URL.",
        },
      },
      {
        term: "Content-Security-Policy (CSP) Nonce",
        definition: {
          ar: "رمز عشوائي مشفّر فريد لكل طلب يُدرج في ترويسة CSP والسكربتات الموثوقة لمنع تنفيذ سكربتات XSS المحقونة.",
          en: "A unique per-request cryptographic token placed in the CSP header and trusted script tags to block injected XSS scripts.",
        },
      },
      {
        term: "Defense in Depth",
        definition: {
          ar: "مبدأ أمني يفرض طبقات حماية متعددة ومستقلة بحيث لا يؤدي تجاوز طبقة واحدة (مثل الطبقة الوسيطة) إلى كشف البيانات.",
          en: "A security architecture that layers independent controls so bypassing any single layer (such as Middleware/Proxy) never exposes protected data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Combined Next.js 16 proxy.ts (rename export/file to middleware.ts in Next.js 15)
import { NextResponse, type NextRequest } from "next/server";

const SUPPORTED_LOCALES = ["ar", "en"] as const;
type Locale = (typeof SUPPORTED_LOCALES)[number];

function isLocale(segment: string | undefined): segment is Locale {
  return segment === "ar" || segment === "en";
}

function attachHeaders(response: NextResponse, nonce: string): NextResponse {
  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      \`script-src 'self' 'nonce-\${nonce}' 'strict-dynamic'\`,
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
  );
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  if (process.env.NODE_ENV === "production") {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=63072000; includeSubDomains; preload",
    );
  }
  return response;
}

export function proxy(request: NextRequest): NextResponse {
  const { pathname, search } = request.nextUrl;
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const firstSegment = pathname.split("/")[1];

  if (!isLocale(firstSegment)) {
    const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
    const locale: Locale = isLocale(cookieLocale) ? cookieLocale : "ar";
    const target = new URL(\`/\${locale}\${pathname}\${search}\`, request.url);
    return attachHeaders(NextResponse.redirect(target, 307), nonce);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);

  return attachHeaders(
    NextResponse.next({ request: { headers: requestHeaders } }),
    nonce,
  );
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};`,
    quiz: [
      {
        questionAr:
          "ما الفرق الجوهري بين `NextResponse.redirect()` و`NextResponse.rewrite()` في الطبقة الوسيطة؟",
        questionEn:
          "What is the fundamental difference between `NextResponse.redirect()` and `NextResponse.rewrite()` in Middleware/Proxy?",
        optionsAr: [
          "`redirect` يُغيّر عنوان URL في شريط المتصفح عبر استجابة `3xx`، بينما `rewrite` يُقدّم محتوى مسار داخلي آخر مع بقاء URL الأصلي كما هو",
          "`rewrite` لا يعمل إلا مع الروابط الخارجية فقط",
          "`redirect` يحذف ترويسات الأمان تلقائيًا بينما `rewrite` يحافظ عليها",
          "لا يوجد فرق سلوكي بينهما في Next.js 16",
        ],
        optionsEn: [
          "`redirect` changes the browser's visible URL via a `3xx` response, while `rewrite` transparently serves another internal route under the original URL",
          "`rewrite` works only for external domains",
          "`redirect` strips all security headers whereas `rewrite` keeps them",
          "They behave identically in Next.js 16",
        ],
        answer: 0,
        explanationAr:
          "`redirect` يُرسل استجابة تحويل (`307`/`308`) تجعل المتصفح ينتقل إلى عنوان جديد، أما `rewrite` فيعيد توجيه المسار داخليًا على الخادم مع الحفاظ على URL الظاهر للمستخدم.",
        explanationEn:
          "`redirect` issues a `3xx` response that updates the browser URL, whereas `rewrite` resolves an alternate internal destination without changing the visible URL.",
      },
      {
        questionAr:
          "لماذا لا يُعدّ التحقق من وجود ملف تعريف ارتباط الجلسة (Cookie) في `proxy.ts` أو `middleware.ts` كافيًا لتأمين بيانات التطبيق؟",
        questionEn:
          "Why is checking for a session cookie in `proxy.ts` or `middleware.ts` insufficient as a complete security boundary?",
        optionsAr: [
          "لأن الطبقة الوسيطة لا تستطيع قراءة ملفات تعريف الارتباط إطلاقًا",
          "لأن الاعتماد عليها وحدها يُشكّل نقطة فشل واحدة ولا يغني عن التحقق التشفيري والتفويض على مستوى المورد داخل طبقة الوصول للبيانات (`DAL`) وServer Actions",
          "لأن `proxy.ts` لا يعمل في وضع الإنتاج",
          "لأن المتصفح يُشفّر عناوين URL قبل إرسالها للخادم",
        ],
        optionsEn: [
          "Because Middleware/Proxy cannot read cookies at all",
          "Because relying on it alone creates a single point of failure and does not replace cryptographic session validation and resource-level authorization in the Data Access Layer (`DAL`) and Server Actions",
          "Because `proxy.ts` is disabled in production builds",
          "Because browsers encrypt URL paths before sending requests",
        ],
        answer: 1,
        explanationAr:
          "الدفاع بالعمق يفرض تنفيذ المصادقة والتفويض الحقيقيين بالقرب من مصدر البيانات (`DAL` وServer Actions وRoute Handlers)، بينما تقتصر الطبقة الوسيطة على التحويل التفاؤلي والتوجيه.",
        explanationEn:
          "Defense in depth requires authoritative authentication and object-level authorization close to the data (DAL, Server Actions, Route Handlers), reserving Middleware/Proxy for optimistic routing.",
      },
      {
        questionAr:
          "ما الغرض الأمني الأساسي من ترويسة `X-Content-Type-Options: nosniff`؟",
        questionEn:
          "What is the primary security purpose of the `X-Content-Type-Options: nosniff` header?",
        optionsAr: [
          "تشفير جسم الطلب بـ TLS 1.3",
          "منع المتصفح من تخمين نوع MIME للمحتوى وتنفيذ ملف نصي أو مرفوع كسكربت أو HTML",
          "إجبار المتصفح على إرسال الكعكات عبر HTTP غير المشفّر",
          "تعطيل التخزين المؤقت لمكوّنات الخادم",
        ],
        optionsEn: [
          "Encrypting the HTTP request body with TLS 1.3",
          "Preventing browsers from MIME-sniffing responses and executing plain or uploaded files as scripts or HTML",
          "Forcing browsers to send cookies over unencrypted HTTP",
          "Disabling Server Component caching",
        ],
        answer: 1,
        explanationAr:
          "تلزم ترويسة `nosniff` المتصفح بالالتزام الصارم بنوع `Content-Type` الذي أعلنه الخادم، مما يمنع هجمات XSS المعتمدة على تخمين نوع الملف.",
        explanationEn:
          "`nosniff` forces browsers to honor the declared `Content-Type`, preventing MIME-confusion XSS attacks on uploaded or plain-text responses.",
      },
      {
        questionAr:
          "ما القيد الذي يفرضه Next.js على تصدير `config.matcher` في `proxy.ts` / `middleware.ts`؟",
        questionEn:
          "What constraint does Next.js enforce on the `config.matcher` export in `proxy.ts` / `middleware.ts`?",
        optionsAr: [
          "يجب أن يكون قيمة ثابتة (Static Literal) قابلة للتحليل وقت البناء، ولا يجوز بناؤها ديناميكيًا من متغيرات وقت التشغيل",
          "يجب أن تُجلب أنماط `matcher` من قاعدة بيانات PostgreSQL عند بدء الخادم",
          "يجب أن يطابق `matcher` مسارًا واحدًا فقط في كل تطبيق",
          "يُسمح بوضع `matcher` داخل ملف `layout.tsx` فقط",
        ],
        optionsEn: [
          "It must consist of static literals analyzable at build time rather than dynamically computed runtime values",
          "Matcher patterns must be loaded from PostgreSQL on server startup",
          "Only a single route pattern is allowed per application",
          "`matcher` can only be exported from `layout.tsx`",
        ],
        answer: 0,
        explanationAr:
          "يحلّل Next.js قيمة `config.matcher` استاتيكيًا وقت البناء لربط الطبقة الوسيطة بجدول التوجيه، لذلك يجب أن تكون ثوابت نصية صريحة.",
        explanationEn:
          "Next.js statically analyzes `config.matcher` during compilation to wire the routing table, so values must be compile-time literals.",
      },
    ],
  },
  {
    slug: "nextjs-authentication-sessions-dal",
    titleAr: "المصادقة والجلسات وطبقة الوصول للبيانات (`DAL`)",
    titleEn: "Authentication, sessions, and the Data Access Layer",
    summaryAr:
      "تصميم معمارية مصادقة وجلسات آمنة في Next.js 15/16 App Router عبر **طبقة الوصول للبيانات (Data Access Layer - DAL)**: حفظ رموز الجلسات حصريًا في ملفات تعريف ارتباط `HttpOnly` و`Secure` و`SameSite=Lax`، وحماية مسار OAuth من هجمات CSRF عبر معامِل `state` العشوائي المشفّر (مع PKCE)، وتفادي تكرار التحقق في الطلب الواحد عبر `React.cache(verifySession)`، وفرض إسقاط كائنات نقل البيانات الصريح (**Explicit DTO Projection**) مع `server-only` حتى لا تتسرب الحقول الحساسة أبدًا إلى مكوّنات العميل.",
    summaryEn:
      "Designing secure authentication and session architecture in the Next.js 15/16 App Router using a **Data Access Layer (DAL)**: storing session tokens exclusively in `HttpOnly`, `Secure`, `SameSite=Lax` cookies, defending OAuth flows against CSRF with cryptographic `state` validation (and PKCE), deduplicating per-request verification with `React.cache(verifySession)`, and enforcing **explicit DTO projection** plus `server-only` guards so sensitive fields never cross into Client Components.",
    duration: "110 دقيقة",
    source: "https://nextjs.org/docs/app/guides/authentication",
    prerequisitesAr: [
      "فهم دورة مكوّنات الخادم ومكوّنات العميل وكيفية تسلسل الخصائص (Props Serialization) عبر حدّ `\"use client\"`.",
      "معرفة أساسيات ملفات تعريف الارتباط (Cookies) وبروتوكول HTTP وServer Actions.",
    ],
    prerequisitesEn: [
      "Understanding of Server vs. Client Components and prop serialization across the `\"use client\"` boundary.",
      "Foundational familiarity with HTTP cookies and Server Actions.",
    ],
    objectivesAr: [
      "تهيئة ملفات تعريف ارتباط الجلسات بالسمات الأمنية الصحيحة (`HttpOnly` و`Secure` و`SameSite=Lax` و`Path=/`) وتفسير دور كل سمة.",
      "تأمين تدفق تسجيل الدخول بـ OAuth ضد هجمات CSRF واختطاف الجلسة باستخدام معامل `state` عشوائي مشفّر ومخزّن في ملف تعريف ارتباط `HttpOnly` قصيرة العمر.",
      "بناء طبقة وصول للبيانات (`DAL`) محمية بـ `import \"server-only\"` مع توحيد التحقق لكل طلب باستخدام `cache(verifySession)`.",
      "تطبيق إسقاط DTO الصريح (Explicit DTO Projection) لمنع تسرب الحقول السرية (مثل `passwordHash` و`email` و`stripeCustomerId`) إلى حزمة RSC أو مكوّنات العميل.",
    ],
    objectivesEn: [
      "Configure session cookies with proper security attributes (`HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`) and explain each flag's threat model.",
      "Protect OAuth login callbacks against CSRF and login-fixation attacks using a cryptographically random `state` token bound to a short-lived `HttpOnly` cookie.",
      "Build a `server-only` Data Access Layer (`DAL`) with per-request session memoization via `React.cache(verifySession)`.",
      "Enforce explicit DTO projection so sensitive database columns (such as `passwordHash`, `resetToken`, or private PII) never cross the RSC-to-Client boundary.",
    ],
    explanationAr: [
      "تختلف معمارية المصادقة في **Next.js App Router** جذريًا عن تطبيقات الصفحة الواحدة التقليدية (SPAs) التي كانت تخزّن رمز JWT في `localStorage` وتُرفقه في ترويسة `Authorization` من JavaScript. تخزين أي رمز جلسة في `localStorage` يجعله مكشوفًا تمامًا لأي ثغرة XSS (أو حزمة طرف ثالث مخترقة) يمكنها قراءة الرمز وسرقة الحساب فورًا. لذلك يعتمد النمط الآمن في Next.js على تخزين رمز الجلسة (سواء كان معرّف جلسة عشوائي في قاعدة البيانات أو رمزًا مشفّرًا/موقّعًا) داخل **ملف تعريف ارتباط خادم (`Cookie`) مضبوطة بسمات `HttpOnly` و`Secure` و`SameSite=Lax`**؛ فتمنع `HttpOnly` وصول JavaScript للرمز، وتضمن `Secure` نقله عبر HTTPS فقط، وتصدّ `SameSite=Lax` معظم هجمات CSRF عبر المواقع.",
      "عند دمج مزوّدي الهوية الخارجيين عبر **OAuth 2.0 / OIDC** (مثل GitHub أو Google)، لا يكفي التحقق من رمز الاستجابة `code` القادم إلى مسار العودة `/api/auth/callback`. بدون التحقق من معامل **`state`**، يستطيع مهاجم تنفيذ هجوم **Login CSRF** لإجبار متصفح الضحية على تسجيل الدخول إلى حساب يملكه المهاجم. الحل القياسي هو توليد قيمة `state` عشوائية قوية بـ `crypto.randomBytes(32)` قبل التوجيه لمزوّد الهوية، وحفظها في ملف تعريف ارتباط `HttpOnly` قصيرة العمر، ثم مقارنتها بمقارنة ثابتة الزمن (`crypto.timingSafeEqual`) عند العودة وإبطالها فور الاستخدام.",
      "داخل شجرة مكوّنات الخادم المتداخلة في App Router، تحتاج عدة مكوّنات مستقلة (مثل الشريط العلوي والصفحة الرئيسية وبطاقة التقدم) إلى معرفة هوية المستخدم الحالي في نفس الطلب. بدلًا من تمرير كائن الجلسة يدويًا كخاصية من `layout.tsx` (والذي لا يُعاد تصييره دائمًا عند التنقل بين الصفحات الشقيقة)، نُنشئ **طبقة وصول للبيانات (Data Access Layer - DAL)** مركزية في ملف محمي بـ `import \"server-only\"`، ونغلف دالة `verifySession()` بدالة React **`cache()`**. تضمن `cache()` تنفيذ التحقق من الجلسة مرة واحدة فقط لكل طلب HTTP مهما تكرر استدعاء `verifySession()` عبر المكوّنات، مع عزل تام بين طلبات المستخدمين المختلفين.",
      "الركيزة الرابعة في طبقة DAL هي **إسقاط كائن نقل البيانات الصريح (Explicit DTO Projection)**. عند تمرير كائن من Server Component إلى Client Component، يقوم Next.js بتسلسل كافة خصائصه وإرسالها ضمن حمولة RSC إلى المتصفح، حيث تصبح مقروءة تمامًا في أدوات المطور. تمرير نتيجة `db.user.findUnique(...)` الخام مباشرة إلى مكوّن عميل قد يسرّب `passwordHash` أو `sessionSecret` أو بيانات مالية خاصة حتى لو لم يعرضها المكوّن على الشاشة! لذلك يجب أن يُرجع كل استعلام في DAL كائن DTO مضبوط الحقول (`select` صريح أو دالة تحويل `toPublicUserDto`) يحتوي فقط على الحد الأدنى الضروري للواجهة.",
    ],
    explanationEn: [
      "Authentication in the **Next.js App Router** differs fundamentally from legacy SPAs that stored bearer tokens in `localStorage`. Any token stored in `localStorage` or `sessionStorage` is trivially exfiltrated by a single XSS bug or compromised third-party script. In Next.js, session identifiers or signed/encrypted session tokens belong strictly inside **server-set cookies configured with `HttpOnly`, `Secure`, and `SameSite=Lax`**: `HttpOnly` blocks `document.cookie` access, `Secure` restricts transmission to HTTPS, and `SameSite=Lax` mitigates cross-site CSRF while keeping top-level navigation links working.",
      "When integrating **OAuth 2.0 / OIDC** providers (such as GitHub or Google), validating only the returned authorization `code` is vulnerable to **OAuth Login CSRF**, where an attacker tricks a victim's browser into binding to the attacker's account. Defend against this by generating a high-entropy `state` nonce with `crypto.randomBytes(32)`, storing it in a short-lived `HttpOnly` cookie prior to redirecting to the provider, verifying it on callback with a constant-time comparison (`crypto.timingSafeEqual`), and deleting the cookie immediately after single use.",
      "Inside deeply nested Server Component trees, multiple components (header, page, sidebar widget) frequently need the active user's identity during a single request. Because layouts do not re-render on every sibling navigation, passing session state down from a layout is fragile. Instead, centralize authentication inside a **`server-only` Data Access Layer (DAL)** and wrap `verifySession()` with React's **`cache()`** helper. `cache()` memoizes the verification result for the duration of a single server request—preventing redundant cryptographic or database lookups while guaranteeing zero leakage across concurrent users.",
      "The final pillar of a secure DAL is **Explicit DTO Projection**. Every prop passed from a Server Component to a Client Component is serialized into the RSC payload sent over the wire and is visible in browser DevTools—even if the UI never renders those properties. Passing a raw ORM `user` record directly to a Client Component risks leaking `passwordHash`, `mfaSecret`, or private PII. Every DAL query must therefore project an explicit, minimal **Data Transfer Object (DTO)** using targeted database `select` clauses and dedicated mapping functions.",
    ],
    sections: [
      {
        title: {
          ar: "إدارة كعكات الجلسة الآمنة (`HttpOnly` + `Secure` + `SameSite=Lax`)",
          en: "Secure session cookie lifecycle (`HttpOnly` + `Secure` + `SameSite=Lax`)",
        },
        paragraphs: {
          ar: [
            "في Next.js 15/16 أصبحت الدالة `cookies()` غير متزامنة (`await cookies()`). عند إنشاء جلسة جديدة بعد التحقق من بيانات الدخول عبر خوارزمية تجزئة قوية (مثل Argon2id أو scrypt/bcrypt في مكتبة موثوقة، دون كتابة تشفير مخصص أبدًا)، نولّد معرّف جلسة عشوائيًا طويلًا أو رمزًا موقّعًا ونحفظه في ملف تعريف ارتباط تحمل السمات الأمنية الكاملة وتاريخ انتهاء واضح (`expires`).",
            "عند تسجيل الخروج، لا تكتفِ بحذف ملف تعريف الارتباط من المتصفح فقط؛ إذا كنت تستخدم جلسات محفوظة في قاعدة البيانات (Stateful Sessions)، احذف صف الجلسة أو أبطله في الخادم أولًا حتى يصبح أي رمز مسروق سابقًا عديم القيمة فورًا.",
          ],
          en: [
            "In Next.js 15/16, `cookies()` is asynchronous (`await cookies()`). After authenticating credentials using a battle-tested password hashing algorithm (such as Argon2id or bcrypt—never custom cryptography), create a server-side session record or signed token and store it in a cookie with strict security flags and an explicit expiration timestamp.",
            "On sign-out, revoke the session record in your session store (PostgreSQL/Redis) *before* clearing the browser cookie so a previously stolen cookie cannot be replayed after logout.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/lib/session.ts
import "server-only";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { db } from "@/lib/db";

export const SESSION_COOKIE_NAME = "sanad_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function hashSessionToken(rawToken: string): string {
  // Store only a SHA-256 digest in DB so a DB read leak cannot hijack live sessions
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export async function createSession(userId: string): Promise<void> {
  const rawToken = crypto.randomBytes(32).toString("base64url");
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await db.session.create({
    data: { userId, tokenHash, expiresAt },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;

  if (rawToken) {
    await db.session.deleteMany({
      where: { tokenHash: hashSessionToken(rawToken) },
    });
  }

  cookieStore.delete(SESSION_COOKIE_NAME);
}`,
          explanation: {
            ar: "تولّد الدالة رمزًا عشوائيًا من 256 بت، وتحفظ بصمته (Hash) فقط في قاعدة البيانات، وتضبط ملف تعريف الارتباط بسمات `httpOnly` و`secure` و`sameSite: \"lax\"`، وتبطل السجل عند تسجيل الخروج.",
            en: "Generates a 256-bit random session token, stores only its SHA-256 hash in the database, writes an `HttpOnly`/`Secure`/`SameSite=Lax` cookie, and revokes the DB record on logout.",
          },
          expectedOutput:
            "Sets `Set-Cookie: sanad_session=...; Path=/; HttpOnly; SameSite=Lax; Secure` in production and stores only the hashed token server-side.",
        },
      },
      {
        title: {
          ar: "حماية تدفق OAuth من CSRF عبر معامل `state` العشوائي المشفّر",
          en: "Defending OAuth flows against CSRF with cryptographic `state` validation",
        },
        paragraphs: {
          ar: [
            "في تدفق تفويض OAuth 2.0، يبدأ المستخدم بتوجيهه من `/api/auth/oauth/start` إلى مزوّد الهوية. قبل التوجيه، ينشئ الخادم قيمة `state` عشوائية غير قابلة للتخمين، ويضعها في ملف تعريف ارتباط مؤقتة (`maxAge: 600` ثانية) تحمل `httpOnly: true` و`sameSite: \"lax\"`، ويُرفق نفس القيمة كمعامل استعلام `state` في رابط مزوّد الهوية.",
            "عندما يعيد مزوّد الهوية المتصفح إلى `/api/auth/oauth/callback?code=...&state=...`، يتحقق الخادم من وجود القيمتين ويقارن `state` القادم من الرابط بـ `state` المحفوظ في ملف تعريف الارتباط باستخدام `crypto.timingSafeEqual` لمنع هجمات التوقيت الجانبية (Timing Attacks)، ثم يحذف ملف تعريف ارتباط `state` فورًا لمنع إعادة الاستخدام (Replay).",
          ],
          en: [
            "During an OAuth 2.0 Authorization Code flow, the `/api/auth/oauth/start` handler generates an unguessable `state` token, stores it in a short-lived `HttpOnly` + `SameSite=Lax` cookie (`maxAge: 600`), and passes that exact `state` to the identity provider's authorization URL.",
            "When the provider redirects back to `/api/auth/oauth/callback?code=...&state=...`, the server compares the query `state` against the cookie value using `crypto.timingSafeEqual` to avoid timing side-channels, deletes the one-time cookie immediately, and only then exchanges `code` for tokens.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/app/api/auth/oauth/callback/route.ts
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

const OAUTH_STATE_COOKIE = "oauth_state";

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function GET(request: NextRequest): Promise<NextResponse> {
  const code = request.nextUrl.searchParams.get("code");
  const returnedState = request.nextUrl.searchParams.get("state");

  const cookieStore = await cookies();
  const expectedState = cookieStore.get(OAUTH_STATE_COOKIE)?.value;

  // Always clear single-use state cookie immediately
  cookieStore.delete(OAUTH_STATE_COOKIE);

  if (
    !code ||
    !returnedState ||
    !expectedState ||
    !safeEqual(returnedState, expectedState)
  ) {
    return NextResponse.redirect(
      new URL("/en/login?error=invalid_oauth_state", request.url),
    );
  }

  // Safe to exchange authorization code for provider profile and call createSession()
  return NextResponse.redirect(new URL("/en/dashboard", request.url));
}`,
          explanation: {
            ar: "يتحقق المسار من تطابق `state` بمقارنة ثابتة الزمن ويمسح ملف تعريف الارتباط المؤقتة فورًا قبل تبادل رمز التفويض `code`.",
            en: "Verifies the OAuth `state` parameter in constant time and deletes the one-time cookie immediately before exchanging the authorization `code`.",
          },
          expectedOutput:
            "Forged or mismatched OAuth callbacks redirect to `/en/login?error=invalid_oauth_state` without creating a session.",
        },
        table: {
          title: {
            ar: "سمات كعكات الجلسة الأمنية والتهديد الذي تصدّه كل سمة",
            en: "Session cookie security attributes and the threats they mitigate",
          },
          headers: {
            ar: ["السمة", "القيمة الموصى بها", "التهديد الذي تحدّ منه"],
            en: ["Attribute", "Recommended value", "Threat mitigated"],
          },
          rows: [
            {
              cellsAr: [
                "`HttpOnly`",
                "`true`",
                "سرقة رمز الجلسة عبر `document.cookie` في هجمات XSS",
              ],
              cellsEn: [
                "`HttpOnly`",
                "`true`",
                "Session token exfiltration via `document.cookie` during XSS",
              ],
            },
            {
              cellsAr: [
                "`Secure`",
                "`true` (في الإنتاج / HTTPS)",
                "التنصّت الشبكي واعتراض ملف تعريف الارتباط عبر اتصالات HTTP غير المشفّرة",
              ],
              cellsEn: [
                "`Secure`",
                "`true` (production / HTTPS)",
                "Network eavesdropping over plaintext HTTP connections",
              ],
            },
            {
              cellsAr: [
                "`SameSite`",
                "`\"lax\"` (أو `\"strict\"` للعمليات الحساسة)",
                "هجمات تزوير الطلبات عبر المواقع (CSRF) في طلبات `POST` الخارجية",
              ],
              cellsEn: [
                "`SameSite`",
                "`\"lax\"` (or `\"strict\"` for high-risk flows)",
                "Cross-Site Request Forgery (CSRF) on cross-origin state-changing requests",
              ],
            },
            {
              cellsAr: [
                "`Path` & `Expires`",
                "`\"/\"` مع مدة محدودة واضحة",
                "بقاء الجلسات صالحة للأبد أو تسرّبها لنطاقات غير مقصودة",
              ],
              cellsEn: [
                "`Path` & `Expires`",
                "`\"/\"` with bounded TTL",
                "Indefinite session persistence and unintended path scoping",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "طبقة الوصول للبيانات (`DAL`) وتوحيد التحقق لكل طلب بـ `cache(verifySession)`",
          en: "The Data Access Layer (`DAL`) and per-request `cache(verifySession)`",
        },
        paragraphs: {
          ar: [
            "تُعدّ **طبقة الوصول للبيانات (DAL)** هي البوابة الوحيدة المصرّح لها بقراءة بيانات المستخدم الخاصة. نبدأ ملف `src/lib/dal.ts` بالسطر `import \"server-only\"` حتى يُفشل المجمّع البناء فورًا إذا حاول أي مطوّر استيراده عن طريق الخطأ داخل مكوّن عميل (`\"use client\"`).",
            "بالتفاف `verifySession` داخل **`cache()`** من مكتبة `react`، يصبح استدعاؤها في شريط التنقل وفي الصفحة وفي ثلاثة مكوّنات خادم متداخلة مجانيًا تقريبًا: يُنفَّذ استعلام قاعدة البيانات مرة واحدة في بداية الطلب وتُعاد نفس النتيجة المخبّأة لبقية شجرة التصيير للطلب نفسه، ثم تُمسح تلقائيًا بنهاية الطلب.",
          ],
          en: [
            "The **Data Access Layer (DAL)** serves as the single authorized gateway to private application data. Guarding `src/lib/dal.ts` with `import \"server-only\"` causes a build-time error if any developer accidentally imports it into a `\"use client\"` module.",
            "Wrapping `verifySession` in React's **`cache()`** deduplicates work within a single server render pass: whether two or ten Server Components call `await verifySession()`, the cookie lookup and database check run exactly once for that request and are discarded once the response finishes.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/lib/dal.ts
import "server-only";
import crypto from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { SESSION_COOKIE_NAME } from "@/lib/session";

export type VerifiedSession = {
  userId: string;
  role: "student" | "instructor" | "admin";
};

// Memoized per HTTP request via React.cache() — zero cross-request sharing
export const verifySession = cache(async (): Promise<VerifiedSession | null> => {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  const session = await db.session.findUnique({
    where: { tokenHash },
    select: {
      expiresAt: true,
      user: {
        select: { id: true, role: true },
      },
    },
  });

  if (!session || session.expiresAt <= new Date()) {
    return null;
  }

  return {
    userId: session.user.id,
    role: session.user.role,
  };
});

export async function requireSession(loginPath = "/en/login"): Promise<VerifiedSession> {
  const session = await verifySession();
  if (!session) {
    redirect(loginPath);
  }
  return session;
}`,
          explanation: {
            ar: "تحمي `import \"server-only\"` الملف من الوصول للعميل، بينما توحّد `cache(verifySession)` استعلام الجلسة لكل طلب HTTP وتوفّر `requireSession()` مسارًا آمنًا للصفحات المحمية.",
            en: "`import \"server-only\"` blocks client imports at build time, `cache(verifySession)` deduplicates session lookups per request, and `requireSession()` enforces login on protected views.",
          },
          expectedOutput:
            "Multiple Server Components calling `await verifySession()` within one render trigger only a single DB query and return `{ userId, role }` or `null`.",
        },
      },
      {
        title: {
          ar: "إسقاط DTO الصريح لمنع تسرب الحقول الحساسة إلى مكوّنات العميل",
          en: "Explicit DTO projection to prevent sensitive field leaks to Client Components",
        },
        paragraphs: {
          ar: [
            "في Next.js App Router، كل خاصية تمرَّر من Server Component إلى Client Component تُسلسَل نصيًا ضمن استجابة RSC وتصل إلى المتصفح. إذا استعلمت عن `const user = await db.user.findUnique({ where: { id } })` دون `select` صريح ومرّرت `user` إلى `<ProfileHeader user={user} />`، فستجد `user.passwordHash` و`user.emailVerificationToken` و`user.phone` مكشوفة في حزمة الشبكة حتى لو لم يعرض المكوّن سوى `user.displayName`!",
            "المعيار الهندسي الصارم هو **إسقاط DTO الصريح (Explicit DTO Projection)** داخل طبقة DAL: اختر الأعمدة المطلوبة فقط في استعلام قاعدة البيانات، ثم أرجع كائنًا جديدًا محدد النوع (`UserProfileDto`) يحوي الحقول المسموح بعرضها للعميل حصريًا. بهذه الطريقة يصبح من المستحيل بنيويًا أن يعبر حقل سري جديد أُضيف لاحقًا إلى جدول `users` نحو المتصفح.",
          ],
          en: [
            "In the App Router, every prop crossing from a Server Component to a Client Component is serialized into the RSC payload sent to the browser. Fetching `const user = await db.user.findUnique({ where: { id } })` without an explicit projection and passing `user` into `<ProfileHeader user={user} />` ships `passwordHash`, `resetToken`, and private columns over the wire even if the component only renders `user.displayName`.",
            "The gold standard is **Explicit DTO Projection** inside the DAL: select only the required columns in your database query and map the result into a narrow TypeScript DTO (`UserProfileDto`). Even if a teammate later adds a sensitive column to the `users` table, it can never leak across the client boundary.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/lib/dal.ts (continued)
import "server-only";
import { db } from "@/lib/db";
import { verifySession } from "@/lib/dal";

export type UserProfileDto = {
  id: string;
  displayName: string;
  role: "student" | "instructor" | "admin";
  // Explicitly excludes: passwordHash, mfaSecret, emailVerificationToken, internalNotes
};

export async function getCurrentUserDto(): Promise<UserProfileDto | null> {
  const session = await verifySession();
  if (!session) return null;

  const record = await db.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      displayName: true,
      role: true,
    },
  });

  if (!record) return null;

  // Explicit DTO projection guarantees no extra ORM fields can cross to Client Components
  return {
    id: record.id,
    displayName: record.displayName,
    role: record.role,
  };
}`,
          explanation: {
            ar: "يفرض `select` الصريح وإرجاع كائن `UserProfileDto` جديد جدار عزل مزدوج يمنع وصول أي حقل حساس إلى مكوّنات العميل.",
            en: "Combining an explicit database `select` with a manually constructed `UserProfileDto` ensures sensitive fields can never cross into Client Components.",
          },
          expectedOutput:
            "Serializes strictly `{ id, displayName, role }` into the RSC payload—`passwordHash` and private columns never leave the database or server memory.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "ضابط أمني: كعكات `HttpOnly` وإسقاط DTO الصريح إلزاميان",
            en: "Security mandate: `HttpOnly` session cookies and explicit DTO projection",
          },
          body: {
            ar: "لا تخزّن رموز الجلسة أبدًا في `localStorage` أو في ملف تعريف ارتباط بلا `HttpOnly`، ولا تمرّر سجلات قاعدة البيانات الخام مباشرة إلى مكوّنات العميل (`\"use client\"`). احمِ ملفات `DAL` بـ `import \"server-only\"`، وتجنّب تسجيل كلمات المرور أو رموز الجلسة أو ترويسات `Cookie` في سجلات التطبيق (`console.log` / logs).",
            en: "Never store session tokens in `localStorage` or non-`HttpOnly` cookies, and never pass raw ORM rows directly to Client Components. Guard every DAL module with `import \"server-only\"`, project narrow DTOs explicitly, and never log passwords, session tokens, or raw `Cookie` headers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تمرير كائن المستخدم الخام من قاعدة البيانات إلى مكوّن عميل (`\"use client\"`)",
          en: "Passing a raw ORM user object directly into a `\"use client\"` component",
        },
        body: {
          ar: "حتى لو لم يعرض مكوّن العميل سوى `user.name`، فإن جميع خصائص الكائن (مثل `passwordHash` أو `apiKey` أو `email`) تُسلسَل وتُرسل إلى المتصفح في حمولة RSC. استخدم دائمًا استعلام `select` محددًا وإسقاط DTO صريحًا داخل `DAL`.",
          en: "Even if a Client Component only renders `user.name`, every property on the passed object (such as `passwordHash`, `apiKey`, or private tokens) is serialized into the browser RSC payload. Always project a minimal DTO inside your DAL.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "التحقق من المصادقة داخل `layout.tsx` فقط دون التحقق في `page.tsx` و`DAL`",
          en: "Checking authentication only in `layout.tsx` instead of `page.tsx` and the `DAL`",
        },
        body: {
          ar: "في App Router لا يُعاد تصيير `layout.tsx` عند كل تنقل بين الصفحات الشقيقة بفضل التصيير الجزئي (Partial Rendering). إذا انتهت الجلسة أثناء التنقل بين مسارين يشتركان في نفس التخطيط، فلن يُعيد التخطيط تشغيل فحص المصادقة. نفّذ `verifySession()` داخل `DAL` وفي كل صفحة وإجراء خادم يطلب بيانات محمية.",
          en: "Because of Partial Rendering, `layout.tsx` does not re-render on every navigation between sibling routes. If a session expires mid-navigation, a layout-only check will not re-run. Always call `verifySession()` in the DAL and inside every protected page and Server Action.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إنشاء نقطة بدء OAuth تولّد `state` مشفّرًا وتضبط ملف تعريف ارتباط `HttpOnly`",
          en: "Exercise 1: Author an OAuth start Route Handler generating a cryptographic `state` cookie",
        },
        prompt: {
          ar: "اكتب ملف `src/app/api/auth/oauth/start/route.ts` يولّد قيمة `state` عشوائية بطول 32 بايت (`base64url`)، ويحفظها في ملف تعريف ارتباط `HttpOnly` + `Secure` + `SameSite=Lax` صالحة لمدة 10 دقائق، ثم يوجّه المتصفح إلى رابط مزوّد الهوية.",
          en: "Write `src/app/api/auth/oauth/start/route.ts` that generates a 32-byte `base64url` `state` token, stores it in a 10-minute `HttpOnly`/`Secure`/`SameSite=Lax` cookie, and redirects the browser to the OAuth provider authorization endpoint.",
        },
        requirements: {
          ar: [
            "استخدم `crypto.randomBytes(32).toString(\"base64url\")` لتوليد `state`.",
            "اقرأ `OAUTH_CLIENT_ID` و`OAUTH_REDIRECT_URI` من `process.env` دون تضمين أي سر في الشيفرة.",
            "اضبط ملف تعريف الارتباط بـ `httpOnly: true` و`sameSite: \"lax\"` و`maxAge: 600` و`path: \"/api/auth/oauth/callback\"`.",
          ],
          en: [
            "Generate `state` using `crypto.randomBytes(32).toString(\"base64url\")`.",
            "Read `OAUTH_CLIENT_ID` and `OAUTH_REDIRECT_URI` from `process.env` without hardcoding secrets.",
            "Set the cookie with `httpOnly: true`, `sameSite: \"lax\"`, `maxAge: 600`, and `path: \"/api/auth/oauth/callback\"`.",
          ],
        },
        hint: {
          ar: "تقييد `path` على مسار العودة `/api/auth/oauth/callback` يقلّص تعرض ملف تعريف الارتباط المؤقتة لبقية مسارات التطبيق.",
          en: "Scoping the cookie `path` strictly to `/api/auth/oauth/callback` minimizes unnecessary cookie transmission across other routes.",
        },
        solution: {
          language: "typescript",
          code: `// src/app/api/auth/oauth/start/route.ts
import crypto from "node:crypto";
import { NextResponse } from "next/server";

export async function GET(): Promise<NextResponse> {
  const clientId = process.env.OAUTH_CLIENT_ID;
  const redirectUri = process.env.OAUTH_REDIRECT_URI;
  const authorizeEndpoint = process.env.OAUTH_AUTHORIZE_URL;

  if (!clientId || !redirectUri || !authorizeEndpoint) {
    return NextResponse.json(
      { error: "OAuth provider is not configured." },
      { status: 500 },
    );
  }

  const state = crypto.randomBytes(32).toString("base64url");
  const authorizeUrl = new URL(authorizeEndpoint);
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", redirectUri);
  authorizeUrl.searchParams.set("response_type", "code");
  authorizeUrl.searchParams.set("scope", "openid email profile");
  authorizeUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authorizeUrl);
  response.cookies.set("oauth_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/auth/oauth/callback",
    maxAge: 600,
  });

  return response;
}`,
          explanation: {
            ar: "يربط المسار قيمة `state` العشوائية بملف تعريف ارتباط `HttpOnly` محصورة في مسار العودة لمدة 10 دقائق، ويمنع تضمين أي أسرار في الشيفرة.",
            en: "Binds the cryptographic `state` nonce to a 10-minute callback-scoped `HttpOnly` cookie and reads provider configuration strictly from environment variables.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة DAL لإرجاع سجل التحاقات الطالب كـ DTO مع فحص الملكية",
          en: "Exercise 2: Author a DAL query returning student enrollments as a strict DTO",
        },
        prompt: {
          ar: "اكتب دالة `getMyEnrollmentsDto()` داخل `src/lib/dal.ts` تستدعي `verifySession()` وتجلب فقط التحاقات المستخدم الحالي مع إسقاط الحقول الآمنة فقط (`courseSlug` و`progressPercent` و`updatedAtIso`) دون كشف أي بيانات دفع أو ملاحظات داخلية.",
          en: "Write `getMyEnrollmentsDto()` inside `src/lib/dal.ts` that calls `verifySession()`, queries only the authenticated user's enrollments, and projects strictly `{ courseSlug, progressPercent, updatedAtIso }` with no billing or internal fields.",
        },
        requirements: {
          ar: [
            "احمِ الملف بـ `import \"server-only\"`.",
            "أرجع `null` (أو استدعِ `requireSession`) إذا لم تكن هناك جلسة صالحة.",
            "قيّد الاستعلام بـ `where: { userId: session.userId }` و`select` صريح.",
            "حوّل `Date` إلى سلسلة ISO نصية قابلة للتسلسل النظيف نحو مكوّنات العميل.",
          ],
          en: [
            "Guard the module with `import \"server-only\"`.",
            "Reject unauthenticated callers via `verifySession()`.",
            "Scope the query with `where: { userId: session.userId }` and an explicit `select`.",
            "Convert `Date` fields to ISO strings for clean serialization across the Client boundary.",
          ],
        },
        hint: {
          ar: "استخدم `.map(...)` على نتيجة الاستعلام لبناء مصفوفة `EnrollmentDto[]` صريحة حتى يضمن TypeScript عدم تسرّب أي خاصية إضافية.",
          en: "Map the selected rows explicitly into `EnrollmentDto[]` objects so TypeScript guarantees only approved properties are returned.",
        },
        solution: {
          language: "typescript",
          code: `import "server-only";
import { db } from "@/lib/db";
import { verifySession } from "@/lib/dal";

export type EnrollmentDto = {
  courseSlug: string;
  progressPercent: number;
  updatedAtIso: string;
};

export async function getMyEnrollmentsDto(): Promise<EnrollmentDto[] | null> {
  const session = await verifySession();
  if (!session) return null;

  const rows = await db.enrollment.findMany({
    where: { userId: session.userId },
    select: {
      courseSlug: true,
      progressPercent: true,
      updatedAt: true,
    },
    orderBy: { updatedAt: "desc" },
  });

  return rows.map((row) => ({
    courseSlug: row.courseSlug,
    progressPercent: row.progressPercent,
    updatedAtIso: row.updatedAt.toISOString(),
  }));
}`,
          explanation: {
            ar: "تقصر الدالة الوصول على التحاقات صاحب الجلسة فقط، وتُرجع كائن DTO مسطحًا خاليًا من أي أعمدة حساسة.",
            en: "Enforces ownership via `session.userId` and returns a flat, explicitly projected `EnrollmentDto[]` safe for Client Components.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خزّن رموز الجلسة حصريًا في كعكات `HttpOnly` و`Secure` و`SameSite=Lax`، ولا تستخدم `localStorage` أبدًا لرموز المصادقة.",
      "احمِ تدفق OAuth من هجمات Login CSRF بتوليد `state` عشوائي مشفّر والتحقق منه بمقارنة ثابتة الزمن ثم حذفه فورًا.",
      "اعزل الوصول للبيانات داخل طبقة `DAL` محمية بـ `import \"server-only\"` وغلف `verifySession` بـ `React.cache()` لتجنّب تكرار الاستعلامات داخل الطلب الواحد.",
      "طبّق إسقاط DTO الصريح دائمًا حتى لا تتسرب الحقول السرية (مثل `passwordHash`) ضمن حمولة RSC إلى مكوّنات العميل.",
      "لا تعتمد على `layout.tsx` وحده للمصادقة لأن التخطيطات لا تُعاد تصييرها في كل تنقل جزئي بين الصفحات الشقيقة.",
    ],
    takeawaysEn: [
      "Store session tokens strictly in `HttpOnly`, `Secure`, `SameSite=Lax` cookies—never in `localStorage`.",
      "Defend OAuth callbacks against Login CSRF with a cryptographic `state` token verified in constant time and deleted after single use.",
      "Centralize data access in a `server-only` DAL and wrap `verifySession` with `React.cache()` for per-request memoization.",
      "Enforce explicit DTO projection so sensitive database columns never leak into RSC payloads or Client Components.",
      "Never place auth checks solely in `layout.tsx`, as Partial Rendering keeps layouts mounted across sibling navigations.",
    ],
    glossary: [
      {
        term: "Data Access Layer (`DAL`)",
        definition: {
          ar: "طبقة خادم مركزية محمية بـ `server-only` تجمع التحقق من الجلسة والتفويض واستعلامات قاعدة البيانات وإسقاط DTO في مكان واحد قابل للتدقيق.",
          en: "A centralized `server-only` server module encapsulating session verification, authorization checks, database queries, and DTO projection.",
        },
      },
      {
        term: "`HttpOnly` Cookie",
        definition: {
          ar: "ملف تعريف ارتباط HTTP لا يمكن لشيفرة JavaScript في المتصفح (`document.cookie`) قراءتها أو تعديلها، مما يحمي رموز الجلسة من السرقة عبر XSS.",
          en: "An HTTP cookie inaccessible to browser JavaScript (`document.cookie`), protecting session tokens from XSS exfiltration.",
        },
      },
      {
        term: "OAuth `state` Parameter",
        definition: {
          ar: "قيمة عشوائية مشفّرة تُربط بجلسة المتصفح قبل التوجيه لمزوّد OAuth وتُتحقق عند العودة لمنع هجمات Login CSRF.",
          en: "A high-entropy anti-CSRF nonce bound to the user's browser before OAuth redirection and verified upon callback.",
        },
      },
      {
        term: "`React.cache()`",
        definition: {
          ar: "دالة في React تحفظ نتيجة دالة خادم مؤقتًا طوال عمر طلب HTTP واحد فقط لمنع تكرار الاستعلامات عبر المكوّنات المتداخلة.",
          en: "A React server utility that memoizes function results strictly for the lifetime of a single HTTP request across nested Server Components.",
        },
      },
      {
        term: "DTO (Data Transfer Object)",
        definition: {
          ar: "كائن مصفّى ومحدد الحقول يُبنى صراحةً لنقل الحد الأدنى اللازم من البيانات إلى الواجهة دون كشف بنية قاعدة البيانات أو الحقول الحساسة.",
          en: "An explicitly projected, minimal object containing only UI-safe fields so sensitive database columns never cross the Client Component boundary.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Complete Server Component + DAL + DTO pattern in Next.js 15/16
// File: src/app/[locale]/dashboard/page.tsx
import { redirect } from "next/navigation";
import { getCurrentUserDto } from "@/lib/dal";

interface DashboardPageProps {
  params: Promise<{ locale: string }>;
}

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params;
  // Calls cached verifySession() + explicit DTO projection inside DAL
  const user = await getCurrentUserDto();

  if (!user) {
    redirect(\`/\${locale}/login\`);
  }

  return (
    <main className="mx-auto max-w-4xl space-y-4 p-6">
      <h1 className="text-2xl font-bold text-slate-900">
        Welcome back, {user.displayName}
      </h1>
      <p className="text-sm text-slate-600">
        Account role: <span className="font-mono">{user.role}</span>
      </p>
    </main>
  );
}`,
    quiz: [
      {
        questionAr:
          "ما الفائدة الأساسية من تغليف الدالة `verifySession` بـ `cache()` من مكتبة `react` داخل طبقة `DAL`؟",
        questionEn:
          "What is the primary benefit of wrapping `verifySession` with React's `cache()` inside the DAL?",
        optionsAr: [
          "مشاركة جلسة المستخدم نفسه بين جميع زوار الموقع لتقليل الحمل",
          "توحيد نتيجة التحقق من الجلسة طوال طلب HTTP واحد فقط بحيث لا تتكرر استعلامات قاعدة البيانات عند استدعائها من عدة Server Components",
          "تخزين رمز الجلسة تلقائيًا داخل `localStorage` في المتصفح",
          "إلغاء الحاجة إلى التحقق من انتهاء صلاحية الجلسة",
        ],
        optionsEn: [
          "Sharing one user's session across all site visitors to reduce load",
          "Memoizing session verification for the duration of a single HTTP request so multiple Server Components do not repeat DB lookups",
          "Automatically persisting the session token in browser `localStorage`",
          "Eliminating the need to check session expiration",
        ],
        answer: 1,
        explanationAr:
          "تعمل `React.cache()` على نطاق الطلب الواحد فقط (Per-Request Memoization)، فتمنع تكرار استعلام الجلسة داخل نفس شجرة التصيير دون أي تسرب بين المستخدمين.",
        explanationEn:
          "`React.cache()` scopes memoization strictly to a single server request, deduplicating session lookups across components without cross-user sharing.",
      },
      {
        questionAr:
          "ما الهجوم الذي يمنعه التحقق من معامل `state` المحفوظ في ملف تعريف ارتباط `HttpOnly` أثناء مسار عودة OAuth؟",
        questionEn:
          "Which attack is mitigated by validating an `HttpOnly`-cookie-bound `state` parameter in an OAuth callback?",
        optionsAr: [
          "هجوم حقن SQL في استعلامات PostgreSQL",
          "هجوم تزوير تسجيل الدخول عبر المواقع (OAuth Login CSRF)",
          "هجوم تضخيم حزمة CSS في Tailwind",
          "تجاوز حجم الذاكرة المخبّأة في المتصفح",
        ],
        optionsEn: [
          "SQL injection against PostgreSQL queries",
          "OAuth Login Cross-Site Request Forgery (Login CSRF)",
          "Tailwind CSS bundle bloat",
          "Browser cache quota exhaustion",
        ],
        answer: 1,
        explanationAr:
          "يربط معامل `state` العشوائي طلب البدء بمتصفح المستخدم نفسه، فيمنع المهاجم من إجبار الضحية على إتمام تسجيل الدخول إلى حساب يخص المهاجم.",
        explanationEn:
          "A cryptographic `state` binds the authorization request to the initiating browser, stopping attackers from forcing a victim into the attacker's account via Login CSRF.",
      },
      {
        questionAr:
          "لماذا يُعدّ إسقاط DTO الصريح (Explicit DTO Projection) ضروريًا عند تمرير البيانات من Server Component إلى Client Component؟",
        questionEn:
          "Why is explicit DTO projection critical when passing data from a Server Component to a Client Component?",
        optionsAr: [
          "لأن Client Components لا تقبل الكائنات التي تحتوي على أكثر من ثلاث خصائص",
          "لأن Next.js يُسلسِل كافة خصائص الكائن الممرّر إلى المتصفح ضمن حمولة RSC، مما قد يسرّب حقولًا سرية مثل `passwordHash` حتى لو لم تُعرض في الواجهة",
          "لأن `JSON.stringify` لا يعمل على الخادم في Node.js 22",
          "لأن `server-only` يحذف جميع الحقول النصية تلقائيًا",
        ],
        optionsEn: [
          "Because Client Components reject objects with more than three properties",
          "Because Next.js serializes every property on the passed object into the browser RSC payload, risking exposure of sensitive fields like `passwordHash` even if never rendered",
          "Because `JSON.stringify` is unavailable in Node.js 22",
          "Because `server-only` automatically strips all string fields",
        ],
        answer: 1,
        explanationAr:
          "كل خاصية تعبر حدود `\"use client\"` تصبح جزءًا من الاستجابة المرسلة للمتصفح؛ لذا يحصر إسقاط DTO البيانات بالحقول العامة المطلوبة للعرض فقط.",
        explanationEn:
          "Every property crossing the `\"use client\"` boundary is sent over the network in the RSC payload; explicit DTO projection guarantees sensitive columns never leave the server.",
      },
      {
        questionAr:
          "ما مجموعة السمات الصحيحة لملف تعريف ارتباط الجلسة (Session Cookie) في بيئة إنتاج تعمل عبر HTTPS؟",
        questionEn:
          "Which set of cookie attributes is recommended for a production session cookie over HTTPS?",
        optionsAr: [
          "`httpOnly: false`, `secure: false`, `sameSite: \"none\"`",
          "`httpOnly: true`, `secure: true`, `sameSite: \"lax\"`, مع `path: \"/\"` وتاريخ انتهاء محدد",
          "حفظ الرمز في `localStorage` مع ترويسة `X-Powered-By`",
          "`httpOnly: true` فقط دون `secure` أو `sameSite` أو تاريخ انتهاء",
        ],
        optionsEn: [
          "`httpOnly: false`, `secure: false`, `sameSite: \"none\"`",
          "`httpOnly: true`, `secure: true`, `sameSite: \"lax\"`, with `path: \"/\"` and a bounded expiration",
          "Storing the token in `localStorage` with an `X-Powered-By` header",
          "`httpOnly: true` alone without `secure`, `sameSite`, or expiration",
        ],
        answer: 1,
        explanationAr:
          "تجمع هذه السمات بين منع سرقة الرمز عبر JavaScript (`httpOnly`)، وحماية النقل (`secure`)، والحد من CSRF (`sameSite: \"lax\"`)، وتحديد عمر الجلسة.",
        explanationEn:
          "Combining `httpOnly`, `secure`, `sameSite: \"lax\"`, `path: \"/\"`, and an explicit expiration protects against XSS theft, plaintext interception, CSRF, and indefinite sessions.",
      },
    ],
  },
  {
    slug: "nextjs-i18n-rtl-localization",
    titleAr: "التدويل `i18n` ودعم `RTL/LTR` في App Router",
    titleEn: "Internationalization (`i18n`) and RTL/LTR in App Router",
    summaryAr:
      "بناء تطبيقات ثنائية ومتعددة اللغات (عربي RTL وإنجليزي LTR) على مستوى جامعي وإنتاجي في Next.js 15/16 App Router: هيكلة التوجيه الديناميكي `/[locale]` مع فحص `params` غير المتزامنة (`Promise<{ locale: string }>`), وتوليد اللغات مسبقًا عبر `generateStaticParams`، وضبط `<html lang dir=\"rtl\" | \"ltr\">` ديناميكيًا في تخطيط الجذر، واستخدام خصائص CSS/Tailwind المنطقية (`ms-*` و`ps-*` و`text-start` و`border-e`) لضمان انعكاس التخطيط تلقائيًا دون تكرار، وتحسين SEO متعدد اللغات عبر `generateMetadata` و`alternates.canonical` و`alternates.languages`، مع ضابط أمني صارم بقائمة بيضاء للغات ضد التحويل المفتوح وتجاوز المسار.",
    summaryEn:
      "Engineering production-grade multilingual (`ar` RTL and `en` LTR) applications in the Next.js 15/16 App Router: structuring `/[locale]` routes with async `params`, statically prerendering locales via `generateStaticParams`, setting `<html lang dir=\"rtl\" | \"ltr\">` accurately in the root locale layout, authoring direction-agnostic UIs with Tailwind CSS logical properties (`ms-*`, `ps-*`, `text-start`, `border-e`), generating localized SEO metadata with `generateMetadata` (`alternates.canonical` and `alternates.languages` / `hreflang`), and enforcing a strict locale allowlist against open redirects and dictionary path traversal.",
    duration: "105 دقيقة",
    source: "https://nextjs.org/docs/app/guides/internationalization",
    prerequisitesAr: [
      "إلمام بالمسارات الديناميكية و`generateStaticParams` و`generateMetadata` في Next.js App Router.",
      "معرفة أساسية بـ Tailwind CSS ووسوم HTML الدلالية وإمكانية الوصول (Accessibility).",
    ],
    prerequisitesEn: [
      "Familiarity with dynamic segments, `generateStaticParams`, and `generateMetadata` in the App Router.",
      "Working knowledge of Tailwind CSS utilities and semantic HTML accessibility.",
    ],
    objectivesAr: [
      "تصميم هيكل مسارات `/[locale]` نظيف في Next.js 15/16 مع التعامل الصحيح مع `params: Promise<{ locale: string }>` وتوليد اللغات الثابت بـ `generateStaticParams`.",
      "ضبط سمتَي `lang` و`dir` (`\"rtl\"` للعربية و`\"ltr\"` للإنجليزية) على عنصر `<html>` وتحميل قواميس الترجمة على الخادم دون تضخيم حزمة العميل.",
      "بناء واجهات مرنة تعمل في RTL وLTR تلقائيًا باستخدام خصائص Tailwind المنطقية (`ms-*` و`me-*` و`ps-*` و`pe-*` و`text-start` و`border-s`/`border-e`) بدلاً من الخصائص الفيزيائية (`ml-*`/`pl-*`/`text-left`).",
      "توليد بيانات وصفية مترجمة وروابط `canonical` و`hreflang` (`alternates.languages`) عبر `generateMetadata`، مع تأمين قيمة `[locale]` بقائمة بيضاء صارمة.",
    ],
    objectivesEn: [
      "Architect a `/[locale]` App Router tree in Next.js 15/16 handling async `params: Promise<{ locale: string }>` and prerendering locales via `generateStaticParams`.",
      "Configure `<html lang dir=\"rtl\" | \"ltr\">` dynamically and load typed translation dictionaries on the server without bloating the client bundle.",
      "Craft bidirectional RTL/LTR layouts using CSS/Tailwind logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `border-s`/`border-e`) instead of physical `left`/`right` utilities.",
      "Produce localized `generateMetadata` outputs with `alternates.canonical` and `alternates.languages` (`hreflang`), while enforcing a strict locale allowlist against path traversal and open redirects.",
    ],
    explanationAr: [
      "في Next.js App Router، يُعدّ النمط المعياري للتدويل (`i18n`) هو وضع مجلد ديناميكي **`app/[locale]/`** في أعلى شجرة المسارات بحيث يحمل كل عنوان URL لغته صراحةً مثل `/ar/courses` و`/en/courses`. يمنح هذا التصميم ثلاث مزايا جوهرية: أولًا، يصبح كل رابط قابلًا للمشاركة والفهرسة المستقلة في محركات البحث؛ ثانيًا، يستطيع تخطيط `app/[locale]/layout.tsx` تعيين سمتَي **`<html lang={locale} dir={dir}>`** مباشرة من الخادم في HTML الأولي دون أي وميض تخطيط (Layout Shift / Direction Flash) في المتصفح؛ ثالثًا، يمكن تحميل قاموس الترجمة المطلوب داخل مكوّنات الخادم فقط بحيث لا يضطر المستخدم العربي أبدًا إلى تنزيل نصوص اللغة الإنجليزية أو العكس.",
      "في Next.js 15 و16، تأتي الخاصية `params` في الصفحات والتخطيطات و`generateMetadata` كـ `Promise` يجب انتظارها بـ `await params`. كما تتيح الدالة **`generateStaticParams()`** تصدير قائمة اللغات المدعومة (`[{ locale: \"ar\" }, { locale: \"en\" }]`) ليتمكّن Next.js من التوليد الثابت المسبق (Static Prerendering) لجميع الصفحات العامة بكلتا اللغتين وقت البناء. وعندما يطلب زائر لغة غير مدعومة مثل `/fr/courses`، نتحقق فورًا من القائمة البيضاء ونستدعي `notFound()` لإرجاع `404` نظيف بدلًا من محاولة تحميل ملف قاموس غير موجود.",
      "الانتقال السلس بين العربية (`dir=\"rtl\"`) والإنجليزية (`dir=\"ltr\"`) لا يتطلب كتابة ملفي CSS منفصلين، بل يعتمد على **خصائص CSS المنطقية (CSS Logical Properties)** المدعومة أصالةً في Tailwind CSS. بدلًا من الخصائص الفيزيائية الثابتة مثل `ml-4` و`pr-6` و`text-left` و`border-r` (التي تنكسر بصريًا في العربية)، نستخدم نظائرها المنطقية: **`ms-4`** (`margin-inline-start`) و**`pe-6`** (`padding-inline-end`) و**`text-start`** و**`border-e`** (`border-inline-end`). أما الأيقونات الاتجاهية (مثل أسهم «التالي/السابق») فتُعكس بسهولة عبر المعدّل `rtl:rotate-180`، بينما تبقى الأرقام البرمجية ومقاطع الشيفرة (`<code>` و`<pre>`) بسمة `dir=\"ltr\"` حتى لا تتبعثر علامات الترقيم والأقواس.",
      "أخيرًا، يكتمل التدويل الإنتاجي عبر **البيانات الوصفية المحلية (`generateMetadata`)** و**الأمان**: يجب أن تعرّف كل صفحة عنوانًا ووصفًا مترجمَين مع كائن `alternates` يحدّد الرابط القياسي `canonical` للغة الحالية وروابط البدائل `languages` (`ar` و`en` و`x-default`) لتوليد وسوم `<link rel=\"alternate\" hreflang=\"...\">` القياسية. ومن الناحية الأمنية، يشكّل معامل `[locale]` مدخلًا قادمًا من المستخدم عبر URL؛ لذلك فإن حصره في قائمة بيضاء ثابتة يمنع ثغرتين خطيرتين: **تجاوز المسار (Path Traversal)** عند تحميل ملفات القواميس ديناميكيًا، و**التحويل المفتوح (Open Redirect)** عند تبديل اللغة في شريط التنقل.",
    ],
    explanationEn: [
      "In the Next.js App Router, the canonical internationalization (`i18n`) architecture places a top-level **`app/[locale]/`** dynamic segment around routes so every URL encodes its locale explicitly (`/ar/courses`, `/en/courses`). This yields three architectural benefits: every localized URL is shareable and independently indexable by search engines; `app/[locale]/layout.tsx` renders `<html lang={locale} dir={dir}>` directly in the initial server HTML with zero direction flicker; and translation dictionaries load strictly on the server so Arabic readers never download English dictionaries (and vice versa).",
      "In Next.js 15 and 16, `params` in pages, layouts, and `generateMetadata` is asynchronous (`Promise<{ locale: string }>`). Exporting **`generateStaticParams()`** returning `[{ locale: \"ar\" }, { locale: \"en\" }]` allows Next.js to statically prerender public pages for every supported locale at build time. Any unsupported segment—such as `/fr/courses`—must be checked against a strict allowlist and rejected immediately with `notFound()`.",
      "Supporting both Arabic (`dir=\"rtl\"`) and English (`dir=\"ltr\"`) cleanly requires zero duplicated stylesheets when you adopt **CSS Logical Properties** via Tailwind CSS. Replace physical utilities (`ml-*`, `pr-*`, `text-left`, `border-r`) with logical equivalents: **`ms-*`** (`margin-inline-start`), **`pe-*`** (`padding-inline-end`), **`text-start`**, and **`border-e`** (`border-inline-end`). Directional icons (such as \"Next\" chevrons) flip cleanly with `rtl:rotate-180`, while source-code blocks (`<pre>`/`<code>`) explicitly set `dir=\"ltr\"` so punctuation and brackets never scramble in RTL paragraphs.",
      "Production localization finishes with **localized SEO metadata (`generateMetadata`)** and **security hardening**. Each localized route should emit translated `title`/`description` values alongside `alternates.canonical` and `alternates.languages` (`hreflang` links for `ar`, `en`, and `x-default`). Security-wise, `[locale]` is untrusted URL input: validating it strictly against a compile-time allowlist eliminates both **dictionary path traversal** and **open-redirect** bugs when switching languages.",
    ],
    sections: [
      {
        title: {
          ar: "مسار `/[locale]` وتوليد اللغات بـ `generateStaticParams` وضبط `<html lang dir>`",
          en: "`/[locale]` routing, `generateStaticParams`, and `<html lang dir>`",
        },
        paragraphs: {
          ar: [
            "في `src/app/[locale]/layout.tsx`، نستقبل `params` غير المتزامنة، ونتحقق من انتماء `locale` إلى القائمة البيضاء `LOCALES` عبر دالة حراسة النوع (`isValidLocale`). إذا لم تكن القيمة صالحة، نستدعي `notFound()` فورًا لمنع تصيير تخطيط مكسور أو تحميل قاموس عشوائي.",
            "بتصدير `generateStaticParams()` من التخطيط الجذري للغة، يُخبر المطور Next.js بكافة قيم `[locale]` الممكنة مسبقًا، كما يمكن ضبط `export const dynamicParams = false` إذا أردت أن يرفض الموجه أي لغة خارج القائمة تلقائيًا بـ `404`.",
          ],
          en: [
            "Inside `src/app/[locale]/layout.tsx`, await `params` and validate `locale` through a type-guard function (`isValidLocale`). If validation fails, invoke `notFound()` immediately before rendering HTML or loading dictionaries.",
            "Exporting `generateStaticParams()` from the locale root layout enumerates all supported locales for static prerendering; pairing it with `export const dynamicParams = false` instructs Next.js to automatically return `404` for any unlisted locale segment.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// src/lib/i18n.ts
export const SUPPORTED_LOCALES = ["ar", "en"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export function isValidLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

export function getDirection(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

// src/app/[locale]/layout.tsx
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  SUPPORTED_LOCALES,
  getDirection,
  isValidLocale,
} from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dir = getDirection(locale);

  return (
    <html lang={locale} dir={dir}>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}`,
          explanation: {
            ar: "يضبط التخطيط `lang` و`dir` مباشرة على `<html>` من الخادم، ويستخدم `generateStaticParams` مع `dynamicParams = false` لحصر التوجيه في `ar` و`en` فقط.",
            en: "Sets `lang` and `dir` directly on `<html>` on the server and pairs `generateStaticParams` with `dynamicParams = false` to restrict routing strictly to `ar` and `en`.",
          },
          expectedOutput:
            "`/ar/...` renders `<html lang=\"ar\" dir=\"rtl\">`, `/en/...` renders `<html lang=\"en\" dir=\"ltr\">`, and `/de/...` returns HTTP 404.",
        },
      },
      {
        title: {
          ar: "تحميل القواميس الآمن على الخادم والتخطيط ثنائي الاتجاه بخصائص Tailwind المنطقية",
          en: "Server-side dictionaries and bidirectional layouts with Tailwind logical properties",
        },
        paragraphs: {
          ar: [
            "بدلًا من استخدام `import(\`./dictionaries/\${locale}.json\`)` بقيمة نصية غير مفحوصة، استخدم **خريطة استيراد صريحة (Static Dictionary Map)** مفهرسة بـ `Record<Locale, () => Promise<Dictionary>>`. يضمن هذا النمط أمرين: فحص TypeScript الصارم لتطابق مفاتيح القاموسين العربي والإنجليزي، ومنع أي إمكانية لتجاوز المسار (Path Traversal) عند تحميل الملفات.",
            "على مستوى CSS، التزم بخصائص Tailwind المنطقية في كل مكوّن منذ السطر الأول: `ms-*` و`me-*` للهوامش الأفقية، `ps-*` و`pe-*` للحشوات، `border-s` و`border-e` للحدود الجانبية، و`text-start` و`text-end` لمحاذاة النص. وتذكّر عزل مقاطع الشيفرة وعناوين URL بسمة `dir=\"ltr\"` و`unicode-bidi: isolate` (`isolate`) لتجنب تداخل اتجاه النص ثنائي الاتجاه (BiDi).",
          ],
          en: [
            "Rather than dynamic template imports like `import(\`./dictionaries/\${locale}.json\`)`, use an **explicit static loader map** typed as `Record<Locale, () => Promise<Dictionary>>`. This guarantees strict key parity across dictionaries at compile time and makes path traversal structurally impossible.",
            "In your UI components, use Tailwind logical properties exclusively from day one: `ms-*`/`me-*` for inline margins, `ps-*`/`pe-*` for inline padding, `border-s`/`border-e` for side borders, and `text-start`/`text-end` for text alignment. Isolate inline code and URLs with `dir=\"ltr\"` so bidirectional text never scrambles punctuation.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// src/lib/dictionaries.ts
import "server-only";
import type { Locale } from "@/lib/i18n";

export type Dictionary = {
  nav: {
    courses: string;
    switchLocale: string;
  };
  lesson: {
    durationLabel: string;
    nextLesson: string;
  };
};

// Explicit static map — zero dynamic path interpolation
const DICTIONARIES: Record<Locale, () => Promise<Dictionary>> = {
  ar: () => import("@/dictionaries/ar.json").then((m) => m.default),
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return DICTIONARIES[locale]();
}

// src/components/LessonBanner.tsx — RTL/LTR logical styling
export function LessonBanner({
  title,
  command,
  nextLabel,
}: {
  title: string;
  command: string;
  nextLabel: string;
}) {
  return (
    <aside className="rounded-xl border border-slate-200 border-s-4 border-s-sky-600 bg-white p-5 text-start">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">
        <code
          dir="ltr"
          className="inline-block rounded bg-slate-100 px-2 py-0.5 font-mono text-xs text-slate-800"
        >
          {command}
        </code>
      </p>
      <div className="mt-4 flex items-center justify-end gap-2">
        <span className="ms-2 text-sm font-medium text-sky-700">{nextLabel}</span>
        <span aria-hidden="true" className="inline-block rtl:rotate-180">
          -&gt;
        </span>
      </div>
    </aside>
  );
}`,
          explanation: {
            ar: "تحمّل `DICTIONARIES` القاموس المطلوب فقط على الخادم بلا حقن مسارات، ويستخدم `LessonBanner` خصائص `border-s-4` و`text-start` و`ms-2` و`rtl:rotate-180` و`dir=\"ltr\"` للشيفرة.",
            en: "`DICTIONARIES` loads only the active locale on the server without dynamic path interpolation, while `LessonBanner` uses logical classes (`border-s-4`, `text-start`, `ms-2`, `rtl:rotate-180`) and `dir=\"ltr\"` for code.",
          },
          expectedOutput:
            "In Arabic (`dir=\"rtl\"`), the accent border appears on the right, text aligns right, the arrow flips left, and the CLI command still reads cleanly left-to-right.",
        },
        table: {
          title: {
            ar: "مقابلة خصائص Tailwind الفيزيائية بنظائرها المنطقية الداعمة لـ RTL/LTR",
            en: "Physical Tailwind utilities versus RTL/LTR-safe logical equivalents",
          },
          headers: {
            ar: ["الخاصية الفيزيائية (تجنّبها)", "الخاصية المنطقية (استخدمها)", "الخاصية CSS المكافئة"],
            en: ["Physical utility (avoid)", "Logical utility (prefer)", "Underlying CSS property"],
          },
          rows: [
            {
              cellsAr: ["`ml-4` / `mr-4`", "`ms-4` / `me-4`", "`margin-inline-start` / `margin-inline-end`"],
              cellsEn: ["`ml-4` / `mr-4`", "`ms-4` / `me-4`", "`margin-inline-start` / `margin-inline-end`"],
            },
            {
              cellsAr: ["`pl-6` / `pr-6`", "`ps-6` / `pe-6`", "`padding-inline-start` / `padding-inline-end`"],
              cellsEn: ["`pl-6` / `pr-6`", "`ps-6` / `pe-6`", "`padding-inline-start` / `padding-inline-end`"],
            },
            {
              cellsAr: ["`text-left` / `text-right`", "`text-start` / `text-end`", "`text-align: start` / `text-align: end`"],
              cellsEn: ["`text-left` / `text-right`", "`text-start` / `text-end`", "`text-align: start` / `text-align: end`"],
            },
            {
              cellsAr: ["`border-l` / `border-r`", "`border-s` / `border-e`", "`border-inline-start` / `border-inline-end`"],
              cellsEn: ["`border-l` / `border-r`", "`border-s` / `border-e`", "`border-inline-start` / `border-inline-end`"],
            },
            {
              cellsAr: ["`left-4` / `right-4`", "`start-4` / `end-4`", "`inset-inline-start` / `inset-inline-end`"],
              cellsEn: ["`left-4` / `right-4`", "`start-4` / `end-4`", "`inset-inline-start` / `inset-inline-end`"],
            },
          ],
        },
      },
      {
        title: {
          ar: "تحسين SEO متعدد اللغات عبر `generateMetadata` و`canonical` و`hreflang`",
          en: "Multilingual SEO with localized `generateMetadata`, `canonical`, and `hreflang`",
        },
        paragraphs: {
          ar: [
            "عند وجود نسختين من كل درس (`/ar/courses/nextjs` و`/en/courses/nextjs`)، تحتاج محركات البحث إلى إشارات صريحة تربط النسختين معًا وتمنع اعتبارهما محتوى مكررًا. يوفّر Next.js خاصية **`alternates`** داخل كائن `Metadata` المُرجَع من `generateMetadata` لتوليد كلٍ من `<link rel=\"canonical\">` ووسوم `<link rel=\"alternate\" hreflang=\"ar\">` و`hreflang=\"en\"` و`x-default` تلقائيًا.",
            "احرص على ضبط `metadataBase` مرة واحدة في التخطيط الجذري (`new URL(\"https://sanad.academy\")` أو عبر متغير بيئة عام موثوق) حتى يحوّل Next.js الروابط النسبية في `alternates` و`openGraph` إلى عناوين URL مطلقة صالحة كما تشترط معايير SEO.",
          ],
          en: [
            "When every lesson exists at both `/ar/courses/nextjs` and `/en/courses/nextjs`, search engines need explicit signals linking the localized variants so they are indexed properly rather than treated as duplicate content. Next.js `Metadata.alternates` automatically renders `<link rel=\"canonical\">` along with `hreflang` links for `ar`, `en`, and `x-default`.",
            "Configure `metadataBase` once in your root layout so Next.js resolves relative paths in `alternates` and `openGraph` into fully qualified absolute URLs required by crawlers.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/app/[locale]/courses/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";
import { getCourseMeta } from "@/lib/courses";

interface CoursePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const course = await getCourseMeta(slug);
  if (!course) {
    notFound();
  }

  const title = locale === "ar" ? course.titleAr : course.titleEn;
  const description =
    locale === "ar" ? course.descriptionAr : course.descriptionEn;

  return {
    title,
    description,
    alternates: {
      canonical: \`/\${locale}/courses/\${slug}\`,
      languages: {
        ar: \`/ar/courses/\${slug}\`,
        en: \`/en/courses/\${slug}\`,
        "x-default": \`/ar/courses/\${slug}\`,
      },
    },
    openGraph: {
      title,
      description,
      locale: locale === "ar" ? "ar_YE" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_YE"],
      url: \`/\${locale}/courses/\${slug}\`,
    },
  };
}`,
          explanation: {
            ar: "تولّد `generateMetadata` عنوانًا ووصفًا محليين مع روابط `canonical` و`hreflang` (`ar` و`en` و`x-default`) وترويسات OpenGraph متوافقة مع اللغة النشطة.",
            en: "`generateMetadata` produces localized titles, descriptions, `canonical`, `hreflang` (`ar`, `en`, `x-default`), and matching OpenGraph locale tags.",
          },
          expectedOutput:
            "Emits `<link rel=\"canonical\" href=\"https://.../ar/courses/nextjs\">` plus `<link rel=\"alternate\" hreflang=\"ar\" ...>`, `hreflang=\"en\"`, and `hreflang=\"x-default\"` in `<head>`.",
        },
      },
      {
        title: {
          ar: "أمن التدويل: القائمة البيضاء للغات ضد التحويل المفتوح وتجاوز المسار",
          en: "Localization security: strict locale allowlists against open redirects and path traversal",
        },
        paragraphs: {
          ar: [
            "يبدو مبدّل اللغة (Locale Switcher) ومسار حفظ تفضيل اللغة بسيطين، لكنهما مصدر متكرر لثغرتين أمنيتين: الأولى هي **التحويل المفتوح (Open Redirect)** عندما يستقبل مسار تبديل اللغة معاملًا مثل `/api/locale?lang=en&redirect=//evil.example` ويعيد توجيه المستخدم إليه دون فحص. والثانية هي **تجاوز المسار (Path Traversal)** إذا استُخدمت قيمة `locale` القادمة من المستخدم مباشرة داخل مسار نظام الملفات مثل `fs.readFile(\`dictionaries/\${locale}.json\`)`، مما يسمح بـ `locale=../../etc/passwd`.",
            "الحل جذري وبسيط: (1) تحقق دائمًا من اللغة ضد قائمة بيضاء ثابتة (`SUPPORTED_LOCALES`) وارفض أي قيمة خارجها، (2) استخدم خريطة استيراد ثابتة للقواميس بدل بناء مسارات الملفات بالربط النصي، (3) عند بناء رابط التبديل للغة الأخرى، استبدل المقطع الأول فقط من مسار نسبي منظّف يبدأ بـ `/` واحدة دون قبول روابط مطلقة أو `//`.",
          ],
          en: [
            "Locale switchers and locale-preference endpoints look deceptively simple, yet they frequently introduce two vulnerabilities: **Open Redirects** when a route like `/api/locale?lang=en&redirect=//evil.example` redirects to an unvalidated target, and **Path Traversal** when user-supplied `locale` strings are interpolated directly into filesystem reads such as `fs.readFile(\`dictionaries/\${locale}.json\`)`.",
            "Eliminate both risks structurally: (1) validate every locale against a fixed compile-time allowlist (`SUPPORTED_LOCALES`), (2) load dictionaries through a static lookup table rather than interpolated file paths, and (3) when switching locales, rewrite only the first segment of a strictly validated relative pathname.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/lib/locale-switcher.ts
import { isValidLocale, type Locale } from "@/lib/i18n";

export function buildSafeLocaleSwitchPath(
  currentPathname: string,
  targetLocale: string,
): string {
  // 1. Enforce strict allowlist on target locale
  if (!isValidLocale(targetLocale)) {
    return "/ar";
  }

  // 2. Reject protocol-relative URLs, backslashes, or external schemes
  if (
    !currentPathname.startsWith("/") ||
    currentPathname.startsWith("//") ||
    currentPathname.includes("\\\\")
  ) {
    return \`/\${targetLocale}\`;
  }

  const segments = currentPathname.split("/").filter(Boolean);
  const restSegments =
    segments.length > 0 && isValidLocale(segments[0])
      ? segments.slice(1)
      : segments;

  const safeRest = restSegments
    .filter((segment) => segment !== "." && segment !== "..")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return safeRest ? \`/\${targetLocale}/\${safeRest}\` : \`/\${targetLocale}\`;
}`,
          explanation: {
            ar: "تفحص الدالة اللغة المستهدفة مقابل القائمة البيضاء، وترفض `//` و`\\`، وتزيل مقاطع `.` و`..` قبل إعادة بناء المسار المحلي الآمن.",
            en: "Validates the target locale against the allowlist, rejects `//` and backslashes, strips dot-segments (`.`/`..`), and returns a safe same-origin localized path.",
          },
          expectedOutput:
            "`buildSafeLocaleSwitchPath(\"/ar/courses/nextjs\", \"en\")` returns `\"/en/courses/nextjs\"`; malicious inputs like `\"//evil.com\"` fall back safely to `\"/en\"`.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "ضابط أمني: لا تستخدم قيمة `[locale]` الخام في التحويل أو قراءة الملفات",
            en: "Security rule: never pass raw `[locale]` input into redirects or file paths",
          },
          body: {
            ar: "تحقق دائمًا من `[locale]` وملف تعريف ارتباط `NEXT_LOCALE` مقابل قائمة بيضاء صريحة (`[\"ar\", \"en\"]`)، واستخدم خريطة استيراد ثابتة للقواميس بدل بناء مسار ملف نصي، وتأكد من أن أي مسار عودة في مبدّل اللغة هو مسار نسبي آمن يبدأ بـ `/` واحدة فقط لمنع هجمات Open Redirect وPath Traversal.",
            en: "Always validate `[locale]` and `NEXT_LOCALE` cookies against a strict allowlist (`[\"ar\", \"en\"]`), load dictionaries via a static import map rather than dynamic file paths, and verify that locale-switch redirects resolve strictly to safe single-slash relative paths to block open redirects and path traversal.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام خصائص CSS فيزيائية (`ml-*` و`pl-*` و`text-left`) في تطبيق يدعم العربية",
          en: "Using physical CSS utilities (`ml-*`, `pl-*`, `text-left`) in an RTL/LTR app",
        },
        body: {
          ar: "الخصائص الفيزيائية لا تنعكس عند تبديل `dir=\"rtl\"`، فتظهر الحشوات والحدود الجانبية ومحاذاة النصوص مقلوبة أو ملتصقة بالحافة الخاطئة في الواجهة العربية. استخدم دائمًا الخصائص المنطقية (`ms-*` و`ps-*` و`text-start` و`border-s`/`border-e`).",
          en: "Physical properties do not mirror under `dir=\"rtl\"`, causing inverted margins, misaligned text, and broken borders in Arabic views. Always use logical utilities (`ms-*`, `ps-*`, `text-start`, `border-s`/`border-e`).",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان `await params` في Next.js 15/16 أو إهمال `dir=\"ltr\"` لمقاطع الشيفرة",
          en: "Forgetting `await params` in Next.js 15/16 or omitting `dir=\"ltr\"` on code blocks",
        },
        body: {
          ar: "في Next.js 15/16 أصبحت `params` كائن `Promise`؛ الوصول المباشر إلى `params.locale` دون `await` يفشل أو يُصدر تحذيرًا حرجًا. وبالتوازي، ترك مقاطع الشيفرة `<pre>` و`<code>` ترث `dir=\"rtl\"` يُشوّه ترتيب الأقواس وعلامات الترقيم؛ اجعلها `dir=\"ltr\"` دائمًا.",
          en: "In Next.js 15/16, `params` is a `Promise` that must be awaited before reading `locale`. Similarly, letting `<pre>` and `<code>` inherit `dir=\"rtl\"` scrambles brackets and operators—always pin code snippets to `dir=\"ltr\"`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صفحة درس محلية مع `generateStaticParams` و`generateMetadata`",
          en: "Exercise 1: Localized lesson page with `generateStaticParams` and `generateMetadata`",
        },
        prompt: {
          ar: "اكتب ملف `src/app/[locale]/about/page.tsx` يولّد النسختين العربية والإنجليزية استاتيكيًا عبر `generateStaticParams`، ويضبط `generateMetadata` مع `canonical` و`alternates.languages`، ويقرأ النصوص من قاموس الخادم `getDictionary(locale)`.",
          en: "Author `src/app/[locale]/about/page.tsx` that statically generates `ar` and `en` via `generateStaticParams`, returns localized `generateMetadata` with `canonical` and `alternates.languages`, and renders copy loaded via `getDictionary(locale)`.",
        },
        requirements: {
          ar: [
            "انتظر `await params` وتحقق من `isValidLocale(locale)` واستدعِ `notFound()` للقيم غير الصالحة.",
            "صدّر `generateStaticParams` لإرجاع `[{ locale: \"ar\" }, { locale: \"en\" }]`.",
            "ضمّن `alternates.canonical` و`alternates.languages` (`ar` و`en` و`x-default`).",
            "استخدم خصائص Tailwind المنطقية (`text-start` و`ps-*`) داخل المكوّن.",
          ],
          en: [
            "Await `params`, validate `isValidLocale(locale)`, and call `notFound()` for invalid locales.",
            "Export `generateStaticParams` returning `[{ locale: \"ar\" }, { locale: \"en\" }]`.",
            "Include `alternates.canonical` and `alternates.languages` (`ar`, `en`, `x-default`).",
            "Style the page with RTL/LTR-safe Tailwind logical properties (`text-start`, `ps-*`).",
          ],
        },
        hint: {
          ar: "لا تنسَ أن `generateMetadata` تستقبل أيضًا `params: Promise<{ locale: string }>` ويجب فيها انتظار `params` وفحص القائمة البيضاء.",
          en: "Remember that `generateMetadata` also receives `params: Promise<{ locale: string }>` and must await and validate `locale`.",
        },
        solution: {
          language: "tsx",
          code: `// src/app/[locale]/about/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SUPPORTED_LOCALES, isValidLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const isAr = locale === "ar";
  return {
    title: isAr ? "عن المنصة" : "About the Platform",
    description: isAr
      ? "منهج هندسي جامعي ثنائي اللغة لتطوير الويب الحديث."
      : "A bilingual university-grade curriculum for modern web engineering.",
    alternates: {
      canonical: \`/\${locale}/about\`,
      languages: {
        ar: "/ar/about",
        en: "/en/about",
        "x-default": "/ar/about",
      },
    },
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = await getDictionary(locale);

  return (
    <main className="mx-auto max-w-3xl space-y-4 p-6 text-start">
      <h1 className="border-s-4 border-s-slate-900 ps-4 text-2xl font-bold">
        {dict.nav.courses}
      </h1>
      <p className="text-slate-700">
        {locale === "ar"
          ? "محتوى مصمّم بدعم أصيل لاتجاه RTL وLTR وخصائص CSS المنطقية."
          : "Content engineered with native RTL/LTR support and logical CSS properties."}
      </p>
    </main>
  );
}`,
          explanation: {
            ar: "تحقق الصفحة من اللغة في كل من `generateMetadata` والمكوّن، وتولّد الصفحتين مسبقًا مع `canonical` و`hreflang` وخصائص Tailwind المنطقية.",
            en: "Validates `locale` in both `generateMetadata` and the page component, prerenders both locales, emits `canonical`/`hreflang`, and uses logical Tailwind styling.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مكوّن مبدّل لغة (`LocaleSwitcher`) آمن ومتاح للجميع",
          en: "Exercise 2: Build an accessible, open-redirect-safe `LocaleSwitcher`",
        },
        prompt: {
          ar: "أنشئ مكوّن عميل `LocaleSwitcher` يقرأ المسار الحالي عبر `usePathname()` ويبني رابط اللغة البديلة باستخدام `buildSafeLocaleSwitchPath` مع سمات إمكانية الوصول `lang` و`hrefLang` و`aria-label`.",
          en: "Build a `LocaleSwitcher` Client Component using `usePathname()` and `buildSafeLocaleSwitchPath` to link to the alternate locale with accessible `lang`, `hrefLang`, and `aria-label` attributes.",
        },
        requirements: {
          ar: [
            "استخدم `next/link` مع تمرير `hrefLang` و`lang` للغة المستهدفة.",
            "ابنِ الرابط عبر `buildSafeLocaleSwitchPath` لضمان عدم حدوث Open Redirect.",
            "استخدم خصائص منطقية (`ms-auto` أو `px-3`) متوافقة مع RTL وLTR.",
          ],
          en: [
            "Use `next/link` with `hrefLang` and `lang` set to the target locale.",
            "Compute the destination via `buildSafeLocaleSwitchPath` to prevent open redirects.",
            "Style with RTL/LTR-safe logical utilities.",
          ],
        },
        hint: {
          ar: "إذا كانت اللغة الحالية `\"ar\"` فالهدف هو `\"en\"` ونص الزر `\"English\"` مع `lang=\"en\"`؛ وإذا كانت `\"en\"` فالهدف `\"ar\"` ونصه `\"العربية\"` مع `lang=\"ar\"`.",
          en: "When `currentLocale === \"ar\"`, link to `\"en\"` labeled `\"English\"` with `lang=\"en\"`; when `\"en\"`, link to `\"ar\"` labeled `\"العربية\"` with `lang=\"ar\"`.",
        },
        solution: {
          language: "tsx",
          code: `"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { buildSafeLocaleSwitchPath } from "@/lib/locale-switcher";

export function LocaleSwitcher({ currentLocale }: { currentLocale: Locale }) {
  const pathname = usePathname() ?? \`/\${currentLocale}\`;
  const targetLocale: Locale = currentLocale === "ar" ? "en" : "ar";
  const href = buildSafeLocaleSwitchPath(pathname, targetLocale);

  return (
    <Link
      href={href}
      hrefLang={targetLocale}
      lang={targetLocale}
      aria-label={
        targetLocale === "ar" ? "التبديل إلى العربية" : "Switch to English"
      }
      className="ms-auto inline-flex items-center rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
    >
      {targetLocale === "ar" ? "العربية" : "English"}
    </Link>
  );
}`,
          explanation: {
            ar: "يُبدّل المكوّن اللغة بسلاسة مع الحفاظ على الصفحة الحالية بأمان وإعلان اللغة المستهدفة لقارئات الشاشة عبر `lang` و`hrefLang`.",
            en: "Preserves the current route safely across locale switches while exposing target language metadata to assistive technologies via `lang` and `hrefLang`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المسار `/[locale]` مع `generateStaticParams` و`dynamicParams = false` هو الأساس النظيف للتدويل في Next.js 15/16 App Router.",
      "اضبط `<html lang={locale} dir={locale === \"ar\" ? \"rtl\" : \"ltr\"}>` على الخادم في `app/[locale]/layout.tsx` لمنع وميض الاتجاه.",
      "اعتمد خصائص Tailwind المنطقية (`ms-*` و`ps-*` و`text-start` و`border-s`/`border-e`) وثبّت مقاطع الشيفرة بـ `dir=\"ltr\"`.",
      "استخدم `generateMetadata` مع `alternates.canonical` و`alternates.languages` (`hreflang`) لضمان فهرسة دقيقة متعددة اللغات.",
      "افحص قيمة `[locale]` دائمًا ضد قائمة بيضاء ثابتة واستخدم خريطة قواميس صريحة لمنع Path Traversal وOpen Redirects.",
    ],
    takeawaysEn: [
      "A top-level `/[locale]` segment with `generateStaticParams` and `dynamicParams = false` forms the clean App Router i18n foundation.",
      "Render `<html lang={locale} dir={locale === \"ar\" ? \"rtl\" : \"ltr\"}>` on the server inside `app/[locale]/layout.tsx` to avoid direction flicker.",
      "Standardize on Tailwind logical properties (`ms-*`, `ps-*`, `text-start`, `border-s`/`border-e`) and isolate code snippets with `dir=\"ltr\"`.",
      "Emit localized metadata with `alternates.canonical` and `alternates.languages` (`hreflang`) inside `generateMetadata`.",
      "Enforce a strict compile-time locale allowlist and static dictionary map to prevent path traversal and open redirects.",
    ],
    glossary: [
      {
        term: "`/[locale]` Segment",
        definition: {
          ar: "مقطع مسار ديناميكي في أعلى مجلد `app/` يحدّد لغة الصفحة في عنوان URL (مثل `/ar/...` و`/en/...`).",
          en: "A top-level dynamic App Router folder encoding the active language directly in the URL path (e.g., `/ar/...`, `/en/...`).",
        },
      },
      {
        term: "`generateStaticParams`",
        definition: {
          ar: "دالة يصدّرها التخطيط أو الصفحة لتزويد Next.js بقائمة القيم الديناميكية (مثل اللغات المدعومة) لتوليدها مسبقًا وقت البناء.",
          en: "An App Router export that enumerates dynamic parameter combinations (such as supported locales) for build-time static prerendering.",
        },
      },
      {
        term: "CSS Logical Properties",
        definition: {
          ar: "خصائص تنسيق تعتمد على بداية ونهاية اتجاه القراءة (`start`/`end`) بدل اليسار واليمين الفيزيائيين، فتنعكس تلقائيًا بين RTL وLTR.",
          en: "Flow-relative styling properties (`inline-start`/`inline-end`) that automatically mirror layouts between RTL and LTR directions.",
        },
      },
      {
        term: "`hreflang` (`alternates.languages`)",
        definition: {
          ar: "وسوم ارتباط في `<head>` تُعرّف محركات البحث بالنسخ اللغوية البديلة للصفحة نفسها لمنع تضارب الفهرسة.",
          en: "HTML `<link rel=\"alternate\" hreflang=\"...\">` metadata informing search engines about localized equivalents of the same page.",
        },
      },
      {
        term: "Locale Allowlist",
        definition: {
          ar: "قائمة ثابتة ومحدودة برمجيًا باللغات المسموح بها تُستخدم لرفض أي مدخل غير موثوق وحماية القواميس والتحويلات.",
          en: "A fixed compile-time set of supported locale codes used to reject untrusted URL or cookie values before loading dictionaries or redirecting.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Complete Bilingual RTL/LTR Root Layout + Metadata reference (Next.js 15/16)
// File: src/app/[locale]/layout.tsx
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";

const SUPPORTED_LOCALES = ["ar", "en"] as const;
type Locale = (typeof SUPPORTED_LOCALES)[number];

function isValidLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

export const dynamicParams = false;

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const isAr = locale === "ar";
  return {
    metadataBase: new URL("https://sanad.academy"),
    title: {
      default: isAr ? "أكاديمية سند" : "Sanad Academy",
      template: isAr ? "%s | أكاديمية سند" : "%s | Sanad Academy",
    },
    alternates: {
      canonical: \`/\${locale}\`,
      languages: {
        ar: "/ar",
        en: "/en",
        "x-default": "/ar",
      },
    },
  };
}

export default async function LocaleRootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className="min-h-screen bg-slate-50 text-start text-slate-900 antialiased">
        <div className="mx-auto max-w-5xl px-6 py-8">{children}</div>
      </body>
    </html>
  );
}`,
    quiz: [
      {
        questionAr:
          "ما الطريقة الصحيحة في Tailwind CSS لإضافة هامش بداية السطر وحشوة بداية السطر بحيث ينعكسان تلقائيًا بين العربية (RTL) والإنجليزية (LTR)؟",
        questionEn:
          "Which Tailwind CSS utilities add inline-start margin and inline-start padding so they automatically mirror between Arabic (RTL) and English (LTR)?",
        optionsAr: [
          "`ml-4` و`pl-4`",
          "`ms-4` و`ps-4`",
          "`mr-4` و`pr-4`",
          "`left-4` و`text-left`",
        ],
        optionsEn: [
          "`ml-4` and `pl-4`",
          "`ms-4` and `ps-4`",
          "`mr-4` and `pr-4`",
          "`left-4` and `text-left`",
        ],
        answer: 1,
        explanationAr:
          "تُترجم `ms-4` إلى `margin-inline-start` و`ps-4` إلى `padding-inline-start`، فتعملان من اليمين في `dir=\"rtl\"` ومن اليسار في `dir=\"ltr\"` تلقائيًا.",
        explanationEn:
          "`ms-4` (`margin-inline-start`) and `ps-4` (`padding-inline-start`) automatically resolve to the right edge in RTL and the left edge in LTR.",
      },
      {
        questionAr:
          "ما دور `generateStaticParams()` داخل `app/[locale]/layout.tsx` عند دعم اللغتين `ar` و`en`؟",
        questionEn:
          "What is the role of `generateStaticParams()` inside `app/[locale]/layout.tsx` when supporting `ar` and `en`?",
        optionsAr: [
          "ترجمة النصوص تلقائيًا عبر واجهة برمجة خارجية عند كل طلب",
          "تزويد Next.js بقائمة اللغات المدعومة لتوليد المسارات مسبقًا وقت البناء (Static Prerendering)",
          "تعطيل ترويسة `Accept-Language` في المتصفح",
          "تحويل مكوّنات الخادم إلى مكوّنات عميل تلقائيًا",
        ],
        optionsEn: [
          "Machine-translating page strings via an external API on every request",
          "Enumerating the supported locales so Next.js can statically prerender localized routes at build time",
          "Disabling the browser's `Accept-Language` header",
          "Converting all Server Components into Client Components",
        ],
        answer: 1,
        explanationAr:
          "تُمكّن `generateStaticParams()` إطار Next.js من معرفة قيم `[locale]` وقت البناء وتوليد النسخ الثابتة لكل لغة مسبقًا.",
        explanationEn:
          "`generateStaticParams()` informs Next.js of all valid `[locale]` values at build time so localized pages can be prerendered statically.",
      },
      {
        questionAr:
          "لماذا يجب استخدام خريطة استيراد ثابتة وقائمة بيضاء للغات بدل تمرير `params.locale` مباشرة إلى مسار ملف قاموس أو رابط تحويل؟",
        questionEn:
          "Why should you use a static dictionary map and strict locale allowlist instead of interpolating `params.locale` directly into file paths or redirects?",
        optionsAr: [
          "لأن JSON لا يدعم الحروف الإنجليزية الصغيرة",
          "لمنع ثغرات تجاوز المسار (Path Traversal) والتحويل المفتوح (Open Redirect) الناتجة عن مدخلات URL غير الموثوقة",
          "لأن Next.js يمنع استخدام `async/await` مع القواميس",
          "لأن المتصفح لا يقبل سمة `lang` إلا إذا كانت بحروف كبيرة",
        ],
        optionsEn: [
          "Because JSON does not support lowercase ASCII keys",
          "To prevent Path Traversal and Open Redirect vulnerabilities caused by untrusted URL inputs",
          "Because Next.js forbids `async/await` when loading dictionaries",
          "Because browsers require uppercase `lang` attributes",
        ],
        answer: 1,
        explanationAr:
          "معامل `[locale]` قادم من المستخدم عبر URL؛ فحصه بقائمة بيضاء صريحة وخريطة استيراد ثابتة يُغلق تمامًا مخاطر Path Traversal وOpen Redirect.",
        explanationEn:
          "`[locale]` is untrusted URL input; validating it against a fixed allowlist and static loader map structurally prevents path traversal and open redirects.",
      },
      {
        questionAr:
          "ما الغرض من حقل `alternates.languages` داخل `generateMetadata` في تطبيق متعدد اللغات؟",
        questionEn:
          "What is the purpose of `alternates.languages` inside `generateMetadata` in a multilingual app?",
        optionsAr: [
          "تغيير اتجاه الخط في Tailwind CSS تلقائيًا",
          "توليد وسوم `<link rel=\"alternate\" hreflang=\"...\">` لربط النسخ اللغوية البديلة للصفحة في محركات البحث",
          "تخزين ملف تعريف ارتباط `NEXT_LOCALE` في المتصفح",
          "منع تحميل الصور في النسخة الإنجليزية",
        ],
        optionsEn: [
          "Automatically flipping Tailwind CSS flex direction",
          "Generating `<link rel=\"alternate\" hreflang=\"...\">` tags so search engines associate localized variants of the same page",
          "Writing the `NEXT_LOCALE` cookie in the browser",
          "Disabling image loading on English routes",
        ],
        answer: 1,
        explanationAr:
          "يُخبر `hreflang` محركات البحث بالنسخ اللغوية المتكافئة للصفحة (مثل `ar` و`en` و`x-default`) كي تعرض للمستخدم النتيجة باللغة المناسبة دون عدّها محتوى مكررًا.",
        explanationEn:
          "`alternates.languages` outputs standard `hreflang` links (`ar`, `en`, `x-default`) so crawlers serve the right regional/language version without duplicate-content penalties.",
      },
    ],
  },
];
