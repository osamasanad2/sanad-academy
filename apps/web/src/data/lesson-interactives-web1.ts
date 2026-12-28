import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Interactive visuals for the web foundations courses:
 * HTML (DOM), CSS (box model, flex/grid), JavaScript (event loop,
 * promises) and TypeScript (types, narrowing).
 */

export const domTree: LessonInteractive = {
  title: {
    ar: "استكشف شجرة المستند تفاعليًا (DOM Tree Explorer)",
    en: "Explore the DOM tree interactively",
  },
  intro: {
    ar: "المتصفح لا يرى صفحتك نصًا، بل شجرة عناصر حية اسمها نموذج كائن المستند (DOM). انقر أي عقدة (Node) لترى دورها، ثم شغّل الرحلة من تحليل HTML حتى تحديث الشاشة.",
    en: "The browser does not see your page as text, but as a live tree of elements called the DOM. Click any node to see its role, then play the journey from parsing HTML to updating the screen.",
  },
  layout: "tree",
  nodes: [
    {
      id: "document",
      label: { ar: "المستند (Document)", en: "Document" },
      role: { ar: "جذر الشجرة كلها", en: "Root of the whole tree" },
      detail: {
        ar: "كائن المستند (document) هو نقطة الدخول: منه تصل إلى كل عنصر عبر دوال مثل querySelector، وهو ما يمثّل الصفحة كاملة في ذاكرة المتصفح.",
        en: "The document object is the entry point: from it you reach every element via methods like querySelector, and it represents the whole page in browser memory.",
      },
      examples: ["document", "document.title"],
      hue: 265,
    },
    {
      id: "html",
      label: {
        ar: "└─ العنصر الجذري <html> (Root Element)",
        en: "└─ <html> Root Element",
      },
      role: { ar: "يحتوي الصفحة كلها", en: "Contains the whole page" },
      detail: {
        ar: "العنصر الجذري (Root Element) هو الابن الوحيد للمستند، وكل ما تراه أو لا تراه في الصفحة يعيش داخله.",
        en: "The root element is the document's only child; everything visible or invisible on the page lives inside it.",
      },
      examples: ['<html lang="ar">', "document.documentElement"],
      hue: 235,
    },
    {
      id: "head",
      label: { ar: "├─ الرأس <head> (Head)", en: "├─ <head>" },
      role: { ar: "بيانات وصفية لا تُعرض", en: "Metadata, not displayed" },
      detail: {
        ar: "يحمل البيانات الوصفية (Metadata): العنوان والترميز وروابط CSS. لا يظهر للمستخدم، لكنه يوجّه المتصفح ومحركات البحث.",
        en: "Holds metadata: title, encoding, and CSS links. It is not shown to the user, but it guides the browser and search engines.",
      },
      examples: ["<title>", "<meta charset>", "<link>"],
      hue: 205,
    },
    {
      id: "body",
      label: { ar: "└─ الجسم <body> (Body)", en: "└─ <body>" },
      role: { ar: "كل ما يظهر للمستخدم", en: "Everything the user sees" },
      detail: {
        ar: "كل المحتوى المرئي يعيش هنا. عندما تعدّل JavaScript عنصرًا داخل الجسم، يعيد المتصفح رسم الجزء المتغير فقط.",
        en: "All visible content lives here. When JavaScript changes an element inside the body, the browser repaints only the changed part.",
      },
      examples: ["document.body", "<main>", "<footer>"],
      hue: 175,
    },
    {
      id: "heading",
      label: { ar: "├─ عنوان <h1> (Heading)", en: "├─ <h1> Heading" },
      role: { ar: "عقدة عنصر تحمل نصًا", en: "Element node holding text" },
      detail: {
        ar: "كل وسم يصبح عقدة عنصر (Element Node)، والنص داخله عقدة نصية (Text Node) مستقلة. لهذا تستطيع تغيير النص دون لمس الوسم نفسه.",
        en: "Every tag becomes an element node, and the text inside it is a separate text node. That is why you can change the text without touching the tag.",
      },
      examples: ["element.textContent", "element.children"],
      hue: 145,
    },
    {
      id: "button",
      label: { ar: "└─ زر <button> (Button)", en: "└─ <button>" },
      role: { ar: "عقدة تستقبل الأحداث", en: "A node that receives events" },
      detail: {
        ar: "العناصر التفاعلية تستمع للأحداث (Events) مثل النقر. تربط JavaScript دالة بالزر، فيستجيب كلما نقره المستخدم دون إعادة تحميل الصفحة.",
        en: "Interactive elements listen for events such as clicks. JavaScript binds a function to the button, so it responds to every click without reloading the page.",
      },
      examples: ["addEventListener('click')", "button.disabled"],
      hue: 110,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تحليل النص (Parsing)", en: "1 · Parsing the text" },
      body: {
        ar: "يقرأ المتصفح ملف HTML سطرًا سطرًا ويحوّل كل وسم إلى عقدة في الشجرة.",
        en: "The browser reads the HTML file and turns every tag into a node in the tree.",
      },
      nodeIndex: 0,
      payload: "<html>…",
    },
    {
      title: {
        ar: "2 · بناء الشجرة (Tree Construction)",
        en: "2 · Building the tree",
      },
      body: {
        ar: "تتفرع العقد أبًا وأبناءً: الجسم ابن للعنصر الجذري، والعنوان والزر ابنان للجسم.",
        en: "Nodes branch as parents and children: body is a child of html, and the heading and button are children of body.",
      },
      nodeIndex: 3,
      payload: "DOM ✓",
    },
    {
      title: { ar: "3 · البحث عن عنصر (Query)", en: "3 · Querying an element" },
      body: {
        ar: "تبحث JavaScript في الشجرة بـquerySelector فتجد الزر وتحتفظ بمرجع له.",
        en: "JavaScript searches the tree with querySelector, finds the button, and keeps a reference to it.",
      },
      nodeIndex: 5,
      payload: "querySelector",
    },
    {
      title: { ar: "4 · تعديل حي (Mutation)", en: "4 · Live mutation" },
      body: {
        ar: "عند النقر يتغير نص العنوان عبر textContent، فتتحدث العقدة النصية داخل الشجرة فورًا.",
        en: "On click, the heading text changes via textContent, updating the text node inside the tree instantly.",
      },
      nodeIndex: 4,
      payload: "textContent =",
    },
    {
      title: { ar: "5 · إعادة الرسم (Repaint)", en: "5 · Repaint" },
      body: {
        ar: "يلاحظ المتصفح التغيير ويعيد رسم الجزء المتأثر فقط، فيرى المستخدم النتيجة دون تحميل جديد.",
        en: "The browser notices the change and repaints only the affected part, so the user sees the result with no reload.",
      },
      nodeIndex: 3,
      payload: "repaint ✓",
    },
  ],
};

