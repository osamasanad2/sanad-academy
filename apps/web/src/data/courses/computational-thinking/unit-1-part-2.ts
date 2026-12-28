import type { CourseLesson } from "@/data/course-types";

export const ctUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "pattern-recognition",
    titleAr:
      "التعرف على الأنماط: ما تكرر من قبل يختصر الطريق (Pattern Recognition)",
    titleEn: "Pattern Recognition: What Repeated Before Shortens the Road",
    summaryAr:
      "التعرف على الأنماط (Pattern Recognition) ملاحظة التشابه والتكرار داخل المشكلة وبينها وبين مشكلات سابقة، لتحويل حل واحد إلى قاعدة عامة. ستتعلم أنماط التسلسل والتكرار والتناظر، وتعميم الحل (Generalization)، والحذر من نمط وهمي يخدعك.",
    summaryEn:
      "Pattern recognition notices similarity and repetition within a problem and between it and past problems, turning one solution into a general rule. You will learn sequence, repetition, and symmetry patterns, generalization of solutions, and caution against illusory patterns that deceive.",
    duration: "80 دقيقة",
    source: "https://www.csunplugged.org/en/",
    prerequisitesAr: [
      "التفكيك إلى أجزاء بواجهات واضحة.",
      "صياغة المشكلة وقيودها.",
    ],
    prerequisitesEn: [
      "Decomposition into parts with clear interfaces.",
      "Problem framing and constraints.",
    ],
    objectivesAr: [
      "اكتشاف أنماط عددية وسلوكية في بيانات صغيرة.",
      "تعميم حل حالة واحدة إلى قاعدة لكل الحالات المشابهة.",
      "التمييز بين نمط حقيقي وصدفة عابرة.",
      "استخدام الأنماط لضغط البيانات وتوقع القيم التالية.",
      "توثيق النمط وحدود صلاحيته.",
    ],
    objectivesEn: [
      "Discover numeric and behavioral patterns in small data.",
      "Generalize a one-case solution into a rule for similar cases.",
      "Distinguish a real pattern from passing coincidence.",
      "Use patterns to compress data and predict next values.",
      "Document the pattern and its validity limits.",
    ],
    explanationAr: [
      "النمط (Pattern) تكرار أو تشابه منتظم: أعداد تزيد بمقدار ثابت، أو طلبات ذروة كل مساء جمعة، أو أخطاء تظهر بعد كل تحديث. ملاحظته تحوّل مئة حالة منفصلة إلى قاعدة واحدة قصيرة تتنبأ وتختصر.",
      "التعميم (Generalization) ثمرة النمط: حللت متوسط درجات فصل واحد، فاكتشفت أن الطريقة نفسها تعمل لأي قائمة أعداد، فكتبتها دالة عامة. كل دالة ومكتبة في البرمجة نمط معمّم من حالات متكررة.",
      "لكن ليست كل مصادفة نمطًا: ثلاث قيم متصاعدة قد تنكسر في الرابعة. اختبر النمط ببيانات جديدة، واسأل عن سببه: نمط بلا آلية مفسرة قد يكون وهمًا، خاصة في عينات صغيرة.",
      "وثّق حدود النمط: «ذروة الجمعة» في مدينة قد لا تصح في أخرى، و«زيادة ثابتة» قد تتوقف عند سقف. النمط الجيد يعلن أين يعمل وأين ينكسر، فلا يتحول اختصارًا إلى فخ.",
    ],
    explanationEn: [
      "A pattern is regular repetition or similarity: numbers rising by a fixed amount, peak orders every Friday evening, errors after each update. Noticing it turns a hundred separate cases into one short rule that predicts and compresses.",
      "Generalization is the pattern's fruit: you averaged one class's grades, noticed the same method works for any number list, and wrote a general function. Every function and library in programming is a generalized pattern from repeated cases.",
      "But not every coincidence is a pattern: three rising values may break at the fourth. Test the pattern on new data and ask its cause: a pattern without an explaining mechanism may be illusion, especially in small samples.",
      "Document the pattern's limits: Friday peak in one city may fail in another, and fixed increase may stop at a ceiling. A good pattern declares where it works and where it breaks, so the shortcut never becomes a trap.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أعداد تزيد بمقدار ثابت (Start here: an easy example first)",
          en: "Start here: an easy example first — numbers rising by a fixed amount",
        },
        paragraphs: {
          ar: [
            "قائمة أعداد: 3، 6، 9، 12. الفرق ثابت وهو 3، فالنمط واضح والقيمة التالية متوقعة: 15. المثال يطبع الفروق لترى النمط بنفسك لا لتخمنه.",
            "شرح سطرًا سطرًا: (1) قائمة الأعداد الأربعة المخزنة في numbers. (2) حلقة تبدأ من العنصر الثاني لأن الفرق يحتاج عنصرين متجاورين. (3) يطبع فرق كل عنصر عن سابقه؛ ثبات النتيجة هو النمط.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "A number list: 3, 6, 9, 12. The difference is constant 3, so the pattern is clear and the next value predictable: 15. The example prints differences so you see the pattern, not guess it.",
            "Line by line: (1) The four numbers stored in numbers. (2) A loop starting at the second item because a difference needs two neighbors. (3) Prints each item minus its predecessor; constant results are the pattern.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'numbers = [3, 6, 9, 12]\nfor i in range(1, len(numbers)):\n    print("difference:", numbers[i] - numbers[i - 1])',
          explanation: {
            ar: "فروق ثابتة تعني نمط زيادة منتظمة.",
            en: "Constant differences mean a regular increase pattern.",
          },
          expectedOutput: "difference: 3\ndifference: 3\ndifference: 3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "من حالة واحدة إلى دالة عامة: ضغط التكرار (From one case to a general function)",
          en: "From one case to a general function: compressing repetition",
        },
        paragraphs: {
          ar: [
            "سجل مبيعات أسبوعي يكرر الأصناف نفسها: خبز، حليب، خبز، بيض، خبز. النمط هنا تكرار أصناف، وتعميمه عدّاد يعمل لأي قائمة: أصناف أو أخطاء أو كلمات. هكذا تولد الأدوات العامة من ملاحظة تكرار محلي.",
            "لاحظ ضغط البيانات: سبعة عناصر صارت ثلاثة أعداد. الأنماط تختصر التخزين والفهم معًا، لكنها تخفي الترتيب الزمني؛ إن كان الترتيب مهمًا فالعدّ وحده تجريد خاطئ.",
          ],
          en: [
            "A weekly sales log repeats the same items: bread, milk, bread, eggs, bread. The pattern is item repetition, generalized into a counter working for any list: items, errors, or words. General tools are born from noticing local repetition.",
            "Notice data compression: seven items became three counts. Patterns shorten storage and understanding together, but hide time order; if order matters, counting alone is wrong abstraction.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'sales = ["bread", "milk", "bread", "eggs", "bread", "milk"]\ncounts = {}\nfor item in sales:\n    counts[item] = counts.get(item, 0) + 1\nfor item, count in counts.items():\n    print(item, count)',
          explanation: {
            ar: "عدّاد عام لأي قائمة متكررة العناصر.",
            en: "A general counter for any list with repeated items.",
          },
          expectedOutput: "bread 3\nmilk 2\neggs 1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نمط بلا سبب قد يكون وهمًا (Pattern without cause may be illusion)",
            en: "Warning: a pattern without a cause may be illusion",
          },
          body: {
            ar: "قبل بناء قرار على نمط، اختبره ببيانات جديدة وابحث عن آليته؛ العينات الصغيرة تصنع أنماطًا كاذبة بسهولة.",
            en: "Before deciding on a pattern, test it on new data and seek its mechanism; small samples easily manufacture false patterns.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: نمط حقيقي أم صدفة؟ (Decision guide)",
          en: "Decision guide: Real pattern or coincidence?",
        },
        paragraphs: {
          ar: ["أربعة فحوص قبل الوثوق بنمط وبناء قرار عليه."],
          en: ["Four checks before trusting a pattern and deciding on it."],
        },
        table: {
          title: {
            ar: "نمط حقيقي أم صدفة؟",
            en: "Real pattern or coincidence?",
          },
          headers: {
            ar: ["الفحص", "نمط حقيقي", "صدفة محتملة"],
            en: ["Check", "Real pattern", "Likely coincidence"],
          },
          rows: [
            {
              cellsAr: ["تكرار في بيانات جديدة", "يستمر", "ينكسر فورًا"],
              cellsEn: [
                "Repeats in new data",
                "Continues",
                "Breaks immediately",
              ],
            },
            {
              cellsAr: ["آلية مفسرة", "سبب واضح", "لا تفسير"],
              cellsEn: [
                "Explaining mechanism",
                "Clear cause",
                "No explanation",
              ],
            },
            {
              cellsAr: ["حجم العينة", "كبير ومتنوع", "ثلاث حالات فقط"],
              cellsEn: ["Sample size", "Large and varied", "Only three cases"],
            },
            {
              cellsAr: ["حدود معلنة", "يعرف أين ينكسر", "يُدّعى مطلقًا"],
              cellsEn: [
                "Declared limits",
                "Knows where it breaks",
                "Claimed absolute",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تعميم من حالة واحدة",
          en: "Common mistake: generalizing from one case",
        },
        body: {
          ar: "زبون واحد طلب ميزة لا يعني السوق كله؛ اجمع حالات قبل التعميم.",
          en: "One customer requesting a feature does not mean the whole market; gather cases before generalizing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تجاهل كسر النمط",
          en: "Common mistake: ignoring pattern breaks",
        },
        body: {
          ar: "قيمة تخالف النمط ليست إزعاجًا بل معلومة: قد تكشف حد النمط أو خطأ بيانات.",
          en: "A value breaking the pattern is information, not annoyance: it may reveal the pattern's limit or a data error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: نمط يخفي الترتيب",
          en: "Common mistake: pattern hiding order",
        },
        body: {
          ar: "عدّ الأخطاء بلا زمنها يخفي أنها بدأت بعد تحديث معين؛ احتفظ بالبعد المهم.",
          en: "Counting errors without their time hides that they began after a specific update; keep the important dimension.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: توقّع التالي وبرّر",
          en: "Exercise 1: predict next and justify",
        },
        prompt: {
          ar: "في التسلسل 2، 4، 8، 16 اكتب برنامجًا يطبع النمط والقيمة التالية مع تبرير.",
          en: "In the sequence 2, 4, 8, 16 write a program printing the pattern and next value with justification.",
        },
        requirements: {
          ar: ["نسبة ثابتة مكتشفة برمجيًا.", "قيمة تالية مبررة."],
          en: ["Constant ratio discovered in code.", "Justified next value."],
        },
        hint: {
          ar: "اقسم كل عنصر على سابقه.",
          en: "Divide each item by its predecessor.",
        },
        solution: {
          language: "python",
          code: 'seq = [2, 4, 8, 16]\nratio = seq[1] // seq[0]\nprint("pattern: multiply by", ratio)\nprint("next:", seq[-1] * ratio)',
          explanation: {
            ar: "نمط ضربي معلن وقيمة متوقعة.",
            en: "Declared multiplicative pattern and predicted value.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عدّاد أخطاء عام",
          en: "Exercise 2: general error counter",
        },
        prompt: {
          ar: "عمّم عدّاد المبيعات لعدّ أنواع أخطاء في سجل، واطبع الأكثر تكرارًا.",
          en: "Generalize the sales counter to count error types in a log and print the most frequent.",
        },
        requirements: {
          ar: ["دالة عدّ عامة.", "الأكثر تكرارًا مطبوع."],
          en: ["General counting function.", "Most frequent printed."],
        },
        hint: {
          ar: "الدالة نفسها تعمل للمبيعات والأخطاء.",
          en: "The same function works for sales and errors.",
        },
        solution: {
          language: "python",
          code: 'def count_items(items):\n    counts = {}\n    for item in items:\n        counts[item] = counts.get(item, 0) + 1\n    return counts\n\nerrors = ["timeout", "auth", "timeout", "timeout", "auth"]\ncounts = count_items(errors)\nprint(counts)\nprint("most frequent:", max(counts, key=counts.get))',
          explanation: {
            ar: "نمط التكرار صار أداة عامة قابلة لإعادة الاستخدام.",
            en: "The repetition pattern became a reusable general tool.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النمط تكرار منتظم يختصر حالات كثيرة في قاعدة.",
      "التعميم يحوّل حل حالة إلى أداة عامة.",
      "اختبر النمط ببيانات جديدة وابحث عن سببه.",
      "وثّق حدود النمط وأين ينكسر.",
      "كسر النمط معلومة لا إزعاج.",
    ],
    takeawaysEn: [
      "A pattern is regular repetition compressing many cases into a rule.",
      "Generalization turns a case solution into a general tool.",
      "Test patterns on new data and seek their cause.",
      "Document pattern limits and where they break.",
      "A pattern break is information, not annoyance.",
    ],
    glossary: [
      {
        term: "النمط (Pattern)",
        definition: {
          ar: "تكرار أو تشابه منتظم في البيانات أو السلوك.",
          en: "Regular repetition or similarity in data or behavior.",
        },
      },
      {
        term: "التعميم (Generalization)",
        definition: {
          ar: "تحويل حل حالة إلى قاعدة لكل الحالات المشابهة.",
          en: "Turning a case solution into a rule for similar cases.",
        },
      },
      {
        term: "العينة (Sample)",
        definition: {
          ar: "جزء من البيانات نستنتج منه بحذر.",
          en: "Part of the data we cautiously infer from.",
        },
      },
      {
        term: "الآلية (Mechanism)",
        definition: {
          ar: "السبب الذي ينتج النمط ويفسره.",
          en: "The cause producing and explaining the pattern.",
        },
      },
      {
        term: "الضغط (Compression)",
        definition: {
          ar: "تمثيل بيانات كثيرة بصورة أقصر بلا فقد مهم.",
          en: "Representing much data more shortly without important loss.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — الأنماط: قاعدة واحدة لحالات كثيرة\nseq = [5, 10, 15, 20]\nprint("difference:", seq[1] - seq[0])\nprint("next:", seq[-1] + 5)',
    quiz: [
      {
        questionAr:
          "مبيعات ترتفع كل جمعة في ثلاثة أسابيع متتالية بمدينة واحدة. التصرف الأرشد؟",
        questionEn:
          "Sales rise every Friday for three straight weeks in one city. Wisest action?",
        optionsAr: [
          "فتح فروع في كل المدن فورًا",
          "تجاهله كليًا",
          "رفع الأسعار مضاعفة",
          "اعتباره نمطًا محتملًا واختباره بأسابيع ومدن أخرى قبل قرار كبير",
        ],
        optionsEn: [
          "Open branches in all cities immediately",
          "Ignore it entirely",
          "Double the prices",
          "Treat it as a candidate pattern and test on more weeks and cities before a big decision",
        ],
        answer: 3,
        explanationAr: "عينة صغيرة ومحلية تحتاج اختبارًا وحدودًا.",
        explanationEn: "A small local sample needs testing and limits.",
      },
      {
        questionAr:
          "حللّت متوسط درجات فصل، ثم كتبت دالة متوسط لأي قائمة أعداد. ماذا فعلت؟",
        questionEn:
          "You averaged one class, then wrote an average function for any number list. What did you do?",
        optionsAr: [
          "تعميم (Generalization) لنمط متكرر",
          "تفكيك فقط",
          "تجريد خاطئ",
          "حفظ بلا فهم",
        ],
        optionsEn: [
          "Generalization of a repeating pattern",
          "Decomposition only",
          "Wrong abstraction",
          "Memorization without understanding",
        ],
        answer: 0,
        explanationAr: "حل حالة صار قاعدة عامة.",
        explanationEn: "A case solution became a general rule.",
      },
      {
        questionAr: "تسلسل 1، 2، 4 ثم جاء 7 لا 8. الدرس؟",
        questionEn: "Sequence 1, 2, 4 then came 7 not 8. The lesson?",
        optionsAr: [
          "الأعداد خاطئة حتمًا",
          "النمط المفترض قد ينكسر؛ القيمة المخالفة معلومة تراجع الفرضية",
          "تجاهل القيمة الشاذة دائمًا",
          "النمط مطلق لا ينكسر",
        ],
        optionsEn: [
          "Numbers are certainly wrong",
          "The assumed pattern may break; the violating value revises the hypothesis",
          "Always ignore the outlier",
          "Patterns never break",
        ],
        answer: 1,
        explanationAr: "كسر النمط يختبر الفرضية وحدودها.",
        explanationEn: "A pattern break tests the hypothesis and its limits.",
      },
      {
        questionAr:
          "عدّ أنواع الأخطاء دون أوقاتها أخفى أنها بدأت بعد تحديث. الخلل؟",
        questionEn:
          "Counting error types without times hid they began after an update. The flaw?",
        optionsAr: [
          "العدّ خاطئ حسابيًا",
          "الأخطاء كثيرة جدًا",
          "نمط أخفى بُعدًا مهمًا هو الترتيب الزمني",
          "السجل قصير",
        ],
        optionsEn: [
          "Counting is arithmetically wrong",
          "Too many errors",
          "The pattern hid an important dimension: time order",
          "The log is short",
        ],
        answer: 2,
        explanationAr: "الضغط الجيد يحفظ الأبعاد المؤثرة في القرار.",
        explanationEn:
          "Good compression preserves decision-relevant dimensions.",
      },
    ],
  },
  {
    slug: "abstraction",
    titleAr: "التجريد: إبقاء الجوهر وإخفاء التفاصيل (Abstraction)",
    titleEn: "Abstraction: Keeping the Essence, Hiding the Details",
    summaryAr:
      "التجريد (Abstraction) فن اختيار ما يهم وإخفاء ما لا يهم: خريطة مترو، وزر حفظ، ودالة فرز. ستتعلم مستويات التجريد، والواجهة (Interface) بوصفها عقدًا، والتسرب التجريدي (Leaky Abstraction) حين تظهر التفاصيل المخفية في أسوأ وقت.",
    summaryEn:
      "Abstraction is the art of choosing what matters and hiding what does not: a metro map, a save button, a sort function. You will learn abstraction levels, the interface as a contract, and leaky abstraction when hidden details surface at the worst time.",
    duration: "85 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/",
    prerequisitesAr: [
      "الأنماط والتعميم من حالات متكررة.",
      "التفكيك وواجهات الأجزاء.",
    ],
    prerequisitesEn: [
      "Patterns and generalization from repeated cases.",
      "Decomposition and part interfaces.",
    ],
    objectivesAr: [
      "تعريف التجريد وتمييزه عن الحذف العشوائي.",
      "اختيار مستوى تجريد مناسب لجمهور وهدف.",
      "تصميم واجهة صغيرة تخفي تنفيذًا معقدًا.",
      "تشخيص التسرب التجريدي ومعالجته.",
      "استخدام التجريد لإدارة التعقيد في مشروع متنامٍ.",
    ],
    objectivesEn: [
      "Define abstraction and distinguish it from random deletion.",
      "Choose an abstraction level fitting audience and goal.",
      "Design a small interface hiding complex implementation.",
      "Diagnose and handle leaky abstraction.",
      "Use abstraction to manage complexity in a growing project.",
    ],
    explanationAr: [
      "التجريد (Abstraction) إبقاء الجوهر ذي الصلة بالهدف وإخفاء الباقي: خريطة المترو تخفي جغرافيا الشوارع وتُظهر المحطات لأن قرارك الركوب لا المشي. التجريد الجيد قرار واعٍ بما يهم، لا حذف عشوائي.",
      "مستويات التجريد (Levels of Abstraction) طبقات فوق بعضها: زر حفظ يخفي نظام ملفات يخفي قطاعات قرص. كل طبقة تتحدث بلغة أعلى من التي تحتها، فيعمل كل فريق في مستواه دون حمل تعقيد الطبقات كلها في رأسه.",
      "الواجهة (Interface) عقد التجريد: اسم ومدخلات ومخرجات ووعد سلوك. دالة فرز تعد بقائمة مرتبة دون كشف خوارزميتها؛ يمكنك استبدال التنفيذ بأسرع منه ما دام العقد ثابتًا، وهذا سر قابلية التطور.",
      "التسرب التجريدي (Leaky Abstraction) حين تفرض التفاصيل المخفية نفسها: ملف «محفوظ» على قرص ممتلئ يفشل، وشبكة «متصلة» بطيئة تكسر افتراض الفورية. التجريد لا يلغي الواقع؛ صمّم واجهتك لتعلن فشلها بوضوح بدل ادعاء الكمال.",
    ],
    explanationEn: [
      "Abstraction keeps the essence relevant to the goal and hides the rest: a metro map hides street geography and shows stations because your decision is riding, not walking. Good abstraction is a conscious choice of what matters, not random deletion.",
      "Levels of abstraction layer atop each other: a save button hides a filesystem hiding disk sectors. Each layer speaks a higher language than the one below, so each team works at its level without carrying all layers' complexity in their heads.",
      "The interface is abstraction's contract: a name, inputs, outputs, and a behavior promise. A sort function promises a sorted list without revealing its algorithm; you may replace the implementation with a faster one while the contract holds, and that is the secret of evolvability.",
      "Leaky abstraction is when hidden details force themselves: a saved file on a full disk fails, a connected but slow network breaks the immediacy assumption. Abstraction does not abolish reality; design your interface to declare failure clearly instead of claiming perfection.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — زر حفظ واحد يخفي كل شيء (Start here: an easy example first)",
          en: "Start here: an easy example first — one save button hides everything",
        },
        paragraphs: {
          ar: [
            "دالة اسمها save تأخذ نصًا وتطبع تأكيدًا. مستخدمها لا يعرف أين حُفظ النص ولا كيف؛ هذا هو التجريد في أبسط صوره: واجهة صغيرة وتنفيذ مخفي.",
            "شرح سطرًا سطرًا: (1) تعريف دالة (Function) اسمها save تأخذ مدخلًا واحدًا هو النص. (2) داخلها يطبع تأكيد الحفظ؛ التفاصيل الحقيقية مخفية هنا. (3) استدعاء الدالة بلا أي معرفة بتنفيذها الداخلي.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "A function named save takes text and prints confirmation. Its user does not know where or how the text was saved; this is abstraction in its simplest form: small interface, hidden implementation.",
            "Line by line: (1) Defines a function named save taking one input, the text. (2) Inside, prints save confirmation; real details are hidden here. (3) Calls the function with no knowledge of its interior.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def save(text):\n    print("saved:", text)\n\nsave("my notes")',
          explanation: {
            ar: "واجهة صغيرة، تنفيذ مخفي، استخدام بسيط.",
            en: "Small interface, hidden implementation, simple use.",
          },
          expectedOutput: "saved: my notes",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "واجهة فرز تعد بالنتيجة لا بالطريقة (A sort interface promises result, not method)",
          en: "A sort interface promises the result, not the method",
        },
        paragraphs: {
          ar: [
            "دالة مرتبة الأسماء تعد بقائمة مرتبة أبجديًا. اليوم تستخدم فرزًا مدمجًا، وغدًا قد تستبدله بخوارزمية أسرع لبيانات ضخمة، والمستدعي لا يتغير سطرًا واحدًا لأن العقد ثابت والتنفيذ مخفي.",
            "هذا فصل الاهتمامات (Separation of Concerns): مستخدم الواجهة يفكر في النتيجة، ومنفّذها يفكر في الطريقة. التعقيد محصور في مكان واحد بدل انتشاره في كل مستدعٍ.",
          ],
          en: [
            "A name-sorting function promises an alphabetically sorted list. Today it uses built-in sort; tomorrow you may replace it with a faster algorithm for huge data, and the caller changes not one line because the contract is fixed and implementation hidden.",
            "This is separation of concerns: the interface user thinks about the result, its implementer about the method. Complexity is confined to one place instead of spreading to every caller.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def sorted_names(names):\n    return sorted(names)\n\nprint(sorted_names(["Sara", "Ali", "Mona"]))\nprint(sorted_names([]))',
          explanation: {
            ar: "عقد واضح وحالة حدية آمنة: قائمة فارغة.",
            en: "Clear contract and safe edge case: empty list.",
          },
          expectedOutput: "['Ali', 'Mona', 'Sara']\n[]",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التجريد لا يلغي الواقع (Abstraction does not abolish reality)",
            en: "Note: abstraction does not abolish reality",
          },
          body: {
            ar: "صمّم واجهتك لتعلن الفشل بوضوح: قرص ممتلئ أو شبكة بطيئة حقائق ستتسرب إن ادعيت إخفاءها التام.",
            en: "Design interfaces to declare failure clearly: a full disk or slow network are facts that leak if you claim total hiding.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: اختر مستوى التجريد المناسب (Decision guide)",
          en: "Decision guide: Choose the right abstraction level",
        },
        paragraphs: {
          ar: ["المستوى الصحيح يعتمد على جمهورك وقراره، لا على ذوقك."],
          en: [
            "The right level depends on your audience and its decision, not your taste.",
          ],
        },
        table: {
          title: {
            ar: "اختر مستوى التجريد المناسب",
            en: "Choose the right abstraction level",
          },
          headers: {
            ar: ["الجمهور", "المستوى المناسب", "مثال"],
            en: ["Audience", "Fitting level", "Example"],
          },
          rows: [
            {
              cellsAr: ["مستخدم نهائي", "هدف ونتيجة فقط", "زر حفظ"],
              cellsEn: ["End user", "Goal and result only", "Save button"],
            },
            {
              cellsAr: [
                "مبرمج مستخدم مكتبة",
                "واجهة وعقد وفشل معلن",
                "دالة فرز",
              ],
              cellsEn: [
                "Programmer using a library",
                "Interface, contract, declared failure",
                "Sort function",
              ],
            },
            {
              cellsAr: ["مهندس صيانة", "تنفيذ وتفاصيل داخلية", "قطاعات القرص"],
              cellsEn: [
                "Maintenance engineer",
                "Implementation and internals",
                "Disk sectors",
              ],
            },
            {
              cellsAr: ["مدير قرار", "مؤشرات واتجاهات", "نسبة رضا العملاء"],
              cellsEn: [
                "Decision manager",
                "Indicators and trends",
                "Customer satisfaction rate",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تجريد مبكر بلا حاجة",
          en: "Common mistake: premature abstraction",
        },
        body: {
          ar: "بناء طبقات لاحتمالات مستقبلية وهمية يعقّد الحاضر؛ جرّد حين يتكرر النمط فعلًا.",
          en: "Building layers for imaginary futures complicates the present; abstract when the pattern truly repeats.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: واجهة تسرب كل شيء",
          en: "Common mistake: interface leaking everything",
        },
        body: {
          ar: "واجهة تعرض عشرين خيارًا داخليًا ليست تجريدًا بل نقل تعقيد للمستخدم.",
          en: "An interface exposing twenty internal options is not abstraction but complexity transfer to the user.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: إخفاء الفشل",
          en: "Common mistake: hiding failure",
        },
        body: {
          ar: "دالة حفظ صامتة عند الفشل تخدع مستخدمها؛ أعلن الخطأ في العقد نفسه.",
          en: "A save function silent on failure deceives its user; declare errors in the contract itself.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: واجهة متوسط نظيفة",
          en: "Exercise 1: clean average interface",
        },
        prompt: {
          ar: "اكتب دالة متوسط بواجهة واضحة تتعامل مع القائمة الفارغة بقيمة معلنة.",
          en: "Write an average function with a clear interface handling the empty list with a declared value.",
        },
        requirements: {
          ar: ["عقد مكتوب في تعليق.", "حالة فارغة لا تنهار."],
          en: ["Contract written in a comment.", "Empty case does not crash."],
        },
        hint: {
          ar: "None قيمة تعني لا نتيجة.",
          en: "None means no result.",
        },
        solution: {
          language: "python",
          code: "# contract: list of numbers -> average, or None if empty\ndef average(numbers):\n    if not numbers:\n        return None\n    return sum(numbers) / len(numbers)\n\nprint(average([10, 20, 30]))\nprint(average([]))",
          explanation: {
            ar: "واجهة صغيرة وفشل معلن في العقد.",
            en: "Small interface with failure declared in the contract.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مستويات تجريد سيارة",
          en: "Exercise 2: car abstraction levels",
        },
        prompt: {
          ar: "اطبع ثلاثة مستويات تجريد لقيادة سيارة: سائق وميكانيكي ومهندس محرك.",
          en: "Print three abstraction levels of driving a car: driver, mechanic, engine engineer.",
        },
        requirements: {
          ar: ["ثلاثة مستويات مسماة.", "كل مستوى بلغة جمهوره."],
          en: ["Three named levels.", "Each level in its audience's language."],
        },
        hint: {
          ar: "اسأل: ما قرار كل جمهور؟",
          en: "Ask: what is each audience's decision?",
        },
        solution: {
          language: "python",
          code: 'levels = {\n    "driver": "steering wheel, pedals, destination",\n    "mechanic": "brakes, fluids, diagnostics",\n    "engineer": "combustion, torque curves, materials",\n}\nfor who, view in levels.items():\n    print(who, "sees:", view)',
          explanation: {
            ar: "السيارة نفسها، تجريدات مختلفة بحسب القرار.",
            en: "Same car, different abstractions by decision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجريد اختيار واعٍ لما يهم الهدف.",
      "الواجهة عقد: مدخلات ومخرجات ووعد وفشل معلن.",
      "المستويات طبقات تخفي كل منها ما تحتها.",
      "التسرب التجريدي واقع يُصمم له لا يُنكر.",
      "جرّد عند تكرار حقيقي لا احتمال وهمي.",
    ],
    takeawaysEn: [
      "Abstraction consciously chooses what matters to the goal.",
      "Interface is contract: inputs, outputs, promise, declared failure.",
      "Levels are layers each hiding the one below.",
      "Leaky abstraction is reality to design for, not deny.",
      "Abstract on real repetition, not imaginary possibility.",
    ],
    glossary: [
      {
        term: "التجريد (Abstraction)",
        definition: {
          ar: "إبقاء الجوهر وإخفاء التفاصيل غير المؤثرة.",
          en: "Keeping essence, hiding irrelevant detail.",
        },
      },
      {
        term: "الواجهة (Interface)",
        definition: {
          ar: "عقد استخدام: مدخلات ومخرجات ووعد سلوك.",
          en: "Usage contract: inputs, outputs, behavior promise.",
        },
      },
      {
        term: "مستوى التجريد (Abstraction Level)",
        definition: {
          ar: "طبقة تفاصيل مناسبة لجمهور وقرار.",
          en: "Detail layer fitting an audience and decision.",
        },
      },
      {
        term: "التسرب التجريدي (Leaky Abstraction)",
        definition: {
          ar: "ظهور تفاصيل مخفية تفرض نفسها على المستخدم.",
          en: "Hidden details forcing themselves on the user.",
        },
      },
      {
        term: "فصل الاهتمامات (Separation of Concerns)",
        definition: {
          ar: "كل جزء يهتم بأمر واحد دون تشابك.",
          en: "Each part concerns one thing without entanglement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — التجريد: واجهة صغيرة وتنفيذ مخفي\ndef greet(name):\n    return f"Hello, {name}!"\n\nprint(greet("Sara"))',
    quiz: [
      {
        questionAr: "خريطة مترو لا تُظهر المسافات الحقيقية بين المحطات. حكمك؟",
        questionEn:
          "A metro map does not show real distances between stations. Your judgment?",
        optionsAr: [
          "تجريد ناجح لأن قرار الراكب الخط والمحطة لا الجغرافيا",
          "خريطة خاطئة يجب إصلاحها",
          "تفكيك ناقص",
          "نمط وهمي",
        ],
        optionsEn: [
          "Successful abstraction because the rider's decision is line and station, not geography",
          "A wrong map to fix",
          "Incomplete decomposition",
          "Illusory pattern",
        ],
        answer: 0,
        explanationAr: "التجريد يقاس بملاءمته للقرار لا باكتماله.",
        explanationEn:
          "Abstraction is judged by decision fit, not completeness.",
      },
      {
        questionAr:
          "دالة حفظ تنجح ظاهريًا دائمًا لكنها تفقد البيانات عند امتلاء القرص صامتة. الخلل؟",
        questionEn:
          "A save function always appears to succeed but silently loses data on a full disk. The flaw?",
        optionsAr: [
          "الدالة سريعة جدًا",
          "تسرب تجريدي مع إخفاء فشل؛ العقد يجب أن يعلن الخطأ",
          "الواجهة صغيرة جدًا",
          "لا خلل إطلاقًا",
        ],
        optionsEn: [
          "Function too fast",
          "Leaky abstraction with hidden failure; the contract must declare errors",
          "Interface too small",
          "No flaw at all",
        ],
        answer: 1,
        explanationAr: "إخفاء الفشل أخطر من ظهور التفاصيل.",
        explanationEn: "Hiding failure is more dangerous than showing detail.",
      },
      {
        questionAr:
          "استبدلت خوارزمية فرز داخلية بأسرع دون تغيير أي مستدعٍ. ما الذي مكّن ذلك؟",
        questionEn:
          "You replaced an internal sort algorithm with a faster one changing no caller. What enabled it?",
        optionsAr: [
          "حظ جيد",
          "قائمة قصيرة",
          "واجهة ثابتة تخفي التنفيذ خلف عقد واضح",
          "اسم دالة جميل",
        ],
        optionsEn: [
          "Good luck",
          "Short list",
          "A fixed interface hiding implementation behind a clear contract",
          "A pretty function name",
        ],
        answer: 2,
        explanationAr: "ثبات العقد يحرر التنفيذ للتطور.",
        explanationEn: "Contract stability frees implementation to evolve.",
      },
      {
        questionAr:
          "فريق يبني خمس طبقات تجريد لميزة تُستخدم مرة واحدة. التشخيص؟",
        questionEn:
          "A team builds five abstraction layers for a feature used once. Diagnosis?",
        optionsAr: [
          "هندسة ممتازة دائمًا",
          "تفكيك مثالي",
          "نمط حقيقي",
          "تجريد مبكر يعقّد الحاضر لاحتمال مستقبلي وهمي",
        ],
        optionsEn: [
          "Always excellent engineering",
          "Perfect decomposition",
          "Real pattern",
          "Premature abstraction complicating the present for an imaginary future",
        ],
        answer: 3,
        explanationAr: "التجريد يبرره تكرار حقيقي لا تخيل.",
        explanationEn:
          "Abstraction is justified by real repetition, not imagination.",
      },
    ],
  },
  {
    slug: "representing-problems",
    titleAr:
      "تمثيل المشكلة: اختيار بنية البيانات والرسم المناسب (Representing Problems)",
    titleEn: "Representing Problems: Choosing Data Structures and Diagrams",
    summaryAr:
      "طريقة تمثيل المشكلة (Representation) تحدد سهولة حلها: قائمة أم مجموعة أم قاموس أم رسم بياني (Graph) أم جدول. ستتعلم مطابقة التمثيل للعمليات المتكررة، ورسم المشكلة بصريًا، وأن تغيير التمثيل أحيانًا يحل المشكلة وحده.",
    summaryEn:
      "How a problem is represented determines how easily it solves: list, set, dictionary, graph, or table. You will learn matching representation to frequent operations, drawing problems visually, and that changing representation sometimes solves the problem alone.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/computing/computer-science/algorithms",
    prerequisitesAr: [
      "التجريد والواجهات ومستويات التفاصيل.",
      "الأنماط والتعميم.",
    ],
    prerequisitesEn: [
      "Abstraction, interfaces, and detail levels.",
      "Patterns and generalization.",
    ],
    objectivesAr: [
      "اختيار تمثيل بيانات يناسب العمليات المتكررة.",
      "التمييز بين قائمة ومجموعة وقاموس ورسم بياني.",
      "رسم مشكلة علاقات كرسم بياني عقد وحواف.",
      "إدراك أن تغيير التمثيل قد يبسّط الحل جذريًا.",
      "تقييم كلفة التمثيل ذاكرة ووقتًا ووضوحًا.",
    ],
    objectivesEn: [
      "Choose a data representation fitting frequent operations.",
      "Distinguish list, set, dictionary, and graph.",
      "Draw a relationship problem as a graph of nodes and edges.",
      "Realize changing representation can radically simplify solution.",
      "Evaluate representation cost in memory, time, and clarity.",
    ],
    explanationAr: [
      "التمثيل (Representation) كيفية ترتيب المعلومات: أسماء الطلاب قائمة مرتبة تناسب الطباعة، ومجموعة (Set) تناسب سؤال «هل هذا مسجل؟»، وقاموس (Dictionary) يربط الرقم بالاسم لبحث فوري. البيانات نفسها، والعمليات السهلة تختلف جذريًا.",
      "اسأل قبل الاختيار: ما العملية الأكثر تكرارًا؟ بحث متكرر يحتاج تمثيل بحث، وإدراج متكرر في المنتصف يعاقب القوائم، وعلاقات متشابكة كطرق المدن تنادي رسمًا بيانيًا (Graph) بعقد (Nodes) وحواف (Edges).",
      "الرسم البصري تمثيل أيضًا: جدول قرار يكشف حالات منسية، وخط زمني يكشف تعارض مواعيد، ومخطط تدفق يكشف حلقة لا تنتهي. كثير من المشكلات «الصعبة» تصبح بديهية حين تُرسم بالتمثيل الصحيح.",
      "لكل تمثيل كلفة: القاموس أسرع بحثًا وأثقل ذاكرة، والرسم البياني قوي علاقات وأصعب تحديثًا. المهندس يسمّي العملية المتكررة وحجم البيانات ثم يختار، ويعيد الاختيار حين يتغير الحجم أو الاستخدام.",
    ],
    explanationEn: [
      "Representation is how information is arranged: student names as an ordered list suit printing, a set suits is this enrolled, and a dictionary maps id to name for instant lookup. Same data, radically different easy operations.",
      "Ask before choosing: what operation repeats most? Frequent search needs a search representation, frequent middle insertion punishes lists, and intertwined relations like city roads call for a graph of nodes and edges.",
      "Visual drawing is representation too: a decision table reveals forgotten cases, a timeline reveals schedule conflicts, a flowchart reveals a non-ending loop. Many hard problems become obvious when drawn in the right representation.",
      "Every representation costs: a dictionary searches faster and weighs more memory; a graph is relation-strong and update-hard. The engineer names the frequent operation and data size, then chooses, and re-chooses when size or usage changes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مجموعة تجيب: هل الاسم مسجل؟ (Start here: an easy example first)",
          en: "Start here: an easy example first — a set answers: is the name enrolled?",
        },
        paragraphs: {
          ar: [
            "سؤال متكرر: هل هذا الطالب مسجل؟ تمثيل الأسماء مجموعة (Set) يجعل الجواب فوريًا بسطر واحد، بينما قائمة طويلة تُفحص عنصرًا عنصرًا.",
            "شرح سطرًا سطرًا: (1) مجموعة (Set) بثلاثة أسماء؛ الأقواس المعقوفة بلا مفاتيح تعني مجموعة. (2) كلمة in تسأل العضوية مباشرة وتعطي True أو False. (3) اسم غير موجود يعطي False بلا انهيار؛ حالة حدية آمنة.",
            "جرّب بنفسك: غيّر قيمة واحدة في المثال ثم توقّع النتيجة قبل التشغيل، وقارن توقّعك بالمخرجات الحرفية أدناه.",
          ],
          en: [
            "A repeated question: is this student enrolled? Representing names as a set makes the answer instant in one line, while a long list is scanned item by item.",
            "Line by line: (1) A set of three names; curly braces without keys mean a set. (2) The word in asks membership directly, giving True or False. (3) A missing name gives False without crashing; a safe edge case.",
            "Try it: change one value, predict the result before running, and compare with the literal output below.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'enrolled = {"Sara", "Ali", "Mona"}\nprint("Ali enrolled:", "Ali" in enrolled)\nprint("Omar enrolled:", "Omar" in enrolled)',
          explanation: {
            ar: "تمثيل يناسب سؤال العضوية المتكرر.",
            en: "A representation fitting the repeated membership question.",
          },
          expectedOutput: "Ali enrolled: True\nOmar enrolled: False",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توقّع قبل أن تشغّل (Predict before you run)",
            en: "Tip: predict before you run",
          },
          body: {
            ar: "التوقّع المكتوب قبل التشغيل يحوّل المثال من مشاهدة إلى تدريب تفكير؛ إن خالف التوقّع النتيجة فهذا هو موضع التعلم الحقيقي.",
            en: "A written prediction before running turns the example from watching into thinking practice; a mismatch is exactly where real learning happens.",
          },
        },
      },
      {
        title: {
          ar: "علاقات المدن رسم بياني لا قائمة (City relations are a graph, not a list)",
          en: "City relations are a graph, not a list",
        },
        paragraphs: {
          ar: [
            "طرق بين مدن علاقات: كل مدينة عقدة (Node) وكل طريق حافة (Edge). تمثيلها قاموسًا من مدينة إلى جيرانها يجعل سؤال «إلى أين أستطيع الذهاب مباشرة؟» قراءة واحدة، وسؤال المسار الأقصر خوارزمية معروفة على الرسم.",
            "لو مثّلتها قائمة طرق مسطحة لفحصت القائمة كلها عند كل سؤال. التمثيل الصحيح لم يسرّع الحل فقط، بل جعل أسئلة جديدة قابلة للطرح أصلًا.",
          ],
          en: [
            "Roads between cities are relations: each city a node, each road an edge. Representing them as a dictionary from city to neighbors makes where can I go directly one read, and shortest path a known graph algorithm.",
            "As a flat road list you would scan everything per question. The right representation not only speeds the solution, it makes new questions askable at all.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'roads = {\n    "Cairo": ["Giza", "Alexandria"],\n    "Giza": ["Cairo", "Fayoum"],\n    "Alexandria": ["Cairo"],\n    "Fayoum": ["Giza"],\n}\nfor city, neighbors in roads.items():\n    print(city, "->", ", ".join(neighbors))',
          explanation: {
            ar: "رسم بياني: عقد مدن وحواف طرق في قاموس جيران.",
            en: "A graph: city nodes and road edges in a neighbor dictionary.",
          },
          expectedOutput:
            "Cairo -> Giza, Alexandria\nGiza -> Cairo, Fayoum\nAlexandria -> Cairo\nFayoum -> Giza",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم قبل أن تحل (Draw before you solve)",
            en: "Tip: draw before you solve",
          },
          body: {
            ar: "جدول أو خط زمني أو رسم عقد يكشف في دقائق ما تخفيه فقرات طويلة من الوصف.",
            en: "A table, timeline, or node drawing reveals in minutes what long descriptive paragraphs hide.",
          },
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار: طابق التمثيل مع العملية المتكررة (Decision guide)",
          en: "Decision guide: Match representation to the frequent operation",
        },
        paragraphs: {
          ar: ["اختر بحسب ما ستفعله بالبيانات كل يوم، لا بحسب شكلها الأول."],
          en: [
            "Choose by what you will do with the data daily, not its initial shape.",
          ],
        },
        table: {
          title: {
            ar: "طابق التمثيل مع العملية المتكررة",
            en: "Match representation to the frequent operation",
          },
          headers: {
            ar: ["عملية متكررة", "تمثيل مناسب", "سبب"],
            en: ["Frequent operation", "Fitting representation", "Reason"],
          },
          rows: [
            {
              cellsAr: ["طباعة بترتيب ثابت", "قائمة (List)", "الترتيب محفوظ"],
              cellsEn: ["Printing in fixed order", "List", "Order preserved"],
            },
            {
              cellsAr: [
                "سؤال عضوية متكرر",
                "مجموعة (Set)",
                "جواب فوري بلا فحص كامل",
              ],
              cellsEn: [
                "Repeated membership question",
                "Set",
                "Instant answer, no full scan",
              ],
            },
            {
              cellsAr: [
                "بحث برقم أو اسم",
                "قاموس (Dictionary)",
                "ربط مفتاح بقيمة مباشرة",
              ],
              cellsEn: [
                "Lookup by id or name",
                "Dictionary",
                "Key maps directly to value",
              ],
            },
            {
              cellsAr: [
                "علاقات ومسارات",
                "رسم بياني (Graph)",
                "عقد وحواف تمثل العلاقة نفسها",
              ],
              cellsEn: [
                "Relations and paths",
                "Graph",
                "Nodes and edges represent relation itself",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تمثيل واحد لكل شيء",
          en: "Common mistake: one representation for everything",
        },
        body: {
          ar: "القائمة ليست جواب كل مشكلة؛ بحث متكرر فيها بطيء وعلاقات فيها ملتوية.",
          en: "The list is not every problem's answer; repeated search in it is slow and relations contorted.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تجاهل حجم البيانات",
          en: "Common mistake: ignoring data size",
        },
        body: {
          ar: "تمثيل يكفي لعشرة عناصر قد ينهار عند مليون؛ اسأل عن الحجم المتوقع.",
          en: "A representation enough for ten items may collapse at a million; ask expected size.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تمثيل يفقد معلومة",
          en: "Common mistake: representation losing information",
        },
        body: {
          ar: "مجموعة أسماء تفقد التكرار والترتيب؛ إن كانا مهمين فالتمثيل خاطئ مهما سرع.",
          en: "A name set loses duplicates and order; if they matter, the representation is wrong however fast.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قاموس أرقام طلاب",
          en: "Exercise 1: student id dictionary",
        },
        prompt: {
          ar: "مثّل طلابًا قاموسًا من الرقم إلى الاسم، وابحث عن رقم موجود وآخر غائب بأمان.",
          en: "Represent students as an id-to-name dictionary; look up a present and an absent id safely.",
        },
        requirements: {
          ar: ["بحث مباشر بالمفتاح.", "غياب بلا انهيار."],
          en: ["Direct key lookup.", "Absence without crashing."],
        },
        hint: {
          ar: "get تعطي بديلًا عند غياب المفتاح.",
          en: "get returns a fallback when the key is absent.",
        },
        solution: {
          language: "python",
          code: 'students = {101: "Sara", 102: "Ali", 103: "Mona"}\nprint(students.get(102, "not found"))\nprint(students.get(999, "not found"))',
          explanation: {
            ar: "قاموس يطابق عملية البحث بالرقم المتكررة.",
            en: "Dictionary matching repeated id lookup.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: رسم صداقات",
          en: "Exercise 2: friendship graph",
        },
        prompt: {
          ar: "مثّل صداقات أربعة أشخاص رسمًا بيانيًا واطبع أصدقاء كل شخص.",
          en: "Represent four people's friendships as a graph and print each person's friends.",
        },
        requirements: {
          ar: ["عقد أشخاص وحواف صداقة.", "جيران كل عقدة مطبوعون."],
          en: [
            "Person nodes and friendship edges.",
            "Each node's neighbors printed.",
          ],
        },
        hint: {
          ar: "كل شخص مفتاح وقيمته قائمة أصدقائه.",
          en: "Each person is a key, value is their friend list.",
        },
        solution: {
          language: "python",
          code: 'friends = {\n    "Sara": ["Ali", "Mona"],\n    "Ali": ["Sara"],\n    "Mona": ["Sara", "Omar"],\n    "Omar": ["Mona"],\n}\nfor person, pals in friends.items():\n    print(person, "friends:", ", ".join(pals))',
          explanation: {
            ar: "علاقات ممثلة ببنيتها الطبيعية: رسم بياني.",
            en: "Relations represented in their natural structure: a graph.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التمثيل يحدد العمليات السهلة والصعبة.",
      "طابق التمثيل مع العملية الأكثر تكرارًا.",
      "العلاقات رسم بياني والبحث قاموس والعضوية مجموعة.",
      "الرسم البصري تمثيل يكشف ما تخفيه الفقرات.",
      "لكل تمثيل كلفة ذاكرة ووضوح تُسمّى.",
    ],
    takeawaysEn: [
      "Representation determines easy and hard operations.",
      "Match representation to the most frequent operation.",
      "Relations are graphs, lookup dictionaries, membership sets.",
      "Visual drawing is representation revealing what paragraphs hide.",
      "Every representation has a named memory and clarity cost.",
    ],
    glossary: [
      {
        term: "التمثيل (Representation)",
        definition: {
          ar: "طريقة ترتيب المعلومات لتناسب العمليات عليها.",
          en: "How information is arranged to fit operations on it.",
        },
      },
      {
        term: "المجموعة (Set)",
        definition: {
          ar: "عناصر فريدة بسؤال عضوية فوري.",
          en: "Unique items with instant membership question.",
        },
      },
      {
        term: "القاموس (Dictionary)",
        definition: {
          ar: "ربط مفتاح بقيمة لبحث مباشر.",
          en: "Key-to-value mapping for direct lookup.",
        },
      },
      {
        term: "الرسم البياني (Graph)",
        definition: {
          ar: "عقد وحواف تمثل علاقات ومسارات.",
          en: "Nodes and edges representing relations and paths.",
        },
      },
      {
        term: "العقدة والحافة (Node and Edge)",
        definition: {
          ar: "عنصر وعلاقة تربطه بعنصر آخر.",
          en: "An element and a relation linking it to another.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أكاديمية سند — التمثيل الصحيح نصف الحل\nprices = {"pen": 5, "notebook": 20}\nprint("pen price:", prices["pen"])',
    quiz: [
      {
        questionAr:
          "تطبيق يبحث برقم الطالب آلاف المرات يوميًا في مئة ألف سجل. التمثيل الأنسب؟",
        questionEn:
          "An app looks up by student id thousands of times daily among 100k records. Best representation?",
        optionsAr: [
          "قائمة تُفحص من أولها كل مرة",
          "قاموس (Dictionary) من الرقم إلى بيانات الطالب",
          "نص واحد طويل",
          "رسم بياني صداقات",
        ],
        optionsEn: [
          "A list scanned from the start each time",
          "A dictionary from id to student data",
          "One long text",
          "A friendship graph",
        ],
        answer: 1,
        explanationAr: "بحث متكرر بمفتاح ينادي قاموسًا.",
        explanationEn: "Repeated key lookup calls for a dictionary.",
      },
      {
        questionAr: "شبكة طرق ومسارات أقصر بين مدن. التمثيل الطبيعي؟",
        questionEn:
          "A road network and shortest paths between cities. Natural representation?",
        optionsAr: [
          "مجموعة أسماء فقط",
          "قائمة أسعار",
          "رسم بياني (Graph) بعقد مدن وحواف طرق",
          "جدول درجات",
        ],
        optionsEn: [
          "A set of names only",
          "A price list",
          "A graph with city nodes and road edges",
          "A grades table",
        ],
        answer: 2,
        explanationAr: "العلاقات والمسارات بنية الرسم البياني.",
        explanationEn: "Relations and paths are graph structure.",
      },
      {
        questionAr:
          "مثّلت أسماء الحضور مجموعة ثم احتجت ترتيب الوصول وعدد مرات كل اسم. الخلل؟",
        questionEn:
          "You represented attendance names as a set, then needed arrival order and counts. The flaw?",
        optionsAr: [
          "المجموعة بطيئة دائمًا",
          "الأسماء طويلة",
          "لا خلل",
          "التمثيل فقد معلومتين مهمتين: الترتيب والتكرار",
        ],
        optionsEn: [
          "Sets are always slow",
          "Names are long",
          "No flaw",
          "The representation lost two important facts: order and duplicates",
        ],
        answer: 3,
        explanationAr: "سرعة التمثيل لا تبرر فقد معلومة مطلوبة.",
        explanationEn:
          "Representation speed never justifies losing required information.",
      },
      {
        questionAr: "مشكلة جدولة معقدة صارت بديهية بعد رسم خط زمني. الدرس؟",
        questionEn:
          "A complex scheduling problem became obvious after drawing a timeline. The lesson?",
        optionsAr: [
          "تغيير التمثيل البصري قد يحل المشكلة وحده",
          "الرسم مضيعة وقت دائمًا",
          "الجدولة مستحيلة",
          "الحاسوب أسرع فقط",
        ],
        optionsEn: [
          "Changing visual representation can solve the problem alone",
          "Drawing always wastes time",
          "Scheduling is impossible",
          "Computers are just faster",
        ],
        answer: 0,
        explanationAr: "التمثيل الصحيح يكشف التعارضات المخفية.",
        explanationEn: "The right representation reveals hidden conflicts.",
      },
    ],
  },
];
