import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every Day Zero lesson, first lesson included. */
export const dayZeroInteractives: Record<string, LessonInteractive> = {
  "day-zero/how-the-web-works": {
    title: {
      ar: "محاكاة: رحلة الصفحة من طلبك إلى شاشتك (Page Journey)",
      en: "Simulation: the page journey from your request to your screen",
    },
    intro: {
      ar: "انقر كل محطة لترى عملها، ثم شغّل الخطوات لترى الطلب يسافر والملفات تعود والمتصفح يرسم.",
      en: "Click each station to see its job, then play the steps to watch the request travel, files return, and the browser draw.",
    },
    layout: "flow",
    nodes: [
      {
        id: "browser",
        label: { ar: "المتصفح (Browser)", en: "Browser" },
        role: {
          ar: "النادل الذي يطلب ويعرض",
          en: "The waiter that asks and shows",
        },
        detail: {
          ar: "تكتب العنوان فيه، فيحمل طلبك إلى الخادم ويعود بالملفات ويرسمها صفحة أمامك.",
          en: "You type the address in it; it carries your request to the server, returns with files, and draws them as a page.",
        },
        examples: ["Chrome", "Firefox", "Safari"],
        hue: 215,
        icon: "pc",
      },
      {
        id: "dns",
        label: { ar: "DNS دفتر العناوين", en: "DNS address book" },
        role: { ar: "يحوّل الاسم إلى رقم", en: "Turns the name into a number" },
        detail: {
          ar: "اسم الموقع الذي تحفظه يقابله رقم خادم يفهمه الحاسوب؛ DNS يترجم بينهما في أجزاء من الثانية.",
          en: "The site name you remember maps to a server number computers understand; DNS translates between them in fractions of a second.",
        },
        examples: ["example.com", "93.184.215.14"],
        hue: 160,
        icon: "cloud",
      },
      {
        id: "server",
        label: { ar: "الخادم (Server)", en: "Server" },
        role: {
          ar: "المطبخ الذي يرسل الملفات",
          en: "The kitchen sending files",
        },
        detail: {
          ar: "حاسوب دائم العمل يخزّن ملفات الموقع ويرد على طلب HTTP برقم حالة والملفات المطلوبة.",
          en: "An always-on computer storing the site files, replying to the HTTP request with a status code and the requested files.",
        },
        examples: ["200 نجاح", "404 غير موجود"],
        hue: 265,
        icon: "server",
      },
      {
        id: "files",
        label: { ar: "ملفات الصفحة", en: "Page files" },
        role: {
          ar: "بنية ومظهر وتفاعل",
          en: "Structure, appearance, interaction",
        },
        detail: {
          ar: "HTML للبنية، وCSS للمظهر، وJavaScript للتفاعل؛ يطلبها المتصفح واحدًا واحدًا كما يجد إشاراتها.",
          en: "HTML for structure, CSS for appearance, JavaScript for interaction; the browser requests them one by one as it finds their references.",
        },
        examples: ["index.html", "style.css", "app.js"],
        hue: 35,
        icon: "cloud",
      },
      {
        id: "render",
        label: { ar: "التصيير (Rendering)", en: "Rendering" },
        role: { ar: "الرسم على شاشتك", en: "Drawing on your screen" },
        detail: {
          ar: "يجمع المتصفح البنية والمظهر والتفاعل ويرسم صفحة حية تستطيع قراءتها ونقرها.",
          en: "The browser combines structure, appearance, and interaction and draws a living page you can read and click.",
        },
        examples: ["عنوان", "فقرة", "زر"],
        hue: 120,
        icon: "pc",
      },
    ],
    steps: [
      {
        title: { ar: "1 · تكتب العنوان", en: "1 · You type the address" },
        body: {
          ar: "عنوان URL فيه البروتوكول واسم النطاق والمسار.",
          en: "The URL holds the protocol, domain name, and path.",
        },
        nodeIndex: 0,
        payload: "https://example.com/first.html",
      },
      {
        title: { ar: "2 · DNS يترجم الاسم", en: "2 · DNS translates the name" },
        body: {
          ar: "اسم الموقع يصبح رقم الخادم الحقيقي.",
          en: "The site name becomes the server's real number.",
        },
        nodeIndex: 1,
        payload: "example.com → 93.184.215.14",
      },
      {
        title: { ar: "3 · طلب HTTP يسافر", en: "3 · The HTTP request travels" },
        body: {
          ar: "المتصفح يقول للخادم ببساطة: أعطني هذا الملف.",
          en: "The browser simply tells the server: give me this file.",
        },
        nodeIndex: 2,
        payload: "GET /first.html",
      },
      {
        title: { ar: "4 · الملفات تعود", en: "4 · Files return" },
        body: {
          ar: "رقم حالة 200 ومعه ملفات البنية والمظهر والتفاعل.",
          en: "Status 200 with the structure, appearance, and interaction files.",
        },
        nodeIndex: 3,
        payload: "200 + HTML/CSS/JS",
      },
      {
        title: { ar: "5 · الصفحة تُرسم", en: "5 · The page is drawn" },
        body: {
          ar: "ترى عنوانًا وفقرة وزرًا وتستطيع النقر والقراءة.",
          en: "You see a heading, paragraph, and button, ready to read and click.",
        },
        nodeIndex: 4,
        payload: "صفحة حية ✓",
      },
    ],
  },
  "day-zero/files-and-terminal": {
    title: {
      ar: "محاكاة: من مجلدك الشخصي إلى ملف صفحتك (Path Journey)",
      en: "Simulation: from your personal folder to your page file",
    },
    intro: {
      ar: "انقر كل مستوى لترى مكانه في المسار، ثم شغّل الخطوات لتنتقل بالأوامر من مجلدك إلى index.html.",
      en: "Click each level to see its place in the path, then play the steps to move by commands from your folder to index.html.",
    },
    layout: "flow",
    nodes: [
      {
        id: "home",
        label: { ar: "مجلدك الشخصي ~", en: "Your personal folder ~" },
        role: { ar: "بيتك الرقمي", en: "Your digital home" },
        detail: {
          ar: "علامة ~ تعني مجلدك الشخصي أينما كنت في الطرفية.",
          en: "The ~ sign means your personal folder wherever you are in the terminal.",
        },
        examples: ["/home/sara", "C:\\Users\\Sara"],
        hue: 215,
        icon: "pc",
      },
      {
        id: "projects",
        label: { ar: "projects", en: "projects" },
        role: { ar: "درج كل مشاريعك", en: "The drawer for all projects" },
        detail: {
          ar: "مجلد واحد يجمع مشاريعك بدل بعثرتها على سطح المكتب.",
          en: "One folder gathering your projects instead of scattering them on the desktop.",
        },
        examples: ["mkdir projects", "cd projects"],
        hue: 160,
        icon: "cloud",
      },
      {
        id: "mysite",
        label: { ar: "my-site", en: "my-site" },
        role: { ar: "بيت موقعك الأول", en: "Your first site's home" },
        detail: {
          ar: "أسماء بحروف صغيرة وشرطات بدل المسافات حتى لا تتعثر الأدوات والروابط.",
          en: "Small letters and dashes instead of spaces, so tools and links never stumble.",
        },
        examples: ["mkdir my-site", "cd my-site"],
        hue: 265,
        icon: "cloud",
      },
      {
        id: "index",
        label: { ar: "index.html", en: "index.html" },
        role: { ar: "الصفحة الرئيسية", en: "The home page" },
        detail: {
          ar: "الامتداد .html يعلن أنها صفحة ويب، واسم index تقليد عالمي للصفحة الرئيسية.",
          en: "The .html extension declares a web page, and index is the worldwide home-page convention.",
        },
        examples: ["ls → index.html"],
        hue: 35,
        icon: "server",
      },
    ],
    steps: [
      {
        title: { ar: "1 · أين أقف؟", en: "1 · Where do I stand?" },
        body: {
          ar: "pwd تطبع مجلد عملك الحالي حرفيًا.",
          en: "pwd prints your current working folder literally.",
        },
        nodeIndex: 0,
        payload: "pwd → /home/sara",
      },
      {
        title: { ar: "2 · أنشئ وادخل", en: "2 · Create and enter" },
        body: {
          ar: "mkdir تنشئ مجلدًا وcd تدخلك إليه.",
          en: "mkdir creates a folder and cd takes you inside.",
        },
        nodeIndex: 1,
        payload: "mkdir projects && cd projects",
      },
      {
        title: { ar: "3 · بيت الموقع", en: "3 · The site's home" },
        body: {
          ar: "مجلد my-site داخل projects بنفس الأمرين.",
          en: "The my-site folder inside projects with the same two commands.",
        },
        nodeIndex: 2,
        payload: "mkdir my-site && cd my-site",
      },
      {
        title: { ar: "4 · ملف الصفحة", en: "4 · The page file" },
        body: {
          ar: "ls تسرد المحتويات فترى index.html في بيته.",
          en: "ls lists contents and you see index.html at home.",
        },
        nodeIndex: 3,
        payload: "ls → index.html",
      },
    ],
  },
  "day-zero/vscode-and-devtools": {
    title: {
      ar: "محاكاة: دورة الكتابة والفحص اليومية (Write and Inspect Loop)",
      en: "Simulation: the daily write-and-inspect loop",
    },
    intro: {
      ar: "انقر كل محطة لترى عملها، ثم شغّل الدورة: اكتب في المحرر، احفظ، حدّث المتصفح، وافحص عند الحاجة.",
      en: "Click each station to see its job, then play the loop: write in the editor, save, refresh the browser, inspect when needed.",
    },
    layout: "flow",
    nodes: [
      {
        id: "vscode",
        label: { ar: "VS Code المحرر", en: "VS Code editor" },
        role: { ar: "ورشة الكتابة", en: "The writing workshop" },
        detail: {
          ar: "تلوين وإكمال تلقائي وتنبيه للأخطاء، ومجلد مشروعك كله مفتوح جانبيًا.",
          en: "Coloring, auto-completion, and error warnings, with your whole project folder open in the sidebar.",
        },
        examples: ["Open Folder", "<h1></h1>"],
        hue: 215,
        icon: "pc",
      },
      {
        id: "save",
        label: { ar: "الحفظ Save", en: "Save" },
        role: {
          ar: "تثبيت التغيير في الملف",
          en: "Fixing the change in the file",
        },
        detail: {
          ar: "نقطة على التبويب تعني غير محفوظ؛ Ctrl+S أو Cmd+S يحفظ.",
          en: "A dot on the tab means unsaved; Ctrl+S or Cmd+S saves.",
        },
        examples: ["Ctrl+S", "Cmd+S"],
        hue: 160,
        icon: "cloud",
      },
      {
        id: "browser",
        label: { ar: "المتصفح والتحديث", en: "Browser and refresh" },
        role: { ar: "رؤية النتيجة", en: "Seeing the result" },
        detail: {
          ar: "F5 يعيد قراءة الملف ويرسم الصفحة بتغييرك الجديد.",
          en: "F5 re-reads the file and draws the page with your new change.",
        },
        examples: ["F5", "Ctrl+F5 قوي"],
        hue: 265,
        icon: "pc",
      },
      {
        id: "devtools",
        label: { ar: "DevTools الفحص", en: "DevTools inspection" },
        role: { ar: "بنية وأخطاء", en: "Structure and errors" },
        detail: {
          ar: "Elements للبنية الحية، وConsole لرسائل الخطأ بملفها وسطرها.",
          en: "Elements for live structure, Console for error messages with file and line.",
        },
        examples: ["F12", "Inspect"],
        hue: 35,
        icon: "server",
      },
    ],
    steps: [
      {
        title: { ar: "1 · اكتب", en: "1 · Write" },
        body: {
          ar: "وسم جديد بالإكمال التلقائي داخل مجلد المشروع.",
          en: "A new tag with auto-completion inside the project folder.",
        },
        nodeIndex: 0,
        payload: "<p>فقرة جديدة</p>",
      },
      {
        title: { ar: "2 · احفظ", en: "2 · Save" },
        body: {
          ar: "اختفاء نقطة التبويب يعني أن الملف حُفظ.",
          en: "The tab dot disappearing means the file is saved.",
        },
        nodeIndex: 1,
        payload: "Ctrl+S ✓",
      },
      {
        title: { ar: "3 · حدّث ولاحظ", en: "3 · Refresh and observe" },
        body: {
          ar: "المتصفح يرسم تغييرك؛ قارنه بتوقّعك.",
          en: "The browser draws your change; compare it with your prediction.",
        },
        nodeIndex: 2,
        payload: "F5 → فقرة تظهر",
      },
      {
        title: { ar: "4 · افحص عند العطل", en: "4 · Inspect on faults" },
        body: {
          ar: "Console تخبرك بنوع الخطأ وملفه وسطرها بهدوء.",
          en: "The Console calmly tells you the error type, file, and line.",
        },
        nodeIndex: 3,
        payload: "F12 → Console",
      },
    ],
  },
  "day-zero/publish-your-first-page": {
    title: {
      ar: "محاكاة: من ملف محلي إلى رابط عالمي (Local File to Global Link)",
      en: "Simulation: from a local file to a global link",
    },
    intro: {
      ar: "انقر كل محطة لترى عملها، ثم شغّل رحلة النشر من جهازك إلى مستودعك إلى خادم الاستضافة إلى هاتف زائرك.",
      en: "Click each station to see its job, then play the publishing journey from your computer to your repository to the hosting server to your visitor's phone.",
    },
    layout: "flow",
    nodes: [
      {
        id: "local",
        label: { ar: "ملفك المحلي", en: "Your local file" },
        role: { ar: "يراه جهازك فقط", en: "Only your computer sees it" },
        detail: {
          ar: "عنوانه file:// ولا يصل إليه أي شخص آخر في العالم.",
          en: "Its address is file:// and nobody else in the world can reach it.",
        },
        examples: ["file:///home/sara/.../index.html"],
        hue: 215,
        icon: "pc",
      },
      {
        id: "repo",
        label: { ar: "مستودع GitHub", en: "GitHub repository" },
        role: {
          ar: "مجلد مشروعك وسجل نسخه",
          en: "Your project folder and version record",
        },
        detail: {
          ar: "مستودع عام اسمه my-site ترفع إليه index.html، وكل ملف فيه يقرأه أي شخص.",
          en: "A public repository named my-site where you upload index.html; anyone can read every file in it.",
        },
        examples: ["github.com/sara-dev/my-site"],
        hue: 160,
        icon: "cloud",
      },
      {
        id: "pages",
        label: { ar: "GitHub Pages", en: "GitHub Pages" },
        role: { ar: "خادم الاستضافة المجاني", en: "The free hosting server" },
        detail: {
          ar: "يخزّن ملفاتك ويرسلها لأي متصفح يطلب رابطها، ليلًا ونهارًا.",
          en: "Stores your files and sends them to any browser requesting their link, day and night.",
        },
        examples: ["https://sara-dev.github.io/my-site/"],
        hue: 265,
        icon: "server",
      },
      {
        id: "visitor",
        label: { ar: "هاتف زائرك", en: "Your visitor's phone" },
        role: { ar: "أول زائر حقيقي", en: "The first real visitor" },
        detail: {
          ar: "يفتح الرابط فيرى صفحتك مرسومة؛ التحقق على جهاز آخر يثبت النشر الحقيقي.",
          en: "Opens the link and sees your page drawn; verifying on another device proves real publishing.",
        },
        examples: ["https ✓", "متجاوب مع الهاتف"],
        hue: 120,
        icon: "pc",
      },
    ],
    steps: [
      {
        title: { ar: "1 · ملف على جهازك", en: "1 · A file on your computer" },
        body: {
          ar: "يعمل محليًا ولا يراه غيرك بعد.",
          en: "Works locally; nobody else sees it yet.",
        },
        nodeIndex: 0,
        payload: "index.html",
      },
      {
        title: {
          ar: "2 · ارفع إلى المستودع",
          en: "2 · Upload to the repository",
        },
        body: {
          ar: "Add file ثم Upload files في مستودع عام.",
          en: "Add file then Upload files in a public repository.",
        },
        nodeIndex: 1,
        payload: "Upload index.html",
      },
      {
        title: { ar: "3 · فعّل Pages", en: "3 · Enable Pages" },
        body: {
          ar: "Settings ثم Pages ثم الفرع main والمجلد الجذر.",
          en: "Settings, then Pages, then the main branch and root folder.",
        },
        nodeIndex: 2,
        payload: "main / (root)",
      },
      {
        title: {
          ar: "4 · رابط يعمل على الهاتف",
          en: "4 · A link working on the phone",
        },
        body: {
          ar: "شاركه مع أول زائر وابدأ كورس HTML بثقة.",
          en: "Share it with your first visitor and start the HTML course with confidence.",
        },
        nodeIndex: 3,
        payload: "https://…github.io/my-site/ ✓",
      },
    ],
  },
};