export const boxModel: LessonInteractive = {
  title: {
    ar: "نموذج الصندوق طبقةً طبقة (Box Model Explorer)",
    en: "The box model, layer by layer",
  },
  intro: {
    ar: "كل عنصر في CSS صندوق من أربع طبقات متداخلة. انقر أي طبقة، ثم شغّل الرحلة لحساب العرض الحقيقي لعنصر خطوة بخطوة.",
    en: "Every CSS element is a box of four nested layers. Click any layer, then play the journey to compute an element's real width step by step.",
  },
  layout: "stack",
  nodes: [
    {
      id: "margin",
      label: { ar: "الهامش الخارجي (Margin)", en: "Margin" },
      role: {
        ar: "مسافة شفافة حول الصندوق",
        en: "Transparent space around the box",
      },
      detail: {
        ar: "يدفع العناصر المجاورة بعيدًا ولا يحمل لون خلفية. الهوامش العمودية المتجاورة قد تنهار (Margin Collapsing) فتُحسب الأكبر فقط.",
        en: "Pushes neighbouring elements away and carries no background colour. Adjacent vertical margins can collapse, so only the larger one counts.",
      },
      examples: ["margin: 16px", "margin-inline: auto"],
      hue: 265,
    },
    {
      id: "border",
      label: { ar: "الحد (Border)", en: "Border" },
      role: {
        ar: "إطار مرئي حول الحشوة",
        en: "Visible frame around the padding",
      },
      detail: {
        ar: "خط يحيط بالحشوة والمحتوى، له سماكة ونمط ولون. سماكته تُضاف إلى حجم العنصر ما لم تغيّر طريقة الحساب.",
        en: "A line around padding and content with thickness, style, and colour. Its thickness adds to the element's size unless you change the sizing mode.",
      },
      examples: ["border: 2px solid", "border-radius: 12px"],
      hue: 230,
    },
    {
      id: "padding",
      label: { ar: "الحشوة الداخلية (Padding)", en: "Padding" },
      role: {
        ar: "مسافة بين المحتوى والحد",
        en: "Space between content and border",
      },
      detail: {
        ar: "مسافة داخلية تتنفس فيها المحتويات، وتحمل لون خلفية العنصر نفسه. زيادتها تكبّر الصندوق ولا تدفع الجيران.",
        en: "Inner breathing room that carries the element's own background. Increasing it grows the box without pushing neighbours.",
      },
      examples: ["padding: 12px 20px", "padding-block: 1rem"],
      hue: 195,
    },
    {
      id: "content",
      label: { ar: "المحتوى (Content)", en: "Content" },
      role: { ar: "النص أو الصورة نفسها", en: "The text or image itself" },
      detail: {
        ar: "قلب الصندوق حيث يعيش النص والصور. خاصيتا width وheight تحددان هذا القلب افتراضيًا، لا الصندوق كله.",
        en: "The heart of the box where text and images live. By default, width and height size this heart, not the whole box.",
      },
      examples: ["width: 200px", "height: auto"],
      hue: 160,
    },
    {
      id: "box-sizing",
      label: { ar: "طريقة الحساب (box-sizing)", en: "box-sizing" },
      role: {
        ar: "من يتحمل الحشوة والحد؟",
        en: "Who absorbs padding and border?",
      },
      detail: {
        ar: "مع border-box يشمل العرض المعلن الحشوة والحد، فيبقى التخطيط متوقعًا. لهذا تبدأ أغلب المشاريع بقاعدة box-sizing: border-box لكل العناصر.",
        en: "With border-box, the declared width includes padding and border, keeping layout predictable. That is why most projects start with box-sizing: border-box on everything.",
      },
      examples: ["box-sizing: border-box", "* { box-sizing: border-box }"],
      hue: 120,
    },
  ],
  steps: [
    {
      title: { ar: "1 · نبدأ بالمحتوى", en: "1 · Start with the content" },
      body: {
        ar: "بطاقة عرض محتواها 200px. هذا هو القلب فقط، وليس ما ستشغله على الشاشة.",
        en: "A card whose content is 200px wide. That is only the heart, not what it occupies on screen.",
      },
      nodeIndex: 3,
      payload: "200px",
    },
    {
      title: { ar: "2 · نضيف الحشوة", en: "2 · Add the padding" },
      body: {
        ar: "حشوة 20px من كل جهة تضيف 40px، فيصبح العرض 240px.",
        en: "Padding of 20px on each side adds 40px, making the width 240px.",
      },
      nodeIndex: 2,
      payload: "240px",
    },
    {
      title: { ar: "3 · نضيف الحد", en: "3 · Add the border" },
      body: {
        ar: "حد بسماكة 5px من كل جهة يضيف 10px أخرى: العرض المرئي الآن 250px.",
        en: "A 5px border on each side adds 10px more: the visible width is now 250px.",
      },
      nodeIndex: 1,
      payload: "250px",
    },
    {
      title: { ar: "4 · الهامش يحجز مسافة", en: "4 · Margin reserves space" },
      body: {
        ar: "هامش 16px من كل جهة لا يكبّر الصندوق، لكنه يحجز 32px حوله فلا يقترب جار.",
        en: "A 16px margin on each side does not grow the box, but reserves 32px around it so no neighbour gets close.",
      },
      nodeIndex: 0,
      payload: "250 + 32",
    },
    {
      title: { ar: "5 · الحل: border-box", en: "5 · The fix: border-box" },
      body: {
        ar: "مع box-sizing: border-box يصبح العرض المعلن 200px شاملًا الحشوة والحد، وينكمش المحتوى تلقائيًا. حساب واحد متوقع دائمًا.",
        en: "With box-sizing: border-box, the declared 200px includes padding and border, and the content shrinks automatically. One predictable number, always.",
      },
      nodeIndex: 4,
      payload: "200px ✓",
    },
  ],
};

