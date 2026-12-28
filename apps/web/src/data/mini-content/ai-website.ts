import type { MiniLessonBody } from "./types";

// Full written bodies for the "AI Website" intensive program, expanded
// beyond the lesson videos: idea and free tools, building by chatting,
// and publishing for free — all from a phone, with no laptop and no budget.

export const aiWebsiteBodies: Record<string, MiniLessonBody> = {
  intro: {
    explanationAr: [
      "قبل سنوات قليلة كان بناء موقع إلكتروني يتطلب حاسوبًا وبرامج مدفوعة أو مطورًا محترفًا، أما اليوم فقد تغيرت المعادلة جذريًا: مساعد ذكاء اصطناعي يكتب الكود بناءً على وصفك باللغة الطبيعية، ومنصات استضافة تنشر موقعك مجانًا برابط حقيقي يعمل على أي جهاز، وكل ذلك يمكن إنجازه من هاتفك وحده. هذا البرنامج المكثف يأخذك في رحلة قصيرة ومركزة من ثلاث محطات: اختيار فكرة قابلة للنجاح وأدوات مجانية تكفيك فعلًا، ثم بناء الموقع بالمحادثة مرحلة بعد مرحلة، ثم نشره مجانًا ومشاركته لجلب أول الزوار الحقيقيين. النتيجة في نهاية البرنامج ليست معلومات نظرية تنساها، بل موقع حي برابط تستطيع إرساله لأي شخص في العالم.",
      "من المهم أن تدخل هذا البرنامج بتوقعات صحيحة: الذكاء الاصطناعي يختصر عليك كتابة الكود من الصفر، لكنه لا يغني عن قراراتك أنت؛ فأنت من يختار الفكرة والجمهور، وأنت من يزود المحتوى الحقيقي، وأنت من يراجع النتيجة ويحكم على جودتها ويطلب التعديلات. المواقع التي سنبنيها هنا هي مواقع ثابتة في الأساس — صفحات تعرض محتوى كالخدمات والمنتجات والسيرة الذاتية والأدلة المحلية — وهي النوع الأنسب للبداية لأنه سريع وآمن ومجاني الاستضافة بالكامل. أما المتاجر الكبيرة بأنظمة دفع وحسابات مستخدمين وقواعد بيانات معقدة فهي مرحلة لاحقة تتطلب تعمقًا أكبر، وستجد طريقها في كورسات أكاديمية سند الكاملة بعد أن تتقن أساسيات هذا البرنامج.",
    ],
    explanationEn: [
      "Only a few years ago, building a website required a computer, paid software, or a professional developer. Today the equation has changed completely: an AI assistant writes the code from your plain-language description, and hosting platforms publish your site for free with a real link that works on any device — all of it doable from your phone alone. This intensive program takes you through three focused stops: choosing a viable idea and free tools that genuinely suffice, building the site by chatting stage by stage, then publishing it for free and sharing it to attract your first real visitors. By the end you will not hold forgettable theory; you will hold a live website with a link you can send to anyone in the world.",
      "Enter this program with the right expectations: AI saves you from writing code from scratch, but it does not replace your decisions. You choose the idea and the audience, you supply the real content, and you review the result, judge its quality, and request changes. The sites we build here are essentially static sites — pages presenting content such as services, products, a portfolio, or a local guide — which is the ideal starting point because it is fast, secure, and completely free to host. Large stores with payment systems, user accounts, and complex databases are a later stage requiring deeper study, and you will find that path in Sanad Academy's full courses once you master this program's foundations.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "ساعدني أختار فكرة موقع واحد أبنيه هذا الأسبوع من جوالي: اسألني عن مهارتي وجمهوري، ثم اقترح ٣ أفكار مرتبة من الأسهل، مع أول صفحة أبنيها في كل فكرة.",
      textEn: "Help me pick one website idea to build this week from my phone: ask about my skill and audience, then suggest 3 ideas ranked easiest-first, with the first page to build for each.",
    },
    sections: [
      {
        headingAr: "لماذا يكفي هاتفك وحده للبداية؟",
        headingEn: "Why is your phone alone enough to start?",
        paragraphsAr: [
          "السبب أن العمل الثقيل لم يعد يحدث على جهازك أصلًا: نموذج الذكاء الاصطناعي يعمل على خوادم الشركة المزودة ويكتب الكود هناك، والاستضافة المجانية تشغّل موقعك على خوادمها هي، ودور هاتفك يقتصر على كتابة الطلبات ومراجعة النتائج ورفع الملفات، وهي مهام خفيفة يقوم بها أي هاتف حديث بسهولة. حتى تحرير الكود نفسه عند الحاجة يمكن أن يتم من المتصفح عبر محررات سحابية مثل واجهة GitHub على الويب، دون تثبيت أي برنامج.",
          "بل إن البدء من الهاتف يمنحك ميزة خفية: أنت تبني وتراجع على الشاشة نفسها التي سيستخدمها أغلب زوارك، فتكتشف فورًا إن كان النص صغيرًا أو الزر بعيدًا عن الإبهام أو الصفحة بطيئة على اتصال عادي. المواقع اليوم تُزار في معظمها من الهواتف، فمن يبني من هاتفه يرى الحقيقة كما يراها جمهوره منذ اليوم الأول، بدل أن يكتشف المشاكل بعد النشر.",
        ],
        paragraphsEn: [
          "The reason is that the heavy work no longer happens on your device at all: the AI model runs on the provider's servers and writes the code there, free hosting runs your site on its own servers, and your phone's role is limited to writing requests, reviewing results, and uploading files — light tasks any modern phone handles easily. Even editing code when needed can happen in the browser through cloud editors such as GitHub's web interface, with nothing to install.",
          "Starting from a phone even gives you a hidden advantage: you build and review on the very screen most of your visitors will use, so you immediately notice if text is too small, a button is out of thumb reach, or the page is slow on an ordinary connection. Most website visits today come from phones, so building from your phone means seeing the truth as your audience sees it from day one, instead of discovering problems after publishing.",
        ],
      },
      {
        headingAr: "خريطة البرنامج: ثلاث محطات ونتيجة واحدة",
        headingEn: "The program map: three stops, one result",
        paragraphsAr: [
          "المحطة الأولى هي الفكرة والأدوات: تتعلم كيف تختار فكرة تخدم جمهورًا تعرفه وتحل مشكلة واحدة بوضوح، وتتعرف على عدتك المجانية كاملة — مساعد ذكاء اصطناعي للبناء، وحساب GitHub لحفظ الكود، واستضافة مجانية للنشر، ومصادر صور مجانية — ثم تلخص كل ذلك في خطة من صفحة واحدة تكون بوصلتك طوال البناء. هذه المحطة تبدو بسيطة لكنها تحسم نجاح المشروع؛ فأغلب المواقع التي تموت لا تموت بسبب الكود، بل بسبب فكرة غامضة أو جمهور غير معروف.",
          "المحطة الثانية هي البناء بالمحادثة على أربع مراحل منفصلة: الهيكل والأقسام أولًا، ثم المحتوى الحقيقي بنصوصك وصورك، ثم التصميم والألوان والتجاوب مع الشاشات، ثم مراجعة الجودة والسرعة قبل النشر. والمحطة الثالثة هي النشر المجاني برابط حقيقي، واختباره بنفسك صفحة صفحة، ثم مشاركته بقصة وقيمة ودعوة واضحة لجلب أول الزوار، وجمع ملاحظاتهم لتحسين الموقع أسبوعيًا. كل درس ينتهي بتمرين تطبقه فورًا على مشروعك أنت، فتتقدم الدروس وموقعك معًا خطوة بخطوة.",
        ],
        paragraphsEn: [
          "The first stop is the idea and the tools: you learn to choose an idea that serves an audience you know and solves one problem clearly, you meet your complete free toolkit — an AI assistant for building, a GitHub account to store the code, free hosting for publishing, and free image sources — then you summarize it all in a one-page plan that acts as your compass throughout the build. This stop looks simple but decides the project's fate; most websites that die do not die because of code, but because of a vague idea or an unknown audience.",
          "The second stop is building by chatting in four separate stages: structure and sections first, then real content with your own text and images, then design, colors, and responsiveness, then a quality and speed review before publishing. The third stop is publishing free with a real link, testing it yourself page by page, sharing it with a story, value, and one clear call to action to win your first visitors, and collecting their feedback to improve weekly. Every lesson ends with an exercise you apply immediately to your own project, so the lessons and your site advance together step by step.",
        ],
        stepsAr: [
          "الدرس الأول: اكتب فكرة موقعك وجمهوره، وجهّز حساباتك المجانية، واختصر خطتك في صفحة واحدة.",
          "الدرس الثاني: ابنِ الهيكل بالمحادثة، وأضف محتواك الحقيقي، وحسّن التصميم، واختبر الموقع على هاتفك كزائر.",
          "الدرس الثالث: انشر الموقع على استضافة مجانية، واختبر الرابط كاملًا، وشاركه، واجمع ثلاث ملاحظات وحسّن بها.",
          "بعد البرنامج: تابع التحسين أسبوعيًا بملاحظات حقيقية، وتعمق في كورسات أكاديمية سند الكاملة عندما تحتاج مزايا أكبر.",
        ],
        stepsEn: [
          "Lesson one: write your site idea and audience, set up your free accounts, and compress your plan into one page.",
          "Lesson two: build the structure by chatting, add your real content, refine the design, and test the site on your phone as a visitor.",
          "Lesson three: publish on free hosting, test the link thoroughly, share it, collect three feedback points, and improve.",
          "After the program: keep improving weekly with real feedback, and go deeper in Sanad Academy's full courses when you need bigger features.",
        ],
      },
      {
        headingAr: "ما الذي تستطيع بناءه فعلًا — وما حدوده؟",
        headingEn: "What can you actually build — and what are the limits?",
        paragraphsAr: [
          "بهذه الطريقة تستطيع بناء مواقع حقيقية كاملة: صفحة خدمات لحرفة أو مهنة حرة مع أزرار تواصل واتساب، وموقع لمقهى أو مطعم محلي بقائمة طعام وساعات عمل وخريطة، وصفحة هبوط لمنتج أو دورة، وموقع شخصي يعرض أعمالك وسيرتك، ودليل لمدينتك أو حيك، ومدونة بسيطة. هذه المواقع الثابتة سريعة التحميل، ولا تحتاج قاعدة بيانات ولا خادمًا تديره، واستضافتها المجانية موثوقة لأن شركات كبرى تقدمها ضمن خططها المجانية لملايين المستخدمين.",
          "في المقابل، كن صادقًا مع نفسك بشأن الحدود: تسجيل دخول المستخدمين، وحفظ بياناتهم، ومعالجة المدفوعات، والمحتوى الذي يتغير لحظيًا لكل زائر، كلها تحتاج طبقة خلفية وقاعدة بيانات واعتبارات أمان لا يصح الارتجال فيها. كذلك فإن الخطط المجانية للأدوات لها سقوف استخدام شهرية، وستتعلم في الدرس الأول كيف تعمل داخلها دون أن تدفع. معرفة الحدود ليست إحباطًا بل احترافًا: تبني اليوم ما يناسب أدواتك، وتخطط للترقية عندما يثبت المشروع نفسه بالزوار والدخل.",
        ],
        paragraphsEn: [
          "With this approach you can build complete, real websites: a services page for a trade or freelance profession with WhatsApp contact buttons, a site for a local café or restaurant with a menu, opening hours, and a map, a landing page for a product or course, a personal site showcasing your work and résumé, a guide to your city or neighborhood, or a simple blog. These static sites load fast, need no database and no server for you to manage, and their free hosting is reliable because major companies offer it in free plans used by millions.",
          "In return, be honest with yourself about the limits: user logins, storing user data, processing payments, and content that changes in real time for each visitor all require a backend, a database, and security considerations that must never be improvised. Free tool plans also have monthly usage ceilings, and in lesson one you will learn to work within them without paying. Knowing the limits is not discouragement but professionalism: build today what fits your tools, and plan the upgrade when the project proves itself with visitors and income.",
        ],
      },
    ],
    pitfallsAr: [
      "الانتظار حتى شراء لابتوب أو توفر ميزانية: البداية المجانية من الهاتف تكفي لبناء موقع حقيقي واختبار فكرتك، والتأجيل هو العائق الأكبر لا الأدوات.",
      "توقع أن يبني الذكاء الاصطناعي كل شيء وحده: هو يكتب الكود، لكن الفكرة والمحتوى والحكم على الجودة والقرارات تبقى مسؤوليتك أنت.",
      "البدء بمشروع ضخم معقد كمتجر متكامل بأنظمة دفع: ابدأ بموقع ثابت صغير متقن، ثم توسع بعد أن يثبت المشروع نفسه.",
    ],
    pitfallsEn: [
      "Waiting until you buy a laptop or have a budget: a free start from your phone is enough to build a real site and test your idea; delay is the biggest obstacle, not tools.",
      "Expecting AI to build everything alone: it writes the code, but the idea, content, quality judgment, and decisions remain your responsibility.",
      "Starting with a huge complex project like a full store with payments: begin with a small, polished static site, then expand after the project proves itself.",
    ],
    takeawaysAr: [
      "موقع كامل برابط حقيقي ممكن من هاتفك وحده ودون ميزانية، لأن البناء والاستضافة يحدثان على خوادم سحابية لا على جهازك.",
      "البرنامج ثلاث محطات: فكرة وأدوات مجانية، وبناء بالمحادثة على مراحل، ونشر مجاني ومشاركة تجلب أول الزوار.",
      "دورك أنت هو القرار والمحتوى والمراجعة، ودور الذكاء الاصطناعي هو كتابة الكود وتنفيذه بسرعة.",
      "ابدأ بموقع ثابت صغير متقن داخل حدود الأدوات المجانية، وخطط للترقية والتعمق عندما يثبت المشروع نفسه.",
    ],
    takeawaysEn: [
      "A complete website with a real link is possible from your phone alone with no budget, because building and hosting happen on cloud servers, not your device.",
      "The program has three stops: idea and free tools, building by chatting in stages, and free publishing with sharing that wins first visitors.",
      "Your role is decisions, content, and review; the AI's role is writing and executing code quickly.",
      "Start with a small, polished static site within free-tool limits, and plan upgrades and deeper study once the project proves itself.",
    ],
  },

  "idea-and-free-tools": {
    explanationAr: [
      "أخطر قرار في مشروع موقعك ليس الأداة التي تستخدمها بل الفكرة التي تختارها والجمهور الذي تخدمه؛ فالأدوات المجانية اليوم قوية بما يكفي لبناء أي موقع ثابت تقريبًا، لكن لا أداة تنقذ فكرة لا يحتاجها أحد. الفكرة القابلة للنجاح لها ثلاث صفات: تخدم جمهورًا تعرفه جيدًا وتعرف كيف تصل إليه، وتحل مشكلة واحدة واضحة يستطيع الزائر فهمها في ثوانٍ، وتبدأ بنسخة صغيرة قابلة للنشر خلال أيام لا أشهر. موقع لمقهى في حيك يعرض القائمة وساعات العمل وزر الطلب، أو صفحة خدماتك كفني أو مصمم أو مدرس خصوصي، أو دليل لأفضل أماكن مدينتك — كلها أفكار ضيقة ظاهريًا لكنها قوية لأن جمهورها محدد وحاجتها حقيقية وطريق الوصول إليها معروف.",
      "أما عدتك فكلها مجانية للبداية: مساعد ذكاء اصطناعي يبني معك بالمحادثة ويكتب الكود، وحساب على GitHub لحفظ ملفات مشروعك وإصداراته، واستضافة مجانية تنشر الموقع برابط حقيقي، ومصادر صور مجانية الاستخدام التجاري. لكل أداة حدود في خطتها المجانية — عدد طلبات يومية، أو سقف زيارات شهرية، أو رابط فرعي يحمل اسم المنصة — لكن هذه الحدود مصممة أصلًا لتكفي المشاريع الصغيرة في بدايتها، وسنتعلم كيف نعمل داخلها بذكاء. القاعدة الذهبية: لا تدفع مقابل أي أداة قبل أن يأتيك زوار حقيقيون يثبتون أن الفكرة تستحق الاستثمار؛ فالمال في البداية يُصرف على التعلم والتجربة لا على الاشتراكات.",
    ],
    explanationEn: [
      "The most consequential decision in your website project is not the tool you use but the idea you choose and the audience you serve; today's free tools are strong enough to build almost any static site, but no tool rescues an idea nobody needs. A viable idea has three traits: it serves an audience you know well and know how to reach, it solves one clear problem a visitor understands in seconds, and it starts as a small version publishable within days, not months. A site for a café in your neighborhood showing the menu, hours, and an order button, a services page for you as a technician, designer, or private tutor, or a guide to your city's best places — all look narrow yet are strong because their audience is specific, their need is real, and the path to reach them is known.",
      "Your toolkit is entirely free to start: an AI assistant that builds with you by chatting and writes the code, a GitHub account to store your project files and versions, free hosting that publishes the site with a real link, and image sources free for commercial use. Every tool has limits in its free plan — daily request counts, monthly visitor ceilings, or a subdomain carrying the platform's name — but these limits are designed to suffice for small projects at the start, and we will learn to work within them smartly. The golden rule: never pay for any tool before real visitors prove the idea deserves investment; early money goes to learning and experimenting, not subscriptions.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "موقعي عن [الموضوع] لجمهور [الجمهور]. اقترح اسمًا قصيرًا، ٥ صفحات أساسية، وأدوات مجانية للبناء والنشر، مع حدود الخطة المجانية لكل أداة بصراحة.",
      textEn: "My site is about [topic] for [audience]. Suggest a short name, 5 core pages, and free tools for building and publishing, honestly stating each free plan's limits.",
    },
    sections: [
      {
        headingAr: "اختيار فكرة تخدم جمهورًا تعرفه",
        headingEn: "Choosing an idea that serves an audience you know",
        paragraphsAr: [
          "ابدأ من محيطك لا من السوق العالمي: ما المهنة أو الخدمة أو المكان الذي تعرفه من الداخل؟ إن كنت صاحب حرفة أو خدمة، فموقعك الأول هو صفحة خدماتك أنت، لأنك تعرف أسئلة العملاء واعتراضاتهم وأسعار السوق. وإن لم تكن، فاختر نشاطًا قريبًا منك — مقهى حيك، ورشة تعرفها، نادٍ أو جمعية تنتمي إليها — أو جمهورًا تنتمي إليه أصلًا كطلاب تخصصك أو سكان مدينتك. الميزة الحاسمة هنا مزدوجة: تفهم المشكلة بعمق فتصنع محتوى صادقًا، وتعرف قنوات الوصول — مجموعات واتساب، حسابات محلية، أماكن فعلية — فلا يبقى موقعك حديقة جميلة بلا باب.",
          "اختبر فكرتك بثلاثة أسئلة قبل أن تبني حرفًا واحدًا: من الزائر الأول بالتحديد، وما المشكلة الواحدة التي سيحلها الموقع له في دقيقة، وكيف سيصل إليه الرابط أول مرة؟ إن تعثرت في أي سؤال فالفكرة تحتاج تضييقًا لا توسعًا. واحذر فخ «موقع للجميع»: موقع يخاطب كل الناس لا يخاطب أحدًا، بينما موقع يخدم فئة محددة بلغة تفهمها ينتشر داخل تلك الفئة بسرعة. التضييق في البداية ليس تصغيرًا للطموح، بل هو الطريق العملي الوحيد للنمو لاحقًا؛ فكل المنصات الكبيرة بدأت تخدم فئة صغيرة بإتقان.",
        ],
        paragraphsEn: [
          "Start from your surroundings, not the global market: what trade, service, or place do you know from the inside? If you have a craft or service, your first site is your own services page, because you know customers' questions, objections, and market prices. If not, choose a nearby activity — your neighborhood café, a workshop you know, a club or association you belong to — or an audience you are already part of, like students of your field or residents of your city. The decisive advantage is double: you understand the problem deeply so your content is honest, and you know the channels to reach people — WhatsApp groups, local accounts, physical places — so your site is not a beautiful garden with no gate.",
          "Test your idea with three questions before building a single character: who exactly is the first visitor, what is the one problem the site solves for them in a minute, and how will the link first reach them? If you stumble on any question, the idea needs narrowing, not expanding. Beware the 'site for everyone' trap: a site addressing everybody addresses nobody, while a site serving a specific group in language it understands spreads quickly within that group. Narrowing at the start is not shrinking ambition; it is the only practical path to later growth — every large platform began by serving a small group excellently.",
        ],
      },
      {
        headingAr: "عدتك المجانية وحدودها الحقيقية",
        headingEn: "Your free toolkit and its real limits",
        paragraphsAr: [
          "تحتاج أربع فئات من الأدوات فقط: مساعد ذكاء اصطناعي للبناء بالمحادثة، ومكان لحفظ الكود، واستضافة للنشر، وصور للتصميم. في فئة البناء توجد مساعدات محادثة عامة بخطط مجانية ذات حدود استخدام يومية أو شهرية تتغير من شركة لأخرى، وأدوات متخصصة في توليد واجهات المواقع تمنح رصيدًا مجانيًا محدودًا يكفي عادة لبناء نسخة أولى إن أحسنت إدارة طلباتك ولم تهدرها في محاولات عشوائية. وفي فئة حفظ الكود يتصدر GitHub بخطة مجانية سخية للمستودعات العامة، وهو ليس مجرد تخزين بل سجل إصدارات يحفظ كل نسخة من موقعك ويتيح الرجوع لأي نسخة سابقة عند الحاجة.",
          "في الاستضافة المجانية للمواقع الثابتة تبرز GitHub Pages المرتبطة مباشرة بمستودعك، وخدمات نشر مثل Netlify وVercel وCloudflare Pages التي تربط المستودع وتنشر تلقائيًا مع كل تحديث. حدودها تختلف: بعضها يقيد الاستخدام التجاري في الخطة المجانية، وبعضها يضع سقفًا شهريًا لحركة البيانات أو دقائق البناء، وجميعها تمنحك رابطًا فرعيًا مجانيًا باسم المنصة مع إمكانية ربط نطاقك الخاص لاحقًا. أما الصور فمصادر مثل Unsplash وPexels توفر صورًا عالية الجودة مجانية الاستخدام بما فيه التجاري وفق تراخيصها، مع وجوب التحقق من شروط كل صورة وعدم استخدام صور أشخاص أو علامات تجارية بما يوحي بتأييد غير حقيقي. تذكّر أن حدود الخطط المجانية تتغير مع الوقت، فتحقق دائمًا من صفحة الأسعار الرسمية قبل الاعتماد على أي رقم.",
        ],
        paragraphsEn: [
          "You need only four categories of tools: an AI assistant for building by chatting, a place to store code, hosting for publishing, and images for design. For building, general chat assistants offer free plans with daily or monthly usage limits that vary by company, and specialized website-generating tools grant limited free credits that usually suffice for a first version if you manage your requests well instead of wasting them on random attempts. For storing code, GitHub leads with a generous free plan for public repositories; it is not mere storage but a version history keeping every edition of your site, letting you roll back to any previous version when needed.",
          "For free static hosting, GitHub Pages connects directly to your repository, while deployment services such as Netlify, Vercel, and Cloudflare Pages link the repository and publish automatically with every update. Their limits differ: some restrict commercial use on the free plan, some cap monthly bandwidth or build minutes, and all grant a free subdomain under the platform's name with the option to connect your own domain later. For images, sources like Unsplash and Pexels provide high-quality photos free to use, including commercially, under their licenses — while you must still check each photo's terms and avoid using people's images or trademarks in ways implying false endorsement. Remember that free-plan limits change over time, so always verify on the official pricing page before relying on any number.",
        ],
        table: {
          headersAr: ["الفئة", "أمثلة مجانية", "الحد الأهم في الخطة المجانية", "متى تدفع؟"],
          headersEn: ["Category", "Free examples", "Key free-plan limit", "When to pay?"],
          rowsAr: [
            [
              "مساعد بناء بالذكاء الاصطناعي",
              "مساعدات محادثة عامة وأدوات توليد واجهات",
              "حدود طلبات أو رصيد شهري محدود",
              "عندما يعيقك الحد يوميًا ومشروعك يدر دخلًا",
            ],
            [
              "حفظ الكود والإصدارات",
              "GitHub",
              "المستودعات العامة مكشوفة للجميع؛ لا أسرار فيها أبدًا",
              "نادرًا ما تحتاج الدفع في البداية",
            ],
            [
              "الاستضافة والنشر",
              "GitHub Pages وNetlify وVercel وCloudflare Pages",
              "رابط فرعي باسم المنصة وسقوف حركة بيانات أو بناء",
              "عند تجاوز السقوف بزوار حقيقيين",
            ],
            [
              "الصور",
              "Unsplash وPexels وصورك الخاصة",
              "التحقق من ترخيص كل صورة وشروطها",
              "عند حاجة لصور حصرية لعلامتك",
            ],
            [
              "النطاق الخاص",
              "رابط فرعي مجاني للانطلاق",
              "اسم المنصة يظهر في رابطك",
              "بعد إثبات الفكرة بالزوار، وهو أول شراء منطقي",
            ],
          ],
          rowsEn: [
            [
              "AI building assistant",
              "General chat assistants and UI-generating tools",
              "Limited requests or monthly credits",
              "When the limit blocks you daily and the project earns",
            ],
            [
              "Code storage and versions",
              "GitHub",
              "Public repositories are visible to all; never store secrets",
              "Rarely needed at the start",
            ],
            [
              "Hosting and publishing",
              "GitHub Pages, Netlify, Vercel, Cloudflare Pages",
              "Platform subdomain; bandwidth or build ceilings",
              "When real visitors exceed the ceilings",
            ],
            [
              "Images",
              "Unsplash, Pexels, and your own photos",
              "Check each photo's license and terms",
              "When you need exclusive brand imagery",
            ],
            [
              "Custom domain",
              "Free subdomain to launch",
              "The platform name appears in your link",
              "After proving the idea with visitors; the first sensible purchase",
            ],
          ],
        },
      },
      {
        headingAr: "خطة الصفحة الواحدة: بوصلتك قبل البناء",
        headingEn: "The one-page plan: your compass before building",
        paragraphsAr: [
          "قبل أول طلب للذكاء الاصطناعي، اكتب خطة موقعك في صفحة واحدة تجيب عن خمسة عناصر: اسم الموقع ووصفه في جملة واحدة، والجمهور المستهدف بالتحديد، وأقسام الموقع مرتبة كما سيتصفحها الزائر، والهدف الواحد الذي تريد أن يفعله الزائر (اتصال، حجز، طلب، اشتراك)، ومعيار نجاح قابل للقياس خلال أول شهر كعدد الطلبات أو الرسائل الواردة من الموقع. هذه الصفحة ليست إجراءً شكليًا؛ هي النص الذي ستلصقه في أول محادثة بناء فيحوّل طلباتك من محاولات عشوائية إلى بناء مركز، وهي المرجع الذي تقيس عليه كل تعديل لاحق: هل يخدم هذا التعديل الهدف أم يشتته؟",
          "اكتب خطتك بلغة بسيطة في ملاحظات هاتفك، واجعل أقسام الموقع قليلة وواضحة: قسم رئيسي يعرّف بالموقع وقيمته في ثوانٍ، وقسم خدمات أو منتجات، وقسم يبني الثقة كآراء عملاء أو نماذج أعمال، وقسم أسئلة شائعة يجيب عن اعتراضات الجمهور، وقسم تواصل بدعوة واحدة واضحة. خمسة أقسام متقنة بمحتوى حقيقي تتفوق دائمًا على عشرة أقسام نصف فارغة. وإذا عجزت عن كتابة الخطة في صفحة واحدة، فهذه إشارة مبكرة ثمينة أن الفكرة ما زالت غامضة وتحتاج تضييقًا قبل أن يضيع وقتك في بناء ما لا تحتاجه.",
        ],
        paragraphsEn: [
          "Before your first request to the AI, write your site plan on one page answering five elements: the site's name and one-sentence description, the exact target audience, the site's sections ordered as the visitor will browse them, the single action you want the visitor to take (call, book, order, subscribe), and a measurable success criterion for the first month, such as orders or messages received through the site. This page is not a formality; it is the text you will paste into your first building conversation, turning your requests from random attempts into focused construction, and it is the reference against which you judge every later change: does this change serve the goal or distract from it?",
          "Write your plan in simple language in your phone's notes, and keep the sections few and clear: a hero section introducing the site and its value in seconds, a services or products section, a trust-building section such as customer reviews or work samples, a frequently-asked-questions section answering the audience's objections, and a contact section with one clear call to action. Five polished sections with real content always beat ten half-empty ones. And if you cannot write the plan on one page, that is an early, valuable signal that the idea is still vague and needs narrowing before you waste time building what you do not need.",
        ],
        stepsAr: [
          "اكتب جملة واحدة: هذا الموقع يساعد (جمهور محدد) على (حل مشكلة واحدة) عبر (خدمة أو محتوى).",
          "حدد الهدف الواحد للزائر: اتصال أو رسالة واتساب أو حجز أو طلب، واجعله الزر الأبرز في الموقع.",
          "رتّب خمسة أقسام كحد أقصى: رئيسي، خدمات، ثقة، أسئلة شائعة، تواصل.",
          "اكتب كيف سيصلك أول عشرة زوار: مجموعات أو حسابات أو أماكن محددة بالاسم.",
          "حدد معيار نجاح الشهر الأول برقم قابل للقياس، وراجعه بعد النشر بصدق.",
          "أنشئ حساباتك المجانية: مساعد الذكاء الاصطناعي وGitHub ومنصة الاستضافة التي اخترتها.",
        ],
        stepsEn: [
          "Write one sentence: this site helps (specific audience) to (solve one problem) through (service or content).",
          "Define the visitor's single goal: a call, a WhatsApp message, a booking, or an order — and make it the site's most prominent button.",
          "Order at most five sections: hero, services, trust, FAQ, contact.",
          "Write how your first ten visitors will reach you: named groups, accounts, or places.",
          "Set a measurable first-month success criterion, and review it honestly after publishing.",
          "Create your free accounts: the AI assistant, GitHub, and your chosen hosting platform.",
        ],
      },
    ],
    pitfallsAr: [
      "فكرة للجميع لا تخدم أحدًا: موقع يخاطب كل الناس بلغة عامة لا يقنع أي زائر؛ ضيّق جمهورك ومشكلتك حتى تصبح الرسالة حادة وواضحة.",
      "شراء أدوات واشتراكات قبل وجود زوار: الخطط المجانية تكفي للانطلاق وإثبات الفكرة، وأول شراء منطقي هو النطاق الخاص بعد ظهور الزوار لا قبلهم.",
      "نسيان خطة الوصول للجمهور: بناء الموقع نصف العمل فقط؛ حدد من اليوم الأول القنوات التي سيصلك منها أول الزوار بالاسم.",
    ],
    pitfallsEn: [
      "An idea for everyone that serves no one: a site addressing all people in generic language convinces no visitor; narrow your audience and problem until the message is sharp and clear.",
      "Buying tools and subscriptions before having visitors: free plans suffice to launch and prove the idea, and the first sensible purchase is a custom domain after visitors appear, not before.",
      "Forgetting the audience-reach plan: building the site is only half the work; name from day one the channels your first visitors will come through.",
    ],
    takeawaysAr: [
      "الفكرة الناجحة تخدم جمهورًا تعرفه، وتحل مشكلة واحدة بوضوح، وتبدأ بنسخة صغيرة قابلة للنشر خلال أيام.",
      "عدتك المجانية أربع فئات: مساعد ذكاء اصطناعي، وGitHub لحفظ الكود، واستضافة مجانية، وصور مجانية الترخيص — ولكل منها حدود تعمل داخلها بذكاء.",
      "لا تدفع مقابل أي أداة قبل أن يثبت زوار حقيقيون قيمة الفكرة؛ النطاق الخاص هو أول شراء منطقي لاحقًا.",
      "خطة الصفحة الواحدة — جمهور وأقسام وهدف ومعيار نجاح وقنوات وصول — هي بوصلتك التي تجعل بناءك مركزًا لا عشوائيًا.",
    ],
    takeawaysEn: [
      "A successful idea serves an audience you know, solves one problem clearly, and starts as a small version publishable within days.",
      "Your free toolkit has four categories: an AI assistant, GitHub for code storage, free hosting, and freely licensed images — each with limits you work within smartly.",
      "Never pay for a tool before real visitors prove the idea's value; a custom domain is the first sensible purchase later.",
      "The one-page plan — audience, sections, goal, success criterion, and reach channels — is the compass that makes your building focused, not random.",
    ],
  },

  "build-by-chatting": {
    explanationAr: [
      "اليوم تتحول خطة الصفحة الواحدة إلى موقع حي عبر محادثة منظمة مع الذكاء الاصطناعي، والمفتاح كله في كلمة «منظمة»: فالبناء الناجح بالمحادثة ليس طلبًا واحدًا ضخمًا يقول «اصنع لي موقعًا جميلًا»، بل أربع مراحل منفصلة تتراكم فوق بعضها — هيكل الأقسام أولًا، ثم المحتوى الحقيقي، ثم التصميم والتجاوب، ثم مراجعة الجودة والسرعة. فصل المراحل يجعل كل طلب واضحًا للنموذج، ويجعلك قادرًا على مراجعة نتيجة كل مرحلة واكتشاف الخطأ في لحظته بدل أن يختبئ داخل نتيجة ضخمة لا تعرف من أين تبدأ إصلاحها. هكذا يعمل المحترفون أيضًا: خطوات صغيرة قابلة للفحص، لا قفزة واحدة عمياء.",
      "مهارتك الأساسية في هذا الدرس هي دقة الوصف: كلما كان طلبك محددًا — ماذا تريد، وأين، وبأي ألوان ومساحات وسلوك على الهاتف — كانت النتيجة أقرب لما في ذهنك وقلّت جولات التعديل المهدرة لرصيدك المجاني. قارن بين «اجعله أجمل» التي لا تعني شيئًا قابلًا للتنفيذ، و«اجعل العنوان الرئيسي أكبر، وزر التواصل أخضر ثابتًا أسفل الشاشة على الهاتف، والمسافة بين الأقسام أوسع» التي يستطيع النموذج تنفيذها حرفيًا. هذه الدقة مهارة تُبنى بالممارسة لا موهبة تولد بها، وستتحسن مع كل جولة تعديل تقوم بها على موقعك الحقيقي.",
    ],
    explanationEn: [
      "Today the one-page plan becomes a live website through an organized conversation with AI, and the key word is 'organized': successful conversational building is not one giant request saying 'make me a beautiful website,' but four separate stages stacking on each other — section structure first, then real content, then design and responsiveness, then quality and speed review. Separating the stages makes each request clear to the model and lets you review each stage's result and catch errors the moment they appear, instead of hunting them inside a huge output you do not know how to start fixing. This is how professionals work too: small, checkable steps, not one blind leap.",
      "Your core skill in this lesson is precision of description: the more specific your request — what you want, where, with which colors, spacing, and phone behavior — the closer the result to what you imagined and the fewer wasted revision rounds burning your free credits. Compare 'make it prettier,' which means nothing executable, with 'make the main heading larger, the contact button green and fixed at the bottom of the screen on phones, and the spacing between sections wider,' which the model can execute literally. This precision is a skill built by practice, not a talent you are born with, and it will improve with every revision round on your real site.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "ابنِ الصفحة الرئيسية لموقعي عن [الموضوع] بالعربية RTL: عنوان، فقرة تعريف، ٣ خدمات، وزر تواصل. خطوة واحدة في كل رد، واسألني قبل إضافة أي قسم جديد.",
      textEn: "Build the homepage of my site about [topic] in Arabic RTL: a headline, an intro paragraph, 3 services, and a contact button. One step per reply, and ask me before adding any new section.",
    },
    sections: [
      {
        headingAr: "إيقاع البناء: أربع مراحل منفصلة",
        headingEn: "The building rhythm: four separate stages",
        paragraphsAr: [
          "المرحلة الأولى هي الهيكل فقط: ترسل خطة الصفحة الواحدة وتطلب بناء الأقسام والروابط والتنقل بينها، دون انشغال بالألوان أو النصوص النهائية. هدفك هنا أن ترى خريطة الموقع كاملة وتتأكد أن ترتيب الأقسام يخدم رحلة الزائر من التعريف إلى اتخاذ القرار. المرحلة الثانية هي المحتوى الحقيقي: تستبدل كل نص تجريبي بنصوصك أنت — وصف خدماتك بأسعارها إن أردت، وقصتك، وأسئلة عملائك الحقيقية وإجاباتها، وصورك الفعلية أو صور مجانية مناسبة. موقع بمحتوى حقيقي وتصميم بسيط يقنع الزوار أكثر بكثير من موقع مبهر بصريًا مليء بنصوص وهمية.",
          "المرحلة الثالثة هي التصميم والتجاوب: الألوان والخطوط والمساحات وحجم العناوين، مع اختبار كل تعديل على شاشة هاتفك أولًا لأنها شاشة أغلب زوارك؛ تأكد أن الأزرار كبيرة بما يكفي للإبهام، وأن النص مقروء دون تكبير، وأن لا شيء يخرج عن عرض الشاشة أفقيًا. المرحلة الرابعة هي مراجعة الجودة: سرعة التحميل، وعمل كل رابط وزر، وسلامة النصوص من الأخطاء، ووضوح الهدف الواحد في كل قسم. خلط هذه المراحل في طلب واحد يشتت النموذج ويصعّب عليك المراجعة، أما فصلها فيمنحك نتيجة أنظف في وقت أقصر وبرصيد مجاني أقل إهدارًا.",
        ],
        paragraphsEn: [
          "Stage one is structure only: you send the one-page plan and request the sections, links, and navigation between them, without worrying about colors or final text. Your goal is to see the site's full map and confirm the section order serves the visitor's journey from introduction to decision. Stage two is real content: replace every placeholder text with your own — your services described with prices if you wish, your story, your customers' real questions and their answers, and your actual photos or suitable free images. A site with real content and simple design convinces visitors far more than a visually dazzling site full of dummy text.",
          "Stage three is design and responsiveness: colors, fonts, spacing, and heading sizes, testing every change on your phone screen first because it is most visitors' screen; ensure buttons are big enough for a thumb, text is readable without zooming, and nothing spills beyond the screen width horizontally. Stage four is quality review: loading speed, every link and button working, texts free of errors, and the single goal clear in every section. Mixing these stages into one request scatters the model and makes your review harder, while separating them yields a cleaner result in less time with less wasted free credit.",
        ],
        stepsAr: [
          "الهيكل: أرسل خطة الصفحة الواحدة واطلب الأقسام والتنقل فقط، وراجع ترتيبها بعين زائر جديد.",
          "المحتوى: زوّد نصوصك الحقيقية قسمًا قسمًا، واستبدل كل نص أو صورة تجريبية دون استثناء.",
          "التصميم: اطلب تعديلات محددة بالألوان والمساحات والأحجام، واختبر كل تعديل على هاتفك فورًا.",
          "التجاوب: تصفح الموقع كاملًا على الهاتف وتأكد من الأزرار والنصوص وعدم الخروج عن عرض الشاشة.",
          "الجودة: اضغط كل رابط وزر، واقرأ كل نص، وقس سرعة التحميل على اتصال عادي لا على شبكتك الأسرع فقط.",
          "احفظ نسخة من المشروع في GitHub بعد كل مرحلة ناجحة لتستطيع الرجوع إليها إن أفسد تعديل لاحق شيئًا.",
        ],
        stepsEn: [
          "Structure: send the one-page plan and request sections and navigation only; review their order with a new visitor's eyes.",
          "Content: supply your real texts section by section, replacing every placeholder text and image without exception.",
          "Design: request specific changes to colors, spacing, and sizes, and test each change on your phone immediately.",
          "Responsiveness: browse the whole site on your phone and verify buttons, text, and no horizontal overflow.",
          "Quality: tap every link and button, read every text, and gauge loading speed on an ordinary connection, not only your fastest network.",
          "Save a copy of the project to GitHub after each successful stage so you can roll back if a later change breaks something.",
        ],
      },
      {
        headingAr: "فن الطلب المحدد: من الأمنية إلى التعليمات",
        headingEn: "The art of the specific request: from wish to instruction",
        paragraphsAr: [
          "الطلب الجيد للذكاء الاصطناعي يشبه تعليماتك لموظف جديد ذكي لكنه لا يقرأ ذهنك: يذكر العنصر المقصود بدقة، والتغيير المطلوب، والنتيجة المرجوة، وأي قيد مهم كسلوك الهاتف أو الحفاظ على بقية الصفحة كما هي. عندما تطلب تعديلًا، اطلب تغييرًا واحدًا أو مجموعة مترابطة صغيرة في كل مرة، ثم راجع النتيجة قبل الطلب التالي؛ فطلب عشرة تعديلات دفعة واحدة يجعل اكتشاف مصدر أي خلل مهمة شاقة، وقد يعيد النموذج كتابة أجزاء كانت سليمة. وإذا جاءت النتيجة مخالفة لما قصدت، فلا تكرر الطلب نفسه بصوت أعلى، بل أعد صياغته بوصف أدق لما رأيته وما تريده بدلًا منه.",
          "احتفظ في ملاحظات هاتفك بسجل صغير لطلباتك الناجحة وصياغاتها؛ فهي رأس مالك المتنامي الذي ستعيد استخدامه في كل مشروع قادم. واطلب من النموذج أحيانًا أن يشرح لك ببساطة ما فعله ولماذا، خاصة عندما يضيف قسمًا أو خاصية لم تطلبها صراحة؛ بهذا يتحول البناء إلى تعلم تدريجي لمفاهيم الويب الحقيقية — الأقسام والروابط والتجاوب والسرعة — بدل أن يبقى صندوقًا أسود تخاف لمسه. الهدف البعيد أن تصبح قائدًا واعيًا للأداة لا مجرد متلقٍ لنتائجها.",
        ],
        paragraphsEn: [
          "A good request to AI resembles instructions to a smart new employee who cannot read your mind: it names the exact element, the required change, the desired outcome, and any important constraint such as phone behavior or keeping the rest of the page unchanged. When requesting edits, ask for one change or a small related group at a time, then review before the next request; asking for ten edits at once makes finding the source of any flaw arduous, and the model may rewrite parts that were fine. If the result differs from what you meant, do not repeat the same request louder — rephrase it with a more precise description of what you saw and what you want instead.",
          "Keep a small log in your phone's notes of your successful requests and their phrasing; it is your growing capital to reuse in every future project. Occasionally ask the model to explain simply what it did and why, especially when it adds a section or feature you did not explicitly request; this turns building into gradual learning of real web concepts — sections, links, responsiveness, speed — instead of a black box you fear touching. The long-term goal is to become a conscious leader of the tool, not merely a recipient of its outputs.",
        ],
        table: {
          headersAr: ["طلب غامض يهدر رصيدك", "طلب محدد ينفذ فورًا", "لماذا ينجح المحدد؟"],
          headersEn: ["Vague request that wastes credit", "Specific request executed at once", "Why the specific one works"],
          rowsAr: [
            [
              "اجعل الموقع أجمل",
              "كبّر العنوان الرئيسي، ووسّع المسافة بين الأقسام، واجعل الخلفية فاتحة",
              "يحدد العناصر والتغييرات قابلة للقياس",
            ],
            [
              "حسّن نسخة الهاتف",
              "على الهاتف: اجعل زر واتساب ثابتًا أسفل الشاشة، والنص بحجم مقروء دون تكبير",
              "يصف السلوك المطلوب على الشاشة الأهم",
            ],
            [
              "أضف قسمًا جديدًا",
              "أضف قسم أسئلة شائعة بعد قسم الخدمات بخمسة أسئلة سأزودك بها",
              "يحدد الموضع والمحتوى والمصدر",
            ],
            [
              "الموقع بطيء، أصلحه",
              "اضغط الصور الكبيرة وقلّل عددها في القسم الرئيسي دون تغيير التصميم",
              "يعالج سببًا معروفًا ويحمي بقية العمل",
            ],
          ],
          rowsEn: [
            [
              "Make the site prettier",
              "Enlarge the main heading, widen spacing between sections, lighten the background",
              "Names elements and measurable changes",
            ],
            [
              "Improve the phone version",
              "On phones: fix the WhatsApp button at the screen bottom, keep text readable without zoom",
              "Describes required behavior on the key screen",
            ],
            [
              "Add a new section",
              "Add an FAQ section after services with five questions I will provide",
              "Specifies position, content, and source",
            ],
            [
              "The site is slow, fix it",
              "Compress the large images and reduce their count in the hero without changing the design",
              "Treats a known cause and protects the rest",
            ],
          ],
        },
      },
      {
        headingAr: "مراجعة الجودة بعين زائر لا بعين صانع",
        headingEn: "Quality review with a visitor's eyes, not the maker's",
        paragraphsAr: [
          "بعد اكتمال المراحل، ضع نفسك مكان زائر يرى الموقع أول مرة ولا يعرفك: هل يفهم خلال ثوانٍ ما هذا الموقع ولمن هو وما الخطوة التالية؟ هل يجد زر التواصل أو الطلب دون بحث؟ هل النصوص خالية من بقايا المحتوى التجريبي كأسماء وهمية وأسعار افتراضية وروابط لا تعمل؟ هذه البقايا هي العلامة الأشهر على مواقع الذكاء الاصطناعي المهملة، ووجودها يهدم ثقة الزائر فورًا مهما كان التصميم جميلًا. اقرأ كل كلمة في موقعك بصوت مرتفع إن استطعت؛ فالأذن تلتقط ما تتجاوزه العين المعتادة على النص.",
          "السرعة والتجاوب ركنان لا يقبلان المساومة: صور ضخمة غير مضغوطة هي السبب الأول لبطء المواقع الصغيرة، وكل ثانية تحميل إضافية تكلفك زوارًا يغادرون قبل رؤية المحتوى، خاصة على اتصالات الهاتف المتوسطة. اضغط الصور قبل رفعها وقلّل عددها في أعلى الصفحة، واختبر الموقع على بيانات الهاتف لا على واي فاي سريع فقط. وتذكر أن أغلب زوارك على هواتف بشاشات متنوعة الأحجام، فاختبر أصغر شاشة متاحة لديك أو اطلب من صديق تجربة الموقع على هاتفه قبل النشر؛ عين جديدة واحدة تكشف ما اعتادت عينك تجاوزه.",
        ],
        paragraphsEn: [
          "After the stages complete, put yourself in the place of a first-time visitor who does not know you: do they understand within seconds what this site is, whom it serves, and what the next step is? Do they find the contact or order button without searching? Are the texts free of placeholder leftovers like fake names, default prices, and dead links? These leftovers are the most famous mark of neglected AI-built sites, and their presence destroys visitor trust instantly however beautiful the design. Read every word on your site aloud if you can; the ear catches what an eye accustomed to the text overlooks.",
          "Speed and responsiveness are non-negotiable pillars: huge uncompressed images are the top cause of slowness in small sites, and every extra loading second costs you visitors who leave before seeing the content, especially on average phone connections. Compress images before uploading and reduce their count at the top of the page, and test the site on mobile data, not only fast Wi-Fi. Remember most visitors use phones with varied screen sizes, so test on the smallest screen available to you or ask a friend to try the site on their phone before publishing; one fresh pair of eyes reveals what yours learned to skip.",
        ],
      },
    ],
    pitfallsAr: [
      "بقاء المحتوى التجريبي في الموقع المنشور: أسماء وهمية ونصوص افتراضية وروابط ميتة تهدم ثقة الزائر فورًا؛ راجع كل كلمة وصورة قبل النشر.",
      "تصميم ينسى زوار الهاتف وهم الأغلبية: اختبر كل تعديل على شاشة هاتفك أولًا، بأزرار كبيرة ونص مقروء ودون خروج عن عرض الشاشة.",
      "صور ضخمة تبطئ التحميل: اضغط الصور وقلّل عددها في أعلى الصفحة، واختبر السرعة على بيانات الهاتف لا على أسرع شبكة لديك فقط.",
    ],
    pitfallsEn: [
      "Placeholder content surviving into the published site: fake names, default texts, and dead links destroy visitor trust instantly; review every word and image before publishing.",
      "Design that forgets phone visitors, who are the majority: test every change on your phone screen first, with large buttons, readable text, and no horizontal overflow.",
      "Huge images slowing loading: compress images, reduce their count at the top of the page, and test speed on mobile data, not only your fastest network.",
    ],
    takeawaysAr: [
      "ابنِ على أربع مراحل منفصلة: هيكل، فمحتوى حقيقي، فتصميم وتجاوب، فمراجعة جودة — ولا تخلطها في طلب واحد.",
      "دقة الوصف هي مهارة الباني الأولى: حدد العنصر والتغيير والنتيجة وقيد الهاتف، واطلب تعديلات صغيرة مترابطة كل مرة.",
      "المحتوى الحقيقي بنصوصك وصورك يقنع الزوار أكثر من تصميم مبهر مليء بنصوص تجريبية.",
      "اختبر موقعك كزائر جديد على هاتفك: فهم في ثوانٍ، وزر واضح، وسرعة جيدة على اتصال عادي، وصفر بقايا تجريبية.",
    ],
    takeawaysEn: [
      "Build in four separate stages: structure, real content, design and responsiveness, then quality review — never mix them in one request.",
      "Precision of description is the builder's first skill: name the element, change, outcome, and phone constraint, and request small related edits each time.",
      "Real content with your own text and images convinces visitors more than a dazzling design full of placeholder text.",
      "Test your site as a new visitor on your phone: understood in seconds, a clear button, good speed on an ordinary connection, and zero placeholder leftovers.",
    ],
  },

  "publish-free": {
    explanationAr: [
      "موقعك جاهز على هاتفك، لكنه لا يساوي شيئًا ما لم يصل إليه الناس برابط حقيقي يعمل من أي جهاز في العالم؛ والنشر المجاني اليوم موثوق وناضج لأن شركات كبرى تقدمه ضمن خططها المجانية لملايين المواقع الصغيرة. خياراتك الأساسية للمواقع الثابتة: GitHub Pages المرتبطة مباشرة بمستودع كودك، وخدمات نشر مثل Netlify وVercel وCloudflare Pages تربط المستودع وتنشر الموقع تلقائيًا مع كل تحديث تدفعه، وتمنحك جميعها رابطًا فرعيًا مجانيًا وشهادة أمان HTTPS دون أي إعداد معقد. تبدأ بهذا الرابط الفرعي دون أن تدفع شيئًا، وتشتري نطاقك الخاص لاحقًا فقط عندما يثبت المشروع نفسه بزوار حقيقيين يستحقون اسمًا مستقلًا.",
      "لكن النشر ليس نهاية العمل بل بدايته الحقيقية: رابط منشور لا يزوره أحد لا يختلف عن ملف نائم في هاتفك. لذلك يغطي هذا الدرس ثلاث خطوات متكاملة: النشر الصحيح على الاستضافة المجانية، والاختبار الكامل للرابط بنفسك قبل مشاركته مع أي شخص، ثم المشاركة الذكية التي تجلب أول الزوار — قصة صادقة وقيمة واضحة ودعوة واحدة لطلب رأي صريح — ثم جمع ملاحظات حقيقية وتحسين الموقع بها أسبوعيًا. أول عشرة زوار حقيقيين يتفاعلون ويبدون رأيهم أثمن لمشروعك من ألف مشاهدة صامتة، لأنهم يحولون موقعك من تخميناتك إلى منتج يتشكل بطلب الجمهور الفعلي.",
    ],
    explanationEn: [
      "Your site is ready on your phone, but it is worth nothing until people can reach it through a real link that works from any device in the world; free publishing today is reliable and mature because major companies offer it in free plans serving millions of small sites. Your main options for static sites: GitHub Pages, connected directly to your code repository, and deployment services such as Netlify, Vercel, and Cloudflare Pages, which link the repository and publish automatically with every update you push — all granting a free subdomain and an HTTPS security certificate with no complex setup. You start with that subdomain paying nothing, and buy your own domain later only when the project proves itself with real visitors who deserve an independent name.",
      "Publishing is not the end of the work but its true beginning: a published link nobody visits is no different from a file sleeping on your phone. So this lesson covers three integrated steps: correct publishing on free hosting, complete testing of the link yourself before sharing it with anyone, then smart sharing that wins your first visitors — an honest story, clear value, and one call for candid opinion — followed by collecting real feedback and improving the site weekly. Your first ten real visitors who interact and speak up are worth more to your project than a thousand silent views, because they turn your site from your guesses into a product shaped by actual audience demand.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "راجع موقعي قبل النشر المجاني: قائمة فحص للروابط المكسورة، سرعة الصور، عنوان الصفحة ووصفها لمحركات البحث، وزر التواصل. أعطني الإصلاحات مرتبة بالأهمية.",
      textEn: "Review my site before free publishing: a checklist for broken links, image speed, page title and search description, and the contact button. Give me fixes ranked by importance.",
    },
    sections: [
      {
        headingAr: "اختيار الاستضافة المجانية المناسبة",
        headingEn: "Choosing the right free hosting",
        paragraphsAr: [
          "كل الخيارات المجانية الرئيسية تصلح لبدايتك، والفروق بينها في التفاصيل لا في الجوهر: GitHub Pages هي الأبسط إن كان كودك أصلًا على GitHub، إذ تفعّل النشر من إعدادات المستودع فيصبح موقعك حيًا على رابط بصيغة اسم حسابك متبوعًا بـ github.io واسم المشروع، لكنها مخصصة للمواقع الثابتة فقط ولها حدود استخدام معقولة كحجم الموقع وحركة البيانات الشهرية. خدمات مثل Netlify وCloudflare Pages تضيف نشرًا تلقائيًا أسرع ومعاينة للتحديثات قبل اعتمادها، وVercel ممتازة خاصة لمشاريع أطر العمل الحديثة لكن خطتها المجانية مخصصة للاستخدام الشخصي غير التجاري وفق شروطها، فانتبه لهذا القيد إن كان موقعك تجاريًا.",
          "القاعدة العملية: اختر منصة واحدة وابدأ، ولا تقضِ أيامًا في المقارنة بين خيارات كلها مجانية وكلها كافية لموقعك الأول؛ يمكنك الانتقال لاحقًا بسهولة لأن ملفات موقعك ملكك ومحفوظة في مستودعك. الأهم من اسم المنصة أن تفهم ما تحصل عليه: رابط فرعي مجاني يحمل اسم المنصة، وشهادة HTTPS تلقائية تجعل الرابط آمنًا وموثوقًا في المتصفحات، وسقوف استخدام شهرية لن تقترب منها غالبًا في بدايتك. وتحقق دائمًا من شروط الخطة المجانية وحدودها على الموقع الرسمي قبل النشر، لأن الشركات تعدّل خططها مع الوقت، وما كان مجانيًا بلا قيد قد يصبح مقيدًا أو العكس.",
        ],
        paragraphsEn: [
          "All the main free options suit your start; the differences are in details, not essence. GitHub Pages is simplest if your code is already on GitHub: enable publishing from the repository settings and your site goes live at a link formed by your account name followed by github.io and the project name — but it serves static sites only, with reasonable usage limits such as site size and monthly bandwidth. Services like Netlify and Cloudflare Pages add faster automatic deployment and previews of updates before they go live, while Vercel excels especially for modern framework projects, though its free plan is for personal, non-commercial use under its terms, so mind that restriction if your site is commercial.",
          "The practical rule: pick one platform and start; do not spend days comparing options that are all free and all sufficient for your first site. You can migrate later easily because your site files are yours, stored in your repository. More important than the platform's name is understanding what you get: a free subdomain carrying the platform's name, an automatic HTTPS certificate making the link secure and trusted in browsers, and monthly usage ceilings you will likely not approach at the start. Always verify the free plan's terms and limits on the official site before publishing, because companies adjust their plans over time, and what was unrestricted may become restricted or vice versa.",
        ],
        table: {
          headersAr: ["المنصة", "الأفضل لـ", "ما تحصل عليه مجانًا", "انتبه إلى"],
          headersEn: ["Platform", "Best for", "What you get free", "Watch out for"],
          rowsAr: [
            [
              "GitHub Pages",
              "موقع ثابت كوده على GitHub أصلًا",
              "رابط فرعي وHTTPS ونشر من المستودع مباشرة",
              "مواقع ثابتة فقط، وحدود حجم وحركة بيانات شهرية",
            ],
            [
              "Netlify",
              "نشر تلقائي سريع ومعاينة تحديثات",
              "رابط فرعي وHTTPS ونشر مع كل تحديث",
              "سقوف شهرية لحركة البيانات ودقائق البناء",
            ],
            [
              "Cloudflare Pages",
              "سرعة عالمية وسخاء في حركة البيانات",
              "رابط فرعي وHTTPS وحدود بناء شهرية",
              "تحقق من حدود عدد الملفات والبناء الحالية",
            ],
            [
              "Vercel",
              "مشاريع أطر العمل الحديثة",
              "رابط فرعي وHTTPS ونشر تلقائي ممتاز",
              "الخطة المجانية للاستخدام الشخصي غير التجاري",
            ],
          ],
          rowsEn: [
            [
              "GitHub Pages",
              "A static site whose code already lives on GitHub",
              "Subdomain, HTTPS, publishing straight from the repository",
              "Static sites only; monthly size and bandwidth limits",
            ],
            [
              "Netlify",
              "Fast automatic deployment and update previews",
              "Subdomain, HTTPS, publishing on every update",
              "Monthly bandwidth and build-minute ceilings",
            ],
            [
              "Cloudflare Pages",
              "Global speed and generous bandwidth",
              "Subdomain, HTTPS, monthly build limits",
              "Check current file-count and build limits",
            ],
            [
              "Vercel",
              "Modern framework projects",
              "Subdomain, HTTPS, excellent automatic deployment",
              "Free plan is for personal, non-commercial use",
            ],
          ],
        },
      },
      {
        headingAr: "خطوات النشر والاختبار قبل المشاركة",
        headingEn: "Publishing steps and testing before sharing",
        paragraphsAr: [
          "النشر نفسه عملية قصيرة: ترفع ملفات مشروعك إلى مستودع على GitHub، ثم تربط المستودع بمنصة الاستضافة أو تفعّل GitHub Pages من إعداداته، فتبني المنصة موقعك وتنشره على الرابط الفرعي خلال دقائق. من تلك اللحظة يصبح كل تحديث تدفعه إلى المستودع منشورًا تلقائيًا في أغلب المنصات، وهذا يعني أن تحسين موقعك لاحقًا لا يتطلب إعادة نشر يدوية بل مجرد تحديث الملفات. احتفظ ببيانات دخول حساباتك في مكان آمن، وفعّل التحقق بخطوتين على حساب GitHub ومنصة الاستضافة، فهذه الحسابات هي مفاتيح موقعك كله ولا يصح تركها بكلمة مرور ضعيفة أو مكررة.",
          "قبل أن تشارك الرابط مع أي إنسان، اختبره بنفسك اختبار زائر غريب: افتحه في نافذة تصفح خاصة أو على هاتف آخر، وتنقل بين كل الصفحات والأقسام، واضغط كل زر ورابط بما فيه أزرار التواصل والواتساب والخرائط، وتأكد أن الصور تظهر وأن النصوص كاملة وأن الموقع سريع على بيانات الهاتف. أخطاء ما بعد النشر شائعة ومحرجة: رابط يعمل عندك لأنه محفوظ في ذاكرة متصفحك ويفشل عند غيرك، أو زر تواصل برقم خاطئ، أو صورة لم تُرفع. عشر دقائق اختبار صادق توفر عليك انطباعًا أول سيئًا لا يُسترد بسهولة عند جمهورك الأول.",
        ],
        paragraphsEn: [
          "Publishing itself is a short process: upload your project files to a GitHub repository, then connect the repository to the hosting platform or enable GitHub Pages in its settings, and the platform builds your site and publishes it on the subdomain within minutes. From that moment, every update you push to the repository is published automatically on most platforms, meaning later improvements need no manual republishing — just updated files. Keep your account credentials somewhere safe and enable two-step verification on GitHub and the hosting platform; these accounts are the keys to your entire site and must never sit behind a weak or reused password.",
          "Before sharing the link with any human, test it yourself as a stranger visitor: open it in a private browsing window or on another phone, move through every page and section, tap every button and link including contact, WhatsApp, and map buttons, and confirm images appear, texts are complete, and the site is fast on mobile data. Post-publishing errors are common and embarrassing: a link that works for you because it is cached in your browser but fails for others, a contact button with a wrong number, or an image that never uploaded. Ten minutes of honest testing spares you a poor first impression with your first audience that is hard to undo.",
        ],
        stepsAr: [
          "ارفع ملفات مشروعك النهائية إلى مستودع GitHub، وتأكد أن لا أسرار أو كلمات مرور داخل الملفات.",
          "فعّل GitHub Pages من إعدادات المستودع أو اربط المستودع بمنصة نشر مجانية اخترتها.",
          "انتظر اكتمال النشر وافتح الرابط الفرعي في نافذة تصفح خاصة كما يراه الزائر الغريب.",
          "اختبر كل صفحة وقسم وزر ورابط، بما فيه التواصل والواتساب، على بيانات الهاتف.",
          "أصلح أي خلل وادفع التحديث، ثم أعد الاختبار حتى يعمل كل شيء من أول ضغطة.",
          "فعّل التحقق بخطوتين على حسابي GitHub والاستضافة واحفظ بيانات الدخول بأمان.",
        ],
        stepsEn: [
          "Upload your final project files to a GitHub repository, ensuring no secrets or passwords are inside the files.",
          "Enable GitHub Pages in the repository settings, or connect the repository to your chosen free deployment platform.",
          "Wait for publishing to finish and open the subdomain link in a private window, as a stranger visitor sees it.",
          "Test every page, section, button, and link — including contact and WhatsApp — on mobile data.",
          "Fix any flaw, push the update, and retest until everything works from the first tap.",
          "Enable two-step verification on your GitHub and hosting accounts and store credentials safely.",
        ],
      },
      {
        headingAr: "المشاركة التي تجلب أول الزوار والتحسين المستمر",
        headingEn: "Sharing that wins first visitors, and continuous improvement",
        paragraphsAr: [
          "رسالة المشاركة الناجحة ليست رابطًا جافًا يُلقى في مجموعة، بل قصة قصيرة وقيمة واضحة ودعوة واحدة محددة: احكِ بصدق أنك بنيت هذا الموقع من هاتفك بالذكاء الاصطناعي دون لابتوب، واذكر ما يقدمه لجمهوره تحديدًا، واطلب رأيًا صريحًا بسؤال محدد كـ«ما أول شيء لفت نظرك أو أربكك؟». الناس تشارك القصص وتتفاعل مع الصدق أكثر مما تتفاعل مع الإعلانات، وجمهورك الأول الطبيعي هو القنوات التي حددتها في خطة الصفحة الواحدة: مجموعاتك وحساباتك ومعارفك في المجال الذي يخدمه الموقع. شارك في مكان واحد أو اثنين أولًا، وتابع الردود ورد عليها بامتنان، قبل أن توسع الانتشار.",
          "اجمع ثلاث ملاحظات حقيقية على الأقل وحسّن بها موقعك في نفس الأسبوع، مميزًا بين ملاحظة الذوق الشخصي وملاحظة الاستخدام الفعلية: «اللون لا يعجبني» رأي يحترم ولا يلزم، أما «لم أجد زر الطلب» أو «النص صغير على هاتفي» فهي أعطال تجربة يجب إصلاحها فورًا. كرر هذه الدورة أسبوعيًا — ملاحظات، تحسين صغير، مشاركة جديدة — وسترى موقعك ينضج بطلب الجمهور الحقيقي لا بتخميناتك. وعندما يثبت المشروع نفسه بزوار منتظمين أو دخل، يصبح شراء نطاق خاص باسمك هو الخطوة المنطقية التالية، تربطه بمنصة الاستضافة نفسها دون تغيير موقعك، ثم تتعمق في كورسات أكاديمية سند الكاملة لإضافة مزايا أكبر كالمدونة المتقدمة أو النماذج أو المتجر.",
        ],
        paragraphsEn: [
          "A successful sharing message is not a dry link dropped into a group, but a short story, clear value, and one specific call: honestly tell how you built this site from your phone with AI and no laptop, state exactly what it offers its audience, and ask for candid opinion with a specific question like 'what first caught your eye or confused you?' People share stories and engage with honesty more than with advertisements, and your natural first audience is the channels you named in the one-page plan: your groups, accounts, and contacts in the field the site serves. Share in one or two places first, follow the replies, and respond with gratitude before widening the spread.",
          "Collect at least three real feedback points and improve your site with them in the same week, distinguishing personal-taste remarks from actual usability ones: 'I don't like the color' is an opinion to respect, not obey, while 'I couldn't find the order button' or 'the text is small on my phone' are experience faults to fix immediately. Repeat this cycle weekly — feedback, small improvement, new sharing — and watch your site mature by real audience demand, not your guesses. When the project proves itself with regular visitors or income, buying a custom domain in your name becomes the logical next step, connected to the same hosting platform without changing your site; then go deeper in Sanad Academy's full courses to add bigger features such as an advanced blog, forms, or a store.",
        ],
      },
    ],
    pitfallsAr: [
      "المشاركة قبل الاختبار الكامل: رابط مكسور أو زر تواصل خاطئ يصنع انطباعًا أول سيئًا يصعب إصلاحه؛ اختبر كل شيء كزائر غريب أولًا.",
      "شراء نطاق خاص قبل إثبات الفكرة: الرابط الفرعي المجاني يكفي للانطلاق، والنطاق يأتي بعد زوار حقيقيين يثبتون أن المشروع يستحق اسمًا مستقلًا.",
      "تجاهل ملاحظات الزوار أو أخذ كل رأي ذوقي كأمر: أصلح أعطال التجربة فورًا، واحترم آراء الذوق دون أن تهدم بها هوية موقعك كل أسبوع.",
    ],
    pitfallsEn: [
      "Sharing before complete testing: a broken link or wrong contact button creates a poor first impression that is hard to fix; test everything as a stranger visitor first.",
      "Buying a custom domain before proving the idea: the free subdomain suffices to launch, and the domain comes after real visitors prove the project deserves an independent name.",
      "Ignoring visitor feedback, or treating every taste opinion as a command: fix experience faults immediately, and respect taste opinions without demolishing your site's identity weekly.",
    ],
    takeawaysAr: [
      "النشر المجاني موثوق: GitHub Pages أو Netlify أو Cloudflare Pages أو Vercel تمنحك رابطًا فرعيًا وHTTPS ونشرًا تلقائيًا مع كل تحديث.",
      "انتبه لحدود الخطط المجانية وشروطها — كقيد الاستخدام التجاري في بعضها — وتحقق منها على الموقع الرسمي قبل الاعتماد عليها.",
      "اختبر الرابط كاملًا كزائر غريب على بيانات الهاتف قبل مشاركته مع أي شخص، واحمِ حساباتك بالتحقق بخطوتين.",
      "شارك بقصة وقيمة ودعوة واحدة، واجمع ثلاث ملاحظات حقيقية وحسّن بها أسبوعيًا، واشترِ نطاقك الخاص بعد إثبات المشروع نفسه.",
    ],
    takeawaysEn: [
      "Free publishing is reliable: GitHub Pages, Netlify, Cloudflare Pages, or Vercel give you a subdomain, HTTPS, and automatic publishing on every update.",
      "Mind free-plan limits and terms — such as commercial-use restrictions on some — and verify them on the official site before relying on them.",
      "Test the link completely as a stranger visitor on mobile data before sharing it with anyone, and protect your accounts with two-step verification.",
      "Share with a story, value, and one call; collect three real feedback points and improve weekly; buy your custom domain after the project proves itself.",
    ],
  },
};
