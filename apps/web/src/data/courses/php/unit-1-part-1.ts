import type { CourseLesson } from "@/data/course-types";

export const phpUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "php-mental-model",
    titleAr:
      "البداية الجامعية في PHP: أساسيات البرمجة، التثبيت، Hello World، المتغيرات والأنواع",
    titleEn:
      "University start in PHP: programming basics, installation, Hello World, variables and types",
    summaryAr:
      "يبدأ الدرس بداية جامعية: أساسيات البرمجة، ثم تثبيت اللغة والمحرر، ثم أول كود Hello World، ثم المتغيرات وأنواعها بالتفصيل، قبل أي موضوع متقدم. مدخل كورس `PHP 8.3+` في مجال لغات البرمجة، ويكمل صورة الويب الخلفي إلى جانب `Node.js` و`Django`. `PHP` ليست لغة صفحات مخلوطة كما في ذاكرة كثيرين؛ هي اليوم لغة مكتوبة الأنواع تدريجيًا، كائنية ناضجة، بنظام حزم `Composer` ومعايير `PSR` وأطر مثل `Laravel` و`Symfony` تشغّل نسبة ضخمة من ويب العالم. نموذجها الذهني الحاكم: كل طلب `HTTP` يبدأ بذاكرة نظيفة تقريبًا، ينفّذ، يرد، ويموت — نموذج «لا شيء مشترك» (`Shared-Nothing`) يبسّط التوسع الأفقي ويجعل تسرب الحالة بين الطلبات شبه مستحيل، مقابل إعادة تهيئة في كل طلب يعالجها `OPcache`. نبني هنا الخريطة: دورة حياة الطلب، أين تتفوق `PHP` وأين تدفع الثمن، ومقارنة صادقة مع `Node.js` و`Python`.",
    summaryEn:
      "Starts university-style: programming basics, installing the language and editor, your first Hello World, then variables and their types in detail, before any advanced topic. The entry to the PHP 8.3+ course in the programming-languages domain, completing the backend-web picture alongside Node.js and Django. PHP is not the mixed-markup page language of many memories; today it is a gradually typed, mature object-oriented language with the Composer package system, PSR standards, and frameworks like Laravel and Symfony powering a huge share of the world's web. Its governing mental model: each HTTP request starts with nearly clean memory, executes, responds, and dies—a shared-nothing model that simplifies horizontal scaling and makes cross-request state leaks nearly impossible, at the cost of per-request setup that OPcache addresses. Here we build the map: the request lifecycle, where PHP wins and where it pays, and an honest comparison with Node.js and Python.",
    duration: "105 دقيقة",
    source: "https://www.php.net/manual/en/intro-whatis.php",
    prerequisitesAr: [
      "مجال لغات البرمجة؛ نفترض أساسيات برمجة و`HTML` وفكرة طلب واستجابة `HTTP`، ولا خبرة `PHP` إطلاقًا.",
      "راحة مع الطرفية وتشغيل أوامر قصيرة؛ سنثبّت `PHP 8.3+` و`Composer` في الدرس التالي.",
      "تخلٍّ واعٍ عن صورة `PHP` القديمة: لا خلط `HTML` بالمنطق ولا دوال `mysql_*`؛ هذا كورس `PHP` حديثة صارمة الأنواع.",
    ],
    prerequisitesEn: [
      "The programming-languages domain; we assume programming basics, HTML, and the HTTP request/response idea, with zero PHP experience.",
      "Terminal comfort running short commands; we install PHP 8.3+ and Composer next lesson.",
      "Consciously dropping the old PHP image: no HTML mixed with logic, no mysql_* functions; this is strict, modern PHP.",
    ],
    objectivesAr: [
      "شرح نموذج «لا شيء مشترك» ودورة حياة طلب `PHP` من خادم الويب إلى الاستجابة.",
      "وصف ما تغيّر في `PHP` الحديثة: أنواع صارمة و`OOP` ناضجة و`Composer` ومعايير `PSR` وأطر إنتاجية.",
      "التمييز بين ما تفعله `PHP` ممتازًا — ويب خلفي سريع التطوير — وما لا يناسبها كمهام طويلة الحالة.",
      "قراءة ملف `PHP` حديث: `declare(strict_types=1)` وفضاء أسماء وكلاس مكتوب الأنواع.",
      "مقارنة صادقة مع `Node.js` و`Django`: نموذج التنفيذ والتوظيف والنظام البيئي وسرعة التسليم.",
    ],
    objectivesEn: [
      "Explain the shared-nothing model and the PHP request lifecycle from web server to response.",
      "Describe what changed in modern PHP: strict types, mature OOP, Composer, PSR standards, production frameworks.",
      "Distinguish what PHP does excellently—fast-to-build web backends—from what does not suit it, like long-lived stateful tasks.",
      "Read a modern PHP file: declare(strict_types=1), a namespace, and a typed class.",
      "Compare honestly with Node.js and Django: execution model, hiring, ecosystem, and delivery speed.",
    ],
    explanationAr: [
      "وُلدت `PHP` عام 1994 أدوات شخصية لصفحات ويب، ونجحت لأنها جعلت نشر صفحة ديناميكية على استضافة رخيصة أمرًا تافهًا: ارفع ملفًا فيعمل. هذا النجاح نفسه رسّخ سمعتها السيئة؛ كود مخلوط بـ`HTML`، واستعلامات ملصقة بمدخلات المستخدم، وغياب أي بنية. لكن اللغة التي تشغّل اليوم `WordPress` و`Wikipedia` ومتاجر ومنصات لا تحصى ليست تلك اللغة: `PHP 7` ضاعفت الأداء، و`PHP 8` جلبت أنواع اتحاد (`Union Types`) ووسائط مسماة (`Named Arguments`) وسمات (`Attributes`) وتعدادات (`Enums`) ومترجم `JIT`، وصار `Composer` بوابة نظام حزم بمعايير `PSR` تجعل المكتبات قابلة للتبادل بين الأطر. من يحكم على `PHP` بصورتها عام 2005 كمن يحكم على `JavaScript` قبل `Node`.",
      "النموذج الحاكم هو «لا شيء مشترك» (`Shared-Nothing`): عند وصول طلب، يسلّمه خادم الويب (`Nginx`/`Apache`) إلى `PHP-FPM`، فيبدأ تنفيذ السكربت بذاكرة نظيفة، يبني الاستجابة، ثم ينتهي كل شيء: المتغيرات والاتصالات والحالة تموت مع الطلب. لا خادم تطبيق طويل العمر تحتفظ فيه بحالة بين الطلبات كما في `Node` أو `Django`. الثمرة توسع أفقي بسيط وآمن: أضف نسخًا خلف موازن أحمال بلا خوف من حالة عالقة، وخطأ في طلب لا يلوّث طلبات غيره. الثمن إعادة تهيئة الإطار في كل طلب، يخففه `OPcache` بتخزين البايت كود مترجمًا في ذاكرة مشتركة، وتحميل كسول للكلاسات عبر `Composer`.",
      "أين تتفوق؟ سرعة تطوير ويب خلفي كامل — نماذج وقواعد بيانات وجلسات وبريد ومدفوعات — بنظام بيئي ناضج وأطر إنتاجية واستضافة رخيصة في كل مكان وسوق عمل واسع خاصة في التجارة الإلكترونية وأنظمة المحتوى. وأين تدفع؟ المهام طويلة العمر والاتصالات المستمرة (`WebSockets` بآلاف الاتصالات) ليست طبيعتها، رغم حلول مثل `Swoole` و`RoadRunner` التي تغيّر النموذج؛ والحوسبة العلمية والذكاء الاصطناعي ليست أرضها. كما أن إرثها يعني كودًا قديمًا رديئًا كثيرًا في السوق؛ مهارة المهندس الحديث أن يكتب `PHP` صارمة الأنواع مختبرة، ويعرف تحديث القديم بأمان.",
      "المقارنة الصادقة: أمام `Node.js` تتفوق `PHP` في بساطة النشر والتوسع بلا حالة ونضج أطر الويب الكاملة، ويتفوق `Node` في الزمن الحقيقي ولغة واحدة عبر المكدس. أمام `Django` تتفوق `PHP` في الانتشار والاستضافة وسوق العمل، ويتفوق `Django` في «بطاريات مضمنة» واتساق `Python` خارج الويب. خلاصة مهنية: اختر `PHP` حين تبني منتج ويب خلفيًا تقليديًا بسرعة وبكلفة تشغيل منخفضة وفريق يسهل توظيفه — وهو حال أغلب منتجات الويب في العالم — واعرف حدودها قبل أن تصطدم بها. موضعها آخر اللغات يعني أنك الآن تقارن نماذج تنفيذ بوعي لا بانطباعات.",
    ],
    explanationEn: [
      "PHP was born in 1994 as personal tools for web pages and succeeded because it made publishing a dynamic page on cheap hosting trivial: upload a file and it runs. That very success cemented its bad reputation—code mixed with HTML, queries glued to user input, no structure. But the language running WordPress, Wikipedia, and countless stores and platforms today is not that language: PHP 7 doubled performance, PHP 8 brought union types, named arguments, attributes, enums, and a JIT compiler, and Composer became the gateway to a package ecosystem with PSR standards making libraries interchangeable across frameworks. Judging PHP by its 2005 image is like judging JavaScript before Node.",
      "The governing model is shared-nothing: when a request arrives, the web server (Nginx/Apache) hands it to PHP-FPM, the script starts with clean memory, builds the response, and then everything ends—variables, connections, and state die with the request. There is no long-lived application server holding state between requests as in Node or Django. The payoff is simple, safe horizontal scaling: add instances behind a load balancer with no fear of stuck state, and one request's failure does not poison others. The price is re-bootstrapping the framework per request, softened by OPcache caching compiled bytecode in shared memory and Composer's lazy class loading.",
      "Where does it win? Speed of building a complete web backend—forms, databases, sessions, mail, payments—with a mature ecosystem, production frameworks, cheap hosting everywhere, and a wide job market especially in e-commerce and content systems. Where does it pay? Long-lived tasks and persistent connections (WebSockets with thousands of sockets) are not its nature, despite solutions like Swoole and RoadRunner that change the model; scientific computing and AI are not its land. Its legacy also means much poor old code in the market; the modern engineer's skill is writing strict, tested PHP and modernizing legacy safely.",
      "The honest comparison: against Node.js, PHP leads in deployment simplicity, stateless scaling, and mature full-stack web frameworks, while Node leads in real-time and one language across the stack. Against Django, PHP leads in reach, hosting, and job market, while Django leads in batteries-included and Python's consistency beyond the web. Professional conclusion: choose PHP when building a traditional web backend product fast, with low running cost and an easily hired team—which describes most web products in the world—and know its limits before hitting them. Its place as the last language means you now compare execution models consciously, not by impressions.",
    ],
    sections: [
      {
        title: {
          ar: "البداية الجامعية 1: ما البرمجة أصلًا؟ قبل PHP",
          en: "University start 1: what programming is, before PHP",
        },
        paragraphs: {
          ar: [
            "البرنامج (Program) مجموعة تعليمات مرتبة ينفّذها الحاسوب خطوة بعد خطوة. كل برنامج تقريبًا يعمل بثلاث مراحل: إدخال (Input) مثل كتابة اسم، ثم معالجة (Processing) مثل حساب أو مقارنة، ثم إخراج (Output) مثل طباعة نتيجة. الخوارزمية (Algorithm) هي خطة الحل مرتبة قبل كتابة الكود، مثل وصفة طبخ دقيقة.",
            "لغة البرمجة (PHP هنا) هي وسيلة كتابة هذه التعليمات بكلمات يفهمها الإنسان، ثم يحوّلها مترجم (Compiler) أو مفسّر (Interpreter) إلى تعليمات يفهمها المعالج. الخطأ (Error) جزء طبيعي من التعلم: رسالة الخطأ تخبرك أين المشكلة غالبًا، فاقرأها بهدوء ولا تخف منها.",
          ],
          en: [
            "A program is an ordered set of instructions a computer executes step by step. Almost every program does input, processing, then output. An algorithm is the ordered plan before writing code, like a precise recipe.",
            "A programming language (PHP here) lets humans write those instructions; a compiler or interpreter turns them into machine instructions. Errors are a normal part of learning: read the message calmly, it usually points at the problem.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 2: تثبيت PHP والمحرر خطوة بخطوة",
          en: "University start 2: install PHP and the editor",
        },
        paragraphs: {
          ar: [
            "ثبّت PHP 8.3 أو أحدث من php.net (أو عبر حزمة مثل XAMPP/Laragon على ويندوز)، ثم تحقق بـ php -v. ثبّت VS Code مع إضافة PHP Intelephense. للبدء يكفي التشغيل من الطرفية دون خادم ويب.",
            "المحرر (Editor) هو برنامج كتابة الكود، وأشهره VS Code: يلوّن الكلمات، ويكمل الكتابة، وينبّه للأخطاء. أنشئ مجلدًا خاصًا بتمارينك، وافتحه في المحرر، واحفظ كل تمرين في ملف مستقل حتى تبني عادة تنظيم من أول يوم.",
          ],
          en: [
            "Install PHP 8.3+ from php.net (or XAMPP/Laragon on Windows), check php -v, and install VS Code with PHP Intelephense. The terminal is enough to start.",
            "The editor is where you write code; VS Code is the most common, with coloring, completion, and error hints. Create a folder for your exercises, open it in the editor, and save each exercise in its own file.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 3: أول كود Hello World في PHP",
          en: "University start 3: your first Hello World in PHP",
        },
        paragraphs: {
          ar: [
            "أنشئ ملفًا اسمه hello.php واكتب الكود التالي كما هو، ثم شغّله بالأمر: php hello.php. إذا ظهرت عبارة Hello, World! فقد كتبت وشغّلت أول برنامج لك بنجاح، وهي البداية التقليدية في الجامعات منذ عقود.",
          ],
          en: [
            "Create a file named hello.php, write this code exactly, then run: php hello.php. Seeing Hello, World! means your first program works — the traditional university starting point.",
          ],
        },
        code: {
          language: "php",
          snippet: '<?php\necho "Hello, World!\\n";',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) <?php تعني «من هنا يبدأ كود PHP». (2) echo تطبع النص، و\\n سطر جديد، والفاصلة المنقوطة تنهي الجملة. لا حاجة لوسم إغلاق في الملفات الصرفة.",
            en: "Line by line: <?php starts PHP code, echo prints the text, \\n is a new line, and the semicolon ends the statement.",
          },
          expectedOutput: "Hello, World!",
        },
      },
      {
        title: {
          ar: "البداية الجامعية 4: المتغيرات ثم أنواعها بالتفصيل",
          en: "University start 4: variables, then their types in detail",
        },
        paragraphs: {
          ar: [
            "المتغير (Variable) اسم نعطيه لقيمة مخزّنة في الذاكرة حتى نستخدمها لاحقًا، مثل بطاقة على صندوق. نختار اسمًا واضحًا يصف المحتوى (age أوضح من x)، وبلا مسافات، وغالبًا بحروف إنجليزية. علامة = في أغلب اللغات تعني «خزّن القيمة في المتغير» لا «يساوي» كما في الرياضيات.",
            "أنواع PHP الأساسية: string للنص، int للعدد الصحيح، float للعشري، bool للمنطقي، وnull لمعنى لا قيمة. PHP تستنتج النوع من القيمة، ويمكن فرضه في الدوال لاحقًا.",
            "جرّب بنفسك: غيّر الاسم والعمر في المثال التالي وشغّله، ثم جرّب وضع رقم بين تنصيص ولاحظ الفرق في النوع والسلوك.",
          ],
          en: [
            "A variable is a name for a value stored in memory, like a label on a box. Choose clear names without spaces. In most languages = means store this value, not mathematical equality.",
            "Core PHP types: string, int, float, bool, and null. PHP infers types from values; function signatures can enforce them later.",
            "Try it: change the name and age below and run again, then put a number in quotes and notice the difference.",
          ],
        },
        code: {
          language: "php",
          snippet:
            '<?php\n$name = "سارة";\n$age = 20;\n$isStudent = true;\necho "$name $age $isStudent\\n";',
          explanation: {
            ar: "شرح سطرًا سطرًا: كل متغير في PHP يبدأ بعلامة $. name نص، age عدد، isStudent منطقي يطبع 1 بدل true. داخل النص المزدوج التنصيص تُستبدل أسماء المتغيرات بقيمها تلقائيًا.",
            en: "Every PHP variable starts with $. Text, number, and boolean (prints 1 for true); inside double quotes variable names are replaced by their values.",
          },
          expectedOutput: "سارة 20 1",
        },
      },
      {
        title: {
          ar: "البداية الجامعية 5: خريطة الترتيب بعد ذلك",
          en: "University start 5: the order from here",
        },
        paragraphs: {
          ar: [
            "بعد المتغيرات والأنواع يأتي الترتيب الجامعي الكامل: الشروط (Conditions) لاتخاذ القرارات، ثم الحلقات (Loops) للتكرار، ثم الدوال (Functions) لتغليف الخطوات المتكررة، ثم هياكل البيانات (Data Structures) لتنظيم مجموعات القيم كالقوائم والقواميس، ثم معالجة الأخطاء (Error Handling) للتعامل الآمن مع ما يفشل بدل انهيار البرنامج، ثم الملفات والوحدات والمكتبات، ثم البرمجة كائنية التوجه (OOP)، ثم الموضوعات المتقدمة والتفاصيل الداخلية أخيرًا. ستجدها في دروس هذا الكورس بهذا الترتيب المنطقي.",
            "الموضوعات المتقدمة مثل البرمجة كائنية التوجه (OOP) والتفاصيل الداخلية للغة تأتي لاحقًا بعد إتقان الأساسيات، لأنها تُبنى عليها. إذا واجهت مصطلحًا صعبًا في بقية هذا الدرس فارجع إليه بعد الدروس الأساسية؛ لن يفوتك شيء.",
          ],
          en: [
            "After variables and types comes the usual university order: conditions for decisions, loops for repetition, then functions to package repeated steps under one reusable name. The next lessons in this unit follow that order.",
            "Advanced topics such as OOP and language internals come later, built on these basics. If a term later in this lesson feels hard, return to it after the basic lessons; nothing will be lost.",
          ],
        },
      },
      {
        title: {
          ar: "ملف `PHP` حديث في أول نظرة",
          en: "A modern PHP file at first sight",
        },
        paragraphs: {
          ar: [
            "انظر إلى الشكل الذي ستكتبه طوال الكورس: `declare(strict_types=1)` في الأعلى يفرض صرامة الأنواع، وفضاء أسماء (`Namespace`) ينظم الكلاس، وخصائص مروّجة في المنشئ (`Constructor Property Promotion`) تختصر تعريفًا طويلًا، وأنواع معلنة في كل مكان. لا أثر لخلط `HTML`؛ هذا كود منطق نقي قابل للاختبار.",
            "لاحظ أن `$` تسبق كل متغير، وأن النصوص تدمج المتغيرات داخل علامتي اقتباس مزدوجتين، وأن `readonly` يجعل الخاصية ثابتة بعد الإنشاء. هذه التفاصيل الصغيرة هي بصمة `PHP 8`؛ كل درس قادم يعمّق واحدة منها.",
          ],
          en: [
            "Look at the shape you will write all course: declare(strict_types=1) at the top enforces type strictness, a namespace organizes the class, constructor property promotion compresses a long definition, and declared types everywhere. No HTML mixing; this is pure, testable logic code.",
            "Note $ before every variable, string interpolation inside double quotes, and readonly making a property immutable after construction. These small details are PHP 8's fingerprint; each coming lesson deepens one.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace Sanad\\Php;\n\nfinal class Greeter\n{\n    public function __construct(private readonly string $appName) {}\n\n    public function greet(string $name): string\n    {\n        return \"Welcome to {$this->appName}, {$name}!\";\n    }\n}\n\n$greeter = new Greeter('Sanad Academy');\necho $greeter->greet('Sara'), PHP_EOL;\necho PHP_VERSION, PHP_EOL;",
          explanation: {
            ar: "كلاس نهائي مكتوب الأنواع بخاصية ثابتة؛ تشغيله من الطرفية يطبع التحية وإصدار `PHP`.",
            en: "A final typed class with a readonly property; running it from the CLI prints the greeting and the PHP version.",
          },
          expectedOutput:
            "Welcome to Sanad Academy, Sara!\n8.3.x (your installed version)",
        },
        table: {
          title: {
            ar: "قرار: أين تناسب `PHP` منتجك؟",
            en: "Decision: where does PHP fit your product?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منتج ويب خلفي: حسابات ومحتوى ومدفوعات",
                "ممتازة",
                "نموذج طلب قصير وأطر ناضجة واستضافة رخيصة",
              ],
              cellsEn: [
                "Web backend product: accounts, content, payments",
                "Excellent",
                "Short request model, mature frameworks, cheap hosting",
              ],
            },
            {
              cellsAr: [
                "زمن حقيقي: محادثة وآلاف اتصالات مستمرة",
                "ضعيفة افتراضيًا",
                "لا عملية طويلة العمر؛ تحتاج `Swoole` أو خدمة منفصلة",
              ],
              cellsEn: [
                "Real-time: chat, thousands of persistent sockets",
                "Weak by default",
                "No long-lived process; needs Swoole or a separate service",
              ],
            },
            {
              cellsAr: [
                "مهمة خلفية مجدولة أو عامل طوابير",
                "جيدة كعامل منفصل",
                "سكربت `CLI` طويل يعمل خارج دورة الطلب",
              ],
              cellsEn: [
                "Scheduled background job or queue worker",
                "Good as a separate worker",
                "A long CLI script runs outside the request cycle",
              ],
            },
            {
              cellsAr: [
                "حوسبة علمية أو تعلم آلة",
                "غير مناسبة",
                "النظام البيئي في `Python` أعمق بكثير",
              ],
              cellsEn: [
                "Scientific computing or ML",
                "Not suitable",
                "Python's ecosystem is far deeper",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الإصدار جزء من العقد",
            en: "Note: the version is part of the contract",
          },
          body: {
            ar: "هذا الكورس على `PHP 8.3+`؛ خصائص مثل `readonly` والتعدادات لا توجد في `PHP 7`. تحقق دائمًا من إصدار بيئة الإنتاج قبل استخدام خاصية جديدة، فالاستضافات المشتركة تتأخر أحيانًا.",
            en: "This course targets PHP 8.3+; features like readonly and enums do not exist in PHP 7. Always check the production version before using a new feature—shared hosts sometimes lag.",
          },
        },
      },
      {
        title: {
          ar: "دورة حياة الطلب خطوة بخطوة",
          en: "The request lifecycle step by step",
        },
        paragraphs: {
          ar: [
            "تخيّل طلب صفحة منتج: `Nginx` يستقبل `HTTP`، يمرر طلبات `.php` إلى `PHP-FPM` عبر مقبس، فينفّذ نقطة دخول واحدة (`public/index.php`) تبني التطبيق وتوجّه الطلب إلى متحكم، يستعلم من قاعدة البيانات، يرندر قالبًا، ويرسل الاستجابة — ثم تموت العملية المنطقية كلها. الطلب التالي يبدأ من الصفر منطقيًا، وإن أعاد `FPM` استخدام عملية عاملة فيزيائيًا.",
            "هذا الموت المتكرر نعمة تشغيلية: لا ذاكرة تتسرب عبر أيام، ولا حالة عالمية تفسد، وإعادة النشر مجرد استبدال ملفات. لكنه يعني أن أي عمل بطيء — إرسال بريد أو معالجة صورة — يجب ألا يحدث داخل الطلب، بل يُدفع إلى طابور يعمل في عملية `CLI` منفصلة، وهو نمط ستطبقه في الوحدة الثالثة.",
          ],
          en: [
            "Imagine a product page request: Nginx receives HTTP, passes .php requests to PHP-FPM over a socket, a single entry point (public/index.php) boots the app and routes to a controller, queries the database, renders a template, sends the response—then the whole logical process dies. The next request starts from zero logically, even if FPM physically reuses a worker process.",
            "This repeated death is an operational blessing: no memory leaking over days, no global state corrupting, redeploying is just replacing files. But it means slow work—sending mail, processing an image—must not happen inside the request; it is pushed to a queue running in a separate CLI process, a pattern you will apply in unit three.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// حاكِ دورة حياة طلب واحد في CLI: بدء ومعالجة وموت.\n$startedAt = microtime(true);\n\n$routes = [\n    '/products' => fn(): string => 'Product list',\n    '/health'   => fn(): string => 'OK',\n];\n\n$path = '/products';\n$handler = $routes[$path] ?? fn(): string => '404 Not Found';\n$body = $handler();\n\nprintf(\"GET %s -> %s (%.2f ms)%s\", $path, $body, (microtime(true) - $startedAt) * 1000, PHP_EOL);\necho 'Request ends: all state is discarded.', PHP_EOL;",
          explanation: {
            ar: "محاكاة مصغرة: توجيه بسيط واستجابة ثم انتهاء الحالة؛ في الإنتاج يقوم `FPM` وإطارك بهذا لكل طلب.",
            en: "A miniature simulation: simple routing, a response, then state ends; in production FPM and your framework do this per request.",
          },
          expectedOutput:
            "GET /products -> Product list (0.0x ms)\nRequest ends: all state is discarded.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فكّر بالطلب وحدة عمل",
            en: "Tip: think of the request as the unit of work",
          },
          body: {
            ar: "كل قرار تصميم في `PHP` يبدأ بسؤال: هل يعيش هذا داخل طلب واحد؟ إن لا، فمكانه قاعدة بيانات أو كاش أو طابور أو جلسة — لا متغير عام تتوقع بقاءه.",
            en: "Every PHP design decision starts with: does this live inside one request? If not, its home is a database, cache, queue, or session—not a global you expect to survive.",
          },
        },
      },
      {
        title: {
          ar: "ما الذي يجعلها «حديثة» فعلًا؟",
          en: "What actually makes it modern?",
        },
        paragraphs: {
          ar: [
            "الحداثة ليست خاصية واحدة بل منظومة: `Composer` يدير الحزم ويولّد التحميل التلقائي (`Autoloading`) بمعيار `PSR-4`، ومعايير `PSR` توحّد واجهات `HTTP` والسجلات والكاش فتتبادل المكتبات بين `Laravel` و`Symfony`، وأدوات تحليل ثابت (`PHPStan`) تكشف أخطاء الأنواع قبل التشغيل، و`PHPUnit` يختبر، و`OPcache` و`JIT` يسرّعان. كودك في هذا الكورس سيعيش داخل هذه المنظومة من الدرس الثاني.",
            "في المقابل، ما زالت `PHP` لغة ديناميكية في قلبها: الأنواع اختيارية تاريخيًا، والمقارنات الرخوة (`==`) تخفي مفاجآت، ومكتبتها القياسية غير متسقة الأسماء. الاحتراف هو فرض الانضباط بنفسك: صرامة أنواع في كل ملف، ومقارنات صارمة (`===`)، وتحليل ثابت في `CI`، فتأخذ سرعة اللغة دون فوضاها.",
          ],
          en: [
            "Modernity is not one feature but an ecosystem: Composer manages packages and generates PSR-4 autoloading, PSR standards unify HTTP, logging, and cache interfaces so libraries interchange between Laravel and Symfony, static analysis tools (PHPStan) catch type errors before runtime, PHPUnit tests, and OPcache plus JIT accelerate. Your code in this course lives inside this ecosystem from lesson two.",
            "Conversely, PHP remains dynamic at heart: types were historically optional, loose comparisons (==) hide surprises, and the standard library naming is inconsistent. Professionalism is imposing discipline yourself: strict types in every file, strict comparisons (===), static analysis in CI—taking the language's speed without its chaos.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// PHP 8 حديث في شاشة واحدة: enum وmatch ووسائط مسماة وnullsafe.\nenum Status: string\n{\n    case Draft = 'draft';\n    case Published = 'published';\n\n    public function label(): string\n    {\n        return match ($this) {\n            self::Draft => 'Draft',\n            self::Published => 'Published',\n        };\n    }\n}\n\nfunction headline(string $title, ?Status $status = null): string\n{\n    return $title . ' [' . ($status?->label() ?? 'No status') . ']';\n}\n\necho headline(title: 'PHP Course', status: Status::Published), PHP_EOL;\necho headline('Untitled'), PHP_EOL;",
          explanation: {
            ar: "تعداد مكتوب ومطابقة شاملة ووسائط مسماة وعامل آمن للخلو — أدوات `PHP 8` اليومية.",
            en: "A backed enum, exhaustive match, named arguments, and the nullsafe operator—daily PHP 8 tools.",
          },
          expectedOutput: "PHP Course [Published]\nUntitled [No status]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تتعلم `PHP` من دروس قديمة",
            en: "Warning: do not learn PHP from old tutorials",
          },
          body: {
            ar: "أي درس يستخدم `mysql_query` أو يخلط الاستعلام بمتغيرات `$_GET` أو يطبع مدخلات بلا تهريب يعلّمك ثغرات لا برمجة. تحقق من تاريخ أي مصدر ومن إصدار `PHP` الذي يستهدفه.",
            en: "Any tutorial using mysql_query, gluing $_GET into queries, or echoing input unescaped teaches vulnerabilities, not programming. Check the date and target PHP version of every source.",
          },
        },
      },
      {
        "title": {
          "ar": "المراجع وإصدار المنهج: أين ترجع كمهندس محترف",
          "en": "References and curriculum version: where to look things up like a professional"
        },
        "paragraphs": {
          "ar": [
            "لكل درس في هذا الكورس مرجع أساسي رسمي مرتبط بموضوعه مباشرة، تجده في رابط «المصدر الرسمي» أسفل الدرس. تعلّم الرجوع إليه عادة مهنية: حين يختلف سلوك أداة عما تتوقع، فالتوثيق الرسمي هو الحكم الأول قبل أي منتدى. والجدول التالي يجمع مرجع الكورس الأساسي وقراءة إضافية للمتقدمين والإصدار الذي يستهدفه المنهج، حتى تعرف حدود ما تتعلمه ومتى تحتاج تحديثًا.",
            "دليل PHP يذكر في كل صفحة ملاحظات الإصدارات والأمثلة المضادة؛ قراءتها عادة المحترفين لا كماليات."
          ],
          "en": [
            "Every lesson in this course has a primary official reference tied directly to its topic, in the 'official source' link at the lesson's end. Learning to consult it is a professional habit: when a tool behaves unexpectedly, official documentation is the first judge before any forum. The table below gathers the course's primary reference, further reading for advanced learners, and the version this curriculum targets, so you know the boundaries of what you are learning and when you need an update.",
            "The PHP manual notes version changes and counterexamples on every page; reading them is a professional habit, not a luxury."
          ]
        },
        "table": {
          "title": {
            "ar": "مراجع الكورس وإصداره المستهدف",
            "en": "Course references and target version"
          },
          "headers": {
            "ar": [
              "البند",
              "التفاصيل"
            ],
            "en": [
              "Item",
              "Details"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "المرجع الأساسي الرسمي",
                "دليل PHP الرسمي على php.net، وكل درس مرتبط بصفحته المباشرة"
              ],
              "cellsEn": [
                "Primary official reference",
                "The official PHP manual at php.net, each lesson linked to its direct page"
              ]
            },
            {
              "cellsAr": [
                "قراءة إضافية للمتقدمين",
                "وثائق Composer لإدارة الحزم وPHPUnit للاختبارات عند بناء مشاريع حقيقية"
              ],
              "cellsEn": [
                "Further reading",
                "Composer documentation for package management and PHPUnit for testing in real projects"
              ]
            },
            {
              "cellsAr": [
                "الإصدار المستهدف",
                "PHP 8.2 فأحدث؛ تحقق من صفحة كل دالة في الدليل لمعرفة منذ أي إصدار تتوفر"
              ],
              "cellsEn": [
                "Target version",
                "PHP 8.2 and later; check each function's manual page for the version that introduced it"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقّع حالة تعيش بين الطلبات",
          en: "Mistake: expecting state to survive between requests",
        },
        body: {
          ar: "متغير عام أو خاصية ساكنة لا تبقى للطلب التالي في نموذج `FPM`؛ ما يجب أن يبقى يُحفظ في جلسة أو قاعدة بيانات أو كاش.",
          en: "A global or static property does not persist to the next request under FPM; what must persist goes in a session, database, or cache.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: الحكم على اللغة بسمعتها القديمة",
          en: "Mistake: judging the language by its old reputation",
        },
        body: {
          ar: "رفض `PHP` أو كتابتها بأسلوب 2005 وجهان لخطأ واحد؛ الإنتاج الحديث صارم الأنواع ومختبر ومحلَّل ثابتًا.",
          en: "Rejecting PHP, or writing it in 2005 style, are two faces of one mistake; modern production PHP is strict-typed, tested, and statically analyzed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عمل بطيء داخل الطلب",
          en: "Mistake: slow work inside the request",
        },
        body: {
          ar: "إرسال بريد أو معالجة ملف كبير أثناء الطلب يجعل المستخدم ينتظر ويحجز عامل `FPM`؛ ادفعه إلى طابور خلفي.",
          en: "Sending mail or processing a large file during the request makes the user wait and blocks an FPM worker; push it to a background queue.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة تعريف تطبيق",
          en: "Exercise: an app identity card",
        },
        prompt: {
          ar: "اكتب كلاسًا نهائيًا `AppCard` بخصائص ثابتة (الاسم والإصدار) ودالة `describe()` تعيد نصًا منسقًا، واطبع نتيجتين.",
          en: "Write a final AppCard class with readonly properties (name and version) and a describe() method returning formatted text; print two results.",
        },
        requirements: {
          ar: [
            "`declare(strict_types=1)` وفضاء أسماء.",
            "خصائص مروّجة ثابتة وأنواع معلنة.",
          ],
          en: [
            "declare(strict_types=1) and a namespace.",
            "Promoted readonly properties and declared types.",
          ],
        },
        hint: {
          ar: "استخدم ترويج الخصائص في المنشئ كما في قسم الدرس الأول.",
          en: "Use constructor property promotion as in the first section.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nnamespace Sanad\\Php;\n\nfinal class AppCard\n{\n    public function __construct(\n        private readonly string $name,\n        private readonly string $version,\n    ) {}\n\n    public function describe(): string\n    {\n        return \"{$this->name} v{$this->version} on PHP \" . PHP_MAJOR_VERSION . '.' . PHP_MINOR_VERSION;\n    }\n}\n\necho (new AppCard('Sanad Academy', '1.0'))->describe(), PHP_EOL;\necho (new AppCard('Sanad Lingo', '2.1'))->describe(), PHP_EOL;",
          explanation: {
            ar: "كلاس صغير يجمع بصمات `PHP 8`: صرامة وترويج وثبات وأنواع.",
            en: "A small class gathering PHP 8 fingerprints: strictness, promotion, readonly, types.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكي دورة طلب",
          en: "Exercise: a request-cycle simulator",
        },
        prompt: {
          ar: "ابنِ مصفوفة مسارات تربط مسارًا بدالة، وعالج ثلاثة طلبات متتالية (منها مسار مجهول يعيد `404`) مع طباعة كل استجابة.",
          en: "Build a routes array mapping paths to functions and handle three sequential requests (one unknown returning 404), printing each response.",
        },
        requirements: {
          ar: ["دوال سهمية (`fn`) أو إغلاقات.", "معالجة مسار مجهول دون خطأ."],
          en: [
            "Arrow functions (fn) or closures.",
            "Handle an unknown path without error.",
          ],
        },
        hint: {
          ar: "عامل `??` يعيد معالج `404` افتراضيًا عند غياب المسار.",
          en: "The ?? operator supplies a default 404 handler when the path is absent.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$routes = [\n    '/' => fn(): string => 'Home',\n    '/courses' => fn(): string => 'Course catalog',\n];\n\nforeach (['/', '/courses', '/missing'] as $path) {\n    $handler = $routes[$path] ?? fn(): string => '404 Not Found';\n    echo \"GET {$path} -> {$handler()}\", PHP_EOL;\n}",
          explanation: {
            ar: "كل طلب مستقل: توجيه واستجابة ونسيان — قلب نموذج `PHP`.",
            en: "Each request independent: route, respond, forget—the heart of PHP's model.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نموذج «لا شيء مشترك»: كل طلب يبدأ نظيفًا ويموت، فيبسّط التوسع والأمان.",
      "`PHP` الحديثة صارمة الأنواع وكائنية وبمنظومة `Composer` و`PSR` وأطر إنتاجية.",
      "قوتها منتجات ويب خلفية سريعة التسليم رخيصة التشغيل واسعة التوظيف.",
      "حدودها الزمن الحقيقي والحالة الطويلة والحوسبة العلمية؛ اعرفها مبكرًا.",
      "الانضباط اختيارك: صرامة أنواع ومقارنات صارمة وتحليل ثابت واختبارات.",
    ],
    takeawaysEn: [
      "Shared-nothing: each request starts clean and dies, simplifying scaling and safety.",
      "Modern PHP is strict-typed, object-oriented, with Composer, PSR, and production frameworks.",
      "Its strength: fast-to-deliver, cheap-to-run, widely hireable web backends.",
      "Its limits: real-time, long-lived state, scientific computing—know them early.",
      "Discipline is your choice: strict types, strict comparisons, static analysis, tests.",
    ],
    glossary: [
      {
        term: "Shared-Nothing",
        definition: {
          ar: "نموذج تنفيذ يبدأ فيه كل طلب بذاكرة نظيفة ويموت دون مشاركة حالة.",
          en: "Execution model where each request starts with clean memory and dies sharing no state.",
        },
      },
      {
        term: "PHP-FPM",
        definition: {
          ar: "مدير عمليات يدير عمال `PHP` خلف خادم الويب في الإنتاج.",
          en: "Process manager running PHP workers behind the web server in production.",
        },
      },
      {
        term: "Composer",
        definition: {
          ar: "مدير حزم `PHP` ومولّد التحميل التلقائي للكلاسات.",
          en: "PHP's package manager and class autoloader generator.",
        },
      },
      {
        term: "PSR",
        definition: {
          ar: "معايير واجهات مجتمعية توحّد `HTTP` والسجلات والكاش والتحميل التلقائي.",
          en: "Community interface standards unifying HTTP, logging, cache, and autoloading.",
        },
      },
      {
        term: "OPcache",
        definition: {
          ar: "ذاكرة بايت كود مترجم مشتركة تلغي إعادة ترجمة الملفات كل طلب.",
          en: "Shared compiled-bytecode cache removing per-request file recompilation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — عرض كورس PHP: شكل حديث مصغر.\nenum Level: string\n{\n    case Beginner = 'beginner';\n    case Advanced = 'advanced';\n}\n\nfinal class Course\n{\n    public function __construct(\n        public readonly string $title,\n        public readonly Level $level,\n        public readonly int $lessons,\n    ) {}\n\n    public function summary(): string\n    {\n        return \"{$this->title}: {$this->lessons} lessons ({$this->level->value})\";\n    }\n}\n\n$courses = [\n    new Course('PHP 8.3+', Level::Beginner, 21),\n    new Course('Rust', Level::Advanced, 21),\n];\n\nforeach ($courses as $course) {\n    echo $course->summary(), PHP_EOL;\n}",
    quiz: [
      {
        questionAr:
          "تطبيق `PHP` على `FPM` يخزّن عدّاد زيارات في متغير عام ويتوقع زيادته عبر الطلبات، لكنه يعود صفرًا دائمًا. لماذا؟",
        questionEn:
          "A PHP app on FPM stores a visit counter in a global expecting it to grow across requests, but it always resets to zero. Why?",
        optionsAr: [
          "نموذج «لا شيء مشترك»: كل طلب يبدأ بذاكرة نظيفة وتموت حالته معه",
          "لأن المتغيرات العامة معطلة في `PHP 8`",
          "لأن `FPM` يمسح الكود كل طلب",
          "لأن العدّاد يحتاج نوع `int` معلنًا",
        ],
        optionsEn: [
          "Shared-nothing: each request starts with clean memory and its state dies with it",
          "Because globals are disabled in PHP 8",
          "Because FPM deletes the code each request",
          "Because the counter needs a declared int type",
        ],
        answer: 0,
        explanationAr:
          "الحالة الباقية مكانها جلسة أو قاعدة بيانات أو كاش، لا ذاكرة الطلب.",
        explanationEn:
          "Persistent state belongs in a session, database, or cache, not request memory.",
      },
      {
        questionAr:
          "شركة تبني متجرًا إلكترونيًا بحسابات ومدفوعات وفريق صغير وميزانية استضافة محدودة. ما الحكم المهني على `PHP`؟",
        questionEn:
          "A company builds an e-commerce store with accounts and payments, a small team, and a limited hosting budget. The professional verdict on PHP?",
        optionsAr: [
          "مرفوضة لأنها لغة صفحات قديمة",
          "خيار ممتاز: أطر ناضجة وتسليم سريع وتشغيل رخيص وتوظيف واسع",
          "مناسبة فقط إن كان المتجر صفحة واحدة",
          "تحتاج خادمًا ضخمًا لأنها بطيئة دائمًا",
        ],
        optionsEn: [
          "Rejected because it is an old page language",
          "An excellent choice: mature frameworks, fast delivery, cheap running, wide hiring",
          "Suitable only if the store is one page",
          "Needs a huge server because it is always slow",
        ],
        answer: 1,
        explanationAr: "هذا بالضبط مجال قوة `PHP` الحديثة في الإنتاج.",
        explanationEn: "This is exactly modern PHP's production strength.",
      },
      {
        questionAr: "أي مقتطف يمثل أسلوب `PHP` حديثًا مقبولًا في مراجعة كود؟",
        questionEn:
          "Which snippet represents acceptable modern PHP style in a code review?",
        optionsAr: [
          "استعلام ملصق بـ`$_GET` داخل `HTML`",
          "دالة `mysql_query` بمدخلات خام",
          "`declare(strict_types=1)` وكلاس مكتوب الأنواع في فضاء أسماء",
          "طباعة `$_POST` مباشرة في الصفحة",
        ],
        optionsEn: [
          "A query glued to $_GET inside HTML",
          "mysql_query with raw input",
          "declare(strict_types=1) and a typed class in a namespace",
          "Echoing $_POST directly into the page",
        ],
        answer: 2,
        explanationAr:
          "الصرامة والبنية والفصل عن العرض هي الأسلوب الحديث؛ الباقي ثغرات.",
        explanationEn:
          "Strictness, structure, and separation from presentation are the modern style; the rest are vulnerabilities.",
      },
      {
        questionAr:
          "ميزة محادثة فورية بآلاف الاتصالات المستمرة داخل تطبيق `PHP` تقليدي على `FPM`: ما التقييم الصحيح؟",
        questionEn:
          "A real-time chat feature with thousands of persistent connections inside a traditional PHP app on FPM: the correct assessment?",
        optionsAr: [
          "تعمل تلقائيًا لأن كل طلب يبقى مفتوحًا",
          "تحتاج فقط زيادة ذاكرة `FPM`",
          "تحلها الجلسات وحدها",
          "ليست طبيعة النموذج؛ اعزلها في خدمة زمن حقيقي أو حل مثل `Swoole`",
        ],
        optionsEn: [
          "Works automatically because each request stays open",
          "Only needs more FPM memory",
          "Sessions alone solve it",
          "Not the model's nature; isolate it in a real-time service or a solution like Swoole",
        ],
        answer: 3,
        explanationAr:
          "الطلبات القصيرة لا تحمل اتصالات مستمرة؛ صمّم حول الحد لا ضده.",
        explanationEn:
          "Short requests do not carry persistent connections; design around the limit, not against it.",
      },
    ],
  },
  {
    slug: "php-toolchain-composer",
    titleAr:
      "سلسلة الأدوات و`Composer`: تثبيت `PHP 8.3` وبنية مشروع `PSR-4` وخادم تطوير",
    titleEn:
      "Toolchain and Composer: installing PHP 8.3, a PSR-4 project layout, and the dev server",
    summaryAr:
      "نبني بيئة عمل احترافية: تثبيت `PHP 8.3+` وامتداداته الأساسية، و`Composer` مدير الحزم الذي يولّد التحميل التلقائي بمعيار `PSR-4` فيربط فضاء الأسماء بالمجلدات، وبنية مشروع تفصل `public/` عن `src/` عن `tests/`، وخادم التطوير المدمج، وأوامر `composer.json` النصية. من هنا لا ملفات `include` متناثرة أبدًا؛ كل كلاس يُحمّل تلقائيًا وكل اعتماد موثّق بإصدار مقفل في `composer.lock`.",
    summaryEn:
      "We build a professional environment: installing PHP 8.3+ and its core extensions, Composer the package manager generating PSR-4 autoloading that maps namespaces to folders, a project layout separating public/ from src/ and tests/, the built-in dev server, and composer.json scripts. From here, no scattered include files ever; every class autoloads and every dependency is version-locked in composer.lock.",
    duration: "85 دقيقة",
    source: "https://getcomposer.org/doc/01-basic-usage.md",
    prerequisitesAr: [
      "الدرس السابق: النموذج الذهني وملف `PHP` حديث.",
      "طرفية وقدرة تثبيت برامج على نظامك.",
      "فكرة فضاء الأسماء (`Namespace`) من أي لغة سابقة.",
    ],
    prerequisitesEn: [
      "Previous lesson: the mental model and a modern PHP file.",
      "A terminal and ability to install software on your system.",
      "The namespace idea from any prior language.",
    ],
    objectivesAr: [
      "تثبيت `PHP 8.3+` والتحقق من الإصدار والامتدادات الأساسية.",
      "إنشاء مشروع `Composer` وفهم `composer.json` و`composer.lock` و`vendor/`.",
      "تطبيق تحميل تلقائي `PSR-4` يربط فضاء أسماء بمجلد `src/`.",
      "تنظيم بنية مشروع آمنة: جذر ويب `public/` فقط قابل للوصول.",
      "تشغيل خادم التطوير المدمج وأوامر نصية للاختبار والفحص.",
    ],
    objectivesEn: [
      "Install PHP 8.3+ and verify the version and core extensions.",
      "Create a Composer project and understand composer.json, composer.lock, and vendor/.",
      "Apply PSR-4 autoloading mapping a namespace to src/.",
      "Organize a safe layout: only public/ is web-accessible.",
      "Run the built-in dev server and scripts for testing and checks.",
    ],
    explanationAr: [
      "تثبيت `PHP` يختلف باختلاف النظام — مدير حزم لينكس أو `Homebrew` على ماك أو مثبّت ويندوز أو حاويات `Docker` — لكن التحقق واحد: `php -v` يجب أن يظهر `8.3` فأحدث، و`php -m` يسرد الامتدادات. الامتدادات التي ستحتاجها في هذا الكورس: `pdo` وبرامج تشغيل قواعد البيانات، و`mbstring` للنصوص متعددة البايت (العربية!)، و`curl` لطلبات `HTTP`، و`openssl`، و`json` المدمج. غياب امتداد يظهر خطأ «كلاس غير موجود» محيّرًا؛ عادة المحترف فحص `php -m` أولًا عند أي غرابة.",
      "`Composer` هو قلب المنظومة الحديثة: يقرأ `composer.json` حيث تعلن اعتمادياتك وإصداراتها، يحلّ شجرة الاعتماديات، يثبّتها في `vendor/`، ويقفل الإصدارات الدقيقة في `composer.lock` الذي يُحفظ في `Git` ليتطابق كل جهاز وإنتاج. أمر `composer install` يعيد بناء `vendor/` من القفل تمامًا، و`composer update` يحرّك الإصدارات ضمن قيودك — الفرق بينهما مصدر حوادث نشر كثيرة. مجلد `vendor/` نفسه لا يُحفظ في `Git` أبدًا؛ القفل هو العقد.",
      "التحميل التلقائي (`Autoloading`) بمعيار `PSR-4` يلغي `require` اليدوي: تعلن أن فضاء الأسماء `Sanad\\` يقابل مجلد `src/`، فيستنتج المحمّل أن `Sanad\\Blog\\Post` يعيش في `src/Blog/Post.php` ويحمّله عند أول استخدام. سطر واحد في نقطة الدخول — `require 'vendor/autoload.php'` — يفتح كل كلاساتك وكل الحزم. القاعدة الذهبية: كلاس واحد في ملف واحد، واسم الملف يطابق اسم الكلاس حرفيًا، وفضاء الأسماء يطابق المسار.",
      "بنية المشروع الآمنة تجعل `public/` وحده جذر الويب، فيه `index.php` نقطة دخول وحيدة، بينما `src/` و`tests/` و`.env` و`vendor/` خارج متناول المتصفح تمامًا. خادم التطوير المدمج (`php -S localhost:8000 -t public`) يكفي للتطوير المحلي ولا يصلح إنتاجًا أبدًا؛ الإنتاج `Nginx` مع `PHP-FPM` كما في درس النشر. وأوامر `scripts` في `composer.json` توحّد فحوص الفريق: `composer test` و`composer analyse` بدل أوامر طويلة منسية.",
    ],
    explanationEn: [
      "Installing PHP differs by system—Linux package manager, Homebrew on Mac, Windows installer, or Docker containers—but verification is one: php -v must show 8.3+, and php -m lists extensions. Extensions you need in this course: pdo and database drivers, mbstring for multibyte text (Arabic!), curl for HTTP requests, openssl, and built-in json. A missing extension surfaces as a confusing 'class not found'; the professional habit is checking php -m first at any weirdness.",
      "Composer is the heart of the modern ecosystem: it reads composer.json where you declare dependencies and versions, resolves the dependency tree, installs into vendor/, and locks exact versions in composer.lock, committed to Git so every machine and production match. composer install rebuilds vendor/ exactly from the lock; composer update moves versions within your constraints—the difference causes many deployment incidents. vendor/ itself is never committed; the lock is the contract.",
      "PSR-4 autoloading abolishes manual require: you declare namespace Sanad\\ maps to src/, and the loader infers Sanad\\Blog\\Post lives in src/Blog/Post.php, loading it on first use. One line in the entry point—require 'vendor/autoload.php'—opens all your classes and packages. The golden rule: one class per file, filename matching the class name exactly, namespace matching the path.",
      "A safe layout makes public/ alone the web root, holding index.php as the single entry point, while src/, tests/, .env, and vendor/ stay entirely out of browser reach. The built-in dev server (php -S localhost:8000 -t public) suffices locally and never for production; production is Nginx with PHP-FPM as in the deployment lesson. scripts in composer.json unify team checks: composer test and composer analyse instead of long forgotten commands.",
    ],
    sections: [
      {
        title: {
          ar: "`composer.json` مشروعًا حقيقيًا",
          en: "A real project composer.json",
        },
        paragraphs: {
          ar: [
            "اقرأ العقد: `require` يعلن إصدار `PHP` والامتدادات والحزم، و`autoload` يربط فضاء الأسماء بالمجلد، و`scripts` يعرّف أوامر الفريق. قيود الإصدار مثل `^8.3` تعني «متوافقًا حتى قبل `9.0`»؛ فهمها يمنع مفاجآت التحديث.",
            "بعد كتابة الملف، `composer install` يولّد `vendor/autoload.php` و`composer.lock`. أي تعديل يدوي في قسم التحميل التلقائي يحتاج `composer dump-autoload` ليعيد توليد الخريطة.",
          ],
          en: [
            "Read the contract: require declares the PHP version, extensions, and packages; autoload maps namespace to folder; scripts define team commands. Version constraints like ^8.3 mean 'compatible up to before 9.0'; understanding them prevents update surprises.",
            "After writing the file, composer install generates vendor/autoload.php and composer.lock. Any manual autoload edit needs composer dump-autoload to regenerate the map.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n    "name": "sanad/php-course-app",\n    "require": {\n        "php": "^8.3",\n        "ext-pdo": "*",\n        "ext-mbstring": "*"\n    },\n    "autoload": {\n        "psr-4": { "Sanad\\\\": "src/" }\n    },\n    "scripts": {\n        "serve": "php -S localhost:8000 -t public",\n        "test": "phpunit"\n    }\n}',
          explanation: {
            ar: "عقد المشروع: إصدارات مقيدة وتحمیل `PSR-4` وأوامر فريق موحدة.",
            en: "The project contract: constrained versions, PSR-4 autoloading, unified team commands.",
          },
          expectedOutput:
            "composer install  -> vendor/autoload.php + composer.lock\ncomposer serve    -> http://localhost:8000",
        },
        table: {
          title: {
            ar: "قرار: أي أمر `Composer` متى؟",
            en: "Decision: which Composer command when?",
          },
          headers: {
            ar: ["الموقف", "الأمر", "الأثر"],
            en: ["Situation", "Command", "Effect"],
          },
          rows: [
            {
              cellsAr: [
                "استنساخ مشروع أو نشر إنتاج",
                "`composer install`",
                "يثبّت الإصدارات المقفلة حرفيًا",
              ],
              cellsEn: [
                "Cloning a project or deploying",
                "composer install",
                "Installs the locked versions exactly",
              ],
            },
            {
              cellsAr: [
                "ترقية حزم ضمن القيود عمدًا",
                "`composer update`",
                "يحرّك الإصدارات ويحدّث القفل",
              ],
              cellsEn: [
                "Deliberately upgrading within constraints",
                "composer update",
                "Moves versions and updates the lock",
              ],
            },
            {
              cellsAr: [
                "إضافة حزمة جديدة",
                "`composer require vendor/pkg`",
                "يعدّل `json` والقفل ويثبّت",
              ],
              cellsEn: [
                "Adding a new package",
                "composer require vendor/pkg",
                "Edits json and lock, installs",
              ],
            },
            {
              cellsAr: [
                "تعديل خريطة التحميل التلقائي",
                "`composer dump-autoload`",
                "يعيد توليد المحمّل فقط",
              ],
              cellsEn: [
                "Editing the autoload map",
                "composer dump-autoload",
                "Regenerates only the loader",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `update` على الإنتاج حادث",
            en: "Warning: update on production is an incident",
          },
          body: {
            ar: "تشغيل `composer update` أثناء النشر قد يغيّر إصدارات لم تُختبر. الإنتاج دائمًا `install` من قفل مختبر ومحفوظ في `Git`.",
            en: "Running composer update during deployment may change untested versions. Production always installs from a tested lock committed to Git.",
          },
        },
      },
      {
        title: {
          ar: "التحميل التلقائي عمليًا",
          en: "Autoloading in practice",
        },
        paragraphs: {
          ar: [
            "كلاس في `src/Blog/Post.php` بفضاء أسماء `Sanad\\Blog` يُستدعى من أي مكان بمجرد `use`، دون أي `require` للملف نفسه. المحمّل يترجم الاسم الكامل إلى مسار ويحمّله كسولًا عند الحاجة فقط، فلا كلفة لكلاسات لا يستخدمها الطلب.",
            "كسر القاعدة — اسم ملف لا يطابق الكلاس أو فضاء لا يطابق المسار — يعطي «كلاس غير موجود» رغم وجود الملف أمامك. عندها افحص الثلاثي: فضاء الأسماء، اسم الملف، وخريطة `PSR-4`، ثم `dump-autoload`.",
          ],
          en: [
            "A class in src/Blog/Post.php with namespace Sanad\\Blog is used anywhere with a simple use, no require of the file itself. The loader translates the fully qualified name to a path and loads lazily only when needed, so unused classes cost nothing.",
            "Breaking the rule—filename not matching the class, or namespace not matching the path—yields 'class not found' despite the file in front of you. Then check the trio: namespace, filename, PSR-4 map, then dump-autoload.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// src/Blog/Post.php would declare: namespace Sanad\\Blog; final class Post {...}\n// هنا نحاكي قاعدة تعيين PSR-4 نفسها:\nfunction psr4Path(string $class, string $prefix, string $baseDir): ?string\n{\n    if (!str_starts_with($class, $prefix)) {\n        return null;\n    }\n    $relative = substr($class, strlen($prefix));\n    return $baseDir . str_replace('\\\\', '/', $relative) . '.php';\n}\n\necho psr4Path('Sanad\\\\Blog\\\\Post', 'Sanad\\\\', 'src/'), PHP_EOL;\necho psr4Path('Sanad\\\\Http\\\\Router', 'Sanad\\\\', 'src/'), PHP_EOL;\nvar_export(psr4Path('Other\\\\Thing', 'Sanad\\\\', 'src/'));\necho PHP_EOL;",
          explanation: {
            ar: "قاعدة `PSR-4` نفسها: فضاء الأسماء يتحول إلى مسار ملف آليًا.",
            en: "The PSR-4 rule itself: a namespace becomes a file path mechanically.",
          },
          expectedOutput: "src/Blog/Post.php\nsrc/Http/Router.php\nNULL",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كلاس واحد، ملف واحد، اسم مطابق",
            en: "Tip: one class, one file, matching name",
          },
          body: {
            ar: "هذه القاعدة الثلاثية تجعل أي كلاس قابلًا للإيجاد في ثوانٍ بأي محرر، وتجعل التحميل التلقائي يعمل بلا خرائط يدوية.",
            en: "This triple rule makes any class findable in seconds in any editor and autoloading work with no manual maps.",
          },
        },
      },
      {
        title: {
          ar: "بنية مشروع آمنة ونقطة دخول وحيدة",
          en: "A safe layout and a single entry point",
        },
        paragraphs: {
          ar: [
            "جذر الويب `public/` فقط: فيه `index.php` يستدعي المحمّل التلقائي ويبدأ التطبيق، وأصول ثابتة. كل ما عداه — `src/` و`vendor/` و`.env` و`tests/` — خارج الجذر فلا يستطيع المتصفح طلبه أصلًا، وهذا أقوى من قواعد حجب قابلة للخطأ.",
            "نقطة الدخول الوحيدة (`Front Controller`) تعني أن كل طلب يمر ببوابة واحدة: تهيئة وتوجيه ومعالجة أخطاء موحدة. هذا النمط أساس كل أطر `PHP` وستبنيه بنفسك في وحدة الويب.",
          ],
          en: [
            "The web root is public/ only: index.php requiring the autoloader and booting the app, plus static assets. Everything else—src/, vendor/, .env, tests/—sits outside the root so the browser cannot request it at all, stronger than error-prone deny rules.",
            "A single entry point (front controller) means every request passes one gate: bootstrapping, routing, unified error handling. This pattern underlies all PHP frameworks, and you will build it yourself in the web unit.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n// public/index.php — ملف PHP وحيد قابل وصول ويب.\n$autoload = __DIR__ . '/../vendor/autoload.php';\n\nif (!file_exists($autoload)) {\n    http_response_code(500);\n    echo 'Run: composer install';\n    exit;\n}\n\nrequire $autoload;\n\necho 'Application booted through the front controller.', PHP_EOL;",
          explanation: {
            ar: "بوابة وحيدة تتحقق من التثبيت ثم تحمّل كل شيء تلقائيًا.",
            en: "A single gate verifying installation, then autoloading everything.",
          },
          expectedOutput:
            "Application booted through the front controller. (after composer install)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: لا تعرّض جذر المشروع للويب",
            en: "Security: never expose the project root to the web",
          },
          body: {
            ar: "إن كان جذر الويب مجلد المشروع كله، صارت `.env` وملفات `Git` ونسخ احتياطية قابلة للتنزيل. `public/` وحده جذرًا قاعدة لا تُكسر.",
            en: "If the web root is the whole project folder, .env, Git files, and backups become downloadable. public/ alone as root is an unbreakable rule.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حفظ `vendor/` في `Git`",
          en: "Mistake: committing vendor/ to Git",
        },
        body: {
          ar: "`vendor/` ناتج توليد ضخم؛ احفظ `composer.json` و`composer.lock` فقط ودع `install` يعيد البناء.",
          en: "vendor/ is huge generated output; commit only composer.json and composer.lock and let install rebuild it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خادم التطوير في الإنتاج",
          en: "Mistake: the dev server in production",
        },
        body: {
          ar: "`php -S` أحادي الخيط وبلا حماية إنتاج؛ الإنتاج `Nginx` + `PHP-FPM` مع `OPcache`.",
          en: "php -S is single-threaded with no production hardening; production is Nginx + PHP-FPM with OPcache.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: جذر ويب يكشف المشروع",
          en: "Mistake: a web root exposing the project",
        },
        body: {
          ar: "نشر مجلد المشروع كله يعرّض الأسرار والشيفرة؛ اجعل `public/` الجذر الوحيد دائمًا.",
          en: "Serving the whole project folder exposes secrets and code; make public/ the only root, always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة `PSR-4` عكسية",
          en: "Exercise: reverse PSR-4 mapping",
        },
        prompt: {
          ar: "اكتب دالة تحوّل مسار ملف مثل `src/Http/Router.php` إلى اسم كلاس كامل ببادئة `Sanad\\`، واختبرها بمسارين.",
          en: "Write a function converting a file path like src/Http/Router.php to a fully qualified class name with prefix Sanad\\, and test it with two paths.",
        },
        requirements: {
          ar: ["إزالة `src/` والامتداد وتحويل `/` إلى `\\`."],
          en: ["Strip src/ and the extension, convert / to \\."],
        },
        hint: {
          ar: "`str_replace` و`substr` يكفيان.",
          en: "str_replace and substr suffice.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction classFromPath(string $path, string $prefix, string $baseDir): string\n{\n    $relative = substr($path, strlen($baseDir), -4); // اجرد قاعدة و.php\n    return $prefix . str_replace('/', '\\\\', $relative);\n}\n\necho classFromPath('src/Http/Router.php', 'Sanad\\\\', 'src/'), PHP_EOL;\necho classFromPath('src/Blog/Post.php', 'Sanad\\\\', 'src/'), PHP_EOL;",
          explanation: {
            ar: "عكس قاعدة `PSR-4` يثبت فهمك للربط بين الاسم والمسار.",
            en: "Reversing the PSR-4 rule proves your grasp of the name-to-path mapping.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فاحص بيئة",
          en: "Exercise: an environment checker",
        },
        prompt: {
          ar: "اكتب سكربتًا يفحص إصدار `PHP` لا يقل عن `8.3` ووجود امتدادات `pdo` و`mbstring` و`curl`، ويطبع تقريرًا واضحًا لكل بند.",
          en: "Write a script checking PHP version at least 8.3 and extensions pdo, mbstring, curl present, printing a clear report per item.",
        },
        requirements: {
          ar: ["`version_compare` و`extension_loaded`."],
          en: ["version_compare and extension_loaded."],
        },
        hint: {
          ar: "اجمع النتائج في مصفوفة ثم اطبعها بحلقة.",
          en: "Collect results in an array, then print with a loop.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\n$checks = [\n    'PHP >= 8.3' => version_compare(PHP_VERSION, '8.3.0', '>='),\n    'ext-pdo' => extension_loaded('pdo'),\n    'ext-mbstring' => extension_loaded('mbstring'),\n    'ext-curl' => extension_loaded('curl'),\n];\n\nforeach ($checks as $label => $ok) {\n    printf(\"[%s] %s%s\", $ok ? 'OK' : 'MISSING', $label, PHP_EOL);\n}",
          explanation: {
            ar: "فحص بيئة صريح يوفّر ساعات تخمين عند «كلاس غير موجود».",
            en: "An explicit environment check saves hours of guessing at 'class not found'.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`php -v` و`php -m` أول فحص عند أي غرابة بيئة.",
      "`Composer` يقفل الإصدارات في `composer.lock`؛ الإنتاج `install` لا `update`.",
      "`PSR-4`: فضاء الأسماء يطابق المسار، وكلاس واحد في ملف مطابق الاسم.",
      "`public/` وحده جذر الويب ونقطة دخول وحيدة لكل الطلبات.",
      "خادم التطوير المدمج محلي فقط؛ الإنتاج `FPM` خلف `Nginx`.",
    ],
    takeawaysEn: [
      "php -v and php -m are the first check at any environment weirdness.",
      "Composer locks versions in composer.lock; production installs, never updates.",
      "PSR-4: namespace matches path, one class per same-named file.",
      "public/ alone is the web root with a single entry point for all requests.",
      "The built-in dev server is local only; production is FPM behind Nginx.",
    ],
    glossary: [
      {
        term: "Composer",
        definition: {
          ar: "مدير حزم `PHP` ومولّد التحميل التلقائي وقافل الإصدارات.",
          en: "PHP's package manager, autoloader generator, and version locker.",
        },
      },
      {
        term: "PSR-4",
        definition: {
          ar: "معيار ربط فضاء الأسماء بمسار المجلدات للتحميل التلقائي.",
          en: "Standard mapping namespaces to folder paths for autoloading.",
        },
      },
      {
        term: "composer.lock",
        definition: {
          ar: "ملف الإصدارات الدقيقة المثبتة؛ يُحفظ في `Git` ويُثبّت منه الإنتاج.",
          en: "File of exact installed versions; committed to Git and installed from in production.",
        },
      },
      {
        term: "Front Controller",
        definition: {
          ar: "نقطة دخول وحيدة تمر بها كل الطلبات للتهيئة والتوجيه.",
          en: "Single entry point all requests pass through for bootstrapping and routing.",
        },
      },
      {
        term: "Extension",
        definition: {
          ar: "وحدة `PHP` إضافية مثل `pdo` و`mbstring` تُفعّل في الإعدادات.",
          en: "An add-on PHP module like pdo or mbstring enabled in configuration.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — عرض كورس PHP: تقرير بيئة.\nprintf(\"PHP %s (%s)%s\", PHP_VERSION, PHP_SAPI, PHP_EOL);\n\nforeach (['pdo', 'mbstring', 'curl', 'openssl', 'json'] as $ext) {\n    printf(\"ext-%-10s %s%s\", $ext, extension_loaded($ext) ? 'loaded' : 'MISSING', PHP_EOL);\n}\n\necho 'Autoload rule: Sanad\\\\Blog\\\\Post -> src/Blog/Post.php', PHP_EOL;",
    quiz: [
      {
        questionAr:
          "زميل نشر على الإنتاج بتشغيل `composer update` فتغيّرت حزم لم تُختبر وانكسر الموقع. ما القاعدة الصحيحة؟",
        questionEn:
          "A colleague deployed by running composer update; untested packages changed and the site broke. The correct rule?",
        optionsAr: [
          "`update` أسرع دائمًا وهو الصحيح",
          "الإنتاج `composer install` من قفل محفوظ ومختبر؛ `update` قرار تطوير مقصود",
          "احذف `composer.lock` قبل كل نشر",
          "ثبّت `vendor/` يدويًا على الخادم",
        ],
        optionsEn: [
          "Update is always faster and correct",
          "Production runs composer install from a committed, tested lock; update is a deliberate development decision",
          "Delete composer.lock before every deploy",
          "Install vendor/ manually on the server",
        ],
        answer: 1,
        explanationAr: "القفل عقد الإصدارات؛ كسره وقت النشر مقامرة.",
        explanationEn:
          "The lock is the version contract; breaking it at deploy time is gambling.",
      },
      {
        questionAr:
          "كلاس `Sanad\\Blog\\Post` موجود في `src/Blog/post.php` ويعطي «غير موجود» على لينكس. السبب الأرجح؟",
        questionEn:
          "Class Sanad\\Blog\\Post exists in src/Blog/post.php but reports not found on Linux. The likeliest cause?",
        optionsAr: [
          "`PHP` لا يدعم فضاءات الأسماء",
          "يجب وضع كل الكلاسات في ملف واحد",
          "اسم الملف لا يطابق اسم الكلاس حرفيًا (`Post.php`) ونظام الملفات حساس للحالة",
          "`Composer` يحتاج إعادة تثبيت كاملة",
        ],
        optionsEn: [
          "PHP does not support namespaces",
          "All classes must live in one file",
          "The filename does not match the class name exactly (Post.php) and the filesystem is case-sensitive",
          "Composer needs a full reinstall",
        ],
        answer: 2,
        explanationAr: "قاعدة `PSR-4` ثلاثية: فضاء ومسار واسم ملف متطابقون.",
        explanationEn:
          "The PSR-4 rule is triple: namespace, path, and filename all matching.",
      },
      {
        questionAr:
          "استضافة تجعل مجلد المشروع كله جذر الويب، وملف `.env` قابل للفتح من المتصفح. الإصلاح الجذري؟",
        questionEn:
          "Hosting makes the whole project folder the web root and .env opens in the browser. The root fix?",
        optionsAr: [
          "تسمية `.env` باسم غامض",
          "إخفاء الرابط عن محركات البحث",
          "نقل الأسرار إلى `index.php`",
          "جعل `public/` وحده جذر الويب وإبقاء الباقي خارجه",
        ],
        optionsEn: [
          "Rename .env to something obscure",
          "Hide the link from search engines",
          "Move secrets into index.php",
          "Make public/ alone the web root and keep everything else outside it",
        ],
        answer: 3,
        explanationAr: "ما لا يصل إليه المتصفح أصلًا لا يحتاج قواعد حجب.",
        explanationEn:
          "What the browser cannot reach at all needs no deny rules.",
      },
      {
        questionAr:
          "خطأ «Class PDO not found» على جهاز جديد رغم صحة الكود. أول فحص مهني؟",
        questionEn:
          "'Class PDO not found' on a new machine despite correct code. The first professional check?",
        optionsAr: [
          "`php -m` للتحقق من تثبيت امتداد `pdo` وتفعيله",
          "إعادة كتابة الكود دون `PDO`",
          "حذف `vendor/` وتثبيته",
          "تغيير فضاء الأسماء",
        ],
        optionsEn: [
          "php -m to verify the pdo extension is installed and enabled",
          "Rewrite the code without PDO",
          "Delete and reinstall vendor/",
          "Change the namespace",
        ],
        answer: 0,
        explanationAr: "الامتدادات جزء من البيئة لا من الكود؛ افحصها أولًا.",
        explanationEn:
          "Extensions are part of the environment, not the code; check them first.",
      },
    ],
  },
  {
    slug: "php-types-strict-arrays-strings",
    titleAr:
      "الأنواع الصارمة والمصفوفات والنصوص: `strict_types` واتحادات ومقارنات آمنة",
    titleEn:
      "Strict types, arrays, and strings: strict_types, unions, and safe comparisons",
    summaryAr:
      "قلب الانضباط الحديث: `declare(strict_types=1)` يمنع التحويلات الصامتة الخطيرة، وأنواع معلنة للوسائط والإرجاع والخصائص، وأنواع اتحاد وقابلة للخلو، ومصفوفات `PHP` الفريدة — قائمة وخريطة في بنية واحدة — مع دوالها الحديثة، ونصوص متعددة البايت آمنة للعربية عبر `mbstring`. هنا تتعلم لماذا `==` فخ ولماذا `===` عادة، وكيف تجعل الأنواع توثيقًا يفحصه المحرك.",
    summaryEn:
      "The heart of modern discipline: declare(strict_types=1) blocks dangerous silent coercions, declared types for parameters, returns, and properties, union and nullable types, PHP's unique arrays—list and map in one structure—with their modern functions, and multibyte-safe strings for Arabic via mbstring. Here you learn why == is a trap and === a habit, and how types become documentation the engine checks.",
    duration: "90 دقيقة",
    source: "https://www.php.net/manual/en/language.types.php",
    prerequisitesAr: [
      "الدروس السابقة: ملف حديث وبنية مشروع `Composer`.",
      "فكرة الأنواع من أي لغة مكتوبة الأنواع.",
      "معرفة أن مدخلات الويب تصل نصوصًا دائمًا.",
    ],
    prerequisitesEn: [
      "Previous lessons: a modern file and Composer project layout.",
      "The type idea from any typed language.",
      "Knowing web input always arrives as strings.",
    ],
    objectivesAr: [
      "تفعيل `strict_types` وفهم ما يمنعه من تحويلات صامتة.",
      "إعلان أنواع الوسائط والإرجاع والخصائص وأنواع اتحاد وخلو.",
      "استخدام مصفوفات قائمة وخريطة ودوال `array_map` و`filter` و`reduce`.",
      "معالجة نصوص عربية بأمان عبر `mbstring` ودمج وتنسيق صحيح.",
      "تجنب فخاخ المقارنة الرخوة باعتماد `===` وفحوص صريحة.",
    ],
    objectivesEn: [
      "Enable strict_types and understand which silent coercions it blocks.",
      "Declare parameter, return, and property types plus union and nullable types.",
      "Use list and map arrays with array_map, filter, and reduce.",
      "Handle Arabic text safely with mbstring and correct interpolation/formatting.",
      "Avoid loose-comparison traps by adopting === and explicit checks.",
    ],
    explanationAr: [
      '`PHP` تاريخيًا تحوّل الأنواع بصمت: تمرير النص `"5"` لدالة تنتظر عددًا ينجح، و`"5abc"` قد يتحول جزئيًا، و`true` يصبح `1`. في ويب تصل فيه كل المدخلات نصوصًا، هذه المرونة مصدر أخطاء وثغرات. سطر `declare(strict_types=1)` في أول كل ملف يقلب القاعدة: التحويلات الضمنية بين الأنواع القياسية ممنوعة عند حدود الدوال، فيظهر الخطأ فورًا عند مصدره بدل أن يتسلل. لاحظ أنه يؤثر في الاستدعاءات الصادرة من الملف المعلن، لذا يجب وجوده في كل ملف — عادة لا استثناء لها.',
      "نظام الأنواع الحديث غني: `int` و`float` و`string` و`bool` و`array` و`object`، وقابل للخلو `?string`، واتحاد `int|string`، وأنواع خاصة `void` و`never` و`mixed` و`false` و`null` مستقلة في `PHP 8.2+`. الخصائص المكتوبة تمنع إسناد نوع خاطئ، و`readonly` يمنع إعادة الإسناد. القاعدة المهنية: أعلن النوع الأضيق الصادق في كل توقيع، ودع المحرك والتحليل الثابت يصطادا المخالفات قبل المستخدم.",
      "مصفوفة `PHP` بنية فريدة: خريطة مرتبة بمفاتيح عددية أو نصية تعمل قائمة وخريطة ومجموعة سجلات في آن. منذ `PHP 8.1` تميّز الدالة `array_is_list` القوائم، وفك الحزم (`...`) يدمج وينشر، ودوال `array_map` و`array_filter` و`array_reduce` تعالج بأسلوب وظيفي مع الحفاظ على المفاتيح أو إعادة ترقيمها — تفصيل يسبب أخطاء صامتة إن جهلته. المصفوفات تُنسخ بالقيمة لا بالمرجع افتراضيًا، فتعديل نسخة لا يمس الأصل، على عكس الكائنات.",
      "النصوص بايتات لا حروف: `strlen('سلام')` يعيد عدد البايتات لا الحروف، و`substr` قد يقطع حرفًا عربيًا نصفين. دوال `mbstring` (`mb_strlen` و`mb_substr` و`mb_strtoupper`) تتعامل بالحروف مع ترميز `UTF-8`. والدمج داخل اقتباس مزدوج أو `sprintf` للتنسيق الدقيق، و`heredoc` للنصوص الطويلة. وأخيرًا المقارنات: `==` يقارن بعد تحويلات مفاجئة (`0 == 'foo'` كانت صحيحة قديمًا)، بينما `===` يقارن النوع والقيمة؛ اجعل الصارمة افتراضك المطلق.",
    ],
    explanationEn: [
      'PHP historically coerces types silently: passing the string "5" to a function expecting an int succeeds, "5abc" may partially convert, true becomes 1. On the web, where all input arrives as strings, this flexibility breeds bugs and vulnerabilities. declare(strict_types=1) at the top of every file flips the rule: implicit conversions between scalar types are forbidden at function boundaries, so errors surface at their source instead of sneaking through. Note it affects calls made from the declaring file, so it belongs in every file—no exceptions.',
      "The modern type system is rich: int, float, string, bool, array, object, nullable ?string, union int|string, and special void, never, mixed, plus standalone false and null in PHP 8.2+. Typed properties reject wrong-type assignment, readonly rejects reassignment. The professional rule: declare the narrowest honest type in every signature and let the engine and static analysis catch violations before users do.",
      "PHP's array is a unique structure: an ordered map with int or string keys serving as list, map, and record set at once. Since PHP 8.1, array_is_list distinguishes lists, unpacking (...) merges and spreads, and array_map, array_filter, and array_reduce process functionally while preserving or reindexing keys—a detail causing silent bugs if unknown. Arrays copy by value, not reference, by default, so modifying a copy leaves the original untouched, unlike objects.",
      "Strings are bytes, not characters: strlen('سلام') returns byte count, not letters, and substr can cut an Arabic letter in half. mbstring functions (mb_strlen, mb_substr, mb_strtoupper) work in characters with UTF-8. Interpolation inside double quotes or sprintf for precise formatting, heredoc for long text. Finally comparisons: == compares after surprising conversions (0 == 'foo' was once true), while === compares type and value; make strict your absolute default.",
    ],
    sections: [
      {
        title: {
          ar: "الصرامة تصطاد الخطأ عند مصدره",
          en: "Strictness catches errors at their source",
        },
        paragraphs: {
          ar: [
            "دالة تنتظر `int` تستقبل نصًا من نموذج ويب: بلا صرامة يتحول بصمت وقد يخفي بيانات فاسدة، ومع الصرامة يرمي `TypeError` فورًا فيجبرك على تحويل صريح مُتحقق منه عند حدود الإدخال. هذا هو التصميم الصحيح: تحويل واحد واعٍ عند البوابة، وأنواع نظيفة في الداخل.",
            "لاحظ التحويل الصريح بعد التحقق بـ`filter_var` أو فحص رقمي؛ الصرامة لا تلغي التحويل بل تجعله قرارًا مرئيًا في الكود.",
          ],
          en: [
            "A function expecting int receives a string from a web form: without strictness it coerces silently, possibly hiding corrupt data; with strictness it throws TypeError immediately, forcing explicit validated conversion at the input boundary. That is correct design: one conscious conversion at the gate, clean types inside.",
            "Note the explicit conversion after validation with filter_var or a numeric check; strictness does not abolish conversion, it makes it a visible decision in code.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nfunction totalWithTax(int $price, float $rate): float\n{\n    return $price * (1 + $rate);\n}\n\necho totalWithTax(100, 0.15), PHP_EOL;\n\ntry {\n    // @phpstan-ignore-next-line intentional type violation demo\n    echo totalWithTax('100', 0.15), PHP_EOL;\n} catch (TypeError $e) {\n    echo 'TypeError caught: input must be converted explicitly.', PHP_EOL;\n}\n\n$raw = '250';\n$price = filter_var($raw, FILTER_VALIDATE_INT);\necho $price === false ? 'invalid' : totalWithTax($price, 0.15), PHP_EOL;",
          explanation: {
            ar: "الصرامة ترفض النص، والتحقق والتحويل الصريحان عند البوابة هما الطريق.",
            en: "Strictness rejects the string; explicit validation and conversion at the gate are the way.",
          },
          expectedOutput:
            "115\nTypeError caught: input must be converted explicitly.\n287.5",
        },
        table: {
          title: {
            ar: "قرار: أي نوع تعلن؟",
            en: "Decision: which type to declare?",
          },
          headers: {
            ar: ["الحالة", "النوع", "السبب"],
            en: ["Situation", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة قد تغيب شرعيًا",
                "`?string`",
                "الخلو جزء من العقد لا مفاجأة",
              ],
              cellsEn: [
                "A value may legitimately be absent",
                "?string",
                "Absence is part of the contract, not a surprise",
              ],
            },
            {
              cellsAr: [
                "معرّف عددي أو نصي من مصدرين",
                "`int|string`",
                "اتحاد صادق أضيق من `mixed`",
              ],
              cellsEn: [
                "Numeric or string id from two sources",
                "int|string",
                "An honest union, narrower than mixed",
              ],
            },
            {
              cellsAr: [
                "دالة لا تعيد شيئًا",
                "`void`",
                "يمنع استخدام نتيجتها خطأ",
              ],
              cellsEn: [
                "A function returning nothing",
                "void",
                "Prevents mistakenly using its result",
              ],
            },
            {
              cellsAr: [
                "دالة ترمي دائمًا أو تنهي",
                "`never`",
                "المحرك يفهم أنها لا تعود",
              ],
              cellsEn: [
                "A function always throwing or exiting",
                "never",
                "The engine knows it never returns",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الصرامة لكل ملف",
            en: "Warning: strictness is per file",
          },
          body: {
            ar: "`strict_types` يؤثر في الاستدعاءات الصادرة من الملف نفسه؛ ملف واحد بلا السطر يعيد التحويلات الصامتة من بوابته. اجعله قالب كل ملف جديد.",
            en: "strict_types affects calls made from that file; one file without the line reintroduces silent coercions through its gate. Make it every new file's template.",
          },
        },
      },
      {
        title: {
          ar: "مصفوفات: قائمة وخريطة ومعالجة وظيفية",
          en: "Arrays: list, map, and functional processing",
        },
        paragraphs: {
          ar: [
            "سجلات منتجات كمصفوفات ترابطية، ثم `array_filter` للمتاح و`array_map` للأسعار و`array_reduce` للمجموع. انتبه: `array_filter` يحافظ على المفاتيح الأصلية، فأعد الترقيم بـ`array_values` إن احتجت قائمة نظيفة لترميز `JSON` كمصفوفة لا كائن.",
            "فك الحزم `...` يدمج القوائم ويضيف عناصر بأناقة، و`array_is_list` يتحقق من شكل القائمة قبل الاعتماد عليه.",
          ],
          en: [
            "Product records as associative arrays, then array_filter for available ones, array_map for prices, array_reduce for the total. Careful: array_filter preserves original keys, so reindex with array_values if you need a clean list for JSON encoding as an array, not an object.",
            "Unpacking ... merges lists and adds items elegantly, and array_is_list verifies list shape before relying on it.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$products = [\n    ['name' => 'Keyboard', 'price' => 150, 'inStock' => true],\n    ['name' => 'Mouse', 'price' => 80, 'inStock' => false],\n    ['name' => 'Monitor', 'price' => 900, 'inStock' => true],\n];\n\n$available = array_values(array_filter($products, fn(array $p): bool => $p['inStock']));\n$names = array_map(fn(array $p): string => $p['name'], $available);\n$total = array_reduce($available, fn(int $sum, array $p): int => $sum + $p['price'], 0);\n\necho implode(', ', $names), PHP_EOL;\necho \"Total: {$total}\", PHP_EOL;\nvar_export(array_is_list($available));\necho PHP_EOL;",
          explanation: {
            ar: "تصفية وتحويل وتجميع بسلسلة وظيفية واضحة مع إعادة ترقيم واعية.",
            en: "Filter, map, and reduce in a clear functional chain with conscious reindexing.",
          },
          expectedOutput: "Keyboard, Monitor\nTotal: 1050\ntrue",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعد الترقيم قبل `JSON`",
            en: "Tip: reindex before JSON",
          },
          body: {
            ar: "مفاتيح غير متسلسلة تجعل `json_encode` ينتج كائنًا لا مصفوفة، فينكسر العميل. `array_values` بعد أي تصفية عادة وقائية.",
            en: "Non-sequential keys make json_encode emit an object, not an array, breaking the client. array_values after any filter is a protective habit.",
          },
        },
      },
      {
        title: {
          ar: "نصوص عربية بأمان ومقارنات صارمة",
          en: "Safe Arabic strings and strict comparisons",
        },
        paragraphs: {
          ar: [
            "طول «سلام» بالبايتات ثمانية وبالحروف أربعة؛ أي قص أو عدّ بلا `mbstring` يفسد النص العربي. اجعل دوال `mb_*` افتراضك مع أي نص بشري، وحدد الترميز `UTF-8` صراحة عند الحاجة.",
            'والمقارنة الصارمة تحسم الغموض: النص `"0"` ليس العدد `0`، والخلو ليس نصًا فارغًا. فحوص الهوية `===` و`!==` تجعل شروطك تعني ما تقرأه حرفيًا.',
          ],
          en: [
            "The length of 'سلام' is eight bytes and four letters; any cutting or counting without mbstring corrupts Arabic text. Make mb_* functions your default for human text, specifying UTF-8 explicitly when needed.",
            'Strict comparison settles ambiguity: the string "0" is not the number 0, and null is not an empty string. Identity checks === and !== make your conditions mean literally what you read.',
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\n$word = 'سلام';\necho 'bytes: ', strlen($word), PHP_EOL;\necho 'letters: ', mb_strlen($word, 'UTF-8'), PHP_EOL;\necho 'first two letters: ', mb_substr($word, 0, 2, 'UTF-8'), PHP_EOL;\n\nvar_export('0' === 0);\necho PHP_EOL;\nvar_export(null === '');\necho PHP_EOL;\necho sprintf('%s: %d lessons (%.1f%% complete)', 'PHP', 21, 100.0), PHP_EOL;",
          explanation: {
            ar: "`mbstring` يعدّ الحروف لا البايتات، و`===` يرفض مساواة أنواع مختلفة.",
            en: "mbstring counts letters, not bytes, and === refuses cross-type equality.",
          },
          expectedOutput:
            "bytes: 8\nletters: 4\nfirst two letters: سل\nfalse\nfalse\nPHP: 21 lessons (100.0% complete)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: المقارنة الرخوة ثغرة تاريخية",
            en: "Security: loose comparison is a historic vulnerability",
          },
          body: {
            ar: "فحوص مثل `$token == $input` بالمقارنة الرخوة فُتحت بها أبواب تجاوز مصادقة عبر تحويلات الأنواع. الرموز والأسرار تُقارن صارمًا أو بـ`hash_equals`.",
            en: "Checks like $token == $input with loose comparison opened authentication bypasses via type juggling. Tokens and secrets compare strictly or with hash_equals.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملف بلا `strict_types`",
          en: "Mistake: a file without strict_types",
        },
        body: {
          ar: "بوابة واحدة رخوة تعيد التحويلات الصامتة لكل ما تستدعيه؛ السطر قالب إلزامي.",
          en: "One loose gate reintroduces silent coercions for everything it calls; the line is a mandatory template.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: `strlen` على نص عربي",
          en: "Mistake: strlen on Arabic text",
        },
        body: {
          ar: "يعدّ البايتات فيفسد القص والتحقق من الطول؛ استخدم `mb_strlen` بترميز `UTF-8`.",
          en: "It counts bytes, corrupting truncation and length validation; use mb_strlen with UTF-8.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: `==` مع رموز أو مدخلات",
          en: "Mistake: == with tokens or input",
        },
        body: {
          ar: "التحويلات الضمنية قد تساوي ما لا يتساوى؛ `===` و`hash_equals` للأسرار.",
          en: "Implicit conversions may equal the unequal; === and hash_equals for secrets.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مجموع أسعار آمن الأنواع",
          en: "Exercise: type-safe price total",
        },
        prompt: {
          ar: "اكتب دالة `cartTotal(array $items): int` تجمع أسعار عناصر ترابطية، وترمي `InvalidArgumentException` إن غاب مفتاح السعر أو لم يكن عددًا صحيحًا.",
          en: "Write cartTotal(array $items): int summing prices of associative items, throwing InvalidArgumentException if the price key is missing or not an int.",
        },
        requirements: {
          ar: ["فحص `isset` و`is_int` صريح.", "استثناء واضح الرسالة."],
          en: [
            "Explicit isset and is_int checks.",
            "A clear-message exception.",
          ],
        },
        hint: {
          ar: "لا تثق بشكل المصفوفة الواصلة؛ تحقق عند الحدود.",
          en: "Do not trust the incoming array's shape; validate at the boundary.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction cartTotal(array $items): int\n{\n    $total = 0;\n    foreach ($items as $item) {\n        if (!isset($item['price']) || !is_int($item['price'])) {\n            throw new InvalidArgumentException('Each item needs an integer price.');\n        }\n        $total += $item['price'];\n    }\n    return $total;\n}\n\necho cartTotal([['price' => 150], ['price' => 80]]), PHP_EOL;",
          explanation: {
            ar: "تحقق صريح عند الحدود يجعل الداخل نظيف الأنواع.",
            en: "Explicit boundary validation keeps the interior type-clean.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قص عنوان عربي",
          en: "Exercise: truncating an Arabic title",
        },
        prompt: {
          ar: "اكتب دالة تقص عنوانًا عربيًا إلى عدد حروف معين وتضيف «…» إن تجاوز، باستخدام `mbstring` فقط.",
          en: "Write a function truncating an Arabic title to a given letter count, appending '…' if longer, using only mbstring.",
        },
        requirements: {
          ar: ["عدّ وقص بالحروف لا البايتات."],
          en: ["Count and cut by letters, not bytes."],
        },
        hint: {
          ar: "قارن `mb_strlen` بالحد قبل القص.",
          en: "Compare mb_strlen with the limit before cutting.",
        },
        solution: {
          language: "php",
          code: "<?php\ndeclare(strict_types=1);\n\nfunction truncateTitle(string $title, int $maxLetters): string\n{\n    if (mb_strlen($title, 'UTF-8') <= $maxLetters) {\n        return $title;\n    }\n    return mb_substr($title, 0, $maxLetters, 'UTF-8') . '…';\n}\n\necho truncateTitle('أكاديمية سند لتعليم البرمجة', 8), PHP_EOL;\necho truncateTitle('سلام', 8), PHP_EOL;",
          explanation: {
            ar: "قص بالحروف يحفظ سلامة النص العربي تمامًا.",
            en: "Letter-based truncation preserves Arabic text integrity fully.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`strict_types=1` في كل ملف: تحويلات صريحة عند البوابات فقط.",
      "أعلن أضيق نوع صادق: اتحاد وخلو و`void` و`never` عند الحاجة.",
      "المصفوفة قائمة وخريطة معًا؛ انتبه لمفاتيح `array_filter` وأعد الترقيم.",
      "النص البشري بـ`mbstring` و`UTF-8` دائمًا، خاصة العربية.",
      "`===` افتراض مطلق، و`hash_equals` للأسرار.",
    ],
    takeawaysEn: [
      "strict_types=1 in every file: explicit conversions at gates only.",
      "Declare the narrowest honest type: unions, nullable, void, never as needed.",
      "The array is list and map together; mind array_filter keys and reindex.",
      "Human text with mbstring and UTF-8 always, especially Arabic.",
      "=== as absolute default, hash_equals for secrets.",
    ],
    glossary: [
      {
        term: "strict_types",
        definition: {
          ar: "توجيه يمنع التحويلات الضمنية بين الأنواع القياسية عند حدود الدوال.",
          en: "Directive forbidding implicit scalar conversions at function boundaries.",
        },
      },
      {
        term: "Union Type",
        definition: {
          ar: "نوع يقبل أكثر من نوع مثل `int|string` بصراحة معلنة.",
          en: "A type accepting more than one type, like int|string, explicitly declared.",
        },
      },
      {
        term: "Nullable",
        definition: {
          ar: "نوع يقبل الخلو `null` إضافة إلى نوعه مثل `?string`.",
          en: "A type accepting null in addition to its type, like ?string.",
        },
      },
      {
        term: "mbstring",
        definition: {
          ar: "امتداد معالجة نصوص متعددة البايت بالحروف لا البايتات.",
          en: "Extension handling multibyte strings by characters, not bytes.",
        },
      },
      {
        term: "Type Juggling",
        definition: {
          ar: "تحويلات `PHP` الضمنية بين الأنواع عند المقارنة والعمليات.",
          en: "PHP's implicit conversions between types in comparisons and operations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// أكاديمية سند — عرض كورس PHP: أنواع صارمة وسلاسل آمنة عربيًا.\nfunction courseLabel(string $title, ?int $lessons = null): string\n{\n    $suffix = $lessons === null ? '' : \" ({$lessons} lessons)\";\n    return $title . $suffix;\n}\n\n$titles = ['PHP', 'أكاديمية سند', 'Rust'];\nforeach ($titles as $title) {\n    printf(\"%s — %d letters%s\", courseLabel($title, 21), mb_strlen($title, 'UTF-8'), PHP_EOL);\n}",
    quiz: [
      {
        questionAr:
          'نموذج ويب يرسل العمر نصًا `"30"` إلى دالة صارمة تنتظر `int` فتنكسر. التصميم الصحيح؟',
        questionEn:
          'A web form sends age as string "30" to a strict function expecting int and it breaks. The correct design?',
        optionsAr: [
          "حذف `strict_types` من كل الملفات",
          "تغيير الدالة لتقبل `mixed`",
          "تحقق وتحويل صريحان عند حدود الإدخال، وأنواع نظيفة في الداخل",
          "مقارنة العمر بـ`==` بدل التحويل",
        ],
        optionsEn: [
          "Remove strict_types from all files",
          "Change the function to accept mixed",
          "Explicit validation and conversion at the input boundary, clean types inside",
          "Compare age with == instead of converting",
        ],
        answer: 2,
        explanationAr: "الصرامة تجبر التحويل أن يكون قرارًا مرئيًا مُتحققًا منه.",
        explanationEn:
          "Strictness forces conversion to be a visible, validated decision.",
      },
      {
        questionAr:
          "بعد `array_filter` على قائمة، `json_encode` أنتج كائنًا لا مصفوفة. السبب والإصلاح؟",
        questionEn:
          "After array_filter on a list, json_encode produced an object, not an array. Cause and fix?",
        optionsAr: [
          "`JSON` لا يدعم المصفوفات",
          "يجب تحويل كل عنصر إلى نص",
          "استخدم `serialize` بدل `JSON`",
          "المفاتيح الأصلية بقيت غير متسلسلة؛ أعد الترقيم بـ`array_values`",
        ],
        optionsEn: [
          "JSON does not support arrays",
          "Every element must become a string",
          "Use serialize instead of JSON",
          "Original keys remained non-sequential; reindex with array_values",
        ],
        answer: 3,
        explanationAr:
          "`array_filter` يحافظ على المفاتيح؛ الترقيم مسؤوليتك قبل الترميز.",
        explanationEn:
          "array_filter preserves keys; reindexing before encoding is your job.",
      },
      {
        questionAr:
          "تحقق طول اسم عربي بـ`strlen` رفض أسماء قصيرة صحيحة. لماذا؟",
        questionEn:
          "Validating an Arabic name's length with strlen rejected valid short names. Why?",
        optionsAr: [
          "`strlen` يعدّ البايتات وكل حرف عربي بايتان في `UTF-8`؛ استخدم `mb_strlen`",
          "الأسماء العربية غير مدعومة في `PHP`",
          "يجب تحويل الاسم إلى لاتيني أولًا",
          "الطول يقاس بالكلمات لا الحروف",
        ],
        optionsEn: [
          "strlen counts bytes and each Arabic letter is two bytes in UTF-8; use mb_strlen",
          "Arabic names are unsupported in PHP",
          "The name must be transliterated first",
          "Length is measured in words, not letters",
        ],
        answer: 0,
        explanationAr: "النص البشري يُعالج بالحروف عبر `mbstring` دائمًا.",
        explanationEn:
          "Human text is handled by characters via mbstring, always.",
      },
      {
        questionAr:
          "فحص رمز إعادة تعيين كلمة مرور بـ`$stored == $given` خطر رغم عمله في الاختبار. البديل؟",
        questionEn:
          "Checking a password-reset token with $stored == $given is dangerous despite passing tests. The alternative?",
        optionsAr: [
          "`==` مع تحويل الطرفين لنص",
          "`hash_equals($stored, $given)` لمقارنة صارمة ثابتة الزمن",
          "مقارنة الطول فقط",
          "تشفير الرمز بـ`md5` ثم `==`",
        ],
        optionsEn: [
          "== after casting both to string",
          "hash_equals($stored, $given) for strict constant-time comparison",
          "Comparing length only",
          "Hashing the token with md5 then ==",
        ],
        answer: 1,
        explanationAr:
          "المقارنة الرخوة تفتح تحويلات أنواع، والتوقيت يسرّب معلومات؛ `hash_equals` يعالج الاثنين.",
        explanationEn:
          "Loose comparison opens type juggling and timing leaks information; hash_equals addresses both.",
      },
    ],
  },
];
