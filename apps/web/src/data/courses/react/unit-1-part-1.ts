import type { CourseLesson } from "@/data/course-types";

export const reactUnit1Part1: CourseLesson[] = [
  {
    slug: "react-mental-model-fiber",
    titleAr:
      "النموذج الذهني لـ React وبنية Fiber: الواجهة التصريحية، العناصر، التصيير، والمقارنة والتحديث",
    titleEn:
      "React Mental Model & Fiber: declarative UI, elements, rendering, and reconciliation",
    summaryAr:
      "الفرق الجوهري بين البرمجة التصريحية (`UI = f(state)`) وتعديل DOM الأمري، وتشريح كائن العنصر في React (`$$typeof`, `type`, `props`, `key`)، ودور بنية Fiber (بنية React الداخلية لتنظيم تحديث الشاشة دون تجميدها) ذات الشجرتين (`current` و`workInProgress`) في التصيير القابل للمقاطعة، والفرق بين مرحلتَي Render وCommit، وقواعد خوارزمية المقارنة والتحديث (Reconciliation)، وفحص النقاء عبر `StrictMode`، مع تنبيه أمني حول حماية `$$typeof` من حقن JSON.",
    summaryEn:
      "How React's declarative model (`UI = f(state)`) differs from imperative DOM mutation, the anatomy of a React element object (`$$typeof`, `type`, `props`, `key`), Fiber architecture with double-buffered `current` vs `workInProgress` trees for interruptible rendering, Render phase vs Commit phase, reconciliation heuristics, `StrictMode` double-render purity checks, and the `$$typeof` Symbol security boundary against JSON-injected elements.",
    duration: "85 دقيقة",
    source: "https://react.dev/learn/render-and-commit",
    prerequisitesAr: [
      "إتقان JavaScript الحديثة: الدوال، الكائنات، عدم التغيير (Immutability)، و`Symbol`.",
      "فهم أساسي لشجرة DOM وأحداث المتصفح.",
    ],
    prerequisitesEn: [
      "Solid modern JavaScript: functions, objects, immutability, and `Symbol`.",
      "Basic familiarity with the DOM tree and browser events.",
    ],
    objectivesAr: [
      "مقارنة نموذج الواجهة التصريحية (`UI = f(state)`) مع التعديل الأمري المباشر على DOM.",
      "تحليل خصائص كائن العنصر في React (`$$typeof`, `type`, `props`, `key`) وشرح دوره الأمني ضد حقن JSON.",
      "تفسير كيف تفصل بنية Fiber بين مرحلة Render القابلة للمقاطعة ومرحلة Commit المتزامنة باستخدام شجرتَي `current` و`workInProgress`.",
      "التنبؤ بسلوك خوارزمية المقارنة والتحديث (Reconciliation) وفهم سبب مضاعفة التصيير داخل `StrictMode` أثناء التطوير.",
    ],
    objectivesEn: [
      "Contrast declarative UI (`UI = f(state)`) against imperative DOM manipulation.",
      "Inspect React element object fields (`$$typeof`, `type`, `props`, `key`) and explain how `$$typeof` defends against JSON-injected elements.",
      "Explain how Fiber separates the interruptible Render phase from the synchronous Commit phase via `current` and `workInProgress` trees.",
      "Predict reconciliation heuristic outcomes and explain why `StrictMode` double-renders components in development.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما React؟",
            "en": "From zero, no background 1: what is React?"
          },
          "paragraphs": {
            "ar": [
              "مكتبة لبناء واجهات ويب من مكوّنات صغيرة قابلة لإعادة الاستخدام، مثل قطع ليغو: زر وبطاقة وقائمة.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات React خطوة بخطوة",
            "en": "From zero 2: set up React tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Node.js من nodejs.org وتحقق بـ node --version، ثم أنشئ مشروعًا بـ npm create vite@latest my-app -- --template react وادخل المجلد وشغّل npm install ثم npm run dev وافتح الرابط المحلي في المتصفح. ثبّت VS Code.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في React",
            "en": "From zero 3: your first practical success in React"
          },
          "paragraphs": {
            "ar": [
              "غيّر نص العنوان في src/App.jsx إلى Hello, World! واحفظ؛ ستتحدث الصفحة فورًا. هذا أول نجاح: عدّلت مكوّنًا ورأيت النتيجة.",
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
              "الترتيب المنطقي الذي يتبعه هذا الكورس: HTML ثم CSS ثم JavaScript (متغيرات وشروط وحلقات ودوال ومصفوفات) ثم مكوّنات React وحالتها ثم هياكل البيانات ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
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
          ar: ["قبل أي حديث عن كيفية عمل React من الداخل، هذا هو أبسط مكوّن (Component): دالة عادية ترجع عنوانًا يظهر على الشاشة. كل مكوّنات React الكبيرة مبنية على هذه الفكرة الصغيرة نفسها."],
          en: ["Before how React works internally, here is the simplest component: an ordinary function that returns a heading shown on screen. Every large React component is built on this same small idea."],
        },
        code: {
          language: "tsx",
          snippet: "function Welcome() {\n  return <h1>مرحبًا بك في سند</h1>;\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `function Welcome() {` يعرّف دالة اسمها Welcome، واسمها يبدأ بحرف كبير لأن React يعامل الأسماء الكبيرة كمكوّنات. (2) `return <h1>مرحبًا بك في سند</h1>;` يرجع ما سيظهر على الشاشة: عنوانًا رئيسيًا فيه النص، وهذه الكتابة الشبيهة بـHTML داخل JavaScript اسمها JSX. (3) `}` يغلق الدالة. عندما تستخدم <Welcome /> في مكان آخر، يعرض React هذا العنوان.",
            en: "Line by line: (1) `function Welcome() {` defines a function named Welcome; the capital letter tells React it is a component. (2) `return <h1>...</h1>;` returns what appears on screen: a heading with the text. This HTML-like syntax inside JavaScript is called JSX. (3) `}` closes the function. Using <Welcome /> elsewhere makes React display this heading.",
          },
          expectedOutput: "يظهر على الشاشة عنوان رئيسي: مرحبًا بك في سند",
        },
      },
      {
        "title": {
          "ar": "ابدأ عمليًا أولًا: أنشئ مشروعك وأول مكوّن",
          "en": "Start hands-on: create your project and first component"
        },
        "paragraphs": {
          "ar": [
            "قبل خريطة React الداخلية، ابنِ شيئًا يعمل: ثبّت Node.js (LTS)، ثم أنشئ مشروعًا بأداة Vite الرسمية كما في الأوامر أدناه، وشغّل خادم التطوير وافتح العنوان الذي يطبعه. ستظهر صفحة جاهزة؛ احذف محتوى src/App.tsx وضع مكوّنك الأول مكانه.",
            "المكوّن دالة تعيد وصفًا للواجهة بلغة JSX تشبه HTML داخل JavaScript. غيّر النص واحفظ، وستتحدث الصفحة فورًا دون إعادة تحميل كاملة (HMR). حين ترى اسمك على الشاشة فقد امتلكت حلقة العمل التي ستدور فيها بقية الكورس، وبعدها يصبح شرح ما تحت الغطاء مفهومًا لأنه يفسر ما رأيته."
          ],
          "en": [
            "Before React's internal map, build something that works: install Node.js (LTS), scaffold a project with the official Vite tool as in the commands below, start the dev server, and open the address it prints. A starter page appears; clear src/App.tsx and put your first component in its place.",
            "A component is a function returning a UI description in JSX, which looks like HTML inside JavaScript. Change the text and save, and the page updates instantly without a full reload (HMR). Once your name is on screen you own the work loop the rest of the course spins in, and the under-the-hood explanation then makes sense because it explains what you saw."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "# إنشاء مشروع React جديد وتشغيله\nnpm create vite@latest sanad-react -- --template react-ts\ncd sanad-react\nnpm install\nnpm run dev\n# افتح العنوان المطبوع (غالبًا http://localhost:5173)\n# ثم ضع في src/App.tsx:\n#   export default function App() {\n#     return <h1>أهلًا من أول مكوّن React</h1>;\n#   }",
          "explanation": {
            "ar": "أربعة أوامر: إنشاء، دخول، تثبيت الاعتماديات، تشغيل خادم التطوير؛ والمكوّن في التعليق هو كل ما تحتاجه لترى نتيجتك الأولى.",
            "en": "Four commands: scaffold, enter, install dependencies, run the dev server; the component in the comment is all you need for a first result."
          },
          "expectedOutput": "VITE ready in 300 ms\n➜  Local:   http://localhost:5173/\n(ثم تظهر في المتصفح: أهلًا من أول مكوّن React)"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "لا تقرأ ملفات المشروع كلها الآن؛ ملف واحد يهمك اليوم هو src/App.tsx، والبقية تتكشف درسًا درسًا.",
            "en": "Do not read every project file now; the one file that matters today is src/App.tsx, and the rest reveals itself lesson by lesson."
          }
        }
      },
      {
        title: {
          ar: "الواجهة التصريحية (`UI = f(state)`) مقابل التعديل الأمري على DOM",
          en: "Declarative UI (`UI = f(state)`) vs imperative DOM manipulation",
        },
        paragraphs: {
          ar: [
            "في أسلوب DOM الأمري (**Imperative**)، تكتب خطوات دقيقة لتحويل الواجهة من حالة إلى أخرى: «ابحث عن العنصر عبر `querySelector`، أضف صنف `is-active`، غيّر `textContent`، واحذف زر الإرسال». مع نمو التطبيق تتشابك هذه الخطوات ويصبح من السهل أن تتعارض الواجهة مع البيانات الفعلية.",
            "يعتمد **React** نموذجًا تصريحيًا (**Declarative**) يُختصر في المعادلة الذهنية **`UI = f(state)`**: بدلاً من إصدار أوامر لتحديث الشاشة خطوة بخطوة، تصف كيف يجب أن تبدو الواجهة لحالة معيّنة (`state`). عند تغيّر الحالة، يستدعي React دوال المكوّنات لإنتاج وصف جديد للشجرة، ثم يتولّى بنفسه حساب أصغر مجموعة من التغييرات اللازمة على DOM الحقيقي.",
          ],
          en: [
            "In **imperative** DOM code, you micromanage every transition between UI states: query a node, toggle a class, rewrite `textContent`, hide a button. As screens grow, keeping every possible state transition consistent becomes brittle and error-prone.",
            "**React** flips this into a **declarative** model summarized as **`UI = f(state)`**: you describe what the UI should look like for a given state snapshot. Whenever state changes, React calls your component functions to produce a fresh description of the tree and figures out the minimal DOM mutations needed to match it.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// DOM أمري: تدير كل انتقال يدويًا
function updateBadgeImperative(count: number) {
  const badge = document.getElementById("badge");
  if (!badge) return;
  badge.textContent = count > 0 ? String(count) : "";
  badge.hidden = count === 0;
}

// React تصريحي: تصف الواجهة للحالة الحالية
export function NotificationBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return <span className="badge">{count}</span>;
}`,
          expectedOutput: "count=3 ← <span class=\"badge\">3</span>\ncount=0 ← لا شيء (null، والشارة مخفية)",
          explanation: {
            ar: "في النسخة التصريحية لا تكتب منطق «إخفاء أو إظهار يدوي»؛ تصف فقط النتيجة لـ `count = 0` ولغيرها، ويتولى React الباقي.",
            en: "In the declarative version you never write manual show/hide mutations; you simply describe the output for `count === 0` vs `count > 0`, and React handles DOM updates.",
          },
        },
      },
      {
        title: {
          ar: "تشريح كائن العنصر في React (`React Element`)",
          en: "Anatomy of a React element object",
        },
        paragraphs: {
          ar: [
            "عندما تُعيد دالة مكوّن وسوم JSX، فهي لا تنشئ عقد DOM حقيقية؛ بل تُنتج كائنات JavaScript خفيفة وغير قابلة للتغيير تُسمّى **عناصر React (React Elements)**. تصف هذه الكائنات «ما تريد عرضه» فقط، مما يجعل إنشاءها ومقارنتها أرخص بكثير من لمس DOM مباشرة.",
            'يحتوي كل عنصر React داخليًا على أربعة حقول أساسية: **`$$typeof`** (رمز `Symbol` يميّز العنصر الحقيقي)، و**`type`** (سلسلة مثل `"button"` أو مرجع لدالة مكوّن)، و**`props`** (كائن يحتوي على الخصائص والـ `children`)، و**`key`** (معرّف اختياري يستخدمه React لتتبّع الهوية بين الأشقاء). لاحظ أن `key` لا يُمرَّر داخل `props` في React 19؛ بل يبقى خاصية منفصلة على مستوى العنصر.',
          ],
          en: [
            "Returning JSX from a component does not create real DOM nodes. It creates lightweight, immutable plain JavaScript objects called **React elements**. Because elements are just descriptions of what should appear on screen, creating them is far cheaper than allocating and mutating real DOM nodes.",
            'Internally, a React element holds four core fields: **`$$typeof`** (a `Symbol` tag verifying authenticity), **`type`** (a host tag string like `"button"` or a component function reference), **`props`** (attributes plus `children`), and **`key`** (an optional sibling identity hint). In React 19, `key` stays outside `props` on the element itself.',
          ],
        },
        code: {
          language: "tsx",
          snippet: `// استدعاء زر Save بصنف primary ومفتاح save
// ينتج مفهوميًا كائن عنصر عاديًا مثل:
const saveElement = {
  $$typeof: Symbol.for("react.transitional.element"),
  type: "button",
  key: "save",
  props: {
    className: "primary",
    children: "Save",
  },
};`,
          expectedOutput: "{ type: \"button\", key: \"save\",\n  props: { className: \"primary\", children: \"Save\" } }",
          explanation: {
            ar: 'في React 19 يستخدم المحرّك الرمز `Symbol.for("react.transitional.element")` (وكان قديمًا `Symbol.for("react.element")`). وجوده هو الحاجز الأمني ضد كائنات JSON المزوّرة.',
            en: 'React 19 tags elements with `Symbol.for("react.transitional.element")` (previously `Symbol.for("react.element")`). This Symbol acts as a security tag against forged JSON objects.',
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "حماية أمنية: لماذا يستخدم React الرمز `$$typeof` (Symbol)؟",
            en: "Security: why React tags elements with a `$$typeof` Symbol",
          },
          body: {
            ar: 'تخيّل أن خادمًا أعاد كائن JSON قادمًا من مستخدم يشبه عنصر React مثل `{ "type": "div", "props": { "dangerouslySetInnerHTML": ... } }` ثم وضعته بالخطأ داخل JSX. لأن صيغة **JSON لا تستطيع تمثيل قيم `Symbol`** إطلاقًا، فإن الكائن القادم من `JSON.parse()` لن يمتلك الرمز `Symbol.for("react.transitional.element")`. يرفض React تصيير أي كائن لا يطابق هذا الرمز، مما يمنع ثغرة حقن عناصر React عبر JSON.',
            en: 'Suppose a backend bug or injection returns a JSON object shaped like `{ "type": "div", "props": { "dangerouslySetInnerHTML": ... } }` and your code renders it inside JSX. Because **JSON cannot serialize or represent JavaScript `Symbol` values**, any object parsed via `JSON.parse()` lacks the genuine `$$typeof` Symbol. React refuses to render it, neutralizing JSON-injected element attacks.',
          },
        },
      },
      {
        title: {
          ar: "بنية Fiber: شجرتا `current` و`workInProgress` والتصيير القابل للمقاطعة",
          en: "Fiber architecture: `current` vs `workInProgress` trees and interruptible rendering",
        },
        paragraphs: {
          ar: [
            "كانت المكدّسات القديمة في React (قبل Fiber) تنفّذ المقارنة والتحديث بشكل عودي متزامن غير قابل للمقاطعة؛ إذا استغرقت شجرة كبيرة 80ms، تتجمّد نقرات المستخدم والرسوم المتحركة حتى تنتهي. جاءت **بنية Fiber** لتمثّل كل مكوّن أو عقدة DOM ككائن عمل مستقل يُدعى **Fiber Node** مرتبط بقائمة مترابطة (`child`, `sibling`, `return`) بدل الاعتماد على مكدّس JavaScript.",
            "يحتفظ React بشجرتَين متوازيتَين بتقنية **التخزين المزدوج (Double Buffering)**: شجرة **`current`** التي تطابق ما هو معروض حاليًا على الشاشة، وشجرة **`workInProgress`** التي يبني عليها التحديث الجديد في الخلفية عبر مؤشّر `alternate` يربط كل عقدة بنظيرتها. بفضل هذه البنية، يستطيع React إيقاف العمل مؤقتًا لتمرير حدث مستخدم عاجل أو إطار رسم، ثم استئناف البناء أو التخلّي عنه دون ترك DOM في حالة غير مكتملة.",
          ],
          en: [
            "React's pre-Fiber stack reconciler walked trees recursively without pausing: if a large update took 80ms, typing and animations froze until it finished. **Fiber** replaces recursion with a linked-list tree of **Fiber nodes** (`child`, `sibling`, `return`), turning rendering into discrete units of work that React can schedule and pause.",
            "React uses **double buffering** with two trees: the **`current`** tree reflects what is currently committed to the screen, while the **`workInProgress`** tree is assembled off-screen (linked node-by-node via `alternate`). Because React never mutates the live DOM while building `workInProgress`, it can pause, prioritize urgent interactions, or discard stale work without tearing the UI.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة مرحلتَي Render وCommit في React",
            en: "Render phase vs Commit phase in React",
          },
          headers: {
            ar: ["الجانب", "مرحلة Render", "مرحلة Commit"],
            en: ["Aspect", "Render phase", "Commit phase"],
          },
          rows: [
            {
              cellsAr: [
                "ماذا يحدث؟",
                "استدعاء دوال المكوّنات وحساب الفروق وبناء شجرة `workInProgress`",
                "تطبيق التغييرات المحسوبة على DOM وتشغيل الـ refs و`useLayoutEffect`",
              ],
              cellsEn: [
                "What happens",
                "Calls component functions, diffs trees, builds `workInProgress`",
                "Applies DOM mutations, attaches refs, runs `useLayoutEffect`",
              ],
            },
            {
              cellsAr: [
                "قابلة للمقاطعة؟",
                "نعم — قد يوقفها React أو يعيد تشغيلها أو يلغيها",
                "لا — متزامنة وذرية لتجنّب واجهة ناقصة",
              ],
              cellsEn: [
                "Interruptible?",
                "Yes — React can pause, restart, or abort work",
                "No — synchronous and atomic to avoid torn UI",
              ],
            },
            {
              cellsAr: [
                "الآثار الجانبية (Side Effects)",
                "ممنوعة — يجب أن تكون المكوّنات نقية (Pure)",
                "مسموحة داخل `useEffect` / `useLayoutEffect` ومعالجات الأحداث",
              ],
              cellsEn: [
                "Side effects",
                "Forbidden — components must stay pure",
                "Allowed inside Effects and event handlers",
              ],
            },
            {
              cellsAr: [
                "تبديل الشجرة",
                "تعمل على `workInProgress` خارج الشاشة",
                "تُبدّل مؤشّر الجذر ليصبح `workInProgress` هو `current` الجديد",
              ],
              cellsEn: [
                "Tree pointer swap",
                "Works off-screen on `workInProgress`",
                "Swaps root pointer so `workInProgress` becomes `current`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قواعد المقارنة والتحديث (Reconciliation) وفحص `StrictMode`",
          en: "Reconciliation heuristics and `StrictMode` double-rendering",
        },
        paragraphs: {
          ar: [
            "مقارنة شجرتَين عشوائيتَين بأمثل طريقة رياضية تكلّف تعقيدًا زمنيًا `O(n^3)`، وهو غير عملي للواجهات. لذلك يعتمد React خوارزمية **مصالحة إرشادية (Heuristic)** بتعقيد `O(n)` قائمة على افتراضين ذكيَين: أولًا، عنصران من **نوعَين مختلفَين** (مثل `<div>` ثم `<section>` أو `<Counter>` ثم `<Timer>`) يُنتجان شجرتَين مختلفتَين كليًا، فيهدم React الشجرة القديمة مع حالتها ويبني الجديدة من الصفر. ثانيًا، عند بقاء النوع نفسه في الموضع نفسه، يحتفظ React بعقدة DOM والحالة الداخلية ويحدّث الـ `props` المتغيّرة فقط.",
            "عند تغيّر ترتيب الأشقاء ضمن قائمة، تساعد خاصية **`key`** خوارزمية المقارنة والتحديث على مطابقة كل عنصر بنظيره في التصيير السابق بدل مقارنة العناصر بالفهرس الأعمى. أما **`<StrictMode>`** في وضع التطوير فقط، فيستدعي React دوال المكوّنات **مرّتين** عمدًا لاكتشاف الآثار الجانبية غير النقية (مثل تعديل متغيّر خارجي أو مصفوفة واردة في `props`). لا يحدث هذا الاستدعاء المزدوج في بناء الإنتاج (Production Build).",
          ],
          en: [
            "General tree-diffing algorithms run in `O(n^3)` time, which is far too slow for interactive UIs. React uses an `O(n)` **heuristic reconciliation** based on two assumptions: (1) elements of **different types** (e.g., `<div>` replaced by `<section>`, or `<Counter>` swapped for `<Timer>`) produce different trees, so React tears down the old subtree and its state and mounts a fresh one; (2) elements of the **same type** at the same position keep the DOM node and state while updating changed props.",
            "Across sibling lists, **`key`** lets React match existing children to new ones instead of comparing strictly by index. Finally, in development only, **`<StrictMode>`** intentionally **double-invokes** component render functions to surface impure bugs (like mutating external variables or input props). Production builds never double-render for `StrictMode`.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { StrictMode, useState } from "react";

function ProfileCard({ user }: { user: { name: string } }) {
  // يستدعي React هذا مرتين في التطوير تحت StrictMode لكشف عدم النقاء
  return <h2>{user.name}</h2>;
}

export function App() {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <StrictMode>
      {/* الموضع نفسه ونوعا عنصر مختلفان ← تُعاد تهيئة حالة الشجرة القديمة */}
      {isEditing ? (
        <section>
          <ProfileCard user={{ name: "Lina" }} />
        </section>
      ) : (
        <div>
          <ProfileCard user={{ name: "Lina" }} />
        </div>
      )}
      <button onClick={() => setIsEditing((prev) => !prev)}>
        Toggle wrapper
      </button>
    </StrictMode>
  );
}`,
          expectedOutput: "[يظهر] Lina داخل <div> وزر Toggle wrapper\nبعد النقر ← Lina داخل <section> (تُعاد تهيئة حالتها)",
          explanation: {
            ar: "تبديل الغلاف من `<div>` إلى `<section>` يجعل React يعتبر الشجرة مختلفة فيعيد بناء `ProfileCard` من الصفر بدل تحديثه في مكانه.",
            en: "Switching the wrapper from `<div>` to `<section>` causes React to treat the subtree as a different type and remount `ProfileCard` instead of updating it in place.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن استدعاء المكوّن مرتين في `StrictMode` يعني خللاً في الإنتاج",
          en: "Thinking `StrictMode` double-rendering happens in production",
        },
        body: {
          ar: "مضاعفة التصيير ميزة فحص في وضع التطوير فقط لكشف عدم النقاء. إذا ظهر لك خلل عند تشغيلها مرتين (مثل دفع عنصر مرتين في مصفوفة خارجية)، فالحل إصلاح عدم النقاء في المكوّن وليس حذف `<StrictMode>`.",
          en: "Double-rendering is strictly a development-only purity check. If it triggers a bug (like pushing twice into an external array), fix the impurity in the component rather than removing `<StrictMode>`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الخلط بين `key` وخصائص `props` أو افتراض وصولها داخل المكوّن",
          en: "Expecting `key` to appear inside `props`",
        },
        body: {
          ar: "يحتفظ React بالـ `key` لنفسه لإدارة المقارنة والتحديث ولا يمرّرها داخل `props`. إذا احتاج المكوّن إلى المعرّف نفسه، مرّره باسم صريح مثل `id={item.id}`.",
          en: "React consumes `key` internally for reconciliation and never forwards it in `props`. If your component needs that identifier, pass it explicitly as `id={item.id}`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تشخيص فقدان الحالة عند تغيير نوع الغلاف",
          en: "Exercise 1: Diagnose state loss when swapping wrapper types",
        },
        prompt: {
          ar: "لديك مكوّن `<Counter />` يُعرض داخل `<div>` عندما تكون `compact = false`، وداخل `<section>` عندما تكون `compact = true`. لماذا يُصفّر العدّاد في كل مرة تتغير فيها `compact`؟ عدّل الشيفرة ليحافظ العدّاد على حالته.",
          en: "A `<Counter />` renders inside `<div>` when `compact = false` and inside `<section>` when `compact = true`. Why does its state reset whenever `compact` flips? Fix it so the count persists.",
        },
        hint: {
          ar: "حافظ على نفس نوع العنصر الجذر (`<div>`) في كلا الفرعين وغيّر فقط `className` أو الخصائص.",
          en: "Keep the same element type (`<div>`) in both branches and vary only `className` or props.",
        },
        solution: {
          language: "tsx",
          code: `export function Dashboard({ compact }: { compact: boolean }) {
  // نفس نوع جذر <div> يحفظ حالة <Counter /> عبر تبديلات
  return (
    <div className={compact ? "panel-compact" : "panel-full"}>
      <Counter />
    </div>
  );
}`,
          explanation: {
            ar: "طالما بقي العنصر الجذر `<div>` و`<Counter />` في الموضع نفسه، يحدّث React الخصائص في مكانه دون هدم الحالة.",
            en: "Keeping the wrapper type as `<div>` and `<Counter />` in the same position lets React update props in place without resetting state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "React يعمل بنموذج تصريحي (`UI = f(state)`)؛ أنت تصف الحالة النهائية ويتولى React تحديث DOM.",
      "عناصر React هي كائنات JavaScript عادية تحتوي على رمز `$$typeof` الذي يمنع حقن عناصر مزوّرة عبر JSON.",
      "تفصل بنية Fiber بين مرحلة Render (قابلة للمقاطعة ويجب أن تكون نقية) ومرحلة Commit (متزامنة وتلمس DOM).",
      "`<StrictMode>` يعيد استدعاء المكوّنات مرتين في التطوير فقط لكشف الآثار الجانبية غير النقية.",
    ],
    takeawaysEn: [
      "React is declarative (`UI = f(state)`); you describe the target UI and React computes minimal DOM updates.",
      "React elements are plain objects tagged with a `$$typeof` Symbol that blocks JSON-injected element attacks.",
      "Fiber separates the interruptible, pure Render phase from the synchronous Commit phase via double-buffered trees.",
      "`<StrictMode>` double-invokes renders in development only to expose impure side effects.",
    ],
    glossary: [
      {
        term: "Fiber Node",
        definition: {
          ar: "وحدة العمل الداخلية في React التي تمثل مكوّنًا أو عقدة DOM وتُرتَّب في قائمة مترابطة تدعم إيقاف العمل واستئنافه.",
          en: "React's internal unit of work representing a component or DOM node in a linked-list tree that supports pausing and resuming.",
        },
      },
      {
        term: "Reconciliation",
        definition: {
          ar: "خوارزمية مقارنة شجرة العناصر الجديدة بالسابقة (`O(n)`) لتحديد أصغر تعديلات لازمة على DOM.",
          en: "React's `O(n)` heuristic tree-diffing process that determines the minimal DOM updates between renders.",
        },
      },
      {
        term: "$$typeof",
        definition: {
          ar: "حقل يستخدم `Symbol` للتحقّق من أن الكائن عنصر React حقيقي وليس بيانات JSON قادمة من الشبكة.",
          en: "A `Symbol`-valued tag proving an object is a genuine React element rather than untrusted JSON.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { useState } from "react";

// مثال React تصريحي: واجهة دالة حالة بحتًا
export function RenderPhaseDemo() {
  const [count, setCount] = useState(0);
  const [accent, setAccent] = useState(false);

  return (
    <div className={accent ? "card accent" : "card"}>
      <h3>Count: {count}</h3>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <button onClick={() => setAccent((a) => !a)}>Toggle Style</button>
    </div>
  );
}`,
    quiz: [
      {
        questionAr:
          "لماذا يستخدم React رمز `Symbol` في الحقل الداخلي `$$typeof` داخل كائن العنصر؟",
        questionEn:
          "Why does React store a `Symbol` in the internal `$$typeof` field of element objects?",
        optionsAr: [
          "لتسريع تحويل JSX إلى DOM داخل المتصفح",
          "لتسلسل عناصر React وإرسالها بسهولة داخل استجابات JSON",
          "لمنع حقن عناصر React مزوّرة قادمة عبر JSON لأن JSON لا يدعم `Symbol`",
          "لتمرير قيمة `key` تلقائيًا إلى `props`",
        ],
        optionsEn: [
          "To accelerate JSX parsing inside the browser engine",
          "To serialize React elements directly inside JSON payloads",
          "To block forged React elements from JSON since JSON cannot represent `Symbol`",
          "To forward the `key` field automatically into `props`",
        ],
        answer: 2,
        explanationAr:
          "لا تستطيع صيغة JSON تمثيل قيم `Symbol`، لذا يرفض React تصيير أي كائن مزيّف قادم من `JSON.parse()` يفتقر إلى `$$typeof` الحقيقي.",
        explanationEn:
          "JSON cannot encode JavaScript `Symbol` values, so React rejects forged element-shaped objects parsed from untrusted JSON.",
      },
      {
        questionAr: "أي عبارة تصف مرحلة **Render** في بنية Fiber بشكل صحيح؟",
        questionEn:
          "Which statement accurately describes the **Render** phase in Fiber?",
        optionsAr: [
          "نقية وقابلة للمقاطعة وتبني شجرة `workInProgress` دون تعديل DOM الفعلي",
          "متزامنة وغير قابلة للمقاطعة وتنفّذ تغييرات DOM فورًا",
          "تعمل فقط عند إزالة المكوّن من الشاشة",
          "المكان المخصّص لإطلاق طلبات `fetch` وتعديل متغيّرات عامة",
        ],
        optionsEn: [
          "Pure and interruptible; builds the `workInProgress` tree without mutating the live DOM",
          "Synchronous and uninterruptible; writes directly to the DOM",
          "Only runs when a component unmounts",
          "The right place for `fetch` calls and global mutations",
        ],
        answer: 0,
        explanationAr:
          "مرحلة Render تحسب الفروق خارج الشاشة وتجب نقاؤها؛ أما لمس DOM فيتم ذريًا ومتزامنًا في مرحلة Commit.",
        explanationEn:
          "The Render phase computes changes off-screen and must remain pure; DOM mutations happen atomically during the Commit phase.",
      },
      {
        questionAr:
          "عند استبدال `<div><Counter /></div>` بـ `<section><Counter /></section>` في نفس الموضع، ماذا يفعل React؟",
        questionEn:
          "When `<div><Counter /></div>` is replaced by `<section><Counter /></section>` at the same position, what does React do?",
        optionsAr: [
          "يحوّل وسم `<div>` إلى `<section>` مع الحفاظ على حالة `Counter`",
          "يتجاهل تغيير الغلاف لأن `Counter` لم يتغيّر",
          "يطلق خطأ وقت التشغيل في وضع التطوير فقط",
          "يهدم الشجرة القديمة وحالة `Counter` ثم يركّب شجرة جديدة من الصفر",
        ],
        optionsEn: [
          "Renames the `<div>` tag to `<section>` while keeping `Counter` state",
          "Ignores the wrapper change because `Counter` is unchanged",
          "Throws a runtime error in development only",
          "Unmounts the old subtree and `Counter` state, then mounts a fresh tree",
        ],
        answer: 3,
        explanationAr:
          "وفق قاعدة المقارنة والتحديث، اختلاف نوع العنصر الجذر (`div` مقابل `section`) يجعل React يعامل الشجرة ككل بأنها جديدة.",
        explanationEn:
          "Under React's reconciliation heuristic, changing the element type (`div` vs `section`) tears down and remounts the entire subtree.",
      },
      {
        questionAr:
          "ما الغرض الرئيسي من استدعاء دوال المكوّنات مرتين داخل `<StrictMode>`؟",
        questionEn:
          "What is the primary purpose of `<StrictMode>` double-rendering components?",
        optionsAr: [
          "تحسين سرعة التصيير في بيئة الإنتاج",
          "كشف الآثار الجانبية غير النقية مبكرًا أثناء التطوير فقط",
          "مضاعفة تحديثات DOM لضمان ثبات الشاشة",
          "التأكد من أن جميع المصفوفات تحتوي على `key`",
        ],
        optionsEn: [
          "Speeding up production rendering",
          "Surfacing impure render logic early in development only",
          "Flushing DOM updates twice for visual stability",
          "Verifying that every array contains a `key`",
        ],
        answer: 1,
        explanationAr:
          "في التطوير فقط، يساعد التصيير المزدوج على كشف أي مكوّن يعدّل بيانات خارجية أو غير نقية. لا يحدث ذلك في الإنتاج.",
        explanationEn:
          "In development only, double-rendering exposes components that violate purity by mutating external data or state. Production builds skip it.",
      },
    ],
  },
  {
    slug: "react-components",
    titleAr: "المكوّنات وJSX: التحويل الحديث، النقاء، عقد `props`، ونمط التركيب",
    titleEn:
      "React Components & JSX: modern transform, purity, props contract, and composition",
    summaryAr:
      "كيف تتحوّل صيغة JSX إلى استدعاءات `jsx()` و`jsxs()` من `react/jsx-runtime` مقارنةً بالتحويل القديم `React.createElement`، وقواعد JSX الأساسية، والتهريب التلقائي ضد XSS مقابل خطر `dangerouslySetInnerHTML`، ومفهوم المكوّنات النقية، وعقد `props` للقراءة فقط، ونمط `children` والتركيب (Composition / Slots).",
    summaryEn:
      "How JSX compiles to `jsx()`/`jsxs()` from `react/jsx-runtime` vs legacy `React.createElement`, core JSX syntax rules, automatic XSS escaping vs `dangerouslySetInnerHTML`, pure components, the read-only `props` contract, and `children` plus slot-based composition.",
    duration: "70 دقيقة",
    source: "https://react.dev/learn/writing-markup-with-jsx",
    prerequisitesAr: [
      "الدرس السابق: النموذج الذهني لـ React وكائن العنصر.",
      "معرفة أساسية بتفكيك الكائنات (Destructuring) والقيم الافتراضية في JavaScript.",
    ],
    prerequisitesEn: [
      "Previous lesson: React's mental model and element objects.",
      "Familiarity with JavaScript object destructuring and default parameters.",
    ],
    objectivesAr: [
      "تفسير الفرق بين تحويل JSX التلقائي الحديث (`react/jsx-runtime`) والتحويل الكلاسيكي (`React.createElement`).",
      "كتابة JSX صحيح دلاليًا (جذر واحد / Fragment، إغلاق الوسوم، `className`/`htmlFor`، وخصائص camelCase).",
      "التمييز بين التهريب التلقائي الآمن للنصوص في JSX ومخاطر `dangerouslySetInnerHTML`.",
      "تطبيق قواعد نقاء المكوّنات وعقد `props` للقراءة فقط ونمط التركيب عبر `children` والفتحات (Slots).",
    ],
    objectivesEn: [
      "Explain the difference between the modern automatic JSX transform (`react/jsx-runtime`) and legacy `React.createElement`.",
      "Write valid JSX following single-root/Fragment, tag-closing, `className`/`htmlFor`, and camelCase rules.",
      "Contrast React's automatic text escaping against the XSS risks of `dangerouslySetInnerHTML`.",
      "Apply component purity, the read-only `props` contract, and `children`/slot composition patterns.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "تحويل JSX الحديث (`react/jsx-runtime`) مقابل `React.createElement`",
          en: "JSX transform: `react/jsx-runtime` (`jsx`/`jsxs`) vs legacy `createElement`",
        },
        paragraphs: {
          ar: [
            "لا تفهم المتصفحات صيغة **JSX** مباشرة؛ بل يترجمها المترجم (مثل Babel أو SWC أو TypeScript) قبل التنفيذ إلى استدعاءات دوال JavaScript تُرجع كائنات عناصر React. تاريخيًا، كان التحويل الكلاسيكي يستبدل كل وسم بـ `React.createElement(type, props, ...children)`، مما كان يجبرك على استيراد `React` في أعلى كل ملف.",
            "منذ React 17 واستمرارًا في **React 19**، يعتمد التحويل التلقائي الحديث (**Automatic Runtime**) على دوال **`jsx()`** (لطفل واحد أو بلا أطفال) و**`jsxs()`** (لعدة أطفال ثابتين) المستوردة تلقائيًا من **`react/jsx-runtime`**. يمرّر هذا التحويل `children` داخل كائن `props` مباشرةً ويمرّر `key` كمعامل ثالث منفصل، مما يزيل الحاجة لاستيراد `React` ويسمح بتحسينات أداء وتصيير أسرع.",
          ],
          en: [
            'Browsers cannot execute **JSX** directly; build tools (TypeScript, SWC, Babel) compile it into JavaScript function calls that return React element objects. Under the legacy classic transform, JSX compiled to `React.createElement(type, props, ...children)`, requiring `import React from "react"` in every file.',
            "With the modern **automatic JSX runtime** (standard in **React 19**), compilers auto-import **`jsx()`** (single/no child) and **`jsxs()`** (multiple static children) from **`react/jsx-runtime`**. It passes `children` directly inside `props` and passes `key` as a separate third argument — eliminating unused `React` imports and enabling cleaner element creation.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `// ما تكتبه:
export function Greeting({ name }: { name: string }) {
  return (
    <div className="card">
      <h1>Welcome</h1>
      <p>{name}</p>
    </div>
  );
}

// الخرج المترجم بـreact/jsx-runtime الحديث (مفهوميًا):
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function GreetingCompiled({ name }: { name: string }) {
  return _jsxs("div", {
    className: "card",
    children: [
      _jsx("h1", { children: "Welcome" }),
      _jsx("p", { children: name }),
    ],
  });
}`,
          expectedOutput: "[يظهر] Welcome عنوانًا، واسم المستخدم فقرة داخل .card\n(المترجم يحوّلها إلى _jsxs/_jsx من react/jsx-runtime)",
          explanation: {
            ar: "لاحظ أن `<div>` يحتوي على أكثر من طفل فاستُخدم `_jsxs`، بينما `<h1>` و`<p>` يحويان طفلاً واحدًا فاستُخدم `_jsx`.",
            en: "Notice `<div>` has multiple static children so the compiler emits `_jsxs`, whereas `<h1>` and `<p>` each have one child so they emit `_jsx`.",
          },
        },
      },
      {
        title: {
          ar: "قواعد JSX الأساسية ولماذا توجد",
          en: "Core JSX rules and why they exist",
        },
        paragraphs: {
          ar: [
            "لأن JSX يُترجَم في النهاية إلى كائنات ودوال JavaScript، فإنه يفرض ثلاث قواعد صارمة: أولًا، **إرجاع عنصر جذر واحد** (لأن الدالة لا تستطيع إرجاع قيمتَين معًا) — استخدم **Fragment** (`<>...</>`) إذا لم ترد إضافة `<div>` زائد إلى DOM. ثانيًا، **إغلاق جميع الوسوم** بما فيها الوسوم المفردة مثل `<img />` و`<input />` و`<br />`. ثالثًا، كتابة معظم السمات بصيغة **camelCase** (مثل `strokeWidth` و`onClick`)، مع استبدال الكلمات المحجوزة في JavaScript: **`className`** بدل `class`، و**`htmlFor`** بدل `for`.",
            "لإدراج تعبير JavaScript ديناميكي داخل JSX استخدم الأقواس المعقوفة **`{}`** (مثل `{user.name}` أو `style={{ padding: 12 }}`). أما سمات الوصولية **`aria-*`** وسمات البيانات **`data-*`** فتحتفظ بشرطتها العادية لأسباب تاريخية.",
          ],
          en: [
            "Because JSX compiles to JavaScript expressions and object keys, it enforces three core rules: (1) **return a single root element** (a function cannot return two sibling objects) — wrap siblings in a **Fragment** (`<>...</>`) to avoid extra DOM nodes; (2) **close every tag**, including self-closing ones like `<img />`, `<input />`, and `<br />`; (3) use **camelCase** for most attributes (`strokeWidth`, `onClick`) and avoid reserved JS keywords via **`className`** (instead of `class`) and **`htmlFor`** (instead of `for`).",
            "Use curly braces **`{}`** to escape back into JavaScript expressions inside markup (for example `{user.name}` or `style={{ padding: 12 }}`). Accessibility **`aria-*`** and **`data-*`** attributes keep their hyphens.",
          ],
        },
        table: {
          title: {
            ar: "أبرز الفروق بين سمات HTML وJSX",
            en: "Common HTML vs JSX attribute differences",
          },
          headers: {
            ar: ["HTML", "JSX", "السبب"],
            en: ["HTML", "JSX", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "`class`",
                "`className`",
                "`class` كلمة محجوزة في JavaScript",
              ],
              cellsEn: [
                "`class`",
                "`className`",
                "`class` is a reserved keyword in JS",
              ],
            },
            {
              cellsAr: [
                "`for`",
                "`htmlFor`",
                "`for` كلمة محجوزة في JavaScript",
              ],
              cellsEn: [
                "`for`",
                "`htmlFor`",
                "`for` is a reserved keyword in JS",
              ],
            },
            {
              cellsAr: [
                "`stroke-width`",
                "`strokeWidth`",
                "أسماء خصائص DOM/JS بنمط camelCase",
              ],
              cellsEn: [
                "`stroke-width`",
                "`strokeWidth`",
                "JS object property names use camelCase",
              ],
            },
            {
              cellsAr: [
                "`aria-label` / `data-id`",
                "`aria-label` / `data-id`",
                "تبقى بالشرطة كما في HTML",
              ],
              cellsEn: [
                "`aria-label` / `data-id`",
                "`aria-label` / `data-id`",
                "Preserved with hyphens for compatibility",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الأمان: التهريب التلقائي ضد XSS مقابل `dangerouslySetInnerHTML`",
          en: "Security: automatic XSS escaping vs `dangerouslySetInnerHTML`",
        },
        paragraphs: {
          ar: [
            "يُهرّب React أي نص يُعرَض داخل `{...}` **تلقائيًا** قبل حقنه في DOM. إذا أدخل مستخدم خبيث السلسلة `<script>alert(1)</script>` في تعليق، فإن عرض `{comment.text}` يطبعها كنص عادي غير قابل للتنفيذ، مما يحميك افتراضيًا من هجمات **XSS** (Cross-Site Scripting).",
            "في المقابل، فإن الخاصية **`dangerouslySetInnerHTML={{ __html: rawHtml }}`** تتجاوز هذه الحماية كليًا وتحقن HTML خامًا مباشرة في DOM. لا تستخدمها إلا إذا كنت متأكدًا 100% من موثوقية المصدر أو بعد **تعقيم (Sanitize)** المحتوى بمكتبة موثوقة مثل DOMPurify.",
          ],
          en: [
            "React **automatically escapes** text values embedded in JSX `{...}` before rendering them to the DOM. If an attacker submits `<script>alert(1)</script>`, rendering `{comment.text}` displays harmless literal text — giving you strong default protection against **Cross-Site Scripting (XSS)**.",
            "By contrast, **`dangerouslySetInnerHTML={{ __html: rawHtml }}`** bypasses React's escaping and inserts raw HTML directly. Its deliberately intimidating name exists as a warning: only use it with trusted content or after **sanitizing** untrusted HTML through a vetted sanitizer such as DOMPurify.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: لا تحقن مدخلات المستخدم عبر `dangerouslySetInnerHTML`",
            en: "Security warning: never pass unsanitized user input to `dangerouslySetInnerHTML`",
          },
          body: {
            ar: "إدخال بيانات قادمة من مستخدم أو معلمة URL أو قاعدة بيانات مباشرة إلى `dangerouslySetInnerHTML` يفتح ثغرة XSS كاملة تتيح سرقة الجلسات وتنفيذ شيفرة بصفة الضحية. كذلك تحقّق دائمًا من روابط `href` وتأكد أنها لا تبدأ بـ `javascript:`.",
            en: "Passing raw user, URL, or database strings into `dangerouslySetInnerHTML` creates a severe XSS vulnerability that can steal sessions or execute attacker scripts. Also validate dynamic `href` URLs to prevent `javascript:` payloads.",
          },
        },
      },
      {
        title: {
          ar: "المكوّنات النقية، عقد `props` للقراءة فقط، ونمط التركيب (`children` وSlots)",
          en: "Pure components, read-only `props`, and composition (`children` & slots)",
        },
        paragraphs: {
          ar: [
            "يتوقع React أن يكون كل مكوّن **دالة نقية (Pure Function)**: لنفس المدخلات (`props`, `state`, `context`) يجب أن تُرجع نفس JSX دائمًا دون إحداث آثار جانبية خارجية أثناء التصيير (مثل تعديل متغيّر عام أو الكتابة في `props`). يُسمح فقط بتعديل المتغيّرات والكائنات التي أُنشئت **محليًا** داخل نفس استدعاء التصيير.",
            "كائن **`props`** هو عقد **للقراءة فقط (Read-Only)**: لا تعدّل خصائصه أبدًا (`props.count++` خطأ فادح). وإذا احتجت إلى بناء واجهات مرنة دون تمرير عشرات الخصائص عبر طبقات متداخلة، استخدم نمط **التركيب (Composition)** عبر الخاصية الخاصة **`children`** أو عبر **الفتحات (Slots)** المسماة (مثل `header` و`footer`).",
          ],
          en: [
            "React expects every component to behave as a **pure function**: given the same inputs (`props`, `state`, `context`), it must return the same JSX without mutating preexisting objects or variables outside render. Mutating a brand-new variable created **locally** during that same render is totally fine.",
            "The **`props`** object is a **read-only contract** — never mutate it (`props.items.push(...)` is a bug). To build flexible, reusable layouts without deep prop drilling, lean on **composition** via the special **`children`** prop or named **slot props** (like `header` and `footer`).",
          ],
        },
        code: {
          language: "tsx",
          snippet: `import type { ReactNode } from "react";

type CardProps = {
  header: ReactNode;      // خاصية فتحة مسماة
  footer?: ReactNode;     // خاصية فتحة اختيارية
  children: ReactNode;    // فتحة المحتوى المتداخل الافتراضية
};

export function Card({ header, footer, children }: CardProps) {
  return (
    <article className="card">
      <header className="card-header">{header}</header>
      <div className="card-body">{children}</div>
      {footer && <footer className="card-footer">{footer}</footer>}
    </article>
  );
}

export function LessonCardExample() {
  return (
    <Card
      header={<h2>React Composition</h2>}
      footer={<button type="button">Start Lesson</button>}
    >
      <p>Pass any JSX into slots instead of adding dozens of boolean props.</p>
    </Card>
  );
}`,
          expectedOutput: "[يظهر]\nReact Composition\nPass any JSX into slots instead of adding dozens of boolean props.\n[Start Lesson]",
          explanation: {
            ar: "نمط التركيب (`children` + فتحات `header`/`footer`) يغنيك عن إضافة خصائص مبعثرة مثل `titleText`, `showButton`, `buttonLabel` ويبقي المكوّن قابلًا للتوسعة.",
            en: "Composition with `children` and named slots avoids sprawling boolean/string props like `showButton` or `buttonLabel` and keeps components highly reusable.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل مصفوفة أو كائن قادم عبر `props` أثناء التصيير",
          en: "Mutating an array or object passed via `props` during render",
        },
        body: {
          ar: "دوال مثل `.sort()` و`.push()` تعدّل المصفوفة الأصلية. استخدم بدائل غير مغيِّرة مثل `[...items].sort(...)` أو `.toSorted()` للحفاظ على نقاء المكوّن.",
          en: "Methods like `.sort()` and `.push()` mutate in place. Copy first with `[...items].sort(...)` or use `.toSorted()` to preserve component purity.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "استعمال `style` كسلسلة نصية في JSX",
          en: "Passing a CSS string to `style` in JSX",
        },
        body: {
          ar: 'على عكس HTML، يقبل `style` في JSX كائن JavaScript بخصائص camelCase مثل `style={{ backgroundColor: "navy", fontSize: 16 }}`.',
          en: 'Unlike HTML, JSX `style` expects a JavaScript object with camelCased keys: `style={{ backgroundColor: "navy", fontSize: 16 }}`.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل مكوّن مثقَل بالخصائص إلى نمط الفتحات (Slots)",
          en: "Exercise 1: Refactor a prop-heavy modal into a slot-based component",
        },
        prompt: {
          ar: 'حوّل مكوّن `AlertBox` الذي يستقبل `title: string`, `body: string`, `actionLabel?: string` ليصبح مكوّن تركيب يستقبل `title: ReactNode`, `actions?: ReactNode`, و`children: ReactNode` مع ضمان إمكانية الوصول (`role="alert"`).',
          en: 'Refactor `AlertBox` from rigid props (`title: string`, `body: string`, `actionLabel?: string`) into a composable slot component accepting `title: ReactNode`, `actions?: ReactNode`, and `children: ReactNode` with `role="alert"`.',
        },
        hint: {
          ar: 'استورد `ReactNode` من `"react"`، وضع `children` داخل الجسم الأساسي و`actions` عند وجودها.',
          en: 'Import `ReactNode` from `"react"`, render `children` as the body, and conditionally render `actions`.',
        },
        solution: {
          language: "tsx",
          code: `import type { ReactNode } from "react";

type AlertBoxProps = {
  title: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
};

export function AlertBox({ title, actions, children }: AlertBoxProps) {
  return (
    <div role="alert" className="alert-box">
      <div className="alert-title">{title}</div>
      <div className="alert-body">{children}</div>
      {actions && <div className="alert-actions">{actions}</div>}
    </div>
  );
}`,
          explanation: {
            ar: "الآن يمكنك تمرير روابط أو أيقونات أو أزرار متعددة داخل `title` و`actions` و`children` دون تعديل `AlertBox` نفسه.",
            en: "Callers can now supply icons, links, or multiple buttons in `title`, `actions`, and `children` without touching `AlertBox`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يحوّل التحويل الحديث JSX إلى `jsx()`/`jsxs()` من `react/jsx-runtime` دون الحاجة لاستيراد `React` يدويًا.",
      "قواعد JSX: جذر واحد (أو Fragment `<>...</>`)، إغلاق كل وسم، واستخدام `className` و`htmlFor` وcamelCase.",
      "يُهرّب React النصوص تلقائيًا للحماية من XSS؛ تجنّب `dangerouslySetInnerHTML` مع أي مدخل غير معقّم.",
      "يجب أن تكون المكوّنات نقية وأن تبقى `props` للقراءة فقط؛ اعتمد `children` والفتحات للتركيب المرن.",
    ],
    takeawaysEn: [
      "The modern automatic transform compiles JSX to `jsx()`/`jsxs()` from `react/jsx-runtime` without manual `React` imports.",
      "JSX requires a single root (or Fragment `<>...</>`), closed tags, `className`/`htmlFor`, and camelCased props.",
      "React escapes text interpolations against XSS by default; avoid `dangerouslySetInnerHTML` on unsanitized input.",
      "Keep components pure and `props` read-only; prefer `children` and named slots for flexible composition.",
    ],
    glossary: [
      {
        term: "Fragment",
        definition: {
          ar: "غلاف `<>...</>` أو `<Fragment>` يجمع عدة عناصر JSX دون إضافة عقدة DOM زائدة.",
          en: "A wrapper (`<>...</>` or `<Fragment>`) that groups sibling JSX elements without adding an extra DOM node.",
        },
      },
      {
        term: "Pure Component",
        definition: {
          ar: "مكوّن يُرجع نفس المخرج دائمًا لنفس المدخلات ولا يغيّر أي حالة خارجية أثناء التصيير.",
          en: "A component that returns the same JSX for the same inputs and causes no external side effects while rendering.",
        },
      },
      {
        term: "Slot Pattern",
        definition: {
          ar: "نمط تركيب يمرّر مقاطع JSX عبر خصائص مسماة مثل `header` و`footer` بجانب `children`.",
          en: "A composition pattern that passes JSX subtrees via named props like `header` and `footer` alongside `children`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import type { ReactNode } from "react";

type PanelProps = {
  heading: ReactNode;
  children: ReactNode;
};

function Panel({ heading, children }: PanelProps) {
  return (
    <section className="panel">
      <h2>{heading}</h2>
      <div>{children}</div>
    </section>
  );
}

export function ProfilePage() {
  const bio = "Safe <script>alert('xss')</script> text is escaped by React.";
  return (
    <>
      <Panel heading="Account Overview">
        <label htmlFor="email">Email</label>
        <input id="email" type="email" readOnly value="dev@sanad.academy" />
        <p>{bio}</p>
      </Panel>
    </>
  );
}`,
    quiz: [
      {
        questionAr:
          "ما الميزة الرئيسية للتحويل التلقائي الحديث `react/jsx-runtime` مقارنةً بـ `React.createElement` الكلاسيكي؟",
        questionEn:
          "What is a key benefit of the modern `react/jsx-runtime` transform over legacy `React.createElement`?",
        optionsAr: [
          "يلغي الحاجة إلى تمرير `key` في القوائم",
          "يستورد `jsx()` و`jsxs()` تلقائيًا فلا تحتاج لاستيراد `React` في كل ملف",
          "يجعل المتصفح ينفّذ JSX مباشرةً دون أي مترجم",
          "يسمح بتعديل `props` مباشرة داخل المكوّن",
        ],
        optionsEn: [
          "It removes the need for `key` props in lists",
          "It auto-imports `jsx()`/`jsxs()` so you no longer need `import React` in every file",
          "It lets browsers execute raw JSX without any compiler",
          "It allows mutating `props` directly inside components",
        ],
        answer: 1,
        explanationAr:
          "التحويل التلقائي يضيف استيرادًا تلقائيًا من `react/jsx-runtime` ويفصل `key` كمعامل ثالث ويدمج `children` داخل `props`.",
        explanationEn:
          "The automatic runtime imports `jsx`/`jsxs` automatically, passes `children` inside `props`, and keeps `key` separate.",
      },
      {
        questionAr: "أي سلوك أمني يحدث عند عرض `{userComment}` في JSX؟",
        questionEn:
          "What security behavior occurs when rendering `{userComment}` in JSX?",
        optionsAr: [
          "تُنفّذ وسوم `<script>` إن وُجدت داخل النص",
          "يُرفض تصيير المكوّن بالكامل إذا احتوى النص على `<`",
          "يحذف React جميع علامات الترقيم من النص",
          "يُهرّب React النص تلقائيًا ليُعرض كنص عادي مما يحمي من XSS",
        ],
        optionsEn: [
          "Any `<script>` tags inside the string execute automatically",
          "React refuses to mount the component if `<` appears",
          "React strips all punctuation characters from the string",
          "React automatically escapes the string as plain text, defending against XSS",
        ],
        answer: 3,
        explanationAr:
          "التهريب التلقائي للنصوص هو خط الدفاع الأول ضد XSS في React؛ لا يتعطل إلا إذا لجأت إلى `dangerouslySetInnerHTML`.",
        explanationEn:
          "Automatic escaping turns potentially dangerous HTML into safe literal text; only APIs like `dangerouslySetInnerHTML` bypass it.",
      },
      {
        questionAr:
          "أي سمة JSX التالية صحيحة لإقران وسم `<label>` بحقل `<input>`؟",
        questionEn:
          "Which JSX attribute correctly associates a `<label>` with an `<input>`?",
        optionsAr: ["`htmlFor`", "`for`", "`labelFor`", "`targetId`"],
        optionsEn: ["`htmlFor`", "`for`", "`labelFor`", "`targetId`"],
        answer: 0,
        explanationAr:
          "لأن `for` كلمة محجوزة في JavaScript، تستخدم JSX الاسم `htmlFor` بديلًا لها.",
        explanationEn:
          "Because `for` is a reserved JavaScript keyword, JSX uses `htmlFor` instead.",
      },
      {
        questionAr:
          "أي عملية تُعدّ انتهاكًا لقاعدة نقاء المكوّن (Component Purity)؟",
        questionEn:
          "Which action violates React's component purity rule during render?",
        optionsAr: [
          "إنشاء مصفوفة محلية جديدة وإضافة عناصر إليها قبل الإرجاع",
          "قراءة `props.title` وتحويلها إلى أحرف كبيرة",
          "تعديل مصفوفة قادمة في `props` عبر `props.items.push(x)` أثناء التصيير",
          "استخدام `children` لتمرير عناصر فرعية",
        ],
        optionsEn: [
          "Creating a brand-new local array and pushing to it before returning",
          "Reading `props.title` and converting it to uppercase",
          "Mutating an incoming prop array via `props.items.push(x)` during render",
          "Accepting nested JSX via `children`",
        ],
        answer: 2,
        explanationAr:
          "تعديل البيانات القادمة من `props` أو من خارج نطاق التصيير يكسر النقاء ويؤدي لأخطاء صعبة التتبّع خاصة مع `StrictMode`.",
        explanationEn:
          "Mutating preexisting objects or incoming `props` breaks purity and causes subtle bugs, especially under `StrictMode`.",
      },
    ],
  },
  {
    slug: "lists-keys-conditional-rendering",
    titleAr:
      "القوائم والمفاتيح والتصيير الشرطي: فخ `&&`، الهوية في المقارنة والتحديث، وإعادة ضبط الحالة",
    titleEn:
      "Lists, Keys & Conditional Rendering: `&&` pitfall, reconciliation identity, and state reset",
    summaryAr:
      "أنماط التصيير الشرطي الثلاثة (Early Return وTernary و`&&`) ولماذا يطبع `count && <Badge />` الرقم `0` في الواجهة، وتحويل المصفوفات بـ `.filter()` و`.map()`، ولماذا يعتمد React على `key` لتتبّع الهوية أثناء المقارنة والتحديث، ومشاكل استخدام `index` كمفتاح مع المدخلات ذات الحالة وإعادة الترتيب، وكيفية إعادة ضبط حالة مكوّن بتغيير `key`، وتوليد معرّفات ثابتة عبر `crypto.randomUUID()`، واستخدام `<Fragment key={id}>`.",
    summaryEn:
      "The three conditional rendering patterns (early returns, ternary, `&&`) and why `count && <Badge />` renders a stray `0`, list rendering with `.filter()`/`.map()`, why `key` preserves identity during reconciliation, index-as-key bugs with stateful inputs and reordering, resetting component state via `key`, generating stable IDs with `crypto.randomUUID()`, and `<Fragment key={id}>`.",
    duration: "70 دقيقة",
    source: "https://react.dev/learn/rendering-lists",
    prerequisitesAr: [
      "الدرسان السابقان: بنية Fiber والمقارنة والتحديث، والمكوّنات وقواعد JSX.",
      "إتقان `.map()` و`.filter()` في JavaScript.",
    ],
    prerequisitesEn: [
      "Previous two lessons: Fiber/reconciliation and components/JSX.",
      "Comfort with JavaScript `.map()` and `.filter()`.",
    ],
    objectivesAr: [
      "اختيار نمط التصيير الشرطي الأنسب (Early Return أو Ternary أو `&&`) وتفادي فخ طباعة الرقم `0`.",
      "شرح كيف يستخدم React الخاصية `key` لتتبّع هوية العناصر أثناء إعادة الترتيب أو الحذف أو الإضافة.",
      "تشخيص أخطاء استخدام `index` كمفتاح مع حقول الإدخال ذات الحالة وإصلاحها بمعرّفات ثابتة (`crypto.randomUUID()`).",
      "استخدام تغيير `key` لإعادة ضبط حالة مكوّن بنظافة، واستخدام `<Fragment key={id}>` عند إرجاع عدة عقد شقيقة.",
    ],
    objectivesEn: [
      "Choose the right conditional rendering pattern (early return, ternary, `&&`) and avoid the stray `0` bug.",
      "Explain how React relies on `key` to preserve element identity across reorders, insertions, and deletions.",
      "Diagnose index-as-key bugs on stateful inputs and replace them with stable IDs (e.g., `crypto.randomUUID()`).",
      "Reset component state cleanly by changing `key`, and group sibling nodes in lists with `<Fragment key={id}>`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "التصيير الشرطي وفخ المعامل المنطقي `&&` مع الرقم `0`",
          en: "Conditional rendering and the `&&` pitfall with `0`",
        },
        paragraphs: {
          ar: [
            "يوفر React ثلاثة أنماط واضحة للتصيير الشرطي: **الإرجاع المبكّر (`if` + `return`)** للحالات الكاملة مثل التحميل أو الأخطاء، و**المعامل الثلاثي (`? :`)** للاختيار بين مخرجَين، و**المعامل المنطقي (`&&`)** لعرض عنصر أو لا شيء.",
            "أشهر فخ في JSX هو وضع **رقم** على يسار `&&`، مثل `{items.length && <List items={items} />}`. عندما تكون `items.length` تساوي `0`، تتوقّف JavaScript عند `0` وتُرجعه. وبما أن React يتجاهل `false` و`null` و`undefined` لكنه **يطبع الرقم `0` كنص فعلي**، فستظهر `0` مشوّهة في الشاشة! الحل دائمًا أن تجعل الطرف الأيسر قيمة منطقية صريحة: **`items.length > 0 && ...`** أو `Boolean(items.length) && ...`.",
          ],
          en: [
            "React supports three clean conditional rendering patterns: **early returns** (`if (...) return ...`) for loading/error states, the **ternary operator** (`cond ? <A /> : <B />`) for two branches, and **logical `&&`** for render-or-nothing cases.",
            "The classic JSX pitfall is putting a **number** on the left of `&&`, such as `{items.length && <List items={items} />}`. When `items.length` is `0`, JavaScript short-circuits and returns `0`. React ignores `false`, `null`, and `undefined` — **but it renders the number `0` literally**. Always convert the left-hand side to a strict boolean: **`items.length > 0 && ...`**.",
          ],
        },
        code: {
          language: "tsx",
          snippet: `export function InboxStatus({ unreadCount }: { unreadCount: number }) {
  if (unreadCount < 0) {
    return <p>Invalid count</p>; // إرجاع مبكر
  }

  return (
    <div>
      {/* سيئ: يعرض الرقم 0 حرفيًا عندما unreadCount === 0 */}
      {/* {unreadCount && <span>{unreadCount} unread</span>} */}

      {/* جيد: قيمة منطقية صارمة في الطرف الأيسر */}
      {unreadCount > 0 && <span>{unreadCount} unread</span>}

      {/* جيد: شرط ثلاثي لبديل صريح */}
      <p>{unreadCount > 0 ? "Check your inbox" : "All caught up!"}</p>
    </div>
  );
}`,
          expectedOutput: "unreadCount=0 ← All caught up! (ولا يظهر الرقم 0)\nunreadCount=3 ← 3 unread / Check your inbox\nunreadCount=-1 ← Invalid count",
          explanation: {
            ar: "تحويل الشرط إلى `unreadCount > 0` يضمن إرجاع `false` بدل الرقم `0`، فلا يطبع React شيئًا غير مرغوب فيه.",
            en: "Comparing `unreadCount > 0` guarantees `false` instead of `0`, so nothing stray appears in the DOM.",
          },
        },
      },
      {
        title: {
          ar: "تصيير القوائم بـ `.map()` وسبب وجود `key` ومشكلة الفهرس (`index`)",
          en: "Rendering lists with `.map()`, why `key` exists, and index-as-key bugs",
        },
        paragraphs: {
          ar: [
            "لتحويل مصفوفة بيانات إلى قائمة عناصر نستخدم `.filter()` (عند الحاجة للتصفية) ثم `.map()`. يحتاج كل عنصر في المصفوفة الناتجة إلى خاصية **`key`** فريدة وثابتة **بين إخوته** لتساعد خوارزمية المقارنة والتحديث على معرفة أي عنصر تحرّك أو أُضيف أو حُذف دون تدمير العناصر الأخرى أو خلط حالتها.",
            "يُعدّ استخدام فهرس المصفوفة (**`index`**) كمفتاح خطأً خطيرًا إذا كانت القائمة قابلة **لإعادة الترتيب أو الإدراج في البداية أو الحذف** وتحتوي على مدخلات ذات حالة (مثل `<input>` غير منضبط أو خانة اختيار أو تركيز). لأن `index` مرتبط بالموقع لا بالبيانات، فعند حذف العنصر الأول ينزلق الفهرس `0` للعنصر الثاني فتلتصق القيمة المكتوبة في الحقل القديم بالعنصر الخاطئ!",
          ],
          en: [
            "Lists are transformed from data arrays with `.filter()` and `.map()`. Every sibling item needs a **`key`** that is **unique and stable among its siblings** so reconciliation can track which exact item moved, was inserted, or was removed.",
            "Using the array **`index`** as `key` breaks whenever a list can be **reordered, filtered, deleted from, or prepended to** — especially when items contain stateful UI like `<input>` fields or checkboxes. Because `index` identifies *position* rather than *item identity*, deleting item `0` shifts item `1` into key `0`, causing React to reuse the wrong DOM input state.",
          ],
        },
        table: {
          title: {
            ar: "تقييم مصادر `key` في قوائم React",
            en: "Evaluating `key` sources in React lists",
          },
          headers: {
            ar: ["المصدر", "مناسب؟", "السبب"],
            en: ["Source", "Safe?", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "معرّف قاعدة البيانات (`item.id`)",
                "ممتاز",
                "فريد وثابت عبر التصييرات وإعادة الترتيب",
              ],
              cellsEn: [
                "Database ID (`item.id`)",
                "Best",
                "Unique and stable across renders and reorders",
              ],
            },
            {
              cellsAr: [
                "`crypto.randomUUID()` عند الإنشاء",
                "ممتاز",
                "ثابت طالما أُنشئ عند إضافة العنصر لا أثناء التصيير",
              ],
              cellsEn: [
                "`crypto.randomUUID()` on creation",
                "Best",
                "Stable as long as generated when creating the item, not in render",
              ],
            },
            {
              cellsAr: [
                "`index` من `.map()`",
                "خطر مع القوائم الديناميكية",
                "يخلط حالة المدخلات عند الحذف أو إعادة الترتيب",
              ],
              cellsEn: [
                "Array `index`",
                "Unsafe for dynamic lists",
                "Mixes up DOM/component state on reorder, insert, or delete",
              ],
            },
            {
              cellsAr: [
                "`Math.random()` أو `crypto.randomUUID()` داخل التصيير",
                "سيئ جدًا",
                "يولّد مفتاحًا جديدًا كل مرة فيهدم DOM والحالة في كل تصيير",
              ],
              cellsEn: [
                "`Math.random()` / `randomUUID()` inside render",
                "Never",
                "Changes every render, forcing React to remount every item and lose state",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعادة ضبط الحالة عبر `key` واستخدام `<Fragment key={id}>`",
          en: "Resetting state via `key` and using `<Fragment key={id}>`",
        },
        paragraphs: {
          ar: [
            "يمكنك استثمار آلية الهوية هذه لصالحك: عندما تنتقل من تحرير المستخدم رقم `1` إلى المستخدم رقم `2` داخل نموذج `<EditProfile user={activeUser} />`، قد تبقى مسودة الكتابة القديمة داخل حالة النموذج لأن نوع المكوّن لم يتغيّر. بإضافة **`key={activeUser.id}`** تُخبر React أن هذا «مستخدم مختلف تمامًا»، فيهدم النموذج القديم ويركّب نموذجًا نظيفًا بحالة ابتدائية جديدة دون الحاجة لـ `useEffect`.",
            'وأخيرًا، إذا احتاج كل عنصر في القائمة إلى إرجاع **عدّة عقد شقيقة** (مثل `<dt>` و`<dd>` داخل `<dl>`)، لا تستطيع وضع `key` على الصيغة المختصرة `<>...</>`. استورد **`Fragment`** صراحةً من `"react"` واكتب **`<Fragment key={item.id}>...</Fragment>`**.',
          ],
          en: [
            "Key identity also gives you a clean pattern for **resetting component state**. When switching between editing User 1 and User 2 in `<EditProfile user={activeUser} />`, React preserves local form state because the component type stays the same. Passing **`key={activeUser.id}`** tells React this is a distinct instance, automatically unmounting the stale state and mounting a fresh form — no `useEffect` sync required.",
            'Finally, when a list item needs to return **multiple sibling nodes** (like `<dt>` and `<dd>` inside a `<dl>`), the short Fragment syntax `<>...</>` cannot accept a `key`. Import **`Fragment`** explicitly from `"react"` and write **`<Fragment key={item.id}>...</Fragment>`**.',
          ],
        },
        code: {
          language: "tsx",
          snippet: `import { Fragment, useState } from "react";

type Term = { id: string; word: string; meaning: string };

export function GlossaryList({ terms }: { terms: Term[] }) {
  return (
    <dl>
      {terms.map((term) => (
        // Fragment الصريح يتيح إرفاق key دون غلاف DOM زائد
        <Fragment key={term.id}>
          <dt>{term.word}</dt>
          <dd>{term.meaning}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

function DraftEditor({ initialText }: { initialText: string }) {
  const [text, setText] = useState(initialText);
  return <input value={text} onChange={(e) => setText(e.target.value)} />;
}

export function UserEditor({ user }: { user: { id: string; bio: string } }) {
  // تغيير user.id يعيد ضبط حالة DraftEditor المحلية بنظافة
  return <DraftEditor key={user.id} initialText={user.bio} />;
}`,
          expectedOutput: "قائمة تعريفات <dl>: كل مصطلح <dt> ومعناه <dd> بلا غلاف زائد\nتبديل المستخدم ← حقل المسودة يبدأ من bio الجديد",
          explanation: {
            ar: "`<Fragment key={term.id}>` يحافظ على صحة بنية `<dl>` في HTML، بينما `key={user.id}` يعيد ضبط حالة `DraftEditor` تلقائيًا عند تبديل المستخدم.",
            en: "`<Fragment key={term.id}>` keeps the `<dl>` HTML semantics valid, while `key={user.id}` cleanly resets `DraftEditor` when switching users.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توليد `key={crypto.randomUUID()}` مباشرةً داخل دالة التصيير",
          en: "Calling `crypto.randomUUID()` inline as a `key` during render",
        },
        body: {
          ar: "استدعاء `crypto.randomUUID()` داخل `.map()` في التصيير ينشئ مفتاحًا مختلفًا في كل مرة، مما يجبر React على تدمير وإعادة إنشاء كل عناصر القائمة وفقدان التركيز والحالة. ولّد المعرّف **مرة واحدة عند إنشاء العنصر** وخزّنه داخل البيانات.",
          en: "Generating a random UUID inside `.map()` produces a new key on every render, forcing React to remount every DOM node and wipe focus/state. Generate it **once at item creation time** and store it on the item object.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان `key` عند استخدام `<>...</>` داخل `.map()`",
          en: "Using shorthand `<>...</>` inside `.map()` where a `key` is required",
        },
        body: {
          ar: 'الصيغة المختصرة `<>...</>` لا تقبل أي خصائص بما فيها `key`. استعمل `<Fragment key={item.id}>` المستورد من `"react"`.',
          en: 'Shorthand Fragments (`<>...</>`) cannot accept attributes, including `key`. Use `<Fragment key={item.id}>` imported from `"react"`.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إصلاح قائمة مهام تفقد محتوى الحقول عند الإضافة في البداية",
          en: "Exercise 1: Fix a todo list whose input text shifts when prepending items",
        },
        prompt: {
          ar: "لديك قائمة مهام تستخدم `key={index}` وعند إضافة مهمة جديدة في أول المصفوفة يبقى النص المكتوب داخل الحقل الأول ملتصقًا بالمهمة الجديدة! أصلح الكود بتوليد `id` عبر `crypto.randomUUID()` عند إنشاء المهمة واستخدامه كمفتاح.",
          en: "A todo list using `key={index}` mixes up typed notes inside `<input>` fields when prepending a new task. Fix it by generating an `id` with `crypto.randomUUID()` on task creation and passing `key={task.id}`.",
        },
        hint: {
          ar: "ولّد `id: crypto.randomUUID()` داخل دالة `addTask` وليس داخل `.map()`.",
          en: "Call `crypto.randomUUID()` inside `addTask`, not inside `.map()`.",
        },
        solution: {
          language: "tsx",
          code: `import { useState } from "react";

type Task = { id: string; label: string };

export function TodoList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "seed-1", label: "Read react.dev docs" },
  ]);

  function addTaskAtTop() {
    const newTask: Task = {
      id: crypto.randomUUID(),
      label: "New task",
    };
    setTasks((prev) => [newTask, ...prev]);
  }

  return (
    <div>
      <button type="button" onClick={addTaskAtTop}>
        Prepend Task
      </button>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span>{task.label}</span>{" "}
            <input placeholder="Add note..." aria-label={task.label} />
          </li>
        ))}
      </ul>
    </div>
  );
}`,
          explanation: {
            ar: "كل مهمة تحمل الآن `id` ثابتًا مولّدًا مرة واحدة عند إنشائها، فتبقى قيمة كل حقل `<input>` مرتبطة بمهمتها الأصلية حتى بعد الإدراج في البداية.",
            en: "Each task carries a stable `id` created once when added, so every `<input>` stays paired with its own task even when prepending.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `count > 0 && <Component />` بدل `count && <Component />` حتى لا يطبع React الرقم `0` في الواجهة.",
      "الـ `key` تعرّف هوية العنصر بين إخوته أثناء المقارنة والتحديث؛ تجنّب `index` في القوائم القابلة لإعادة الترتيب أو الحذف أو الإضافة.",
      "ولّد المعرّفات بـ `crypto.randomUUID()` عند إنشاء البيانات، لا أثناء التصيير أبدًا.",
      "تغيير `key` يعيد ضبط حالة المكوّن بنظافة، و`<Fragment key={id}>` يجمع عدة عقد شقيقة دون DOM زائد.",
    ],
    takeawaysEn: [
      "Always write `count > 0 && <Component />` instead of `count && <Component />` to avoid rendering a literal `0`.",
      "`key` identifies sibling elements during reconciliation; avoid `index` when lists can reorder, insert, or delete.",
      "Generate IDs with `crypto.randomUUID()` when creating data — never inline during render.",
      "Changing `key` cleanly resets component state, and `<Fragment key={id}>` groups sibling nodes without extra DOM.",
    ],
    glossary: [
      {
        term: "Reconciliation Key",
        definition: {
          ar: "معرّف فريد وثابت بين الأشقاء يسمح لـ React بمطابقة العناصر القديمة والجديدة عند تحديث القوائم.",
          en: "A unique, stable sibling identifier that lets React match existing and next list elements across renders.",
        },
      },
      {
        term: "Short-Circuit Rendering",
        definition: {
          ar: "نمط استخدام `&&` لإرجاع عنصر JSX إذا تحقق الشرط؛ يتطلب قيمة منطقية صريحة على اليسار لتجنّب طباعة `0`.",
          en: "Using `&&` to conditionally return JSX; requires a strict boolean on the left to prevent rendering `0`.",
        },
      },
      {
        term: "Explicit Fragment",
        definition: {
          ar: "استخدام `<Fragment key={id}>` المستورد من `react` لإرفاق مفتاح بمجموعة عناصر شقيقة دون غلاف DOM.",
          en: "Using `<Fragment key={id}>` imported from `react` so a list item can return multiple sibling nodes without extra DOM.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { Fragment, useState } from "react";

type Note = { id: string; title: string };

export function NotesBoard() {
  const [notes, setNotes] = useState<Note[]>([
    { id: "n-1", title: "Review Fiber" },
    { id: "n-2", title: "Practice Keys" },
  ]);

  function addNote() {
    setNotes((prev) => [
      { id: crypto.randomUUID(), title: \`Note \${prev.length + 1}\` },
      ...prev,
    ]);
  }

  return (
    <div>
      <button type="button" onClick={addNote}>
        Add Note
      </button>
      {notes.length > 0 && (
        <dl>
          {notes.map((note) => (
            <Fragment key={note.id}>
              <dt>{note.title}</dt>
              <dd>Stable id: {note.id.slice(0, 8)}</dd>
            </Fragment>
          ))}
        </dl>
      )}
    </div>
  );
}`,
    quiz: [
      {
        questionAr:
          "ماذا يطبع React في الواجهة عند كتابة `{0 && <Badge />}` داخل JSX؟",
        questionEn: "What does React render for `{0 && <Badge />}` inside JSX?",
        optionsAr: [
          "لا يطبع شيئًا",
          "يعرض `<Badge />`",
          "يطلق خطأ TypeScript يمنع البناء",
          "يطبع الرقم `0` كنص ظاهر في الشاشة",
        ],
        optionsEn: [
          "Nothing at all",
          "The `<Badge />` component",
          "A runtime crash in production",
          "The literal character `0` on screen",
        ],
        answer: 3,
        explanationAr:
          "يعيد التعبير `0 && <Badge />` القيمة `0`، ويتجاهل React القيم `false`/`null`/`undefined` فقط لكنه يطبع الرقم `0`.",
        explanationEn:
          "`0 && <Badge />` evaluates to `0`, and React renders numeric `0` literally while ignoring `false`, `null`, and `undefined`.",
      },
      {
        questionAr:
          "ما المشكلة الأساسية عند استخدام `key={crypto.randomUUID()}` مباشرةً داخل `.map()` أثناء التصيير؟",
        questionEn:
          "What goes wrong if you pass `key={crypto.randomUUID()}` inline inside `.map()` during render?",
        optionsAr: [
          "يرفض المتصفح تشغيل `crypto.randomUUID()` داخل React",
          "تتغير قيمة `key` في كل تصيير فيدمّر React عقد DOM ويعيد بناءها وتضيع الحالة",
          "لا يقبل React إلا المفاتيح الرقمية",
          "يتحوّل `key` إلى خاصية `id` في HTML",
        ],
        optionsEn: [
          "Browsers block `crypto.randomUUID()` inside React",
          "A brand-new key is generated every render, forcing React to remount every item and lose state",
          "React only accepts numeric keys",
          "The key is emitted as an HTML `id` attribute",
        ],
        answer: 1,
        explanationAr:
          "تغيّر المفتاح في كل تصيير يقنع React أن العناصر كلها جديدة كليًا، مما يدمّر الأداء وحالة المدخلات.",
        explanationEn:
          "Generating a new key each render tells React every item is brand new, destroying DOM nodes, focus, and state.",
      },
      {
        questionAr:
          "كيف يمكنك إعادة ضبط حالة نموذج `<EditForm user={user} />` بنظافة عند تغيير المستخدم دون استخدام `useEffect`؟",
        questionEn:
          "How can you cleanly reset `<EditForm user={user} />` local state when switching users without `useEffect`?",
        optionsAr: [
          "بتمرير `ref` جديد داخل `props`",
          "باستدعاء `setState` داخل جسم دالة المكوّن",
          "بتمرير `key={user.id}` إلى `<EditForm />`",
          "بتحويل `<EditForm />` إلى Fragment",
        ],
        optionsEn: [
          "Passing a new `ref` prop",
          "Calling `setState` directly inside the render body",
          "Passing `key={user.id}` to `<EditForm />`",
          "Wrapping `<EditForm />` in an anonymous Fragment",
        ],
        answer: 2,
        explanationAr:
          "عندما يتغيّر `key`، يعامل React النموذج كمكوّن جديد تمامًا، فيزيل الحالة القديمة ويبني حالة ابتدائية نظيفة.",
        explanationEn:
          "Changing `key` instructs React to unmount the previous instance and mount a fresh one with clean initial state.",
      },
      {
        questionAr:
          "ما الطريقة الصحيحة لإرجاع عنصرَين شقيقَين (`<dt>` و`<dd>`) داخل `.map()` مع إرفاق `key`؟",
        questionEn:
          "What is the valid way to return sibling `<dt>` and `<dd>` elements inside `.map()` with a `key`?",
        optionsAr: [
          'استخدام `<Fragment key={item.id}>...</Fragment>` المستورد من `"react"`',
          "استخدام `< key={item.id}>...</>`",
          "وضع `key` على `<dt>` فقط وترك `<dd>` بلا مفتاح",
          "إرجاع `<dt>` و`<dd>` كسلسلة نصية واحدة",
        ],
        optionsEn: [
          'Use `<Fragment key={item.id}>...</Fragment>` imported from `"react"`',
          "Use shorthand `< key={item.id}>...</>`",
          "Put `key` only on `<dt>` and omit it on `<dd>`",
          "Return `<dt>` and `<dd>` concatenated as a single string",
        ],
        answer: 0,
        explanationAr:
          "الصيغة المختصرة `<>...</>` لا تقبل خصائص؛ لذا نستخدم `<Fragment key={item.id}>` لإرفاق المفتاح دون إضافة عنصر DOM زائد.",
        explanationEn:
          "Shorthand Fragments cannot receive attributes, so explicit `<Fragment key={item.id}>` is required to attach a key without adding DOM nodes.",
      },
    ],
  },
];
