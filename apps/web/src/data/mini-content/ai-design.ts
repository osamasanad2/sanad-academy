import type { MiniLessonBody } from "./types";

// Written lesson bodies for the intensive AI Design program: full bilingual
// explanations expanded beyond the produced lesson videos.

export const aiDesignBodies: Record<string, MiniLessonBody> = {
  intro: {
    explanationAr: [
      "أهلًا بك في برنامج «التصميم بالذكاء الاصطناعي» المكثف من أكاديمية سند. هذا برنامج قصير ومركّز من أربعة دروس عملية، صُمم ليأخذك من الصفر إلى تصميم شعارات ومنشورات تواصل اجتماعي وصور مصغّرة (Thumbnails) ومقاطع فيديو ممنتجة بذكاء، وكل ذلك بأدوات مجانية ومن هاتفك المحمول وحده. لم يعد التصميم الجميل حكرًا على من يملك حاسوبًا قويًا أو اشتراكًا غاليًا في برامج احترافية؛ فقد غيّرت أدوات الذكاء الاصطناعي المعادلة: صارت الآلة تنفّذ المهام الشاقة كإزالة الخلفية وقصّ الصمت وتوليد الصور والترجمة النصية التلقائية، وبقي عليك أنت الجزء الأهم وهو الذوق واتخاذ القرار.",
      "طريقة عملنا في هذا البرنامج عملية بالكامل: كل درس قصير ومركّز وينتهي بتمرين تطبّقه فورًا، فتخرج بنتيجة ملموسة لا بمعلومات تُنسى. ستتعرّف أولًا على عدّتك المجانية وكيف تختار الأداة الصحيحة لكل مهمة، ثم تتعلّم حيل الشعارات ومنشورات السوشيال بهوية بصرية متماسكة، ثم قواعد الصور المصغّرة التي تجذب النقر بصدق دون خداع، وأخيرًا المونتاج الذكي بهوك قوي وقصّ صمت وترجمة واضحة. تذكّر القاعدة التي تحكم البرنامج كله: ذوقك يقود والأدوات تنفّذ، فالذكاء الاصطناعي يسرّع يدك ولا يغني عن عينك.",
    ],
    explanationEn: [
      "Welcome to the intensive AI Design program from Sanad Academy. This is a short, focused program of four practical lessons designed to take you from zero to designing logos, social-media posts, thumbnails, and smartly edited videos, all with free tools and from your phone alone. Beautiful design is no longer reserved for people with a powerful computer or an expensive professional-software subscription; AI tools have changed the equation: the machine now does the heavy work such as background removal, silence cutting, image generation, and automatic captions, while the most important part remains yours — taste and decision-making.",
      "Our approach in this program is entirely hands-on: every lesson is short and focused and ends with an exercise you apply immediately, so you leave with a tangible result rather than forgettable information. You will first meet your free toolkit and learn how to choose the right tool for each task, then learn logo and social-post tricks with a coherent visual identity, then the rules of thumbnails that attract clicks honestly without clickbait, and finally smart editing with a strong hook, silence cutting, and clear captions. Remember the rule that governs the whole program: your taste leads and the tools execute — AI speeds up your hand, it does not replace your eye.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "أريد هوية بصرية بسيطة لمشروعي [المشروع]: اقترح لونين وخطين وأسلوب صور، مع برومبت جاهز لتوليد شعار أولي، واشرح لماذا يناسب جمهوري [الجمهور].",
      textEn: "I want a simple visual identity for my project [the project]: suggest two colors, two fonts, and an image style, with a ready prompt to generate a first logo, and explain why it fits my audience [the audience].",
    },
    sections: [
      {
        headingAr: "لماذا تغيّر التصميم بالذكاء الاصطناعي؟",
        headingEn: "Why has AI changed design?",
        paragraphsAr: [
          "في الماضي كان إخراج منشور واحد محترف يتطلب تعلّم برنامج معقد لأسابيع، وقصّ صورة عن خلفيتها بدقة كان مهارة تستغرق وقتًا، وترجمة فيديو نصيًا كانت عملًا يدويًا مملًا. اليوم تنجز أدوات الذكاء الاصطناعي هذه المهام في ثوانٍ: تولّد صورة من وصف نصي، وتزيل الخلفية بضغطة، وتقصّ لحظات الصمت من الفيديو تلقائيًا، وتكتب الترجمة وتزامنها مع الكلام. هذا لا يعني أن التصميم صار بلا مهارة، بل يعني أن المهارة انتقلت من التنفيذ اليدوي البطيء إلى حسن الاختيار: أن تعرف ماذا تريد، وتصفه بدقة، وتميّز النتيجة الجيدة من الرديئة، وتحرّرها حتى تليق بجمهورك.",
          "الفرصة الحقيقية للمبتدئ أن حاجز الدخول انخفض إلى الصفر تقريبًا: هاتفك الحالي يكفي، والخطط المجانية في أدوات مثل Canva وCapCut ومولّدات الصور تكفي للتعلم وبناء أول أعمالك. لكن انتبه منذ البداية إلى حدّين مهمين سيرافقانك طوال البرنامج: حدود الخطط المجانية تتغير مع الوقت من حيث عدد الاستخدامات والدقة والعلامات المائية، وحقوق الاستخدام التجاري ليست مضمونة في كل خطة مجانية. لذلك سنتعلّم أن نتحقق دائمًا من شروط كل أداة قبل الاعتماد عليها في عمل لعميل أو منتج يُباع.",
        ],
        paragraphsEn: [
          "In the past, producing one professional post required weeks of learning complex software, cutting a subject out of its background precisely was a time-consuming skill, and captioning a video was tedious manual work. Today AI tools do these tasks in seconds: they generate an image from a text description, remove a background in one tap, cut the silent moments out of a video automatically, and write captions synced to the speech. This does not mean design needs no skill; it means the skill has moved from slow manual execution to good judgment: knowing what you want, describing it precisely, telling a good result from a poor one, and refining it until it deserves your audience.",
          "The real opportunity for a beginner is that the entry barrier has dropped almost to zero: your current phone is enough, and the free plans of tools such as Canva, CapCut, and image generators are enough to learn and build your first pieces. But note two limits from the start that will accompany you throughout the program: free-plan limits change over time in usage counts, resolution, and watermarks, and commercial-use rights are not guaranteed on every free plan. So we will learn to always check each tool's terms before relying on it for client work or a product that will be sold.",
        ],
      },
      {
        headingAr: "خريطة البرنامج: أربعة دروس بأربع نتائج",
        headingEn: "The program map: four lessons, four results",
        paragraphsAr: [
          "الدرس الأول يبني عدّتك: تتعرّف على أدوات التصميم المجانية ومولّدات الصور والشعارات وأدوات إزالة الخلفية والمونتاج، وتتعلّم قاعدة اختيار الأداة حسب المهمة بدل التشتت بين عشر أدوات. الدرس الثاني يحوّل العدّة إلى هوية: قواعد شعار يعلق بالذاكرة، وألوان وخطوط موحدة لحسابك، ومنشور يوقف الإصبع عن التمرير، وقوالب ذكية توفّر وقتك في كل مرة. هذان الدرسان معًا يعطيانك الأساس البصري الذي تُبنى عليه بقية النتائج.",
          "الدرس الثالث يخصّ الصور المصغّرة على يوتيوب ومنصات الفيديو: نص قصير يُقرأ من بعيد، وتباين ألوان يلفت العين، وفضول صادق يكمله الفيديو فعلًا بدل الخداع الذي يجلب نقرة واحدة ويقتل الثقة. والدرس الرابع يجمع كل شيء في الفيديو: هوك قوي في أول ثلاث ثوانٍ، وقصّ تلقائي للصمت والتردد، وترجمة نصية واضحة لمن يشاهد بلا صوت، وإيقاع يبقي المشاهد حتى النهاية. كل درس ينتهي بتمرين فوري، لأن التصميم مهارة تُبنى بالممارسة لا بالمشاهدة وحدها.",
        ],
        paragraphsEn: [
          "The first lesson builds your toolkit: you meet free design tools, image and logo generators, background-removal and editing tools, and you learn the rule of choosing the tool by task instead of scattering yourself across ten tools. The second lesson turns the toolkit into an identity: rules for a memorable logo, unified colors and fonts for your account, a post that stops the thumb from scrolling, and smart templates that save your time every single time. Together these two lessons give you the visual foundation on which the rest is built.",
          "The third lesson is about thumbnails on YouTube and video platforms: short text readable from afar, color contrast that catches the eye, and honest curiosity that the video actually completes, instead of deception that wins one click and kills trust. The fourth lesson brings everything together in video: a strong hook in the first three seconds, automatic cutting of silence and hesitation, clear captions for those watching without sound, and pacing that keeps the viewer to the end. Every lesson ends with an immediate exercise, because design is a skill built by practice, not by watching alone.",
        ],
        stepsAr: [
          "شاهد دروس البرنامج بالترتيب من الأول إلى الرابع، فكل درس يبني على ما قبله.",
          "بعد كل درس طبّق تمرينه فورًا قبل الانتقال إلى الدرس التالي، ولو بنسخة أولى غير كاملة.",
          "احتفظ بأعمالك الأولى في مجلد واحد؛ ستقارن بها تقدّمك وتبني منها معرض أعمالك لاحقًا.",
          "عند إنهاء البرنامج، أكمل التعمّق في كورسات أكاديمية سند الكاملة في التصميم والمونتاج حتى الاحتراف.",
        ],
        stepsEn: [
          "Watch the program lessons in order, from the first to the fourth, since each builds on the previous one.",
          "After each lesson, do its exercise immediately before moving on, even if the first version is imperfect.",
          "Keep your first pieces in one folder; you will compare your progress against them and build your portfolio from them later.",
          "When you finish the program, continue deeper in Sanad Academy's full design and editing courses toward professional level.",
        ],
      },
      {
        headingAr: "عقلية المصمم في عصر الذكاء الاصطناعي",
        headingEn: "The designer's mindset in the AI era",
        paragraphsAr: [
          "الأداة تولّد عشرات الخيارات في دقيقة، لكنها لا تعرف جمهورك ولا هدفك ولا ما يميّز علامتك. لذلك تبقى ثلاث مهارات بشرية هي الفارق الحقيقي: الوضوح، أي أن تعرف رسالة التصميم الواحدة قبل فتح أي أداة؛ والذوق، أي أن تحذف الزائد بجرأة وتبقي الجوهر؛ والصدق، أي ألا تعد بصريًا بما لا تقدّمه فعلًا، سواء في منشور أو صورة مصغّرة أو فيديو. من يملك هذه الثلاث مع أدوات مجانية يتفوق على من يملك أغلى الاشتراكات بلا رؤية.",
          "وهذا البرنامج المكثّف بداية سريعة مقصودة، لا نهاية الطريق. هدفه أن تنجز أول نتائج حقيقية في وقت قصير وتبني أساسًا صحيحًا قبل التعمّق: عدّة مختارة بذكاء، وهوية متماسكة، وصور مصغّرة صادقة، ومونتاج ذكي. بعدها يصبح الانتقال إلى الكورسات الكاملة في أكاديمية سند طبيعيًا، لأنك ستتعلّم التفاصيل وأنت تعرف أين تقع في الصورة الكبيرة. جاهز؟ ابدأ الدرس الأول الآن وطبّق تمرينه فورًا.",
        ],
        paragraphsEn: [
          "A tool can generate dozens of options in a minute, but it does not know your audience, your goal, or what makes your brand distinct. So three human skills remain the real difference: clarity — knowing the design's single message before opening any tool; taste — boldly deleting the excess and keeping the essence; and honesty — never promising visually what you do not actually deliver, whether in a post, a thumbnail, or a video. Whoever owns these three plus free tools beats whoever owns the most expensive subscriptions with no vision.",
          "This mini program is a deliberate quick start, not the end of the road. Its goal is for you to achieve your first real results in a short time and build a sound foundation before going deeper: a wisely chosen toolkit, a coherent identity, honest thumbnails, and smart editing. After that, moving to the full courses at Sanad Academy becomes natural, because you will learn the details while knowing where they fit in the big picture. Ready? Start the first lesson now and do its exercise immediately.",
        ],
      },
    ],
    pitfallsAr: [
      "توقّع أن تولّد الأداة تصميمًا جاهزًا للنشر من أول محاولة؛ النتيجة الأولى مسودة تحتاج اختيارك وتحريرك دائمًا.",
      "تأجيل التطبيق إلى ما بعد إنهاء الدروس كلها؛ بلا تمرين فوري تتحول المعرفة إلى معلومات منسية.",
      "تجاهل حدود الخطط المجانية وحقوق الاستخدام التجاري، ثم اكتشاف المشكلة بعد تسليم عمل لعميل.",
    ],
    pitfallsEn: [
      "Expecting the tool to generate a publish-ready design on the first try; the first result is always a draft that needs your selection and editing.",
      "Postponing practice until after finishing all the lessons; without an immediate exercise, knowledge turns into forgotten information.",
      "Ignoring free-plan limits and commercial-use rights, then discovering the problem after delivering work to a client.",
    ],
    takeawaysAr: [
      "الذكاء الاصطناعي ينفّذ المهام الشاقة، وذوقك ووضوحك وصدقك هي ما يصنع التصميم الجيد.",
      "البرنامج أربعة دروس: عدّة مجانية، هوية وشعارات ومنشورات، صور مصغّرة صادقة، ومونتاج ذكي.",
      "كل درس ينتهي بتمرين فوري؛ النتيجة العملية السريعة هي هدف البرنامج المكثف.",
      "تحقق دائمًا من حدود الخطة المجانية وحقوق الاستخدام قبل أي عمل تجاري.",
    ],
    takeawaysEn: [
      "AI executes the heavy tasks; your taste, clarity, and honesty are what make a good design.",
      "The program has four lessons: a free toolkit, identity, logos and posts, honest thumbnails, and smart editing.",
      "Every lesson ends with an immediate exercise; a quick practical result is the goal of this intensive program.",
      "Always check free-plan limits and usage rights before any commercial work.",
    ],
  },
  "free-ai-design-tools": {
    explanationAr: [
      "لم يعد التصميم الجميل حكرًا على المحترفين ولا على البرامج الغالية. في هذا الدرس تتعرّف على عدّتك المجانية الكاملة بالذكاء الاصطناعي: أدوات تصميم ومنشورات بقوالب جاهزة، ومولّدات صور وشعارات من وصف نصي، وأدوات إزالة خلفية بضغطة واحدة، وأدوات مونتاج فيديو بترجمة تلقائية. والأهم من معرفة الأسماء أن تتعلّم كيف تختار الأداة الصحيحة لكل مهمة، لأن المبتدئ الذي يتشتت بين عشر أدوات لا يتقن أيًّا منها، بينما من يختار أداة واحدة لهدفه الأول وينجز بها تصميمًا كاملًا يبني مهارة حقيقية بسرعة.",
      "القاعدة الذهبية في هذا الدرس: الأداة تُختار حسب المهمة لا حسب الشهرة. منشور سوشيال بقالب جاهز مكانه أداة تصميم مثل Canva، وفكرة بصرية أو شعار أولي مكانه مولّد صور، وصورة منتج بخلفية نظيفة مكانها أداة إزالة خلفية، وفيديو قصير بترجمة مكانه محرر مثل CapCut. وكل هذه الأدوات لها خطط مجانية تكفي للبداية والتعلم وبناء أول الأعمال، لكن حدودها من حيث عدد الاستخدامات والدقة والعلامات المائية وحقوق الاستخدام التجاري تتغير مع الوقت، فتحقق دائمًا من الشروط الحالية قبل الاعتماد على أي أداة في عمل لعميل.",
    ],
    explanationEn: [
      "Beautiful design is no longer reserved for professionals or expensive software. In this lesson you meet your complete free AI toolkit: design and post tools with ready templates, image and logo generators from a text description, one-tap background-removal tools, and video editors with automatic captions. More important than knowing the names is learning how to choose the right tool for each task, because a beginner who scatters across ten tools masters none of them, while someone who picks one tool for their first goal and completes a full design with it builds real skill quickly.",
      "The golden rule of this lesson: a tool is chosen by task, not by fame. A social post from a ready template belongs in a design tool like Canva, a visual idea or a first logo belongs in an image generator, a product photo with a clean background belongs in a background remover, and a short captioned video belongs in an editor like CapCut. All of these tools have free plans that suffice for starting, learning, and building your first pieces, but their limits on usage counts, resolution, watermarks, and commercial-use rights change over time, so always check the current terms before relying on any tool for client work.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "رشّح لي عدّة تصميم مجانية كاملة لمهامي: [منشورات/شعارات/فيديو]. أداة لكل مهمة، حدود خطتها المجانية، وأول تمرين أجرّبه في كل أداة اليوم.",
      textEn: "Recommend a complete free design kit for my tasks: [posts/logos/video]. One tool per task, its free-plan limits, and a first exercise to try in each tool today.",
    },
    sections: [
      {
        headingAr: "عدّتك المجانية: أربع فئات تغطي كل احتياجاتك",
        headingEn: "Your free toolkit: four categories that cover everything",
        paragraphsAr: [
          "الفئة الأولى أدوات التصميم والقوالب، وأشهرها Canva: مكتبة قوالب جاهزة للمنشورات والقصص والعروض والصور المصغّرة، مع عناصر وخطوط وصور جاهزة وميزات ذكاء اصطناعي متزايدة كتوليد الصور وإزالة الخلفية داخل التصميم نفسه. قيمتها للمبتدئ أنها تختصر عليك قرارات التخطيط والمقاسات، فتبدأ من قالب مصمم جيدًا وتخصّصه بألوانك وخطوطك بدل البدء من صفحة بيضاء مرعبة. الفئة الثانية مولّدات الصور بالذكاء الاصطناعي: تصف ما تريد نصيًا فتحصل على صور وأفكار بصرية وشعارات أولية في ثوانٍ، وهي ممتازة لاستكشاف الاتجاهات وتوليد خلفيات وعناصر فريدة لا توجد في مكتبات الصور الجاهزة.",
          "الفئة الثالثة أدوات إزالة الخلفية وتحرير الصور الذكي: ترفع صورة منتج أو صورتك الشخصية فتُقصّ الخلفية بدقة مدهشة بضغطة واحدة، ثم تضع العنصر على خلفية جديدة أو لون هويتك. هذه الأدوات وحدها وفّرت على المصممين ساعات من القصّ اليدوي، وهي سرّ صور المنتجات النظيفة والصور المصغّرة ذات الوجوه المقصوصة. والفئة الرابعة أدوات مونتاج الفيديو مثل CapCut: قصّ وترجمة نصية تلقائية وإزالة خلفية فيديو وتأثيرات جاهزة، كلها من الهاتف وبخطة مجانية سخية نسبيًا. بهذه الفئات الأربع تستطيع تنفيذ مشروع كامل من الفكرة إلى النشر دون دفع شيء.",
        ],
        paragraphsEn: [
          "The first category is design and template tools, the most famous being Canva: a library of ready templates for posts, stories, presentations, and thumbnails, with ready elements, fonts, and photos plus growing AI features such as image generation and background removal inside the design itself. Its value for a beginner is that it saves you layout and sizing decisions, so you start from a well-designed template and customize it with your colors and fonts instead of facing a terrifying blank page. The second category is AI image generators: you describe what you want in text and get images, visual ideas, and initial logos in seconds, which is excellent for exploring directions and generating unique backgrounds and elements that do not exist in stock libraries.",
          "The third category is background-removal and smart photo-editing tools: you upload a product photo or your portrait and the background is cut out with surprising precision in one tap, then you place the subject on a new background or your brand color. These tools alone have saved designers hours of manual cutting, and they are the secret behind clean product photos and thumbnails with cut-out faces. The fourth category is video-editing tools such as CapCut: cutting, automatic captions, video background removal, and ready effects, all from your phone with a relatively generous free plan. With these four categories you can execute a complete project from idea to publishing without paying anything.",
        ],
        table: {
          headersAr: ["الفئة", "مثال شائع", "أفضل استخدام", "حدود الخطة المجانية التي تنتبه لها"],
          headersEn: ["Category", "Common example", "Best use", "Free-plan limits to watch"],
          rowsAr: [
            ["تصميم وقوالب", "Canva", "منشورات وقصص وصور مصغّرة من قوالب جاهزة", "بعض القوالب والعناصر والميزات الذكية مدفوعة، وبعض العناصر المجانية مقيدة الاستخدام التجاري"],
            ["توليد صور وشعارات", "مولّدات الصور بالذكاء الاصطناعي", "أفكار بصرية وخلفيات وشعارات أولية من وصف نصي", "عدد توليدات يومي محدود، ودقة أقل، وحقوق تجارية تختلف من أداة لأخرى"],
            ["إزالة خلفية", "أدوات إزالة الخلفية أونلاين", "صور منتجات ووجوه مقصوصة بخلفية نظيفة", "دقة منخفضة أو علامة مائية في المجاني غالبًا، وعدد صور محدود شهريًا"],
            ["مونتاج فيديو", "CapCut", "فيديوهات قصيرة وترجمة تلقائية وقصّ صمت", "بعض التأثيرات والخطوط مدفوعة، وقد تظهر علامة مائية في قوالب معينة"],
          ],
          rowsEn: [
            ["Design and templates", "Canva", "Posts, stories, and thumbnails from ready templates", "Some templates, elements, and AI features are paid, and some free elements restrict commercial use"],
            ["Image and logo generation", "AI image generators", "Visual ideas, backgrounds, and initial logos from a text prompt", "Limited daily generations, lower resolution, and commercial rights that differ by tool"],
            ["Background removal", "Online background removers", "Product photos and cut-out faces on clean backgrounds", "Often low resolution or a watermark on the free plan, and a limited number of images per month"],
            ["Video editing", "CapCut", "Short videos, automatic captions, and silence cutting", "Some effects and fonts are paid, and certain templates may add a watermark"],
          ],
        },
      },
      {
        headingAr: "طلب توليد الصورة الناجح: صف كالمخرج لا كالمتفرج",
        headingEn: "The successful image prompt: describe like a director, not a spectator",
        paragraphsAr: [
          "جودة الصورة المولّدة تبدأ من جودة وصفك. الطلب الناجح يحدد أربعة عناصر على الأقل: الموضوع الرئيسي بدقة، والأسلوب البصري (واقعي، رسم مسطح، ثلاثي الأبعاد)، والألوان المهيمنة ويفضل أن تكون ألوان هويتك، والخلفية والتكوين (خلفية بيضاء نظيفة، مساحة فارغة للنص في الأعلى). كل عنصر تضيفه يقرّب النتيجة من الصورة في ذهنك، وكل غموض تتركه يجعل الآلة تقرر عنك، وقرارها غالبًا متوسط ومكرر. قارن بين «شعار قهوة» وبين «شعار بسيط مسطح لفنجان قهوة بخط واحد متصل، لون بني داكن على خلفية بيج، أسلوب minimal، دون نص»؛ الثاني يعطيك نتائج قابلة للاستخدام من أول مرة.",
          "وتوقّع أن تحتاج عدة محاولات: ولّد مجموعة، واختر الأقرب، ثم عدّل الوصف بناءً على ما رأيت، فالتوليد حوار لا ضغطة واحدة. انتبه أيضًا لنقطتين عمليتين: النص داخل الصور المولّدة يخرج مشوّهًا غالبًا خاصة بالعربية، فاطلب الصورة دون نص وأضف النص بنفسك في أداة التصميم؛ والشعار المولّد صورة نقطية لا ملف متجهي قابل للتكبير بلا حدود، فيصلح كفكرة وبداية، لكن الشعار النهائي لعلامة جادة يحتاج إعادة رسم نظيفة أو تتبعًا متجهيًا لاحقًا. معرفة هذه الحدود مبكرًا توفّر عليك خيبات كثيرة.",
        ],
        paragraphsEn: [
          "The quality of a generated image starts with the quality of your description. A successful prompt specifies at least four elements: the main subject precisely, the visual style (realistic, flat illustration, 3D), the dominant colors — ideally your brand colors — and the background and composition (a clean white background, empty space for text at the top). Every element you add brings the result closer to the picture in your mind, and every ambiguity you leave makes the machine decide for you, and its decisions are usually average and repetitive. Compare “coffee logo” with “simple flat logo of a coffee cup in one continuous line, dark brown on a beige background, minimal style, no text”; the second gives you usable results from the first attempt.",
          "Expect to need several attempts: generate a set, pick the closest, then adjust the description based on what you saw — generation is a dialogue, not a single tap. Also note two practical points: text inside generated images usually comes out distorted, especially Arabic, so request the image without text and add the text yourself in the design tool; and a generated logo is a raster image, not a vector file that scales infinitely, so it works as an idea and a start, but the final logo for a serious brand later needs a clean redraw or vector tracing. Knowing these limits early saves you many disappointments.",
        ],
        stepsAr: [
          "حدد مهمتك أولًا بجملة واحدة: منشور، شعار أولي، صورة منتج، أم فيديو قصير؟",
          "اختر أداة واحدة فقط من الفئة المناسبة، وأنجز بها تصميمًا كاملًا من البداية إلى التصدير.",
          "إن كنت تولّد صورة، اكتب وصفًا يحدد الموضوع والأسلوب والألوان والخلفية، واطلبها دون نص.",
          "قبل النشر أو التسليم، تحقق من حدود الخطة المجانية وحقوق الاستخدام التجاري في شروط الأداة الحالية.",
          "شارك النتيجة واطلب رأيًا محددًا، ثم أضف الأداة الثانية فقط عند حاجة حقيقية جديدة.",
        ],
        stepsEn: [
          "Define your task first in one sentence: a post, an initial logo, a product photo, or a short video?",
          "Choose only one tool from the right category, and complete a full design with it from start to export.",
          "If you are generating an image, write a prompt that specifies subject, style, colors, and background, and request it without text.",
          "Before publishing or delivering, check the free-plan limits and commercial-use rights in the tool's current terms.",
          "Share the result and ask for specific feedback, then add a second tool only when a real new need appears.",
        ],
      },
      {
        headingAr: "حقوق الاستخدام وحدود المجاني: ما يجب أن تعرفه قبل أول عميل",
        headingEn: "Usage rights and free limits: what to know before your first client",
        paragraphsAr: [
          "كلمة «مجاني» لا تعني دائمًا «حرّ الاستخدام التجاري». بعض الأدوات تسمح بالاستخدام التجاري في خطتها المجانية بشروط، وبعضها يحصر المجاني في الاستخدام الشخصي والتعلم، وبعض العناصر والقوالب داخل الأداة الواحدة لها تراخيص مختلفة عن بعضها. القاعدة الآمنة: اقرأ صفحة التراخيص أو الشروط في كل أداة قبل أول عمل مدفوع، واحتفظ بلقطة أو رابط للشرط الذي اعتمدت عليه، ولا تبع شعارًا أو تصميمًا لعميل وأنت غير متأكد من حقك في بيعه. هذا الحذر البسيط يحميك من مشاكل قانونية ومن إحراج مع العميل لاحقًا.",
          "كذلك حدود الاستخدام تتغير باستمرار: أداة كانت سخية قد تخفض عدد التوليدات المجانية أو تضيف علامة مائية أو تنقل ميزة إلى الخطة المدفوعة. لذلك لا تبنِ سير عملك كله على ميزة مجانية واحدة دون بديل، واحتفظ دائمًا بنسخ من ملفاتك المصدرية وتصاميمك خارج الأداة إن أمكن، حتى لا تخسر أعمالك إن تغيرت الشروط أو أُغلق حسابك. وإذا بدأت تكسب من التصميم، فأول اشتراك مدفوع تشتريه من أرباحك في أداتك الأساسية استثمار منطقي: يرفع الدقة، ويزيل العلامات، ويوضح الحقوق التجارية.",
        ],
        paragraphsEn: [
          "The word “free” does not always mean “free for commercial use.” Some tools allow commercial use on their free plan with conditions, some restrict the free plan to personal use and learning, and individual elements and templates inside a single tool can carry different licenses from one another. The safe rule: read the licensing or terms page of every tool before your first paid job, keep a screenshot or link of the term you relied on, and never sell a logo or design to a client while unsure of your right to sell it. This simple caution protects you from legal trouble and from embarrassment with the client later.",
          "Usage limits also change constantly: a tool that was generous may reduce free generations, add a watermark, or move a feature to the paid plan. So do not build your whole workflow on a single free feature with no alternative, and always keep copies of your source files and designs outside the tool when possible, so you do not lose your work if terms change or your account is closed. And once you start earning from design, your first paid subscription bought from your profits in your main tool is a logical investment: it raises resolution, removes watermarks, and clarifies commercial rights.",
        ],
      },
    ],
    pitfallsAr: [
      "التشتت بين عشر أدوات وتجربة كل جديد دون إتقان أي أداة؛ المصمم الجيد يعرف أدواته بعمق لا يعرف أسماء كل الأدوات.",
      "نسخ القوالب كما هي دون تخصيص الألوان والخطوط، فيخرج تصميمك نسخة من آلاف التصاميم بلا هوية.",
      "تجاهل حقوق الاستخدام في الخطط المجانية خاصة للعمل التجاري، وبيع تصميم لا تملك حق بيعه.",
    ],
    pitfallsEn: [
      "Scattering across ten tools and trying every new one without mastering any; a good designer knows their tools deeply, not the names of all tools.",
      "Copying templates as they are without customizing colors and fonts, so your design comes out as a copy of thousands with no identity.",
      "Ignoring usage rights on free plans, especially for commercial work, and selling a design you have no right to sell.",
    ],
    takeawaysAr: [
      "عدّتك أربع فئات: تصميم وقوالب، توليد صور وشعارات، إزالة خلفية، ومونتاج فيديو وترجمة.",
      "اختر الأداة حسب المهمة، وأتقن واحدة بإنجاز كامل قبل إضافة التالية.",
      "وصف التوليد الناجح يحدد الموضوع والأسلوب والألوان والخلفية، ودون نص داخل الصورة.",
      "الخطط المجانية تكفي للبداية، لكن حدودها وحقوقها التجارية تتغير؛ تحقق قبل أي عمل لعميل.",
    ],
    takeawaysEn: [
      "Your toolkit has four categories: design and templates, image and logo generation, background removal, and video editing with captions.",
      "Choose the tool by task, and master one with a complete piece before adding the next.",
      "A successful generation prompt specifies subject, style, colors, and background, with no text inside the image.",
      "Free plans suffice to start, but their limits and commercial rights change; check before any client work.",
    ],
  },
  "logos-social-posts-tricks": {
    explanationAr: [
      "الشعار الناجح بسيط يعلق بالذاكرة، والمنشور الناجح يوقف الإصبع عن التمرير. في هذا الدرس تتعلّم الحيل العملية التي تصنع الاثنين معًا بهوية بصرية واحدة متماسكة، بأدوات مجانية ومن هاتفك. الفكرة المحورية أن الجمهور لا يتذكر منشوراتك المفردة بل يتذكر النمط البصري المتكرر: حين يرى ألوانك وخطوطك يعرفك قبل أن يقرأ اسمك، وهذه هي قوة العلامة الحقيقية. لذلك لا نصمم كل منشور من الصفر، بل نبني نظامًا صغيرًا من الألوان والخطوط والقوالب يعمل لصالحنا في كل مرة.",
      "ستتعلّم قواعد الشعار الذي يعمل صغيرًا وكبيرًا، وكيف تبني هوية موحدة لحسابك بلونين أو ثلاثة وخطين فقط، ووصفة المنشور الذكي ذي الرسالة الواحدة والعنوان الذي يُقرأ في ثانية والدعوة الواضحة في النهاية، وكيف تحوّل ذلك كله إلى قوالب ذكية توفّر وقتك وتضمن الاتساق. وتذكّر طوال الدرس أن البساطة المدروسة هي الاحتراف بعينه: كل عنصر زائد في التصميم يسرق الانتباه من رسالتك، فاحذف بجرأة حتى يبقى الجوهر.",
    ],
    explanationEn: [
      "A successful logo is simple and sticks in memory, and a successful post stops the thumb from scrolling. In this lesson you learn the practical tricks that create both together with one coherent visual identity, using free tools from your phone. The central idea is that audiences do not remember your individual posts; they remember the repeated visual pattern: when they see your colors and fonts they recognize you before reading your name, and that is the true power of a brand. So we do not design every post from scratch; we build a small system of colors, fonts, and templates that works for us every time.",
      "You will learn the rules of a logo that works small and large, how to build a unified identity for your account with only two or three colors and two fonts, the recipe for a smart post with one message, a headline readable in a second, and a clear call to action at the end, and how to turn all of that into smart templates that save your time and guarantee consistency. Remember throughout the lesson that considered simplicity is professionalism itself: every extra element in a design steals attention from your message, so delete boldly until only the essence remains.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "اكتب برومبت توليد شعار لعلامة [العلامة] في مجال [المجال]: بسيط، يعمل بلون واحد، بلا نص داخل الصورة، مع ٣ اتجاهات مختلفة أختار منها.",
      textEn: "Write a logo-generation prompt for [the brand] in [the field]: simple, works in one color, no text inside the image, with 3 different directions to choose from.",
    },
    sections: [
      {
        headingAr: "الهوية المتماسكة: لونان أو ثلاثة وخطان وشعار واضح",
        headingEn: "A coherent identity: two or three colors, two fonts, a clear logo",
        paragraphsAr: [
          "ابدأ بالألوان: اختر لونًا رئيسيًا يعبّر عن شخصية علامتك، ولونًا مساعدًا للتباين والعناوين، وربما لونًا ثالثًا محايدًا للخلفيات والنصوص، والتزم بها في كل شيء. كثرة الألوان لا تعني حيوية بل تعني فوضى، والعين تثق بالاتساق. ثم الخطوط: خط واحد قوي وواضح للعناوين، وخط آخر مريح للقراءة للنصوص، ولا تخلط أكثر من ذلك. احفظ أكواد ألوانك واسمَي خطيك في ملاحظة، واستخدمهما في القوالب والصور المصغّرة والفيديوهات، فتتراكم لدى الجمهور ذاكرة بصرية تربط المحتوى بك فورًا.",
          "أما الشعار فقاعدته الذهبية أن يعمل بحجم صغير وكبير معًا: سيظهر صورةً لحسابك بحجم ظفر، وربما لافتة أو غلافًا بحجم كبير، فيجب أن تبقى ملامحه واضحة في الحالين. لذلك اجعله بسيط الشكل، قليل التفاصيل، بلون أو لونين، واختبره مصغّرًا وبأبيض وأسود؛ إن ضاع صغيرًا فهو معقد أكثر من اللازم. مولّدات الصور ممتازة لتوليد أفكار الشعار الأولى، لكن اختر فكرة واحدة وبسّطها، وانتبه أن النتيجة صورة نقطية تحتاج لاحقًا إعادة رسم نظيفة إن صارت علامة جادة، وأن حقوق استخدام الشعار المولّد تجاريًا تختلف حسب أداة وخطة التوليد فتحقق منها قبل اعتماد الشعار رسميًا.",
        ],
        paragraphsEn: [
          "Start with colors: choose a main color that expresses your brand's personality, a supporting color for contrast and headlines, and perhaps a third neutral color for backgrounds and text, and commit to them in everything. Many colors do not mean vibrancy; they mean chaos, and the eye trusts consistency. Then fonts: one strong, clear font for headlines and another comfortable reading font for body text, and never mix more than that. Save your color codes and your two font names in a note and use them in templates, thumbnails, and videos, so your audience builds a visual memory that links the content to you instantly.",
          "As for the logo, its golden rule is that it must work both small and large: it will appear as your account picture at thumbnail size and perhaps as a sign or cover at large size, so its features must stay clear in both cases. Keep its shape simple, its details few, its colors one or two, and test it shrunk down and in black and white; if it disappears when small, it is too complex. Image generators are excellent for producing first logo ideas, but pick one idea and simplify it, and note that the result is a raster image that later needs a clean redraw if it becomes a serious brand, and that commercial rights to a generated logo differ by tool and plan, so check them before adopting the logo officially.",
        ],
      },
      {
        headingAr: "المنشور الذكي: رسالة واحدة توقف التمرير",
        headingEn: "The smart post: one message that stops the scroll",
        paragraphsAr: [
          "المنشور الذكي رسالته واحدة فقط. عنوان كبير يُقرأ في ثانية واحدة أثناء التمرير السريع، وعنصر بصري واحد قوي يخدم الفكرة لا يزاحمها، ومساحات فارغة تريح العين وتوجّهها إلى المهم، ودعوة واحدة واضحة في النهاية: احفظ المنشور، أو شارك رأيك، أو تابع للمزيد. إذا حاول المنشور قول ثلاثة أشياء فلن يتذكر القارئ أيًّا منها؛ وإذا قال شيئًا واحدًا بوضوح فقد نجح. طبّق اختبار الثانية الواحدة: اعرض المنشور على نفسك لحظة واسأل هل فهمت الرسالة؟ إن احتجت شرحًا فالمنشور يحتاج تبسيطًا لا إضافة.",
          "وصفة عملية من خمسة عناصر طبّقها على كل منشور وستلاحظ فرق التفاعل بنفسك: عنوان قصير، وبصري خادم للفكرة، وألوان هوية ثابتة، ومساحة فارغة كافية، ودعوة واحدة. وانتبه لتفاصيل تصنع الفرق: تباين قوي بين النص والخلفية حتى يُقرأ في ضوء الشمس، وحجم خط لا يقل عن حد القراءة المريحة على الهاتف، ومحاذاة منتظمة للعناصر بدل بعثرتها، وترك هامش آمن حول الحواف حتى لا تقصّ المنصات أجزاء من تصميمك. هذه التفاصيل الصغيرة هي ما يميّز المنشور المحترف من منشور الهاوي ولو استخدما القالب نفسه.",
        ],
        paragraphsEn: [
          "A smart post has exactly one message. A big headline readable in one second during fast scrolling, one strong visual element that serves the idea instead of competing with it, white space that rests the eye and guides it to what matters, and one clear call to action at the end: save the post, share your opinion, or follow for more. If a post tries to say three things, the reader will remember none of them; if it says one thing clearly, it has succeeded. Apply the one-second test: glance at the post for a moment and ask whether you understood the message; if you needed an explanation, the post needs simplification, not additions.",
          "Here is a practical five-element recipe to apply to every post, and you will notice the engagement difference yourself: a short headline, a visual serving the idea, consistent brand colors, enough white space, and one call to action. Mind the details that make the difference: strong contrast between text and background so it reads in sunlight, a font size no smaller than comfortable phone reading, regular alignment of elements instead of scattering them, and a safe margin around the edges so platforms do not crop parts of your design. These small details are what distinguish a professional post from an amateur one even when both use the same template.",
        ],
        stepsAr: [
          "حدّد هويتك كتابةً: لونان أو ثلاثة بأكوادها، وخط للعناوين وخط للنصوص.",
          "ولّد أفكار شعار بمولّد صور أو صمّمه بقالب، ثم اختر الأبسط واختبره صغيرًا وبأبيض وأسود.",
          "اصنع قالب منشور موحدًا بألوانك وخطوطك ومواضع ثابتة للعنوان والبصري والدعوة.",
          "لكل منشور جديد: انسخ القالب، وبدّل العنوان والبصري فقط، وطبّق اختبار الثانية الواحدة قبل النشر.",
          "راجع منشوراتك أسبوعيًا: أيها أوقف التمرير وحقق تفاعلًا؟ كرّر وصفته وطوّرها.",
        ],
        stepsEn: [
          "Define your identity in writing: two or three colors with their codes, a headline font, and a body font.",
          "Generate logo ideas with an image generator or design one from a template, then pick the simplest and test it small and in black and white.",
          "Build a unified post template with your colors and fonts and fixed positions for headline, visual, and call to action.",
          "For each new post: copy the template, change only the headline and visual, and apply the one-second test before publishing.",
          "Review your posts weekly: which one stopped the scroll and earned engagement? Repeat and refine its recipe.",
        ],
      },
      {
        headingAr: "القوالب الذكية: وقت أقل واتساق أكثر",
        headingEn: "Smart templates: less time, more consistency",
        paragraphsAr: [
          "القالب الذكي هو استثمار يوفّر وقتك في كل منشور قادم: تصمّم مرة واحدة بعناية، ثم تنسخ وتبدّل المحتوى في دقائق. اصنع ثلاثة قوالب أساسية على الأقل: قالب نصيحة أو معلومة، وقالب اقتباس أو سؤال للجمهور، وقالب إعلان أو منتج. وكلها بألوانك وخطوطك ومواضع عناصر ثابتة، فيتعرّف الجمهور على منشورك من شكله قبل قراءة كلمة واحدة. لكن احذر أن يتحول القالب إلى ملل بصري: بدّل البصري الرئيسي واتجاه التكوين أحيانًا مع الحفاظ على الألوان والخطوط، فتحصل على اتساق بلا رتابة.",
          "وعند استخدام قوالب جاهزة من أدوات التصميم، خصّصها دائمًا بألوانك وخطوطك وصورك حتى لا تخرج نسخة مطابقة لآلاف الحسابات، وانتبه أن بعض القوالب والعناصر في الخطط المجانية مقيدة الاستخدام التجاري أو تتطلب خطة مدفوعة، فتحقق من ترخيص العنصر قبل استخدامه في منشور يروّج لمنتج أو خدمة مدفوعة. القاعدة العملية: القالب نقطة انطلاق لا منتج نهائي، ولمستك البصرية الثابتة هي ما يحوّله إلى علامتك الخاصة.",
        ],
        paragraphsEn: [
          "A smart template is an investment that saves your time on every coming post: you design carefully once, then copy and swap the content in minutes. Build at least three basic templates: a tip or fact template, a quote or audience-question template, and an announcement or product template — all with your colors, fonts, and fixed element positions, so your audience recognizes your post by its shape before reading a single word. But beware the template turning into visual boredom: vary the main visual and composition direction sometimes while keeping colors and fonts, and you get consistency without monotony.",
          "When using ready templates from design tools, always customize them with your colors, fonts, and images so they do not come out identical to thousands of accounts, and note that some templates and elements on free plans restrict commercial use or require a paid plan, so check an element's license before using it in a post that promotes a paid product or service. The practical rule: a template is a starting point, not a final product, and your consistent visual touch is what turns it into your own brand.",
        ],
      },
    ],
    pitfallsAr: [
      "ألوان متنافرة كثيرة تتغير من منشور لآخر، فلا تتكوّن لدى الجمهور أي ذاكرة بصرية لعلامتك.",
      "نص مزدحم صغير يحاول قول كل شيء في منشور واحد، فلا يُقرأ ولا يُتذكّر منه شيء.",
      "شعار معقد مليء بالتفاصيل يضيع حين يصغّر إلى صورة حساب، أو اعتماد شعار مولّد دون التحقق من حقوق استخدامه التجاري.",
    ],
    pitfallsEn: [
      "Many clashing colors that change from post to post, so your audience never forms a visual memory of your brand.",
      "Crowded small text trying to say everything in one post, so nothing in it gets read or remembered.",
      "A complex, detail-filled logo that disappears when shrunk to an account picture, or adopting a generated logo without checking its commercial-use rights.",
    ],
    takeawaysAr: [
      "الهوية المتماسكة: لونان أو ثلاثة، وخط للعناوين وآخر للنص، والتزام ثابت في كل منشور.",
      "الشعار الناجح بسيط يعمل صغيرًا وكبيرًا وبأبيض وأسود، واختبره مصغّرًا قبل اعتماده.",
      "المنشور الذكي رسالة واحدة: عنوان يُقرأ في ثانية، وبصري واحد قوي، ومساحة فارغة، ودعوة واحدة.",
      "القوالب الذكية توفّر الوقت وتضمن الاتساق، بشرط تخصيصها بهويتك والتحقق من تراخيص عناصرها.",
    ],
    takeawaysEn: [
      "A coherent identity: two or three colors, one font for headlines and one for body, applied consistently in every post.",
      "A successful logo is simple, works small and large and in black and white, and should be tested shrunk down before adoption.",
      "A smart post has one message: a headline readable in a second, one strong visual, white space, and one call to action.",
      "Smart templates save time and guarantee consistency, provided you customize them with your identity and check their element licenses.",
    ],
  },
  "thumbnails-that-get-clicks": {
    explanationAr: [
      "على يوتيوب ومنصات الفيديو، الصورة المصغّرة (Thumbnail) هي واجهة محلّك: ثلاث ثوانٍ فقط يقرر فيها المشاهد النقر على فيديوك أو تجاوزه إلى غيرك، مهما كان محتوى الفيديو نفسه عظيمًا. فالصورة المصغّرة والعنوان معًا هما إعلان الفيديو، وأغلب قرارات النقر تُبنى عليهما قبل مشاهدة ثانية واحدة. في هذا الدرس تتعلّم قواعد وحيل الصور المصغّرة التي تجذب النقر بصدق، بأدوات مجانية ومن هاتفك، دون الوقوع في فخ الخداع الذي يجلب نقرة واحدة ويقتل الثقة والجمهور العائد.",
      "المعادلة بسيطة في ظاهرها عميقة في تطبيقها: عنصر بصري واحد كبير، ونص قصير جدًا يُقرأ من بعيد، وتباين ألوان قوي يلفت العين بين عشرات الصور المنافسة، وفضول صادق يكمله الفيديو فعلًا. وكل قرار تصميمي تتخذه يجب أن يمر باختبار واحد حاسم: تصغير الصورة إلى حجم الهاتف، لأن أغلب المشاهدات تأتي من الهواتف حيث تظهر صورتك بحجم عقلة الإصبع تقريبًا. صمّم لعين الهاتف أولًا، وستعمل صورتك على كل الشاشات.",
    ],
    explanationEn: [
      "On YouTube and video platforms, the thumbnail is your shop window: only about three seconds in which the viewer decides to click your video or pass it by for another, no matter how great the video itself is. The thumbnail and title together are the video's advertisement, and most click decisions are built on them before a single second is watched. In this lesson you learn the rules and tricks of thumbnails that attract clicks honestly, with free tools from your phone, without falling into the deception trap that wins one click and kills trust and returning viewers.",
      "The formula is simple on the surface and deep in application: one big visual element, very short text readable from afar, strong color contrast that catches the eye among dozens of competing thumbnails, and honest curiosity that the video actually completes. And every design decision you make must pass one decisive test: shrinking the image to phone size, because most views come from phones where your thumbnail appears at roughly the size of a fingertip. Design for the phone eye first, and your thumbnail will work on every screen.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "فيديوي عن [الموضوع] وعنوانه [العنوان]. اقترح ٣ أفكار صورة مصغرة: العنصر الرئيسي، نص من ٣ كلمات كحد أقصى، والألوان، بصدق دون خداع.",
      textEn: "My video is about [the topic] titled [the title]. Suggest 3 thumbnail ideas: the main element, text of at most 3 words, and colors, honestly with no clickbait deception.",
    },
    sections: [
      {
        headingAr: "قواعد الصورة المصغّرة الناجحة",
        headingEn: "The rules of a successful thumbnail",
        paragraphsAr: [
          "القاعدة الأولى: عنصر بصري واحد كبير يهيمن على الصورة، وجه بتعبير واضح أو منتج أو نتيجة بصرية، لا خمسة عناصر تتنافس على الانتباه. الوجوه البشرية بتعبيرات صادقة ومبالغ فيها قليلًا تجذب العين غريزيًا، ولهذا تهيمن على الصور المصغّرة الناجحة، بشرط أن يعبّر الوجه عن محتوى الفيديو فعلًا. القاعدة الثانية: النص قصير جدًا، ثلاث كلمات كحد أقصى غالبًا، وبخط عريض ضخم؛ فالنص هنا ليس عنوانًا ثانيًا بل صرخة بصرية تكمل العنوان ولا تكرره حرفيًا. إذا كان العنوان يقول «كيف صممت شعارًا في عشر دقائق» فليقل نص الصورة «١٠ دقائق فقط!» مثلًا.",
          "القاعدة الثالثة: تباين قوي بين النص والخلفية وبين العنصر الرئيسي وما حوله، بألوان مشبعة وحدود واضحة حول النص أو ظل قوي، حتى يُقرأ كل شيء من بعيد وعلى شاشة صغيرة. والقاعدة الرابعة التي تحكم الثلاث قبلها: فضول صادق يكمله الفيديو. الصورة تفتح سؤالًا في ذهن المشاهد والفيديو يجيب عنه فعلًا؛ أما الخداع البصري ووعد ما لا يقدّمه الفيديو فيجلب نقرة واحدة ثم مغادرة سريعة تضر بترتيب الفيديو، وثقة مكسورة لا تعود. الصدق الجذاب يبني جمهورًا يعود، والخداع يبني أرقامًا لحظية تنهار.",
        ],
        paragraphsEn: [
          "Rule one: one big visual element dominates the image — a face with a clear expression, a product, or a visual result — not five elements competing for attention. Human faces with honest, slightly exaggerated expressions attract the eye instinctively, which is why they dominate successful thumbnails, provided the face truly reflects the video's content. Rule two: the text is very short, three words at most usually, in a huge bold font; the text here is not a second title but a visual shout that complements the title without repeating it word for word. If the title says “How I designed a logo in ten minutes,” let the thumbnail text say “Only 10 minutes!” for example.",
          "Rule three: strong contrast between text and background and between the main element and its surroundings, with saturated colors and a clear outline or strong shadow around the text, so everything reads from afar and on a small screen. And rule four, which governs the three before it: honest curiosity that the video completes. The thumbnail opens a question in the viewer's mind and the video actually answers it; visual deception and promising what the video does not deliver win one click then a quick exit that harms the video's ranking, and broken trust that never returns. Attractive honesty builds an audience that comes back; deception builds momentary numbers that collapse.",
        ],
      },
      {
        headingAr: "اصنعها ثم صغّرها: اختبار الهاتف والمقارنة بالمنافسين",
        headingEn: "Make it, then shrink it: the phone test and competitor comparison",
        paragraphsAr: [
          "أكبر خطأ يقع فيه المبتدئ أنه يصمم الصورة المصغّرة مكبّرة على شاشته ويعجب بتفاصيلها، ثم تظهر للجمهور صغيرة فتضيع كل التفاصيل ويصبح النص غير مقروء. الحل اختبار بسيط لا يقبل المساومة: بعد تصميم الصورة صغّرها إلى حجمها الحقيقي على الهاتف واسأل نفسك سؤالين: هل تُقرأ الكلمات فورًا؟ وهل يُفهم موضوع الفيديو في ثانية واحدة؟ إن كان الجواب لا، فكبّر العنصر الرئيسي، وقلّص النص، وزد التباين، وأعد الاختبار. أغلب المشاهدات من الهاتف، فصمّم لعين الهاتف أولًا واعتبر الشاشة الكبيرة مكافأة إضافية.",
          "والاختبار الثاني هو المقارنة بالمنافسين: صورتك لن تظهر وحدها بل وسط عشرات الصور حول الموضوع نفسه، فابحث عن موضوع فيديوك وانظر إلى الصور المصغّرة المعروضة، واسأل: هل تبرز صورتي بينها بلون أو تكوين مختلف؟ إن كانت كل الصور زرقاء فاجعل صورتك برتقالية، وإن كانت كلها وجوهًا صارخة فربما يبرز عنصر منتج نظيف. التميّز البصري المدروس وسط الزحام نصف معركة النقر، مع الحفاظ على ألوان هويتك قدر الإمكان حتى يتعرّف عليك جمهورك العائد فورًا.",
        ],
        paragraphsEn: [
          "The biggest mistake a beginner makes is designing the thumbnail enlarged on their screen and admiring its details, then it appears small to the audience, all the details vanish, and the text becomes unreadable. The solution is a non-negotiable simple test: after designing the thumbnail, shrink it to its real size on a phone and ask yourself two questions: do the words read instantly? And is the video's topic understood in one second? If the answer is no, enlarge the main element, shorten the text, increase the contrast, and test again. Most views come from phones, so design for the phone eye first and treat the big screen as a bonus.",
          "The second test is comparison with competitors: your thumbnail will not appear alone but among dozens of thumbnails on the same topic, so search for your video's topic, look at the thumbnails shown, and ask: does mine stand out among them with a different color or composition? If all the thumbnails are blue, make yours orange; if they are all shouting faces, perhaps a clean product element will stand out. Considered visual distinction in the crowd is half the click battle, while keeping your brand colors as much as possible so your returning audience recognizes you instantly.",
        ],
        stepsAr: [
          "حدّد وعد الفيديو الصادق بجملة واحدة، واختر منه ثلاث كلمات كحد أقصى لنص الصورة المصغّرة.",
          "اختر عنصرًا بصريًا واحدًا كبيرًا: وجهك بتعبير معبّر مقصوص الخلفية، أو المنتج، أو النتيجة.",
          "صمّم في أداة مجانية بمقاس الصورة المصغّرة القياسي، بخط عريض ضخم وتباين قوي وألوان هويتك.",
          "صغّر الصورة إلى حجم الهاتف واختبر: هل تُقرأ الكلمات ويُفهم الموضوع في ثانية؟ عدّل حتى يتحقق ذلك.",
          "قارن صورتك بصور المنافسين حول الموضوع نفسه وعدّل اللون أو التكوين لتبرز بينها، ثم انشر وراقب نسبة النقر.",
        ],
        stepsEn: [
          "Define the video's honest promise in one sentence, and pick at most three words from it for the thumbnail text.",
          "Choose one big visual element: your face with an expressive look and the background removed, the product, or the result.",
          "Design in a free tool at the standard thumbnail size, with a huge bold font, strong contrast, and your brand colors.",
          "Shrink the image to phone size and test: do the words read and is the topic understood in a second? Adjust until both are true.",
          "Compare your thumbnail with competitors' thumbnails on the same topic and adjust color or composition to stand out, then publish and watch the click-through rate.",
        ],
      },
      {
        headingAr: "أدوات وحيل عملية دون الوقوع في الخداع",
        headingEn: "Practical tools and tricks without falling into deception",
        paragraphsAr: [
          "عمليًا، تصنع الصورة المصغّرة الاحترافية من هاتفك بثلاث خطوات أدوات: صوّر وجهك أو منتجك بإضاءة جيدة، وأزل الخلفية بأداة إزالة خلفية مجانية، ثم ركّب العنصر المقصوص على خلفية ملوّنة قوية في أداة تصميم مثل Canva مع نص ضخم متباين. انتبه لحدود الخطط المجانية هنا: إزالة الخلفية بدقة عالية قد تكون مدفوعة في بعض الأدوات، فاختبر الدقة على الحجم المصغّر الفعلي؛ فما يبدو ناقصًا مكبّرًا قد يكون كافيًا تمامًا بحجم الصورة المصغّرة. وتحقّق من تراخيص أي صور أو عناصر جاهزة تستخدمها، خاصة إن كان الفيديو يروّج لمنتج أو خدمة مدفوعة.",
          "أما الحيل المشروعة التي ترفع النقر فكثيرة: إظهار النتيجة قبل الطريقة، ومقارنة قبل وبعد في صورة واحدة، وسهم أو دائرة توجّه العين إلى التفصيلة المهمة، ورقم كبير يلخّص الوعد. وكلها مشروعة ما دامت صادقة: النتيجة المعروضة نتيجة الفيديو فعلًا، والمقارنة حقيقية لا مركّبة. وتذكّر أن نسبة النقر ليست الهدف النهائي؛ الهدف مشاهد يبقى ويشاهد ويعود. صورة بسيطة صادقة متباينة تتفوق على صورة صاخبة كاذبة في كل مرة، على المدى القصير في الاحتفاظ وعلى المدى الطويل في الثقة والنمو.",
        ],
        paragraphsEn: [
          "In practice, you make a professional thumbnail from your phone in three tool steps: photograph your face or product in good light, remove the background with a free background-removal tool, then compose the cut-out element on a strong colored background in a design tool like Canva with huge contrasting text. Mind free-plan limits here: high-resolution background removal may be paid in some tools, so test the quality at the actual thumbnail size; what looks imperfect enlarged may be perfectly sufficient at thumbnail size. And check the licenses of any ready photos or elements you use, especially if the video promotes a paid product or service.",
          "Legitimate tricks that raise clicks are many: showing the result before the method, a before-and-after comparison in one image, an arrow or circle guiding the eye to the important detail, and a big number summarizing the promise. All are legitimate as long as they are honest: the result shown is really the video's result, and the comparison is real, not fabricated. Remember that click-through rate is not the final goal; the goal is a viewer who stays, watches, and returns. A simple, honest, high-contrast thumbnail beats a loud, lying one every time — in the short term in retention, and in the long term in trust and growth.",
        ],
      },
    ],
    pitfallsAr: [
      "نص طويل صغير يكرر عنوان الفيديو حرفيًا، فلا يُقرأ على الهاتف ولا يضيف فضولًا جديدًا.",
      "ازدحام العناصر والوجوه والألوان في صورة واحدة، فتضيع الرسالة ولا يبرز شيء وسط المنافسين.",
      "الخداع البصري ووعد ما لا يقدمه الفيديو؛ يجلب نقرة واحدة ويقتل الثقة ويضر باحتفاظ المشاهدين.",
    ],
    pitfallsEn: [
      "Long small text that repeats the video title word for word, so it cannot be read on a phone and adds no new curiosity.",
      "Crowding elements, faces, and colors into one image, so the message is lost and nothing stands out among competitors.",
      "Visual deception and promising what the video does not deliver; it wins one click, kills trust, and harms viewer retention.",
    ],
    takeawaysAr: [
      "الصورة المصغّرة واجهة محلك: عنصر بصري واحد كبير وثلاث كلمات غالبًا وتباين قوي.",
      "نص الصورة يكمل العنوان ولا يكرره، ويُقرأ بخط عريض ضخم من بعيد.",
      "اختبر دائمًا بحجم الهاتف وقارن بالمنافسين؛ صمّم لعين الهاتف أولًا.",
      "فضول صادق يكمله الفيديو يبني جمهورًا عائدًا، والخداع يقتل الثقة مهما جذب أول مرة.",
    ],
    takeawaysEn: [
      "The thumbnail is your shop window: one big visual element, usually three words, and strong contrast.",
      "Thumbnail text complements the title instead of repeating it, and reads in a huge bold font from afar.",
      "Always test at phone size and compare with competitors; design for the phone eye first.",
      "Honest curiosity that the video completes builds a returning audience; deception kills trust however well it attracts the first time.",
    ],
  },
  "ai-video-editing": {
    explanationAr: [
      "المونتاج لم يعد غرفة مظلمة وبرامج معقدة وأسابيع من التعلم. بذكاء اصطناعي في هاتفك تقصّ الصمت والتردد تلقائيًا، وتضيف ترجمة نصية متزامنة مع كلامك، وتزيل خلفية الفيديو أو تستبدلها، وتصنع إيقاعًا يبقي المشاهد حتى النهاية. في هذا الدرس الختامي من البرنامج تجمع كل ما تعلمته — هوية بصرية ثابتة وصورة مصغّرة صادقة وعدّة مجانية — وتضيف إليه حيل المونتاج الذكي العملية التي تحوّل تصويرًا بسيطًا بالهاتف إلى فيديو محترف يُشاهد ويُعاد ويُشارك.",
      "الفكرة التي تحكم المونتاج الحديث كله هي خدمة الانتباه: هوك قوي في أول ثلاث ثوانٍ يوقف التمرير ويعد بقيمة واضحة، وقصّ كل صمت زائد وكل تردد يبطئ الإيقاع، وترجمة كبيرة واضحة لأن كثيرين يشاهدون بلا صوت، وتغيير بصري كل بضع ثوانٍ يجدد الانتباه. كل ثانية بلا وظيفة في الفيديو دعوة صامتة للمغادرة، وكل قرار مونتاج تسأل عنه: هل يبقي هذا المشاهد أم يدفعه للخروج؟ بهذا السؤال وحده يتفوق الفيديو القصير المتقن على الطويل المترهل دائمًا.",
    ],
    explanationEn: [
      "Editing is no longer a dark room, complex software, and weeks of learning. With AI in your phone you cut silence and hesitation automatically, add captions synced to your speech, remove or replace the video background, and create pacing that keeps the viewer to the end. In this final lesson of the program you bring together everything you have learned — a consistent visual identity, an honest thumbnail, and a free toolkit — and add the practical smart-editing tricks that turn simple phone footage into a professional video that gets watched, rewatched, and shared.",
      "The idea governing all modern editing is serving attention: a strong hook in the first three seconds that stops the scroll and promises clear value, cutting every excess silence and hesitation that slows the pace, big clear captions because many people watch without sound, and a visual change every few seconds that renews attention. Every second without a function in the video is a silent invitation to leave, and about every editing decision you ask: does this keep the viewer or push them out? With that single question, a tight short video always beats a long, flabby one.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "حوّل هذا النص إلى خطة مونتاج فيديو قصير: [النص]. هوك في أول ٣ ثوانٍ، تقسيم مشاهد، نص الشاشة لكل مشهد، وترجمة واضحة لمن يشاهد بلا صوت.",
      textEn: "Turn this script into a short-video editing plan: [the script]. A hook in the first 3 seconds, scene breakdown, on-screen text per scene, and clear captions for sound-off viewers.",
    },
    sections: [
      {
        headingAr: "الهوك والإيقاع: أول ثلاث ثوانٍ تحسم كل شيء",
        headingEn: "Hook and pacing: the first three seconds decide everything",
        paragraphsAr: [
          "يقرر المشاهد البقاء أو المغادرة في الثواني الأولى، لذلك ابدأ فيديوك بأقوى ما عندك: النتيجة النهائية، أو السؤال المثير، أو الخطأ الشائع الذي ستصححه، لا بمقدمة بطيئة وتعريف طويل بنفسك. الهوك الجيد يعد بقيمة محددة ويفتح فضولًا لا يُغلق إلا بإكمال الفيديو، ويطابق وعد الصورة المصغّرة والعنوان حتى يشعر المشاهد أنه في المكان الصحيح. إذا وعدت الصورة المصغّرة بنتيجة، فأظهر لمحة منها فورًا ثم اشرح الطريق إليها؛ فالوفاء المبكر بالوعد هو ما يحوّل النقرة إلى مشاهدة كاملة.",
          "وبعد الهوك يحكم الإيقاع بقية الفيديو: قصّ لحظات الصمت والتردد وكلمات الحشو يرفع سرعة الفيديو دون أن يشعر المشاهد بالاستعجال، وتغيير بصري كل بضع ثوانٍ — تقريب على الوجه، أو لقطة توضيحية، أو نص يظهر على الشاشة، أو انتقال نظيف — يجدد الانتباه قبل أن يخبو. أدوات الذكاء الاصطناعي في محررات مثل CapCut تكتشف الصمت وتقصّه تلقائيًا وتقترح إزالة التردد، لكن راجع القصّ دائمًا بنفسك؛ فالقصّ المفرط قد يبتلع بداية كلمة أو نهاية جملة فيخرج الكلام متقطعًا ومزعجًا. الإيقاع السريع مطلوب، والإيقاع المتعجل المتقطع مرفوض.",
        ],
        paragraphsEn: [
          "The viewer decides to stay or leave in the first seconds, so start your video with your strongest material: the final result, the intriguing question, or the common mistake you will correct — not with a slow intro and a long self-introduction. A good hook promises specific value and opens curiosity that only completing the video closes, and it matches the promise of the thumbnail and title so the viewer feels they are in the right place. If the thumbnail promised a result, show a glimpse of it immediately, then explain the path to it; early fulfillment of the promise is what turns a click into a full viewing.",
          "After the hook, pacing governs the rest of the video: cutting silences, hesitations, and filler words raises the video's speed without the viewer feeling rushed, and a visual change every few seconds — a zoom on the face, an illustrative shot, text appearing on screen, or a clean transition — renews attention before it fades. AI tools in editors like CapCut detect and cut silence automatically and suggest removing hesitation, but always review the cuts yourself; over-cutting can swallow the start of a word or the end of a sentence, making speech choppy and annoying. Fast pacing is wanted; rushed, choppy pacing is not.",
        ],
      },
      {
        headingAr: "سير عمل سريع: من التصوير إلى النشر",
        headingEn: "A fast workflow: from filming to publishing",
        paragraphsAr: [
          "يبدأ المونتاج الجيد قبل التصوير: إضاءة جيدة على وجهك وصوت واضح قريب من الهاتف يسهّلان كل ما بعدهما، فلا ذكاء اصطناعي يصلح صوتًا بعيدًا مشوشًا إصلاحًا كاملًا. صوّر في مكان هادئ، وواجه مصدر ضوء، وقرّب الهاتف منك، وتكلم بجمل قصيرة واضحة مع وقفات قصيرة بينها تسهّل القصّ لاحقًا. هذه الدقائق من التحضير توفّر عليك أضعافها في المونتاج، وترفع جودة النتيجة النهائية أكثر من أي تأثير تضيفه لاحقًا.",
          "ثم يأتي سير المونتاج نفسه: قصّ صمت ذكي أولًا لبناء الهيكل، ثم ترجمة نصية تلقائية تراجع أخطاءها كلمة كلمة — فخطأ واحد مضحك في الترجمة قد يسرق رسالتك كلها ويحوّل الفيديو إلى مادة للسخرية — ثم لمسات الهوية: ألوانك وخطوطك في النصوص الظاهرة، وشعارك إن وجد، وصورة مصغّرة صادقة كما تعلمت في الدرس السابق. وأخيرًا صدّر واختبر قبل النشر: شاهد الفيديو كاملًا على هاتفك كأنك مشاهد غريب، واسمعه بلا صوت معتمدًا على الترجمة وحدها، فإن فهمته وأكملته بلا ملل فانشره بثقة.",
        ],
        paragraphsEn: [
          "Good editing begins before filming: good light on your face and clear audio close to the phone make everything after them easier, because no AI fully fixes distant, noisy audio. Film in a quiet place, face a light source, keep the phone close to you, and speak in short clear sentences with brief pauses between them that make cutting easier later. These minutes of preparation save you multiples of them in editing and raise the final quality more than any effect you add later.",
          "Then comes the editing workflow itself: smart silence cutting first to build the structure, then automatic captions whose errors you review word by word — one funny caption mistake can steal your whole message and turn the video into mockery material — then identity touches: your colors and fonts in on-screen text, your logo if you have one, and an honest thumbnail as you learned in the previous lesson. Finally export and test before publishing: watch the whole video on your phone as if you were a stranger, and watch it muted relying on captions alone; if you understood it and finished it without boredom, publish it with confidence.",
        ],
        stepsAr: [
          "حضّر التصوير: إضاءة على وجهك، ومكان هادئ، وهاتف قريب لصوت واضح، وجمل قصيرة بوقفات بينها.",
          "ابدأ بالهوك: ضع النتيجة أو السؤال الأقوى في أول ثلاث ثوانٍ مطابقًا لوعد الصورة المصغّرة.",
          "قصّ الصمت والتردد بأداة ذكية، ثم راجع القصّ يدويًا حتى لا تُبتلع بدايات الكلمات ونهاياتها.",
          "أضف الترجمة النصية التلقائية وراجعها كلمة كلمة، واجعلها كبيرة واضحة بألوان هويتك وخطوطها.",
          "صدّر واختبر على الهاتف بصوت وبلا صوت، ثم انشر وراقب احتفاظ المشاهدين لتتعلم أين يغادرون.",
        ],
        stepsEn: [
          "Prepare the filming: light on your face, a quiet place, the phone close for clear audio, and short sentences with pauses between them.",
          "Start with the hook: put the result or the strongest question in the first three seconds, matching the thumbnail's promise.",
          "Cut silence and hesitation with a smart tool, then review the cuts manually so word beginnings and endings are not swallowed.",
          "Add automatic captions and review them word by word, making them big and clear in your brand colors and fonts.",
          "Export and test on your phone with and without sound, then publish and watch viewer retention to learn where people leave.",
        ],
      },
      {
        headingAr: "تأثيرات ذكية بلا مبالغة، وحقوق تنتبه لها",
        headingEn: "Smart effects without excess, and rights to watch",
        paragraphsAr: [
          "إزالة خلفية الفيديو واستبدالها، والتقريب التلقائي على الوجه، وتتبّع الحركة، وتأثيرات الانتقال الجاهزة: كلها أدوات قوية في محررات الهاتف المجانية، وقيمتها أن تخدم الرسالة لا أن تستعرض نفسها. تأثير واحد في مكانه الصحيح يرفع الاحتراف، وعشرة تأثيرات متنافرة تصرخ بأن صانع الفيديو هاوٍ يكتشف أزرارًا جديدة. القاعدة نفسها التي حكمت الشعارات والمنشورات والصور المصغّرة تحكم الفيديو: احذف بجرأة حتى يبقى الجوهر، فالإيقاع والوضوح والصدق تصنع فيديو يُعاد ويُشارك.",
          "وانتبه لحقوق المواد التي تدخل فيديوك: الموسيقى والمؤثرات والقوالب الجاهزة في الخطط المجانية قد تكون مرخصة لمنصات معينة أو للاستخدام غير التجاري فقط، وبعض القوالب تضيف علامة مائية أو تتطلب اشتراكًا لإزالتها. قبل نشر فيديو يروّج لمنتج أو خدمة مدفوعة، تحقق من ترخيص الموسيقى والقالب في شروط الأداة الحالية، وفضّل مكتبات الصوت المرخصة داخل المنصة نفسها التي ستنشر عليها. بهذا تحمي فيديوك من كتم الصوت أو الحذف، وتحمي نفسك من مطالبات حقوق أنت في غنى عنها.",
        ],
        paragraphsEn: [
          "Video background removal and replacement, automatic face zoom, motion tracking, and ready transition effects are all powerful tools in free phone editors, and their value is serving the message, not showing themselves off. One effect in the right place raises professionalism; ten clashing effects shout that the video maker is an amateur discovering new buttons. The same rule that governed logos, posts, and thumbnails governs video: delete boldly until only the essence remains, because pacing, clarity, and honesty make a video that gets rewatched and shared.",
          "And mind the rights of materials entering your video: music, effects, and ready templates on free plans may be licensed for specific platforms or for non-commercial use only, and some templates add a watermark or require a subscription to remove it. Before publishing a video that promotes a paid product or service, check the music and template license in the tool's current terms, and prefer the licensed audio libraries inside the very platform you will publish on. This protects your video from muting or removal, and protects you from rights claims you do not need.",
        ],
      },
    ],
    pitfallsAr: [
      "بداية بطيئة بمقدمة طويلة قبل القيمة، فيغادر المشاهد قبل أن يصل إلى ما وعدته به الصورة المصغّرة.",
      "نشر الترجمة التلقائية دون مراجعة، فتسرق الأخطاء المضحكة رسالتك وتضعف ثقة الجمهور بك.",
      "مؤثرات وانتقالات مبالغ فيها في كل ثانية، أو موسيقى وقوالب مجانية دون التحقق من ترخيصها للاستخدام التجاري.",
    ],
    pitfallsEn: [
      "A slow start with a long intro before the value, so the viewer leaves before reaching what the thumbnail promised.",
      "Publishing automatic captions without reviewing them, so funny errors steal your message and weaken audience trust in you.",
      "Excessive effects and transitions every second, or free music and templates without checking their license for commercial use.",
    ],
    takeawaysAr: [
      "هوك قوي في أول ثلاث ثوانٍ يطابق وعد الصورة المصغّرة ويفتح فضولًا يكمله الفيديو.",
      "قصّ الصمت والتردد تلقائيًا مع مراجعة يدوية، وإيقاع بصري متجدد يبقي المشاهد للنهاية.",
      "ترجمة نصية كبيرة واضحة تُراجع كلمة كلمة، لأن كثيرين يشاهدون بلا صوت.",
      "تأثيرات تخدم الرسالة بلا مبالغة، وتحقق من تراخيص الموسيقى والقوالب قبل أي نشر تجاري.",
    ],
    takeawaysEn: [
      "A strong hook in the first three seconds that matches the thumbnail's promise and opens curiosity the video completes.",
      "Automatic silence and hesitation cutting with manual review, and renewing visual pacing that keeps the viewer to the end.",
      "Big, clear captions reviewed word by word, because many people watch without sound.",
      "Effects that serve the message without excess, and checking music and template licenses before any commercial publishing.",
    ],
  },
};
