import type { MiniLessonBody } from "./types";

// Full bilingual written bodies for the intensive «Vibe Coding» program.
// Expanded beyond the lesson videos: same path, deeper explanation.

export const vibeCodingBodies: Record<string, MiniLessonBody> = {
  intro: {
    explanationAr: [
      "هذا البرنامج المكثف بوابتك العملية إلى طريقة جديدة في بناء المشاريع الرقمية: أن تصف ما تريد بلغة طبيعية واضحة، فيكتب نموذج ذكاء اصطناعي الشيفرة وينظم الملفات، بينما تتولى أنت التوجيه والمراجعة والاختبار واتخاذ القرار. لا يعني ذلك أن البرمجة أصبحت بلا فهم، بل أن نقطة البداية تغيرت؛ فبدل أن تنتظر شهورًا من تعلم الصياغة قبل أول نتيجة، تبدأ بمشروع صغير حقيقي، وتتعلم المفاهيم أثناء بنائه، وتكتشف بنفسك أين تحتاج إلى تعمق لاحق. وكل ذلك ممكن من هاتفك، لأن المحادثة والمراجعة والنشر ومتابعة الأتمتة لا تتطلب بالضرورة حاسوبًا محمولًا ولا بيئة تطوير معقدة على جهازك.",
      "يتكون البرنامج من 16 درسًا بمستويات متدرجة (تمهيدي، مبتدئ، متوسط، متقدم، احترافي)، وكل درس ينتهي بنتيجة ملموسة لا بمعلومات نظرية فقط. تبدأ بمعنى فايب كودينج وحدوده بصدق، ثم تحويل الفكرة إلى مواصفة، وهندسة برومبت البرمجة وتعليمات الوكلاء، ومقارنة أدوات مثل Cursor وWindsurf وReplit وLovable وBolt بقدراتها وخططها الحالية، وبناء واجهة متجاوبة مرتبطة بكورسات HTML وCSS وJavaScript، ونشر موقع برابط حقيقي، وسير عمل Git وGitHub، ثم الخادم وقاعدة البيانات وAPIs والمصادقة المرتبطة بكورسات Backend، والفحص والاختبار ومراجعة الكود المولّد، وأمنه، وإعادة هيكلته، والوكلاء المتعددين وذاكرة المشروع، والنشر والمراقبة، وتنتهي بمشاريع Portfolio متدرجة وتقييم ومهارات عمل. هذا برنامج مكثف متكامل، لا بديل كامل عن تعلم البرمجة بعمق؛ قيمته أنه يمنحك نتائج حقيقية وأساسًا صحيحًا يسهّل عليك بعدها اختيار مسارك في كورسات أكاديمية سند الكاملة.",
    ],
    explanationEn: [
      "This intensive program is your practical entry into a new way of building digital projects: you describe what you want in clear natural language, an AI model writes the code and organizes the files, and you handle direction, review, testing, and decisions. That does not mean programming no longer requires understanding; it means the starting point has changed. Instead of waiting through months of syntax before your first result, you start with a small real project, learn the concepts while building it, and discover for yourself where you need to go deeper later. All of this is possible from your phone, because chatting, reviewing, publishing, and monitoring automation do not necessarily require a laptop or a complex development environment on your device.",
      "The program consists of 16 lessons at graduated levels (orientation, beginner, intermediate, advanced, professional), and each lesson ends with a tangible result rather than theory alone. You start with what vibe coding means and its honest limits, then turning an idea into a specification, prompt engineering for coding and agent instructions, comparing tools such as Cursor, Windsurf, Replit, Lovable, and Bolt with their current capabilities and plans, building a responsive frontend linked to the HTML, CSS, and JavaScript courses, publishing a site with a real link, the Git and GitHub workflow, then backend, databases, APIs, and authentication linked to the backend courses, debugging, testing, and reviewing generated code, its security, refactoring it, multi-agent work and project memory, deployment and monitoring, and you finish with graduated portfolio projects, assessment, and work skills. This is a complete intensive program, not a full substitute for learning programming in depth; its value is real results and a sound foundation that makes it easier to choose your path in Sanad Academy's full courses afterward.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "أريد بناء [وصف التطبيق في سطر] وأنا مبتدئ. قبل كتابة أي كود: اسألني ٥ أسئلة فقط لتحديد النطاق، ثم اعرض خطة من ٥ خطوات صغيرة قابلة للمراجعة، وانتظر موافقتي قبل التنفيذ.",
      textEn:
        "I want to build [one-line app description] and I am a beginner. Before writing any code: ask me only 5 questions to fix the scope, then show a plan of 5 small reviewable steps, and wait for my approval before implementing.",
    },
    sections: [
      {
        headingAr: "لماذا تغيرت نقطة البداية الآن؟",
        headingEn: "Why has the starting point changed now?",
        paragraphsAr: [
          "لسنوات طويلة كان عائق المبتدئ الأول هو الصياغة: أقواس وفواصل وأسماء دوال ورسائل خطأ غامضة، قبل أن يرى أي شيء يعمل. نماذج الذكاء الاصطناعي الحديثة المدربة على الشيفرة غيّرت هذا الترتيب، لأنها تستطيع تحويل وصف واضح إلى هيكل صفحة وتصميم وتفاعلات أولية خلال دقائق. هذا لا يلغي الحاجة إلى الفهم، لكنه ينقل جهدك من كتابة كل سطر إلى مهارات أخرى لا تقل أهمية: تحديد الهدف بدقة، وتقسيم المشروع إلى مراحل، وقراءة النتيجة بعين ناقدة، ووصف المشكلة عند ظهورها وصفًا يساعد على إصلاحها.",
          "لذلك يصلح هذا البرنامج لصاحب فكرة يريد نموذجًا أوليًا سريعًا، ولطالب يريد أن يرى ثمرة تعلمه مبكرًا، ولصاحب عمل صغير يحتاج صفحة تعريفية أو صفحة هبوط دون انتظار طويل. لكنه لا يعدك بأن تصبح مهندس برمجيات في أيام، ولا بأن كل مشروع معقد يمكن بناؤه بالمحادثة وحدها دون مراجعة خبيرة؛ فالمشاريع التي تتعامل مع مدفوعات أو بيانات حساسة أو أعداد كبيرة من المستخدمين تحتاج فهمًا أعمق واختبارات أشد ومسؤولية أكبر. الصدق في هذا الحد هو ما يجعل البداية السريعة بداية آمنة.",
        ],
        paragraphsEn: [
          "For many years the beginner's first obstacle was syntax: brackets, commas, function names, and cryptic error messages, all before seeing anything work. Modern AI models trained on code have changed that order, because they can turn a clear description into a page structure, styling, and initial interactions within minutes. This does not remove the need for understanding, but it shifts your effort from writing every line to other skills that matter just as much: defining the goal precisely, splitting the project into stages, reading the result with a critical eye, and describing a problem in a way that helps fix it.",
          "That makes this program suitable for someone with an idea who wants a quick prototype, a student who wants to see the fruit of learning early, or a small business owner who needs an informational page or landing page without a long wait. But it does not promise that you will become a software engineer in days, or that every complex project can be built by chatting alone without expert review; projects that handle payments, sensitive data, or large numbers of users need deeper understanding, stricter testing, and greater responsibility. Honesty about that limit is what makes a fast start a safe start.",
        ],
      },
      {
        headingAr: "خارطة البرنامج من الفكرة إلى الأتمتة",
        headingEn: "The program map: from idea to automation",
        paragraphsAr: [
          "الترتيب مقصود ومتدرج بالمستويات: تفهم وتحدد المواصفة أولًا، ثم تبني الواجهة وتنشر، ثم تضيف الخادم والبيانات والمصادقة، ثم تختبر وتؤمّن وتعيد الهيكلة، ثم تدير وكلاء متعددين وتنشر وتراقب. لو بدأت بالنشر قبل فهم صياغة الطلبات لنشرت نتيجة لا تسيطر عليها، ولو أضفت مصادقة قبل فهم الخادم لنسخت إعدادات لا تستطيع الحكم عليها. لذلك يبني كل درس على نتيجة الدرس الذي قبله، ويُفضّل أن تطبق تمرين كل درس على مشروعك نفسه، فتخرج بتطبيق واحد كامل منشور ومراقب ضمن Portfolio بدل أمثلة متفرقة تنساها سريعًا.",
          "اختر منذ الآن مشروعًا صغيرًا تحبه فعلًا: صفحة تعريفية بك أو بمهارتك، أو صفحة لمنتج أو خدمة، أو صفحة تجمع روابطك وأعمالك. صِغَر المشروع هنا ميزة لا عيب؛ فهو يتيح لك إكمال الدورة كاملة من الوصف إلى النشر إلى الأتمتة، والدورة الكاملة الصغيرة تعلّمك أكثر من مشروع ضخم يتوقف في منتصفه. وبعد إتمام البرنامج تستطيع توسيع المشروع نفسه أو البدء بغيره بثقة أكبر.",
        ],
        paragraphsEn: [
          "The order is deliberate and leveled: understand and specify first, then build the frontend and publish, then add backend, data, and authentication, then test, secure, and refactor, then run multiple agents, deploy, and monitor. If you started with publishing before understanding how to phrase requests, you would publish a result you do not control; and if you added authentication before understanding the backend, you would copy settings you cannot judge. So each lesson builds on the previous lesson's result, and it is best to apply every lesson's exercise to your own project, ending with one complete published, monitored app in your portfolio instead of scattered examples you quickly forget.",
          "Choose now a small project you genuinely care about: a page about you or your skill, a page for a product or service, or a page that gathers your links and work. Smallness here is an advantage, not a flaw; it lets you complete the full cycle from description to publishing to automation, and a small complete cycle teaches you more than a huge project that stalls halfway. After finishing the program you can expand that same project or start another with greater confidence.",
        ],
        table: {
          headersAr: ["الدرس", "ماذا تفعل فيه؟", "النتيجة التي تخرج بها"],
          headersEn: ["Lesson", "What you do", "What you walk away with"],
          rowsAr: [
            [
              "مبتدئ",
              "المعنى والحدود، مواصفة الفكرة، أول بناء",
              "مواصفة واضحة ونسخة أولى تراجعها",
            ],
            [
              "متوسط",
              "برومبت ووكلاء، أدوات، واجهة متجاوبة، نشر، Git/GitHub",
              "موقع منشور برابط حقيقي وسجل تعديلات آمن",
            ],
            [
              "متقدم",
              "خادم وقاعدة وAPIs ومصادقة واختبار وأمن",
              "تطبيق full-stack بمستخدمين وبيانات محمية",
            ],
            [
              "احترافي",
              "إعادة هيكلة، وكلاء متعددون، نشر ومراقبة، مشاريع وتقييم",
              "Portfolio بمشاريع متدرجة جاهزة للعرض والعمل",
            ],
          ],
          rowsEn: [
            [
              "Beginner",
              "Meaning and limits, specifying the idea, first build",
              "A clear spec and a first version you review",
            ],
            [
              "Intermediate",
              "Prompts and agents, tools, responsive frontend, publishing, Git/GitHub",
              "A published site with a real link and a safe change history",
            ],
            [
              "Advanced",
              "Backend, database, APIs, authentication, testing, security",
              "A full-stack app with users and protected data",
            ],
            [
              "Professional",
              "Refactoring, multi-agent work, deployment and monitoring, projects and assessment",
              "A portfolio of graduated projects ready to show and sell",
            ],
          ],
        },
      },
      {
        headingAr: "كيف تستفيد من البرنامج بأقصى قدر؟",
        headingEn: "How to get the most out of the program",
        paragraphsAr: [
          "القاعدة الذهبية: لا تشاهد درسًا كاملًا ثم تؤجل التطبيق. طبّق كل خطوة فور سماعها على مشروعك، لأن الفرق بين من يبني ومن ينسى هو التطبيق في اللحظة نفسها. واطلب من النموذج شرح ما بناه بلغة بسيطة بعد كل مرحلة؛ فالشرح يحوّل التجربة من نسخ أعمى إلى تعلم حقيقي، ويمنحك مفردات تستطيع بها وصف طلباتك التالية بدقة أكبر. احتفظ أيضًا بملاحظات قصيرة: ما الطلب الذي نجح؟ وأين أخطأ النموذج؟ وكيف وصفت الإصلاح؟ هذه الملاحظات هي خبرتك المتراكمة.",
          "وتعامل مع النموذج بوصفه مساعدًا سريعًا لا مرجعًا معصومًا؛ فقد يخطئ في معلومة، أو يبني شيئًا يبدو صحيحًا وهو ناقص، أو يقترح حلًا أثقل مما تحتاج. مسؤوليتك أن تراجع وتختبر قبل أن تنشر أو تشارك. بهذه العقلية يصبح فايب كودينج مهارة مهنية حقيقية: سرعة في التنفيذ، وانضباط في المراجعة، وفهم ينمو مع كل مشروع.",
        ],
        paragraphsEn: [
          "The golden rule: do not watch a whole lesson and postpone applying it. Apply each step to your project as soon as you hear it, because the difference between someone who builds and someone who forgets is applying it in the moment. After each stage, ask the model to explain what it built in simple language; the explanation turns the experience from blind copying into real learning, and gives you vocabulary to describe your next requests more precisely. Also keep short notes: which request worked? Where did the model go wrong? How did you describe the fix? Those notes are your accumulating experience.",
          "Treat the model as a fast assistant, not an infallible authority; it can get a fact wrong, build something that looks right but is incomplete, or suggest a heavier solution than you need. Your responsibility is to review and test before you publish or share. With that mindset, vibe coding becomes a genuine professional skill: speed in execution, discipline in review, and understanding that grows with every project.",
        ],
        stepsAr: [
          "اختر مشروعًا صغيرًا واحدًا ستكمل به البرنامج كله، واكتب هدفه وجمهوره في سطرين.",
          "في مستوى المبتدئ حوّل فكرتك إلى مواصفة قصيرة ثم اطلب نسخة أولى صغيرة وعدّل شيئًا واحدًا.",
          "في المستوى المتوسط ابنِ الواجهة وانشر المشروع برابط حقيقي واربطه بـGitHub.",
          "في المستويين المتقدم والاحترافي أضف الخادم والمصادقة والاختبار والأمن، ثم النشر التلقائي والمراقبة والمشاريع الختامية.",
          "بعد كل درس دوّن ثلاثة أسطر: ما نجح، وما أخطأ، وما ستجربه تاليًا.",
        ],
        stepsEn: [
          "Pick one small project you will carry through the whole program, and write its goal and audience in two lines.",
          "At beginner level, turn your idea into a short spec, request a small first version, and change one thing.",
          "At intermediate level, build the frontend, publish the project with a real link, and connect it to GitHub.",
          "At advanced and professional levels, add backend, authentication, testing, and security, then auto-deploy, monitoring, and the final projects.",
          "After each lesson, note three lines: what worked, what went wrong, and what you will try next.",
        ],
      },
    ],
    pitfallsAr: [
      "مشاهدة الدروس كلها دون تطبيق، ثم اكتشاف أن الحماس تبخر ولم يُبنَ شيء؛ عالجه بتطبيق تمرين كل درس فورًا على مشروعك.",
      "اختيار مشروع ضخم من أول مرة، كمتجر كامل بأنظمة دفع وحسابات، فيتعثر التعلم؛ ابدأ بصفحة صغيرة مكتملة ثم وسّعها.",
      "توقع أن المحادثة وحدها تغني عن الفهم والمراجعة؛ النموذج يسرّع التنفيذ، لكن الحكم على النتيجة ومسؤولية نشرها عليك أنت.",
    ],
    pitfallsEn: [
      "Watching all the lessons without applying anything, then finding the enthusiasm gone and nothing built; fix it by doing each lesson's exercise immediately on your project.",
      "Choosing a huge first project, like a full store with payments and accounts, so learning stalls; start with a small complete page, then expand it.",
      "Expecting chatting alone to replace understanding and review; the model speeds up execution, but judging the result and taking responsibility for publishing it are yours.",
    ],
    takeawaysAr: [
      "فايب كودينج: تصف الهدف بلغة طبيعية، فيبني النموذج الشيفرة، وأنت توجّه وتراجع وتختبر.",
      "البرنامج 16 درسًا بمستويات: مبتدئ ومتوسط ومتقدم واحترافي، من المواصفة إلى تطبيق منشور ومراقب وPortfolio.",
      "مشروع صغير مكتمل من البداية إلى النهاية يعلّمك أكثر من مشروع ضخم متوقف في منتصفه.",
      "هذا البرنامج انطلاقة سريعة وأساس صحيح، والتعمق بعده يكون في الدورات الكاملة بحسب هدفك.",
    ],
    takeawaysEn: [
      "Vibe coding: you describe the goal in natural language, the model builds the code, and you steer, review, and test.",
      "The program has 16 leveled lessons: beginner, intermediate, advanced, and professional, from specification to a published, monitored app and portfolio.",
      "A small project completed end to end teaches you more than a huge project stalled halfway.",
      "This program is a fast launch and a sound foundation; going deeper afterward happens in the full courses, based on your goal.",
    ],
  },
  "what-is-vibe-coding": {
    explanationAr: [
      "فايب كودينج (Vibe Coding) أسلوب في بناء البرمجيات تصف فيه ما تريد بلغة طبيعية، فيكتب نموذج ذكاء اصطناعي الشيفرة وينظم الملفات ويقترح التعديلات، بينما يتركز دورك على تحديد الهدف ومراجعة النتيجة وطلب تحسينات محددة وتكرار الدورة حتى تصل إلى ما تريد. اشتهر المصطلح في فبراير 2025 حين كتب عنه أندريه كارباثي، الباحث المعروف في الذكاء الاصطناعي وأحد مؤسسي OpenAI وقائد فريق الذكاء الاصطناعي سابقًا في تسلا، واصفًا تجربته في الاستسلام تقريبًا لاقتراحات النموذج في مشاريع صغيرة جانبية، وقبول الشيفرة وتجربتها دون قراءة كل سطر. انتشر التعبير بسرعة لأنه التقط شعورًا حقيقيًا لدى كثير من المطورين والمبتدئين مع قوة النماذج الحديثة في كتابة الشيفرة.",
      "لكن انتبه إلى فارق مهم: ما وصفه كارباثي كان تجربة خفيفة في مشاريع جانبية لا يهم فيها كثيرًا إن تعطل شيء، أما في هذا البرنامج فنتعلم النسخة المسؤولة من الفكرة نفسها. نعم، تصف بلغة عادية وتبني بسرعة ومن هاتفك، لكنك تراجع ما بُني، وتختبره، وتطلب الشرح، وتفهم تدريجيًا كيف يعمل مشروعك. الفهم لا يختفي في فايب كودينج؛ إنه ينتقل من كتابة كل سطر إلى التوجيه والمراجعة واكتشاف الأخطاء واتخاذ قرارات التصميم والمنتج. ومن يمارسه بهذا الانضباط يبني بسرعة ويتعلم في الوقت نفسه، بدل أن يراكم شيفرة لا يفهمها تنهار عند أول تعديل كبير.",
    ],
    explanationEn: [
      "Vibe coding is a way of building software in which you describe what you want in natural language, an AI model writes the code, organizes the files, and suggests changes, while your role centers on defining the goal, reviewing the result, requesting specific improvements, and repeating the cycle until you reach what you want. The term became famous in February 2025 when Andrej Karpathy — the well-known AI researcher, a co-founder of OpenAI, and former head of AI at Tesla — wrote about it, describing his experience of almost giving in to the model's suggestions on small side projects, accepting code and trying it without reading every line. The expression spread quickly because it captured a real feeling among many developers and beginners as modern models grew strong at writing code.",
      "But note an important difference: what Karpathy described was a lighthearted experiment on side projects where it hardly mattered if something broke, whereas in this program we learn the responsible version of the same idea. Yes, you describe in plain language and build quickly from your phone, but you review what was built, test it, ask for explanations, and gradually understand how your project works. Understanding does not disappear in vibe coding; it moves from writing every line to steering, reviewing, spotting errors, and making design and product decisions. Practiced with that discipline, you build fast and learn at the same time, instead of accumulating code you do not understand that collapses at the first major change.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "حوّل هذه الفكرة إلى مواصفة قصيرة: [الفكرة]. اكتب: الهدف، المستخدم، ٣ ميزات فقط للإصدار الأول، وما لن نبنيه الآن. ثم اقترح أول خطوة تنفيذ واحدة صغيرة.",
      textEn:
        "Turn this idea into a short spec: [the idea]. Write: the goal, the user, only 3 features for version one, and what we will NOT build now. Then propose one small first implementation step.",
    },
    sections: [
      {
        headingAr: "كيف يتغير دورك: من كاتب أسطر إلى مدير مشروع؟",
        headingEn: "How your role changes: from line writer to project manager",
        paragraphsAr: [
          "في البرمجة التقليدية تقضي معظم وقتك في ترجمة فكرتك إلى صياغة دقيقة بلغة برمجة، وتصحيح أخطاء صغيرة في الأقواس والأسماء قبل أن ترى النتيجة. أما في فايب كودينج فيتولى النموذج هذه الترجمة، وتصبح أنت مدير المشروع: تحدد ما الذي سيُبنى ولمن، وترتب الأولويات، وتحكم على النتيجة، وتقرر ما التعديل التالي. هذا لا يجعل العمل أسهل بلا حدود، بل ينقل الصعوبة إلى مكان آخر؛ فالوصف الغامض ينتج نتيجة غامضة، ومن لا يعرف ما يريد لن ينقذه نموذج قوي.",
          "لذلك تنمو معك مهارات جديدة: صياغة طلبات واضحة، وتقسيم العمل إلى خطوات صغيرة قابلة للمراجعة، وقراءة المخرجات واختبارها، ووصف المشكلات بدقة بدل قول «لا يعمل». وكلما بنيت أكثر، تكونت لديك مفردات تقنية طبيعية — ما القسم، ما الزر، ما التجاوب مع الشاشات، ما النشر — فتصبح طلباتك أدق ونتائجك أفضل. هكذا تتعلم المفاهيم أثناء البناء لا قبله، وهو ترتيب يحفز كثيرًا من المتعلمين الذين أطفأتهم البدايات النظرية الطويلة.",
        ],
        paragraphsEn: [
          "In traditional programming you spend most of your time translating your idea into precise syntax in a programming language and fixing small errors in brackets and names before you see any result. In vibe coding the model handles that translation, and you become the project manager: you decide what will be built and for whom, order the priorities, judge the result, and choose the next change. This does not make the work limitlessly easy; it moves the difficulty elsewhere, because a vague description produces a vague result, and no strong model can rescue someone who does not know what they want.",
          "So new skills grow with you: phrasing clear requests, splitting work into small reviewable steps, reading and testing outputs, and describing problems precisely instead of saying «it does not work». The more you build, the more natural technical vocabulary you gain — what a section is, a button, responsiveness to screens, deployment — so your requests become sharper and your results better. That is how you learn concepts while building rather than before it, an order that motivates many learners whom long theoretical beginnings had discouraged.",
        ],
        table: {
          headersAr: [
            "وجه المقارنة",
            "البرمجة التقليدية",
            "فايب كودينج المسؤول",
          ],
          headersEn: [
            "Aspect",
            "Traditional programming",
            "Responsible vibe coding",
          ],
          rowsAr: [
            [
              "من يكتب الشيفرة؟",
              "أنت، سطرًا بسطر",
              "النموذج يكتب، وأنت توجّه وتراجع",
            ],
            [
              "سرعة أول نتيجة",
              "بعد تعلم الصياغة والأساسيات",
              "نسخة أولى صغيرة في وقت قصير",
            ],
            [
              "أين يتركز جهدك؟",
              "الصياغة وتصحيح الأخطاء الصغيرة",
              "الوصف الدقيق والمراجعة والاختبار",
            ],
            [
              "الفهم المطلوب",
              "عميق منذ البداية",
              "ينمو أثناء البناء، ولا غنى عنه للمراجعة",
            ],
            [
              "المخاطر",
              "بطء البداية وإحباط المبتدئ",
              "قبول شيفرة لا تفهمها إن أهملت المراجعة",
            ],
          ],
          rowsEn: [
            [
              "Who writes the code?",
              "You, line by line",
              "The model writes; you steer and review",
            ],
            [
              "Speed of first result",
              "After learning syntax and basics",
              "A small first version in a short time",
            ],
            [
              "Where your effort goes",
              "Syntax and fixing small errors",
              "Precise description, review, and testing",
            ],
            [
              "Understanding required",
              "Deep from the start",
              "Grows while building, and is essential for review",
            ],
            [
              "Risks",
              "Slow start and beginner frustration",
              "Accepting code you do not understand if you skip review",
            ],
          ],
        },
      },
      {
        headingAr: "ما الذي تحتاجه للبدء من هاتفك فقط؟",
        headingEn: "What do you need to start from your phone only?",
        paragraphsAr: [
          "الاحتياجات أبسط مما تتوقع: هاتف متصل بالإنترنت، وحساب في أداة ذكاء اصطناعي قادرة على بناء المشاريع وتنظيم ملفاتها مثل Muse، وفكرة مشروع صغير، وقليل من الصبر على دورات التعديل. لا تحتاج إلى تثبيت بيئة تطوير ولا إلى معرفة سابقة بلغة برمجة لتبدأ النسخة الأولى؛ فالمحادثة هي واجهة العمل، والمعاينة تظهر لك لتجربها على شاشة هاتفك نفسها، وهو ما يجعل الحكم على التجاوب مع الشاشات الصغيرة طبيعيًا منذ البداية. ولاحقًا في البرنامج ستحتاج حساب GitHub لحفظ مشروعك ونشره، وسنصل إليه في وقته.",
          "ومع ذلك، كن واقعيًا بشأن حدود الهاتف: الشاشة الصغيرة تجعل قراءة شيفرة طويلة أو مقارنة ملفات كثيرة أبطأ، والمشاريع الكبيرة متعددة الصفحات والأنظمة أسهل إدارة على شاشة أكبر. لكن للبداية وبناء صفحات ومواقع صغيرة ونماذج أولية، الهاتف كافٍ تمامًا، وكثيرون يبدؤون به ثم ينتقلون إلى حاسوب حين يكبر المشروع. المهم ألا تجعل غياب الحاسوب سببًا لتأجيل البدء؛ ابدأ بما لديك، وطوّر أدواتك مع نمو مشروعك.",
        ],
        paragraphsEn: [
          "The requirements are simpler than you expect: a phone connected to the internet, an account with an AI tool that can build projects and organize their files such as Muse, a small project idea, and a little patience for rounds of revision. You do not need to install a development environment or know a programming language beforehand to start the first version; the chat is your workspace, and the preview appears for you to try on your phone screen itself, which makes judging small-screen responsiveness natural from the start. Later in the program you will need a GitHub account to save and publish your project, and we will get there in its time.",
          "Still, be realistic about the phone's limits: a small screen makes reading long code or comparing many files slower, and large multi-page projects with many systems are easier to manage on a bigger screen. But for starting out and building pages, small sites, and prototypes, a phone is entirely enough, and many people start there and move to a computer as the project grows. The point is not to let the absence of a computer delay your start; begin with what you have, and upgrade your tools as your project grows.",
        ],
      },
      {
        headingAr: "كتابة أول طلب ناجح لبناء صفحة",
        headingEn: "Writing your first successful request to build a page",
        paragraphsAr: [
          "الطلب الناجح يشبه موجزًا قصيرًا لمصمم: ما نوع الصفحة؟ وما اسم المشروع؟ ولمن هي؟ وما أقسامها بالترتيب؟ وما طابع التصميم والألوان؟ وما الذي يجب أن يفعله الزائر في النهاية، كمراسلتك أو التسجيل أو تصفح أعمالك؟ قارن بين «اصنع لي موقعًا جميلًا» وطلب يحدد صفحة تعريفية لمصور، بأقسام: عنوان رئيسي، ونبذة، ومعرض أعمال، وأسعار، وزر تواصل، بتصميم داكن أنيق يعمل جيدًا على الهاتف. الثاني يعطي النموذج خريطة واضحة، فتأتي النتيجة أقرب بكثير إلى ما في ذهنك، وتقل جولات التصحيح.",
          "وبعد النسخة الأولى، لا تطلب عشرة تعديلات دفعة واحدة؛ اطلب تعديلًا واحدًا واضحًا في كل مرة، وراجع أثره، ثم انتقل إلى التالي. واطلب الشرح دائمًا: «اشرح لي ببساطة ما الملفات التي أنشأتها وماذا يفعل كل منها». بهذا تتحول كل جولة إلى درس صغير، وتتعلم كيف تصف طلبك التالي بلغة أدق. وإذا جاءت النتيجة بعيدة عما تريد، فغالبًا المشكلة في غموض الوصف لا في الأداة؛ أعد الصياغة بتفاصيل أكثر بدل تكرار الطلب نفسه.",
        ],
        paragraphsEn: [
          "A successful request resembles a short brief for a designer: what kind of page is it? What is the project name? Who is it for? What are its sections, in order? What design character and colors? And what should the visitor do at the end — message you, sign up, or browse your work? Compare «make me a beautiful website» with a request that specifies a profile page for a photographer, with sections for a main headline, a bio, a portfolio, pricing, and a contact button, in an elegant dark design that works well on phones. The second gives the model a clear map, so the result lands much closer to what you had in mind, with fewer correction rounds.",
          "After the first version, do not request ten changes at once; ask for one clear change at a time, review its effect, then move to the next. And always ask for an explanation: «explain simply what files you created and what each one does». That turns every round into a small lesson and teaches you how to describe your next request in sharper language. If the result comes out far from what you want, the problem is usually a vague description rather than the tool; rephrase with more detail instead of repeating the same request.",
        ],
        stepsAr: [
          "افتح تطبيق Muse على هاتفك وسجّل دخولك، وابدأ محادثة جديدة لمشروعك.",
          "اكتب وصفًا محددًا: نوع الصفحة، واسم المشروع، والجمهور، والأقسام بالترتيب، وطابع التصميم.",
          "اطلب نسخة أولى صغيرة فقط، واطلب معها شرحًا بسيطًا للملفات التي ستُنشأ.",
          "عاين النتيجة على هاتفك: اقرأ النصوص، وجرّب الأزرار، ولاحظ ما يعجبك وما لا يعجبك.",
          "اطلب تعديلًا واحدًا محددًا في كل مرة، مثل تغيير الألوان أو إضافة قسم، وراجع أثره قبل التالي.",
        ],
        stepsEn: [
          "Open the Muse app on your phone, sign in, and start a new conversation for your project.",
          "Write a specific description: page type, project name, audience, sections in order, and design character.",
          "Request only a small first version, and ask for a simple explanation of the files that will be created.",
          "Preview the result on your phone: read the text, try the buttons, and note what you like and dislike.",
          "Request one specific change at a time, such as changing colors or adding a section, and review its effect before the next.",
        ],
      },
    ],
    pitfallsAr: [
      "الطلب الغامض مثل «اصنع موقعًا جميلًا»؛ علاجه تحديد نوع الصفحة والجمهور والأقسام والتصميم قبل أن تطلب البناء.",
      "طلب مشروع ضخم كامل دفعة واحدة، فتتشابك الأخطاء ويصعب إصلاحها؛ ابدأ بنسخة أولى صغيرة ثم وسّعها مرحلة بعد مرحلة.",
      "قبول الشيفرة والنتيجة دون مراجعة أو اختبار أو طلب شرح؛ النموذج قد يخطئ، والمسؤولية النهائية عن مشروعك عليك أنت.",
    ],
    pitfallsEn: [
      "A vague request like «make a beautiful website»; the fix is to specify the page type, audience, sections, and design before asking for the build.",
      "Requesting a huge complete project in one go, so errors tangle and become hard to fix; start with a small first version, then expand it stage by stage.",
      "Accepting the code and result without review, testing, or asking for an explanation; the model can be wrong, and final responsibility for your project is yours.",
    ],
    takeawaysAr: [
      "اشتهر مصطلح فايب كودينج في فبراير 2025 مع أندريه كارباثي، ووصف الاستسلام لاقتراحات النموذج في مشاريع صغيرة.",
      "في النسخة المسؤولة تصف وتوجّه وتراجع وتختبر، فالفهم ينتقل إلى التوجيه والمراجعة ولا يختفي.",
      "للبدء من الهاتف تحتاج اتصالًا وحساب أداة بناء بالذكاء الاصطناعي وفكرة صغيرة، لا بيئة تطوير معقدة.",
      "الطلب الدقيق بالأقسام والجمهور والتصميم، ثم تعديل واحد في كل مرة مع طلب الشرح، هو سر النتيجة الجيدة.",
    ],
    takeawaysEn: [
      "The term vibe coding became famous in February 2025 with Andrej Karpathy, describing giving in to the model's suggestions on small projects.",
      "In the responsible version you describe, steer, review, and test; understanding moves to steering and review rather than disappearing.",
      "To start from your phone you need a connection, an AI building-tool account, and a small idea — not a complex development environment.",
      "A precise request with sections, audience, and design, then one change at a time with explanations requested, is the secret to a good result.",
    ],
  },
  "idea-to-published-site": {
    explanationAr: [
      "في الدرس السابق بنيت أول صفحة وراجعتها داخل المحادثة. اليوم نكمل الرحلة الأهم: تحويل تلك النسخة إلى موقع منشور برابط حقيقي يفتحه أي شخص من أي مكان، وكل ذلك من هاتفك. الفرق بين صفحة داخل محادثة وموقع منشور فرق كبير في الشعور والمسؤولية؛ فالرابط العام يعني أن عملك أصبح قابلًا للمشاركة والاختبار الحقيقي وتلقي الملاحظات، وأنه يحتاج مراجعة أدق قبل أن يراه الناس. هذه الخطوة هي التي تحول التجربة إلى مشروع، وتمنحك دافعًا قويًا للاستمرار لأن نتيجتك أصبحت مرئية للعالم.",
      "الطريق يمر بأربع محطات مرتبة: تحويل الفكرة إلى خطة أقسام واضحة قبل أي طلب، ثم البناء بالمحادثة على مراحل صغيرة قابلة للمراجعة، ثم رفع المشروع إلى GitHub ليُحفظ الكود وكل تعديلاته في مكان آمن، ثم النشر المجاني ومشاركة الرابط بعد اختباره بنفسك. كل محطة تحمي التي بعدها؛ فالخطة تمنع التشتت، والمراحل تمنع تراكم الأخطاء، والحفظ في GitHub يحميك من فقدان عملك، والاختبار قبل المشاركة يحمي انطباع الزائر الأول. اتبع الترتيب وستجد أن النشر، الذي يبدو مخيفًا للمبتدئ، خطوات بسيطة متسلسلة.",
    ],
    explanationEn: [
      "In the previous lesson you built your first page and reviewed it inside the chat. Today we complete the most important leg of the journey: turning that version into a published site with a real link anyone can open from anywhere, all from your phone. The difference between a page inside a chat and a published site is large in both feeling and responsibility; a public link means your work can be shared, truly tested, and receive feedback, and it needs closer review before people see it. This step is what turns an experiment into a project, and it gives you strong motivation to continue because your result has become visible to the world.",
      "The road passes through four ordered stations: turning the idea into a clear section plan before any request, then building by chatting in small reviewable stages, then pushing the project to GitHub so the code and all its changes are saved somewhere safe, then publishing for free and sharing the link after testing it yourself. Each station protects the next; the plan prevents scatter, the stages prevent errors from piling up, saving to GitHub protects you from losing your work, and testing before sharing protects the visitor's first impression. Follow the order and you will find that publishing, which looks intimidating to a beginner, is a sequence of simple steps.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "ابنِ صفحة هبوط عربية RTL لخدمة [الخدمة]: عنوان رئيسي، ٣ فوائد، زر واتساب، وقسم أسئلة شائعة. اجعلها ملفًا واحدًا جاهزًا للنشر، واشرح لي أين أغيّر النصوص والروابط.",
      textEn:
        "Build an Arabic RTL landing page for [the service]: a headline, 3 benefits, a WhatsApp button, and an FAQ section. Make it one publish-ready file, and show me where to change the texts and links.",
    },
    sections: [
      {
        headingAr: "حوّل الفكرة إلى خطة أقسام قبل أي طلب",
        headingEn: "Turn the idea into a section plan before any request",
        paragraphsAr: [
          "قبل أن تكتب أول طلب في هذا الدرس، امنح نفسك خمس دقائق تخطيط على ورقة أو في ملاحظات هاتفك، وأجب عن أربعة أسئلة: ما هدف الموقع؟ أي ما الفعل الواحد الذي تريد من الزائر أن يفعله. ومن جمهوره؟ فصفحة لعملاء محتملين تختلف لغتها وأقسامها عن صفحة لأصدقائك. وما أقسامه بالترتيب من الأعلى إلى الأسفل؟ كعنوان رئيسي، ثم نبذة، ثم خدمات أو أعمال، ثم آراء أو أسعار، ثم وسيلة تواصل. وما النصوص والصور الجاهزة لديك؟ جهّزها مسبقًا بدل أن يخترع النموذج نصوصًا تجريبية تنساها في الموقع المنشور.",
          "اختر أيضًا اسمًا قصيرًا واضحًا للمشروع، لأنه سيظهر في رابط الموقع لاحقًا ويؤثر في سهولة مشاركته وتذكره. هذه الخطة ليست إجراءً شكليًا؛ إنها خريطة الطلبات التي سترسلها إلى النموذج مرحلة بعد مرحلة، وبدونها ستتشتت النتيجة بين تعديلات لا تنتهي لأنك أنت نفسك لم تحسم ما تريد. وحين تكون الخطة واضحة، يصبح حكمك على كل مرحلة سهلًا: هل تحقق هذا القسم كما خططت له أم لا؟",
        ],
        paragraphsEn: [
          "Before writing your first request in this lesson, give yourself five minutes of planning on paper or in your phone notes, and answer four questions: what is the site's goal — the one action you want the visitor to take? Who is its audience? A page for potential clients differs in language and sections from a page for your friends. What are its sections in order from top to bottom — a main headline, then a bio, then services or work, then testimonials or pricing, then a way to contact you? And what text and images do you already have? Prepare them in advance instead of letting the model invent placeholder text you might forget in the published site.",
          "Also pick a short, clear name for the project, because it will appear in the site's link later and affects how easily it is shared and remembered. This plan is not a formality; it is the map of requests you will send the model stage by stage, and without it the result scatters into endless revisions because you yourself have not settled what you want. When the plan is clear, judging each stage becomes easy: did this section come out as planned or not?",
        ],
      },
      {
        headingAr: "ابنِ بالمحادثة على مراحل، لا دفعة واحدة",
        headingEn: "Build by chatting in stages, not in one shot",
        paragraphsAr: [
          "التدرج الصحيح يشبه بناء بيت: الهيكل أولًا، ثم المحتوى، ثم التصميم، ثم التجاوب والأداء، ثم مراجعة أخيرة. اطلب أولًا هيكل الصفحة بأقسامها مرتبة كما في خطتك، وراجعه. ثم املأ كل قسم بنصوصك الحقيقية. ثم حسّن التصميم: الألوان والخطوط والمسافات. ثم اطلب التأكد من ظهور الموقع جيدًا على شاشات الهواتف الصغيرة وعلى الشاشات الكبيرة معًا، لأن زوارك سيأتون من أجهزة مختلفة. كل طلب خطوة واحدة قابلة للمراجعة، فإذا أخطأ النموذج عرفت أين الخطأ بالضبط وأصلحته فورًا بدل البحث في مشروع كامل تغير دفعة واحدة.",
          "وراجع على هاتفك بعد كل مرحلة كما يراها الزائر فعلًا: مرّر الصفحة كاملة، واضغط كل زر ورابط، واقرأ كل نص بصوت داخلي كأنك غريب. لاحظ ما يلفت نظرك أولًا، وهل هدف الموقع واضح خلال ثوانٍ، وهل وسيلة التواصل سهلة الوصول. دوّن ملاحظاتك وحوّلها إلى طلبات محددة واحدًا تلو الآخر. هذه المراجعة المتكررة الصغيرة أرخص بكثير من إصلاحات كبيرة بعد النشر، وهي عادة المحترفين حتى مع أقوى الأدوات.",
        ],
        paragraphsEn: [
          "The right progression resembles building a house: structure first, then content, then design, then responsiveness and performance, then a final review. First request the page structure with its sections ordered as in your plan, and review it. Then fill each section with your real text. Then improve the design: colors, fonts, and spacing. Then ask to make sure the site looks good on small phone screens and large screens alike, because your visitors will come from different devices. Each request is one reviewable step, so if the model makes a mistake you know exactly where it is and fix it immediately, instead of searching through a whole project that changed at once.",
          "Review on your phone after each stage as a visitor actually sees it: scroll the whole page, tap every button and link, and read every text inwardly as if you were a stranger. Notice what catches your eye first, whether the site's goal is clear within seconds, and whether the contact method is easy to reach. Write down your notes and turn them into specific requests one after another. This repeated small review is far cheaper than big fixes after publishing, and it is the habit of professionals even with the strongest tools.",
        ],
        stepsAr: [
          "اكتب خطة الأقسام بالترتيب، وجهّز نصوصك وصورك واسمًا قصيرًا للمشروع.",
          "اطلب هيكل الصفحة أولًا بالأقسام المخططة، وراجعه على هاتفك قبل أي تصميم.",
          "املأ المحتوى الحقيقي قسمًا قسمًا، ثم حسّن التصميم والألوان والخطوط.",
          "اطلب التأكد من التجاوب مع شاشات الهواتف والشاشات الكبيرة، وجرّب كل زر ورابط بنفسك.",
          "راجع الصفحة كاملة كزائر غريب، وحوّل ملاحظاتك إلى تعديلات محددة واحدًا تلو الآخر.",
        ],
        stepsEn: [
          "Write the section plan in order, and prepare your text, images, and a short project name.",
          "Request the page structure first with the planned sections, and review it on your phone before any design.",
          "Fill in the real content section by section, then improve the design, colors, and fonts.",
          "Ask to verify responsiveness on phone and large screens, and try every button and link yourself.",
          "Review the whole page as a stranger visitor, and turn your notes into specific changes one after another.",
        ],
      },
      {
        headingAr: "ارفع إلى GitHub وانشر مجانًا وشارك الرابط",
        headingEn: "Push to GitHub, publish for free, and share the link",
        paragraphsAr: [
          "حين تستقر النسخة، ارفع المشروع إلى GitHub، وهو منصة لحفظ الشيفرة وتتبع تعديلاتها عبر نظام Git؛ فكل تعديل يُحفظ بنسخة تستطيع الرجوع إليها إن أفسد تعديل لاحق شيئًا كان يعمل. هذه الحماية وحدها تستحق الخطوة، فهي تنقلك من نسخة وحيدة داخل محادثة قد تضيع إلى مشروع محفوظ بسجل كامل. ومن GitHub نفسه تستطيع نشر المواقع الثابتة مجانًا عبر خدمة GitHub Pages، فتتحول ملفات مشروعك إلى موقع عام برابط حقيقي دون خادم تشتريه أو تديره، وهو خيار مناسب جدًا لصفحات التعريف والهبوط والمواقع الصغيرة.",
          "بعد النشر، افتح الرابط بنفسك قبل مشاركته مع أي أحد: جرّبه كأنك زائر لا يعرف شيئًا، واضغط الأزرار والروابط، وتأكد أن النصوص حقيقية لا تجريبية، وأن الصور تظهر، وأن الصفحة سريعة ومقروءة على هاتفك. ثم شارك الرابط مع صديق واطلب رأيه الصريح: ما أول ما فهمته؟ وأين توقفت أو ارتبكت؟ ملاحظات أول زائر حقيقي أثمن من تخمينات كثيرة. وتذكّر أن النشر ليس نهاية المشروع بل بدايته؛ ففي الدروس التالية تضيف Git والخادم والمصادقة والاختبار، ثم تجعل كل تعديل لاحق ينشر نفسه تلقائيًا مع مراقبة.",
        ],
        paragraphsEn: [
          "When the version settles, push the project to GitHub, a platform for storing code and tracking its changes through the Git system; every change is saved as a version you can return to if a later change breaks something that worked. That protection alone is worth the step, moving you from a single copy inside a chat that could be lost to a saved project with a complete history. From GitHub itself you can publish static sites for free through GitHub Pages, turning your project files into a public site with a real link, with no server to buy or manage — a very suitable option for profile pages, landing pages, and small sites.",
          "After publishing, open the link yourself before sharing it with anyone: try it as a visitor who knows nothing, tap the buttons and links, confirm the text is real rather than placeholder, the images appear, and the page is fast and readable on your phone. Then share the link with a friend and ask for an honest opinion: what did you understand first? Where did you stop or get confused? A first real visitor's feedback is worth more than many guesses. And remember that publishing is not the end of the project but its beginning; in later lessons you add Git, backend, authentication, and testing, then make every later change deploy itself automatically with monitoring.",
        ],
      },
    ],
    pitfallsAr: [
      "النشر دون اختبار الرابط والأزرار والصور بنفسك أولًا؛ الانطباع الأول لا يتكرر، ودقائق مراجعة تحمي سمعتك ومشروعك.",
      "ترك نصوص أو صور تجريبية من النسخة الأولى في الموقع المنشور؛ راجع كل قسم وتأكد أن المحتوى حقيقي وكامل قبل المشاركة.",
      "الاعتماد على نسخة وحيدة داخل المحادثة دون حفظ المشروع في GitHub؛ أي ضياع أو تعديل خاطئ قد يكلفك عملك كله.",
    ],
    pitfallsEn: [
      "Publishing without testing the link, buttons, and images yourself first; first impressions do not repeat, and a few minutes of review protect your reputation and your project.",
      "Leaving placeholder text or images from the first version in the published site; review every section and make sure the content is real and complete before sharing.",
      "Relying on a single copy inside the chat without saving the project to GitHub; any loss or bad change could cost you all your work.",
    ],
    takeawaysAr: [
      "خمس دقائق تخطيط للهدف والجمهور والأقسام والنصوص توفر عليك تعديلات متشتتة لا تنتهي.",
      "ابنِ على مراحل: هيكل، ثم محتوى، ثم تصميم، ثم تجاوب، ثم مراجعة أخيرة كزائر غريب.",
      "GitHub يحفظ شيفرتك وسجل تعديلاتك، وGitHub Pages ينشر موقعك الثابت مجانًا برابط حقيقي.",
      "اختبر الرابط بنفسك قبل مشاركته، ثم اطلب رأي أول زائر حقيقي وحوّله إلى تحسينات محددة.",
    ],
    takeawaysEn: [
      "Five minutes planning the goal, audience, sections, and text saves you from scattered, endless revisions.",
      "Build in stages: structure, then content, then design, then responsiveness, then a final review as a stranger visitor.",
      "GitHub saves your code and change history, and GitHub Pages publishes your static site for free with a real link.",
      "Test the link yourself before sharing it, then ask your first real visitor's opinion and turn it into specific improvements.",
    ],
  },
  "automation-github": {
    explanationAr: [
      "أقوى ما في فايب كودينج ليس سرعة البناء فقط، بل ما يأتي بعدها: الأتمتة. أن ينشر موقعك نفسه تلقائيًا عند كل تعديل معتمد، وأن تُنفذ مهام مجدولة وحدها في وقتها، وأن يصلك تنبيه عند وقوع خطأ بدل أن تكتشفه متأخرًا من زائر. الأتمتة في جوهرها قاعدة بسيطة: إذا حدث هذا، فافعل ذاك. تعدّل الشيفرة فيُنشر الموقع، ويحين الموعد فتُنفذ المهمة، ويقع عطل فيصلك إشعار. أنت تصمم القاعدة مرة واحدة بعناية، والنظام ينفذها بعد ذلك مرات كثيرة بدقة لا تنسى ولا تتعب، فتتحول طاقتك من خطوات يدوية متكررة إلى تطوير مشروعك نفسه.",
      "في هذا الدرس تربط مشروعك بـGitHub ربطًا آمنًا، وتفعّل النشر التلقائي بحيث يتحدث موقعك مع كل تعديل تعتمده دون أن ترفع ملفات يدويًا أو تعيد خطوات النشر، ثم تنشئ مهمة مجدولة واحدة بسيطة تراقبها قبل أن توسع الأتمتة. وكل ذلك من هاتفك. لكن الأتمتة قوة تحتاج انضباطًا: صلاحيات محدودة لا واسعة، وتنبيهات ومراجعة لا تشغيل أعمى، وتدرج يبدأ بما يستهلك وقتك فعلًا. من يلتزم بهذه القواعد يحصل على مساعد يعمل في الخلفية، ومن يهملها قد يؤتمت خطأً يتكرر بصمت. لذلك نتعلم الأتمتة هنا بوصفها مسؤولية لا مجرد راحة.",
    ],
    explanationEn: [
      "The most powerful part of vibe coding is not only the speed of building, but what comes after it: automation. Your site deploys itself automatically on every approved change, scheduled tasks run on their own at their set time, and an alert reaches you when an error occurs instead of you discovering it late from a visitor. Automation at its core is a simple rule: if this happens, do that. You change the code and the site deploys; the time arrives and the task runs; a failure occurs and a notification reaches you. You design the rule once, carefully, and the system then executes it many times with a precision that never forgets or tires, shifting your energy from repeated manual steps to developing the project itself.",
      "In this lesson you connect your project to GitHub securely, enable automatic deployment so your site updates with every change you approve without manually uploading files or repeating publishing steps, then create one simple scheduled task and monitor it before expanding automation. All of that from your phone. But automation is a power that needs discipline: limited rather than broad permissions, alerts and review rather than blind operation, and gradual steps starting with what truly consumes your time. Whoever follows these rules gains an assistant working in the background; whoever neglects them may automate a mistake that repeats in silence. That is why we learn automation here as a responsibility, not merely a convenience.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "راجع تغييراتي الأخيرة كأنك مراجع كود صارم: لخّص ما تغيّر، اذكر أي خطر أمني أو كسر محتمل، واقترح رسالة commit واضحة. لا تدمج شيئًا قبل موافقتي الصريحة.",
      textEn:
        "Review my latest changes like a strict code reviewer: summarize what changed, name any security risk or likely breakage, and suggest a clear commit message. Do not merge anything before my explicit approval.",
    },
    sections: [
      {
        headingAr: "ما الأتمتة؟ حدث يطلق سلسلة إجراءات",
        headingEn: "What is automation? An event triggers a chain of actions",
        paragraphsAr: [
          "كل أتمتة تتكون من ثلاثة عناصر: مُشغِّل يبدأها، وإجراء أو سلسلة إجراءات تنفذها، ونتيجة أو تنبيه يخبرك بما حدث. المُشغِّل قد يكون حدثًا كاعتماد تعديل جديد على الشيفرة، أو وقتًا ككل يوم اثنين في التاسعة صباحًا، أو حالة كتعطل رابط موقعك. والإجراء قد يكون نشر النسخة الجديدة، أو إعداد تقرير، أو إرسال تنبيه إليك. حين تفهم هذا النموذج الثلاثي تستطيع تصميم أتمتة لأي عمل متكرر في مشروعك، بدل حفظ خطوات أداة بعينها تنساها عند تغير الواجهات.",
          "والأمثلة الواقعية كثيرة: نشر تلقائي عند كل تعديل، ونسخ احتياطي دوري لملفات مهمة، وجدولة منشورات أو رسائل، وتنبيه أعطال يخبرك أن موقعك توقف، وتقارير دورية تلخص ما حدث. القاعدة العملية أن تبدأ بما يستهلك وقتك فعلًا ويتكرر بنمط ثابت، لأن الأتمتة الناجحة تحل ألمًا حقيقيًا لا تصنع تعقيدًا جديدًا. أما المهمة النادرة أو التي تتطلب حكمًا بشريًا مختلفًا في كل مرة، فغالبًا لا تستحق الأتمتة، وإبقاؤها يدوية قرار حكيم لا كسل.",
        ],
        paragraphsEn: [
          "Every automation consists of three elements: a trigger that starts it, an action or chain of actions it performs, and a result or alert that tells you what happened. The trigger may be an event such as approving a new code change, a time such as every Monday at nine in the morning, or a condition such as your site link going down. The action may be deploying the new version, preparing a report, or sending you an alert. Once you understand this three-part model, you can design automation for any repeated work in your project, instead of memorizing the steps of one particular tool that you forget when interfaces change.",
          "Real examples are many: automatic deployment on every change, periodic backups of important files, scheduled posts or messages, downtime alerts telling you your site stopped, and periodic reports summarizing what happened. The practical rule is to start with what truly consumes your time and repeats in a fixed pattern, because successful automation solves a real pain rather than creating new complexity. A rare task, or one requiring different human judgment each time, usually does not deserve automation, and keeping it manual is a wise decision, not laziness.",
        ],
        table: {
          headersAr: ["المُشغِّل", "الإجراء التلقائي", "ما يصلك أو يتحقق"],
          headersEn: ["Trigger", "Automatic action", "What you get"],
          rowsAr: [
            [
              "اعتماد تعديل على الشيفرة في GitHub",
              "نشر النسخة الجديدة من الموقع",
              "رابط محدّث دون خطوات يدوية",
            ],
            [
              "حلّول موعد مجدول أسبوعي",
              "تنفيذ مهمة كتقرير أو منشور",
              "نتيجة جاهزة في وقتها دون تذكّر",
            ],
            [
              "تعطل الموقع أو فشل النشر",
              "فحص الحالة وإرسال تنبيه",
              "إشعار مبكر قبل أن يلاحظ الزوار",
            ],
            [
              "مرور فترة محددة",
              "نسخ احتياطي للملفات المهمة",
              "نسخة آمنة تستطيع الرجوع إليها",
            ],
          ],
          rowsEn: [
            [
              "A code change is approved on GitHub",
              "Deploy the new version of the site",
              "An updated link with no manual steps",
            ],
            [
              "A weekly scheduled time arrives",
              "Run a task such as a report or post",
              "A result ready on time without remembering",
            ],
            [
              "The site goes down or deployment fails",
              "Check status and send an alert",
              "An early notification before visitors notice",
            ],
            [
              "A set period passes",
              "Back up important files",
              "A safe copy you can return to",
            ],
          ],
        },
      },
      {
        headingAr: "اربط Muse بـGitHub بصلاحيات آمنة",
        headingEn: "Connect Muse to GitHub with safe permissions",
        paragraphsAr: [
          "الربط بين أداة البناء وحسابك في GitHub هو ما يسمح لها بحفظ مشروعك وتعديلاته في مستودعك مباشرة، بدل أن تنقل الملفات يدويًا. أنشئ حساب GitHub إن لم يكن لديك، ثم اربطه من إعدادات أداتك عبر آلية التفويض الرسمية التي تعرض عليك ما الصلاحيات المطلوبة قبل الموافقة. اقرأ شاشة الصلاحيات بهدوء ولا توافق على عجل؛ فأنت تمنح أداة حق الوصول إلى مشاريعك، ومن حقك أن تعرف حدود هذا الوصول. القاعدة الأمنية العامة: امنح أقل صلاحية تكفي للمهمة، واقتصر على المستودعات اللازمة إن أتاح الربط ذلك، وراجع الصلاحيات الممنوحة بين حين وآخر وألغِ ما لم تعد تحتاجه.",
          "ولا تشارك كلمة مرور حسابك أو رموز الوصول السرية مع أي شخص أو تلصقها في محادثات عامة؛ فالربط الرسمي مصمم أصلًا ليغنيك عن ذلك. وفعّل التحقق بخطوتين على حساب GitHub لحمايته، لأن حسابًا يملك شيفرة مشاريعك ونشرها يستحق حماية إضافية. بهذه الاحتياطات البسيطة يصبح الربط مريحًا وآمنًا في آن واحد، وتستطيع من هاتفك متابعة مستودعك وتعديلاته وسجل نشره أينما كنت.",
        ],
        paragraphsEn: [
          "Connecting your building tool to your GitHub account is what lets it save your project and its changes directly in your repository, instead of you moving files manually. Create a GitHub account if you do not have one, then connect it from your tool's settings through the official authorization flow, which shows you the requested permissions before you approve. Read the permissions screen calmly and do not approve in a hurry; you are granting a tool access to your projects, and you have the right to know the limits of that access. The general security rule: grant the least permission sufficient for the task, limit it to the necessary repositories if the connection allows, and review granted permissions from time to time, revoking what you no longer need.",
          "Never share your account password or secret access tokens with anyone or paste them into public chats; the official connection is designed precisely to spare you that. Enable two-factor authentication on your GitHub account to protect it, because an account holding your projects' code and deployment deserves extra protection. With these simple precautions the connection becomes both convenient and safe, and from your phone you can follow your repository, its changes, and its deployment history wherever you are.",
        ],
      },
      {
        headingAr: "فعّل النشر التلقائي وجدول مهمة واحدة",
        headingEn: "Enable auto-deploy and schedule one task",
        paragraphsAr: [
          "النشر التلقائي يعني أن اعتماد تعديل جديد على فرع النشر في GitHub يطلق وحده عملية تحديث موقعك، فلا ترفع ملفات ولا تعيد إعدادات في كل مرة. بعد تفعيله، جرّب تعديلًا صغيرًا آمنًا، كتغيير كلمة في عنوان، واعتمده، ثم راقب حتى يظهر التحديث على رابط موقعك؛ هذه التجربة الصغيرة تؤكد أن السلسلة كاملة تعمل من التعديل إلى النشر. وإن فشل النشر، اقرأ رسالة الخطأ وانسخها إلى محادثتك مع النموذج واطلب تفسيرها وإصلاحها، فمعظم الأخطاء الأولى بسيطة وتتحول إلى دروس مفيدة. واحتفظ دائمًا بقدرتك على الرجوع إلى نسخة سابقة من سجل GitHub إن نشر تعديل ما نتيجة غير مرغوبة.",
          "ثم أضف مهمة مجدولة واحدة بسيطة، كتقرير أسبوعي يلخص تعديلات مشروعك أو تذكير بمراجعة موقعك، وراقب تنفيذها مرة أو مرتين قبل أن تضيف غيرها. راقب أيضًا التنبيهات: تأكد أن فشل أي مهمة يصلك خبره، لأن أتمتة صامتة عند الفشل أخطر من عمل يدوي تراه بعينك. وبهذا تكون قد أكملت الدورة كاملة: بنيت بالمحادثة من هاتفك، ونشرت برابط حقيقي، وربطت مشروعك بـGitHub، وجعلت النشر والمهام المتكررة تعمل وحدها، بينما يبقى حكمك ومراجعتك هما القيادة.",
        ],
        paragraphsEn: [
          "Automatic deployment means that approving a new change on the deployment branch in GitHub triggers your site's update by itself, so you neither upload files nor redo settings each time. After enabling it, try a small safe change, such as altering a word in a headline, approve it, and watch until the update appears on your site link; this small test confirms the whole chain works from change to deployment. If deployment fails, read the error message, copy it into your chat with the model, and ask for an explanation and a fix; most early errors are simple and turn into useful lessons. And always keep your ability to return to a previous version from GitHub's history if some change deploys an unwanted result.",
          "Then add one simple scheduled task, such as a weekly report summarizing your project's changes or a reminder to review your site, and watch it run once or twice before adding another. Watch the alerts too: make sure the failure of any task reaches you, because automation that stays silent on failure is more dangerous than manual work you see with your own eyes. With that you have completed the full cycle: you built by chatting from your phone, published with a real link, connected your project to GitHub, and made deployment and repeated tasks run on their own, while your judgment and review remain in command.",
        ],
        stepsAr: [
          "أنشئ حساب GitHub وفعّل التحقق بخطوتين، ثم اربطه بأداة البناء عبر التفويض الرسمي.",
          "راجع شاشة الصلاحيات قبل الموافقة، وامنح أقل صلاحية تكفي وعلى المستودعات اللازمة فقط.",
          "فعّل النشر التلقائي من فرع النشر، ثم جرّب تعديلًا صغيرًا آمنًا وراقب ظهوره على رابط موقعك.",
          "إن فشل النشر، انسخ رسالة الخطأ إلى النموذج واطلب تفسيرها وإصلاحها، واحتفظ بخيار الرجوع لنسخة سابقة.",
          "جدول مهمة متكررة واحدة بسيطة، وتأكد أن تنبيه الفشل يصلك، وراقبها قبل توسيع الأتمتة.",
        ],
        stepsEn: [
          "Create a GitHub account, enable two-factor authentication, then connect it to your building tool through official authorization.",
          "Review the permissions screen before approving, and grant the least sufficient permission on only the needed repositories.",
          "Enable automatic deployment from the deployment branch, then try a small safe change and watch it appear on your site link.",
          "If deployment fails, copy the error message to the model and ask for an explanation and fix, keeping the option to roll back.",
          "Schedule one simple recurring task, confirm that failure alerts reach you, and monitor it before expanding automation.",
        ],
      },
      {
        headingAr: "المراقبة بعد النشر: سجلات وتنبيهات وقياس",
        headingEn: "Monitoring after deployment: logs, alerts, and measurement",
        paragraphsAr: [
          "النشر بداية مسؤولية لا نهايتها: راقب توفر موقعك وأخطاء الخادم وزمن الاستجابة، وفعّل تنبيهًا يصلك عند تعطل أو فشل نشر أو ارتفاع أخطاء، قبل أن يخبرك مستخدم. راجع السجلات (Logs) بانتظام بحثًا عن أخطاء متكررة ومحاولات دخول مريبة، مع التأكد أنها لا تحتوي كلمات مرور أو رموزًا أبدًا. وقيّس ما يهم منتجك: زيارات وتحويلات وأخطاء، لا أرقامًا للاستعراض.",
          "وضع خطة رجوع واستجابة قصيرة مكتوبة: كيف ترجع لنسخة سليمة؟ وكيف توقف ميزة مكسورة؟ ومن تخبر وكيف؟ جرّب الرجوع مرة على بيئة اختبار قبل أن تحتاجه في حادثة حقيقية. بهذا تكتمل دورة الإنتاج: بناء ونشر ومراقبة واستجابة، وهي ما يفرق تطبيقًا إنتاجيًا عن نموذج أولي منشور ومتروك.",
        ],
        paragraphsEn: [
          "Deployment is the start of responsibility, not its end: monitor your site's availability, server errors, and response time, and enable an alert that reaches you on downtime, deployment failure, or rising errors, before a user tells you. Review logs regularly for repeated errors and suspicious login attempts, ensuring they never contain passwords or tokens. Measure what matters to your product: visits, conversions, and errors, not vanity numbers.",
          "Keep a short written rollback and response plan: how do you return to a healthy version, disable a broken feature, and whom do you inform and how? Test rollback once on a test environment before needing it in a real incident. That completes the production cycle — build, deploy, monitor, respond — which is what separates a production app from a published-and-abandoned prototype.",
        ],
      },
    ],
    pitfallsAr: [
      "منح صلاحيات واسعة بلا حدود لأي أداة تربطها بحسابك؛ امنح أقل صلاحية تكفي، وراجعها دوريًا، وألغِ ما لم تعد تحتاجه.",
      "تشغيل الأتمتة دون تنبيهات ومراجعة، فتفشل المهام بصمت وتكتشف المشكلة متأخرًا؛ تأكد أن كل فشل يصلك خبره.",
      "محاولة أتمتة كل شيء دفعة واحدة قبل استقرار المشروع؛ ابدأ بالنشر التلقائي ومهمة واحدة، وراقبهما، ثم توسع تدريجيًا.",
    ],
    pitfallsEn: [
      "Granting broad, unlimited permissions to any tool you connect to your account; grant the least sufficient permission, review it periodically, and revoke what you no longer need.",
      "Running automation without alerts and review, so tasks fail in silence and you discover the problem late; make sure every failure reaches you.",
      "Trying to automate everything at once before the project stabilizes; start with auto-deploy and one task, monitor them, then expand gradually.",
    ],
    takeawaysAr: [
      "الأتمتة قاعدة: مُشغِّل كحدث أو وقت، ثم إجراء تلقائي، ثم نتيجة أو تنبيه يصلك.",
      "اربط GitHub بالتفويض الرسمي وبأقل صلاحية تكفي، مع تحقق بخطوتين ودون مشاركة أسرارك أبدًا.",
      "النشر التلقائي يجعل كل تعديل معتمد يحدّث موقعك وحده، مع بقاء الرجوع لنسخة سابقة ممكنًا.",
      "ابدأ بمهمة مجدولة واحدة تراقبها وتنبيهات فشل تعمل، ثم وسّع الأتمتة تدريجيًا بثقة.",
    ],
    takeawaysEn: [
      "Automation is a rule: a trigger such as an event or a time, then an automatic action, then a result or alert that reaches you.",
      "Connect GitHub through official authorization with the least sufficient permission, two-factor authentication, and never sharing your secrets.",
      "Automatic deployment makes every approved change update your site by itself, while rolling back to a previous version stays possible.",
      "Start with one scheduled task you monitor and working failure alerts, then expand automation gradually with confidence.",
    ],
  },
};
