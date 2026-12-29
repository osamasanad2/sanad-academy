import type { CourseLesson } from "@/data/course-types";

export const reactUnit4Part2: CourseLesson[] = [
  {
    slug: "react-hook-form-zod",
    titleAr: "نماذج إنتاجية: React Hook Form مع Zod (تحقق مخططي وأنواع مشتقة)",
    titleEn:
      "Production forms: React Hook Form with Zod (schema validation, derived types)",
    summaryAr:
      "نموذج كبير دون إعادة تصيير مع كل حرف: `useForm` و`register` و`handleSubmit`، مخطط Zod واحد يولّد التحقق ونوع TypeScript معًا عبر `zodResolver`، عرض الأخطاء بإتاحة كاملة، ومكوّنات مضبوطة عبر `Controller` — مع بقاء تحقق الخادم هو الأمان الحقيقي.",
    summaryEn:
      "A large form without re-rendering on every keystroke: `useForm`, `register`, and `handleSubmit`; one Zod schema generating both validation and the TypeScript type via `zodResolver`; accessible error display; controlled components via `Controller` — with server validation remaining the real security.",
    duration: "95 دقيقة",
    source: "https://react-hook-form.com/get-started",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "درس النماذج المضبوطة وغير المضبوطة في الوحدة الأولى.",
      "أساسيات TypeScript وأنواع الكائنات.",
    ],
    prerequisitesEn: [
      "The controlled vs uncontrolled forms lesson in Unit 1.",
      "TypeScript basics and object types.",
    ],
    objectivesAr: [
      "بناء نموذج بـ`useForm` و`register` يقرأ القيم عند الإرسال دون حالة لكل حقل.",
      "تعريف مخطط Zod واحد واشتقاق نوع البيانات منه بـ`z.infer` بدل تكرار الأنواع.",
      "ربط المخطط بـ`zodResolver` وعرض أخطاء الحقول مرتبطة برمجيًا بحقولها (aria).",
      "دمج مكوّن مضبوط خارجي عبر `Controller` دون كسر نموذج المكتبة.",
      "التمييز بين تحقق الواجهة لتجربة الاستخدام وتحقق الخادم للأمان، ومعالجة أخطاء الخادم في الحقول.",
    ],
    objectivesEn: [
      "Build a form with `useForm` and `register` that reads values on submit, with no state per field.",
      "Define one Zod schema and derive the data type with `z.infer` instead of duplicating types.",
      "Wire the schema through `zodResolver` and render field errors programmatically linked to inputs (aria).",
      "Integrate an external controlled component via `Controller` without breaking the form model.",
      "Separate client validation (UX) from server validation (security) and map server errors onto fields.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حقل واحد ورسالة خطأ واحدة",
          en: "Start here: an easy example first — one field, one error message",
        },
        paragraphs: {
          ar: [
            "في درس النماذج كتبت حالة لكل حقل بنفسك. React Hook Form يدير ذلك عنك: تسجّل الحقل بـ`register` فيقرأ قيمته من DOM عند الإرسال، فلا إعادة تصيير مع كل حرف. ثبّت `npm install react-hook-form` وجرّب إرسال النموذج فارغًا ثم باسم قصير.",
          ],
          en: [
            "In the forms lesson you wrote state per field yourself. React Hook Form manages that for you: `register` a field and it reads the value from the DOM on submit, with no re-render per keystroke. Install `npm install react-hook-form`, then submit empty and with a short name.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { useForm } from "react-hook-form";\n\ntype FormValues = { name: string };\n\nfunction NameForm() {\n  const {\n    register,\n    handleSubmit,\n    formState: { errors },\n  } = useForm<FormValues>();\n\n  function onSubmit(values: FormValues) {\n    alert(`مرحبًا ${values.name}`);\n  }\n\n  return (\n    <form onSubmit={handleSubmit(onSubmit)} noValidate>\n      <label htmlFor="name">الاسم</label>\n      <input\n        id="name"\n        aria-invalid={Boolean(errors.name)}\n        aria-describedby={errors.name ? "name-error" : undefined}\n        {...register("name", {\n          required: "الاسم مطلوب",\n          minLength: { value: 3, message: "ثلاثة أحرف على الأقل" },\n        })}\n      />\n      {errors.name ? (\n        <p id="name-error" role="alert">{errors.name.message}</p>\n      ) : null}\n      <button type="submit">إرسال</button>\n    </form>\n  );\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `useForm<FormValues>()` ينشئ مدير النموذج ويعرف شكل بياناته. (2) `register("name", {...})` يربط الحقل وقواعد تحققه وينشر خصائصه (`name` و`ref` ومعالجات) على الإدخال. (3) `handleSubmit(onSubmit)` يتحقق أولًا ولا يستدعي `onSubmit` إلا ببيانات صحيحة. (4) `errors.name.message` رسالة القاعدة التي فشلت. (5) `aria-invalid` و`aria-describedby` يربطان الخطأ بالحقل لقارئات الشاشة. (6) `noValidate` يوقف تحقق المتصفح الافتراضي حتى لا يتعارض مع رسائلك.',
            en: 'Line by line: (1) `useForm<FormValues>()` creates the form manager knowing its data shape. (2) `register("name", {...})` binds the field and its rules, spreading its props (`name`, `ref`, handlers) onto the input. (3) `handleSubmit(onSubmit)` validates first and only calls `onSubmit` with valid data. (4) `errors.name.message` is the failed rule\'s message. (5) `aria-invalid` and `aria-describedby` link the error to the field for screen readers. (6) `noValidate` disables native browser validation so it does not fight your messages.',
          },
          expectedOutput:
            "إرسال فارغ يعرض «الاسم مطلوب» تحت الحقل دون استدعاء onSubmit؛ واسم من حرفين يعرض «ثلاثة أحرف على الأقل»؛ واسم صحيح يعرض تنبيه الترحيب.",
        },
      },
      {
        title: {
          ar: "Zod: مخطط واحد للتحقق والنوع معًا",
          en: "Zod: one schema for validation and types together",
        },
        paragraphs: {
          ar: [
            "عندما تكبر النماذج تتشتت القواعد بين الحقول وتتباعد عن أنواع TypeScript. Zod يعكس الاتجاه: تكتب مخططًا (Schema) يصف البيانات الصحيحة، فيتحقق منه وقت التشغيل ويشتق منه النوع وقت الترجمة بـ`z.infer` — مصدر حقيقة واحد. الربط عبر `zodResolver` من `@hookform/resolvers/zod`. ثبّت `npm install zod @hookform/resolvers`. والمخطط نفسه يمكن إعادة استخدامه على الخادم إن كان Node/TypeScript، لكن تحقق الخادم واجب دائمًا مهما كان تحقق الواجهة متقنًا.",
          ],
          en: [
            "As forms grow, rules scatter across fields and drift from TypeScript types. Zod inverts this: write a schema describing valid data; it validates at runtime and derives the compile-time type via `z.infer` — one source of truth. Wiring is `zodResolver` from `@hookform/resolvers/zod`. Install `npm install zod @hookform/resolvers`. The same schema can be reused on a Node/TypeScript server, but server validation is mandatory however polished the client checks are.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { zodResolver } from "@hookform/resolvers/zod";\nimport { useForm } from "react-hook-form";\nimport { z } from "zod";\n\nconst signupSchema = z.object({\n  email: z.string().email("بريد إلكتروني غير صحيح"),\n  password: z.string().min(8, "ثمانية أحرف على الأقل"),\n  level: z.enum(["beginner", "advanced"]),\n  acceptTerms: z.literal(true, { message: "يجب قبول الشروط" }),\n});\n\ntype SignupValues = z.infer<typeof signupSchema>;\n\nfunction SignupForm() {\n  const {\n    register,\n    handleSubmit,\n    setError,\n    formState: { errors, isSubmitting },\n  } = useForm<SignupValues>({ resolver: zodResolver(signupSchema) });\n\n  async function onSubmit(values: SignupValues) {\n    const res = await fetch("/api/signup", {\n      method: "POST",\n      headers: { "Content-Type": "application/json" },\n      body: JSON.stringify(values),\n    });\n    if (res.status === 409) {\n      setError("email", { message: "هذا البريد مسجل مسبقًا" });\n      return;\n    }\n    if (!res.ok) setError("root", { message: "حدث خطأ، حاول مجددًا" });\n  }\n\n  return (\n    <form onSubmit={handleSubmit(onSubmit)} noValidate>\n      <label htmlFor="email">البريد الإلكتروني</label>\n      <input id="email" type="email" autoComplete="email" {...register("email")} />\n      {errors.email ? <p role="alert">{errors.email.message}</p> : null}\n      <label htmlFor="password">كلمة المرور</label>\n      <input id="password" type="password" autoComplete="new-password" {...register("password")} />\n      {errors.password ? <p role="alert">{errors.password.message}</p> : null}\n      <label>\n        <input type="checkbox" {...register("acceptTerms")} /> أوافق على الشروط\n      </label>\n      {errors.acceptTerms ? <p role="alert">{errors.acceptTerms.message}</p> : null}\n      {errors.root ? <p role="alert">{errors.root.message}</p> : null}\n      <button type="submit" disabled={isSubmitting}>\n        {isSubmitting ? "جارٍ إنشاء الحساب..." : "إنشاء حساب"}\n      </button>\n    </form>\n  );\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) المخطط يصف كل حقل وقاعدته ورسالته في مكان واحد، و`z.enum` يقصر المستوى على قيمتين، و`z.literal(true)` يجعل قبول الشروط إلزاميًا. (2) `z.infer` يشتق نوع البيانات من المخطط، فتغيير المخطط يغيّر النوع تلقائيًا. (3) `resolver: zodResolver(signupSchema)` يجعل التحقق كله من المخطط، فتختفي قواعد `register` المتناثرة. (4) خطأ الخادم 409 يُزرع في حقل البريد بـ`setError` فيظهر بجانبه كأي خطأ تحقق. (5) خطأ عام يذهب إلى `root`. (6) `isSubmitting` يعطّل الزر أثناء الطلب ويمنع الإرسال المزدوج.",
            en: "Line by line: (1) The schema describes every field, rule, and message in one place; `z.enum` restricts level to two values and `z.literal(true)` makes accepting terms mandatory. (2) `z.infer` derives the data type from the schema, so changing the schema changes the type automatically. (3) `resolver: zodResolver(signupSchema)` moves all validation into the schema, removing scattered `register` rules. (4) A server 409 is planted on the email field via `setError`, appearing beside it like any validation error. (5) A general failure goes to `root`. (6) `isSubmitting` disables the button during the request, preventing double submits.",
          },
          expectedOutput:
            "بريد بلا @ يعرض «بريد إلكتروني غير صحيح»؛ وكلمة مرور قصيرة تعرض رسالتها؛ وبريد مسجل يعيد من الخادم «هذا البريد مسجل مسبقًا» تحت حقل البريد نفسه.",
        },
      },
      {
        title: {
          ar: "من الداخل: لماذا لا يعيد النموذج التصيير مع كل حرف؟ وController للمضبوط",
          en: "Inside: why no re-render per keystroke, and Controller for controlled inputs",
        },
        paragraphs: {
          ar: [
            "الحقول المسجلة بـ`register` غير مضبوطة افتراضيًا: قيمتها تعيش في DOM وتقرأها المكتبة عند الحاجة، فلا حالة React تتغير مع الكتابة ولا إعادة تصيير للنموذج كله — عكس نموذج `useState` لكل حقل. عندما تحتاج قيمة حية (معاينة فورية) اشترك في حقل واحد بـ`useWatch`. أما المكوّنات المضبوطة الخارجية (منتقي تاريخ، محرر نصوص) فلا تقبل `ref` الإدخال العادي؛ يغلّفها `Controller` ويمرر لها `field` (`value` و`onChange` و`onBlur`) فتندمج في النموذج نفسه.",
          ],
          en: [
            "Fields registered with `register` are uncontrolled by default: their value lives in the DOM and the library reads it when needed, so no React state changes while typing and the whole form does not re-render — unlike `useState` per field. When you need a live value (instant preview), subscribe to one field with `useWatch`. External controlled components (date pickers, rich editors) cannot take a plain input `ref`; `Controller` wraps them and passes `field` (`value`, `onChange`, `onBlur`) so they join the same form.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { Controller, useForm } from "react-hook-form";\n\ntype ProfileValues = { level: "beginner" | "advanced" };\n\nfunction LevelSelect({\n  value,\n  onChange,\n}: {\n  value: string;\n  onChange: (next: string) => void;\n}) {\n  return (\n    <select value={value} onChange={(e) => onChange(e.target.value)}>\n      <option value="beginner">مبتدئ</option>\n      <option value="advanced">متقدم</option>\n    </select>\n  );\n}\n\nfunction ProfileForm() {\n  const { control, handleSubmit } = useForm<ProfileValues>({\n    defaultValues: { level: "beginner" },\n  });\n  return (\n    <form onSubmit={handleSubmit((values) => alert(values.level))}>\n      <Controller\n        name="level"\n        control={control}\n        render={({ field }) => (\n          <LevelSelect value={field.value} onChange={field.onChange} />\n        )}\n      />\n      <button type="submit">حفظ</button>\n    </form>\n  );\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `LevelSelect` مكوّن مضبوط يستقبل `value` و`onChange` كأي مكوّن خارجي. (2) `defaultValues` يهيئ النموذج بقيم ابتدائية مكتوبة الأنواع. (3) `Controller` يربط الحقل `level` بالمكوّن عبر `field`، فيصل التغيير إلى مدير النموذج ويُقرأ عند الإرسال. (4) الإرسال يعرض المستوى المختار من بيانات النموذج لا من حالة منفصلة.",
            en: "Line by line: (1) `LevelSelect` is a controlled component taking `value` and `onChange` like any external widget. (2) `defaultValues` seeds the form with typed initial values. (3) `Controller` binds the `level` field to the component through `field`, so changes reach the form manager and are read on submit. (4) Submit shows the chosen level from form data, not separate state.",
          },
          expectedOutput:
            "اختيار «متقدم» ثم الحفظ يعرض تنبيهًا فيه advanced، وهي القيمة نفسها التي يراها مدير النموذج.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي أسلوب نموذج؟",
            en: "Decision table: which form approach?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Case", "Approach", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حقل أو حقلان بسيطان",
                "useState مضبوط يدويًا",
                "لا تبعية جديدة لحاجة صغيرة",
              ],
              cellsEn: [
                "One or two simple fields",
                "Manual controlled useState",
                "No new dependency for a tiny need",
              ],
            },
            {
              cellsAr: [
                "نموذج كبير بقواعد كثيرة",
                "React Hook Form + Zod",
                "أداء، مخطط واحد، أخطاء منظمة",
              ],
              cellsEn: [
                "Large form, many rules",
                "React Hook Form + Zod",
                "Performance, one schema, structured errors",
              ],
            },
            {
              cellsAr: [
                "إرسال لخادم React (Server Action)",
                "useActionState + تحقق خادم",
                "النموذج يعمل حتى قبل تحميل JS",
              ],
              cellsEn: [
                "Posting to a React server action",
                "useActionState + server validation",
                "Works even before JS loads",
              ],
            },
            {
              cellsAr: [
                "مكوّن مضبوط خارجي داخل النموذج",
                "Controller",
                "جسر بين المضبوط ومدير النموذج",
              ],
              cellsEn: [
                "External controlled widget in the form",
                "Controller",
                "Bridge between controlled widget and form manager",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "الاكتفاء بتحقق الواجهة",
          en: "Relying on client validation alone",
        },
        body: {
          ar: "أي شخص يستطيع إرسال طلب مباشر يتجاوز نموذجك ومخططك. تحقق Zod في الواجهة تجربة استخدام؛ الخادم يجب أن يعيد التحقق من كل مدخل قبل الحفظ.",
          en: "Anyone can send a direct request bypassing your form and schema. Client Zod validation is UX; the server must re-validate every input before saving.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قراءة watch() العامة في جسم المكوّن",
          en: "Calling global watch() in the component body",
        },
        body: {
          ar: "`watch()` بلا وسيط يشترك في كل الحقول فيعيد تصيير النموذج مع كل حرف ويلغي ميزة الأداء. اشترك في حقل محدد بـ`useWatch({ name })`.",
          en: "Bare `watch()` subscribes to every field, re-rendering the form per keystroke and cancelling the performance win. Subscribe to one field with `useWatch({ name })`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تكرار نوع البيانات يدويًا بجانب المخطط",
          en: "Duplicating the data type beside the schema",
        },
        body: {
          ar: "كتابة `type SignupValues = {...}` منفصلة عن المخطط تعني مصدرَي حقيقة يتباعدان. اشتق النوع دائمًا بـ`z.infer<typeof schema>`.",
          en: "Writing a separate `type SignupValues = {...}` beside the schema creates two sources of truth that drift. Always derive with `z.infer<typeof schema>`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نموذج تواصل بمخطط Zod",
          en: "Exercise 1: a contact form with a Zod schema",
        },
        prompt: {
          ar: "ابنِ نموذج تواصل: اسم (3 أحرف على الأقل)، بريد صحيح، رسالة (10 أحرف على الأقل)، مع رسائل عربية وأخطاء مرتبطة بالحقول وزر معطّل أثناء الإرسال.",
          en: "Build a contact form: name (min 3 chars), valid email, message (min 10 chars), with Arabic messages, field-linked errors, and a disabled-while-submitting button.",
        },
        hint: {
          ar: "ابدأ من مخطط التسجيل في الدرس وغيّر الحقول والرسائل فقط.",
          en: "Start from the signup schema in the lesson and change fields and messages only.",
        },
        solution: {
          language: "tsx",
          code: 'import { zodResolver } from "@hookform/resolvers/zod";\nimport { useForm } from "react-hook-form";\nimport { z } from "zod";\n\nconst contactSchema = z.object({\n  name: z.string().min(3, "ثلاثة أحرف على الأقل"),\n  email: z.string().email("بريد إلكتروني غير صحيح"),\n  message: z.string().min(10, "عشرة أحرف على الأقل"),\n});\n\ntype ContactValues = z.infer<typeof contactSchema>;\n\nfunction ContactForm() {\n  const {\n    register,\n    handleSubmit,\n    formState: { errors, isSubmitting },\n  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });\n\n  async function onSubmit(values: ContactValues) {\n    await fetch("/api/contact", {\n      method: "POST",\n      headers: { "Content-Type": "application/json" },\n      body: JSON.stringify(values),\n    });\n  }\n\n  return (\n    <form onSubmit={handleSubmit(onSubmit)} noValidate>\n      <label htmlFor="name">الاسم</label>\n      <input id="name" aria-invalid={Boolean(errors.name)} {...register("name")} />\n      {errors.name ? <p role="alert">{errors.name.message}</p> : null}\n      <label htmlFor="email">البريد</label>\n      <input id="email" type="email" aria-invalid={Boolean(errors.email)} {...register("email")} />\n      {errors.email ? <p role="alert">{errors.email.message}</p> : null}\n      <label htmlFor="message">الرسالة</label>\n      <textarea id="message" aria-invalid={Boolean(errors.message)} {...register("message")} />\n      {errors.message ? <p role="alert">{errors.message.message}</p> : null}\n      <button type="submit" disabled={isSubmitting}>\n        {isSubmitting ? "جارٍ الإرسال..." : "إرسال"}\n      </button>\n    </form>\n  );\n}',
          explanation: {
            ar: "المخطط مصدر الحقيقة للتحقق والنوع، والأخطاء تظهر بجانب حقولها، والزر يتعطل أثناء الطلب.",
            en: "The schema is the source of truth for validation and type, errors sit beside their fields, and the button disables during the request.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خطأ خادم داخل الحقل",
          en: "Exercise 2: a server error inside the field",
        },
        prompt: {
          ar: "وسّع نموذج التواصل: إذا رد الخادم 422 مع رسالة عن البريد، اعرضها تحت حقل البريد بـsetError، وإذا فشل الطلب كليًا اعرض خطأ root.",
          en: "Extend the contact form: if the server replies 422 with an email message, show it under the email field via setError; if the request fails entirely, show a root error.",
        },
        hint: {
          ar: "افحص `res.status` قبل افتراض النجاح، ولفّ الطلب بـtry/catch لفشل الشبكة.",
          en: "Check `res.status` before assuming success, and wrap the request in try/catch for network failure.",
        },
        solution: {
          language: "tsx",
          code: 'async function onSubmit(values: ContactValues) {\n  try {\n    const res = await fetch("/api/contact", {\n      method: "POST",\n      headers: { "Content-Type": "application/json" },\n      body: JSON.stringify(values),\n    });\n    if (res.status === 422) {\n      setError("email", { message: "هذا البريد غير مقبول لدى الخادم" });\n      return;\n    }\n    if (!res.ok) setError("root", { message: "حدث خطأ، حاول مجددًا" });\n  } catch {\n    setError("root", { message: "تعذّر الاتصال بالخادم" });\n  }\n}',
          explanation: {
            ar: "خطأ الحقل يذهب لحقله فيراه المستخدم في مكانه، وخطأ الشبكة أو الخادم العام يذهب إلى root أعلى النموذج أو أسفله.",
            en: "Field errors go to their field where the user sees them in place; network or general server failures go to root.",
          },
        },
      },
    ],
    takeawaysAr: [
      "React Hook Form يقرأ الحقول من DOM عند الإرسال فلا إعادة تصيير مع كل حرف.",
      "مخطط Zod واحد يولّد التحقق والنوع معًا عبر zodResolver وz.infer.",
      "أخطاء الخادم تُزرع في حقولها بـsetError، والعامة في root.",
      "تحقق الواجهة تجربة استخدام؛ تحقق الخادم هو الأمان.",
    ],
    takeawaysEn: [
      "React Hook Form reads fields from the DOM on submit, so no re-render per keystroke.",
      "One Zod schema generates validation and type together via zodResolver and z.infer.",
      "Server errors are planted on their fields with setError; general ones go to root.",
      "Client validation is UX; server validation is security.",
    ],
    glossary: [
      {
        term: "Schema",
        definition: {
          ar: "وصف برمجي لشكل البيانات الصحيحة وقواعدها، يُتحقق منه وقت التشغيل ويُشتق منه النوع.",
          en: "A programmatic description of valid data and its rules, checked at runtime and used to derive the type.",
        },
      },
      {
        term: "Resolver",
        definition: {
          ar: "جسر يصل مكتبة تحقق خارجية مثل Zod بمدير النموذج في React Hook Form.",
          en: "A bridge connecting an external validation library like Zod to React Hook Form's manager.",
        },
      },
      {
        term: "Controller",
        definition: {
          ar: "مكوّن يغلّف عنصرًا مضبوطًا خارجيًا ويربطه بمدير النموذج عبر field.",
          en: "A component wrapping an external controlled widget and binding it to the form manager via field.",
        },
      },
    ],
    code: 'import { zodResolver } from "@hookform/resolvers/zod";\nimport { useForm } from "react-hook-form";\nimport { z } from "zod";\n\nconst lessonSchema = z.object({\n  title: z.string().min(3, "ثلاثة أحرف على الأقل"),\n  durationMinutes: z.coerce.number().min(1, "دقيقة واحدة على الأقل").max(600, "ستمئة دقيقة كحد أقصى"),\n});\n\ntype LessonValues = z.infer<typeof lessonSchema>;\n\nfunction LessonForm() {\n  const {\n    register,\n    handleSubmit,\n    formState: { errors, isSubmitting },\n  } = useForm<LessonValues>({ resolver: zodResolver(lessonSchema) });\n\n  async function onSubmit(values: LessonValues) {\n    await fetch("/api/lessons", {\n      method: "POST",\n      headers: { "Content-Type": "application/json" },\n      credentials: "include",\n      body: JSON.stringify(values),\n    });\n  }\n\n  return (\n    <form onSubmit={handleSubmit(onSubmit)} noValidate>\n      <label htmlFor="title">عنوان الدرس</label>\n      <input id="title" {...register("title")} />\n      {errors.title ? <p role="alert">{errors.title.message}</p> : null}\n      <label htmlFor="duration">المدة بالدقائق</label>\n      <input id="duration" type="number" {...register("durationMinutes")} />\n      {errors.durationMinutes ? <p role="alert">{errors.durationMinutes.message}</p> : null}\n      <button type="submit" disabled={isSubmitting}>حفظ الدرس</button>\n    </form>\n  );\n}',
    quiz: [
      {
        questionAr:
          "لماذا لا يعيد نموذج React Hook Form التصيير مع كل حرف عادة؟",
        questionEn:
          "Why does a React Hook Form usually not re-render on every keystroke?",
        optionsAr: [
          "لأن الحقول المسجلة غير مضبوطة وقيمتها في DOM تُقرأ عند الحاجة",
          "لأنه يعطّل React أثناء الكتابة",
          "لأنه يحفظ كل حرف في الخادم",
          "لأنه يستخدم CSS فقط",
        ],
        optionsEn: [
          "Because registered fields are uncontrolled; values live in the DOM and are read when needed",
          "Because it disables React while typing",
          "Because it saves every keystroke to the server",
          "Because it uses CSS only",
        ],
        answer: 0,
        explanationAr:
          "لا حالة React تتغير أثناء الكتابة، فلا إعادة تصيير للنموذج.",
        explanationEn:
          "No React state changes while typing, so the form does not re-render.",
      },
      {
        questionAr: "ما فائدة z.infer مقارنة بكتابة النوع يدويًا بجانب المخطط؟",
        questionEn:
          "What does z.infer buy you over hand-writing the type beside the schema?",
        optionsAr: [
          "سرعة تشغيل أعلى دائمًا",
          "إلغاء الحاجة إلى TypeScript",
          "مصدر حقيقة واحد: تغيير المخطط يغيّر النوع تلقائيًا فلا يتباعدان",
          "تحقق أسرع في المتصفح",
        ],
        optionsEn: [
          "Always faster runtime",
          "No need for TypeScript",
          "One source of truth: changing the schema changes the type automatically",
          "Faster browser validation",
        ],
        answer: 2,
        explanationAr: "المخطط يصف البيانات مرة واحدة للتحقق والنوع معًا.",
        explanationEn:
          "The schema describes the data once for both validation and type.",
      },
      {
        questionAr: "الخادم رد بأن البريد مسجل مسبقًا. أين يعرض الخطأ للمستخدم؟",
        questionEn:
          "The server replies the email is already registered. Where should the error show?",
        optionsAr: [
          "في وحدة تحكم المتصفح فقط",
          "في تنبيه عام بعيد عن النموذج",
          "لا يعرض أبدًا",
          "تحت حقل البريد عبر setError ليراه في مكانه",
        ],
        optionsEn: [
          "Only in the browser console",
          "In a generic alert far from the form",
          "Never shown",
          "Under the email field via setError, in place",
        ],
        answer: 3,
        explanationAr:
          "أخطاء الحقول تظهر بجانب حقولها سواء جاءت من التحقق أو الخادم.",
        explanationEn:
          "Field errors appear beside their fields whether from validation or the server.",
      },
      {
        questionAr:
          "مخطط Zod في الواجهة يمنع كلمة مرور قصيرة. هل يكفي ذلك أمنيًا؟",
        questionEn:
          "Client Zod schema blocks short passwords. Is that enough for security?",
        optionsAr: [
          "لا، الخادم يجب أن يعيد التحقق لأن الطلبات المباشرة تتجاوز الواجهة",
          "نعم، المخطط يعمل في كل مكان",
          "نعم إذا كانت الرسائل عربية",
          "نعم مع HTTPS فقط",
        ],
        optionsEn: [
          "No — the server must re-validate because direct requests bypass the UI",
          "Yes, the schema runs everywhere",
          "Yes if messages are in Arabic",
          "Yes with HTTPS alone",
        ],
        answer: 0,
        explanationAr: "تحقق الواجهة تجربة استخدام، والأمان قرار خادم دائمًا.",
        explanationEn:
          "Client validation is UX; security is always a server decision.",
      },
    ],
  },
  {
    slug: "portals-and-component-patterns",
    titleAr: "Portals وأنماط المكوّنات: النوافذ المنبثقة والمكوّنات المركّبة",
    titleEn: "Portals & component patterns: modals and compound components",
    summaryAr:
      "تصيير خارج التسلسل البصري بـ`createPortal` للنوافذ والتلميحات مع بقاء الأحداث والسياق داخل شجرة React، إدارة التركيز والإغلاق بـEscape بإتاحة كاملة، ونمط المكوّنات المركّبة (Compound Components) بسياق داخلي، ومتى تختار التركيب أو render props أو HOC.",
    summaryEn:
      "Rendering outside the visual hierarchy with `createPortal` for modals and tooltips while events and context stay in the React tree, focus management and Escape-to-close with full accessibility, the compound components pattern with internal context, and when to choose composition, render props, or HOCs.",
    duration: "90 دقيقة",
    source: "https://react.dev/reference/react-dom/createPortal",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "دروس المكوّنات والتركيب والأحداث وContext في الوحدتين الأولى والثانية.",
      "فهم أساسي لشجرة DOM و`overflow` و`z-index` في CSS.",
    ],
    prerequisitesEn: [
      "Components, composition, events, and Context lessons from Units 1–2.",
      "Basic DOM tree, CSS `overflow`, and `z-index`.",
    ],
    objectivesAr: [
      "شرح الفرق بين شجرة React وشجرة DOM ولماذا تحتاج النوافذ إلى Portal.",
      "بناء نافذة منبثقة بـ`createPortal` تُغلق بـEscape وبالنقر خارجها وتعيد التركيز لزر الفتح.",
      "التنبؤ بسلوك الأحداث والسياق عبر Portal: يتبعان شجرة React لا موضع DOM.",
      "بناء مكوّن مركّب (تبويبات/أكورديون) بسياق داخلي وواجهة تصريحية مرنة.",
      "اختيار نمط إعادة الاستخدام المناسب: تركيب، مركّب، render props، أو HOC قديم.",
    ],
    objectivesEn: [
      "Explain the React tree vs DOM tree distinction and why modals need a portal.",
      "Build a modal with `createPortal` that closes on Escape and outside click and returns focus to the opener.",
      "Predict event and context behavior across a portal: they follow the React tree, not DOM position.",
      "Build a compound component (tabs/accordion) with internal context and a flexible declarative API.",
      "Choose the right reuse pattern: composition, compound, render props, or legacy HOC.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نافذة تظهر فوق كل شيء",
          en: "Start here: an easy example first — a dialog above everything",
        },
        paragraphs: {
          ar: [
            "النافذة المنبثقة (Modal) داخل بطاقة صغيرة قد تُقصّ بـ`overflow: hidden` أو تختبئ خلف عناصر أخرى. الحل: صيّرها في مكان آخر من DOM (آخر `body` عادة) بينما تبقى منطقيًا داخل مكوّنك — هذا هو Portal. جرّب المثال وافتح أدوات المتصفح لترى أين ظهرت النافذة فعليًا في DOM.",
          ],
          en: [
            "A modal inside a small card can be clipped by `overflow: hidden` or hidden behind other elements. The fix: render it elsewhere in the DOM (usually the end of `body`) while it logically stays inside your component — that is a portal. Try it and open browser devtools to see where the dialog actually landed in the DOM.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { useState } from "react";\nimport { createPortal } from "react-dom";\n\nfunction Modal({ onClose }: { onClose: () => void }) {\n  return createPortal(\n    <div role="dialog" aria-modal="true" aria-label="تأكيد الحذف">\n      <p>هل أنت متأكد من الحذف؟</p>\n      <button type="button" onClick={onClose}>إلغاء</button>\n    </div>,\n    document.body,\n  );\n}\n\nfunction DeleteButton() {\n  const [open, setOpen] = useState(false);\n  return (\n    <div style={{ overflow: "hidden" }}>\n      <button type="button" onClick={() => setOpen(true)}>حذف الكورس</button>\n      {open ? <Modal onClose={() => setOpen(false)} /> : null}\n    </div>\n  );\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `createPortal` يستورد من `react-dom` لأنه يتعامل مع DOM مباشرة. (2) الوسيط الأول هو JSX النافذة، والثاني عقدة DOM الهدف `document.body`. (3) `role="dialog"` و`aria-modal` يعلنان لقارئات الشاشة أن هذه نافذة حوارية. (4) الحالة `open` تعيش في المكوّن الأب كالمعتاد، والنافذة تستقبل `onClose` كأي مكوّن. (5) رغم أن البطاقة `overflow: hidden`، النافذة لا تُقصّ لأن عقدتها في DOM خارج البطاقة أصلًا.',
            en: 'Line by line: (1) `createPortal` comes from `react-dom` because it deals with the DOM directly. (2) First argument is the dialog JSX, second is the target DOM node `document.body`. (3) `role="dialog"` and `aria-modal` announce a modal dialog to screen readers. (4) The `open` state lives in the parent as usual; the dialog receives `onClose` like any component. (5) Although the card has `overflow: hidden`, the dialog is not clipped because its DOM node sits outside the card entirely.',
          },
          expectedOutput:
            "النقر على «حذف الكورس» يعرض نافذة التأكيد فوق الصفحة كاملة لا داخل البطاقة، و«إلغاء» يغلقها.",
        },
      },
      {
        title: {
          ar: "من الداخل: شجرتان لا شجرة واحدة",
          en: "Inside: two trees, not one",
        },
        paragraphs: {
          ar: [
            "React يدير شجرة مكوّنات منطقية (هي ما يسميه كثيرون Virtual DOM تبسيطًا: وصف العناصر الذي تقارنه خوارزمية Reconciliation عبر Fiber كما درست في الدرس الأول)، والمتصفح يدير شجرة DOM فعلية. عادة تتطابق الشجرتان، وPortal هو الاستثناء المقصود: العقدة تنتقل في DOM بينما يبقى المكوّن في مكانه في شجرة React. لذلك حدث النقر داخل النافذة **يصعد (Bubbling) عبر شجرة React** إلى أسلاف المكوّن حتى لو لم يكونوا أسلافًا في DOM، وContext يصل النافذة من مزوّدات أسلافها في React. تذكّر هذا عند بناء قوائم منسدلة وتلميحات: الإغلاق بالنقر خارجها يحتاج فحص موضع النقر فعليًا لا الاعتماد على الصعود وحده.",
            "الإتاحة جزء من النمط لا زينة: عند الفتح انقل التركيز (Focus) إلى داخل النافذة، وامنع تجواله خارجها أثناء فتحها (Focus Trap)، وأغلق بـEscape، وعند الإغلاق أعد التركيز إلى الزر الذي فتحها. مكتبات جاهزة مثل Radix وReact Aria تنفذ هذا كله؛ في الإنتاج فضّلها على إعادة اختراعه، وافهم الآلية هنا لتصحيح أخطائها.",
          ],
          en: [
            "React manages a logical component tree (what many loosely call the Virtual DOM: the element description reconciliation compares via Fiber, as in lesson one), and the browser manages the actual DOM tree. Usually they match; a portal is the deliberate exception: the node moves in the DOM while the component stays in place in the React tree. So a click inside the dialog **bubbles through the React tree** to the component's ancestors even if they are not DOM ancestors, and Context reaches the dialog from its React ancestors. Remember this for dropdowns and tooltips: close-on-outside-click needs real position checks, not bubbling alone.",
            "Accessibility is part of the pattern, not decoration: on open, move focus inside the dialog; keep it trapped while open; close on Escape; on close, return focus to the opener. Libraries like Radix and React Aria implement all of this; in production prefer them over reinventing it, and understand the mechanism here to debug them.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { useEffect, useRef } from "react";\nimport { createPortal } from "react-dom";\n\nfunction Modal({ title, onClose }: { title: string; onClose: () => void }) {\n  const dialogRef = useRef<HTMLDivElement>(null);\n\n  useEffect(() => {\n    const opener = document.activeElement as HTMLElement | null;\n    dialogRef.current?.focus();\n    function onKeyDown(event: KeyboardEvent) {\n      if (event.key === "Escape") onClose();\n    }\n    document.addEventListener("keydown", onKeyDown);\n    return () => {\n      document.removeEventListener("keydown", onKeyDown);\n      opener?.focus();\n    };\n  }, [onClose]);\n\n  return createPortal(\n    <div\n      ref={dialogRef}\n      tabIndex={-1}\n      role="dialog"\n      aria-modal="true"\n      aria-label={title}\n      onClick={(event) => {\n        if (event.target === event.currentTarget) onClose();\n      }}\n    >\n      <h2>{title}</h2>\n      <button type="button" onClick={onClose}>إغلاق</button>\n    </div>,\n    document.body,\n  );\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `useRef` يمسك عقدة النافذة لنقل التركيز إليها. (2) عند التركيب نحفظ العنصر المركّز حاليًا (زر الفتح غالبًا) ثم نركّز النافذة. (3) مستمع `keydown` يغلق بـEscape. (4) التنظيف يزيل المستمع ويعيد التركيز إلى زر الفتح. (5) النقر على الخلفية نفسها (`target === currentTarget`) يغلق، والنقر داخل المحتوى لا يغلق. (6) `tabIndex={-1}` يجعل الحاوية قابلة للتركيز برمجيًا دون دخولها في تنقل Tab الطبيعي.",
            en: "Line by line: (1) `useRef` grabs the dialog node to move focus into it. (2) On mount we remember the currently focused element (usually the opener) then focus the dialog. (3) A `keydown` listener closes on Escape. (4) Cleanup removes the listener and returns focus to the opener. (5) Clicking the backdrop itself (`target === currentTarget`) closes; clicking inside content does not. (6) `tabIndex={-1}` makes the container programmatically focusable without entering natural Tab order.",
          },
          expectedOutput:
            "فتح النافذة ينقل التركيز إليها، وEscape أو النقر على الخلفية يغلقها ويعيد التركيز إلى زر الفتح.",
        },
      },
      {
        title: {
          ar: "المكوّنات المركّبة: واجهة تصريحية بسياق داخلي",
          en: "Compound components: a declarative API with internal context",
        },
        paragraphs: {
          ar: [
            "عندما يحتاج مكوّن أجزاء متعاونة (تبويبات: قائمة وأزرار ولوحات) يصبح تمرير عشرات الـprops مؤلمًا. النمط المركّب (Compound Components) يعرّض أجزاء فرعية كمكوّنات (`Tabs.List`, `Tabs.Tab`, `Tabs.Panel`) تتشارك حالة داخلية عبر Context خاص بالمكوّن، فيكتب المستهلك هيكلًا تصريحيًا مرن الترتيب والتنسيق دون معرفة الحالة الداخلية. هو التركيب نفسه الذي تعلمته، منظمًا لعائلة مكوّنات واحدة.",
          ],
          en: [
            "When a component needs cooperating parts (tabs: list, buttons, panels), passing dozens of props hurts. The compound pattern exposes subcomponents (`Tabs.List`, `Tabs.Tab`, `Tabs.Panel`) sharing internal state through the component's own Context, so consumers write a flexible declarative structure without knowing the internal state. It is the composition you already learned, organized for one component family.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { createContext, useContext, useState, type ReactNode } from "react";\n\ntype TabsState = { active: string; setActive: (id: string) => void };\nconst TabsContext = createContext<TabsState | null>(null);\n\nfunction useTabs(): TabsState {\n  const ctx = useContext(TabsContext);\n  if (!ctx) throw new Error("Tabs parts must be used inside <Tabs>");\n  return ctx;\n}\n\nfunction Tabs({ children, defaultTab }: { children: ReactNode; defaultTab: string }) {\n  const [active, setActive] = useState(defaultTab);\n  return (\n    <TabsContext value={{ active, setActive }}>\n      <div>{children}</div>\n    </TabsContext>\n  );\n}\n\nfunction Tab({ id, children }: { id: string; children: ReactNode }) {\n  const { active, setActive } = useTabs();\n  return (\n    <button\n      type="button"\n      role="tab"\n      aria-selected={active === id}\n      onClick={() => setActive(id)}\n    >\n      {children}\n    </button>\n  );\n}\n\nfunction Panel({ id, children }: { id: string; children: ReactNode }) {\n  const { active } = useTabs();\n  return active === id ? <div role="tabpanel">{children}</div> : null;\n}\n\nTabs.Tab = Tab;\nTabs.Panel = Panel;\n\nfunction CourseTabs() {\n  return (\n    <Tabs defaultTab="lessons">\n      <Tabs.Tab id="lessons">الدروس</Tabs.Tab>\n      <Tabs.Tab id="reviews">التقييمات</Tabs.Tab>\n      <Tabs.Panel id="lessons">قائمة الدروس هنا</Tabs.Panel>\n      <Tabs.Panel id="reviews">تقييمات الطلاب هنا</Tabs.Panel>\n    </Tabs>\n  );\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) سياق داخلي يحمل التبويب النشط ودالة تغييره، وخطاف `useTabs` يرمي خطأ واضحًا إن استُخدم جزء خارج الأب. (2) `Tabs` يملك الحالة ويوفرها لأبنائه. (3) `Tab` يقرأ الحالة ويعلن `aria-selected` ويغيّر النشط عند النقر. (4) `Panel` يعرض محتواه فقط إذا طابق معرفه التبويب النشط. (5) إلصاق الأجزاء بالأب (`Tabs.Tab`) يجعل الواجهة مقروءة كعائلة واحدة. (6) المستهلك يرتب الأجزاء بحرية دون تمرير حالة أو دوال بنفسه.",
            en: "Line by line: (1) An internal context carries the active tab and its setter; `useTabs` throws a clear error if a part is used outside the parent. (2) `Tabs` owns the state and provides it to children. (3) `Tab` reads state, announces `aria-selected`, and switches on click. (4) `Panel` renders only when its id matches the active tab. (5) Attaching parts to the parent (`Tabs.Tab`) makes the API read as one family. (6) Consumers arrange parts freely without passing state or callbacks themselves.",
          },
          expectedOutput:
            "يظهر تبويبا «الدروس» و«التقييمات» ولوحة الدروس؛ والنقر على «التقييمات» يبدّل اللوحة ويحدّث aria-selected.",
        },
        table: {
          title: {
            ar: "جدول قرار: نمط إعادة الاستخدام المناسب",
            en: "Decision table: the right reuse pattern",
          },
          headers: {
            ar: ["الحاجة", "النمط", "مثال"],
            en: ["Need", "Pattern", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "تخصيص المحتوى الداخلي",
                "التركيب بـchildren وفتحات",
                "بطاقة بعنوان ومحتوى وأزرار",
              ],
              cellsEn: [
                "Customize inner content",
                "Composition with children/slots",
                "Card with title, body, actions",
              ],
            },
            {
              cellsAr: [
                "أجزاء متعاونة بحالة مشتركة",
                "مكوّن مركّب بسياق داخلي",
                "تبويبات، أكورديون، قائمة منسدلة",
              ],
              cellsEn: [
                "Cooperating parts, shared state",
                "Compound component, internal context",
                "Tabs, accordion, dropdown",
              ],
            },
            {
              cellsAr: [
                "مشاركة منطق مع تحكم كامل بالعرض",
                "Custom Hook أولًا، render props عند الحاجة",
                "useToggle بدل مكوّن يمرر دالة",
              ],
              cellsEn: [
                "Share logic, full render control",
                "Custom Hook first, render props if needed",
                "useToggle over a function-child component",
              ],
            },
            {
              cellsAr: [
                "كود قديم قبل Hooks",
                "HOC — افهمه ولا تبنِ به جديدًا",
                "withAuth في مشاريع قديمة",
              ],
              cellsEn: [
                "Pre-Hooks legacy code",
                "HOC — understand it, do not build new with it",
                "withAuth in old codebases",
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
          ar: "توقّع أن أحداث Portal تصعد عبر DOM",
          en: "Expecting portal events to bubble through the DOM",
        },
        body: {
          ar: "النقر داخل نافذة Portal يصعد إلى أسلاف المكوّن في شجرة React، فقد يغلق قائمة أب أو يشغّل معالجها رغم أن النافذة خارجها بصريًا. صمّم الإغلاق الخارجي بفحص الهدف فعليًا.",
          en: "Clicks inside a portal bubble to the component's React ancestors, so they may close or trigger a parent menu although the dialog sits outside it visually. Design outside-click closing with real target checks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نافذة بلا إدارة تركيز",
          en: "A modal with no focus management",
        },
        body: {
          ar: "نافذة لا تستقبل التركيز ولا تغلق بـEscape ولا تعيد التركيز لزر الفتح تحبس مستخدمي لوحة المفاتيح وقارئات الشاشة. الإتاحة جزء من تعريف النافذة الصحيحة.",
          en: "A dialog that never receives focus, ignores Escape, and does not return focus traps keyboard and screen-reader users. Accessibility is part of a correct modal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام Portal لكل شيء",
          en: "Using portals for everything",
        },
        body: {
          ar: "Portal أداة للهروب من قصّ وتكديس CSS في النوافذ والتلميحات والقوائم. المحتوى العادي يبقى في مكانه الطبيعي في DOM لصالح الترتيب والقراءة والصيانة.",
          en: "Portals escape CSS clipping and stacking for modals, tooltips, and menus. Ordinary content stays in its natural DOM place for order, reading, and maintenance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تلميح بـPortal",
          en: "Exercise 1: a tooltip with a portal",
        },
        prompt: {
          ar: "ابنِ مكوّن `Tooltip` يعرض نصًا عند تمرير الفأرة أو التركيز على زر، مصيّرًا بـPortal إلى body، ويختفي عند الابتعاد أو فقدان التركيز.",
          en: "Build a `Tooltip` showing text on hover or focus of a button, rendered via portal to body, hiding on leave or blur.",
        },
        hint: {
          ar: "حالة ظهور واحدة تكفي؛ اربط onMouseEnter/onFocus للإظهار وonMouseLeave/onBlur للإخفاء.",
          en: "One visibility state suffices; wire onMouseEnter/onFocus to show and onMouseLeave/onBlur to hide.",
        },
        solution: {
          language: "tsx",
          code: 'import { useState, type ReactNode } from "react";\nimport { createPortal } from "react-dom";\n\nfunction Tooltip({ text, children }: { text: string; children: ReactNode }) {\n  const [visible, setVisible] = useState(false);\n  return (\n    <span\n      onMouseEnter={() => setVisible(true)}\n      onMouseLeave={() => setVisible(false)}\n      onFocus={() => setVisible(true)}\n      onBlur={() => setVisible(false)}\n    >\n      {children}\n      {visible\n        ? createPortal(\n            <span role="tooltip" style={{ position: "fixed", bottom: 16, insetInlineStart: 16 }}>\n              {text}\n            </span>,\n            document.body,\n          )\n        : null}\n    </span>\n  );\n}',
          explanation: {
            ar: "التلميح يهرب من قصّ الحاوية عبر Portal، ويظهر للفأرة ولوحة المفاتيح معًا بفضل أحداث التركيز.",
            en: "The tooltip escapes container clipping via the portal and appears for both mouse and keyboard through focus events.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أكورديون مركّب",
          en: "Exercise 2: a compound accordion",
        },
        prompt: {
          ar: "ابنِ `Accordion` بأجزاء `Item` و`Header` و`Panel` تتشارك معرف العنصر المفتوح عبر سياق داخلي، بحيث يفتح عنصر واحد فقط في كل مرة.",
          en: "Build an `Accordion` with `Item`, `Header`, and `Panel` parts sharing the open item id via internal context, opening one item at a time.",
        },
        hint: {
          ar: "انسخ هيكل التبويبات في الدرس واجعل النقر على العنوان المفتوح يغلقه (قيمة فارغة).",
          en: "Copy the tabs structure from the lesson and make clicking the open header close it (empty value).",
        },
        solution: {
          language: "tsx",
          code: 'import { createContext, useContext, useState, type ReactNode } from "react";\n\ntype AccordionState = { openId: string | null; toggle: (id: string) => void };\nconst AccordionContext = createContext<AccordionState | null>(null);\n\nfunction useAccordion(): AccordionState {\n  const ctx = useContext(AccordionContext);\n  if (!ctx) throw new Error("Accordion parts must be used inside <Accordion>");\n  return ctx;\n}\n\nfunction Accordion({ children }: { children: ReactNode }) {\n  const [openId, setOpenId] = useState<string | null>(null);\n  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));\n  return (\n    <AccordionContext value={{ openId, toggle }}>\n      <div>{children}</div>\n    </AccordionContext>\n  );\n}\n\nfunction Header({ id, children }: { id: string; children: ReactNode }) {\n  const { openId, toggle } = useAccordion();\n  return (\n    <button type="button" aria-expanded={openId === id} onClick={() => toggle(id)}>\n      {children}\n    </button>\n  );\n}\n\nfunction Panel({ id, children }: { id: string; children: ReactNode }) {\n  const { openId } = useAccordion();\n  return openId === id ? <div>{children}</div> : null;\n}\n\nAccordion.Header = Header;\nAccordion.Panel = Panel;',
          explanation: {
            ar: "حالة واحدة في الأب وسياق داخلي يجعلان الأجزاء متعاونة دون تمرير props، وaria-expanded يعلن الحالة.",
            en: "One state in the parent plus internal context make the parts cooperate without prop passing, and aria-expanded announces the state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Portal ينقل العقدة في DOM ويبقي المكوّن في شجرة React: الأحداث والسياق يتبعان React.",
      "النافذة الصحيحة: تركيز يدخلها، Escape يغلقها، والتركيز يعود لزر الفتح.",
      "المكوّن المركّب يعرّض أجزاء متعاونة بسياق داخلي بدل عشرات الـprops.",
      "Custom Hooks أولًا لمشاركة المنطق؛ HOC نمط قديم يُفهم ولا يُبنى به جديدًا.",
    ],
    takeawaysEn: [
      "A portal moves the DOM node but keeps the component in the React tree: events and context follow React.",
      "A correct modal: focus enters it, Escape closes it, focus returns to the opener.",
      "Compound components expose cooperating parts with internal context instead of dozens of props.",
      "Custom Hooks first for sharing logic; HOCs are legacy to understand, not build with.",
    ],
    glossary: [
      {
        term: "Portal",
        definition: {
          ar: "تصيير مكوّن في عقدة DOM خارج موضعه البصري مع بقائه داخل شجرة React منطقيًا.",
          en: "Rendering a component into a DOM node outside its visual place while it stays logically in the React tree.",
        },
      },
      {
        term: "Compound Components",
        definition: {
          ar: "نمط يعرّض أجزاء فرعية متعاونة تتشارك حالة داخلية عبر سياق خاص بالمكوّن.",
          en: "A pattern exposing cooperating subcomponents that share internal state via the component's own context.",
        },
      },
      {
        term: "Focus Trap",
        definition: {
          ar: "حصر تنقل التركيز بلوحة المفاتيح داخل النافذة المفتوحة حتى تُغلق.",
          en: "Keeping keyboard focus cycling inside the open dialog until it closes.",
        },
      },
    ],
    code: 'import { useEffect, useState } from "react";\nimport { createPortal } from "react-dom";\n\nfunction ConfirmDialog({\n  open,\n  message,\n  onConfirm,\n  onCancel,\n}: {\n  open: boolean;\n  message: string;\n  onConfirm: () => void;\n  onCancel: () => void;\n}) {\n  useEffect(() => {\n    if (!open) return;\n    function onKeyDown(event: KeyboardEvent) {\n      if (event.key === "Escape") onCancel();\n    }\n    document.addEventListener("keydown", onKeyDown);\n    return () => document.removeEventListener("keydown", onKeyDown);\n  }, [open, onCancel]);\n\n  if (!open) return null;\n  return createPortal(\n    <div role="dialog" aria-modal="true" aria-label="تأكيد">\n      <p>{message}</p>\n      <button type="button" onClick={onConfirm}>تأكيد</button>\n      <button type="button" onClick={onCancel}>إلغاء</button>\n    </div>,\n    document.body,\n  );\n}\n\nfunction DangerZone() {\n  const [open, setOpen] = useState(false);\n  return (\n    <section>\n      <button type="button" onClick={() => setOpen(true)}>حذف الحساب</button>\n      <ConfirmDialog\n        open={open}\n        message="سيُحذف الحساب نهائيًا. هل أنت متأكد؟"\n        onConfirm={() => setOpen(false)}\n        onCancel={() => setOpen(false)}\n      />\n    </section>\n  );\n}',
    quiz: [
      {
        questionAr:
          "نافذة Portal داخل قائمة منسدلة: النقر على زر داخل النافذة أغلق القائمة. لماذا؟",
        questionEn:
          "A portal dialog inside a dropdown: clicking a button in the dialog closed the menu. Why?",
        optionsAr: [
          "لأن المتصفح يعيد تحميل الصفحة",
          "لأن الأحداث تصعد عبر شجرة React إلى أسلاف المكوّن رغم انتقال العقدة في DOM",
          "لأن Portal ينسخ المكوّن مرتين",
          "لأن CSS يخفي القائمة",
        ],
        optionsEn: [
          "Because the browser reloads the page",
          "Because events bubble through the React tree to the component's ancestors despite the DOM move",
          "Because the portal duplicates the component",
          "Because CSS hides the menu",
        ],
        answer: 1,
        explanationAr:
          "Portal يغيّر موضع DOM فقط؛ شجرة React والأحداث والسياق تبقى كما هي.",
        explanationEn:
          "A portal changes DOM position only; the React tree, events, and context stay as they were.",
      },
      {
        questionAr: "ما الذي يجعل نافذة منبثقة صحيحة لمستخدم لوحة المفاتيح؟",
        questionEn: "What makes a modal correct for keyboard users?",
        optionsAr: [
          "ألوان متباينة فقط",
          "حجم كبير يغطي الشاشة",
          "التركيز يدخلها عند الفتح، Escape يغلقها، والتركيز يعود لزر الفتح",
          "إغلاقها بعد ثوانٍ تلقائيًا",
        ],
        optionsEn: [
          "High-contrast colors only",
          "A large size covering the screen",
          "Focus enters on open, Escape closes, focus returns to the opener",
          "Auto-closing after a few seconds",
        ],
        answer: 2,
        explanationAr:
          "إدارة التركيز وEscape جزء من تعريف النافذة الحوارية في معايير الإتاحة.",
        explanationEn:
          "Focus management and Escape are part of the accessible dialog definition.",
      },
      {
        questionAr:
          "تبويبات تحتاج ترتيبًا مرنًا للأزرار واللوحات دون تمرير حالة. ما النمط الأنسب؟",
        questionEn:
          "Tabs need flexible ordering of buttons and panels without passing state. Best pattern?",
        optionsAr: [
          "عشرون prop اختيارية",
          "حالة عالمية في Redux",
          "نسخ المكوّن لكل ترتيب",
          "مكوّن مركّب بأجزاء تتشارك سياقًا داخليًا",
        ],
        optionsEn: [
          "Twenty optional props",
          "Global state in Redux",
          "Copying the component per arrangement",
          "A compound component whose parts share internal context",
        ],
        answer: 3,
        explanationAr:
          "الأجزاء المركّبة تتشارك الحالة داخليًا والمستهلك يرتبها تصريحيًا.",
        explanationEn:
          "Compound parts share state internally while consumers arrange them declaratively.",
      },
      {
        questionAr: "متى تستخدم Portal بدل التصيير العادي؟",
        questionEn: "When do you use a portal instead of normal rendering?",
        optionsAr: [
          "لكل مكوّن كبير الحجم",
          "للهروب من قصّ overflow وتكديس z-index في النوافذ والتلميحات والقوائم",
          "لتسريع التصيير دائمًا",
          "لإخفاء المحتوى عن قارئات الشاشة",
        ],
        optionsEn: [
          "For every large component",
          "To escape overflow clipping and z-index stacking in modals, tooltips, and menus",
          "To always speed up rendering",
          "To hide content from screen readers",
        ],
        answer: 1,
        explanationAr:
          "Portal أداة موضع بصري محددة الغرض، والمحتوى العادي يبقى في مكانه الطبيعي.",
        explanationEn:
          "A portal is a targeted visual-placement tool; ordinary content stays in its natural place.",
      },
    ],
  },
  {
    slug: "typescript-with-react-patterns",
    titleAr: "TypeScript مع React بعمق: Props والأحداث والمكوّنات العامة",
    titleEn:
      "TypeScript with React in depth: props, events, and generic components",
    summaryAr:
      "كتابة أنواع مكوّنات إنتاجية: `ReactNode` والأطفال، أنواع الأحداث الدقيقة، حالة ومراجع مكتوبة، توسيع خصائص HTML بـ`ComponentProps`، اتحادات مميّزة (Discriminated Unions) لخصائص متنافية، ومكوّن قائمة عام (Generic) يحفظ نوع العنصر من البيانات إلى العرض.",
    summaryEn:
      "Typing production components: `ReactNode` and children, precise event types, typed state and refs, extending HTML props with `ComponentProps`, discriminated unions for mutually exclusive props, and a generic list component preserving item type from data to render.",
    duration: "90 دقيقة",
    source: "https://react.dev/learn/typescript",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "كورس TypeScript أو أساسياته: الأنواع والاتحادات والأنواع العامة (Generics).",
      "دروس المكوّنات وHooks في وحدتي React الأولى والثانية.",
    ],
    prerequisitesEn: [
      "The TypeScript course or its basics: types, unions, and generics.",
      "Components and hooks lessons from React Units 1–2.",
    ],
    objectivesAr: [
      "كتابة أنواع Props دقيقة تشمل `children` بـ`ReactNode` وقيمًا حرفية باتحادات.",
      "كتابة أنواع معالجات الأحداث والحالة والمراجع دون اللجوء إلى `any`.",
      "توسيع خصائص عنصر HTML أصلي بـ`ComponentProps` لبناء مكوّنات واجهة قابلة لإعادة الاستخدام.",
      "نمذجة خصائص متنافية باتحاد مميّز يجعل الحالات المستحيلة غير قابلة للتمثيل.",
      "بناء مكوّن قائمة عام يحفظ نوع العنصر عبر البيانات ودالة العرض والمفاتيح.",
    ],
    objectivesEn: [
      "Type props precisely, including `children` as `ReactNode` and literal unions.",
      "Type event handlers, state, and refs without reaching for `any`.",
      "Extend native HTML props with `ComponentProps` to build reusable UI components.",
      "Model mutually exclusive props with a discriminated union so impossible states cannot be represented.",
      "Build a generic list component preserving item type across data, render function, and keys.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — زر مكتوب الأنواع",
          en: "Start here: an easy example first — a typed button",
        },
        paragraphs: {
          ar: [
            'نوع Props الجيد يوثّق المكوّن ويمنع أخطاء الاستخدام قبل التشغيل. جرّب المثال ثم مرّر `variant="danger"` لترى المترجم يرفضها لأن القيم المسموحة محددة باتحاد حرفي.',
          ],
          en: [
            'Good prop types document the component and prevent misuse before runtime. Try the example, then pass `variant="danger"` and watch the compiler reject it because allowed values are a literal union.',
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import type { ReactNode } from "react";\n\ntype ButtonProps = {\n  variant?: "primary" | "ghost";\n  disabled?: boolean;\n  onClick: () => void;\n  children: ReactNode;\n};\n\nfunction Button({ variant = "primary", disabled = false, onClick, children }: ButtonProps) {\n  return (\n    <button type="button" className={variant} disabled={disabled} onClick={onClick}>\n      {children}\n    </button>\n  );\n}\n\nfunction SaveBar() {\n  return (\n    <Button variant="ghost" onClick={() => alert("تم الحفظ")}>\n      حفظ التقدم\n    </Button>\n  );\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `ReactNode` نوع أي شيء قابل للتصيير: نص أو عنصر أو مصفوفة، وهو النوع الصحيح لـ`children`. (2) `variant?: "primary" | "ghost"` اتحاد حرفي يقصر القيم على اثنتين، وعلامة `?` تجعله اختياريًا. (3) `onClick: () => void` دالة بلا وسائط ولا قيمة معادة. (4) القيم الافتراضية في التفكيك (`variant = "primary"`) تغني عن `defaultProps` القديمة. (5) الاستخدام يمرر نصًا كأطفال ونوعًا مسموحًا، وأي خطأ يظهر في المحرر فورًا.',
            en: 'Line by line: (1) `ReactNode` is anything renderable — text, element, array — the correct type for `children`. (2) `variant?: "primary" | "ghost"` is a literal union restricting values to two; `?` makes it optional. (3) `onClick: () => void` is a no-argument, no-return function. (4) Destructuring defaults (`variant = "primary"`) replace legacy `defaultProps`. (5) Usage passes text as children and an allowed variant; any mistake shows in the editor immediately.',
          },
          expectedOutput:
            "زر «حفظ التقدم» بنمط ghost ينقر فيعرض «تم الحفظ»؛ وتمرير variant غير مسموح يظهر خطأ ترجمة قبل التشغيل.",
        },
      },
      {
        title: {
          ar: "الأحداث والحالة والمراجع بلا any",
          en: "Events, state, and refs without any",
        },
        paragraphs: {
          ar: [
            "أنواع الأحداث في React عامة على العنصر: `ChangeEvent<HTMLInputElement>` يعرف أن `target.value` نص، و`FormEvent<HTMLFormElement>` لحدث الإرسال. الحالة تُكتب صراحة عندما تبدأ فارغة (`useState<Course | null>(null)`) حتى لا يستنتج المترجم `null` فقط. والمرجع إلى عنصر DOM يبدأ `null` دائمًا: `useRef<HTMLInputElement>(null)` ثم فحص قبل الاستخدام. القاعدة: كل `any` تتسلل تلغي فحصًا كاملًا في مسارها؛ النوع الدقيق أرخص من خطأ إنتاج.",
          ],
          en: [
            "React event types are generic over the element: `ChangeEvent<HTMLInputElement>` knows `target.value` is a string; `FormEvent<HTMLFormElement>` types submit. State is annotated explicitly when it starts empty (`useState<Course | null>(null)`) so the compiler does not infer only `null`. A DOM ref always starts `null`: `useRef<HTMLInputElement>(null)`, then check before use. Rule: every creeping `any` disables checking along its whole path; a precise type is cheaper than a production bug.",
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import { useRef, useState, type ChangeEvent, type FormEvent } from "react";\n\ntype Course = { id: string; title: string };\n\nfunction CourseSearch({ courses }: { courses: Course[] }) {\n  const [query, setQuery] = useState("");\n  const [selected, setSelected] = useState<Course | null>(null);\n  const inputRef = useRef<HTMLInputElement>(null);\n\n  function handleChange(event: ChangeEvent<HTMLInputElement>) {\n    setQuery(event.target.value);\n  }\n\n  function handleSubmit(event: FormEvent<HTMLFormElement>) {\n    event.preventDefault();\n    const found = courses.find((course) => course.title.includes(query.trim()));\n    setSelected(found ?? null);\n    inputRef.current?.select();\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input ref={inputRef} value={query} onChange={handleChange} aria-label="بحث" />\n      <button type="submit">بحث</button>\n      {selected ? <p>وجدنا: {selected.title}</p> : null}\n    </form>\n  );\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `useState("")` يستنتج `string` تلقائيًا فلا حاجة لكتابة النوع. (2) `useState<Course | null>(null)` يكتب النوع صراحة لأن البداية فارغة. (3) `useRef<HTMLInputElement>(null)` مرجع قد يكون فارغًا قبل التركيب. (4) `ChangeEvent<HTMLInputElement>` يجعل `event.target.value` نصًا معروفًا. (5) `inputRef.current?.select()` فحص آمن قبل الاستخدام. (6) `selected.title` آمن لأن العرض مشروط بوجود قيمة، والمترجم يضيّق النوع (Narrowing) تلقائيًا.',
            en: 'Line by line: (1) `useState("")` infers `string` automatically; no annotation needed. (2) `useState<Course | null>(null)` annotates explicitly because it starts empty. (3) `useRef<HTMLInputElement>(null)` is a ref that may be empty before mount. (4) `ChangeEvent<HTMLInputElement>` makes `event.target.value` a known string. (5) `inputRef.current?.select()` checks safely before use. (6) `selected.title` is safe because rendering is conditional and the compiler narrows the type automatically.',
          },
          expectedOutput:
            "كتابة جزء من عنوان كورس وإرسال النموذج يعرض «وجدنا: ...» ويحدد نص البحث؛ وبلا نتيجة لا يظهر شيء.",
        },
      },
      {
        title: {
          ar: "من الداخل: توسيع HTML واتحادات مميّزة ومكوّن عام",
          en: "Inside: extending HTML, discriminated unions, generic components",
        },
        paragraphs: {
          ar: [
            'مكوّن زر إنتاجي يجب أن يقبل كل خصائص `<button>` الأصلية (`disabled` و`aria-label` و`type`...) دون إعادة كتابتها: `ComponentProps<"button">` يستخرجها، وتقاطعها مع خصائصك يضيف الجديد فقط. وعندما تتنافى الخصائص — رابط بـ`href` أو زر بـ`onClick` لا الاثنان — الاتحاد المميّز (Discriminated Union) بحقل مميّز مثل `kind` يجعل التركيبة الخاطئة خطأ ترجمة لا خطأ تشغيل. وأخيرًا المكوّن العام (Generic Component) يحفظ نوع العنصر: قائمة تعرض كورسات أو طلابًا ودالة عرضها تعرف النوع بدقة في الحالتين.',
          ],
          en: [
            'A production button must accept every native `<button>` prop (`disabled`, `aria-label`, `type`…) without rewriting them: `ComponentProps<"button">` extracts them, and intersecting with your own props adds only the new parts. When props are mutually exclusive — a link with `href` or a button with `onClick`, not both — a discriminated union with a tag field like `kind` makes the wrong combination a compile error, not a runtime bug. Finally, a generic component preserves item type: a list rendering courses or students whose render function knows the exact type in both cases.',
          ],
        },
        code: {
          language: "tsx",
          snippet:
            'import type { ComponentProps, ReactNode } from "react";\n\ntype ActionProps =\n  | { kind: "link"; href: string; children: ReactNode }\n  | { kind: "button"; onClick: () => void; children: ReactNode };\n\nfunction Action(props: ActionProps) {\n  if (props.kind === "link") return <a href={props.href}>{props.children}</a>;\n  return (\n    <button type="button" onClick={props.onClick}>\n      {props.children}\n    </button>\n  );\n}\n\ntype IconButtonProps = ComponentProps<"button"> & { label: string };\n\nfunction IconButton({ label, ...rest }: IconButtonProps) {\n  return <button type="button" aria-label={label} {...rest} />;\n}\n\ntype ListProps<T> = {\n  items: T[];\n  getKey: (item: T) => string;\n  renderItem: (item: T) => ReactNode;\n};\n\nfunction List<T>({ items, getKey, renderItem }: ListProps<T>) {\n  return (\n    <ul>\n      {items.map((item) => (\n        <li key={getKey(item)}>{renderItem(item)}</li>\n      ))}\n    </ul>\n  );\n}\n\ntype Course = { id: string; title: string };\n\nfunction CourseList({ courses }: { courses: Course[] }) {\n  return (\n    <List\n      items={courses}\n      getKey={(course) => course.id}\n      renderItem={(course) => <span>{course.title}</span>}\n    />\n  );\n}',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) الاتحاد المميّز بحقل `kind` يجعل `href` و`onClick` متنافيين، والمترجم يضيّق النوع بعد فحص `kind`. (2) `ComponentProps<"button"> & { label: string }` يرث كل خصائص الزر الأصلية ويضيف `label` إلزامية للإتاحة. (3) نشر `...rest` يمرر بقية الخصائص إلى العنصر الأصلي. (4) `ListProps<T>` نوع عام: `items` و`getKey` و`renderItem` كلها تتحدث عن العنصر نفسه `T`. (5) عند الاستخدام يستنتج المترجم `T = Course` من `items`، فيعرف `course.title` داخل دالة العرض دون أي كتابة إضافية.',
            en: 'Line by line: (1) The discriminated union on `kind` makes `href` and `onClick` mutually exclusive, and the compiler narrows after checking `kind`. (2) `ComponentProps<"button"> & { label: string }` inherits all native button props and adds a required `label` for accessibility. (3) Spreading `...rest` forwards remaining props to the native element. (4) `ListProps<T>` is generic: `items`, `getKey`, and `renderItem` all speak about the same item `T`. (5) At usage the compiler infers `T = Course` from `items`, so `course.title` is known inside the render function with zero extra annotation.',
          },
          expectedOutput:
            "قائمة كورسات تظهر بعناوينها، وتمرير href وonClick معًا إلى Action أو عنوان خاطئ داخل renderItem يظهر خطأ ترجمة فورًا.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي نوع تكتب؟",
            en: "Decision table: which type do you write?",
          },
          headers: {
            ar: ["الحاجة", "النوع", "مثال"],
            en: ["Need", "Type", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "أطفال قابلون للتصيير",
                "ReactNode",
                "children: ReactNode",
              ],
              cellsEn: [
                "Renderable children",
                "ReactNode",
                "children: ReactNode",
              ],
            },
            {
              cellsAr: [
                "قيم مسموحة محددة",
                "اتحاد حرفي",
                '"primary" | "ghost"',
              ],
              cellsEn: [
                "Fixed allowed values",
                "Literal union",
                '"primary" | "ghost"',
              ],
            },
            {
              cellsAr: [
                "توسيع عنصر HTML",
                "ComponentProps",
                'ComponentProps<"button">',
              ],
              cellsEn: [
                "Extend an HTML element",
                "ComponentProps",
                'ComponentProps<"button">',
              ],
            },
            {
              cellsAr: [
                "خصائص متنافية",
                "اتحاد مميّز",
                'kind: "link" | "button"',
              ],
              cellsEn: [
                "Mutually exclusive props",
                "Discriminated union",
                'kind: "link" | "button"',
              ],
            },
            {
              cellsAr: [
                "حفظ نوع العنصر",
                "مكوّن عام <T>",
                "List<T> مع renderItem",
              ],
              cellsEn: [
                "Preserve item type",
                "Generic component <T>",
                "List<T> with renderItem",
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
          ar: "استخدام React.FC افتراضيًا",
          en: "Reaching for React.FC by default",
        },
        body: {
          ar: "النمط الحديث دالة عادية بوسيط Props مكتوب النوع؛ `React.FC` يضيف ضمنيًا أشياء لا تحتاجها ويصعّب المكوّنات العامة. اكتب النوع على الوسيط مباشرة.",
          en: "The modern style is a plain function with a typed props parameter; `React.FC` adds implicit extras and complicates generics. Annotate the parameter directly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تسرب any من بيانات خارجية",
          en: "any leaking in from external data",
        },
        body: {
          ar: "استجابة API بلا نوع تتحول إلى `any` يلغي الفحص في كل ما يلمسه. عرّف نوع الاستجابة أو تحقق منها بمخطط Zod عند الحدود.",
          en: "An untyped API response becomes `any` and disables checking everywhere it touches. Type the response or validate it with a Zod schema at the boundary.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خصائص اختيارية متنافية بدل اتحاد مميّز",
          en: "Optional mutually exclusive props instead of a discriminated union",
        },
        body: {
          ar: "جعل `href?` و`onClick?` اختياريين يسمح بالاثنين أو لا شيء. الاتحاد المميّز يجعل الحالات المستحيلة غير قابلة للتمثيل أصلًا.",
          en: "Making `href?` and `onClick?` both optional allows both or neither. A discriminated union makes impossible states unrepresentable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حقل إدخال يوسّع HTML",
          en: "Exercise 1: an input extending HTML props",
        },
        prompt: {
          ar: "ابنِ `TextField` يقبل كل خصائص `<input>` عبر ComponentProps ويضيف `label` إلزامية و`error` اختيارية تعرض تحت الحقل مرتبطة بـaria-describedby.",
          en: "Build a `TextField` accepting all `<input>` props via ComponentProps, adding a required `label` and optional `error` shown under the field linked with aria-describedby.",
        },
        hint: {
          ar: "استخرج `label` و`error` و`id` من الخصائص وانشر الباقي على الإدخال.",
          en: "Destructure `label`, `error`, and `id`, then spread the rest onto the input.",
        },
        solution: {
          language: "tsx",
          code: 'import type { ComponentProps } from "react";\n\ntype TextFieldProps = ComponentProps<"input"> & {\n  label: string;\n  error?: string;\n};\n\nfunction TextField({ label, error, id, ...rest }: TextFieldProps) {\n  const errorId = id ? `${id}-error` : undefined;\n  return (\n    <div>\n      <label htmlFor={id}>{label}</label>\n      <input\n        id={id}\n        aria-invalid={Boolean(error)}\n        aria-describedby={error ? errorId : undefined}\n        {...rest}\n      />\n      {error ? (\n        <p id={errorId} role="alert">{error}</p>\n      ) : null}\n    </div>\n  );\n}',
          explanation: {
            ar: "كل خصائص الإدخال الأصلية متاحة للمستهلك، والجديد فقط هو التسمية والخطأ المرتبط برمجيًا بالحقل.",
            en: "All native input props remain available to consumers; only the label and programmatically linked error are new.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قائمة عامة للطلاب",
          en: "Exercise 2: a generic list for students",
        },
        prompt: {
          ar: "استخدم نمط `List<T>` من الدرس لعرض طلاب `{ id, name, score }` بحيث يعرف المترجم نوع الطالب داخل renderItem دون كتابة نوع صريحة عند الاستخدام.",
          en: "Use the lesson's `List<T>` pattern to render students `{ id, name, score }` so the compiler knows the student type inside renderItem with no explicit annotation at usage.",
        },
        hint: {
          ar: "الاستنتاج يأتي من `items`؛ إن كتبت نوعًا خاطئًا داخل renderItem سيشتكي المترجم فورًا.",
          en: "Inference flows from `items`; a wrong field inside renderItem makes the compiler complain immediately.",
        },
        solution: {
          language: "tsx",
          code: "type Student = { id: string; name: string; score: number };\n\nfunction StudentList({ students }: { students: Student[] }) {\n  return (\n    <List\n      items={students}\n      getKey={(student) => student.id}\n      renderItem={(student) => (\n        <span>\n          {student.name} — {student.score}\n        </span>\n      )}\n    />\n  );\n}",
          explanation: {
            ar: "المترجم استنتج T = Student من items، فأصبح student.name وstudent.score معروفين ومفحوصين داخل دالة العرض.",
            en: "The compiler inferred T = Student from items, so student.name and student.score are known and checked inside the render function.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ReactNode للأطفال، واتحادات حرفية للقيم المسموحة، وقيم افتراضية في التفكيك.",
      "أنواع الأحداث عامة على العنصر، والحالة الفارغة البداية تُكتب صراحة، والمراجع تبدأ null.",
      "ComponentProps يرث خصائص HTML الأصلية بدل إعادة كتابتها.",
      "الاتحاد المميّز يجعل الحالات المستحيلة غير قابلة للتمثيل، والمكوّن العام يحفظ نوع العنصر.",
    ],
    takeawaysEn: [
      "ReactNode for children, literal unions for allowed values, destructuring defaults.",
      "Event types are generic over the element, empty-start state is annotated, refs start null.",
      "ComponentProps inherits native HTML props instead of rewriting them.",
      "Discriminated unions make impossible states unrepresentable; generics preserve item type.",
    ],
    glossary: [
      {
        term: "ReactNode",
        definition: {
          ar: "نوع أي شيء يستطيع React تصييره: نص أو عنصر أو مصفوفة أو فارغ.",
          en: "The type of anything React can render: text, element, array, or empty.",
        },
      },
      {
        term: "Discriminated Union",
        definition: {
          ar: "اتحاد أنواع يميّزه حقل حرفي مشترك، فيضيّق المترجم النوع بعد فحصه.",
          en: "A union of types distinguished by a shared literal field, letting the compiler narrow after checking it.",
        },
      },
      {
        term: "Generic Component",
        definition: {
          ar: "مكوّن بمعامل نوع <T> يحفظ نوع البيانات من المدخلات إلى العرض.",
          en: "A component with a type parameter <T> preserving data type from inputs to rendering.",
        },
      },
    ],
    code: 'import { useState, type ComponentProps, type ReactNode } from "react";\n\ntype BadgeProps = {\n  tone?: "info" | "success" | "warning";\n  children: ReactNode;\n};\n\nfunction Badge({ tone = "info", children }: BadgeProps) {\n  return <span className={`badge badge-${tone}`}>{children}</span>;\n}\n\ntype SearchInputProps = ComponentProps<"input"> & { label: string };\n\nfunction SearchInput({ label, ...rest }: SearchInputProps) {\n  return (\n    <label>\n      {label}\n      <input type="search" {...rest} />\n    </label>\n  );\n}\n\ntype Lesson = { id: string; title: string; done: boolean };\n\nfunction LessonBoard({ lessons }: { lessons: Lesson[] }) {\n  const [query, setQuery] = useState("");\n  const visible = lessons.filter((lesson) => lesson.title.includes(query.trim()));\n  return (\n    <section>\n      <SearchInput\n        label="بحث في الدروس"\n        value={query}\n        onChange={(event) => setQuery(event.target.value)}\n      />\n      <ul>\n        {visible.map((lesson) => (\n          <li key={lesson.id}>\n            {lesson.title}{" "}\n            <Badge tone={lesson.done ? "success" : "info"}>\n              {lesson.done ? "مكتمل" : "قيد التعلم"}\n            </Badge>\n          </li>\n        ))}\n      </ul>\n    </section>\n  );\n}',
    quiz: [
      {
        questionAr: "ما النوع الصحيح لخاصية children تقبل نصًا وعناصر؟",
        questionEn:
          "What is the correct type for children accepting text and elements?",
        optionsAr: ["string فقط", "JSX.Element فقط", "ReactNode", "any"],
        optionsEn: ["string only", "JSX.Element only", "ReactNode", "any"],
        answer: 2,
        explanationAr:
          "ReactNode يشمل النص والعناصر والمصفوفات والقيم الفارغة القابلة للتصيير.",
        explanationEn:
          "ReactNode covers text, elements, arrays, and empty renderable values.",
      },
      {
        questionAr:
          "زر يجب أن يقبل كل خصائص button الأصلية مع label إلزامية. ما التركيبة؟",
        questionEn:
          "A button must accept all native button props plus a required label. Which composition?",
        optionsAr: [
          "إعادة كتابة كل خاصية يدويًا",
          'ComponentProps<"button"> & { label: string }',
          "Record<string, any>",
          "Props بلا نوع",
        ],
        optionsEn: [
          "Rewriting every prop by hand",
          'ComponentProps<"button"> & { label: string }',
          "Record<string, any>",
          "Untyped props",
        ],
        answer: 1,
        explanationAr:
          "ComponentProps يستخرج خصائص العنصر الأصلية والتقاطع يضيف الجديد فقط.",
        explanationEn:
          "ComponentProps extracts native element props; the intersection adds only the new parts.",
      },
      {
        questionAr:
          "رابط بـhref أو زر بـonClick ولا يجوز الاثنان. ما النمذجة الأقوى؟",
        questionEn:
          "A link with href or a button with onClick, never both. Strongest modeling?",
        optionsAr: [
          "خاصيتان اختياريتان مع فحص وقت التشغيل",
          "تعليق يشرح القاعدة",
          "نوع any مع انتباه المطور",
          "اتحاد مميّز بحقل kind يجعل التركيبة الخاطئة خطأ ترجمة",
        ],
        optionsEn: [
          "Two optional props with a runtime check",
          "A comment explaining the rule",
          "any plus developer care",
          "A discriminated union on kind making the wrong combination a compile error",
        ],
        answer: 3,
        explanationAr:
          "الحالات المستحيلة يجب أن تكون غير قابلة للتمثيل في النوع نفسه.",
        explanationEn:
          "Impossible states should be unrepresentable in the type itself.",
      },
      {
        questionAr:
          "في List<T> من أين يعرف المترجم أن T هي Course عند الاستخدام؟",
        questionEn:
          "In List<T>, how does the compiler know T is Course at usage?",
        optionsAr: [
          "يستنتجها من قيمة items الممررة",
          "من اسم المكوّن",
          "من تعليق فوق الاستخدام",
          "لا يعرفها ويعاملها كـany",
        ],
        optionsEn: [
          "It infers it from the passed items value",
          "From the component name",
          "From a comment above the usage",
          "It cannot know and treats it as any",
        ],
        answer: 0,
        explanationAr:
          "الاستنتاج من المدخلات ينشر النوع إلى getKey وrenderItem تلقائيًا.",
        explanationEn:
          "Inference from inputs propagates the type to getKey and renderItem automatically.",
      },
    ],
  },
];