export const flexGrid: LessonInteractive = {
  title: {
    ar: "التخطيط المرن والشبكي (Flexbox & Grid Explorer)",
    en: "Flexbox and Grid explorer",
  },
  intro: {
    ar: "أداتان تكملان بعضهما: التخطيط المرن (Flexbox) لصف أو عمود واحد، والشبكة (Grid) لصفوف وأعمدة معًا. انقر أي مفهوم، ثم شغّل رحلة بناء صفحة بهما.",
    en: "Two tools that complete each other: Flexbox for one row or column, Grid for rows and columns together. Click any concept, then play the journey of building a page with both.",
  },
  layout: "flow",
  nodes: [
    {
      id: "flex-container",
      label: { ar: "حاوية مرنة (Flex Container)", en: "Flex Container" },
      role: { ar: "display: flex على الأب", en: "display: flex on the parent" },
      detail: {
        ar: "بتفعيل flex على الحاوية تصطف الأبناء في صف واحد افتراضيًا، وتتحكم الحاوية في توزيعهم ومحاذاتهم بدل أن يتحكم كل ابن بنفسه.",
        en: "Enabling flex on the container lines children up in a row by default, and the container controls their distribution and alignment instead of each child fending for itself.",
      },
      examples: ["display: flex", "gap: 1rem"],
      hue: 265,
    },
    {
      id: "main-axis",
      label: { ar: "المحور الرئيسي (Main Axis)", en: "Main Axis" },
      role: { ar: "اتجاه الاصطفاف", en: "Direction of the line-up" },
      detail: {
        ar: "خاصية justify-content توزّع الأبناء على المحور الرئيسي: في البداية أو المنتصف أو متباعدين بالتساوي. وflex-direction يقلب المحور عموديًا عند الحاجة.",
        en: "justify-content distributes children along the main axis: start, centre, or evenly spaced. flex-direction flips the axis vertical when needed.",
      },
      examples: ["justify-content: space-between", "flex-direction: column"],
      hue: 230,
    },
    {
      id: "cross-axis",
      label: { ar: "المحور المتقاطع (Cross Axis)", en: "Cross Axis" },
      role: {
        ar: "المحاذاة العمودية على الصف",
        en: "Alignment across the row",
      },
      detail: {
        ar: "خاصية align-items تحاذي الأبناء عبر المحور المتقاطع، وبها يتحقق التوسيط العمودي الذي كان كابوسًا قبل Flexbox بسطر واحد: align-items: center.",
        en: "align-items aligns children across the cross axis; it delivers the vertical centring that was a nightmare before Flexbox, in one line: align-items: center.",
      },
      examples: ["align-items: center", "align-self: stretch"],
      hue: 200,
    },
    {
      id: "grid-container",
      label: { ar: "حاوية شبكية (Grid Container)", en: "Grid Container" },
      role: { ar: "صفوف وأعمدة معًا", en: "Rows and columns together" },
      detail: {
        ar: "تعرّف الشبكة أعمدة وصفوفًا صريحة، ثم يقع كل ابن في خليته. مثالية لهيكل الصفحة والمعارض والبطاقات المتساوية.",
        en: "Grid defines explicit columns and rows, then each child lands in its cell. Ideal for page structure, galleries, and equal cards.",
      },
      examples: ["display: grid", "grid-template-columns: 1fr 2fr"],
      hue: 170,
    },
    {
      id: "fr-unit",
      label: { ar: "وحدة الكسر (fr Unit)", en: "fr Unit" },
      role: { ar: "حصص من المساحة الحرة", en: "Shares of the free space" },
      detail: {
        ar: "وحدة fr توزّع المساحة المتبقية بنسب: عمود 2fr يأخذ ضعف عمود 1fr مهما تغيّر عرض الشاشة، دون حسابات نسب مئوية هشة.",
        en: "The fr unit shares leftover space by ratio: a 2fr column takes twice a 1fr column whatever the screen width, with no fragile percentage maths.",
      },
      examples: ["1fr 1fr 1fr", "repeat(auto-fit, minmax(220px, 1fr))"],
      hue: 140,
    },
    {
      id: "placement",
      label: { ar: "الموضع والامتداد (Placement)", en: "Placement & Span" },
      role: { ar: "عنصر يمتد عبر خلايا", en: "An item spanning cells" },
      detail: {
        ar: "يستطيع عنصر أن يمتد عبر عمودين أو صفين بـgrid-column: span 2، فتصنع تخطيطات تحريرية غنية دون أي تموضع مطلق.",
        en: "An item can span two columns or rows with grid-column: span 2, creating rich editorial layouts with no absolute positioning.",
      },
      examples: ["grid-column: span 2", "grid-area: header"],
      hue: 105,
    },
  ],
  steps: [
    {
      title: { ar: "1 · ترويسة بصف مرن", en: "1 · A header as a flex row" },
      body: {
        ar: "شعار يمينًا وروابط يسارًا: حاوية flex واحدة توزّعهما بـspace-between.",
        en: "Logo on one side, links on the other: one flex container spreads them with space-between.",
      },
      nodeIndex: 1,
      payload: "space-between",
    },
    {
      title: {
        ar: "2 · توسيط عمودي بسطر",
        en: "2 · Vertical centring in one line",
      },
      body: {
        ar: "align-items: center يجعل الشعار والروابط على خط بصري واحد مهما اختلفت ارتفاعاتها.",
        en: "align-items: center puts the logo and links on one visual line whatever their heights.",
      },
      nodeIndex: 2,
      payload: "align-items: center",
    },
    {
      title: {
        ar: "3 · معرض بشبكة متجاوبة",
        en: "3 · A responsive gallery grid",
      },
      body: {
        ar: "بطاقات المشاريع في شبكة تعيد ترتيب أعمدتها تلقائيًا حسب عرض الشاشة.",
        en: "Project cards in a grid that reflows its columns automatically with screen width.",
      },
      nodeIndex: 3,
      payload: "display: grid",
    },
    {
      title: { ar: "4 · حصص عادلة بـfr", en: "4 · Fair shares with fr" },
      body: {
        ar: "كل بطاقة تأخذ حصة 1fr متساوية، فلا بطاقة أضيق من أختها أبدًا.",
        en: "Each card takes an equal 1fr share, so no card is ever narrower than its sister.",
      },
      nodeIndex: 4,
      payload: "1fr × 3",
    },
    {
      title: { ar: "5 · بطاقة مميزة تمتد", en: "5 · A featured card spans" },
      body: {
        ar: "أحدث مشروع يمتد عبر عمودين ليبرز، وبقية البطاقات تملأ الفراغات حوله.",
        en: "The newest project spans two columns to stand out, and the rest fill the gaps around it.",
      },
      nodeIndex: 5,
      payload: "span 2 ✓",
    },
  ],
};

