import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Interactive simulation for the first Computer Science Foundations lesson,
 * keyed by `computer-science-foundations/<lesson-slug>` as
 * `getLessonInteractive` expects. It walks one search request down the
 * system layers — user, application, program, operating system, hardware,
 * bits — which is the lesson's core mental model: computation, abstraction,
 * and layers from the bit to the application.
 */
export const computerScienceFoundationsInteractives: Record<
  string,
  LessonInteractive
> = {
  "computer-science-foundations/what-is-computer-science": {
    title: {
      ar: "محاكاة: رحلة سؤال عبر طبقات النظام (Question Journey Through the Layers)",
      en: "Simulation: a question's journey through the system layers",
    },
    intro: {
      ar: "شغّل الرحلة لترى كيف ينزل سؤال بسيط — «ابحث عن كتاب» — من المستخدم عبر التطبيق والبرنامج ونظام التشغيل والعتاد حتى البتات، ثم تصعد النتيجة. وانقر أي طبقة لترى دورها.",
      en: "Play the journey to see how a simple question — 'find a book' — travels down from the user through the application, program, operating system, and hardware to the bits, then the answer climbs back up. Click any layer to see its role.",
    },
    layout: "stack",
    nodes: [
      {
        id: "user",
        label: { ar: "المستخدم والمشكلة (User & Problem)", en: "User & Problem" },
        role: {
          ar: "سؤال بلغة البشر، بلا أي تفاصيل تقنية",
          en: "A question in human language, with no technical detail",
        },
        detail: {
          ar: "تبدأ الحوسبة (Computation) من مشكلة: مكتبة فيها ألف كتاب ونريد عنوانًا واحدًا. الحوسبة هي تحويل المدخلات (العنوان المطلوب) إلى مخرجات (مكان الكتاب) وفق قواعد دقيقة، وعلوم الحاسوب تدرس هذا التحويل نفسه: ما الذي يمكن حسابه، وبأي كلفة؟",
          en: "Computation starts from a problem: a library of a thousand books and we want one title. Computation transforms inputs (the wanted title) into outputs (the book's place) by precise rules, and computer science studies that transformation itself: what can be computed, and at what cost?",
        },
        examples: ["ابحث عن كتاب", "فرز أسماء", "ضغط صورة"],
        hue: 265,
      },
      {
        id: "application",
        label: { ar: "التطبيق (Application)", en: "Application" },
        role: {
          ar: "واجهة بسيطة تخفي كل ما تحتها عنك",
          en: "A simple interface that hides everything below it",
        },
        detail: {
          ar: "هذا هو التجريد (Abstraction): إخفاء التفاصيل خلف واجهة واضحة. تكتب العنوان في خانة بحث وتضغط زرًا، دون أن تعرف شيئًا عن القرص أو الذاكرة أو البتات. كل طبقة في النظام تجريد فوق الطبقة التي تحتها، ولهذا تستطيع استخدام الحاسوب قبل فهم داخله.",
          en: "This is abstraction: hiding detail behind a clear interface. You type the title into a search box and press a button, knowing nothing about the disk, memory, or bits. Every system layer abstracts the one below it, which is why you can use a computer before understanding its insides.",
        },
        examples: ["خانة بحث", "زر «حفظ»", "واجهة (Interface)"],
        hue: 230,
      },
      {
        id: "program",
        label: {
          ar: "البرنامج والخوارزمية (Program & Algorithm)",
          en: "Program & Algorithm",
        },
        role: {
          ar: "الوصفة التي تقرر الخطوات وكلفتها",
          en: "The recipe that decides the steps and their cost",
        },
        detail: {
          ar: "الخوارزمية (Algorithm) وصفة الخطوات مستقلة عن أي لغة أو جهاز، والبرنامج (Program) تحقيقها بلغة يفهمها الحاسوب. بحث كتابًا كتابًا في ألف كتاب قد يكلف ألف خطوة، أما البحث الثنائي في قائمة مرتبة فيقسم النطاق نصفًا كل مرة فيحتاج عشر خطوات فقط: نفس السؤال، وكلفة مختلفة مئة ضعف.",
          en: "An algorithm is the recipe of steps, independent of any language or machine; a program is its realization in a language the computer understands. Checking a thousand books one by one can cost a thousand steps, while binary search in a sorted list halves the range each time and needs only ten: same question, a hundredfold difference in cost.",
        },
        examples: ["بحث ثنائي", "1000 ← 10 خطوات", "Python"],
        hue: 200,
      },
      {
        id: "operating-system",
        label: { ar: "نظام التشغيل (Operating System)", en: "Operating System" },
        role: {
          ar: "المدير الذي يوزع المعالج والذاكرة والملفات",
          en: "The manager that shares the processor, memory, and files",
        },
        detail: {
          ar: "نظام التشغيل (مثل Windows أو Linux أو Android) يدير العتاد نيابة عن كل البرامج: يقرر أي برنامج يعمل الآن، ويحجز له ذاكرة، ويقرأ ملف الكتب من القرص. البرنامج يطلب منه بلغة بسيطة، ولا يخاطب العتاد مباشرة أبدًا — تجريد آخر يحميك من التفاصيل.",
          en: "The operating system (such as Windows, Linux, or Android) manages the hardware for all programs: it decides which program runs now, reserves its memory, and reads the books file from disk. The program asks it in simple terms and never talks to the hardware directly — another abstraction shielding you from detail.",
        },
        examples: ["Windows", "Linux", "Android"],
        hue: 165,
      },
      {
        id: "hardware",
        label: { ar: "المعالج والذاكرة (CPU & Memory)", en: "CPU & Memory" },
        role: {
          ar: "العتاد الذي ينفذ التعليمات فعليًا",
          en: "The hardware that actually executes instructions",
        },
        detail: {
          ar: "المعالج (CPU) ينفذ تعليمات صغيرة جدًا بسرعة هائلة: قارن، اجمع، اقفز. والذاكرة (Memory) تحفظ البيانات التي يعمل عليها الآن، كقائمة الكتب المرتبة. كل خطوة من خوارزمية البحث تصبح هنا مقارنات حقيقية بين أرقام وحروف.",
          en: "The processor (CPU) executes tiny instructions at enormous speed: compare, add, jump. Memory holds the data it is working on now, such as the sorted book list. Every step of the search algorithm becomes real comparisons between numbers and letters here.",
        },
        examples: ["قارن", "اجمع", "اقفز"],
        hue: 120,
      },
      {
        id: "bits",
        label: { ar: "البتات والبوابات (Bits & Logic Gates)", en: "Bits & Logic Gates" },
        role: {
          ar: "القاع: كل شيء أصفار وواحدات",
          en: "The bottom: everything is zeros and ones",
        },
        detail: {
          ar: "البت (Bit) أصغر وحدة معلومات: صفر أو واحد. عناوين الكتب والأرقام والصور والأصوات كلها تُمثَّل في القاع بسلاسل من البتات، والبوابات المنطقية (Logic Gates) دوائر صغيرة تجمعها وتقارنها. من هذه الطبقة الصامتة تُبنى كل الطبقات فوقها، وتصعد النتيجة — «وُجد الكتاب» — إلى المستخدم.",
          en: "A bit is the smallest unit of information: zero or one. Book titles, numbers, images, and sounds are all represented at the bottom as strings of bits, and logic gates are tiny circuits that combine and compare them. Every layer above is built on this silent one, and the result — 'book found' — climbs back up to the user.",
        },
        examples: ["0 / 1", "1010", "بوابة AND"],
        hue: 40,
      },
    ],
    steps: [
      {
        title: { ar: "1 · مشكلة بلغة البشر", en: "1 · A problem in human language" },
        body: {
          ar: "مستخدم يسأل: أين كتاب «الخوارزميات» بين ألف كتاب؟ هذه هي المدخلات، والمطلوب مخرجات: مكان الكتاب.",
          en: "A user asks: where is the book 'Algorithms' among a thousand books? That is the input; the output wanted is the book's place.",
        },
        nodeIndex: 0,
        payload: "ابحث عن كتاب",
      },
      {
        title: { ar: "2 · التطبيق يخفي التفاصيل", en: "2 · The application hides the detail" },
        body: {
          ar: "خانة بحث وزر واحد: التجريد يجعل السؤال سهلًا، وكل التعقيد مخفي في الطبقات تحتها.",
          en: "One search box and one button: abstraction makes asking easy, with all the complexity hidden in the layers below.",
        },
        nodeIndex: 1,
        payload: "بحث →",
      },
      {
        title: { ar: "3 · الخوارزمية تقرر الكلفة", en: "3 · The algorithm decides the cost" },
        body: {
          ar: "البرنامج يبحث ثنائيًا في القائمة المرتبة: كل خطوة تستبعد النصف، فعشر خطوات تكفي بدل ألف.",
          en: "The program searches the sorted list by halving: each step discards half, so ten steps suffice instead of a thousand.",
        },
        nodeIndex: 2,
        payload: "÷2 ÷2 ÷2 …",
      },
      {
        title: { ar: "4 · نظام التشغيل يدير", en: "4 · The operating system manages" },
        body: {
          ar: "يحجز ذاكرة للبرنامج، ويقرأ ملف الكتب، ويمنحه وقتًا على المعالج دون أن يزعج بقية البرامج.",
          en: "It reserves memory for the program, reads the books file, and grants it processor time without disturbing other programs.",
        },
        nodeIndex: 3,
        payload: "ذاكرة + ملف",
      },
      {
        title: { ar: "5 · العتاد ينفذ", en: "5 · The hardware executes" },
        body: {
          ar: "المعالج يقارن العنوان المطلوب بعناوين القائمة في الذاكرة، مقارنة بعد مقارنة، حتى يطابق.",
          en: "The processor compares the wanted title against list titles in memory, comparison after comparison, until it matches.",
        },
        nodeIndex: 4,
        payload: "قارن… قارن…",
      },
      {
        title: { ar: "6 · بتات في القاع، ونتيجة تصعد", en: "6 · Bits at the bottom, answer climbs up" },
        body: {
          ar: "كل مقارنة حدثت أخيرًا بين أصفار وواحدات في بوابات منطقية، ثم صعدت النتيجة عبر الطبقات: «وُجد في الرف 3».",
          en: "Every comparison finally happened between zeros and ones in logic gates, then the result climbed back through the layers: 'found on shelf 3'.",
        },
        nodeIndex: 5,
        payload: "وُجد ✓",
      },
    ],
  },
};
