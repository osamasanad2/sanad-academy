import type { MiniLessonBody } from "./types";
import { automationExpansionBodies } from "./automation-expansion";

// Written bodies for the Automation intensive program: practical tools
// (n8n, Make, Zapier, IFTTT), expanded beyond the lesson videos, with
// honest notes on free-plan limits and platform permissions. The program
// was expanded from 5 to 16 lessons; original lesson slugs and their order
// relative to each other are preserved, new lessons live in
// automation-expansion.ts. Pricing facts verified 2026-12-29 against
// official vendor pages; re-verify before paying.
export const automationBodies: Record<string, MiniLessonBody> = {
  ...automationExpansionBodies,
  intro: {
    explanationAr: [
      "الأتمتة العملية ليست كلامًا نظريًا عن «توفير الوقت»، بل ربط أدوات حقيقية بأسمائها: n8n وMake وZapier وIFTTT تصل بين Google Sheets وTelegram وWhatsApp وحساباتك الاجتماعية، فتنتقل البيانات وحدها من مكان إلى مكان دون نسخ ولصق متكرر. كل مهمة تنجزها اليوم يدويًا أكثر من مرة في الأسبوع — نشر منشور، أو نقل طلب عميل إلى جدول، أو إرسال رد أولي — مرشحة لأن تصبح سير عمل يعمل في الخلفية بينما تركز أنت على القرار والعمل الذي يحتاج إنسانًا.",
      "في هذا البرنامج المكثف تتعلم الأدوات الأربع بحدودها الحقيقية لا بوعود التسويق: n8n مفتوح المصدر باستضافة ذاتية مجانية بلا حدود مهام، وMake وZapier وIFTTT خدمات سحابية جاهزة بخطط مجانية محدودة وأسعار تصعد مع الاستخدام. ثم تتدرج في ستة عشر درسًا من أساسيات العملية وAPIs وHTTP وJSON وwebhooks من الصفر، إلى n8n على الشاشة خطوة بخطوة، فمقارنة Make وZapier وIFTTT وبنائها بيدك، فسير عمل حقيقي للنشر والردود وجمع الطلبات، فذكاء اصطناعي وموثوقية وأمان وتوسع وتسليم احترافي، وتختم بمشروع نظام أتمتة عمل كامل، لأن أتمتة لا تراها ولا تستطيع إيقافها مخاطرة لا مكسب.",
    ],
    explanationEn: [
      "Practical automation is not theory about saving time; it is connecting real tools by name: n8n, Make, Zapier, and IFTTT link Google Sheets, Telegram, WhatsApp, and your social accounts so data moves on its own instead of being copied and pasted again and again. Any task you do manually more than once a week — publishing a post, moving a customer request into a sheet, sending a first reply — is a candidate to become a workflow running in the background while you focus on decisions and work that needs a human.",
      "In this intensive program you learn the four tools with their real limits, not marketing promises: n8n is open source with free self-hosting and no task limits, while Make, Zapier, and IFTTT are ready-made cloud services with limited free plans and prices that rise with usage. You then progress through sixteen lessons from process basics and APIs, HTTP, JSON, and webhooks from zero, to n8n on screen step by step, comparing and hand-building in Make, Zapier, and IFTTT, real publishing, reply, and lead workflows, AI, reliability, security, scaling, and professional delivery, finishing with a complete business automation system project, because automation you cannot see or stop is a risk, not a gain.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "أريد أتمتة مهمة متكررة: [المهمة]. اسألني عن المدخلات والمخرجات وعدد مرات التكرار، ثم رشّح أداة واحدة (n8n أو Make أو Zapier) مع سبب الاختيار.",
      textEn:
        "I want to automate a recurring task: [the task]. Ask me about inputs, outputs, and frequency, then recommend one tool (n8n, Make, or Zapier) with the reason.",
    },
    sections: [
      {
        headingAr: "تشريح أي سير عمل: مشغّل وفلتر وإجراء وتوثيق",
        headingEn: "Anatomy of any workflow: trigger, filter, action, log",
        paragraphsAr: [
          "كل سير عمل مهما كبر يتكون من حلقات بسيطة مرتبة: مشغّل (Trigger) يبدأ التنفيذ مثل إضافة صف جديد في جدول أو وصول رسالة أو حلول موعد مجدول، ثم فلتر أو شرط يقرر هل نكمل أم نتوقف، ثم تنسيق يجهز البيانات بصيغة مناسبة، ثم إجراء (Action) مثل إرسال تنبيه أو نشر منشور، وأخيرًا توثيق يكتب النتيجة والحالة حتى تعرف لاحقًا ما الذي حدث ومتى. حين ترى أي أتمتة بهذه العدسة يصبح بناؤها وتشخيص أعطالها أسهل بكثير.",
          "القاعدة الذهبية: ابدأ بمهمة واحدة صغيرة مؤلمة تتكرر، لا بمشروع أتمتة شامل لكل عملك. سير عمل واحد يعمل بثبات ويوفر عشر دقائق يوميًا أفضل من عشرة سير عمل نصف مكتملة تتعطل بصمت. وبعد أن يثبت الأول، وسّع تدريجيًا وأنت تراقب النتائج، فالأتمتة الناجحة تنمو على مراحل مثبتة لا على حماس البداية.",
        ],
        paragraphsEn: [
          "Every workflow, however large, is made of simple ordered links: a trigger that starts execution, such as a new sheet row, an incoming message, or a scheduled time; a filter or condition that decides whether to continue; formatting that shapes the data; an action such as sending an alert or publishing a post; and finally a log that records the result and status so you later know what happened and when. Seeing any automation through this lens makes building and debugging it far easier.",
          "The golden rule: start with one small, painful, repeated task, not a grand project to automate everything. One workflow that runs reliably and saves ten minutes a day beats ten half-finished workflows failing silently. Once the first proves itself, expand gradually while watching results; successful automation grows in proven stages, not on opening enthusiasm.",
        ],
      },
      {
        headingAr: "الأدوات الأربع في خريطة واحدة",
        headingEn: "The four tools on one map",
        paragraphsAr: [
          "IFTTT الأبسط، مصمم لمهام شخصية صغيرة بين تطبيقاتك وأجهزتك بصيغة «إذا حدث هذا فافعل ذاك». وZapier الأسهل للمبتدئ والأوسع تكاملات مع خدمات الأعمال، لكنه غالبًا الأغلى عند النمو. وMake بصري قوي بفروع وشروط متقدمة وسعر أرخص غالبًا من Zapier. أما n8n فالأقوى والأكثر مرونة لمن يستضيفه بنفسه، مع عقدة كود JavaScript عندما لا يكفي الجاهز. لا توجد أداة أفضل مطلقًا، بل أنسب لمهمتك وميزانيتك ومهارتك.",
          "قبل اختيار أي أداة حدد مهمتك الأولى بدقة واكتب خطواتها اليدوية الحالية كما هي، لأن الأتمتة تنفذ خطوات واضحة ولا تخترع عملية غير موجودة. إذا لم تستطع شرح المهمة لشخص آخر في خمس خطوات، فهي غير جاهزة للأتمتة بعد؛ بسّط العملية أولًا ثم أتمتها.",
        ],
        paragraphsEn: [
          "IFTTT is the simplest, built for small personal tasks between your apps and devices in an if-this-then-that form. Zapier is the easiest for beginners with the widest business integrations, but often the most expensive as you grow. Make is visually powerful with branches and advanced conditions, usually cheaper than Zapier. n8n is the strongest and most flexible if you self-host it, with a JavaScript code node when ready-made nodes are not enough. There is no absolute best tool, only the best fit for your task, budget, and skill.",
          "Before choosing any tool, define your first task precisely and write down its current manual steps as they are, because automation executes clear steps; it does not invent a process that does not exist. If you cannot explain the task to someone else in five steps, it is not ready to automate yet; simplify the process first, then automate it.",
        ],
        stepsAr: [
          "اكتب ثلاث مهام متكررة تستهلك وقتك أسبوعيًا، واختر أصغرها وأوضحها خطوات.",
          "حدد المشغّل: ما الحدث الذي يبدأ المهمة؟ صف جديد، رسالة، أم موعد؟",
          "حدد الإجراء النهائي والنتيجة الموثقة التي تريد رؤيتها بعد كل تنفيذ.",
          "اختر الأداة الأنسب من الخريطة أعلاه وابدأ بخطتها المجانية أو باستضافة n8n.",
          "اختبر ببيانات تجريبية أولًا، ثم فعّل وراقب أول أسبوع قبل التوسع.",
        ],
        stepsEn: [
          "List three repeated tasks eating your week and pick the smallest with the clearest steps.",
          "Define the trigger: what event starts it — a new row, a message, or a schedule?",
          "Define the final action and the logged result you want to see after each run.",
          "Choose the best-fit tool from the map above and start free or self-host n8n.",
          "Test with sample data first, then activate and watch the first week before expanding.",
        ],
      },
      {
        headingAr: "صدق عن الحدود قبل أن تبدأ",
        headingEn: "Honesty about limits before you start",
        paragraphsAr: [
          "الخطط المجانية في الخدمات السحابية محدودة عادة بعدد المهام أو التنفيذات شهريًا وبعدد سير العمل النشط وبسرعة الفحص، فإذا تجاوزت الحد توقفت أتمتتك أو تأخرت حتى الشهر التالي. والأسعار والحدود تتغير بمرور الوقت، لذلك تحقق دائمًا من صفحة التسعير الرسمية قبل الاشتراك أو بناء عملك على خطة بعينها، ولا تعتمد على أرقام سمعتها في فيديو قديم.",
          "كذلك المنصات نفسها تفرض حدودها: النشر الرسمي على Facebook وInstagram يحتاج صلاحيات ومراجعة من Meta، وWhatsApp الرسمي للأعمال له تكلفة محادثات وموافقات على قوالب الرسائل، وYouTube له حصص رفع يومية. الأتمتة الناجحة تصمم على حدود المنصة لا ضدها، والأدوات غير الرسمية التي تتجاوز هذه الحدود قد تعرض حسابك أو رقمك للحظر.",
        ],
        paragraphsEn: [
          "Free plans on cloud services are usually limited by monthly tasks or executions, active workflows, and polling speed; exceed the cap and your automation stops or waits until next month. Prices and limits also change over time, so always check the official pricing page before subscribing or building your business on a specific plan, and never rely on numbers from an old video.",
          "Platforms impose their own limits too: official publishing to Facebook and Instagram needs Meta permissions and review, the official WhatsApp Business platform charges per conversation and requires template approval, and YouTube has daily upload quotas. Successful automation is designed around platform limits, not against them, and unofficial tools that bypass those limits can get your account or number banned.",
        ],
      },
    ],
    pitfallsAr: [
      "أتمتة عملية فوضوية كما هي، فتنتج فوضى أسرع بدل توفير الوقت.",
      "البدء بمشروع ضخم متعدد الفروع قبل إثبات سير عمل صغير واحد.",
      "تجاهل حدود الخطة المجانية وصلاحيات المنصات حتى تتوقف الأتمتة فجأة.",
    ],
    pitfallsEn: [
      "Automating a messy process as-is, producing faster chaos instead of saved time.",
      "Starting with a huge multi-branch project before proving one small workflow.",
      "Ignoring free-plan limits and platform permissions until automation suddenly stops.",
    ],
    takeawaysAr: [
      "كل سير عمل: مشغّل ثم فلتر ثم تنسيق ثم إجراء ثم توثيق.",
      "IFTTT للأبسط، وZapier للأسهل، وMake للبصري القوي، وn8n للأقوى ذاتي الاستضافة.",
      "ابدأ بمهمة صغيرة متكررة واحدة وأثبتها قبل التوسع.",
      "الحدود المجانية وصلاحيات المنصات حقيقية، صمم عليها لا ضدها.",
    ],
    takeawaysEn: [
      "Every workflow: trigger, filter, format, action, log.",
      "IFTTT simplest, Zapier easiest, Make visually strong, n8n strongest self-hosted.",
      "Start with one small repeated task and prove it before expanding.",
      "Free limits and platform permissions are real; design around them.",
    ],
  },
  "n8n-self-hosted": {
    explanationAr: [
      "إذا سألت المبرمجين عن أداة الأتمتة الأولى اليوم ستسمع اسم n8n كثيرًا: أداة مفتوحة المصدر تبني فيها سير العمل بصريًا بعقد (Nodes) متصلة على لوحة، وتربط مئات الخدمات الجاهزة مثل Telegram وGoogle Sheets وWhatsApp وGmail، وعندما لا تكفي العقد الجاهزة تكتب JavaScript داخل عقدة كود بدل أن تتوقف عند حد الأداة. هذا المزيج بين البصري والبرمجي هو سبب حب المبرمجين لها.",
      "ميزتها الكبرى الاستضافة الذاتية: تشغلها على خادمك الصغير أو حاسوبك مجانًا من حيث ترخيص الأداة، فلا حدود مهام شهرية ولا رسوم لكل تنفيذ، وبياناتك وبيانات عملائك تبقى على خادمك أنت لا عند شركة وسيطة. المقابل الصادق أنك مسؤول عن التشغيل والتحديث والنسخ الاحتياطي والأمان، فالمجاني هنا يعني بلا رسوم أداة، لا بلا مسؤولية.",
    ],
    explanationEn: [
      "Ask developers about their first automation tool today and you will hear n8n often: an open-source tool where you build workflows visually with connected nodes on a canvas, link hundreds of ready services such as Telegram, Google Sheets, WhatsApp, and Gmail, and when ready nodes are not enough, write JavaScript inside a code node instead of hitting the tool's ceiling. That blend of visual and programmable is why developers love it.",
      "Its big advantage is self-hosting: run it on your small server or computer with no tool license fee, so no monthly task limits and no per-execution charges, and your data and your customers' data stay on your server, not with an intermediary company. The honest trade-off is that you own uptime, updates, backups, and security; free here means no tool fees, not no responsibility.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "صمّم سير عمل n8n يستقبل بيانات نموذج [الحقول]، يتحقق منها، يحفظها في جدول، ويرسل لي تنبيهًا. اذكر العقد بالترتيب وإعدادات كل عقدة الأساسية.",
      textEn:
        "Design an n8n workflow that receives form data [the fields], validates it, saves it to a sheet, and alerts me. List the nodes in order with each node's key settings.",
    },
    sections: [
      {
        headingAr: "لماذا n8n قوية؟ ثلاث ركائز",
        headingEn: "Why n8n is strong: three pillars",
        paragraphsAr: [
          "الركيزة الأولى مفتوح المصدر والاستضافة الذاتية بلا حدود مهام: سير عمل ينفذ مئة مرة أو مئة ألف مرة يكلفك موارد خادمك فقط. والثانية مئات التكاملات الجاهزة مع خدمات شائعة، إضافة إلى عقدة HTTP عامة تربط أي خدمة لها واجهة برمجية حتى لو لم يوجد تكامل جاهز. والثالثة عقدة الكود: تعبيرات وJavaScript لتحويل البيانات وحسابها وتصفيتها بمنطقك الخاص.",
          "لكن القوة لها ثمن تعلم: واجهة n8n أغنى وأعقد من Zapier، وفهم بنية البيانات التي تنتقل بين العقد (غالبًا JSON) يساعد كثيرًا. ابدأ بسير عمل خطي بسيط من عقدتين أو ثلاث، وافحص مخرجات كل عقدة قبل وصل التالية، وستبني حدسك بسرعة دون غرق في الخيارات المتقدمة من اليوم الأول.",
        ],
        paragraphsEn: [
          "First pillar: open source and self-hosting with no task limits; a workflow running a hundred or a hundred thousand times costs only your server resources. Second: hundreds of ready integrations with popular services, plus a generic HTTP node that connects any service with an API even without a ready integration. Third: the code node, with expressions and JavaScript to transform, compute, and filter data with your own logic.",
          "Power has a learning cost: n8n's interface is richer and more complex than Zapier's, and understanding the data structure flowing between nodes (usually JSON) helps a lot. Start with a simple linear workflow of two or three nodes, inspect each node's output before wiring the next, and your intuition will build quickly without drowning in advanced options on day one.",
        ],
      },
      {
        headingAr: "الاستضافة الذاتية مقابل سحابة n8n المدفوعة",
        headingEn: "Self-hosting vs. paid n8n cloud",
        paragraphsAr: [
          "الاستضافة الذاتية تعني تشغيل n8n بنفسك، غالبًا بحاوية Docker على خادم افتراضي صغير رخيص أو على حاسوب يعمل باستمرار، مع نطاق وشهادة HTTPS إذا أردت استقبال Webhooks من خدمات خارجية. التكلفة الحقيقية هي ثمن الخادم إن لم يكن عندك واحد، ووقتك في الإعداد والتحديث والنسخ الاحتياطي. أما سحابة n8n الرسمية فجاهزة بلا صيانة لكن بخطط مدفوعة وحدود تنفيذ، وهي مناسبة لمن يريد البدء فورًا ولا يريد إدارة خادم.",
          "قرار عملي: إذا كنت مرتاحًا مع أساسيات الخوادم أو تريد التعلم، فالاستضافة الذاتية أوفر على المدى الطويل وتمنحك سيطرة كاملة على البيانات. وإذا كان وقتك أغلى من رسم الاشتراك أو عملك حساسًا للتوقف، فالسحابة أو خدمة جاهزة مثل Make قد تكون أرشد. وفي الحالتين فعّل النسخ الاحتياطي لقاعدة بيانات n8n وملفات الإعداد، لأن فقدان الخادم دون نسخة يعني فقدان سير عملك وبيانات الاعتماد المشفرة.",
        ],
        paragraphsEn: [
          "Self-hosting means running n8n yourself, usually as a Docker container on a small cheap virtual server or an always-on computer, with a domain and HTTPS certificate if you want to receive webhooks from external services. The real cost is the server if you do not have one, plus your time on setup, updates, and backups. The official n8n cloud is ready with no maintenance but paid plans and execution limits, suited to starting immediately without managing a server.",
          "A practical rule: if you are comfortable with server basics or want to learn, self-hosting is cheaper long-term and gives full control of data. If your time costs more than a subscription or your work cannot tolerate downtime, the cloud or a ready service like Make may be wiser. Either way, back up n8n's database and configuration, because losing the server without a backup means losing your workflows and encrypted credentials.",
        ],
      },
      {
        headingAr: "بناء عملي: تنبيه Telegram عند صف جديد في Google Sheets",
        headingEn: "Hands-on build: Telegram alert on a new Google Sheets row",
        paragraphsAr: [
          "هذا سير العمل الأشهر بداية لأنه يحل ألمًا حقيقيًا: طلبات العملاء تصل إلى جدول Google Sheets من نموذج، وأنت لا تريد فتح الجدول كل ساعة لتعرف هل وصل طلب جديد. الحل: مشغّل يراقب الصفوف الجديدة، وعقدة Telegram ترسل تنبيهًا فوريًا إلى هاتفك فيه اسم العميل ورقمه وطلبه، ثم تحديث في الجدول يوثق أن التنبيه أُرسل حتى لا يتكرر.",
          "لاحظ التشريح الكامل أثناء البناء: مشغّل يبدأ، وفلتر يتأكد أن الصف مكتمل البيانات، وتنسيق يجهز نص الرسالة، وإجراء يرسل، وتحديث يوثق. كل سير عمل أكبر لاحقًا — نشر أو ردود أو تقارير — هو هذه الحلقات نفسها بترتيب أوسع، فإتقان هذا المثال الصغير أساس كل ما بعده.",
        ],
        paragraphsEn: [
          "This is the classic first workflow because it solves a real pain: customer requests land in a Google Sheet from a form, and you do not want to open the sheet every hour to check for new ones. The fix: a trigger watches for new rows, a Telegram node sends an instant alert to your phone with the customer's name, number, and request, then a sheet update logs that the alert was sent so it never repeats.",
          "Notice the full anatomy while building: a trigger starts, a filter checks the row is complete, formatting prepares the message text, an action sends, and an update logs. Every larger workflow later — publishing, replies, reports — is these same links in a wider arrangement, so mastering this small example grounds everything after it.",
        ],
        stepsAr: [
          "شغّل n8n على خادمك أو حاسوبك وافتح لوحته، وأنشئ سير عمل جديدًا وسمّه باسم واضح مثل «تنبيه طلبات Sheets».",
          "أنشئ بوت Telegram عبر BotFather واحصل على رمز البوت، واحفظه في مخزن بيانات اعتماد n8n لا داخل العقدة مباشرة، واعرف رقم محادثتك أو مجموعتك المستهدفة.",
          "أضف عقدة مشغّل Google Sheets بحدث «صف جديد» (Row Added)، واربط حساب Google بصلاحية الوصول إلى الجدول المقصود، واختر الملف والورقة.",
          "أضف عقدة فلتر (IF) تتأكد أن حقل الهاتف أو الاسم غير فارغ، حتى لا تصلك تنبيهات عن صفوف ناقصة أو تجريبية.",
          "أضف عقدة Telegram بإجراء إرسال رسالة، واكتب نصًا يجمع الحقول بتعبيرات n8n مثل الاسم والهاتف ونوع الطلب، فيصل التنبيه مفهومًا بلا فتح الجدول.",
          "أضف عقدة تحديث Google Sheets تكتب «تم التنبيه» وتاريخ الإرسال في عمود حالة، ثم فعّل سير العمل واختبره بصف تجريبي حقيقي وتأكد من وصول الرسالة وتوثيق الحالة.",
        ],
        stepsEn: [
          "Run n8n on your server or computer, open its canvas, create a new workflow, and name it clearly, such as Sheets lead alerts.",
          "Create a Telegram bot via BotFather, get its token, store it in n8n's credential vault rather than inside a node, and find your target chat or group ID.",
          "Add a Google Sheets trigger node on the Row Added event, connect your Google account with access to the target sheet, and pick the file and worksheet.",
          "Add an IF filter node checking the phone or name field is not empty, so incomplete or test rows never alert you.",
          "Add a Telegram node sending a message whose text combines fields with n8n expressions — name, phone, request type — so the alert is clear without opening the sheet.",
          "Add a Google Sheets update node writing Alerted plus the send date into a status column, then activate the workflow, test with a real sample row, and confirm both the message and the logged status.",
        ],
      },
    ],
    pitfallsAr: [
      "استضافة ذاتية دون نسخ احتياطي، فتضيع سير العمل وبيانات الاعتماد مع أول عطل خادم.",
      "لصق المفاتيح والرموز داخل العقد أو الكود بدل مخزن بيانات الاعتماد المشفر.",
      "بناء سير عمل عملاق واحد لكل شيء بدل سير عمل صغيرة منفصلة سهلة التشخيص.",
    ],
    pitfallsEn: [
      "Self-hosting without backups, losing workflows and credentials at the first server failure.",
      "Pasting keys and tokens inside nodes or code instead of the encrypted credential vault.",
      "Building one giant workflow for everything instead of small, diagnosable ones.",
    ],
    takeawaysAr: [
      "n8n مفتوح المصدر: استضافة ذاتية بلا حدود مهام وبياناتك على خادمك.",
      "مئات التكاملات الجاهزة وعقدة HTTP وكود JavaScript عند الحاجة.",
      "المجاني يعني بلا رسوم أداة، لكن التشغيل والنسخ والأمان مسؤوليتك.",
      "مشغّل Sheets ثم فلتر ثم Telegram ثم توثيق الحالة: نموذج كل سير عمل.",
    ],
    takeawaysEn: [
      "n8n is open source: self-host with no task limits, data on your server.",
      "Hundreds of ready integrations, an HTTP node, and JavaScript when needed.",
      "Free means no tool fees; uptime, backups, and security are yours.",
      "Sheets trigger, filter, Telegram, status log: the model for every workflow.",
    ],
  },
  "make-zapier-ifttt-compare": {
    explanationAr: [
      "n8n ليس الخيار الوحيد. Make وZapier وIFTTT أدوات سحابية جاهزة تعمل بلا خادم ولا صيانة: تسجل، وتربط حساباتك، وتبني سير العمل، وتتولى الشركة التشغيل. المقابل أن لكل منها حدود خطط مجانية وأسعارًا تصعد مع عدد المهام والتنفيذات، فاختيارك الخاطئ قد يعني دفعًا زائدًا كل شهر أو توقف أتمتتك منتصف الشهر عند بلوغ الحد.",
      "هذه مقارنة صادقة بلا انحياز لأداة: قوة كل أداة وضعفها الحقيقي، وحدود المجاني بصدق، ومتى يستحق الدفع فعلًا ومتى يكون إهدارًا. والأسعار والحدود تتغير مع الوقت، لذلك تعامل مع أي أرقام تسمعها كنقطة بداية للتحقق من صفحة التسعير الرسمية، لا كحقيقة ثابتة تبني عليها ميزانيتك لسنوات.",
      "أرقام هذا الدرس تحققنا منها من الصفحات الرسمية للشركات في 2026-12-29: Make المجانية 1,000 اعتماد شهريًا وسيناريوهان نشطان وحد أدنى 15 دقيقة بين التشغيلات، وCore من 9 دولارات شهريًا لعشرة آلاف اعتماد؛ وZapier المجانية 100 مهمة شهريًا وZap بخطوتين وفحص كل 15 دقيقة، وProfessional من 19.99 دولار شهريًا بالفوترة السنوية لسبعمئة وخمسين مهمة؛ وIFTTT المجانية 1,000 اعتماد شهريًا وApplets غير محدودة وفحص كل ساعة، وStarter من 4.99 دولار شهريًا لخمسة آلاف اعتماد؛ وn8n ذاتية الاستضافة بلا حدود تنفيذ، وسحابتها Starter من نحو 20 يورو شهريًا بالفوترة السنوية لألفين وخمسمئة تنفيذ وPro من نحو 50 يورو لعشرة آلاف تنفيذ، وقد تختلف عملة العرض والضرائب حسب المنطقة. أعد التحقق من صفحة التسعير الرسمية قبل أي دفع، فالخطط والأسعار تتغير وقد تغيرت فعلًا أكثر من مرة.",
    ],
    explanationEn: [
      "n8n is not the only option. Make, Zapier, and IFTTT are ready cloud tools that run with no server and no maintenance: sign up, connect your accounts, build the workflow, and the company handles operations. The trade-off is that each has free-plan limits and prices rising with tasks and executions, so a wrong choice can mean overpaying monthly or your automation stopping mid-month at the cap.",
      "This is an honest comparison with no tool bias: each tool's real strengths and weaknesses, free limits stated plainly, and when paying is truly worth it versus wasteful. Prices and limits change over time, so treat any numbers you hear as a starting point to verify on the official pricing page, not a fixed truth to budget on for years.",
      "This lesson's figures were verified from the vendors' official pages on 2026-12-29: Make Free gives 1,000 credits monthly, 2 active scenarios, and a 15-minute minimum interval, with Core from $9 monthly for 10,000 credits; Zapier Free gives 100 tasks monthly, two-step Zaps, and 15-minute polling, with Professional from $19.99 monthly billed yearly for 750 tasks; IFTTT Free gives 1,000 credits monthly, unlimited Applets, and hourly polling, with Starter from $4.99 monthly for 5,000 credits; and n8n self-hosted has no execution limits, while its cloud Starter starts at about €20 monthly billed yearly for 2,500 executions and Pro at about €50 for 10,000, with display currency and taxes varying by region. Re-verify on the official pricing page before any payment, because plans and prices change and have changed repeatedly.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "قارن Make وZapier وIFTTT لحالتي: [حالة الاستخدام وعدد العمليات شهريًا]. رتّبها بالتكلفة والسهولة والحدود، واختر لي واحدة مع التبرير.",
      textEn:
        "Compare Make, Zapier, and IFTTT for my case: [use case and monthly operations]. Rank them by cost, ease, and limits, and pick one for me with justification.",
    },
    sections: [
      {
        headingAr: "شخصية كل أداة في سطر، ثم الجدول الكامل",
        headingEn: "Each tool's character in a line, then the full table",
        paragraphsAr: [
          "IFTTT الأبسط لمهام شخصية صغيرة بين تطبيقاتك وأجهزتك المنزلية، بمنطق خطي محدود. وZapier الأسهل للمبتدئ والأوسع تكاملات مع خدمات الأعمال، يبنى به غير المبرمج بسرعة، لكنه غالبًا الأغلى عند نمو عدد المهام. وMake بصري قوي بفروع وشروط ومعالجة بيانات متقدمة وسعره أرخص غالبًا من Zapier مقابل قوة أكبر. وn8n الأقوى والأكثر مرونة لمن يملك خادمًا ويستضيفه بنفسه بلا حدود مهام.",
          "تدرج القوة يوضح الصورة: مشاركة بسيطة بين تطبيقين تكفيها IFTTT، وربط نموذج بنظام عملاء وإشعار بريدي ينجزه Zapier بسهولة، وفروع حسب قيمة العميل ومسارات متعددة تتألق فيها Make، ومنطق كامل وكود وبيانات حساسة على خادمك مجال n8n. ابدأ بأبسط أداة تكفيك اليوم، وانتقل عند الحاجة الحقيقية لا عند الإعجاب بالميزات.",
        ],
        paragraphsEn: [
          "IFTTT is simplest for small personal tasks between your apps and home devices, with limited linear logic. Zapier is easiest for beginners with the widest business integrations, letting non-programmers build fast, but usually priciest as task volume grows. Make is visually strong with branches, conditions, and advanced data handling, often cheaper than Zapier for more power. n8n is strongest and most flexible if you have a server and self-host with no task limits.",
          "A power ladder clarifies it: a simple share between two apps fits IFTTT; connecting a form to a CRM with email alerts is easy Zapier work; branches by customer value and multiple routes are where Make shines; full logic, code, and sensitive data on your server is n8n territory. Start with the simplest tool that suffices today and move when a real need appears, not when features impress you.",
        ],
        table: {
          headersAr: ["وجه المقارنة", "n8n", "Make", "Zapier", "IFTTT"],
          headersEn: ["Aspect", "n8n", "Make", "Zapier", "IFTTT"],
          rowsAr: [
            [
              "النوع",
              "مفتوح المصدر، استضافة ذاتية أو سحابة مدفوعة",
              "سحابي جاهز",
              "سحابي جاهز",
              "سحابي جاهز",
            ],
            [
              "سهولة البدء",
              "متوسطة، تناسب المبرمجين أكثر",
              "متوسطة، بصرية بالفروع",
              "الأسهل للمبتدئ",
              "الأبسط على الإطلاق",
            ],
            [
              "قوة المنطق",
              "الأقوى: فروع وكود JavaScript",
              "قوية: فروع وشروط ومعالجة بيانات",
              "جيدة، خطية غالبًا بخطوات متعددة",
              "محدودة: إذا حدث هذا فافعل ذاك",
            ],
            [
              "التكاملات",
              "مئات الجاهزة + HTTP لأي واجهة",
              "واسعة لخدمات الأعمال",
              "الأوسع لخدمات الأعمال",
              "تطبيقات وأجهزة شخصية كثيرة",
            ],
            [
              "الخطة المجانية (تحقق 2026-12-29)",
              "ذاتية الاستضافة بلا حدود تنفيذ؛ سحابة مدفوعة من نحو €20 شهريًا سنويًا لـ2,500 تنفيذ",
              "1,000 اعتماد شهريًا وسيناريوهان نشطان وفحص 15 دقيقة؛ مدفوع من $9 شهريًا لـ10,000 اعتماد",
              "100 مهمة شهريًا وZap بخطوتين وفحص 15 دقيقة؛ مدفوع من $19.99 شهريًا سنويًا لـ750 مهمة",
              "1,000 اعتماد شهريًا وApplets غير محدودة وفحص كل ساعة؛ مدفوع من $4.99 شهريًا لـ5,000 اعتماد",
            ],
            [
              "التكلفة عند النمو",
              "ثمن الخادم فقط غالبًا",
              "أرخص غالبًا من Zapier",
              "الأغلى غالبًا مع كثرة المهام",
              "رخيصة لمهام شخصية",
            ],
            [
              "البيانات والخصوصية",
              "على خادمك عند الاستضافة الذاتية",
              "عند الشركة الوسيطة",
              "عند الشركة الوسيطة",
              "عند الشركة الوسيطة",
            ],
            [
              "الأنسب لـ",
              "حجم كبير وبيانات حساسة ومهارة تقنية",
              "سير عمل بصري معقد بسعر معقول",
              "بداية سريعة بلا برمجة",
              "مهام شخصية ومنزلية بسيطة",
            ],
          ],
          rowsEn: [
            [
              "Type",
              "Open source, self-hosted or paid cloud",
              "Ready cloud",
              "Ready cloud",
              "Ready cloud",
            ],
            [
              "Getting started",
              "Medium, suits developers more",
              "Medium, visual with branches",
              "Easiest for beginners",
              "Simplest of all",
            ],
            [
              "Logic power",
              "Strongest: branches and JavaScript code",
              "Strong: branches, conditions, data handling",
              "Good, mostly linear multi-step",
              "Limited: if this then that",
            ],
            [
              "Integrations",
              "Hundreds ready plus HTTP for any API",
              "Wide business services",
              "Widest business services",
              "Many personal apps and devices",
            ],
            [
              "Free plan (verified 2026-12-29)",
              "Self-hosted with no execution limits; paid cloud from about €20/mo billed yearly for 2,500 executions",
              "1,000 credits/mo, 2 active scenarios, 15-min interval; paid from $9/mo for 10,000 credits",
              "100 tasks/mo, two-step Zaps, 15-min polling; paid from $19.99/mo billed yearly for 750 tasks",
              "1,000 credits/mo, unlimited Applets, hourly polling; paid from $4.99/mo for 5,000 credits",
            ],
            [
              "Cost as you grow",
              "Usually just the server cost",
              "Often cheaper than Zapier",
              "Often priciest at high task volume",
              "Cheap for personal tasks",
            ],
            [
              "Data and privacy",
              "On your server when self-hosted",
              "With the intermediary company",
              "With the intermediary company",
              "With the intermediary company",
            ],
            [
              "Best for",
              "High volume, sensitive data, technical skill",
              "Complex visual workflows at fair price",
              "Fast no-code start",
              "Simple personal and home tasks",
            ],
          ],
        },
      },
      {
        headingAr: "حدود الخطط المجانية بصدق",
        headingEn: "Free-plan limits, honestly",
        paragraphsAr: [
          "النمط العام في الخدمات السحابية: الخطة المجانية محدودة بعدد العمليات أو المهام شهريًا، وبعدد سير العمل النشط، وبفاصل زمني أطول بين فحوص المشغلات، وأحيانًا بلا ميزات متقدمة كالفروع أو سجل تنفيذ طويل. هذا يكفي للتجربة وسير عمل شخصي خفيف، لكنه لا يكفي عملًا يعتمد على كل طلب عميل؛ فبلوغ الحد منتصف الشهر يعني تنفيذات تتوقف أو تنتظر، وطلبات قد تضيع بصمت إن لم تراقب.",
          "انتبه أيضًا لطريقة العدّ: مهمة واحدة في نظرك قد تُحسب عمليات متعددة عند الأداة، فكل خطوة أو فرع أو صف يعالج قد يستهلك من رصيدك. لذلك قبل الاشتراك اقرأ تعريف الأداة للعملية أو المهمة في صفحة التسعير، وجرّب سير عملك الحقيقي على الخطة المجانية أسبوعًا وقس استهلاكك الفعلي بدل التخمين.",
        ],
        paragraphsEn: [
          "The general cloud pattern: free plans cap monthly operations or tasks, active workflows, and polling intervals, sometimes without advanced features like branches or long execution history. That suffices for experimenting and light personal automation, but not a business depending on every customer request; hitting the cap mid-month means executions stop or queue, and requests can vanish silently if you are not watching.",
          "Watch how counting works too: one task in your mind may count as several operations, since each step, branch, or processed row can consume quota. Before subscribing, read the tool's definition of an operation or task on its pricing page, and run your real workflow on the free plan for a week to measure actual consumption instead of guessing.",
        ],
      },
      {
        headingAr: "متى تدفع ومتى لا تدفع؟",
        headingEn: "When to pay and when not to",
        paragraphsAr: [
          "ادفع عندما يثبت سير العمل قيمته وتقترب من حد الخطة المجانية باستمرار، أو عندما تحتاج ميزة مدفوعة محددة كفروع متقدمة أو فحص أسرع أو سجل أطول، أو عندما تكون كلفة توقف الأتمتة أعلى من الاشتراك. ولا تدفع لمجرد الإعجاب أو خوفًا من حد لم تقترب منه، ولا قبل قياس استخدامك الحقيقي؛ فكثيرون يدفعون شهريًا مقابل سعة لا يستخدمون عشرها.",
          "وفكر في تكلفة النمو بعد سنة: إذا تضاعفت مهامك عشر مرات، هل تبقى الأداة اقتصادية أم يصبح الانتقال إلى Make أو استضافة n8n ذاتيًا أوفر بكثير؟ اختيار أداة اليوم قرار يصعب التراجع عنه بعد بناء عشرات سير العمل عليها، فاختر بوعي بنموك المتوقع لا بحجمك اليوم فقط.",
        ],
        paragraphsEn: [
          "Pay when the workflow has proven its value and you repeatedly approach the free cap, when you need a specific paid feature such as advanced branches, faster polling, or longer history, or when automation downtime costs more than the subscription. Do not pay out of admiration or fear of a cap you are nowhere near, and never before measuring real usage; many pay monthly for capacity they barely touch.",
          "Think about growth cost after a year: if your tasks grow tenfold, does the tool stay economical, or do Make or self-hosted n8n become far cheaper? Today's tool choice is hard to reverse after building dozens of workflows on it, so choose with your expected growth in mind, not only today's size.",
        ],
        stepsAr: [
          "احسب مهامك الشهرية المتوقعة: عدد مرات التنفيذ مضروبًا في خطوات كل سير عمل.",
          "جرّب الخطة المجانية للأداة المرشحة بسير عمل حقيقي أسبوعًا كاملًا وراقب الاستهلاك.",
          "تحقق من حدود وأسعار صفحة التسعير الرسمية الحالية، لا من مقالات قديمة.",
          "قدّر تكلفة النمو بعد سنة عند ضعف حجمك وعند عشرة أضعافه وقارن بين الأدوات.",
          "قرر بأرقامك: ابق مجانيًا، أو ادفع، أو استضف n8n بنفسك إن كان الحجم كبيرًا.",
        ],
        stepsEn: [
          "Estimate monthly tasks: executions multiplied by steps per workflow.",
          "Trial the candidate tool's free plan with a real workflow for a full week and watch consumption.",
          "Verify current limits and prices on the official pricing page, not old articles.",
          "Estimate growth cost after a year at double and ten times your volume, and compare tools.",
          "Decide from your numbers: stay free, pay, or self-host n8n if volume is high.",
        ],
      },
    ],
    pitfallsAr: [
      "الدفع قبل قياس الاستخدام الحقيقي، فتدفع مقابل سعة لا تحتاجها.",
      "تجاهل حد المهام الشهري فتتوقف الأتمتة منتصف الشهر وتضيع طلبات.",
      "اختيار أداة معقدة غالية لمهمة بسيطة تكفيها أداة أبسط أو مجانية.",
    ],
    pitfallsEn: [
      "Paying before measuring real usage, buying capacity you do not need.",
      "Ignoring the monthly task cap so automation stops mid-month and requests are lost.",
      "Choosing a complex, pricey tool for a simple task a simpler or free tool covers.",
    ],
    takeawaysAr: [
      "IFTTT للأبسط الشخصي، وZapier للأسهل، وMake للبصري القوي الأرخص غالبًا، وn8n للأقوى ذاتيًا.",
      "المجاني محدود المهام والسرعة، وطريقة عدّ العمليات أهم من الرقم المعلن.",
      "قس استخدامك أسبوعًا حقيقيًا قبل أي اشتراك.",
      "احسب تكلفة النمو بعد سنة قبل تثبيت أداتك.",
    ],
    takeawaysEn: [
      "IFTTT simplest personal, Zapier easiest, Make strong visual and often cheaper, n8n strongest self-hosted.",
      "Free plans limit tasks and speed; how operations are counted matters more than the headline number.",
      "Measure a real week of usage before any subscription.",
      "Calculate growth cost after a year before locking in your tool.",
    ],
  },
  "real-workflows-social-leads": {
    explanationAr: [
      "هذا هو التطبيق الذي يريده الجميع: محتوى ينشر تلقائيًا على Facebook وInstagram وYouTube من مصدر واحد، وطلبات عملاء تجمع في جدول دون تدخل، وردود أولية مهذبة على WhatsApp وTelegram تؤكد الاستلام فورًا. حلقتان متكاملتان — نشر يوثق رابطه، وطلب يحفظ وينبه ويرد عليه — تحول جدولك إلى غرفة تحكم لمحتواك وعملائك، وأنت تراجع وتقرر بدل النسخ واللصق طوال اليوم.",
      "لكن بصدق كامل: المنصات لا تفتح كل أبوابها للأتمتة. النشر الرسمي على Facebook وInstagram يحتاج صلاحيات ومراجعة من Meta، وWhatsApp الرسمي للأعمال له تكلفة محادثات وموافقات قوالب، وYouTube له حصص رفع يومية. سير العمل الناجح يصمم على هذه الحدود ويستفيد من القنوات الرسمية، لأن الأدوات غير الرسمية التي تتجاوزها قد تعرض حسابك ورقمك للحظر وتضيع جمهورك الذي بنيته.",
    ],
    explanationEn: [
      "This is the application everyone wants: content publishing automatically to Facebook, Instagram, and YouTube from one source, customer requests collected into a sheet untouched, and polite first replies on WhatsApp and Telegram confirming receipt instantly. Two complementary loops — publishing that logs its link, and a request that is saved, alerted, and answered — turn your sheet into a control room for content and customers, while you review and decide instead of copying and pasting all day.",
      "But with full honesty: platforms do not open every door to automation. Official publishing to Facebook and Instagram needs Meta permissions and review, the official WhatsApp Business platform charges per conversation and requires template approvals, and YouTube has daily upload quotas. A successful workflow designs around these limits using official channels, because unofficial tools bypassing them can get your account and number banned and lose the audience you built.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "ابنِ سير عمل حقيقيًا: عند وصول عميل محتمل جديد من [المصدر]، أضفه إلى جدول، أرسل له رسالة ترحيب، ونبّهني فورًا. اذكر خطوات الاختبار قبل التفعيل.",
      textEn:
        "Build a real workflow: when a new lead arrives from [the source], add it to a sheet, send a welcome message, and alert me instantly. Include testing steps before activation.",
    },
    sections: [
      {
        headingAr: "نشر مجدول من مصدر واحد: جدول المحتوى",
        headingEn: "Scheduled publishing from one source: the content sheet",
        paragraphsAr: [
          "الفكرة أن يكون عندك جدول محتوى واحد في Google Sheets فيه لكل منشور: النص، ورابط الصورة أو الفيديو، والمنصة المستهدفة، وموعد النشر، وعمود حالة. سير عمل مجدول يفحص الجدول دوريًا، يلتقط ما حان وقته وحالته «جاهز»، ينشره أو يجدوله عبر القناة الرسمية المتاحة، ثم يكتب في الجدول رابط المنشور وحالته «تم النشر» أو سبب الفشل. بهذا ترى خطتك كلها في مكان واحد وتعرف ما نُشر وما ينتظر وما تعثر.",
          "راعِ اختلاف المنصات في التصميم: نص واحد قد يحتاج تكييفًا لطول كل منصة ووسومها وصيغة وسائطها، فاجعل في الجدول أعمدة منفصلة عند الحاجة بدل إجبار كل المنصات على نسخة واحدة. وابدأ بمنصة واحدة تملك صلاحيتها الرسمية كاملة، وأضف الباقي تدريجيًا بعد إثبات الحلقة، لأن كل منصة تضيف صلاحياتها وحدودها الخاصة.",
        ],
        paragraphsEn: [
          "The idea is one content sheet in Google Sheets holding, per post: the text, image or video link, target platform, publish time, and a status column. A scheduled workflow checks the sheet periodically, picks rows whose time arrived and status is Ready, publishes or schedules them through the available official channel, then writes back the post link and a Published status or the failure reason. Your whole plan lives in one place, showing what published, what waits, and what stumbled.",
          "Design for platform differences: one text may need adapting to each platform's length, hashtags, and media format, so use separate columns when needed instead of forcing one version everywhere. Start with one platform where you hold full official permission and add the rest gradually after proving the loop, because each platform brings its own permissions and limits.",
        ],
        stepsAr: [
          "أنشئ جدول محتوى بأعمدة: العنوان، النص، رابط الوسائط، المنصة، موعد النشر، الحالة، رابط المنشور.",
          "املأ صفوف أسبوع كامل واجعل الحالة «جاهز» لما راجعته فقط، فالأتمتة تنشر ما تعتمده أنت.",
          "ابنِ سير عمل بمشغّل مجدول كل ربع ساعة يقرأ الصفوف الجاهزة التي حان موعدها.",
          "انشر عبر القناة الرسمية للمنصة أو جدول داخل أدواتها الرسمية إن لم تملك صلاحية نشر برمجية.",
          "وثّق في الجدول رابط المنشور والحالة أو رسالة الخطأ، وفعّل تنبيه Telegram عند أي فشل.",
        ],
        stepsEn: [
          "Create a content sheet with columns: title, text, media link, platform, publish time, status, post link.",
          "Fill a full week of rows and mark Ready only what you reviewed; automation publishes what you approve.",
          "Build a workflow with a schedule trigger every fifteen minutes reading ready rows whose time arrived.",
          "Publish via the platform's official channel, or schedule inside its official tools if you lack programmatic publishing permission.",
          "Log the post link and status or error message in the sheet, and enable a Telegram alert on any failure.",
        ],
      },
      {
        headingAr: "جمع الطلبات والردود الأولية: رحلة العميل",
        headingEn: "Lead capture and first replies: the customer journey",
        paragraphsAr: [
          "رحلة العميل الآلية: نموذج طلب أو رسالة تطلق سير العمل، فيحفظ بيانات العميل في Google Sheets مع وقت الوصول ومصدره، ويصلك تنبيه Telegram فوري بملخص الطلب، ويصل العميل رد أولي مهذب يؤكد استلام طلبه ويخبره بموعد الرد البشري المتوقع. بهذا لا يضيع طلب في زحام الرسائل، ولا ينتظر العميل في صمت، وتصل أنت إلى محادثة منظمة بياناتها محفوظة.",
          "الرد الأولي الآلي يستقبل وينظم، لكنه لا يبني الثقة ولا يغلق الصفقة؛ اجعله قصيرًا وصادقًا يوضح أنه تأكيد استلام وأن إنسانًا سيتابع، ولا تدعه يعد بأسعار أو مواعيد لم تعتمدها. وكلما كان التنبيه الداخلي أغنى بالسياق — اسم العميل وطلبه ومصدره — كان ردك البشري أسرع وأدق.",
        ],
        paragraphsEn: [
          "The automated customer journey: a request form or message triggers the workflow, which saves the customer's data in Google Sheets with arrival time and source, sends you an instant Telegram alert summarizing the request, and delivers the customer a polite first reply confirming receipt and stating when a human will follow up. No request gets lost in message clutter, no customer waits in silence, and you arrive at an organized conversation with data already saved.",
          "An automated first reply receives and organizes; it does not build trust or close the deal. Keep it short and honest, clear that it confirms receipt and a human will follow up, and never let it promise prices or dates you have not approved. The richer your internal alert's context — customer name, request, source — the faster and sharper your human reply.",
        ],
        stepsAr: [
          "اربط نموذج الطلب بسير العمل عبر Webhook أو مشغّل Google Sheets عند إضافة صف.",
          "احفظ كل طلب في جدول العملاء مع الوقت والمصدر وحالة «جديد».",
          "أرسل تنبيه Telegram فوريًا إليك فيه الاسم والهاتف وملخص الطلب.",
          "أرسل للعميل ردًا أوليًا رسميًا يؤكد الاستلام وموعد المتابعة البشرية.",
          "حدّث حالة الطلب في الجدول مع كل خطوة، وراجع الطلبات الجديدة يوميًا بنفسك.",
        ],
        stepsEn: [
          "Connect the request form to the workflow via webhook or a Google Sheets row-added trigger.",
          "Save every request in the customers sheet with time, source, and a New status.",
          "Send yourself an instant Telegram alert with name, phone, and request summary.",
          "Send the customer an official first reply confirming receipt and human follow-up time.",
          "Update the request status in the sheet at each step, and review new requests daily yourself.",
        ],
      },
      {
        headingAr: "حدود وصلاحيات المنصات بصدق",
        headingEn: "Platform limits and permissions, honestly",
        paragraphsAr: [
          "Meta تحمي منصاتها: النشر البرمجي على صفحات Facebook وحسابات Instagram الاحترافية يمر عبر واجهاتها الرسمية ويحتاج تطبيقًا وصلاحيات محددة ومراجعة (App Review) لأنواع كثيرة من الوصول، خاصة ما يمس حسابات الآخرين. عمليًا قد تستطيع أتمتة صفحتك أنت بصلاحيات أيسر من خدمة تقدمها لعملاء آخرين، فاختبر مسارك الرسمي مبكرًا ولا تبنِ وعودًا لعملاء قبل تأكد الصلاحية.",
          "WhatsApp الرسمي للأعمال (WhatsApp Business Platform) هو الطريق الآمن لعمل جاد: رقم أعمال موثق، وقوالب رسائل معتمدة للرسائل البادئة خارج نافذة المحادثة، وتكلفة لكل محادثة تختلف بالبلد والنوع. أما الأدوات غير الرسمية التي تربط رقمك الشخصي بطرق ملتوية فتخالف شروط WhatsApp وقد تؤدي إلى حظر الرقم نهائيًا وخسارة قناة تواصلك مع عملائك، فلا تغامر برقم عملك الأساسي من أجل توفير مؤقت. وYouTube بدوره يفرض حصص رفع وحدودًا يومية على القنوات والواجهات، فجدول رفعك على دفعات ضمن الحصة.",
        ],
        paragraphsEn: [
          "Meta protects its platforms: programmatic publishing to Facebook Pages and professional Instagram accounts goes through official APIs needing an app, specific permissions, and App Review for many access types, especially anything touching other people's accounts. In practice, automating your own Page may need easier permissions than offering a service to other clients, so test your official path early and never promise clients before permission is confirmed.",
          "The official WhatsApp Business Platform is the safe route for serious work: a verified business number, approved message templates for initiating outside the conversation window, and per-conversation costs varying by country and type. Unofficial tools linking your personal number through workarounds violate WhatsApp's terms and can get the number permanently banned, losing your customer channel; never gamble your main business number for temporary savings. YouTube likewise enforces upload quotas and daily limits on channels and APIs, so schedule uploads in batches within quota.",
        ],
      },
    ],
    pitfallsAr: [
      "استخدام أدوات WhatsApp غير الرسمية فيتعرض رقم عملك للحظر النهائي.",
      "تجاهل صلاحيات Meta وحدود YouTube وبناء وعود نشر قبل تأكد المسار الرسمي.",
      "رد آلي يعد بأسعار ومواعيد أو يحل محل المتابعة البشرية التي تبني الثقة.",
    ],
    pitfallsEn: [
      "Using unofficial WhatsApp tools and risking a permanent ban on your business number.",
      "Ignoring Meta permissions and YouTube limits, promising publishing before the official path is confirmed.",
      "An automated reply promising prices and dates, or replacing the human follow-up that builds trust.",
    ],
    takeawaysAr: [
      "جدول محتوى واحد مصدر للحقيقة: نص وموعد وحالة ورابط موثق بعد النشر.",
      "طلب يحفظ في Sheets وتنبيه Telegram لك ورد أولي رسمي للعميل.",
      "نشر Meta يحتاج صلاحيات ومراجعة، وWhatsApp الرسمي له تكلفة وقوالب معتمدة.",
      "الأدوات غير الرسمية مخاطرة حظر، صمم على حدود المنصة لا ضدها.",
    ],
    takeawaysEn: [
      "One content sheet as source of truth: text, time, status, and logged link after publishing.",
      "A request saved in Sheets, a Telegram alert to you, an official first reply to the customer.",
      "Meta publishing needs permissions and review; official WhatsApp has costs and approved templates.",
      "Unofficial tools risk bans; design around platform limits, not against them.",
    ],
  },
  "safe-monitored-automation": {
    explanationAr: [
      "هذا الدرس يحمي كل ما بنيته: مفاتيح محمية، وصلاحيات محدودة، وسجلات تنفيذ واضحة، وتنبيه فشل فوري، وإيقاف بضغطة واحدة. سواء كانت أداتك n8n أو Make أو Zapier، فالأتمتة التي تصل إلى حساباتك وبيانات عملائك مسؤولية أمنية، ونظام تراقبه وتستطيع إيقافه فورًا نظام تثق به وتوسعه، أما نظام يعمل في الظلام فمخاطرة صامتة.",
      "الأمان هنا عادة دورية لا إعداد لمرة واحدة: مراجعة شهرية قصيرة للربط والصلاحيات والسجلات، واختبار تنبيه الفشل بنفسك، وحذف سير العمل المنسي. الأتمتة المنسية عبء صامت قد يسرّب بيانات أو يرسل رسائل خاطئة، والأتمتة المدارة أصل يوفر وقتك كل يوم بثقة.",
    ],
    explanationEn: [
      "This lesson protects everything you built: protected keys, limited permissions, clear execution logs, instant failure alerts, and one-click shutdown. Whether your tool is n8n, Make, or Zapier, automation reaching your accounts and customer data is a security responsibility; a system you monitor and can stop instantly is one you trust and expand, while a system running in the dark is a silent risk.",
      "Security here is a recurring habit, not a one-time setup: a short monthly review of connections, permissions, and logs, testing the failure alert yourself, and deleting forgotten workflows. Forgotten automation is a silent burden that can leak data or send wrong messages; managed automation is an asset saving your time daily with confidence.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "راجع أتمتتي الحالية [وصفها] من زاوية الأمان: أين الأسرار، ما الصلاحيات الزائدة، ماذا يحدث عند الفشل، وكيف أضيف تنبيهًا وسجلًا دون تعقيد؟",
      textEn:
        "Review my current automation [its description] for safety: where are the secrets, what permissions are excessive, what happens on failure, and how do I add alerting and logging without complexity?",
    },
    sections: [
      {
        headingAr: "حماية المفاتيح وأقل صلاحية لكل ربط",
        headingEn: "Protect keys and least privilege per connection",
        paragraphsAr: [
          "المفاتيح والرموز وبيانات الاعتماد تسكن مخزن الاعتماد الآمن في أداتك — في n8n مخزن مشفر، وفي الخدمات السحابية حسابات مربوطة بصلاحيات OAuth — ولا تلصق أبدًا داخل العقد أو الكود أو الجداول أو لقطات الشاشة التي تشاركها. وفعّل التحقق بخطوتين على حسابات الأدوات والخدمات المربوطة، لأن اختراق حساب الأتمتة يعني اختراق كل ما يصله.",
          "مبدأ أقل صلاحية يعني أن كل ربط يأخذ الحد الأدنى اللازم لمهمته فقط: حساب قراءة لجدول واحد لا صلاحية حساب Google كاملًا، ورمز بوت Telegram لمحادثة التنبيه لا أكثر، وصلاحية نشر لصفحة بعينها لا لكل صفحاتك. بهذا إذا تسرب مفتاح أو أخطأ سير عمل، بقي الضرر محصورًا في نطاق ضيق بدل أن يطال كل عملك.",
        ],
        paragraphsEn: [
          "Keys, tokens, and credentials belong in your tool's secure credential store — an encrypted vault in n8n, OAuth-connected accounts in cloud services — never pasted inside nodes, code, sheets, or screenshots you share. Enable two-factor authentication on the automation tool and connected services, because compromising the automation account means compromising everything it reaches.",
          "Least privilege means each connection gets only the minimum its task needs: read access to one sheet, not your whole Google account; a Telegram bot token for the alert chat, nothing more; publishing permission for one specific Page, not all your Pages. Then if a key leaks or a workflow misbehaves, damage stays in a narrow scope instead of reaching your whole business.",
        ],
      },
      {
        headingAr: "سجلات وتنبيه فشل فوري: لا فشل صامت",
        headingEn: "Logs and instant failure alerts: no silent failure",
        paragraphsAr: [
          "أخطر أعطال الأتمتة الفشل الصامت: سير عمل توقف منذ أسبوع بسبب انتهاء صلاحية أو تغير حقل، وطلبات العملاء تضيع وأنت تظن أن كل شيء يعمل. العلاج ركنان: سجل تنفيذ واضح لكل تشغيل تراجعه عند الشك، وتنبيه فشل فوري يصلك على Telegram أو البريد لحظة حدوث الخطأ مع اسم سير العمل وسبب الفشل، فتصلح في دقائق بدل اكتشاف الخسارة بعد أيام.",
          "في n8n تستطيع تعيين سير عمل أخطاء (Error Workflow) يلتقط فشل غيره ويرسل التنبيه، وفي Make وZapier توجد إعدادات تنبيه عند الفشل وسجلات تنفيذ لكل تشغيل. أيًا كانت أداتك، اختبر التنبيه بنفسك عمدًا: عطّل خطوة أو أدخل بيانات خاطئة في نسخة تجريبية وتأكد أن التنبيه وصلك فعلًا، فتنبيه لم يختبر وهم أمان.",
        ],
        paragraphsEn: [
          "Automation's most dangerous failure is silent failure: a workflow stopped a week ago over an expired permission or changed field, customer requests vanishing while you assume all is well. The cure is two pillars: a clear execution log per run to inspect when in doubt, and an instant failure alert reaching you on Telegram or email the moment an error occurs, naming the workflow and cause, so you fix it in minutes instead of discovering losses days later.",
          "In n8n you can set an error workflow that catches other workflows' failures and sends the alert; Make and Zapier offer failure notification settings and per-run execution history. Whatever your tool, test the alert yourself deliberately: break a step or feed bad data into a test copy and confirm the alert actually arrived, because an untested alert is an illusion of safety.",
        ],
        stepsAr: [
          "فعّل سجل التنفيذ في أداتك وتأكد أنك تستطيع رؤية كل تشغيل ومدخلاته ومخرجاته وخطئه.",
          "أنشئ قناة تنبيه فشل مخصصة، مثل محادثة Telegram خاصة بك، لا تختلط بتنبيهات العمل اليومية.",
          "اربط تنبيه الفشل بكل سير عمل مهم، متضمنًا اسم سير العمل ووقت الفشل ورسالة الخطأ.",
          "اختبر التنبيه عمدًا ببيانات خاطئة في نسخة تجريبية وتأكد من وصوله إليك فورًا.",
          "اعرف زر الإيقاف: كيف توقف أي سير عمل بضغطة واحدة عند أي سلوك غريب، وجرّبه مرة.",
        ],
        stepsEn: [
          "Enable execution logging in your tool and confirm you can see each run's inputs, outputs, and errors.",
          "Create a dedicated failure-alert channel, such as a private Telegram chat, separate from daily work alerts.",
          "Attach failure alerts to every important workflow, including workflow name, failure time, and error message.",
          "Test the alert deliberately with bad data in a test copy and confirm it reaches you instantly.",
          "Know the stop button: how to halt any workflow in one click at any strange behavior, and try it once.",
        ],
      },
      {
        headingAr: "مراجعة دورية وإيقاف آمن",
        headingEn: "Periodic review and safe shutdown",
        paragraphsAr: [
          "خصص نصف ساعة شهريًا لمراجعة قصيرة: كل ربط وصلاحياته وهل ما زال لازمًا، وسجلات أخطاء الشهر وأنماطها، واختبار تنبيه الفشل، وحذف أو إيقاف سير العمل المنسي الذي لم يعد يخدم غرضًا، وتدوير أي مفتاح شاركته أو شككت في تسربه. خمسة أسئلة تراجعها شهريًا: هل مفاتيحي في مخزن آمن؟ هل صلاحياتي محدودة؟ هل سجلاتي واضحة؟ هل تنبيه الفشل يعمل؟ هل أستطيع الإيقاف فورًا؟ إن تعثر سؤال فعالجه قبل إضافة أتمتة جديدة.",
          "وعند إيقاف سير عمل أو استبداله، أوقفه أولًا وراقب أثر الإيقاف أيامًا قبل حذفه، واحتفظ بنسخة مصدرة من إعداده إن احتجت العودة، وألغِ صلاحيات الربط التي لم تعد لازمة من جهة الخدمة نفسها لا من أداة الأتمتة فقط. الإيقاف الآمن المتدرج يحميك من كسر عملية ما زالت تعتمد على سير عمل نسيته.",
        ],
        paragraphsEn: [
          "Set aside thirty minutes monthly for a short review: every connection and its permissions and whether it is still needed, the month's error logs and their patterns, testing the failure alert, deleting or stopping forgotten workflows that no longer serve a purpose, and rotating any key you shared or suspect leaked. Five monthly questions: Are my keys in a secure vault? Are permissions limited? Are logs clear? Does the failure alert work? Can I stop instantly? If one stumbles, fix it before adding new automation.",
          "When retiring or replacing a workflow, stop it first and watch the effect for days before deleting, keep an exported copy of its setup in case you need to return, and revoke unneeded connection permissions from the service side too, not only inside the automation tool. Gradual safe shutdown protects you from breaking a process still depending on a workflow you forgot.",
        ],
      },
    ],
    pitfallsAr: [
      "مفاتيح مكشوفة داخل العقد أو الجداول أو لقطات الشاشة المشتركة.",
      "صلاحيات حساب كامل لكل ربط، فيمتد ضرر أي تسرب أو خطأ إلى كل عملك.",
      "فشل صامت بلا تنبيه ولا سجل، فتضيع الطلبات أيامًا قبل أن تنتبه.",
    ],
    pitfallsEn: [
      "Exposed keys inside nodes, sheets, or shared screenshots.",
      "Full-account permissions on every connection, spreading any leak or error across your whole business.",
      "Silent failure with no alert or log, losing requests for days before you notice.",
    ],
    takeawaysAr: [
      "المفاتيح في مخزن اعتماد آمن وتحقق بخطوتين على كل الحسابات.",
      "أقل صلاحية لكل ربط تحصر الضرر عند أي تسرب أو خطأ.",
      "سجل تنفيذ وتنبيه فشل فوري مختبر فعليًا: لا فشل صامت.",
      "مراجعة شهرية وإيقاف بضغطة واحدة عادة، لا إعداد لمرة واحدة.",
    ],
    takeawaysEn: [
      "Keys in a secure credential vault and two-factor authentication everywhere.",
      "Least privilege per connection contains damage from any leak or error.",
      "Execution logs and a genuinely tested instant failure alert: no silent failure.",
      "Monthly review and one-click shutdown as a habit, not a one-time setup.",
    ],
  },
};