export const eventLoop: LessonInteractive = {
  title: {
    ar: "حلقة الأحداث حية (Event Loop Simulation)",
    en: "The event loop, live",
  },
  intro: {
    ar: "JavaScript تعمل بخيط واحد (Single Thread)، ومع ذلك لا تتجمد. شغّل الرحلة لتتنبأ بترتيب الطباعة الشهير وتفهم لماذا يسبق الوعد المؤقّت دائمًا.",
    en: "JavaScript runs on a single thread, yet never freezes. Play the journey to predict the famous print order and see why a promise always beats a timer.",
  },
  layout: "flow",
  nodes: [
    {
      id: "call-stack",
      label: { ar: "مكدس الاستدعاءات (Call Stack)", en: "Call Stack" },
      role: { ar: "حيث يُنفَّذ الكود الآن", en: "Where code runs right now" },
      detail: {
        ar: "كل دالة تُستدعى تُدفع فوق المكدس، وعند انتهائها تُسحب. ما دام المكدس مشغولًا، لا شيء آخر يُنفَّذ — لهذا تجمّد الحلقات الطويلة الصفحة.",
        en: "Each called function is pushed onto the stack and popped when done. While the stack is busy, nothing else runs — which is why long loops freeze the page.",
      },
      examples: ["console.log('A')", "main() → fn()"],
      hue: 265,
    },
    {
      id: "web-apis",
      label: { ar: "واجهات المتصفح (Web APIs)", en: "Web APIs" },
      role: {
        ar: "المؤقّتات والشبكة خارج الخيط",
        en: "Timers and network off-thread",
      },
      detail: {
        ar: "المؤقّتات وطلبات الشبكة والأحداث يديرها المتصفح خارج خيط JavaScript، فلا تعطل التنفيذ أثناء انتظارها.",
        en: "Timers, network requests, and events are managed by the browser outside the JavaScript thread, so waiting never blocks execution.",
      },
      examples: ["setTimeout", "fetch", "addEventListener"],
      hue: 230,
    },
    {
      id: "microtasks",
      label: {
        ar: "قائمة المهام الدقيقة (Microtask Queue)",
        en: "Microtask Queue",
      },
      role: { ar: "وعود تنتظر دورها الأول", en: "Promises waiting first" },
      detail: {
        ar: "عندما يكتمل وعد (Promise)، تنتظر دالة then هنا. تُفرَّغ هذه القائمة بالكامل فور فراغ المكدس، قبل أي مهمة كبيرة أو رسم.",
        en: "When a promise settles, its then callback waits here. This queue drains completely as soon as the stack empties, before any macrotask or paint.",
      },
      examples: ["Promise.then", "queueMicrotask"],
      hue: 195,
    },
    {
      id: "macrotasks",
      label: {
        ar: "قائمة المهام الكبيرة (Macrotask Queue)",
        en: "Macrotask Queue",
      },
      role: { ar: "مؤقّتات وأحداث بالدور", en: "Timers and events, one by one" },
      detail: {
        ar: "كل مؤقّت منتهٍ أو نقرة مستخدم مهمة كبيرة واحدة. تنفّذ الحلقة مهمة واحدة، ثم تعود لفحص المهام الدقيقة من جديد.",
        en: "Each finished timer or user click is one macrotask. The loop runs a single one, then goes back to check microtasks again.",
      },
      examples: ["setTimeout(fn, 0)", "click event"],
      hue: 160,
    },
    {
      id: "render",
      label: { ar: "الرسم (Render)", en: "Render" },
      role: { ar: "تحديث الشاشة بين المهام", en: "Painting between tasks" },
      detail: {
        ar: "يرسم المتصفح الإطارات عادة 60 مرة في الثانية، لكن فقط عندما يفرغ المكدس والمهام الدقيقة. كود طويل يعني إطارات ضائعة وصفحة متقطعة.",
        en: "The browser usually paints 60 frames per second, but only when the stack and microtasks are clear. Long code means dropped frames and a janky page.",
      },
      examples: ["requestAnimationFrame", "60fps"],
      hue: 120,
    },
  ],
  steps: [
    {
      title: {
        ar: "1 · الكود المتزامن أولًا",
        en: "1 · Synchronous code first",
      },
      body: {
        ar: "يُطبع A فورًا، ويُسلَّم المؤقّت للمتصفح، ويُسجَّل الوعد، ثم يُطبع B. لم ينتظر شيء.",
        en: "A prints immediately, the timer is handed to the browser, the promise is registered, then B prints. Nothing waited.",
      },
      nodeIndex: 0,
      payload: "A … B",
    },
    {
      title: {
        ar: "2 · المؤقّت ينتظر خارجًا",
        en: "2 · The timer waits outside",
      },
      body: {
        ar: "حتى setTimeout بصفر ميلي ثانية لا يقاطع الكود الجاري؛ ينتهي في واجهات المتصفح وينتظر دوره في قائمة المهام الكبيرة.",
        en: "Even setTimeout with zero milliseconds cannot interrupt running code; it finishes in the Web APIs and waits its turn in the macrotask queue.",
      },
      nodeIndex: 1,
      payload: "setTimeout 0",
    },
    {
      title: { ar: "3 · الوعد يسبق الجميع", en: "3 · The promise jumps ahead" },
      body: {
        ar: "فرغ المكدس، فتُفرَّغ المهام الدقيقة أولًا: تُطبع نتيجة الوعد قبل المؤقّت دائمًا.",
        en: "The stack is empty, so microtasks drain first: the promise result prints before the timer, always.",
      },
      nodeIndex: 2,
      payload: "Promise ✓",
    },
    {
      title: { ar: "4 · ثم مهمة كبيرة واحدة", en: "4 · Then one macrotask" },
      body: {
        ar: "الآن فقط يعمل المؤقّت. الترتيب الكامل: A ثم B ثم الوعد ثم المؤقّت.",
        en: "Only now does the timer run. Full order: A, then B, then the promise, then the timer.",
      },
      nodeIndex: 3,
      payload: "A B P T ✓",
    },
    {
      title: { ar: "5 · الشاشة تُرسم", en: "5 · The screen paints" },
      body: {
        ar: "بعد فراغ كل القوائم يرسم المتصفح الإطار التالي. إبقاء المهام قصيرة يعني حركة سلسة.",
        en: "With every queue clear, the browser paints the next frame. Keeping tasks short means smooth motion.",
      },
      nodeIndex: 4,
      payload: "paint ✓",
    },
  ],
};

