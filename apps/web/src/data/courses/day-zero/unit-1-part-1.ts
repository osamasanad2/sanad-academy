import type { CourseLesson } from "@/data/course-types";

/**
 * «اليوم صفر» (Day Zero): short onboarding path taken before HTML.
 * Every term is explained in plain words at first use, examples start
 * easy and are explained line by line, and outputs are literal.
 */
export const dayZeroUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "how-the-web-works",
    titleAr:
      "كيف يعمل الويب؟ رحلة الصفحة من طلبك إلى شاشتك (How the Web Works)",
    titleEn: "How the Web Works: Your Page's Journey to Your Screen",
    summaryAr:
      "أول درس في «اليوم صفر» وقبل أي كورس آخر: الويب (Web) شبكة صفحات وخدمات تصلها بمتصفحك. ستفهم بأمثلة يومية ما المتصفح (Browser) والخادم (Server) والعنوان (URL) وبروتوكول نقل النص التشعبي (HTTP) ونظام أسماء النطاقات (DNS)، وتتتبع رحلة صفحة واحدة من كتابة عنوانها حتى ظهورها، لتدخل كورس HTML وأنت تعرف أين تعيش صفحتك ومن يرسلها.",
    summaryEn:
      "The first Day Zero lesson, before any other course: the web is a network of pages and services your browser reaches. With everyday examples you will understand the browser, the server, the URL, HTTP (HyperText Transfer Protocol), and DNS (Domain Name System), and trace one page's journey from typing its address to seeing it, so you enter the HTML course knowing where your page lives and who sends it.",
    duration: "45 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works",
    prerequisitesAr: [
      "لا شيء إطلاقًا: لا برمجة ولا أدوات ولا حسابات. هذا الدرس بداية البداية.",
      "متصفح على هاتفك أو حاسوبك يكفي لفتح أي صفحة وملاحظة عنوانها.",
    ],
    prerequisitesEn: [
      "Nothing at all: no programming, tools, or accounts. This lesson is the very beginning.",
      "A browser on your phone or computer is enough to open any page and notice its address.",
    ],
    objectivesAr: [
      "شرح الفرق بين العميل (Client) والخادم (Server) بمثال مطعم.",
      "تفكيك عنوان صفحة (URL) إلى أجزائه وقراءة كل جزء.",
      "تتبع رحلة طلب صفحة: DNS ثم HTTP ثم ملفات الصفحة ثم العرض.",
      "التمييز بين الإنترنت (Internet) والويب (Web) دون خلط.",
      "معرفة ما الذي ستصنعه أنت لاحقًا: ملفات يرسلها خادم ويعرضها متصفح.",
    ],
    objectivesEn: [
      "Explain client versus server with a restaurant example.",
      "Break a page address (URL) into its parts and read each part.",
      "Trace a page request: DNS, then HTTP, then the page files, then rendering.",
      "Distinguish the Internet from the Web without mixing them.",
      "Know what you will later build: files a server sends and a browser renders.",
    ],
    explanationAr: [
      "تخيّل مطعمًا: أنت تجلس وتطلب، والنادل يأخذ طلبك إلى المطبخ ويعود بالطبق. في الويب أنت العميل (Client) أي الطرف الذي يطلب، ومتصفحك (Browser) هو النادل الذي يحمل الطلب ويعرض النتيجة، والخادم (Server) هو المطبخ: حاسوب يعمل طوال الوقت في مكان ما، يخزّن ملفات الصفحات ويرسلها لمن يطلبها. كل صفحة تراها وصلتك بهذه الطريقة.",
      "الإنترنت (Internet) هو الطرق نفسها: شبكة عالمية من الأسلاك والأجهزة تنقل البيانات. الويب (Web) خدمة واحدة تسير فوق هذه الطرق، مثلما تسير سيارات كثيرة الأنواع على الطريق نفسه؛ البريد الإلكتروني ومكالمات الفيديو خدمات أخرى فوق الإنترنت وليست جزءًا من الويب. عندما تفتح صفحة فأنت تستخدم الويب عبر الإنترنت.",
      "لكل صفحة عنوان يسمى محدد موقع المورد (URL - Uniform Resource Locator). خذ هذا المثال: https://example.com/lessons/first.html — الجزء https هو البروتوكول أي لغة التفاهم، وexample.com هو اسم النطاق أي اسم الموقع، و/lessons/first.html هو المسار أي مكان الملف داخل الموقع، مثل اسم شارع ثم رقم بناية ثم رقم شقة.",
      "عند كتابة العنوان يسأل متصفحك أولًا نظام أسماء النطاقات (DNS - Domain Name System) وهو دفتر عناوين الإنترنت: ما الرقم الحقيقي لهذا الاسم؟ ثم يرسل طلبًا بلغة بروتوكول نقل النص التشعبي (HTTP - HyperText Transfer Protocol) إلى الخادم، فيرد الخادم بملفات الصفحة: ملف HTML يصف البنية، وملف CSS يصف المظهر، وربما ملف JavaScript يضيف التفاعل. حرف S في https يعني أن الاتصال مشفّر (Secure) فلا يقرأه من يعترض الطريق.",
    ],
    explanationEn: [
      "Imagine a restaurant: you sit and order, and a waiter carries your order to the kitchen and returns with the dish. On the web you are the client, the side that asks; your browser is the waiter that carries the request and shows the result; and the server is the kitchen: a computer running around the clock somewhere, storing page files and sending them to whoever asks. Every page you see reached you this way.",
      "The Internet is the roads themselves: a worldwide network of cables and devices moving data. The Web is one service travelling on those roads, just as many kinds of vehicles share one road; email and video calls are other services over the Internet, not part of the Web. Opening a page means using the Web over the Internet.",
      "Every page has an address called a URL (Uniform Resource Locator). Take https://example.com/lessons/first.html — https is the protocol, the language of the conversation; example.com is the domain name, the site's name; and /lessons/first.html is the path, the file's place inside the site, like a street name, then a building number, then a flat number.",
      "When you type the address, your browser first asks DNS (Domain Name System), the Internet's address book: what is this name's real number? Then it sends a request in HTTP (HyperText Transfer Protocol) to the server, which replies with the page files: an HTML file describing structure, a CSS file describing appearance, and perhaps a JavaScript file adding interaction. The S in https means the connection is encrypted (Secure), so nobody on the road can read it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أول نجاح في ثلاث دقائق — صفحة تراها الآن (Start here: first win)",
          en: "Start here: a first win in three minutes — a page you see now",
        },
        paragraphs: {
          ar: [
            "لا نبدأ بنظرية: جرّب المحرر الحي أسفل الدرس. فيه صفحة صغيرة كاملة. غيّر كلمة واحدة داخل العنوان ثم شغّل، وسترى النتيجة فورًا. هذا هو عملك القادم كله باختصار: تكتب ملفًا، والمتصفح يعرضه.",
            "شرح سطرًا سطرًا: (1) وسم العنوان الكبير h1 يفتح ويغلق حول النص، والوسم (Tag) تعليمة بين قوسين زاويين تخبر المتصفح بنوع المحتوى. (2) فقرة p فيها جملة عادية. (3) سطر فيه رابط a خاصيته href تحمل العنوان الذي يذهب إليه النقر. التعليقات العربية داخل الشيفرة تبدأ بـ <!-- وتنتهي بـ --> ولا تظهر في الصفحة.",
          ],
          en: [
            "We do not start with theory: try the live editor below this lesson. It holds a complete small page. Change one word in the heading, run it, and see the result instantly. That is your whole future job in miniature: you write a file, and the browser renders it.",
            "Line by line: (1) The big-heading tag h1 opens and closes around the text; a tag is an instruction in angle brackets telling the browser the content type. (2) A paragraph p holding a plain sentence. (3) A line with a link a whose href attribute carries the address a click goes to. Arabic comments inside code start with <!-- and end with --> and never appear on the page.",
          ],
        },
        code: {
          language: "html",
          snippet:
            '<!-- عنوان كبير يظهر أعلى الصفحة -->\n<h1>مرحبًا، أنا أتعلم الويب</h1>\n<!-- فقرة نص عادية -->\n<p>هذه أول صفحة أراها من شيفرتي.</p>\n<!-- رابط: href هو العنوان المقصود -->\n<a href="https://example.com">زر موقعًا تجريبيًا</a>',
          explanation: {
            ar: "ثلاثة عناصر فقط: عنوان وفقرة ورابط. غيّر أي نص وشغّل لترى أثره.",
            en: "Only three elements: a heading, a paragraph, and a link. Change any text and run to see the effect.",
          },
          expectedOutput:
            "مرحبًا، أنا أتعلم الويب\nهذه أول صفحة أراها من شيفرتي.\nزر موقعًا تجريبيًا (رابط قابل للنقر)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكسر شيئًا صغيرًا عمدًا (Break something small)",
            en: "Tip: break something small on purpose",
          },
          body: {
            ar: "احذف وسم الإغلاق </h1> وشغّل، ثم أعده. ملاحظة ما يتغير عند الكسر والإصلاح أسرع طريق لبناء الحدس، ولا شيء هنا يمكن أن يتعطل نهائيًا.",
            en: "Delete the closing tag </h1>, run, then put it back. Noticing what changes when you break and fix is the fastest way to build intuition, and nothing here can break permanently.",
          },
        },
      },
      {
        title: {
          ar: "رحلة الصفحة خطوة خطوة: من العنوان إلى الشاشة (The page journey)",
          en: "The page journey step by step: from address to screen",
        },
        paragraphs: {
          ar: [
            "تتبّع الرحلة كاملة: تكتب العنوان، فيسأل المتصفح DNS عن رقم الخادم، ثم يفتح اتصالًا مشفّرًا ويرسل طلب HTTP يقول فيه ببساطة: أعطني هذا الملف. يرد الخادم برقم حالة (Status Code) مثل 200 وتعني نجاحًا، أو 404 وتعني أن الملف غير موجود، ومع الرد يرسل ملف HTML. يقرأ المتصفح الملف فيجد إشارات إلى ملف CSS وصور، فيطلبها واحدًا واحدًا، ثم يرسم كل شيء على الشاشة؛ والرسم يسمى التصيير (Rendering).",
            "المحاكاة التفاعلية في هذا الدرس ترسم الرحلة نفسها: انقر كل محطة لترى عملها، ثم شغّل الخطوات لترى الطلب يسافر والرد يعود. احفظ الصورة الذهنية: طلب يذهب، وملفات تعود، ومتصفح يرسم. كل ما ستتعلمه لاحقًا تفاصيل داخل هذه الصورة.",
          ],
          en: [
            "Trace the full journey: you type the address, the browser asks DNS for the server's number, opens an encrypted connection, and sends an HTTP request that simply says: give me this file. The server replies with a status code such as 200 meaning success, or 404 meaning the file does not exist, and sends the HTML file with the reply. The browser reads it, finds references to a CSS file and images, requests them one by one, then draws everything on screen; that drawing is called rendering.",
            "This lesson's interactive simulation draws the same journey: click each station to see its job, then play the steps to watch the request travel and the reply return. Keep the mental picture: a request goes out, files come back, a browser draws. Everything you learn later is detail inside this picture.",
          ],
        },
        table: {
          title: {
            ar: "محطات رحلة الصفحة",
            en: "Stations of the page journey",
          },
          headers: {
            ar: ["المحطة", "ماذا يحدث؟", "مثال"],
            en: ["Station", "What happens?", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "العنوان (URL)",
                "تكتب عنوان الصفحة في المتصفح",
                "https://example.com/first.html",
              ],
              cellsEn: [
                "URL",
                "You type the page address in the browser",
                "https://example.com/first.html",
              ],
            },
            {
              cellsAr: [
                "DNS",
                "تحويل اسم الموقع إلى رقم الخادم",
                "example.com ← 93.184.215.14",
              ],
              cellsEn: [
                "DNS",
                "Turn the site name into the server's number",
                "example.com → 93.184.215.14",
              ],
            },
            {
              cellsAr: [
                "طلب HTTP",
                "المتصفح يطلب الملف من الخادم",
                "GET /first.html",
              ],
              cellsEn: [
                "HTTP request",
                "The browser asks the server for the file",
                "GET /first.html",
              ],
            },
            {
              cellsAr: [
                "رد الخادم",
                "رقم حالة وملفات الصفحة",
                "200 + ملف HTML وCSS",
              ],
              cellsEn: [
                "Server reply",
                "A status code plus the page files",
                "200 + HTML and CSS files",
              ],
            },
            {
              cellsAr: [
                "التصيير (Rendering)",
                "المتصفح يرسم الصفحة على الشاشة",
                "عنوان وفقرة ورابط يظهرون",
              ],
              cellsEn: [
                "Rendering",
                "The browser draws the page on screen",
                "Heading, paragraph, link appear",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من يصنع ماذا؟ HTML وCSS وJavaScript بلا تعقيد (Who does what?)",
          en: "Who does what? HTML, CSS, and JavaScript without complexity",
        },
        paragraphs: {
          ar: [
            "شبّه الصفحة ببيت: HTML هي الجدران والغرف أي البنية والمحتوى، وCSS هي الدهان والأثاث أي المظهر والألوان والمسافات، وJavaScript هي الكهرباء والأجهزة أي الحركة والتفاعل عند النقر والكتابة. في «اليوم صفر» تلمس الثلاثة لمسًا خفيفًا فقط؛ التعمق يأتي في كورساتها بالترتيب: HTML ثم CSS ثم JavaScript.",
            "قرار عملي من اليوم: عندما ترى صفحة جميلة فلا تسأل «كيف صُنعت كلها؟» بل اسأل ثلاثة أسئلة صغيرة: ما بنيتها؟ ما مظهرها؟ ما تفاعلها؟ تقسيم السؤال الكبير إلى أسئلة صغيرة هو أول مهارة مهنية ستتدرب عليها في كل مسارات المنصة.",
          ],
          en: [
            "Picture the page as a house: HTML is the walls and rooms, the structure and content; CSS is the paint and furniture, the appearance, colors, and spacing; JavaScript is the electricity and appliances, the movement and interaction on clicks and typing. In Day Zero you only touch all three lightly; depth comes in their courses in order: HTML, then CSS, then JavaScript.",
            "A practical decision from today: when you see a beautiful page, do not ask how was all of this made? Ask three small questions instead: what is its structure, its appearance, its interaction? Splitting a big question into small ones is the first professional skill you will practice across every path on the platform.",
          ],
        },
        code: {
          language: "html",
          snippet:
            "<!-- البنية: عنوان وفقرة وزر -->\n<h1>بيتي الأول على الويب</h1>\n<p>الجدران جاهزة، والدهان قادم في كورس CSS.</p>\n<!-- التفاعل: عند النقر تظهر رسالة -->\n<button onclick=\"alert('أهلًا بك!')\">انقرني</button>",
          explanation: {
            ar: "زر ينفّذ سطر JavaScript واحدًا عند النقر: إظهار رسالة. جرّبه في المحرر الحي.",
            en: "A button running one JavaScript line on click: showing a message. Try it in the live editor.",
          },
          expectedOutput:
            "بيتي الأول على الويب\nالجدران جاهزة، والدهان قادم في كورس CSS.\n[زر: انقرني] ← عند النقر تظهر رسالة «أهلًا بك!»",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: الإنترنت هو الويب (Internet ≠ Web)",
          en: "Common mistake: the Internet is the Web",
        },
        body: {
          ar: "الإنترنت الشبكة والطرق، والويب خدمة الصفحات فوقها. البريد والمكالمات تستخدم الإنترنت دون أن تكون صفحات ويب.",
          en: "The Internet is the network and roads; the Web is the page service on top. Email and calls use the Internet without being web pages.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تنبيه أمان: ابحث عن https قبل إدخال بياناتك (Check https first)",
          en: "Security note: check https before entering data",
        },
        body: {
          ar: "قبل كتابة كلمة مرور أو بيانات دفع تأكد أن العنوان يبدأ بـ https وأن اسم النطاق هو الموقع الحقيقي حرفيًا؛ التشابه في الاسم حيلة احتيال مشهورة.",
          en: "Before typing a password or payment details, confirm the address starts with https and the domain is exactly the real site; look-alike names are a famous fraud trick.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: توقّع ثم تحقق (Predict, then check)",
          en: "Exercise 1: predict, then check",
        },
        prompt: {
          ar: "في مثال الدرس الأول غيّر نص العنوان إلى اسمك، واكتب توقّعك لما سيظهر قبل التشغيل، ثم شغّل وقارن.",
          en: "In the first example, change the heading text to your name, write your prediction of what will appear before running, then run and compare.",
        },
        requirements: {
          ar: ["توقّع مكتوب قبل التشغيل.", "تغيير واحد فقط في كل مرة."],
          en: [
            "A written prediction before running.",
            "Only one change at a time.",
          ],
        },
        hint: {
          ar: "النص بين وسمي h1 هو ما يظهر عنوانًا.",
          en: "The text between the h1 tags is what appears as the heading.",
        },
      },
      {
        title: {
          ar: "تمرين 2: فكّك عنوانًا حقيقيًا (Break down a real URL)",
          en: "Exercise 2: break down a real URL",
        },
        prompt: {
          ar: "افتح أي موقع تعرفه وانسخ عنوانه، ثم حدّد: البروتوكول، واسم النطاق، والمسار. هل يبدأ بـ https؟",
          en: "Open any site you know, copy its address, then identify the protocol, the domain name, and the path. Does it start with https?",
        },
        hint: {
          ar: "المسار يبدأ من أول شرطة مائلة بعد اسم النطاق.",
          en: "The path starts at the first slash after the domain name.",
        },
      },
      {
        title: {
          ar: "تمرين 3: ابنِ بطاقتك الأولى (Build your first card)",
          en: "Exercise 3: build your first card",
        },
        prompt: {
          ar: "في المحرر الحي اصنع صفحة فيها عنوان باسمك، وفقرة عن هدفك من التعلم، ورابط لموقع تحبه، وزر يظهر رسالة ترحيب.",
          en: "In the live editor, build a page with a heading with your name, a paragraph about your learning goal, a link to a site you like, and a button showing a welcome message.",
        },
        requirements: {
          ar: [
            "عنوان وفقرة ورابط وزر يعمل.",
            "تعليق عربي واحد على الأقل داخل الشيفرة.",
          ],
          en: [
            "A working heading, paragraph, link, and button.",
            "At least one Arabic comment inside the code.",
          ],
        },
        solution: {
          language: "html",
          code: '<!-- بطاقتي الأولى -->\n<h1>سارة تتعلم الويب</h1>\n<p>هدفي بناء موقع لمتجر عائلتي.</p>\n<a href="https://example.com">موقع أحبه</a>\n<button onclick="alert(\'بدأنا!\')">ابدأ</button>',
          explanation: {
            ar: "أربعة عناصر بسيطة تصنع صفحة حقيقية قابلة للنقر والتفاعل.",
            en: "Four simple elements make a real clickable, interactive page.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أنت العميل، والمتصفح نادلك، والخادم مطبخ يرسل الملفات.",
      "الرحلة: عنوان ← DNS ← طلب HTTP ← ملفات ← تصيير على الشاشة.",
      "HTML للبنية، وCSS للمظهر، وJavaScript للتفاعل.",
    ],
    takeawaysEn: [
      "You are the client, the browser is your waiter, the server is a kitchen sending files.",
      "The journey: URL → DNS → HTTP request → files → rendering on screen.",
      "HTML for structure, CSS for appearance, JavaScript for interaction.",
    ],
    glossary: [
      {
        term: "Browser",
        termAr: "المتصفح",
        definition: {
          ar: "برنامج يطلب صفحات الويب ويعرضها، مثل Chrome وFirefox وSafari.",
          en: "A program that requests web pages and renders them, such as Chrome, Firefox, and Safari.",
        },
      },
      {
        term: "Server",
        termAr: "الخادم",
        definition: {
          ar: "حاسوب يعمل باستمرار ويخزّن ملفات المواقع ويرسلها لمن يطلبها.",
          en: "A computer running continuously that stores site files and sends them to whoever asks.",
        },
      },
      {
        term: "URL",
        termAr: "عنوان الصفحة",
        definition: {
          ar: "محدد موقع المورد: عنوان كامل لصفحة أو ملف على الويب.",
          en: "Uniform Resource Locator: the full address of a page or file on the web.",
        },
      },
      {
        term: "DNS",
        termAr: "نظام أسماء النطاقات",
        definition: {
          ar: "دفتر عناوين الإنترنت الذي يحوّل اسم الموقع إلى رقم الخادم.",
          en: "The Internet's address book, turning a site name into the server's number.",
        },
      },
      {
        term: "HTTP",
        termAr: "بروتوكول نقل النص التشعبي",
        definition: {
          ar: "لغة الطلب والرد بين المتصفح والخادم؛ وhttps نسختها المشفّرة.",
          en: "The request-and-reply language between browser and server; https is its encrypted form.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<!-- عنوان كبير يظهر أعلى الصفحة -->\n<h1>مرحبًا، أنا أتعلم الويب</h1>\n<!-- فقرة نص عادية -->\n<p>هذه أول صفحة أراها من شيفرتي.</p>\n<!-- رابط: href هو العنوان المقصود -->\n<a href="https://example.com">زر موقعًا تجريبيًا</a>',
    quiz: [
      {
        questionAr: "ما الفرق الصحيح بين الإنترنت والويب؟",
        questionEn:
          "What is the correct difference between the Internet and the Web?",
        optionsAr: [
          "هما الشيء نفسه تمامًا",
          "الويب أسرع من الإنترنت دائمًا",
          "الإنترنت للمتصفحات فقط",
          "الإنترنت الشبكة والطرق، والويب خدمة الصفحات فوقها",
        ],
        optionsEn: [
          "They are exactly the same thing",
          "The Web is always faster than the Internet",
          "The Internet is only for browsers",
          "The Internet is the network and roads; the Web is the page service on top",
        ],
        answer: 3,
        explanationAr:
          "البريد والمكالمات تسير على الإنترنت دون أن تكون صفحات ويب، فالويب خدمة واحدة فوق الشبكة.",
        explanationEn:
          "Email and calls travel over the Internet without being web pages, so the Web is one service on the network.",
      },
      {
        questionAr:
          "في العنوان https://example.com/lessons/first.html ما الجزء example.com؟",
        questionEn:
          "In https://example.com/lessons/first.html, what is example.com?",
        optionsAr: [
          "البروتوكول",
          "المسار داخل الموقع",
          "اسم النطاق",
          "رقم الحالة",
        ],
        optionsEn: [
          "The protocol",
          "The path inside the site",
          "The domain name",
          "The status code",
        ],
        answer: 2,
        explanationAr:
          "https البروتوكول، وexample.com اسم النطاق، و/lessons/first.html المسار.",
        explanationEn:
          "https is the protocol, example.com the domain name, and /lessons/first.html the path.",
      },
      {
        questionAr: "ماذا يفعل DNS عندما تكتب عنوان موقع؟",
        questionEn: "What does DNS do when you type a site address?",
        optionsAr: [
          "يحوّل اسم الموقع إلى رقم الخادم",
          "يرسم الصفحة على الشاشة",
          "يخزّن كلمة مرورك",
          "يترجم الصفحة إلى العربية",
        ],
        optionsEn: [
          "Turns the site name into the server's number",
          "Draws the page on screen",
          "Stores your password",
          "Translates the page into Arabic",
        ],
        answer: 0,
        explanationAr:
          "DNS دفتر العناوين: الاسم الذي تحفظه أنت يقابله رقم يفهمه الحاسوب.",
        explanationEn:
          "DNS is the address book: the name you remember maps to a number computers understand.",
      },
      {
        questionAr: "ردّ الخادم برقم 404. ماذا يعني ذلك غالبًا؟",
        questionEn: "The server replied with 404. What does that usually mean?",
        optionsAr: [
          "نجاح الطلب",
          "الاتصال مشفّر",
          "الملف المطلوب غير موجود",
          "المتصفح يحتاج تحديثًا",
        ],
        optionsEn: [
          "The request succeeded",
          "The connection is encrypted",
          "The requested file does not exist",
          "The browser needs an update",
        ],
        answer: 2,
        explanationAr:
          "200 تعني نجاحًا، و404 تعني أن الخادم لم يجد الملف في المسار المطلوب.",
        explanationEn:
          "200 means success; 404 means the server could not find the file at the requested path.",
      },
    ],
  },
  {
    slug: "files-and-terminal",
    titleAr:
      "الملفات والمجلدات والطرفية: بيتك الرقمي ولوحة أوامره (Files and Terminal)",
    titleEn:
      "Files, Folders, and the Terminal: Your Digital Home and Its Command Board",
    summaryAr:
      "الدرس الثاني في «اليوم صفر»: كل مشروع ستبنيه ملفات داخل مجلدات. ستفهم الفرق بين الملف (File) والمجلد (Folder) وامتداد الملف (Extension) والمسار (Path)، ثم تفتح الطرفية (Terminal) وتستخدم أوامرها الأولى الآمنة لعرض مكانك وإنشاء مجلد مشروعك الأول، على ويندوز وماك ولينكس، دون خوف ودون حذف أي شيء.",
    summaryEn:
      "Day Zero lesson two: every project you build is files inside folders. You will understand file versus folder, file extensions, and paths, then open the terminal and use its first safe commands to see where you are and create your first project folder, on Windows, macOS, and Linux, without fear and without deleting anything.",
    duration: "50 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line",
    prerequisitesAr: [
      "الدرس السابق: كيف يعمل الويب؟",
      "حاسوب ويندوز أو ماك أو لينكس؛ الهاتف وحده لا يكفي لهذا الدرس.",
    ],
    prerequisitesEn: [
      "The previous lesson: How the Web Works.",
      "A Windows, macOS, or Linux computer; a phone alone is not enough for this lesson.",
    ],
    objectivesAr: [
      "التمييز بين ملف ومجلد وامتداد، وقراءة مسار ملف كامل.",
      "تنظيم مجلد مشروع واحد نظيف بدل ملفات مبعثرة على سطح المكتب.",
      "فتح الطرفية على نظامك ومعرفة أين تقف فيها.",
      "استخدام أوامر آمنة: عرض المكان، سرد المحتويات، إنشاء مجلد، الدخول إليه.",
      "معرفة قاعدة الأمان: لا تلصق أوامر لا تفهمها من الإنترنت.",
    ],
    objectivesEn: [
      "Distinguish file, folder, and extension, and read a full file path.",
      "Organize one clean project folder instead of scattered desktop files.",
      "Open the terminal on your system and know where you stand in it.",
      "Use safe commands: show location, list contents, create a folder, enter it.",
      "Know the safety rule: never paste commands you do not understand from the internet.",
    ],
    explanationAr: [
      "الملف (File) وحدة تخزين واحدة لها اسم ومحتوى: صورة، أو مستند، أو صفحة ويب. المجلد (Folder) حاوية تجمع ملفات ومجلدات أخرى، مثل درج فيه أوراق وأدراج أصغر. امتداد الملف (Extension) هو الحروف بعد النقطة الأخيرة في الاسم، مثل .html و.css و.png، وهو يخبر النظام بنوع المحتوى والبرنامج المناسب لفتحه؛ صفحة الويب ملف امتداده .html مهما كان اسمها قبله.",
      "المسار (Path) هو عنوان الملف الكامل داخل جهازك، مثل: C:\\Users\\Sara\\projects\\my-site\\index.html على ويندوز، أو /home/sara/projects/my-site/index.html على لينكس وماك. اقرأه من اليسار: قرص أو جذر، ثم مجلد داخل مجلد، حتى تصل الملف. عندما يقول لك خطأ لاحقًا «الملف غير موجود» فالسبب غالبًا مسار خاطئ أو اسم مختلف بحرف واحد.",
      "الطرفية (Terminal) نافذة تكتب فيها أوامر نصية بدل النقر، فينفّذها نظام التشغيل فورًا ويطبع النتيجة. ليست للمحترفين فقط؛ هي أسرع طريقة لتشغيل أدوات التطوير التي ستستخدمها في كل مسار: إنشاء مشروع، تشغيل خادم محلي، وحفظ نسخ من عملك. على ويندوز افتح «PowerShell» من قائمة ابدأ، وعلى ماك افتح «Terminal» من البحث، وعلى لينكس غالبًا باختصار Ctrl+Alt+T.",
      "قاعدة ذهبية قبل أول أمر: الطرفية تنفّذ ما تكتبه حرفيًا دون سؤال «هل أنت متأكد؟» في أوامر كثيرة، لذلك لا تلصق أبدًا أمرًا من موقع لا تفهم كل كلمة فيه، وخصوصًا أوامر الحذف. أوامر هذا الدرس آمنة كلها: تعرض وتنشئ مجلدًا جديدًا فقط، ولا تحذف ولا تعدّل ملفات موجودة.",
    ],
    explanationEn: [
      "A file is one storage unit with a name and content: a photo, a document, a web page. A folder is a container grouping files and other folders, like a drawer holding papers and smaller drawers. The file extension is the letters after the last dot in the name, such as .html, .css, and .png, telling the system the content type and which program opens it; a web page is a file whose extension is .html whatever its name before that.",
      "The path is the file's full address inside your computer, such as C:\\Users\\Sara\\projects\\my-site\\index.html on Windows, or /home/sara/projects/my-site/index.html on Linux and macOS. Read it left to right: a drive or root, then folder inside folder, until you reach the file. When an error later says file not found, the cause is usually a wrong path or a name differing by one letter.",
      "The terminal is a window where you type text commands instead of clicking; the operating system runs them immediately and prints the result. It is not only for professionals; it is the fastest way to run the development tools you will use in every path: creating a project, running a local server, saving versions of your work. On Windows open PowerShell from the Start menu, on macOS open Terminal from search, and on Linux usually with Ctrl+Alt+T.",
      "A golden rule before your first command: the terminal executes exactly what you type, often without asking are you sure, so never paste a command from a site unless you understand every word, especially deletion commands. Every command in this lesson is safe: they only display and create one new folder, deleting and modifying nothing existing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أنشئ بيت مشروعك الأول (Start here: create your project home)",
          en: "Start here: create your first project home",
        },
        paragraphs: {
          ar: [
            "أول نجاح عملي: مجلد واحد اسمه projects داخل مجلدك الشخصي، وداخله مجلد my-site لموقعك الأول. أنشئهما بالنقر إن شئت، أو بالأوامر أسفل. أسماء المجلدات والملفات في المشاريع تكون بحروف إنجليزية صغيرة وشرطات بدل المسافات، مثل my-site وindex.html، لأن المسافات والحروف العربية في الأسماء تسبب مشاكل في أدوات كثيرة وروابط الويب.",
            "شرح الأوامر سطرًا سطرًا: (1) pwd تعني «اطبع مجلد العمل الحالي» أي أين تقف الآن. (2) ls تسرد محتويات المجلد الحالي. (3) mkdir projects تنشئ مجلدًا جديدًا اسمه projects. (4) cd projects تدخل إليه. (5) mkdir my-site ثم cd my-site يصنعان بيت الموقع ويدخلانك إليه. على ويندوز PowerShell تعمل الأوامر نفسها تقريبًا.",
          ],
          en: [
            "First practical win: one folder named projects inside your personal folder, and inside it a my-site folder for your first website. Create them by clicking if you like, or with the commands below. Project folder and file names use small English letters and dashes instead of spaces, like my-site and index.html, because spaces and Arabic letters in names cause trouble in many tools and web links.",
            "Commands line by line: (1) pwd means print working directory, where you stand now. (2) ls lists the current folder's contents. (3) mkdir projects creates a new folder named projects. (4) cd projects enters it. (5) mkdir my-site then cd my-site make the site's home and take you inside. On Windows PowerShell nearly the same commands work.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# أين أقف الآن؟\npwd\n# ما الذي حولي؟\nls\n# أنشئ مجلد المشاريع وادخله\nmkdir projects\ncd projects\n# أنشئ مجلد موقعي الأول وادخله\nmkdir my-site\ncd my-site\npwd",
          explanation: {
            ar: "أوامر آمنة: عرض وإنشاء مجلدات جديدة فقط. التعليق يبدأ بـ # ولا ينفّذ.",
            en: "Safe commands: display and create new folders only. A comment starts with # and does not run.",
          },
          expectedOutput:
            "/home/sara\nDesktop  Documents  Downloads\n/home/sara/projects/my-site",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: السهم لأعلى يعيد أمرك السابق (Up arrow repeats)",
            en: "Tip: the up arrow repeats your last command",
          },
          body: {
            ar: "اضغط سهم الأعلى في الطرفية لاسترجاع أوامرك السابقة بدل كتابتها من جديد، واضغط Tab لإكمال أسماء المجلدات تلقائيًا.",
            en: "Press the up arrow in the terminal to recall previous commands instead of retyping, and Tab to auto-complete folder names.",
          },
        },
      },
      {
        title: {
          ar: "اقرأ المسار كما تقرأ عنوان بيت (Read a path like a home address)",
          en: "Read a path like a home address",
        },
        paragraphs: {
          ar: [
            "خذ المسار /home/sara/projects/my-site/index.html وفكّكه: الشرطة الأولى هي الجذر أي بداية الشجرة، ثم home مجلد المستخدمين، ثم sara مجلدك الشخصي، ثم projects، ثم my-site، وأخيرًا الملف index.html. اسم index.html تقليد عالمي: الصفحة الرئيسية لأي موقع، والخادم يرسلها تلقائيًا عند طلب المجلد نفسه.",
            "مساران يختصران عليك كثيرًا: النقطة الواحدة . تعني «المجلد الحالي»، والنقطتان .. تعنيان «المجلد الأب» أي خطوة للخلف، فالأمر cd .. يصعد بك مستوى. وعلامة ~ تعني مجلدك الشخصي أينما كنت. بهذه الرموز الثلاثة تتنقل في جهازك كله دون كتابة مسارات طويلة.",
          ],
          en: [
            "Take the path /home/sara/projects/my-site/index.html and break it down: the first slash is the root, the start of the tree; then home, the users folder; then sara, your personal folder; then projects, then my-site, and finally the file index.html. The name index.html is a worldwide convention: any site's home page, which the server sends automatically when the folder itself is requested.",
            "Two shortcuts save you a lot: a single dot . means the current folder, and two dots .. mean the parent folder, one step back, so cd .. moves you up a level. The ~ sign means your personal folder wherever you are. With these three symbols you can move around your whole computer without typing long paths.",
          ],
        },
        table: {
          title: {
            ar: "أوامر الطرفية الأولى الآمنة",
            en: "Your first safe terminal commands",
          },
          headers: {
            ar: ["الأمر", "معناه", "مثال ومخرجاته الحرفية"],
            en: ["Command", "Meaning", "Example and its literal output"],
          },
          rows: [
            {
              cellsAr: [
                "pwd",
                "أين أقف الآن؟",
                "pwd ← /home/sara/projects/my-site",
              ],
              cellsEn: [
                "pwd",
                "Where am I now?",
                "pwd → /home/sara/projects/my-site",
              ],
            },
            {
              cellsAr: [
                "ls",
                "سرد محتويات المجلد الحالي",
                "ls ← index.html  images",
              ],
              cellsEn: [
                "ls",
                "List current folder contents",
                "ls → index.html  images",
              ],
            },
            {
              cellsAr: [
                "cd my-site",
                "الدخول إلى مجلد",
                "cd my-site ثم pwd يظهر المسار الجديد",
              ],
              cellsEn: [
                "cd my-site",
                "Enter a folder",
                "cd my-site, then pwd shows the new path",
              ],
            },
            {
              cellsAr: [
                "cd ..",
                "الصعود إلى المجلد الأب",
                "من my-site إلى projects",
              ],
              cellsEn: [
                "cd ..",
                "Go up to the parent folder",
                "From my-site to projects",
              ],
            },
            {
              cellsAr: [
                "mkdir notes",
                "إنشاء مجلد جديد",
                "يظهر notes عند تشغيل ls",
              ],
              cellsEn: [
                "mkdir notes",
                "Create a new folder",
                "notes appears when you run ls",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "صفحة داخل مجلدك: ملف index.html الأول (Your first index.html)",
          en: "A page inside your folder: your first index.html",
        },
        paragraphs: {
          ar: [
            "الآن ضع صفحة حقيقية في بيتها: داخل my-site أنشئ ملفًا اسمه index.html واكتب فيه الشيفرة أسفل، ثم انقر الملف نقرًا مزدوجًا فيفتح في متصفحك. لاحظ العنوان: يبدأ بـ file:// لأنه ملف على جهازك لا خادم على الويب بعد؛ النشر الحقيقي برابط يشاركه العالم يأتي في الدرس الرابع.",
            'شرح سطرًا سطرًا: (1) <!DOCTYPE html> يخبر المتصفح أن هذا مستند HTML حديث. (2) وسم html مع lang="ar" وdir="rtl" يعلن أن اللغة عربية والاتجاه من اليمين لليسار. (3) قسم head معلومات عن الصفحة لا تظهر، وفيه meta charset="UTF-8" لعرض العربية سليمًا وعنوان التبويب title. (4) قسم body هو ما يراه الزائر فعلًا.',
          ],
          en: [
            "Now put a real page in its home: inside my-site create a file named index.html, write the code below in it, then double-click the file to open it in your browser. Notice the address: it starts with file:// because it is a file on your computer, not a web server yet; real publishing with a shareable link comes in lesson four.",
            'Line by line: (1) <!DOCTYPE html> tells the browser this is a modern HTML document. (2) The html tag with lang="ar" and dir="rtl" declares Arabic language and right-to-left direction. (3) The head section holds information about the page that does not appear, including meta charset="UTF-8" for correct Arabic display and the tab title. (4) The body section is what the visitor actually sees.',
          ],
        },
        code: {
          language: "html",
          snippet:
            '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="UTF-8">\n    <title>موقعي الأول</title>\n  </head>\n  <body>\n    <!-- ما يراه الزائر -->\n    <h1>أهلًا بكم في موقعي</h1>\n    <p>هذه الصفحة ملف على حاسوبي الآن، وقريبًا على الويب.</p>\n  </body>\n</html>',
          explanation: {
            ar: "هيكل صفحة كامل في أحد عشر سطرًا. احفظه باسم index.html وافتحه بالمتصفح.",
            en: "A complete page skeleton in eleven lines. Save it as index.html and open it in the browser.",
          },
          expectedOutput:
            "تبويب المتصفح: موقعي الأول\nأهلًا بكم في موقعي\nهذه الصفحة ملف على حاسوبي الآن، وقريبًا على الويب.",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: index.html.txt (Hidden extension)",
          en: "Common mistake: index.html.txt",
        },
        body: {
          ar: "بعض الأنظمة تخفي الامتدادات، فيحفظ محرر النصوص ملفك باسم index.html.txt فيفتح نصًا عاديًا لا صفحة. فعّل إظهار امتدادات الملفات، واحفظ دائمًا من محرر شيفرة كما في الدرس التالي.",
          en: "Some systems hide extensions, so a text editor saves your file as index.html.txt and it opens as plain text, not a page. Show file extensions, and always save from a code editor as in the next lesson.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تنبيه أمان: لا تلصق أوامر لا تفهمها (Never paste unknown commands)",
          en: "Security note: never paste commands you do not understand",
        },
        body: {
          ar: "أمر واحد ملصوق من موقع مجهول قد يحذف ملفاتك أو يثبّت برمجية خبيثة. اقرأ كل كلمة، واسأل عن معناها، وابدأ بأوامر العرض الآمنة فقط.",
          en: "One command pasted from an unknown site can delete your files or install malware. Read every word, ask what it means, and start with safe display commands only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: توقّع المخرجات (Predict the output)",
          en: "Exercise 1: predict the output",
        },
        prompt: {
          ar: "أنت داخل /home/sara/projects/my-site ونفّذت cd .. ثم pwd. توقّع المخرجات الحرفية قبل التنفيذ، ثم تحقق.",
          en: "You are inside /home/sara/projects/my-site and run cd .. then pwd. Predict the literal output before running, then check.",
        },
        hint: {
          ar: "النقطتان تعنيان المجلد الأب: خطوة واحدة للخلف.",
          en: "Two dots mean the parent folder: one step back.",
        },
        solution: {
          language: "bash",
          code: "cd ..\npwd\n# المخرجات الحرفية:\n# /home/sara/projects",
          explanation: {
            ar: "صعدت من my-site إلى أبيه projects.",
            en: "You moved up from my-site to its parent projects.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أصلح اسم الملف (Fix the file name)",
          en: "Exercise 2: fix the file name",
        },
        prompt: {
          ar: "ملف صفحتك اسمه My Page.HTML.txt ولا يفتح صفحة. ما المشاكل الثلاث في الاسم؟ وما الاسم الصحيح؟",
          en: "Your page file is named My Page.HTML.txt and does not open as a page. What are the three problems in the name, and what is the correct name?",
        },
        hint: {
          ar: "مسافة، وحروف كبيرة، وامتداد مزدوج.",
          en: "A space, capital letters, and a double extension.",
        },
      },
      {
        title: {
          ar: "تمرين 3: ابنِ هيكل مشروعك (Build your project structure)",
          en: "Exercise 3: build your project structure",
        },
        prompt: {
          ar: "بالطرفية أنشئ داخل my-site مجلدين: images للصور وnotes للملاحظات، ثم سرد المحتويات بـ ls وتأكد من ظهورهما مع index.html.",
          en: "In the terminal, create two folders inside my-site: images for pictures and notes for notes, then list contents with ls and confirm they appear beside index.html.",
        },
        requirements: {
          ar: [
            "أمرا mkdir منفصلان أو أمر واحد بمجلدين.",
            "مخرجات ls تظهر المجلدين والملف.",
          ],
          en: [
            "Two mkdir commands or one command with two folders.",
            "ls output showing both folders and the file.",
          ],
        },
        solution: {
          language: "bash",
          code: "mkdir images\nmkdir notes\nls\n# المخرجات الحرفية:\n# images  index.html  notes",
          explanation: {
            ar: "هيكل نظيف من أول يوم يوفر عليك فوضى لاحقة.",
            en: "A clean structure from day one saves later chaos.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروعك ملفات داخل مجلدات، والامتداد يعلن نوع كل ملف.",
      "المسار عنوان الملف الكامل؛ اقرأه مجلدًا مجلدًا حتى الملف.",
      "الطرفية تنفّذ حرفيًا: أوامر آمنة أولًا، ولا لصق لما لا تفهمه.",
    ],
    takeawaysEn: [
      "Your project is files inside folders, and the extension declares each file's type.",
      "A path is the file's full address; read it folder by folder to the file.",
      "The terminal executes literally: safe commands first, never paste what you do not understand.",
    ],
    glossary: [
      {
        term: "File",
        termAr: "الملف",
        definition: {
          ar: "وحدة تخزين واحدة لها اسم ومحتوى وامتداد يعلن نوعها.",
          en: "One storage unit with a name, content, and an extension declaring its type.",
        },
      },
      {
        term: "Folder",
        termAr: "المجلد",
        definition: {
          ar: "حاوية تجمع ملفات ومجلدات أخرى لتنظيمها.",
          en: "A container grouping files and other folders to organize them.",
        },
      },
      {
        term: "Path",
        termAr: "المسار",
        definition: {
          ar: "العنوان الكامل لملف أو مجلد داخل الجهاز.",
          en: "The full address of a file or folder inside the computer.",
        },
      },
      {
        term: "Terminal",
        termAr: "الطرفية",
        definition: {
          ar: "نافذة أوامر نصية ينفّذها نظام التشغيل فورًا.",
          en: "A text-command window the operating system executes immediately.",
        },
      },
      {
        term: "Extension",
        termAr: "امتداد الملف",
        definition: {
          ar: "الحروف بعد النقطة الأخيرة في اسم الملف، مثل .html.",
          en: "The letters after the last dot in a file name, such as .html.",
        },
      },
    ],
    playgroundMode: "html",
    code: '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n  <head>\n    <meta charset="UTF-8">\n    <title>موقعي الأول</title>\n  </head>\n  <body>\n    <!-- ما يراه الزائر -->\n    <h1>أهلًا بكم في موقعي</h1>\n    <p>هذه الصفحة ملف على حاسوبي الآن، وقريبًا على الويب.</p>\n  </body>\n</html>',
    quiz: [
      {
        questionAr: "ما الذي يخبر النظام أن ملفًا ما صفحة ويب؟",
        questionEn: "What tells the system a file is a web page?",
        optionsAr: [
          "حجمه الكبير",
          "لون أيقونته",
          "مكانه على سطح المكتب",
          "امتداده .html",
        ],
        optionsEn: [
          "Its large size",
          "Its icon color",
          "Its place on the desktop",
          "Its .html extension",
        ],
        answer: 3,
        explanationAr:
          "الامتداد بعد النقطة الأخيرة يعلن نوع المحتوى والبرنامج المناسب.",
        explanationEn:
          "The extension after the last dot declares the content type and suitable program.",
      },
      {
        questionAr:
          "أنت داخل مجلد my-site ونفّذت cd .. ثم pwd، وكان المسار قبلها /home/sara/projects/my-site. ما المخرجات؟",
        questionEn:
          "Inside my-site you run cd .. then pwd; the path before was /home/sara/projects/my-site. What is the output?",
        optionsAr: [
          "/home/sara",
          "/home/sara/projects",
          "/home/sara/projects/my-site",
          "خطأ دائمًا",
        ],
        optionsEn: [
          "/home/sara",
          "/home/sara/projects",
          "/home/sara/projects/my-site",
          "Always an error",
        ],
        answer: 1,
        explanationAr: "النقطتان خطوة واحدة للأب: من my-site إلى projects.",
        explanationEn:
          "Two dots are one step to the parent: from my-site to projects.",
      },
      {
        questionAr: "أي اسم ملف هو الأفضل لصفحة رئيسية في مشروع؟",
        questionEn: "Which file name is best for a project's home page?",
        optionsAr: [
          "My Page.HTML.txt",
          "صفحة رئيسية.html",
          "index.html",
          "index .html",
        ],
        optionsEn: [
          "My Page.HTML.txt",
          "صفحة رئيسية.html",
          "index.html",
          "index .html",
        ],
        answer: 2,
        explanationAr:
          "index.html تقليد عالمي بلا مسافات ولا امتداد مزدوج، والخادم يرسله تلقائيًا.",
        explanationEn:
          "index.html is the worldwide convention with no spaces or double extension, sent automatically by servers.",
      },
      {
        questionAr:
          "وجدت في موقع مجهول أمرًا طويلًا يطلب لصقه في الطرفية لتسريع جهازك. التصرف الصحيح؟",
        questionEn:
          "An unknown site gives a long command to paste into the terminal to speed up your computer. The right move?",
        optionsAr: [
          "قراءة كل كلمة وفهمها قبل أي تنفيذ، ورفض ما لا تفهمه",
          "لصقه فورًا فالطرفية آمنة دائمًا",
          "لصقه مرتين للتأكد",
          "تشغيله على هاتفك أولًا",
        ],
        optionsEn: [
          "Read and understand every word before running anything, and refuse what you do not understand",
          "Paste it at once; the terminal is always safe",
          "Paste it twice to be sure",
          "Run it on your phone first",
        ],
        answer: 0,
        explanationAr:
          "الطرفية تنفّذ حرفيًا دون سؤال غالبًا؛ أمر مجهول قد يحذف أو يثبّت خبيثًا.",
        explanationEn:
          "The terminal executes literally, often without asking; an unknown command can delete or install malware.",
      },
    ],
  },
];
