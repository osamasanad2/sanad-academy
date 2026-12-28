import type { CourseLesson } from "@/data/course-types";

export const nlpUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "nlp-tokenization-words-subwords",
    titleAr: "التقطيع: من جملة إلى وحدات يفهمها النموذج (Tokenization)",
    titleEn: "Tokenization: from a sentence to units a model understands",
    summaryAr:
      "التقطيع هو تقسيم النص إلى وحدات صغيرة اسمها رموز: كلمات أو أجزاء كلمات أو حروف. تتعلم الفرق بين القطع بالمسافات والقطع الذكي، ولماذا العربية أصعب بسبب اللواصق مثل «والكتاب»، وكيف تقطع النماذج الحديثة الكلمات النادرة إلى أجزاء مألوفة.",
    summaryEn:
      "Tokenization splits text into small units called tokens: words, word pieces, or characters. You learn the difference between splitting on spaces and smart splitting, why Arabic is harder due to clitics like 'والكتاب', and how modern models split rare words into familiar pieces.",
    duration: "60 دقيقة",
    source: "https://www.nltk.org/book/ch03.html",
    prerequisitesAr: [
      "الدرس السابق: تنظيف النص وتطبيعه ودالة clean_text.",
      "تعرف split وقوائم الكلمات وحلقات for.",
    ],
    prerequisitesEn: [
      "Previous lesson: cleaning and normalizing text and the clean_text function.",
      "You know split, word lists, and for loops.",
    ],
    objectivesAr: [
      "شرح الرمز والتقطيع ولماذا لا تكفي المسافات دائمًا.",
      "تقطيع جمل وكلمات بأنماط regex بسيطة.",
      "ملاحظة لواصق العربية: و وال وب ول في أول الكلمة.",
      "شرح تقطيع أجزاء الكلمات ولماذا تستخدمه النماذج الحديثة.",
      "اختيار مستوى تقطيع يناسب مهمتك ولغتك.",
    ],
    objectivesEn: [
      "Explain token and tokenization and why spaces are not always enough.",
      "Tokenize sentences and words with simple regex patterns.",
      "Notice Arabic clitics: و, ال, ب, ل at a word's start.",
      "Explain subword tokenization and why modern models use it.",
      "Choose a tokenization level fitting your task and language.",
    ],
    explanationAr: [
      "الرمز (Token) هو الوحدة الصغيرة التي يتعامل معها النموذج: قد يكون كلمة كاملة أو جزء كلمة أو حرفًا أو علامة ترقيم. والتقطيع (Tokenization) هو عملية تقسيم النص إلى هذه الرموز. كل ما بعده — العدّ والتصنيف والنماذج — يعمل على الرموز لا على النص الخام، فجودة التقطيع تؤثر في كل شيء.",
      "القطع بالمسافات بداية جيدة لكنه يترك مشاكل: «سريع،» بالفاصلة تختلف عن «سريع»، و«don't» الإنجليزية كلمة أم كلمتان؟ وروابط الإنترنت والبريد الإلكتروني يجب ألا تتفتت. لذلك تستخدم الأدوات الاحترافية قواعد لغوية: مكتبة NLTK تعليمية، وspaCy سريعة للإنتاج، ولكل لغة قواعدها.",
      "العربية تضيف تحديًا خاصًا: اللواصق (Clitics) حروف تلتصق بأول الكلمة وآخرها وتحمل معنى، فـ«والكتاب» هي و + ال + كتاب، و«بكتابهم» هي ب + كتاب + هم. القطع بالمسافات يراها كلمة واحدة نادرة، بينما فصل اللواصق يكشف كلمة «كتاب» المألوفة. أدوات عربية متخصصة مثل CAMeL Tools تعالج هذا بمعرفة صرفية.",
      "النماذج الحديثة تستخدم تقطيع أجزاء الكلمات (Subword Tokenization): تحتفظ بالكلمات الشائعة كاملة، وتقطع النادرة إلى أجزاء مألوفة، فكلمة «الكتابات» قد تصبح «ال» + «كتاب» + «ات». هكذا لا توجد كلمة مجهولة تمامًا، لأن أي كلمة تتكون من أجزاء معروفة. خوارزميات مثل BPE تتعلم هذه الأجزاء من بيانات كثيرة تلقائيًا.",
    ],
    explanationEn: [
      "A token is the small unit a model works with: it may be a whole word, a word piece, a character, or a punctuation mark. Tokenization is splitting text into these tokens. Everything after—counting, classification, models—works on tokens, not raw text, so tokenization quality affects everything.",
      "Splitting on spaces is a good start but leaves problems: 'fast,' with a comma differs from 'fast', is English 'don't' one word or two? And web links and emails must not shatter. Professional tools therefore use linguistic rules: NLTK is educational, spaCy is fast for production, and each language has its rules.",
      "Arabic adds a special challenge: clitics are letters attached to a word's start and end carrying meaning, so 'والكتاب' is و + ال + كتاب, and 'بكتابهم' is ب + كتاب + هم. Space splitting sees one rare word, while separating clitics reveals the familiar 'كتاب'. Specialized Arabic tools such as CAMeL Tools handle this with morphological knowledge.",
      "Modern models use subword tokenization: keep common words whole, split rare ones into familiar pieces, so 'الكتابات' may become 'ال' + 'كتاب' + 'ات'. Thus no word is completely unknown, because any word is built from known pieces. Algorithms such as BPE learn these pieces automatically from lots of data.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مسافات ثم نمط أذكى",
          en: "Start here: spaces, then a smarter pattern",
        },
        paragraphs: {
          ar: [
            "نقارن طريقتين على نفس الجملة: القطع بالمسافات يترك الترقيم ملتصقًا، ونمط regex يلتقط الكلمات والأرقام فقط ويترك العلامات. لاحظ الفرق بعينك في النتيجتين.",
            "النمط \\w+ يعني «حرفًا أو رقمًا واحدًا أو أكثر متتالية»، ودالة findall تجمع كل المطابقات في قائمة. هذه أبسط مقطّعة كلمات عملية.",
          ],
          en: [
            "We compare two methods on the same sentence: space splitting leaves punctuation attached, and a regex pattern captures only words and numbers, leaving marks behind. Notice the difference with your eyes in the two results.",
            "The pattern \\w+ means 'one or more consecutive letters or digits', and findall collects all matches into a list. This is the simplest practical word tokenizer.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import re\ntext = "التوصيل سريع، والسعر 250 جنيهًا!"\nby_space = text.split()\nby_pattern = re.findall(r"\\w+", text)\nprint("بالمسافات:", by_space)\nprint("بالنمط:", by_pattern)',
          explanation: {
            ar: "(1) استيراد re. (2) جملة فيها فاصلة ورقم وعلامة تعجب. (3) القطع بالمسافات يبقي الفاصلة ملتصقة بـ«سريع،». (4) findall بالنمط \\w+ تلتقط الكلمات والرقم فقط. (5) طباعة نتيجة المسافات. (6) طباعة نتيجة النمط للمقارنة. جرّب إضافة بريد إلكتروني ولاحظ كيف يتفتت بالطريقتين.",
            en: "(1) Import re. (2) A sentence with a comma, a number, and an exclamation mark. (3) Space splitting keeps the comma attached to 'سريع،'. (4) findall with pattern \\w+ captures only words and the number. (5) Print the space result. (6) Print the pattern result for comparison. Try adding an email and watch how both methods shatter it.",
          },
          expectedOutput:
            "بالمسافات: ['التوصيل', 'سريع،', 'والسعر', '250', 'جنيهًا!']\nبالنمط: ['التوصيل', 'سريع', 'والسعر', '250', 'جنيه', 'ا']",
        },
        table: {
          title: {
            ar: "مستويات التقطيع ومتى تختارها",
            en: "Tokenization levels and when to choose them",
          },
          headers: {
            ar: ["المستوى", "الوحدة", "يناسب"],
            en: ["Level", "Unit", "Fits"],
          },
          rows: [
            {
              cellsAr: ["كلمات", "كلمة كاملة", "عدّ وتصنيف كلاسيكي بسيط"],
              cellsEn: [
                "Words",
                "Whole word",
                "Counting and simple classic classification",
              ],
            },
            {
              cellsAr: [
                "أجزاء كلمات",
                "قطع مألوفة من الكلمة",
                "نماذج حديثة ولغات غنية صرفيًا",
              ],
              cellsEn: [
                "Subwords",
                "Familiar word pieces",
                "Modern models and morphologically rich languages",
              ],
            },
            {
              cellsAr: ["حروف", "حرف واحد", "أخطاء إملائية ونصوص صاخبة"],
              cellsEn: [
                "Characters",
                "Single character",
                "Spelling errors and noisy text",
              ],
            },
            {
              cellsAr: ["جمل", "جملة كاملة", "تلخيص وتحليل كل جملة وحدها"],
              cellsEn: [
                "Sentences",
                "Whole sentence",
                "Summarization and per-sentence analysis",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تقطيع الجمل ولواصق العربية",
          en: "Sentence splitting and Arabic clitics",
        },
        paragraphs: {
          ar: [
            "أحيانًا تحتاج الجمل لا الكلمات: لتلخيص كل جملة أو تحليل مشاعرها. نقطع عند علامات نهاية الجملة بنمط يجمع النقطة وعلامتي الاستفهام والتعجب العربية والإنجليزية.",
            "ثم ننظر للواصق: كلمات تبدأ بواو العطف أو أل التعريف. فصلها بقاعدة بسيطة يوضح الفكرة، مع تنبيه أن القواعد اليدوية تخطئ أحيانًا لأن الواو قد تكون أصلية في كلمة مثل «وردة».",
          ],
          en: [
            "Sometimes you need sentences, not words: to summarize each sentence or analyze its sentiment. We split at sentence-ending marks with a pattern grouping period and Arabic and English question and exclamation marks.",
            "Then we look at clitics: words starting with the conjunction و or definite ال. Separating them with a simple rule shows the idea, with a warning that hand rules sometimes err because و may be original in a word like 'وردة' (rose).",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import re\ntext = "هل وصل الطلب؟ نعم، وصل اليوم! شكرًا لكم."\nsentences = [s.strip() for s in re.split(r"[.!؟?]+", text) if s.strip()]\nprint(sentences)\nfor word in ["والكتاب", "الكتاب", "بالمدرسة"]:\n    print(word, "يبدأ بـ:", word[:2])',
          explanation: {
            ar: "(1) استيراد re. (2) نص بثلاث جمل وعلامات مختلفة. (3) re.split تقطع عند علامات النهاية، والقائمة المختصرة تنظف المسافات وتحذف الفارغ؛ لا تحفظ صيغتها الآن وافهم نتيجتها. (4) طباعة الجمل. (5) حلقة على كلمات ذات لواصق. (6) word[:2] تأخذ أول حرفين لترى اللاصقة. جرّب كلمة «وردة» وفكّر: هل واوها لاصقة؟",
            en: "(1) Import re. (2) Text with three sentences and varied marks. (3) re.split cuts at ending marks, and the comprehension cleans spaces and drops empties; do not memorize its form now, understand its result. (4) Print the sentences. (5) Loop over clitic-bearing words. (6) word[:2] takes the first two characters to see the clitic. Try the word 'وردة' and think: is its و a clitic?",
          },
          expectedOutput:
            "['هل وصل الطلب', 'نعم، وصل اليوم', 'شكرًا لكم']\nوالكتاب يبدأ بـ: وا\nالكتاب يبدأ بـ: ال\nبالمدرسة يبدأ بـ: با",
        },
      },
      {
        title: {
          ar: "أجزاء الكلمات: لا كلمة مجهولة",
          en: "Subwords: no unknown word",
        },
        paragraphs: {
          ar: [
            "نحاكي فكرة أجزاء الكلمات بقاموس قطع صغير: نقطع الكلمة بأطول قطعة معروفة من أولها، ونكرر حتى تنتهي. الكلمة النادرة تتفكك إلى قطع مألوفة بدل أن تضيع كاملة.",
            "النماذج الحقيقية تتعلم قاموس القطع من ملايين النصوص بخوارزمية BPE، لكن الفكرة التي تنفذها بيدك الآن هي نفسها: وحدات صغيرة تتكرر كثيرًا.",
          ],
          en: [
            "We simulate the subword idea with a small piece dictionary: cut the word by the longest known piece from its start, and repeat until it ends. A rare word decomposes into familiar pieces instead of being lost whole.",
            "Real models learn the piece dictionary from millions of texts with the BPE algorithm, but the idea you implement by hand now is the same: small units that repeat often.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'pieces = ["ال", "كتاب", "ات", "مدرسة", "ون", "ي"]\ndef split_word(word):\n    result = []\n    while word:\n        for piece in sorted(pieces, key=len, reverse=True):\n            if word.startswith(piece):\n                result.append(piece)\n                word = word[len(piece):]\n                break\n        else:\n            result.append(word[0])\n            word = word[1:]\n    return result\n\nprint(split_word("الكتابات"))\nprint(split_word("المدرسة"))',
          explanation: {
            ar: "(1) قائمة قطع معروفة. (2) تعريف دالة التقطيع. (3) قائمة نتيجة فارغة. (4) while تعني كرر ما دامت الكلمة غير فارغة. (5) نجرّب القطع من الأطول للأقصر. (6) إن بدأت الكلمة بالقطعة... (7) نضيفها للنتيجة. (8) ونحذفها من أول الكلمة. (9) break توقف تجريب القطع. (10) else تعني لم تناسب قطعة. (11) نأخذ حرفًا واحدًا. (12) ونحذفه. (13) إعادة القطع. (14) سطر فارغ. (15) تجربة «الكتابات». (16) تجربة «المدرسة».",
            en: "(1) Known pieces list. (2) Define the splitting function. (3) Empty result list. (4) while means repeat while the word is non-empty. (5) Try pieces longest to shortest. (6) If the word starts with the piece... (7) Add it to the result. (8) Remove it from the word's start. (9) break stops trying pieces. (10) else means no piece fit. (11) Take one character. (12) Remove it. (13) Return the pieces. (14) Blank line. (15) Try 'الكتابات'. (16) Try 'المدرسة'.",
          },
          expectedOutput: "['ال', 'كتاب', 'ات']\n['ال', 'مدرسة']",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الرمز ليس دائمًا كلمة",
            en: "Note: a token is not always a word",
          },
          body: {
            ar: "حين تقرأ أن نموذجًا يقبل «128 ألف رمز» فهذا يعني وحدات تقطيعه لا كلمات كاملة؛ النص العربي غالبًا يستهلك رموزًا أكثر من الإنجليزي لنفس المعنى.",
            en: "When you read a model accepts '128k tokens', that means its tokenization units, not whole words; Arabic text often consumes more tokens than English for the same meaning.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: القطع بالمسافات واعتباره نهائيًا",
          en: "Mistake: treating space splitting as final",
        },
        body: {
          ar: "الترقيم الملتصق واللواصق العربية يجعلان الكلمة الواحدة أشكالًا كثيرة. نظّف أولًا أو استخدم نمطًا أذكى.",
          en: "Attached punctuation and Arabic clitics make one word many forms. Clean first or use a smarter pattern.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فصل كل واو في أول كلمة",
          en: "Mistake: splitting every initial و",
        },
        body: {
          ar: "«وردة» و«ولد» واوهما أصلية لا لاصقة. القواعد اليدوية تحتاج قاموسًا أو أداة صرفية متخصصة.",
          en: "'وردة' and 'ولد' have original و, not a clitic. Hand rules need a dictionary or specialized morphological tool.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفتيت الروابط والبريد والأرقام",
          en: "Mistake: shattering links, emails, and numbers",
        },
        body: {
          ar: "رابط أو بريد أو رقم هاتف وحدة واحدة ذات معنى. احمِها قبل التقطيع إن كانت مهمة لمهمتك.",
          en: "A link, email, or phone number is one meaningful unit. Protect them before tokenizing if they matter to your task.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: مقطّعة تعليقات", en: "Exercise: review tokenizer" },
        prompt: {
          ar: "اكتب دالة تستقبل تعليقًا وتعيد قائمة رموزه بنمط الكلمات والأرقام، وجرّبها على تعليقين فيهما ترقيم وأرقام.",
          en: "Write a function taking a review and returning its token list with the words-and-numbers pattern, and try it on two reviews with punctuation and numbers.",
        },
        requirements: {
          ar: ["استخدم re.findall.", "اطبع الرموز وعددها لكل تعليق."],
          en: ["Use re.findall.", "Print tokens and their count per review."],
        },
        hint: {
          ar: "النمط \\w+ هو قلب الحل.",
          en: "The pattern \\w+ is the heart of the solution.",
        },
        solution: {
          language: "python",
          code: 'import re\n\ndef tokenize(text):\n    return re.findall(r"\\w+", text.lower())\n\nfor review in ["منتج رائع! السعر 250 جنيهًا.", "Great quality, fast delivery!"]:\n    tokens = tokenize(review)\n    print(tokens, len(tokens))',
          explanation: {
            ar: "الدالة تصغّر الإنجليزية ثم تلتقط الكلمات والأرقام، والحلقة تجربها على تعليقين.",
            en: "The function lowercases English then captures words and numbers; the loop tries it on two reviews.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّ جمل مقال",
          en: "Exercise: count an article's sentences",
        },
        prompt: {
          ar: "اكتب فقرة من ثلاث جمل بعلامات نهاية مختلفة، وقطّعها جملًا واطبع كل جملة مرقمة وعددها الكلي.",
          en: "Write a paragraph of three sentences with different ending marks, split it into sentences, and print each numbered plus the total.",
        },
        requirements: {
          ar: [
            "استخدم re.split بعلامات النهاية.",
            "رقّم الجمل بعدّاد يزيد كل مرة.",
          ],
          en: [
            "Use re.split with ending marks.",
            "Number sentences with a counter increasing each time.",
          ],
        },
        hint: {
          ar: "ابدأ من مثال تقطيع الجمل في الدرس.",
          en: "Start from the lesson's sentence-splitting example.",
        },
        solution: {
          language: "python",
          code: 'import re\ntext = "الذكاء الاصطناعي يتطور بسرعة. هل سيغير التعليم؟ نعم، وبقوة!"\nsentences = [s.strip() for s in re.split(r"[.!؟?]+", text) if s.strip()]\nnumber = 1\nfor sentence in sentences:\n    print(number, "-", sentence)\n    number = number + 1\nprint("عدد الجمل:", len(sentences))',
          explanation: {
            ar: "القطع عند علامات النهاية يعطي الجمل، والعداد يرقمها، وlen يعطي العدد الكلي.",
            en: "Splitting at ending marks gives sentences, the counter numbers them, and len gives the total.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرمز وحدة النموذج: كلمة أو جزء كلمة أو حرف.",
      "المسافات بداية فقط؛ الترقيم واللواصق تحتاج معالجة.",
      "العربية غنية باللواصق مثل و وال وب وهم.",
      "أجزاء الكلمات تمنع الكلمات المجهولة في النماذج الحديثة.",
      "اختر مستوى التقطيع حسب المهمة واللغة.",
    ],
    takeawaysEn: [
      "A token is the model's unit: word, word piece, or character.",
      "Spaces are only a start; punctuation and clitics need handling.",
      "Arabic is rich in clitics like و, ال, ب, and هم.",
      "Subwords prevent unknown words in modern models.",
      "Choose the tokenization level by task and language.",
    ],
    glossary: [
      {
        term: "Token",
        definition: {
          ar: "الرمز: الوحدة الصغيرة التي يتعامل معها النموذج.",
          en: "The small unit a model works with.",
        },
      },
      {
        term: "Tokenization",
        definition: {
          ar: "التقطيع: تقسيم النص إلى رموز.",
          en: "Splitting text into tokens.",
        },
      },
      {
        term: "Clitic",
        definition: {
          ar: "اللاصقة: حرف أو مقطع يلتصق بالكلمة ويحمل معنى.",
          en: "A letter or piece attached to a word carrying meaning.",
        },
      },
      {
        term: "Subword",
        definition: {
          ar: "جزء الكلمة: قطعة مألوفة تتكون منها الكلمات النادرة.",
          en: "A familiar piece that rare words are built from.",
        },
      },
      {
        term: "BPE",
        definition: {
          ar: "خوارزمية تتعلم أجزاء الكلمات الشائعة من بيانات كثيرة.",
          en: "An algorithm learning common word pieces from lots of data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: tokenize a review\nimport re\ntext = "التوصيل سريع، والجودة ممتازة!"\ntokens = re.findall(r"\\w+", text)\nprint(tokens)\nprint("tokens:", len(tokens))',
    quiz: [
      {
        questionAr: "نموذج يقبل 8000 رمز. ماذا يعني الرقم؟",
        questionEn: "A model accepts 8000 tokens. What does the number mean?",
        optionsAr: [
          "وحدات تقطيعه من كلمات وأجزاء كلمات، لا كلمات كاملة بالضرورة",
          "8000 كلمة كاملة دائمًا",
          "8000 حرف بالضبط",
          "8000 جملة",
        ],
        optionsEn: [
          "Its tokenization units of words and word pieces, not necessarily whole words",
          "Always 8000 whole words",
          "Exactly 8000 characters",
          "8000 sentences",
        ],
        answer: 0,
        explanationAr: "الرمز وحدة التقطيع وقد يكون جزء كلمة، خاصة في العربية.",
        explanationEn:
          "A token is the tokenization unit and may be a word piece, especially in Arabic.",
      },
      {
        questionAr:
          "كلمة «والكتاب» ظهرت مرة واحدة في بياناتك. ما المشكلة والحل؟",
        questionEn:
          "The word 'والكتاب' appeared once in your data. Problem and solution?",
        optionsAr: [
          "الكلمة طويلة؛ احذفها",
          "اللواصق أخفت كلمة «كتاب» المألوفة؛ فصل اللواصق أو أجزاء الكلمات يكشفها",
          "الكلمة عربية؛ ترجمها",
          "لا مشكلة إطلاقًا",
        ],
        optionsEn: [
          "The word is long; delete it",
          "Clitics hid the familiar 'كتاب'; separating clitics or subwords reveals it",
          "The word is Arabic; translate it",
          "No problem at all",
        ],
        answer: 1,
        explanationAr: "فصل و وال يعيد الكلمة لجذرها المألوف المتكرر.",
        explanationEn:
          "Separating و and ال returns the word to its familiar repeated root.",
      },
      {
        questionAr: "لماذا تستخدم النماذج الحديثة أجزاء الكلمات؟",
        questionEn: "Why do modern models use subwords?",
        optionsAr: [
          "لأنها أسرع في الكتابة",
          "لأن الكلمات الكاملة ممنوعة",
          "لتمثيل أي كلمة نادرة بقطع مألوفة فلا توجد كلمة مجهولة تمامًا",
          "لتقليل عدد الجمل",
        ],
        optionsEn: [
          "Because they are faster to type",
          "Because whole words are forbidden",
          "To represent any rare word with familiar pieces so no word is fully unknown",
          "To reduce sentence count",
        ],
        answer: 2,
        explanationAr: "القطع المألوفة تغطي كلمات لم يرها النموذج من قبل.",
        explanationEn:
          "Familiar pieces cover words the model never saw before.",
      },
      {
        questionAr:
          "قطعت بالمسافات فصارت «سريع،» و«سريع» كلمتين مختلفتين في العدّ. الإصلاح؟",
        questionEn:
          "Space splitting made 'سريع،' and 'سريع' two different words in counting. The fix?",
        optionsAr: [
          "عدّهما كلمتين فعلًا",
          "حذف كلمة سريع من النص",
          "تكبير الحروف",
          "تنظيف الترقيم أولًا أو التقطيع بنمط الكلمات",
        ],
        optionsEn: [
          "Count them as two words indeed",
          "Delete the word سريع from text",
          "Uppercase the letters",
          "Clean punctuation first or tokenize with a word pattern",
        ],
        answer: 3,
        explanationAr: "التوحيد قبل العدّ يجعل الشكلين كلمة واحدة.",
        explanationEn: "Unifying before counting makes both forms one word.",
      },
    ],
  },
  {
    slug: "nlp-counting-words-vocabulary",
    titleAr:
      "عدّ الكلمات وبناء المفردات: ما الكلمات الأكثر تكرارًا؟ (Counting Words and Vocabulary)",
    titleEn: "Counting words and building vocabulary: which words repeat most?",
    summaryAr:
      "بعد التقطيع يأتي العدّ: كم مرة ظهرت كل كلمة؟ تتعلم أداة Counter الجاهزة، وكلمات الوقف الشائعة التي لا تحمل معنى مميزًا مثل «في» و«من»، وتبني مفردات مرقمة هي جسرك الأول من الكلمات إلى الأرقام.",
    summaryEn:
      "After tokenization comes counting: how many times did each word appear? You learn the ready Counter tool, common stopwords carrying no distinctive meaning like 'في' and 'من', and build a numbered vocabulary—your first bridge from words to numbers.",
    duration: "55 دقيقة",
    source: "https://www.nltk.org/book/ch01.html",
    prerequisitesAr: [
      "الدرس السابق: التقطيع إلى رموز وكلمات.",
      "تعرف القوائم والقواميس والحلقات والدوال.",
    ],
    prerequisitesEn: [
      "Previous lesson: tokenization into tokens and words.",
      "You know lists, dictionaries, loops, and functions.",
    ],
    objectivesAr: [
      "عدّ تكرار الكلمات يدويًا ثم بأداة Counter.",
      "ترتيب الكلمات من الأكثر تكرارًا واستخراج الأهم.",
      "شرح كلمات الوقف وحذفها بحذر حسب المهمة.",
      "بناء مفردات تربط كل كلمة برقم فريد.",
      "قراءة توزيع الكلمات وملاحظة أن قلة تتكرر كثيرًا.",
    ],
    objectivesEn: [
      "Count word frequencies manually, then with the Counter tool.",
      "Rank words by frequency and extract the most important.",
      "Explain stopwords and remove them carefully by task.",
      "Build a vocabulary mapping each word to a unique number.",
      "Read word distribution and notice a few words repeat a lot.",
    ],
    explanationAr: [
      "تكرار الكلمة (Word Frequency) هو عدد مرات ظهورها في النص. العدّ يبدو بسيطًا لكنه يكشف موضوع النص: مقال عن كرة القدم تتكرر فيه «هدف» و«مباراة»، وتعليقات غاضبة تتكرر فيها «تأخير» و«سيئ». كثير من مهام النص تبدأ بسؤال: ما الكلمات الأكثر حضورًا؟",
      "أداة Counter من مكتبة collections القياسية تعدّ أي عناصر وتعطيك قاموسًا من الكلمة لعددها، وطريقة most_common ترتبها من الأعلى. قبلها سنعدّ يدويًا بقاموس وحلقة مرة واحدة لتفهم ما تفعله الأداة عنك، فلا تستخدم صندوقًا أسود لا تفهمه.",
      "كلمات الوقف (Stopwords) كلمات شائعة جدًا تحمل وظيفة نحوية لا معنى مميزًا: «في، من، إلى، أن، ما» وبالإنجليزية the, and, is. حذفها يبرز كلمات الموضوع، لكن احذر: في تحليل المشاعر كلمة «لا» نفي يقلب المعنى، وفي الأسئلة كلمة «متى» هي جوهر السؤال. قوائم الوقف الجاهزة في NLTK نقطة بداية لا قانون مقدس.",
      "المفردات (Vocabulary) هي مجموعة الكلمات الفريدة في بياناتك، وترقيمها — كلمة لكل رقم — هو أول تحويل حقيقي من كلمات إلى أرقام. النموذج بعد ذلك يتعامل مع الأرقام وينسى الحروف. حجم المفردات قرار مهم: كلمات نادرة جدًا تظهر مرة واحدة غالبًا ضجيج أو أخطاء إملائية.",
    ],
    explanationEn: [
      "Word frequency is how many times a word appears in text. Counting seems simple but reveals a text's topic: a football article repeats 'goal' and 'match', angry reviews repeat 'delay' and 'bad'. Many text tasks begin with the question: which words are most present?",
      "The Counter tool from the standard collections library counts any items and gives a dictionary from word to count, and its most_common method ranks them highest first. Before it, we count manually with a dictionary and loop once so you understand what the tool does for you, never using a black box you do not understand.",
      "Stopwords are very common words carrying grammatical function, not distinctive meaning: 'في، من، إلى، أن، ما' and in English the, and, is. Removing them highlights topic words, but beware: in sentiment analysis 'لا' (not) flips meaning, and in questions 'متى' (when) is the question's core. Ready stopword lists in NLTK are a starting point, not sacred law.",
      "The vocabulary is the set of unique words in your data, and numbering it—a number per word—is the first real conversion from words to numbers. The model then works with numbers and forgets letters. Vocabulary size is an important decision: very rare words appearing once are often noise or spelling errors.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: عدّ يدوي ثم Counter",
          en: "Start here: manual counting, then Counter",
        },
        paragraphs: {
          ar: [
            "نعدّ كلمات جملة قصيرة بقاموس وحلقة: إن رأينا الكلمة من قبل زدنا عددها، وإلا بدأنا بواحد. ثم نعيد العدّ نفسه بسطر واحد بأداة Counter ونقارن النتيجتين المتطابقتين.",
            "فهم اليدوي أولًا يجعل الأداة مفهومة لا سحرية، وهذا أسلوبنا في كل الكورس: افهم بيدك ثم اختصر بالأداة.",
          ],
          en: [
            "We count a short sentence's words with a dictionary and loop: if we saw the word before, increment its count, else start at one. Then we redo the same counting in one line with Counter and compare the identical results.",
            "Understanding manually first makes the tool comprehensible, not magical—our style throughout the course: understand by hand, then shortcut with the tool.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import Counter\nwords = "التوصيل سريع والجودة رائعة والتوصيل مجاني".split()\ncounts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nprint("يدوي:", counts)\nprint("Counter:", Counter(words))\nprint("الأكثر:", Counter(words).most_common(2))',
          explanation: {
            ar: "(1) استيراد Counter من collections. (2) تقطيع الجملة كلمات بالمسافات. (3) قاموس عدّ فارغ. (4) حلقة على الكلمات. (5) get تجلب العدد الحالي أو صفرًا إن غابت الكلمة، ثم نزيد واحدًا ونحفظ. (6) طباعة العدّ اليدوي. (7) طباعة عدّ Counter بسطر واحد. (8) most_common(2) تعطي أكثر كلمتين تكرارًا. جرّب جملة فيها كلمة تتكرر ثلاث مرات.",
            en: "(1) Import Counter from collections. (2) Split the sentence into words. (3) Empty counting dictionary. (4) Loop over words. (5) get fetches the current count or zero if absent, then add one and store. (6) Print manual counts. (7) Print Counter counts in one line. (8) most_common(2) gives the two most frequent words. Try a sentence with a word repeating three times.",
          },
          expectedOutput:
            "يدوي: {'التوصيل': 1, 'سريع': 1, 'والجودة': 1, 'رائعة': 1, 'والتوصيل': 1, 'مجاني': 1}\nCounter: Counter({'التوصيل': 1, 'سريع': 1, 'والجودة': 1, 'رائعة': 1, 'والتوصيل': 1, 'مجاني': 1})\nالأكثر: [('التوصيل', 1), ('سريع', 1)]",
        },
        table: {
          title: {
            ar: "ماذا يكشف عدّ الكلمات؟",
            en: "What does word counting reveal?",
          },
          headers: {
            ar: ["الملاحظة", "معناها", "قرارك"],
            en: ["Observation", "Its meaning", "Your decision"],
          },
          rows: [
            {
              cellsAr: [
                "كلمات موضوع تتكرر",
                "هذا محور النص",
                "استخدمها كلمات مفتاحية",
              ],
              cellsEn: [
                "Topic words repeat",
                "This is the text's focus",
                "Use them as keywords",
              ],
            },
            {
              cellsAr: [
                "كلمات وقف تتصدر",
                "ضجيج نحوي لا موضوع",
                "احذفها إن لم تحمل معنى لمهمتك",
              ],
              cellsEn: [
                "Stopwords top the list",
                "Grammatical noise, not topic",
                "Remove them if they carry no meaning for your task",
              ],
            },
            {
              cellsAr: [
                "كلمات تظهر مرة واحدة كثيرة",
                "أخطاء إملائية أو ندرة",
                "فكّر في حد أدنى للتكرار",
              ],
              cellsEn: [
                "Many words appear once",
                "Spelling errors or rarity",
                "Consider a minimum frequency",
              ],
            },
            {
              cellsAr: [
                "كلمة سلبية تتكرر في الشكاوى",
                "مشكلة متكررة عند العملاء",
                "ارفعها لفريق المنتج",
              ],
              cellsEn: [
                "A negative word repeats in complaints",
                "A recurring customer problem",
                "Escalate it to the product team",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "كلمات الوقف: حذف الضجيج بحذر",
          en: "Stopwords: removing noise carefully",
        },
        paragraphs: {
          ar: [
            "نحذف كلمات الوقف العربية الشائعة من جملة ونرى كلمات الموضوع تبرز وحدها. القائمة الصغيرة هنا للتعليم؛ القوائم الاحترافية أطول وتُراجع حسب مجالك.",
            "لاحظ أننا أبقينا «لا» خارج قائمة الحذف عمدًا لأن النفي يقلب المشاعر، وهذا مثال على أن الحذف قرار مهمة لا عادة.",
          ],
          en: [
            "We remove common Arabic stopwords from a sentence and see topic words stand out alone. The small list here is for teaching; professional lists are longer and reviewed for your domain.",
            "Notice we deliberately kept 'لا' (not) out of the removal list because negation flips sentiment—an example that removal is a task decision, not a habit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stopwords = {"في", "من", "إلى", "أن", "ما", "على", "هو", "هي"}\ntext = "المنتج في المتجر على الرف وهو جديد"\nwords = [w for w in text.split() if w not in stopwords]\nprint("قبل:", text.split())\nprint("بعد:", words)',
          explanation: {
            ar: "(1) مجموعة كلمات وقف بين قوسين معقوفين؛ المجموعة تخزن عناصر فريدة وبحثها سريع. (2) جملة عادية. (3) قائمة مختصرة تبقي الكلمة إن لم تكن في الوقف؛ اقرأها: كل w من كلمات النص بشرط w ليست وقفًا. (4) طباعة قبل. (5) طباعة بعد. جرّب إضافة «جديد» لقائمة الوقف ولاحظ اختفاء كلمة موضوع مهمة.",
            en: "(1) A stopword set in curly braces; a set stores unique items with fast lookup. (2) An ordinary sentence. (3) A comprehension keeping a word if not a stopword; read it: each w from the text's words provided w is not a stopword. (4) Print before. (5) Print after. Try adding 'جديد' to the stopwords and watch an important topic word vanish.",
          },
          expectedOutput:
            "قبل: ['المنتج', 'في', 'المتجر', 'على', 'الرف', 'وهو', 'جديد']\nبعد: ['المنتج', 'المتجر', 'الرف', 'وهو', 'جديد']",
        },
      },
      {
        title: {
          ar: "بناء مفردات مرقمة",
          en: "Building a numbered vocabulary",
        },
        paragraphs: {
          ar: [
            "نجمع كلمات عدة تعليقات، ونستخرج الفريدة مرتبة أبجديًا، ونعطي كل كلمة رقمًا. هذا القاموس من كلمة لرقم هو ما سيحوّل أي نص جديد إلى سلسلة أرقام في الدروس القادمة.",
            "الترتيب الأبجدي يجعل النتيجة ثابتة كل تشغيل، وهو مهم لمقارنة النتائج وإعادة الإنتاج. الكلمة غير الموجودة في المفردات مشكلة سنعالجها لاحقًا برمز خاص للمجهول.",
          ],
          en: [
            "We collect several reviews' words, extract the unique ones sorted alphabetically, and give each word a number. This word-to-number dictionary is what will convert any new text into a number sequence in coming lessons.",
            "Alphabetical order makes the result stable every run, important for comparing results and reproducibility. A word absent from the vocabulary is a problem we handle later with a special unknown symbol.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'reviews = ["التوصيل سريع", "الجودة رائعة والتوصيل مجاني", "سعر مناسب"]\nall_words = []\nfor review in reviews:\n    all_words.extend(review.split())\nvocab = {word: i for i, word in enumerate(sorted(set(all_words)))}\nprint("عدد الكلمات الكلي:", len(all_words))\nprint("المفردات:", vocab)\nprint("حجم المفردات:", len(vocab))',
          explanation: {
            ar: "(1) قائمة تعليقات. (2) قائمة فارغة لكل الكلمات. (3) حلقة على التعليقات. (4) extend تضيف كلمات كل تعليق للقائمة الكبيرة. (5) set تستخرج الفريدة، وsorted ترتبها، وenumerate ترقمها من صفر، والقاموس المختصر يربط كلمة برقمها. (6) طباعة العدد الكلي مع التكرار. (7) طباعة المفردات. (8) طباعة حجمها. جرّب إضافة تعليق بكلمة جديدة ولاحظ نمو المفردات.",
            en: "(1) A reviews list. (2) Empty list for all words. (3) Loop over reviews. (4) extend adds each review's words to the big list. (5) set extracts unique words, sorted orders them, enumerate numbers from zero, and the dictionary comprehension maps word to number. (6) Print total count with repetition. (7) Print the vocabulary. (8) Print its size. Try adding a review with a new word and watch the vocabulary grow.",
          },
          expectedOutput:
            "عدد الكلمات الكلي: 8\nالمفردات: {'التوصيل': 0, 'الجودة': 1, 'رائعة': 2, 'سريع': 3, 'سعر': 4, 'مجاني': 5, 'مناسب': 6, 'والتوصيل': 7}\nحجم المفردات: 8",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راقب الكلمات النادرة",
            en: "Tip: watch rare words",
          },
          body: {
            ar: "كلمة تظهر مرة واحدة في آلاف النصوص غالبًا خطأ إملائي أو اسم عابر. حد أدنى للتكرار مثل مرتين أو ثلاث ينظف مفرداتك ويصغّر نموذجك.",
            en: "A word appearing once in thousands of texts is often a spelling error or passing name. A minimum frequency like two or three cleans your vocabulary and shrinks your model.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف النفي مع كلمات الوقف",
          en: "Mistake: deleting negation with stopwords",
        },
        body: {
          ar: "حذف «لا» و«لم» وnot يقلب «لا أحب» إلى «أحب». استثنِ النفي دائمًا في مهام المشاعر والأسئلة.",
          en: "Deleting 'لا', 'لم', and 'not' flips 'I do not love' into 'I love'. Always exempt negation in sentiment and question tasks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدّ قبل التنظيف والتقطيع",
          en: "Mistake: counting before cleaning and tokenizing",
        },
        body: {
          ar: "«رائع!» و«رائع» و«الرائع» ستُعد ثلاث كلمات. نظّف وقطّع وطبّع أولًا ثم عدّ.",
          en: "'رائع!', 'رائع', and 'الرائع' will count as three words. Clean, tokenize, and normalize first, then count.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفردات ضخمة من أخطاء إملائية",
          en: "Mistake: huge vocabulary from spelling errors",
        },
        body: {
          ar: "كل خطأ إملائي كلمة جديدة في المفردات. حد التكرار الأدنى والتطبيع يقللان التضخم.",
          en: "Every spelling error is a new vocabulary word. Minimum frequency and normalization reduce the bloat.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: كلمات الشكاوى", en: "Exercise: complaint words" },
        prompt: {
          ar: "عندك ثلاث شكاوى قصيرة، عدّ كلماتها كلها واطبع أكثر ثلاث كلمات تكرارًا.",
          en: "Given three short complaints, count all their words and print the three most frequent.",
        },
        requirements: {
          ar: ["اجمع الكلمات في قائمة واحدة.", "استخدم Counter وmost_common."],
          en: ["Collect words into one list.", "Use Counter and most_common."],
        },
        hint: {
          ar: "extend تجمع كلمات كل شكوى كما في الدرس.",
          en: "extend collects each complaint's words as in the lesson.",
        },
        solution: {
          language: "python",
          code: 'from collections import Counter\ncomplaints = ["التوصيل تأخر والتوصيل بطيء", "الجودة سيئة والتوصيل تأخر", "سعر غالٍ والجودة سيئة"]\nwords = []\nfor complaint in complaints:\n    words.extend(complaint.split())\nprint(Counter(words).most_common(3))',
          explanation: {
            ar: "تجميع الكلمات ثم Counter يعطي التكرار، وmost_common(3) يرتب الأعلى ثلاثًا.",
            en: "Collecting words then Counter gives frequencies, and most_common(3) ranks the top three.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مفردات بحد تكرار",
          en: "Exercise: vocabulary with frequency threshold",
        },
        prompt: {
          ar: "ابنِ مفردات من تعليقات بحيث تبقى فقط الكلمات التي تكررت مرتين فأكثر، واطبعها مرقمة.",
          en: "Build a vocabulary from reviews keeping only words repeated at least twice, and print it numbered.",
        },
        requirements: {
          ar: ["عدّ أولًا بـCounter.", "رشّح بالشرط ثم رقّم مرتبًا."],
          en: [
            "Count first with Counter.",
            "Filter by the condition, then number sorted.",
          ],
        },
        hint: {
          ar: "قاموس مختصر بشرط العدد >= 2.",
          en: "A dictionary comprehension with count >= 2 condition.",
        },
        solution: {
          language: "python",
          code: 'from collections import Counter\nreviews = ["التوصيل سريع والجودة رائعة", "التوصيل مجاني والجودة ممتازة", "سعر مناسب"]\nwords = []\nfor review in reviews:\n    words.extend(review.split())\ncounts = Counter(words)\nvocab = {w: i for i, w in enumerate(sorted(w for w, c in counts.items() if c >= 2))}\nprint(vocab)',
          explanation: {
            ar: "العدّ يكشف المتكرر، والترشيح يبقيه وحده، والترقيم الأبجدي يعطي مفردات نظيفة صغيرة.",
            en: "Counting reveals repeats, filtering keeps only them, and alphabetical numbering gives a small clean vocabulary.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تكرار الكلمة يكشف موضوع النص ومشاكله المتكررة.",
      "Counter تعدّ وترتب، وفهمك اليدوي يجعلها غير سحرية.",
      "كلمات الوقف ضجيج نحوي يُحذف بحذر ولا يشمل النفي.",
      "المفردات المرقمة أول جسر من الكلمات إلى الأرقام.",
      "الكلمات النادرة جدًا غالبًا ضجيج يحتاج حدًا أدنى.",
    ],
    takeawaysEn: [
      "Word frequency reveals a text's topic and recurring problems.",
      "Counter counts and ranks, and your manual understanding makes it non-magical.",
      "Stopwords are grammatical noise removed carefully, never including negation.",
      "Numbered vocabulary is the first bridge from words to numbers.",
      "Very rare words are often noise needing a minimum threshold.",
    ],
    glossary: [
      {
        term: "Word frequency",
        definition: {
          ar: "تكرار الكلمة: عدد مرات ظهورها في النص.",
          en: "How many times a word appears in text.",
        },
      },
      {
        term: "Counter",
        definition: {
          ar: "أداة عدّ جاهزة تعطي قاموسًا من العنصر لعدد مرات ظهوره.",
          en: "A ready counting tool giving a dictionary from item to its count.",
        },
      },
      {
        term: "Stopwords",
        definition: {
          ar: "كلمات الوقف: كلمات شائعة نحوية لا تحمل معنى مميزًا.",
          en: "Common grammatical words carrying no distinctive meaning.",
        },
      },
      {
        term: "Vocabulary",
        definition: {
          ar: "المفردات: مجموعة الكلمات الفريدة في بياناتك مرقمة.",
          en: "The set of unique words in your data, numbered.",
        },
      },
      {
        term: "Negation",
        definition: {
          ar: "النفي: كلمات مثل لا ولم وnot تقلب معنى الجملة.",
          en: "Words like لا, لم, and not that flip a sentence's meaning.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: top words\nfrom collections import Counter\ntext = "اللغة جميلة واللغة ممتعة والتعلم ممتع"\nprint(Counter(text.split()).most_common(2))',
    quiz: [
      {
        questionAr:
          "أكثر كلمات الشكاوى تكرارًا: «تأخير، توصيل، سيئ». ما الاستنتاج العملي؟",
        questionEn:
          "Most frequent complaint words: 'delay, delivery, bad'. Practical conclusion?",
        optionsAr: [
          "مشكلة التوصيل والتأخير هي محور غضب العملاء وتستحق المعالجة أولًا",
          "العملاء يحبون التوصيل",
          "النصوص قصيرة جدًا",
          "لا استنتاج من العدّ",
        ],
        optionsEn: [
          "Delivery and delay are the core of customer anger and deserve fixing first",
          "Customers love delivery",
          "Texts are too short",
          "No conclusion from counting",
        ],
        answer: 0,
        explanationAr: "تكرار كلمات المشكلة يكشف أولوية الإصلاح.",
        explanationEn: "Repeated problem words reveal the fixing priority.",
      },
      {
        questionAr: "لماذا لا نحذف «لا» مع كلمات الوقف في تحليل المشاعر؟",
        questionEn:
          "Why not delete 'لا' (not) with stopwords in sentiment analysis?",
        optionsAr: [
          "لأنها كلمة طويلة",
          "لأنها نفي يقلب معنى الجملة وشعورها",
          "لأنها تبدأ بحرف ل",
          "لأن حذفها يبطئ البرنامج",
        ],
        optionsEn: [
          "Because it is a long word",
          "Because it is negation flipping the sentence's meaning and sentiment",
          "Because it starts with ل",
          "Because deleting it slows the program",
        ],
        answer: 1,
        explanationAr: "«لا أحب» عكس «أحب» تمامًا، والنفي معنى لا ضجيج.",
        explanationEn:
          "'I do not love' is the opposite of 'I love'; negation is meaning, not noise.",
      },
      {
        questionAr: "مفرداتك فيها 50 ألف كلمة من 1000 تعليق فقط. السبب الأرجح؟",
        questionEn:
          "Your vocabulary has 50k words from only 1000 reviews. Most likely cause?",
        optionsAr: [
          "التعليقات طويلة جدًا",
          "Counter معطلة",
          "أخطاء إملائية وأشكال غير مطبعة وكلمات نادرة بلا حد تكرار",
          "العربية فيها كلمات كثيرة فقط",
        ],
        optionsEn: [
          "Reviews are too long",
          "Counter is broken",
          "Spelling errors, unnormalized forms, and rare words with no frequency threshold",
          "Arabic simply has many words",
        ],
        answer: 2,
        explanationAr:
          "التطبيع وحد التكرار الأدنى يقلصان المفردات لما يتكرر فعلًا.",
        explanationEn:
          "Normalization and a minimum frequency shrink vocabulary to what truly repeats.",
      },
      {
        questionAr: "ما وظيفة ترقيم المفردات؟",
        questionEn: "What is the purpose of numbering the vocabulary?",
        optionsAr: [
          "ترتيب الكلمات أبجديًا للعرض",
          "حذف الكلمات النادرة",
          "ترجمة الكلمات",
          "تحويل كل كلمة إلى رقم يتعامل معه النموذج حسابيًا",
        ],
        optionsEn: [
          "Sorting words alphabetically for display",
          "Deleting rare words",
          "Translating words",
          "Converting each word to a number the model computes with",
        ],
        answer: 3,
        explanationAr: "الأرقام هي لغة الحساب، والترقيم أول جسر إليها.",
        explanationEn:
          "Numbers are the language of computation, and numbering is the first bridge to them.",
      },
    ],
  },
  {
    slug: "nlp-bag-of-words-vectors",
    titleAr:
      "حقيبة الكلمات والمتجهات: النص يصبح أرقامًا (Bag of Words and Vectors)",
    titleEn: "Bag of words and vectors: text becomes numbers",
    summaryAr:
      "الآن التحويل الكامل: كل نص يصبح قائمة أرقام اسمها متجه، كل رقم فيها عدّ كلمة من المفردات. تتعلم التمثيل الأحادي وحقيبة الكلمات ومصفوفة النصوص، وترى بيدك أهم قصور: ضياع ترتيب الكلمات ومعناه، وهو ما ستعالجه النماذج اللاحقة.",
    summaryEn:
      "Now the full conversion: each text becomes a list of numbers called a vector, each number counting a vocabulary word. You learn one-hot encoding, bag of words, and the document matrix, and see by hand the key limitation: losing word order and its meaning, which later models will fix.",
    duration: "60 دقيقة",
    source: "https://scikit-learn.org/stable/modules/feature_extraction.html",
    prerequisitesAr: [
      "الدرس السابق: عدّ الكلمات وبناء مفردات مرقمة.",
      "تعرف Counter والقواميس والقوائم والدوال.",
    ],
    prerequisitesEn: [
      "Previous lesson: counting words and building numbered vocabulary.",
      "You know Counter, dictionaries, lists, and functions.",
    ],
    objectivesAr: [
      "شرح المتجه كقائمة أرقام تمثل نصًا.",
      "بناء تمثيل أحادي لكلمة واحدة.",
      "تحويل نص إلى متجه حقيبة كلمات بمفردات ثابتة.",
      "بناء مصفوفة نصوص: صف لكل نص وعمود لكل كلمة.",
      "إثبات قصور ضياع الترتيب بمثال يقلب المعنى.",
    ],
    objectivesEn: [
      "Explain a vector as a list of numbers representing text.",
      "Build a one-hot representation for one word.",
      "Convert text to a bag-of-words vector with a fixed vocabulary.",
      "Build a document matrix: a row per text and column per word.",
      "Prove the order-loss limitation with a meaning-flipping example.",
    ],
    explanationAr: [
      "المتجه (Vector) قائمة أرقام مرتبة تمثل شيئًا ما. متجه النص يمثل نصًا: كل موضع فيه يقابل كلمة من المفردات، وقيمته عدد مرات ظهورها. حين يصبح النص متجهًا يستطيع الحاسوب مقارنته وتصنيفه وبحثه بالحساب وحده، دون أن يقرأ حرفًا واحدًا.",
      "التمثيل الأحادي (One-Hot Encoding) أبسط متجه: كلمة واحدة تُمثَّل بقائمة كلها أصفار إلا موضعها فيه واحد. إنه واضح لكنه أعمى عن التشابه: «سعيد» و«مسرور» متجهان متعامدان لا قرب بينهما، وكل كلمة جزيرة منعزلة. التضمينات لاحقًا ستحل هذا بأن تجعل المتقاربة معنى متقاربة أرقامًا.",
      "حقيبة الكلمات (Bag of Words) تعمم الفكرة على نص كامل: عدّ كل كلمة من المفردات في النص وضع العدد في موضعها، متجاهلًا الترتيب كأنك رميت الكلمات في حقيبة ورججتها. مصفوفة النصوص (Document-Term Matrix) تجمع متجهات نصوص كثيرة: صف لكل نص وعمود لكل كلمة، وهي مدخل المصنفات الكلاسيكية في مكتبة scikit-learn بأداة CountVectorizer.",
      "قصور الحقيبة صارخ: «الكلب عض الرجل» و«الرجل عض الكلب» لهما المتجه نفسه رغم انقلاب المعنى، لأن الترتيب ضاع. و«غير جيد» و«جيد» متقاربان رغم النفي. رغم ذلك الحقيبة أساس قوي سريع لتصنيف الموضوعات والمشاعر، وستبني عليها ثم تتجاوزها خطوة خطوة حتى المحولات.",
    ],
    explanationEn: [
      "A vector is an ordered list of numbers representing something. A text vector represents text: each position corresponds to a vocabulary word, and its value is how many times it appeared. Once text becomes a vector, the computer can compare, classify, and search it by computation alone, without reading a single letter.",
      "One-hot encoding is the simplest vector: one word represented by a list of all zeros except a one at its position. It is clear but blind to similarity: 'happy' and 'glad' are perpendicular vectors with no closeness, each word an isolated island. Embeddings later fix this by making meaning-close words number-close.",
      "Bag of words generalizes the idea to a whole text: count each vocabulary word in the text and put the count at its position, ignoring order as if you threw words in a bag and shook it. The document-term matrix gathers many texts' vectors: a row per text and column per word, the input of classic classifiers in scikit-learn via CountVectorizer.",
      "The bag's limitation is glaring: 'the dog bit the man' and 'the man bit the dog' have the same vector despite flipped meaning, because order is lost. And 'not good' and 'good' are close despite negation. Yet the bag is a strong fast foundation for topic and sentiment classification; you will build on it, then surpass it step by step to transformers.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: كلمة واحدة متجهًا",
          en: "Start here: one word as a vector",
        },
        paragraphs: {
          ar: [
            "مفردات صغيرة من أربع كلمات، ونمثل كلمة «سريع» بمتجه أحادي: أصفار في كل موضع إلا موضعها. هذا هو التحويل في أنقى صوره قبل تعميمه على نصوص كاملة.",
            "لاحظ أن طول المتجه يساوي حجم المفردات دائمًا، وأن موضع الواحد هو رقم الكلمة في المفردات الذي بنيته في الدرس السابق.",
          ],
          en: [
            "A small vocabulary of four words, and we represent 'سريع' (fast) with a one-hot vector: zeros everywhere except its position. This is the conversion in its purest form before generalizing to whole texts.",
            "Notice the vector's length always equals vocabulary size, and the one's position is the word's vocabulary number you built last lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'vocab = {"بطيء": 0, "رائع": 1, "سريع": 2, "سيئ": 3}\nword = "سريع"\nvector = [0] * len(vocab)\nvector[vocab[word]] = 1\nprint("المفردات:", vocab)\nprint("متجه", word, ":", vector)',
          explanation: {
            ar: "(1) مفردات مرقمة من أربع كلمات. (2) الكلمة المطلوب تمثيلها. (3) قائمة أصفار بطول المفردات؛ [0] * 4 تعني كرر الصفر أربع مرات. (4) نضع واحدًا في موضع الكلمة. (5) طباعة المفردات للمراجعة. (6) طباعة المتجه. جرّب تمثيل «سيئ» ولاحظ انتقال الواحد لآخر موضع.",
            en: "(1) Numbered vocabulary of four words. (2) The word to represent. (3) A zero list of vocabulary length; [0] * 4 means repeat zero four times. (4) Put a one at the word's position. (5) Print vocabulary for review. (6) Print the vector. Try representing 'سيئ' and watch the one move to the last position.",
          },
          expectedOutput:
            "المفردات: {'بطيء': 0, 'رائع': 1, 'سريع': 2, 'سيئ': 3}\nمتجه سريع : [0, 0, 1, 0]",
        },
        table: {
          title: {
            ar: "من كلمة إلى مصفوفة: مستويات التمثيل",
            en: "From word to matrix: representation levels",
          },
          headers: {
            ar: ["المستوى", "الشكل", "يمثل"],
            en: ["Level", "Shape", "Represents"],
          },
          rows: [
            {
              cellsAr: ["تمثيل أحادي", "قائمة أصفار وواحد", "كلمة واحدة"],
              cellsEn: ["One-hot", "List of zeros and a one", "One word"],
            },
            {
              cellsAr: ["حقيبة كلمات", "قائمة أعداد", "نصًا كاملًا بعدّ كلماته"],
              cellsEn: [
                "Bag of words",
                "List of counts",
                "A whole text by its word counts",
              ],
            },
            {
              cellsAr: [
                "مصفوفة نصوص",
                "صفوف وأعمدة أعداد",
                "مجموعة نصوص كاملة",
              ],
              cellsEn: [
                "Document matrix",
                "Rows and columns of counts",
                "A whole text collection",
              ],
            },
            {
              cellsAr: [
                "تضمينات لاحقًا",
                "أعداد عشرية كثيفة",
                "معنى الكلمة وسياقها",
              ],
              cellsEn: [
                "Embeddings later",
                "Dense decimal numbers",
                "Word meaning and context",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نص كامل حقيبة كلمات ومصفوفة",
          en: "A whole text as bag of words and a matrix",
        },
        paragraphs: {
          ar: [
            "نحوّل ثلاثة تعليقات إلى متجهات بمفردات مشتركة، ونطبعها صفوفًا لترى المصفوفة. كل صف تعليق، وكل عمود كلمة، والرقم عدد ظهورها في ذلك التعليق.",
            "الكلمات خارج المفردات تُتجاهل بهدوء في هذا التمثيل، وهو سبب أهمية بناء المفردات من بيانات تمثل نصوص المستقبل.",
          ],
          en: [
            "We convert three reviews to vectors with a shared vocabulary and print them as rows to see the matrix. Each row is a review, each column a word, and the number is its count in that review.",
            "Words outside the vocabulary are quietly ignored in this representation, which is why building vocabulary from data representing future texts matters.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import Counter\nvocab = ["التوصيل", "الجودة", "رائع", "سريع", "سيئ"]\nreviews = ["التوصيل سريع والجودة رائعة", "الجودة سيئة والتوصيل بطيء", "رائع رائع سريع"]\nfor review in reviews:\n    counts = Counter(review.split())\n    vector = [counts.get(word, 0) for word in vocab]\n    print(review, "=>", vector)',
          explanation: {
            ar: "(1) استيراد Counter. (2) مفردات ثابتة من خمس كلمات بترتيب معروف. (3) ثلاثة تعليقات. (4) حلقة على التعليقات. (5) عدّ كلمات التعليق. (6) قائمة مختصرة: لكل كلمة مفردات خذ عددها أو صفرًا. (7) طباعة التعليق ومتجهه. لاحظ أن «رائعة» و«سيئة» و«بطيء» خارج المفردات فلم تظهر؛ جرّب إضافتها للمفردات.",
            en: "(1) Import Counter. (2) Fixed vocabulary of five words in known order. (3) Three reviews. (4) Loop over reviews. (5) Count the review's words. (6) Comprehension: for each vocabulary word take its count or zero. (7) Print review and vector. Notice 'رائعة', 'سيئة', and 'بطيء' are outside vocabulary so absent; try adding them.",
          },
          expectedOutput:
            "التوصيل سريع والجودة رائعة => [1, 0, 0, 1, 0]\nالجودة سيئة والتوصيل بطيء => [0, 1, 0, 0, 0]\nرائع رائع سريع => [0, 0, 2, 1, 0]",
        },
      },
      {
        title: {
          ar: "قصور الحقيبة: الترتيب يضيع",
          en: "The bag's limitation: order is lost",
        },
        paragraphs: {
          ar: [
            "جملتان معناهما معكوس تمامًا، ومتجهاهما متطابقان لأن الحقيبة تعدّ ولا ترتب. هذا ليس خطأ في شيفرتك بل طبيعة التمثيل، ومعرفته تحميك من توقع ما لا يستطيعه.",
            "الحلول تأتي بالتدريج في الكورس: أزواج كلمات متتالية في درس n-grams، ثم تضمينات وسياق، ثم انتباه ومحولات تقرأ الترتيب والعلاقات.",
          ],
          en: [
            "Two sentences with completely reversed meaning, and their vectors are identical because the bag counts and does not order. This is not a bug in your code but the representation's nature, and knowing it protects you from expecting what it cannot do.",
            "Solutions come gradually in the course: consecutive word pairs in the n-grams lesson, then embeddings and context, then attention and transformers reading order and relations.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import Counter\nvocab = ["الكلب", "الرجل", "عض"]\nsentences = ["الكلب عض الرجل", "الرجل عض الكلب"]\nfor sentence in sentences:\n    counts = Counter(sentence.split())\n    print(sentence, "=>", [counts.get(w, 0) for w in vocab])\nprint("المتجهان متطابقان رغم انقلاب المعنى")',
          explanation: {
            ar: "(1) استيراد Counter. (2) مفردات الجملتين. (3) جملتان معكوستا المعنى. (4) حلقة عليهما. (5) عدّ كلمات كل جملة. (6) بناء المتجه وطباعته مع الجملة. (7) ملاحظة التطابق. فكّر: ما معلومة إضافية لو حفظناها لاختلف المتجهان؟",
            en: "(1) Import Counter. (2) The two sentences' vocabulary. (3) Two meaning-reversed sentences. (4) Loop over them. (5) Count each sentence's words. (6) Build and print the vector with the sentence. (7) Note the identity. Think: what extra information, if kept, would make the vectors differ?",
          },
          expectedOutput:
            "الكلب عض الرجل => [1, 1, 1]\nالرجل عض الكلب => [1, 1, 1]\nالمتجهان متطابقان رغم انقلاب المعنى",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأصفار كثيرة وهذا طبيعي",
            en: "Note: many zeros, and that is normal",
          },
          body: {
            ar: "متجه نص قصير بمفردات كبيرة معظمه أصفار، ويسمى متجهًا متناثرًا. الأدوات الاحترافية تخزنه بذكاء دون حفظ كل صفر.",
            en: "A short text's vector with large vocabulary is mostly zeros, called a sparse vector. Professional tools store it cleverly without keeping every zero.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع فهم الترتيب من الحقيبة",
          en: "Mistake: expecting order understanding from the bag",
        },
        body: {
          ar: "الحقيبة تعدّ فقط؛ «غير جيد» قريبة من «جيد». استخدمها حيث يكفي الموضوع العام لا العلاقات الدقيقة.",
          en: "The bag only counts; 'not good' is close to 'good'. Use it where general topic suffices, not precise relations.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفردات مختلفة لكل نص",
          en: "Mistake: different vocabulary per text",
        },
        body: {
          ar: "المتجهات لا تُقارن إلا بمفردات وترتيب موحدين للجميع. ثبّت المفردات قبل التحويل.",
          en: "Vectors compare only with unified vocabulary and order for all. Fix the vocabulary before converting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إدخال كلمات نادرة كثيرة",
          en: "Mistake: including too many rare words",
        },
        body: {
          ar: "مفردات ضخمة تعني متجهات طويلة بطيئة وضجيجًا. حد التكرار وحذف الوقف يبقيان الأهم.",
          en: "Huge vocabulary means long slow vectors and noise. Frequency threshold and stopword removal keep the important.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: متجهات عناوين", en: "Exercise: headline vectors" },
        prompt: {
          ar: "بمفردات من خمس كلمات تختارها، حوّل ثلاثة عناوين أخبار إلى متجهات واطبعها صفوفًا.",
          en: "With a five-word vocabulary you choose, convert three news headlines to vectors and print them as rows.",
        },
        requirements: {
          ar: ["مفردات ثابتة واحدة للجميع.", "استخدم Counter وقائمة مختصرة."],
          en: [
            "One fixed vocabulary for all.",
            "Use Counter and a comprehension.",
          ],
        },
        hint: {
          ar: "انسخ مثال المصفوفة وبدّل النصوص والمفردات.",
          en: "Copy the matrix example and swap texts and vocabulary.",
        },
        solution: {
          language: "python",
          code: 'from collections import Counter\nvocab = ["الاقتصاد", "الرياضة", "فوز", "خسارة", "نمو"]\nheadlines = ["نمو الاقتصاد يتواصل", "فوز كبير في الرياضة", "خسارة الاقتصاد والرياضة"]\nfor headline in headlines:\n    counts = Counter(headline.split())\n    print([counts.get(w, 0) for w in vocab], headline)',
          explanation: {
            ar: "كل عنوان يصبح صف أعداد على نفس المفردات، فتُقارن العناوين حسابيًا.",
            en: "Each headline becomes a count row over the same vocabulary, so headlines compare computationally.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشابه بالعدّ المشترك",
          en: "Exercise: similarity by shared counts",
        },
        prompt: {
          ar: "احسب كم كلمة مشتركة بين تعليقين بجمع الأصغر من عدّي كل كلمة مفردات، واطبع النتيجة.",
          en: "Compute how many words two reviews share by summing the smaller of each vocabulary word's two counts, and print the result.",
        },
        requirements: {
          ar: ["متجهان بنفس المفردات.", "استخدم min لكل موضع واجمع."],
          en: [
            "Two vectors with the same vocabulary.",
            "Use min per position and sum.",
          ],
        },
        hint: {
          ar: "zip تجمع المواضع المتقابلة من المتجهين.",
          en: "zip pairs corresponding positions from both vectors.",
        },
        solution: {
          language: "python",
          code: 'from collections import Counter\nvocab = ["التوصيل", "سريع", "الجودة", "رائع"]\na = Counter("التوصيل سريع والجودة رائعة".split())\nb = Counter("التوصيل سريع سريع".split())\nva = [a.get(w, 0) for w in vocab]\nvb = [b.get(w, 0) for w in vocab]\nshared = sum(min(x, y) for x, y in zip(va, vb))\nprint(va, vb, "مشترك:", shared)',
          explanation: {
            ar: "المتجهان يمثلان التعليقين، ومجموع الأصغر في كل موضع يقيس الكلمات المشتركة.",
            en: "The vectors represent both reviews, and summing the smaller per position measures shared words.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتجه قائمة أرقام تمثل نصًا وتتيح حسابه ومقارنته.",
      "التمثيل الأحادي أصفار وواحد، أعمى عن تشابه المعاني.",
      "حقيبة الكلمات تعدّ كلمات المفردات في النص بلا ترتيب.",
      "مصفوفة النصوص صف لكل نص وعمود لكل كلمة.",
      "ضياع الترتيب قصور الحقيبة الذي تعالجه الدروس القادمة.",
    ],
    takeawaysEn: [
      "A vector is a number list representing text, enabling computation and comparison.",
      "One-hot is zeros and a one, blind to meaning similarity.",
      "Bag of words counts vocabulary words in text without order.",
      "The document matrix is a row per text and column per word.",
      "Order loss is the bag's limitation that coming lessons address.",
    ],
    glossary: [
      {
        term: "Vector",
        definition: {
          ar: "المتجه: قائمة أرقام مرتبة تمثل نصًا أو كلمة.",
          en: "An ordered number list representing text or a word.",
        },
      },
      {
        term: "One-hot encoding",
        definition: {
          ar: "التمثيل الأحادي: أصفار وواحد في موضع الكلمة.",
          en: "Zeros and a one at the word's position.",
        },
      },
      {
        term: "Bag of words",
        definition: {
          ar: "حقيبة الكلمات: عدّ كلمات النص دون ترتيبها.",
          en: "Counting a text's words without their order.",
        },
      },
      {
        term: "Document-term matrix",
        definition: {
          ar: "مصفوفة النصوص: صف لكل نص وعمود لكل كلمة.",
          en: "A row per text and a column per word.",
        },
      },
      {
        term: "Sparse vector",
        definition: {
          ar: "المتجه المتناثر: متجه معظم قيمه أصفار.",
          en: "A vector whose values are mostly zeros.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: bag of words\nfrom collections import Counter\nvocab = ["سريع", "رائع", "سيئ"]\ncounts = Counter("سريع رائع سريع".split())\nprint([counts.get(w, 0) for w in vocab])',
    quiz: [
      {
        questionAr: "جملتان متعاكستا المعنى أعطتا نفس متجه الحقيبة. التفسير؟",
        questionEn:
          "Two opposite-meaning sentences gave the same bag vector. Explanation?",
        optionsAr: [
          "الحقيبة تعدّ الكلمات وتتجاهل ترتيبها وعلاقاتها",
          "خطأ في Counter",
          "المفردات صغيرة",
          "الجملتان متطابقتان فعلًا",
        ],
        optionsEn: [
          "The bag counts words and ignores their order and relations",
          "A Counter bug",
          "Vocabulary is small",
          "The sentences are actually identical",
        ],
        answer: 0,
        explanationAr: "ضياع الترتيب طبيعة التمثيل لا خطأ تنفيذ.",
        explanationEn:
          "Order loss is the representation's nature, not an implementation bug.",
      },
      {
        questionAr: "لماذا لا يعرف التمثيل الأحادي أن «سعيد» قريبة من «مسرور»؟",
        questionEn: "Why does one-hot not know 'happy' is close to 'glad'?",
        optionsAr: [
          "لأن الكلمتين عربيتان",
          "لأن كل كلمة موضع مستقل بلا أي معلومة عن المعنى أو التشابه",
          "لأن المتجه قصير",
          "لأن الأصفار كثيرة",
        ],
        optionsEn: [
          "Because both words are Arabic",
          "Because each word is an independent position with no meaning or similarity information",
          "Because the vector is short",
          "Because zeros are many",
        ],
        answer: 1,
        explanationAr: "التشابه المعنوي يحتاج تضمينات تتعلم من السياق لاحقًا.",
        explanationEn:
          "Meaning similarity needs embeddings learning from context later.",
      },
      {
        questionAr: "نص جديد فيه كلمة خارج مفرداتك. ماذا يحدث في متجه الحقيبة؟",
        questionEn:
          "New text has a word outside your vocabulary. What happens in the bag vector?",
        optionsAr: [
          "يُضاف موضع جديد تلقائيًا",
          "يتوقف البرنامج بخطأ",
          "تُتجاهل الكلمة ولا يظهر لها موضع",
          "تتحول الكلمة لرقم سالب",
        ],
        optionsEn: [
          "A new position is added automatically",
          "The program stops with an error",
          "The word is ignored and has no position",
          "The word becomes a negative number",
        ],
        answer: 2,
        explanationAr: "المفردات ثابتة، وما خارجها لا تمثيل له في هذا الأسلوب.",
        explanationEn:
          "Vocabulary is fixed, and what is outside it has no representation in this method.",
      },
      {
        questionAr: "مصفوفة نصوص فيها 100 صف و5000 عمود. ماذا يعني الرقمان؟",
        questionEn:
          "A document matrix has 100 rows and 5000 columns. What do the numbers mean?",
        optionsAr: [
          "100 كلمة و5000 نص",
          "100 خطأ و5000 صواب",
          "100 جملة و5000 حرف",
          "100 نص و5000 كلمة في المفردات",
        ],
        optionsEn: [
          "100 words and 5000 texts",
          "100 errors and 5000 correct",
          "100 sentences and 5000 characters",
          "100 texts and 5000 vocabulary words",
        ],
        answer: 3,
        explanationAr: "الصفوف نصوص والأعمدة كلمات المفردات.",
        explanationEn: "Rows are texts and columns are vocabulary words.",
      },
    ],
  },
];
