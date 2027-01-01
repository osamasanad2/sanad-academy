import type { CourseLesson } from "@/data/course-types";

export const dayZeroUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "vscode-and-devtools",
    titleAr:
      "محرر الشيفرة وأدوات المتصفح: ورشتك اليومية (VS Code and DevTools)",
    titleEn: "Code Editor and Browser Tools: Your Daily Workshop",
    summaryAr:
      "الدرس الثالث في «اليوم صفر»: تثبيت محرر الشيفرة (Code Editor) فيجوال ستوديو كود (VS Code) مجانًا، وفتح مجلد مشروعك فيه، وكتابة صفحتك مع إكمال تلقائي وتلوين يساعدك، ثم فتح أدوات المطور (DevTools) داخل المتصفح لفحص أي صفحة وتجربة تغييرات حية دون كسر الأصل، وقراءة رسائل وحدة التحكم (Console) بهدوء.",
    summaryEn:
      "Day Zero lesson three: install the free VS Code (Visual Studio Code) code editor, open your project folder in it, and write your page with helpful auto-completion and coloring; then open DevTools inside the browser to inspect any page, try live changes without breaking the original, and read Console messages calmly.",
    duration: "55 دقيقة",
    source: "https://code.visualstudio.com/docs/getstarted/getting-started",
    prerequisitesAr: [
      "الدرسان السابقان: كيف يعمل الويب، والملفات والطرفية.",
      "مجلد my-site وفيه index.html من الدرس السابق.",
      "اتصال بالإنترنت لتنزيل المحرر مرة واحدة من موقعه الرسمي فقط.",
    ],
    prerequisitesEn: [
      "The previous two lessons: How the Web Works, and Files and Terminal.",
      "The my-site folder containing index.html from the previous lesson.",
      "An internet connection to download the editor once, from its official site only.",
    ],
    objectivesAr: [
      "تثبيت VS Code من موقعه الرسمي وفتح مجلد مشروع كامل فيه.",
      "كتابة HTML مع الإكمال التلقائي وقراءة تلوين الشيفرة.",
      "حفظ الملف ومعاينة النتيجة في المتصفح وتحديثها.",
      "فتح DevTools وفحص عنصر وتجربة تغيير حي آمن.",
      "قراءة رسالة خطأ في Console وتحديد ملفها وسطرها.",
    ],
    objectivesEn: [
      "Install VS Code from its official site and open a whole project folder in it.",
      "Write HTML with auto-completion and read code coloring.",
      "Save the file, preview the result in the browser, and refresh it.",
      "Open DevTools, inspect an element, and try a safe live change.",
      "Read a Console error message and locate its file and line.",
    ],
    explanationAr: [
      "محرر الشيفرة (Code Editor) برنامج كتابة مصمم للشيفرة لا للمقالات: يلوّن أجزاء الشيفرة بألوان مختلفة لتميّز الوسوم عن النصوص، ويكمل ما تكتبه تلقائيًا فيغلق الوسم الذي فتحته، وينبّهك لخطأ قبل تشغيل أي شيء. فيجوال ستوديو كود (VS Code - Visual Studio Code) أشهر محرر مجاني اليوم، ويعمل على ويندوز وماك ولينكس، وستستخدمه في كل مسارات المنصة تقريبًا.",
      "نزّله من موقعه الرسمي code.visualstudio.com فقط، لا من مواقع تجميع البرامج التي تضيف إعلانات أو برمجيات زائدة. التثبيت خطوات معالج عادية: التالي ثم التالي ثم إنهاء. عند أول فتح قد يعرض لغة واجهة أو سمة ألوان؛ اختر ما يريح عينك، فلا اختيار هنا يغيّر شيفرتك.",
      "العادة المهنية الأولى: افتح مجلد المشروع كله لا ملفًا واحدًا. من قائمة File اختر Open Folder ثم مجلد my-site، فتظهر ملفاتك في شريط جانبي، ويعرف المحرر أن هذه الملفات مشروع واحد. افتح index.html واكتب وسمًا جديدًا ولاحظ الإكمال التلقائي (Auto-completion): اكتب <h ثم اختر h1 من القائمة فيكتب وسمي الفتح والإغلاق ويضع المؤشر بينهما.",
      "أدوات المطور (DevTools) ورشة فحص مدمجة في كل متصفح حديث: افتحها بزر F12 أو بالنقر الأيمن على أي عنصر واختيار «فحص» (Inspect). لوحة العناصر (Elements) تعرض بنية الصفحة الحية، وتغييرك فيها تجربة مؤقتة على نسختك أنت فقط تختفي بالتحديث ولا تصل صاحب الموقع أبدًا. ولوحة وحدة التحكم (Console) تعرض رسائل JavaScript وأخطاءها مع اسم الملف ورقم السطر، وهي أول مكان تنظر إليه عند أي عطل.",
    ],
    explanationEn: [
      "A code editor is a writing program designed for code, not essays: it colors code parts differently so you can tell tags from text, completes what you type by closing the tag you opened, and warns you about mistakes before anything runs. VS Code (Visual Studio Code) is today's most popular free editor, runs on Windows, macOS, and Linux, and you will use it in nearly every path on the platform.",
      "Download it only from its official site, code.visualstudio.com, not from software-bundle sites that add ads or extra programs. Installation is ordinary wizard steps: Next, Next, Finish. On first launch it may offer an interface language or color theme; pick what rests your eyes, as no choice here changes your code.",
      "The first professional habit: open the whole project folder, not a single file. From the File menu choose Open Folder, then the my-site folder; your files appear in a sidebar and the editor knows they form one project. Open index.html, type a new tag, and watch auto-completion: type <h, choose h1 from the list, and it writes both opening and closing tags with the cursor between them.",
      "DevTools is an inspection workshop built into every modern browser: open it with F12 or by right-clicking any element and choosing Inspect. The Elements panel shows the page's live structure, and changes there are a temporary experiment on your copy only, vanishing on refresh and never reaching the site owner. The Console panel shows JavaScript messages and errors with file name and line number, and is the first place to look at any fault.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: ورشتك في عشر دقائق (Start here: your workshop in ten minutes)",
          en: "Start here: your workshop in ten minutes",
        },
        paragraphs: {
          ar: [
            "نفّذ بالترتيب: (1) نزّل VS Code من موقعه الرسمي وثبّته. (2) افتح مجلد my-site كله. (3) افتح index.html وأضف فقرة جديدة بالإكمال التلقائي. (4) احفظ بـ Ctrl+S على ويندوز ولينكس أو Cmd+S على ماك. (5) افتح الملف في المتصفح أو حدّث صفحته بـ F5 لترى تغييرك. هذه الدورة — اكتب، احفظ، حدّث، لاحظ — هي نبض عملك اليومي كله.",
            "شرح الشيفرة أسفل سطرًا سطرًا: أضفنا قسمًا section يجمع محتوى ذا معنى واحد، وداخله عنوان أصغر h2 وفقرة وقائمة ul عناصرها li. لاحظ المسافات البادئة: كل مستوى داخل آخر يبتعد خطوتين، فتقرأ البنية بعينك قبل قراءة الكلمات. المحرر يضيف هذه المسافات تلقائيًا غالبًا.",
          ],
          en: [
            "Do it in order: (1) Download VS Code from its official site and install it. (2) Open the whole my-site folder. (3) Open index.html and add a new paragraph with auto-completion. (4) Save with Ctrl+S on Windows and Linux or Cmd+S on macOS. (5) Open the file in the browser or refresh its page with F5 to see your change. This cycle — write, save, refresh, observe — is the heartbeat of all your daily work.",
            "The code below line by line: we added a section grouping one meaningful chunk of content, inside it a smaller heading h2, a paragraph, and a list ul whose items are li. Notice the indentation: each level inside another steps in two spaces, so you read the structure with your eyes before the words. The editor usually adds this indentation automatically.",
          ],
        },
        code: {
          language: "html",
          snippet:
            "<!-- قسم يجمع محتوى واحد المعنى -->\n<section>\n  <h2>ماذا أتعلم هذا الأسبوع؟</h2>\n  <p>ثلاث خطوات صغيرة كل يوم.</p>\n  <!-- قائمة غير مرتبة: عناصرها li -->\n  <ul>\n    <li>أكتب صفحة</li>\n    <li>أفحصها بأدوات المطور</li>\n    <li>أنشرها برابط</li>\n  </ul>\n</section>",
          explanation: {
            ar: "أضف هذا القسم داخل body في ملفك، واحفظ، وحدّث المتصفح.",
            en: "Add this section inside body in your file, save, and refresh the browser.",
          },
          expectedOutput:
            "ماذا أتعلم هذا الأسبوع؟\nثلاث خطوات صغيرة كل يوم.\n• أكتب صفحة\n• أفحصها بأدوات المطور\n• أنشرها برابط",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: النقطة على التبويب تعني غير محفوظ (Dot means unsaved)",
            en: "Tip: a dot on the tab means unsaved",
          },
          body: {
            ar: "إن رأيت نقطة بدل علامة الإغلاق على تبويب الملف في VS Code فتغييرك لم يُحفظ بعد، والمتصفح يعرض النسخة القديمة. احفظ أولًا ثم حدّث.",
            en: "If you see a dot instead of a close mark on the file tab in VS Code, your change is not saved yet and the browser shows the old version. Save first, then refresh.",
          },
        },
      },
      {
        title: {
          ar: "افحص أي صفحة كالمحترفين: Elements وConsole (Inspect like a professional)",
          en: "Inspect any page like a professional: Elements and Console",
        },
        paragraphs: {
          ar: [
            "افتح صفحتك في المتصفح واضغط F12. في لوحة Elements مرّر فوق الأسطر فتُظلَّل العناصر المقابلة في الصفحة، وانقر سطر العنوان h1 مرتين وغيّر نصه إلى أي شيء: يتغير أمامك فورًا، ثم حدّث الصفحة فيعود الأصل، لأنك عدّلت نسخة ذاكرة متصفحك لا الملف. هذه التجربة الآمنة أفضل طريقة لفهم بنية أي موقع يعجبك دون لمس ملفاته.",
            "انتقل إلى لوحة Console واكتب فيها الأمر أسفل ثم Enter: ستطبع رسالتك. ثم اكتب اسمًا غير موجود مثل hello ولاحظ رسالة الخطأ الحمراء: تخبرك بنوع الخطأ وأنه في وحدة التحكم نفسها. قراءة الخطأ بهدوء — ماذا يقول؟ في أي ملف؟ أي سطر؟ — نصف مهارة إصلاح الأعطال (Debugging) كلها.",
          ],
          en: [
            "Open your page in the browser and press F12. In the Elements panel, hover over lines and the matching elements highlight on the page; double-click the h1 heading line and change its text to anything: it changes instantly before you, then refresh and the original returns, because you edited your browser's memory copy, not the file. This safe experiment is the best way to understand any site you like without touching its files.",
            "Move to the Console panel, type the command below, and press Enter: your message prints. Then type a name that does not exist, like hello, and notice the red error message: it tells you the error type and that it is in the console itself. Reading an error calmly — what does it say, in which file, which line — is half of all debugging skill.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// اطبع رسالة في وحدة التحكم\nconsole.log("أنا أفحص صفحتي بنفسي");\n// احسب واطبع النتيجة\nconsole.log(2 + 3);',
          explanation: {
            ar: "أمرا طباعة: الأول نص بين علامتي تنصيص، والثاني عملية حسابية. التعليق في JavaScript يبدأ بـ //.",
            en: "Two print commands: the first a text in quotes, the second an arithmetic operation. A JavaScript comment starts with //.",
          },
          expectedOutput: "أنا أفحص صفحتي بنفسي\n5",
        },
      },
      {
        title: {
          ar: "اختر أداتك بقرار واعٍ (Choose your tool deliberately)",
          en: "Choose your tool deliberately",
        },
        paragraphs: {
          ar: [
            "VS Code ليس المحرر الوحيد؛ توجد بدائل محترمة مثل محررات JetBrains وSublime Text وZed. اخترناه هنا لأنه مجاني، ويعمل على الأنظمة الثلاثة، وشروحه العربية والإنجليزية وفيرة، فيجد المبتدئ مساعدة بسرعة. إن كان جهازك قديمًا جدًا فجرّب محررًا أخف، فالأداة التي تعمل على جهازك أفضل من الأشهر الذي لا يعمل.",
            "إضافات المحرر (Extensions) برامج صغيرة تضيف قدرات، مثل معاينة حية أو تنسيق تلقائي. قاعدة البداية: لا تثبّت إلا ما تحتاجه فعلًا ومن ناشر معروف، فكل إضافة شيفرة تعمل على جهازك بصلاحياتك. ابدأ بلا إضافات أسبوعًا، ثم أضف واحدة واحدة عند حاجة حقيقية.",
          ],
          en: [
            "VS Code is not the only editor; respected alternatives include JetBrains editors, Sublime Text, and Zed. We chose it here because it is free, runs on all three systems, and has abundant Arabic and English tutorials, so a beginner finds help fast. If your computer is very old, try a lighter editor; a tool that runs on your machine beats the famous one that does not.",
            "Editor extensions are small programs adding abilities, such as live preview or auto-formatting. The starting rule: install only what you truly need, from a known publisher, because every extension is code running on your computer with your permissions. Start with none for a week, then add one at a time for a real need.",
          ],
        },
        table: {
          title: {
            ar: "أين تنظر عند كل سؤال؟",
            en: "Where do you look for each question?",
          },
          headers: {
            ar: ["سؤالك", "الأداة", "ماذا ترى؟"],
            en: ["Your question", "The tool", "What you see"],
          },
          rows: [
            {
              cellsAr: [
                "كيف بُنيت هذه الصفحة؟",
                "DevTools ← Elements",
                "وسوم الصفحة الحية وبنيتها",
              ],
              cellsEn: [
                "How is this page built?",
                "DevTools → Elements",
                "The live page tags and structure",
              ],
            },
            {
              cellsAr: [
                "لماذا لا يعمل الزر؟",
                "DevTools ← Console",
                "رسالة الخطأ وملفها وسطرها",
              ],
              cellsEn: [
                "Why does the button not work?",
                "DevTools → Console",
                "The error message, its file and line",
              ],
            },
            {
              cellsAr: [
                "أين أكتب شيفرتي؟",
                "VS Code في مجلد المشروع",
                "ملفاتك ملونة ومكملة تلقائيًا",
              ],
              cellsEn: [
                "Where do I write my code?",
                "VS Code in the project folder",
                "Your files colored and auto-completed",
              ],
            },
            {
              cellsAr: [
                "هل حُفظ تغييري؟",
                "تبويب الملف في VS Code",
                "نقطة تعني غير محفوظ بعد",
              ],
              cellsEn: [
                "Was my change saved?",
                "The file tab in VS Code",
                "A dot means not saved yet",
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
          ar: "خطأ شائع: تعديل Elements ثم انتظار الحفظ (Elements edits do not save)",
          en: "Common mistake: expecting Elements edits to save",
        },
        body: {
          ar: "تغييرات لوحة Elements تجربة على نسخة المتصفح فقط وتختفي بالتحديث. التعديل الدائم يكون في ملفك داخل VS Code ثم الحفظ.",
          en: "Elements panel changes experiment on the browser copy only and vanish on refresh. Permanent edits happen in your file in VS Code, then saving.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تنبيه أمان: نزّل الأدوات من مواقعها الرسمية (Official sites only)",
          en: "Security note: download tools from official sites",
        },
        body: {
          ar: "مواقع تجميع البرامج قد تضيف مثبتات إعلانية أو خبيثة. VS Code من code.visualstudio.com فقط، وأي أداة لاحقة من موقع صانعها الرسمي.",
          en: "Software-bundle sites may add advertising or malicious installers. VS Code from code.visualstudio.com only, and every later tool from its maker's official site.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: توقّع مخرجات Console (Predict the Console output)",
          en: "Exercise 1: predict the Console output",
        },
        prompt: {
          ar: 'قبل التنفيذ توقّع مخرجات: console.log("3" + 4) ثم نفّذها في Console وقارن. لماذا لم تكن النتيجة 7؟',
          en: 'Before running, predict the output of console.log("3" + 4), then run it in the Console and compare. Why was the result not 7?',
        },
        hint: {
          ar: "علامتا التنصيص تجعلان 3 نصًا لا عددًا، وجمع النص يلصق.",
          en: "Quotes make 3 text, not a number, and adding text glues it.",
        },
        solution: {
          language: "javascript",
          code: '// "3" نص، و4 عدد، والجمع هنا لصق نصي\nconsole.log("3" + 4);\n// المخرجات الحرفية:\n// 34',
          explanation: {
            ar: "النص والعدد عند الجمع يلتصقان: 34 لا 7.",
            en: "Text plus number glues together: 34, not 7.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أصلح العطل بصمت (Fix the silent fault)",
          en: "Exercise 2: fix the silent fault",
        },
        prompt: {
          ar: "عدّلت العنوان في VS Code وحدّثت المتصفح فلم يتغير شيء. اذكر سببين محتملين وطريقة فحص كل منهما.",
          en: "You edited the heading in VS Code and refreshed the browser, but nothing changed. Name two possible causes and how to check each.",
        },
        hint: {
          ar: "نقطة التبويب تعني غير محفوظ، وربما فتحت نسخة ملف أخرى.",
          en: "A tab dot means unsaved, and you may have opened another copy of the file.",
        },
      },
      {
        title: {
          ar: "تمرين 3: افحص موقعًا تحبه (Inspect a site you love)",
          en: "Exercise 3: inspect a site you love",
        },
        prompt: {
          ar: "افتح موقعًا يعجبك، وافحص عنوانه الرئيسي بـ DevTools، وغيّر نصه تجريبيًا، ثم حدّث ولاحظ عودة الأصل. اكتب اسم الوسم الذي وجدته.",
          en: "Open a site you like, inspect its main heading with DevTools, change its text experimentally, then refresh and notice the original return. Write down the tag name you found.",
        },
        requirements: {
          ar: [
            "اسم وسم العنوان كما وجدته.",
            "ملاحظة أن التغيير اختفى بالتحديث.",
          ],
          en: [
            "The heading tag name as you found it.",
            "A note that the change vanished on refresh.",
          ],
        },
      },
    ],
    takeawaysAr: [
      "VS Code ورشة الكتابة: افتح مجلد المشروع كله، واكتب واحفظ وحدّث ولاحظ.",
      "DevTools ورشة الفحص: Elements للبنية، وConsole للأخطاء بملفها وسطرها.",
      "أدواتك من مواقعها الرسمية فقط، وإضافاتك قليلة وموثوقة.",
    ],
    takeawaysEn: [
      "VS Code is the writing workshop: open the whole project folder; write, save, refresh, observe.",
      "DevTools is the inspection workshop: Elements for structure, Console for errors with file and line.",
      "Tools from official sites only, and few, trusted extensions.",
    ],
    glossary: [
      {
        term: "Code Editor",
        termAr: "محرر الشيفرة",
        definition: {
          ar: "برنامج كتابة مصمم للشيفرة: تلوين وإكمال تلقائي وتنبيه للأخطاء.",
          en: "A writing program designed for code: coloring, auto-completion, and error warnings.",
        },
      },
      {
        term: "DevTools",
        termAr: "أدوات المطور",
        definition: {
          ar: "ورشة فحص مدمجة في المتصفح لعرض بنية الصفحة وأخطائها.",
          en: "An inspection workshop built into the browser showing page structure and errors.",
        },
      },
      {
        term: "Console",
        termAr: "وحدة التحكم",
        definition: {
          ar: "لوحة في DevTools تعرض رسائل JavaScript وأخطاءها.",
          en: "A DevTools panel showing JavaScript messages and errors.",
        },
      },
      {
        term: "Debugging",
        termAr: "إصلاح الأعطال",
        definition: {
          ar: "تتبع الخطأ من رسالته وملفه وسطرها حتى سببه وإصلاحه.",
          en: "Tracing an error from its message, file, and line to its cause and fix.",
        },
      },
    ],
    playgroundMode: "html",
    code: "<!-- قسم يجمع محتوى واحد المعنى -->\n<section>\n  <h2>ماذا أتعلم هذا الأسبوع؟</h2>\n  <p>ثلاث خطوات صغيرة كل يوم.</p>\n  <!-- قائمة غير مرتبة: عناصرها li -->\n  <ul>\n    <li>أكتب صفحة</li>\n    <li>أفحصها بأدوات المطور</li>\n    <li>أنشرها برابط</li>\n  </ul>\n</section>",
    quiz: [
      {
        questionAr: "ما العادة المهنية الصحيحة عند فتح مشروع في VS Code؟",
        questionEn:
          "What is the professional habit when opening a project in VS Code?",
        optionsAr: [
          "فتح ملف واحد فقط دائمًا",
          "نسخ الملفات إلى سطح المكتب",
          "إغلاق المحرر بعد كل سطر",
          "فتح مجلد المشروع كله",
        ],
        optionsEn: [
          "Always open a single file only",
          "Copy files to the desktop",
          "Close the editor after every line",
          "Open the whole project folder",
        ],
        answer: 3,
        explanationAr:
          "فتح المجلد يجعل المحرر يعرف أن الملفات مشروع واحد ويعرضها كلها جانبيًا.",
        explanationEn:
          "Opening the folder lets the editor know the files form one project and shows them all in the sidebar.",
      },
      {
        questionAr:
          "غيّرت نص عنوان في لوحة Elements ثم حدّثت الصفحة فعاد الأصل. لماذا؟",
        questionEn:
          "You changed a heading in Elements, refreshed, and the original returned. Why?",
        optionsAr: [
          "المتصفح معطّل",
          "التغيير كان على نسخة ذاكرة متصفحك فقط لا على الملف",
          "الخادم رفض تغييرك",
          "العنوان محمي قانونيًا",
        ],
        optionsEn: [
          "The browser is broken",
          "The change was only on your browser's memory copy, not the file",
          "The server rejected your change",
          "The heading is legally protected",
        ],
        answer: 1,
        explanationAr:
          "Elements تجربة آمنة مؤقتة؛ التعديل الدائم في ملفك بالمحرر ثم الحفظ.",
        explanationEn:
          "Elements is a safe temporary experiment; permanent edits go in your file in the editor, then saving.",
      },
      {
        questionAr: "زر في صفحتك لا يستجيب. أول مكان تنظر إليه؟",
        questionEn:
          "A button on your page does not respond. Where do you look first?",
        optionsAr: [
          "لوحة Console في DevTools",
          "إعدادات الطابعة",
          "مجلد التنزيلات",
          "سلة المحذوفات",
        ],
        optionsEn: [
          "The Console panel in DevTools",
          "Printer settings",
          "The Downloads folder",
          "The recycle bin",
        ],
        answer: 0,
        explanationAr:
          "Console تعرض خطأ JavaScript مع ملفه وسطرها، وهي بداية كل إصلاح عطل.",
        explanationEn:
          "The Console shows the JavaScript error with its file and line, the start of every debugging session.",
      },
      {
        questionAr: "من أين تنزّل VS Code بأمان؟",
        questionEn: "Where do you safely download VS Code?",
        optionsAr: [
          "أي موقع تجميع برامج",
          "رابط في تعليق مجهول",
          "موقعه الرسمي code.visualstudio.com",
          "رسالة بريد غير متوقعة",
        ],
        optionsEn: [
          "Any software-bundle site",
          "A link in an unknown comment",
          "Its official site code.visualstudio.com",
          "An unexpected email",
        ],
        answer: 2,
        explanationAr:
          "المواقع الرسمية فقط؛ مواقع التجميع قد تضيف مثبتات إعلانية أو خبيثة.",
        explanationEn:
          "Official sites only; bundle sites may add advertising or malicious installers.",
      },
    ],
  },
  {
    slug: "publish-your-first-page",
    titleAr:
      "انشر أول صفحة حقيقية برابط يشاركه العالم (Publish Your First Page)",
    titleEn: "Publish Your First Real Page with a Shareable Link",
    summaryAr:
      "الدرس الرابع والأخير في «اليوم صفر»: تحويل ملف index.html على جهازك إلى صفحة حقيقية على الويب برابط https يفتحه أي شخص. ستفهم ما الاستضافة (Hosting) وما GitHub Pages، وتنشر صفحتك مجانًا خطوة خطوة، وتتحقق منها على هاتفك، وتعرف ما الذي لا تنشره أبدًا، ثم تخطو إلى كورس HTML بثقة من نشر فعلًا.",
    summaryEn:
      "Day Zero's fourth and final lesson: turn the index.html file on your computer into a real web page with an https link anyone can open. You will understand hosting and GitHub Pages, publish your page free step by step, verify it on your phone, learn what never to publish, then step into the HTML course with the confidence of someone who has actually published.",
    duration: "60 دقيقة",
    source:
      "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site",
    prerequisitesAr: [
      "الدروس الثلاثة السابقة، ومجلد my-site فيه index.html يعمل محليًا.",
      "بريد إلكتروني تستطيع فتحه لإنشاء حساب GitHub مجاني.",
    ],
    prerequisitesEn: [
      "The previous three lessons, and a my-site folder with a locally working index.html.",
      "An email address you can open, to create a free GitHub account.",
    ],
    objectivesAr: [
      "شرح الاستضافة: خادم يخزّن ملفاتك ويرسلها لمن يطلب رابطها.",
      "إنشاء حساب GitHub ومستودع (Repository) لموقعك.",
      "رفع index.html وتفعيل GitHub Pages والحصول على رابط https.",
      "التحقق من الصفحة المنشورة على جهاز آخر وإصلاح أشهر عطلين.",
      "معرفة ما لا يُنشر أبدًا: كلمات مرور ومفاتيح وبيانات خاصة.",
    ],
    objectivesEn: [
      "Explain hosting: a server storing your files and sending them to whoever requests the link.",
      "Create a GitHub account and a repository for your site.",
      "Upload index.html, enable GitHub Pages, and get an https link.",
      "Verify the published page on another device and fix the two most common faults.",
      "Know what never to publish: passwords, keys, and private data.",
    ],
    explanationAr: [
      "الاستضافة (Hosting) خدمة تضع ملفات موقعك على خادم يعمل طوال الوقت، فيرسلها لأي متصفح يطلب رابطها، حتى وأنت نائم وجهازك مغلق. ملفك المحلي عنوانه file:// ولا يراه غيرك؛ بعد الاستضافة يصبح له عنوان https عام. للمواقع الثابتة (Static Sites) أي الصفحات التي لا تحتاج قاعدة بيانات، توجد استضافة مجانية ممتازة، وأشهر بداية تعليمية هي GitHub Pages.",
      "GitHub منصة تستضيف مشاريع البرمجة وتحفظ تاريخ تغييراتها، والمستودع (Repository) مجلد مشروعك عندهم مع سجل نسخه. ستستخدم GitHub في كل مساراتك لاحقًا لحفظ عملك وعرضه على أصحاب العمل، فحسابك اليوم أول لبنة في ملفك المهني. أنشئ الحساب من github.com ببريدك، واختر اسم مستخدم مهنيًا بسيطًا بحروف إنجليزية، فسيظهر في رابط موقعك.",
      "النشر خطوات قصيرة: أنشئ مستودعًا جديدًا اسمه my-site واجعله عامًا (Public) لأن GitHub Pages المجاني ينشر من المستودعات العامة، ثم ارفع ملف index.html من زر Add file ثم Upload files، ثم من إعدادات المستودع Settings ثم Pages اختر النشر من الفرع الرئيسي main والمجلد الجذر، واحفظ. بعد دقيقة أو دقيقتين يظهر رابطك بصورة https://username.github.io/my-site/ مع استبدال username باسم حسابك.",
      "تحقق كالمحترفين: افتح الرابط على هاتفك لا على حاسوبك فقط، فهذا يثبت أن الصفحة على خادم حقيقي لا ملف محلي. إن ظهر 404 فالسبب غالبًا أن الملف ليس باسم index.html تمامًا أو أن النشر لم يكتمل بعد فانتظر دقائق وحدّث. وإن ظهرت نسخة قديمة بعد تعديل، فالمتصفح يحتفظ بنسخة مخزنة مؤقتًا (Cache)؛ حدّث تحديثًا قويًا بـ Ctrl+F5.",
    ],
    explanationEn: [
      "Hosting is a service placing your site files on a server that runs around the clock, sending them to any browser requesting their link, even while you sleep and your computer is off. Your local file has a file:// address nobody else sees; after hosting it gains a public https address. For static sites, pages needing no database, excellent free hosting exists, and the most famous learning start is GitHub Pages.",
      "GitHub is a platform hosting programming projects and keeping their change history, and a repository is your project folder with them plus its version record. You will use GitHub in all your later paths to save your work and show it to employers, so today's account is the first brick in your professional profile. Create it at github.com with your email, and choose a simple professional username in English letters, as it will appear in your site link.",
      "Publishing is short steps: create a new repository named my-site and make it public, because free GitHub Pages publishes from public repositories; then upload index.html via Add file then Upload files; then in the repository Settings, under Pages, choose publishing from the main branch and root folder, and save. After a minute or two your link appears as https://username.github.io/my-site/ with your account name in place of username.",
      "Verify like a professional: open the link on your phone, not only your computer, proving the page sits on a real server, not a local file. If 404 appears, the cause is usually that the file is not named exactly index.html, or publishing has not finished yet, so wait a few minutes and refresh. If an old version appears after an edit, the browser is keeping a cached copy; force-refresh with Ctrl+F5.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: صفحتك النهائية قبل النشر (Start here: your final page)",
          en: "Start here: your final page before publishing",
        },
        paragraphs: {
          ar: [
            "قبل الرفع اجعل الصفحة تستحق المشاركة: عنوان واضح، وفقرة تعرّف بك وبهدفك، وقائمة بما تعلمته في «اليوم صفر»، ورابط واحد مفيد. الشيفرة أسفل نموذج كامل؛ عدّل النصوص لتصبح نصوصك أنت، واحفظ الملف باسم index.html داخل my-site، وافتحه محليًا مرة أخيرة للتأكد.",
            "شرح سطرًا سطرًا: (1) سطر meta viewport يجعل الصفحة تتجاوب مع عرض الهاتف فلا تظهر صغيرة الحجم. (2) وسم main يحتوي المحتوى الرئيسي. (3) قائمة ul تلخص مهاراتك الأربع الجديدة. (4) تذييل footer فيه سطر ختامي صغير. كل وسم هنا ستدرسه بعمق في كورس HTML التالي مباشرة.",
          ],
          en: [
            "Before uploading, make the page worth sharing: a clear heading, a paragraph introducing you and your goal, a list of what you learned in Day Zero, and one useful link. The code below is a complete model; edit the texts to become your own, save the file as index.html inside my-site, and open it locally one last time to be sure.",
            "Line by line: (1) The meta viewport line makes the page respond to phone width instead of appearing shrunken. (2) The main tag holds the main content. (3) A ul list summarizes your four new skills. (4) A footer with a small closing line. Every tag here you will study deeply in the HTML course right after this.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="UTF-8">\n    <!-- تجاوب مع عرض الهاتف -->\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>سارة — أول موقع لي</title>\n  </head>\n  <body>\n    <main>\n      <h1>أهلًا، أنا سارة وأتعلم تطوير الويب</h1>\n      <p>هذه أول صفحة أنشرها برابط حقيقي، وهدفي بناء مواقع عربية سريعة وجميلة.</p>\n      <h2>ما تعلمته في اليوم صفر</h2>\n      <ul>\n        <li>كيف يعمل الويب من الطلب إلى الشاشة</li>\n        <li>الملفات والمجلدات والطرفية</li>\n        <li>محرر VS Code وأدوات المطور</li>\n        <li>نشر صفحة حقيقية على GitHub Pages</li>\n      </ul>\n    </main>\n    <footer>صُنع بحماس في أول يوم تعلم.</footer>\n  </body>\n</html>',
          explanation: {
            ar: "صفحة كاملة متجاوبة مع الهاتف. بدّل الاسم والنصوص بنصوصك قبل النشر.",
            en: "A complete phone-responsive page. Replace the name and texts with your own before publishing.",
          },
          expectedOutput:
            "أهلًا، أنا سارة وأتعلم تطوير الويب\nهذه أول صفحة أنشرها برابط حقيقي...\nما تعلمته في اليوم صفر\n• كيف يعمل الويب من الطلب إلى الشاشة\n• الملفات والمجلدات والطرفية\n• محرر VS Code وأدوات المطور\n• نشر صفحة حقيقية على GitHub Pages",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمان: العام يعني عامًا فعلًا (Public means truly public)",
            en: "Security note: public means truly public",
          },
          body: {
            ar: "كل ملف ترفعه إلى مستودع عام يستطيع أي شخص قراءته وتنزيله. لا ترفع أبدًا كلمات مرور أو مفاتيح سرية أو صورًا وبيانات خاصة، حتى لو حذفتها لاحقًا فقد نُسخت.",
            en: "Every file you upload to a public repository can be read and downloaded by anyone. Never upload passwords, secret keys, or private photos and data; even if deleted later, they may already be copied.",
          },
        },
      },
      {
        title: {
          ar: "النشر خطوة خطوة والتحقق على الهاتف (Publish and verify)",
          en: "Publish step by step and verify on your phone",
        },
        paragraphs: {
          ar: [
            "نفّذ الآن: (1) أنشئ حساب GitHub إن لم يكن عندك. (2) مستودع جديد باسم my-site وعام. (3) ارفع index.html من Add file ثم Upload files واسحب الملف من مجلدك. (4) Settings ثم Pages ثم اختر الفرع main والمجلد / (root) واحفظ. (5) انتظر ظهور الرابط وافتحه على هاتفك. شارك الرابط مع صديق أو عائلتك؛ أول زائر حقيقي لحظة لا تُنسى في رحلة كل مطور.",
            "تعديل لاحق؟ عدّل الملف في VS Code، ثم ارفع النسخة الجديدة بالطريقة نفسها أو حرّره مباشرة في GitHub، وانتظر دقيقة، ثم حدّث تحديثًا قويًا. في كورس Git وGitHub لاحقًا ستتعلم الطريقة المهنية: حفظ كل تغيير برسالة واضحة ومزامنته بأمر واحد، بدل الرفع اليدوي.",
          ],
          en: [
            "Do it now: (1) Create a GitHub account if you do not have one. (2) A new public repository named my-site. (3) Upload index.html via Add file then Upload files, dragging the file from your folder. (4) Settings, then Pages, choose the main branch and / (root) folder, and save. (5) Wait for the link to appear and open it on your phone. Share the link with a friend or family; the first real visitor is an unforgettable moment in every developer's journey.",
            "A later edit? Change the file in VS Code, upload the new version the same way or edit it directly on GitHub, wait a minute, then force-refresh. In the Git and GitHub course later you will learn the professional way: saving each change with a clear message and syncing it with one command, instead of manual uploading.",
          ],
        },
        table: {
          title: {
            ar: "أشهر عطلين بعد النشر وحلّهما",
            en: "The two most common post-publish faults and fixes",
          },
          headers: {
            ar: ["ما تراه", "السبب الغالب", "الحل"],
            en: ["What you see", "Usual cause", "The fix"],
          },
          rows: [
            {
              cellsAr: [
                "404 عند فتح الرابط",
                "الملف ليس index.html تمامًا أو النشر لم يكتمل",
                "صحّح الاسم حرفيًا وانتظر دقائق ثم حدّث",
              ],
              cellsEn: [
                "404 when opening the link",
                "The file is not exactly index.html, or publishing is unfinished",
                "Fix the name literally, wait minutes, refresh",
              ],
            },
            {
              cellsAr: [
                "نسخة قديمة بعد تعديل",
                "نسخة مخزنة مؤقتًا Cache في المتصفح",
                "تحديث قوي Ctrl+F5 أو انتظر قليلًا",
              ],
              cellsEn: [
                "An old version after editing",
                "A cached copy in the browser",
                "Force-refresh with Ctrl+F5 or wait a little",
              ],
            },
            {
              cellsAr: [
                "عربية مشوهة الحروف",
                "غياب سطر meta charset UTF-8",
                "أضف السطر داخل head واحفظ وانشر",
              ],
              cellsEn: [
                "Garbled Arabic letters",
                "Missing meta charset UTF-8 line",
                "Add the line inside head, save, republish",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أين تذهب من هنا؟ خريطتك التالية (Where next? Your map)",
          en: "Where do you go from here? Your next map",
        },
        paragraphs: {
          ar: [
            "أنهيت «اليوم صفر»: تفهم الويب، وتنظم ملفاتك، وتستخدم الطرفية والمحرر وأدوات الفحص، ونشرت صفحة حقيقية. الخطوة التالية في مسار الويب الموجه: كورس HTML لبناء بنية صفحات غنية، ثم CSS للمظهر والتجاوب، ثم JavaScript للتفاعل، ثم Git وGitHub لحفظ عملك مهنيًا. صفحة المسارات الموجهة في المنصة ترسم لك الطريق كاملًا حتى الاحتراف بمراحله ومشاريعه الختامية.",
            "وعد واقعي قبل أن تكمل: المنصة تعطيك المنهج والممارسة الموجهة والمشاريع، لكن الاحتراف يبنى أيضًا بمشاريعك الخاصة خارج الدروس وبمراجعة أعمال الآخرين وبناء ملف أعمال تنشره أولًا بأول، تمامًا كما نشرت صفحتك اليوم. ابدأ كورس HTML الآن وصفحتك المنشورة شاهدة أنك بدأت فعلًا.",
          ],
          en: [
            "You finished Day Zero: you understand the web, organize your files, use the terminal, editor, and inspection tools, and published a real page. The next step on the guided web path: the HTML course for rich page structure, then CSS for appearance and responsiveness, then JavaScript for interaction, then Git and GitHub for saving your work professionally. The platform's guided paths page draws the whole road to professional level with its stages and capstone projects.",
            "A realistic promise before you continue: the platform gives you the curriculum, guided practice, and projects, but professional level is also built by your own projects outside lessons, reviewing others' work, and building a portfolio you publish as you go, exactly as you published your page today. Start the HTML course now, with your published page as proof you truly began.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: مستودع خاص ثم انتظار النشر المجاني (Private repo, no free Pages)",
          en: "Common mistake: a private repository expecting free publishing",
        },
        body: {
          ar: "GitHub Pages المجاني ينشر من المستودعات العامة. إن جعلت مستودعك خاصًا فلن يظهر خيار النشر المجاني؛ اجعله عامًا ما دامت ملفاته آمنة للنشر.",
          en: "Free GitHub Pages publishes from public repositories. A private repository will not offer free publishing; make it public as long as its files are safe to publish.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تنبيه أمان: لا أسرار في المستودع أبدًا (No secrets in the repository, ever)",
          en: "Security note: no secrets in the repository, ever",
        },
        body: {
          ar: "كلمات المرور ومفاتيح الخدمات لا تدخل أي ملف يُرفع، عامًا كان أو خاصًا. حذفها لاحقًا لا يمحو نسخها من تاريخ المستودع أو من نسخ الآخرين.",
          en: "Passwords and service keys never enter any uploaded file, public or private. Deleting them later does not erase copies from repository history or others' copies.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: توقّع رابطك (Predict your link)",
          en: "Exercise 1: predict your link",
        },
        prompt: {
          ar: "اسم حسابك sara-dev ومستودعك my-site. اكتب رابط GitHub Pages المتوقع حرفيًا قبل فتح الإعدادات، ثم قارن.",
          en: "Your account is sara-dev and your repository is my-site. Write the expected GitHub Pages link literally before opening settings, then compare.",
        },
        solution: {
          language: "text",
          code: "https://sara-dev.github.io/my-site/",
          explanation: {
            ar: "الصيغة: اسم الحساب ثم github.io ثم اسم المستودع.",
            en: "The form: account name, then github.io, then repository name.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شخّص عطل 404 (Diagnose a 404)",
          en: "Exercise 2: diagnose a 404",
        },
        prompt: {
          ar: "نشرت وظهر 404، وملفك المرفوع اسمه Index.html بحرف كبير. ما العطل؟ وكيف تصلحه وتتحقق؟",
          en: "You published and got 404; your uploaded file is named Index.html with a capital letter. What is the fault, and how do you fix and verify it?",
        },
        hint: {
          ar: "الخواديم حساسة لحالة الحروف: index غير Index.",
          en: "Servers are case-sensitive: index is not Index.",
        },
      },
      {
        title: {
          ar: "تمرين 3: انشر وشارك وتحقق (Publish, share, verify)",
          en: "Exercise 3: publish, share, verify",
        },
        prompt: {
          ar: "انشر صفحتك النهائية، وافتح رابطها على هاتفك، وشاركه مع شخص واحد، واكتب ما تعلمته من أول ملاحظة تصلك.",
          en: "Publish your final page, open its link on your phone, share it with one person, and write what you learned from the first feedback you receive.",
        },
        requirements: {
          ar: [
            "رابط https يعمل على الهاتف.",
            "لا بيانات خاصة أو أسرار في الملفات المنشورة.",
          ],
          en: [
            "A working https link on the phone.",
            "No private data or secrets in the published files.",
          ],
        },
      },
    ],
    takeawaysAr: [
      "الاستضافة خادم يرسل ملفاتك للعالم؛ وGitHub Pages بداية مجانية للمواقع الثابتة.",
      "انشر: مستودع عام، ورفع index.html، وتفعيل Pages، وتحقق على الهاتف.",
      "العام عام فعلًا: لا أسرار ولا بيانات خاصة في أي ملف يُرفع.",
    ],
    takeawaysEn: [
      "Hosting is a server sending your files to the world; GitHub Pages is a free start for static sites.",
      "Publish: public repository, upload index.html, enable Pages, verify on your phone.",
      "Public is truly public: no secrets or private data in any uploaded file.",
    ],
    glossary: [
      {
        term: "Hosting",
        termAr: "الاستضافة",
        definition: {
          ar: "خدمة تضع ملفات موقعك على خادم دائم العمل يرسلها لمن يطلب رابطها.",
          en: "A service placing your site files on an always-on server that sends them to link requesters.",
        },
      },
      {
        term: "Repository",
        termAr: "المستودع",
        definition: {
          ar: "مجلد مشروعك على GitHub مع سجل تاريخ تغييراته.",
          en: "Your project folder on GitHub with its change-history record.",
        },
      },
      {
        term: "Static Site",
        termAr: "الموقع الثابت",
        definition: {
          ar: "موقع ملفات جاهزة ترسل كما هي، دون قاعدة بيانات أو توليد عند الطلب.",
          en: "A site of ready files sent as they are, with no database or on-request generation.",
        },
      },
      {
        term: "Cache",
        termAr: "النسخة المخزنة مؤقتًا",
        definition: {
          ar: "نسخة يحتفظ بها المتصفح لتسريع الفتح، وقد تعرض نسخة قديمة بعد تعديل.",
          en: "A copy the browser keeps for faster opening, which may show an old version after an edit.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="UTF-8">\n    <!-- تجاوب مع عرض الهاتف -->\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>سارة — أول موقع لي</title>\n  </head>\n  <body>\n    <main>\n      <h1>أهلًا، أنا سارة وأتعلم تطوير الويب</h1>\n      <p>هذه أول صفحة أنشرها برابط حقيقي، وهدفي بناء مواقع عربية سريعة وجميلة.</p>\n      <h2>ما تعلمته في اليوم صفر</h2>\n      <ul>\n        <li>كيف يعمل الويب من الطلب إلى الشاشة</li>\n        <li>الملفات والمجلدات والطرفية</li>\n        <li>محرر VS Code وأدوات المطور</li>\n        <li>نشر صفحة حقيقية على GitHub Pages</li>\n      </ul>\n    </main>\n    <footer>صُنع بحماس في أول يوم تعلم.</footer>\n  </body>\n</html>',
    quiz: [
      {
        questionAr: "ما الاستضافة ببساطة؟",
        questionEn: "What is hosting, simply?",
        optionsAr: [
          "برنامج كتابة شيفرة",
          "مجلد على سطح مكتبك",
          "خادم دائم العمل يخزّن ملفات موقعك ويرسلها لمن يطلب رابطها",
          "نوع من المتصفحات",
        ],
        optionsEn: [
          "A code-writing program",
          "A folder on your desktop",
          "An always-on server storing your site files and sending them to link requesters",
          "A kind of browser",
        ],
        answer: 2,
        explanationAr:
          "لذلك يعمل موقعك وأنت نائم وجهازك مغلق: الملفات على خادم لا على حاسوبك.",
        explanationEn:
          "That is why your site works while you sleep and your computer is off: files sit on a server, not your machine.",
      },
      {
        questionAr: "نشرت على GitHub Pages وظهر 404. أول ما تتحقق منه؟",
        questionEn:
          "You published on GitHub Pages and got 404. What do you check first?",
        optionsAr: [
          "لون الصفحة",
          "سرعة الإنترنت عند الزائر",
          "اسم هاتفك",
          "أن الملف اسمه index.html تمامًا وأن النشر اكتمل",
        ],
        optionsEn: [
          "The page color",
          "The visitor's internet speed",
          "Your phone's name",
          "That the file is named exactly index.html and publishing finished",
        ],
        answer: 3,
        explanationAr:
          "حرف كبير واحد أو نشر غير مكتمل أشهر سببين لعطل 404 بعد النشر.",
        explanationEn:
          "One capital letter or unfinished publishing are the two most common causes of post-publish 404.",
      },
      {
        questionAr: "أي ملف لا يجب رفعه إلى مستودع عام أبدًا؟",
        questionEn: "Which file must never be uploaded to a public repository?",
        optionsAr: [
          "ملف فيه كلمة مرور قاعدة بياناتك",
          "index.html",
          "صورة شعار موقعك",
          "ملف CSS",
        ],
        optionsEn: [
          "A file containing your database password",
          "index.html",
          "Your site logo image",
          "A CSS file",
        ],
        answer: 0,
        explanationAr: "العام يقرأه أي شخص، وحذف السر لاحقًا لا يمحو نسخه.",
        explanationEn:
          "Anyone can read a public repository, and deleting a secret later does not erase its copies.",
      },
      {
        questionAr:
          "عدّلت صفحتك المنشورة وما زال المتصفح يعرض القديمة. الحل الأسرع؟",
        questionEn:
          "You edited your published page but the browser still shows the old one. The fastest fix?",
        optionsAr: [
          "حذف المستودع",
          "تحديث قوي Ctrl+F5 لتجاوز النسخة المخزنة",
          "تغيير اسم حسابك",
          "إغلاق الهاتف",
        ],
        optionsEn: [
          "Delete the repository",
          "Force-refresh with Ctrl+F5 to bypass the cached copy",
          "Change your account name",
          "Turn off the phone",
        ],
        answer: 1,
        explanationAr:
          "المتصفح يحتفظ بنسخة مؤقتة للتسريع؛ التحديث القوي يطلب أحدث نسخة من الخادم.",
        explanationEn:
          "The browser keeps a temporary copy for speed; force-refresh requests the newest version from the server.",
      },
    ],
  },
];