export const promises: LessonInteractive = {
  title: {
    ar: "حالات الوعد ورحلته (Promise Lifecycle)",
    en: "The promise lifecycle",
  },
  intro: {
    ar: "الوعد (Promise) إيصال بنتيجة مستقبلية: إما تصل أو تفشل، مرة واحدة فقط. انقر أي حالة، ثم تتبّع طلب شبكة من الإرسال حتى عرض البيانات.",
    en: "A promise is a receipt for a future result: it either arrives or fails, exactly once. Click any state, then trace a network request from sending to displaying data.",
  },
  layout: "flow",
  nodes: [
    {
      id: "pending",
      label: { ar: "قيد الانتظار (Pending)", en: "Pending" },
      role: { ar: "النتيجة لم تُحسم بعد", en: "The result is not decided yet" },
      detail: {
        ar: "يولد كل وعد في حالة الانتظار بينما العملية جارية: طلب شبكة يسافر أو ملف يُقرأ. الكود الآخر يكمل دون توقف.",
        en: "Every promise is born pending while the operation runs: a network request travelling or a file being read. Other code continues without stopping.",
      },
      examples: ["fetch(url)", "new Promise(...)"],
      hue: 265,
    },
    {
      id: "fulfilled",
      label: { ar: "تم الوفاء (Fulfilled)", en: "Fulfilled" },
      role: { ar: "نجحت العملية بقيمة", en: "Succeeded with a value" },
      detail: {
        ar: "عند النجاح يستقر الوعد على قيمة نهائية لا تتغير أبدًا، وتستلمها دوال then المسجلة عليه.",
        en: "On success the promise settles on a final value that never changes, delivered to the then callbacks registered on it.",
      },
      examples: ["resolve(data)", ".then(data => …)"],
      hue: 160,
    },
    {
      id: "rejected",
      label: { ar: "تم الرفض (Rejected)", en: "Rejected" },
      role: { ar: "فشلت العملية بسبب", en: "Failed with a reason" },
      detail: {
        ar: "عند الفشل يستقر الوعد على سبب (Reason) غالبًا كائن خطأ. وعد مرفوض بلا معالج يظهر تحذيرًا في وحدة التحكم.",
        en: "On failure the promise settles on a reason, usually an Error object. A rejected promise with no handler shows a console warning.",
      },
      examples: ["reject(new Error())", "NetworkError"],
      hue: 15,
    },
    {
      id: "then-chain",
      label: { ar: "سلسلة then (Chaining)", en: "then Chaining" },
      role: { ar: "كل خطوة وعد جديد", en: "Each step is a new promise" },
      detail: {
        ar: "كل then تُرجع وعدًا جديدًا بقيمة ما أعادته الدالة، فتتسلسل الخطوات خطيًا بدل أهرامات الدوال المتداخلة.",
        en: "Each then returns a new promise carrying whatever the callback returned, so steps chain linearly instead of nesting into callback pyramids.",
      },
      examples: [".then(r => r.json())", ".then(show)"],
      hue: 210,
    },
    {
      id: "catch-finally",
      label: {
        ar: "المعالجة والختام (catch / finally)",
        en: "catch / finally",
      },
      role: {
        ar: "خطأ واحد يلتقطه مكان واحد",
        en: "One place catches any error",
      },
      detail: {
        ar: "أي خطأ في السلسلة يقفز إلى أقرب catch، بينما تعمل finally دائمًا: لإخفاء مؤشر التحميل سواء نجح الطلب أم فشل.",
        en: "Any error in the chain jumps to the nearest catch, while finally always runs — perfect for hiding a loading spinner whether the request succeeded or failed.",
      },
      examples: [".catch(showError)", ".finally(hideSpinner)"],
      hue: 275,
    },
  ],
  steps: [
    {
      title: { ar: "1 · إرسال الطلب", en: "1 · Sending the request" },
      body: {
        ar: "تستدعي fetch فيعود وعد قيد الانتظار فورًا، ويظهر مؤشر التحميل بينما تسافر البيانات.",
        en: "You call fetch and a pending promise returns instantly; a spinner shows while the data travels.",
      },
      nodeIndex: 0,
      payload: "fetch →",
    },
    {
      title: { ar: "2 · وصول الرد", en: "2 · The response arrives" },
      body: {
        ar: "يستقر الوعد على الاستجابة، فتستلمها أول then وتحوّلها إلى JSON في وعد جديد.",
        en: "The promise fulfils with the response; the first then receives it and converts it to JSON in a new promise.",
      },
      nodeIndex: 1,
      payload: "200 OK",
    },
    {
      title: { ar: "3 · عرض البيانات", en: "3 · Displaying the data" },
      body: {
        ar: "تستلم then الثانية البيانات جاهزة فترسمها في الصفحة. كل خطوة انتظرت سابقتها دون تجميد الواجهة.",
        en: "The second then receives ready data and renders it. Each step awaited the previous without freezing the interface.",
      },
      nodeIndex: 3,
      payload: "render ✓",
    },
    {
      title: { ar: "4 · لو انقطعت الشبكة", en: "4 · If the network drops" },
      body: {
        ar: "يُرفض الوعد بسبب واضح، ويقفز التنفيذ متجاوزًا كل then إلى catch مباشرة.",
        en: "The promise rejects with a clear reason, and execution skips every then straight to catch.",
      },
      nodeIndex: 2,
      payload: "rejected",
    },
    {
      title: { ar: "5 · الختام دائمًا", en: "5 · Finally, always" },
      body: {
        ar: "في الحالتين تعمل finally فتخفي مؤشر التحميل. تجربة مكتملة: نجاح أو فشل، لا مؤشر عالق.",
        en: "Either way, finally runs and hides the spinner. A complete experience: success or failure, no stuck spinner.",
      },
      nodeIndex: 4,
      payload: "finally ✓",
    },
  ],
};

