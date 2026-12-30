import type { CourseLesson } from "@/data/course-types";

/** الأساسيات الرياضية — الوحدة 3 (الأسس واللوغاريتمات والمتتاليات والمنطق والمجموعات)، الجزء 2. */
export const mathFoundationsUnit3LessonsPart2: CourseLesson[] = [
  {
    slug: "sets-venn-counting-intro",
    titleAr:
      "مدخل المجموعات ومخططات فن والعدّ (Sets, Venn Diagrams and Counting): تجميع بلا تكرار",
    titleEn:
      "Introduction to sets, Venn diagrams, and counting: grouping without repetition",
    summaryAr:
      "تعرّف المجموعة (Set) وعناصرها والجزئية منها، وتجري الاتحاد والتقاطع والفرق والمتممة (Union, Intersection, Difference, Complement)، وتمثلها بمخطط فن (Venn Diagram)، وتعدّ بمبدأ الجمع والضرب، مدخلًا للاحتمالات وقواعد البيانات.",
    summaryEn:
      "Define sets, elements, and subsets; perform union, intersection, difference, and complement; represent them with Venn diagrams; and count by addition and multiplication principles — an entry to probability and databases.",
    duration: "80 دقيقة",
    source: "https://www.khanacademy.org/math/statistics-probability",
    prerequisitesAr: [
      "الدرس السابق: المنطق وروابطه، وقبله الفترات والمتباينات.",
      "تصنيف أشياء بصفات واضحة.",
    ],
    prerequisitesEn: [
      "Previous lesson: logic and connectives; before it, intervals and inequalities.",
      "Classifying objects by clear properties.",
    ],
    objectivesAr: [
      "كتابة مجموعة بذكر عناصرها أو بصفة مميزة وتمييز العضوية ∈ والجزئية ⊆.",
      "إجراء الاتحاد والتقاطع والفرق والمتممة (Union, Intersection, Difference, Complement).",
      "تمثيل عمليتين بمخطط فن (Venn Diagram) وقراءة المناطق.",
      "عدّ عناصر اتحاد بمبدأ الشمول والاستبعاد (Inclusion-Exclusion).",
      "العدّ بمبدأي الجمع والضرب (Addition and Multiplication Principles) في اختيارات بسيطة.",
    ],
    objectivesEn: [
      "Write a set by listing elements or by a defining property; distinguish membership ∈ and subset ⊆.",
      "Perform union, intersection, difference, and complement.",
      "Represent two operations with a Venn diagram and read its regions.",
      "Count union elements by inclusion-exclusion.",
      "Count with addition and multiplication principles in simple choices.",
    ],
    explanationAr: [
      "المجموعة (Set) تجميع محدد من أشياء متميزة تسمى عناصر (Elements) بلا تكرار ولا ترتيب مهم: A = {2, 4, 6} أو بصفة A = {x | x عدد زوجي موجب أصغر من 8}. العضوية 4 ∈ A واللعضوية 5 ∉ A، والجزئية (Subset) B ⊆ A إذا كل عنصر في B داخل A. المجموعة الخالية ∅ بلا عناصر، والشاملة U كل ما نناقشه.",
      "العمليات: الاتحاد A ∪ B عناصر في أي منهما، والتقاطع A ∩ B عناصر في كليهما، والفرق A − B في A لا B، والمتممة A' في الشاملة لا A. تقابل منطقيًا: الاتحاد فصل ∨، والتقاطع وصل ∧، والمتممة نفي ¬. مخطط فن (Venn Diagram) دوائر متداخلة مناطقها هي هذه العمليات مرسومة.",
      "عدد عناصر مجموعة منتهية |A| يسمى قدرها (Cardinality). مبدأ الشمول والاستبعاد (Inclusion-Exclusion): |A ∪ B| = |A| + |B| − |A ∩ B| لأن المشترك عُدّ مرتين. 30 طالبًا يدرسون رياضيات و20 فيزياء و12 كليهما: من يدرس أيًا منهما 30 + 20 − 12 = 38.",
      "مبدأ الجمع (Addition Principle): اختيارات متنافية تُجمع. ومبدأ الضرب (Multiplication Principle): مراحل متتالية تُضرب: قميص من 4 وبنطال من 3 يعطيان 12 طقمًا. العدّ المنظم بلا سرد كامل أساس الاحتمالات: احتمال حدث نسبة عدد حالاته إلى كل الحالات المتساوية.",
    ],
    explanationEn: [
      "A set is a definite collection of distinct objects called elements, with no repetition and no meaningful order: A = {2, 4, 6} or by property A = {x | x is a positive even number below 8}. Membership 4 ∈ A, non-membership 5 ∉ A; subset B ⊆ A if every element of B is in A. The empty set ∅ has no elements; the universal set U is everything under discussion.",
      "Operations: union A ∪ B elements in either; intersection A ∩ B in both; difference A − B in A not B; complement A' in the universe not A. Logically they match disjunction ∨, conjunction ∧, and negation ¬. A Venn diagram draws overlapping circles whose regions are exactly these operations.",
      "A finite set's element count |A| is its cardinality. Inclusion-exclusion: |A ∪ B| = |A| + |B| − |A ∩ B| because the overlap was counted twice. 30 students study math, 20 physics, 12 both: studying either is 30 + 20 − 12 = 38.",
      "Addition principle: mutually exclusive choices add. Multiplication principle: sequential stages multiply: a shirt from 4 and trousers from 3 give 12 outfits. Organized counting without full listing underlies probability: an event's probability is its case count over all equally likely cases.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نعرّف مجموعتين في Python ونجري عملياتهما الأساسية.",
            "(1) السطر الأول يعرّف مجموعة A بأقواس معقوفة. (2) السطر الثاني يعرّف B. (3) السطر الثالث يطبع الاتحاد بعلامة | والتقاطع بعلامة & والفرق بعلامة − مرتبة للقراءة. لاحظ عدم تكرار العنصر المشترك في الاتحاد. غيّر عنصرًا ولاحظ المناطق.",
          ],
          en: [
            "Define two sets in Python and perform their basic operations.",
            "(1) Line one defines set A with curly braces. (2) Line two defines B. (3) Line three prints union with |, intersection with &, and difference with −, sorted for reading. Notice the shared element is not repeated in the union. Change an element and watch the regions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "a = {2, 4, 6, 8}\nb = {4, 8, 10}\nprint(sorted(a | b), sorted(a & b), sorted(a - b))",
          explanation: {
            ar: "اتحاد وتقاطع وفرق مجموعتين.",
            en: "Union, intersection, and difference of two sets.",
          },
          expectedOutput: "[2, 4, 6, 8, 10] [4, 8] [2, 6]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: المجموعة بلا تكرار",
            en: "Tip: a set has no repetition",
          },
          body: {
            ar: "{2, 2, 4} هي {2, 4} نفسها؛ التكرار في الكتابة لا يضيف عنصرًا.",
            en: "{2, 2, 4} is the same as {2, 4}; written repetition adds no element.",
          },
        },
      },
      {
        title: {
          ar: "فن والشمول والاستبعاد",
          en: "Venn and inclusion-exclusion",
        },
        paragraphs: {
          ar: [
            "مثال محلول: فصل 40 طالبًا، 25 يحبون رياضيات و18 برمجة و10 كليهما. رياضيات فقط 15، وبرمجة فقط 8، وأي منهما 33، ولا أي منهما 7. مخطط فن بدائرتين وثلاث مناطق داخلية وخارجية يجعل الأعداد الأربعة مرئية ويمنع عدّ المشترك مرتين.",
            "املأ مخطط فن من التقاطع أولًا ثم اطرح للمناطق المنفردة ثم الخارج؛ ترتيب ثابت يمنع الفوضى في مسائل ثلاث مجموعات لاحقًا.",
          ],
          en: [
            "Worked example: a class of 40; 25 like math, 18 programming, 10 both. Math only 15, programming only 8, either 33, neither 7. A two-circle Venn with three inner regions and an outside makes all four numbers visible and prevents double-counting the overlap.",
            "Fill a Venn diagram from the intersection first, subtract for single regions, then the outside; a fixed order prevents chaos in later three-set problems.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "math_like, prog_like, both, total = 25, 18, 10, 40\neither = math_like + prog_like - both\nprint(either, total - either)\nprint(math_like - both, prog_like - both)",
          explanation: {
            ar: "شمول واستبعاد ومناطق فن.",
            en: "Inclusion-exclusion and Venn regions.",
          },
          expectedOutput: "33 7\n15 8",
        },
        table: {
          title: {
            ar: "قرار: أي عملية مجموعة؟",
            en: "Decision: which set operation?",
          },
          headers: {
            ar: ["بالكلمات", "العملية", "منطقيًا"],
            en: ["In words", "Operation", "Logically"],
          },
          rows: [
            {
              cellsAr: ["في أي منهما", "اتحاد A ∪ B", "فصل ∨"],
              cellsEn: ["In either", "Union A ∪ B", "Disjunction ∨"],
            },
            {
              cellsAr: ["في كليهما", "تقاطع A ∩ B", "وصل ∧"],
              cellsEn: ["In both", "Intersection A ∩ B", "Conjunction ∧"],
            },
            {
              cellsAr: ["في A لا B", "فرق A − B", "A ∧ ¬B"],
              cellsEn: ["In A not B", "Difference A − B", "A ∧ ¬B"],
            },
            {
              cellsAr: ["خارج A داخل الشاملة", "متممة A'", "نفي ¬"],
              cellsEn: [
                "Outside A within universe",
                "Complement A'",
                "Negation ¬",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الاتحاد ليس جمع العددين دائمًا",
            en: "Warning: union is not always the sum of counts",
          },
          body: {
            ar: "المشترك يُطرح مرة؛ |A ∪ B| = |A| + |B| − |A ∩ B| دائمًا.",
            en: "The overlap is subtracted once; |A ∪ B| = |A| + |B| − |A ∩ B| always.",
          },
        },
      },
      {
        title: {
          ar: "المجموعات في بيانات وقواعد بيانات",
          en: "Sets in data and databases",
        },
        paragraphs: {
          ar: [
            "استعلام قاعدة بيانات بشرطين AND تقاطع وOR اتحاد وNOT متممة. إزالة تكرار عمود مجموعة فريدة. في تحليل البيانات تقاطع عملاء اشتركوا واشتروا، وفرق من اشترك ولم يشترِ هدف حملة. المجموعات لغة تصفية البيانات الأولى.",
            "عدّ اختيارات كلمة مرور: 26 حرفًا في كل موضع من 4 مواضع يعطي 26⁴ احتمالًا بمبدأ الضرب؛ طول كلمة المرور قوة أسية.",
          ],
          en: [
            "A database query with AND is intersection, OR union, NOT complement. Deduplicating a column yields a unique set. In data analysis, intersection of subscribed and purchased customers, and difference of subscribed-not-purchased as a campaign target. Sets are the first language of data filtering.",
            "Counting password choices: 26 letters in each of 4 positions gives 26⁴ possibilities by the multiplication principle; password length is exponential strength.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "subscribed = {1, 2, 3, 4, 5}\npurchased = {3, 4, 6}\nprint(sorted(subscribed & purchased))  # اشترك واشترى\nprint(sorted(subscribed - purchased))  # اشترك ولم يشترِ\nprint(26 ** 4)  # احتمالات كلمة مرور من 4 حروف",
          explanation: {
            ar: "تصفية عملاء بمجموعات وعدّ كلمات مرور.",
            en: "Filtering customers with sets and counting passwords.",
          },
          expectedOutput: "[3, 4]\n[1, 2, 5]\n456976",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: جسر إلى الاحتمالات",
            en: "Note: a bridge to probability",
          },
          body: {
            ar: "فضاء العينة مجموعة شاملة والحدث مجموعة جزئية؛ كورس الاحتمالات يبني على هذا الدرس.",
            en: "A sample space is a universal set and an event a subset; the probability course builds on this lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب العناصر يغير المجموعة",
          en: "Mistake: element order changes the set",
        },
        body: {
          ar: "{2, 4} و{4, 2} مجموعة واحدة؛ الترتيب للعرض فقط.",
          en: "{2, 4} and {4, 2} are one set; order is display only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين ∈ و⊆",
          en: "Mistake: confusing ∈ and ⊆",
        },
        body: {
          ar: "العنصر ينتمي ∈ والمجموعة جزئية ⊆؛ {2} ⊆ {2,4} و2 ∈ {2,4}.",
          en: "An element belongs ∈; a set is a subset ⊆; {2} ⊆ {2,4} and 2 ∈ {2,4}.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متممة بلا شاملة محددة",
          en: "Mistake: complement without a stated universe",
        },
        body: {
          ar: "المتممة نسبية للشاملة U؛ حدّد U قبل حساب A'.",
          en: "Complement is relative to universe U; state U before computing A'.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عمليات وفن",
          en: "Exercise: operations and Venn",
        },
        prompt: {
          ar: "إذا A = {1,2,3,4} وB = {3,4,5} والشاملة {1..7} فاحسب الاتحاد والتقاطع والفرق A−B ومتممة A.",
          en: "If A = {1,2,3,4}, B = {3,4,5}, universe {1..7}, compute union, intersection, A−B, and complement of A.",
        },
        requirements: {
          ar: ["مناطق فن الأربع.", "متممة داخل الشاملة المحددة."],
          en: ["Four Venn regions.", "Complement within the stated universe."],
        },
        hint: {
          ar: "المشترك {3,4}.",
          en: "Overlap {3,4}.",
        },
        solution: {
          language: "python",
          code: "a, b, u = {1,2,3,4}, {3,4,5}, set(range(1,8))\nprint(sorted(a|b), sorted(a&b), sorted(a-b), sorted(u-a))",
          explanation: {
            ar: "الاتحاد {1..5} والتقاطع {3,4} والفرق {1,2} والمتممة {5,6,7}.",
            en: "Union {1..5}, intersection {3,4}, difference {1,2}, complement {5,6,7}.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّ بمبدأين",
          en: "Exercise: counting by two principles",
        },
        prompt: {
          ar: "قائمة فيها 3 مقبلات و5 أطباق رئيسية وحلوان. كم وجبة كاملة باختيار واحد من كل؟ وكم اختيارًا لصنف واحد فقط من أي قسم؟",
          en: "A menu has 3 starters, 5 mains, 2 desserts. How many full meals choosing one of each? How many single-item choices from any section?",
        },
        requirements: {
          ar: ["مراحل متتالية تضرب.", "أقسام متنافية تجمع."],
          en: ["Sequential stages multiply.", "Exclusive sections add."],
        },
        hint: {
          ar: "3×5×2 و3+5+2.",
          en: "3×5×2 and 3+5+2.",
        },
        solution: {
          language: "python",
          code: "print(3 * 5 * 2, 3 + 5 + 2)",
          explanation: {
            ar: "30 وجبة كاملة و10 اختيارات مفردة.",
            en: "30 full meals and 10 single choices.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المجموعة عناصر متميزة بلا تكرار ولا ترتيب مهم.",
      "الاتحاد فصل والتقاطع وصل والمتممة نفي منطقيًا.",
      "|A ∪ B| = |A| + |B| − |A ∩ B| شمول واستبعاد.",
      "متنافٍ يجمع ومراحل متتالية تضرب في العدّ.",
      "املأ فن من التقاطع أولًا.",
    ],
    takeawaysEn: [
      "A set has distinct elements, no repetition, no meaningful order.",
      "Union is disjunction, intersection conjunction, complement negation.",
      "|A ∪ B| = |A| + |B| − |A ∩ B| by inclusion-exclusion.",
      "Exclusive choices add; sequential stages multiply in counting.",
      "Fill a Venn diagram from the intersection first.",
    ],
    glossary: [
      {
        term: "Set",
        termAr: "مجموعة",
        definition: {
          ar: "تجميع محدد من عناصر متميزة.",
          en: "A definite collection of distinct elements.",
        },
      },
      {
        term: "Subset",
        termAr: "مجموعة جزئية",
        definition: {
          ar: "مجموعة كل عناصرها داخل أخرى.",
          en: "A set whose every element is in another.",
        },
      },
      {
        term: "Union",
        termAr: "اتحاد",
        definition: {
          ar: "عناصر في أي من المجموعتين A ∪ B.",
          en: "Elements in either set, A ∪ B.",
        },
      },
      {
        term: "Intersection",
        termAr: "تقاطع",
        definition: {
          ar: "عناصر في كلتا المجموعتين A ∩ B.",
          en: "Elements in both sets, A ∩ B.",
        },
      },
      {
        term: "Complement",
        termAr: "متممة",
        definition: {
          ar: "عناصر الشاملة خارج المجموعة.",
          en: "Universe elements outside the set.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "a, b = {1,2,3}, {3,4}\nprint(sorted(a|b), sorted(a&b), len(a|b))",
    quiz: [
      {
        questionAr: "إذا |A| = 12 و|B| = 9 و|A ∩ B| = 4 فما |A ∪ B|؟",
        questionEn: "If |A| = 12, |B| = 9, |A ∩ B| = 4, what is |A ∪ B|?",
        optionsAr: ["21", "25", "17", "13"],
        optionsEn: ["21", "25", "17", "13"],
        answer: 2,
        explanationAr: "12 + 9 − 4 = 17 بالشمول والاستبعاد.",
        explanationEn: "12 + 9 − 4 = 17 by inclusion-exclusion.",
      },
      {
        questionAr: "أي عبارة صحيحة عن A = {2, 4, 6}؟",
        questionEn: "Which statement about A = {2, 4, 6} is true?",
        optionsAr: [
          "2 ⊆ A",
          "{6} ∈ A",
          "A = {6, 4, 2, 2} مجموعة مختلفة",
          "{2, 4} ⊆ A و6 ∈ A",
        ],
        optionsEn: [
          "2 ⊆ A",
          "{6} ∈ A",
          "A = {6, 4, 2, 2} is a different set",
          "{2, 4} ⊆ A and 6 ∈ A",
        ],
        answer: 3,
        explanationAr:
          "الجزئية للمجموعة والعضوية للعنصر، والترتيب والتكرار لا يغيران.",
        explanationEn:
          "Subset for sets, membership for elements; order and repetition change nothing.",
      },
      {
        questionAr: "رمز من حرف من 5 وحرف ثم رقم من 10: كم رمزًا؟",
        questionEn:
          "A code: one letter from 5, then a digit from 10. How many codes?",
        optionsAr: ["50", "15", "25", "100"],
        optionsEn: ["50", "15", "25", "100"],
        answer: 0,
        explanationAr: "مرحلتان متتاليتان: 5×10 بمبدأ الضرب.",
        explanationEn:
          "Two sequential stages: 5×10 by multiplication principle.",
      },
      {
        questionAr: "فصل 30: رياضيات 18 وبرمجة 14 وكليهما 8. لا أي منهما؟",
        questionEn: "Class of 30: math 18, programming 14, both 8. Neither?",
        optionsAr: ["0", "6", "8", "14"],
        optionsEn: ["0", "6", "8", "14"],
        answer: 1,
        explanationAr: "أي منهما 18+14−8=24 والباقي 6.",
        explanationEn: "Either is 18+14−8=24; remainder 6.",
      },
    ],
  },
  {
    slug: "trigonometry-unit-circle-intro",
    titleAr:
      "مدخل المثلثات ودائرة الوحدة (Trigonometry and the Unit Circle): نسب وزوايا ودوران",
    titleEn:
      "Introduction to trigonometry and the unit circle: ratios, angles, and rotation",
    summaryAr:
      "تعرّف الجيب وجيب التمام والظل (Sine, Cosine, Tangent) نسبًا في مثلث قائم، وتمدّها بدائرة الوحدة (Unit Circle) والراديان (Radian)، وتربطها بالدوران والموجات والمتجهات، تجهيزًا للجبر الخطي والتفاضل.",
    summaryEn:
      "Define sine, cosine, and tangent as right-triangle ratios, extend them with the unit circle and radians, and connect them to rotation, waves, and vectors — preparing for linear algebra and calculus.",
    duration: "85 دقيقة",
    source: "https://www.khanacademy.org/math/trigonometry",
    prerequisitesAr: [
      "الدروس السابقة: المستوى الإحداثي والميل والجذور وفيثاغورس الضمني في المسافة.",
      "مثلث قائم الزاوية وأضلاعه.",
    ],
    prerequisitesEn: [
      "Previous lessons: coordinate plane, slope, roots, and implicit Pythagoras in distance.",
      "A right triangle and its sides.",
    ],
    objectivesAr: [
      "تعريف الجيب وجيب التمام والظل (Sine, Cosine, Tangent) نسب أضلاع لزاوية حادة.",
      "حل مثلث قائم بإيجاد ضلع أو زاوية مجهولة بنسب مثلثية وعكسها.",
      "قراءة جيب وجيب تمام زاوية من نقطة دائرة الوحدة (Unit Circle).",
      "التحويل بين الدرجة والراديان (Degree and Radian) وفهم π راديان.",
      "ربط المثلثات بارتفاع ومسافة ودوران ومتجه.",
    ],
    objectivesEn: [
      "Define sine, cosine, and tangent as side ratios for an acute angle.",
      "Solve a right triangle for an unknown side or angle using ratios and inverses.",
      "Read sine and cosine of an angle from its unit-circle point.",
      "Convert between degrees and radians and understand π radians.",
      "Connect trigonometry to height, distance, rotation, and vectors.",
    ],
    explanationAr: [
      "في مثلث قائم الزاوية وزاوية حادة θ: الوتر (Hypotenuse) أطول ضلع مقابل القائمة، والمقابل (Opposite) أمام θ، والمجاور (Adjacent) بجانبها غير الوتر. الجيب sin θ = المقابل/الوتر، وجيب التمام cos θ = المجاور/الوتر، والظل tan θ = المقابل/المجاور. النسب تعتمد على الزاوية فقط لا حجم المثلث، لأن المثلثات المتشابهة تناسب أضلاعها.",
      "نظرية فيثاغورس (Pythagorean Theorem): مربع الوتر مجموع مربعي الضلعين. مثلث 3-4-5 زاويتاه الحادتان جيب إحداهما 3/5 وجيب تمامها 4/5. لحل مثلث: اختر النسبة التي تربط المعلوم بالمجهول، واعزل المجهول جبريًا، ولإيجاد زاوية استخدم الدالة العكسية مثل arcsin.",
      "دائرة الوحدة (Unit Circle) دائرة نصف قطرها 1 مركزها الأصل؛ نقطة عند زاوية θ إحداثياها (cos θ, sin θ) تمامًا. بهذا تمتد الجيب وجيب التمام لكل الزوايا لا الحادة فقط، وتظهر إشاراتهما بالأرباع، وتتحقق sin²θ + cos²θ = 1 من فيثاغورس على نصف قطر واحد.",
      "الراديان (Radian) قياس زاوية بطول قوس على دائرة الوحدة: دورة كاملة 2π راديان، ونصفها π = 180°، وربعها π/2 = 90°. التحويل: درجات × π/180. في البرمجة والتفاضل الراديان هو الأصل، ودوال math.sin تأخذ راديان لا درجات، وخلطهما خطأ صامت شهير.",
    ],
    explanationEn: [
      "In a right triangle with acute angle θ: hypotenuse is the longest side opposite the right angle, opposite faces θ, adjacent touches it besides the hypotenuse. Sine sin θ = opposite/hypotenuse, cosine cos θ = adjacent/hypotenuse, tangent tan θ = opposite/adjacent. Ratios depend only on the angle, not triangle size, because similar triangles have proportional sides.",
      "The Pythagorean theorem: hypotenuse squared equals sum of leg squares. In a 3-4-5 triangle one acute angle has sine 3/5 and cosine 4/5. To solve a triangle: choose the ratio linking known and unknown, isolate the unknown algebraically, and for an angle use the inverse function such as arcsin.",
      "The unit circle has radius 1 centered at the origin; the point at angle θ has coordinates exactly (cos θ, sin θ). This extends sine and cosine to all angles, not only acute, shows their signs by quadrant, and gives sin²θ + cos²θ = 1 from Pythagoras on radius one.",
      "The radian measures angle by arc length on the unit circle: full turn 2π radians, half π = 180°, quarter π/2 = 90°. Convert: degrees × π/180. In programming and calculus radians are native; math.sin takes radians, not degrees, and mixing them is a famous silent error.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نحسب نسب مثلث 3-4-5 وزاويته بالدوال العكسية.",
            "(1) السطر الأول يستورد math. (2) السطر الثاني يطبع جيب الزاوية المقابلة للضلع 3 وهو 0.6 وجيب تمامها 0.8. (3) السطر الثالث يحسب الزاوية نفسها بالدرجات من arcsin فيعطي نحو 36.87. لاحظ أن الدالة العكسية في الكود تعطي راديان نحوّلها بـdegrees. غيّر الأضلاع لمثلث 5-12-13.",
          ],
          en: [
            "Compute ratios of a 3-4-5 triangle and its angle by inverse functions.",
            "(1) Line one imports math. (2) Line two prints sine of the angle opposite side 3, 0.6, and its cosine 0.8. (3) Line three computes the angle in degrees from arcsin, about 36.87. Note the inverse function returns radians, converted by degrees. Change sides to a 5-12-13 triangle.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nprint(3 / 5, 4 / 5)  # جيب وجيب تمام\nprint(round(math.degrees(math.asin(0.6)), 2))",
          explanation: {
            ar: "نسب مثلث قائم وزاويته.",
            en: "Right-triangle ratios and its angle.",
          },
          expectedOutput: "0.6 0.8\n36.87",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الأضلاع بالنسبة للزاوية",
            en: "Tip: name sides relative to the angle",
          },
          body: {
            ar: "المقابل والمجاور يتبادلان بتبديل الزاوية المرجعية؛ حدّد θ أولًا ثم سمِّ.",
            en: "Opposite and adjacent swap when the reference angle changes; fix θ first, then name sides.",
          },
        },
      },
      {
        title: {
          ar: "حل مثلث وارتفاع بزاوية نظر",
          en: "Solving a triangle and height by viewing angle",
        },
        paragraphs: {
          ar: [
            "مثال محلول: برج تراه من مسافة 50 مترًا بزاوية ارتفاع 30°. الارتفاع مقابل والمسافة مجاور فالظل يربطهما: tan30 = h/50 فـh = 50×tan30 ≈ 28.87 مترًا يضاف إليها ارتفاع عينك عمليًا. وزاوية خاصة محفوظة: sin30 = 0.5 وcos60 = 0.5 وtan45 = 1.",
            "اختر النسبة بسؤال: أي ضلعين في المسألة؟ معلوم ومجهول يحددان النسبة، لا الحفظ العشوائي.",
          ],
          en: [
            "Worked example: a tower seen from 50 meters at elevation angle 30°. Height is opposite, distance adjacent, so tangent links them: tan30 = h/50, h = 50×tan30 ≈ 28.87 meters, plus eye height in practice. Memorized special angles: sin30 = 0.5, cos60 = 0.5, tan45 = 1.",
            "Choose the ratio by asking: which two sides are in the problem? Known and unknown determine the ratio, not random memorization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nheight = 50 * math.tan(math.radians(30))\nprint(round(height, 2))\nprint(math.sin(math.radians(30)))  # زاوية خاصة",
          explanation: {
            ar: "ارتفاع برج بظل زاوية الارتفاع.",
            en: "Tower height by elevation-angle tangent.",
          },
          expectedOutput: "28.87\n0.49999999999999994",
        },
        table: {
          title: {
            ar: "قرار: أي نسبة مثلثية؟",
            en: "Decision: which trigonometric ratio?",
          },
          headers: {
            ar: ["الضلعان في المسألة", "النسبة", "مثال"],
            en: ["Sides in problem", "Ratio", "Example"],
          },
          rows: [
            {
              cellsAr: ["مقابل ووتر", "جيب sin", "sin θ = 3/5"],
              cellsEn: ["Opposite and hypotenuse", "Sine", "sin θ = 3/5"],
            },
            {
              cellsAr: ["مجاور ووتر", "جيب تمام cos", "cos θ = 4/5"],
              cellsEn: ["Adjacent and hypotenuse", "Cosine", "cos θ = 4/5"],
            },
            {
              cellsAr: ["مقابل ومجاور", "ظل tan", "ارتفاع برج"],
              cellsEn: ["Opposite and adjacent", "Tangent", "Tower height"],
            },
            {
              cellsAr: [
                "نسبة معلومة وزاوية مجهولة",
                "دالة عكسية",
                "arcsin(0.6)",
              ],
              cellsEn: [
                "Known ratio, unknown angle",
                "Inverse function",
                "arcsin(0.6)",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: درجات أم راديان في الكود؟",
            en: "Warning: degrees or radians in code?",
          },
          body: {
            ar: "math.sin(30) ليست جيب 30 درجة بل 30 راديان؛ حوّل بـmath.radians أولًا.",
            en: "math.sin(30) is not sine of 30 degrees but of 30 radians; convert with math.radians first.",
          },
        },
      },
      {
        title: {
          ar: "الدوران والمتجهات والموجات",
          en: "Rotation, vectors, and waves",
        },
        paragraphs: {
          ar: [
            "متجه طوله r وزاويته θ مركّبتاه (r cos θ, r sin θ): جسر المثلثات إلى الجبر الخطي والرسوميات. ودالة sin موجة دورية تصف صوتًا وتيارًا مترددًا وموسمية بيانات. دوران نقطة في لعبة أو روبوت جيب وجيب تمام يعملان معًا.",
            "إشارات الأرباع: جيب التمام موجب يمينًا وسالب يسارًا لأنه إحداثي x، والجيب موجب أعلى وسالب أسفل لأنه إحداثي y. الصورة تغني عن جدول حفظ.",
          ],
          en: [
            "A vector of length r at angle θ has components (r cos θ, r sin θ): trigonometry's bridge to linear algebra and graphics. The sine function is a periodic wave describing sound, alternating current, and data seasonality. Rotating a point in a game or robot is sine and cosine working together.",
            "Quadrant signs: cosine positive right, negative left, as the x-coordinate; sine positive up, negative down, as the y-coordinate. The picture replaces a memorized table.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nr, deg = 10, 60\nx = r * math.cos(math.radians(deg))\ny = r * math.sin(math.radians(deg))\nprint(round(x, 2), round(y, 2))",
          explanation: {
            ar: "مركّبتا متجه من طوله وزاويته.",
            en: "Vector components from length and angle.",
          },
          expectedOutput: "5.0 8.66",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: زوايا خاصة تستحق الحفظ",
            en: "Note: special angles worth memorizing",
          },
          body: {
            ar: "0° و30° و45° و60° و90° قيم جيبها وجيب تمامها تظهر في كل مكان؛ احفظها بصورة دائرة الوحدة.",
            en: "0°, 30°, 45°, 60°, 90° sine and cosine values appear everywhere; memorize them via the unit-circle picture.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقابل ومجاور بلا زاوية مرجعية",
          en: "Mistake: opposite and adjacent without a reference angle",
        },
        body: {
          ar: "التسمية نسبية لزاوية θ المختارة؛ حدّدها قبل أي نسبة.",
          en: "Naming is relative to chosen θ; fix it before any ratio.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: درجات في دالة راديان",
          en: "Mistake: degrees into a radian function",
        },
        body: {
          ar: "حوّل بـπ/180 أو math.radians قبل دوال الكود المثلثية.",
          en: "Convert by π/180 or math.radians before code trig functions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جيب أكبر من 1",
          en: "Mistake: sine greater than 1",
        },
        body: {
          ar: "الجيب وجيب التمام بين −1 و1 دائمًا؛ أكبر يعني خطأ نسبة.",
          en: "Sine and cosine lie between −1 and 1 always; larger means a ratio error.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حل مثلث قائم",
          en: "Exercise: solve a right triangle",
        },
        prompt: {
          ar: "وتر مثلث قائم 13 وزاوية حادة 30°. أوجد المقابل والمجاور تقريبيًا وتحقق بفيثاغورس.",
          en: "A right triangle has hypotenuse 13 and acute angle 30°. Find opposite and adjacent approximately and verify by Pythagoras.",
        },
        requirements: {
          ar: [
            "مقابل = وتر × sin30.",
            "مجاور = وتر × cos30 وتحقق مجموع المربعين.",
          ],
          en: [
            "Opposite = hypotenuse × sin30.",
            "Adjacent = hypotenuse × cos30; verify squares sum.",
          ],
        },
        hint: {
          ar: "sin30 = 0.5 فالمقابل 6.5.",
          en: "sin30 = 0.5, so opposite 6.5.",
        },
        solution: {
          language: "python",
          code: "import math\nopp = 13 * math.sin(math.radians(30))\nadj = 13 * math.cos(math.radians(30))\nprint(round(opp, 2), round(adj, 2), round(opp**2 + adj**2, 1))",
          explanation: {
            ar: "المقابل 6.5 والمجاور نحو 11.26 ومجموع المربعين 169.",
            en: "Opposite 6.5, adjacent about 11.26, squares sum 169.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دائرة وحدة وراديان",
          en: "Exercise: unit circle and radians",
        },
        prompt: {
          ar: "حوّل 135° إلى راديان وأوجد إحداثيي نقطة دائرة الوحدة عندها وإشارتيهما.",
          en: "Convert 135° to radians and find its unit-circle point coordinates and signs.",
        },
        requirements: {
          ar: ["ضرب في π/180 وتبسيط.", "ربع ثانٍ: x سالب وy موجب."],
          en: [
            "Multiply by π/180 and simplify.",
            "Second quadrant: x negative, y positive.",
          ],
        },
        hint: {
          ar: "135/180 = 3/4 فالزاوية 3π/4.",
          en: "135/180 = 3/4, so angle 3π/4.",
        },
        solution: {
          language: "python",
          code: "import math\na = math.radians(135)\nprint(round(a, 3), round(math.cos(a), 3), round(math.sin(a), 3))",
          explanation: {
            ar: "الزاوية نحو 2.356 راديان والنقطة (−0.707, 0.707).",
            en: "Angle about 2.356 radians; point (−0.707, 0.707).",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجيب مقابل على وتر وجيب التمام مجاور على وتر والظل مقابل على مجاور.",
      "نقطة دائرة الوحدة عند θ هي (cos θ, sin θ).",
      "sin²θ + cos²θ = 1 لكل زاوية.",
      "π راديان = 180° والكود يأخذ راديان أصلًا.",
      "مركّبتا متجه (r cos θ, r sin θ) جسر الجبر الخطي.",
    ],
    takeawaysEn: [
      "Sine is opposite/hypotenuse, cosine adjacent/hypotenuse, tangent opposite/adjacent.",
      "The unit-circle point at θ is (cos θ, sin θ).",
      "sin²θ + cos²θ = 1 for every angle.",
      "π radians = 180°; code takes radians natively.",
      "Vector components (r cos θ, r sin θ) bridge to linear algebra.",
    ],
    glossary: [
      {
        term: "Sine",
        termAr: "جيب",
        definition: {
          ar: "نسبة المقابل إلى الوتر لزاوية، وإحداثي y على دائرة الوحدة.",
          en: "Opposite over hypotenuse for an angle; y-coordinate on the unit circle.",
        },
      },
      {
        term: "Cosine",
        termAr: "جيب تمام",
        definition: {
          ar: "نسبة المجاور إلى الوتر، وإحداثي x على دائرة الوحدة.",
          en: "Adjacent over hypotenuse; x-coordinate on the unit circle.",
        },
      },
      {
        term: "Tangent",
        termAr: "ظل",
        definition: {
          ar: "نسبة المقابل إلى المجاور، ويساوي sin/cos.",
          en: "Opposite over adjacent, equal to sin/cos.",
        },
      },
      {
        term: "Unit circle",
        termAr: "دائرة الوحدة",
        definition: {
          ar: "دائرة نصف قطرها 1 مركزها الأصل.",
          en: "Circle of radius 1 centered at the origin.",
        },
      },
      {
        term: "Radian",
        termAr: "راديان",
        definition: {
          ar: "قياس زاوية بطول قوس؛ الدورة 2π.",
          en: "Angle measure by arc length; full turn 2π.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import math\nfor deg in [0, 30, 45, 60, 90]:\n    a = math.radians(deg)\n    print(deg, round(math.cos(a), 3), round(math.sin(a), 3))",
    quiz: [
      {
        questionAr: "مثلث قائم مقابل زاويته 6 ووتره 10. جيب الزاوية؟",
        questionEn:
          "Right triangle: opposite 6, hypotenuse 10. Sine of the angle?",
        optionsAr: ["0.8", "1.67", "0.75", "0.6"],
        optionsEn: ["0.8", "1.67", "0.75", "0.6"],
        answer: 3,
        explanationAr: "الجيب مقابل على وتر: 6/10.",
        explanationEn: "Sine is opposite over hypotenuse: 6/10.",
      },
      {
        questionAr: "نقطة دائرة الوحدة عند 90°؟",
        questionEn: "Unit-circle point at 90°?",
        optionsAr: ["(0, 1)", "(1, 0)", "(−1, 0)", "(0, −1)"],
        optionsEn: ["(0, 1)", "(1, 0)", "(−1, 0)", "(0, −1)"],
        answer: 0,
        explanationAr: "cos90 = 0 وsin90 = 1.",
        explanationEn: "cos90 = 0 and sin90 = 1.",
      },
      {
        questionAr: "60° بالراديان؟",
        questionEn: "60° in radians?",
        optionsAr: ["π/6", "π/3", "π/2", "2π/3"],
        optionsEn: ["π/6", "π/3", "π/2", "2π/3"],
        answer: 1,
        explanationAr: "60×π/180 = π/3.",
        explanationEn: "60×π/180 = π/3.",
      },
      {
        questionAr: "متجه طوله 5 وزاويته 0° مركّبتاه؟",
        questionEn: "Vector length 5 at angle 0°: components?",
        optionsAr: ["(0, 5)", "(5, 5)", "(5, 0)", "(−5, 0)"],
        optionsEn: ["(0, 5)", "(5, 5)", "(5, 0)", "(−5, 0)"],
        answer: 2,
        explanationAr: "cos0 = 1 وsin0 = 0 فيكون (5, 0).",
        explanationEn: "cos0 = 1 and sin0 = 0, giving (5, 0).",
      },
    ],
  },
  {
    slug: "capstone-modeling-bridge",
    titleAr:
      "المشروع الختامي وجسر الكورسات التالية (Capstone Modeling and Bridge): من بيانات إلى نموذج وقرار",
    titleEn:
      "Capstone modeling and bridge to next courses: from data to model and decision",
    summaryAr:
      "مشروع ختامي يجمع الكورس: تبني نموذجًا خطيًا وأسيًا لبيانات نمو، وتقارن أخطاءهما، وتقرر بقيود متباينات، وتكتب تقريرًا بسلّم تقييم 100 نقطة، ثم خريطة عبور إلى الجبر الخطي والاحتمالات والتفاضل والرياضيات المتقطعة.",
    summaryEn:
      "A capstone gathering the course: build linear and exponential models for growth data, compare their errors, decide under inequality constraints, and write a report with a 100-point rubric, then a crossing map to linear algebra, probability, calculus, and discrete mathematics.",
    duration: "120 دقيقة",
    source: "https://www.khanacademy.org/math/algebra2",
    prerequisitesAr: [
      "كل دروس الكورس وبوابات وحداته الثلاث بنسبة 60% على الأقل.",
      "Python أساسي لتشغيل أمثلة الكورس وتعديلها.",
    ],
    prerequisitesEn: [
      "All course lessons and its three unit gates at 60% or more.",
      "Basic Python to run and modify course examples.",
    ],
    objectivesAr: [
      "بناء نموذج خطي ونموذج أسي لبيانات نمو من نقطتين ومقارنتهما.",
      "حساب خطأ مطلق ونسبي لنموذج عند نقطة اختبار والحكم على الأصلح.",
      "استخدام قيود متباينات لاتخاذ قرار ضمن ميزانية وسعة.",
      "كتابة تقرير نمذجة: سؤال وبيانات ونموذج وتحقق وحدود وقرار.",
      "رسم خريطة عبور شخصية إلى الجبر الخطي والاحتمالات والتفاضل والمتقطعة.",
    ],
    objectivesEn: [
      "Build linear and exponential models for growth data from two points and compare them.",
      "Compute absolute and relative model error at a test point and judge the better model.",
      "Use inequality constraints to decide within budget and capacity.",
      "Write a modeling report: question, data, model, validation, limits, and decision.",
      "Draw a personal crossing map to linear algebra, probability, calculus, and discrete mathematics.",
    ],
    explanationAr: [
      "النمذجة الرياضية (Mathematical Modeling) دورة: سؤال واقعي، وافتراضات صريحة، ونموذج رياضي، وحل، وتحقق من بيانات لم تُستخدم في البناء، وقرار مع حدود صلاحية. النموذج ليس الحقيقة بل أداة قرار؛ قيمته في خطأ معروف وحدود معلنة لا في دقة مدّعاة.",
      "من نقطتين نبني نموذجين متنافسين: خطي بميل فرق القيم على فرق الزمن، وأسي بعامل نمو جذر نسبة القيمتين. بيانات مشتركين: 1000 في الشهر 0 و1440 في الشهر 4. الخطي ميله 110 شهريًا، والأسي عامله الشهري (1.44)^(1/4) ≈ 1.095 أي نمو 9.5%. عند شهر اختبار 8 الحقيقي 2100: الخطي يتنبأ 1880 والأسي 2073.6، فالأسي أقرب هنا.",
      "الخطأ المطلق (Absolute Error) قيمة مطلقة لفرق التنبؤ والحقيقي، والنسبي (Relative Error) قسمته على الحقيقي نسبة مئوية. خطأ الخطي 220 أي 10.5%، والأسي 26.4 أي 1.3%. الحكم بلا خطأ محسوب انطباع، وبخطأ على نقطة بناء واحدة خداع؛ نقطة اختبار مستقلة هي الحكم العادل.",
      "القرار تحت قيود: ميزانية تسويق وسعة خوادم متباينات تحدد منطقة ممكنة، والنموذج يتنبأ داخلها. تقريرك الختامي بسلّم 100: سؤال وافتراضات 15، بناء نموذجين 25، تحقق وأخطاء 25، قرار بقيود 20، حدود وخريطة عبور 15. إتمام المشروع شهادة جاهزية للكورسات التالية لا نهاية الرياضيات.",
    ],
    explanationEn: [
      "Mathematical modeling is a cycle: real question, explicit assumptions, mathematical model, solution, validation on data not used in building, and a decision with validity limits. A model is not truth but a decision tool; its value lies in known error and stated limits, not claimed precision.",
      "From two points we build competing models: linear with slope value-difference over time-difference, exponential with growth factor the root of the value ratio. Subscriber data: 1000 at month 0 and 1440 at month 4. Linear slope is 110 monthly; exponential monthly factor (1.44)^(1/4) ≈ 1.095, i.e. 9.5% growth. At test month 8, actual 2100: linear predicts 1880, exponential 2073.6 — exponential is closer here.",
      "Absolute error is the absolute difference between prediction and actual; relative error divides it by the actual as a percent. Linear error 220, i.e. 10.5%; exponential 26.4, i.e. 1.3%. Judging without computed error is impression; error on a building point is deception; an independent test point is the fair judge.",
      "Decision under constraints: marketing budget and server capacity are inequalities defining a feasible region, and the model predicts inside it. Your capstone report rubric of 100: question and assumptions 15, building two models 25, validation and errors 25, constrained decision 20, limits and crossing map 15. Completing the project certifies readiness for next courses, not the end of mathematics.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نبني النموذجين من نقطتين ونقارن تنبؤيهما عند نقطة اختبار.",
            "(1) السطر الأول يحسب ميل النموذج الخطي: فرق 440 على 4 أشهر فيعطي 110. (2) السطر الثاني يحسب عامل النمو الشهري الأسي: الجذر الرابع لنسبة 1.44. (3) السطر الثالث يطبع تنبؤي الشهر 8 للخطي والأسي مقربًا. لاحظ أن النموذجين يتفقان عند نقطتي البناء ويختلفان بعيدًا عنهما. غيّر نقطة الاختبار وقارن.",
          ],
          en: [
            "Build both models from two points and compare predictions at a test point.",
            "(1) Line one computes linear slope: difference 440 over 4 months giving 110. (2) Line two computes monthly exponential factor: fourth root of ratio 1.44. (3) Line three prints month-8 predictions, linear and exponential, rounded. Both models agree at building points and diverge away from them. Change the test point and compare.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "slope = (1440 - 1000) / 4\nfactor = (1440 / 1000) ** 0.25\nprint(slope, round(factor, 4))\nprint(1000 + slope * 8, round(1000 * factor ** 8, 1))",
          explanation: {
            ar: "نموذجان خطي وأسي من نقطتين.",
            en: "Linear and exponential models from two points.",
          },
          expectedOutput: "110.0 1.0954\n1880.0 2073.6",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نقطة اختبار لم تُستخدم في البناء",
            en: "Tip: a test point unused in building",
          },
          body: {
            ar: "التحقق على بيانات البناء نفسها يجمّل الخطأ؛ احتفظ بنقطة مستقلة للحكم.",
            en: "Validating on building data flatters error; keep an independent point for judging.",
          },
        },
      },
      {
        title: {
          ar: "أخطاء وقرار بقيود خطوة خطوة",
          en: "Errors and a constrained decision step by step",
        },
        paragraphs: {
          ar: [
            "مثال محلول: حقيقي الشهر 8 هو 2100. خطأ الخطي |1880 − 2100| = 220 ونسبي 10.5%، والأسي |2073.6 − 2100| = 26.4 ونسبي 1.3%، فيُختار الأسي لهذا الأفق. قيد سعة: خوادم تستوعب 3000 مشترك، الأسي يبلغها عند حل 1000×1.095ᵗ = 3000 باللوغاريتم t ≈ 12.1 شهرًا، فقرار التوسعة قبل الشهر 12.",
            "اذكر أفق صلاحية النموذج صراحة: نمو 9.5% شهريًا لا يستمر سنوات؛ السوق يتشبع. نموذج بلا أفق ادعاء بلا حدود.",
          ],
          en: [
            "Worked example: actual month 8 is 2100. Linear error |1880 − 2100| = 220, relative 10.5%; exponential |2073.6 − 2100| = 26.4, relative 1.3%, so exponential is chosen for this horizon. Capacity constraint: servers hold 3000 subscribers; exponential reaches it solving 1000×1.095ᵗ = 3000 by logarithms, t ≈ 12.1 months, so expansion decision before month 12.",
            "State the model's validity horizon explicitly: 9.5% monthly growth will not continue for years; markets saturate. A model without a horizon is an unbounded claim.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nactual = 2100\nfor name, pred in [('linear', 1880), ('expo', 2073.6)]:\n    print(name, round(abs(pred - actual), 1), round(abs(pred - actual) / actual * 100, 1))\nprint(round(math.log(3) / math.log(1.095), 1))  # شهر بلوغ السعة",
          explanation: {
            ar: "أخطاء مطلقة ونسبية وزمن بلوغ سعة.",
            en: "Absolute and relative errors and capacity-reaching time.",
          },
          expectedOutput: "linear 220 10.5\nexpo 26.4 1.3\n12.1",
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع الختامي 100 نقطة",
            en: "Capstone rubric, 100 points",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل الإتمام"],
            en: ["Item", "Points", "Evidence of completion"],
          },
          rows: [
            {
              cellsAr: [
                "سؤال وافتراضات صريحة",
                "15",
                "فقرة سؤال وثلاثة افتراضات",
              ],
              cellsEn: [
                "Question and explicit assumptions",
                "15",
                "Question paragraph and three assumptions",
              ],
            },
            {
              cellsAr: [
                "بناء نموذجين متنافسين",
                "25",
                "معادلتان بميل وعامل نمو محسوبين",
              ],
              cellsEn: [
                "Building two competing models",
                "25",
                "Two equations with computed slope and factor",
              ],
            },
            {
              cellsAr: [
                "تحقق وأخطاء مستقلة",
                "25",
                "نقطة اختبار وخطأ مطلق ونسبي",
              ],
              cellsEn: [
                "Independent validation and errors",
                "25",
                "Test point, absolute and relative error",
              ],
            },
            {
              cellsAr: ["قرار تحت قيود", "20", "متباينة قيد وقرار مؤرخ"],
              cellsEn: [
                "Constrained decision",
                "20",
                "Constraint inequality and dated decision",
              ],
            },
            {
              cellsAr: ["حدود وخريطة عبور", "15", "أفق صلاحية وكورس تالٍ مبرر"],
              cellsEn: [
                "Limits and crossing map",
                "15",
                "Validity horizon and justified next course",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إسقاط بعيد بنموذج محلي",
            en: "Warning: far projection with a local model",
          },
          body: {
            ar: "نموذج صالح لثمانية أشهر قد يكذب في ثمانين؛ الأفق جزء من النتيجة.",
            en: "A model valid for eight months may lie at eighty; the horizon is part of the result.",
          },
        },
      },
      {
        title: {
          ar: "خريطة العبور إلى الكورسات التالية",
          en: "Crossing map to the next courses",
        },
        paragraphs: {
          ar: [
            "من هنا تتفرع الطرق بأساس واحد: الجبر الخطي يعمّم أنظمة المعادلات والمتجهات، والاحتمالات والإحصاء يعمّمان المجموعات والعدّ والنسب، والتفاضل والتكامل يعمّمان معدل التغير والمساحة تحت منحنى، والرياضيات المتقطعة تعمّم المنطق والمجموعات والمتتاليات، والمنطق الرياضي يعمّق البراهين. اختر بترتيب هدفك: ذكاء اصطناعي يبدأ جبرًا خطيًا واحتمالات، وعلوم حاسوب تبدأ متقطعة ومنطقًا.",
            "فيديو مقدمة هذا الكورس يُنتج بقالب هويته قبل فيديوهات دروسه في خطة الإنتاج؛ إتمامك النصي لا ينتظر الفيديو.",
          ],
          en: [
            "From here paths branch on one foundation: linear algebra generalizes systems and vectors; probability and statistics generalize sets, counting, and ratios; calculus generalizes rate of change and area under a curve; discrete mathematics generalizes logic, sets, and sequences; mathematical logic deepens proofs. Choose by your goal: artificial intelligence starts with linear algebra and probability; computer science with discrete math and logic.",
            "This course's intro video is produced in its identity template before its lesson videos in the production plan; your text completion does not wait for video.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "paths = {'AI': ['linear-algebra', 'probability-statistics'], 'CS': ['discrete-math', 'logic']}\nfor goal, courses in paths.items():\n    print(goal, ' -> '.join(courses))",
          explanation: {
            ar: "مسارا عبور حسب الهدف.",
            en: "Two crossing paths by goal.",
          },
          expectedOutput:
            "AI linear-algebra -> probability-statistics\nCS discrete-math -> logic",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة الكورس النهائية",
            en: "Note: final course gate",
          },
          body: {
            ar: "اجتز بوابة الوحدة الثالثة 60% وسلّم مشروعك بسلّم 100؛ الشهادة جاهزية عبور لا نهاية طريق.",
            en: "Pass the third unit gate at 60% and submit your project on the 100-point rubric; the certificate is crossing readiness, not road's end.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقق على بيانات البناء",
          en: "Mistake: validating on building data",
        },
        body: {
          ar: "نقطة اختبار مستقلة أو لا حكم عادل على النموذج.",
          en: "An independent test point, or no fair model judgment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج واحد بلا منافس",
          en: "Mistake: one model with no competitor",
        },
        body: {
          ar: "قارن خطيًا بأسي على الأقل؛ الاختيار بلا بديل انحياز.",
          en: "Compare at least linear versus exponential; choosing without an alternative is bias.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قرار بلا قيود ولا أفق",
          en: "Mistake: a decision without constraints or horizon",
        },
        body: {
          ar: "اذكر قيد الميزانية أو السعة وأفق صلاحية التنبؤ صراحة.",
          en: "State the budget or capacity constraint and prediction horizon explicitly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نموذجان لبيانات جديدة",
          en: "Exercise: two models for new data",
        },
        prompt: {
          ar: "مستخدمون 500 في الشهر 0 و800 في الشهر 3، وحقيقي الشهر 6 هو 1250. ابنِ خطيًا وأسيًا وقارن خطأيهما.",
          en: "Users 500 at month 0 and 800 at month 3; actual month 6 is 1250. Build linear and exponential models and compare errors.",
        },
        requirements: {
          ar: ["ميل خطي وعامل نمو شهري.", "تنبؤ شهر 6 وخطأ مطلق لكل نموذج."],
          en: [
            "Linear slope and monthly growth factor.",
            "Month-6 prediction and absolute error per model.",
          ],
        },
        hint: {
          ar: "الميل 100 والعامل (1.6)^(1/3).",
          en: "Slope 100; factor (1.6)^(1/3).",
        },
        solution: {
          language: "python",
          code: "slope = (800 - 500) / 3\nfactor = (800 / 500) ** (1 / 3)\nlin = 500 + slope * 6\nexpo = 500 * factor ** 6\nprint(lin, round(expo, 1))\nprint(abs(lin - 1250), round(abs(expo - 1250), 1))",
          explanation: {
            ar: "الخطي 1100 خطؤه 150، والأسي 1280 خطؤه 30؛ الأسي أقرب هنا.",
            en: "Linear 1100, error 150; exponential 1280, error 30; exponential is closer here.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار سعة وميزانية",
          en: "Exercise: capacity and budget decision",
        },
        prompt: {
          ar: "نموذجك الأسي 500×1.17ᵗ وسعة 2000 وميزانية توسعة تتاح الشهر 5. متى تبلغ السعة؟ وهل القرار في وقته؟",
          en: "Your exponential model is 500×1.17ᵗ, capacity 2000, expansion budget available month 5. When is capacity reached? Is the decision in time?",
        },
        requirements: {
          ar: ["حل 500×1.17ᵗ = 2000 باللوغاريتم.", "مقارنة الزمن بالشهر 5."],
          en: [
            "Solve 500×1.17ᵗ = 2000 by logarithms.",
            "Compare the time with month 5.",
          ],
        },
        hint: {
          ar: "t = log 4 / log 1.17.",
          en: "t = log 4 / log 1.17.",
        },
        solution: {
          language: "python",
          code: "import math\nprint(round(math.log(4) / math.log(1.17), 2))",
          explanation: {
            ar: "السعة تُبلغ نحو الشهر 8.83، والميزانية الشهر 5 في وقتها بهامش مريح.",
            en: "Capacity is reached about month 8.83; month-5 budget is in time with comfortable margin.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النمذجة دورة: سؤال وافتراضات ونموذج وتحقق مستقل وقرار بحدود.",
      "نموذجان متنافسان على الأقل: خطي بميل وأسي بعامل نمو.",
      "الخطأ المطلق والنسبي على نقطة اختبار هما حكم الاختيار.",
      "القيود متباينات والأفق جزء من النتيجة.",
      "العبور التالي بحسب الهدف: جبر خطي واحتمالات أو متقطعة ومنطق أو تفاضل.",
    ],
    takeawaysEn: [
      "Modeling is a cycle: question, assumptions, model, independent validation, bounded decision.",
      "At least two competing models: linear by slope, exponential by growth factor.",
      "Absolute and relative error on a test point decide the choice.",
      "Constraints are inequalities and the horizon is part of the result.",
      "Next crossing by goal: linear algebra and probability, discrete math and logic, or calculus.",
    ],
    glossary: [
      {
        term: "Mathematical modeling",
        termAr: "نمذجة رياضية",
        definition: {
          ar: "تمثيل سؤال واقعي بمعادلات للتنبؤ والقرار.",
          en: "Representing a real question with equations for prediction and decision.",
        },
      },
      {
        term: "Absolute error",
        termAr: "خطأ مطلق",
        definition: {
          ar: "قيمة مطلقة لفرق التنبؤ والحقيقي.",
          en: "Absolute difference between prediction and actual.",
        },
      },
      {
        term: "Relative error",
        termAr: "خطأ نسبي",
        definition: {
          ar: "الخطأ المطلق مقسومًا على الحقيقي نسبة.",
          en: "Absolute error divided by the actual, as a ratio.",
        },
      },
      {
        term: "Validation",
        termAr: "تحقق",
        definition: {
          ar: "اختبار نموذج على بيانات لم تُستخدم في بنائه.",
          en: "Testing a model on data not used to build it.",
        },
      },
      {
        term: "Feasible region",
        termAr: "منطقة ممكنة",
        definition: {
          ar: "قيم تحقق كل قيود المتباينات معًا.",
          en: "Values satisfying all inequality constraints together.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "slope = (1440 - 1000) / 4\nfactor = (1440 / 1000) ** 0.25\nprint([round(1000 * factor ** t) for t in range(9)])",
    quiz: [
      {
        questionAr: "نموذج خطي من (0, 100) و(2, 160) ميله وتنبؤه عند 5؟",
        questionEn:
          "Linear model from (0, 100) and (2, 160): slope and prediction at 5?",
        optionsAr: [
          "ميل 30 وتنبؤ 250",
          "ميل 60 وتنبؤ 400",
          "ميل 30 وتنبؤ 190",
          "ميل 80 وتنبؤ 500",
        ],
        optionsEn: [
          "Slope 30, prediction 250",
          "Slope 60, prediction 400",
          "Slope 30, prediction 190",
          "Slope 80, prediction 500",
        ],
        answer: 0,
        explanationAr: "الميل 60/2 = 30 والتنبؤ 100 + 150 = 250.",
        explanationEn: "Slope 60/2 = 30; prediction 100 + 150 = 250.",
      },
      {
        questionAr: "تنبؤ 900 وحقيقي 1000. الخطأ النسبي؟",
        questionEn: "Prediction 900, actual 1000. Relative error?",
        optionsAr: ["100%", "10%", "9%", "1%"],
        optionsEn: ["100%", "10%", "9%", "1%"],
        answer: 1,
        explanationAr: "المطلق 100 على الحقيقي 1000 يساوي 10%.",
        explanationEn: "Absolute 100 over actual 1000 equals 10%.",
      },
      {
        questionAr: "لماذا نقطة اختبار مستقلة؟",
        questionEn: "Why an independent test point?",
        optionsAr: [
          "لأنها أسرع حسابًا",
          "لأن النموذج بلا نقاط بناء",
          "لأن التحقق على بيانات البناء يجمّل الخطأ",
          "لأن الخطأ النسبي يحتاجها تعريفًا",
        ],
        optionsEn: [
          "Because it computes faster",
          "Because the model has no building points",
          "Because validating on building data flatters error",
          "Because relative error definition needs it",
        ],
        answer: 2,
        explanationAr: "الحكم العادل على بيانات لم يرها النموذج في بنائه.",
        explanationEn:
          "Fair judgment uses data the model did not see in building.",
      },
      {
        questionAr: "هدفك ذكاء اصطناعي بعد هذا الكورس. عبورك الأول الأنسب؟",
        questionEn: "Your goal is AI after this course. Best first crossing?",
        optionsAr: [
          "المثلثات فقط",
          "لا رياضيات بعد",
          "حفظ قوانين اللوغاريتمات فقط",
          "الجبر الخطي والاحتمالات والإحصاء",
        ],
        optionsEn: [
          "Trigonometry only",
          "No more mathematics",
          "Memorizing logarithm laws only",
          "Linear algebra and probability and statistics",
        ],
        answer: 3,
        explanationAr: "متجهات واحتمالات عماد تعلم الآلة الرياضي.",
        explanationEn:
          "Vectors and probability are machine learning's mathematical pillars.",
      },
    ],
  },
];
