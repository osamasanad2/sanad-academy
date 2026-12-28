import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every NLP lesson, keyed by lesson slug. */
export const nlpLessonInteractives: Record<string, LessonInteractive> = {
  "natural-language-processing/nlp-what-is-language-text": {
    title: {
      ar: "محاكاة: من معنى الإنسان إلى رموز الحاسوب",
      en: "Simulation: from human meaning to computer symbols",
    },
    intro: {
      ar: "تتبع جملة من شعور الإنسان إلى عدّ الحاسوب، وانقر كل عقدة.",
      en: "Follow a sentence from human feeling to computer counting, clicking each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "human",
        label: { ar: "الإنسان (Human)", en: "Human" },
        role: {
          ar: "يفهم المعنى والشعور",
          en: "Understands meaning and feeling",
        },
        detail: {
          ar: "يقرأ «أحب البرمجة» فيخطر بباله شعور وتجربة وسياق.",
          en: "Reads 'I love programming' and feeling, experience, and context come to mind.",
        },
        examples: ["معنى", "شعور", "سياق"],
        hue: 280,
      },
      {
        id: "text",
        label: { ar: "النص (Text)", en: "Text" },
        role: { ar: "كلمات مكتوبة برموز", en: "Written words in symbols" },
        detail: {
          ar: "حروف ومسافات وعلامات تحمل اللغة مكتوبة.",
          en: "Letters, spaces, and marks carrying written language.",
        },
        examples: ["حروف", "مسافات", "جمل"],
        hue: 240,
      },
      {
        id: "computer",
        label: { ar: "الحاسوب (Computer)", en: "Computer" },
        role: { ar: "يرى رموزًا ويعدّها", en: "Sees symbols and counts them" },
        detail: {
          ar: "يعد الحروف والكلمات بدقة بلا فهم شعور.",
          en: "Counts characters and words precisely without feeling understanding.",
        },
        examples: ["len", "split", "عدّ"],
        hue: 200,
      },
      {
        id: "numbers",
        label: { ar: "الأرقام (Numbers)", en: "Numbers" },
        role: {
          ar: "لغة الحساب والنماذج",
          en: "Language of computation and models",
        },
        detail: {
          ar: "كل مهام NLP تحويل كلمات لأرقام تحفظ المعنى قدر الإمكان.",
          en: "All NLP tasks convert words to numbers preserving meaning as much as possible.",
        },
        examples: ["متجهات", "احتمالات"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · شعور", en: "1 · Feeling" },
        body: {
          ar: "الإنسان يفهم الجملة بمعناها وسياقها.",
          en: "The human understands the sentence by meaning and context.",
        },
        nodeIndex: 0,
        payload: "أحب البرمجة",
      },
      {
        title: { ar: "2 · كتابة", en: "2 · Writing" },
        body: {
          ar: "اللغة تصبح نصًا: حروف ومسافات.",
          en: "Language becomes text: letters and spaces.",
        },
        nodeIndex: 1,
        payload: "نص مكتوب",
      },
      {
        title: { ar: "3 · عدّ", en: "3 · Counting" },
        body: {
          ar: "الحاسوب يقطع ويعد الكلمات والحروف.",
          en: "The computer splits and counts words and characters.",
        },
        nodeIndex: 2,
        payload: "3 كلمات",
      },
      {
        title: { ar: "4 · أرقام", en: "4 · Numbers" },
        body: {
          ar: "العدّ بذرة التحويل الكامل لأرقام ونماذج.",
          en: "Counting is the seed of full conversion to numbers and models.",
        },
        nodeIndex: 3,
        payload: "أرقام",
      },
    ],
  },
  "natural-language-processing/nlp-python-tools-setup": {
    title: {
      ar: "محاكاة: رحلة أول ملف Python",
      en: "Simulation: journey of your first Python file",
    },
    intro: {
      ar: "من كتابة الملف في المحرر إلى تشغيله في الطرفية وظهور النتيجة.",
      en: "From writing the file in the editor to running it in the terminal and seeing the result.",
    },
    layout: "flow",
    nodes: [
      {
        id: "editor",
        label: { ar: "المحرر (Editor)", en: "Editor" },
        role: { ar: "تكتب وتحفظ الملفات", en: "Write and save files" },
        detail: {
          ar: "VS Code مكان كتابة hello.py وحفظه بـCtrl+S.",
          en: "VS Code is where you write hello.py and save with Ctrl+S.",
        },
        examples: ["hello.py", "حفظ"],
        hue: 260,
      },
      {
        id: "terminal",
        label: { ar: "الطرفية (Terminal)", en: "Terminal" },
        role: { ar: "أوامر نصية للحاسوب", en: "Text commands to the computer" },
        detail: {
          ar: "تكتب python hello.py فينفذ الحاسوب أمرك.",
          en: "You type python hello.py and the computer executes your command.",
        },
        examples: ["python", "--version"],
        hue: 220,
      },
      {
        id: "python",
        label: { ar: "Python", en: "Python" },
        role: { ar: "ينفذ الأسطر سطرًا سطرًا", en: "Executes lines one by one" },
        detail: {
          ar: "يقرأ ملفك وينفذ print والمتغيرات والحساب.",
          en: "Reads your file and executes print, variables, and calculation.",
        },
        examples: ["print", "متغيرات"],
        hue: 180,
      },
      {
        id: "venv",
        label: { ar: "البيئة الافتراضية (venv)", en: "Virtual environment" },
        role: {
          ar: "تعزل مكتبات مشروعك",
          en: "Isolates your project's libraries",
        },
        detail: {
          ar: "مجلد خاص بمكتبات الكورس لا تتعارض مع غيره، وpip يثبت فيه.",
          en: "A folder private to course libraries, not clashing with others; pip installs into it.",
        },
        examples: ["venv", "pip"],
        hue: 140,
      },
    ],
    steps: [
      {
        title: { ar: "1 · اكتب", en: "1 · Write" },
        body: {
          ar: "أسطر بسيطة في المحرر ثم حفظ.",
          en: "Simple lines in the editor, then save.",
        },
        nodeIndex: 0,
        payload: "hello.py",
      },
      {
        title: { ar: "2 · شغّل", en: "2 · Run" },
        body: {
          ar: "أمر واحد في الطرفية يشغل الملف.",
          en: "One terminal command runs the file.",
        },
        nodeIndex: 1,
        payload: "python hello.py",
      },
      {
        title: { ar: "3 · نفّذ", en: "3 · Execute" },
        body: {
          ar: "Python ينفذ الأسطر بالترتيب.",
          en: "Python executes lines in order.",
        },
        nodeIndex: 2,
        payload: "تنفيذ",
      },
      {
        title: { ar: "4 · نتيجة", en: "4 · Result" },
        body: {
          ar: "النتيجة تظهر وبيئتك جاهزة للكورس.",
          en: "The result appears and your environment is course-ready.",
        },
        nodeIndex: 3,
        payload: "مرحبًا!",
      },
    ],
  },
  "natural-language-processing/nlp-first-text-processing-python": {
    title: {
      ar: "محاكاة: تعليق فوضوي يتنظف",
      en: "Simulation: a messy review gets cleaned",
    },
    intro: {
      ar: "تتبع تعليقًا عبر أدوات النص والدالة حتى يصبح كلمات نظيفة.",
      en: "Follow a review through string tools and a function until it becomes clean words.",
    },
    layout: "flow",
    nodes: [
      {
        id: "raw",
        label: { ar: "النص الخام (Raw)", en: "Raw text" },
        role: { ar: "مسافات وحروف كبيرة", en: "Spaces and capital letters" },
        detail: {
          ar: "كما كتبه الإنسان بفوضاه الطبيعية.",
          en: "As the human wrote it in natural messiness.",
        },
        examples: ["  Great Product  "],
        hue: 280,
      },
      {
        id: "strip",
        label: { ar: "إزالة المسافات (strip)", en: "strip" },
        role: { ar: "تنظف الطرفين", en: "Cleans both ends" },
        detail: {
          ar: "تزيل مسافات البداية والنهاية الزائدة.",
          en: "Removes extra start and end spaces.",
        },
        examples: ["strip()"],
        hue: 240,
      },
      {
        id: "lower",
        label: { ar: "التصغير (lower)", en: "lower" },
        role: { ar: "توحيد الحروف الإنجليزية", en: "Unifies English letters" },
        detail: {
          ar: "Great وgreat تصبحان شكلًا واحدًا للعدّ.",
          en: "Great and great become one form for counting.",
        },
        examples: ["lower()"],
        hue: 200,
      },
      {
        id: "split",
        label: { ar: "التقطيع (split)", en: "split" },
        role: { ar: "قائمة كلمات جاهزة", en: "Ready word list" },
        detail: {
          ar: "كلمات نظيفة جاهزة للعدّ والتصنيف.",
          en: "Clean words ready for counting and classification.",
        },
        examples: ["split()", "قائمة"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · خام", en: "1 · Raw" },
        body: {
          ar: "تعليق بمسافات زائدة وحروف كبيرة.",
          en: "Review with extra spaces and capitals.",
        },
        nodeIndex: 0,
        payload: "  Great Product  ",
      },
      {
        title: { ar: "2 · نظّف", en: "2 · Clean" },
        body: {
          ar: "strip تزيل مسافات الطرفين.",
          en: "strip removes end spaces.",
        },
        nodeIndex: 1,
        payload: "Great Product",
      },
      {
        title: { ar: "3 · وحّد", en: "3 · Unify" },
        body: {
          ar: "lower تصغر كل الحروف.",
          en: "lower makes all letters small.",
        },
        nodeIndex: 2,
        payload: "great product",
      },
      {
        title: { ar: "4 · قطّع", en: "4 · Split" },
        body: {
          ar: "split تعطي قائمة كلمات نظيفة.",
          en: "split gives a clean word list.",
        },
        nodeIndex: 3,
        payload: "[great, product]",
      },
    ],
  },
  "natural-language-processing/nlp-cleaning-normalizing-text": {
    title: {
      ar: "محاكاة: تطبيع نص عربي مزخرف",
      en: "Simulation: normalizing decorated Arabic text",
    },
    intro: {
      ar: "من تشكيل وهمزات وتطويل وترقيم إلى شكل موحد واحد.",
      en: "From diacritics, hamza, tatweel, and punctuation to one unified form.",
    },
    layout: "flow",
    nodes: [
      {
        id: "decorated",
        label: { ar: "النص المزخرف (Decorated)", en: "Decorated text" },
        role: { ar: "تشكيل وتطويل وهمزات", en: "Diacritics, tatweel, hamza" },
        detail: {
          ar: "أَهلًا بالعالَمِ!!! بأشكال كثيرة لكلمة واحدة.",
          en: "Decorated forms: many shapes for one word.",
        },
        examples: ["تشكيل", "تطويل", "همزة"],
        hue: 280,
      },
      {
        id: "punct",
        label: { ar: "حذف الترقيم (Punctuation)", en: "Punctuation removal" },
        role: {
          ar: "نمط regex بمسافة بديلة",
          en: "Regex pattern with space replacement",
        },
        detail: {
          ar: "العلامات تستبدل بمسافة فلا تلتصق الكلمات.",
          en: "Marks replaced by space so words do not stick.",
        },
        examples: ["re.sub"],
        hue: 240,
      },
      {
        id: "normalize",
        label: { ar: "التطبيع (Normalization)", en: "Normalization" },
        role: {
          ar: "توحيد همزات وحذف تشكيل",
          en: "Unify hamza, remove diacritics",
        },
        detail: {
          ar: "إ أ آ تصبح ا، والتشكيل والتطويل يزولان.",
          en: "Hamza forms become alef; diacritics and tatweel vanish.",
        },
        examples: ["إسلام = اسلام"],
        hue: 200,
      },
      {
        id: "unified",
        label: { ar: "الشكل الموحد (Unified)", en: "Unified form" },
        role: { ar: "كلمة واحدة بشكل واحد", en: "One word, one form" },
        detail: {
          ar: "الحاسوب يرى الكلمة نفسها في كل مرة.",
          en: "The computer sees the same word every time.",
        },
        examples: ["اهلا بالعالم"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · مزخرف", en: "1 · Decorated" },
        body: {
          ar: "نص بأشكال متعددة للكلمة الواحدة.",
          en: "Text with multiple forms of one word.",
        },
        nodeIndex: 0,
        payload: "أَهلًا!!!",
      },
      {
        title: { ar: "2 · ترقيم", en: "2 · Punctuation" },
        body: {
          ar: "العلامات تزول بمسافة بديلة.",
          en: "Marks vanish with space replacement.",
        },
        nodeIndex: 1,
        payload: "أهلا بالعالم",
      },
      {
        title: { ar: "3 · تطبيع", en: "3 · Normalize" },
        body: {
          ar: "همزات توحد وتشكيل يحذف.",
          en: "Hamza unified, diacritics removed.",
        },
        nodeIndex: 2,
        payload: "اهلا بالعالم",
      },
      {
        title: { ar: "4 · موحد", en: "4 · Unified" },
        body: {
          ar: "شكل واحد جاهز للعدّ والمطابقة.",
          en: "One form ready for counting and matching.",
        },
        nodeIndex: 3,
        payload: "شكل موحد",
      },
    ],
  },
  "natural-language-processing/nlp-tokenization-words-subwords": {
    title: {
      ar: "محاكاة: جملة تتقطع رموزًا",
      en: "Simulation: a sentence tokenized",
    },
    intro: {
      ar: "من جملة كاملة إلى كلمات ثم أجزاء كلمات مألوفة.",
      en: "From a whole sentence to words, then familiar subword pieces.",
    },
    layout: "flow",
    nodes: [
      {
        id: "sentence",
        label: { ar: "الجملة (Sentence)", en: "Sentence" },
        role: { ar: "نص متصل بمعنى كامل", en: "Connected text, full meaning" },
        detail: {
          ar: "«والكتابات جديدة» جملة يفهمها الإنسان دفعة واحدة.",
          en: "A sentence a human understands at once.",
        },
        examples: ["جملة"],
        hue: 280,
      },
      {
        id: "words",
        label: { ar: "الكلمات (Words)", en: "Words" },
        role: {
          ar: "قطع بالمسافات والأنماط",
          en: "Split by spaces and patterns",
        },
        detail: {
          ar: "والكتابات كلمة واحدة نادرة بالمسافات.",
          en: "One rare word by space splitting.",
        },
        examples: ["والكتابات"],
        hue: 240,
      },
      {
        id: "clitics",
        label: { ar: "اللواصق (Clitics)", en: "Clitics" },
        role: { ar: "و وال تحمل معنى", en: "و and ال carry meaning" },
        detail: {
          ar: "فصل اللواصق يكشف كلمة كتاب المألوفة.",
          en: "Separating clitics reveals familiar كتاب.",
        },
        examples: ["و", "ال", "كتاب"],
        hue: 200,
      },
      {
        id: "subwords",
        label: { ar: "أجزاء الكلمات (Subwords)", en: "Subwords" },
        role: { ar: "قطع مألوفة لا مجهول", en: "Familiar pieces, no unknown" },
        detail: {
          ar: "ال + كتاب + ات: أي كلمة تتكون من قطع معروفة.",
          en: "Any word built from known pieces.",
        },
        examples: ["ال", "كتاب", "ات"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · جملة", en: "1 · Sentence" },
        body: {
          ar: "نص كامل بمعناه المتصل.",
          en: "Whole text with connected meaning.",
        },
        nodeIndex: 0,
        payload: "والكتابات جديدة",
      },
      {
        title: { ar: "2 · كلمات", en: "2 · Words" },
        body: {
          ar: "قطع بالمسافات يعطي كلمة نادرة.",
          en: "Space splitting gives a rare word.",
        },
        nodeIndex: 1,
        payload: "والكتابات",
      },
      {
        title: { ar: "3 · لواصق", en: "3 · Clitics" },
        body: {
          ar: "فصل و وال يكشف الجذر المألوف.",
          en: "Separating clitics reveals familiar root.",
        },
        nodeIndex: 2,
        payload: "و + ال + كتابات",
      },
      {
        title: { ar: "4 · أجزاء", en: "4 · Pieces" },
        body: {
          ar: "أجزاء مألوفة تغطي أي كلمة جديدة.",
          en: "Familiar pieces cover any new word.",
        },
        nodeIndex: 3,
        payload: "ال + كتاب + ات",
      },
    ],
  },
  "natural-language-processing/nlp-counting-words-vocabulary": {
    title: {
      ar: "محاكاة: من كلمات إلى مفردات مرقمة",
      en: "Simulation: from words to numbered vocabulary",
    },
    intro: {
      ar: "عدّ التكرار وحذف الوقف وبناء قاموس كلمة لرقم.",
      en: "Count frequency, remove stopwords, build a word-to-number dictionary.",
    },
    layout: "flow",
    nodes: [
      {
        id: "tokens",
        label: { ar: "الرموز (Tokens)", en: "Tokens" },
        role: { ar: "كلمات مقطعة جاهزة", en: "Tokenized words ready" },
        detail: {
          ar: "قائمة كلمات من نصوصك بعد التنظيف والتقطيع.",
          en: "Word list from your texts after cleaning and tokenization.",
        },
        examples: ["قائمة كلمات"],
        hue: 280,
      },
      {
        id: "counter",
        label: { ar: "العدّاد (Counter)", en: "Counter" },
        role: { ar: "تكرار كل كلمة", en: "Each word's frequency" },
        detail: {
          ar: "كلمات الموضوع تتكرر وكلمات الوقف تتصدر ضجيجًا.",
          en: "Topic words repeat; stopwords top as noise.",
        },
        examples: ["most_common"],
        hue: 240,
      },
      {
        id: "stopwords",
        label: { ar: "كلمات الوقف (Stopwords)", en: "Stopwords" },
        role: {
          ar: "ضجيج نحوي يحذف بحذر",
          en: "Grammatical noise removed carefully",
        },
        detail: {
          ar: "في ومن وإلى تزول، والنفي لا يبقى.",
          en: "في، من، إلى go; negation لا stays.",
        },
        examples: ["في", "من", "لا تبقى"],
        hue: 200,
      },
      {
        id: "vocab",
        label: { ar: "المفردات (Vocabulary)", en: "Vocabulary" },
        role: { ar: "كل كلمة برقم فريد", en: "Each word a unique number" },
        detail: {
          ar: "جسرك الأول من الكلمات إلى أرقام النماذج.",
          en: "Your first bridge from words to model numbers.",
        },
        examples: ["كلمة: رقم"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · رموز", en: "1 · Tokens" },
        body: {
          ar: "كلمات نظيفة مقطعة من النصوص.",
          en: "Clean tokenized words from texts.",
        },
        nodeIndex: 0,
        payload: "كلمات",
      },
      {
        title: { ar: "2 · عدّ", en: "2 · Count" },
        body: {
          ar: "Counter يكشف الأكثر تكرارًا.",
          en: "Counter reveals most frequent.",
        },
        nodeIndex: 1,
        payload: "تكرارات",
      },
      {
        title: { ar: "3 · رشّح", en: "3 · Filter" },
        body: {
          ar: "وقف يحذف ونفي يبقى.",
          en: "Stopwords removed, negation kept.",
        },
        nodeIndex: 2,
        payload: "كلمات موضوع",
      },
      {
        title: { ar: "4 · رقّم", en: "4 · Number" },
        body: {
          ar: "مفردات مرقمة جاهزة للمتجهات.",
          en: "Numbered vocabulary ready for vectors.",
        },
        nodeIndex: 3,
        payload: "مفردات",
      },
    ],
  },
  "natural-language-processing/nlp-bag-of-words-vectors": {
    title: {
      ar: "محاكاة: نص يصبح متجه أعداد",
      en: "Simulation: text becomes a count vector",
    },
    intro: {
      ar: "من تعليق إلى صف أعداد على مفردات ثابتة.",
      en: "From a review to a row of counts over fixed vocabulary.",
    },
    layout: "flow",
    nodes: [
      {
        id: "review",
        label: { ar: "التعليق (Review)", en: "Review" },
        role: {
          ar: "نص بشري بمعنى وترتيب",
          en: "Human text with meaning and order",
        },
        detail: {
          ar: "«التوصيل سريع والجودة رائعة» بترتيبها الكامل.",
          en: "A review in its full order.",
        },
        examples: ["تعليق"],
        hue: 280,
      },
      {
        id: "vocab",
        label: { ar: "المفردات (Vocabulary)", en: "Vocabulary" },
        role: { ar: "مواضع ثابتة للجميع", en: "Fixed positions for all" },
        detail: {
          ar: "كل كلمة لها موضع معروف في المتجه.",
          en: "Each word has a known vector position.",
        },
        examples: ["مواضع"],
        hue: 240,
      },
      {
        id: "counts",
        label: { ar: "العدّ (Counts)", en: "Counts" },
        role: { ar: "كم مرة ظهرت كل كلمة", en: "How often each word appeared" },
        detail: {
          ar: "نعد كلمات المفردات في التعليق موضعًا موضعًا.",
          en: "Count vocabulary words in the review position by position.",
        },
        examples: ["Counter"],
        hue: 200,
      },
      {
        id: "vector",
        label: { ar: "المتجه (Vector)", en: "Vector" },
        role: { ar: "قائمة أرقام قابلة للحساب", en: "Computable number list" },
        detail: {
          ar: "صف أعداد يقارن ويصنف ويبحث حسابيًا.",
          en: "A count row compared, classified, searched computationally.",
        },
        examples: ["[1, 1, 0, 1]"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تعليق", en: "1 · Review" },
        body: {
          ar: "نص بشري بترتيبه ومعناه.",
          en: "Human text with order and meaning.",
        },
        nodeIndex: 0,
        payload: "تعليق",
      },
      {
        title: { ar: "2 · مفردات", en: "2 · Vocabulary" },
        body: { ar: "مواضع ثابتة متفق عليها.", en: "Agreed fixed positions." },
        nodeIndex: 1,
        payload: "مفردات",
      },
      {
        title: { ar: "3 · عدّ", en: "3 · Count" },
        body: {
          ar: "عدد كل كلمة في موضعها.",
          en: "Each word's count at its position.",
        },
        nodeIndex: 2,
        payload: "أعداد",
      },
      {
        title: { ar: "4 · متجه", en: "4 · Vector" },
        body: {
          ar: "أرقام جاهزة للحساب والمقارنة.",
          en: "Numbers ready for computation and comparison.",
        },
        nodeIndex: 3,
        payload: "متجه",
      },
    ],
  },
  "natural-language-processing/nlp-tfidf-cosine-search": {
    title: {
      ar: "محاكاة: بحث يرتب بالتميز والتشابه",
      en: "Simulation: search ranking by distinctiveness and similarity",
    },
    intro: {
      ar: "سؤال يتحول متجهًا ويقارن بالنصوص ويرتبها.",
      en: "A query becomes a vector, compares with texts, and ranks them.",
    },
    layout: "flow",
    nodes: [
      {
        id: "query",
        label: { ar: "سؤال البحث (Query)", en: "Query" },
        role: { ar: "كلمات مفتاحية قصيرة", en: "Short keywords" },
        detail: {
          ar: "«قهوة عربية» سؤال يبحث عن نصوصه.",
          en: "A query searching for its texts.",
        },
        examples: ["قهوة عربية"],
        hue: 280,
      },
      {
        id: "tfidf",
        label: { ar: "أوزان TF-IDF", en: "TF-IDF weights" },
        role: {
          ar: "مميز يصعد وشائع يهبط",
          en: "Distinctive rises, common drops",
        },
        detail: {
          ar: "قهوة نادرة مميزة وفي شائعة بلا وزن.",
          en: "Coffee rare and distinctive; في common weightless.",
        },
        examples: ["TF", "IDF"],
        hue: 240,
      },
      {
        id: "cosine",
        label: { ar: "تشابه جيب التمام (Cosine)", en: "Cosine similarity" },
        role: { ar: "زاوية بين متجهين", en: "Angle between two vectors" },
        detail: {
          ar: "اتجاه متقارب يعني موضوعًا متقاربًا بعدل الطول.",
          en: "Close direction means close topic, fairly by length.",
        },
        examples: ["0 إلى 1"],
        hue: 200,
      },
      {
        id: "ranking",
        label: { ar: "الترتيب (Ranking)", en: "Ranking" },
        role: { ar: "الأقرب أولًا", en: "Closest first" },
        detail: {
          ar: "نتائج مرتبة بدرجة صلتها بالسؤال.",
          en: "Results ranked by relevance to the query.",
        },
        examples: ["نتائج مرتبة"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · سؤال", en: "1 · Query" },
        body: {
          ar: "كلمات بحث قصيرة من المستخدم.",
          en: "Short search words from user.",
        },
        nodeIndex: 0,
        payload: "قهوة عربية",
      },
      {
        title: { ar: "2 · أوزان", en: "2 · Weights" },
        body: {
          ar: "TF-IDF يبرز الكلمات المميزة.",
          en: "TF-IDF highlights distinctive words.",
        },
        nodeIndex: 1,
        payload: "أوزان",
      },
      {
        title: { ar: "3 · تشابه", en: "3 · Similarity" },
        body: {
          ar: "جيب التمام يقارن كل نص بالسؤال.",
          en: "Cosine compares each text with query.",
        },
        nodeIndex: 2,
        payload: "درجات",
      },
      {
        title: { ar: "4 · ترتيب", en: "4 · Rank" },
        body: { ar: "الأقرب يتصدر النتائج.", en: "Closest tops the results." },
        nodeIndex: 3,
        payload: "نتائج",
      },
    ],
  },
  "natural-language-processing/nlp-ngrams-language-models": {
    title: {
      ar: "محاكاة: نموذج يتنبأ بالكلمة التالية",
      en: "Simulation: a model predicting the next word",
    },
    intro: {
      ar: "عدّ ما يلي كل كلمة واختيار الأرجح احتمالًا.",
      en: "Count what follows each word and choose the likeliest.",
    },
    layout: "flow",
    nodes: [
      {
        id: "corpus",
        label: { ar: "نصوص التدريب (Corpus)", en: "Training corpus" },
        role: { ar: "جمل كثيرة للعدّ", en: "Many sentences for counting" },
        detail: {
          ar: "منها نتعلم ما يصاحب ماذا عادة.",
          en: "From them we learn what usually accompanies what.",
        },
        examples: ["جمل تدريب"],
        hue: 280,
      },
      {
        id: "pairs",
        label: { ar: "أزواج الكلمات (Bigrams)", en: "Bigrams" },
        role: { ar: "كلمة وما يليها", en: "Word and what follows" },
        detail: {
          ar: "أحب تليها البرمجة غالبًا في بياناتنا.",
          en: "أحب is followed by programming mostly in our data.",
        },
        examples: ["أحب البرمجة"],
        hue: 240,
      },
      {
        id: "prob",
        label: { ar: "الاحتمالات (Probabilities)", en: "Probabilities" },
        role: { ar: "حصص المرشحات", en: "Candidates' shares" },
        detail: {
          ar: "البرمجة نصف المرات والقهوة ربعها.",
          en: "Programming half the times, coffee a quarter.",
        },
        examples: ["0.5", "0.25"],
        hue: 200,
      },
      {
        id: "predict",
        label: { ar: "التنبؤ (Prediction)", en: "Prediction" },
        role: { ar: "الأرجح إحصائيًا", en: "Statistically likeliest" },
        detail: {
          ar: "النموذج يراهن على الأعلى احتمالًا لا الصواب المؤكد.",
          en: "Model bets on highest probability, not certain truth.",
        },
        examples: ["البرمجة"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · نصوص", en: "1 · Corpus" },
        body: {
          ar: "جمل تدريب كثيرة للعدّ.",
          en: "Many training sentences for counting.",
        },
        nodeIndex: 0,
        payload: "نصوص",
      },
      {
        title: { ar: "2 · أزواج", en: "2 · Pairs" },
        body: { ar: "عدّ ما يلي كل كلمة.", en: "Count what follows each word." },
        nodeIndex: 1,
        payload: "أزواج",
      },
      {
        title: { ar: "3 · احتمال", en: "3 · Probability" },
        body: { ar: "حصص كل مرشحة تالية.", en: "Each next candidate's share." },
        nodeIndex: 2,
        payload: "احتمالات",
      },
      {
        title: { ar: "4 · تنبؤ", en: "4 · Predict" },
        body: {
          ar: "اختيار الأرجح في البيانات.",
          en: "Choose likeliest in data.",
        },
        nodeIndex: 3,
        payload: "تنبؤ",
      },
    ],
  },
  "natural-language-processing/nlp-text-classification-naive-bayes": {
    title: {
      ar: "محاكاة: تعليق يصنف إيجابيًا أو سلبيًا",
      en: "Simulation: a review classified positive or negative",
    },
    intro: {
      ar: "بصمتا فئتين من التدريب تحسمان تعليقًا جديدًا.",
      en: "Two class fingerprints from training decide a new review.",
    },
    layout: "flow",
    nodes: [
      {
        id: "labeled",
        label: { ar: "بيانات موسومة (Labeled)", en: "Labeled data" },
        role: { ar: "نصوص بفئات معلومة", en: "Texts with known classes" },
        detail: {
          ar: "تعليقات أخبرنا النموذج بإيجابيتها وسلبيتها.",
          en: "Reviews we told the model are positive and negative.",
        },
        examples: ["تدريب", "اختبار محجوب"],
        hue: 280,
      },
      {
        id: "fingerprints",
        label: { ar: "بصمتا الفئتين (Fingerprints)", en: "Class fingerprints" },
        role: {
          ar: "كلمات كل فئة وأعدادها",
          en: "Each class's words and counts",
        },
        detail: {
          ar: "رائع وسريع إيجابيًا، سيئ وبطيء سلبيًا.",
          en: "رائع/سريع positive; سيئ/بطيء negative.",
        },
        examples: ["عدّ كلمات"],
        hue: 240,
      },
      {
        id: "new",
        label: { ar: "تعليق جديد (New)", en: "New review" },
        role: { ar: "لم يره النموذج من قبل", en: "Never seen by model" },
        detail: {
          ar: "نقارن كلماته ببصمتي الفئتين مع تنعيم.",
          en: "Compare its words with both fingerprints with smoothing.",
        },
        examples: ["تعليق جديد"],
        hue: 200,
      },
      {
        id: "decision",
        label: { ar: "القرار (Decision)", en: "Decision" },
        role: { ar: "الفئة الأعلى درجة", en: "Highest-scoring class" },
        detail: {
          ar: "قرار مشروح بالكلمات لا صندوق مغلق.",
          en: "Decision explained by words, not closed box.",
        },
        examples: ["إيجابي", "سلبي"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · موسوم", en: "1 · Labeled" },
        body: {
          ar: "أمثلة تدريب بفئات معلومة.",
          en: "Training examples with known classes.",
        },
        nodeIndex: 0,
        payload: "بيانات",
      },
      {
        title: { ar: "2 · بصمات", en: "2 · Fingerprints" },
        body: {
          ar: "عدّ كلمات كل فئة وحدها.",
          en: "Count each class's words alone.",
        },
        nodeIndex: 1,
        payload: "بصمتان",
      },
      {
        title: { ar: "3 · جديد", en: "3 · New" },
        body: {
          ar: "تعليق لم ير من قبل يقارن.",
          en: "Unseen review compared.",
        },
        nodeIndex: 2,
        payload: "تعليق",
      },
      {
        title: { ar: "4 · قرار", en: "4 · Decide" },
        body: {
          ar: "الأعلى درجة تفوز ويفسر.",
          en: "Highest score wins and explains.",
        },
        nodeIndex: 3,
        payload: "تصنيف",
      },
    ],
  },
  "natural-language-processing/nlp-word-embeddings-meaning": {
    title: {
      ar: "محاكاة: كلمات نقاط في فضاء المعنى",
      en: "Simulation: words as points in meaning space",
    },
    intro: {
      ar: "قهوة قريبة من شاي وبعيدة عن سيارة بمتجهاتها.",
      en: "Coffee close to tea and far from car by their vectors.",
    },
    layout: "flow",
    nodes: [
      {
        id: "context",
        label: { ar: "السياق (Context)", en: "Context" },
        role: { ar: "صحبة الكلمة في الجمل", en: "Word's company in sentences" },
        detail: {
          ar: "قهوة تصاحب فنجان وصباح وسكر في ملايين الجمل.",
          en: "Coffee accompanies cup, morning, sugar in millions of sentences.",
        },
        examples: ["صحبة"],
        hue: 280,
      },
      {
        id: "training",
        label: { ar: "تعلم التضمين (Learning)", en: "Embedding learning" },
        role: { ar: "تنبؤ يعدل المتجهات", en: "Prediction adjusts vectors" },
        detail: {
          ar: "word2vec يخمن ويصحح حتى تستقر المتشابهات متقاربة.",
          en: "word2vec guesses and corrects until similar words settle close.",
        },
        examples: ["word2vec"],
        hue: 240,
      },
      {
        id: "space",
        label: { ar: "فضاء المعنى (Space)", en: "Meaning space" },
        role: { ar: "قرب يعني تشابهًا", en: "Closeness means similarity" },
        detail: {
          ar: "شاي جار قهوة وسيارة بعيدة في الفضاء.",
          en: "Tea neighbors coffee; car is far in space.",
        },
        examples: ["قرب", "بعد"],
        hue: 200,
      },
      {
        id: "search",
        label: { ar: "بحث بالمعنى (Semantic)", en: "Semantic search" },
        role: {
          ar: "مرادفات تتقارب نتائجها",
          en: "Synonyms' results converge",
        },
        detail: {
          ar: "سيارة تجد عربة رغم اختلاف الحروف.",
          en: "سيارة finds عربة despite different letters.",
        },
        examples: ["مرادفات"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · سياق", en: "1 · Context" },
        body: {
          ar: "صحبة الكلمات في نصوص كثيرة.",
          en: "Words' company in many texts.",
        },
        nodeIndex: 0,
        payload: "سياقات",
      },
      {
        title: { ar: "2 · تعلم", en: "2 · Learn" },
        body: {
          ar: "تنبؤ وتصحيح يرتب المتجهات.",
          en: "Prediction and correction arrange vectors.",
        },
        nodeIndex: 1,
        payload: "تضمينات",
      },
      {
        title: { ar: "3 · فضاء", en: "3 · Space" },
        body: {
          ar: "متشابهات متقاربة ومختلفات متباعدة.",
          en: "Similar close, different far.",
        },
        nodeIndex: 2,
        payload: "فضاء معنى",
      },
      {
        title: { ar: "4 · بحث", en: "4 · Search" },
        body: {
          ar: "مرادفات تظهر في نتائج واحدة.",
          en: "Synonyms appear in one results set.",
        },
        nodeIndex: 3,
        payload: "بحث دلالي",
      },
    ],
  },
  "natural-language-processing/nlp-neural-networks-rnn-text": {
    title: {
      ar: "محاكاة: ذاكرة متكررة تقرأ جملة",
      en: "Simulation: recurrent memory reading a sentence",
    },
    intro: {
      ar: "كلمة كلمة تتراكم الذاكرة ثم تذوب البداية.",
      en: "Word by word memory accumulates, then the beginning melts.",
    },
    layout: "flow",
    nodes: [
      {
        id: "word",
        label: { ar: "الكلمة الحالية (Word)", en: "Current word" },
        role: { ar: "تضمين يدخل الخطوة", en: "Embedding entering the step" },
        detail: {
          ar: "كل خطوة كلمة واحدة بترتيب الجملة.",
          en: "Each step one word in sentence order.",
        },
        examples: ["كلمة"],
        hue: 280,
      },
      {
        id: "neuron",
        label: { ar: "الخلية (Neuron)", en: "Neuron" },
        role: { ar: "أوزان ومجموع وتفعيل", en: "Weights, sum, activation" },
        detail: {
          ar: "تحسب إشارة من مداخلها الموزونة.",
          en: "Computes a signal from weighted inputs.",
        },
        examples: ["وزن", "تفعيل"],
        hue: 240,
      },
      {
        id: "memory",
        label: { ar: "الذاكرة (Memory)", en: "Memory" },
        role: { ar: "ملخص ما قرئ حتى الآن", en: "Summary of what was read" },
        detail: {
          ar: "تحمل أثر الكلمات السابقة متناقصًا مع البعد.",
          en: "Carries previous words' effect, fading with distance.",
        },
        examples: ["ملخص"],
        hue: 200,
      },
      {
        id: "forget",
        label: { ar: "النسيان (Forgetting)", en: "Forgetting" },
        role: { ar: "بداية بعيدة تذوب", en: "Distant beginning melts" },
        detail: {
          ar: "بعد كلمات كثيرة يضعف أثر أول الجملة.",
          en: "After many words, sentence start's effect weakens.",
        },
        examples: ["ذوبان"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · كلمة", en: "1 · Word" },
        body: {
          ar: "كلمة حالية تدخل بترتيبها.",
          en: "Current word enters in order.",
        },
        nodeIndex: 0,
        payload: "كلمة",
      },
      {
        title: { ar: "2 · خلية", en: "2 · Neuron" },
        body: {
          ar: "أوزان تحسب إشارة الخطوة.",
          en: "Weights compute step signal.",
        },
        nodeIndex: 1,
        payload: "إشارة",
      },
      {
        title: { ar: "3 · ذاكرة", en: "3 · Memory" },
        body: {
          ar: "ملخص يتراكم كلمة بعد كلمة.",
          en: "Summary accumulates word by word.",
        },
        nodeIndex: 2,
        payload: "ذاكرة",
      },
      {
        title: { ar: "4 · نسيان", en: "4 · Forget" },
        body: {
          ar: "أثر البداية يذوب عبر الطول.",
          en: "Beginning effect melts across length.",
        },
        nodeIndex: 3,
        payload: "نسيان",
      },
    ],
  },
  "natural-language-processing/nlp-attention-mechanism": {
    title: {
      ar: "محاكاة: ضمير ينظر إلى مرجعه",
      en: "Simulation: a pronoun looks at its referent",
    },
    intro: {
      ar: "هو يوزع انتباهه فيأخذ معظم معلومته من المدير.",
      en: "He distributes attention, taking most information from the manager.",
    },
    layout: "flow",
    nodes: [
      {
        id: "query",
        label: { ar: "الاستعلام (Query)", en: "Query" },
        role: { ar: "ما الذي أبحث عنه؟", en: "What am I looking for?" },
        detail: {
          ar: "سؤال كلمة هو عن مرجعها في الجملة.",
          en: "He's question about its referent in the sentence.",
        },
        examples: ["بحث"],
        hue: 280,
      },
      {
        id: "keys",
        label: { ar: "المفاتيح (Keys)", en: "Keys" },
        role: { ar: "ما الذي نمثله؟", en: "What do we represent?" },
        detail: {
          ar: "كل كلمة تعلن هويتها للمطابقة.",
          en: "Each word announces its identity for matching.",
        },
        examples: ["إعلان"],
        hue: 240,
      },
      {
        id: "weights",
        label: { ar: "الأوزان (Weights)", en: "Weights" },
        role: {
          ar: "حصص اهتمام مجموعها واحد",
          en: "Interest shares summing to one",
        },
        detail: {
          ar: "المدير يأخذ الحصة الكبرى من انتباه هو.",
          en: "Manager takes the largest share of he's attention.",
        },
        examples: ["softmax"],
        hue: 200,
      },
      {
        id: "mix",
        label: { ar: "المزيج (Mix)", en: "Mix" },
        role: {
          ar: "تمثيل جديد بسياقه",
          en: "New representation with context",
        },
        detail: {
          ar: "هو يصبح حاملًا معنى المدير في تمثيله.",
          en: "He becomes carrying manager's meaning in its representation.",
        },
        examples: ["مزيج موزون"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · سؤال", en: "1 · Query" },
        body: { ar: "هو يبحث عن مرجعه.", en: "He searches for its referent." },
        nodeIndex: 0,
        payload: "استعلام",
      },
      {
        title: { ar: "2 · مفاتيح", en: "2 · Keys" },
        body: { ar: "الكلمات تعلن هوياتها.", en: "Words announce identities." },
        nodeIndex: 1,
        payload: "مفاتيح",
      },
      {
        title: { ar: "3 · أوزان", en: "3 · Weights" },
        body: {
          ar: "اهتمام يوزع حصصًا بمجموع واحد.",
          en: "Interest distributed in shares summing to one.",
        },
        nodeIndex: 2,
        payload: "أوزان",
      },
      {
        title: { ar: "4 · مزيج", en: "4 · Mix" },
        body: {
          ar: "تمثيل هو يأخذ معنى المدير.",
          en: "He's representation takes manager's meaning.",
        },
        nodeIndex: 3,
        payload: "تمثيل جديد",
      },
    ],
  },
  "natural-language-processing/nlp-transformers-bert-gpt": {
    title: {
      ar: "محاكاة: مشفر يفهم ومفكك يولد",
      en: "Simulation: encoder understands, decoder generates",
    },
    intro: {
      ar: "BERT يخمن مخفيًا بسياق ثنائي وGPT يتنبأ بالتالي.",
      en: "BERT guesses masked with bidirectional context; GPT predicts next.",
    },
    layout: "flow",
    nodes: [
      {
        id: "tokens",
        label: { ar: "الرموز والمواضع (Tokens)", en: "Tokens and positions" },
        role: {
          ar: "أجزاء كلمات بترتيب معلوم",
          en: "Subwords with known order",
        },
        detail: {
          ar: "تضمينات زائد ترميز موضع يعلم النموذج الترتيب.",
          en: "Embeddings plus position encoding teaching order.",
        },
        examples: ["رموز", "مواضع"],
        hue: 280,
      },
      {
        id: "encoder",
        label: { ar: "المشفر BERT", en: "BERT encoder" },
        role: { ar: "يقرأ يمينًا ويسارًا", en: "Reads right and left" },
        detail: {
          ar: "يخمن كلمة مخفية من سياقها الثنائي فيفهم.",
          en: "Guesses masked word from bidirectional context, understanding.",
        },
        examples: ["فهم", "تصنيف"],
        hue: 240,
      },
      {
        id: "decoder",
        label: { ar: "المفكك GPT", en: "GPT decoder" },
        role: { ar: "يولد رمزًا بعد رمز", en: "Generates token after token" },
        detail: {
          ar: "يتنبأ بالتالي ناظرًا لما سبقه فقط فيكتب ويحاور.",
          en: "Predicts next looking only at past, writing and conversing.",
        },
        examples: ["توليد", "محادثة"],
        hue: 200,
      },
      {
        id: "finetune",
        label: { ar: "الضبط الدقيق (Fine-tuning)", en: "Fine-tuning" },
        role: {
          ar: "تخصص بمهمتك القليلة",
          en: "Specialize with your little task data",
        },
        detail: {
          ar: "فهم لغة عام جاهز زائد أمثلة مهمتك الموسومة.",
          en: "Ready general language understanding plus your labeled task examples.",
        },
        examples: ["تخصص"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · رموز", en: "1 · Tokens" },
        body: {
          ar: "أجزاء كلمات بمواضع معلومة.",
          en: "Subwords with known positions.",
        },
        nodeIndex: 0,
        payload: "رموز",
      },
      {
        title: { ar: "2 · فهم", en: "2 · Understand" },
        body: {
          ar: "مشفر يقرأ السياق الثنائي.",
          en: "Encoder reads bidirectional context.",
        },
        nodeIndex: 1,
        payload: "BERT",
      },
      {
        title: { ar: "3 · توليد", en: "3 · Generate" },
        body: {
          ar: "مفكك يتنبأ رمزًا بعد رمز.",
          en: "Decoder predicts token after token.",
        },
        nodeIndex: 2,
        payload: "GPT",
      },
      {
        title: { ar: "4 · تخصص", en: "4 · Specialize" },
        body: { ar: "ضبط دقيق على مهمتك.", en: "Fine-tune on your task." },
        nodeIndex: 3,
        payload: "نموذج متخصص",
      },
    ],
  },
  "natural-language-processing/nlp-pretrained-models-huggingface": {
    title: {
      ar: "محاكاة: خط أنابيب نموذج جاهز",
      en: "Simulation: ready model pipeline",
    },
    intro: {
      ar: "مهمة تسمى ونص يدخل ونتيجة بدرجة ثقة تخرج.",
      en: "A task named, text enters, result with confidence exits.",
    },
    layout: "flow",
    nodes: [
      {
        id: "task",
        label: { ar: "المهمة (Task)", en: "Task" },
        role: {
          ar: "تصنيف أو ترجمة أو تلخيص",
          en: "Classification, translation, summary",
        },
        detail: {
          ar: "تسمي المهمة فيجهز خط الأنابيب نموذجها ومقطعها.",
          en: "Name the task; pipeline prepares its model and tokenizer.",
        },
        examples: ["sentiment"],
        hue: 280,
      },
      {
        id: "model",
        label: { ar: "النموذج الجاهز (Model)", en: "Ready model" },
        role: {
          ar: "مدرب مسبقًا على نصوص هائلة",
          en: "Pretrained on huge texts",
        },
        detail: {
          ar: "يختار بلغة وحجم وترخيص يناسبك وبطاقة تقرأ.",
          en: "Chosen by language, size, license fitting you; card read.",
        },
        examples: ["بطاقة نموذج"],
        hue: 240,
      },
      {
        id: "result",
        label: { ar: "النتيجة (Result)", en: "Result" },
        role: { ar: "وسم ودرجة ثقة", en: "Label and confidence score" },
        detail: {
          ar: "درجة تقدير لا ضمان صواب، وعتبتك تقرر المراجعة.",
          en: "Score is estimate, not correctness guarantee; your threshold decides review.",
        },
        examples: ["label", "score"],
        hue: 200,
      },
      {
        id: "trial",
        label: { ar: "التجربة (Trial)", en: "Trial" },
        role: {
          ar: "عينتك الحقيقية هي الحكم",
          en: "Your real sample is the judge",
        },
        detail: {
          ar: "قارن بخط أساس على لهجتك ومجالك قبل الاعتماد.",
          en: "Compare with baseline on your dialect and domain before adopting.",
        },
        examples: ["عينة حقيقية"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · مهمة", en: "1 · Task" },
        body: { ar: "تسمية المهمة المطلوبة.", en: "Name the required task." },
        nodeIndex: 0,
        payload: "مهمة",
      },
      {
        title: { ar: "2 · نموذج", en: "2 · Model" },
        body: {
          ar: "نموذج جاهز يجهز بمقطعه.",
          en: "Ready model prepared with tokenizer.",
        },
        nodeIndex: 1,
        payload: "نموذج",
      },
      {
        title: { ar: "3 · نتيجة", en: "3 · Result" },
        body: {
          ar: "وسم ودرجة ثقة منظمة.",
          en: "Structured label and confidence.",
        },
        nodeIndex: 2,
        payload: "نتيجة",
      },
      {
        title: { ar: "4 · تجربة", en: "4 · Trial" },
        body: {
          ar: "عينتك تحكم قبل الاعتماد.",
          en: "Your sample judges before adoption.",
        },
        nodeIndex: 3,
        payload: "حكم",
      },
    ],
  },
  "natural-language-processing/nlp-ner-pos-sentiment-tasks": {
    title: {
      ar: "محاكاة: ثلاث مهام على جملة واحدة",
      en: "Simulation: three tasks on one sentence",
    },
    intro: {
      ar: "مشاعر وكيانات ووسم نحوي يستخرجون من نفس النص.",
      en: "Sentiment, entities, and POS tagging extract from the same text.",
    },
    layout: "flow",
    nodes: [
      {
        id: "text",
        label: { ar: "النص (Text)", en: "Text" },
        role: {
          ar: "رسالة عميل حقيقية الشكل",
          en: "Realistic customer message",
        },
        detail: {
          ar: "«طلب أحمد من القاهرة والخدمة رائعة» جملة واحدة.",
          en: "One sentence with name, city, and feeling.",
        },
        examples: ["رسالة"],
        hue: 280,
      },
      {
        id: "sentiment",
        label: { ar: "المشاعر (Sentiment)", en: "Sentiment" },
        role: {
          ar: "إيجابي بنفي ومكثفات",
          en: "Positive with negation and intensifiers",
        },
        detail: {
          ar: "رائعة ترفع الدرجة ولا تقلبها عند النفي.",
          en: "رائعة raises score; negation flips it.",
        },
        examples: ["درجة شعور"],
        hue: 240,
      },
      {
        id: "ner",
        label: { ar: "الكيانات (NER)", en: "Entities" },
        role: { ar: "أحمد شخص والقاهرة مدينة", en: "Ahmed person, Cairo city" },
        detail: {
          ar: "أسماء وأنواعها بقوائم وأنماط ونماذج سياق.",
          en: "Names and types by lists, patterns, contextual models.",
        },
        examples: ["شخص", "مدينة"],
        hue: 200,
      },
      {
        id: "pos",
        label: { ar: "الوسم النحوي (POS)", en: "POS tagging" },
        role: {
          ar: "اسم وفعل وصفة وحرف",
          en: "Noun, verb, adjective, particle",
        },
        detail: {
          ar: "بنية الجملة تصنف كلمة كلمة.",
          en: "Sentence structure classified word by word.",
        },
        examples: ["اسم", "فعل"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · نص", en: "1 · Text" },
        body: {
          ar: "رسالة واحدة بمعانٍ متعددة.",
          en: "One message, multiple meanings.",
        },
        nodeIndex: 0,
        payload: "رسالة",
      },
      {
        title: { ar: "2 · مشاعر", en: "2 · Sentiment" },
        body: {
          ar: "درجة شعور بنفي ومكثفات.",
          en: "Feeling score with negation and intensifiers.",
        },
        nodeIndex: 1,
        payload: "إيجابي",
      },
      {
        title: { ar: "3 · كيانات", en: "3 · Entities" },
        body: {
          ar: "أسماء وأنواعها تستخرج.",
          en: "Names and types extracted.",
        },
        nodeIndex: 2,
        payload: "أحمد، القاهرة",
      },
      {
        title: { ar: "4 · وسم", en: "4 · Tag" },
        body: {
          ar: "كل كلمة بوسمها النحوي.",
          en: "Each word with grammatical tag.",
        },
        nodeIndex: 3,
        payload: "وسوم",
      },
    ],
  },
  "natural-language-processing/nlp-translation-summarization-qa-rag": {
    title: {
      ar: "محاكاة: سؤال يسترجع مصدره ويجيب منه",
      en: "Simulation: a question retrieves its source and answers from it",
    },
    intro: {
      ar: "RAG يبحث في مصادرك أولًا ثم يولد مقيدًا بها ومسندًا.",
      en: "RAG searches your sources first, then generates constrained and cited.",
    },
    layout: "flow",
    nodes: [
      {
        id: "question",
        label: { ar: "السؤال (Question)", en: "Question" },
        role: { ar: "استفسار عميل حقيقي", en: "Real customer inquiry" },
        detail: {
          ar: "«ما سياسة الاسترجاع؟» يحتاج مصدرًا موثوقًا لا ذاكرة نموذج.",
          en: "Needs a trusted source, not model memory.",
        },
        examples: ["سؤال"],
        hue: 280,
      },
      {
        id: "retrieve",
        label: { ar: "الاسترجاع (Retrieval)", en: "Retrieval" },
        role: {
          ar: "أقرب فقرات مصدر معنى",
          en: "Meaning-closest source paragraphs",
        },
        detail: {
          ar: "تضمينات تبحث في مستنداتك عن الأقرب للسؤال.",
          en: "Embeddings search your documents for closest to question.",
        },
        examples: ["فقرات"],
        hue: 240,
      },
      {
        id: "generate",
        label: {
          ar: "التوليد المقيد (Generation)",
          en: "Constrained generation",
        },
        role: { ar: "إجابة من المصدر فقط", en: "Answer from source only" },
        detail: {
          ar: "النموذج يصيغ من الفقرات المسترجعة لا من ذاكرته.",
          en: "Model phrases from retrieved paragraphs, not its memory.",
        },
        examples: ["صياغة"],
        hue: 200,
      },
      {
        id: "cite",
        label: { ar: "الإسناد (Citation)", en: "Citation" },
        role: { ar: "مصدر معروض مع الإجابة", en: "Source shown with answer" },
        detail: {
          ar: "القارئ يتحقق، وغياب المصدر يعني لا أعرف.",
          en: "Reader verifies; absent source means I do not know.",
        },
        examples: ["مصدر"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · سؤال", en: "1 · Question" },
        body: {
          ar: "استفسار يحتاج مصدرًا موثوقًا.",
          en: "Inquiry needing trusted source.",
        },
        nodeIndex: 0,
        payload: "سؤال",
      },
      {
        title: { ar: "2 · استرجع", en: "2 · Retrieve" },
        body: {
          ar: "أقرب فقرات مصادرك معنى.",
          en: "Meaning-closest source paragraphs.",
        },
        nodeIndex: 1,
        payload: "فقرات",
      },
      {
        title: { ar: "3 · ولّد", en: "3 · Generate" },
        body: {
          ar: "صياغة مقيدة بالمسترجع فقط.",
          en: "Phrasing constrained to retrieved only.",
        },
        nodeIndex: 2,
        payload: "إجابة",
      },
      {
        title: { ar: "4 · أسند", en: "4 · Cite" },
        body: {
          ar: "مصدر معروض للتحقق.",
          en: "Source shown for verification.",
        },
        nodeIndex: 3,
        payload: "إسناد",
      },
    ],
  },
  "natural-language-processing/nlp-evaluation-metrics": {
    title: {
      ar: "محاكاة: تنبؤات تتحول مقاييس صادقة",
      en: "Simulation: predictions become honest metrics",
    },
    intro: {
      ar: "مصفوفة ارتباك تولد دقة وضبطًا واستدعاء وF1.",
      en: "Confusion matrix births accuracy, precision, recall, and F1.",
    },
    layout: "flow",
    nodes: [
      {
        id: "truth",
        label: { ar: "الصواب (Truth)", en: "Truth" },
        role: { ar: "فئات حقيقية محجوبة", en: "Held-out true classes" },
        detail: {
          ar: "عينة اختبار لم يلمسها التدريب ولا الضبط.",
          en: "Test sample untouched by training or tuning.",
        },
        examples: ["اختبار محجوب"],
        hue: 280,
      },
      {
        id: "matrix",
        label: { ar: "المصفوفة (Matrix)", en: "Matrix" },
        role: {
          ar: "أربع خانات خطأ وصواب",
          en: "Four error and correct cells",
        },
        detail: {
          ar: "إيجابي صحيح وكاذب وسلبي كاذب وصحيح.",
          en: "True/false positive and false/true negative.",
        },
        examples: ["TP", "FP", "FN", "TN"],
        hue: 240,
      },
      {
        id: "metrics",
        label: { ar: "المقاييس (Metrics)", en: "Metrics" },
        role: {
          ar: "دقة وضبط واستدعاء وF1",
          en: "Accuracy, precision, recall, F1",
        },
        detail: {
          ar: "كل مقياس يجيب سؤال خطأ مختلفًا.",
          en: "Each metric answers a different error question.",
        },
        examples: ["Precision", "Recall"],
        hue: 200,
      },
      {
        id: "baseline",
        label: { ar: "خط الأساس (Baseline)", en: "Baseline" },
        role: { ar: "أغلبية أو قواعد بسيطة", en: "Majority or simple rules" },
        detail: {
          ar: "نموذج لا يهزم أساسه لا يستحق كلفته.",
          en: "Model not beating its baseline does not deserve its cost.",
        },
        examples: ["مقارنة"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · صواب", en: "1 · Truth" },
        body: {
          ar: "فئات اختبار محجوبة صادقة.",
          en: "Honest held-out test classes.",
        },
        nodeIndex: 0,
        payload: "صواب",
      },
      {
        title: { ar: "2 · مصفوفة", en: "2 · Matrix" },
        body: {
          ar: "خانات صواب وخطأ أربع.",
          en: "Four correct and error cells.",
        },
        nodeIndex: 1,
        payload: "مصفوفة",
      },
      {
        title: { ar: "3 · مقاييس", en: "3 · Metrics" },
        body: {
          ar: "أرقام تكشف نوعي الخطأ.",
          en: "Numbers revealing both error types.",
        },
        nodeIndex: 2,
        payload: "مقاييس",
      },
      {
        title: { ar: "4 · أساس", en: "4 · Baseline" },
        body: {
          ar: "مقارنة بأبسط منافس.",
          en: "Comparison with simplest competitor.",
        },
        nodeIndex: 3,
        payload: "حكم",
      },
    ],
  },
  "natural-language-processing/nlp-bias-ethics-privacy-safety": {
    title: {
      ar: "محاكاة: فحص عادل قبل الإطلاق",
      en: "Simulation: fair audit before launch",
    },
    intro: {
      ar: "أداء منفصل لكل لهجة وإخفاء هوية وإشراف بشري.",
      en: "Separate performance per dialect, anonymization, and human oversight.",
    },
    layout: "flow",
    nodes: [
      {
        id: "groups",
        label: { ar: "المجموعات (Groups)", en: "Groups" },
        role: { ar: "لهجات وفئات متنوعة", en: "Diverse dialects and groups" },
        detail: {
          ar: "عملاؤك ليسوا متوسطًا واحدًا بل بشر متنوعون.",
          en: "Your customers are not one average but diverse people.",
        },
        examples: ["لهجات"],
        hue: 280,
      },
      {
        id: "audit",
        label: { ar: "الفحص المنفصل (Audit)", en: "Separate audit" },
        role: { ar: "دقة كل مجموعة وحدها", en: "Each group's accuracy alone" },
        detail: {
          ar: "انهيار لهجة يظهر خلف متوسط جميل.",
          en: "Dialect collapse appears behind beautiful average.",
        },
        examples: ["قياس منفصل"],
        hue: 240,
      },
      {
        id: "privacy",
        label: { ar: "الخصوصية (Privacy)", en: "Privacy" },
        role: {
          ar: "إخفاء هوية وتقليل وتشفير",
          en: "Anonymization, minimization, encryption",
        },
        detail: {
          ar: "أسماء وأرقام وبريد تستبدل بوسوم عامة.",
          en: "Names, numbers, emails replaced by generic tags.",
        },
        examples: ["[اسم]", "[رقم]"],
        hue: 200,
      },
      {
        id: "oversight",
        label: { ar: "الإشراف البشري (Oversight)", en: "Human oversight" },
        role: {
          ar: "مراجعة وتصعيد ومسؤولية",
          en: "Review, escalation, responsibility",
        },
        detail: {
          ar: "حالات حساسة لإنسان مسؤول ومسار شكوى واضح.",
          en: "Sensitive cases to a responsible human and clear complaint path.",
        },
        examples: ["تصعيد"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · مجموعات", en: "1 · Groups" },
        body: {
          ar: "بشر متنوعون لا متوسط واحد.",
          en: "Diverse people, not one average.",
        },
        nodeIndex: 0,
        payload: "مجموعات",
      },
      {
        title: { ar: "2 · فحص", en: "2 · Audit" },
        body: {
          ar: "دقة كل مجموعة على حدة.",
          en: "Each group's accuracy separately.",
        },
        nodeIndex: 1,
        payload: "فجوات",
      },
      {
        title: { ar: "3 · خصوصية", en: "3 · Privacy" },
        body: {
          ar: "معرفات تخفى قبل المعالجة.",
          en: "Identifiers anonymized before processing.",
        },
        nodeIndex: 2,
        payload: "نص آمن",
      },
      {
        title: { ar: "4 · إشراف", en: "4 · Oversight" },
        body: {
          ar: "إنسان مسؤول ومسار تصعيد.",
          en: "Responsible human and escalation path.",
        },
        nodeIndex: 3,
        payload: "مسؤولية",
      },
    ],
  },
  "natural-language-processing/nlp-production-pipeline-monitoring": {
    title: {
      ar: "محاكاة: نظام حي يراقب وينذر",
      en: "Simulation: a live system monitors and alerts",
    },
    intro: {
      ar: "خط معالجة بسجل وعتبة ومراقبة انحراف أسبوعية.",
      en: "Pipeline with log, threshold, and weekly drift monitoring.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pipeline",
        label: { ar: "خط المعالجة (Pipeline)", en: "Pipeline" },
        role: { ar: "مراحل واضحة مختبرة", en: "Clear tested stages" },
        detail: {
          ar: "استقبال وتنظيف ونموذج وقرار وسجل.",
          en: "Receive, clean, model, decision, log.",
        },
        examples: ["مراحل"],
        hue: 280,
      },
      {
        id: "threshold",
        label: { ar: "عتبة المراجعة (Threshold)", en: "Review threshold" },
        role: { ar: "متردد لإنسان", en: "Hesitant to a human" },
        detail: {
          ar: "ثقة منخفضة تعني مراجعة لا ادعاء آليًا.",
          en: "Low confidence means review, not automatic claim.",
        },
        examples: ["مراجعة"],
        hue: 240,
      },
      {
        id: "monitor",
        label: { ar: "المراقبة (Monitoring)", en: "Monitoring" },
        role: { ar: "دقة حديثة أسبوعية", en: "Weekly recent accuracy" },
        detail: {
          ar: "عينات موسومة حديثة نبض النظام الحقيقي.",
          en: "Recent labeled samples are the system's true pulse.",
        },
        examples: ["نبض"],
        hue: 200,
      },
      {
        id: "drift",
        label: { ar: "الانحراف والتراجع (Drift)", en: "Drift and rollback" },
        role: { ar: "تنبيه وتشخيص وتراجع", en: "Alert, diagnosis, rollback" },
        detail: {
          ar: "هبوط الدقة ينذر، وتشخيص قبل إعادة تدريب أو تراجع.",
          en: "Accuracy drop alerts; diagnose before retraining or rollback.",
        },
        examples: ["تنبيه"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · خط", en: "1 · Pipeline" },
        body: {
          ar: "مراحل واضحة من الاستقبال للسجل.",
          en: "Clear stages from reception to log.",
        },
        nodeIndex: 0,
        payload: "نظام حي",
      },
      {
        title: { ar: "2 · عتبة", en: "2 · Threshold" },
        body: { ar: "متردد يراجع بشريًا.", en: "Hesitant reviewed by human." },
        nodeIndex: 1,
        payload: "مراجعة",
      },
      {
        title: { ar: "3 · مراقبة", en: "3 · Monitor" },
        body: { ar: "دقة حديثة كل أسبوع.", en: "Recent accuracy every week." },
        nodeIndex: 2,
        payload: "نبض",
      },
      {
        title: { ar: "4 · انحراف", en: "4 · Drift" },
        body: {
          ar: "تنبيه وتشخيص وتراجع جاهز.",
          en: "Alert, diagnosis, ready rollback.",
        },
        nodeIndex: 3,
        payload: "استجابة",
      },
    ],
  },
  "natural-language-processing/nlp-capstone-support-inbox": {
    title: {
      ar: "محاكاة: رسالة دعم تفرز بمسؤولية",
      en: "Simulation: a support message triaged responsibly",
    },
    intro: {
      ar: "تنظيف وتصنيف ثنائي اللغة وعتبة وسجل وتصعيد.",
      en: "Cleaning, bilingual classification, threshold, log, and escalation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "inbox",
        label: { ar: "صندوق الوارد (Inbox)", en: "Inbox" },
        role: {
          ar: "رسائل عربية وإنجليزية",
          en: "Arabic and English messages",
        },
        detail: {
          ar: "شكاوى واستفسارات وعاجل بلهجات وأخطاء واقعية.",
          en: "Complaints, inquiries, urgent with realistic dialects and errors.",
        },
        examples: ["رسائل"],
        hue: 280,
      },
      {
        id: "triage",
        label: { ar: "الفرز (Triage)", en: "Triage" },
        role: {
          ar: "درجات فئات باللغتين",
          en: "Class scores in both languages",
        },
        detail: {
          ar: "كلمات مفتاحية خط أساس شفاف مقاس أولًا.",
          en: "Keywords: transparent measured baseline first.",
        },
        examples: ["عاجل", "شكوى", "استفسار"],
        hue: 240,
      },
      {
        id: "review",
        label: {
          ar: "المراجعة والتصعيد (Review)",
          en: "Review and escalation",
        },
        role: {
          ar: "متردد وعاجل لإنسان",
          en: "Hesitant and urgent to a human",
        },
        detail: {
          ar: "غياب دليل أو تعادل يعني مراجعة لا ادعاء.",
          en: "Absent evidence or tie means review, not claim.",
        },
        examples: ["تصعيد"],
        hue: 200,
      },
      {
        id: "evaluate",
        label: { ar: "التقييم والبطاقة (Evaluate)", en: "Evaluate and card" },
        role: {
          ar: "منفصل لغة وحدود معلنة",
          en: "Separate per language, declared limits",
        },
        detail: {
          ar: "روبرك مئة وبطاقة أخلاقي ومراقبة انحراف.",
          en: "Hundred-point rubric, ethics card, drift monitoring.",
        },
        examples: ["روبرك 100"],
        hue: 160,
      },
    ],
    steps: [
      {
        title: { ar: "1 · وارد", en: "1 · Inbox" },
        body: {
          ar: "رسائل ثنائية اللغة واقعية.",
          en: "Realistic bilingual messages.",
        },
        nodeIndex: 0,
        payload: "رسالة",
      },
      {
        title: { ar: "2 · فرز", en: "2 · Triage" },
        body: {
          ar: "درجات فئات وقرار مشروح.",
          en: "Class scores and explained decision.",
        },
        nodeIndex: 1,
        payload: "قرار",
      },
      {
        title: { ar: "3 · تصعيد", en: "3 · Escalate" },
        body: {
          ar: "متردد وعاجل لمسؤول بشري.",
          en: "Hesitant and urgent to human responsible.",
        },
        nodeIndex: 2,
        payload: "مراجعة",
      },
      {
        title: { ar: "4 · تقييم", en: "4 · Evaluate" },
        body: {
          ar: "قياس منفصل وبطاقة حدود.",
          en: "Separate measurement and limits card.",
        },
        nodeIndex: 3,
        payload: "مشروع موثق",
      },
    ],
  },
};
