import type { CourseLesson } from "@/data/course-types";

export const nlpUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "nlp-tfidf-cosine-search",
    titleAr:
      "TF-IDF والبحث بالتشابه: الكلمات المميزة لا الشائعة (TF-IDF and Cosine Search)",
    titleEn: "TF-IDF and similarity search: distinctive words, not common ones",
    summaryAr:
      "عدّ الكلمات وحده يرفع الكلمات الشائعة في كل النصوص. TF-IDF يوازن: كلمة تتكرر في نصك لكنها نادرة في بقية النصوص هي المميزة فعلًا. تحسبه بيدك على نصوص صغيرة، ثم تبني بحثًا يقارن سؤالك بالنصوص بتشابه جيب التمام ويرتب النتائج.",
    summaryEn:
      "Word counting alone elevates words common in all texts. TF-IDF balances: a word repeated in your text but rare in other texts is truly distinctive. You compute it by hand on small texts, then build search comparing your query to texts with cosine similarity and ranking results.",
    duration: "65 دقيقة",
    source: "https://scikit-learn.org/stable/modules/feature_extraction.html",
    prerequisitesAr: [
      "الوحدة الأولى: تنظيف وتقطيع وعدّ ومفردات وحقيبة كلمات.",
      "تعرف المتجهات وCounter والقواميس.",
    ],
    prerequisitesEn: [
      "Unit one: cleaning, tokenization, counting, vocabulary, and bag of words.",
      "You know vectors, Counter, and dictionaries.",
    ],
    objectivesAr: [
      "شرح TF وIDF بكلمات بسيطة وسبب ضربتهما.",
      "حساب TF-IDF يدويًا على مجموعة نصوص صغيرة.",
      "شرح تشابه جيب التمام كقياس زاوية بين متجهين.",
      "بناء بحث كلمات مفتاحية يرتب النصوص بتشابهها مع السؤال.",
      "معرفة حدود TF-IDF: لا مرادفات ولا معنى عميق.",
    ],
    objectivesEn: [
      "Explain TF and IDF in simple words and why they multiply.",
      "Compute TF-IDF by hand on a small text collection.",
      "Explain cosine similarity as measuring the angle between vectors.",
      "Build keyword search ranking texts by similarity to the query.",
      "Know TF-IDF limits: no synonyms and no deep meaning.",
    ],
    explanationAr: [
      "تخيل بحثك في مقالات عن «القهوة العربية». كلمة «في» تظهر في كل مقال فلا تميز شيئًا، وكلمة «قهوة» تظهر في مقالات قليلة فهي المفتاح. تكرار الكلمة في النص الواحد يسمى TF اختصار Term Frequency، وندرتها عبر المجموعة كلها تسمى IDF اختصار Inverse Document Frequency أي عكس انتشارها في النصوص.",
      "حاصل ضرب TF في IDF يعطي وزنًا عاليًا لكلمة تتكرر في هذا النص ونادرة في غيره، ووزنًا قريبًا من الصفر لكلمة في كل النصوص. بهذا تصبح متجهات النصوص أذكى من العدّ الخام: الموضوع يبرز والضجيج الشائع يخفت، دون أي فهم حقيقي للمعنى بعد.",
      "تشابه جيب التمام (Cosine Similarity) يقارن متجهين بزاويتهما: إن اتجها لنفس الاتجاه فالتشابه واحد، وإن تعامدا فصفر. عمليًا نضرب المواضع المتقابلة ونجمع، ونقسم على طولي المتجهين حتى لا يكافأ النص الطويل لمجرد طوله. البحث الكلاسيكي كله تقريبًا: حوّل السؤال متجهًا، وقارنه بكل نص، ورتّب تنازليًا.",
      "حدود الأسلوب واضحة: «سيارة» و«عربة» مرادفان لا يعرفهما، و«لا أحب» قريبة من «أحب». مكتبة scikit-learn تنفذه بأداة TfidfVectorizer بسرعة على آلاف النصوص، وستستخدمها لاحقًا، لكن فهمك اليدوي الآن يجعلك تعرف ما تفعله الأداة ومتى تخدعك.",
    ],
    explanationEn: [
      "Imagine searching articles about 'Arabic coffee'. The word 'في' (in) appears in every article and distinguishes nothing, while 'قهوة' (coffee) appears in few articles and is the key. A word's frequency in one text is TF (Term Frequency), and its rarity across the whole collection is IDF (Inverse Document Frequency)—the inverse of its spread across texts.",
      "Multiplying TF by IDF gives high weight to a word repeated in this text and rare elsewhere, and near-zero weight to a word in all texts. Text vectors become smarter than raw counts: topic stands out and common noise fades, still without any real meaning understanding.",
      "Cosine similarity compares two vectors by their angle: same direction means similarity one, perpendicular means zero. Practically we multiply corresponding positions and sum, dividing by both vectors' lengths so a long text is not rewarded merely for length. Almost all classic search is: turn the query into a vector, compare with every text, rank descending.",
      "The method's limits are clear: 'سيارة' and 'عربة' (car synonyms) are unknown to it, and 'لا أحب' is close to 'أحب'. scikit-learn implements it with TfidfVectorizer fast on thousands of texts, and you will use it later, but your manual understanding now lets you know what the tool does and when it deceives you.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أي كلمة تميز النص؟",
          en: "Start here: which word distinguishes the text?",
        },
        paragraphs: {
          ar: [
            "ثلاثة نصوص قصيرة، ونحسب لكل كلمة في النص الأول وزن TF-IDF بيدنا عبر الشيفرة: تكرارها في نصها مضروبًا في ندرتها عبر النصوص. لاحظ كيف تهبط كلمة «في» الشائعة وتصعد «قهوة» المميزة.",
            "اللوغاريتم log في حساب IDF يخفف أثر الفروق الضخمة بلطف؛ لا تخف منه، فكرته فقط: كلما انتشرت الكلمة في نصوص أكثر صغُر وزنها.",
          ],
          en: [
            "Three short texts, and we compute each word in the first text its TF-IDF weight by hand through code: its frequency in its text times its rarity across texts. Notice how common 'في' drops and distinctive 'قهوة' rises.",
            "The logarithm log in IDF calculation gently softens huge differences; do not fear it, its idea is only: the more texts a word spreads across, the smaller its weight.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\nfrom collections import Counter\ndocs = ["القهوة العربية في المجلس", "الشاي في المجلس", "القهوة في المقهى"]\ndoc_words = [doc.split() for doc in docs]\ndef idf(word):\n    containing = sum(1 for words in doc_words if word in words)\n    return math.log(len(docs) / containing)\ncounts = Counter(doc_words[0])\nfor word, count in counts.items():\n    tf = count / len(doc_words[0])\n    print(word, "TF-IDF =", round(tf * idf(word), 3))',
          explanation: {
            ar: "(1) استيراد math للوغاريتم. (2) استيراد Counter. (3) ثلاثة نصوص قصيرة. (4) تقطيع كل نص كلمات. (5) تعريف دالة IDF. (6) عدّ النصوص المحتوية على الكلمة. (7) لوغاريتم قسمة عدد النصوص على المحتوية. (8) عدّ كلمات النص الأول. (9) حلقة على كلماته وأعدادها. (10) TF هو العدد مقسومًا على طول النص. (11) طباعة الوزن مقربًا لثلاث خانات. جرّب إضافة نص رابع فيه قهوة ولاحظ هبوط وزنها.",
            en: "(1) Import math for logarithm. (2) Import Counter. (3) Three short texts. (4) Split each text into words. (5) Define the IDF function. (6) Count texts containing the word. (7) Logarithm of total texts divided by containing ones. (8) Count first text's words. (9) Loop over its words and counts. (10) TF is count divided by text length. (11) Print weight rounded to three decimals. Try adding a fourth text with coffee and watch its weight drop.",
          },
          expectedOutput:
            "القهوة TF-IDF = 0.101\nالعربية TF-IDF = 0.275\nفي TF-IDF = 0.0\nالمجلس TF-IDF = 0.101",
        },
        table: {
          title: {
            ar: "TF وIDF بلا معادلات مخيفة",
            en: "TF and IDF without scary equations",
          },
          headers: {
            ar: ["الجزء", "سؤاله البسيط", "يكبر متى؟"],
            en: ["Part", "Its simple question", "Grows when?"],
          },
          rows: [
            {
              cellsAr: [
                "TF",
                "كم تتكرر الكلمة في هذا النص؟",
                "تتكرر كثيرًا هنا",
              ],
              cellsEn: [
                "TF",
                "How often does the word repeat in this text?",
                "It repeats a lot here",
              ],
            },
            {
              cellsAr: [
                "IDF",
                "كم هي نادرة في بقية النصوص؟",
                "تظهر في نصوص قليلة",
              ],
              cellsEn: [
                "IDF",
                "How rare is it in other texts?",
                "It appears in few texts",
              ],
            },
            {
              cellsAr: [
                "TF-IDF",
                "هل الكلمة مهمة لهذا النص تحديدًا؟",
                "تتكرر هنا ونادرة هناك",
              ],
              cellsEn: [
                "TF-IDF",
                "Is the word important for this specific text?",
                "Repeats here, rare there",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تشابه جيب التمام بين نصين",
          en: "Cosine similarity between two texts",
        },
        paragraphs: {
          ar: [
            "نحوّل نصين إلى متجهي عدّ على مفردات مشتركة، ونحسب تشابههما: واحد يعني نفس الاتجاه تمامًا، وصفر يعني لا كلمات مشتركة. جرّب تغيير كلمة ولاحظ تحرك الرقم.",
            "القسم على طولي المتجهين يجعل المقارنة عادلة بين نص قصير وطويل، لأننا نقارن الاتجاه أي توزيع الكلمات لا الحجم.",
          ],
          en: [
            "We convert two texts to count vectors over shared vocabulary and compute their similarity: one means exactly same direction, zero means no shared words. Try changing a word and watch the number move.",
            "Dividing by both vectors' lengths makes comparison fair between short and long texts, because we compare direction—word distribution—not size.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\nfrom collections import Counter\nvocab = ["قهوة", "شاي", "مجلس", "مقهى"]\ndef vector(text):\n    counts = Counter(text.split())\n    return [counts.get(w, 0) for w in vocab]\na = vector("قهوة مجلس قهوة")\nb = vector("قهوة مقهى")\ndot = sum(x * y for x, y in zip(a, b))\nlength = math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b))\nprint(a, b)\nprint("التشابه:", round(dot / length, 3))',
          explanation: {
            ar: "(1) استيراد math للجذر. (2) استيراد Counter. (3) مفردات مشتركة. (4) تعريف دالة التحويل لمتجه. (5) عدّ كلمات النص. (6) بناء المتجه بترتيب المفردات. (7) متجه النص الأول. (8) متجه الثاني. (9) الضرب النقطي: ضرب المتقابلات وجمعها. (10) طولا المتجهين مضروبين. (11) طباعة المتجهين. (12) طباعة التشابه مقربًا. جرّب جعل النصين متطابقين ولاحظ وصول التشابه لواحد.",
            en: "(1) Import math for square root. (2) Import Counter. (3) Shared vocabulary. (4) Define the vector conversion function. (5) Count the text's words. (6) Build the vector in vocabulary order. (7) First text's vector. (8) Second's vector. (9) Dot product: multiply counterparts and sum. (10) Both lengths multiplied. (11) Print both vectors. (12) Print rounded similarity. Try making texts identical and watch similarity reach one.",
          },
          expectedOutput: "[2, 0, 1, 0] [1, 0, 0, 1]\nالتشابه: 0.632",
        },
      },
      {
        title: {
          ar: "بحث صغير يرتب النتائج",
          en: "Small search ranking results",
        },
        paragraphs: {
          ar: [
            "نجمع كل شيء: سؤال بحث ونصوص مرشحة، نحسب تشابه السؤال مع كل نص بعدّ الكلمات المشتركة مقسومًا على طول النص، ونرتب تنازليًا. هذا قلب محركات البحث الكلاسيكية مصغرًا في أسطر.",
            "في الإنتاج تُستخدم متجهات TF-IDF وفهارس مقلوبة للسرعة، لكن منطق الترتيب الذي تراه هنا هو نفسه.",
          ],
          en: [
            "We combine everything: a search query and candidate texts, compute the query's similarity with each text by shared word counts divided by text length, and rank descending. This is the heart of classic search engines miniaturized in lines.",
            "In production, TF-IDF vectors and inverted indexes are used for speed, but the ranking logic you see here is the same.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'docs = ["القهوة العربية الأصيلة في المجلس", "شاي أخضر في المقهى", "قهوة عربية مع التمر"]\nquery_words = set("قهوة عربية".split())\nscores = []\nfor doc in docs:\n    words = doc.split()\n    shared = sum(1 for w in words if w in query_words)\n    scores.append((round(shared / len(words), 3), doc))\nfor score, doc in sorted(scores, reverse=True):\n    print(score, doc)',
          explanation: {
            ar: "(1) ثلاثة نصوص مرشحة. (2) كلمات السؤال مجموعة للبحث السريع. (3) قائمة درجات فارغة. (4) حلقة على النصوص. (5) تقطيع النص. (6) عدّ كلماته الموجودة في السؤال. (7) الدرجة هي المشترك مقسومًا على طول النص، تحفظ مع النص زوجًا. (8) حلقة على الدرجات مرتبة تنازليًا. (9) طباعة الدرجة والنص. جرّب سؤالًا عن الشاي ولاحظ تغير الترتيب.",
            en: "(1) Three candidate texts. (2) Query words as a set for fast lookup. (3) Empty scores list. (4) Loop over texts. (5) Split the text. (6) Count its words present in the query. (7) Score is shared divided by text length, stored paired with the text. (8) Loop over scores sorted descending. (9) Print score and text. Try a query about tea and watch ranking change.",
          },
          expectedOutput:
            "0.5 قهوة عربية مع التمر\n0.0 شاي أخضر في المقهى\n0.0 القهوة العربية الأصيلة في المجلس",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البحث بالكلمات لا بالمعنى",
            en: "Note: searching by words, not meaning",
          },
          body: {
            ar: "بحث TF-IDF يطابق الحروف لا المعاني؛ سؤال «سيارة» لن يجد نص «عربة». البحث بالمعنى يأتي مع التضمينات في درس لاحق.",
            en: "TF-IDF search matches letters, not meanings; a 'سيارة' query will not find a 'عربة' text. Meaning search comes with embeddings in a later lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: TF-IDF على نص واحد",
          en: "Mistake: TF-IDF on a single text",
        },
        body: {
          ar: "IDF يحتاج مجموعة نصوص ليقيس الندرة؛ نص وحيد يجعل كل الكلمات متساوية الانتشار.",
          en: "IDF needs a text collection to measure rarity; a single text makes all words equally spread.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مكافأة النص الطويل",
          en: "Mistake: rewarding the long text",
        },
        body: {
          ar: "عدّ خام بلا تطبيع طول يجعل النصوص الطويلة تتصدر دائمًا. قسّم على الطول أو استخدم جيب التمام.",
          en: "Raw counts without length normalization make long texts always top. Divide by length or use cosine.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع فهم المرادفات",
          en: "Mistake: expecting synonym understanding",
        },
        body: {
          ar: "TF-IDF يرى حروفًا لا معاني؛ المرادفات والأخطاء الإملائية تفوته. وسّع السؤال أو انتقل للتضمينات.",
          en: "TF-IDF sees letters, not meanings; synonyms and spelling errors escape it. Expand the query or move to embeddings.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كلمات مميزة لمقال",
          en: "Exercise: distinctive words of an article",
        },
        prompt: {
          ar: "بثلاثة نصوص قصيرة من عندك، احسب TF-IDF لكلمات النص الأول واطبعها مرتبة تنازليًا.",
          en: "With three short texts of your own, compute TF-IDF for the first text's words and print ranked descending.",
        },
        requirements: {
          ar: ["استخدم دالة idf كما في الدرس.", "رتّب النتائج قبل الطباعة."],
          en: [
            "Use the idf function as in the lesson.",
            "Sort results before printing.",
          ],
        },
        hint: {
          ar: "اجمع الأوزان أزواجًا ثم sorted بعكس الترتيب.",
          en: "Collect weights as pairs, then sorted reversed.",
        },
        solution: {
          language: "python",
          code: 'import math\nfrom collections import Counter\ndocs = ["كرة القدم لعبة جماعية", "السباحة رياضة فردية", "كرة السلة لعبة جماعية سريعة"]\ndoc_words = [d.split() for d in docs]\ndef idf(word):\n    containing = sum(1 for words in doc_words if word in words)\n    return math.log(len(docs) / containing)\ncounts = Counter(doc_words[0])\nweights = [(round((c / len(doc_words[0])) * idf(w), 3), w) for w, c in counts.items()]\nfor weight, word in sorted(weights, reverse=True):\n    print(weight, word)',
          explanation: {
            ar: "نفس حساب الدرس مع ترتيب تنازلي يبرز كلمات النص الأول المميزة في الأعلى.",
            en: "The lesson's calculation with descending sort highlighting the first text's distinctive words on top.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بحث في عناوين",
          en: "Exercise: search in headlines",
        },
        prompt: {
          ar: "ابنِ بحثًا صغيرًا في خمسة عناوين بسؤال من كلمتين، واطبع العناوين مرتبة بدرجة التطابق.",
          en: "Build small search over five headlines with a two-word query, printing headlines ranked by match score.",
        },
        requirements: {
          ar: [
            "درجة لكل عنوان وترتيب تنازلي.",
            "عنوان واحد على الأقل بلا تطابق.",
          ],
          en: [
            "A score per headline and descending rank.",
            "At least one headline with no match.",
          ],
        },
        hint: {
          ar: "عدّل مثال بحث الدرس بعناوينك وسؤالك.",
          en: "Modify the lesson's search example with your headlines and query.",
        },
        solution: {
          language: "python",
          code: 'headlines = ["الذكاء الاصطناعي في التعليم", "أسعار الذهب ترتفع اليوم", "الذكاء الاصطناعي يغير الطب", "مباراة كرة قدم مثيرة", "التعليم عن بعد يتوسع"]\nquery = set("الذكاء الاصطناعي".split())\nscores = []\nfor headline in headlines:\n    words = headline.split()\n    shared = sum(1 for w in words if w in query)\n    scores.append((round(shared / len(words), 3), headline))\nfor score, headline in sorted(scores, reverse=True):\n    print(score, headline)',
          explanation: {
            ar: "العناوين المحتوية كلمتي السؤال تتصدر، والتي بلا تطابق تهبط بصفر.",
            en: "Headlines containing both query words top the list, and non-matching ones sink with zero.",
          },
        },
      },
    ],
    takeawaysAr: [
      "TF تكرار الكلمة في نصها، وIDF ندرتها في المجموعة.",
      "حاصل ضربهما يبرز الكلمات المميزة ويخفت الشائعة.",
      "تشابه جيب التمام يقارن اتجاه المتجهين بعدل الطول.",
      "البحث الكلاسيكي: متجه سؤال ومقارنة وترتيب تنازلي.",
      "لا مرادفات ولا معنى عميق في هذا الأسلوب.",
    ],
    takeawaysEn: [
      "TF is a word's frequency in its text, IDF its rarity in the collection.",
      "Their product highlights distinctive words and fades common ones.",
      "Cosine similarity fairly compares vector directions regardless of length.",
      "Classic search: query vector, comparison, descending rank.",
      "No synonyms and no deep meaning in this method.",
    ],
    glossary: [
      {
        term: "TF (Term Frequency)",
        definition: {
          ar: "تكرار المصطلح: عدد مرات ظهور الكلمة في النص الواحد.",
          en: "How many times a word appears in one text.",
        },
      },
      {
        term: "IDF (Inverse Document Frequency)",
        definition: {
          ar: "عكس انتشار الكلمة في نصوص المجموعة؛ الندرة وزنها أعلى.",
          en: "Inverse of a word's spread across collection texts; rarity weighs higher.",
        },
      },
      {
        term: "Cosine similarity",
        definition: {
          ar: "تشابه جيب التمام: قياس زاوية بين متجهين من صفر لواحد.",
          en: "Measuring the angle between two vectors, from zero to one.",
        },
      },
      {
        term: "Query",
        definition: {
          ar: "سؤال البحث: النص القصير الذي تبحث به.",
          en: "The short text you search with.",
        },
      },
      {
        term: "Ranking",
        definition: {
          ar: "الترتيب: فرز النتائج من الأقرب للأبعد عن السؤال.",
          en: "Sorting results from closest to farthest from the query.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: TF-IDF intuition\nimport math\ndocs = ["قهوة عربية", "شاي أخضر", "قهوة تركية"]\ncontaining = sum(1 for d in docs if "قهوة" in d.split())\nprint("IDF قهوة:", round(math.log(len(docs) / containing), 3))',
    quiz: [
      {
        questionAr:
          "كلمة «في» في كل نصوصك وكلمة «قهوة» في نصين من مئة. أيهما وزن IDF أعلى؟",
        questionEn:
          "'في' is in all your texts and 'قهوة' in two of a hundred. Which has higher IDF?",
        optionsAr: [
          "قهوة، لأن ندرتها تجعلها مميزة",
          "في، لأنها أكثر انتشارًا",
          "متساويتان دائمًا",
          "لا يمكن المعرفة",
        ],
        optionsEn: [
          "قهوة, because its rarity makes it distinctive",
          "في, because it is more spread",
          "Always equal",
          "Cannot know",
        ],
        answer: 0,
        explanationAr: "IDF يكافئ الندرة ويعاقب الانتشار الشامل.",
        explanationEn: "IDF rewards rarity and penalizes universal spread.",
      },
      {
        questionAr:
          "بحثت عن «سيارة» فلم تجد مقال «عربة جديدة» ببحث TF-IDF. لماذا؟",
        questionEn:
          "You searched 'سيارة' and missed a 'عربة جديدة' article with TF-IDF search. Why?",
        optionsAr: [
          "لأن المقال قصير",
          "لأنه يطابق الحروف لا المعاني والمرادفات",
          "لأن البحث معطل",
          "لأن العربية لا تُبحث",
        ],
        optionsEn: [
          "Because the article is short",
          "Because it matches letters, not meanings and synonyms",
          "Because search is broken",
          "Because Arabic is not searchable",
        ],
        answer: 1,
        explanationAr: "المرادفات تحتاج تمثيل معنى كالتضمينات لاحقًا.",
        explanationEn:
          "Synonyms need meaning representation like embeddings later.",
      },
      {
        questionAr: "نص طويل يتصدر نتائج بحثك دائمًا رغم ضعف صلته. الإصلاح؟",
        questionEn:
          "A long text always tops your search despite weak relevance. The fix?",
        optionsAr: [
          "حذف النص الطويل",
          "زيادة كلمات السؤال",
          "تطبيع الدرجة بطول النص أو تشابه جيب التمام",
          "حذف كلمات الوقف فقط",
        ],
        optionsEn: [
          "Delete the long text",
          "Add query words",
          "Normalize the score by text length or use cosine similarity",
          "Only remove stopwords",
        ],
        answer: 2,
        explanationAr: "المقارنة العادلة تقيس الاتجاه لا الحجم.",
        explanationEn: "Fair comparison measures direction, not size.",
      },
      {
        questionAr: "تشابه جيب تمام بين نصين يساوي صفرًا. معناه؟",
        questionEn: "Cosine similarity between two texts equals zero. Meaning?",
        optionsAr: [
          "النصان متطابقان",
          "النصان فارغان حتمًا",
          "حدث خطأ حسابي",
          "لا كلمات مشتركة بينهما في المفردات المستخدمة",
        ],
        optionsEn: [
          "Texts are identical",
          "Texts are certainly empty",
          "A calculation error occurred",
          "No shared words between them in the vocabulary used",
        ],
        answer: 3,
        explanationAr: "التعامد يعني غياب أي موضع مشترك موجب.",
        explanationEn: "Perpendicularity means no shared positive position.",
      },
    ],
  },
  {
    slug: "nlp-ngrams-language-models",
    titleAr:
      "أزواج الكلمات ونماذج اللغة: التنبؤ بالكلمة التالية (N-grams and Language Models)",
    titleEn: "Word pairs and language models: predicting the next word",
    summaryAr:
      "حقيبة الكلمات نسيت الترتيب؛ أزواج الكلمات المتتالية تعيده جزئيًا. تتعلم n-grams ونموذج لغة إحصائيًا بسيطًا يعدّ ما يأتي بعد كل كلمة ويتنبأ بالتالية، وتفهم الاحتمال والحيرة، وهي بذرة فكرة النماذج اللغوية الضخمة الحديثة.",
    summaryEn:
      "Bag of words forgot order; consecutive word pairs restore it partially. You learn n-grams and a simple statistical language model counting what follows each word and predicting the next, understanding probability and perplexity—the seed of today's huge language models.",
    duration: "60 دقيقة",
    source: "https://web.stanford.edu/~jurafsky/slp3/",
    prerequisitesAr: [
      "الدروس السابقة: تقطيع وعدّ وحقيبة كلمات وTF-IDF.",
      "تعرف القواميس وCounter والحلقات.",
    ],
    prerequisitesEn: [
      "Previous lessons: tokenization, counting, bag of words, and TF-IDF.",
      "You know dictionaries, Counter, and loops.",
    ],
    objectivesAr: [
      "شرح n-gram: أزواج وثلاثيات كلمات متتالية.",
      "بناء نموذج لغة بعدّ ما يلي كل كلمة.",
      "التنبؤ بالكلمة التالية بأعلى احتمال.",
      "شرح الاحتمال والحيرة بكلمات بسيطة.",
      "معرفة قصور العدّ: ندرة الأزواج وغياب الفهم.",
    ],
    objectivesEn: [
      "Explain n-grams: consecutive word pairs and triples.",
      "Build a language model counting what follows each word.",
      "Predict the next word by highest probability.",
      "Explain probability and perplexity in simple words.",
      "Know counting's limits: pair sparsity and no understanding.",
    ],
    explanationAr: [
      "الـn-gram سلسلة من n كلمات متتالية: كلمة واحدة unigram، وكلمتان bigram، وثلاث trigram. أزواج مثل «غير جيد» و«الذكاء الاصطناعي» تحمل معنى يضيع في الكلمات المنفردة، وإضافتها لمتجهاتك تعيد جزءًا من الترتيب والسياق المحلي بثمن مفردات أكبر.",
      "نموذج اللغة (Language Model) نظام يقدّر احتمال تسلسل كلمات أو يتنبأ بالكلمة التالية. أبسط صوره إحصائية: عدّ في نصوص كثيرة ما جاء بعد كلمة «أحب» فتجد «البرمجة» و«القهوة» و«السفر» بنسب، فيتنبأ بالأعلى نسبة. لوحة مفاتيح هاتفك واقتراحات الإكمال بدأت بهذه الفكرة.",
      "الاحتمال (Probability) رقم بين صفر وواحد يعبّر عن قوة التوقع، والحيرة (Perplexity) مقياس مفاجأة النموذج بالنص الحقيقي: كلما قلّت كان النموذج أقل مفاجأة وأفضل تنبؤًا. تقييم نموذج لغة يكون على نصوص لم يرها، لا على نصوص تدريبه التي حفظها.",
      "قصور العدّ أن الأزواج والثلاثيات تنفجر عددًا وتندر: معظم التسلسلات الطويلة لم تُر من قبل فيعطيها النموذج صفرًا، ويحتاج تنعيمًا (Smoothing) يمنح المجهول احتمالًا صغيرًا. النماذج العصبية والمحولات لاحقًا تعمم بدل الحفظ، لكن سؤالها نفسه: ما الكلمة التالية الأرجح؟",
    ],
    explanationEn: [
      "An n-gram is a sequence of n consecutive words: one word unigram, two bigram, three trigram. Pairs like 'not good' and 'artificial intelligence' carry meaning lost in single words, and adding them to your vectors restores part of order and local context at the cost of larger vocabulary.",
      "A language model estimates the probability of a word sequence or predicts the next word. Its simplest form is statistical: count in many texts what followed 'I love' and you find 'programming', 'coffee', and 'travel' in proportions, predicting the highest. Your phone keyboard and autocomplete suggestions began with this idea.",
      "Probability is a number between zero and one expressing prediction strength, and perplexity measures the model's surprise at real text: lower means less surprised and better predicting. A language model is evaluated on texts it never saw, not on training texts it memorized.",
      "Counting's limitation is that pairs and triples explode in number and grow sparse: most long sequences were never seen, so the model gives them zero, needing smoothing that grants the unknown a small probability. Neural models and transformers later generalize instead of memorizing, but their question is the same: what is the most likely next word?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أزواج كلمات جملة",
          en: "Start here: word pairs of a sentence",
        },
        paragraphs: {
          ar: [
            "نقطع جملة كلمات ثم نزلق عليها بنافذة كلمتين فنحصل على الأزواج المتتالية. لاحظ أن زوج «غير جيد» يظهر وحدة واحدة تحمل النفي، وهو ما فات حقيبة الكلمات.",
            "الانزلاق بسيط: كل كلمة مع التي بعدها، وعدد الأزواج أقل من الكلمات بواحد دائمًا.",
          ],
          en: [
            "We split a sentence into words then slide a two-word window over it to get consecutive pairs. Notice the pair 'غير جيد' (not good) appears as one unit carrying negation, which bag of words missed.",
            "Sliding is simple: each word with the next, and pair count is always one less than word count.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'text = "المنتج غير جيد والتوصيل بطيء"\nwords = text.split()\nbigrams = []\nfor i in range(len(words) - 1):\n    bigrams.append(words[i] + " " + words[i + 1])\nprint(words)\nprint(bigrams)',
          explanation: {
            ar: "(1) جملة فيها نفي. (2) تقطيعها كلمات. (3) قائمة أزواج فارغة. (4) حلقة بمواضع من صفر لقبل الأخيرة؛ range تولد الأرقام. (5) دمج الكلمة والتي بعدها بمسافة وإضافة الزوج. (6) طباعة الكلمات. (7) طباعة الأزواج. جرّب جملة أطول ولاحظ عدد الأزواج.",
            en: "(1) A sentence with negation. (2) Split into words. (3) Empty pairs list. (4) Loop over positions from zero to before last; range generates numbers. (5) Join the word and next with a space and add the pair. (6) Print words. (7) Print pairs. Try a longer sentence and notice pair count.",
          },
          expectedOutput:
            "['المنتج', 'غير', 'جيد', 'والتوصيل', 'بطيء']\n['المنتج غير', 'غير جيد', 'جيد والتوصيل', 'والتوصيل بطيء']",
        },
        table: {
          title: {
            ar: "أحجام n-gram وموازنتها",
            en: "N-gram sizes and their tradeoff",
          },
          headers: {
            ar: ["الحجم", "يلتقط", "ثمنه"],
            en: ["Size", "Captures", "Its cost"],
          },
          rows: [
            {
              cellsAr: ["كلمة واحدة", "الموضوع العام", "يضيع النفي والترتيب"],
              cellsEn: ["Unigram", "General topic", "Negation and order lost"],
            },
            {
              cellsAr: ["كلمتان", "عبارات ونفي محلي", "مفردات أكبر وندرة أكثر"],
              cellsEn: [
                "Bigram",
                "Phrases and local negation",
                "Larger vocabulary, more sparsity",
              ],
            },
            {
              cellsAr: [
                "ثلاث كلمات",
                "سياق أطول وعبارات ثابتة",
                "ندرة شديدة وحفظ أكثر",
              ],
              cellsEn: [
                "Trigram",
                "Longer context, fixed phrases",
                "Severe sparsity, more memorization",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نموذج لغة يعدّ ما يلي كل كلمة",
          en: "A language model counting what follows each word",
        },
        paragraphs: {
          ar: [
            "من جمل تدريب صغيرة نبني قاموسًا: كل كلمة وما جاء بعدها وأعداده. هذا هو نموذج اللغة الإحصائي في أنقى صوره، قبل أي شبكات عصبية.",
            "جودة النموذج من جودة نصوص تدريبه وكميتها؛ جملنا القليلة للتعليم، والنماذج الحقيقية تتدرب على مليارات الكلمات.",
          ],
          en: [
            "From small training sentences we build a dictionary: each word and what followed it with counts. This is the statistical language model in its purest form, before any neural networks.",
            "Model quality comes from training texts' quality and quantity; our few sentences are for teaching, and real models train on billions of words.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import Counter, defaultdict\nsentences = ["أحب البرمجة كثيرًا", "أحب القهوة صباحًا", "أحب البرمجة والتعلم", "أشرب القهوة صباحًا"]\nfollowers = defaultdict(Counter)\nfor sentence in sentences:\n    words = sentence.split()\n    for i in range(len(words) - 1):\n        followers[words[i]][words[i + 1]] += 1\nprint("بعد أحب:", dict(followers["أحب"]))\nprint("بعد القهوة:", dict(followers["القهوة"]))',
          explanation: {
            ar: "(1) استيراد Counter وdefaultdict التي تنشئ قاموسًا فرعيًا تلقائيًا. (2) جمل تدريب. (3) قاموس التابعين فارغ. (4) حلقة على الجمل. (5) تقطيع الجملة. (6) حلقة على مواضع الأزواج. (7) زيادة عدّ الكلمة التالية بعد الحالية. (8) طباعة ما يلي «أحب». (9) طباعة ما يلي «القهوة». جرّب إضافة جملة «أحب السفر» ولاحظ ظهور تابع جديد.",
            en: "(1) Import Counter and defaultdict, which auto-creates sub-dictionaries. (2) Training sentences. (3) Empty followers dictionary. (4) Loop over sentences. (5) Split the sentence. (6) Loop over pair positions. (7) Increment the next word's count after the current. (8) Print what follows 'أحب'. (9) Print what follows 'القهوة'. Try adding 'أحب السفر' and watch a new follower appear.",
          },
          expectedOutput:
            "بعد أحب: {'البرمجة': 2, 'القهوة': 1}\nبعد القهوة: {'صباحًا': 2}",
        },
      },
      {
        title: {
          ar: "التنبؤ بالكلمة التالية واحتمالها",
          en: "Predicting the next word and its probability",
        },
        paragraphs: {
          ar: [
            "من عدّ التابعين نحسب احتمال كل مرشحة: عددها مقسومًا على مجموع التابعين، ونختار الأعلى تنبؤًا. هكذا تقترح لوحة المفاتيح كلمتك التالية في صورتها الأولى.",
            "التنبؤ الأعلى احتمالًا ليس دائمًا الصواب؛ النموذج يراهن على الأرجح إحصائيًا في بياناته، وبيانات منحازة تنتج تنبؤات منحازة.",
          ],
          en: [
            "From follower counts we compute each candidate's probability: its count divided by total followers, choosing the highest as prediction. This is how a keyboard suggests your next word in its first form.",
            "The highest-probability prediction is not always right; the model bets on the statistically likeliest in its data, and biased data produces biased predictions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import Counter\nfollowers = Counter({"البرمجة": 2, "القهوة": 1, "السفر": 1})\ntotal = sum(followers.values())\nfor word, count in followers.most_common():\n    print(word, round(count / total, 2))\nprint("التنبؤ بعد أحب:", followers.most_common(1)[0][0])',
          explanation: {
            ar: "(1) استيراد Counter. (2) عدّ تابعي «أحب» من تدريب سابق. (3) مجموع التابعين. (4) حلقة مرتبة من الأعلى تكرارًا. (5) طباعة الكلمة واحتمالها: عددها على المجموع. (6) التنبؤ هو أول عنصر في الترتيب وأخذ كلمته. جرّب جعل القهوة ثلاث مرات ولاحظ انقلاب التنبؤ.",
            en: "(1) Import Counter. (2) Follower counts of 'أحب' from earlier training. (3) Total followers. (4) Loop ranked most frequent first. (5) Print word and probability: count over total. (6) Prediction is the first ranked item's word. Try making coffee three times and watch prediction flip.",
          },
          expectedOutput:
            "البرمجة 0.5\nالقهوة 0.25\nالسفر 0.25\nالتنبؤ بعد أحب: البرمجة",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نفس سؤال النماذج الضخمة",
            en: "Note: the same question as huge models",
          },
          body: {
            ar: "النموذج اللغوي الضخم يجيب سؤال «ما الكلمة التالية؟» نفسه، لكن بسياق طويل وفهم أنماط عميق بدل عدّ أزواج. فهمك هنا أساس فهمه هناك.",
            en: "A huge language model answers the same 'what is the next word?' question, but with long context and deep pattern understanding instead of pair counting. Your understanding here is the foundation for understanding it there.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثلاثيات كثيرة ببيانات قليلة",
          en: "Mistake: many trigrams with little data",
        },
        body: {
          ar: "كل ثلاثية نادرة تجعل النموذج يحفظ لا يعمم. ابدأ بأزواج وراقب الندرة قبل الصعود.",
          en: "Each rare trigram makes the model memorize, not generalize. Start with pairs and watch sparsity before climbing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتمال صفر للمجهول",
          en: "Mistake: zero probability for the unknown",
        },
        body: {
          ar: "تسلسل لم يُر في التدريب ليس مستحيلًا. التنعيم يمنحه احتمالًا صغيرًا بدل الصفر القاتل.",
          en: "A sequence unseen in training is not impossible. Smoothing grants it small probability instead of fatal zero.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم على نصوص التدريب",
          en: "Mistake: evaluating on training texts",
        },
        body: {
          ar: "النموذج حفظها فتبدو حيرته منخفضة كذبًا. قيّم دائمًا على نصوص جديدة لم يرها.",
          en: "The model memorized them, so perplexity looks falsely low. Always evaluate on new unseen texts.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: أزواج تعليقات", en: "Exercise: review pairs" },
        prompt: {
          ar: "استخرج أزواج كلمات تعليقين وعدّ تكرار الأزواج واطبع الأكثر تكرارًا.",
          en: "Extract word pairs from two reviews, count pair frequencies, and print the most frequent.",
        },
        requirements: {
          ar: ["انزلاق نافذة كلمتين لكل تعليق.", "Counter على الأزواج."],
          en: ["Slide a two-word window per review.", "Counter over pairs."],
        },
        hint: {
          ar: "اجمع الأزواج في قائمة واحدة قبل العدّ.",
          en: "Collect pairs in one list before counting.",
        },
        solution: {
          language: "python",
          code: 'from collections import Counter\nreviews = ["التوصيل سريع جدًا", "التوصيل سريع والجودة رائعة"]\npairs = []\nfor review in reviews:\n    words = review.split()\n    for i in range(len(words) - 1):\n        pairs.append(words[i] + " " + words[i + 1])\nprint(Counter(pairs).most_common(2))',
          explanation: {
            ar: "الأزواج المشتركة بين التعليقين تتكرر فتتصدر، مثل «التوصيل سريع».",
            en: "Pairs shared between reviews repeat and top the list, like 'التوصيل سريع'.",
          },
        },
      },
      {
        title: { ar: "تمرين: متنبئ صغير", en: "Exercise: small predictor" },
        prompt: {
          ar: "من أربع جمل تدريب، ابنِ تابعي كلمة تختارها واطبع تنبؤ الكلمة التالية واحتماله.",
          en: "From four training sentences, build followers of a word you choose and print the next-word prediction and its probability.",
        },
        requirements: {
          ar: ["قاموس تابعين بعدّاد.", "احتمال = عدد التنبؤ على المجموع."],
          en: [
            "Followers dictionary with counter.",
            "Probability = prediction count over total.",
          ],
        },
        hint: {
          ar: "عدّل مثال النموذج في الدرس بجملك وكلمتك.",
          en: "Modify the lesson's model example with your sentences and word.",
        },
        solution: {
          language: "python",
          code: 'from collections import Counter, defaultdict\nsentences = ["الجو جميل اليوم", "الجو حار ظهرًا", "الجو جميل مساءً", "المطر غزير اليوم"]\nfollowers = defaultdict(Counter)\nfor sentence in sentences:\n    words = sentence.split()\n    for i in range(len(words) - 1):\n        followers[words[i]][words[i + 1]] += 1\nbest, count = followers["الجو"].most_common(1)[0]\ntotal = sum(followers["الجو"].values())\nprint("التنبؤ:", best, "الاحتمال:", round(count / total, 2))',
          explanation: {
            ar: "تابعو «الجو» يُعدّون، والأعلى «جميل» يصبح التنبؤ باحتماله النسبي.",
            en: "Followers of 'الجو' are counted, and the top 'جميل' becomes the prediction with its relative probability.",
          },
        },
      },
    ],
    takeawaysAr: [
      "n-gram سلسلة كلمات متتالية تعيد الترتيب المحلي.",
      "نموذج اللغة يقدّر احتمال التسلسل ويتنبأ بالتالية.",
      "الاحتمال قوة التوقع، والحيرة مفاجأة النموذج بالنص.",
      "الندرة والصفر للمجهول قصورا العدّ الأساسيان.",
      "سؤال النماذج الضخمة نفسه: ما الكلمة التالية الأرجح؟",
    ],
    takeawaysEn: [
      "An n-gram is consecutive words restoring local order.",
      "A language model estimates sequence probability and predicts the next word.",
      "Probability is prediction strength; perplexity is model surprise at text.",
      "Sparsity and zero-for-unknown are counting's core limits.",
      "Huge models ask the same question: most likely next word?",
    ],
    glossary: [
      {
        term: "N-gram",
        definition: {
          ar: "سلسلة n كلمات متتالية: زوج أو ثلاثية.",
          en: "A sequence of n consecutive words: pair or triple.",
        },
      },
      {
        term: "Language model",
        definition: {
          ar: "نموذج اللغة: نظام يقدّر احتمال تسلسل الكلمات ويتنبأ بالتالية.",
          en: "A system estimating word-sequence probability and predicting the next word.",
        },
      },
      {
        term: "Probability",
        definition: {
          ar: "الاحتمال: رقم بين صفر وواحد لقوة التوقع.",
          en: "A number between zero and one for prediction strength.",
        },
      },
      {
        term: "Perplexity",
        definition: {
          ar: "الحيرة: مقياس مفاجأة النموذج بالنص الحقيقي، الأقل أفضل.",
          en: "A measure of model surprise at real text; lower is better.",
        },
      },
      {
        term: "Smoothing",
        definition: {
          ar: "التنعيم: منح التسلسلات المجهولة احتمالًا صغيرًا بدل الصفر.",
          en: "Granting unknown sequences small probability instead of zero.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: bigrams\nwords = "الذكاء الاصطناعي يغير العالم".split()\nprint([words[i] + " " + words[i + 1] for i in range(len(words) - 1)])',
    quiz: [
      {
        questionAr: "لماذا تضيف أزواج كلمات لمتجهاتك رغم كبر المفردات؟",
        questionEn:
          "Why add word pairs to your vectors despite larger vocabulary?",
        optionsAr: [
          "لالتقاط عبارات ونفي محلي يضيع في الكلمات المنفردة",
          "لتقليل عدد النصوص",
          "لإلغاء الحاجة للتنظيف",
          "لترجمة النص",
        ],
        optionsEn: [
          "To capture phrases and local negation lost in single words",
          "To reduce text count",
          "To remove cleaning need",
          "To translate text",
        ],
        answer: 0,
        explanationAr: "«غير جيد» زوجًا يحمل معنى لا تحمله كلماته منفردة.",
        explanationEn:
          "'Not good' as a pair carries meaning its single words do not.",
      },
      {
        questionAr:
          "نموذجك تنبأ بعد «أحب» بكلمة «البرمجة» لأنها الأعلى في تدريبه. هذا يعني؟",
        questionEn:
          "Your model predicted 'programming' after 'I love' because it was highest in training. This means?",
        optionsAr: [
          "أن كل البشر يحبون البرمجة",
          "الأرجح إحصائيًا في بياناته، لا الصواب المؤكد لكل شخص",
          "أن النموذج يفهم مشاعرك",
          "أن الاحتمال يساوي واحدًا",
        ],
        optionsEn: [
          "All humans love programming",
          "Statistically likeliest in its data, not certainly right for every person",
          "The model understands your feelings",
          "Probability equals one",
        ],
        answer: 1,
        explanationAr: "النموذج يراهن على أنماط بياناته لا على حقيقة عالمية.",
        explanationEn:
          "The model bets on its data patterns, not universal truth.",
      },
      {
        questionAr:
          "حيرة نموذج على نصوص تدريبه منخفضة جدًا وعلى نصوص جديدة عالية. التشخيص؟",
        questionEn:
          "A model's perplexity on training texts is very low and on new texts high. Diagnosis?",
        optionsAr: [
          "النموذج ممتاز تمامًا",
          "النصوص الجديدة خاطئة",
          "حفظ التدريب ولم يعمم؛ التقييم الصحيح على نصوص لم يرها",
          "الحيرة لا علاقة لها بالجودة",
        ],
        optionsEn: [
          "The model is perfectly excellent",
          "New texts are wrong",
          "It memorized training and did not generalize; correct evaluation is on unseen texts",
          "Perplexity is unrelated to quality",
        ],
        answer: 2,
        explanationAr: "الفجوة بين التدريب والجديد علامة حفظ زائد.",
        explanationEn:
          "The gap between training and new is a sign of over-memorization.",
      },
      {
        questionAr:
          "تسلسل كلمات صحيح لم يظهر في تدريب نموذج عدّ. ما مشكلته وحلها؟",
        questionEn:
          "A correct word sequence never appeared in a counting model's training. Problem and solution?",
        optionsAr: [
          "احتماله واحد؛ لا حل needed",
          "النموذج يترجمه؛ لا مشكلة",
          "يُحذف من اللغة؛ انتهى",
          "احتماله صفر رغم صحته؛ التنعيم يمنحه احتمالًا صغيرًا",
        ],
        optionsEn: [
          "Its probability is one; no solution needed",
          "The model translates it; no problem",
          "It is deleted from language; done",
          "Its probability is zero despite correctness; smoothing grants small probability",
        ],
        answer: 3,
        explanationAr: "المجهول ليس مستحيلًا، والتنعيم يحمي من الصفر.",
        explanationEn:
          "Unknown is not impossible, and smoothing protects from zero.",
      },
    ],
  },
  {
    slug: "nlp-text-classification-naive-bayes",
    titleAr:
      "تصنيف النص: إيجابي أم سلبي؟ ونموذج بايز الساذج (Text Classification and Naive Bayes)",
    titleEn:
      "Text classification: positive or negative? And the Naive Bayes model",
    summaryAr:
      "أول نموذج يتعلم من أمثلة موسومة ويصنف نصوصًا جديدة: تعليقات إيجابية وسلبية. تتعلم البيانات الموسومة وتقسيم التدريب والاختبار، وتبني مصنف بايز الساذج بيدك بعدّ كلمات كل فئة، وترى لماذا يسمى ساذجًا ولماذا ينجح رغم ذلك.",
    summaryEn:
      "The first model learning from labeled examples and classifying new texts: positive and negative reviews. You learn labeled data and train/test splitting, build a Naive Bayes classifier by hand counting each class's words, and see why it is called naive and why it succeeds anyway.",
    duration: "70 دقيقة",
    source: "https://scikit-learn.org/stable/modules/naive_bayes.html",
    prerequisitesAr: [
      "الدروس السابقة: متجهات وعدّ واحتمالات بسيطة.",
      "تعرف Counter والقواميس والدوال.",
    ],
    prerequisitesEn: [
      "Previous lessons: vectors, counting, and simple probabilities.",
      "You know Counter, dictionaries, and functions.",
    ],
    objectivesAr: [
      "شرح التصنيف والبيانات الموسومة والفئات.",
      "تقسيم البيانات تدريبًا واختبارًا ولماذا لا نختبر على التدريب.",
      "بناء مصنف بايز الساذج بعدّ كلمات كل فئة.",
      "تصنيف تعليق جديد وشرح قرار النموذج بالكلمات.",
      "معرفة بدائل كلاسيكية: انحدار لوجستي وSVM في scikit-learn.",
    ],
    objectivesEn: [
      "Explain classification, labeled data, and classes.",
      "Split data into training and test and why we never test on training.",
      "Build a Naive Bayes classifier counting each class's words.",
      "Classify a new review and explain the model's decision by words.",
      "Know classic alternatives: logistic regression and SVM in scikit-learn.",
    ],
    explanationAr: [
      "التصنيف (Classification) وضع كل نص في فئة (Class) من فئات معروفة: إيجابي أو سلبي، رياضة أو اقتصاد، عاجل أو عادي. التعلم هنا موجّه (Supervised Learning) لأننا نعطي النموذج أمثلة موسومة (Labeled Data) أي نصوصًا أخبرناه بفئتها الصحيحة، فيتعلم النمط ويطبقه على نصوص جديدة لم يرها.",
      "نقسم البيانات قسمين: تدريب (Training) يتعلم منه النموذج، واختبار (Test) نحتفظ به بعيدًا لنقيس أداءه بصدق على ما لم يره. الاختبار على بيانات التدريب كامتحان بأسئلة حفظتها بالإجابات: نتيجة جميلة كاذبة. نسبة شائعة ثمانون للتدريب وعشرون للاختبار مع خلط عشوائي بذرة ثابتة.",
      "بايز الساذج (Naive Bayes) يعدّ كلمات كل فئة في التدريب: «رائع» تظهر غالبًا في الإيجابي، و«سيئ» في السلبي. عند نص جديد يضرب احتمالات كلماته في كل فئة ويختار الأعلى. يسمى ساذجًا لأنه يفترض كلمات النص مستقلة لا تؤثر في بعضها، وهو افتراض غير صحيح لغويًا لكنه يعمل جيدًا عمليًا وسرعته وقابليته للتفسير ممتازتان كخط أساس.",
      "بدائل كلاسيكية أقوى غالبًا في scikit-learn: الانحدار اللوجستي (Logistic Regression) يتعلم وزنًا لكل كلمة، وآلة المتجهات الداعمة SVM ترسم حدًا فاصلًا بين الفئات. خط العمل الاحترافي واحد: متجهات TF-IDF ثم مصنف ثم تقييم على اختبار محجوب، وسنفصّل التقييم في درسه.",
    ],
    explanationEn: [
      "Classification places each text into a known class: positive or negative, sports or economy, urgent or normal. Learning here is supervised because we give the model labeled examples—texts we told it their correct class—so it learns the pattern and applies it to new unseen texts.",
      "We split data in two: training the model learns from, and test we keep away to honestly measure performance on what it never saw. Testing on training data is an exam with memorized answers: a beautiful false result. A common ratio is eighty training, twenty test, with shuffling by fixed seed.",
      "Naive Bayes counts each class's words in training: 'رائع' appears mostly in positive, 'سيئ' in negative. For new text it multiplies its words' probabilities in each class and chooses the highest. It is called naive because it assumes text words are independent, not affecting each other—a linguistically false assumption that works well practically, with excellent speed and interpretability as a baseline.",
      "Stronger classic alternatives in scikit-learn: logistic regression learns a weight per word, and SVM draws a separating boundary between classes. The professional pipeline is one: TF-IDF vectors, then a classifier, then evaluation on held-out test, detailed in its lesson.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: بيانات موسومة وتقسيم",
          en: "Start here: labeled data and splitting",
        },
        paragraphs: {
          ar: [
            "ثمانية تعليقات موسومة بإيجابي أو سلبي، نقسمها تدريبًا واختبارًا ونطبع القسمين. لاحظ أن الاختبار يبقى بعيدًا عن أي عدّ أو تعلم حتى لحظة القياس.",
            "في بيانات حقيقية نخلط عشوائيًا ببذرة ثابتة قبل التقسيم حتى لا تتجمع فئة واحدة في قسم، ونحافظ على نسبة الفئات في القسمين.",
          ],
          en: [
            "Eight reviews labeled positive or negative; we split them into training and test and print both. Notice test stays away from any counting or learning until measurement moment.",
            "In real data we shuffle randomly with a fixed seed before splitting so one class does not gather in one part, preserving class ratios in both parts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'data = [("رائع وسريع", "إيجابي"), ("ممتاز وجودة عالية", "إيجابي"), ("سيئ وبطيء", "سلبي"), ("رديء وتأخير كبير", "سلبي"), ("جميل وسريع", "إيجابي"), ("مزعج وبطيء", "سلبي"), ("رائع ومفيد", "إيجابي"), ("سيئ ومزعج", "سلبي")]\ntrain = data[:6]\ntest = data[6:]\nprint("تدريب:", len(train))\nprint("اختبار:", test)',
          explanation: {
            ar: "(1) قائمة أزواج: نص وفئته الصحيحة. (2) أول ستة للتدريب؛ data[:6] تعني من البداية لقبل الموضع ستة. (3) الباقي للاختبار؛ data[6:] من الموضع ستة للنهاية. (4) طباعة حجم التدريب. (5) طباعة الاختبار المحجوب. جرّب تغيير النسبة ولاحظ أثر صغر الاختبار على ثقة القياس.",
            en: "(1) List of pairs: text and its correct class. (2) First six for training; data[:6] means start to before position six. (3) Rest for test; data[6:] from position six to end. (4) Print training size. (5) Print held-out test. Try changing the ratio and notice small test's effect on measurement confidence.",
          },
          expectedOutput:
            "تدريب: 6\nاختبار: [('رائع ومفيد', 'إيجابي'), ('سيئ ومزعج', 'سلبي')]",
        },
        table: {
          title: { ar: "مصنفات كلاسيكية للنص", en: "Classic text classifiers" },
          headers: {
            ar: ["المصنف", "فكرته ببساطة", "يبرع في"],
            en: ["Classifier", "Its idea simply", "Excels at"],
          },
          rows: [
            {
              cellsAr: [
                "بايز الساذج",
                "عدّ كلمات كل فئة وضرب احتمالاتها",
                "بداية سريعة وبيانات قليلة وتفسير واضح",
              ],
              cellsEn: [
                "Naive Bayes",
                "Count each class's words, multiply probabilities",
                "Fast start, little data, clear interpretation",
              ],
            },
            {
              cellsAr: [
                "الانحدار اللوجستي",
                "وزن متعلم لكل كلمة",
                "دقة قوية واحتمالات معايرة",
              ],
              cellsEn: [
                "Logistic regression",
                "A learned weight per word",
                "Strong accuracy, calibrated probabilities",
              ],
            },
            {
              cellsAr: [
                "SVM",
                "حد فاصل بين الفئات في فضاء المتجهات",
                "نصوص عالية الأبعاد",
              ],
              cellsEn: [
                "SVM",
                "Separating boundary between classes in vector space",
                "High-dimensional text",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بناء بايز الساذج بعدّ الكلمات",
          en: "Building Naive Bayes by counting words",
        },
        paragraphs: {
          ar: [
            "نعدّ كلمات التعليقات الإيجابية وحدها والسلبية وحدها من بيانات التدريب، فنحصل على بصمة كل فئة: كلماتها المميزة وأعدادها.",
            "كلمة تظهر في الفئتين معًا لا تميز، وكلمة في فئة واحدة فقط دليل قوي. التنعيم بإضافة واحد لكل كلمة يحمي من صفر كلمة لم تظهر في فئة.",
          ],
          en: [
            "We count positive reviews' words alone and negative alone from training data, obtaining each class's fingerprint: its distinctive words and counts.",
            "A word appearing in both classes does not distinguish; a word in one class only is strong evidence. Smoothing by adding one to each word protects from zero for a word absent in a class.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import Counter\ntrain = [("رائع وسريع", "إيجابي"), ("ممتاز وجودة عالية", "إيجابي"), ("سيئ وبطيء", "سلبي"), ("رديء وتأخير كبير", "سلبي"), ("جميل وسريع", "إيجابي"), ("مزعج وبطيء", "سلبي")]\nclass_counts = {"إيجابي": Counter(), "سلبي": Counter()}\nfor text, label in train:\n    class_counts[label].update(text.split())\nprint("إيجابي:", dict(class_counts["إيجابي"]))\nprint("سلبي:", dict(class_counts["سلبي"]))',
          explanation: {
            ar: "(1) استيراد Counter. (2) بيانات تدريب موسومة. (3) عدّاد فارغ لكل فئة في قاموس. (4) حلقة على أزواج النص والفئة. (5) update تضيف كلمات النص لعدّاد فئته. (6) طباعة بصمة الإيجابي. (7) طباعة بصمة السلبي. لاحظ تكرار «سريع» إيجابيًا و«بطيء» سلبيًا.",
            en: "(1) Import Counter. (2) Labeled training data. (3) Empty counter per class in a dictionary. (4) Loop over text-class pairs. (5) update adds the text's words to its class counter. (6) Print positive fingerprint. (7) Print negative fingerprint. Notice 'سريع' repeating positively and 'بطيء' negatively.",
          },
          expectedOutput:
            "إيجابي: {'رائع': 1, 'وسريع': 2, 'ممتاز': 1, 'وجودة': 1, 'عالية': 1, 'جميل': 1}\nسلبي: {'سيئ': 1, 'وبطيء': 2, 'رديء': 1, 'وتأخير': 1, 'كبير': 1, 'مزعج': 1}",
        },
      },
      {
        title: {
          ar: "تصنيف تعليق جديد وشرح القرار",
          en: "Classifying a new review and explaining the decision",
        },
        paragraphs: {
          ar: [
            "تعليق جديد لم يره النموذج: نجمع درجات كلماته في كل فئة بعدّاد التدريب مع تنعيم، والفئة الأعلى تفوز. نطبع الدرجتين لترى القرار وسببه بالكلمات لا صندوقًا مغلقًا.",
            "جمع الدرجات هنا تبسيط تعليمي لفكرة ضرب الاحتمالات؛ الأدوات الاحترافية تستخدم لوغاريتمات لتفادي أرقام متناهية الصغر، والمنطق واحد.",
          ],
          en: [
            "A new review the model never saw: we sum its words' scores in each class from training counters with smoothing, and the higher class wins. We print both scores so you see the decision and its word-based reason, not a closed box.",
            "Summing scores here is a teaching simplification of multiplying probabilities; professional tools use logarithms to avoid vanishingly small numbers, and the logic is one.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import Counter\npositive = Counter({"رائع": 2, "سريع": 2, "ممتاز": 1, "جميل": 1})\nnegative = Counter({"سيئ": 2, "بطيء": 2, "رديء": 1, "مزعج": 1})\nnew_text = "رائع وسريع جدًا"\nwords = new_text.split()\npos_score = sum(positive.get(w, 0) + 1 for w in words)\nneg_score = sum(negative.get(w, 0) + 1 for w in words)\nprint("درجة إيجابي:", pos_score)\nprint("درجة سلبي:", neg_score)\nprint("التصنيف:", "إيجابي" if pos_score > neg_score else "سلبي")',
          explanation: {
            ar: "(1) استيراد Counter. (2) بصمة إيجابية من تدريب سابق. (3) بصمة سلبية. (4) تعليق جديد. (5) تقطيعه كلمات. (6) درجة إيجابية: مجموع عدّ كل كلمة زائد واحد تنعيم. (7) درجة سلبية بنفس الطريقة. (8) طباعة الدرجة الإيجابية. (9) طباعة السلبية. (10) اختيار الأعلى بعبارة شرطية مختصرة. جرّب تعليقًا فيه «بطيء» ولاحظ انقلاب القرار.",
            en: "(1) Import Counter. (2) Positive fingerprint from earlier training. (3) Negative fingerprint. (4) New review. (5) Split into words. (6) Positive score: sum of each word's count plus one smoothing. (7) Negative score likewise. (8) Print positive score. (9) Print negative. (10) Choose higher with a short conditional expression. Try a review with 'بطيء' and watch the decision flip.",
          },
          expectedOutput: "درجة إيجابي: 5\nدرجة سلبي: 3\nالتصنيف: إيجابي",
        },
        callout: {
          kind: "warning",
          title: { ar: "تحذير: توازن الفئات", en: "Warning: class balance" },
          body: {
            ar: "إن كانت تسعون بالمئة من بياناتك إيجابية، نموذج يتنبأ إيجابي دائمًا يبدو دقيقًا وهو عديم الفائدة. راقب توازن الفئات وقيّم كل فئة وحدها في درس التقييم.",
            en: "If ninety percent of your data is positive, a model always predicting positive looks accurate yet is useless. Watch class balance and evaluate each class alone in the evaluation lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاختبار على بيانات التدريب",
          en: "Mistake: testing on training data",
        },
        body: {
          ar: "نتيجة متفائلة كاذبة لأن النموذج حفظ الأمثلة. احجب الاختبار من أول لحظة ولا تلمسه إلا للقياس.",
          en: "A falsely optimistic result because the model memorized examples. Hold out test from the first moment and touch it only for measurement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسرب الاختبار إلى المفردات",
          en: "Mistake: test leakage into vocabulary",
        },
        body: {
          ar: "بناء المفردات أو TF-IDF على كل البيانات بما فيها الاختبار يسرّب معلوماته. ابنِ على التدريب فقط وطبّق على الاختبار.",
          en: "Building vocabulary or TF-IDF on all data including test leaks its information. Build on training only and apply to test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات موسومة قليلة أو منحازة",
          en: "Mistake: little or biased labeled data",
        },
        body: {
          ar: "النموذج يتعلم ما في أمثلتك فقط؛ أمثلة من مصدر واحد أو فئة غالبة تنتج قرارات منحازة. نوّع ووازن وراجع الوسم.",
          en: "The model learns only what is in your examples; single-source or dominant-class examples produce biased decisions. Diversify, balance, and review labels.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: مصنف موضوعات", en: "Exercise: topic classifier" },
        prompt: {
          ar: "ببيانات موسومة رياضة واقتصاد، عدّ كلمات كل فئة وصنّف عنوانًا جديدًا واطبع الدرجتين.",
          en: "With labeled sports and economy data, count each class's words, classify a new headline, and print both scores.",
        },
        requirements: {
          ar: ["أربع جمل تدريب على الأقل.", "تنعيم بإضافة واحد."],
          en: ["At least four training sentences.", "Smoothing by adding one."],
        },
        hint: {
          ar: "بدّل فئات مثال الدرس وبياناته.",
          en: "Swap the lesson example's classes and data.",
        },
        solution: {
          language: "python",
          code: 'from collections import Counter\ntrain = [("فوز الفريق في المباراة", "رياضة"), ("هدف رائع في المباراة", "رياضة"), ("أسعار الأسهم في السوق", "اقتصاد"), ("نمو السوق والأسعار", "اقتصاد")]\ncounts = {"رياضة": Counter(), "اقتصاد": Counter()}\nfor text, label in train:\n    counts[label].update(text.split())\nnew = "فوز جديد في السوق".split()\nfor label in counts:\n    print(label, sum(counts[label].get(w, 0) + 1 for w in new))',
          explanation: {
            ar: "بصمتا الفئتين تقارنان بكلمات العنوان الجديد، والأعلى درجة هي التصنيف.",
            en: "Both class fingerprints compare against the new headline's words; the higher score is the classification.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقسيم منضبط",
          en: "Exercise: disciplined splitting",
        },
        prompt: {
          ar: "عندك عشر جمل موسومة، قسّمها ثماني تدريب واثنتين اختبار واطبع حجم كل قسم وفئاته.",
          en: "Given ten labeled sentences, split eight training and two test, printing each part's size and classes.",
        },
        requirements: {
          ar: ["شرائح قائمة كما في الدرس.", "عدّ فئات كل قسم بـCounter."],
          en: [
            "List slices as in the lesson.",
            "Count each part's classes with Counter.",
          ],
        },
        hint: {
          ar: "استخرج الفئات بقائمة مختصرة من الأزواج.",
          en: "Extract classes with a comprehension over pairs.",
        },
        solution: {
          language: "python",
          code: 'from collections import Counter\ndata = [("رائع", "إيجابي"), ("ممتاز", "إيجابي"), ("سيئ", "سلبي"), ("رديء", "سلبي"), ("جميل", "إيجابي"), ("مزعج", "سلبي"), ("مفيد", "إيجابي"), ("بطيء", "سلبي"), ("سريع", "إيجابي"), ("تأخير", "سلبي")]\ntrain, test = data[:8], data[8:]\nprint(len(train), Counter(label for _, label in train))\nprint(len(test), Counter(label for _, label in test))',
          explanation: {
            ar: "التقسيم بالشرائح وعدّ الفئات يثبتان توازن القسمين قبل أي تعلم.",
            en: "Slice splitting and class counting verify both parts' balance before any learning.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التصنيف وضع نص في فئة معروفة بتعلم موجّه من أمثلة موسومة.",
      "التدريب للتعلم والاختبار المحجوب للقياس الصادق.",
      "بايز الساذج يعدّ كلمات كل فئة ويختار الأعلى احتمالًا.",
      "ساذج لافتراض استقلال الكلمات، وناجح لسرعته ووضوحه.",
      "TF-IDF ثم مصنف كلاسيكي خط أساس قوي قبل النماذج الكبيرة.",
    ],
    takeawaysEn: [
      "Classification places text in a known class by supervised learning from labeled examples.",
      "Training is for learning; held-out test is for honest measurement.",
      "Naive Bayes counts each class's words and chooses highest probability.",
      "Naive for assuming word independence, successful for speed and clarity.",
      "TF-IDF then a classic classifier is a strong baseline before big models.",
    ],
    glossary: [
      {
        term: "Classification",
        definition: {
          ar: "التصنيف: وضع النص في فئة من فئات معروفة.",
          en: "Placing text into one of known classes.",
        },
      },
      {
        term: "Labeled data",
        definition: {
          ar: "البيانات الموسومة: نصوص مع فئتها الصحيحة المعلومة.",
          en: "Texts with their known correct class.",
        },
      },
      {
        term: "Training / Test split",
        definition: {
          ar: "تقسيم التدريب والاختبار: قسم للتعلم وقسم محجوب للقياس.",
          en: "A part for learning and a held-out part for measurement.",
        },
      },
      {
        term: "Naive Bayes",
        definition: {
          ar: "بايز الساذج: مصنف يعدّ كلمات كل فئة ويفترض استقلالها.",
          en: "A classifier counting each class's words and assuming their independence.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط الأساس: نموذج بسيط تقارن به أي تحسين لاحق.",
          en: "A simple model against which later improvements compare.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: naive Bayes scores\nfrom collections import Counter\npositive = Counter({"رائع": 3, "سريع": 2})\nnegative = Counter({"سيئ": 3, "بطيء": 2})\nwords = "رائع وسريع".split()\nprint("positive:", sum(positive.get(w, 0) + 1 for w in words))\nprint("negative:", sum(negative.get(w, 0) + 1 for w in words))',
    quiz: [
      {
        questionAr:
          "نموذجك دقته 99% على بيانات تدريبه و62% على نصوص جديدة. التفسير؟",
        questionEn:
          "Your model is 99% accurate on training data and 62% on new texts. Explanation?",
        optionsAr: [
          "حفظ أمثلة التدريب ولم يعمم؛ القياس الصادق هو الجديد",
          "النصوص الجديدة خاطئة كلها",
          "الدقة العالية هي الحقيقية",
          "يحتاج بيانات تدريب أكثر من نفسها",
        ],
        optionsEn: [
          "It memorized training examples and did not generalize; the honest measure is new data",
          "New texts are all wrong",
          "The high accuracy is the real one",
          "It needs more of the same training data",
        ],
        answer: 0,
        explanationAr: "فجوة التدريب والاختبار علامة حفظ زائد كلاسيكية.",
        explanationEn:
          "The training-test gap is a classic over-memorization sign.",
      },
      {
        questionAr: "لماذا يسمى بايز ساذجًا؟",
        questionEn: "Why is Naive Bayes called naive?",
        optionsAr: [
          "لأنه بطيء جدًا",
          "لافتراضه كلمات النص مستقلة لا تؤثر في بعضها",
          "لأنه لا يستخدم بيانات",
          "لأنه يصنف فئة واحدة",
        ],
        optionsEn: [
          "Because it is very slow",
          "For assuming text words are independent, not affecting each other",
          "Because it uses no data",
          "Because it classifies one class",
        ],
        answer: 1,
        explanationAr: "الاستقلال افتراض مبسط غير صحيح لغويًا لكنه نافع عمليًا.",
        explanationEn:
          "Independence is a simplifying assumption, linguistically false but practically useful.",
      },
      {
        questionAr:
          "بنيت مفردات TF-IDF على كل بياناتك ثم قسمت تدريبًا واختبارًا. المشكلة؟",
        questionEn:
          "You built TF-IDF vocabulary on all data, then split training and test. The problem?",
        optionsAr: [
          "لا مشكلة إطلاقًا",
          "المفردات أصبحت أصغر",
          "تسرب معلومات الاختبار إلى التدريب فتلوث القياس",
          "التصنيف صار أسرع فقط",
        ],
        optionsEn: [
          "No problem at all",
          "Vocabulary became smaller",
          "Test information leaked into training, contaminating measurement",
          "Classification only became faster",
        ],
        answer: 2,
        explanationAr: "كل ما يتعلم من البيانات يجب أن يرى التدريب فقط.",
        explanationEn: "Everything learned from data must see training only.",
      },
      {
        questionAr:
          "90% من تعليقاتك إيجابية ونموذجك يتنبأ إيجابي دائمًا بدقة 90%. حكمك؟",
        questionEn:
          "90% of your reviews are positive and your model always predicts positive with 90% accuracy. Your judgment?",
        optionsAr: [
          "ممتاز وجاهز للإنتاج",
          "يحتاج كلمات أكثر فقط",
          "الدقة وحدها تكفي للحكم",
          "عديم الفائدة رغم الدقة؛ يوافق الأغلبية ولا يميز السلبي",
        ],
        optionsEn: [
          "Excellent and production-ready",
          "It only needs more words",
          "Accuracy alone suffices to judge",
          "Useless despite accuracy; it matches the majority and never distinguishes negative",
        ],
        answer: 3,
        explanationAr: "اختلال الفئات يجعل الدقة مضللة؛ قيّم كل فئة وحدها.",
        explanationEn:
          "Class imbalance makes accuracy misleading; evaluate each class alone.",
      },
    ],
  },
  {
    slug: "nlp-word-embeddings-meaning",
    titleAr: "تضمينات الكلمات: المعنى يصبح قربًا في الأرقام (Word Embeddings)",
    titleEn: "Word embeddings: meaning becomes closeness in numbers",
    summaryAr:
      "التمثيل الأحادي جعل «سعيد» و«مسرور» غريبتين. التضمينات تعطي كل كلمة متجهًا عشريًا كثيفًا يتعلم من سياقاتها، فتقترب المتشابهات معنى وتتباعد المختلفات. تحسب التشابه بيدك على متجهات صغيرة، وتفهم word2vec وفكرة أن الكلمة تُعرف بصحبتها.",
    summaryEn:
      "One-hot made 'happy' and 'glad' strangers. Embeddings give each word a dense decimal vector learned from its contexts, so meaning-similar words come close and different ones move apart. You compute similarity by hand on small vectors, and understand word2vec and the idea that a word is known by its company.",
    duration: "65 دقيقة",
    source: "https://jalammar.github.io/illustrated-word2vec/",
    prerequisitesAr: [
      "الدروس السابقة: متجهات وتمثيل أحادي وتشابه جيب التمام.",
      "تعرف القواميس والقوائم والحلقات.",
    ],
    prerequisitesEn: [
      "Previous lessons: vectors, one-hot, and cosine similarity.",
      "You know dictionaries, lists, and loops.",
    ],
    objectivesAr: [
      "شرح التضمين كمتجه عشري كثيف يمثل معنى الكلمة.",
      "حساب تشابه كلمات بمتجهات صغيرة وترتيب الأقرب.",
      "شرح فكرة السياق: الكلمة تُعرف بصحبتها.",
      "فهم word2vec وGloVe وFastText بلا معادلات ثقيلة.",
      "معرفة حدود التضمين الثابت: معنى واحد لكل كلمة.",
    ],
    objectivesEn: [
      "Explain an embedding as a dense decimal vector representing word meaning.",
      "Compute word similarity with small vectors and rank nearest.",
      "Explain the context idea: a word is known by its company.",
      "Understand word2vec, GloVe, and FastText without heavy equations.",
      "Know static embedding limits: one meaning per word.",
    ],
    explanationAr: [
      "التضمين (Embedding) متجه أعداد عشرية كثيف (Dense) يمثل كلمة: بدل أصفار وواحد، قيم مثل 0.21 و-0.54 في مئات الأبعاد. الأبعاد لا تحمل أسماء بشرية جاهزة، لكن ترتيبها يجعل الكلمات المتشابهة معنى متقاربة في الفضاء، فيصبح التشابه مسافة حسابية تقيسها بجيب التمام كما تعلمت.",
      "المبدأ اللغوي الشهير: الكلمة تُعرف بصحبتها. «قهوة» تصاحب «فنجان» و«صباح» و«سكر»، و«شاي» يصاحب كلمات قريبة، فيتعلم النموذج أن متجهيهما متقاربان. التعلم هنا من السياق (Context) أي الكلمات المحيطة في ملايين الجمل، لا من قاموس معانٍ كتبه بشر.",
      "خوارزمية word2vec تتعلم التضمينات بمهمة تنبؤ: خمّن الكلمة من جيرانها أو جيرانها منها، وتعدّل المتجهات كلما أخطأت حتى تستقر المتشابهات متقاربة. GloVe تتعلم من إحصاءات المصاحبة الكلية، وFastText تضيف أجزاء الكلمات فتفيد العربية الغنية صرفيًا والكلمات النادرة. مكتبة gensim تشغّلها، وتضمينات جاهزة عربية وإنجليزية متاحة للتحميل.",
      "قصور التضمين الثابت أن لكل كلمة متجهًا واحدًا مهما تغير معناها: «عين» البصر والماء والجاسوس متجه واحد مخلوط. المحولات لاحقًا تعطي الكلمة تمثيلًا يتبدل بسياق جملتها، وهو قفزتها الكبرى. والتضمينات ترث تحيزات بياناتها أيضًا، فانتبه عند استخدامها في قرارات تخص البشر.",
    ],
    explanationEn: [
      "An embedding is a dense decimal vector representing a word: instead of zeros and a one, values like 0.21 and -0.54 in hundreds of dimensions. Dimensions carry no ready human names, but their arrangement makes meaning-similar words close in space, so similarity becomes a computational distance you measure with cosine as learned.",
      "The famous linguistic principle: a word is known by its company. 'Coffee' accompanies 'cup', 'morning', and 'sugar', and 'tea' accompanies nearby words, so the model learns their vectors are close. Learning here is from context—surrounding words in millions of sentences—not from a meaning dictionary written by humans.",
      "The word2vec algorithm learns embeddings by a prediction task: guess the word from its neighbors or its neighbors from it, adjusting vectors whenever wrong until similar words settle close. GloVe learns from global co-occurrence statistics, and FastText adds word pieces, benefiting morphologically rich Arabic and rare words. The gensim library runs them, and ready Arabic and English embeddings are downloadable.",
      "Static embeddings' limitation is one vector per word however its meaning changes: 'عين' as eye, spring, and spy is one mixed vector. Transformers later give a word a representation changing with its sentence context—their great leap. Embeddings also inherit their data's biases, so be careful using them in decisions about people.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: كلمات نقاط في فضاء صغير",
          en: "Start here: words as points in a small space",
        },
        paragraphs: {
          ar: [
            "متجهات تعليمية من بعدين فقط لكلمات عربية، نحسب قرب «قهوة» من غيرها بجيب التمام ونرتب الأقرب. في الحقيقة الأبعاد مئات والقيم متعلمة، لكن فكرة القرب نفسها تراها هنا بعينك.",
            "تخيل البعدين محورين تقريبيين: مشروب مقابل مكان، وساخن مقابل بارد؛ النموذج الحقيقي لا يسمي محاوره لكنه يرتب النقاط بذكاء مشابه.",
          ],
          en: [
            "Teaching vectors of only two dimensions for Arabic words; we compute 'قهوة' (coffee) closeness to others with cosine and rank nearest. In reality dimensions are hundreds and values learned, but the closeness idea itself you see here with your eyes.",
            "Imagine the two dimensions as approximate axes: drink versus place, hot versus cold; a real model does not name its axes but arranges points with similar intelligence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\nvectors = {"قهوة": [0.9, 0.8], "شاي": [0.85, 0.75], "مقهى": [0.7, 0.2], "سيارة": [-0.8, -0.6]}\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    length = math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b))\n    return dot / length\ntarget = vectors["قهوة"]\nfor word, vector in vectors.items():\n    if word != "قهوة":\n        print(word, round(cosine(target, vector), 3))',
          explanation: {
            ar: "(1) استيراد math. (2) قاموس كلمات لمتجهات عشرية صغيرة. (3) تعريف دالة جيب التمام. (4) ضرب نقطي. (5) طولا المتجهين. (6) قسمة التشابه. (7) متجه الكلمة الهدف. (8) حلقة على بقية الكلمات. (9) استثناء الهدف نفسه. (10) طباعة الكلمة وتشابهها. لاحظ قرب الشاي وبعد السيارة، وجرّب إضافة «عصير» بمتجه قريب من الشاي.",
            en: "(1) Import math. (2) Dictionary of words to small decimal vectors. (3) Define cosine function. (4) Dot product. (5) Both lengths. (6) Divide for similarity. (7) Target word's vector. (8) Loop over other words. (9) Exclude the target itself. (10) Print word and similarity. Notice tea's closeness and car's distance; try adding 'عصير' with a vector near tea.",
          },
          expectedOutput: "شاي 1.0\nمقهى 0.901\nسيارة -0.997",
        },
        table: {
          title: {
            ar: "تمثيلات الكلمة عبر الدروس",
            en: "Word representations across lessons",
          },
          headers: {
            ar: ["التمثيل", "شكله", "يعرف التشابه؟"],
            en: ["Representation", "Its shape", "Knows similarity?"],
          },
          rows: [
            {
              cellsAr: ["أحادي One-Hot", "أصفار وواحد", "لا، كل كلمة جزيرة"],
              cellsEn: [
                "One-hot",
                "Zeros and a one",
                "No, each word an island",
              ],
            },
            {
              cellsAr: [
                "عدّ وTF-IDF",
                "أعداد ظهور",
                "تشابه نصوص لا معاني كلمات",
              ],
              cellsEn: [
                "Counts and TF-IDF",
                "Appearance counts",
                "Text similarity, not word meanings",
              ],
            },
            {
              cellsAr: [
                "تضمين ثابت",
                "عشرات كثيفة متعلمة",
                "نعم، قرب بالمعنى والسياق",
              ],
              cellsEn: [
                "Static embedding",
                "Dense learned decimals",
                "Yes, closeness by meaning and context",
              ],
            },
            {
              cellsAr: [
                "تمثيل محولات",
                "يتبدل بسياق الجملة",
                "نعم، وبمعنى الكلمة هنا تحديدًا",
              ],
              cellsEn: [
                "Transformer representation",
                "Changes with sentence context",
                "Yes, with the word's meaning here specifically",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "متوسط تضمينات جملة",
          en: "Averaging a sentence's embeddings",
        },
        paragraphs: {
          ar: [
            "لتمثيل جملة كاملة ببساطة نأخذ متوسط متجهات كلماتها، فيصبح عندنا متجه جملة نقارن به الجمل بالمعنى التقريبي. بحث دلالي بسيط يولد من هذه الفكرة: سؤال ونصوص بمتجهات معنى لا حروف.",
            "المتوسط يفقد الترتيب والنفي كالحقيبة، لكنه يكسب المرادفات: «سيارة» و«عربة» متقاربتان فتتقارب جملتاهما.",
          ],
          en: [
            "To represent a whole sentence simply, average its words' vectors, giving a sentence vector to compare sentences by approximate meaning. Simple semantic search is born from this idea: query and texts as meaning vectors, not letters.",
            "Averaging loses order and negation like the bag, but gains synonyms: 'سيارة' and 'عربة' are close, so their sentences come close.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'vectors = {"أحب": [0.8, 0.1], "القهوة": [0.9, 0.8], "الشاي": [0.85, 0.75], "السيارة": [-0.8, -0.6]}\ndef sentence_vector(text):\n    words = [w for w in text.split() if w in vectors]\n    return [round(sum(vectors[w][i] for w in words) / len(words), 3) for i in range(2)]\nprint("أحب القهوة:", sentence_vector("أحب القهوة"))\nprint("أحب الشاي:", sentence_vector("أحب الشاي"))\nprint("أحب السيارة:", sentence_vector("أحب السيارة"))',
          explanation: {
            ar: "(1) متجهات كلمات تعليمية. (2) تعريف دالة متجه الجملة. (3) كلمات الجملة الموجودة في القاموس فقط. (4) لكل بعد: متوسط قيم الكلمات فيه مقربًا. (5) طباعة متجه جملة القهوة. (6) جملة الشاي القريبة منه. (7) جملة السيارة البعيدة. قارن الأرقام ولاحظ قرب أول جملتين.",
            en: "(1) Teaching word vectors. (2) Define sentence vector function. (3) Sentence words present in dictionary only. (4) Per dimension: average of words' values, rounded. (5) Print coffee sentence vector. (6) Tea sentence close to it. (7) Car sentence far. Compare numbers and notice first two sentences' closeness.",
          },
          expectedOutput:
            "أحب القهوة: [0.85, 0.45]\nأحب الشاي: [0.825, 0.425]\nأحب السيارة: [0.0, -0.25]",
        },
      },
      {
        title: {
          ar: "حساب العلاقات: ملك وملكة",
          en: "Computing relations: king and queen",
        },
        paragraphs: {
          ar: [
            "شهرة التضمينات جاءت من حساب علاقات: متجه «ملك» ناقص «رجل» زائد «امرأة» يقترب من «ملكة». الاتجاهات في الفضاء تحمل علاقات كالجنس والعاصمة والزمن، لأن السياقات المتوازية ترتبها كذلك.",
            "نحاكيها بمتجهات تعليمية صغيرة ونحسب الناتج ونقارنه بمتجه ملكة. في النماذج الحقيقية النتيجة تقريبية لا معادلة دقيقة، وتفشل أحيانًا بانحياز بياناتها.",
          ],
          en: [
            "Embeddings' fame came from computing relations: vector 'king' minus 'man' plus 'woman' approaches 'queen'. Directions in space carry relations like gender, capital, and tense, because parallel contexts arrange them so.",
            "We simulate with small teaching vectors, compute the result, and compare with queen's vector. In real models the result is approximate, not exact equation, and sometimes fails with data bias.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'vectors = {"ملك": [0.9, 0.8], "رجل": [0.7, 0.1], "امرأة": [0.1, 0.7], "ملكة": [0.3, 1.4]}\nresult = [vectors["ملك"][i] - vectors["رجل"][i] + vectors["امرأة"][i] for i in range(2)]\nprint("ملك - رجل + امرأة =", [round(x, 2) for x in result])\nprint("ملكة =", vectors["ملكة"])',
          explanation: {
            ar: "(1) متجهات تعليمية لأربع كلمات. (2) لكل بعد: ملك ناقص رجل زائد امرأة. (3) طباعة الناتج مقربًا. (4) طباعة متجه ملكة للمقارنة. تطابق الأرقام هنا لأننا صممناها تعليميًا؛ في بيانات حقيقية يكون الناتج قريبًا لا مطابقًا.",
            en: "(1) Teaching vectors for four words. (2) Per dimension: king minus man plus woman. (3) Print rounded result. (4) Print queen's vector for comparison. Numbers match here because we designed them for teaching; in real data the result is close, not identical.",
          },
          expectedOutput: "ملك - رجل + امرأة = [0.3, 1.4]\nملكة = [0.3, 1.4]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التضمينات ترث تحيز البيانات",
            en: "Warning: embeddings inherit data bias",
          },
          body: {
            ar: "إن صاحبت «طبيب» كلمات ذكورية في بيانات التدريب، سيقترب متجهها منها. راجع التضمينات الجاهزة قبل استخدامها في قرارات تخص وظائف أو أشخاصًا.",
            en: "If 'doctor' accompanied masculine words in training data, its vector will approach them. Audit ready embeddings before using them in decisions about jobs or people.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير كل بعد كمعنى بشري",
          en: "Mistake: interpreting each dimension as human meaning",
        },
        body: {
          ar: "الأبعاد متعلمة ومخلوطة؛ القرب الكلي هو المعنى لا بعد منفرد تسميه بنفسك.",
          en: "Dimensions are learned and mixed; overall closeness is the meaning, not a single dimension you name yourself.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تضمين ثابت لكلمة متعددة المعاني",
          en: "Mistake: static embedding for a polysemous word",
        },
        body: {
          ar: "«عين» بمعانيها متجه واحد مخلوط يربك البحث والتصنيف. السياق في المحولات يعالج هذا.",
          en: "'عين' with its meanings is one mixed vector confusing search and classification. Context in transformers addresses this.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط جملة يلغي النفي",
          en: "Mistake: sentence averaging canceling negation",
        },
        body: {
          ar: "«لا أحب القهوة» و«أحب القهوة» متقاربتان بالمتوسط. لا تستخدمه وحده حيث النفي حاسم.",
          en: "'I do not love coffee' and 'I love coffee' are close by averaging. Do not use it alone where negation is decisive.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: أقرب كلمة", en: "Exercise: nearest word" },
        prompt: {
          ar: "بمتجهات تعليمية من عندك لخمس كلمات، احسب أقرب كلمة لكلمة هدف واطبعها وتشابهها.",
          en: "With your own teaching vectors for five words, compute the nearest word to a target and print it with similarity.",
        },
        requirements: {
          ar: ["دالة جيب تمام كما في الدرس.", "تتبع الأعلى تشابهًا بحلقة."],
          en: [
            "Cosine function as in the lesson.",
            "Track the highest similarity with a loop.",
          ],
        },
        hint: {
          ar: "ابدأ بمتجهات الدرس وأضف كلمة من عندك.",
          en: "Start with the lesson's vectors and add your own word.",
        },
        solution: {
          language: "python",
          code: 'import math\nvectors = {"مدرسة": [0.8, 0.6], "جامعة": [0.85, 0.65], "كتاب": [0.7, 0.5], "مطار": [-0.7, -0.5]}\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    length = math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b))\n    return dot / length\nbest_word, best_score = None, -2\nfor word, vector in vectors.items():\n    if word != "مدرسة":\n        score = cosine(vectors["مدرسة"], vector)\n        if score > best_score:\n            best_word, best_score = word, score\nprint(best_word, round(best_score, 3))',
          explanation: {
            ar: "الحلقة تقارن الهدف بكل كلمة وتحتفظ بالأعلى تشابهًا حتى النهاية.",
            en: "The loop compares the target with each word and keeps the highest similarity to the end.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بحث بالمعنى مصغر",
          en: "Exercise: mini meaning search",
        },
        prompt: {
          ar: "بمتوسط متجهات كلمات، رتّب ثلاث جمل بقربها من جملة سؤال واطبع الترتيب.",
          en: "With averaged word vectors, rank three sentences by closeness to a query sentence and print the ranking.",
        },
        requirements: {
          ar: ["دالة متجه جملة ودالة جيب تمام.", "ترتيب تنازلي بالتشابه."],
          en: [
            "Sentence vector function and cosine function.",
            "Descending rank by similarity.",
          ],
        },
        hint: {
          ar: "أعد استخدام دوال الدرس كما هي وبدّل الجمل.",
          en: "Reuse the lesson's functions as they are and swap sentences.",
        },
        solution: {
          language: "python",
          code: 'import math\nvectors = {"أحب": [0.8, 0.1], "القهوة": [0.9, 0.8], "الشاي": [0.85, 0.75], "السيارة": [-0.8, -0.6], "سريعة": [-0.7, -0.4]}\ndef sentence_vector(text):\n    words = [w for w in text.split() if w in vectors]\n    return [sum(vectors[w][i] for w in words) / len(words) for i in range(2)]\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    length = math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b))\n    return dot / length\nquery = sentence_vector("أحب القهوة")\nfor sentence in ["أحب الشاي", "السيارة سريعة", "أحب السيارة"]:\n    print(round(cosine(query, sentence_vector(sentence)), 3), sentence)',
          explanation: {
            ar: "جملة الشاي أقرب معنى لسؤال القهوة من جمل السيارة، رغم اختلاف الكلمات.",
            en: "The tea sentence is meaning-closer to the coffee query than car sentences, despite different words.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التضمين متجه عشري كثيف يمثل معنى الكلمة من سياقاتها.",
      "الكلمة تُعرف بصحبتها؛ المتشابهات سياقًا متقاربات متجهًا.",
      "word2vec وGloVe وFastText طرق تعلم التضمينات.",
      "متوسط متجهات الجملة بحث بالمعنى تقريبي يفقد النفي.",
      "متجه واحد لكل كلمة قصور يعالجه سياق المحولات.",
    ],
    takeawaysEn: [
      "An embedding is a dense decimal vector representing word meaning from contexts.",
      "A word is known by its company; context-similar words are vector-close.",
      "word2vec, GloVe, and FastText are embedding learning methods.",
      "Averaged sentence vectors give approximate meaning search losing negation.",
      "One vector per word is a limitation transformer context addresses.",
    ],
    glossary: [
      {
        term: "Embedding",
        definition: {
          ar: "التضمين: متجه عشري كثيف يمثل معنى كلمة أو نص.",
          en: "A dense decimal vector representing a word's or text's meaning.",
        },
      },
      {
        term: "Dense vector",
        definition: {
          ar: "المتجه الكثيف: قيمه العشرية معظمها غير صفرية.",
          en: "A vector whose decimal values are mostly non-zero.",
        },
      },
      {
        term: "Context",
        definition: {
          ar: "السياق: الكلمات المحيطة التي تكشف معنى الكلمة.",
          en: "Surrounding words revealing a word's meaning.",
        },
      },
      {
        term: "word2vec",
        definition: {
          ar: "خوارزمية تتعلم التضمينات بالتنبؤ بالكلمة وجيرانها.",
          en: "An algorithm learning embeddings by predicting word and neighbors.",
        },
      },
      {
        term: "Semantic search",
        definition: {
          ar: "البحث الدلالي: بحث بقرب المعنى لا تطابق الحروف.",
          en: "Search by meaning closeness, not letter matching.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: embedding closeness\nimport math\na = [0.9, 0.8]\nb = [0.85, 0.75]\ndot = sum(x * y for x, y in zip(a, b))\nlength = math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b))\nprint("cosine:", round(dot / length, 3))',
    quiz: [
      {
        questionAr:
          "بحثك عن «سيارة» وجد نص «عربة» بالتضمينات ولم يجده TF-IDF. لماذا؟",
        questionEn:
          "Your 'سيارة' search found a 'عربة' text with embeddings but not TF-IDF. Why?",
        optionsAr: [
          "لأن متجهي المرادفين متقاربان معنى رغم اختلاف الحروف",
          "لأن التضمينات تترجم النص",
          "لأن TF-IDF معطل",
          "لأن النصين متطابقان",
        ],
        optionsEn: [
          "Because the synonyms' vectors are meaning-close despite different letters",
          "Because embeddings translate text",
          "Because TF-IDF is broken",
          "Because texts are identical",
        ],
        answer: 0,
        explanationAr: "القرب في فضاء التضمين قرب معنى متعلم من السياق.",
        explanationEn:
          "Closeness in embedding space is meaning closeness learned from context.",
      },
      {
        questionAr:
          "كلمة «عين» في بحثك الطبي جاءت بنتائج عن ينابيع الماء. السبب؟",
        questionEn:
          "The word 'عين' in your medical search returned water-spring results. The cause?",
        optionsAr: [
          "البحث لا يعمل بالعربية",
          "تضمين ثابت واحد خلط معاني الكلمة كلها بلا سياق",
          "الينابيع طبية فعلًا",
          "المتجهات قصيرة",
        ],
        optionsEn: [
          "Search does not work in Arabic",
          "One static embedding mixed all the word's meanings without context",
          "Springs are actually medical",
          "Vectors are short",
        ],
        answer: 1,
        explanationAr: "المعنى المتعدد يحتاج تمثيلًا يتبدل بسياق الجملة.",
        explanationEn:
          "Multiple meanings need a representation changing with sentence context.",
      },
      {
        questionAr: "من أين تتعلم التضمينات قرب «قهوة» و«شاي»؟",
        questionEn: "Where do embeddings learn coffee and tea closeness from?",
        optionsAr: [
          "من قاموس معانٍ بشري",
          "من تشابه حروفهما",
          "من مصاحبتهما كلمات سياق متشابهة في نصوص كثيرة",
          "من طول الكلمتين",
        ],
        optionsEn: [
          "From a human meaning dictionary",
          "From their letter similarity",
          "From accompanying similar context words in many texts",
          "From the two words' lengths",
        ],
        answer: 2,
        explanationAr: "الصحبة المتشابهة تصنع القرب في الفضاء.",
        explanationEn: "Similar company makes closeness in space.",
      },
      {
        questionAr: "متوسط متجهات «لا أحب القهوة» قريب من «أحب القهوة». الدرس؟",
        questionEn:
          "Averaged vectors of 'I do not love coffee' are close to 'I love coffee'. The lesson?",
        optionsAr: [
          "النفي لا معنى له",
          "التضمينات عديمة الفائدة",
          "الجملتان متطابقتان معنى",
          "المتوسط يفقد النفي والترتيب فلا يكفي وحده حيث يهمان",
        ],
        optionsEn: [
          "Negation is meaningless",
          "Embeddings are useless",
          "Sentences are meaning-identical",
          "Averaging loses negation and order, so it alone does not suffice where they matter",
        ],
        answer: 3,
        explanationAr: "كل تمثيل له قصور؛ اعرفه قبل أن تثق به.",
        explanationEn:
          "Every representation has limits; know them before trusting it.",
      },
    ],
  },
];
