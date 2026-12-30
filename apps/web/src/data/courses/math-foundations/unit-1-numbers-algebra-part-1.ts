import type { CourseLesson } from "@/data/course-types";

/** الأساسيات الرياضية — الوحدة 1 (الأعداد والكسور والجبر الأول)، الجزء 1. */
export const mathFoundationsUnit1LessonsPart1: CourseLesson[] = [
  {
    slug: "numbers-number-line-absolute-value",
    titleAr:
      "الأعداد وخط الأعداد (Numbers and the Number Line): من الصفر إلى القيمة المطلقة",
    titleEn: "Numbers and the number line: from zero to absolute value",
    summaryAr:
      "أول درس في الأساسيات الرياضية (Mathematical Foundations) من الصفر المطلق، ويمهّد للجبر الخطي والاحتمالات والتفاضل. تتعلّم أنواع الأعداد (Number Types)، وخط الأعداد (Number Line)، والمقارنة والترتيب، والقيمة المطلقة (Absolute Value) بوصفها مسافة.",
    summaryEn:
      "The first lesson of Mathematical Foundations from absolute zero, preparing you for linear algebra, probability, and calculus. You learn number types, the number line, comparing and ordering, and absolute value as distance.",
    duration: "70 دقيقة",
    source: "https://www.khanacademy.org/math/pre-algebra",
    prerequisitesAr: [
      "لا متطلب سابق: هذا الدرس يبدأ من الصفر المطلق بلا أي خلفية رياضية أو برمجية.",
      "موضع الكورس: أول كورسات عائلة الرياضيات، قبل الجبر الخطي والاحتمالات والتفاضل.",
    ],
    prerequisitesEn: [
      "No prerequisite: this lesson starts from absolute zero with no math or programming background.",
      "Course placement: first in the mathematics family, before linear algebra, probability, and calculus.",
    ],
    objectivesAr: [
      "تمييز الأعداد الطبيعية والصحيحة والنسبية والحقيقية (Natural, Integer, Rational, Real).",
      "وضع أي عدد على خط الأعداد (Number Line) وقراءة موضعه وإشارته.",
      "مقارنة عددين وترتيبهما باستخدام < و> و= دون خداع الإشارة السالبة.",
      "حساب القيمة المطلقة (Absolute Value) وتفسيرها مسافةً عن الصفر.",
      "حساب المسافة بين عددين على الخط وتطبيقها في حرارة ورصيد وارتفاع.",
    ],
    objectivesEn: [
      "Distinguish natural, integer, rational, and real numbers.",
      "Place any number on the number line and read its position and sign.",
      "Compare and order two numbers with <, >, and = without being fooled by negative signs.",
      "Compute absolute value and interpret it as distance from zero.",
      "Compute the distance between two numbers and apply it to temperature, balance, and altitude.",
    ],
    explanationAr: [
      "العدد (Number) فكرة للكمية، والرقم (Digit) رمز نكتبه به. الأعداد الطبيعية (Natural Numbers) هي أعداد العدّ 1، 2، 3...، وإذا أضفنا الصفر والسالب صارت الأعداد الصحيحة (Integers): ...، −2، −1، 0، 1، 2...، وإذا أضفنا الكسور مثل 3/4 و−1.5 صارت الأعداد النسبية (Rational Numbers)، وكلها مع أعداد مثل √2 وπ تكوّن الأعداد الحقيقية (Real Numbers) التي سنعمل بها في الكورس كله.",
      "خط الأعداد (Number Line) خط أفقي عليه الصفر في المنتصف، والموجب يمينه يكبر كلما اتجهنا يمينًا، والسالب يساره يصغر كلما اتجهنا يسارًا. لذلك −5 أصغر من −2 رغم أن 5 أكبر من 2: −5 أبعد يسارًا. رمز < يعني «أصغر من» ويفتح فمه نحو الأكبر، ورمز > يعني «أكبر من». الترتيب على الخط هو معنى المقارنة نفسه، لا قاعدة تُحفظ.",
      "القيمة المطلقة (Absolute Value) لعدد هي مسافته عن الصفر على الخط، وتُكتب بين شرطتين: |−7| = 7 و|7| = 7 و|0| = 0. المسافة لا تكون سالبة أبدًا، لذلك القيمة المطلقة دائمًا صفر أو موجبة. والمسافة بين عددين a وb هي |a − b|، وهي نفسها |b − a| لأن المسافة لا تعتمد على اتجاه المشي.",
      "هذه الأفكار الصغيرة تحمل الكورسات التالية: الإشارة اتجاه في المتجهات، والقيمة المطلقة طول ومسافة في الجبر الخطي، والفرق بين قيمتين خطأً في تعلم الآلة نقيسه بالقيمة المطلقة. من يتقن الخط والإشارة والمسافة لا يتعثر لاحقًا في الرسوم والدوال.",
    ],
    explanationEn: [
      "A number is an idea of quantity; a digit is a symbol we write it with. Natural numbers are the counting numbers 1, 2, 3...; adding zero and negatives gives the integers: ..., −2, −1, 0, 1, 2...; adding fractions such as 3/4 and −1.5 gives the rational numbers; and all of these together with numbers like √2 and π form the real numbers we use throughout this course.",
      "The number line is a horizontal line with zero in the middle; positives grow to the right, negatives shrink to the left. So −5 is smaller than −2 even though 5 > 2: −5 sits farther left. The symbol < means 'less than' and opens toward the larger side; > means 'greater than'. Position on the line is what comparison means, not a rule to memorize.",
      "The absolute value of a number is its distance from zero on the line, written between two bars: |−7| = 7, |7| = 7, |0| = 0. Distance is never negative, so absolute value is always zero or positive. The distance between two numbers a and b is |a − b|, which equals |b − a| because distance does not depend on walking direction.",
      "These small ideas carry later courses: sign is direction in vectors, absolute value is length and distance in linear algebra, and the difference between two values is an error we measure with absolute value in machine learning. Mastering the line, sign, and distance prevents stumbling later over graphs and functions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا بلغة Python (لغة برمجة سنستخدمها آلةَ حاسبة ذكية طوال الكورس): نضع عددين على الخط ونقارنهما. لا تحتاج خبرة برمجة؛ انسخ وشغّل وغيّر رقمًا واحدًا.",
            "(1) السطر الأول يخزّن العدد −5 في اسم a، وعلامة = تعني «خزّن» لا «يساوي» هنا. (2) السطر الثاني يخزّن −2 في b. (3) السطر الثالث يطبع نتيجة المقارنة a < b وهي True أي «صحيح» لأن −5 أيسر من −2 على الخط. (4) السطر الرابع يستخدم abs وهي القيمة المطلقة في Python فيطبع 5. جرّب a = 5 وسترى المقارنة تنقلب والقيمة المطلقة تبقى 5.",
          ],
          en: [
            "A small example that runs immediately in Python (a programming language we use as a smart calculator throughout): place two numbers on the line and compare them. No programming experience needed; copy, run, change one number.",
            "(1) Line one stores −5 in the name a; here = means 'store', not 'equals'. (2) Line two stores −2 in b. (3) Line three prints the comparison a < b, which is True because −5 is left of −2 on the line. (4) Line four uses abs, Python's absolute value, and prints 5. Try a = 5: the comparison flips while the absolute value stays 5.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "a = -5  # عدد سالب على خط الأعداد\nb = -2\nprint(a < b)  # هل a أصغر من b؟\nprint(abs(a))  # القيمة المطلقة: المسافة عن الصفر",
          explanation: {
            ar: "مقارنة عددين سالبين وقيمة مطلقة.",
            en: "Comparing two negatives and an absolute value.",
          },
          expectedOutput: "True\n5",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم الخط دائمًا",
            en: "Tip: always draw the line",
          },
          body: {
            ar: "خط مرسوم على ورقة يحسم أي مقارنة سالبة في ثانية؛ الرسم عادة المحترفين لا ضعف المبتدئين.",
            en: "A line sketched on paper settles any negative comparison in a second; drawing is a professional habit, not a beginner's weakness.",
          },
        },
      },
      {
        title: {
          ar: "أنواع الأعداد: عائلات داخل عائلات",
          en: "Number types: families inside families",
        },
        paragraphs: {
          ar: [
            "كل عدد طبيعي هو صحيح، وكل صحيح هو نسبي (لأن 3 = 3/1)، وكل نسبي هو حقيقي. العكس غير صحيح: −4 صحيح لكنه ليس طبيعيًا، و1/2 نسبي لكنه ليس صحيحًا، و√2 حقيقي لكنه ليس نسبيًا لأنه لا يُكتب كسرًا من صحيحين. معرفة العائلة تخبرك ما العمليات المسموحة وما النتائج المتوقعة.",
            "في البيانات الحقيقية: عدد الطلاب طبيعي، والرصيد قد يكون صحيحًا سالبًا، والنسبة المئوية نسبية، وقياس الطول حقيقي تقريبي. اختيار النوع الصحيح في البرمجة لاحقًا (int مقابل float) هو الفكرة نفسها.",
          ],
          en: [
            "Every natural is an integer, every integer is rational (3 = 3/1), and every rational is real. The reverse fails: −4 is an integer but not natural, 1/2 is rational but not an integer, and √2 is real but not rational because it cannot be written as a fraction of integers. Knowing the family tells you which operations are allowed and what results to expect.",
            "In real data: a student count is natural, a balance can be a negative integer, a percentage is rational, and a measured length is an approximate real. Choosing the right type in programming later (int versus float) is the same idea.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(type(7))      # عدد صحيح\nprint(type(7.0))    # عدد عشري\nprint(3 == 3.0)     # القيمة نفسها رغم اختلاف النوع",
          explanation: {
            ar: "أنواع الأعداد في Python وتساوي القيم.",
            en: "Number types in Python and value equality.",
          },
          expectedOutput: "<class 'int'>\n<class 'float'>\nTrue",
        },
        table: {
          title: {
            ar: "قرار: إلى أي عائلة ينتمي العدد؟",
            en: "Decision: which family does the number belong to?",
          },
          headers: {
            ar: ["العدد", "أصغر عائلة", "السبب"],
            en: ["Number", "Smallest family", "Why"],
          },
          rows: [
            {
              cellsAr: ["7", "طبيعي", "عدد عدّ موجب"],
              cellsEn: ["7", "Natural", "A positive counting number"],
            },
            {
              cellsAr: ["−4", "صحيح", "سالب بلا كسر"],
              cellsEn: ["−4", "Integer", "Negative with no fraction"],
            },
            {
              cellsAr: ["3/4", "نسبي", "كسر من صحيحين"],
              cellsEn: ["3/4", "Rational", "A fraction of two integers"],
            },
            {
              cellsAr: ["√2 ≈ 1.414", "حقيقي", "لا يُكتب كسرًا"],
              cellsEn: [
                "√2 ≈ 1.414",
                "Real",
                "Cannot be written as a fraction",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الصفر ليس موجبًا ولا سالبًا",
            en: "Note: zero is neither positive nor negative",
          },
          body: {
            ar: "الصفر نقطة الأصل على الخط؛ إشارته محايدة، وقيمته المطلقة صفر.",
            en: "Zero is the origin on the line; its sign is neutral and its absolute value is zero.",
          },
        },
      },
      {
        title: {
          ar: "المسافة بين عددين في الحياة",
          en: "Distance between two numbers in life",
        },
        paragraphs: {
          ar: [
            "حرارة الصباح −3 وحرارة الظهر 8: كم تغيرت؟ المسافة |8 − (−3)| = 11 درجة. رصيد من −50 إلى 120: المسافة 170. القيمة المطلقة للفرق تجيب عن «كم البعد؟» دون اهتمام بالاتجاه، بينما الفرق نفسه بإشارته يجيب عن «في أي اتجاه وكم؟».",
            "سنحتاج الفرقين معًا لاحقًا: في التفاضل معدل التغير فرق بإشارة، وفي تعلم الآلة الخطأ المطلق مسافة بلا إشارة. التمييز من الآن يوفر التباسًا كبيرًا.",
          ],
          en: [
            "Morning temperature −3, noon 8: how much did it change? The distance |8 − (−3)| = 11 degrees. A balance from −50 to 120: distance 170. The absolute value of a difference answers 'how far?' ignoring direction, while the signed difference answers 'which direction, and how much?'.",
            "We will need both later: in calculus a rate of change is a signed difference; in machine learning absolute error is unsigned distance. Distinguishing them now prevents much confusion.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "morning = -3\nnoon = 8\nprint(noon - morning)        # التغير بإشارة\nprint(abs(noon - morning))   # المسافة بلا إشارة",
          explanation: {
            ar: "التغير الموقّع والمسافة بين حرارتين.",
            en: "Signed change and distance between two temperatures.",
          },
          expectedOutput: "11\n11",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: طرح السالب جمع",
            en: "Warning: subtracting a negative adds",
          },
          body: {
            ar: "8 − (−3) ليست 5 بل 11؛ ناقص أمام سالب يعني المشي عكس اتجاه السالب أي يمينًا.",
            en: "8 − (−3) is not 5 but 11; a minus before a negative means walking opposite the negative direction, i.e. rightward.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: −5 أكبر من −2 لأن 5 أكبر",
          en: "Mistake: −5 is bigger than −2 because 5 is bigger",
        },
        body: {
          ar: "المقارنة بالموضع على الخط: الأيسر أصغر دائمًا، فـ−5 < −2.",
          en: "Comparison is by position on the line: farther left is always smaller, so −5 < −2.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قيمة مطلقة سالبة",
          en: "Mistake: a negative absolute value",
        },
        body: {
          ar: "المسافة لا تسلب؛ |−7| = 7 دائمًا، وأي نتيجة سالبة تعني خطأ حسابيًا.",
          en: "Distance is never negative; |−7| = 7 always, and a negative result means an arithmetic error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين العدد والرقم",
          en: "Mistake: confusing number and digit",
        },
        body: {
          ar: "العدد 25 قيمة واحدة مكوّنة من رقمين 2 و5؛ الرقم رمز والعدد كمية.",
          en: "The number 25 is one value made of digits 2 and 5; a digit is a symbol, a number is a quantity.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رتّب على الخط",
          en: "Exercise: order on the line",
        },
        prompt: {
          ar: "رتّب تصاعديًا: 3، −7، 0، −1، 2.5، −2.5 ثم تحقق بـPython.",
          en: "Order ascending: 3, −7, 0, −1, 2.5, −2.5, then check with Python.",
        },
        requirements: {
          ar: [
            "ترتيب من الأيسر إلى الأيمن.",
            "ذكر موضع الصفر بين السالب والموجب.",
          ],
          en: [
            "Order from leftmost to rightmost.",
            "State zero's place between negatives and positives.",
          ],
        },
        hint: {
          ar: "ابدأ بأبعد عدد يسارًا: −7.",
          en: "Start with the leftmost: −7.",
        },
        solution: {
          language: "python",
          code: "nums = [3, -7, 0, -1, 2.5, -2.5]\nprint(sorted(nums))",
          explanation: {
            ar: "الترتيب: −7، −2.5، −1، 0، 2.5، 3.",
            en: "The order: −7, −2.5, −1, 0, 2.5, 3.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مسافة رصيد",
          en: "Exercise: balance distance",
        },
        prompt: {
          ar: "رصيد كان −40 ثم صار 65. احسب التغير الموقّع والمسافة، وفسّر الفرق.",
          en: "A balance was −40 then became 65. Compute the signed change and the distance, and explain the difference.",
        },
        requirements: {
          ar: ["حساب الفرق بإشارته.", "حساب قيمته المطلقة وتفسيرها."],
          en: [
            "Compute the signed difference.",
            "Compute its absolute value and interpret it.",
          ],
        },
        hint: {
          ar: "65 − (−40) = 105.",
          en: "65 − (−40) = 105.",
        },
        solution: {
          language: "python",
          code: "before, after = -40, 65\nprint(after - before)\nprint(abs(after - before))",
          explanation: {
            ar: "التغير +105 (تحسّن)، والمسافة 105 بلا اتجاه.",
            en: "Change +105 (an improvement); distance 105 with no direction.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العائلات متداخلة: طبيعي ⊂ صحيح ⊂ نسبي ⊂ حقيقي.",
      "الموضع على خط الأعداد هو معنى المقارنة؛ الأيسر أصغر.",
      "القيمة المطلقة مسافة عن الصفر، دائمًا صفر أو موجبة.",
      "المسافة بين a وb هي |a − b| بلا اعتماد على الاتجاه.",
      "الفرق الموقّع اتجاه وكمية؛ وقيمته المطلقة كمية فقط.",
    ],
    takeawaysEn: [
      "Families nest: natural ⊂ integer ⊂ rational ⊂ real.",
      "Position on the number line is comparison; leftmost is smallest.",
      "Absolute value is distance from zero, always zero or positive.",
      "Distance between a and b is |a − b|, direction-independent.",
      "A signed difference is direction and size; its absolute value is size only.",
    ],
    glossary: [
      {
        term: "Integer",
        termAr: "عدد صحيح",
        definition: {
          ar: "عدد بلا كسر: ...، −1، 0، 1، 2...",
          en: "A number with no fraction: ..., −1, 0, 1, 2...",
        },
      },
      {
        term: "Rational number",
        termAr: "عدد نسبي",
        definition: {
          ar: "عدد يُكتب كسرًا من صحيحين مقامه غير صفر.",
          en: "A number writable as a fraction of two integers with nonzero denominator.",
        },
      },
      {
        term: "Real number",
        termAr: "عدد حقيقي",
        definition: {
          ar: "أي نقطة على خط الأعداد.",
          en: "Any point on the number line.",
        },
      },
      {
        term: "Number line",
        termAr: "خط الأعداد",
        definition: {
          ar: "خط يمثل الأعداد الحقيقية مواضعَ مرتبة.",
          en: "A line representing real numbers as ordered positions.",
        },
      },
      {
        term: "Absolute value",
        termAr: "قيمة مطلقة",
        definition: {
          ar: "مسافة العدد عن الصفر، وتكتب |x|.",
          en: "A number's distance from zero, written |x|.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "temps = [-3, 0, 8, -10, 5]\nprint(sorted(temps))\nprint([abs(t) for t in temps])",
    quiz: [
      {
        questionAr: "أي عدد هو الأصغر؟",
        questionEn: "Which number is smallest?",
        optionsAr: ["−9", "−2", "0", "1"],
        optionsEn: ["−9", "−2", "0", "1"],
        answer: 0,
        explanationAr: "−9 أبعد الأعداد يسارًا على الخط.",
        explanationEn: "−9 is the leftmost on the line.",
      },
      {
        questionAr: "ما قيمة |−13|؟",
        questionEn: "What is |−13|?",
        optionsAr: ["−13", "13", "0", "1/13"],
        optionsEn: ["−13", "13", "0", "1/13"],
        answer: 1,
        explanationAr: "المسافة عن الصفر 13.",
        explanationEn: "The distance from zero is 13.",
      },
      {
        questionAr: "رصيد تغير من 20 إلى −15. ما المسافة التي تحركها؟",
        questionEn: "A balance moved from 20 to −15. How far did it move?",
        optionsAr: ["5", "−35", "35", "15"],
        optionsEn: ["5", "−35", "35", "15"],
        answer: 2,
        explanationAr: "|−15 − 20| = |−35| = 35.",
        explanationEn: "|−15 − 20| = |−35| = 35.",
      },
      {
        questionAr: "أي عدد نسبي وليس صحيحًا؟",
        questionEn: "Which number is rational but not an integer?",
        optionsAr: ["−6", "0", "√2", "7/3"],
        optionsEn: ["−6", "0", "√2", "7/3"],
        answer: 3,
        explanationAr: "7/3 كسر من صحيحين ولا يساوي صحيحًا.",
        explanationEn: "7/3 is a fraction of integers and equals no integer.",
      },
    ],
  },
  {
    slug: "arithmetic-order-of-operations",
    titleAr:
      "الحساب وترتيب العمليات (Arithmetic and Order of Operations): الإشارات والأقواس بلا أخطاء",
    titleEn:
      "Arithmetic and order of operations: signs and parentheses without errors",
    summaryAr:
      "تتقن العمليات الأربع مع الأعداد الموقّعة (Signed Numbers)، وترتيب العمليات (Order of Operations)، وخصائص التبديل والتجميع والتوزيع (Commutative, Associative, Distributive) التي يقوم عليها الجبر كله.",
    summaryEn:
      "Master the four operations with signed numbers, the order of operations, and the commutative, associative, and distributive properties on which all algebra stands.",
    duration: "75 دقيقة",
    source: "https://openstax.org/details/books/prealgebra-2e",
    prerequisitesAr: [
      "الدرس السابق: الأعداد وخط الأعداد والقيمة المطلقة.",
      "جمع وطرح أعداد موجبة بسيطة ذهنيًا.",
    ],
    prerequisitesEn: [
      "Previous lesson: numbers, the number line, and absolute value.",
      "Adding and subtracting simple positive numbers mentally.",
    ],
    objectivesAr: [
      "جمع وطرح أعداد موقّعة بفهم الحركة على الخط.",
      "ضرب وقسمة أعداد موقّعة وتحديد إشارة النتيجة قبل قيمتها.",
      "تطبيق ترتيب العمليات (Order of Operations): أقواس، أسس، ضرب وقسمة، جمع وطرح.",
      "استخدام التوزيع (Distributive Property) لفك الأقواس وإخراج عامل مشترك.",
      "تقدير النتيجة قبل الحساب لاكتشاف الخطأ الفادح.",
    ],
    objectivesEn: [
      "Add and subtract signed numbers as movement on the line.",
      "Multiply and divide signed numbers, fixing the sign before the value.",
      "Apply the order of operations: parentheses, exponents, multiply/divide, add/subtract.",
      "Use the distributive property to expand parentheses and factor out a common factor.",
      "Estimate before computing to catch gross errors.",
    ],
    explanationAr: [
      "الجمع حركة على الخط: إضافة موجب يمينًا وإضافة سالب يسارًا. 5 + (−3) = 2، و−4 + (−6) = −10. الطرح هو جمع المعكوس: a − b = a + (−b)، فـ3 − (−4) = 3 + 4 = 7. المعكوس الجمعي (Additive Inverse) لعدد هو ما مجموعه معه صفر.",
      "في الضرب والقسمة: إشارتان متماثلتان تعطيان موجبًا، ومختلفتان تعطيان سالبًا. (−3)(−4) = 12 و(−12)/4 = −3. السبب ليس حفظًا: الضرب في سالب يعكس الاتجاه على الخط، وعكس العكس يعيد الاتجاه الأصلي. القسمة على صفر غير معرّفة (Undefined) لأنه لا عدد يضرب في صفر فيعطي غير الصفر.",
      "ترتيب العمليات (Order of Operations) اتفاق عالمي حتى لا تختلف النتائج: الأقواس أولًا، ثم الأسس، ثم الضرب والقسمة من اليسار إلى اليمين، ثم الجمع والطرح من اليسار إلى اليمين. 2 + 3×4 = 14 لا 20، لأن الضرب قبل الجمع. Python يتبع الاتفاق نفسه تمامًا.",
      "ثلاث خصائص تحكم إعادة الترتيب: التبديل (Commutative) a+b = b+a وa×b = b×a، والتجميع (Associative) (a+b)+c = a+(b+c)، والتوزيع (Distributive) a(b+c) = ab+ac. التوزيع جسر الحساب إلى الجبر: به نفك الأقواس وبه نخرج العامل المشترك عكسيًا.",
    ],
    explanationEn: [
      "Addition is movement on the line: adding a positive moves right, a negative moves left. 5 + (−3) = 2 and −4 + (−6) = −10. Subtraction adds the opposite: a − b = a + (−b), so 3 − (−4) = 3 + 4 = 7. The additive inverse of a number is what sums with it to zero.",
      "In multiplication and division: like signs give positive, unlike signs give negative. (−3)(−4) = 12 and (−12)/4 = −3. This is not memorization: multiplying by a negative flips direction on the line, and flipping twice restores it. Division by zero is undefined because no number times zero gives a nonzero result.",
      "The order of operations is a worldwide agreement so results never differ: parentheses first, then exponents, then multiplication and division left to right, then addition and subtraction left to right. 2 + 3×4 = 14, not 20, because multiplication precedes addition. Python follows exactly the same agreement.",
      "Three properties govern rearranging: commutative a+b = b+a and a×b = b×a; associative (a+b)+c = a+(b+c); distributive a(b+c) = ab+ac. Distribution is the bridge from arithmetic to algebra: it expands parentheses and, reversed, factors out a common factor.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب تعبيرًا واحدًا بترتيبين لنرى أثر الأقواس فورًا.",
            "(1) السطر الأول يحسب 2 + 3*4 حيث * تعني الضرب في Python، فيضرب أولًا 3*4=12 ثم يجمع فيعطي 14. (2) السطر الثاني يضع أقواسًا حول الجمع فيجبره أولًا: 5*4=20. (3) السطر الثالث يطبع −3*−4 فيعطي 12 لأن سالبًا في سالب موجب. غيّر الأقواس إلى حول 3*4 ولاحظ أن النتيجة تعود 14.",
          ],
          en: [
            "Compute one expression two ways to see the effect of parentheses at once.",
            "(1) Line one computes 2 + 3*4 where * means multiply in Python: 3*4=12 first, then add, giving 14. (2) Line two parenthesizes the addition, forcing it first: 5*4=20. (3) Line three prints −3*−4 giving 12 because negative times negative is positive. Move the parentheses around 3*4 and the result returns to 14.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(2 + 3 * 4)    # الضرب قبل الجمع\nprint((2 + 3) * 4)  # الأقواس أولًا\nprint(-3 * -4)      # سالب في سالب موجب",
          explanation: {
            ar: "ترتيب العمليات وإشارة الضرب.",
            en: "Order of operations and multiplication sign.",
          },
          expectedOutput: "14\n20\n12",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قدّر قبل أن تحسب",
            en: "Tip: estimate before computing",
          },
          body: {
            ar: "2 + 3×4 قريبة من 14 لا من 200؛ التقدير السريع يكشف خطأ ترتيب أو إشارة فورًا.",
            en: "2 + 3×4 is near 14, not 200; a quick estimate exposes an order or sign error instantly.",
          },
        },
      },
      {
        title: {
          ar: "التوزيع: فك الأقواس وإخراج العامل",
          en: "Distribution: expanding and factoring",
        },
        paragraphs: {
          ar: [
            "3(x + 4) تعني ثلاث نسخ من (x+4) فتساوي 3x + 12. عدديًا: 3(10+4) = 42 و30+12 = 42. عكسيًا، 6x + 9 = 3(2x + 3) بإخراج العامل المشترك 3. الاتجاهان مهارة واحدة ستستخدمها في كل معادلة لاحقة.",
            "انتبه: التوزيع يصل إلى كل حد داخل القوس، والإشارة جزء من الحد. −2(x − 5) = −2x + 10 لا −2x − 10، لأن (−2)(−5) = +10.",
          ],
          en: [
            "3(x + 4) means three copies of (x+4), equal to 3x + 12. Numerically: 3(10+4) = 42 and 30+12 = 42. Reversed, 6x + 9 = 3(2x + 3) by factoring out the common 3. Both directions are one skill you will use in every later equation.",
            "Careful: distribution reaches every term inside, and the sign is part of the term. −2(x − 5) = −2x + 10, not −2x − 10, because (−2)(−5) = +10.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = 10\nprint(3 * (x + 4))\nprint(3 * x + 12)\nprint(-2 * (x - 5), -2 * x + 10)",
          explanation: {
            ar: "التوزيع عدديًا مع إشارة سالبة.",
            en: "Distribution numerically, including a negative sign.",
          },
          expectedOutput: "42\n42\n-10 -10",
        },
        table: {
          title: {
            ar: "قرار: ما العملية التالية؟",
            en: "Decision: which operation next?",
          },
          headers: {
            ar: ["الأولوية", "العملية", "مثال"],
            en: ["Priority", "Operation", "Example"],
          },
          rows: [
            {
              cellsAr: ["1", "الأقواس", "(2+3)×4 = 20"],
              cellsEn: ["1", "Parentheses", "(2+3)×4 = 20"],
            },
            {
              cellsAr: ["2", "الأسس", "2×3² = 18"],
              cellsEn: ["2", "Exponents", "2×3² = 18"],
            },
            {
              cellsAr: ["3", "الضرب والقسمة يسارًا ليمين", "12/3×2 = 8"],
              cellsEn: ["3", "Multiply/divide left to right", "12/3×2 = 8"],
            },
            {
              cellsAr: ["4", "الجمع والطرح يسارًا ليمين", "10−4+1 = 7"],
              cellsEn: ["4", "Add/subtract left to right", "10−4+1 = 7"],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا توزيع على الجمع في المقام",
            en: "Warning: no distributing over a sum in a denominator",
          },
          body: {
            ar: "1/(2+3) = 1/5 وليست 1/2 + 1/3؛ التوزيع للضرب على الجمع فقط.",
            en: "1/(2+3) = 1/5, not 1/2 + 1/3; distribution is multiplication over addition only.",
          },
        },
      },
      {
        title: {
          ar: "الحساب في فاتورة حقيقية",
          en: "Arithmetic in a real bill",
        },
        paragraphs: {
          ar: [
            "ثلاثة منتجات بسعر 25 وخصم 10 وشحن 15: المجموع 3×25 − 10 + 15 = 80. ترتيب العمليات هنا ليس درسًا مدرسيًا بل معنى الفاتورة: الضرب للكمية أولًا ثم الخصم والشحن. كتابة التعبير بلا أقواس صحيحة لأن الاتفاق العالمي يقرؤه كما نقصد.",
            "في البرمجة والجداول المالية الخطأ الأشهر قوس مفقود يغير الفاتورة كلها. اكتب الأقواس عندما يوضح المعنى حتى لو لم تلزم حسابيًا.",
          ],
          en: [
            "Three items at 25, a discount of 10, shipping 15: total 3×25 − 10 + 15 = 80. Order of operations here is not a school lesson but the bill's meaning: quantity multiplication first, then discount and shipping. Writing it without parentheses is correct because the worldwide agreement reads it as intended.",
            "In programming and financial sheets the commonest error is a missing parenthesis changing the whole bill. Write parentheses when they clarify meaning even if arithmetic does not require them.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "total = 3 * 25 - 10 + 15\nprint(total)\nprint(3 * (25 - 10) + 15)  # معنى مختلف: خصم لكل منتج",
          explanation: {
            ar: "فاتورة بترتيب عمليات ومعنى بديل بالأقواس.",
            en: "A bill by order of operations, and an alternative meaning with parentheses.",
          },
          expectedOutput: "80\n60",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: القسمة على صفر",
            en: "Note: division by zero",
          },
          body: {
            ar: "5/0 غير معرّفة رياضيًا وتوقف البرنامج بخطأ؛ تحقق من المقام قبل القسمة دائمًا.",
            en: "5/0 is mathematically undefined and crashes a program; always check the denominator before dividing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الجمع قبل الضرب",
          en: "Mistake: adding before multiplying",
        },
        body: {
          ar: "2 + 3×4 = 14 لا 20؛ الضرب أولًا ما لم توجد أقواس.",
          en: "2 + 3×4 = 14, not 20; multiplication first unless parentheses say otherwise.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سالب في سالب سالب",
          en: "Mistake: negative times negative is negative",
        },
        body: {
          ar: "عكس الاتجاه مرتين يعيده؛ (−3)(−4) = +12.",
          en: "Flipping direction twice restores it; (−3)(−4) = +12.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توزيع ناقص حدًا",
          en: "Mistake: distributing to only one term",
        },
        body: {
          ar: "3(x+4) = 3x+12 لا 3x+4؛ كل حد داخل القوس يُضرب.",
          en: "3(x+4) = 3x+12, not 3x+4; every term inside is multiplied.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب بترتيب العمليات",
          en: "Exercise: compute by order of operations",
        },
        prompt: {
          ar: "احسب 5 + 2×(8 − 3)² ÷ 5 خطوة خطوة ثم تحقق بـPython.",
          en: "Compute 5 + 2×(8 − 3)² ÷ 5 step by step, then check with Python.",
        },
        requirements: {
          ar: ["الأقواس ثم الأس ثم الضرب والقسمة.", "ذكر كل خطوة وسيطة."],
          en: [
            "Parentheses, then exponent, then multiply/divide.",
            "State each intermediate step.",
          ],
        },
        hint: {
          ar: "(8−3)² = 25.",
          en: "(8−3)² = 25.",
        },
        solution: {
          language: "python",
          code: "print(5 + 2 * (8 - 3) ** 2 / 5)",
          explanation: {
            ar: "5 + 2×25÷5 = 5 + 10 = 15.",
            en: "5 + 2×25÷5 = 5 + 10 = 15.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فك وأخرج عاملًا",
          en: "Exercise: expand and factor",
        },
        prompt: {
          ar: "فك −3(2x − 7) ثم أخرج العامل المشترك من 8x + 12.",
          en: "Expand −3(2x − 7), then factor the common factor from 8x + 12.",
        },
        requirements: {
          ar: ["انتباه لإشارة الحد الثاني.", "التحقق بالتعويض x = 1."],
          en: ["Mind the second term's sign.", "Check by substituting x = 1."],
        },
        hint: {
          ar: "(−3)(−7) = +21.",
          en: "(−3)(−7) = +21.",
        },
        solution: {
          language: "python",
          code: "x = 1\nprint(-3 * (2 * x - 7), -6 * x + 21)\nprint(8 * x + 12, 4 * (2 * x + 3))",
          explanation: {
            ar: "الفك −6x + 21، والإخراج 4(2x + 3).",
            en: "Expansion −6x + 21; factoring 4(2x + 3).",
          },
        },
      },
    ],
    takeawaysAr: [
      "الطرح جمع المعكوس: a − b = a + (−b).",
      "إشارتان متماثلتان في الضرب موجب، ومختلفتان سالب.",
      "الأقواس، الأسس، الضرب والقسمة، الجمع والطرح بهذا الترتيب.",
      "التوزيع a(b+c) = ab+ac يصل إلى كل حد.",
      "القسمة على صفر غير معرّفة دائمًا.",
    ],
    takeawaysEn: [
      "Subtraction adds the opposite: a − b = a + (−b).",
      "Like signs multiply positive; unlike signs negative.",
      "Parentheses, exponents, multiply/divide, add/subtract, in that order.",
      "Distribution a(b+c) = ab+ac reaches every term.",
      "Division by zero is always undefined.",
    ],
    glossary: [
      {
        term: "Signed number",
        termAr: "عدد موقّع",
        definition: {
          ar: "عدد له إشارة موجبة أو سالبة أو صفر.",
          en: "A number with a positive or negative sign, or zero.",
        },
      },
      {
        term: "Order of operations",
        termAr: "ترتيب العمليات",
        definition: {
          ar: "اتفاق أولوية الحساب: أقواس، أسس، ضرب وقسمة، جمع وطرح.",
          en: "The agreed computation priority: parentheses, exponents, multiply/divide, add/subtract.",
        },
      },
      {
        term: "Distributive property",
        termAr: "خاصية التوزيع",
        definition: {
          ar: "a(b+c) = ab + ac.",
          en: "a(b+c) = ab + ac.",
        },
      },
      {
        term: "Additive inverse",
        termAr: "معكوس جمعي",
        definition: {
          ar: "العدد الذي مجموعه مع الأصلي صفر.",
          en: "The number that sums with the original to zero.",
        },
      },
      {
        term: "Undefined",
        termAr: "غير معرّف",
        definition: {
          ar: "عملية بلا نتيجة رياضية مثل القسمة على صفر.",
          en: "An operation with no mathematical result, such as division by zero.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(10 - 2 * 3)\nprint((10 - 2) * 3)\nprint(-4 + -6, -4 * -6)",
    quiz: [
      {
        questionAr: "ما قيمة 3 + 4×2؟",
        questionEn: "What is 3 + 4×2?",
        optionsAr: ["14", "11", "24", "9"],
        optionsEn: ["14", "11", "24", "9"],
        answer: 1,
        explanationAr: "الضرب أولًا: 3 + 8 = 11.",
        explanationEn: "Multiplication first: 3 + 8 = 11.",
      },
      {
        questionAr: "ما قيمة (−6) − (−9)؟",
        questionEn: "What is (−6) − (−9)?",
        optionsAr: ["−15", "−3", "3", "15"],
        optionsEn: ["−15", "−3", "3", "15"],
        answer: 2,
        explanationAr: "طرح السالب جمع: −6 + 9 = 3.",
        explanationEn: "Subtracting a negative adds: −6 + 9 = 3.",
      },
      {
        questionAr: "فكّ −2(x − 4) يعطي؟",
        questionEn: "Expanding −2(x − 4) gives?",
        optionsAr: ["−2x − 8", "−2x − 4", "2x + 8", "−2x + 8"],
        optionsEn: ["−2x − 8", "−2x − 4", "2x + 8", "−2x + 8"],
        answer: 3,
        explanationAr: "(−2)(−4) = +8.",
        explanationEn: "(−2)(−4) = +8.",
      },
      {
        questionAr: "فاتورة: منتجان بسعر 30 وخصم إجمالي 5. التعبير الصحيح؟",
        questionEn:
          "Bill: two items at 30 with a total discount of 5. The correct expression?",
        optionsAr: ["2×30 − 5", "2×(30 − 5)", "30 − 5×2", "(2 + 30) − 5"],
        optionsEn: ["2×30 − 5", "2×(30 − 5)", "30 − 5×2", "(2 + 30) − 5"],
        answer: 0,
        explanationAr: "الخصم إجمالي لا لكل منتج، فلا أقواس حول 30−5.",
        explanationEn:
          "The discount is total, not per item, so no parentheses around 30−5.",
      },
    ],
  },
  {
    slug: "fractions-decimals-percent",
    titleAr:
      "الكسور والأعداد العشرية والنسب المئوية (Fractions, Decimals and Percent): ثلاثة وجوه لعدد واحد",
    titleEn: "Fractions, decimals, and percent: three faces of one number",
    summaryAr:
      "تتقن الكسر (Fraction) بوصفه قسمة وجزءًا من كل، والتحويل بين الكسر والعشري والنسبة المئوية (Percent)، وعمليات الكسور وتبسيطها، وهي لغة الاحتمالات والبيانات اليومية.",
    summaryEn:
      "Master the fraction as division and part of a whole, convert among fraction, decimal, and percent, and operate on and simplify fractions — the language of probability and everyday data.",
    duration: "80 دقيقة",
    source: "https://openstax.org/details/books/prealgebra-2e",
    prerequisitesAr: [
      "الدرسان السابقان: الأعداد والحساب وترتيب العمليات.",
      "القسمة بوصفها توزيعًا بالتساوي.",
    ],
    prerequisitesEn: [
      "Previous lessons: numbers, arithmetic, and order of operations.",
      "Division as equal sharing.",
    ],
    objectivesAr: [
      "قراءة الكسر بسطًا ومقامًا (Numerator and Denominator) وتفسيره قسمةً وجزءًا من كل.",
      "تبسيط كسر (Simplify) بقسمة البسط والمقام على قاسم مشترك.",
      "جمع وطرح وضرب وقسمة الكسور بلا أخطاء مقام.",
      "التحويل بين كسر وعشري ونسبة مئوية (Percent) في الاتجاهين.",
      "حساب نسبة مئوية من كمية وزيادة وتخفيض مئوي في سعر.",
    ],
    objectivesEn: [
      "Read a fraction's numerator and denominator and interpret it as division and part of a whole.",
      "Simplify a fraction by dividing numerator and denominator by a common divisor.",
      "Add, subtract, multiply, and divide fractions without denominator errors.",
      "Convert among fraction, decimal, and percent in both directions.",
      "Compute a percent of a quantity and percent increase or discount on a price.",
    ],
    explanationAr: [
      "الكسر a/b يعني a مقسومًا على b، ويعني أيضًا a جزءًا من كل مقسّم إلى b أجزاء متساوية. البسط (Numerator) في الأعلى يعدّ الأجزاء، والمقام (Denominator) في الأسفل يسمّي حجم الجزء. 3/4 ثلاثة أرباع: الكل مقسّم أربعة ونأخذ ثلاثة. المقام لا يكون صفرًا أبدًا لأن القسمة على صفر غير معرّفة.",
      "كسور مختلفة قد تساوي القيمة نفسها: 1/2 = 2/4 = 50/100. التبسيط (Simplifying) قسمة البسط والمقام على العدد نفسه، وتوسيع الكسر ضربهما في العدد نفسه، والقيمة لا تتغير لأننا ضربنا في 1 متنكرًا مثل 2/2. أبسط صورة عندما لا قاسم مشترك أكبر من 1.",
      "الجمع والطرح يحتاجان مقامًا موحدًا لأننا نجمع أجزاء من الحجم نفسه: 1/2 + 1/3 = 3/6 + 2/6 = 5/6. الضرب مباشر: (a/b)(c/d) = ac/bd. القسمة ضرب في المقلوب (Reciprocal): (a/b) ÷ (c/d) = (a/b)(d/c)، لأن السؤال «كم مرة يتسع المقسوم عليه؟».",
      "النسبة المئوية (Percent) كسر مقامه 100: 25% = 25/100 = 1/4 = 0.25. التحويل للعشري قسمة، وللمئوية ضرب في 100 مع علامة %. «20% من 150» تعني 0.20×150 = 30، وزيادة 20% تعني الضرب في 1.20، وتخفيض 20% الضرب في 0.80. هذه لغة الخصومات والفوائد والاحتمالات.",
    ],
    explanationEn: [
      "The fraction a/b means a divided by b, and also a parts of a whole split into b equal parts. The numerator on top counts the parts; the denominator below names the part size. 3/4 is three quarters: the whole split in four, take three. The denominator is never zero because division by zero is undefined.",
      "Different fractions can equal the same value: 1/2 = 2/4 = 50/100. Simplifying divides numerator and denominator by the same number; expanding multiplies them by the same number; the value is unchanged because we multiplied by a disguised 1 such as 2/2. Simplest form is when no common divisor exceeds 1.",
      "Addition and subtraction need a common denominator because we add parts of the same size: 1/2 + 1/3 = 3/6 + 2/6 = 5/6. Multiplication is direct: (a/b)(c/d) = ac/bd. Division multiplies by the reciprocal: (a/b) ÷ (c/d) = (a/b)(d/c), because the question is 'how many times does the divisor fit?'.",
      "A percent is a fraction with denominator 100: 25% = 25/100 = 1/4 = 0.25. To decimal, divide; to percent, multiply by 100 and add %. '20% of 150' means 0.20×150 = 30; a 20% increase multiplies by 1.20, a 20% discount by 0.80. This is the language of discounts, interest, and probability.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب ثلاثة أرباع بثلاث صور ونرى أنها عدد واحد.",
            "(1) السطر الأول يقسم 3 على 4 فيطبع 0.75. (2) السطر الثاني يضرب في 100 فيطبع 75.0 وهي النسبة المئوية. (3) السطر الثالث يستخدم Fraction من مكتبة fractions فيبسّط 6/8 تلقائيًا إلى 3/4. جرّب 1/3 ولاحظ العشري المتكرر 0.333... فبعض الكسور لا تنتهي عشريًا.",
          ],
          en: [
            "Compute three quarters in three forms and see one number.",
            "(1) Line one divides 3 by 4, printing 0.75. (2) Line two multiplies by 100, printing 75.0, the percent. (3) Line three uses Fraction from the fractions library, simplifying 6/8 automatically to 3/4. Try 1/3 and notice the repeating decimal 0.333...: some fractions never terminate as decimals.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(3 / 4)          # كسر إلى عشري\nprint(3 / 4 * 100)    # إلى نسبة مئوية\nfrom fractions import Fraction\nprint(Fraction(6, 8))  # تبسيط تلقائي",
          explanation: {
            ar: "كسر وعشري ومئوية وتبسيط.",
            en: "Fraction, decimal, percent, and simplification.",
          },
          expectedOutput: "0.75\n75.0\n3/4",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احفظ الكسور الشهيرة",
            en: "Tip: memorize the famous fractions",
          },
          body: {
            ar: "1/2=50%، 1/4=25%، 1/5=20%، 1/8=12.5%، 1/3≈33.3%؛ تسرّع كل حساب يومي.",
            en: "1/2=50%, 1/4=25%, 1/5=20%, 1/8=12.5%, 1/3≈33.3%; they speed every daily computation.",
          },
        },
      },
      {
        title: {
          ar: "عمليات الكسور خطوة خطوة",
          en: "Fraction operations step by step",
        },
        paragraphs: {
          ar: [
            "مثال محلول: 2/3 + 1/4. المقام الموحد 12: 8/12 + 3/12 = 11/12. ومثال ضرب: (2/3)(3/5) = 6/15 = 2/5 بعد التبسيط، ولاحظ اختصار 3 مع 3 قبل الضرب. ومثال قسمة: (3/4) ÷ (1/2) = (3/4)(2/1) = 6/4 = 3/2، أي يتسع النصف في ثلاثة الأرباع مرة ونصفًا.",
            "قاعدة ذهبية: لا تجمع البسطين والمقامين أبدًا؛ 1/2 + 1/3 ليست 2/5 لأن أجزاء النصف أكبر من أجزاء الثلث. وحّد حجم الجزء أولًا ثم عدّ.",
          ],
          en: [
            "Worked example: 2/3 + 1/4. Common denominator 12: 8/12 + 3/12 = 11/12. Multiplication: (2/3)(3/5) = 6/15 = 2/5 after simplifying; note cancelling 3 with 3 before multiplying. Division: (3/4) ÷ (1/2) = (3/4)(2/1) = 6/4 = 3/2: a half fits into three quarters one and a half times.",
            "Golden rule: never add numerators and denominators; 1/2 + 1/3 is not 2/5 because half-parts are bigger than third-parts. Unify the part size first, then count.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from fractions import Fraction\nprint(Fraction(2, 3) + Fraction(1, 4))\nprint(Fraction(2, 3) * Fraction(3, 5))\nprint(Fraction(3, 4) / Fraction(1, 2))",
          explanation: {
            ar: "جمع وضرب وقسمة كسور بنتائج مبسطة.",
            en: "Adding, multiplying, and dividing fractions with simplified results.",
          },
          expectedOutput: "11/12\n2/5\n3/2",
        },
        table: {
          title: {
            ar: "قرار: أي صورة لهذا الموقف؟",
            en: "Decision: which form for this situation?",
          },
          headers: {
            ar: ["الموقف", "الصورة الأنسب", "مثال"],
            en: ["Situation", "Best form", "Example"],
          },
          rows: [
            {
              cellsAr: ["وصفة طبخ", "كسر", "3/4 كوب"],
              cellsEn: ["A recipe", "Fraction", "3/4 cup"],
            },
            {
              cellsAr: ["قياس وحساب برمجي", "عشري", "0.75 متر"],
              cellsEn: ["Measurement and code", "Decimal", "0.75 m"],
            },
            {
              cellsAr: ["خصم واحتمال للجمهور", "مئوية", "خصم 25%"],
              cellsEn: [
                "Discount and public probability",
                "Percent",
                "25% off",
              ],
            },
            {
              cellsAr: ["مقارنة دقيقة بلا تقريب", "كسر مبسط", "11/12"],
              cellsEn: [
                "Exact comparison, no rounding",
                "Simplified fraction",
                "11/12",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: جمع البسطين والمقامين",
            en: "Warning: adding numerators and denominators",
          },
          body: {
            ar: "1/2 + 1/2 = 1 لا 2/4؛ اختبر أي قاعدة على مثال تعرف جوابه.",
            en: "1/2 + 1/2 = 1, not 2/4; test any rule on an example whose answer you know.",
          },
        },
      },
      {
        title: {
          ar: "النسب المئوية في السعر والبيانات",
          en: "Percent in prices and data",
        },
        paragraphs: {
          ar: [
            "سعر 200 وخصم 15%: تدفع 85% أي 0.85×200 = 170. ثم ضريبة 10% على 170 تصبح 187. لاحظ أن خصم 15% ثم زيادة 10% لا يساوي خصم 5% لأن كل نسبة تعمل على قاعدة مختلفة. في البيانات: 45 ناجحًا من 60 يعني 75%، وهي نسبة سنسميها احتمالًا تجريبيًا لاحقًا.",
            "سؤال «ما القاعدة؟» قبل أي نسبة مئوية: 20% من ماذا؟ نصف أخطاء النسب المئوية قاعدة خاطئة لا حساب خاطئ.",
          ],
          en: [
            "Price 200 with 15% off: you pay 85%, i.e. 0.85×200 = 170. Then 10% tax on 170 gives 187. Note 15% off then 10% up is not 5% off, because each percent acts on a different base. In data: 45 passes out of 60 is 75%, a ratio we later call experimental probability.",
            "Ask 'percent of what?' before any percent computation: half of percent errors are a wrong base, not wrong arithmetic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "price = 200\nafter_discount = price * 0.85\nprint(after_discount)\nprint(after_discount * 1.10)  # بعد ضريبة 10%\nprint(45 / 60 * 100)          # نسبة ناجحين",
          explanation: {
            ar: "خصم ثم ضريبة ونسبة نجاح.",
            en: "Discount then tax, and a pass rate.",
          },
          expectedOutput: "170.0\n187.00000000000003\n75.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: زيادة 100% تعني الضعف",
            en: "Note: a 100% increase means double",
          },
          body: {
            ar: "من 50 إلى 100 زيادة 100%، ومن 100 إلى 50 نقصان 50%؛ القاعدة تختلف فتختلف النسبة.",
            en: "From 50 to 100 is +100%; from 100 to 50 is −50%; the base differs, so the percent differs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع كسور بلا مقام موحد",
          en: "Mistake: adding fractions without a common denominator",
        },
        body: {
          ar: "1/2 + 1/3 = 5/6 لا 2/5؛ وحّد حجم الجزء أولًا.",
          en: "1/2 + 1/3 = 5/6, not 2/5; unify part size first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: 0.5% تعني النصف",
          en: "Mistake: 0.5% means a half",
        },
        body: {
          ar: "النصف 50%؛ أما 0.5% فهي 0.005 أي نصف في المئة.",
          en: "A half is 50%; 0.5% is 0.005, half of one percent.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خصم ثم زيادة بالنسبة نفسها يعيد السعر",
          en: "Mistake: discount then same-percent increase restores the price",
        },
        body: {
          ar: "100 بخصم 10% تصبح 90، وزيادة 10% عليها 99 لا 100؛ القاعدة تغيرت.",
          en: "100 with 10% off is 90; +10% on that is 99, not 100; the base changed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عمليات كسور",
          en: "Exercise: fraction operations",
        },
        prompt: {
          ar: "احسب 5/6 − 1/4 و(4/5) ÷ (2/15) مبسطًا، وتحقق بـPython.",
          en: "Compute 5/6 − 1/4 and (4/5) ÷ (2/15) simplified, checking with Python.",
        },
        requirements: {
          ar: ["مقام موحد للطرح.", "قلب المقسوم عليه في القسمة."],
          en: [
            "Common denominator for subtraction.",
            "Flip the divisor when dividing.",
          ],
        },
        hint: {
          ar: "المقام الموحد 12، والمقلوب 15/2.",
          en: "Common denominator 12; reciprocal 15/2.",
        },
        solution: {
          language: "python",
          code: "from fractions import Fraction\nprint(Fraction(5, 6) - Fraction(1, 4))\nprint(Fraction(4, 5) / Fraction(2, 15))",
          explanation: {
            ar: "الطرح 7/12، والقسمة 6.",
            en: "Subtraction 7/12; division 6.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خصم وضريبة",
          en: "Exercise: discount and tax",
        },
        prompt: {
          ar: "منتج بسعر 80، خصم 25% ثم ضريبة 5% على السعر بعد الخصم. كم تدفع؟",
          en: "An item costs 80, with 25% off then 5% tax on the discounted price. What do you pay?",
        },
        requirements: {
          ar: ["الضرب في 0.75 ثم في 1.05.", "ذكر قاعدة كل نسبة."],
          en: ["Multiply by 0.75 then by 1.05.", "State each percent's base."],
        },
        hint: {
          ar: "80×0.75 = 60.",
          en: "80×0.75 = 60.",
        },
        solution: {
          language: "python",
          code: "print(80 * 0.75 * 1.05)",
          explanation: {
            ar: "تدفع 63: الخصم على 80 والضريبة على 60.",
            en: "You pay 63: discount on 80, tax on 60.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الكسر قسمة وجزء من كل؛ المقام حجم الجزء والبسط عدده.",
      "التبسيط والتوسيع ضرب أو قسمة في 1 متنكر.",
      "الجمع يحتاج مقامًا موحدًا؛ الضرب مباشر؛ القسمة ضرب في المقلوب.",
      "المئوية كسر مقامه 100: 25% = 0.25 = 1/4.",
      "قبل أي نسبة اسأل: نسبة من ماذا؟",
    ],
    takeawaysEn: [
      "A fraction is division and part of a whole; denominator is part size, numerator the count.",
      "Simplifying and expanding multiply or divide by a disguised 1.",
      "Addition needs a common denominator; multiplication is direct; division multiplies by the reciprocal.",
      "Percent is a fraction over 100: 25% = 0.25 = 1/4.",
      "Before any percent, ask: percent of what?",
    ],
    glossary: [
      {
        term: "Fraction",
        termAr: "كسر",
        definition: {
          ar: "a/b: قسمة a على b وجزء من كل.",
          en: "a/b: a divided by b, part of a whole.",
        },
      },
      {
        term: "Numerator",
        termAr: "بسط",
        definition: {
          ar: "العدد الأعلى الذي يعدّ الأجزاء.",
          en: "The top number counting the parts.",
        },
      },
      {
        term: "Denominator",
        termAr: "مقام",
        definition: {
          ar: "العدد الأسفل الذي يسمّي حجم الجزء.",
          en: "The bottom number naming the part size.",
        },
      },
      {
        term: "Reciprocal",
        termAr: "مقلوب",
        definition: {
          ar: "قلب الكسر: مقلوب a/b هو b/a.",
          en: "The flipped fraction: reciprocal of a/b is b/a.",
        },
      },
      {
        term: "Percent",
        termAr: "نسبة مئوية",
        definition: {
          ar: "جزء من مئة، يكتب بعلامة %.",
          en: "Parts per hundred, written with %.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "from fractions import Fraction\nprint(Fraction(1, 2) + Fraction(1, 3))\nprint(0.2 * 150)",
    quiz: [
      {
        questionAr: "ما قيمة 1/2 + 1/4؟",
        questionEn: "What is 1/2 + 1/4?",
        optionsAr: ["2/6", "1/8", "3/4", "2/4"],
        optionsEn: ["2/6", "1/8", "3/4", "2/4"],
        answer: 2,
        explanationAr: "2/4 + 1/4 = 3/4.",
        explanationEn: "2/4 + 1/4 = 3/4.",
      },
      {
        questionAr: "سعر 120 بعد خصم 25% يصبح؟",
        questionEn: "A price of 120 after 25% off becomes?",
        optionsAr: ["95", "30", "100", "90"],
        optionsEn: ["95", "30", "100", "90"],
        answer: 3,
        explanationAr: "تدفع 75%: 0.75×120 = 90.",
        explanationEn: "You pay 75%: 0.75×120 = 90.",
      },
      {
        questionAr: "أي كسر يساوي 0.6؟",
        questionEn: "Which fraction equals 0.6?",
        optionsAr: ["3/5", "6/100", "1/6", "6/5"],
        optionsEn: ["3/5", "6/100", "1/6", "6/5"],
        answer: 0,
        explanationAr: "0.6 = 6/10 = 3/5.",
        explanationEn: "0.6 = 6/10 = 3/5.",
      },
      {
        questionAr: "كم مرة يتسع 1/4 في 2؟ أي 2 ÷ (1/4)؟",
        questionEn: "How many quarters fit in 2, i.e. 2 ÷ (1/4)?",
        optionsAr: ["1/2", "8", "2", "4"],
        optionsEn: ["1/2", "8", "2", "4"],
        answer: 1,
        explanationAr: "2 × 4 = 8 أرباع في الوحدتين.",
        explanationEn: "2 × 4 = 8 quarters in two units.",
      },
    ],
  },
  {
    slug: "ratios-rates-proportions-units",
    titleAr:
      "النسب والمعدلات والتناسب والوحدات (Ratios, Rates, Proportions and Units): مقارنة عادلة بين كميتين",
    titleEn:
      "Ratios, rates, proportions, and units: fair comparison of two quantities",
    summaryAr:
      "تفرّق بين النسبة (Ratio) والمعدل (Rate) ومعدل الوحدة (Unit Rate)، وتحل التناسب (Proportion) بالضرب التبادلي، وتحوّل الوحدات (Unit Conversion) بلا أخطاء، وهي أدوات السرعة والكثافة وتطبيع البيانات.",
    summaryEn:
      "Distinguish ratio, rate, and unit rate, solve proportions by cross-multiplication, and convert units without errors — the tools of speed, density, and data normalization.",
    duration: "75 دقيقة",
    source: "https://www.khanacademy.org/math/pre-algebra",
    prerequisitesAr: [
      "الدرس السابق: الكسور والنسب المئوية.",
      "الضرب والقسمة بأعداد عشرية بسيطة.",
    ],
    prerequisitesEn: [
      "Previous lesson: fractions and percent.",
      "Multiplying and dividing simple decimals.",
    ],
    objectivesAr: [
      "كتابة نسبة (Ratio) وتبسيطها وتفسيرها جزءًا إلى جزء وجزءًا إلى كل.",
      "حساب معدل الوحدة (Unit Rate) والمقارنة العادلة بين عرضين.",
      "حل تناسب (Proportion) بالضرب التبادلي (Cross Multiplication).",
      "تحويل الوحدات (Unit Conversion) بضرب كسور تساوي واحدًا.",
      "استخدام المعدلات في سرعة وكثافة واستهلاك ونمو.",
    ],
    objectivesEn: [
      "Write and simplify a ratio and interpret it part-to-part and part-to-whole.",
      "Compute a unit rate and compare two offers fairly.",
      "Solve a proportion by cross-multiplication.",
      "Convert units by multiplying by fractions equal to one.",
      "Use rates in speed, density, consumption, and growth.",
    ],
    explanationAr: [
      "النسبة (Ratio) مقارنة بين كميتين بالقسمة: نسبة الطلاب إلى الطالبات 12:18 تُبسّط إلى 2:3 بقسمة الطرفين على 6. انتبه للفرق بين جزء إلى جزء (2:3) وجزء إلى كل: الطلاب 2 من كل 5 أي 40%. الخلط بينهما خطأ إحصائي شهير.",
      "المعدل (Rate) نسبة بين وحدتين مختلفتين: 240 كيلومترًا في 3 ساعات. معدل الوحدة (Unit Rate) يجعل المقام واحدًا: 80 كم/ساعة. به نقارن بعدل: عبوة 500غ بسعر 10 (2 لكل 100غ) أرخص من 300غ بسعر 7.5 (2.5 لكل 100غ) رغم أن سعرها الإجمالي أعلى.",
      "التناسب (Proportion) مساواة نسبتين: a/b = c/d، وحلّه بالضرب التبادلي ad = bc لأن ضرب الطرفين في bd يزيل المقامين. وصفة لأربعة أشخاص فيها 300غ دقيق؛ لعشرة أشخاص: 300/4 = x/10 فـx = 750غ. التناسب يفترض علاقة خطية عبر الصفر؛ إن وجدت كلفة ثابتة فليس تناسبًا نقيًا.",
      "تحويل الوحدات ضرب في كسر يساوي واحدًا: 2.5 ساعة × (60 دقيقة/1 ساعة) = 150 دقيقة، والوحدات تختصر كالعوامل. اكتب الوحدة بجانب كل عدد دائمًا؛ نصف كوارث الهندسة والبيانات وحدات مختلطة صامتة.",
    ],
    explanationEn: [
      "A ratio compares two quantities by division: students to teachers 12:18 simplifies to 2:3 dividing both sides by 6. Mind part-to-part (2:3) versus part-to-whole: students are 2 of every 5, i.e. 40%. Confusing them is a famous statistical error.",
      "A rate is a ratio between different units: 240 kilometers in 3 hours. The unit rate makes the denominator one: 80 km/h. It enables fair comparison: a 500g pack at 10 (2 per 100g) is cheaper than 300g at 7.5 (2.5 per 100g) despite the higher total price.",
      "A proportion equates two ratios: a/b = c/d, solved by cross-multiplication ad = bc because multiplying both sides by bd clears denominators. A recipe for four uses 300g flour; for ten: 300/4 = x/10 so x = 750g. Proportion assumes a linear relation through zero; with a fixed cost it is not pure proportion.",
      "Unit conversion multiplies by a fraction equal to one: 2.5 hours × (60 minutes/1 hour) = 150 minutes, and units cancel like factors. Always write the unit beside every number; half of engineering and data disasters are silently mixed units.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نقارن عبوتين بمعدل الوحدة لنعرف الأرخص فعلًا.",
            "(1) السطر الأول يحسب سعر 100غ من العبوة الأولى: 10 مقسومًا على 5 مئات غرام فيعطي 2.0. (2) السطر الثاني يحسب الثانية: 7.5 على 3 فيعطي 2.5. (3) السطر الثالث يطبع المقارنة True لأن الأولى أرخص لكل وحدة. غيّر سعر الثانية إلى 5.4 وستنقلب النتيجة.",
          ],
          en: [
            "Compare two packs by unit rate to find the truly cheaper one.",
            "(1) Line one computes price per 100g of pack one: 10 divided by 5 hundreds of grams gives 2.0. (2) Line two computes pack two: 7.5 over 3 gives 2.5. (3) Line three prints the comparison True because pack one is cheaper per unit. Change pack two's price to 5.4 and the result flips.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "pack_a = 10 / 5    # سعر كل 100غ في عبوة 500غ\npack_b = 7.5 / 3   # سعر كل 100غ في عبوة 300غ\nprint(pack_a, pack_b)\nprint(pack_a < pack_b)",
          explanation: {
            ar: "معدل وحدة لمقارنة سعرين.",
            en: "Unit rates comparing two prices.",
          },
          expectedOutput: "2.0 2.5\nTrue",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وحّد المقام قبل الحكم",
            en: "Tip: unify the denominator before judging",
          },
          body: {
            ar: "أي مقارنة بين كميات مختلفة الحجم تبدأ بمعدل الوحدة؛ السعر الإجمالي وحده يخدع.",
            en: "Any comparison across different sizes starts with the unit rate; total price alone deceives.",
          },
        },
      },
      {
        title: {
          ar: "التناسب والضرب التبادلي",
          en: "Proportion and cross-multiplication",
        },
        paragraphs: {
          ar: [
            "مثال محلول: سيارة تستهلك 8 لترات لكل 100 كم، كم تستهلك في 350 كم؟ التناسب 8/100 = x/350، والضرب التبادلي 100x = 2800 فـx = 28 لترًا. تحقق بالمعنى: 350 هي 3.5 ضعف 100، و8×3.5 = 28. الطريقتان متفقتان لأن التناسب علاقة خطية.",
            "احذر التناسب الزائف: أجرة تاكسي تبدأ بعدّاد ثابت 5 ثم 2 لكل كم ليست تناسبًا؛ مضاعفة المسافة لا تضاعف الأجرة. وجود حد ثابت يعني معادلة خطية لا نسبة، وسنبنيها في درس المعادلات.",
          ],
          en: [
            "Worked example: a car uses 8 liters per 100 km; how much for 350 km? Proportion 8/100 = x/350, cross-multiply 100x = 2800, x = 28 liters. Check by meaning: 350 is 3.5 times 100, and 8×3.5 = 28. Both methods agree because proportion is a linear relation.",
            "Beware false proportion: a taxi fare starting at a fixed 5 plus 2 per km is not a proportion; doubling distance does not double fare. A fixed term means a linear equation, not a ratio — we build that in the equations lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = 8 * 350 / 100  # ضرب تبادلي: 100x = 8*350\nprint(x)\nprint(8 * 3.5)     # تحقق بالمعنى",
          explanation: {
            ar: "حل تناسب استهلاك وقود.",
            en: "Solving a fuel-consumption proportion.",
          },
          expectedOutput: "28.0\n28.0",
        },
        table: {
          title: {
            ar: "قرار: نسبة أم معدل أم تناسب؟",
            en: "Decision: ratio, rate, or proportion?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "مثال"],
            en: ["Question", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: ["كيف تقارن كميتان؟", "نسبة", "12:18 = 2:3"],
              cellsEn: [
                "How do two quantities compare?",
                "Ratio",
                "12:18 = 2:3",
              ],
            },
            {
              cellsAr: ["كم لكل وحدة واحدة؟", "معدل وحدة", "80 كم/ساعة"],
              cellsEn: ["How much per one unit?", "Unit rate", "80 km/h"],
            },
            {
              cellsAr: ["كم يقابل كمية جديدة؟", "تناسب", "8/100 = x/350"],
              cellsEn: [
                "What matches a new quantity?",
                "Proportion",
                "8/100 = x/350",
              ],
            },
            {
              cellsAr: [
                "كيف أغيّر الوحدة؟",
                "تحويل وحدات",
                "2.5 س × 60 = 150 د",
              ],
              cellsEn: [
                "How do I change units?",
                "Unit conversion",
                "2.5 h × 60 = 150 min",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: جزء إلى جزء أم جزء إلى كل؟",
            en: "Warning: part-to-part or part-to-whole?",
          },
          body: {
            ar: "نسبة 2:3 تعني 2 من 5 أي 40% لا 66%؛ حدّد نوع النسبة قبل تحويلها لمئوية.",
            en: "A 2:3 ratio means 2 of 5, i.e. 40%, not 66%; identify the ratio type before converting to percent.",
          },
        },
      },
      {
        title: {
          ar: "الوحدات في السرعة والبيانات",
          en: "Units in speed and data",
        },
        paragraphs: {
          ar: [
            "سرعة 90 كم/ساعة بالمتر/ثانية: 90×1000/3600 = 25 م/ث. القاعدة المختصرة القسمة على 3.6. في البيانات: تطبيع عمود رواتب بعملات مختلفة قبل أي متوسط هو تحويل وحدات، ونسيانه يفسد النموذج كله بصمت.",
            "اكتب الوحدة في اسم المتغير في الكود: speed_kmh وprice_usd. الاسم الجيد وثيقة لا تخطئ.",
          ],
          en: [
            "Speed 90 km/h in meters per second: 90×1000/3600 = 25 m/s. The shortcut divides by 3.6. In data: normalizing a salary column across currencies before any average is unit conversion, and forgetting it silently corrupts the whole model.",
            "Put the unit in the variable name in code: speed_kmh, price_usd. A good name is documentation that cannot lie.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "speed_kmh = 90\nspeed_ms = speed_kmh * 1000 / 3600\nprint(speed_ms)\nprint(speed_kmh / 3.6)  # اختصار",
          explanation: {
            ar: "تحويل سرعة بين وحدتين.",
            en: "Converting speed between units.",
          },
          expectedOutput: "25.0\n25.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الكثافة معدل",
            en: "Note: density is a rate",
          },
          body: {
            ar: "الكثافة كتلة لكل حجم، والضغط قوة لكل مساحة؛ معدلات الوحدة في قلب الفيزياء والهندسة.",
            en: "Density is mass per volume and pressure force per area; unit rates sit at the heart of physics and engineering.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة أسعار إجمالية لأحجام مختلفة",
          en: "Mistake: comparing total prices across sizes",
        },
        body: {
          ar: "الأرخص إجمالًا قد يكون الأغلى لكل وحدة؛ احسب معدل الوحدة.",
          en: "The cheaper total may be dearer per unit; compute the unit rate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تناسب مع كلفة ثابتة",
          en: "Mistake: proportion with a fixed cost",
        },
        body: {
          ar: "وجود حد ثابت يكسر التناسب؛ استخدم معادلة خطية.",
          en: "A fixed term breaks proportion; use a linear equation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط الوحدات صامتًا",
          en: "Mistake: silently mixing units",
        },
        body: {
          ar: "جمع كيلومترات إلى أميال بلا تحويل خطأ لا يظهر في الرقم؛ اكتب الوحدات.",
          en: "Adding kilometers to miles without converting is an error invisible in the number; write units.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وصفة متناسبة",
          en: "Exercise: proportional recipe",
        },
        prompt: {
          ar: "وصفة لستة أشخاص تحتاج 450غ أرز. كم تحتاج لتسعة؟ وكم لكل شخص؟",
          en: "A recipe for six needs 450g rice. How much for nine? And per person?",
        },
        requirements: {
          ar: ["معدل وحدة لكل شخص أولًا.", "ضرب في تسعة والتحقق بالتناسب."],
          en: [
            "Unit rate per person first.",
            "Multiply by nine and verify by proportion.",
          ],
        },
        hint: {
          ar: "450/6 = 75غ للشخص.",
          en: "450/6 = 75g per person.",
        },
        solution: {
          language: "python",
          code: "per_person = 450 / 6\nprint(per_person)\nprint(per_person * 9)",
          explanation: {
            ar: "75غ للشخص و675غ لتسعة.",
            en: "75g per person and 675g for nine.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أي عرض أرخص؟",
          en: "Exercise: which offer is cheaper?",
        },
        prompt: {
          ar: "عرض أ: 12 قلمًا بسعر 9. عرض ب: 20 قلمًا بسعر 14. قارن بمعدل الوحدة.",
          en: "Offer A: 12 pens for 9. Offer B: 20 pens for 14. Compare by unit rate.",
        },
        requirements: {
          ar: ["سعر القلم الواحد في كل عرض.", "حكم مع تعليل."],
          en: ["Price per pen in each offer.", "A justified verdict."],
        },
        hint: {
          ar: "9/12 = 0.75.",
          en: "9/12 = 0.75.",
        },
        solution: {
          language: "python",
          code: "print(9 / 12)\nprint(14 / 20)",
          explanation: {
            ar: "ب أرخص: 0.70 مقابل 0.75 للقلم.",
            en: "B is cheaper: 0.70 versus 0.75 per pen.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النسبة مقارنة بالقسمة وتُبسّط كالكسر.",
      "معدل الوحدة يجعل المقام واحدًا لمقارنة عادلة.",
      "التناسب a/b = c/d يُحل بالضرب التبادلي ad = bc.",
      "الكلفة الثابتة تكسر التناسب النقي.",
      "تحويل الوحدات ضرب في كسر يساوي واحدًا مع اختصار الوحدات.",
    ],
    takeawaysEn: [
      "A ratio compares by division and simplifies like a fraction.",
      "The unit rate makes the denominator one for fair comparison.",
      "A proportion a/b = c/d solves by cross-multiplication ad = bc.",
      "A fixed cost breaks pure proportion.",
      "Unit conversion multiplies by a fraction equal to one, cancelling units.",
    ],
    glossary: [
      {
        term: "Ratio",
        termAr: "نسبة",
        definition: {
          ar: "مقارنة كميتين بالقسمة تكتب a:b.",
          en: "Comparison of two quantities by division, written a:b.",
        },
      },
      {
        term: "Rate",
        termAr: "معدل",
        definition: {
          ar: "نسبة بين وحدتين مختلفتين.",
          en: "A ratio between different units.",
        },
      },
      {
        term: "Unit rate",
        termAr: "معدل وحدة",
        definition: {
          ar: "معدل مقامه وحدة واحدة.",
          en: "A rate whose denominator is one unit.",
        },
      },
      {
        term: "Proportion",
        termAr: "تناسب",
        definition: {
          ar: "مساواة نسبتين a/b = c/d.",
          en: "Equality of two ratios a/b = c/d.",
        },
      },
      {
        term: "Unit conversion",
        termAr: "تحويل وحدات",
        definition: {
          ar: "تغيير وحدة القياس بضرب في كسر يساوي واحدًا.",
          en: "Changing measurement unit by multiplying by a fraction equal to one.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(240 / 3)        # كم/ساعة\nprint(2.5 * 60)       # دقائق\nprint(12 / 18)        # نسبة مبسطة عشريًا",
    quiz: [
      {
        questionAr: "سيارة تقطع 300 كم في 4 ساعات. سرعتها المتوسطة؟",
        questionEn: "A car travels 300 km in 4 hours. Its average speed?",
        optionsAr: [
          "1200 كم/ساعة",
          "0.013 كم/ساعة",
          "304 كم/ساعة",
          "75 كم/ساعة",
        ],
        optionsEn: ["1200 km/h", "0.013 km/h", "304 km/h", "75 km/h"],
        answer: 3,
        explanationAr: "معدل الوحدة 300/4 = 75.",
        explanationEn: "Unit rate 300/4 = 75.",
      },
      {
        questionAr: "نسبة عصير إلى ماء 1:4. نسبة العصير من الكل؟",
        questionEn: "Juice-to-water ratio 1:4. Juice share of the whole?",
        optionsAr: ["20%", "25%", "40%", "80%"],
        optionsEn: ["20%", "25%", "40%", "80%"],
        answer: 0,
        explanationAr: "جزء من خمسة أجزاء: 1/5 = 20%.",
        explanationEn: "One part of five: 1/5 = 20%.",
      },
      {
        questionAr: "إذا كان 3/5 = x/20 فما x؟",
        questionEn: "If 3/5 = x/20, what is x?",
        optionsAr: ["15", "12", "10", "18"],
        optionsEn: ["15", "12", "10", "18"],
        answer: 1,
        explanationAr: "الضرب التبادلي: 5x = 60 فـx = 12.",
        explanationEn: "Cross-multiply: 5x = 60, x = 12.",
      },
      {
        questionAr:
          "أجرة تبدأ بـ5 ثابتة ثم 2 لكل كم. أجرة 10 كم وأجرة 20 كم علاقتهما؟",
        questionEn:
          "A fare starts at fixed 5 plus 2 per km. How do 10 km and 20 km fares relate?",
        optionsAr: [
          "20 و40: الضعف تمامًا",
          "25 و50: الضعف تمامًا",
          "25 و45: ليست الضعف لوجود الثابت",
          "15 و25: فرق ثابت فقط",
        ],
        optionsEn: [
          "20 and 40: exactly double",
          "25 and 50: exactly double",
          "25 and 45: not double, due to the fixed part",
          "15 and 25: fixed difference only",
        ],
        answer: 2,
        explanationAr: "5+20=25 و5+40=45؛ الثابت يمنع التناسب.",
        explanationEn:
          "5+20=25 and 5+40=45; the fixed part prevents proportion.",
      },
    ],
  },
];
