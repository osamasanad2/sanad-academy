import type { CourseLesson } from "@/data/course-types";

export const nlpUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "nlp-what-is-language-text",
    titleAr:
      "ما اللغة وما النص؟ أول خطوة في معالجة اللغة الطبيعية (Natural Language Processing)",
    titleEn:
      "What are language and text? Your first step in natural language processing",
    summaryAr:
      "نبدأ من الصفر تمامًا وبكلمات بسيطة: اللغة هي الطريقة التي يتواصل بها البشر، والنص هو كلمات مكتوبة، والحاسوب لا يفهم المعنى كما نفهمه بل يرى رموزًا وأرقامًا. ستكتب أول أسطر Python لعدّ الكلمات والحروف، وتتعرف خريطة مهام هذا المجال كاملة.",
    summaryEn:
      "We start from absolute zero in plain words: language is how humans communicate, text is written words, and a computer does not understand meaning as we do—it sees symbols and numbers. You will write your first Python lines to count words and characters, and see the full map of this field's tasks.",
    duration: "50 دقيقة",
    source: "https://web.stanford.edu/~jurafsky/slp3/",
    prerequisitesAr: [
      "لا متطلبات سابقة إطلاقًا: هذا الدرس مصمم لمن لم يبرمج من قبل.",
      "موضع الكورس: عائلة الذكاء الاصطناعي وتعلم الآلة، ويبدأ من الصفر قبل أي نموذج.",
    ],
    prerequisitesEn: [
      "No prerequisites at all: this lesson is designed for someone who has never programmed.",
      "Course placement: the AI and machine learning family, starting from zero before any model.",
    ],
    objectivesAr: [
      "شرح اللغة والنص ومعالجة اللغة الطبيعية بكلماتك البسيطة.",
      "التمييز بين ما يراه الإنسان (المعنى) وما يراه الحاسوب (رموز وأرقام).",
      "كتابة أول أسطر Python لطباعة نص وعدّ حروفه وكلماته.",
      "تسمية مهام المجال: تصنيف وترجمة وتلخيص واستخراج معلومات ومحادثة.",
      "ملاحظة غموض اللغة ولماذا يجعل المهمة صعبة وممتعة.",
    ],
    objectivesEn: [
      "Explain language, text, and natural language processing in your own simple words.",
      "Distinguish what a human sees (meaning) from what a computer sees (symbols and numbers).",
      "Write your first Python lines to print text and count its characters and words.",
      "Name the field's tasks: classification, translation, summarization, information extraction, and conversation.",
      "Notice language ambiguity and why it makes the task hard and fun.",
    ],
    explanationAr: [
      "اللغة (Language) هي وسيلة البشر للتواصل: نتكلم ونكتب لننقل أفكارًا ومشاعر وطلبات. والنص (Text) هو اللغة حين تُكتب: جملة في رسالة، أو فقرة في مقال، أو تعليق على منتج. معالجة اللغة الطبيعية (Natural Language Processing) وتُختصر NLP هي تعليم الحاسوب التعامل مع هذه اللغة البشرية: قراءتها وتصنيفها وترجمتها وتلخيصها والرد عليها.",
      "النقطة الأهم في الكورس كله: الحاسوب لا يفهم الكلمات كما تفهمها أنت. حين تقرأ «أحب البرمجة» يخطر ببالك شعور وتجربة، أما الحاسوب فيرى سلسلة رموز: حروفًا ومسافات، ثم نحوّلها نحن إلى أرقام يستطيع حسابها. كل دروس الكورس تدور حول سؤال واحد: كيف نحوّل الكلمات إلى أرقام تحفظ المعنى قدر الإمكان؟",
      "اللغة غامضة (Ambiguous) بطبيعتها: كلمة «عين» قد تعني عين الإنسان أو عين الماء أو الجاسوس، وجملة «رأيت الرجل بالتلسكوب» لا نعرف من يحمل التلسكوب. الإنسان يحل الغموض بالسياق (Context) أي الكلمات المحيطة والموقف، وسنرى كيف تتعلم النماذج الحديثة استخدام السياق بدل حفظ قاموس ثابت.",
      "مهام المجال كثيرة وستقابلها كلها بالترتيب: تصنيف النص (هل التعليق إيجابي؟)، استخراج الأسماء والتواريخ، الترجمة، التلخيص، الإجابة عن الأسئلة، البحث بالمعنى، والمحادثة. لا تحفظ الأسماء الآن؛ يكفي أن تعرف أننا سنبني الطريق خطوة خطوة: تنظيف النص، تقطيعه، عدّه، تحويله أرقامًا، ثم نماذج تفهم السياق.",
    ],
    explanationEn: [
      "Language is how humans communicate: we speak and write to convey ideas, feelings, and requests. Text is language when written: a sentence in a message, a paragraph in an article, or a product review. Natural language processing (NLP) is teaching computers to work with this human language: reading, classifying, translating, summarizing, and replying to it.",
      "The most important point in the whole course: a computer does not understand words as you do. When you read 'I love programming' a feeling and experience come to mind; the computer sees a sequence of symbols—letters and spaces—which we then convert into numbers it can compute with. Every lesson revolves around one question: how do we turn words into numbers that preserve meaning as much as possible?",
      "Language is naturally ambiguous: the Arabic word 'عين' can mean an eye, a water spring, or a spy, and 'I saw the man with the telescope' does not say who holds the telescope. Humans resolve ambiguity with context—the surrounding words and situation—and we will see how modern models learn to use context instead of memorizing a fixed dictionary.",
      "The field has many tasks and you will meet them all in order: text classification (is this review positive?), extracting names and dates, translation, summarization, question answering, searching by meaning, and conversation. Do not memorize names now; it is enough to know we build the road step by step: clean the text, split it, count it, turn it into numbers, then models that understand context.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أول نص يراه الحاسوب",
          en: "Start here: the first text a computer sees",
        },
        paragraphs: {
          ar: [
            "سنكتب أربعة أسطر فقط بلغة Python، وهي لغة البرمجة التي سنستخدمها طوال الكورس لأنها قريبة من الإنجليزية البسيطة. لا تقلق من الإعداد الآن؛ الدرس التالي يشرح التثبيت بلطف، ويمكنك قراءة الأسطر وفهمها قبل تشغيل أي شيء.",
            "لاحظ أن الحاسوب يعدّ الحروف والمسافات بدقة، لكنه لا يعرف أن «أحب» شعور جميل. هذا العدّ البسيط هو بذرة كل شيء لاحق: من يعدّ الكلمات يستطيع لاحقًا تصنيفها وبحثها وتلخيصها.",
          ],
          en: [
            "We will write only four lines in Python, the programming language we use throughout the course because it reads close to simple English. Do not worry about setup now; the next lesson explains installation gently, and you can read and understand the lines before running anything.",
            "Notice the computer counts characters and spaces precisely, but does not know that 'love' is a pleasant feeling. This simple counting is the seed of everything later: whoever counts words can later classify, search, and summarize them.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'text = "أحب تعلم البرمجة"\nprint(text)\nprint(len(text))\nwords = text.split()\nprint(words)\nprint(len(words))',
          explanation: {
            ar: "(1) نضع النص بين علامتي تنصيص ونحفظه في اسم text؛ علامة = تعني «احفظ هذا هنا». (2) print تعرض النص على الشاشة. (3) len تعدّ كل الرموز بما فيها المسافات. (4) split تقطع النص عند المسافات فتنتج قائمة كلمات. (5) نطبع القائمة كما هي. (6) len هنا تعدّ عناصر القائمة أي الكلمات. جرّب تغيير النص إلى جملة من عندك ولاحظ تغيّر العددين.",
            en: "(1) We put the text in quotes and store it under the name text; = means 'store this here'. (2) print shows the text on screen. (3) len counts every symbol including spaces. (4) split cuts the text at spaces, producing a list of words. (5) We print the list as is. (6) len here counts list items, i.e. words. Try changing the text to your own sentence and watch both counts change.",
          },
          expectedOutput: "أحب تعلم البرمجة\n16\n['أحب', 'تعلم', 'البرمجة']\n3",
        },
        table: {
          title: {
            ar: "خريطة مهام معالجة اللغة الطبيعية",
            en: "Map of NLP tasks",
          },
          headers: {
            ar: ["المهمة", "سؤال بسيط", "مثال يومي"],
            en: ["Task", "Simple question", "Everyday example"],
          },
          rows: [
            {
              cellsAr: [
                "تصنيف النص",
                "ما نوع هذا النص؟",
                "هل التعليق إيجابي أم سلبي؟",
              ],
              cellsEn: [
                "Text classification",
                "What kind is this text?",
                "Is the review positive or negative?",
              ],
            },
            {
              cellsAr: [
                "استخراج المعلومات",
                "ما الأسماء والتواريخ؟",
                "اسم العميل ورقم الطلب من رسالة",
              ],
              cellsEn: [
                "Information extraction",
                "What are the names and dates?",
                "Customer name and order number from a message",
              ],
            },
            {
              cellsAr: [
                "الترجمة والتلخيص",
                "كيف أقولها بلغة أخرى أو باختصار؟",
                "ترجمة مقال وتلخيص اجتماع",
              ],
              cellsEn: [
                "Translation and summarization",
                "How do I say it in another language or briefly?",
                "Translating an article, summarizing a meeting",
              ],
            },
            {
              cellsAr: [
                "البحث والمحادثة",
                "أين الإجابة؟ وكيف أرد؟",
                "بحث بالمعنى وروبوت دعم",
              ],
              cellsEn: [
                "Search and conversation",
                "Where is the answer? How do I reply?",
                "Meaning-based search and a support chatbot",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الغموض: كلمة واحدة ومعانٍ كثيرة",
          en: "Ambiguity: one word, many meanings",
        },
        paragraphs: {
          ar: [
            "الكلمة الواحدة قد تحمل معاني مختلفة، والسياق وحده يحسم. في المثال التالي نخزن معاني كلمة «عين» في قاموس (Dictionary) وهو بنية تربط كل مفتاح بقيمته، مثل قاموس ورقي يربط الكلمة بمعناها.",
            "النماذج القديمة كانت تعامل الكلمة كرمز واحد ثابت، فتخلط المعاني. النماذج الحديثة التي سنصل إليها في وحدة المحولات تقرأ الجملة كلها قبل أن تقرر معنى كل كلمة، تمامًا كما تفعل أنت دون أن تشعر.",
          ],
          en: [
            "One word can carry different meanings, and only context decides. In the next example we store meanings of the Arabic word 'عين' in a dictionary—a structure linking each key to its value, like a paper dictionary linking a word to its meaning.",
            "Old models treated a word as one fixed symbol, mixing meanings up. The modern models we reach in the transformers unit read the whole sentence before deciding each word's meaning, exactly as you do without noticing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'meanings = {"عين الإنسان": "أداة البصر", "عين الماء": "نبع يخرج منه الماء", "عين القوم": "الجاسوس أو السيد"}\nfor phrase, meaning in meanings.items():\n    print(phrase, "=>", meaning)\nprint("عدد المعاني:", len(meanings))',
          explanation: {
            ar: "(1) القاموس بين قوسين معقوفين {}، وكل عنصر «مفتاح: قيمة». (2) for تعني «كرر لكل عنصر»، وitems تعطينا المفتاح والقيمة معًا. (3) نطبع العبارة ثم سهمًا ثم المعنى. (4) len تعدّ عناصر القاموس. جرّب إضافة معنى رابع ولاحظ أن العدد يزيد وحده.",
            en: "(1) A dictionary sits in curly braces {}, each item is 'key: value'. (2) for means 'repeat for each item', and items gives us key and value together. (3) We print the phrase, an arrow, then the meaning. (4) len counts dictionary items. Try adding a fourth meaning and watch the count grow by itself.",
          },
          expectedOutput:
            "عين الإنسان => أداة البصر\nعين الماء => نبع يخرج منه الماء\nعين القوم => الجاسوس أو السيد\nعدد المعاني: 3",
        },
      },
      {
        title: {
          ar: "من النص إلى سؤال واضح",
          en: "From text to a clear question",
        },
        paragraphs: {
          ar: [
            "قبل أي برمجة، اسأل: ما السؤال الذي أريد إجابته من هذا النص؟ «هل العميل غاضب؟» سؤال تصنيف، و«ما رقم الطلب؟» سؤال استخراج، و«لخّص الشكوى» سؤال تلخيص. صياغة السؤال نصف الحل، لأن كل سؤال يقود إلى أدوات مختلفة.",
            "في المثال نربط كل رسالة بسؤالها المناسب في قائمة أزواج، ونطبعها. هذه العادة — تحديد المهمة قبل الأداة — سترافقك في كل درس، وستحميك من استخدام نموذج ضخم لمشكلة يحلها عدّ بسيط.",
          ],
          en: [
            "Before any programming, ask: what question do I want answered from this text? 'Is the customer angry?' is classification, 'What is the order number?' is extraction, 'Summarize the complaint' is summarization. Framing the question is half the solution, because each question leads to different tools.",
            "In the example we pair each message with its suitable question in a list of pairs and print them. This habit—define the task before the tool—will accompany you in every lesson and protect you from using a huge model for a problem simple counting solves.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'jobs = [("التوصيل تأخر جدًا", "تصنيف: غاضب؟"), ("طلبي رقم 4521", "استخراج: رقم الطلب"), ("شرح طويل للمشكلة...", "تلخيص: ما الخلاصة؟")]\nfor message, question in jobs:\n    print(message, "|", question)',
          explanation: {
            ar: "(1) قائمة بين قوسين مربعين [] فيها أزواج بين قوسين عاديين، كل زوج: رسالة وسؤالها. (2) for تمر على الأزواج واحدًا واحدًا وتفك كل زوج إلى اسمين. (3) نطبع الرسالة وخطًا فاصلًا والسؤال. جرّب إضافة رسالة من حياتك واكتب سؤالها بنفسك.",
            en: "(1) A list in square brackets [] of pairs in parentheses; each pair is a message and its question. (2) for walks the pairs one by one, unpacking each into two names. (3) We print message, separator, and question. Try adding a message from your life and write its question yourself.",
          },
          expectedOutput:
            "التوصيل تأخر جدًا | تصنيف: غاضب؟\nطلبي رقم 4521 | استخراج: رقم الطلب\nشرح طويل للمشكلة... | تلخيص: ما الخلاصة؟",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بالسؤال لا بالأداة",
            en: "Tip: start with the question, not the tool",
          },
          body: {
            ar: "أشهر خطأ للمبتدئين هو سؤال «ما أحدث نموذج؟» قبل «ما مشكلتي بالضبط؟». اكتب سؤالك في جملة واحدة أولًا، وستختار الأداة نفسها تقريبًا.",
            en: "The most common beginner mistake is asking 'what is the newest model?' before 'what exactly is my problem?'. Write your question in one sentence first, and the tool almost chooses itself.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن أن الحاسوب يفهم كالإنسان",
          en: "Mistake: thinking the computer understands like a human",
        },
        body: {
          ar: "النموذج يحسب أنماطًا رقمية تعلمها من أمثلة كثيرة، ولا يملك تجربة ولا شعورًا. تذكّر هذا عند تقييم إجاباته وعدم تصديقها عمياء.",
          en: "A model computes numeric patterns learned from many examples; it has no experience or feeling. Remember this when judging its answers instead of trusting them blindly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء بنموذج ضخم لكل مشكلة",
          en: "Mistake: starting with a huge model for every problem",
        },
        body: {
          ar: "عدّ الكلمات أو قاعدة بسيطة قد يحل مشكلتك بسرعة ووضوح. ابدأ بالأبسط، ولا تصعد إلا عند الحاجة المثبتة.",
          en: "Counting words or a simple rule may solve your problem quickly and clearly. Start simplest, and only climb when proven necessary.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان العربية ولهجاتها",
          en: "Mistake: forgetting Arabic and its dialects",
        },
        body: {
          ar: "النص العربي فيه تشكيل وهمزات ولهجات تختلف عن الفصحى. سنعالج هذا صراحة في دروس التنظيف والتقطيع بدل تجاهله.",
          en: "Arabic text has diacritics, hamza variants, and dialects differing from standard Arabic. We will handle this explicitly in the cleaning and tokenization lessons instead of ignoring it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عدّ كلمات جملتك",
          en: "Exercise: count your sentence's words",
        },
        prompt: {
          ar: "اكتب جملة عربية من عندك في متغير، واطبعها، واطبع عدد حروفها وعدد كلماتها وقائمة كلماتها.",
          en: "Write your own Arabic sentence in a variable, print it, its character count, word count, and word list.",
        },
        requirements: {
          ar: [
            "استخدم len مرتين: مرة للنص ومرة للقائمة.",
            "استخدم split للحصول على الكلمات.",
          ],
          en: [
            "Use len twice: once for text, once for the list.",
            "Use split to get the words.",
          ],
        },
        hint: {
          ar: "ابدأ بنسخ مثال الدرس الأول ثم غيّر النص فقط.",
          en: "Start by copying the first example, then only change the text.",
        },
        solution: {
          language: "python",
          code: 'sentence = "الذكاء الاصطناعي يتعلم من النصوص"\nprint(sentence)\nprint("الحروف:", len(sentence))\nwords = sentence.split()\nprint("الكلمات:", words)\nprint("عدد الكلمات:", len(words))',
          explanation: {
            ar: "نفس أسطر المثال مع جملة جديدة وطباعة أوضح بعناوين عربية قبل كل عدد.",
            en: "The same example lines with a new sentence and clearer Arabic labels before each count.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف الأسئلة",
          en: "Exercise: classify the questions",
        },
        prompt: {
          ar: "اكتب ثلاث رسائل قصيرة، وحدد لكل واحدة نوع مهمتها: تصنيف أم استخراج أم تلخيص، واطبعها أزواجًا.",
          en: "Write three short messages, decide each one's task type—classification, extraction, or summarization—and print them as pairs.",
        },
        requirements: {
          ar: [
            "قائمة أزواج وحلقة for كما في الدرس.",
            "رسالة واحدة على الأقل بالعربية.",
          ],
          en: [
            "A list of pairs and a for loop as in the lesson.",
            "At least one message in Arabic.",
          ],
        },
        hint: {
          ar: "فكّر في رسائل تصلك فعلًا على هاتفك.",
          en: "Think of messages you actually receive on your phone.",
        },
        solution: {
          language: "python",
          code: 'jobs = [("المنتج ممتاز شكرًا", "تصنيف"), ("موعدي يوم الأحد", "استخراج"), ("قصة طويلة عن العطل", "تلخيص")]\nfor message, task in jobs:\n    print(task, ":", message)',
          explanation: {
            ar: "كل زوج يربط رسالة بنوع مهمتها، والحلقة تطبع النوع ثم الرسالة.",
            en: "Each pair links a message to its task type, and the loop prints type then message.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اللغة تواصل بشري، والنص لغتها المكتوبة، وNLP تعليم الحاسوب التعامل معها.",
      "الحاسوب يرى رموزًا وأرقامًا لا معاني ومشاعر كما تراها أنت.",
      "الغموض طبيعي في اللغة، والسياق هو مفتاح حله.",
      "حدد سؤالك من النص قبل اختيار أي أداة أو نموذج.",
      "طريقنا: تنظيف، تقطيع، عدّ، أرقام، ثم نماذج تفهم السياق.",
    ],
    takeawaysEn: [
      "Language is human communication, text is its written form, and NLP teaches computers to work with it.",
      "A computer sees symbols and numbers, not meanings and feelings as you do.",
      "Ambiguity is natural in language, and context is the key to resolving it.",
      "Define your question from the text before choosing any tool or model.",
      "Our road: clean, split, count, numbers, then models that understand context.",
    ],
    glossary: [
      {
        term: "Natural Language Processing (NLP)",
        definition: {
          ar: "معالجة اللغة الطبيعية: تعليم الحاسوب قراءة لغة البشر والتعامل معها.",
          en: "Teaching computers to read and work with human language.",
        },
      },
      {
        term: "Text",
        definition: {
          ar: "النص: اللغة حين تُكتب حروفًا وكلمات وجملًا.",
          en: "Language when written as letters, words, and sentences.",
        },
      },
      {
        term: "Context",
        definition: {
          ar: "السياق: الكلمات المحيطة والموقف الذي يحسم معنى الكلمة.",
          en: "Surrounding words and situation that decide a word's meaning.",
        },
      },
      {
        term: "Ambiguity",
        definition: {
          ar: "الغموض: احتمال الكلمة أو الجملة أكثر من معنى.",
          en: "A word or sentence allowing more than one meaning.",
        },
      },
      {
        term: "Classification",
        definition: {
          ar: "التصنيف: وضع النص في فئة مثل إيجابي أو سلبي.",
          en: "Placing text into a category such as positive or negative.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: first text counts\ntext = "معالجة اللغة الطبيعية ممتعة ومفيدة"\nwords = text.split()\nprint(text)\nprint("words:", len(words))\nprint(words)',
    quiz: [
      {
        questionAr:
          "زميلك يقول: «الحاسوب يفهم شعوري حين أكتب أنا سعيد». ما الرد الأدق؟",
        questionEn:
          "Your colleague says: 'The computer understands my feeling when I write I am happy.' Most accurate reply?",
        optionsAr: [
          "الحاسوب يرى رموزًا نحوّلها أرقامًا ويحسب أنماطًا، بلا شعور أو تجربة",
          "صحيح، لأنه يقرأ الكلمات مثلنا تمامًا",
          "صحيح فقط إذا كان النص عربيًا",
          "خطأ، لأن الحاسوب لا يستطيع قراءة النص أصلًا",
        ],
        optionsEn: [
          "The computer sees symbols we turn into numbers and computes patterns, with no feeling or experience",
          "True, because it reads words exactly like us",
          "True only if the text is Arabic",
          "Wrong, because computers cannot read text at all",
        ],
        answer: 0,
        explanationAr:
          "الحاسوب يعالج رموزًا وأرقامًا وأنماطًا متعلمة، لا معاني محسوسة كالإنسان.",
        explanationEn:
          "The computer processes symbols, numbers, and learned patterns, not felt meanings like a human.",
      },
      {
        questionAr:
          "رسالة: «طلبي رقم 7781 لم يصل». ما نوع المهمة الأنسب لاستخراج الرقم؟",
        questionEn:
          "Message: 'My order 7781 has not arrived.' Best task type to extract the number?",
        optionsAr: [
          "الترجمة",
          "استخراج المعلومات",
          "التلخيص",
          "المحادثة الحرة",
        ],
        optionsEn: [
          "Translation",
          "Information extraction",
          "Summarization",
          "Free conversation",
        ],
        answer: 1,
        explanationAr:
          "نريد عنصرًا محددًا من النص: رقم الطلب، وهذا استخراج معلومات.",
        explanationEn:
          "We want a specific element from the text—the order number—which is information extraction.",
      },
      {
        questionAr: "لماذا يصعب على الحاسوب فهم كلمة «عين» وحدها؟",
        questionEn:
          "Why is it hard for a computer to understand the word 'عين' alone?",
        optionsAr: [
          "لأنها كلمة قصيرة جدًا",
          "لأن العربية لا تُكتب على الحاسوب",
          "لأنها غامضة ولها معانٍ متعددة يحسمها السياق",
          "لأنها بلا حروف متحركة",
        ],
        optionsEn: [
          "Because it is a very short word",
          "Because Arabic cannot be typed on computers",
          "Because it is ambiguous with several meanings decided by context",
          "Because it has no vowels",
        ],
        answer: 2,
        explanationAr: "الغموض يجعل المعنى معتمدًا على الكلمات المحيطة والموقف.",
        explanationEn:
          "Ambiguity makes meaning depend on surrounding words and situation.",
      },
      {
        questionAr: "ما أول خطوة صحيحة قبل اختيار نموذج لمشكلة نصية؟",
        questionEn:
          "What is the correct first step before choosing a model for a text problem?",
        optionsAr: [
          "اختيار أكبر نموذج متاح",
          "ترجمة كل النصوص إلى الإنجليزية",
          "حذف كل علامات الترقيم فورًا",
          "صياغة السؤال المطلوب إجابته من النص في جملة واحدة",
        ],
        optionsEn: [
          "Choosing the largest available model",
          "Translating all texts to English",
          "Deleting all punctuation immediately",
          "Framing the question to answer from the text in one sentence",
        ],
        answer: 3,
        explanationAr:
          "تحديد المهمة أولًا يقود لاختيار الأداة المناسبة وربما الأبسط.",
        explanationEn:
          "Defining the task first leads to the right, possibly simplest, tool.",
      },
    ],
  },
  {
    slug: "nlp-python-tools-setup",
    titleAr:
      "إعداد Python والأدوات بلطف: أول ملف وأول تشغيل (Python and Tools Setup)",
    titleEn:
      "Setting up Python and tools gently: your first file and first run",
    summaryAr:
      "خطوة بخطوة وبلا استعجال: ما Python؟ وكيف تثبّته من موقعه الرسمي؟ وما المحرر والطرفية والبيئة الافتراضية ومدير الحزم؟ ستنشئ مجلد مشروعك الأول وتشغّل أول ملف وتتحقق أن كل شيء يعمل، قبل أي محتوى صعب.",
    summaryEn:
      "Step by step with no rush: what is Python, how do you install it from its official site, and what are an editor, terminal, virtual environment, and package manager? You will create your first project folder, run your first file, and verify everything works before any hard content.",
    duration: "55 دقيقة",
    source: "https://docs.python.org/3/tutorial/index.html",
    prerequisitesAr: [
      "الدرس السابق: ما اللغة والنص، وكتبت أول أسطر وقرأتها.",
      "تحتاج حاسوبًا متصلًا بالإنترنت للتثبيت مرة واحدة فقط.",
    ],
    prerequisitesEn: [
      "Previous lesson: what language and text are, and you read your first lines.",
      "You need a computer with internet for a one-time installation.",
    ],
    objectivesAr: [
      "شرح Python والمحرر والطرفية بكلمات بسيطة.",
      "تثبيت Python من موقعه الرسمي والتحقق من إصداره.",
      "إنشاء مجلد مشروع وملف أول وتشغيله من الطرفية.",
      "فهم البيئة الافتراضية ومدير الحزم pip ولماذا نستخدمهما.",
      "التعرف مكتبات المجال القادمة: NLTK وspaCy وscikit-learn وHugging Face دون تثبيتها كلها الآن.",
    ],
    objectivesEn: [
      "Explain Python, editor, and terminal in simple words.",
      "Install Python from its official site and verify its version.",
      "Create a project folder and first file and run it from the terminal.",
      "Understand virtual environments and the pip package manager and why we use them.",
      "Meet the field's upcoming libraries—NLTK, spaCy, scikit-learn, Hugging Face—without installing them all now.",
    ],
    explanationAr: [
      "Python لغة برمجة (Programming Language) أي لغة نكتب بها أوامر يفهمها الحاسوب، وتشبه الإنجليزية البسيطة لذلك يبدأ بها المبتدئون. ثبّتها فقط من الموقع الرسمي python.org، واختر إصدارًا حديثًا مستقرًا (3.11 أو أحدث). على Windows فعّل خيار «Add python.exe to PATH» أثناء التثبيت حتى تعمل كلمة python من أي مكان، وعلى macOS وLinux قد تكون مثبتة أصلًا باسم python3.",
      "تحتاج أداتين فقط للبدء: محرر نصوص للبرمجة (Code Editor) مثل VS Code تكتب فيه ملفاتك، وطرفية (Terminal) وهي نافذة تكتب فيها أوامر نصية للحاسوب مثل «شغّل هذا الملف». لا تخف من الطرفية؛ ستستخدم أوامر قليلة جدًا وتتكرر: الدخول لمجلد، وتشغيل ملف Python.",
      "البيئة الافتراضية (Virtual Environment) مجلد خاص بمشروعك يحفظ مكتباته منفصلة عن بقية الحاسوب، حتى لا تتعارض إصدارات مشاريعك. تنشئها مرة واحدة بأمر python -m venv .venv ثم تفعّلها. ومدير الحزم pip هو أداة تثبيت المكتبات (Libraries) وهي شيفرات جاهزة كتبها آخرون، مثل مكتبة لمعالجة النصوص، بدل كتابة كل شيء من الصفر.",
      "مكتبات مجالنا التي ستقابلها لاحقًا بالتدريج: NLTK للتعليم والتقطيع، وspaCy لمعالجة سريعة احترافية، وscikit-learn للتصنيف الكلاسيكي، وHugging Face Transformers للنماذج الحديثة الجاهزة. لن نثبّت شيئًا منها الآن؛ دروسنا الأولى تستخدم Python وحده حتى تفهم الأساس بيدك قبل أن تخفيه المكتبات عنك.",
    ],
    explanationEn: [
      "Python is a programming language—a language we write commands in that the computer understands—and it resembles simple English, which is why beginners start with it. Install it only from the official site python.org, choosing a recent stable version (3.11 or newer). On Windows enable 'Add python.exe to PATH' during installation so the word python works anywhere; on macOS and Linux it may already be installed as python3.",
      "You need only two tools to start: a code editor such as VS Code where you write your files, and a terminal—a window where you type text commands to the computer such as 'run this file'. Do not fear the terminal; you will use very few repeated commands: enter a folder, and run a Python file.",
      "A virtual environment is a folder private to your project holding its libraries separate from the rest of the computer, so project versions never clash. You create it once with python -m venv .venv and activate it. The pip package manager installs libraries—ready-made code written by others, such as a text-processing library—instead of writing everything from scratch.",
      "Our field's libraries you will meet gradually: NLTK for teaching and tokenization, spaCy for fast professional processing, scikit-learn for classic classification, and Hugging Face Transformers for modern ready-made models. We install none of them now; early lessons use Python alone so you understand the foundation by hand before libraries hide it from you.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أول ملف يعمل",
          en: "Start here: your first working file",
        },
        paragraphs: {
          ar: [
            "أنشئ مجلدًا باسم nlp-course، وداخله ملفًا باسم hello.py — الامتداد .py يعني ملف Python. اكتب الأسطر التالية في المحرر واحفظ، ثم في الطرفية ادخل المجلد واكتب python hello.py واضغط Enter. إن رأيت النتيجة نفسها فقد نجحت أهم خطوة في الكورس.",
            "قبل التشغيل تحقق من التثبيت بأمر python --version (أو python3 --version أو py --version على Windows) وسيطبع رقم الإصدار. لا يهم الرقم الدقيق ما دام يبدأ بـ3.11 أو أعلى.",
          ],
          en: [
            "Create a folder named nlp-course, and inside it a file named hello.py—the .py extension means a Python file. Write the following lines in the editor and save, then in the terminal enter the folder and type python hello.py and press Enter. If you see the same result, you have succeeded at the course's most important step.",
            "Before running, verify installation with python --version (or python3 --version, or py --version on Windows); it prints the version number. The exact number does not matter as long as it starts with 3.11 or higher.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print("مرحبًا! أول ملف Python يعمل")\nname = "متعلم معالجة اللغة"\nprint("أهلًا بك يا", name)\nprint(2 + 3)',
          explanation: {
            ar: "(1) print تعرض النص بين علامتي التنصيص. (2) نحفظ اسمًا في متغير name؛ المتغير صندوق له اسم نضع فيه قيمة. (3) print تعرض نصًا وقيمة المتغير معًا، والفاصلة تفصل بينهما بمسافة. (4) الحاسوب يحسب 2 + 3 ويعرض النتيجة، فهو آلة حساب قبل كل شيء. غيّر الاسم إلى اسمك وشغّل من جديد.",
            en: "(1) print displays the quoted text. (2) We store a name in the variable name; a variable is a named box holding a value. (3) print shows text and the variable's value together, comma separating with a space. (4) The computer computes 2 + 3 and shows the result—it is a calculator before all else. Change the name to yours and run again.",
          },
          expectedOutput:
            "مرحبًا! أول ملف Python يعمل\nأهلًا بك يا متعلم معالجة اللغة\n5",
        },
        table: {
          title: {
            ar: "أدواتك الأولى ووظيفة كل واحدة",
            en: "Your first tools and each one's job",
          },
          headers: {
            ar: ["الأداة", "وظيفتها ببساطة", "متى تستخدمها"],
            en: ["Tool", "Its job simply", "When you use it"],
          },
          rows: [
            {
              cellsAr: ["Python", "اللغة التي تكتب بها الأوامر", "كل درس"],
              cellsEn: [
                "Python",
                "The language you write commands in",
                "Every lesson",
              ],
            },
            {
              cellsAr: ["المحرر VS Code", "كتابة الملفات وحفظها", "كل درس"],
              cellsEn: [
                "VS Code editor",
                "Writing and saving files",
                "Every lesson",
              ],
            },
            {
              cellsAr: ["الطرفية Terminal", "تشغيل الملفات والأوامر", "كل درس"],
              cellsEn: [
                "Terminal",
                "Running files and commands",
                "Every lesson",
              ],
            },
            {
              cellsAr: [
                "البيئة الافتراضية venv",
                "عزل مكتبات مشروعك",
                "مرة عند إنشاء المشروع",
              ],
              cellsEn: [
                "Virtual environment venv",
                "Isolating your project's libraries",
                "Once when creating the project",
              ],
            },
            {
              cellsAr: ["pip", "تثبيت مكتبات جاهزة", "عند الحاجة لمكتبة"],
              cellsEn: [
                "pip",
                "Installing ready-made libraries",
                "When a library is needed",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التحقق من بيئتك من داخل Python",
          en: "Checking your environment from inside Python",
        },
        paragraphs: {
          ar: [
            "يمكنك سؤال Python نفسه عن إصداره وعن المكتبات المتاحة. المكتبة القياسية (Standard Library) تأتي مع Python جاهزة وفيها أدوات نصوص قوية سنستخدمها كثيرًا مثل re للبحث بأنماط وcollections للعدّ، دون أي تثبيت إضافي.",
            "في المثال نستورد أداة فحص ونطبع إصدار Python الرئيسي وهل مكتبتان قياسيتان موجودتان. كلمة import تعني «اجلب أداة جاهزة إلى ملفي».",
          ],
          en: [
            "You can ask Python itself about its version and available libraries. The standard library comes ready with Python and holds strong text tools we will use often, such as re for pattern search and collections for counting, with no extra installation.",
            "In the example we import a checking tool and print Python's major version and whether two standard libraries exist. The word import means 'bring a ready tool into my file'.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import sys\nimport importlib.util\nprint("إصدار Python الرئيسي:", sys.version_info.major)\nprint("مكتبة re موجودة:", importlib.util.find_spec("re") is not None)\nprint("مكتبة collections موجودة:", importlib.util.find_spec("collections") is not None)',
          explanation: {
            ar: "(1) import sys يجلب أدوات النظام. (2) importlib.util أداة فحص المكتبات. (3) sys.version_info.major هو الرقم الأول من الإصدار وسيكون 3. (4) find_spec تبحث عن مكتبة re، وis not None تعني «وُجدت». (5) نفس الفحص لمكتبة collections. إن ظهر True مرتين فبيئتك سليمة.",
            en: "(1) import sys brings system tools. (2) importlib.util is the library-checking tool. (3) sys.version_info.major is the version's first number, which will be 3. (4) find_spec searches for the re library, and is not None means 'found'. (5) Same check for collections. If True appears twice, your environment is healthy.",
          },
          expectedOutput:
            "إصدار Python الرئيسي: 3\nمكتبة re موجودة: True\nمكتبة collections موجودة: True",
        },
      },
      {
        title: {
          ar: "تنظيم مجلد المشروع من اليوم الأول",
          en: "Organizing the project folder from day one",
        },
        paragraphs: {
          ar: [
            "عادة صغيرة توفر عليك فوضى كبيرة: مجلد واحد للكورس، وملف لكل درس باسم واضح، ومجلد data للنصوص التي ستعالجها. أنشئ البيئة الافتراضية داخل مجلد الكورس بأمر python -m venv .venv وفعّلها قبل تثبيت أي مكتبة لاحقًا.",
            "في المثال نمثّل بنية المجلدات بقاموس ونطبعها، لترى الشكل المقصود. أسماء الملفات بالإنجليزية وبلا مسافات عادة آمنة في كل الأنظمة.",
          ],
          en: [
            "A small habit saves big chaos: one folder for the course, a clearly named file per lesson, and a data folder for texts you will process. Create the virtual environment inside the course folder with python -m venv .venv and activate it before installing any library later.",
            "In the example we represent the folder structure as a dictionary and print it, so you see the intended shape. English file names without spaces are a safe habit on every system.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'project = {"nlp-course": ["hello.py", "lesson03_text.py", "data/", ".venv/"]}\nfor folder, files in project.items():\n    print(folder)\n    for file_name in files:\n        print("  -", file_name)',
          explanation: {
            ar: "(1) قاموس مفتاحه اسم المجلد وقيمته قائمة ملفاته. (2) for تمر على المجلدات. (3) نطبع اسم المجلد. (4) حلقة داخلية تمر على ملفاته. (5) نطبع مسافتين وشرطة ثم اسم الملف لتبدو البنية شجرية. جرّب إضافة ملف درسك التالي إلى القائمة.",
            en: "(1) A dictionary whose key is the folder name and value is its file list. (2) for walks the folders. (3) Print the folder name. (4) An inner loop walks its files. (5) Print two spaces, a dash, then the file name so the structure looks like a tree. Try adding your next lesson's file to the list.",
          },
          expectedOutput:
            "nlp-course\n  - hello.py\n  - lesson03_text.py\n  - data/\n  - .venv/",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا تثبّت كل المكتبات الآن",
            en: "Note: do not install every library now",
          },
          body: {
            ar: "تثبيت مكتبات كثيرة قبل فهم الأساس يسبب أخطاء محبطة. سنثبّت كل مكتبة في درسها حين تحتاجها فعلًا، وبأمر pip واحد واضح.",
            en: "Installing many libraries before understanding basics causes frustrating errors. We will install each library in its lesson when truly needed, with one clear pip command.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: التثبيت من موقع غير رسمي",
          en: "Mistake: installing from an unofficial site",
        },
        body: {
          ar: "مواقع عشوائية قد تحمل نسخًا معدلة ضارة. المصدر الوحيد python.org أو متجر نظامك الرسمي.",
          en: "Random sites may carry harmful modified copies. The only source is python.org or your system's official store.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان حفظ الملف قبل التشغيل",
          en: "Mistake: forgetting to save the file before running",
        },
        body: {
          ar: "الطرفية تشغّل النسخة المحفوظة على القرص لا ما تراه في المحرر. احفظ بـCtrl+S ثم شغّل.",
          en: "The terminal runs the saved copy on disk, not what you see in the editor. Save with Ctrl+S, then run.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسماء ملفات بمسافات وعربية",
          en: "Mistake: file names with spaces and Arabic",
        },
        body: {
          ar: "قد تعمل، لكنها تسبب مشاكل في الأوامر والأدوات. استخدم إنجليزية وشرطات سفلية: lesson03_text.py.",
          en: "They may work, but cause trouble in commands and tools. Use English and underscores: lesson03_text.py.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة تعريفك",
          en: "Exercise: your identity card",
        },
        prompt: {
          ar: "اكتب ملفًا يطبع اسمك وهدفك من الكورس وعدد أيام تخصّصها أسبوعيًا، باستخدام متغيرات.",
          en: "Write a file printing your name, your goal from the course, and days per week you will dedicate, using variables.",
        },
        requirements: {
          ar: [
            "ثلاثة متغيرات على الأقل.",
            "شغّل الملف من الطرفية وتأكد من النتيجة.",
          ],
          en: [
            "At least three variables.",
            "Run the file from the terminal and verify the result.",
          ],
        },
        hint: {
          ar: "ابدأ بنسخ مثال hello.py وعدّله.",
          en: "Start by copying the hello.py example and modify it.",
        },
        solution: {
          language: "python",
          code: 'name = "سارة"\ngoal = "بناء روبوت دعم عربي"\ndays = 4\nprint("الاسم:", name)\nprint("الهدف:", goal)\nprint("أيام أسبوعيًا:", days)',
          explanation: {
            ar: "ثلاثة متغيرات تحفظ الاسم والهدف والأيام، وثلاث طباعات تعرضها بعناوين واضحة.",
            en: "Three variables store name, goal, and days, and three prints show them with clear labels.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص المكتبات القياسية",
          en: "Exercise: check standard libraries",
        },
        prompt: {
          ar: "افحص وجود مكتبات json وmath وstring واطبع نتيجة كل واحدة.",
          en: "Check for the json, math, and string libraries and print each result.",
        },
        requirements: {
          ar: [
            "استخدم importlib.util.find_spec كما في الدرس.",
            "حلقة for على قائمة أسماء المكتبات.",
          ],
          en: [
            "Use importlib.util.find_spec as in the lesson.",
            "A for loop over the library names list.",
          ],
        },
        hint: {
          ar: "ضع الأسماء في قائمة ومرّ عليها.",
          en: "Put the names in a list and walk it.",
        },
        solution: {
          language: "python",
          code: 'import importlib.util\nfor lib in ["json", "math", "string"]:\n    print(lib, importlib.util.find_spec(lib) is not None)',
          explanation: {
            ar: "الحلقة تفحص كل مكتبة وتطبع اسمها ونتيجة الفحص، وكلها قياسية فتظهر True.",
            en: "The loop checks each library and prints its name and result; all are standard so True appears.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Python لغة أوامر قريبة من الإنجليزية، تُثبّت من python.org فقط.",
      "المحرر للكتابة والطرفية للتشغيل، وأوامرك قليلة ومتكررة.",
      "البيئة الافتراضية تعزل مكتبات مشروعك، وpip يثبّتها.",
      "المكتبة القياسية قوية وتكفي دروسنا الأولى دون تثبيت.",
      "مكتبات المجال تأتي بالتدريج: NLTK وspaCy وscikit-learn وHugging Face.",
    ],
    takeawaysEn: [
      "Python is a command language close to English, installed only from python.org.",
      "The editor is for writing and the terminal for running; your commands are few and repeated.",
      "A virtual environment isolates your project's libraries, and pip installs them.",
      "The standard library is powerful and suffices for early lessons with no installation.",
      "Field libraries come gradually: NLTK, spaCy, scikit-learn, and Hugging Face.",
    ],
    glossary: [
      {
        term: "Python",
        definition: {
          ar: "لغة برمجة قريبة من الإنجليزية نستخدمها طوال الكورس.",
          en: "A programming language close to English used throughout the course.",
        },
      },
      {
        term: "Terminal",
        definition: {
          ar: "الطرفية: نافذة أوامر نصية لتشغيل الملفات والأدوات.",
          en: "A text-command window for running files and tools.",
        },
      },
      {
        term: "Virtual environment",
        definition: {
          ar: "البيئة الافتراضية: مجلد يعزل مكتبات مشروعك عن بقية الحاسوب.",
          en: "A folder isolating your project's libraries from the rest of the computer.",
        },
      },
      {
        term: "pip",
        definition: {
          ar: "مدير الحزم: أداة تثبيت المكتبات الجاهزة.",
          en: "The package manager: a tool for installing ready-made libraries.",
        },
      },
      {
        term: "Library",
        definition: {
          ar: "المكتبة: شيفرة جاهزة كتبها آخرون تستوردها بدل كتابتها.",
          en: "Ready-made code by others that you import instead of writing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: environment check\nimport sys\nprint("Python major version:", sys.version_info.major)\nprint("Ready for text processing")',
    quiz: [
      {
        questionAr: "أمر python --version طبع «Python 3.12.1». ماذا يعني هذا؟",
        questionEn:
          "The command python --version printed 'Python 3.12.1'. What does it mean?",
        optionsAr: [
          "Python مثبت وجاهز، وإصداره 3.12.1",
          "حدث خطأ ويجب إعادة التثبيت",
          "الملف يعمل بنجاح",
          "المكتبات كلها مثبتة",
        ],
        optionsEn: [
          "Python is installed and ready, version 3.12.1",
          "An error occurred and you must reinstall",
          "The file ran successfully",
          "All libraries are installed",
        ],
        answer: 0,
        explanationAr: "الأمر يعرض رقم الإصدار المثبت، و3.12 إصدار حديث مناسب.",
        explanationEn:
          "The command shows the installed version number, and 3.12 is a suitable recent version.",
      },
      {
        questionAr: "لماذا ننشئ بيئة افتراضية لكل مشروع؟",
        questionEn: "Why create a virtual environment per project?",
        optionsAr: [
          "لجعل الحاسوب أسرع",
          "لعزل مكتبات المشروع وإصداراتها عن بقية المشاريع",
          "لتشغيل Python دون تثبيت",
          "لحماية الملفات من الحذف",
        ],
        optionsEn: [
          "To make the computer faster",
          "To isolate the project's libraries and versions from other projects",
          "To run Python without installing it",
          "To protect files from deletion",
        ],
        answer: 1,
        explanationAr: "العزل يمنع تعارض الإصدارات بين مشاريعك المختلفة.",
        explanationEn:
          "Isolation prevents version conflicts between your different projects.",
      },
      {
        questionAr:
          "كتبت شيفرة في المحرر وشغّلت الملف فظهرت النتيجة القديمة. السبب الأرجح؟",
        questionEn:
          "You wrote code in the editor and ran the file but saw the old result. Most likely cause?",
        optionsAr: [
          "Python لا يحب التعديلات",
          "الطرفية تحتاج إعادة تشغيل الحاسوب",
          "لم تحفظ الملف قبل التشغيل",
          "اسم الملف طويل",
        ],
        optionsEn: [
          "Python dislikes edits",
          "The terminal needs a computer restart",
          "You did not save the file before running",
          "The file name is long",
        ],
        answer: 2,
        explanationAr: "الطرفية تشغّل النسخة المحفوظة على القرص، فاحفظ أولًا.",
        explanationEn:
          "The terminal runs the saved copy on disk, so save first.",
      },
      {
        questionAr: "ما وظيفة pip؟",
        questionEn: "What is pip's job?",
        optionsAr: [
          "تحرير الملفات النصية",
          "ترجمة النصوص بين اللغات",
          "عدّ كلمات النص",
          "تثبيت مكتبات جاهزة كتبها آخرون",
        ],
        optionsEn: [
          "Editing text files",
          "Translating texts between languages",
          "Counting text words",
          "Installing ready-made libraries written by others",
        ],
        answer: 3,
        explanationAr: "pip مدير حزم يثبّت المكتبات في بيئة مشروعك.",
        explanationEn:
          "pip is a package manager installing libraries into your project environment.",
      },
    ],
  },
  {
    slug: "nlp-first-text-processing-python",
    titleAr:
      "أول معالجة نص بـPython: متغيرات ونصوص وقوائم ودوال (First Text Processing)",
    titleEn:
      "First text processing with Python: variables, strings, lists, and functions",
    summaryAr:
      "الآن تعالج نصًا حقيقيًا بيدك: تحفظ النص في متغير، وتستخدم أدوات النصوص الجاهزة مثل التكبير والتصغير والاستبدال، وتمر على قائمة جمل بحلقة، وتكتب أول دالة تعيد استخدامها. كل مفهوم جديد يُشرح بكلمات بسيطة قبل استخدامه.",
    summaryEn:
      "Now you process real text by hand: store text in a variable, use ready string tools such as upper, lower, and replace, walk a list of sentences with a loop, and write your first reusable function. Every new concept is explained in simple words before use.",
    duration: "60 دقيقة",
    source: "https://docs.python.org/3/tutorial/introduction.html",
    prerequisitesAr: [
      "الدرس السابق: ثبّت Python وشغّلت أول ملف بنجاح.",
      "تعرف print والمتغير والقائمة والقاموس من الدرسين الماضيين.",
    ],
    prerequisitesEn: [
      "Previous lesson: you installed Python and ran your first file successfully.",
      "You know print, variables, lists, and dictionaries from the past two lessons.",
    ],
    objectivesAr: [
      "حفظ النص في متغير ودمج نصوص معًا.",
      "استخدام أدوات النص: lower وupper وstrip وreplace وsplit.",
      "المرور على قائمة جمل بحلقة for ومعالجة كل جملة.",
      "كتابة دالة بسيطة تستقبل نصًا وتعيد نتيجة.",
      "قراءة رسالة خطأ شائعة وإصلاحها بهدوء.",
    ],
    objectivesEn: [
      "Store text in a variable and join texts together.",
      "Use string tools: lower, upper, strip, replace, and split.",
      "Walk a list of sentences with a for loop and process each.",
      "Write a simple function taking text and returning a result.",
      "Read a common error message and fix it calmly.",
    ],
    explanationAr: [
      "النص في Python يسمى سلسلة (String) ويُكتب بين علامتي تنصيص، والمتغير (Variable) صندوق مسمى يحفظ قيمة لتستخدمها لاحقًا. يمكنك دمج نصين بعلامة + كما تجمع عددين، أو بفاصلة داخل print. النص الأصلي لا يتغير أبدًا بأدوات المعالجة؛ كل أداة تعيد نصًا جديدًا، وهذه نقطة تربك المبتدئين: إن لم تحفظ النتيجة في متغير ضاعت.",
      "أدوات النص الجاهزة تسمى طرقًا (Methods) وتُستدعى بنقطة بعد النص: lower تصغّر الحروف الإنجليزية، وupper تكبّرها، وstrip تزيل المسافات الزائدة من الطرفين، وreplace تستبدل جزءًا بآخر، وsplit تقطع عند المسافات. هذه الأدوات الخمس ستحل وحدها جزءًا كبيرًا من تنظيف النصوص الحقيقية.",
      "القائمة (List) مجموعة مرتبة من العناصر بين قوسين مربعين، وحلقة for تمر عليها عنصرًا عنصرًا. حين تعالج مئة تعليق لن تكتب مئة سطر؛ تكتب حلقة واحدة تعالج كل تعليق بنفس الطريقة. الإزاحة (Indentation) أي المسافات في أول السطر تخبر Python أن السطر داخل الحلقة، وهي جزء من اللغة لا زخرفة.",
      "الدالة (Function) وصفة مسماة: تعطيها مدخلًا فتعيد مخرجًا، وتكتبها مرة وتستدعيها مرارًا. كلمة def تعرّف الدالة، وreturn تعيد النتيجة. من اليوم سنبني كل خطوة معالجة كدالة صغيرة واضحة، فيصبح برنامجك سلسلة وصفات مفهومة بدل كتلة واحدة مخيفة.",
    ],
    explanationEn: [
      "Text in Python is called a string, written in quotes, and a variable is a named box storing a value for later use. You can join two texts with + as you add numbers, or with a comma inside print. The original text never changes by processing tools; each tool returns a new text—a point confusing beginners: if you do not store the result in a variable, it is lost.",
      "Ready text tools are called methods, invoked with a dot after the text: lower makes English letters small, upper makes them capital, strip removes extra spaces at both ends, replace swaps one part for another, and split cuts at spaces. These five tools alone solve a large part of cleaning real texts.",
      "A list is an ordered collection of items in square brackets, and a for loop walks it item by item. When processing a hundred reviews you will not write a hundred lines; you write one loop processing each review the same way. Indentation—the spaces at a line's start—tells Python the line is inside the loop; it is part of the language, not decoration.",
      "A function is a named recipe: give it input and it returns output; write it once, call it many times. The word def defines the function, and return gives back the result. From today we build each processing step as a small clear function, so your program becomes a chain of understandable recipes instead of one scary block.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: نص وأدواته الخمس",
          en: "Start here: a text and its five tools",
        },
        paragraphs: {
          ar: [
            "خذ تعليقًا فوضويًا كما يكتبه البشر فعلًا: مسافات زائدة وحروف كبيرة. سننظفه بأدوات النص واحدة واحدة ونطبع بعد كل خطوة لترى أثرها بعينك، لأن التعلم بالملاحظة أثبت من الحفظ.",
            "لاحظ أننا نحفظ نتيجة كل خطوة في متغير جديد؛ النص الأصلي يبقى كما هو، وهذا يحميك من فقدان البيانات الأصلية.",
          ],
          en: [
            "Take a messy review as humans actually write it: extra spaces and capital letters. We clean it with string tools one by one, printing after each step so you see its effect with your eyes, because learning by observation beats memorizing.",
            "Notice we store each step's result in a new variable; the original text stays as is, protecting you from losing the original data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'review = "  Great Product and FAST delivery  "\nclean = review.strip()\nsmall = clean.lower()\nprint("الأصلي:", review)\nprint("بعد إزالة المسافات:", clean)\nprint("بعد التصغير:", small)\nprint("الكلمات:", small.split())',
          explanation: {
            ar: "(1) نحفظ التعليق الفوضوي في review. (2) strip تزيل المسافات من الطرفين وتحفظ النتيجة في clean. (3) lower تصغّر كل الحروف الإنجليزية. (4) نطبع الأصلي لنقارن. (5) نطبع بعد إزالة المسافات. (6) نطبع بعد التصغير. (7) split تقطع عند المسافات فتعطي قائمة كلمات نظيفة. جرّب حذف سطر strip ولاحظ الفرق.",
            en: "(1) Store the messy review in review. (2) strip removes end spaces, storing the result in clean. (3) lower makes all English letters small. (4) Print the original to compare. (5) Print after stripping. (6) Print after lowering. (7) split cuts at spaces giving a clean word list. Try deleting the strip line and notice the difference.",
          },
          expectedOutput:
            "الأصلي:   Great Product and FAST delivery  \nبعد إزالة المسافات: Great Product and FAST delivery\nبعد التصغير: great product and fast delivery\nالكلمات: ['great', 'product', 'and', 'fast', 'delivery']",
        },
        table: {
          title: {
            ar: "أدوات النص الخمس الأساسية",
            en: "The five essential string tools",
          },
          headers: {
            ar: ["الأداة", "ماذا تفعل", "مثال سريع"],
            en: ["Tool", "What it does", "Quick example"],
          },
          rows: [
            {
              cellsAr: [
                "strip",
                "تزيل مسافات الطرفين",
                "«  مرحبا  » تصبح «مرحبا»",
              ],
              cellsEn: [
                "strip",
                "Removes end spaces",
                "'  hello  ' becomes 'hello'",
              ],
            },
            {
              cellsAr: [
                "lower / upper",
                "تصغير أو تكبير الحروف الإنجليزية",
                "Great تصبح great",
              ],
              cellsEn: [
                "lower / upper",
                "Lowercase or uppercase English letters",
                "Great becomes great",
              ],
            },
            {
              cellsAr: [
                "replace",
                "تستبدل جزءًا بآخر",
                "استبدال «سيئ» بـ«غير جيد»",
              ],
              cellsEn: [
                "replace",
                "Replaces one part with another",
                "Replace 'bad' with 'not good'",
              ],
            },
            {
              cellsAr: ["split", "تقطع النص كلمات", "جملة تصبح قائمة كلمات"],
              cellsEn: [
                "split",
                "Cuts text into words",
                "A sentence becomes a word list",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حلقة تعالج قائمة تعليقات",
          en: "A loop processing a list of reviews",
        },
        paragraphs: {
          ar: [
            "الآن ثلاث تعليقات دفعة واحدة. الحلقة تطبق نفس التنظيف والعدّ على كل تعليق، ولو كانوا ألفًا لبقيت الأسطر نفسها. هذه هي قوة البرمجة: تكتب المنطق مرة ويعمل على أي عدد.",
            "انتبه للإزاحة: الأسطر المزاحة تحت for هي جسم الحلقة وتتكرر، والسطر غير المزاح بعدها يعمل مرة واحدة في النهاية.",
          ],
          en: [
            "Now three reviews at once. The loop applies the same cleaning and counting to each review; if they were a thousand, the lines would stay the same. This is programming's power: write the logic once and it works on any number.",
            "Mind the indentation: lines indented under for are the loop body and repeat; the unindented line after runs once at the end.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'reviews = ["منتج رائع والتوصيل سريع", "الجودة سيئة جدًا", "سعر مناسب وتغليف جميل جدًا"]\nfor review in reviews:\n    words = review.split()\n    print(review, "| كلمات:", len(words))\nprint("انتهت المعالجة")',
          explanation: {
            ar: "(1) قائمة فيها ثلاث تعليقات عربية. (2) for تمر على كل تعليق وتسميه review مؤقتًا. (3) سطر مزاح: نقطع التعليق كلمات. (4) سطر مزاح: نطبع التعليق وعدد كلماته. (5) سطر غير مزاح يطبع مرة واحدة بعد انتهاء الحلقة. جرّب إضافة تعليق رابع ولاحظ أنه يُعالج دون أسطر جديدة.",
            en: "(1) A list of three Arabic reviews. (2) for walks each review, temporarily naming it review. (3) Indented line: cut the review into words. (4) Indented line: print the review and its word count. (5) Unindented line prints once after the loop ends. Try adding a fourth review and notice it is processed with no new lines.",
          },
          expectedOutput:
            "منتج رائع والتوصيل سريع | كلمات: 4\nالجودة سيئة جدًا | كلمات: 3\nسعر مناسب وتغليف جميل جدًا | كلمات: 5\nانتهت المعالجة",
        },
      },
      {
        title: {
          ar: "أول دالة: وصفة تعيد استخدامها",
          en: "Your first function: a reusable recipe",
        },
        paragraphs: {
          ar: [
            "نحوّل خطوات التنظيف إلى دالة اسمها clean_text تستقبل نصًا وتعيد نصًا نظيفًا. بعد تعريفها نستدعيها على أي نص بسطر واحد، وإن أردت تحسين التنظيف لاحقًا تعدّل مكانًا واحدًا فقط.",
            "الدوال الصغيرة الواضحة هي أسلوب المحترفين: كل دالة تفعل شيئًا واحدًا واسمها يشرحها. سنبني بهذا الأسلوب خط معالجة كاملًا في الدروس القادمة.",
          ],
          en: [
            "We turn the cleaning steps into a function named clean_text that takes text and returns clean text. After defining it, we call it on any text in one line, and if you later improve cleaning you edit one place only.",
            "Small clear functions are the professional style: each does one thing and its name explains it. We will build a full processing pipeline in this style in coming lessons.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def clean_text(text):\n    text = text.strip()\n    text = text.lower()\n    return text\n\nprint(clean_text("  Hello NLP World  "))\nprint(clean_text("  Python Is FUN "))',
          explanation: {
            ar: "(1) def تعرّف دالة اسمها clean_text تستقبل text. (2) سطر مزاح داخل الدالة: إزالة مسافات الطرفين. (3) تصغير الحروف. (4) return تعيد النتيجة لمن استدعى الدالة. (5) سطر فارغ للفصل. (6) نستدعي الدالة على نص فوضوي ونطبع النتيجة. (7) استدعاء ثانٍ بنص آخر دون تكرار الخطوات. جرّب إضافة replace داخل الدالة.",
            en: "(1) def defines a function clean_text taking text. (2) Indented line inside the function: strip end spaces. (3) Lowercase the letters. (4) return gives the result back to the caller. (5) A blank separator line. (6) Call the function on messy text and print the result. (7) A second call with other text without repeating steps. Try adding replace inside the function.",
          },
          expectedOutput: "hello nlp world\npython is fun",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رسالة الخطأ صديقك",
            en: "Tip: the error message is your friend",
          },
          body: {
            ar: "إن ظهر خطأ، اقرأ آخر سطر فيه أولًا: يخبرك نوع المشكلة ورقم السطر. أخطاء الإزاحة والتنصيص هي الأشهر للمبتدئين وتصلح في ثوانٍ.",
            en: "If an error appears, read its last line first: it tells you the problem type and line number. Indentation and quote errors are the most common for beginners and fix in seconds.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان حفظ نتيجة الأداة",
          en: "Mistake: forgetting to store a tool's result",
        },
        body: {
          ar: "كتابة text.lower() وحدها لا تغيّر text؛ الأداة تعيد نصًا جديدًا يجب حفظه: text = text.lower().",
          en: "Writing text.lower() alone does not change text; the tool returns new text you must store: text = text.lower().",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إزاحة غير متسقة",
          en: "Mistake: inconsistent indentation",
        },
        body: {
          ar: "خلط المسافات داخل الحلقة أو الدالة يسبب خطأ IndentationError. استخدم أربع مسافات دائمًا ودع المحرر يساعدك.",
          en: "Mixed spaces inside a loop or function cause IndentationError. Always use four spaces and let the editor help.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ: تنصيص غير مغلق", en: "Mistake: unclosed quotes" },
        body: {
          ar: "نسيان علامة تنصيص الإغلاق يجعل Python يظن بقية الملف نصًا. راجع السطر الذي بدأ عنده الخطأ.",
          en: "Forgetting the closing quote makes Python think the rest of the file is text. Check the line where the error began.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: منظف تعليقات", en: "Exercise: review cleaner" },
        prompt: {
          ar: "اكتب دالة تنظف نصًا: إزالة مسافات الطرفين، تصغير الحروف، واستبدال كلمة «سيئ» بـ«غير جيد»، ثم جرّبها على تعليقين.",
          en: "Write a function cleaning text: strip ends, lowercase, replace the word 'سيئ' with 'غير جيد', then try it on two reviews.",
        },
        requirements: {
          ar: [
            "دالة واحدة بثلاث خطوات.",
            "استدعاءان على الأقل وطباعة النتائج.",
          ],
          en: [
            "One function with three steps.",
            "At least two calls printing results.",
          ],
        },
        hint: {
          ar: "أضف سطر replace داخل دالة الدرس.",
          en: "Add a replace line inside the lesson's function.",
        },
        solution: {
          language: "python",
          code: 'def clean_review(text):\n    text = text.strip()\n    text = text.lower()\n    text = text.replace("سيئ", "غير جيد")\n    return text\n\nprint(clean_review("  المنتج سيئ والتوصيل بطيء  "))\nprint(clean_review("  الخدمة سيئة جدًا "))',
          explanation: {
            ar: "الدالة تطبق الخطوات الثلاث بالترتيب وتعيد النص، والاستدعاءان يثبتان إعادة الاستخدام.",
            en: "The function applies the three steps in order and returns the text; two calls prove reuse.",
          },
        },
      },
      {
        title: { ar: "تمرين: أطول تعليق", en: "Exercise: longest review" },
        prompt: {
          ar: "عندك قائمة تعليقات، اطبع كل تعليق وعدد كلماته، ثم اطبع عدد التعليقات الكلي.",
          en: "Given a list of reviews, print each review and its word count, then print the total number of reviews.",
        },
        requirements: {
          ar: ["حلقة for وsplit وlen.", "سطر أخير غير مزاح للعدد الكلي."],
          en: [
            "A for loop, split, and len.",
            "A final unindented line for the total.",
          ],
        },
        hint: {
          ar: "عدّل مثال الحلقة في الدرس بإضافة تعليقاتك.",
          en: "Modify the lesson's loop example by adding your reviews.",
        },
        solution: {
          language: "python",
          code: 'reviews = ["أحب هذا المنتج", "التوصيل تأخر يومين كاملين", "ممتاز"]\nfor review in reviews:\n    print(review, "| كلمات:", len(review.split()))\nprint("عدد التعليقات:", len(reviews))',
          explanation: {
            ar: "الحلقة تعدّ كلمات كل تعليق، والسطر الأخير يعدّ التعليقات نفسها مرة واحدة.",
            en: "The loop counts each review's words, and the last line counts the reviews themselves once.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النص سلسلة بين تنصيص، والمتغير صندوق مسمى يحفظه.",
      "أدوات النص تعيد نصًا جديدًا؛ احفظ النتيجة دائمًا.",
      "lower وstrip وreplace وsplit تحل كثيرًا من التنظيف.",
      "حلقة for تعالج أي عدد من النصوص بنفس الأسطر.",
      "الدالة وصفة مسماة: مدخل ومخرج وإعادة استخدام.",
    ],
    takeawaysEn: [
      "Text is a quoted string, and a variable is a named box storing it.",
      "String tools return new text; always store the result.",
      "lower, strip, replace, and split solve much cleaning.",
      "A for loop processes any number of texts with the same lines.",
      "A function is a named recipe: input, output, and reuse.",
    ],
    glossary: [
      {
        term: "String",
        definition: {
          ar: "السلسلة النصية: نص بين علامتي تنصيص في Python.",
          en: "Text in quotes in Python.",
        },
      },
      {
        term: "Variable",
        definition: {
          ar: "المتغير: اسم يحفظ قيمة لاستخدامها لاحقًا.",
          en: "A name storing a value for later use.",
        },
      },
      {
        term: "Method",
        definition: {
          ar: "الطريقة: أداة جاهزة تُستدعى بنقطة بعد النص مثل lower.",
          en: "A ready tool invoked with a dot after text, such as lower.",
        },
      },
      {
        term: "Loop",
        definition: {
          ar: "الحلقة: تكرار نفس الأسطر على كل عنصر في قائمة.",
          en: "Repeating the same lines over each item in a list.",
        },
      },
      {
        term: "Function",
        definition: {
          ar: "الدالة: وصفة مسماة تستقبل مدخلًا وتعيد مخرجًا.",
          en: "A named recipe taking input and returning output.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: clean reviews\ndef clean_text(text):\n    return text.strip().lower()\n\nfor review in ["  Great App ", "  SLOW but Useful "]:\n    print(clean_text(review))',
    quiz: [
      {
        questionAr: "كتبت text.lower() ثم طبعت text فبقيت الحروف كبيرة. لماذا؟",
        questionEn:
          "You wrote text.lower() then printed text and letters stayed capital. Why?",
        optionsAr: [
          "لأن lower تعيد نصًا جديدًا لم تحفظه في المتغير",
          "لأن lower لا تعمل على الإنجليزية",
          "لأن الطباعة تعيد التكبير",
          "لأن المتغير مقفل",
        ],
        optionsEn: [
          "Because lower returns new text you did not store in the variable",
          "Because lower does not work on English",
          "Because printing re-capitalizes",
          "Because the variable is locked",
        ],
        answer: 0,
        explanationAr:
          "الأدوات لا تعدّل الأصل؛ احفظ النتيجة: text = text.lower().",
        explanationEn:
          "Tools do not modify the original; store the result: text = text.lower().",
      },
      {
        questionAr: "عندك 500 تعليق تريد عدّ كلمات كل واحد. الأداة الأنسب؟",
        questionEn:
          "You have 500 reviews and want each one's word count. Best tool?",
        optionsAr: [
          "500 سطر طباعة منفصل",
          "حلقة for تمر على القائمة وتعالج كل تعليق",
          "دالة بلا مدخل",
          "قاموس واحد كبير",
        ],
        optionsEn: [
          "500 separate print lines",
          "A for loop walking the list and processing each review",
          "A function with no input",
          "One big dictionary",
        ],
        answer: 1,
        explanationAr: "الحلقة تطبق نفس المنطق على أي عدد من العناصر.",
        explanationEn:
          "The loop applies the same logic to any number of items.",
      },
      {
        questionAr: "ما فائدة تحويل خطوات التنظيف إلى دالة؟",
        questionEn:
          "What is the benefit of turning cleaning steps into a function?",
        optionsAr: [
          "تجعل النص أطول",
          "تلغي الحاجة لحفظ النتائج",
          "تكتبها مرة وتستدعيها على أي نص، والتعديل في مكان واحد",
          "تترجم النص تلقائيًا",
        ],
        optionsEn: [
          "It makes text longer",
          "It removes the need to store results",
          "Write once, call on any text, and edit in one place",
          "It translates text automatically",
        ],
        answer: 2,
        explanationAr: "الدالة إعادة استخدام وصيانة أسهل ووضوح أكبر.",
        explanationEn:
          "A function gives reuse, easier maintenance, and more clarity.",
      },
      {
        questionAr: "ظهر خطأ IndentationError. أين تنظر أولًا؟",
        questionEn: "An IndentationError appeared. Where do you look first?",
        optionsAr: [
          "اسم الملف",
          "إصدار Python",
          "علامات التنصيص في آخر الملف",
          "مسافات أول الأسطر داخل الحلقة أو الدالة حول رقم السطر المذكور",
        ],
        optionsEn: [
          "The file name",
          "The Python version",
          "Quotes at the file's end",
          "Leading spaces inside the loop or function around the mentioned line number",
        ],
        answer: 3,
        explanationAr: "الخطأ يعني إزاحة غير متسقة، ورقم السطر يقودك لمكانها.",
        explanationEn:
          "The error means inconsistent indentation, and the line number leads you to it.",
      },
    ],
  },
  {
    slug: "nlp-cleaning-normalizing-text",
    titleAr:
      "تنظيف النص وتطبيعه: علامات ترقيم وهمزات وتشكيل (Cleaning and Normalizing Text)",
    titleEn:
      "Cleaning and normalizing text: punctuation, hamza, and diacritics",
    summaryAr:
      "النصوص الحقيقية فوضوية: علامات ترقيم ملتصقة، وهمزات بأشكال مختلفة، وتشكيل وتطويل في العربية. تتعلم التعبيرات النمطية بلطف كأداة بحث بأنماط، وتبني دالة تنظيف عربية وإنجليزية، مع قاعدة ذهبية: لا تنظف ما يحمل معنى تحتاجه.",
    summaryEn:
      "Real texts are messy: attached punctuation, hamza in different forms, Arabic diacritics and tatweel. You learn regular expressions gently as a pattern-search tool, and build an Arabic-English cleaning function, with a golden rule: do not clean away meaning you need.",
    duration: "65 دقيقة",
    source: "https://docs.python.org/3/library/re.html",
    prerequisitesAr: [
      "الدروس السابقة: أدوات النص والدوال والحلقات.",
      "تعرف split وlower وreplace وتستدعي دالة من كتابتك.",
    ],
    prerequisitesEn: [
      "Previous lessons: string tools, functions, and loops.",
      "You know split, lower, and replace and can call your own function.",
    ],
    objectivesAr: [
      "شرح التطبيع ولماذا تختلف «إسلام» و«اسلام» على الحاسوب.",
      "استخدام re.sub لحذف علامات الترقيم بنمط بسيط.",
      "توحيد الهمزات وحذف التشكيل والتطويل من النص العربي.",
      "بناء دالة تنظيف كاملة بخطوات مرتبة.",
      "اتخاذ قرار: ما الذي تنظفه وما الذي تبقيه حسب المهمة.",
    ],
    objectivesEn: [
      "Explain normalization and why 'إسلام' and 'اسلام' differ to a computer.",
      "Use re.sub to remove punctuation with a simple pattern.",
      "Unify hamza forms and remove diacritics and tatweel from Arabic text.",
      "Build a complete cleaning function with ordered steps.",
      "Decide what to clean and what to keep according to the task.",
    ],
    explanationAr: [
      "التطبيع (Normalization) هو توحيد أشكال الكلمة المختلفة في شكل واحد حتى يراها الحاسوب كلمة واحدة. عندك «إسلام» و«اسلام» و«الإسلام» كلمات متقاربة، لكن الحاسوب يراها رموزًا مختلفة تمامًا ما لم نوحّد الهمزة. كل اختلاف شكلي لا يغيّر المعنى يجب توحيده، وكل اختلاف يغيّر المعنى يجب احترامه.",
      "التعبير النمطي (Regular Expression) واختصاره regex هو وصف نمط بحث بدل نص ثابت: «أي علامة ترقيم» بدل كتابة كل علامة. مكتبة re في Python القياسية تنفذه، ودالة re.sub تستبدل كل ما يطابق النمط بشيء آخر أو تحذفه. النمط [^\\w\\s] يعني: أي رمز ليس حرفًا ولا مسافة، وهو تعريف عملي لعلامات الترقيم.",
      "العربية تحتاج خطوات خاصة: حذف التشكيل (Diacritics) مثل الفتحة والشدة إن لم تكن مهمتك صوتية، وحذف التطويل (Tatweel) وهو خط التمديد «ـ» للزخرفة، وتوحيد الهمزات إ أ آ إلى ا، وأحيانًا توحيد ى إلى ي وة إلى ه في بحث عام. كل خطوة قرار: توحيد ة وه يفيد البحث لكنه يمحو فرقًا لغويًا قد تحتاجه مهمة أخرى.",
      "القاعدة الذهبية: التنظيف يخدم المهمة لا العكس. علامة التعجب تحمل شعورًا في تحليل المشاعر فلا تحذفها بلا تفكير، والأرقام مهمة في استخراج الطلبات، والحروف الكبيرة تدل على الأسماء في الإنجليزية. نظّف بقدر ما تحتاج مهمتك، واحتفظ دائمًا بالنص الأصلي بجانب المنظف.",
    ],
    explanationEn: [
      "Normalization is unifying a word's different forms into one form so the computer sees one word. To you 'إسلام', 'اسلام', and 'الإسلام' are close words, but the computer sees completely different symbols unless we unify the hamza. Every formal difference that does not change meaning should be unified, and every difference that changes meaning must be respected.",
      "A regular expression (regex) describes a search pattern instead of fixed text: 'any punctuation mark' instead of writing each mark. Python's standard re library runs it, and re.sub replaces everything matching the pattern with something else or deletes it. The pattern [^\\w\\s] means: any symbol that is not a letter or space—a practical definition of punctuation.",
      "Arabic needs special steps: removing diacritics such as fatha and shadda unless your task is phonetic, removing tatweel—the decorative elongation line 'ـ'—unifying hamza forms إ أ آ to ا, and sometimes unifying ى to ي and ة to ه in general search. Each step is a decision: unifying ة and ه helps search but erases a linguistic difference another task may need.",
      "The golden rule: cleaning serves the task, not the reverse. An exclamation mark carries feeling in sentiment analysis, so do not delete it thoughtlessly; numbers matter in order extraction; capital letters signal names in English. Clean only as much as your task needs, and always keep the original text beside the cleaned one.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: حذف علامات الترقيم",
          en: "Start here: removing punctuation",
        },
        paragraphs: {
          ar: [
            "تعليق مثل «رائع!!! التوصيل سريع.» كلماته ملتصقة بعلامات تجعل «رائع!!!» كلمة مختلفة عن «رائع» عند العدّ. سنحذف العلامات بنمط واحد ونرى الكلمات نظيفة.",
            "لا تحفظ رموز النمط غيبًا الآن؛ افهم الفكرة: قوسان مربعان يعنيان «أي رمز من هذه المجموعة»، وعلامة ^ في أولها تعني «ليس»، و\\w تعني حرفًا أو رقمًا، و\\s تعني مسافة.",
          ],
          en: [
            "A review like 'Great!!! Fast delivery.' has words stuck to marks making 'Great!!!' a different word from 'Great' when counting. We delete the marks with one pattern and see clean words.",
            "Do not memorize pattern symbols now; understand the idea: square brackets mean 'any symbol from this set', ^ at its start means 'not', \\w means a letter or digit, and \\s means whitespace.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import re\ntext = "رائع!!! التوصيل سريع، والسعر مناسب."\nclean = re.sub(r"[^\\w\\s]", "", text)\nprint("قبل:", text)\nprint("بعد:", clean)\nprint(clean.split())',
          explanation: {
            ar: "(1) import re يجلب مكتبة الأنماط. (2) النص الأصلي بعلاماته. (3) re.sub تبحث عن النمط [^\\w\\s] أي كل ما ليس حرفًا ولا مسافة، وتستبدله بنص فارغ أي تحذفه؛ حرف r قبل التنصيص يحفظ الشرطات المائلة كما هي. (4) نطبع قبل. (5) نطبع بعد. (6) نقطع كلمات نظيفة. جرّب إضافة علامة استفهام ولاحظ اختفاءها.",
            en: "(1) import re brings the pattern library. (2) The original text with its marks. (3) re.sub searches for the pattern [^\\w\\s]—everything not a letter or space—and replaces it with empty text, deleting it; the r before quotes keeps backslashes as they are. (4) Print before. (5) Print after. (6) Split into clean words. Try adding a question mark and watch it disappear.",
          },
          expectedOutput:
            "قبل: رائع!!! التوصيل سريع، والسعر مناسب.\nبعد: رائع التوصيل سريع والسعر مناسب\n['رائع', 'التوصيل', 'سريع', 'والسعر', 'مناسب']",
        },
        table: {
          title: {
            ar: "قرارات تنظيف حسب المهمة",
            en: "Cleaning decisions by task",
          },
          headers: {
            ar: ["العنصر", "احذفه متى؟", "أبقه متى؟"],
            en: ["Element", "Delete when?", "Keep when?"],
          },
          rows: [
            {
              cellsAr: [
                "علامة التعجب !",
                "عدّ الكلمات والبحث العام",
                "تحليل المشاعر لأنها تقوّي الشعور",
              ],
              cellsEn: [
                "Exclamation mark !",
                "Word counting and general search",
                "Sentiment analysis, it strengthens feeling",
              ],
            },
            {
              cellsAr: [
                "الأرقام",
                "تصنيف موضوعات عام",
                "استخراج الطلبات والأسعار والتواريخ",
              ],
              cellsEn: [
                "Numbers",
                "General topic classification",
                "Extracting orders, prices, and dates",
              ],
            },
            {
              cellsAr: [
                "الحروف الكبيرة",
                "مطابقة كلمات إنجليزية",
                "التعرف على الأسماء والأعلام",
              ],
              cellsEn: [
                "Capital letters",
                "Matching English words",
                "Recognizing names and entities",
              ],
            },
            {
              cellsAr: [
                "التشكيل العربي",
                "بحث وتصنيف عام",
                "مهام صوتية أو تعليم نطق",
              ],
              cellsEn: [
                "Arabic diacritics",
                "General search and classification",
                "Phonetic tasks or pronunciation teaching",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تطبيع العربية: همزات وتشكيل وتطويل",
          en: "Normalizing Arabic: hamza, diacritics, tatweel",
        },
        paragraphs: {
          ar: [
            "جملة عربية مزخرفة قد تحمل تشكيلًا وتطويلًا وهمزات متنوعة تجعل الكلمة الواحدة تبدو كلمات كثيرة. نوحّدها بثلاث خطوات: حذف التشكيل بنمط يغطي علاماته، وحذف التطويل، واستبدال أشكال الهمزة بألف عادية.",
            "لاحظ أننا نستخدم replace لكل شكل همزة؛ بسيط وواضح للمبتدئ، ولاحقًا ستعرف جداول ترجمة أسرع لنفس الفكرة.",
          ],
          en: [
            "A decorated Arabic sentence may carry diacritics, tatweel, and varied hamza forms making one word look like many. We unify with three steps: delete diacritics with a pattern covering their marks, delete tatweel, and replace hamza forms with plain alef.",
            "Notice we use replace for each hamza form; simple and clear for beginners, and later you will learn faster translation tables for the same idea.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import re\ntext = "الإســـلامُ دِينُ السَّلامِ وأَهلُهُ كِرام"\ntext = re.sub(r"[\\u064B-\\u0652]", "", text)\ntext = text.replace("ـ", "")\nfor form in ["إ", "أ", "آ"]:\n    text = text.replace(form, "ا")\nprint(text)\nprint(text.split())',
          explanation: {
            ar: "(1) استيراد re. (2) نص فيه همزات وتشكيل وتطويل. (3) النمط [\\u064B-\\u0652] يغطي علامات التشكيل في حذفها. (4) حذف التطويل ـ. (5) حلقة على أشكال الهمزة الثلاثة. (6) سطر مزاح: استبدال كل شكل بألف عادية. (7) طباعة النص الموحد. (8) تقطيعه كلمات. جرّب كتابة «أحمد» و«احمد» ولاحظ توحدهما بعد الدالة.",
            en: "(1) Import re. (2) Text with hamza forms, diacritics, and tatweel. (3) The pattern [\\u064B-\\u0652] covers diacritic marks, deleting them. (4) Delete tatweel ـ. (5) Loop over the three hamza forms. (6) Indented line: replace each form with plain alef. (7) Print the unified text. (8) Split into words. Try writing 'أحمد' and 'احمد' and watch them unify after the function.",
          },
          expectedOutput:
            "الاسلام دين السلام واهله كرام\n['الاسلام', 'دين', 'السلام', 'واهله', 'كرام']",
        },
      },
      {
        title: {
          ar: "دالة تنظيف كاملة مرتبة الخطوات",
          en: "A complete cleaning function with ordered steps",
        },
        paragraphs: {
          ar: [
            "نجمع كل ما تعلمناه في دالة واحدة: تصغير إنجليزي، حذف ترقيم، تطبيع عربي، وتوحيد مسافات متكررة في مسافة واحدة. ترتيب الخطوات مهم: نطبع العربي قبل العدّ، ونوحد المسافات في النهاية.",
            "هذه الدالة ستعيش معك في بقية الكورس وتتطور؛ احفظها في ملفك واستدعها في كل درس قادم بدل إعادة كتابتها.",
          ],
          en: [
            "We combine everything learned into one function: English lowering, punctuation removal, Arabic normalization, and collapsing repeated spaces into one. Step order matters: normalize Arabic before counting, and unify spaces at the end.",
            "This function will live with you through the rest of the course and evolve; keep it in your file and call it in every coming lesson instead of rewriting it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import re\n\ndef clean_text(text):\n    text = text.lower()\n    text = re.sub(r"[^\\w\\s]", " ", text)\n    text = re.sub(r"[\\u064B-\\u0652ـ]", "", text)\n    for form in ["إ", "أ", "آ"]:\n        text = text.replace(form, "ا")\n    text = re.sub(r"\\s+", " ", text).strip()\n    return text\n\nprint(clean_text("  أَهلًا بالعالَمِ!!! Hello   NLP...  "))',
          explanation: {
            ar: "(1) استيراد re. (2) سطر فارغ. (3) تعريف الدالة. (4) تصغير الحروف الإنجليزية. (5) استبدال الترقيم بمسافة حتى لا تلتصق الكلمات. (6) حذف التشكيل والتطويل معًا. (7) حلقة أشكال الهمزة. (8) استبدالها بألف. (9) النمط \\s+ يعني مسافة أو أكثر، نوحدها في واحدة ثم strip للطرفين. (10) إعادة النتيجة. (11) سطر فارغ. (12) تجربة على نص مختلط عربي وإنجليزي. جرّب نصًا من عندك.",
            en: "(1) Import re. (2) Blank line. (3) Define the function. (4) Lowercase English letters. (5) Replace punctuation with a space so words do not stick. (6) Delete diacritics and tatweel together. (7) Loop over hamza forms. (8) Replace them with alef. (9) The pattern \\s+ means one or more spaces; collapse to one, then strip ends. (10) Return the result. (11) Blank line. (12) Try it on mixed Arabic-English text. Try your own text.",
          },
          expectedOutput: "ا هل ا بالعال م hello nlp",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: احتفظ بالأصل دائمًا",
            en: "Warning: always keep the original",
          },
          body: {
            ar: "التنظيف يمحو معلومات لا تعود. احفظ النص الأصلي في متغير أو عمود منفصل، واعمل على نسخة منظفة، لتستطيع الرجوع والمراجعة.",
            en: "Cleaning erases information that never returns. Keep the original text in a separate variable or column, and work on a cleaned copy so you can go back and review.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف الترقيم دون مسافة",
          en: "Mistake: deleting punctuation without a space",
        },
        body: {
          ar: "حذف الفاصلة في «سريع،جميل» يلصق الكلمتين في كلمة واحدة غريبة. استبدل الترقيم بمسافة ثم وحّد المسافات.",
          en: "Deleting the comma in 'fast,beautiful' sticks the words into one strange word. Replace punctuation with a space, then collapse spaces.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيف زائد يمحو المعنى",
          en: "Mistake: over-cleaning that erases meaning",
        },
        body: {
          ar: "حذف «لا» أو علامات التعجب أو الأرقام قد يقلب المشاعر أو يضيّع الطلب. اسأل عن مهمتك قبل كل خطوة حذف.",
          en: "Deleting 'not', exclamation marks, or numbers may flip sentiment or lose the order. Ask about your task before each deletion step.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توحيد ة وه بلا تفكير",
          en: "Mistake: unifying ة and ه thoughtlessly",
        },
        body: {
          ar: "يفيد البحث العام لكنه يخلط كلمات مختلفة في مهام لغوية دقيقة. اجعله خيارًا واعيًا لا عادة عمياء.",
          en: "It helps general search but mixes different words in precise linguistic tasks. Make it a conscious choice, not a blind habit.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: منظف عناوين", en: "Exercise: headline cleaner" },
        prompt: {
          ar: "اكتب دالة تنظف عنوان خبر: حذف ترقيم، توحيد همزات، حذف تشكيل، وتوحيد مسافات، وجرّبها على عنوانين.",
          en: "Write a function cleaning a news headline: remove punctuation, unify hamza, remove diacritics, collapse spaces, and try it on two headlines.",
        },
        requirements: {
          ar: [
            "استخدم re.sub مرتين على الأقل.",
            "عنوان فيه تشكيل وآخر فيه همزات.",
          ],
          en: [
            "Use re.sub at least twice.",
            "One headline with diacritics, another with hamza forms.",
          ],
        },
        hint: {
          ar: "انسخ دالة الدرس وعدّلها بدل البدء من الصفر.",
          en: "Copy the lesson function and modify it instead of starting from zero.",
        },
        solution: {
          language: "python",
          code: 'import re\n\ndef clean_headline(text):\n    text = re.sub(r"[^\\w\\s]", " ", text)\n    text = re.sub(r"[\\u064B-\\u0652ـ]", "", text)\n    for form in ["إ", "أ", "آ"]:\n        text = text.replace(form, "ا")\n    return re.sub(r"\\s+", " ", text).strip()\n\nprint(clean_headline("أَخبارُ اليومِ: الاقتصادُ يتحسّن!"))\nprint(clean_headline("إطلاق منتج جديد... آفاق واسعة"))',
          explanation: {
            ar: "نفس خطوات دالة الدرس بلا تصغير إنجليزي، وتعمل على العنوانين فتوحد أشكالهما.",
            en: "The lesson function's steps without English lowering, working on both headlines and unifying their forms.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار تنظيف مبرر",
          en: "Exercise: a justified cleaning decision",
        },
        prompt: {
          ar: "عندك تعليقات لتحليل المشاعر. اكتب دالة تنظف الترقيم لكنها تبقي علامة التعجب، واشرح قرارك في تعليق داخل الشيفرة.",
          en: "You have reviews for sentiment analysis. Write a function cleaning punctuation but keeping the exclamation mark, and explain your decision in a code comment.",
        },
        requirements: {
          ar: [
            "استبدل الترقيم بمسافة عدا !.",
            "تعليق يشرح لماذا أبقيت العلامة.",
          ],
          en: [
            "Replace punctuation with space except !.",
            "A comment explaining why you kept the mark.",
          ],
        },
        hint: {
          ar: "النمط [^\\w\\s!] يستثني علامة التعجب من الحذف.",
          en: "The pattern [^\\w\\s!] excludes the exclamation mark from deletion.",
        },
        solution: {
          language: "python",
          code: 'import re\n\ndef clean_sentiment(text):\n    # نبقي ! لأنها تقوّي الشعور في تحليل المشاعر\n    text = re.sub(r"[^\\w\\s!]", " ", text)\n    return re.sub(r"\\s+", " ", text).strip()\n\nprint(clean_sentiment("رائع!!! لكن التوصيل بطيء..."))',
          explanation: {
            ar: "النمط يستثني علامة التعجب فتبقى شاهدة على قوة الشعور، وبقية الترقيم يزول.",
            en: "The pattern excludes the exclamation mark so it remains evidence of feeling strength, while other punctuation goes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التطبيع توحيد أشكال الكلمة حتى يراها الحاسوب واحدة.",
      "regex نمط بحث، وre.sub تستبدل أو تحذف كل مطابق.",
      "العربية: احذف التشكيل والتطويل ووحّد الهمزات عند الحاجة.",
      "استبدل الترقيم بمسافة حتى لا تلتصق الكلمات.",
      "نظّف بقدر مهمتك واحتفظ بالنص الأصلي دائمًا.",
    ],
    takeawaysEn: [
      "Normalization unifies word forms so the computer sees one word.",
      "Regex is a search pattern, and re.sub replaces or deletes every match.",
      "Arabic: remove diacritics and tatweel and unify hamza when needed.",
      "Replace punctuation with a space so words do not stick.",
      "Clean as much as your task needs and always keep the original text.",
    ],
    glossary: [
      {
        term: "Normalization",
        definition: {
          ar: "التطبيع: توحيد أشكال الكلمة المختلفة في شكل واحد.",
          en: "Unifying a word's different forms into one form.",
        },
      },
      {
        term: "Regular expression",
        definition: {
          ar: "التعبير النمطي: وصف نمط بحث بدل نص ثابت.",
          en: "A search-pattern description instead of fixed text.",
        },
      },
      {
        term: "Diacritics",
        definition: {
          ar: "التشكيل: علامات الحركات فوق الحروف العربية وتحتها.",
          en: "Vowel marks above and below Arabic letters.",
        },
      },
      {
        term: "Tatweel",
        definition: {
          ar: "التطويل: خط التمديد الزخرفي بين الحروف العربية.",
          en: "The decorative elongation line between Arabic letters.",
        },
      },
      {
        term: "Punctuation",
        definition: {
          ar: "علامات الترقيم: رموز مثل النقطة والفاصلة وعلامة التعجب.",
          en: "Marks such as period, comma, and exclamation mark.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: Arabic normalization\nimport re\ntext = "أَهلًا وسَهلًا!!! بالإسلامِ"\ntext = re.sub(r"[^\\w\\s]", " ", text)\ntext = re.sub(r"[\\u064B-\\u0652ـ]", "", text)\nprint(text.strip())',
    quiz: [
      {
        questionAr:
          "بحثت عن «اسلام» فلم تجد نصًا فيه «الإسلام». ما الحل الجذري؟",
        questionEn:
          "You searched 'اسلام' and missed text containing 'الإسلام'. Root solution?",
        optionsAr: [
          "تطبيع الهمزات في النص والبحث معًا قبل المطابقة",
          "حذف النص من قاعدة البيانات",
          "البحث بالحروف الكبيرة",
          "إضافة علامات تعجب للبحث",
        ],
        optionsEn: [
          "Normalize hamza in both text and query before matching",
          "Delete the text from the database",
          "Search in capital letters",
          "Add exclamation marks to the search",
        ],
        answer: 0,
        explanationAr: "توحيد الشكل في الطرفين يجعل المطابقة ترى كلمة واحدة.",
        explanationEn:
          "Unifying form on both sides makes matching see one word.",
      },
      {
        questionAr: "بعد حذف الفاصلة صارت «سريعجميل» كلمة واحدة. ما الإصلاح؟",
        questionEn:
          "After deleting the comma, 'fastbeautiful' became one word. The fix?",
        optionsAr: [
          "حذف الكلمتين",
          "استبدال الترقيم بمسافة ثم توحيد المسافات",
          "تكبير الحروف",
          "إضافة تشكيل",
        ],
        optionsEn: [
          "Delete both words",
          "Replace punctuation with a space, then collapse spaces",
          "Uppercase the letters",
          "Add diacritics",
        ],
        answer: 1,
        explanationAr: "المسافة البديلة تفصل الكلمات كما كانت العلامة تفصلها.",
        explanationEn: "The replacement space separates words as the mark did.",
      },
      {
        questionAr: "مهمتك تحليل مشاعر تعليقات. أي تنظيف تخاطر به؟",
        questionEn:
          "Your task is sentiment analysis of reviews. Which cleaning is risky?",
        optionsAr: [
          "توحيد المسافات المتكررة",
          "إزالة مسافات الطرفين",
          "حذف علامات التعجب وكلمة النفي لأنهما يحملان شعورًا",
          "توحيد الهمزات",
        ],
        optionsEn: [
          "Collapsing repeated spaces",
          "Stripping end spaces",
          "Deleting exclamation marks and negation words because they carry feeling",
          "Unifying hamza",
        ],
        answer: 2,
        explanationAr: "ما يحمل معنى للمهمة لا يُحذف بلا قرار واعٍ.",
        explanationEn:
          "What carries meaning for the task is not deleted without a conscious decision.",
      },
      {
        questionAr: "ماذا يفعل النمط [^\\w\\s] في re.sub؟",
        questionEn: "What does the pattern [^\\w\\s] do in re.sub?",
        optionsAr: [
          "يطابق الحروف العربية فقط",
          "يطابق المسافات فقط",
          "يطابق الأرقام فقط",
          "يطابق كل رمز ليس حرفًا ولا مسافة، أي علامات الترقيم غالبًا",
        ],
        optionsEn: [
          "Matches Arabic letters only",
          "Matches spaces only",
          "Matches digits only",
          "Matches every symbol that is not a letter or space, mostly punctuation",
        ],
        answer: 3,
        explanationAr:
          "القوس مجموعة، و^ تعني ليس، و\\w حرف أو رقم، و\\s مسافة.",
        explanationEn:
          "Brackets are a set, ^ means not, \\w is letter/digit, \\s is whitespace.",
      },
    ],
  },
];