export const tsTypes: LessonInteractive = {
  title: {
    ar: "خريطة أنواع TypeScript (Type Map Explorer)",
    en: "The TypeScript type map",
  },
  intro: {
    ar: "الأنواع (Types) عقد يصف شكل بياناتك قبل التشغيل. انقر أي نوع لترى متى تستخدمه، ثم شغّل رحلة خطأ يُمسك في المحرر قبل أن يصل للمستخدم.",
    en: "Types are a contract describing your data's shape before runtime. Click any type to see when to use it, then play the journey of an error caught in the editor before it reaches users.",
  },
  layout: "stack",
  nodes: [
    {
      id: "primitives",
      label: { ar: "الأنواع الأساسية (Primitives)", en: "Primitives" },
      role: { ar: "نص ورقم وقيمة منطقية", en: "string, number, boolean" },
      detail: {
        ar: "لبنات البناء الأولى. غالبًا لا تكتبها بنفسك: يستنتجها المترجم (Inference) من القيمة الأولية، فتكتب let age = 25 ويعرف أنها number.",
        en: "The first building blocks. You rarely write them yourself: the compiler infers them from the initial value, so let age = 25 is known to be a number.",
      },
      examples: ["string", "number", "boolean"],
      hue: 265,
    },
    {
      id: "literal-union",
      label: { ar: "الاتحاد الحرفي (Literal Union)", en: "Literal Union" },
      role: { ar: "قيم مسموحة محددة بالاسم", en: "Named allowed values only" },
      detail: {
        ar: "بدل نص حر يقبل أي خطأ إملائي، حدّد القيم المسموحة: حالة الطلب إما قيد الانتظار أو تم الشحن أو تم التسليم، ولا رابع لها.",
        en: "Instead of free text that accepts any typo, name the allowed values: an order is pending, shipped, or delivered — and nothing else.",
      },
      examples: ["'pending' | 'shipped'", "'ar' | 'en'"],
      hue: 230,
    },
    {
      id: "objects",
      label: {
        ar: "الكائنات والواجهات (Objects & Interfaces)",
        en: "Objects & Interfaces",
      },
      role: { ar: "شكل البيانات المركبة", en: "The shape of compound data" },
      detail: {
        ar: "الواجهة (Interface) تسمّي شكل كائن: خصائصه وأنواعها وما هو اختياري منها. أي كائن ينقصه حقل مطلوب يُرفض قبل التشغيل.",
        en: "An interface names an object's shape: its properties, their types, and which are optional. Any object missing a required field is rejected before runtime.",
      },
      examples: ["interface User { id: number }", "name?: string"],
      hue: 200,
    },
    {
      id: "arrays-tuples",
      label: {
        ar: "المصفوفات والصفوف (Arrays & Tuples)",
        en: "Arrays & Tuples",
      },
      role: {
        ar: "قوائم متجانسة أو ثابتة الشكل",
        en: "Uniform lists or fixed shapes",
      },
      detail: {
        ar: "المصفوفة قائمة من نوع واحد، بينما الصف (Tuple) عدد ثابت بترتيب معلوم: إحداثيات [خط طول، خط عرض] لا تقبل ثالثًا.",
        en: "An array is a list of one type, while a tuple is a fixed count in a known order: coordinates [longitude, latitude] accept no third value.",
      },
      examples: ["number[]", "[number, number]"],
      hue: 170,
    },
    {
      id: "generics",
      label: { ar: "الأنواع العامة (Generics)", en: "Generics" },
      role: { ar: "نوع يُمرَّر كوسيط", en: "A type passed as an argument" },
      detail: {
        ar: "الدالة العامة تعمل مع أي نوع وتحافظ على علاقته بالنتيجة: مصفوفة نصوص تدخل فيخرج نص، لا قيمة مجهولة. هذا سر أمان المكتبات الحديثة.",
        en: "A generic function works with any type while preserving its relation to the result: strings in, a string out — never an unknown. This is the secret behind modern library safety.",
      },
      examples: ["function first<T>(items: T[]): T", "Array<User>"],
      hue: 135,
    },
    {
      id: "unknown-never",
      label: {
        ar: "المجهول والمستحيل (unknown / never)",
        en: "unknown / never",
      },
      role: { ar: "طرفا خريطة الأنواع", en: "The two ends of the type map" },
      detail: {
        ar: "النوع unknown يقبل أي قيمة لكنه يمنع استخدامها قبل التحقق منها، بينما never يعني قيمة مستحيلة الحدوث — مفيد لإثبات أنك غطيت كل الحالات.",
        en: "unknown accepts any value but forbids using it before checking, while never means an impossible value — useful for proving you covered every case.",
      },
      examples: ["unknown", "never"],
      hue: 100,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تعريف العقد", en: "1 · Defining the contract" },
      body: {
        ar: "تعرّف واجهة مستخدم: معرّف رقمي واسم نصي وحالة من قيم محددة.",
        en: "You define a User interface: a numeric id, a string name, and a status from named values.",
      },
      nodeIndex: 2,
      payload: "interface User",
    },
    {
      title: { ar: "2 · خطأ إملائي يُمسك", en: "2 · A typo is caught" },
      body: {
        ar: "تكتب الحالة 'shiped' بدل 'shipped'، فيخطّط المحرر تحتها فورًا: ليست من القيم المسموحة.",
        en: "You type the status 'shiped' instead of 'shipped', and the editor underlines it instantly: not an allowed value.",
      },
      nodeIndex: 1,
      payload: "'shiped' ✗",
    },
    {
      title: { ar: "3 · نوع خاطئ يُرفض", en: "3 · A wrong type is rejected" },
      body: {
        ar: "تمرّر المعرّف نصًا بدل رقم، فيرفض المترجم قبل أن يعمل أي كود.",
        en: "You pass the id as text instead of a number, and the compiler rejects it before any code runs.",
      },
      nodeIndex: 0,
      payload: "string ≠ number",
    },
    {
      title: { ar: "4 · أمان عبر القوائم", en: "4 · Safety through lists" },
      body: {
        ar: "قائمة مستخدمين عامة النوع تحافظ على الشكل في كل عملية تصفية وترتيب وعرض.",
        en: "A generically typed user list preserves the shape through every filter, sort, and render.",
      },
      nodeIndex: 4,
      payload: "User[]",
    },
    {
      title: {
        ar: "5 · الأنواع تختفي عند التشغيل",
        en: "5 · Types vanish at runtime",
      },
      body: {
        ar: "بعد الترجمة يبقى JavaScript نظيفًا بلا أنواع: الأمان كله حدث وقت التطوير، بلا أي كلفة على الأداء.",
        en: "After compilation, clean JavaScript remains with no types: all the safety happened during development, at zero performance cost.",
      },
      nodeIndex: 5,
      payload: "JS ✓",
    },
  ],
};

