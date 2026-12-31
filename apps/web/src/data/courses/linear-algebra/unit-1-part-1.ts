import type { CourseLesson } from "@/data/course-types";

export const linearAlgebraUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "vectors-geometry-operations",
    titleAr:
      "المتجهات (Vectors) وهندستها: سهم له مقدار واتجاه وبيانات لها معنى",
    titleEn:
      "Vectors and their geometry: an arrow with magnitude and direction, data with meaning",
    summaryAr:
      "مدخل الجبر الخطي (Linear Algebra) في مجال الرياضيات، ويمهّد لتعلم الآلة والرسوميات وعلم البيانات. تتعلّم ما المتجه (Vector)، وجمع المتجهات (Vector Addition)، والضرب في عدد قياسي (Scalar Multiplication)، والتركيب الخطي (Linear Combination) الذي تُبنى عليه كل الدروس التالية.",
    summaryEn:
      "Entry to Linear Algebra in the mathematics domain, preparing you for machine learning, graphics, and data science. You learn what a vector is, vector addition, scalar multiplication, and the linear combination on which every later lesson is built.",
    duration: "75 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/vectors.html",
    prerequisitesAr: [
      "متطلب سابق: جبر أساسي وإحداثيات نقطة في المستوى (x, y).",
      "موضع الكورس: مجال الرياضيات، قبل تعلم الآلة والرؤية الحاسوبية ومع الاحتمالات والإحصاء.",
    ],
    prerequisitesEn: [
      "Prerequisite: basic algebra and coordinates of a point in the plane (x, y).",
      "Course placement: mathematics domain, before machine learning and computer vision, alongside probability and statistics.",
    ],
    objectivesAr: [
      "تمييز المتجه (Vector) من العدد القياسي (Scalar) والنقطة (Point).",
      "جمع متجهين وطرحهما مكوّنًا بمكوّن وهندسيًا بقاعدة متوازي الأضلاع (Parallelogram Rule).",
      "ضرب متجه في عدد قياسي (Scalar Multiplication) وفهم أثر الإشارة والمقدار.",
      "بناء تركيب خطي (Linear Combination) لمتجهين وتفسيره حركةً أو خلطًا.",
      "تمثيل بيانات حقيقية (أسعار، درجات، خصائص) كمتجه في فضاء متعدد الأبعاد.",
    ],
    objectivesEn: [
      "Distinguish a vector from a scalar and a point.",
      "Add and subtract vectors component-wise and geometrically by the parallelogram rule.",
      "Multiply a vector by a scalar and understand the effect of sign and size.",
      "Build a linear combination of two vectors and interpret it as motion or mixing.",
      "Represent real data (prices, grades, features) as a vector in a multi-dimensional space.",
    ],
    explanationAr: [
      "المتجه (Vector) قائمة مرتبة من الأعداد تسمى مركّباته (Components)، مثل v = (3, 2). هندسيًا هو سهم يتحرك 3 خطوات أفقيًا وخطوتين عموديًا، وله مقدار (Magnitude) واتجاه (Direction) ولا يهم من أين يبدأ. أما العدد القياسي (Scalar) فعدد واحد مثل 5، والنقطة (Point) موقع ثابت؛ الفرق أن المتجه إزاحة (Displacement) يمكن نقلها لأي مكان دون أن تتغير.",
      "جمع المتجهات (Vector Addition) يتم مركّبة بمركّبة: (3, 2) + (1, 4) = (4, 6). هندسيًا نضع ذيل الثاني عند رأس الأول (قاعدة الرأس إلى الذيل Head-to-Tail) أو نرسم متوازي الأضلاع (Parallelogram) وقطره هو المجموع. الطرح جمع للمعكوس: v − w يعني v + (−w)، وهو المتجه من w إلى v، ولهذا يصلح لحساب الفرق بين موقعين أو بين بيانات يومين.",
      "الضرب في عدد قياسي (Scalar Multiplication) يمدّد السهم أو يقلّصه: 2v يضاعف الطول، و0.5v ينصّفه، و−v يعكس الاتجاه. التركيب الخطي (Linear Combination) هو a·v + b·w: خليط من متجهين بأوزان a وb. هذه العملية الصغيرة هي قلب الجبر الخطي كله؛ فحل المعادلات، وتمثيل الصور، وتدريب النماذج، كلها تراكيب خطية بأحجام أكبر.",
      "في البيانات، المتجه صف من الخصائص (Features): طالب بدرجات (80, 90, 70)، أو منتج بسعر ووزن وتقييم. عدد المركّبات هو البعد (Dimension). عندما ترى لاحقًا متجهًا من ألف مركّبة في نموذج لغوي، فهو الفكرة نفسها: سهم في فضاء لا نرسمه لكننا نحسب به بنفس القواعد تمامًا.",
    ],
    explanationEn: [
      "A vector is an ordered list of numbers called its components, such as v = (3, 2). Geometrically it is an arrow moving 3 steps horizontally and 2 vertically, with magnitude and direction, and its starting point does not matter. A scalar is a single number such as 5, and a point is a fixed location; a vector is a displacement that can be moved anywhere unchanged.",
      "Vector addition is component by component: (3, 2) + (1, 4) = (4, 6). Geometrically we place the tail of the second at the head of the first (head-to-tail) or draw the parallelogram whose diagonal is the sum. Subtraction adds the opposite: v − w means v + (−w), the vector from w to v, which is why it measures the difference between two positions or two days of data.",
      "Scalar multiplication stretches or shrinks the arrow: 2v doubles the length, 0.5v halves it, and −v reverses direction. A linear combination is a·v + b·w: a mix of two vectors with weights a and b. This small operation is the heart of all linear algebra; solving equations, representing images, and training models are all linear combinations at larger scale.",
      "In data, a vector is a row of features: a student with grades (80, 90, 70), or a product with price, weight, and rating. The number of components is the dimension. When you later meet a vector of a thousand components in a language model, it is the same idea: an arrow in a space we cannot draw but compute in with exactly the same rules.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: متجهان في المستوى ونجمعهما. غيّر رقمًا واحدًا بعد التشغيل ولاحظ النتيجة.",
            "(1) السطر الأول يعرّف المتجه v بمركّبتين: 3 أفقية و2 عمودية، والتعليق بعد # يشرح المعنى. (2) السطر الثاني يعرّف المتجه الثاني w بنفس الطريقة. (3) السطر الثالث يجمع مركّبة بمركّبة: الأولى مع الأولى 3+1، والثانية مع الثانية 2+4. الفهرس [0] يعني المركّبة الأولى لأن العدّ في بايثون يبدأ من صفر. (4) السطر الرابع يطبع المجموع (4, 6). جرّب تغيير w إلى (0, 0) وسترى أن المجموع هو v نفسه، فالمتجه الصفري (Zero Vector) عنصر محايد للجمع.",
          ],
          en: [
            "A small example that runs immediately: two vectors in the plane, added. Change one number after running and watch the result.",
            "(1) Line one defines vector v with two components: 3 horizontal and 2 vertical; the comment after # explains the meaning. (2) Line two defines the second vector w the same way. (3) Line three adds component by component: first with first 3+1, second with second 2+4. Index [0] means the first component because Python counting starts at zero. (4) Line four prints the sum (4, 6). Try setting w to (0, 0) and the sum is v itself: the zero vector is the additive identity.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "v = (3, 2)  # متجه: 3 أفقيًا و2 عموديًا\nw = (1, 4)  # متجه ثانٍ\ns = (v[0] + w[0], v[1] + w[1])\nprint(s)",
          explanation: {
            ar: "جمع متجهين مركّبة بمركّبة.",
            en: "Adding two vectors component by component.",
          },
          expectedOutput: "(4, 6)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم قبل أن تحسب",
            en: "Tip: draw before you compute",
          },
          body: {
            ar: "سهم على ورقة مربعات يكشف خطأ الإشارة فورًا؛ الرسم عادة المحترفين لا ضعف المبتدئين.",
            en: "An arrow on squared paper exposes a sign error instantly; drawing is a professional habit, not a beginner's weakness.",
          },
        },
      },
      {
        title: {
          ar: "الضرب القياسي والتركيب الخطي: الخلط بالأوزان",
          en: "Scalar multiplication and linear combinations: mixing with weights",
        },
        paragraphs: {
          ar: [
            "عندما نضرب متجهًا في عدد قياسي (Scalar) تتضاعف كل مركّباته بنفس العدد، فيبقى الاتجاه أو ينعكس ولا يدور أبدًا. أما التركيب الخطي (Linear Combination) a·v + b·w فيخلط اتجاهين مختلفين بأوزان نختارها، وبه نصل إلى نقاط جديدة في المستوى. سؤال «هل يمكن الوصول إلى هذه النقطة بخلط هذين المتجهين؟» سيتحول لاحقًا إلى سؤال الامتداد (Span) وحل الأنظمة.",
            "في البيانات، الأوزان هي الأهمية: درجة نهائية = 0.4·اختبار + 0.6·مشروع تركيب خطي لعددين، ومتوسط مرجّح (Weighted Average) لمتجهات خصائص تركيب خطي لمتجهات. كل نموذج خطي في تعلم الآلة يبدأ من هنا: أوزان تُضرب في خصائص وتُجمع.",
          ],
          en: [
            "Multiplying a vector by a scalar multiplies every component by the same number, so direction stays or flips but never rotates. A linear combination a·v + b·w mixes two different directions with chosen weights, reaching new points in the plane. The question 'can this point be reached by mixing these two vectors?' later becomes the span question and solving systems.",
            "In data, weights mean importance: a final grade = 0.4·exam + 0.6·project is a linear combination of numbers, and a weighted average of feature vectors is a linear combination of vectors. Every linear model in machine learning starts here: weights multiplied by features and summed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "v = (3, 2)\nw = (1, 4)\na, b = 2, -1\ncombo = (a * v[0] + b * w[0], a * v[1] + b * w[1])\nprint(combo)",
          explanation: {
            ar: "تركيب خطي 2v − w بوزنين 2 و−1.",
            en: "The linear combination 2v − w with weights 2 and −1.",
          },
          expectedOutput: "(5, 0)",
        },
        table: {
          title: {
            ar: "قرار: أي عملية لهذا المعنى؟",
            en: "Decision: which operation for this meaning?",
          },
          headers: {
            ar: ["المعنى بالكلام", "العملية", "مثال"],
            en: ["Meaning in words", "Operation", "Example"],
          },
          rows: [
            {
              cellsAr: ["حركتان متتاليتان", "الجمع v + w", "(3,2)+(1,4)=(4,6)"],
              cellsEn: [
                "Two moves in sequence",
                "Addition v + w",
                "(3,2)+(1,4)=(4,6)",
              ],
            },
            {
              cellsAr: [
                "الفرق بين موقعين",
                "الطرح v − w",
                "(3,2)−(1,4)=(2,−2)",
              ],
              cellsEn: [
                "Difference of two positions",
                "Subtraction v − w",
                "(3,2)−(1,4)=(2,−2)",
              ],
            },
            {
              cellsAr: [
                "نفس الاتجاه ضعف الطول",
                "الضرب القياسي 2v",
                "2(3,2)=(6,4)",
              ],
              cellsEn: [
                "Same direction, double length",
                "Scalar multiple 2v",
                "2(3,2)=(6,4)",
              ],
            },
            {
              cellsAr: ["خلط بأوزان أهمية", "تركيب خطي a·v+b·w", "2v−w=(5,0)"],
              cellsEn: [
                "Mixing with importance weights",
                "Linear combination a·v+b·w",
                "2v−w=(5,0)",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المتجه الصفري",
            en: "Note: the zero vector",
          },
          body: {
            ar: "المتجه الصفري (Zero Vector) كل مركّباته صفر، لا اتجاه له، وهو محايد الجمع؛ ضربه في أي عدد يعطيه نفسه.",
            en: "The zero vector has all components zero, no direction, and is the additive identity; any scalar multiple of it is itself.",
          },
        },
      },
      {
        title: {
          ar: "المتجهات في البيانات: من السهم إلى صف الخصائص",
          en: "Vectors in data: from arrow to feature row",
        },
        paragraphs: {
          ar: [
            "طالبان بدرجات ثلاث مواد متجهان في فضاء ثلاثي الأبعاد، ومجموعهما أو فرقهما له معنى: الفرق يوضح في أي مادة يتفوق أحدهما. المتوسط (Average) تركيب خطي بأوزان متساوية مجموعها واحد. هكذا تتحول الجداول إلى هندسة: كل صف نقطة، وكل عمود بعد.",
            "انتبه لوحدات القياس (Units): جمع درجات مع أسعار في متجه واحد حساب ممكن لكنه بلا معنى، وتطبيع البيانات (Normalization) قبل المقارنة درس عملي سنعود إليه في التعامد والمربعات الصغرى.",
          ],
          en: [
            "Two students with three subject grades are vectors in a three-dimensional space, and their difference is meaningful: it shows in which subject each leads. The average is a linear combination with equal weights summing to one. Tables become geometry: each row a point, each column a dimension.",
            "Mind units: adding grades to prices in one vector is computable but meaningless, and normalizing data before comparison is a practical lesson we revisit in orthogonality and least squares.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "ali = (80, 90, 70)\nsara = (85, 75, 95)\ndiff = tuple(s - a for a, s in zip(ali, sara))\nprint(diff)",
          explanation: {
            ar: "فرق درجات طالبين مركّبة بمركّبة باستخدام zip.",
            en: "Grade difference of two students component by component using zip.",
          },
          expectedOutput: "(5, -15, 25)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الأبعاد يجب أن تتطابق",
            en: "Warning: dimensions must match",
          },
          body: {
            ar: "لا يُجمع متجه من مركّبتين مع متجه من ثلاث؛ تطابق البعد (Dimension) شرط قبل أي عملية، وهو أكثر أخطاء NumPy شيوعًا.",
            en: "A two-component vector cannot be added to a three-component one; matching dimension is a precondition, and the most common NumPy error.",
          },
        },
      },
      {
        "title": {
          "ar": "المراجع وإصدار المنهج: أين ترجع كمهندس محترف",
          "en": "References and curriculum version: where to look things up like a professional"
        },
        "paragraphs": {
          "ar": [
            "لكل درس في هذا الكورس مرجع أساسي رسمي مرتبط بموضوعه مباشرة، تجده في رابط «المصدر الرسمي» أسفل الدرس. تعلّم الرجوع إليه عادة مهنية: حين يختلف سلوك أداة عما تتوقع، فالتوثيق الرسمي هو الحكم الأول قبل أي منتدى. والجدول التالي يجمع مرجع الكورس الأساسي وقراءة إضافية للمتقدمين والإصدار الذي يستهدفه المنهج، حتى تعرف حدود ما تتعلمه ومتى تحتاج تحديثًا.",
            "الكتاب التفاعلي فيه رسوم تتحرك بيدك؛ جرّب تغيير متجه ورؤية أثره قبل حل التمارين حسابيًا."
          ],
          "en": [
            "Every lesson in this course has a primary official reference tied directly to its topic, in the 'official source' link at the lesson's end. Learning to consult it is a professional habit: when a tool behaves unexpectedly, official documentation is the first judge before any forum. The table below gathers the course's primary reference, further reading for advanced learners, and the version this curriculum targets, so you know the boundaries of what you are learning and when you need an update.",
            "The interactive book has figures you move by hand; try changing a vector and seeing the effect before solving exercises algebraically."
          ]
        },
        "table": {
          "title": {
            "ar": "مراجع الكورس وإصداره المستهدف",
            "en": "Course references and target version"
          },
          "headers": {
            "ar": [
              "البند",
              "التفاصيل"
            ],
            "en": [
              "Item",
              "Details"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "المرجع الأساسي الرسمي",
                "كتاب Interactive Linear Algebra من Georgia Tech، وكل درس مرتبط بفصله"
              ],
              "cellsEn": [
                "Primary official reference",
                "Interactive Linear Algebra from Georgia Tech, each lesson linked to its chapter"
              ]
            },
            {
              "cellsAr": [
                "قراءة إضافية للمتقدمين",
                "محاضرات MIT 18.06 مع Gilbert Strang ومسار Khan Academy للتدريب"
              ],
              "cellsEn": [
                "Further reading",
                "MIT 18.06 lectures with Gilbert Strang and Khan Academy's track for practice"
              ]
            },
            {
              "cellsAr": [
                "الإصدار المستهدف",
                "لا إصدار برمجيًا؛ المنهج يتبع ترتيب الكتاب التفاعلي وموضوعات MIT 18.06"
              ],
              "cellsEn": [
                "Target version",
                "No software version; the curriculum follows the interactive book's order and MIT 18.06 topics"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع المركّبات متقاطعة",
          en: "Mistake: adding components crosswise",
        },
        body: {
          ar: "الأولى مع الأولى دائمًا؛ الخلط بين x وy يفسد الاتجاه بصمت.",
          en: "First with first, always; mixing x and y silently corrupts direction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار النقطة متجهًا دائمًا",
          en: "Mistake: treating every point as a vector",
        },
        body: {
          ar: "النقطة موقع، والمتجه إزاحة؛ جمع نقطتين بلا معنى غالبًا، أما طرحهما فيعطي متجه الفرق.",
          en: "A point is a location, a vector a displacement; adding two points is usually meaningless, subtracting them gives the difference vector.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان أثر الإشارة السالبة",
          en: "Mistake: forgetting the negative sign",
        },
        body: {
          ar: "−v يعكس الاتجاه تمامًا؛ في التركيب الخطي إشارة الوزن قرار لا زخرفة.",
          en: "−v reverses direction completely; in a linear combination the weight's sign is a decision, not decoration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تركيب خطي بوزنين",
          en: "Exercise: a two-weight combination",
        },
        prompt: {
          ar: "احسب 3v + 2w حيث v = (1, −2) وw = (4, 0)، وتحقق برسم تقريبي.",
          en: "Compute 3v + 2w where v = (1, −2) and w = (4, 0), and check with a rough sketch.",
        },
        requirements: {
          ar: ["حساب مركّبة بمركّبة.", "ذكر معنى كل وزن."],
          en: [
            "Component-by-component computation.",
            "State what each weight means.",
          ],
        },
        hint: {
          ar: "3v = (3, −6) و2w = (8, 0).",
          en: "3v = (3, −6) and 2w = (8, 0).",
        },
        solution: {
          language: "python",
          code: "v, w = (1, -2), (4, 0)\nprint(tuple(3 * a + 2 * b for a, b in zip(v, w)))",
          explanation: {
            ar: "النتيجة (11, −6): جمع (3, −6) و(8, 0).",
            en: "The result (11, −6): adding (3, −6) and (8, 0).",
          },
        },
      },
      {
        title: {
          ar: "تمرين: متوسط مرجّح لمتجهي خصائص",
          en: "Exercise: weighted average of feature vectors",
        },
        prompt: {
          ar: "منتجان بخصائص (سعر، تقييم): A = (100, 4) وB = (60, 5). احسب 0.25A + 0.75B وفسره.",
          en: "Two products with features (price, rating): A = (100, 4), B = (60, 5). Compute 0.25A + 0.75B and interpret.",
        },
        requirements: {
          ar: ["الأوزان مجموعها واحد.", "تفسير النتيجة كنقطة بين المنتجين."],
          en: [
            "Weights sum to one.",
            "Interpret the result as a point between the products.",
          ],
        },
        hint: {
          ar: "السعر: 25 + 45، والتقييم: 1 + 3.75.",
          en: "Price: 25 + 45; rating: 1 + 3.75.",
        },
        solution: {
          language: "python",
          code: "a, b = (100, 4), (60, 5)\nprint(tuple(0.25 * x + 0.75 * y for x, y in zip(a, b)))",
          explanation: {
            ar: "(70.0, 4.75) نقطة أقرب إلى B لأن وزنه أكبر.",
            en: "(70.0, 4.75), a point closer to B because its weight is larger.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتجه (Vector) مركّبات مرتبة: سهم له مقدار واتجاه، أو صف خصائص في البيانات.",
      "الجمع والطرح مركّبة بمركّبة، وهندسيًا رأس إلى ذيل أو متوازي أضلاع.",
      "الضرب القياسي يمدّد أو يعكس دون تدوير.",
      "التركيب الخطي (Linear Combination) a·v + b·w قلب الجبر الخطي كله.",
      "تطابق البعد شرط قبل أي عملية بين متجهين.",
    ],
    takeawaysEn: [
      "A vector is ordered components: an arrow with magnitude and direction, or a feature row in data.",
      "Addition and subtraction are component-wise; geometrically head-to-tail or parallelogram.",
      "Scalar multiplication stretches or flips without rotating.",
      "The linear combination a·v + b·w is the heart of all linear algebra.",
      "Matching dimension is required before any operation between vectors.",
    ],
    glossary: [
      {
        term: "Vector",
        termAr: "متجه",
        definition: {
          ar: "قائمة مرتبة من المركّبات تمثل إزاحة أو خصائص.",
          en: "An ordered list of components representing a displacement or features.",
        },
      },
      {
        term: "Scalar",
        termAr: "عدد قياسي",
        definition: {
          ar: "عدد واحد يضرب المتجه فيمدّده أو يعكسه.",
          en: "A single number multiplying a vector, stretching or flipping it.",
        },
      },
      {
        term: "Component",
        termAr: "مركّبة",
        definition: {
          ar: "قيمة واحدة داخل المتجه على محور معين.",
          en: "One value inside a vector along a given axis.",
        },
      },
      {
        term: "Linear combination",
        termAr: "تركيب خطي",
        definition: {
          ar: "مجموع متجهات مضروبة في أوزان قياسية.",
          en: "A sum of vectors multiplied by scalar weights.",
        },
      },
      {
        term: "Zero vector",
        termAr: "المتجه الصفري",
        definition: {
          ar: "متجه كل مركّباته صفر ومحايد الجمع.",
          en: "The vector of all zeros, the additive identity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "v = (3, 2)\nw = (1, 4)\nprint('v + w =', tuple(a + b for a, b in zip(v, w)))\nprint('2v - w =', tuple(2 * a - b for a, b in zip(v, w)))",
    quiz: [
      {
        questionAr: "متجهان v = (2, 5) وw = (3, −1). ما v + w؟",
        questionEn: "Vectors v = (2, 5), w = (3, −1). What is v + w?",
        optionsAr: ["(5, 4)", "(6, −5)", "(−1, 6)", "(5, 6)"],
        optionsEn: ["(5, 4)", "(6, −5)", "(−1, 6)", "(5, 6)"],
        answer: 0,
        explanationAr: "مركّبة بمركّبة: 2+3=5 و5+(−1)=4.",
        explanationEn: "Component-wise: 2+3=5 and 5+(−1)=4.",
      },
      {
        questionAr: "ماذا يفعل ضرب متجه في −3 هندسيًا؟",
        questionEn: "What does multiplying a vector by −3 do geometrically?",
        optionsAr: [
          "يدوّره 3 درجات",
          "يضاعف طوله ثلاث مرات ويعكس اتجاهه",
          "يقلّصه إلى الثلث",
          "لا يغيّر شيئًا",
        ],
        optionsEn: [
          "Rotates it 3 degrees",
          "Triples its length and reverses direction",
          "Shrinks it to a third",
          "Changes nothing",
        ],
        answer: 1,
        explanationAr: "المقدار 3 يمدّد، والإشارة السالبة تعكس الاتجاه.",
        explanationEn:
          "The size 3 stretches; the negative sign reverses direction.",
      },
      {
        questionAr: "درجة نهائية = 0.4·اختبار + 0.6·مشروع. هذه العملية تسمى؟",
        questionEn:
          "Final grade = 0.4·exam + 0.6·project. This operation is called?",
        optionsAr: [
          "ضربًا نقطيًا",
          "محددًا",
          "تركيبًا خطيًا (Linear Combination)",
          "إسقاطًا",
        ],
        optionsEn: [
          "A dot product",
          "A determinant",
          "A linear combination",
          "A projection",
        ],
        answer: 2,
        explanationAr: "أوزان قياسية في قيم تُجمع: تعريف التركيب الخطي.",
        explanationEn:
          "Scalar weights times values, summed: the definition of a linear combination.",
      },
      {
        questionAr: "لماذا لا يُجمع متجه درجات (80, 90) مع متجه (70, 60, 50)؟",
        questionEn:
          "Why can grade vector (80, 90) not be added to (70, 60, 50)?",
        optionsAr: [
          "لأن القيم كبيرة",
          "لأن الإشارات موجبة",
          "لأن الجمع ممنوع في البيانات",
          "لاختلاف البعد (Dimension): مركّبتان مقابل ثلاث",
        ],
        optionsEn: [
          "Values are large",
          "Signs are positive",
          "Addition is forbidden in data",
          "Dimensions differ: two components versus three",
        ],
        answer: 3,
        explanationAr: "الجمع مركّبة بمركّبة ويتطلب عددًا متساويًا من المركّبات.",
        explanationEn:
          "Addition is component-wise and needs equal component counts.",
      },
    ],
  },
  {
    slug: "dot-product-norms-angles",
    titleAr:
      "الضرب النقطي (Dot Product) والمعيار (Norm) والزاوية: قياس الطول والتشابه",
    titleEn: "Dot product, norm, and angle: measuring length and similarity",
    summaryAr:
      "الضرب النقطي (Dot Product) عدد واحد يلخّص علاقة متجهين: طولهما وزاويتهما. تتعلّم المعيار (Norm)، ومتجه الوحدة (Unit Vector)، والتعامد (Orthogonality)، وتشابه جيب التمام (Cosine Similarity) الذي تقوم عليه محركات البحث والتوصية.",
    summaryEn:
      "The dot product is one number summarizing two vectors: their lengths and angle. You learn the norm, unit vectors, orthogonality, and cosine similarity, on which search and recommendation engines stand.",
    duration: "80 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/dot-product.html",
    prerequisitesAr: [
      "الدرس السابق: المتجهات وجمعها وضربها القياسي.",
      "نظرية فيثاغورس وجيب تمام زاوية بسيطة.",
    ],
    prerequisitesEn: [
      "Previous lesson: vectors, addition, and scalar multiplication.",
      "The Pythagorean theorem and cosine of a simple angle.",
    ],
    objectivesAr: [
      "حساب الضرب النقطي (Dot Product) مركّبة بمركّبة وتفسير إشارته.",
      "حساب معيار (Norm) متجه وتحويله إلى متجه وحدة (Unit Vector).",
      "استخدام العلاقة v·w = |v||w|cos θ لقياس الزاوية والتعامد (Orthogonality).",
      "تطبيق متباينة كوشي-شوارتز (Cauchy-Schwarz) ومتباينة المثلث (Triangle Inequality).",
      "حساب تشابه جيب التمام (Cosine Similarity) بين متجهي خصائص وتفسيره.",
    ],
    objectivesEn: [
      "Compute the dot product component-wise and interpret its sign.",
      "Compute a vector's norm and normalize it to a unit vector.",
      "Use v·w = |v||w|cos θ to measure angle and orthogonality.",
      "Apply the Cauchy-Schwarz and triangle inequalities.",
      "Compute and interpret cosine similarity between feature vectors.",
    ],
    explanationAr: [
      "الضرب النقطي (Dot Product) لمتجهين v·w هو مجموع حواصل ضرب المركّبات المتناظرة: (3, 2)·(1, 4) = 3 + 8 = 11. النتيجة عدد قياسي (Scalar) لا متجه، ومن هنا جاء اسم «النقطي». إشارته تخبرك بالاتجاه النسبي: موجب يعني زاوية حادة واتجاهًا متقاربًا، وسالب زاوية منفرجة، وصفر تعامد (Orthogonality) تام.",
      "معيار المتجه (Norm) |v| هو طوله بفيثاغورس: جذر مجموع مربعات المركّبات، فطول (3, 4) يساوي 5. لاحظ أن v·v = |v|²، فالضرب النقطي مع النفس يقيس الطول. قسمة المتجه على معياره تعطي متجه وحدة (Unit Vector) طوله 1 بنفس الاتجاه، وهي خطوة التطبيع (Normalization) قبل مقارنة الاتجاهات بعدل.",
      "الصيغة الهندسية v·w = |v||w|cos θ تربط الحساب بالزاوية θ بين المتجهين. منها تشابه جيب التمام (Cosine Similarity) = v·w ÷ (|v||w|) قيمة بين −1 و1: قريب من 1 تشابه اتجاه، وقريب من صفر لا علاقة، وسالب تعاكس. متباينة كوشي-شوارتز (Cauchy-Schwarz) |v·w| ≤ |v||w| تضمن ألا يتجاوز التشابه هذا المدى، ومتباينة المثلث (Triangle Inequality) تقول إن الطريق المباشر أقصر من المنعطف.",
      "في محركات البحث يُمثَّل كل مستند بمتجه تكرار كلمات، ويُرتَّب بتشابه جيب التمام مع متجه الاستعلام؛ وفي التوصية يُقارن ذوق مستخدمين بنفس الطريقة. الضرب النقطي أيضًا هو عملية «الأوزان في الخصائص» في كل نموذج خطي وشبكة عصبية: w·x + b.",
    ],
    explanationEn: [
      "The dot product v·w is the sum of products of matching components: (3, 2)·(1, 4) = 3 + 8 = 11. The result is a scalar, not a vector. Its sign tells relative direction: positive means an acute angle and aligned directions, negative an obtuse angle, and zero exact orthogonality.",
      "The norm |v| is the length by Pythagoras: square root of summed squared components, so (3, 4) has length 5. Note v·v = |v|²: dotting with itself measures length. Dividing by the norm gives a unit vector of length 1 in the same direction, the normalization step before fairly comparing directions.",
      "The geometric form v·w = |v||w|cos θ links computation to the angle θ between vectors. From it, cosine similarity = v·w / (|v||w|) lies between −1 and 1: near 1 similar direction, near zero unrelated, negative opposite. Cauchy-Schwarz |v·w| ≤ |v||w| guarantees this range, and the triangle inequality says the direct path is shortest.",
      "In search engines each document is a word-frequency vector ranked by cosine similarity to the query vector; in recommendation, user tastes are compared the same way. The dot product is also the 'weights times features' operation in every linear model and neural network: w·x + b.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: ضرب نقطي لمتجهين قصيرين. غيّر رقمًا واحدًا ولاحظ الإشارة.",
            "(1) السطران الأولان يعرّفان المتجهين v وw. (2) السطر الثالث يضرب المركّبات المتناظرة: 3×1 و2×4، ثم يجمع الناتجين 3 + 8. (3) السطر الرابع يطبع 11، عددًا موجبًا يعني أن الزاوية بين المتجهين حادة. جرّب w = (−1, 0) وستحصل على −3 أي اتجاهان متعاكسان جزئيًا.",
          ],
          en: [
            "A small example that runs immediately: dot product of two short vectors. Change one number and watch the sign.",
            "(1) The first two lines define vectors v and w. (2) Line three multiplies matching components, 3×1 and 2×4, then adds the results 3 + 8. (3) Line four prints 11, a positive number meaning an acute angle. Try w = (−1, 0) for −3, partially opposite directions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "v = (3, 2)  # متجه أول\nw = (1, 4)  # متجه ثانٍ\ndot = v[0] * w[0] + v[1] * w[1]\nprint(dot)",
          explanation: {
            ar: "ضرب نقطي مركّبة بمركّبة ثم جمع.",
            en: "Dot product: multiply matching components, then sum.",
          },
          expectedOutput: "11",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ الإشارة أولًا",
            en: "Tip: read the sign first",
          },
          body: {
            ar: "قبل القيمة اسأل: موجب أم صفر أم سالب؟ الإشارة وحدها تحكي قصة الزاوية.",
            en: "Before the value ask: positive, zero, or negative? The sign alone tells the angle story.",
          },
        },
      },
      {
        title: {
          ar: "المعيار ومتجه الوحدة: الطول ثم التطبيع",
          en: "Norm and unit vector: length, then normalize",
        },
        paragraphs: {
          ar: [
            "طول (3, 4) يساوي 5 لأن 9 + 16 = 25 وجذرها 5. متجه الوحدة (Unit Vector) في اتجاهه هو (0.6, 0.8) وطوله 1 تمامًا. التطبيع (Normalization) يفصل الاتجاه عن الحجم: مستند طويل وآخر قصير عن نفس الموضوع يصبحان قابلين للمقارنة.",
            "المسافة (Distance) بين نقطتين هي معيار فرقهما |v − w|. ومتجه الوحدة في اتجاه الفرق يخبرك «أي طريق» بينما المعيار يخبرك «كم بعيدًا»؛ فصل السؤالين عادة هندسية أساسية في الرسوميات والروبوتات.",
          ],
          en: [
            "The length of (3, 4) is 5 because 9 + 16 = 25. Its unit vector is (0.6, 0.8), length exactly 1. Normalization separates direction from size: a long and a short document on the same topic become comparable.",
            "Distance between two points is the norm of their difference |v − w|. The unit vector along the difference says 'which way' while the norm says 'how far'; separating the two questions is a core habit in graphics and robotics.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nv = (3, 4)\nnorm = math.sqrt(v[0]**2 + v[1]**2)\nunit = (v[0] / norm, v[1] / norm)\nprint(norm, unit)",
          explanation: {
            ar: "معيار (3, 4) ومتجه وحدته.",
            en: "Norm of (3, 4) and its unit vector.",
          },
          expectedOutput: "5.0 (0.6, 0.8)",
        },
        table: {
          title: {
            ar: "قرار: ماذا تعني قيمة الضرب النقطي؟",
            en: "Decision: what does the dot product value mean?",
          },
          headers: {
            ar: ["القيمة", "الزاوية", "المعنى"],
            en: ["Value", "Angle", "Meaning"],
          },
          rows: [
            {
              cellsAr: ["v·w موجب", "حادة أقل من 90°", "اتجاهان متقاربان"],
              cellsEn: [
                "v·w positive",
                "Acute, under 90°",
                "Aligned directions",
              ],
            },
            {
              cellsAr: ["v·w = 0", "قائمة 90°", "تعامد (Orthogonal)"],
              cellsEn: ["v·w = 0", "Right, 90°", "Orthogonal"],
            },
            {
              cellsAr: [
                "v·w سالب",
                "منفرجة أكبر من 90°",
                "اتجاهان متعاكسان جزئيًا",
              ],
              cellsEn: [
                "v·w negative",
                "Obtuse, over 90°",
                "Partially opposite",
              ],
            },
            {
              cellsAr: ["v·v", "صفر مع النفس", "مربع الطول |v|²"],
              cellsEn: ["v·v", "Zero with itself", "Squared length |v|²"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التعامد في البيانات",
            en: "Note: orthogonality in data",
          },
          body: {
            ar: "متجهان متعامدان في البيانات يعنيان لا تشابه اتجاه؛ في الاحتمالات يقترب من الاستقلال لكنه ليس هو تمامًا.",
            en: "Orthogonal data vectors mean no directional similarity; in probability it resembles independence but is not identical.",
          },
        },
      },
      {
        title: {
          ar: "تشابه جيب التمام: ترتيب المستندات والأذواق",
          en: "Cosine similarity: ranking documents and tastes",
        },
        paragraphs: {
          ar: [
            "مستندان بتكرار ثلاث كلمات: A = (2, 1, 0) وB = (4, 2, 0). الثاني ضعف الأول عدديًا لكن اتجاهه نفسه، فتشابه جيب التمام (Cosine Similarity) يساوي 1. لهذا يفضّل البحث التشابه على المسافة الخام عندما يختلف حجم المستندات.",
            "لكن التشابه يتجاهل الحجم قصدًا؛ إن كان الحجم معلومة (كقيمة مشتريات) فالمسافة أو الضرب النقطي الخام أنسب. اختيار المقياس قرار نمذجة (Modeling Decision) لا تفصيل حسابي.",
          ],
          en: [
            "Two documents with three word counts: A = (2, 1, 0), B = (4, 2, 0). The second is numerically double but same direction, so cosine similarity equals 1. Search prefers similarity over raw distance when document sizes differ.",
            "But similarity deliberately ignores size; if size is information (purchase value), distance or raw dot product fits better. Choosing the metric is a modeling decision, not a computational detail.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\na = (2, 1, 0)\nb = (4, 2, 0)\ndot = sum(x * y for x, y in zip(a, b))\nna = math.sqrt(sum(x * x for x in a))\nnb = math.sqrt(sum(y * y for y in b))\nprint(round(dot / (na * nb), 3))",
          explanation: {
            ar: "تشابه جيب التمام بين مستندين بنفس الاتجاه.",
            en: "Cosine similarity of two same-direction documents.",
          },
          expectedOutput: "1.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: متجه صفري لا اتجاه له",
            en: "Warning: the zero vector has no direction",
          },
          body: {
            ar: "تشابه جيب التمام مع متجه صفري قسمة على صفر؛ عالجه حالة خاصة في الكود قبل الحساب.",
            en: "Cosine similarity with a zero vector divides by zero; handle it as a special case before computing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن الضرب النقطي متجهًا",
          en: "Mistake: thinking the dot product is a vector",
        },
        body: {
          ar: "النتيجة عدد قياسي واحد؛ إن أردت متجهًا فأنت تفكر في عملية أخرى.",
          en: "The result is one scalar; if you want a vector you mean another operation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة تشابه دون تطبيع",
          en: "Mistake: comparing similarity without normalizing",
        },
        body: {
          ar: "الضرب الخام يكبر مع طول المتجهات؛ اقسم على المعيارين لقياس الاتجاه فقط.",
          en: "The raw product grows with lengths; divide by both norms to measure direction only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان الجذر في المعيار",
          en: "Mistake: forgetting the square root in the norm",
        },
        body: {
          ar: "مجموع المربعات هو |v|² لا |v|؛ الخلط يفسد كل مسافة لاحقة.",
          en: "The sum of squares is |v|², not |v|; confusing them corrupts every later distance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: زاوية من ضرب نقطي",
          en: "Exercise: angle from a dot product",
        },
        prompt: {
          ar: "احسب تشابه جيب التمام بين v = (1, 0) وw = (1, 1) وفسّر الزاوية.",
          en: "Compute cosine similarity between v = (1, 0) and w = (1, 1) and interpret the angle.",
        },
        requirements: {
          ar: ["حساب الضرب والمعيارين.", "ربط النتيجة بزاوية 45°."],
          en: [
            "Compute the dot product and both norms.",
            "Relate the result to a 45° angle.",
          ],
        },
        hint: {
          ar: "v·w = 1 و|w| = جذر 2.",
          en: "v·w = 1 and |w| = sqrt(2).",
        },
        solution: {
          language: "python",
          code: "import math\nv, w = (1, 0), (1, 1)\ndot = sum(x * y for x, y in zip(v, w))\nprint(round(dot / math.sqrt(2), 3))",
          explanation: {
            ar: "0.707 تقريبًا وهو cos 45°.",
            en: "About 0.707, which is cos 45°.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص تعامد",
          en: "Exercise: checking orthogonality",
        },
        prompt: {
          ar: "هل المتجهان (2, −1) و(1, 2) متعامدان؟ برهن بالحساب واذكر معنى ذلك هندسيًا.",
          en: "Are (2, −1) and (1, 2) orthogonal? Prove by computation and state the geometric meaning.",
        },
        requirements: {
          ar: ["ضرب نقطي كامل.", "تفسير الصفر زاوية قائمة."],
          en: ["Full dot product.", "Interpret zero as a right angle."],
        },
        hint: {
          ar: "2×1 + (−1)×2.",
          en: "2×1 + (−1)×2.",
        },
        solution: {
          language: "python",
          code: "v, w = (2, -1), (1, 2)\nprint(sum(x * y for x, y in zip(v, w)))",
          explanation: {
            ar: "الصفر يعني تعامدًا تامًا بزاوية 90°.",
            en: "Zero means exact orthogonality at 90°.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الضرب النقطي (Dot Product) مجموع حواصل المركّبات المتناظرة ونتيجته عدد قياسي.",
      "إشارة الضرب النقطي تحكي الزاوية: موجب حادة، صفر تعامد، سالب منفرجة.",
      "المعيار (Norm) طول المتجه، وقسمته عليه تعطي متجه وحدة (Unit Vector).",
      "تشابه جيب التمام (Cosine Similarity) يقيس الاتجاه بين −1 و1 بلا أثر للحجم.",
      "كوشي-شوارتز ومتباينة المثلث حدود هندسية تحكم كل القياسات.",
    ],
    takeawaysEn: [
      "The dot product sums matching-component products; its result is a scalar.",
      "The sign tells the angle: positive acute, zero orthogonal, negative obtuse.",
      "The norm is length; dividing by it gives a unit vector.",
      "Cosine similarity measures direction between −1 and 1, ignoring size.",
      "Cauchy-Schwarz and the triangle inequality bound every measurement.",
    ],
    glossary: [
      {
        term: "Dot product",
        termAr: "الضرب النقطي",
        definition: {
          ar: "مجموع حواصل ضرب المركّبات المتناظرة.",
          en: "Sum of products of matching components.",
        },
      },
      {
        term: "Norm",
        termAr: "المعيار",
        definition: {
          ar: "طول المتجه بجذر مجموع مربعات مركّباته.",
          en: "Vector length: root of summed squared components.",
        },
      },
      {
        term: "Unit vector",
        termAr: "متجه الوحدة",
        definition: {
          ar: "متجه طوله 1 في اتجاه معين.",
          en: "A vector of length 1 in a given direction.",
        },
      },
      {
        term: "Orthogonal",
        termAr: "متعامد",
        definition: {
          ar: "زاوية قائمة وضرب نقطي صفري.",
          en: "Right angle and zero dot product.",
        },
      },
      {
        term: "Cosine similarity",
        termAr: "تشابه جيب التمام",
        definition: {
          ar: "الضرب النقطي مقسومًا على المعيارين.",
          en: "Dot product divided by both norms.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import math\nv, w = (3, 2), (1, 4)\ndot = sum(x * y for x, y in zip(v, w))\nprint('dot =', dot)\nprint('|v| =', round(math.sqrt(sum(x*x for x in v)), 3))",
    quiz: [
      {
        questionAr: "ما (2, 3)·(4, −1)؟",
        questionEn: "What is (2, 3)·(4, −1)?",
        optionsAr: ["5", "11", "−5", "(8, −3)"],
        optionsEn: ["5", "11", "−5", "(8, −3)"],
        answer: 0,
        explanationAr: "8 + (−3) = 5، عدد قياسي لا متجه.",
        explanationEn: "8 + (−3) = 5, a scalar not a vector.",
      },
      {
        questionAr: "متجهان ضربهما النقطي صفر. ماذا تستنتج؟",
        questionEn: "Two vectors have dot product zero. What follows?",
        optionsAr: [
          "أحدهما صفري حتمًا",
          "هما متعامدان (Orthogonal) بزاوية 90°",
          "هما متساويان",
          "طولاهما متساويان",
        ],
        optionsEn: [
          "One must be zero",
          "They are orthogonal at 90°",
          "They are equal",
          "Their lengths are equal",
        ],
        answer: 1,
        explanationAr:
          "الصفر يعني cos θ = 0 أي زاوية قائمة، ما لم يكن أحدهما صفريًا.",
        explanationEn:
          "Zero means cos θ = 0, a right angle, unless one is the zero vector.",
      },
      {
        questionAr:
          "مستندان أحدهما ضعف الآخر في كل تكرار كلمة. تشابه جيب التمام بينهما؟",
        questionEn:
          "One document doubles the other's every word count. Their cosine similarity?",
        optionsAr: ["0.5", "2", "1 لأن الاتجاه نفسه", "0"],
        optionsEn: ["0.5", "2", "1, because direction is identical", "0"],
        answer: 2,
        explanationAr: "التطبيع يلغي الحجم ويبقي الاتجاه، فالتشابه تام.",
        explanationEn:
          "Normalization cancels size and keeps direction, so similarity is perfect.",
      },
      {
        questionAr: "ما معيار المتجه (6, 8)؟",
        questionEn: "What is the norm of (6, 8)?",
        optionsAr: ["14", "100", "48", "10"],
        optionsEn: ["14", "100", "48", "10"],
        answer: 3,
        explanationAr: "جذر (36 + 64) = جذر 100 = 10.",
        explanationEn: "sqrt(36 + 64) = sqrt(100) = 10.",
      },
    ],
  },
  {
    slug: "matrices-operations-transpose",
    titleAr:
      "المصفوفات (Matrices) وعملياتها والمنقولة (Transpose): جدول أعداد يحوّل ويخزّن",
    titleEn:
      "Matrices, their operations, and transpose: a table of numbers that stores and transforms",
    summaryAr:
      "المصفوفة (Matrix) جدول مستطيل من الأعداد بصفوف (Rows) وأعمدة (Columns). تتعلّم الجمع والضرب القياسي والمنقولة (Transpose)، وقراءة مصفوفة كبيانات وكتحويل، ومصفوفات خاصة: الوحدة (Identity) والقطرية (Diagonal) والمتناظرة (Symmetric).",
    summaryEn:
      "A matrix is a rectangular table of numbers with rows and columns. You learn addition, scalar multiplication, transpose, reading a matrix as data and as a transformation, and special matrices: identity, diagonal, and symmetric.",
    duration: "75 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/chap-matrices.html",
    prerequisitesAr: [
      "الدرسان السابقان: المتجهات والضرب النقطي.",
      "قراءة جدول بيانات بصفوف وأعمدة.",
    ],
    prerequisitesEn: [
      "Previous lessons: vectors and the dot product.",
      "Reading a data table with rows and columns.",
    ],
    objectivesAr: [
      "تحديد أبعاد مصفوفة (Dimensions) m×n وعنصرها a_ij بفهرسة صحيحة.",
      "جمع مصفوفتين وضرب مصفوفة في عدد قياسي وذكر شروط الأبعاد.",
      "حساب المنقولة (Transpose) وفهم تبديل الصفوف والأعمدة.",
      "تمييز مصفوفة الوحدة (Identity) والقطرية (Diagonal) والمتناظرة (Symmetric).",
      "قراءة مصفوفة بيانات: كل صف عيّنة وكل عمود خاصية، والعكس بالمنقولة.",
    ],
    objectivesEn: [
      "State a matrix's dimensions m×n and its entry a_ij with correct indexing.",
      "Add matrices and scale a matrix, stating dimension conditions.",
      "Compute the transpose and understand swapping rows and columns.",
      "Recognize identity, diagonal, and symmetric matrices.",
      "Read a data matrix: each row a sample, each column a feature, swapped by transpose.",
    ],
    explanationAr: [
      "المصفوفة (Matrix) جدول أعداد في m صفًا (Rows) وn عمودًا (Columns)، وتُكتب أبعادها m×n. العنصر a_ij في الصف i والعمود j؛ اتفاق «الصف أولًا» عالمي في الرياضيات، بينما فهرسة بايثون تبدأ من صفر فعنصر الصف الأول عمود ثانٍ هو A[0][1]. المتجه نفسه مصفوفة خاصة: عمود واحد أو صف واحد.",
      "جمع المصفوفات (Matrix Addition) عنصر بعنصر ويشترط تطابق الأبعاد تمامًا، والضرب القياسي (Scalar Multiplication) يضرب كل عنصر. المنقولة (Transpose) Aᵀ تبدّل الصفوف والأعمدة: مصفوفة 2×3 تصبح 3×2، و(Aᵀ)ᵀ = A. في البيانات، منقولة مصفوفة العيّنات×الخصائص تجعل كل عمود عيّنة، وهي عملية يومية في NumPy بكتابة A.T.",
      "مصفوفات خاصة تختصر الكلام: مصفوفة الوحدة (Identity Matrix) I قطرها آحاد وباقيها أصفار وتعمل كالعدد 1، والمصفوفة القطرية (Diagonal Matrix) أصفار خارج القطر الرئيسي (Main Diagonal)، والمتناظرة (Symmetric Matrix) تحقق Aᵀ = A وتظهر في مصفوفات التغاير (Covariance) والمسافات. المصفوفة الصفرية (Zero Matrix) محايد الجمع.",
      "قراءتان للمصفوفة ستلازمانك: بيانات (Data) صفوفها عيّنات وأعمدتها خصائص، وتحويل (Transformation) أعمدته صور متجهات الأساس. الجمع والمنقولة يخدمان القراءة الأولى، والدرس التالي عن ضرب المصفوفات يفتح الثانية.",
    ],
    explanationEn: [
      "A matrix is a table of numbers in m rows and n columns, dimensions m×n. Entry a_ij sits in row i, column j; 'row first' is the universal convention, while Python indexing starts at zero so row one, column two is A[0][1]. A vector is a special matrix: one column or one row.",
      "Matrix addition is entry by entry and requires identical dimensions; scalar multiplication multiplies every entry. The transpose Aᵀ swaps rows and columns: a 2×3 matrix becomes 3×2, and (Aᵀ)ᵀ = A. In data, transposing samples×features makes each column a sample, a daily NumPy operation written A.T.",
      "Special matrices shorten speech: the identity matrix I has ones on the diagonal and zeros elsewhere and acts like the number 1; a diagonal matrix is zero off the main diagonal; a symmetric matrix satisfies Aᵀ = A and appears in covariance and distance matrices. The zero matrix is the additive identity.",
      "Two readings of a matrix will stay with you: data, whose rows are samples and columns features; and transformation, whose columns are images of basis vectors. Addition and transpose serve the first reading; the next lesson on matrix multiplication opens the second.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: مصفوفة 2×2 نجمعها مع أخرى. غيّر عنصرًا واحدًا ولاحظ موضعه في النتيجة.",
            "(1) السطر الأول يعرّف المصفوفة A قائمةَ صفوف: الصف الأول [1, 2] والثاني [3, 4]. (2) السطر الثاني يعرّف B بنفس الأبعاد 2×2، وهو شرط الجمع. (3) السطر الثالث يجمع عنصرًا بعنصر: i رقم الصف وj رقم العمود، وكلاهما يبدأ من صفر في بايثون. (4) السطر الرابع يطبع [[11, 22], [33, 44]]. جرّب تغيير B[0][0] وستتغير النتيجة في الموضع نفسه فقط.",
          ],
          en: [
            "A small example that runs immediately: a 2×2 matrix added to another. Change one entry and watch its place in the result.",
            "(1) Line one defines matrix A as a list of rows: first row [1, 2], second [3, 4]. (2) Line two defines B with the same 2×2 dimensions, the condition for addition. (3) Line three adds entry by entry: i is the row index, j the column, both starting at zero in Python. (4) Line four prints [[11, 22], [33, 44]]. Change B[0][0] and only that position changes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "A = [[1, 2], [3, 4]]  # صفان وعمودان\nB = [[10, 20], [30, 40]]\nS = [[A[i][j] + B[i][j] for j in range(2)] for i in range(2)]\nprint(S)",
          explanation: {
            ar: "جمع مصفوفتين عنصرًا بعنصر.",
            en: "Adding two matrices entry by entry.",
          },
          expectedOutput: "[[11, 22], [33, 44]]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الصف أولًا دائمًا",
            en: "Tip: row first, always",
          },
          body: {
            ar: "عند قراءة a_ij قل «صف i عمود j» بصوت مسموع حتى تصبح عادة؛ نصف أخطاء المصفوفات تبديل صامت.",
            en: "Reading a_ij, say 'row i, column j' aloud until it is habit; half of matrix errors are silent swaps.",
          },
        },
      },
      {
        title: {
          ar: "المنقولة: الصفوف تصبح أعمدة",
          en: "Transpose: rows become columns",
        },
        paragraphs: {
          ar: [
            "منقولة A = [[1, 2, 3], [4, 5, 6]] هي [[1, 4], [2, 5], [3, 6]]: الصف الأول صار عمودًا أول. في البيانات هذا يعني تحويل «كل صف طالب» إلى «كل عمود طالب» لتناسب عملية تالية، وفي الهندسة هو عكس اتجاه علاقة بين فضاءين.",
            "المصفوفة المتناظرة (Symmetric) لا تتغير بالمنقولة، كجدول مسافات بين مدن: المسافة من أ إلى ب تساوي من ب إلى أ. فحص التناظر فحص سلامة سريع لمصفوفات التغاير والتشابه قبل استخدامها.",
          ],
          en: [
            "The transpose of A = [[1, 2, 3], [4, 5, 6]] is [[1, 4], [2, 5], [3, 6]]: the first row became the first column. In data this turns 'each row a student' into 'each column a student' to fit the next operation; in geometry it reverses a relation between two spaces.",
            "A symmetric matrix is unchanged by transpose, like a city distance table: distance from A to B equals B to A. Checking symmetry is a quick sanity check for covariance and similarity matrices before use.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "A = [[1, 2, 3], [4, 5, 6]]\nT = [[A[i][j] for i in range(2)] for j in range(3)]\nprint(T)",
          explanation: {
            ar: "منقولة مصفوفة 2×3 تصبح 3×2.",
            en: "Transpose of a 2×3 matrix becomes 3×2.",
          },
          expectedOutput: "[[1, 4], [2, 5], [3, 6]]",
        },
        table: {
          title: {
            ar: "قرار: أي مصفوفة خاصة هذه؟",
            en: "Decision: which special matrix is this?",
          },
          headers: {
            ar: ["الشكل", "الاسم", "الخاصية"],
            en: ["Shape", "Name", "Property"],
          },
          rows: [
            {
              cellsAr: [
                "قطر آحاد وباقٍ أصفار",
                "الوحدة (Identity) I",
                "تعمل كالعدد 1",
              ],
              cellsEn: [
                "Ones on diagonal, zeros else",
                "Identity I",
                "Acts like the number 1",
              ],
            },
            {
              cellsAr: [
                "أصفار خارج القطر",
                "قطرية (Diagonal)",
                "تمديد كل محور مستقلًا",
              ],
              cellsEn: [
                "Zeros off the diagonal",
                "Diagonal",
                "Scales each axis independently",
              ],
            },
            {
              cellsAr: ["Aᵀ = A", "متناظرة (Symmetric)", "مسافات وتغاير"],
              cellsEn: ["Aᵀ = A", "Symmetric", "Distances and covariance"],
            },
            {
              cellsAr: ["كلها أصفار", "صفرية (Zero)", "محايد الجمع"],
              cellsEn: ["All zeros", "Zero matrix", "Additive identity"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أثر المصفوفة",
            en: "Note: the trace",
          },
          body: {
            ar: "أثر المصفوفة (Trace) مجموع عناصر القطر الرئيسي، وسيظهر لاحقًا مساويًا لمجموع القيم الذاتية.",
            en: "The trace is the sum of main-diagonal entries, later equal to the sum of eigenvalues.",
          },
        },
      },
      {
        title: {
          ar: "مصفوفة البيانات: عيّنات في خصائص",
          en: "The data matrix: samples by features",
        },
        paragraphs: {
          ar: [
            "ثلاثة طلاب وأربع مواد: مصفوفة 3×4 كل صف طالب وكل عمود مادة. متوسط كل عمود متوسط المادة، ومتوسط كل صف متوسط الطالب؛ المنقولة تبدّل أيّهما أسهل حسابًا في أداتك. تسمية المحاور صراحة في الكود والتوثيق تمنع كوارث صامتة في خطوط البيانات.",
            "عندما تكبر المصفوفة إلى مليون صف، تبقى العمليات نفسها لكن التخزين والسرعة يصبحان قرارًا: مصفوفات متناثرة (Sparse Matrices) أغلبها أصفار تُخزَّن بعناصرها غير الصفرية فقط، كما في بيانات النصوص والتوصية.",
          ],
          en: [
            "Three students and four subjects: a 3×4 matrix, each row a student, each column a subject. Column means are subject averages; row means are student averages; transpose swaps which is easier in your tool. Naming axes explicitly in code and docs prevents silent disasters in data pipelines.",
            "When the matrix grows to a million rows the operations stay the same but storage and speed become decisions: sparse matrices, mostly zeros, are stored by their nonzero entries only, as in text and recommendation data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "grades = [[80, 90, 70, 85], [60, 75, 88, 92], [95, 85, 80, 78]]\nrow_means = [sum(r) / len(r) for r in grades]\nprint([round(m, 1) for m in row_means])",
          explanation: {
            ar: "متوسط كل طالب من صفوف مصفوفة الدرجات.",
            en: "Each student's average from the grade matrix rows.",
          },
          expectedOutput: "[81.2, 78.8, 84.5]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أبعاد الجمع لا تُفاوض",
            en: "Warning: addition dimensions are non-negotiable",
          },
          body: {
            ar: "مصفوفة 2×3 لا تُجمع مع 3×2 ولو تساوى عدد العناصر؛ الشكل شرط لا العدد.",
            en: "A 2×3 matrix cannot be added to a 3×2 even with equal entry counts; shape is the condition, not count.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة الأبعاد أعمدة×صفوف",
          en: "Mistake: reading dimensions as columns×rows",
        },
        body: {
          ar: "الاتفاق صفوف×أعمدة m×n؛ عكسه يقلب كل عملية لاحقة.",
          en: "The convention is rows×columns m×n; reversing it flips every later operation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن المنقولة معكوسًا",
          en: "Mistake: thinking transpose is the inverse",
        },
        body: {
          ar: "المنقولة تبدّل الشكل فقط؛ المعكوس عملية أخرى بشروط أشد في درس لاحق.",
          en: "Transpose only swaps shape; the inverse is another operation with stricter conditions, in a later lesson.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فهرسة بايثون كالرياضيات",
          en: "Mistake: indexing Python like mathematics",
        },
        body: {
          ar: "a_12 رياضيًا هو A[0][1] برمجيًا؛ فرق الواحد مصدر أخطاء حدود كلاسيكي.",
          en: "Mathematically a_12 is A[0][1] in code; the off-by-one is a classic boundary bug.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منقولة وفحص تناظر",
          en: "Exercise: transpose and symmetry check",
        },
        prompt: {
          ar: "احسب منقولة [[1, 2], [2, 3]] وحدّد هل المصفوفة متناظرة ولماذا.",
          en: "Compute the transpose of [[1, 2], [2, 3]] and decide whether it is symmetric and why.",
        },
        requirements: {
          ar: ["منقولة كاملة.", "مقارنة Aᵀ مع A."],
          en: ["Full transpose.", "Compare Aᵀ with A."],
        },
        hint: {
          ar: "العنصران خارج القطر متساويان.",
          en: "The off-diagonal entries are equal.",
        },
        solution: {
          language: "python",
          code: "A = [[1, 2], [2, 3]]\nT = [[A[i][j] for i in range(2)] for j in range(2)]\nprint(T, T == A)",
          explanation: {
            ar: "المنقولة تساوي الأصل فهي متناظرة.",
            en: "Transpose equals the original, so it is symmetric.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ضرب قياسي ومتوسط أعمدة",
          en: "Exercise: scaling and column means",
        },
        prompt: {
          ar: "ضاعف درجات [[80, 90], [60, 70]] بمعامل 0.5 ثم احسب متوسط كل عمود.",
          en: "Scale grades [[80, 90], [60, 70]] by 0.5, then compute each column mean.",
        },
        requirements: {
          ar: ["ضرب كل عنصر في 0.5.", "متوسط عمودين."],
          en: ["Multiply every entry by 0.5.", "Two column means."],
        },
        hint: {
          ar: "الأعمدة بعد الضرب: (40, 30) و(45, 35).",
          en: "Scaled columns: (40, 30) and (45, 35).",
        },
        solution: {
          language: "python",
          code: "G = [[80, 90], [60, 70]]\nS = [[0.5 * x for x in r] for r in G]\nprint(S)\nprint([(S[0][j] + S[1][j]) / 2 for j in range(2)])",
          explanation: {
            ar: "المصفوفة المضروبة ومتوسطا العمودين 35 و40.",
            en: "The scaled matrix and column means 35 and 40.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصفوفة (Matrix) جدول m×n: صفوف أولًا في الأبعاد والفهرسة الرياضية.",
      "الجمع عنصر بعنصر بأبعاد متطابقة، والضرب القياسي لكل عنصر.",
      "المنقولة (Transpose) تبدّل الصفوف والأعمدة و(Aᵀ)ᵀ = A.",
      "الوحدة والقطرية والمتناظرة مصفوفات خاصة بمعانٍ هندسية وبيانية.",
      "مصفوفة البيانات: صف لكل عيّنة وعمود لكل خاصية باتفاق معلن.",
    ],
    takeawaysEn: [
      "A matrix is an m×n table: rows first in dimensions and mathematical indexing.",
      "Addition is entry-wise with identical dimensions; scaling hits every entry.",
      "Transpose swaps rows and columns, and (Aᵀ)ᵀ = A.",
      "Identity, diagonal, and symmetric matrices carry geometric and data meanings.",
      "Data matrix: a row per sample, a column per feature, by declared convention.",
    ],
    glossary: [
      {
        term: "Matrix",
        termAr: "مصفوفة",
        definition: {
          ar: "جدول مستطيل من الأعداد بصفوف وأعمدة.",
          en: "A rectangular table of numbers with rows and columns.",
        },
      },
      {
        term: "Transpose",
        termAr: "المنقولة",
        definition: {
          ar: "مصفوفة بتبديل الصفوف والأعمدة Aᵀ.",
          en: "The matrix with rows and columns swapped, Aᵀ.",
        },
      },
      {
        term: "Identity matrix",
        termAr: "مصفوفة الوحدة",
        definition: {
          ar: "قطر آحاد وباقي العناصر أصفار.",
          en: "Ones on the diagonal, zeros elsewhere.",
        },
      },
      {
        term: "Symmetric matrix",
        termAr: "مصفوفة متناظرة",
        definition: {
          ar: "تحقق Aᵀ = A.",
          en: "Satisfies Aᵀ = A.",
        },
      },
      {
        term: "Diagonal",
        termAr: "القطر الرئيسي",
        definition: {
          ar: "العناصر a_ii من أعلى اليسار إلى أسفل اليمين.",
          en: "Entries a_ii from top-left to bottom-right.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "A = [[1, 2, 3], [4, 5, 6]]\nprint('shape:', len(A), 'x', len(A[0]))\nprint('transpose:', [[A[i][j] for i in range(2)] for j in range(3)])",
    quiz: [
      {
        questionAr: "مصفوفة فيها 3 صفوف و5 أعمدة. أبعادها؟",
        questionEn: "A matrix with 3 rows and 5 columns. Its dimensions?",
        optionsAr: ["3×5", "5×3", "15×1", "8×8"],
        optionsEn: ["3×5", "5×3", "15×1", "8×8"],
        answer: 0,
        explanationAr: "الاتفاق صفوف×أعمدة.",
        explanationEn: "The convention is rows×columns.",
      },
      {
        questionAr: "منقولة مصفوفة 2×3 أبعادها؟",
        questionEn: "The transpose of a 2×3 matrix has dimensions?",
        optionsAr: ["2×3", "3×2", "6×6", "1×6"],
        optionsEn: ["2×3", "3×2", "6×6", "1×6"],
        answer: 1,
        explanationAr: "المنقولة تبدّل عدد الصفوف والأعمدة.",
        explanationEn: "Transpose swaps row and column counts.",
      },
      {
        questionAr: "أي مصفوفة متناظرة (Symmetric)؟",
        questionEn: "Which matrix is symmetric?",
        optionsAr: [
          "[[1, 2], [3, 4]]",
          "[[0, 1], [0, 0]]",
          "[[1, 2], [2, 3]]",
          "[[1, 0], [2, 1]]",
        ],
        optionsEn: [
          "[[1, 2], [3, 4]]",
          "[[0, 1], [0, 0]]",
          "[[1, 2], [2, 3]]",
          "[[1, 0], [2, 1]]",
        ],
        answer: 2,
        explanationAr: "العنصران خارج القطر متساويان فتساوي منقولتها.",
        explanationEn:
          "Off-diagonal entries match, so it equals its transpose.",
      },
      {
        questionAr: "في مصفوفة بيانات 1000×20 باتفاقنا، ماذا يعني 20؟",
        questionEn:
          "In a 1000×20 data matrix by our convention, what does 20 mean?",
        optionsAr: [
          "عدد العيّنات",
          "عدد الصفوف",
          "قيمة قصوى",
          "عدد الخصائص (Features)",
        ],
        optionsEn: [
          "Number of samples",
          "Number of rows",
          "Maximum value",
          "Number of features",
        ],
        answer: 3,
        explanationAr: "الأعمدة خصائص والصفوف عيّنات: 1000 عيّنة و20 خاصية.",
        explanationEn:
          "Columns are features, rows samples: 1000 samples, 20 features.",
      },
    ],
  },
  {
    slug: "matrix-multiplication-composition",
    titleAr:
      "ضرب المصفوفات (Matrix Multiplication): تركيب تحويلات لا ضرب جداول",
    titleEn:
      "Matrix multiplication: composing transformations, not multiplying tables",
    summaryAr:
      "ضرب المصفوفات (Matrix Multiplication) صف في عمود بضرب نقطي، ومعناه تركيب تحويلين (Composition) في تحويل واحد. تتعلّم شرط الأبعاد، وعدم التبديل (Non-commutativity)، وضرب مصفوفة في متجه كتركيب خطي لأعمدتها، وتطبيقات الرسوميات والشبكات العصبية.",
    summaryEn:
      "Matrix multiplication is row-by-column dot products, meaning composition of two transformations into one. You learn the dimension condition, non-commutativity, matrix-times-vector as a combination of columns, and graphics and neural-network applications.",
    duration: "90 دقيقة",
    source: "https://textbooks.math.gatech.edu/ila/matrix-multiplication.html",
    prerequisitesAr: [
      "الدروس السابقة: المتجهات والضرب النقطي والمصفوفات ومنقولتها.",
    ],
    prerequisitesEn: [
      "Previous lessons: vectors, dot product, matrices, and transpose.",
    ],
    objectivesAr: [
      "حساب حاصل ضرب مصفوفتين صفًا في عمود (Row by Column) بضرب نقطي.",
      "فحص توافق الأبعاد: (m×n)(n×p) = m×p قبل أي حساب.",
      "تفسير Ax تركيبًا خطيًا (Linear Combination) لأعمدة A بأوزان x.",
      "إثبات عدم التبديل AB ≠ BA بمثال وتفسيره ترتيب تحويلات.",
      "استخدام التجميعية (Associativity) واختيار ترتيب ضرب أرخص حسابيًا.",
    ],
    objectivesEn: [
      "Compute a matrix product row by column with dot products.",
      "Check dimension compatibility: (m×n)(n×p) = m×p before computing.",
      "Interpret Ax as a linear combination of A's columns with weights x.",
      "Show non-commutativity AB ≠ BA by example and interpret it as transformation order.",
      "Use associativity and choose a cheaper multiplication order.",
    ],
    explanationAr: [
      "ضرب مصفوفتين C = AB عنصره c_ij هو الضرب النقطي (Dot Product) لصف i من A في عمود j من B. الشرط أن يساوي عدد أعمدة A عدد صفوف B: مصفوفة m×n في n×p تعطي m×p، والبعد الداخلي n يختفي لأنه بُعد الجمع. هذا ليس ضربًا عنصرًا بعنصر؛ ذاك عملية أخرى اسمها ضرب هادامار (Hadamard Product).",
      "أهم قراءة: Ax تركيب خطي (Linear Combination) لأعمدة A، أوزانه مركّبات x. إذا كانت أعمدة A هي (1, 2) و(3, 4) وx = (5, 6) فالناتج 5·(1, 2) + 6·(3, 4). بهذه القراءة يصبح سؤال «هل b في متناول A؟» سؤال «هل b خلط من أعمدتها؟» وهو جسر دروس الامتداد والأنظمة.",
      "الضرب غير تبديلي (Non-commutative): AB ≠ BA عمومًا، لأن معناه تركيب تحويلات (Composition) والترتيب يهم: دوّر ثم أزح يختلف عن أزح ثم دوّر، كما في CSS transform. لكنه تجميعي (Associative): (AB)C = A(BC)، واختيار التجميع يغيّر كلفة الحساب جذريًا في السلاسل الطويلة، وهي مسألة خوارزمية مشهورة.",
      "كل طبقة شبكة عصبية ضرب مصفوفات ثم دالة غير خطية، وكل تحويل رسومي (تدوير، تكبير، إسقاط) مصفوفة تُركَّب بالضرب، وكل دفعة بيانات X في أوزان W تعطي تنبؤات. سرعة ضرب المصفوفات على وحدات GPU هي وقود الذكاء الاصطناعي الحديث حرفيًا.",
    ],
    explanationEn: [
      "In C = AB, entry c_ij is the dot product of row i of A with column j of B. Columns of A must equal rows of B: m×n times n×p gives m×p, and the inner dimension n disappears because it is the summation dimension. This is not entry-wise multiplication; that is the Hadamard product.",
      "The key reading: Ax is a linear combination of A's columns, weights from x. If A's columns are (1, 2) and (3, 4) and x = (5, 6), the result is 5·(1, 2) + 6·(3, 4). Then 'is b reachable by A?' becomes 'is b a mix of its columns?', the bridge to span and systems.",
      "Multiplication is non-commutative: AB ≠ BA in general, because it composes transformations and order matters: rotate then translate differs from translate then rotate, as in CSS transform. But it is associative: (AB)C = A(BC), and grouping changes computation cost dramatically in long chains, a famous algorithmic problem.",
      "Every neural-network layer is a matrix product plus a nonlinearity, every graphics transform (rotate, scale, project) is a matrix composed by multiplication, and a data batch X times weights W gives predictions. Fast matrix multiplication on GPUs is literally the fuel of modern AI.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا: مصفوفة 2×2 في متجه. غيّر مركّبة في المتجه ولاحظ أي عمود يتضاعف أثره.",
            "(1) السطر الأول يعرّف A؛ لاحظ أن عمودها الأول (1, 2) والثاني (3, 4) بقراءة عمودية. (2) السطر الثاني يعرّف x = (5, 6): وزن 5 للعمود الأول و6 للثاني. (3) السطر الثالث يحسب كل مركّبة ضربًا نقطيًا لصف في x: الأول 1×5 + 3×6 والثاني 2×5 + 4×6. (4) السطر الرابع يطبع (23, 34). تحقق بالقراءة الأخرى: 5(1,2) + 6(3,4) = (5+18, 10+24) = (23, 34) نفسه.",
          ],
          en: [
            "A small example that runs immediately: a 2×2 matrix times a vector. Change a vector component and watch which column's effect grows.",
            "(1) Line one defines A; note its first column is (1, 2) and second (3, 4) read vertically. (2) Line two defines x = (5, 6): weight 5 for the first column, 6 for the second. (3) Line three computes each component as a row dotted with x: first 1×5 + 3×6, second 2×5 + 4×6. (4) Line four prints (23, 34). Check by the other reading: 5(1,2) + 6(3,4) = (5+18, 10+24) = (23, 34).",
          ],
        },
        code: {
          language: "python",
          snippet:
            "A = [[1, 3], [2, 4]]  # أعمدتها (1,2) و(3,4)\nx = (5, 6)  # أوزان الأعمدة\ny = (A[0][0]*x[0] + A[0][1]*x[1], A[1][0]*x[0] + A[1][1]*x[1])\nprint(y)",
          explanation: {
            ar: "ضرب مصفوفة في متجه: صفوف في متجه، أو أعمدة بأوزان.",
            en: "Matrix times vector: rows dotted, or columns weighted.",
          },
          expectedOutput: "(23, 34)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قراءتان لعملية واحدة",
            en: "Tip: two readings of one operation",
          },
          body: {
            ar: "احسب بالصفوف، وفسّر بالأعمدة؛ الحساب بالأولى أسرع والفهم بالثانية أعمق.",
            en: "Compute by rows, interpret by columns; the first is faster, the second deeper.",
          },
        },
      },
      {
        title: {
          ar: "مصفوفة في مصفوفة وشرط الأبعاد",
          en: "Matrix times matrix and the dimension condition",
        },
        paragraphs: {
          ar: [
            "حاصل AB أعمدته هي A مضروبة في كل عمود من B على حدة؛ فالضرب في مصفوفة ضربات متجهات متوازية. قبل الحساب اكتب الأبعاد: (2×3)(3×2) = 2×2 ممكن، و(2×3)(2×3) مستحيل لأن البعدين الداخليين 3 و2 لا يتطابقان. فحص الأبعاد ثانية واحدة يوفر ساعة تتبع خطأ.",
            "كلفة ضرب m×n في n×p تقارب m·n·p عملية ضرب وجمع؛ لهذا ترتيب التجميع في سلسلة مصفوفات قرار أداء حقيقي، ولهذا تتفوق وحدات GPU بآلاف الأنوية على هذه العملية المنتظمة.",
          ],
          en: [
            "The columns of AB are A times each column of B separately; matrix multiplication is parallel vector multiplications. Before computing write dimensions: (2×3)(3×2) = 2×2 works, (2×3)(2×3) is impossible because inner dimensions 3 and 2 mismatch. A one-second dimension check saves an hour of debugging.",
            "Multiplying m×n by n×p costs about m·n·p multiply-adds; grouping order in a chain is a real performance decision, and GPUs with thousands of cores excel at this regular operation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "A = [[1, 2], [3, 4]]\nB = [[5, 6], [7, 8]]\nC = [[sum(A[i][k] * B[k][j] for k in range(2)) for j in range(2)] for i in range(2)]\nprint(C)",
          explanation: {
            ar: "حاصل ضرب مصفوفتين 2×2 صفًا في عمود.",
            en: "Product of two 2×2 matrices, row by column.",
          },
          expectedOutput: "[[19, 22], [43, 50]]",
        },
        table: {
          title: {
            ar: "قرار: هل هذا الضرب ممكن وما حجمه؟",
            en: "Decision: is this product possible and how big?",
          },
          headers: {
            ar: ["الضرب", "ممكن؟", "الناتج"],
            en: ["Product", "Possible?", "Result"],
          },
          rows: [
            {
              cellsAr: ["(2×3)(3×2)", "نعم", "2×2"],
              cellsEn: ["(2×3)(3×2)", "Yes", "2×2"],
            },
            {
              cellsAr: ["(2×3)(2×3)", "لا: 3≠2 داخليًا", "—"],
              cellsEn: ["(2×3)(2×3)", "No: inner 3≠2", "—"],
            },
            {
              cellsAr: ["(1000×20)(20×1)", "نعم", "1000×1 تنبؤات"],
              cellsEn: ["(1000×20)(20×1)", "Yes", "1000×1 predictions"],
            },
            {
              cellsAr: ["(3×3)(3×1)", "نعم", "3×1 متجه"],
              cellsEn: ["(3×3)(3×1)", "Yes", "3×1 vector"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: منقولة الحاصل",
            en: "Note: transpose of a product",
          },
          body: {
            ar: "(AB)ᵀ = BᵀAᵀ بعكس الترتيب، كخلع الحذاء والجورب بعكس لبسهما.",
            en: "(AB)ᵀ = BᵀAᵀ with order reversed, like removing shoes and socks in reverse order of putting them on.",
          },
        },
      },
      {
        title: {
          ar: "عدم التبديل: الترتيب معنى",
          en: "Non-commutativity: order is meaning",
        },
        paragraphs: {
          ar: [
            "مصفوفتان بسيطتان تكفيان لإثبات أن AB ≠ BA: خذ A تمديدًا أفقيًا وB تدويرًا، فالناتجان مختلفان لأن التحويلين يُركَّبان بترتيبين. في الرسوميات هذا هو الفرق بين «دوّر حول المركز ثم حرّك» و«حرّك ثم دوّر حول أصل جديد».",
            "لكن مصفوفة الوحدة I تبدّل مع كل مصفوفة مربعة بنفس الحجم: AI = IA = A، والمصفوفات القطرية فيما بينها تبدّل أيضًا. الاستثناءات مفيدة لكنها لا تلغي القاعدة: لا تبدّل ترتيب ضرب دون برهان.",
          ],
          en: [
            "Two simple matrices prove AB ≠ BA: take A a horizontal stretch and B a rotation; results differ because transformations compose in two orders. In graphics this is 'rotate about center then move' versus 'move then rotate about a new origin'.",
            "But the identity I commutes with every same-size square matrix: AI = IA = A, and diagonal matrices commute among themselves. Exceptions help but do not repeal the rule: never swap multiplication order without proof.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "A = [[2, 0], [0, 1]]\nB = [[0, -1], [1, 0]]\ndef mul(X, Y):\n    return [[sum(X[i][k]*Y[k][j] for k in range(2)) for j in range(2)] for i in range(2)]\nprint(mul(A, B))\nprint(mul(B, A))",
          explanation: {
            ar: "تمديد وتدوير بترتيبين يعطيان ناتجين مختلفين.",
            en: "Stretch and rotation in two orders give different results.",
          },
          expectedOutput: "[[0, -2], [1, 0]]\n[[0, -1], [2, 0]]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تقسم على مصفوفة",
            en: "Warning: do not divide by a matrix",
          },
          body: {
            ar: "لا توجد قسمة مصفوفات؛ الحل يكون بالمعكوس (Inverse) عند وجوده وبترتيب ضرب صحيح، وهو درس قادم.",
            en: "There is no matrix division; solving uses the inverse when it exists, in correct multiplication order, a coming lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الضرب عنصرًا بعنصر",
          en: "Mistake: multiplying entry by entry",
        },
        body: {
          ar: "ذاك ضرب هادامار لمعالجة الصور، لا ضرب المصفوفات الرياضي.",
          en: "That is the Hadamard product for image processing, not mathematical matrix multiplication.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تبديل AB وBA بحرية",
          en: "Mistake: freely swapping AB and BA",
        },
        body: {
          ar: "الترتيب تركيب تحويلات؛ تبديله يغيّر النتيجة والمعنى.",
          en: "Order is transformation composition; swapping changes result and meaning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بدء الحساب قبل فحص الأبعاد",
          en: "Mistake: computing before checking dimensions",
        },
        body: {
          ar: "اكتب (m×n)(n×p) أولًا؛ البعد الداخلي يجب أن يتطابق.",
          en: "Write (m×n)(n×p) first; inner dimensions must match.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حاصل 2×3 في 3×1",
          en: "Exercise: a 2×3 times 3×1 product",
        },
        prompt: {
          ar: "احسب [[1, 2, 3], [4, 5, 6]] في المتجه (1, 0, −1) بالقراءتين.",
          en: "Compute [[1, 2, 3], [4, 5, 6]] times vector (1, 0, −1) by both readings.",
        },
        requirements: {
          ar: ["حساب بالصفوف.", "تفسير بالأعمدة: عمود أول ناقص ثالث."],
          en: [
            "Compute by rows.",
            "Interpret by columns: first column minus third.",
          ],
        },
        hint: {
          ar: "الصف الأول: 1 − 3، والثاني: 4 − 6.",
          en: "First row: 1 − 3; second: 4 − 6.",
        },
        solution: {
          language: "python",
          code: "A = [[1, 2, 3], [4, 5, 6]]\nx = (1, 0, -1)\nprint(tuple(sum(A[i][j] * x[j] for j in range(3)) for i in range(2)))",
          explanation: {
            ar: "(−2, −2) وهو العمود الأول ناقص الثالث.",
            en: "(−2, −2), the first column minus the third.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كلفة ترتيبين",
          en: "Exercise: cost of two orders",
        },
        prompt: {
          ar: "مصفوفات بأبعاد (10×100)(100×5)(5×1): قارن كلفة التجميعين بعدد عمليات الضرب التقريبي.",
          en: "Matrices (10×100)(100×5)(5×1): compare both groupings' approximate multiply counts.",
        },
        requirements: {
          ar: ["كلفة كل تجميع m·n·p.", "اختيار الأرخص."],
          en: ["Cost of each grouping as m·n·p.", "Choose the cheaper."],
        },
        hint: {
          ar: "ابدأ من اليمين: (100×5)(5×1) صغير جدًا.",
          en: "Start from the right: (100×5)(5×1) is tiny.",
        },
        solution: {
          language: "python",
          code: "left = 10*100*5 + 10*5*1\nright = 100*5*1 + 10*100*1\nprint(left, right)",
          explanation: {
            ar: "5050 مقابل 1500؛ التجميع الأيمن أرخص بأكثر من ثلاث مرات.",
            en: "5050 versus 1500; right grouping is over three times cheaper.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عنصر الحاصل c_ij ضرب نقطي لصف i في عمود j.",
      "(m×n)(n×p) = m×p والبعد الداخلي يختفي.",
      "Ax تركيب خطي لأعمدة A بأوزان x.",
      "الضرب تجميعي لكنه غير تبديلي: الترتيب تركيب تحويلات.",
      "طبقات الشبكات العصبية وتحويلات الرسوميات ضرب مصفوفات في جوهرها.",
    ],
    takeawaysEn: [
      "Entry c_ij is row i dotted with column j.",
      "(m×n)(n×p) = m×p and the inner dimension disappears.",
      "Ax is a linear combination of A's columns with weights x.",
      "Multiplication is associative but not commutative: order composes transformations.",
      "Neural layers and graphics transforms are matrix multiplication at their core.",
    ],
    glossary: [
      {
        term: "Matrix multiplication",
        termAr: "ضرب المصفوفات",
        definition: {
          ar: "صف في عمود بضرب نقطي لكل عنصر.",
          en: "Row by column dot products for each entry.",
        },
      },
      {
        term: "Composition",
        termAr: "تركيب التحويلات",
        definition: {
          ar: "تطبيق تحويل بعد آخر في عملية واحدة.",
          en: "Applying one transformation after another as one.",
        },
      },
      {
        term: "Non-commutative",
        termAr: "غير تبديلي",
        definition: {
          ar: "AB لا تساوي BA عمومًا.",
          en: "AB does not equal BA in general.",
        },
      },
      {
        term: "Associative",
        termAr: "تجميعي",
        definition: {
          ar: "(AB)C تساوي A(BC).",
          en: "(AB)C equals A(BC).",
        },
      },
      {
        term: "Hadamard product",
        termAr: "ضرب هادامار",
        definition: {
          ar: "ضرب عنصر بعنصر، عملية مختلفة.",
          en: "Entry-wise product, a different operation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "A = [[1, 3], [2, 4]]\nx = (5, 6)\nprint('Ax =', tuple(sum(A[i][j]*x[j] for j in range(2)) for i in range(2)))",
    quiz: [
      {
        questionAr: "أبعاد حاصل (3×4)(4×2)؟",
        questionEn: "Dimensions of (3×4)(4×2)?",
        optionsAr: ["3×2", "4×4", "3×4", "مستحيل"],
        optionsEn: ["3×2", "4×4", "3×4", "Impossible"],
        answer: 0,
        explanationAr: "البعد الداخلي 4 يتطابق ويختفي، يبقى 3×2.",
        explanationEn: "Inner 4 matches and disappears, leaving 3×2.",
      },
      {
        questionAr: "Ax حيث أعمدة A هي c1 وc2 وx = (2, −1). الناتج؟",
        questionEn:
          "Ax where A's columns are c1, c2 and x = (2, −1). The result?",
        optionsAr: ["c1 + c2", "2c1 − c2", "c1 − 2c2", "ضرب عنصر بعنصر"],
        optionsEn: ["c1 + c2", "2c1 − c2", "c1 − 2c2", "Entry-wise product"],
        answer: 1,
        explanationAr: "أوزان x تضرب الأعمدة وتُجمع: تركيب خطي.",
        explanationEn:
          "Weights from x multiply columns and sum: a linear combination.",
      },
      {
        questionAr: "لماذا AB ≠ BA عمومًا؟",
        questionEn: "Why is AB ≠ BA in general?",
        optionsAr: [
          "لأن الأعداد كبيرة",
          "لأن الجمع غير تبديلي",
          "لأن الضرب تركيب تحويلات والترتيب يهم",
          "لأن المنقولة تغيّر الشكل",
        ],
        optionsEn: [
          "Numbers are large",
          "Addition is non-commutative",
          "Multiplication composes transformations and order matters",
          "Transpose changes shape",
        ],
        answer: 2,
        explanationAr: "دوّر ثم أزح يختلف عن أزح ثم دوّر.",
        explanationEn:
          "Rotate then translate differs from translate then rotate.",
      },
      {
        questionAr: "منقولة الحاصل (AB)ᵀ تساوي؟",
        questionEn: "The transpose of a product (AB)ᵀ equals?",
        optionsAr: ["AᵀBᵀ", "AB", "BA", "BᵀAᵀ"],
        optionsEn: ["AᵀBᵀ", "AB", "BA", "BᵀAᵀ"],
        answer: 3,
        explanationAr: "المنقولة تعكس ترتيب الضرب.",
        explanationEn: "Transpose reverses multiplication order.",
      },
    ],
  },
];
