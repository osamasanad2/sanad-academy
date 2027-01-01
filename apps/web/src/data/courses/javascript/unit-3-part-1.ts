import type { CourseLesson } from "@/data/course-types";

export const jsUnit3Part1: CourseLesson[] = [
  {
    slug: "dom-architecture-traversal",
    titleAr:
      "بنية الـ DOM والتنقل فيه: الشجرة الحية، الاختيار، الإنشاء الآمن، ومنع Layout Thrashing",
    titleEn:
      "DOM Architecture & Traversal: live collections, querying, safe updates, and layout thrashing",
    summaryAr:
      "فهم نموذج كائنات المستند (DOM) وفق معيار WHATWG: سلسلة الوراثة `EventTarget → Node → Element → HTMLElement`، والفرق الجوهري بين `HTMLCollection` الحية و`NodeList` الساكنة، والاختيار الحديث عبر `querySelector` و`closest` و`matches`، والإنشاء والتحديث الآمن على دفعات بـ `createElement` و`textContent` و`DocumentFragment` و`replaceChildren`، والتعامل مع `dataset` و`classList`، وتجنّب `Layout Thrashing` بفصل القراءات عن الكتابات.",
    summaryEn:
      "Understand the WHATWG DOM tree: the `EventTarget → Node → Element → HTMLElement` inheritance chain, live `HTMLCollection` vs static `NodeList`, modern traversal with `querySelector`/`closest`/`matches`, safe batched updates using `createElement`, `textContent`, `DocumentFragment`, and `replaceChildren`, `dataset`/`classList`, and eliminating layout thrashing by batching reads and writes.",
    duration: "95 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
    prerequisitesAr: [
      "الوحدة الثانية: المصفوفات، الكائنات، سلسلة النماذج (Prototype Chain)، وتكرار البيانات.",
      "أساسيات HTML الدلالية وخصائص CSS المنطقية.",
    ],
    prerequisitesEn: [
      "Unit 2: arrays, objects, prototype chains, and iteration.",
      "Semantic HTML fundamentals and CSS logical properties.",
    ],
    objectivesAr: [
      "التمييز بين `Node` و`Element` و`HTMLElement` واختيار واجهة التنقل المناسبة دون خلط العقد النصية بالعناصر.",
      "تفسير الفرق العملي بين `HTMLCollection` الحية و`NodeList` الساكنة وتفادي أخطاء التعديل أثناء التكرار.",
      "تطبيق `querySelector` و`querySelectorAll` و`closest` و`matches` و`dataset` و`classList` لبناء واجهات مرنة.",
      "إنشاء وتحديث عناصر DOM بأمان (ضد XSS) وكفاءة عبر `DocumentFragment` و`replaceChildren` وتجنّب Layout Thrashing.",
    ],
    objectivesEn: [
      "Distinguish `Node`, `Element`, and `HTMLElement` and pick the right traversal API without confusing text nodes with elements.",
      "Explain the practical difference between live `HTMLCollection` and static `NodeList` and avoid mutation-during-iteration bugs.",
      "Use `querySelector`, `querySelectorAll`, `closest`, `matches`, `dataset`, and `classList` for resilient UI code.",
      "Create and update DOM nodes safely (preventing XSS) and efficiently with `DocumentFragment`, `replaceChildren`, and batched reads/writes.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "شجرة الـ DOM وسلسلة الوراثة: `Node` مقابل `Element` مقابل `HTMLElement`",
          en: "The DOM tree and inheritance: `Node` vs `Element` vs `HTMLElement`",
        },
        paragraphs: {
          ar: [
            "يمثّل **معيار WHATWG DOM** المستند كشجرة حيّة من العقد (`Nodes`) المتصلة بعلاقات أب/ابن/شقيق. لكن ليس كل عقدة في الشجرة وسم HTML؛ فالفراغات والأسطر الجديدة بين الوسوم هي **عقد نصية (`Text`)**، والتعليقات هي **`Comment`**، والمستند نفسه هو **`Document`**. تشترك جميعها في سلسلة وراثة واضحة: **`EventTarget → Node → Element → HTMLElement`** (ثم فئات متخصّصة مثل `HTMLButtonElement` أو `HTMLInputElement`).",
            "لهذا السبب توجد عائلتان من خصائص التنقل في DOM: خصائص مستوى **`Node`** مثل `childNodes` و`parentNode` و`firstChild` و`nextSibling` التي تشمل النصوص والتعليقات؛ وخصائص مستوى **`Element`** مثل `children` و`parentElement` و`firstElementChild` و`nextElementSibling` التي تتجاهل النصوص والتعليقات وتعيد العناصر فقط. الخلط بينهما يفسّر لماذا يعيد `el.firstChild` كثيرًا عقدة نصية تحتوي `\\n  ` بدل أول عنصر!",
            "تذكّر أن DOM نفسه هو API يوفّره **المتصفح** وليس جزءًا من لغة JavaScript (ECMA-262)؛ لذلك قد يكون التفاعل معه أبطأ نسبيًا من التعامل مع كائنات JavaScript العادية، خصوصًا عندما يُجبر المتصفح على إعادة حساب التصميم أو الرسم.",
          ],
          en: [
            "The **WHATWG DOM Standard** models a document as a live tree of **nodes**. Not every node is an HTML tag: whitespace and line breaks between tags are `Text` nodes, comments are `Comment` nodes, and the root document is a `Document` node. All of them sit along a clear inheritance chain: **`EventTarget → Node → Element → HTMLElement`** (plus specific subclasses like `HTMLButtonElement` and `HTMLInputElement`).",
            "That hierarchy explains why DOM traversal offers two parallel APIs: **`Node`-level properties** (`childNodes`, `parentNode`, `firstChild`, `nextSibling`) include text and comment nodes, whereas **`Element`-level properties** (`children`, `parentElement`, `firstElementChild`, `nextElementSibling`) skip them and return only elements. Mixing them up is why `el.firstChild` often unexpectedly returns a whitespace `Text` node.",
            "Remember that the DOM is a **browser Web API**, not part of ECMA-262 itself. Crossing the JS-to-DOM bridge is relatively cheap for simple reads, but mutating nodes or reading geometry can trigger expensive style, layout, and paint work inside the rendering engine.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const card = document.querySelector(".card");

console.log(card instanceof HTMLElement); // true
console.log(card instanceof Element);     // true
console.log(card instanceof Node);        // true
console.log(card instanceof EventTarget); // true

// عبور مستوى عقدة مقابل مستوى عنصر
console.log(card.childNodes.length); // يشمل عقد Text وComment بيضاء المسافة
console.log(card.children.length);   // أبناء Element فقط
console.log(card.firstChild.nodeType === Node.TEXT_NODE); // غالبًا true
console.log(card.firstElementChild.tagName);              // e.g. "H2"`,
          explanation: {
            ar: "كل `HTMLElement` هو أيضًا `Element` و`Node` و`EventTarget`. اعتمد على خصائص `Element` (`children`, `firstElementChild`) لتجنّب العقد النصية المخفية الناتجة عن تنسيق HTML.",
            en: "Every `HTMLElement` inherits from `Element`, `Node`, and `EventTarget`. Prefer `Element`-level traversal (`children`, `firstElementChild`) to skip formatting whitespace nodes.",
          },
          expectedOutput: `true
true
true
true
5
2
true
H2`,
        },
      },
      {
        title: {
          ar: "`HTMLCollection` الحية مقابل `NodeList` الساكنة وأدوات الاختيار الحديثة",
          en: "Live `HTMLCollection` vs static `NodeList` and modern selectors",
        },
        paragraphs: {
          ar: [
            "تعامل دوال البحث القديمة مثل `getElementsByClassName` و`getElementsByTagName` مع **`HTMLCollection` حيّة (Live)** تنعكس فيها تغييرات الشجرة تلقائيًا فور حدوثها. أما **`querySelectorAll()`** فتُعيد **`NodeList` ساكنة (Static)** — لقطة (Snapshot) ثابتة وقت الاستدعاء لا تتغيّر إذا أضفت أو حذفت عناصر بعدها. (انتبه: خاصية `node.childNodes` تعيد `NodeList` **حيّة**، فهي الاستثناء الشهير!).",
            "الخطر الكلاسيكي مع المجموعات الحية هو التعديل أثناء التكرار: حلقة `for (let i = 0; i < items.length; i++) { items[i].remove(); }` تحذف العنصر 0 ثم يُزاح العنصر 1 إلى الفهرس 0 فتتخطاه الحلقة! كما أن `HTMLCollection` لا تملك `forEach` بينما `NodeList` تملكها. للتحويل إلى مصفوفة حقيقية تدعم `map` و`filter` استخدم `[...list]` أو `Array.from(list)`.",
            "للتنقل الدقيق اعتمد على ثلاث دوال متكاملة: **`querySelector(sel)`** (أول تطابق أو `null`)، و**`querySelectorAll(sel)`** (كل التطابقات)، و**`el.closest(sel)`** (يصعد في شجرة الآباء انطلاقًا من `el` نفسه ويعيد أقرب مطابق أو `null`)، و**`el.matches(sel)`** (يعيد `true`/`false` إذا طابق العنصر المحدِّد). دمج `closest()` مع التفويض في الأحداث (الدرس القادم) يُعدّ من أقوى أنماط DOM الحديثة.",
          ],
          en: [
            "Older APIs like `getElementsByClassName` and `getElementsByTagName` return a **live `HTMLCollection`** that automatically updates whenever the DOM mutates. By contrast, **`querySelectorAll()`** returns a **static `NodeList`** — a fixed snapshot at call time that stays unchanged when elements are added or removed. (Note the classic exception: `node.childNodes` is a **live** `NodeList`.)",
            "Mutating the DOM while iterating a live collection is a classic bug: removing index `0` shifts index `1` down to `0`, so incrementing `i` skips every other element. Also, `HTMLCollection` lacks `.forEach()`, whereas `NodeList` provides it. Spread `[...list]` or call `Array.from(list)` whenever you need full array methods.",
            "Modern traversal centers on four selector APIs: **`querySelector(sel)`** (first match or `null`), **`querySelectorAll(sel)`** (all matches), **`el.closest(sel)`** (walks upward including `el` itself to the nearest matching ancestor), and **`el.matches(sel)`** (boolean check). Note that `querySelectorAll` throws a `SyntaxError` if given an invalid CSS selector.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة `HTMLCollection` و`NodeList` ومصفوفة JavaScript",
            en: "Comparing `HTMLCollection`, `NodeList`, and `Array`",
          },
          headers: {
            ar: [
              "الواجهة",
              "حية أم ساكنة؟",
              "ما نوع العقد؟",
              "تدعم `forEach`؟",
            ],
            en: [
              "Interface",
              "Live or static?",
              "Node kinds",
              "Has `forEach`?",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`HTMLCollection` (`children`, `getElementsBy*`)",
                "حية (Live)",
                "`Element` فقط",
                "لا (استخدم `for...of` أو `[...col]`)",
              ],
              cellsEn: [
                "`HTMLCollection` (`children`, `getElementsBy*`)",
                "Live",
                "`Element` only",
                "No (use `for...of` or `[...col]`)",
              ],
            },
            {
              cellsAr: [
                "`NodeList` من `querySelectorAll()`",
                "ساكنة (Static)",
                "`Element` فقط",
                "نعم",
              ],
              cellsEn: [
                "`NodeList` from `querySelectorAll()`",
                "Static",
                "`Element` only",
                "Yes",
              ],
            },
            {
              cellsAr: [
                "`NodeList` من `node.childNodes`",
                "حية (Live)",
                "كل العقد (`Text`, `Comment`, `Element`)",
                "نعم",
              ],
              cellsEn: [
                "`NodeList` from `node.childNodes`",
                "Live",
                "All nodes (`Text`, `Comment`, `Element`)",
                "Yes",
              ],
            },
            {
              cellsAr: [
                "`Array` (`Array.from(...)`)",
                "ساكنة (نسخة مستقلة)",
                "أي نوع",
                "نعم + `map`/`filter`/`reduce`",
              ],
              cellsEn: [
                "`Array` (`Array.from(...)`)",
                "Static (independent copy)",
                "Any",
                "Yes + `map`/`filter`/`reduce`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الإنشاء الآمن، التحديث على دفعات، و`dataset` و`classList`",
          en: "Safe creation, batched updates, `dataset`, and `classList`",
        },
        paragraphs: {
          ar: [
            "عند عرض أي نص قادم من المستخدم أو من API خارجي، استخدم **`textContent`** مع **`document.createElement()`** ولا تحقنه أبدًا في `innerHTML`. الخاصية `textContent` تعامل القيمة كنص خام دون تحليل HTML، مما يمنع هجمات **Cross-Site Scripting (XSS)** من جذورها.",
            "لإدراج عدة عناصر بكفاءة دون تعديل الشجرة الحية في كل دورة حلقة، اجمعها داخل **`DocumentFragment`** (حاوية افتراضية خارج المستند) ثم أضفها دفعة واحدة عبر **`parent.append(fragment)`** — حيث ينتقل محتوى الـ Fragment إلى الشجرة وتُفرَغ الحاوية تلقائيًا. وعندما تريد استبدال كل أبناء عنصر دفعة واحدة، استخدم **`parent.replaceChildren(...newNodes)`** أو `parent.replaceChildren()` لتفريغ العنصر بأمان وأناقة بدل `innerHTML = ''`.",
            'لتخزين بيانات وصفية مرتبطة بالعنصر في HTML استخدم سمات `data-*` التي تُكشَف في JavaScript عبر **`el.dataset`** بتحويل تلقائي بين `kebab-case` و`camelCase` (مثلًا `data-user-id="42"` تصبح `el.dataset.userId === "42"`). ولإدارة الأصناف استخدم **`el.classList`** (`add`, `remove`, `toggle(name, force)`, `contains`, `replace`) بدل التلاعب اليدوي بسلسلة `className`.',
          ],
          en: [
            "Whenever rendering user-supplied or external text, use **`document.createElement()`** with **`textContent`** — never interpolate untrusted strings into `innerHTML`. `textContent` treats the input strictly as plain text with zero HTML parsing, shutting down **Cross-Site Scripting (XSS)** at the source.",
            "To insert many elements cleanly without touching the live tree on every iteration, stage them inside a **`DocumentFragment`** (an off-document container) and commit once via **`parent.append(fragment)`**. All children transfer in one operation and the fragment empties automatically. To swap or clear an element's children, prefer **`parent.replaceChildren(...nodes)`** (or `replaceChildren()` with no args) over `innerHTML = ''`.",
            "Store element-scoped metadata in `data-*` attributes accessed through **`el.dataset`**, which maps `kebab-case` to `camelCase` (`data-item-id` ↔ `el.dataset.itemId`; all values are strings). Manage CSS classes via **`el.classList`** (`add`, `remove`, `toggle(cls, force)`, `contains`, `replace`) instead of brittle string concatenation on `className`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: "// Toy DOM stand-ins so this sketch runs outside a browser.\nglobalThis.document = {\n  createDocumentFragment: () => ({ children: [], append(li) { this.children.push(li); } }),\n  createElement: () => ({ dataset: {}, classList: { add() {}, toggle() {} }, textContent: \"\" }),\n};\nfunction renderUsers(listEl, users) {\n  const fragment = document.createDocumentFragment();\n\n  for (const user of users) {\n    const li = document.createElement(\"li\");\n    li.dataset.userId = String(user.id);\n    li.classList.add(\"user-row\");\n    li.classList.toggle(\"is-active\", user.active);\n    li.textContent = user.name; // آمن: أبدًا يحلّل HTML\n    fragment.append(li);\n  }\n\n  // تبديل ذرّي في تعديل DOM واحد\n  listEl.replaceChildren(fragment);\n}\nconst listEl = { replaceChildren(fragment) {\n  for (const li of fragment.children) console.log(li.dataset.userId, li.textContent);\n} };\nrenderUsers(listEl, [{ id: 1, name: \"سارة\", active: true }, { id: 2, name: \"عمر\", active: false }]);",
          expectedOutput: "1 سارة\n2 عمر",
          explanation: {
            ar: "نجمع العناصر داخل `DocumentFragment`، نضبط البيانات بـ `dataset` والأصناف بـ `classList`، ونحمي التطبيق بـ `textContent`، ثم نستبدل محتوى القائمة بعملية `replaceChildren` واحدة.",
            en: "Nodes are assembled off-screen in a `DocumentFragment`, annotated via `dataset`/`classList`, populated safely with `textContent`, and swapped in with a single `replaceChildren` call.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "تجنّب `innerHTML` مع البيانات غير الموثوقة",
            en: "Never pass untrusted input to `innerHTML`",
          },
          body: {
            ar: "إدخال نص مثل `<img src=x onerror=alert(1)>` في `innerHTML` ينفّذ شيفرة JavaScript ضارة فورًا (XSS). استخدم `textContent` للنصوص، أو مكتبة تنقية معتمدة (مثل DOMPurify) إذا كان المحتوى HTML غنيًا ولا مفرّ من عرضه.",
            en: "Inserting strings like `<img src=x onerror=alert(1)>` into `innerHTML` executes attacker JavaScript (XSS). Always use `textContent` for text, or sanitize rich HTML with a vetted library (e.g., DOMPurify) when markup is truly required.",
          },
        },
      },
      {
        title: {
          ar: "Layout Thrashing (Forced Synchronous Reflow) وتجميع القراءات والكتابات",
          en: "Layout thrashing (forced synchronous reflow) and batching reads/writes",
        },
        paragraphs: {
          ar: [
            "يؤجّل المتصفح عادةً حساب التخطيط الهندسي (**Layout / Reflow**) حتى نهاية الإطار ليُنفّذ كل التعديلات في دفعة واحدة سريعة. لكن إذا **كتبت** نمطًا يغيّر الهندسة (مثل `el.style.width = ...`) ثم **قرأت** فورًا خاصية هندسية (مثل `offsetWidth` أو `offsetHeight` أو `getBoundingClientRect()`)، يُجبَر المتصفح على إيقاف JavaScript وحساب التخطيط **متزامنًا** فورًا لتقديم الرقم الدقيق. يُسمّى هذا **Forced Synchronous Layout**.",
            "عندما يتكرر نمط «كتابة ← قراءة ← كتابة ← قراءة» داخل حلقة من 100 عنصر، تحدث **100 عملية إعادة تخطيط متزامنة** متتالية — وهي ظاهرة **Layout Thrashing** التي تسبّب تقطّع الحركة (Jank) وهبوط الإطارات تحت 60fps.",
            "الحل بسيط وحاسم: **افصل مرحلة القراءة عن مرحلة الكتابة (Batch Reads, then Writes)**. اقرأ كل الأبعاد المطلوبة أولًا وخزّنها في مصفوفة عادية، ثم طبّق جميع تعديلات الأنماط بعد ذلك دفعة واحدة (ويمكنك جدولة الكتابات داخل **`requestAnimationFrame()`** لتتزامن مع إطار الرسم القادم). ولتفادي إعادة التخطيط أصلًا عند التحريك، استخدم خصائص `transform` و`opacity` التي تُعالَج على طبقة الـ Compositor.",
          ],
          en: [
            "Browsers normally defer **layout (reflow)** calculations so multiple style changes settle in a single pass per frame. However, if you **write** a geometry-affecting style (like `el.style.width`) and immediately **read** a layout metric (`offsetWidth`, `offsetHeight`, `getBoundingClientRect()`, `scrollTop`), the engine must flush pending styles and compute layout **synchronously** right then — a **forced synchronous reflow**.",
            "Repeating read-after-write inside a loop over 100 elements triggers 100 consecutive synchronous layouts: **layout thrashing**, causing visible jank and dropped frames below 60fps.",
            "The fix is straightforward: **batch all reads first, then batch all writes**. Cache measured geometry in plain JS variables before mutating any element styles, and wrap visual writes in **`requestAnimationFrame()`** when syncing with the next paint. For animations, prefer `transform` and `opacity`, which run on the compositor without triggering layout.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: "// Toy boxes so this sketch runs outside a browser.\nconst boxes = [{ offsetWidth: 200, style: {} }, { offsetWidth: 100, style: {} }];\nconst requestAnimationFrame = (fn) => fn();\n// ❌ سيئ: قراءة-كتابة متداخلة (يسبب ضرب تخطيط)\nfor (const box of boxes) {\n  const w = box.offsetWidth;          // يفرض تخطيطًا كل تكرار بعد أول كتابة!\n  box.style.height = `${w * 0.5}px`; // يبطل التخطيط\n}\n\n// ✅ جيد: اجمع القراءات أولًا، ثم اجمع الكتابات\nconst widths = boxes.map((box) => box.offsetWidth); // مرور تخطيط واحد\nrequestAnimationFrame(() => {\n  boxes.forEach((box, i) => {\n    box.style.height = `${widths[i] * 0.5}px`; // كتابات مجمعة معًا\n  });\n});\nconsole.log(boxes.map((b) => b.style.height));",
          expectedOutput: "[ '100px', '50px' ]",
          explanation: {
            ar: "فصل القراءة (`widths`) عن الكتابة داخل `requestAnimationFrame` يختزل مئات عمليات التخطيط المتزامنة إلى عملية واحدة فقط.",
            en: "Reading all widths before queuing style writes inside `requestAnimationFrame` collapses N forced reflows into a single layout pass.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حذف العناصر داخل حلقة `for` على `HTMLCollection` حيّة",
          en: "Removing elements inside a `for` loop over a live `HTMLCollection`",
        },
        body: {
          ar: "تقلّص المجموعة الحيّة طولها فور الحذف فتقفز الحلقة فوق نصف العناصر. انسخها أولًا إلى مصفوفة `[...collection]` أو استخدم `querySelectorAll()` الساكنة أو `parent.replaceChildren()`.",
          en: "A live collection shrinks immediately on removal, causing forward index loops to skip every other node. Snapshot with `[...collection]`, use static `querySelectorAll()`, or call `parent.replaceChildren()`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `firstChild` أو `nextSibling` لتحديد العناصر",
          en: "Using `firstChild` or `nextSibling` expecting an `Element`",
        },
        body: {
          ar: "الأسطر الجديدة والمسافات في HTML تنشئ عقد `Text` بين الوسوم. استخدم `firstElementChild` و`nextElementSibling` و`children` دائمًا عندما تقصد عناصر HTML.",
          en: "Indentation and newlines in HTML produce `Text` nodes between tags. Always use `firstElementChild`, `nextElementSibling`, and `children` when navigating elements.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إنشاء قائمة بطاقات آمنة بـ `DocumentFragment`",
          en: "Exercise 1: Safe card list with `DocumentFragment`",
        },
        prompt: {
          ar: 'اكتب دالة `mountTags(container, tags)` تُفرّغ `container` وتضيف عنصر `<span class="tag">` لكل نص في `tags` باستخدام `DocumentFragment` و`textContent` و`replaceChildren`، مع حفظ الفهرس في `data-index`.',
          en: 'Write `mountTags(container, tags)` that replaces `container`\'s children with `<span class="tag">` elements built via `DocumentFragment`, `textContent`, `dataset.index`, and `replaceChildren`.',
        },
        hint: {
          ar: "أنشئ `const frag = document.createDocumentFragment()` وأضف العناصر داخله ثم نفّذ `container.replaceChildren(frag)`.",
          en: "Create `const frag = document.createDocumentFragment()`, append each `span` to `frag`, then finish with `container.replaceChildren(frag)`.",
        },
        solution: {
          language: "JavaScript",
          code: `function mountTags(container, tags) {
  const frag = document.createDocumentFragment();
  tags.forEach((label, index) => {
    const chip = document.createElement("span");
    chip.className = "tag";
    chip.dataset.index = String(index);
    chip.textContent = label;
    frag.append(chip);
  });
  container.replaceChildren(frag);
}`,
          explanation: {
            ar: "`textContent` يمنع XSS حتى لو احتوى الوسم رموز `<script>`، و`DocumentFragment` مع `replaceChildren` يقلّل تعديلات DOM إلى عملية واحدة.",
            en: "`textContent` neutralizes any HTML/script text, and `DocumentFragment` + `replaceChildren` performs a single atomic DOM update.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: توحيد ارتفاع البطاقات دون Layout Thrashing",
          en: "Exercise 2: Equalize card heights without layout thrashing",
        },
        prompt: {
          ar: "اكتب دالة `equalizeHeights(cards)` تقرأ ارتفاع كل بطاقة أولًا، وتحسب أكبر ارتفاع، ثم تضبط `minHeight` لجميع البطاقات في مرحلة كتابة واحدة.",
          en: "Write `equalizeHeights(cards)` that measures every card's height first, finds the maximum, and applies `minHeight` to all cards in a separate write phase.",
        },
        hint: {
          ar: "استخدم `cards.map((el) => el.getBoundingClientRect().height)` ثم `Math.max(0, ...heights)` وبعدها حلقة الكتابة.",
          en: "Measure with `cards.map((el) => el.getBoundingClientRect().height)`, compute `Math.max(0, ...heights)`, then write `style.minHeight`.",
        },
        solution: {
          language: "JavaScript",
          code: `function equalizeHeights(cards) {
  // مرحلة قراءة
  const heights = cards.map((card) => {
    card.style.minHeight = "";
    return card.getBoundingClientRect().height;
  });
  const maxHeight = Math.max(0, ...heights);

  // مرحلة كتابة (مجمعة)
  requestAnimationFrame(() => {
    for (const card of cards) {
      card.style.minHeight = \`\${Math.ceil(maxHeight)}px\`;
    }
  });
}`,
          explanation: {
            ar: "ملاحظة: إن كانت الدالة تُستدعى متكررًا بعد تصفير `minHeight`، من الأفضل تصفيرها جميعًا أولًا في حلقة كتابة قبل حلقة القراءة لتفادي التداخل بين البطاقات.",
            en: "Notice that for strict zero-thrash, you can even reset all `minHeight` values in one pass, then read in a second pass, then write `maxHeight` in a third pass.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شجرة DOM تتبع سلسلة `EventTarget → Node → Element → HTMLElement`؛ فضّل خصائص `Element` (`children`, `firstElementChild`) لتخطّي عقد النص والتعليقات.",
      "`querySelectorAll` تعيد `NodeList` ساكنة بينما `getElementsBy*` و`children` تعيد `HTMLCollection` حيّة (لا تملك `forEach`).",
      "ابنِ العناصر بأمان عبر `createElement` + `textContent` + `DocumentFragment` + `replaceChildren`، وابتعد عن `innerHTML` للنصوص غير الموثوقة.",
      "لتفادي Layout Thrashing: اجمع كل القراءات الهندسية أولًا ثم كل الكتابات داخل `requestAnimationFrame`.",
    ],
    takeawaysEn: [
      "DOM nodes follow `EventTarget → Node → Element → HTMLElement`; use `Element`-level traversal to skip whitespace text nodes.",
      "`querySelectorAll` returns a static `NodeList`, while `getElementsBy*` and `children` return live `HTMLCollection`s without `.forEach()`.",
      "Use `createElement`, `textContent`, `DocumentFragment`, and `replaceChildren` for safe from XSS, atomic updates.",
      "Prevent layout thrashing by separating geometry reads from style writes (ideally writing inside `requestAnimationFrame`).",
    ],
    glossary: [
      {
        term: "HTMLCollection",
        definition: {
          ar: "مجموعة حيّة (Live) من عناصر `Element` فقط تتحدّث تلقائيًا مع تغيّر شجرة DOM.",
          en: "A live collection containing only `Element` nodes that automatically reflects DOM mutations.",
        },
      },
      {
        term: "DocumentFragment",
        definition: {
          ar: "عقدة حاوية خفيفة الوزن خارج المستند تُستخدم لتجميع عدة عناصر وإدراجها في الشجرة بعملية واحدة.",
          en: "A lightweight off-document container node for staging elements before inserting them in a single DOM operation.",
        },
      },
      {
        term: "Layout Thrashing",
        definition: {
          ar: "هبوط أداء ناتج عن تكرار كتابة الأنماط ثم قراءة الأبعاد الهندسية فورًا مما يجبر المتصفح على إعادة التخطيط متزامنًا في كل مرة.",
          en: "Performance degradation caused by interleaving style writes and geometry reads, forcing repeated synchronous reflows.",
        },
      },
    ],
    playgroundMode: "html",
    code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<style>
  :root {
    --bg: #0f172a;
    --card: #1e293b;
    --border: #334155;
    --text: #f1f5f9;
    --muted: #94a3b8;
    --accent: #38bdf8;
    --ok: #34d399;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 16px;
    font-family: system-ui, -apple-system, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.5;
  }
  .panel {
    max-inline-size: 620px;
    margin-inline: auto;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
  }
  .row { display: flex; gap: 8px; flex-wrap: wrap; margin-block-end: 12px; }
  input {
    flex: 1 1 200px;
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--bg);
    color: var(--text);
  }
  button {
    padding: 8px 14px;
    border-radius: 8px;
    border: 1px solid var(--accent);
    background: transparent;
    color: var(--accent);
    cursor: pointer;
    font-weight: 600;
  }
  button:hover { background: #38bdf822; }
  ul { list-style: none; padding: 0; margin: 0 0 12px; display: grid; gap: 6px; }
  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 12px;
    border-radius: 8px;
    border-inline-start: 3px solid var(--accent);
    background: #0f172a88;
  }
  li.is-done { border-inline-start-color: var(--ok); opacity: 0.72; text-decoration: line-through; }
  .stats {
    font-size: 0.85rem;
    color: var(--muted);
    border-block-start: 1px solid var(--border);
    padding-block-start: 10px;
  }
</style>
</head>
<body>
  <section class="panel">
    <h3 style="margin-block: 0 10px;">مختبر DOM: الإنشاء الآمن + Live vs Static</h3>
    <div class="row">
      <input id="itemInput" type="text" placeholder="أدخل نصًا (جرّب حتى <b>XSS</b>)..." />
      <button id="addBtn" type="button">إضافة آمنة</button>
      <button id="batchBtn" type="button">إضافة دفعة (Fragment)</button>
    </div>
    <ul id="list"></ul>
    <div id="stats" class="stats"></div>
  </section>

  <script>
    const listEl = document.querySelector("#list");
    const inputEl = document.querySelector("#itemInput");
    const statsEl = document.querySelector("#stats");

    // HTMLCollection حية مقابل لقطة NodeList ثابتة أولية
    const liveItems = listEl.children;
    const initialStatic = document.querySelectorAll("#list > li");

    function updateStats() {
      statsEl.textContent =
        "Live children (HTMLCollection): " + liveItems.length +
        " | Initial querySelectorAll (Static NodeList): " + initialStatic.length +
        " | childNodes (incl. text): " + listEl.childNodes.length;
    }

    function createRow(text, id) {
      const li = document.createElement("li");
      li.dataset.itemId = String(id);
      const span = document.createElement("span");
      span.textContent = text; // آمن من XSS
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "تبديل";
      btn.addEventListener("click", () => li.classList.toggle("is-done"));
      li.append(span, btn);
      return li;
    }

    let nextId = 1;
    function mountBatch(texts) {
      const frag = document.createDocumentFragment();
      for (const t of texts) frag.append(createRow(t, nextId++));
      listEl.append(frag);
      updateStats();
    }

    document.querySelector("#addBtn").addEventListener("click", () => {
      const value = inputEl.value.trim();
      if (!value) return;
      listEl.append(createRow(value, nextId++));
      inputEl.value = "";
      updateStats();
    });

    document.querySelector("#batchBtn").addEventListener("click", () => {
      mountBatch(["عنصر ١", "عنصر ٢", "<img src=x onerror=alert(1)>"]);
    });

    mountBatch(["عنصر افتتاحي (اضغط تبديل)"]);
  </script>
</body>
</html>`,
    quiz: [
      {
        questionAr:
          "أي دالة تُعيد مجموعة **ساكنة (Static)** لا تتغيّر تلقائيًا عند إضافة أو حذف عناصر من DOM؟",
        questionEn:
          "Which method returns a **static** collection that does NOT auto-update when DOM nodes are added or removed?",
        optionsAr: [
          "document.getElementsByClassName('card')",
          "document.querySelectorAll('.card')",
          "document.getElementsByTagName('div')",
          "element.children",
        ],
        optionsEn: [
          "document.getElementsByClassName('card')",
          "document.querySelectorAll('.card')",
          "document.getElementsByTagName('div')",
          "element.children",
        ],
        answer: 1,
        explanationAr:
          "`querySelectorAll()` تعيد `NodeList` ساكنة تمثل لقطة وقت الاستدعاء، بينما البقية تعيد `HTMLCollection` حيّة.",
        explanationEn:
          "`querySelectorAll()` returns a static `NodeList` snapshot; the other three return live `HTMLCollection`s.",
      },
      {
        questionAr:
          "لماذا يُعدّ إسناد نص قادم من المستخدم إلى `textContent` أكثر أمانًا من `innerHTML`؟",
        questionEn:
          "Why is assigning user-provided text to `textContent` safer than `innerHTML`?",
        optionsAr: [
          "لأن `textContent` يحذف علامات الترقيم تلقائيًا",
          "لأن `textContent` أسرع فقط ولا علاقة له بالأمن",
          "لأن `textContent` يشغّل الشيفرات في خيط منفصل",
          "لأن `textContent` يعامل النص كنص خام دون تحليل HTML مما يمنع XSS",
        ],
        optionsEn: [
          "`textContent` strips punctuation automatically",
          "`textContent` is only faster and unrelated to security",
          "`textContent` executes scripts in a separate worker thread",
          "`textContent` treats input as plain text without HTML parsing, preventing XSS",
        ],
        answer: 3,
        explanationAr:
          "الخاصية `textContent` لا تفسّر أي وسوم مثل `<script>` أو `onerror`، فتغلق باب حقن الشيفرات (XSS).",
        explanationEn:
          "`textContent` never invokes the HTML parser, so tags like `<script>` or `onerror` are rendered literally instead of executed.",
      },
      {
        questionAr: "ما المقصود بظاهرة `Layout Thrashing` وكيف نتجنبها؟",
        questionEn: "What causes layout thrashing and how do you avoid it?",
        optionsAr: [
          "التبديل بين كتابة أنماط هندسية وقراءة أبعاد مثل `offsetWidth` داخل حلقة؛ والحل فصل القراءات عن الكتابات",
          "استخدام `classList.toggle` أكثر من مرة في الصفحة؛ والحل استخدام `className`",
          "وجود أكثر من `DocumentFragment` في الذاكرة؛ والحل استخدام `innerHTML`",
          "الاعتماد على `closest()` بدل `parentElement`؛ والحل استخدام `childNodes`",
        ],
        optionsEn: [
          "Interleaving geometry-changing writes and layout reads like `offsetWidth` in a loop; fix by batching reads before writes",
          "Calling `classList.toggle` more than once per page; fix by using `className`",
          "Creating multiple `DocumentFragment`s; fix by using `innerHTML`",
          "Using `closest()` instead of `parentElement`; fix by using `childNodes`",
        ],
        answer: 0,
        explanationAr:
          "قراءة خاصية هندسية بعد كتابة نمط مباشرة تُجبر المتصفح على إعادة التخطيط متزامنًا؛ فصل القراءات أولًا ثم الكتابات داخل `requestAnimationFrame` يمنع ذلك.",
        explanationEn:
          "Reading layout metrics immediately after mutating styles forces synchronous reflow; batching reads first and writes second eliminates the thrash.",
      },
      {
        questionAr:
          "أي خاصية تنقل تتخطّى عقد النص (`Text`) والتعليقات وتعيد فقط أول عنصر HTML ابن؟",
        questionEn:
          "Which traversal property skips `Text` and `Comment` nodes and returns the first child `Element`?",
        optionsAr: [
          "el.firstChild",
          "el.childNodes[0]",
          "el.firstElementChild",
          "el.nextSibling",
        ],
        optionsEn: [
          "el.firstChild",
          "el.childNodes[0]",
          "el.firstElementChild",
          "el.nextSibling",
        ],
        answer: 2,
        explanationAr:
          "`firstElementChild` تنتمي إلى مستوى `Element` فتتجاهل المسافات والتعليقات النصية، بخلاف `firstChild` و`childNodes[0]`.",
        explanationEn:
          "`firstElementChild` operates on elements only, ignoring whitespace text and comment nodes unlike `firstChild` or `childNodes[0]`.",
      },
    ],
  },
  {
    slug: "events-and-delegation",
    titleAr:
      "الأحداث والتفويض (Events & Delegation): مراحل الانتشار، `AbortController`، الوصولية، و`CustomEvent`",
    titleEn:
      "Events & Delegation: dispatch phases, `AbortController`, accessibility, and `CustomEvent`",
    summaryAr:
      "إتقان دورة حياة الحدث وفق معيار WHATWG: مراحل `Capture → Target → Bubble`، خيارات `addEventListener` (`once` و`passive` و`capture` و`signal: AbortController`)، الفرق الدقيق بين `target` و`currentTarget`، مقارنة `preventDefault` و`stopPropagation` و`stopImmediatePropagation`، نمط **تفويض الأحداث (Event Delegation)** بـ `closest('[data-action]')`، أحداث لوحة المفاتيح والتركيز (`focusin`/`focusout`)، والأحداث المخصّصة `CustomEvent`.",
    summaryEn:
      "Master WHATWG DOM event dispatch: capture → target → bubble phases, `addEventListener` options (`once`, `passive`, `capture`, `signal: AbortController`), `target` vs `currentTarget`, `preventDefault` vs `stopPropagation` vs `stopImmediatePropagation`, Event Delegation with `closest('[data-action]')`, keyboard/a11y events (`focusin`/`focusout`), and `CustomEvent`.",
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener",
    prerequisitesAr: [
      "الدرس السابق: بنية DOM، `closest()`، `matches()`، و`dataset`.",
    ],
    prerequisitesEn: [
      "Previous lesson: DOM tree, `closest()`, `matches()`, and `dataset`.",
    ],
    objectivesAr: [
      "تتبّع مسار الحدث عبر مراحل الالتقاط والهدف والتصاعد (`eventPhase`) وتمييز `target` عن `currentTarget`.",
      "استخدام خيارات `addEventListener` الحديثة (`once`, `passive`, `capture`, `signal`) لتنظيف المستمعين وتحسين التمرير.",
      "تطبيق التفويض (Event Delegation) بـ `closest('[data-action]')` مع التفريق بين `preventDefault` و`stopPropagation` و`stopImmediatePropagation`.",
      "بناء تفاعلات صديقة للوصولية باستخدام `focusin`/`focusout` وأحداث لوحة المفاتيح والتواصل بين المكوّنات عبر `CustomEvent`.",
    ],
    objectivesEn: [
      "Trace event dispatch across capture, target, and bubble phases (`eventPhase`) and distinguish `target` from `currentTarget`.",
      "Apply modern `addEventListener` options (`once`, `passive`, `capture`, `signal`) for leak-free cleanup and smooth scrolling.",
      "Implement Event Delegation via `closest('[data-action]')` and separate `preventDefault`, `stopPropagation`, and `stopImmediatePropagation`.",
      "Build accessible interactions using `focusin`/`focusout` and keyboard events, and decouple widgets with `CustomEvent`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "مراحل انتشار الحدث (`Capture → Target → Bubble`) و`target` مقابل `currentTarget`",
          en: "Event dispatch phases (`Capture → Target → Bubble`) and `target` vs `currentTarget`",
        },
        paragraphs: {
          ar: [
            "عندما ينقر المستخدم زرًا داخل `<section>` داخل `<body>`، لا يصل الحدث إلى الزر فجأة؛ بل يمرّ وفق معيار **WHATWG DOM** بثلاث مراحل متسلسلة: **1) الالتقاط (Capturing — `eventPhase === 1`)**: يهبط الحدث من `window` فـ `document` فـ `html` فالأبناء حتى يصل إلى العنصر الهدف. **2) الهدف (Target — `eventPhase === 2`)**: يعمل المستمعون المسجّلون على العنصر الهدف نفسه بترتيب التسجيل. **3) التصاعد (Bubbling — `eventPhase === 3`)**: يعود الحدث صعودًا من الهدف إلى الآباء حتى `window` (لأغلب الأحداث مثل `click` و`input` و`keydown`).",
            "افتراضيًا، يعمل `addEventListener(type, fn)` في مرحلة التصاعد (والهدف). لتشغيل المستمع في مرحلة الالتقاط نمرّر `{ capture: true }`. بعض الأحداث **لا تتصاعد (`bubbles: false`)** مثل `focus` و`blur` و`scroll` على العناصر الفرعية و`mouseenter`/`mouseleave`.",
            "أثناء الانتشار، يختلف **`event.target`** عن **`event.currentTarget`**: فـ `target` هو **أعمق عنصر أطلق الحدث فعليًا** (قد يكون `<span>` أو `<svg>` داخل الزر!)، بينما `currentTarget` هو **العنصر الذي سُجّل عليه هذا المستمع** حاليًا. كما يُرجى الانتباه إلى أن `event.currentTarget` يعود إلى `null` بعد انتهاء تنفيذ المستمع مباشرةً — فلا تقرأه داخل `setTimeout` أو `await` لاحق.",
          ],
          en: [
            "When a user clicks a button nested inside a `<section>`, the **WHATWG DOM** dispatches the event in three ordered phases: **1) Capture (`eventPhase === 1`)**: travels down from `window → document → ... → parent`. **2) Target (`eventPhase === 2`)**: fires listeners registered directly on the target element. **3) Bubble (`eventPhase === 3`)**: rises back up through ancestors to `window` (for bubbling events like `click`, `input`, and `keydown`).",
            "By default, `addEventListener(type, fn)` listens in the bubbling (and target) phase. Pass `{ capture: true }` to intercept during capture. Note that a few events do **not** bubble (`bubbles: false`), notably `focus`, `blur`, `mouseenter`, `mouseleave`, and element `scroll`.",
            "During dispatch, **`event.target`** is the deepest element that originated the event (often an icon or `<span>` inside a button), whereas **`event.currentTarget`** is the element whose listener is currently executing. Because the browser clears `event.currentTarget` back to `null` once dispatch finishes, capture it in a local variable before using it inside async callbacks.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const box = document.querySelector(".box");
const btn = document.querySelector(".box button");

box.addEventListener("click", (e) => {
  console.log("CAPTURE:", e.eventPhase, e.target.tagName, e.currentTarget.className);
}, { capture: true });

btn.addEventListener("click", (e) => {
  console.log("TARGET:", e.eventPhase, e.target.tagName, e.currentTarget.tagName);
});

box.addEventListener("click", (e) => {
  console.log("BUBBLE:", e.eventPhase, e.target.tagName, e.currentTarget.className);
});`,
          explanation: {
            ar: "النقر على الزر يطبع أولًا مستمع الالتقاط على `.box` (الطور 1)، ثم المستمع على `BUTTON` (الطور 2)، ثم مستمع التصاعد على `.box` (الطور 3).",
            en: "Clicking the button logs capture on `.box` (phase 1), then target on `BUTTON` (phase 2), and finally bubble on `.box` (phase 3).",
          },
          expectedOutput: `CAPTURE: 1 BUTTON box
TARGET: 2 BUTTON BUTTON
BUBBLE: 3 BUTTON box`,
        },
      },
      {
        title: {
          ar: "خيارات `addEventListener`: `once` و`passive` و`capture` و`signal: AbortController`",
          en: "`addEventListener` options: `once`, `passive`, `capture`, and `signal: AbortController`",
        },
        paragraphs: {
          ar: [
            "يقبل الوسيط الثالث في `addEventListener` كائن خيارات قويًا بدل قيمة منطقية مبهمة: **`once: true`** يزيل المستمع تلقائيًا بعد أول تشغيل (ممتاز لانتقالات CSS أو نوافذ الترحيب). **`passive: true`** يعد المتصفح بأن المستمع **لن يستدعي `preventDefault()`**، ما يسمح لمحرك التمرير بالتحرك بسلاسة دون انتظار تنفيذ JavaScript (وهو الافتراضي في `touchstart`/`wheel` على `window` و`document` في المتصفحات الحديثة).",
            "**`signal: controller.signal`** (باستخدام **`AbortController`**) هو أنظف طريقة لإدارة دورة حياة المستمعين وإزالة **مجموعة كاملة** من المستمعين باستدعاء واحد `controller.abort()`. لا حاجة للاحتفاظ بمراجع الدوال أو القلق بشأن مطابقة `capture` عند استدعاء `removeEventListener()` — وهي ميزة ذهبية لمنع تسرّب الذاكرة (**Memory Leaks**) عند تفكيك المكوّنات أو تبديل الصفحات.",
            "قارن أيضًا بين ثلاث دوال تحكّم في الحدث كثيرًا ما تُخلَط: **`preventDefault()`** تمنع **السلوك الافتراضي للمتصفح** (مثل التنقّل في رابط `<a>` أو إرسال `<form>`) لكنها **لا توقف انتشار الحدث**. **`stopPropagation()`** توقف **صعود/هبوط الحدث** إلى العناصر الأخرى لكنها تسمح لبقية المستمعين على **نفس العنصر** بالعمل. **`stopImmediatePropagation()`** توقف الانتشار وتمنع أيضًا بقية المستمعين المسجّلين بعده على **نفس العنصر**.",
          ],
          en: [
            "The third parameter of `addEventListener` accepts a rich options object: **`once: true`** auto-removes the listener after its first invocation. **`passive: true`** promises the browser that the handler will **never call `preventDefault()`**, letting scrolling run smoothly on the compositor without blocking on JS (modern browsers default `passive: true` for document/window `wheel` and `touch*` events).",
            "**`signal: controller.signal`** (via **`AbortController`**) is the cleanest lifecycle-management pattern in modern DOM code. Calling `controller.abort()` removes **every** listener attached with that signal in one shot — no stored function references or matching `capture` flags required — eliminating listener **memory leaks** during component teardown.",
            "Keep the three control methods strictly distinct: **`preventDefault()`** cancels the browser's default action (e.g., link navigation or form submit) while letting propagation continue. **`stopPropagation()`** halts travel to further ancestors/descendants while remaining listeners on the same element still run. **`stopImmediatePropagation()`** halts both travel **and** all subsequent listeners on the same element.",
          ],
        },
        table: {
          title: {
            ar: "الفرق بين `preventDefault` و`stopPropagation` و`stopImmediatePropagation`",
            en: "Comparing `preventDefault`, `stopPropagation`, and `stopImmediatePropagation`",
          },
          headers: {
            ar: [
              "الدالة",
              "تلغي السلوك الافتراضي؟",
              "توقف انتقال الحدث للآباء؟",
              "تمنع بقية مستمعي نفس العنصر؟",
            ],
            en: [
              "Method",
              "Cancels default action?",
              "Stops travel to ancestors?",
              "Blocks same-element listeners?",
            ],
          },
          rows: [
            {
              cellsAr: ["`preventDefault()`", "نعم", "لا", "لا"],
              cellsEn: ["`preventDefault()`", "Yes", "No", "No"],
            },
            {
              cellsAr: ["`stopPropagation()`", "لا", "نعم", "لا"],
              cellsEn: ["`stopPropagation()`", "No", "Yes", "No"],
            },
            {
              cellsAr: ["`stopImmediatePropagation()`", "لا", "نعم", "نعم"],
              cellsEn: ["`stopImmediatePropagation()`", "No", "Yes", "Yes"],
            },
          ],
        },
      },
      {
        title: {
          ar: "تفويض الأحداث (Event Delegation) بـ `closest('[data-action]')`",
          en: "Event Delegation with `closest('[data-action]')`",
        },
        paragraphs: {
          ar: [
            "إذا كانت لديك قائمة من 500 صف في جدول ولكل صف 3 أزرار (تعديل، تثبيت، حذف)، فإرفاق `1500` مستمع فردي يهدر الذاكرة ويُعقّد إضافة الصفوف الجديدة ديناميكيًا. يستغل **تفويض الأحداث (Event Delegation)** خاصية التصاعد (**Bubbling**) بوضع **مستمع واحد فقط** على الحاوية الأب.",
            "عند وصول الحدث إلى الحاوية، نستخدم **`const actionBtn = e.target.closest('[data-action]')`** لتحديد الزر المقصود حتى لو نقر المستخدم على `<svg>` أو `<span>` داخل الزر! ثم نتحقق من شرطين حاسمين: أن `actionBtn` ليس `null`، وأن **`container.contains(actionBtn)`** صحيح (حتى لا يلتقط `closest` عنصرًا خارج الحاوية يطابق نفس السمة!).",
            "هذه الطريقة تعني أن أي صف جديد يُضاف لاحقًا إلى DOM يعمل تلقائيًا دون تسجيل أي مستمع إضافي، وتختصر استهلاك الذاكرة إلى مستمع واحد ثابت مهما نما الجدول.",
          ],
          en: [
            "Attaching individual listeners to 3 buttons across 500 table rows creates 1,500 handlers and forces re-binding every time a new row arrives. **Event Delegation** leverages bubbling by placing **one single listener** on a shared ancestor container.",
            "Inside that listener, call **`const actionEl = e.target.closest('[data-action]')`** so clicks on nested icons (`<svg>`, `<span>`) still resolve to the button. Always guard both that `actionEl` exists **and** that **`container.contains(actionEl)`** is `true` so `closest()` never matches an ancestor outside your container.",
            "With delegation, dynamically inserted rows work immediately with zero extra bindings, and listener memory stays O(1).",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const controller = new AbortController();
const toolbar = document.querySelector("#todoList");

toolbar.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-action]");
  if (!trigger || !toolbar.contains(trigger)) return;

  const row = trigger.closest("[data-id]");
  const id = row?.dataset.id;
  const action = trigger.dataset.action;

  if (action === "delete" && id) row.remove();
  if (action === "toggle" && row) row.classList.toggle("is-done");
}, { signal: controller.signal });

// لاحقًا، عند التنظيف: يزيل كل مستمع يشارك controller.signal
// controller.abort();`,
          expectedOutput: "عند نقر زر delete داخل صف: يُحذف الصف من القائمة.\nعند نقر toggle: يُضاف/يُزال صنف is-done عن الصف.\n(نقر خارج [data-action] لا يفعل شيئًا)",
          explanation: {
            ar: "`closest('[data-action]')` يعمل حتى لو نقر المستخدم على أيقونة داخل الزر، وشرط `toolbar.contains(trigger)` يحمي النطاق، و`signal` يسهّل التنظيف الكامل.",
            en: "`closest('[data-action]')` handles clicks on nested icons, `toolbar.contains(trigger)` enforces scope, and `signal` enables single-call teardown.",
          },
        },
      },
      {
        title: {
          ar: "أحداث لوحة المفاتيح والتركيز (`focusin`/`focusout`) و`CustomEvent`",
          en: "Keyboard/accessibility events (`focusin`/`focusout`) and `CustomEvent`",
        },
        paragraphs: {
          ar: [
            "التفاعل الاحترافي يعمل بالفأرة ولوحة المفاتيح وقارئات الشاشة معًا. لتفويض أحداث التركيز على حاوية (مثل إظهار إطار تركيز أو التحقق عند مغادرة مجموعة حقول)، تذكّر أن **`focus` و`blur` لا يتصاعدان**؛ لذا استخدم نظيريهما المتصاعدَين **`focusin` و`focusout`**. وفي أحداث لوحة المفاتيح (`keydown`)، عالج `Escape` لإغلاق القوائم والنوافذ، وافحص `event.repeat` عند الحاجة، واستخدم عنصر `<button>` الدلالي بدل `<div onclick>` لأنه يوفّر `Enter` و`Space` والتركيز (`tabindex`) تلقائيًا.",
            "للتواصل بين مكوّنات الصفحة دون ربطها مباشرة ببعضها (Decoupling)، أنشئ حدثًا مخصّصًا بـ **`new CustomEvent('cart:updated', { detail: { count }, bubbles: true })`** ثم أرسله عبر **`dispatchEvent(ev)`**. يحمل الحقل `detail` أي بيانات منظّمة، بينما يتيح `bubbles: true` للحاويات الأعلى الاستماع إليه بسهولة (ولاختراق حدود Shadow DOM أضف `composed: true`).",
          ],
          en: [
            "Accessible UIs work seamlessly with mouse, keyboard, and screen readers. Because **`focus` and `blur` do not bubble**, use their bubbling counterparts **`focusin` and `focusout`** whenever delegating focus tracking on a container. For keyboard interaction (`keydown`), handle `Escape` to dismiss popovers/modals, guard `event.repeat` if needed, and prefer native `<button>` elements over clickable `<div>`s so `Enter`, `Space`, and keyboard focus work out of the box.",
            "To decouple independent widgets without global spaghetti calls, emit custom events with **`new CustomEvent('cart:updated', { detail: { count }, bubbles: true })`** and dispatch via **`dispatchEvent()`**. Pass structured payloads inside `detail`, set `bubbles: true` if ancestors should observe it, and add `composed: true` only when crossing Shadow DOM boundaries.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// Escape لوحة مفاتيح ميسّر + focusin/focusout فقاعي
const drawer = document.querySelector("#drawer");
drawer.addEventListener("focusin", () => drawer.classList.add("has-focus"));
drawer.addEventListener("focusout", (e) => {
  if (!drawer.contains(e.relatedTarget)) {
    drawer.classList.remove("has-focus");
  }
});
drawer.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    drawer.dispatchEvent(new CustomEvent("drawer:close", {
      bubbles: true,
      detail: { reason: "escape-key" },
    }));
  }
});`,
          expectedOutput: "عند دخول التركيز إلى الدرج: يُضاف صنف has-focus.\nعند خروجه كليًا: يُزال الصنف.\nعند ضغط Escape: حدث drawer:close مع detail = { reason: \"escape-key\" }",
          explanation: {
            ar: "`e.relatedTarget` في `focusout` يشير إلى العنصر الذي انتقل إليه التركيز؛ التحقق من `!drawer.contains(e.relatedTarget)` يمنع إزالة الحالة عند التنقل بين حقلين داخل نفس الدرج.",
            en: "Checking `!drawer.contains(e.relatedTarget)` in `focusout` avoids clearing focus styles while the user simply tabs between two controls inside the same drawer.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `e.target` بدل `e.target.closest(...)`",
          en: "Reading `e.target` directly instead of `e.target.closest(...)`",
        },
        body: {
          ar: "إذا احتوى `<button>` على `<svg>` أو `<span>` ونقر المستخدم على الأيقونة، فسيكون `e.target` هو الأيقونة لا الزر، فينكسر شرط `e.target.matches('button')`. استخدم `e.target.closest('button')` دائمًا.",
          en: "If a `<button>` contains an `<svg>` or `<span>`, clicking the icon sets `e.target` to the child node, breaking `e.target.matches('button')`. Always use `e.target.closest(...)`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استدعاء `stopPropagation()` بلا داعٍ في التطبيقات الكبيرة",
          en: "Calling `stopPropagation()` indiscriminately",
        },
        body: {
          ar: "إيقاف التصاعد عشوائيًا يعطّل أنظمة تفويض الأحداث وإغلاق القوائم المنسدلة عند النقر خارجها وتحليلات الواجهة. أوقف التصاعد فقط عندما يكون هناك سبب معماري صريح ومحدود.",
          en: "Overusing `stopPropagation()` silently breaks delegated handlers, outside-click dismissal for popovers, and analytics listeners. Stop propagation only for a clear, localized reason.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قائمة تبويبات مفوَّضة تدعم لوحة المفاتيح",
          en: "Exercise 1: Delegated tab list with keyboard support",
        },
        prompt: {
          ar: "أنشئ مستمعًا واحدًا مفوَّضًا على `tablist` يفعّل التبويب المضغوط عبر `data-action=\"tab\"` و`aria-selected`، ويصدر حدث `CustomEvent('tab:change', { detail: { id }, bubbles: true })`.",
          en: "Attach a single delegated click listener on `tablist` that activates the clicked `[data-action=\"tab\"]`, updates `aria-selected`, and dispatches `CustomEvent('tab:change', { detail: { id }, bubbles: true })`.",
        },
        hint: {
          ar: "استخدم `e.target.closest('[data-action=\"tab\"]')` ثم حدّث `aria-selected` لجميع الأزرار داخل `tablist` قبل إرسال `CustomEvent`.",
          en: "Resolve the clicked tab via `e.target.closest('[data-action=\"tab\"]')`, toggle `aria-selected` across all tab buttons, then call `tablist.dispatchEvent(...)`.",
        },
        solution: {
          language: "JavaScript",
          code: `function setupTabs(tablist, signal) {
  tablist.addEventListener("click", (e) => {
    const tab = e.target.closest('[data-action="tab"]');
    if (!tab || !tablist.contains(tab)) return;

    for (const btn of tablist.querySelectorAll('[role="tab"]')) {
      btn.setAttribute("aria-selected", String(btn === tab));
    }

    tablist.dispatchEvent(new CustomEvent("tab:change", {
      bubbles: true,
      detail: { id: tab.dataset.tabId },
    }));
  }, { signal });
}`,
          explanation: {
            ar: "مستمع واحد يدعم أي عدد من التبويبات مع تنظيف تلقائي عبر `signal` وإبلاغ بقية الواجهة عبر `CustomEvent`.",
            en: "One delegated listener scales to any number of tabs, cleans up cleanly via `signal`, and notifies other components through `CustomEvent`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إلغاء عدة مستمعين دفعة واحدة عبر `AbortController`",
          en: "Exercise 2: Multi-listener cleanup with `AbortController`",
        },
        prompt: {
          ar: "اكتب دالة `bindShortcutModal(modal)` تسجّل مستمعَين (`click` على زر الإغلاق و`keydown` للزر `Escape` على `document`) باستخدام `AbortController` واحد، وتعيد دالة `destroy()` تزيلهما معًا.",
          en: "Write `bindShortcutModal(modal)` attaching both a `click` close listener and a `document` `keydown` (`Escape`) listener with one shared `AbortController`, returning a `destroy()` function that removes both.",
        },
        hint: {
          ar: "مرّر `{ signal: controller.signal }` لكل `addEventListener` وأعد `() => controller.abort()`.",
          en: "Pass `{ signal: controller.signal }` to both `addEventListener` calls and return `() => controller.abort()`.",
        },
        solution: {
          language: "JavaScript",
          code: `function bindShortcutModal(modal) {
  const controller = new AbortController();
  const { signal } = controller;

  modal.addEventListener("click", (e) => {
    if (e.target.closest('[data-action="close"]')) {
      modal.hidden = true;
    }
  }, { signal });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      modal.hidden = true;
    }
  }, { signal });

  return () => controller.abort();
}`,
          explanation: {
            ar: "تُجنّب هذه الطريقة نسيان إزالة مستمع `document` الذي يتسبّب عادةً في تسرّب الذاكرة بعد إغلاق النافذة.",
            en: "This pattern prevents leaking global `document` listeners once the modal is unmounted.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأحداث تمرّ بثلاث مراحل: `Capture (1) → Target (2) → Bubble (3)`، و`target` هو مصدر النقر بينما `currentTarget` هو صاحب المستمع الحالي.",
      "استخدم `signal: controller.signal` لإزالة مجموعات المستمعين بأمان، و`passive: true` لمستمعي التمرير واللمس غير المانعين.",
      "نمط **Event Delegation** بـ `closest('[data-action]')` مع `container.contains(...)` يختصر المستمعين ويدعم العناصر الديناميكية.",
      "للوصولية استخدم `focusin`/`focusout` بدل `focus`/`blur` عند التفويض، واعتمد على `CustomEvent` لفصل المكوّنات.",
    ],
    takeawaysEn: [
      "Events flow `Capture (1) → Target (2) → Bubble (3)`; `target` is the originator while `currentTarget` is the listening element.",
      "Use `signal: controller.signal` for reliable multi-listener cleanup and `passive: true` for non-blocking scroll/touch handlers.",
      "Event Delegation with `closest('[data-action]')` and `container.contains(...)` scales to dynamic UIs with O(1) listeners.",
      "Use bubbling `focusin`/`focusout` for container focus tracking and `CustomEvent` for decoupled widget communication.",
    ],
    glossary: [
      {
        term: "Event Delegation",
        definition: {
          ar: "إرفاق مستمع واحد على عنصر أب لمعالجة أحداث عدة عناصر أبناء (حالية ومستقبلية) عبر خاصية التصاعد.",
          en: "Attaching a single listener on an ancestor to handle events from many current and future descendants via bubbling.",
        },
      },
      {
        term: "AbortController",
        definition: {
          ar: "واجهة قياسية توفر `signal` لإلغاء مستمعي الأحداث (أو طلبات `fetch`) دفعة واحدة باستدعاء `abort()`.",
          en: "A standard Web API whose `signal` can abort event listeners (or `fetch` requests) collectively via `abort()`.",
        },
      },
      {
        term: "CustomEvent",
        definition: {
          ar: "نوع حدث مخصّص يسمح بتمرير بيانات منظّمة عبر الحقل `detail` وإرساله بـ `dispatchEvent()`.",
          en: "A custom event constructor allowing structured payloads in `detail`, dispatched via `dispatchEvent()`.",
        },
      },
    ],
    playgroundMode: "html",
    code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<style>
  :root {
    --bg: #0f172a;
    --card: #1e293b;
    --border: #334155;
    --text: #f1f5f9;
    --muted: #94a3b8;
    --accent: #38bdf8;
    --warn: #fbbf24;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 16px;
    font-family: system-ui, -apple-system, sans-serif;
    background: var(--bg);
    color: var(--text);
  }
  .panel {
    max-inline-size: 620px;
    margin-inline: auto;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
  }
  .toolbar { display: flex; gap: 8px; flex-wrap: wrap; margin-block-end: 12px; }
  button {
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: #0f172a;
    color: var(--text);
    cursor: pointer;
  }
  button:hover, button:focus-visible { border-color: var(--accent); outline: none; }
  .zone {
    padding: 10px;
    border: 1px dashed var(--border);
    border-radius: 8px;
    margin-block-end: 12px;
  }
  .zone.has-focus { border-color: var(--warn); background: #fbbf2411; }
  .log {
    font-family: ui-monospace, monospace;
    font-size: 0.8rem;
    background: #020617;
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 10px;
    min-block-size: 110px;
    max-block-size: 170px;
    overflow: auto;
    white-space: pre-wrap;
    direction: ltr;
    text-align: start;
  }
</style>
</head>
<body>
  <section class="panel">
    <h3 style="margin-block: 0 10px;">مختبر الأحداث: Capture / Bubble / Delegation / CustomEvent</h3>
    <div id="focusZone" class="zone">
      <div id="toolbar" class="toolbar">
        <button type="button" data-action="save"><span>حفظ</span></button>
        <button type="button" data-action="notify"><span>إرسال CustomEvent</span></button>
        <button type="button" data-action="clear">مسح السجل</button>
      </div>
      <div class="toolbar" style="margin-block-end: 0;">
        <button id="toggleAbort" type="button">تعطيل المستمعين (AbortController)</button>
        <input type="text" placeholder="ركّز هنا لتجربة focusin/focusout" style="flex:1;padding:6px 10px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#f1f5f9;" />
      </div>
    </div>
    <div id="log" class="log"></div>
  </section>

  <script>
    const logEl = document.querySelector("#log");
    const zone = document.querySelector("#focusZone");
    const toolbar = document.querySelector("#toolbar");
    const toggleBtn = document.querySelector("#toggleAbort");
    let controller = new AbortController();

    function write(msg) {
      logEl.textContent = msg + "\\n" + logEl.textContent;
    }

    function attachListeners() {
      controller = new AbortController();
      const { signal } = controller;

      zone.addEventListener("click", (e) => {
        if (e.target.closest("[data-action]")) {
          write("[CAPTURE phase=" + e.eventPhase + "] zone saw click on " + e.target.tagName);
        }
      }, { capture: true, signal });

      toolbar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        if (!btn || !toolbar.contains(btn)) return;
        const action = btn.dataset.action;
        write("[DELEGATE] action=" + action + " (target=" + e.target.tagName + ", currentTarget=toolbar)");
        if (action === "clear") logEl.textContent = "";
        if (action === "notify") {
          btn.dispatchEvent(new CustomEvent("app:toast", {
            bubbles: true,
            detail: { text: "تم الإرسال عبر CustomEvent!" },
          }));
        }
      }, { signal });

      zone.addEventListener("focusin", () => zone.classList.add("has-focus"), { signal });
      zone.addEventListener("focusout", (e) => {
        if (!zone.contains(e.relatedTarget)) zone.classList.remove("has-focus");
      }, { signal });

      zone.addEventListener("app:toast", (e) => {
        write("[CUSTOM EVENT] detail.text = " + e.detail.text);
      }, { signal });
    }

    attachListeners();
    toggleBtn.addEventListener("click", () => {
      if (!controller.signal.aborted) {
        controller.abort();
        toggleBtn.textContent = "إعادة تفعيل المستمعين";
        write("--- Aborted all listeners via AbortController ---");
      } else {
        attachListeners();
        toggleBtn.textContent = "تعطيل المستمعين (AbortController)";
        write("--- Re-attached listeners ---");
      }
    });
  </script>
</body>
</html>`,
    quiz: [
      {
        questionAr:
          'في تفويض الأحداث على `<ul>`، نقر المستخدم على `<span>` داخل `<button data-action="del">`. ما الفرق بين `e.target` و`e.currentTarget`؟',
        questionEn:
          'In delegated handling on a `<ul>`, clicking a `<span>` inside `<button data-action="del">` sets `e.target` and `e.currentTarget` to what?',
        optionsAr: [
          "كلاهما يشير إلى `<button>`",
          "`target` هو `<ul>` و`currentTarget` هو `<span>`",
          "`target` هو `<span>` و`currentTarget` هو `<ul>`",
          "`target` هو `<span>` و`currentTarget` هو `<button>`",
        ],
        optionsEn: [
          "Both point to `<button>`",
          "`target` is `<ul>` and `currentTarget` is `<span>`",
          "`target` is `<span>` and `currentTarget` is `<ul>`",
          "`target` is `<span>` and `currentTarget` is `<button>`",
        ],
        answer: 2,
        explanationAr:
          "`target` هو أعمق عنصر بدأ منه النقر (`<span>`)، بينما `currentTarget` هو العنصر الذي سُجّل عليه المستمع (`<ul>`).",
        explanationEn:
          "`target` is the deepest clicked element (`<span>`), while `currentTarget` is the element owning the executing listener (`<ul>`).",
      },
      {
        questionAr:
          "ما وظيفة `event.preventDefault()` مقارنةً بـ `event.stopPropagation()`؟",
        questionEn:
          "What does `event.preventDefault()` do compared to `event.stopPropagation()`?",
        optionsAr: [
          "`preventDefault` تلغي السلوك الافتراضي للمتصفح ولا توقف التصاعد، بينما `stopPropagation` توقف التصاعد",
          "كلاهما يوقف التصاعد ويمنع بقية مستمعي نفس العنصر",
          "`preventDefault` توقف التصاعد فقط في مرحلة الالتقاط",
          "`stopPropagation` تمنع إرسال النموذج وتلغي الروابط تلقائيًا",
        ],
        optionsEn: [
          "`preventDefault` cancels the browser's default action without stopping propagation; `stopPropagation` halts propagation",
          "Both stop propagation and block other listeners on the same element",
          "`preventDefault` only stops propagation during capture",
          "`stopPropagation` cancels form submission and link navigation automatically",
        ],
        answer: 0,
        explanationAr:
          "`preventDefault()` لا تمنع وصول الحدث إلى الآباء؛ هي فقط تعطل الإجراء الافتراضي مثل إرسال `<form>` أو فتح رابط `<a>`.",
        explanationEn:
          "`preventDefault()` leaves event travel untouched and only suppresses the default browser behavior such as submitting a form or following a link.",
      },
      {
        questionAr:
          "أي حدث نستخدمه على حاوية لتفويض تتبّع دخول التركيز ومغادرته (لأن `focus` و`blur` لا يتصاعدان)؟",
        questionEn:
          "Which event pair bubbles so you can delegate focus tracking on a container (unlike `focus`/`blur`)?",
        optionsAr: [
          "mouseenter / mouseleave",
          "pointerenter / pointerleave",
          "tabin / tabout",
          "focusin / focusout",
        ],
        optionsEn: [
          "mouseenter / mouseleave",
          "pointerenter / pointerleave",
          "tabin / tabout",
          "focusin / focusout",
        ],
        answer: 3,
        explanationAr:
          "`focusin` و`focusout` يتصاعدان عبر شجرة الآباء (`bubbles: true`) بخلاف `focus` و`blur` اللذين لا يتصاعدان.",
        explanationEn:
          "`focusin` and `focusout` bubble up the DOM tree, whereas `focus` and `blur` do not.",
      },
      {
        questionAr:
          "ما الميزة الرئيسية لتمرير `{ signal: controller.signal }` إلى `addEventListener`؟",
        questionEn:
          "What is the primary benefit of passing `{ signal: controller.signal }` to `addEventListener`?",
        optionsAr: [
          "يجعل الحدث لا يقبل `preventDefault()`",
          "يسمح بإزالة مجموعة كاملة من المستمعين باستدعاء واحد `controller.abort()` دون الاحتفاظ بمراجع الدوال",
          "يجعل الحدث يعمل في مرحلة الالتقاط تلقائيًا",
          "يسمح بقراءة `event.currentTarget` بعد `await`",
        ],
        optionsEn: [
          "Prevents handlers from calling `preventDefault()`",
          "Removes an entire group of listeners with one `controller.abort()` call without storing function references",
          "Automatically switches every listener to the capture phase",
          "Preserves `event.currentTarget` across `await` boundaries",
        ],
        answer: 1,
        explanationAr:
          "`AbortController` يبسط إدارة دورة حياة المستمعين ويمنع تسرّب الذاكرة عند إزالة المكوّنات.",
        explanationEn:
          "`AbortController` simplifies listener teardown and prevents memory leaks when components unmount.",
      },
    ],
  },
  {
    slug: "forms-validation-ux",
    titleAr:
      "النماذج والتحقق وتجربة المستخدم: `FormData`، Constraint Validation API، الوصولية، والأمن",
    titleEn:
      "Forms, Validation & UX: `FormData`, Constraint Validation API, a11y, and security",
    summaryAr:
      "بناء نماذج ويب متينة ومتاحة للجميع: استخراج البيانات عبر `FormData` و`Object.fromEntries` (والحقول المتعدّدة عبر `getAll()`)، وواجهة **Constraint Validation API** (`checkValidity`، `reportValidity`، `setCustomValidity`، وأعلام `validity`)، والرسائل الحيّة المتاحة (`aria-invalid`، `aria-describedby`، `aria-live`)، وتخصيص التجربة بـ `novalidate`، ومنع الإرسال المزدوج، مع قاعدة الأمن الذهبية: التحقق في المتصفح لتجربة المستخدم فقط ولا يغني أبدًا عن التحقق على الخادم.",
    summaryEn:
      "Build robust, accessible web forms: reading payloads with `FormData` and `Object.fromEntries` (plus `getAll()` for multi-value fields), the **Constraint Validation API** (`checkValidity`, `reportValidity`, `setCustomValidity`, `validity` flags), accessible live errors (`aria-invalid`, `aria-describedby`, `aria-live`), custom UX with `novalidate`, preventing double-submit, and the core security rule: client-side validation is UX only — always validate on the server.",
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation",
    prerequisitesAr: [
      "الدرسان السابقان: بنية DOM، الأحداث والتفويض، و`preventDefault()`.",
    ],
    prerequisitesEn: [
      "Previous lessons: DOM tree, events & delegation, and `preventDefault()`.",
    ],
    objectivesAr: [
      "جمع بيانات النموذج بدقة باستخدام `FormData` و`Object.fromEntries` ومعالجة الحقول متعددة القيم عبر `getAll()`.",
      "توظيف Constraint Validation API (`checkValidity`, `reportValidity`, `setCustomValidity`, `validity`) لبناء قواعد تحقق دقيقة.",
      "تطبيق رسائل خطأ حيّة ومتاحة باستخدام `novalidate` و`aria-invalid` و`aria-describedby` و`aria-live` ونقل التركيز لأول حقل غير صالح.",
      "منع الإرسال المزدوج (Double-Submit) وتوضيح لماذا يظل التحقق على الخادم إلزاميًا أمنيًا.",
    ],
    objectivesEn: [
      "Extract form payloads accurately using `FormData`, `Object.fromEntries`, and `getAll()` for multi-value controls.",
      "Use the Constraint Validation API (`checkValidity`, `reportValidity`, `setCustomValidity`, `validity` flags) for rich validation rules.",
      "Wire accessible live error feedback with `novalidate`, `aria-invalid`, `aria-describedby`, `aria-live`, and focus management.",
      "Prevent double-submit states and articulate why server-side validation remains non-negotiable for security.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "استخراج البيانات عبر `FormData` و`Object.fromEntries`",
          en: "Extracting payloads with `FormData` and `Object.fromEntries`",
        },
        paragraphs: {
          ar: [
            "بدلًا من قراءة كل حقل منفردًا بـ `input.value`، يجمع **`new FormData(form)`** تلقائيًا كل الحقول المفعّلة التي تملك سمة **`name`** (ويتجاهل الحقول المعطّلة `disabled` ومربعات الاختيار غير المحدّدة). ومنذ إضافات المتصفح الحديثة يمكنك تمرير `event.submitter` (`new FormData(form, e.submitter)`) لتضمين قيمة زر الإرسال الذي ضغطه المستخدم.",
            "لتحويل `FormData` إلى كائن بسيط نكتب **`Object.fromEntries(formData)`**. لكن انتبه لمزلق شهير: إذا كان لديك أكثر من مربع اختيار بنفس الـ `name` (مثل `name=\"topic\"`)، فإن `Object.fromEntries` **تحتفظ بآخر قيمة فقط** وتفقد البقية! لاسترجاع جميع القيم استخدم **`formData.getAll('topic')`**.",
            "تذكّر أيضًا أن جميع القيم النصية في `FormData` تُعاد كـ `string` (أو كائن `File` لحقول الملفات `<input type=\"file\">`)؛ فإذا أردت تحويل عمر أو سعر إلى رقم فافعل ذلك صراحةً مثل `Number(formData.get('age'))` وتحقق من `Number.isFinite`.",
          ],
          en: [
            "Instead of manually polling every input's `.value`, **`new FormData(form)`** automatically collects all enabled controls that have a **`name`** attribute (skipping `disabled` controls and unchecked checkboxes/radios). Passing `event.submitter` (`new FormData(form, e.submitter)`) also includes the clicked submit button's `name`/`value`.",
            "For simple forms, **`Object.fromEntries(formData)`** turns entries into a plain object in one line. Watch out for a classic gotcha: if multiple checkboxes or a `<select multiple>` share the same `name` (e.g., `name=\"topic\"`), `Object.fromEntries` **overwrites earlier values and keeps only the last one**. Always read multi-value fields with **`formData.getAll('topic')`**.",
            "Every non-file field comes back as a `string` (file inputs yield `File` objects), so convert numeric fields explicitly and verify with `Number.isFinite()`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: "// Toy form/FormData so this sketch runs outside a browser.\nclass ToyFormData {\n  #pairs = [[\"name\", \"سارة\"], [\"age\", \"25\"], [\"topic\", \"html\"], [\"topic\", \"css\"]];\n  get(k) { return this.#pairs.find(([key]) => key === k)?.[1] ?? null; }\n  getAll(k) { return this.#pairs.filter(([key]) => key === k).map(([, v]) => v); }\n  [Symbol.iterator]() { return this.#pairs[Symbol.iterator](); }\n}\nglobalThis.FormData = ToyFormData;\nlet submitHandler;\nconst form = { addEventListener: (type, fn) => { submitHandler = fn; } };\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();\n  const data = new FormData(form, e.submitter);\n\n  const payload = {\n    ...Object.fromEntries(data),\n    topics: data.getAll(\"topic\"), // يحفظ كل خانة اختيار مؤشرة\n    age: Number(data.get(\"age\")),\n  };\n  console.log(payload);\n});\nsubmitHandler({ preventDefault() {}, submitter: null });",
          expectedOutput: "{ name: 'سارة', age: 25, topic: 'css', topics: [ 'html', 'css' ] }",
          explanation: {
            ar: "`Object.fromEntries` مناسبة للحقول الفردية، بينما `data.getAll('topic')` تضمن عدم ضياع الاختيارات المتعدّدة.",
            en: "`Object.fromEntries` handles single-value fields concisely, while `data.getAll('topic')` preserves all multi-select values.",
          },
        },
      },
      {
        title: {
          ar: "واجهة Constraint Validation API وأعلام `validity`",
          en: "The Constraint Validation API and `validity` flags",
        },
        paragraphs: {
          ar: [
            'توفّر HTML5 قيودًا دلالية (`required`, `type="email"`, `minlength`, `maxlength`, `min`, `max`, `pattern`) يترجمها المتصفح تلقائيًا إلى واجهة **Constraint Validation API** داخل JavaScript. يملك كل حقل كائن **`el.validity`** (`ValidityState`) يحتوي أعلامًا منطقية دقيقة: `valueMissing`، `typeMismatch`، `tooShort`، `tooLong`، `rangeUnderflow`، `rangeOverflow`، `patternMismatch`، `customError`، والعلم الجامع **`valid`**.',
            'توجد ثلاث دوال محورية: **`checkValidity()`** تفحص الحقل أو النموذج وتعيد `true`/`false` **صمتًا** (وتطلق الحدث `invalid` إذا كان غير صالح). **`reportValidity()`** تفعل نفس الشيء لكنها **تعرض أيضًا فقاعة الخطأ الافتراضية** وتنقل التركيز لأول حقل غير صالح. **`setCustomValidity(message)`** تضبط رسالة خطأ مخصّصة (مثل عدم تطابق كلمتَي المرور)؛ **والأهم**: يجب تمرير **سلسلة فارغة `""`** لتصفير الخطأ بمجرد إصلاح القيمة، وإلا سيبقى الحقل «غير صالح» إلى الأبد!',
          ],
          en: [
            'HTML5 attributes (`required`, `type="email"`, `minlength`, `maxlength`, `min`, `max`, `pattern`) feed directly into the browser\'s **Constraint Validation API**. Every form control exposes **`el.validity`** (`ValidityState`) with granular boolean flags: `valueMissing`, `typeMismatch`, `tooShort`, `tooLong`, `rangeUnderflow`, `rangeOverflow`, `patternMismatch`, `customError`, and the summary flag **`valid`**.',
            'Three methods drive the API: **`checkValidity()`** checks the field or form silently and fires an `invalid` event on failure. **`reportValidity()`** does the same while also displaying the native browser error bubble and focusing the first invalid field. **`setCustomValidity(msg)`** applies custom rules (e.g., matching password confirmation); critically, you must reset it with an **empty string `""`** once valid, or the field stays permanently invalid.',
          ],
        },
        table: {
          title: {
            ar: "أبرز أعلام كائن `element.validity`",
            en: "Key `element.validity` flags",
          },
          headers: {
            ar: ["العلم (`ValidityState`)", "سبب تفعيله (`true`)"],
            en: ["Flag (`ValidityState`)", "When it becomes `true`"],
          },
          rows: [
            {
              cellsAr: [
                "`valueMissing`",
                "الحقل `required` وتركه المستخدم فارغًا.",
              ],
              cellsEn: ["`valueMissing`", "A `required` control has no value."],
            },
            {
              cellsAr: [
                "`typeMismatch`",
                "القيمة لا تطابق النوع مثل `email` أو `url`.",
              ],
              cellsEn: [
                "`typeMismatch`",
                "Value fails syntax for `email` or `url`.",
              ],
            },
            {
              cellsAr: [
                "`tooShort` / `tooLong`",
                "طول النص أقل من `minlength` أو أكبر من `maxlength`.",
              ],
              cellsEn: [
                "`tooShort` / `tooLong`",
                "Text violates `minlength` or `maxlength`.",
              ],
            },
            {
              cellsAr: [
                "`patternMismatch`",
                "القيمة لا تطابق التعبير النمطي في `pattern`.",
              ],
              cellsEn: [
                "`patternMismatch`",
                "Value does not match the `pattern` regex.",
              ],
            },
            {
              cellsAr: [
                "`customError`",
                "تم ضبط رسالة غير فارغة عبر `setCustomValidity(msg)`.",
              ],
              cellsEn: [
                "`customError`",
                "A non-empty message was set via `setCustomValidity(msg)`.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تجربة `novalidate` المخصّصة والرسائل الحيّة المتاحة (Accessibility)",
          en: "Custom `novalidate` UX and accessible live errors",
        },
        paragraphs: {
          ar: [
            "فقاعات الخطأ الافتراضية في المتصفح تختلف مظهرًا بين المتصفحات ويصعب تنسيقها أو قراءتها داخل تصميم RTL/LTR متّسق. لإدارة رسائل الخطأ بتصميمك الخاص مع **الاحتفاظ بكل دلالات وقيود HTML5**، أضف سمة **`novalidate`** على `<form>` — فهي لا تحذف `validity` أو `checkValidity()`، بل تمنع فقط فقاعة المتصفح التلقائية عند الإرسال.",
            'لجعل الأخطاء مفهومة لمستخدمي قارئات الشاشة ولوحة المفاتيح، اربط كل حقل بعنصر رسالة خطأ عبر **`aria-describedby="email-err"`**، واضبط **`aria-invalid="true"`** عند وجود خطأ (وأعدها إلى `"false"` أو احذفها عند التصحيح)، وضع **`aria-live="polite"`** على عنصر الخطأ ليُعلن التغيير صوتيًا دون مقاطعة حادة. وعند فشل الإرسال، انقل التركيز صراحةً إلى **أول حقل غير صالح** عبر `firstInvalid.focus()`.',
          ],
          en: [
            "Native browser validation bubbles look inconsistent across engines and are hard to style cleanly in bilingual RTL/LTR apps. Add **`novalidate`** to `<form>` to suppress only the native popup while **keeping every HTML constraint, `validity` flag, and `checkValidity()` call intact**.",
            'To make custom errors accessible to screen readers and keyboard users: link each input to its error element using **`aria-describedby="email-err"`**, toggle **`aria-invalid="true"`** while invalid (and `"false"` when fixed), and mark the error container **`aria-live="polite"`** so updates are announced gracefully. On failed submit, explicitly call **`firstInvalid.focus()`** on the first invalid control.',
          ],
        },
        code: {
          language: "JavaScript",
          snippet: "function syncFieldError(input, errorEl, message) {\n  if (message) {\n    input.setAttribute(\"aria-invalid\", \"true\");\n    errorEl.textContent = message;\n  } else {\n    input.setAttribute(\"aria-invalid\", \"false\");\n    errorEl.textContent = \"\";\n  }\n}\n\nfunction getFieldMessage(input) {\n  const v = input.validity;\n  if (v.valueMissing) return \"هذا الحقل مطلوب.\";\n  if (v.typeMismatch) return \"أدخل بريدًا إلكترونيًا صالحًا.\";\n  if (v.tooShort) return `الحد الأدنى ${input.minLength} أحرف.`;\n  if (v.customError) return input.validationMessage;\n  return \"\";\n}\nconst input = { validity: { valueMissing: true }, minLength: 3, setAttribute(k, v) { this[k] = v; } };\nconst errorEl = { textContent: \"\" };\nsyncFieldError(input, errorEl, getFieldMessage(input));\nconsole.log(errorEl.textContent, input[\"aria-invalid\"]);",
          expectedOutput: "هذا الحقل مطلوب. true",
          explanation: {
            ar: "نقرأ أعلام `validity` لإنتاج رسائل مترجمة متّسقة، ونزامنها فورًا مع `aria-invalid` ونص عنصر `aria-live`.",
            en: "Reading `validity` flags yields localized, consistent messages synced directly with `aria-invalid` and the `aria-live` error node.",
          },
        },
      },
      {
        title: {
          ar: "منع الإرسال المزدوج (Double-Submit) وقاعدة الأمن الذهبية",
          en: "Preventing double-submit and the golden security rule",
        },
        paragraphs: {
          ar: [
            'من أكثر أخطاء الويب شيوعًا نقر المستخدم مرتين على زر «إرسال / دفع» أثناء بطء الشبكة فيُنشئ طلبين مكرّرين. امنع ذلك بضبط علم **`let isSubmitting = false`** فور دخول معالج `submit`، وتعطيل الزر (`submitBtn.disabled = true`) مع **`aria-busy="true"`** وتحديث نصه (مثل «جارٍ الإرسال…»)، ثم إعادة تفعيله داخل كتلة **`finally`** حتى لا يتجمّد النموذج لو فشل الطلب.',
            "أخيرًا — وبصفتها قاعدة أمنية غير قابلة للتفاوض — تذكّر أن **التحقق في المتصفح (Client-side Validation) هو لتحسين تجربة المستخدم (UX) فقط ولا يوفّر أي حماية أمنية**. يمكن لأي مهاجم تعطيل JavaScript أو حذف `required` من DevTools أو إرسال طلب HTTP خام عبر `curl` مباشرةً إلى الخادم.",
          ],
          en: [
            'A frequent production bug occurs when users double-click a slow Submit/Pay button, firing duplicate mutations. Guard the handler with an **`isSubmitting`** flag, disable the button (`submitBtn.disabled = true`) with **`aria-busy="true"`** and progress text, and always restore it inside a **`finally`** block so errors never leave the form permanently locked.',
            "Finally — and non-negotiably — **client-side validation is strictly a UX feature, never a security boundary**. Any attacker can remove `required` in DevTools, bypass JS completely, or send crafted HTTP payloads straight to your API using `curl`.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحقّق دائمًا من كل المدخلات على الخادم",
            en: "Always validate and sanitize every input on the server",
          },
          body: {
            ar: "اعتبر بيانات كل نموذج قادمةً من مصدر غير موثوق حتى لو مرّت بـ `checkValidity()`. أعد التحقق من الأنواع، والأطوال، والصيغ، والصلاحيات، ومفاتيح عدم التكرار (Idempotency Keys) للعمليات الحساسة على الخادم.",
            en: "Treat every submitted payload as untrusted even after `checkValidity()` passes. Enforce types, lengths, formats, authorization, and idempotency keys on the server.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان تصفير `setCustomValidity('')` بعد إصلاح الخطأ",
          en: "Forgetting to clear `setCustomValidity('')` once fixed",
        },
        body: {
          ar: "إذا ضبطت رسالة خطأ مخصّصة على حقل ثم أصلح المستخدم القيمة دون استدعاء `input.setCustomValidity('')`، سيبقى العلم `validity.customError === true` ويُرفض النموذج بلا سبب ظاهر.",
          en: "Once a custom error is set, the control stays invalid (`validity.customError === true`) even after valid input until you explicitly call `input.setCustomValidity('')`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `Object.fromEntries(formData)` مع مربعات اختيار متعددة",
          en: "Using `Object.fromEntries(formData)` with multi-value checkboxes",
        },
        body: {
          ar: "`Object.fromEntries` تحتفظ بآخر قيمة فقط عند تكرار المفتاح `name`. استخدم `formData.getAll(name)` دائمًا لجمع كل القيم المحدّدة.",
          en: "`Object.fromEntries` drops earlier entries sharing the same `name`. Always call `formData.getAll(name)` for multi-value fields.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مطابقة كلمة المرور مع تصفير `setCustomValidity`",
          en: "Exercise 1: Password confirmation with `setCustomValidity` reset",
        },
        prompt: {
          ar: "اكتب دالة `validateConfirmPassword(passwordInput, confirmInput)` تتحقق من تطابق القيمتين وتضبط رسالة خطأ مخصّصة عند الاختلاف وتصفّرها فور التطابق.",
          en: 'Write `validateConfirmPassword(passwordInput, confirmInput)` that sets a custom error message on mismatch and clears it with `""` when equal.',
        },
        hint: {
          ar: "استخدم `confirmInput.setCustomValidity(mismatch ? 'كلمتا المرور غير متطابقتين.' : '')`.",
          en: "Call `confirmInput.setCustomValidity(mismatch ? 'Passwords do not match.' : '')`.",
        },
        solution: {
          language: "JavaScript",
          code: `function validateConfirmPassword(passwordInput, confirmInput) {
  const mismatch = confirmInput.value !== passwordInput.value;
  confirmInput.setCustomValidity(
    mismatch ? "كلمتا المرور غير متطابقتين." : ""
  );
  return confirmInput.validity.valid;
}`,
          explanation: {
            ar: "تمرير السلسلة الفارغة عند التطابق يعيد `customError` إلى `false` فيسمح للنموذج بالمرور.",
            en: 'Passing `""` when values match clears `customError` so the form can submit cleanly.',
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قارئ آمن لمنع الإرسال المزدوج",
          en: "Exercise 2: Double-submit guard wrapper",
        },
        prompt: {
          ar: 'اكتب دالة `withSubmitLock(button, asyncTask)` تعطل الزر وتضبط `aria-busy="true"` أثناء تنفيذ `asyncTask`، ثم تعيد الحالة دائمًا حتى عند رمي خطأ.',
          en: 'Write `withSubmitLock(button, asyncTask)` that disables `button` and sets `aria-busy="true"` while `asyncTask` runs, restoring both even if it throws.',
        },
        hint: {
          ar: "استخدم `try { await asyncTask(); } finally { ... }`.",
          en: "Wrap `await asyncTask()` in `try { ... } finally { ... }`.",
        },
        solution: {
          language: "JavaScript",
          code: `async function withSubmitLock(button, asyncTask) {
  if (button.disabled) return;
  button.disabled = true;
  button.setAttribute("aria-busy", "true");
  try {
    await asyncTask();
  } finally {
    button.disabled = false;
    button.removeAttribute("aria-busy");
  }
}`,
          explanation: {
            ar: "كتلة `finally` تضمن عدم بقاء الزر معطّلًا أبدًا إذا فشل الطلب أو أُلغي.",
            en: "The `finally` block guarantees the button never gets stuck disabled after a failed or aborted request.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`new FormData(form, e.submitter)` يجمع الحقول المفعّلة ذات `name`؛ استخدم `getAll()` للحقول المتعددة لأن `Object.fromEntries` يبقي آخر قيمة فقط.",
      "سمة `novalidate` تخفي فقاعات المتصفح فقط مع إبقاء `validity` و`checkValidity()` و`setCustomValidity()` فعّالة بالكامل.",
      'اربط كل حقل برسالة خطأ متاحة عبر `aria-describedby` و`aria-invalid` و`aria-live="polite"`، وانقل التركيز لأول حقل غير صالح.',
      "امنع الإرسال المزدوج بحالة `disabled` + `aria-busy` داخل `try/finally`، وتذكّر أن التحقق على الخادم إلزامي دائمًا.",
    ],
    takeawaysEn: [
      "`new FormData(form, e.submitter)` collects enabled named controls; use `getAll()` for multi-value fields since `Object.fromEntries` keeps only the last entry.",
      "`novalidate` suppresses only native popups while preserving all `validity` flags, `checkValidity()`, and `setCustomValidity()`.",
      'Wire accessible errors with `aria-describedby`, `aria-invalid`, and `aria-live="polite"`, and focus the first invalid field on failed submit.',
      "Prevent double-submits via `disabled` + `aria-busy` inside `try/finally`, and always re-validate on the server.",
    ],
    glossary: [
      {
        term: "FormData",
        definition: {
          ar: "واجهة Web API تمثّل أزواج مفتاح/قيمة من حقول النموذج المفعّلة التي تملك سمة `name`.",
          en: "A Web API representing key/value pairs of enabled, named form controls (including `File` values).",
        },
      },
      {
        term: "ValidityState",
        definition: {
          ar: "الكائن المتاح عبر `element.validity` والذي يضم أعلامًا منطقية تفسّر سبب صلاحية أو عدم صلاحية الحقل.",
          en: "The object exposed at `element.validity` holding boolean flags describing why a control passed or failed constraints.",
        },
      },
      {
        term: "aria-live",
        definition: {
          ar: "سمة وصولية تُبلّغ قارئات الشاشة بضرورة قراءة التحديثات النصية الجديدة داخل العنصر تلقائيًا.",
          en: "An ARIA attribute instructing screen readers to announce dynamic text updates inside the element automatically.",
        },
      },
    ],
    playgroundMode: "html",
    code: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8" />
<style>
  :root {
    --bg: #0f172a;
    --card: #1e293b;
    --border: #334155;
    --text: #f1f5f9;
    --err: #f87171;
    --ok: #34d399;
    --accent: #38bdf8;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 16px;
    font-family: system-ui, -apple-system, sans-serif;
    background: var(--bg);
    color: var(--text);
  }
  form {
    max-inline-size: 480px;
    margin-inline: auto;
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    display: grid;
    gap: 12px;
  }
  .field { display: grid; gap: 4px; }
  input {
    padding: 8px 12px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--bg);
    color: var(--text);
  }
  input[aria-invalid="true"] { border-color: var(--err); }
  .error { color: var(--err); font-size: 0.82rem; min-block-size: 1.1em; }
  .checks { display: flex; gap: 12px; flex-wrap: wrap; font-size: 0.9rem; }
  button {
    padding: 10px 14px;
    border-radius: 8px;
    border: none;
    background: var(--accent);
    color: #0f172a;
    font-weight: 700;
    cursor: pointer;
  }
  button:disabled { opacity: 0.6; cursor: wait; }
  pre {
    margin: 0;
    padding: 10px;
    border-radius: 8px;
    background: #020617;
    color: var(--ok);
    font-size: 0.8rem;
    direction: ltr;
    text-align: start;
    overflow: auto;
  }
</style>
</head>
<body>
  <form id="signupForm" novalidate>
    <h3 style="margin: 0;">نموذج تسجيل متاح (novalidate + FormData)</h3>
    <div class="field">
      <label for="email">البريد الإلكتروني</label>
      <input id="email" name="email" type="email" required aria-describedby="emailErr" />
      <span id="emailErr" class="error" aria-live="polite"></span>
    </div>
    <div class="field">
      <label for="pw">كلمة المرور (6 أحرف على الأقل)</label>
      <input id="pw" name="password" type="password" required minlength="6" aria-describedby="pwErr" />
      <span id="pwErr" class="error" aria-live="polite"></span>
    </div>
    <div class="field">
      <label for="pw2">تأكيد كلمة المرور</label>
      <input id="pw2" name="confirm" type="password" required aria-describedby="pw2Err" />
      <span id="pw2Err" class="error" aria-live="polite"></span>
    </div>
    <div class="checks">
      <label><input type="checkbox" name="topic" value="dom" checked /> DOM</label>
      <label><input type="checkbox" name="topic" value="events" /> Events</label>
      <label><input type="checkbox" name="topic" value="a11y" checked /> A11y</label>
    </div>
    <button id="submitBtn" type="submit">إنشاء الحساب</button>
    <pre id="out" aria-live="polite"></pre>
  </form>

  <script>
    const form = document.querySelector("#signupForm");
    const email = document.querySelector("#email");
    const pw = document.querySelector("#pw");
    const pw2 = document.querySelector("#pw2");
    const submitBtn = document.querySelector("#submitBtn");
    const out = document.querySelector("#out");

    function messageFor(input) {
      const v = input.validity;
      if (v.valueMissing) return "هذا الحقل مطلوب.";
      if (v.typeMismatch) return "أدخل بريدًا إلكترونيًا صالحًا.";
      if (v.tooShort) return "الحد الأدنى " + input.minLength + " أحرف.";
      if (v.customError) return input.validationMessage;
      return "";
    }

    function syncField(input) {
      if (input === pw || input === pw2) {
        const mismatch = pw2.value && pw2.value !== pw.value;
        pw2.setCustomValidity(mismatch ? "كلمتا المرور غير متطابقتين." : "");
      }
      const errEl = document.getElementById(input.getAttribute("aria-describedby"));
      const msg = messageFor(input);
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (errEl) errEl.textContent = msg;
      return !msg;
    }

    form.addEventListener("input", (e) => {
      if (e.target.matches("input[aria-describedby]")) {
        syncField(e.target);
        if (e.target === pw) syncField(pw2);
      }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (submitBtn.disabled) return;

      const fields = [email, pw, pw2];
      let firstInvalid = null;
      for (const f of fields) {
        if (!syncField(f) && !firstInvalid) firstInvalid = f;
      }
      if (firstInvalid) {
        firstInvalid.focus();
        out.textContent = "يرجى تصحيح الأخطاء أعلاه.";
        return;
      }

      // قفل إرسال مزدوج (تجربة عميل فقط — أعد التحقق على الخادم دائمًا!)
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
      submitBtn.textContent = "جارٍ الإرسال…";
      try {
        await new Promise((r) => setTimeout(r, 700));
        const data = new FormData(form, e.submitter);
        const payload = {
          email: data.get("email"),
          topics: data.getAll("topic"),
        };
        out.textContent = JSON.stringify(payload, null, 2);
      } finally {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
        submitBtn.textContent = "إنشاء الحساب";
      }
    });
  </script>
</body>
</html>`,
    quiz: [
      {
        questionAr:
          'لديك 3 مربعات اختيار تشترك في `name="topic"`. أي طريقة تحفظ جميع القيم المحدّدة دون فقدان أي منها؟',
        questionEn:
          'You have 3 checkboxes sharing `name="topic"`. Which method preserves all checked values?',
        optionsAr: [
          "Object.fromEntries(formData).topic",
          "formData.get('topic')",
          "JSON.stringify(formData)",
          "formData.getAll('topic')",
        ],
        optionsEn: [
          "Object.fromEntries(formData).topic",
          "formData.get('topic')",
          "JSON.stringify(formData)",
          "formData.getAll('topic')",
        ],
        answer: 3,
        explanationAr:
          "`get()` و`Object.fromEntries()` تعيدان قيمة واحدة فقط عند تكرار المفتاح، بينما `getAll()` تعيد مصفوفة بكل القيم.",
        explanationEn:
          "`get()` and `Object.fromEntries()` return only a single value for duplicate keys; `getAll()` returns an array of every value.",
      },
      {
        questionAr:
          "بعد ضبط خطأ مخصّص بـ `input.setCustomValidity('خطأ')`، كيف تصفّر الخطأ عندما يصبح الإدخال صحيحًا؟",
        questionEn:
          "After setting `input.setCustomValidity('Error')`, how do you clear it once the input becomes valid?",
        optionsAr: [
          "input.setCustomValidity(null)",
          "input.setCustomValidity('')",
          "input.validity.customError = false",
          "input.checkValidity(true)",
        ],
        optionsEn: [
          "input.setCustomValidity(null)",
          "input.setCustomValidity('')",
          "input.validity.customError = false",
          "input.checkValidity(true)",
        ],
        answer: 1,
        explanationAr:
          "يجب تمرير سلسلة فارغة `''` إلى `setCustomValidity()`؛ تمرير `null` يتحوّل نصيًا إلى `'null'` ويبقى الحقل غير صالح!",
        explanationEn:
          "Pass an empty string `''` to `setCustomValidity()`; passing `null` coerces to `'null'` and keeps the control invalid!",
      },
      {
        questionAr: "ما تأثير وضع سمة `novalidate` على عنصر `<form>`؟",
        questionEn: "What does adding `novalidate` to a `<form>` do?",
        optionsAr: [
          "تحذف كل أعلام `validity` وتعطّل `checkValidity()`",
          "تُعطّل التحقق على الخادم أيضًا",
          "تمنع فقاعة الخطأ الافتراضية للمتصفح فقط مع إبقاء Constraint Validation API فعّالة",
          "تحذف الحقول المطلوبة `required` من `FormData`",
        ],
        optionsEn: [
          "Removes all `validity` flags and disables `checkValidity()`",
          "Disables server-side validation as well",
          "Suppresses only the native browser popup while keeping the Constraint Validation API active",
          "Excludes `required` inputs from `FormData`",
        ],
        answer: 2,
        explanationAr:
          "`novalidate` تتيح لك عرض أخطاء مخصّصة متاحة (`aria-live` / `aria-invalid`) مع الاستمرار في الاستفادة من `validity` و`checkValidity()`.",
        explanationEn:
          "`novalidate` lets you render custom accessible errors (`aria-live` / `aria-invalid`) while still leveraging `validity` and `checkValidity()`.",
      },
      {
        questionAr:
          "لماذا لا يغني التحقق في المتصفح (Client-side Validation) عن التحقق على الخادم؟",
        questionEn:
          "Why does client-side validation never replace server-side validation?",
        optionsAr: [
          "لأنه يمكن لأي مستخدم تجاوز المتصفح أو تعديل DOM أو إرسال طلب HTTP مباشرة إلى الخادم",
          "لأن `FormData` لا تعمل مع طلبات HTTPS",
          'لأن `checkValidity()` لا تدعم `type="email"`',
          "لأن `aria-invalid` تمنع وصول البيانات إلى الخادم",
        ],
        optionsEn: [
          "Because anyone can bypass the browser, edit the DOM, or send raw HTTP requests straight to the server",
          "Because `FormData` does not work over HTTPS",
          'Because `checkValidity()` ignores `type="email"`',
          "Because `aria-invalid` blocks requests from reaching the server",
        ],
        answer: 0,
        explanationAr:
          "التحقق في الواجهة لتحسين تجربة المستخدم (UX) فقط؛ أما الأمن وصحة البيانات فيجب فرضهما على الخادم دائمًا.",
        explanationEn:
          "Client validation is strictly for UX; security and data integrity must always be enforced on the server.",
      },
    ],
  },
];