export const tsNarrowing: LessonInteractive = {
  title: {
    ar: "تضييق الأنواع خطوة بخطوة (Type Narrowing Journey)",
    en: "Type narrowing, step by step",
  },
  intro: {
    ar: "عندما تكون القيمة واحدًا من أنواع عدة (Union)، يضيّق الفحص الاحتمالات حتى يعرف المترجم النوع يقينًا. شغّل الرحلة مع مدخل قد يكون نصًا أو رقمًا.",
    en: "When a value is one of several types (a union), checks narrow the possibilities until the compiler knows the type for certain. Play the journey with an input that may be text or a number.",
  },
  layout: "flow",
  nodes: [
    {
      id: "union-input",
      label: { ar: "مدخل متعدد الأنواع (Union Input)", en: "Union Input" },
      role: {
        ar: "نص أو رقم، لا يقين بعد",
        en: "string or number, not yet certain",
      },
      detail: {
        ar: "وسيط من نوع string | number يقبل الاثنين، لكن المترجم يمنعك من استدعاء دوال النص عليه قبل أن تثبت أنه نص فعلًا.",
        en: "A string | number parameter accepts both, but the compiler stops you calling string methods on it before you prove it really is a string.",
      },
      examples: ["string | number", "id: string | number"],
      hue: 265,
    },
    {
      id: "typeof-guard",
      label: { ar: "حارس النوع (typeof Guard)", en: "typeof Guard" },
      role: {
        ar: "فحص يضيّق الاحتمالات",
        en: "A check that narrows possibilities",
      },
      detail: {
        ar: "داخل فرع typeof value === 'string' يعرف المترجم أن القيمة نص يقينًا، فيسمح بدوال النصوص ويكملها لك في المحرر.",
        en: "Inside a typeof value === 'string' branch, the compiler knows the value is certainly a string, allowing string methods and autocompleting them.",
      },
      examples: ["typeof v === 'string'", "instanceof Date"],
      hue: 225,
    },
    {
      id: "discriminated",
      label: {
        ar: "الاتحاد المميَّز (Discriminated Union)",
        en: "Discriminated Union",
      },
      role: {
        ar: "حقل مشترك يفرّق الحالات",
        en: "A shared field tells cases apart",
      },
      detail: {
        ar: "لكل حالة حقل مميز بقيمة حرفية: نجاح يحمل بيانات، وفشل يحمل رسالة خطأ. فحص الحقل يضيّق الشكل كاملًا دفعة واحدة.",
        en: "Each case carries a literal tag field: success carries data, failure carries an error message. Checking the tag narrows the whole shape at once.",
      },
      examples: ["{ ok: true, data }", "{ ok: false, error }"],
      hue: 190,
    },
    {
      id: "in-operator",
      label: { ar: "فحص الوجود (in Operator)", en: "in Operator" },
      role: {
        ar: "خاصية موجودة؟ إذن هذا الشكل",
        en: "Property present? Then this shape",
      },
      detail: {
        ar: "فحص وجود خاصية بـin يميّز بين كائنات بلا حقل مشترك: إن وُجدت خاصية السباحة فهو سمكة، وإلا فهو طائر.",
        en: "Checking property existence with in distinguishes objects with no shared tag: if a swim property exists it is a fish, otherwise a bird.",
      },
      examples: ["'swim' in animal"],
      hue: 155,
    },
    {
      id: "never-check",
      label: { ar: "فحص الشمول (Exhaustiveness)", en: "Exhaustiveness Check" },
      role: { ar: "حالة جديدة؟ خطأ فوري", en: "New case? Instant error" },
      detail: {
        ar: "في الفرع الافتراضي تسند القيمة إلى never: إن أضفت حالة جديدة للاتحاد ونسيت معالجتها، يصرخ المترجم فورًا بدل أن يصمت البرنامج.",
        en: "In the default branch you assign the value to never: if you add a new union case and forget to handle it, the compiler shouts immediately instead of the program staying silent.",
      },
      examples: ["const _x: never = value"],
      hue: 115,
    },
  ],
  steps: [
    {
      title: {
        ar: "1 · قيمة مجهولة النوع",
        en: "1 · A value of uncertain type",
      },
      body: {
        ar: "يصل معرّف قد يكون نصًا أو رقمًا. محاولة تقصيره كالنص الآن خطأ ترجمة.",
        en: "An id arrives that may be text or a number. Trying to trim it like text right now is a compile error.",
      },
      nodeIndex: 0,
      payload: "string | number",
    },
    {
      title: { ar: "2 · الفحص يضيّق", en: "2 · The check narrows" },
      body: {
        ar: "داخل فرع typeof يعرف المترجم أنه نص، فتعمل دوال النصوص بأمان كامل.",
        en: "Inside the typeof branch the compiler knows it is a string, so string methods work in complete safety.",
      },
      nodeIndex: 1,
      payload: "string ✓",
    },
    {
      title: {
        ar: "3 · الفرع الآخر رقم يقينًا",
        en: "3 · The other branch is certainly a number",
      },
      body: {
        ar: "في فرع else استُبعد النص، فلا يبقى إلا الرقم: عمليات حسابية آمنة دون أي تحويل يدوي.",
        en: "In the else branch, string is excluded and only number remains: safe arithmetic with no manual conversion.",
      },
      nodeIndex: 1,
      payload: "number ✓",
    },
    {
      title: { ar: "4 · حالات مميزة بحقل", en: "4 · Cases tagged by a field" },
      body: {
        ar: "نتيجة عملية إما نجاح ببيانات أو فشل برسالة، وفحص الحقل المميز يفتح الشكل الصحيح فقط.",
        en: "An operation result is either success with data or failure with a message, and checking the tag opens only the right shape.",
      },
      nodeIndex: 2,
      payload: "ok: true | false",
    },
    {
      title: { ar: "5 · لا حالة تُنسى", en: "5 · No case is forgotten" },
      body: {
        ar: "فحص never يضمن أن كل حالة معالجة اليوم وغدًا: أضف حالة جديدة وسيذكّرك المترجم بكل موضع يحتاج تحديثًا.",
        en: "The never check guarantees every case is handled today and tomorrow: add a new case and the compiler reminds you of every place needing an update.",
      },
      nodeIndex: 4,
      payload: "never ✓",
    },
  ],
};
