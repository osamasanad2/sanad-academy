import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations: token flow, BPE, attention, pretraining, KV cache, sampling, capstone. */
export const transformersLlmsLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "transformers-llms/what-is-a-language-model-next-token": {
    title: {
      ar: "محاكاة: من رمز إلى رمز تالٍ (Token to Next Token)",
      en: "Simulation: from token to next token",
    },
    intro: {
      ar: "تابع جملة عربية في رحلتها داخل النموذج: تقطيع إلى رموز، تضمين إلى متجهات، انتباه يخلط السياق، احتمالات للرمز التالي، اختيار ثم إعادة إدخال حتى يكتمل المعنى.",
      en: "Follow an Arabic sentence through the model: tokenization, embedding into vectors, attention mixing context, next-token probabilities, selection and feed-back until meaning completes.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "نص المدخل (Input Text)",
          en: "Input text",
        },
        role: {
          ar: "جملة ناقصة تنتظر إكمالًا",
          en: "Unfinished sentence awaiting completion",
        },
        detail: {
          ar: "يبدأ كل شيء بنص بشري: «شربت في الصباح كوبًا من» وسؤال ضمني واحد: ما الرمز التالي الأرجح؟",
          en: "It all starts with human text and one implicit question: what is the most probable next token?",
        },
        examples: ["كوبًا من", "..."],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "التقطيع (Tokenization)",
          en: "Tokenization",
        },
        role: {
          ar: "النص يصبح أرقام رموز",
          en: "Text becomes token ids",
        },
        detail: {
          ar: "المقطّع BPE يحول الكلمات إلى قطع دون كلمية مرقمة من مفردات ثابتة يستطيع النموذج معالجتها حسابيًا.",
          en: "The BPE tokenizer converts words into numbered subword pieces from a fixed vocabulary the model can process computationally.",
        },
        examples: ["شربت", "كوب", "ا"],
        hue: 235,
      },
      {
        id: "node-3",
        label: {
          ar: "التضمين والموضع (Embedding + Position)",
          en: "Embedding + position",
        },
        role: {
          ar: "كل رمز متجه وبصمة موضع",
          en: "Each token a vector plus position fingerprint",
        },
        detail: {
          ar: "رقم الرمز يختار متجهًا متعلمًا من جدول التضمين وتضاف بصمة موضعه، فيدخل المعنى والترتيب معًا.",
          en: "The token id selects a learned vector from the embedding table and a position fingerprint is added, so meaning and order enter together.",
        },
        examples: ["vector 4096", "pos 5"],
        hue: 205,
      },
      {
        id: "node-4",
        label: {
          ar: "الانتباه (Attention)",
          en: "Attention",
        },
        role: {
          ar: "خلط سياقي موزون بين الرموز",
          en: "Weighted contextual mixing among tokens",
        },
        detail: {
          ar: "طبقات الانتباه تربط «كوبًا» بـ«شربت» و«الصباح» فتتخصص التمثيلات بحسب السياق لا الكلمة وحدها.",
          en: "Attention layers link related words so representations specialize by context, not by the word alone.",
        },
        examples: ["Q/K/V", "weights"],
        hue: 175,
      },
      {
        id: "node-5",
        label: {
          ar: "احتمالات التالي (Next-Token Probabilities)",
          en: "Next-token probabilities",
        },
        role: {
          ar: "توزيع على المفردات كلها",
          en: "Distribution over the whole vocabulary",
        },
        detail: {
          ar: "رأس الإخراج يحول المتجه الأخير إلى احتمالات: قهوة أرجح، ثم شاي، ثم ماء، وذيل طويل من بدائل ضعيفة.",
          en: "The output head converts the final vector into probabilities over the vocabulary, with a long tail of weak alternatives.",
        },
        examples: ["قهوة 0.55", "شاي 0.25"],
        hue: 145,
      },
      {
        id: "node-6",
        label: {
          ar: "اختيار وإعادة إدخال (Sample & Feed Back)",
          en: "Sample and feed back",
        },
        role: {
          ar: "رمز واحد ثم تكرار الحلقة",
          en: "One token, then repeat the loop",
        },
        detail: {
          ar: "يختار أخذ العينات رمزًا ويضيفه للنص ويعيد الحساب من جديد؛ هكذا تتولد فقرة من خطوة صغيرة مكررة.",
          en: "Sampling picks a token, appends it to the text, and recomputes; a paragraph emerges from one small repeated step.",
        },
        examples: ["قهوة", "ثم التالي"],
        hue: 115,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نص المدخل (Input Text)",
          en: "1 · Input text",
        },
        body: {
          ar: "يبدأ كل شيء بنص بشري: «شربت في الصباح كوبًا من» وسؤال ضمني واحد: ما الرمز التالي الأرجح؟",
          en: "It all starts with human text and one implicit question: what is the most probable next token?",
        },
        nodeIndex: 0,
        payload: "input text",
      },
      {
        title: {
          ar: "2 · التقطيع (Tokenization)",
          en: "2 · Tokenization",
        },
        body: {
          ar: "المقطّع BPE يحول الكلمات إلى قطع دون كلمية مرقمة من مفردات ثابتة يستطيع النموذج معالجتها حسابيًا.",
          en: "The BPE tokenizer converts words into numbered subword pieces from a fixed vocabulary the model can process computationally.",
        },
        nodeIndex: 1,
        payload: "token ids",
      },
      {
        title: {
          ar: "3 · التضمين والموضع (Embedding + Position)",
          en: "3 · Embedding + position",
        },
        body: {
          ar: "رقم الرمز يختار متجهًا متعلمًا من جدول التضمين وتضاف بصمة موضعه، فيدخل المعنى والترتيب معًا.",
          en: "The token id selects a learned vector from the embedding table and a position fingerprint is added, so meaning and order enter together.",
        },
        nodeIndex: 2,
        payload: "embeddings",
      },
      {
        title: {
          ar: "4 · الانتباه (Attention)",
          en: "4 · Attention",
        },
        body: {
          ar: "طبقات الانتباه تربط «كوبًا» بـ«شربت» و«الصباح» فتتخصص التمثيلات بحسب السياق لا الكلمة وحدها.",
          en: "Attention layers link related words so representations specialize by context, not by the word alone.",
        },
        nodeIndex: 3,
        payload: "attention mix",
      },
      {
        title: {
          ar: "5 · احتمالات التالي (Next-Token Probabilities)",
          en: "5 · Next-token probabilities",
        },
        body: {
          ar: "رأس الإخراج يحول المتجه الأخير إلى احتمالات: قهوة أرجح، ثم شاي، ثم ماء، وذيل طويل من بدائل ضعيفة.",
          en: "The output head converts the final vector into probabilities over the vocabulary, with a long tail of weak alternatives.",
        },
        nodeIndex: 4,
        payload: "probabilities",
      },
      {
        title: {
          ar: "6 · اختيار وإعادة إدخال (Sample & Feed Back)",
          en: "6 · Sample and feed back",
        },
        body: {
          ar: "يختار أخذ العينات رمزًا ويضيفه للنص ويعيد الحساب من جديد؛ هكذا تتولد فقرة من خطوة صغيرة مكررة.",
          en: "Sampling picks a token, appends it to the text, and recomputes; a paragraph emerges from one small repeated step.",
        },
        nodeIndex: 5,
        payload: "autoregressive loop",
      },
    ],
  },
  "transformers-llms/tokenization-bpe": {
    title: {
      ar: "محاكاة: دمج BPE خطوة خطوة (BPE Merging)",
      en: "Simulation: BPE merging step by step",
    },
    intro: {
      ar: "شاهد مفردات دون كلمية تولد من التكرار وحده: حروف أولًا، ثم دمج الزوج الأكثر تكرارًا مرة بعد مرة حتى تظهر لواحق ذات معنى.",
      en: "Watch subword vocabulary born from frequency alone: characters first, then repeatedly merging the most frequent pair until meaningful suffixes appear.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "حروف البداية (Characters)",
          en: "Characters",
        },
        role: {
          ar: "كل كلمة حروف وعلامة نهاية",
          en: "Each word letters plus end marker",
        },
        detail: {
          ar: "تبدأ BPE من الحروف المفردة مع علامة نهاية كلمة تفرق اللاحقة عن وسط الكلمة.",
          en: "BPE starts from single characters with an end-of-word marker distinguishing suffixes from word middles.",
        },
        examples: ["n e w e s t", "</w>"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "عدّ الأزواج (Count Pairs)",
          en: "Count pairs",
        },
        role: {
          ar: "الأكثر تكرارًا يفوز",
          en: "Most frequent wins",
        },
        detail: {
          ar: "تعد الخوارزمية كل زوج متجاور مرجحًا بتكرار الكلمات؛ الزوج es يظهر تسع مرات في مثال الدرس.",
          en: "The algorithm counts every adjacent pair weighted by word frequency; the most frequent pair wins each round.",
        },
        examples: ["es x9", "lo x7"],
        hue: 225,
      },
      {
        id: "node-3",
        label: {
          ar: "الدمج الأول (First Merge)",
          en: "First merge",
        },
        role: {
          ar: "es تصبح رمزًا واحدًا",
          en: "es becomes one token",
        },
        detail: {
          ar: "يدمج الزوج الفائز في كل الكلمات فيتغير توزيع الأزواج التالية؛ العملية متسلسلة لا مستقلة.",
          en: "The winning pair merges in all words, changing later pair distribution; the process is sequential, not independent.",
        },
        examples: ["new+est", "wid+est"],
        hue: 185,
      },
      {
        id: "node-4",
        label: {
          ar: "لواحق تظهر (Suffixes Emerge)",
          en: "Suffixes emerge",
        },
        role: {
          ar: "est ونهاية الكلمة تندمجان",
          en: "est and word-end merge",
        },
        detail: {
          ar: "بتكرار الدمج تكتشف الخوارزمية لاحقة المقارنة est دون أي معرفة لغوية مسبقة، من الإحصاء وحده.",
          en: "Repeated merging discovers the comparative suffix with no prior linguistic knowledge, from statistics alone.",
        },
        examples: ["est</w>", "lo"],
        hue: 145,
      },
      {
        id: "node-5",
        label: {
          ar: "مفردات جاهزة (Vocabulary Ready)",
          en: "Vocabulary ready",
        },
        role: {
          ar: "تقطيع حتمي لأي نص جديد",
          en: "Deterministic segmentation of new text",
        },
        detail: {
          ar: "تطبق الدمجات المتعلمة بنفس ترتيبها على نص جديد؛ النادرة تتجزأ ولا تختفي أبدًا.",
          en: "Learned merges apply in the same order to new text; rare words decompose and never vanish.",
        },
        examples: ["subwords", "ids"],
        hue: 115,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حروف البداية (Characters)",
          en: "1 · Characters",
        },
        body: {
          ar: "تبدأ BPE من الحروف المفردة مع علامة نهاية كلمة تفرق اللاحقة عن وسط الكلمة.",
          en: "BPE starts from single characters with an end-of-word marker distinguishing suffixes from word middles.",
        },
        nodeIndex: 0,
        payload: "characters",
      },
      {
        title: {
          ar: "2 · عدّ الأزواج (Count Pairs)",
          en: "2 · Count pairs",
        },
        body: {
          ar: "تعد الخوارزمية كل زوج متجاور مرجحًا بتكرار الكلمات؛ الزوج es يظهر تسع مرات في مثال الدرس.",
          en: "The algorithm counts every adjacent pair weighted by word frequency; the most frequent pair wins each round.",
        },
        nodeIndex: 1,
        payload: "pair counts",
      },
      {
        title: {
          ar: "3 · الدمج الأول (First Merge)",
          en: "3 · First merge",
        },
        body: {
          ar: "يدمج الزوج الفائز في كل الكلمات فيتغير توزيع الأزواج التالية؛ العملية متسلسلة لا مستقلة.",
          en: "The winning pair merges in all words, changing later pair distribution; the process is sequential, not independent.",
        },
        nodeIndex: 2,
        payload: "merge es",
      },
      {
        title: {
          ar: "4 · لواحق تظهر (Suffixes Emerge)",
          en: "4 · Suffixes emerge",
        },
        body: {
          ar: "بتكرار الدمج تكتشف الخوارزمية لاحقة المقارنة est دون أي معرفة لغوية مسبقة، من الإحصاء وحده.",
          en: "Repeated merging discovers the comparative suffix with no prior linguistic knowledge, from statistics alone.",
        },
        nodeIndex: 3,
        payload: "merge est",
      },
      {
        title: {
          ar: "5 · مفردات جاهزة (Vocabulary Ready)",
          en: "5 · Vocabulary ready",
        },
        body: {
          ar: "تطبق الدمجات المتعلمة بنفس ترتيبها على نص جديد؛ النادرة تتجزأ ولا تختفي أبدًا.",
          en: "Learned merges apply in the same order to new text; rare words decompose and never vanish.",
        },
        nodeIndex: 4,
        payload: "tokenize new text",
      },
    ],
  },
  "transformers-llms/self-attention-qkv": {
    title: {
      ar: "محاكاة: انتباه ضمير لمرجعه (Pronoun Attention)",
      en: "Simulation: pronoun attending to its referent",
    },
    intro: {
      ar: "تابع ضميرًا يبحث عن مرجعه داخل جملة: استعلام يسأل، مفاتيح تعلن، أوزان توزع، وقيم تخلط في تمثيل سياقي جديد.",
      en: "Follow a pronoun seeking its referent in a sentence: a query asks, keys advertise, weights distribute, values mix into a new contextual representation.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "الضمير يستعلم (Pronoun Queries)",
          en: "Pronoun queries",
        },
        role: {
          ar: "Q: من مرجعي؟",
          en: "Q: who is my referent?",
        },
        detail: {
          ar: "متجه استعلام الضمير يعبّر عما يبحث عنه: اسم مذكر مفرد قريب يصلح مرجعًا لضمير الملكية.",
          en: "The pronoun's query vector expresses what it seeks: a nearby masculine singular noun fit to be its referent.",
        },
        examples: ["Q pronoun", "seeking noun"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "الأسماء تعلن (Nouns Advertise)",
          en: "Nouns advertise",
        },
        role: {
          ar: "K: أنا اسم مذكر مفرد",
          en: "K: I am a masculine singular noun",
        },
        detail: {
          ar: "كل اسم يقدم مفتاحًا يعلن صفاته؛ التوافق بين الاستعلام والمفتاح درجة ضرب نقطي مقسومة على جذر البعد.",
          en: "Each noun offers a key advertising its properties; query-key compatibility is a dot product divided by sqrt dimension.",
        },
        examples: ["K teacher", "K student"],
        hue: 225,
      },
      {
        id: "node-3",
        label: {
          ar: "أوزان الانتباه (Attention Weights)",
          en: "Attention weights",
        },
        role: {
          ar: "softmax يوزع الاهتمام",
          en: "Softmax distributes interest",
        },
        detail: {
          ar: "تتحول الدرجات إلى أوزان مجموعها واحد؛ المرجع الأرجح يأخذ الحصة الكبرى والباقي يتوزع على بدائل.",
          en: "Scores become weights summing to one; the likeliest referent takes the largest share, the rest spreads over alternatives.",
        },
        examples: ["0.79", "0.21"],
        hue: 185,
      },
      {
        id: "node-4",
        label: {
          ar: "خلط القيم (Value Mixing)",
          en: "Value mixing",
        },
        role: {
          ar: "V المرجع يدخل تمثيل الضمير",
          en: "Referent V enters pronoun representation",
        },
        detail: {
          ar: "مخرج الضمير مجموع موزون لقيم الرموز؛ قيمة المرجع الصحيح تهيمن فيتخصص معنى الضمير سياقيًا.",
          en: "The pronoun output is a weighted sum of token values; the correct referent's value dominates, specializing its meaning contextually.",
        },
        examples: ["weighted V", "contextual"],
        hue: 145,
      },
      {
        id: "node-5",
        label: {
          ar: "تمثيل سياقي (Contextual Representation)",
          en: "Contextual representation",
        },
        role: {
          ar: "معنى محدد لهذه الجملة",
          en: "Meaning resolved for this sentence",
        },
        detail: {
          ar: "الرمز نفسه في جملة أخرى يخلط قيمًا أخرى فيتغير تمثيله؛ السياقية تصنعها طبقات الانتباه لا التضمين الثابت.",
          en: "The same token in another sentence mixes other values and changes representation; contextuality is made by attention layers.",
        },
        examples: ["resolved", "next layer"],
        hue: 115,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الضمير يستعلم (Pronoun Queries)",
          en: "1 · Pronoun queries",
        },
        body: {
          ar: "متجه استعلام الضمير يعبّر عما يبحث عنه: اسم مذكر مفرد قريب يصلح مرجعًا لضمير الملكية.",
          en: "The pronoun's query vector expresses what it seeks: a nearby masculine singular noun fit to be its referent.",
        },
        nodeIndex: 0,
        payload: "query",
      },
      {
        title: {
          ar: "2 · الأسماء تعلن (Nouns Advertise)",
          en: "2 · Nouns advertise",
        },
        body: {
          ar: "كل اسم يقدم مفتاحًا يعلن صفاته؛ التوافق بين الاستعلام والمفتاح درجة ضرب نقطي مقسومة على جذر البعد.",
          en: "Each noun offers a key advertising its properties; query-key compatibility is a dot product divided by sqrt dimension.",
        },
        nodeIndex: 1,
        payload: "keys",
      },
      {
        title: {
          ar: "3 · أوزان الانتباه (Attention Weights)",
          en: "3 · Attention weights",
        },
        body: {
          ar: "تتحول الدرجات إلى أوزان مجموعها واحد؛ المرجع الأرجح يأخذ الحصة الكبرى والباقي يتوزع على بدائل.",
          en: "Scores become weights summing to one; the likeliest referent takes the largest share, the rest spreads over alternatives.",
        },
        nodeIndex: 2,
        payload: "weights",
      },
      {
        title: {
          ar: "4 · خلط القيم (Value Mixing)",
          en: "4 · Value mixing",
        },
        body: {
          ar: "مخرج الضمير مجموع موزون لقيم الرموز؛ قيمة المرجع الصحيح تهيمن فيتخصص معنى الضمير سياقيًا.",
          en: "The pronoun output is a weighted sum of token values; the correct referent's value dominates, specializing its meaning contextually.",
        },
        nodeIndex: 3,
        payload: "mixed values",
      },
      {
        title: {
          ar: "5 · تمثيل سياقي (Contextual Representation)",
          en: "5 · Contextual representation",
        },
        body: {
          ar: "الرمز نفسه في جملة أخرى يخلط قيمًا أخرى فيتغير تمثيله؛ السياقية تصنعها طبقات الانتباه لا التضمين الثابت.",
          en: "The same token in another sentence mixes other values and changes representation; contextuality is made by attention layers.",
        },
        nodeIndex: 4,
        payload: "contextual output",
      },
    ],
  },
  "transformers-llms/pretraining-data-pipeline": {
    title: {
      ar: "محاكاة: من نص ويب إلى إشارة تعليم (Web Text to Teaching Signal)",
      en: "Simulation: web text to teaching signal",
    },
    intro: {
      ar: "رحلة صفحة ويب عبر خط أنابيب التدريب المسبق: جمع وتنقية وإزالة تكرار وتقطيع ونوافذ مزاحة الهدف حتى تصبح إشارات تعليم متوازية.",
      en: "A web page's journey through the pretraining pipeline: collection, cleaning, deduplication, tokenization, and shifted-target windows becoming parallel teaching signals.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "جمع المصادر (Collection)",
          en: "Collection",
        },
        role: {
          ar: "كتب وويب وشيفرة ومحادثات",
          en: "Books, web, code, conversations",
        },
        detail: {
          ar: "تنوع المصادر واللغات يحدد عالم النموذج؛ ما غاب عن البيانات لن يتعلمه مهما كبرت المعمارية.",
          en: "Source and language diversity define the model's world; what is absent from data will not be learned however large the architecture.",
        },
        examples: ["books", "web", "code"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "تنقية وترشيح (Cleaning)",
          en: "Cleaning",
        },
        role: {
          ar: "إزالة ضجيج وضار وشخصي",
          en: "Remove noise, harmful, personal",
        },
        detail: {
          ar: "قوالب ويب ومحتوى آلي ومعلومات شخصية ترشّح، مع مراقبة ألا تحذف المرشحات لهجات وأصواتًا أقل تمثيلًا.",
          en: "Web templates, automated content, and personal information are filtered, watching that filters do not delete dialects and underrepresented voices.",
        },
        examples: ["filter", "PII removal"],
        hue: 225,
      },
      {
        id: "node-3",
        label: {
          ar: "إزالة التكرار (Deduplication)",
          en: "Deduplication",
        },
        role: {
          ar: "نسخ مكررة تحذف ببصمات",
          en: "Copies removed by fingerprints",
        },
        detail: {
          ar: "صفحة مكررة مئة مرة تهدر حسابًا وتحفظ حرفيًا؛ إزالة التكرار تحسن الكفاءة والجودة معًا.",
          en: "A page repeated a hundred times wastes compute and is memorized verbatim; deduplication improves efficiency and quality together.",
        },
        examples: ["exact dup", "near dup"],
        hue: 185,
      },
      {
        id: "node-4",
        label: {
          ar: "تقطيع وتعبئة (Tokenize & Pack)",
          en: "Tokenize and pack",
        },
        role: {
          ar: "نوافذ ثابتة الطول",
          en: "Fixed-length windows",
        },
        detail: {
          ar: "النص المنقى يقطّع رموزًا ويعبأ نوافذ سياق تدريبي مع خلط نسب مصادر مدروس للمهارات واللغات.",
          en: "Cleaned text is tokenized and packed into training-context windows with a studied source mix for skills and languages.",
        },
        examples: ["tokens", "windows"],
        hue: 145,
      },
      {
        id: "node-5",
        label: {
          ar: "هدف مزاح (Shifted Target)",
          en: "Shifted target",
        },
        role: {
          ar: "كل موضع يتنبأ بالتالي",
          en: "Each position predicts next",
        },
        detail: {
          ar: "الهدف رموز مزاحة واحدًا والقناع السببي يمنع الغش؛ نص واحد يعطي آلاف إشارات تعليم متوازية.",
          en: "The target is tokens shifted by one and the causal mask prevents cheating; one text gives thousands of parallel teaching signals.",
        },
        examples: ["X -> Y shift", "causal mask"],
        hue: 115,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · جمع المصادر (Collection)",
          en: "1 · Collection",
        },
        body: {
          ar: "تنوع المصادر واللغات يحدد عالم النموذج؛ ما غاب عن البيانات لن يتعلمه مهما كبرت المعمارية.",
          en: "Source and language diversity define the model's world; what is absent from data will not be learned however large the architecture.",
        },
        nodeIndex: 0,
        payload: "raw sources",
      },
      {
        title: {
          ar: "2 · تنقية وترشيح (Cleaning)",
          en: "2 · Cleaning",
        },
        body: {
          ar: "قوالب ويب ومحتوى آلي ومعلومات شخصية ترشّح، مع مراقبة ألا تحذف المرشحات لهجات وأصواتًا أقل تمثيلًا.",
          en: "Web templates, automated content, and personal information are filtered, watching that filters do not delete dialects and underrepresented voices.",
        },
        nodeIndex: 1,
        payload: "clean text",
      },
      {
        title: {
          ar: "3 · إزالة التكرار (Deduplication)",
          en: "3 · Deduplication",
        },
        body: {
          ar: "صفحة مكررة مئة مرة تهدر حسابًا وتحفظ حرفيًا؛ إزالة التكرار تحسن الكفاءة والجودة معًا.",
          en: "A page repeated a hundred times wastes compute and is memorized verbatim; deduplication improves efficiency and quality together.",
        },
        nodeIndex: 2,
        payload: "deduped",
      },
      {
        title: {
          ar: "4 · تقطيع وتعبئة (Tokenize & Pack)",
          en: "4 · Tokenize and pack",
        },
        body: {
          ar: "النص المنقى يقطّع رموزًا ويعبأ نوافذ سياق تدريبي مع خلط نسب مصادر مدروس للمهارات واللغات.",
          en: "Cleaned text is tokenized and packed into training-context windows with a studied source mix for skills and languages.",
        },
        nodeIndex: 3,
        payload: "packed windows",
      },
      {
        title: {
          ar: "5 · هدف مزاح (Shifted Target)",
          en: "5 · Shifted target",
        },
        body: {
          ar: "الهدف رموز مزاحة واحدًا والقناع السببي يمنع الغش؛ نص واحد يعطي آلاف إشارات تعليم متوازية.",
          en: "The target is tokens shifted by one and the causal mask prevents cheating; one text gives thousands of parallel teaching signals.",
        },
        nodeIndex: 4,
        payload: "teaching signals",
      },
    ],
  },
  "transformers-llms/inference-kv-cache-context": {
    title: {
      ar: "محاكاة: ذاكرة KV أثناء التوليد (KV Cache During Generation)",
      en: "Simulation: KV cache during generation",
    },
    intro: {
      ar: "شاهد ذاكرة KV تنمو رمزًا بعد رمز: مطالبة تعالج بالتوازي، ثم كل خطوة توليد تحسب رمزًا جديدًا واحدًا وتنتبه لماضٍ محفوظ لا يعاد حسابه.",
      en: "Watch the KV cache grow token by token: prompt processed in parallel, then each generation step computes one new token attending to stored past never recomputed.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "معالجة المطالبة (Prefill)",
          en: "Prefill",
        },
        role: {
          ar: "رموز السؤال بالتوازي",
          en: "Prompt tokens in parallel",
        },
        detail: {
          ar: "تمر المطالبة كلها عبر الطبقات دفعة واحدة وتحفظ مفاتيحها وقيمها في ذاكرة KV لكل طبقة ورأس.",
          en: "The whole prompt passes through layers at once, storing its keys and values in the KV cache per layer and head.",
        },
        examples: ["parallel", "fill cache"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "أول رمز (First Token)",
          en: "First token",
        },
        role: {
          ar: "زمن أول رمز يقاس هنا",
          en: "Time to first token measured here",
        },
        detail: {
          ar: "يخرج أول رمز مولّد من توزيع احتمالات؛ طول المطالبة وتعقيدها يحددان زمن الانتظار حتى هذه اللحظة.",
          en: "The first generated token emerges from the probability distribution; prompt length and complexity set the wait until this moment.",
        },
        examples: ["TTFT", "token 1"],
        hue: 225,
      },
      {
        id: "node-3",
        label: {
          ar: "خطوة توليد (Decode Step)",
          en: "Decode step",
        },
        role: {
          ar: "استعلام جديد واحد فقط",
          en: "One new query only",
        },
        detail: {
          ar: "الرمز الجديد يحسب استعلامه ومفتاحه وقيمته وحده وينتبه لكل المفاتيح المحفوظة؛ الماضي لا يعاد حسابه.",
          en: "The new token computes only its own query, key, and value and attends to all stored keys; the past is never recomputed.",
        },
        examples: ["new Q", "attend cache"],
        hue: 185,
      },
      {
        id: "node-4",
        label: {
          ar: "الذاكرة تنمو (Cache Grows)",
          en: "Cache grows",
        },
        role: {
          ar: "مفتاح وقيمة يضافان كل خطوة",
          en: "A key and value added each step",
        },
        detail: {
          ar: "تنمو الذاكرة مع طول السياق والطبقات والرؤوس وقد تنافس الأوزان نفسها في طلبات طويلة متزامنة.",
          en: "The cache grows with context length, layers, and heads, and may rival the weights themselves in long concurrent requests.",
        },
        examples: ["+1 K/V", "GB grows"],
        hue: 145,
      },
      {
        id: "node-5",
        label: {
          ar: "امتلاء النافذة (Window Fills)",
          en: "Window fills",
        },
        role: {
          ar: "تلخيص أو حذف الأقدم",
          en: "Summarize or drop oldest",
        },
        detail: {
          ar: "عند حد نافذة السياق يجب تلخيص التاريخ أو حذف أقدمه؛ هندسة سياق تقرر ما يبقى في ذاكرة النموذج.",
          en: "At the context-window limit, history must be summarized or oldest dropped; context engineering decides what stays in model memory.",
        },
        examples: ["summarize", "slide"],
        hue: 115,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · معالجة المطالبة (Prefill)",
          en: "1 · Prefill",
        },
        body: {
          ar: "تمر المطالبة كلها عبر الطبقات دفعة واحدة وتحفظ مفاتيحها وقيمها في ذاكرة KV لكل طبقة ورأس.",
          en: "The whole prompt passes through layers at once, storing its keys and values in the KV cache per layer and head.",
        },
        nodeIndex: 0,
        payload: "prefill",
      },
      {
        title: {
          ar: "2 · أول رمز (First Token)",
          en: "2 · First token",
        },
        body: {
          ar: "يخرج أول رمز مولّد من توزيع احتمالات؛ طول المطالبة وتعقيدها يحددان زمن الانتظار حتى هذه اللحظة.",
          en: "The first generated token emerges from the probability distribution; prompt length and complexity set the wait until this moment.",
        },
        nodeIndex: 1,
        payload: "first token",
      },
      {
        title: {
          ar: "3 · خطوة توليد (Decode Step)",
          en: "3 · Decode step",
        },
        body: {
          ar: "الرمز الجديد يحسب استعلامه ومفتاحه وقيمته وحده وينتبه لكل المفاتيح المحفوظة؛ الماضي لا يعاد حسابه.",
          en: "The new token computes only its own query, key, and value and attends to all stored keys; the past is never recomputed.",
        },
        nodeIndex: 2,
        payload: "decode step",
      },
      {
        title: {
          ar: "4 · الذاكرة تنمو (Cache Grows)",
          en: "4 · Cache grows",
        },
        body: {
          ar: "تنمو الذاكرة مع طول السياق والطبقات والرؤوس وقد تنافس الأوزان نفسها في طلبات طويلة متزامنة.",
          en: "The cache grows with context length, layers, and heads, and may rival the weights themselves in long concurrent requests.",
        },
        nodeIndex: 3,
        payload: "cache growth",
      },
      {
        title: {
          ar: "5 · امتلاء النافذة (Window Fills)",
          en: "5 · Window fills",
        },
        body: {
          ar: "عند حد نافذة السياق يجب تلخيص التاريخ أو حذف أقدمه؛ هندسة سياق تقرر ما يبقى في ذاكرة النموذج.",
          en: "At the context-window limit, history must be summarized or oldest dropped; context engineering decides what stays in model memory.",
        },
        nodeIndex: 4,
        payload: "context limit",
      },
    ],
  },
  "transformers-llms/sampling-temperature-top-p": {
    title: {
      ar: "محاكاة: حرارة وTop-p يختاران رمزًا (Temperature and Top-p Choose)",
      en: "Simulation: temperature and top-p choose a token",
    },
    intro: {
      ar: "من لوغيتات خام إلى رمز مختار: حرارة تحدّ أو تليّن، Top-p يقص الذيل، وبذرة تثبت العشوائية؛ قارن مسارًا محافظًا بمسار إبداعي.",
      en: "From raw logits to a chosen token: temperature sharpens or softens, top-p cuts the tail, a seed fixes randomness; compare a conservative path with a creative one.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "لوغيتات خام (Raw Logits)",
          en: "Raw logits",
        },
        role: {
          ar: "درجات قبل softmax",
          en: "Scores before softmax",
        },
        detail: {
          ar: "يخرج النموذج درجات خام لكل رمز في المفردات؛ ترتيبها رأي النموذج وحدتها قابلة للضبط بالحرارة.",
          en: "The model outputs raw scores for every vocabulary token; their ranking is the model's opinion and sharpness is temperature-adjustable.",
        },
        examples: ["[3,2,1,0]", "ranking"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "الحرارة (Temperature)",
          en: "Temperature",
        },
        role: {
          ar: "منخفضة تحدّ وعالية تليّن",
          en: "Low sharpens, high softens",
        },
        detail: {
          ar: "حرارة 0.5 تجعل الأعلى 0.865 محافظًا، وحرارة 2 تسطح التوزيع فتفتح مسارات أقل احتمالًا وأكثر مخاطرة.",
          en: "Temperature 0.5 makes the top token 0.865 and conservative; temperature 2 flattens the distribution, opening less-probable, riskier paths.",
        },
        examples: ["0.5 sharp", "2.0 flat"],
        hue: 225,
      },
      {
        id: "node-3",
        label: {
          ar: "قص الذيل Top-p",
          en: "Top-p tail cut",
        },
        role: {
          ar: "نواة احتمال 0.9 تبقى",
          en: "0.9 probability nucleus remains",
        },
        detail: {
          ar: "ترتب الرموز ويبقى أصغر مجموعة مجموعها 0.9؛ ذيل ضعيف قد يفسد مسارًا جيدًا يقص قبل الاختيار.",
          en: "Tokens are sorted and the smallest set summing to 0.9 remains; a weak tail that could spoil a good path is cut before sampling.",
        },
        examples: ["nucleus", "renormalize"],
        hue: 185,
      },
      {
        id: "node-4",
        label: {
          ar: "اختيار ببذرة (Seeded Sample)",
          en: "Seeded sample",
        },
        role: {
          ar: "عشوائية قابلة لإعادة إنتاج",
          en: "Reproducible randomness",
        },
        detail: {
          ar: "بذرة ثابتة تعيد العينة نفسها عند ثبات النموذج والإعدادات، فيمكن مقارنة الإعدادات بعدالة وقياس تباين.",
          en: "A fixed seed repeats the same sample given fixed model and settings, enabling fair setting comparison and variance measurement.",
        },
        examples: ["seed 42", "sample"],
        hue: 145,
      },
      {
        id: "node-5",
        label: {
          ar: "مسار يتشعب (Path Diverges)",
          en: "Path diverges",
        },
        role: {
          ar: "رمز مختلف يعني مستقبلًا مختلفًا",
          en: "Different token, different future",
        },
        detail: {
          ar: "كل رمز مختار يصبح سياقًا للخطوة التالية؛ عشوائية مبكرة صغيرة قد تقود نصًا كاملًا لاتجاه آخر.",
          en: "Each chosen token becomes context for the next step; small early randomness can steer a whole text another direction.",
        },
        examples: ["branch", "autoregressive"],
        hue: 115,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · لوغيتات خام (Raw Logits)",
          en: "1 · Raw logits",
        },
        body: {
          ar: "يخرج النموذج درجات خام لكل رمز في المفردات؛ ترتيبها رأي النموذج وحدتها قابلة للضبط بالحرارة.",
          en: "The model outputs raw scores for every vocabulary token; their ranking is the model's opinion and sharpness is temperature-adjustable.",
        },
        nodeIndex: 0,
        payload: "logits",
      },
      {
        title: {
          ar: "2 · الحرارة (Temperature)",
          en: "2 · Temperature",
        },
        body: {
          ar: "حرارة 0.5 تجعل الأعلى 0.865 محافظًا، وحرارة 2 تسطح التوزيع فتفتح مسارات أقل احتمالًا وأكثر مخاطرة.",
          en: "Temperature 0.5 makes the top token 0.865 and conservative; temperature 2 flattens the distribution, opening less-probable, riskier paths.",
        },
        nodeIndex: 1,
        payload: "temperature",
      },
      {
        title: {
          ar: "3 · قص الذيل Top-p",
          en: "3 · Top-p tail cut",
        },
        body: {
          ar: "ترتب الرموز ويبقى أصغر مجموعة مجموعها 0.9؛ ذيل ضعيف قد يفسد مسارًا جيدًا يقص قبل الاختيار.",
          en: "Tokens are sorted and the smallest set summing to 0.9 remains; a weak tail that could spoil a good path is cut before sampling.",
        },
        nodeIndex: 2,
        payload: "top-p cut",
      },
      {
        title: {
          ar: "4 · اختيار ببذرة (Seeded Sample)",
          en: "4 · Seeded sample",
        },
        body: {
          ar: "بذرة ثابتة تعيد العينة نفسها عند ثبات النموذج والإعدادات، فيمكن مقارنة الإعدادات بعدالة وقياس تباين.",
          en: "A fixed seed repeats the same sample given fixed model and settings, enabling fair setting comparison and variance measurement.",
        },
        nodeIndex: 3,
        payload: "sampled token",
      },
      {
        title: {
          ar: "5 · مسار يتشعب (Path Diverges)",
          en: "5 · Path diverges",
        },
        body: {
          ar: "كل رمز مختار يصبح سياقًا للخطوة التالية؛ عشوائية مبكرة صغيرة قد تقود نصًا كاملًا لاتجاه آخر.",
          en: "Each chosen token becomes context for the next step; small early randomness can steer a whole text another direction.",
        },
        nodeIndex: 4,
        payload: "diverging path",
      },
    ],
  },
  "transformers-llms/capstone-mini-gpt-project": {
    title: {
      ar: "محاكاة: مشروع تخرج من بناء إلى تقرير (Capstone Build to Report)",
      en: "Simulation: capstone from build to report",
    },
    intro: {
      ar: "رحلة مشروع التخرج بمعاييره المئة: بيانات مرخصة، بناء عامل، توليد موثق، قياس محجوز، تحليل أخطاء صادق، وتقرير قابل لإعادة الإنتاج.",
      en: "The capstone journey by its hundred-point rubric: licensed data, working build, documented generation, held-out measurement, honest error analysis, reproducible report.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "بيانات مرخصة (Licensed Data)",
          en: "Licensed data",
        },
        role: {
          ar: "نص عربي وتقسيم محجوز",
          en: "Arabic text and held-out split",
        },
        detail: {
          ar: "تختار نصًا بترخيص مناسب وتقسمه تدريبًا وتحققًا واختبارًا محجوزًا لا يلمس أثناء التطوير.",
          en: "Choose appropriately licensed text and split it into training, validation, and a held-out test untouched during development.",
        },
        examples: ["train", "held-out"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "بناء عامل (Working Build)",
          en: "Working build",
        },
        role: {
          ar: "نموذج حروف أو كتلة محوّل",
          en: "Character model or transformer block",
        },
        detail: {
          ar: "تبني من الصفر وتعدّ المعاملات وتختبر الشكل والسببية آليًا قبل أي ادعاء أداء.",
          en: "Build from scratch, count parameters, and automatically test shape and causality before any performance claim.",
        },
        examples: ["code runs", "asserts"],
        hue: 225,
      },
      {
        id: "node-3",
        label: {
          ar: "توليد موثق (Documented Generation)",
          en: "Documented generation",
        },
        role: {
          ar: "بذور وإعدادات معلنة",
          en: "Declared seeds and settings",
        },
        detail: {
          ar: "تولّد عينات ببذور ثابتة وتعرض الناجح والفاشل معًا بلا انتقاء يخفي الانحراف والتكرار.",
          en: "Generate samples with fixed seeds and show successful and failed together, without selection hiding drift and repetition.",
        },
        examples: ["samples", "seeds"],
        hue: 185,
      },
      {
        id: "node-4",
        label: {
          ar: "قياس محجوز (Held-Out Measurement)",
          en: "Held-out measurement",
        },
        role: {
          ar: "حيرة وتجربة تغيير واحد",
          en: "Perplexity and one-change experiment",
        },
        detail: {
          ar: "تحسب حيرة على نص لم يره النموذج وتجرب تغييرًا واحدًا معزولًا لتستنتج سببًا لا انطباعًا.",
          en: "Compute perplexity on text the model never saw and try one isolated change to infer cause, not impression.",
        },
        examples: ["perplexity", "one change"],
        hue: 145,
      },
      {
        id: "node-5",
        label: {
          ar: "تقرير نقدي (Critical Report)",
          en: "Critical report",
        },
        role: {
          ar: "أخطاء وحدود وأخلاقيات بصدق",
          en: "Errors, limits, ethics honestly",
        },
        detail: {
          ar: "تصنف أخطاء وهلوسة وتربط نتائجك بمفاهيم الكورس وتعلن حدود ادعائك؛ هذا تتويج التعلم.",
          en: "Classify errors and hallucination, link results to course concepts, and declare your claim limits; this is learning's culmination.",
        },
        examples: ["rubric 100", "honest limits"],
        hue: 115,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بيانات مرخصة (Licensed Data)",
          en: "1 · Licensed data",
        },
        body: {
          ar: "تختار نصًا بترخيص مناسب وتقسمه تدريبًا وتحققًا واختبارًا محجوزًا لا يلمس أثناء التطوير.",
          en: "Choose appropriately licensed text and split it into training, validation, and a held-out test untouched during development.",
        },
        nodeIndex: 0,
        payload: "data split",
      },
      {
        title: {
          ar: "2 · بناء عامل (Working Build)",
          en: "2 · Working build",
        },
        body: {
          ar: "تبني من الصفر وتعدّ المعاملات وتختبر الشكل والسببية آليًا قبل أي ادعاء أداء.",
          en: "Build from scratch, count parameters, and automatically test shape and causality before any performance claim.",
        },
        nodeIndex: 1,
        payload: "build",
      },
      {
        title: {
          ar: "3 · توليد موثق (Documented Generation)",
          en: "3 · Documented generation",
        },
        body: {
          ar: "تولّد عينات ببذور ثابتة وتعرض الناجح والفاشل معًا بلا انتقاء يخفي الانحراف والتكرار.",
          en: "Generate samples with fixed seeds and show successful and failed together, without selection hiding drift and repetition.",
        },
        nodeIndex: 2,
        payload: "generations",
      },
      {
        title: {
          ar: "4 · قياس محجوز (Held-Out Measurement)",
          en: "4 · Held-out measurement",
        },
        body: {
          ar: "تحسب حيرة على نص لم يره النموذج وتجرب تغييرًا واحدًا معزولًا لتستنتج سببًا لا انطباعًا.",
          en: "Compute perplexity on text the model never saw and try one isolated change to infer cause, not impression.",
        },
        nodeIndex: 3,
        payload: "measurement",
      },
      {
        title: {
          ar: "5 · تقرير نقدي (Critical Report)",
          en: "5 · Critical report",
        },
        body: {
          ar: "تصنف أخطاء وهلوسة وتربط نتائجك بمفاهيم الكورس وتعلن حدود ادعائك؛ هذا تتويج التعلم.",
          en: "Classify errors and hallucination, link results to course concepts, and declare your claim limits; this is learning's culmination.",
        },
        nodeIndex: 4,
        payload: "final report",
      },
    ],
  },
};
