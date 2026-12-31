import type { CourseLesson } from "@/data/course-types";

export const optimizationMathUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-optimization-why-ml-needs-it",
    titleAr:
      "ما التحسين ولماذا يحتاجه تعلم الآلة؟ (Optimization and Machine Learning): من الصفر إلى أول بحث",
    titleEn:
      "What Is Optimization and Why Does Machine Learning Need It? From Zero to Your First Search",
    summaryAr:
      "التحسين (Optimization) هو فن إيجاد أفضل قيمة ممكنة لدالة هدف (Objective Function) ضمن قيود محددة. في هذا الدرس من الصفر المطلق تفهم لماذا تدريب أي نموذج تعلم آلة (Machine Learning) هو في جوهره مسألة تحسين: نبحث عن معاملات (Parameters) تجعل خطأ النموذج أصغر ما يمكن، وتبني بيدك أول بحث شبكي (Grid Search) في Python وتقرأ مخرجاته حرفيًا.",
    summaryEn:
      "Optimization is the art of finding the best possible value of an objective function under given constraints. From absolute zero you learn why training any machine learning model is at its core an optimization problem: we search for parameters that make the model's error as small as possible, and you build your first grid search in Python and read its literal output.",
    duration: "70 دقيقة",
    source: "https://www.deeplearningbook.org/contents/optimization.html",
    prerequisitesAr: [
      "لا خلفية سابقة في التفاضل: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "أساسيات Python: متغيرات ودوال وحلقات for.",
      "محرر نصوص وطرفية (Terminal) لتشغيل أمثلة Python قصيرة.",
    ],
    prerequisitesEn: [
      "No calculus background: every term is explained in Arabic and English at first use.",
      "Basic Python: variables, functions, and for loops.",
      "A text editor and terminal to run short Python examples.",
    ],
    objectivesAr: [
      "تعريف التحسين (Optimization) ودالة الهدف (Objective Function) والمتغيرات والقيود بدقة.",
      "شرح لماذا تدريب نموذج تعلم آلة هو مسألة تقليل دالة خسارة (Loss Function).",
      "التمييز بين التصغير (Minimization) والتعظيم (Maximization) وتحويل أحدهما إلى الآخر.",
      "تنفيذ بحث شبكي (Grid Search) من الصفر وتفسير مخرجاته حرفيًا.",
      "تسمية مكونات أي مسألة تحسين: متغير قرار، هدف، قيود، وحل أمثل.",
    ],
    objectivesEn: [
      "Define optimization, objective function, variables, and constraints precisely.",
      "Explain why training a machine learning model is minimizing a loss function.",
      "Distinguish minimization from maximization and convert one into the other.",
      "Implement a grid search from scratch and read its literal output.",
      "Name the parts of any optimization problem: decision variable, objective, constraints, optimum.",
    ],
    explanationAr: [
      "تخيل أنك تضبط مقبض راديو قديم بحثًا عن أوضح صوت: كل موضع للمقبض يعطي جودة مختلفة، وأنت تديره يمينًا ويسارًا حتى تصل إلى أفضل موضع. هذا بالضبط هو التحسين (Optimization): لدينا كمية نريد جعلها أكبر ما يمكن أو أصغر ما يمكن، ولدينا مقابض نتحكم فيها، ونبحث عن مواضع المقابض التي تعطي أفضل قيمة. الكمية التي نقيسها تسمى دالة الهدف (Objective Function)، والمقابض تسمى متغيرات القرار (Decision Variables)، وأي حدود لا يجوز تجاوزها — مثل ألا يتجاوز المقبض نهاية مداه — تسمى قيودًا (Constraints)، وأفضل موضع نصل إليه يسمى الحل الأمثل (Optimum).",
      "لماذا يهم هذا تعلم الآلة (Machine Learning)؟ لأن النموذج في جوهره مجموعة مقابض تسمى المعاملات (Parameters) أو الأوزان (Weights): في نموذج يتنبأ بسعر منزل، الأوزان تقرر كم يزن كل عامل مثل المساحة وعدد الغرف. نقيس جودة النموذج برقم واحد يسمى دالة الخسارة (Loss Function): كلما صغرت الخسارة كان النموذج أقرب إلى الإجابات الصحيحة في بيانات التدريب. التدريب (Training) إذن ليس سحرًا: هو بحث منهجي عن أوزان تجعل الخسارة أصغر ما يمكن. كل خوارزميات هذا الكورس — من الانحدار التدرجي (Gradient Descent) إلى آدم (Adam) — هي طرق مختلفة لإدارة هذه المقابض بذكاء بدل تجربة كل المواضع.",
      "أبسط طريقة بحث هي تجربة كل المواضع على شبكة منتظمة، وتسمى البحث الشبكي (Grid Search): جرّب قيمًا متباعدة بانتظام واختر الأفضل. هي بطيئة وغير دقيقة عندما تكثر المقابض، لكنها ممتازة للفهم وللمسائل الصغيرة، وستبنيها الآن بنفسك. ولاحظ قاعدة ذهبية سنستخدمها طوال الكورس: تعظيم دالة f هو نفسه تصغير سالبها ‎-f‎، لذلك نتكلم غالبًا عن التصغير فقط دون فقدان أي عمومية؛ فأعلى قمة في f هي أعمق قاع في ‎-f‎. بهذه اللغة الموحدة تصبح كل الأدوات قابلة لإعادة الاستخدام.",
    ],
    explanationEn: [
      "Imagine tuning an old radio knob for the clearest sound: every knob position gives a different quality, and you turn it left and right until you reach the best position. That is exactly optimization: we have a quantity we want as large or as small as possible, knobs we control, and we search for the knob positions giving the best value. The measured quantity is the objective function, the knobs are decision variables, any limits we must not cross — like the end of the knob's range — are constraints, and the best position found is the optimum.",
      "Why does machine learning care? Because a model is essentially a set of knobs called parameters or weights: in a house-price model, weights decide how much each factor such as area and room count matters. We measure model quality with one number, the loss function: the smaller the loss, the closer the model is to the correct answers in the training data. Training is therefore not magic: it is a systematic search for weights that make the loss as small as possible. Every algorithm in this course — from gradient descent to Adam — is a different way to turn these knobs smartly instead of trying every position.",
      "The simplest search tries every position on a regular grid, called grid search: try evenly spaced values and pick the best. It is slow and imprecise when knobs multiply, but excellent for understanding and for small problems, and you will build it yourself now. Note a golden rule used throughout the course: maximizing f is the same as minimizing -f, so we mostly speak of minimization without losing generality; the highest peak of f is the deepest valley of -f. With this unified language every tool becomes reusable.",
    ],
    sections: [
      {
        title: {
          ar: "مكونات أي مسألة تحسين (Anatomy of an Optimization Problem)",
          en: "Anatomy of an Optimization Problem",
        },
        paragraphs: {
          ar: [
            "أي مسألة تحسين، مهما بدت معقدة، تتكون من أربعة أجزاء: متغيرات قرار نتحكم فيها، ودالة هدف نقيس بها الجودة برقم واحد، وقيود تحدد ما هو مسموح، وحل أمثل هو أفضل اختيار مسموح. عندما تصمم مسألة بنفسك اسأل بالترتيب: ما المقابض؟ ما الرقم الذي أريد تحسينه؟ ما الحدود؟ إن لم تستطع الإجابة برقم واحد عن سؤال الجودة، فالمسألة لم تُصغ بعد صياغة قابلة للحل.",
            "مثال يومي: تريد الوصول إلى عملك بأقل زمن ممكن. متغير القرار هو الطريق ووقت المغادرة، ودالة الهدف هي زمن الرحلة بالدقائق، والقيود هي أن الطريق يجب أن يكون مفتوحًا وأنك لا تستطيع المغادرة قبل السابعة. لاحظ أن الهدف رقم واحد قابل للقياس، وأن القيود تستبعد حلولًا حتى لو بدت أسرع على الورق. في تعلم الآلة يقابل ذلك: الأوزان هي متغيرات القرار، والخسارة هي الهدف، والقيود قد تكون مثلًا حدًا على حجم الأوزان لمنع فرط التخصيص (Overfitting) أي حفظ بيانات التدريب بدل تعلم النمط العام.",
          ],
          en: [
            "Any optimization problem, however complex it looks, has four parts: decision variables we control, an objective function measuring quality as one number, constraints defining what is allowed, and an optimum, the best allowed choice. When you formulate a problem yourself ask in order: what are the knobs? what number do I want to improve? what are the limits? If you cannot answer the quality question with one number, the problem is not yet formulated in a solvable way.",
            "A daily example: reach work in the least time. The decision variables are the route and departure time, the objective is travel time in minutes, and constraints are that the road must be open and you cannot leave before seven. Notice the objective is one measurable number, and constraints exclude solutions even if they look faster on paper. In machine learning the parallel is: weights are the decision variables, loss is the objective, and constraints might cap weight size to prevent overfitting, memorizing training data instead of learning the general pattern.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# دالة هدف بسيطة: خسارة نموذج من معامل واحد w\n# الهدف الحقيقي المخفي: السعر = 3 * المساحة، والنموذج يتنبأ w * المساحة\ndata = [(1, 3), (2, 6), (3, 9), (4, 12)]  # (مساحة، سعر)\n\ndef loss(w):\n    # متوسط مربع الخطأ: كلما صغُر كان النموذج أفضل\n    return sum((w * x - y) ** 2 for x, y in data) / len(data)\n\n# بحث شبكي: جرّب قيم w من 0 إلى 5 بخطوة 0.5 واختر الأصغر خسارة\nbest_w, best_loss = None, None\nw = 0.0\nwhile w <= 5.0:\n    value = loss(w)\n    print(f"w={w:.1f}  loss={value:.2f}")\n    if best_loss is None or value < best_loss:\n        best_w, best_loss = w, value\n    w += 0.5\nprint("best w:", best_w, "best loss:", best_loss)',
          explanation: {
            ar: "نعرّف بيانات صغيرة سعرها الحقيقي ثلاثة أضعاف المساحة، ثم دالة خسارة تقيس متوسط مربع الخطأ لمعامل w. الحلقة تجرب w من صفر إلى خمسة بخطوة نصف، وتطبع الخسارة عند كل قيمة، وتحتفظ بالأفضل. لاحظ أن الخسارة تنقص حتى w=3.0 ثم تزيد: هذا هو شكل الوادي الذي سنطارد قاعه طوال الكورس.",
            en: "We define tiny data whose true price is three times the area, then a loss function measuring mean squared error for a parameter w. The loop tries w from zero to five in steps of a half, prints the loss at each value, and keeps the best. Notice the loss decreases until w=3.0 then rises: this is the valley shape whose bottom we will chase all course long.",
          },
          expectedOutput:
            "w=0.0  loss=67.50\nw=0.5  loss=46.88\nw=1.0  loss=30.00\nw=1.5  loss=16.88\nw=2.0  loss=7.50\nw=2.5  loss=1.88\nw=3.0  loss=0.00\nw=3.5  loss=1.88\nw=4.0  loss=7.50\nw=4.5  loss=16.88\nw=5.0  loss=30.00\nbest w: 3.0 best loss: 0.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اقرأ المخرجات كخريطة (Read Output as a Map)",
            en: "Read Output as a Map",
          },
          body: {
            ar: "الأرقام المطبوعة ليست مجرد نتيجة؛ هي خريطة للوادي: خسارة كبيرة بعيدًا عن الحل، وتناقص منتظم عند الاقتراب، وزيادة بعد تجاوزه. تعلّم قراءة هذا الشكل الآن لأن كل خوارزمية لاحقة ستُقاس بقدرتها على النزول في مثل هذا الوادي بأقل خطوات.",
            en: "The printed numbers are not just a result; they are a map of the valley: large loss far from the solution, steady decrease as we approach, and increase after passing it. Learn to read this shape now, because every later algorithm is judged by how few steps it needs to descend such a valley.",
          },
        },
      },
      {
        title: {
          ar: "لماذا لا يكفي البحث الشبكي؟ (Why Grid Search Is Not Enough)",
          en: "Why Grid Search Is Not Enough",
        },
        paragraphs: {
          ar: [
            "البحث الشبكي يعمل بمقبض واحد، لكن نموذجًا حقيقيًا قد يملك ملايين المعاملات. لو جربنا عشر قيم فقط لكل معامل في نموذج من مئة معامل، لاحتجنا 10^100 تجربة، وهو عدد أكبر من ذرات الكون المرصود. هذه الظاهرة تسمى لعنة الأبعاد (Curse of Dimensionality): عدد التركيبات ينفجر أسيًا مع عدد المتغيرات. لذلك نحتاج طرقًا تستفيد من بنية الدالة: بدل تجربة كل شيء، نسأل الدالة نفسها: في أي اتجاه تنقص الخسارة؟ هذا السؤال هو قلب الدرس الثالث عن المشتقة (Derivative).",
            "ومع ذلك لا ترمِ البحث الشبكي: ما زال يُستخدم لضبط عدد صغير من الإعدادات الخارجية مثل معدل التعلم (Learning Rate)، وسنعود إليه في درس بحث المعاملات الفائقة (Hyperparameter Search). القاعدة العملية: بحث شبكي لمتغيرين أو ثلاثة، وطرق ذكية موجهة بالميل لكل ما هو أكبر. اختيار الأداة بحسب حجم المسألة هو نصف حرفة التحسين، والنصف الآخر هو صياغة الهدف والقيود صياغة صحيحة من البداية.",
          ],
          en: [
            "Grid search works with one knob, but a real model may have millions of parameters. Trying only ten values per parameter in a hundred-parameter model needs 10^100 trials, more than the atoms in the observable universe. This is the curse of dimensionality: combinations explode exponentially with the number of variables. We need methods that exploit the function's structure: instead of trying everything, ask the function itself which direction decreases the loss. That question is the heart of lesson three on derivatives.",
            "Do not discard grid search, though: it is still used to tune a small number of outer settings such as the learning rate, and we return to it in the hyperparameter search lesson. The practical rule: grid search for two or three variables, smart slope-guided methods for anything larger. Choosing the tool by problem size is half the craft of optimization; the other half is formulating objective and constraints correctly from the start.",
          ],
        },
        table: {
          title: {
            ar: "أدوات البحث بحسب الحجم (Search Tools by Size)",
            en: "Search Tools by Size",
          },
          headers: {
            ar: ["الأداة", "متى تصلح", "الكلفة"],
            en: ["Tool", "When it fits", "Cost"],
          },
          rows: [
            {
              cellsAr: [
                "بحث شبكي (Grid Search)",
                "متغير أو متغيران",
                "تنفجر أسيًا مع الأبعاد",
              ],
              cellsEn: [
                "Grid search",
                "One or two variables",
                "Explodes exponentially with dimensions",
              ],
            },
            {
              cellsAr: [
                "انحدار تدرجي (Gradient Descent)",
                "آلاف إلى ملايين المعاملات",
                "خطوة رخيصة لكل تحديث",
              ],
              cellsEn: [
                "Gradient descent",
                "Thousands to millions of parameters",
                "One cheap step per update",
              ],
            },
            {
              cellsAr: [
                "بحث عشوائي (Random Search)",
                "إعدادات خارجية قليلة",
                "يغطي المدى أفضل من الشبكة",
              ],
              cellsEn: [
                "Random search",
                "Few outer settings",
                "Covers ranges better than a grid",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "التصغير مقابل التعظيم (Minimization vs Maximization)",
          en: "Minimization vs Maximization",
        },
        headers: {
          ar: ["الجانب", "تصغير (Minimization)", "تعظيم (Maximization)"],
          en: ["Aspect", "Minimization", "Maximization"],
        },
        rows: [
          {
            cellsAr: ["مثال", "تقليل خسارة نموذج", "تعظيم دقة أو ربح"],
            cellsEn: [
              "Example",
              "Reduce model loss",
              "Maximize accuracy or profit",
            ],
          },
          {
            cellsAr: [
              "التحويل",
              "هو الصورة القياسية في الكورس",
              "عظّم f = صغّر ‎-f‎",
            ],
            cellsEn: [
              "Conversion",
              "The course standard form",
              "Maximize f = minimize -f",
            ],
          },
          {
            cellsAr: ["الحل الأمثل", "أعمق قاع في الوادي", "أعلى قمة في الجبل"],
            cellsEn: [
              "Optimum",
              "Deepest valley bottom",
              "Highest mountain peak",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "هدف غير قابل للقياس (Unmeasurable Objective)",
          en: "Unmeasurable Objective",
        },
        body: {
          ar: "قول «أريد نموذجًا جيدًا» ليس مسألة تحسين. حوّل الجودة دائمًا إلى رقم واحد واضح مثل متوسط مربع الخطأ، وإلا لن تعرف أي خطوة حسّنت وأيها أفسدت.",
          en: "Saying 'I want a good model' is not an optimization problem. Always turn quality into one clear number such as mean squared error, or you cannot tell which step helped and which hurt.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان القيود (Forgetting Constraints)",
          en: "Forgetting Constraints",
        },
        body: {
          ar: "أفضل حل بلا قيود قد يكون مستحيلًا عمليًا: أوزان ضخمة، أو زمن تدريب لا نهائي. اكتب القيود صراحة قبل اختيار الخوارزمية، لأنها تغيّر الحل الأمثل نفسه.",
          en: "The best unconstrained solution may be practically impossible: huge weights or infinite training time. Write constraints explicitly before choosing an algorithm, because they change the optimum itself.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الخلط بين المعاملات والإعدادات (Parameters vs Hyperparameters)",
          en: "Parameters vs Hyperparameters",
        },
        body: {
          ar: "المعاملات (Parameters) تتعلمها الخوارزمية من البيانات، أما المعاملات الفائقة (Hyperparameters) مثل معدل التعلم فتختارها أنت قبل التدريب. الخلط بينهما يجعل تشخيص المشكلات مستحيلًا.",
          en: "Parameters are learned by the algorithm from data, while hyperparameters such as learning rate are chosen by you before training. Confusing them makes diagnosing problems impossible.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "شبكة أدق (A Finer Grid)",
          en: "A Finer Grid",
        },
        prompt: {
          ar: "عدّل البحث الشبكي ليجرب w من 2.5 إلى 3.5 بخطوة 0.1، واطبع أفضل w وخسارته. ماذا تلاحظ عن دقة الحل وعدد التجارب؟",
          en: "Modify the grid search to try w from 2.5 to 3.5 in steps of 0.1, print the best w and its loss. What do you notice about solution accuracy and trial count?",
        },
        hint: {
          ar: "استخدم min مع key=loss على مولّد قيم.",
          en: "Use min with key=loss over a value generator.",
        },
        solution: {
          language: "python",
          code: 'data = [(1, 3), (2, 6), (3, 9), (4, 12)]\n\ndef loss(w):\n    return sum((w * x - y) ** 2 for x, y in data) / len(data)\n\nbest_w = min((2.5 + 0.1 * i for i in range(11)), key=loss)\nprint("best w:", round(best_w, 2), "best loss:", round(loss(best_w), 4))',
          explanation: {
            ar: "الحل يستخدم min مع مفتاح الخسارة لتجربة إحدى عشرة قيمة دقيقة حول الحل المعروف. كلما صغرت الخطوة زادت الدقة وزاد عدد التجارب خطيًا في بعد واحد، وأسيًا في أبعاد كثيرة.",
            en: "The solution uses min keyed by loss to try eleven fine values around the known solution. Smaller steps raise accuracy and trial count linearly in one dimension, exponentially in many.",
          },
        },
      },
      {
        title: {
          ar: "من التعظيم إلى التصغير (Maximization to Minimization)",
          en: "Maximization to Minimization",
        },
        prompt: {
          ar: "دالة الربح profit(w) = -(w-4)**2 + 10. ابحث شبكيًا عن w الذي يعظّم الربح، ثم تحقق أن تصغير ‎-profit‎ يعطي w نفسه.",
          en: "Profit is profit(w) = -(w-4)**2 + 10. Grid-search the w maximizing profit, then verify minimizing -profit gives the same w.",
        },
        hint: {
          ar: "جرّب max بمفتاح profit وmin بمفتاح سالبها.",
          en: "Try max keyed by profit and min keyed by its negative.",
        },
        solution: {
          language: "python",
          code: 'def profit(w):\n    return -(w - 4) ** 2 + 10\n\ngrid = [i * 0.5 for i in range(17)]\nbest_max = max(grid, key=profit)\nbest_min = min(grid, key=lambda w: -profit(w))\nprint("maximizer:", best_max, "minimizer of -profit:", best_min)',
          explanation: {
            ar: "أعلى قمة في الربح عند w=4 هي أعمق قاع في سالبه، لذلك يتطابق الحلان تمامًا كما تنص القاعدة الذهبية.",
            en: "The profit peak at w=4 is the deepest valley of its negative, so both solutions match exactly as the golden rule states.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحسين بحث عن أفضل قيمة لدالة هدف ضمن قيود، بمكونات أربعة: متغيرات وهدف وقيود وحل أمثل.",
      "تدريب نموذج تعلم آلة هو تصغير دالة خسارة بالنسبة إلى معاملات النموذج.",
      "تعظيم f يكافئ تصغير ‎-f‎، لذلك نوحّد اللغة على التصغير.",
      "البحث الشبكي بسيط لكنه ينفجر مع الأبعاد: لعنة الأبعاد تفرض طرقًا موجهة بالميل.",
    ],
    takeawaysEn: [
      "Optimization searches for the best objective value under constraints: variables, objective, constraints, optimum.",
      "Training a machine learning model is minimizing a loss function over the model's parameters.",
      "Maximizing f equals minimizing -f, so we unify the language on minimization.",
      "Grid search is simple but explodes with dimensions: the curse of dimensionality forces slope-guided methods.",
    ],
    glossary: [
      {
        term: "Optimization",
        termAr: "التحسين",
        definition: {
          ar: "إيجاد أفضل قيمة ممكنة لدالة هدف ضمن قيود محددة.",
          en: "Finding the best possible value of an objective function under given constraints.",
        },
      },
      {
        term: "Objective Function",
        termAr: "دالة الهدف",
        definition: {
          ar: "الدالة التي تقيس جودة الحل برقم واحد نريد تصغيره أو تعظيمه.",
          en: "The function measuring solution quality as one number to minimize or maximize.",
        },
      },
      {
        term: "Loss Function",
        termAr: "دالة الخسارة",
        definition: {
          ar: "دالة هدف في تعلم الآلة تقيس خطأ النموذج؛ الأصغر أفضل.",
          en: "An objective in machine learning measuring model error; smaller is better.",
        },
      },
      {
        term: "Decision Variable",
        termAr: "متغير القرار",
        definition: {
          ar: "كمية نتحكم فيها أثناء البحث مثل وزن في نموذج.",
          en: "A quantity we control during search, such as a model weight.",
        },
      },
      {
        term: "Constraint",
        termAr: "القيد",
        definition: {
          ar: "حدّ يحدد الحلول المسموحة ويستبعد ما عداها.",
          en: "A limit defining allowed solutions and excluding the rest.",
        },
      },
    ],
    code: '# أول بحث تحسين: شبكة على معامل واحد\ndata = [(1, 3), (2, 6), (3, 9), (4, 12)]  # السعر الحقيقي = 3 * المساحة\n\ndef loss(w):\n    # متوسط مربع الخطأ بين تنبؤ النموذج w*x والسعر الحقيقي y\n    return sum((w * x - y) ** 2 for x, y in data) / len(data)\n\ncandidates = [i * 0.5 for i in range(11)]  # من 0.0 إلى 5.0\nbest_w = min(candidates, key=loss)\nprint("candidates:", candidates)\nprint("best w:", best_w)\nprint("best loss:", loss(best_w))\nprint("loss at w=0:", loss(0.0))',
    quiz: [
      {
        questionAr: "ما مكونات أي مسألة تحسين؟",
        questionEn: "What are the parts of any optimization problem?",
        optionsAr: [
          "متغيرات قرار وهدف وقيود وحل أمثل",
          "بيانات ورسوم وتقارير نهائية فقط",
          "خوارزمية واحدة ثابتة لكل المسائل في جميع الحالات الممكنة دائمًا",
          "أوزان عشوائية بلا قياس للجودة",
        ],
        optionsEn: [
          "Decision variables, objective, constraints, optimum",
          "Data, charts, and final reports only",
          "One fixed algorithm for every problem in all possible cases always",
          "Random weights with no quality measure",
        ],
        answer: 0,
        explanationAr:
          "كل مسألة تحسين تُصاغ بمقابض نتحكم فيها ورقم نقيسه وحدود مسموحة وأفضل حل ضمنها.",
        explanationEn:
          "Every optimization problem is formulated with knobs we control, a number we measure, allowed limits, and the best solution within them.",
      },
      {
        questionAr: "تدريب نموذج تعلم آلة يعني عمليًا:",
        questionEn: "Training a machine learning model practically means:",
        optionsAr: [
          "حفظ البيانات حرفيًا في الذاكرة",
          "تصغير دالة خسارة بالنسبة إلى المعاملات",
          "زيادة عدد الطبقات دائمًا بلا قياس",
          "اختيار الأوزان يدويًا واحدًا واحدًا دون أي استثناء يذكر أبدًا",
        ],
        optionsEn: [
          "Memorizing data literally in memory",
          "Minimizing a loss over the parameters",
          "Always adding layers without measuring",
          "Picking weights by hand one by one without any exception ever",
        ],
        answer: 1,
        explanationAr:
          "التدريب بحث منهجي عن معاملات تجعل الخسارة أصغر ما يمكن على بيانات التدريب.",
        explanationEn:
          "Training is a systematic search for parameters making the loss as small as possible on training data.",
      },
      {
        questionAr: "لماذا ينهار البحث الشبكي مع كثرة المعاملات؟",
        questionEn: "Why does grid search collapse with many parameters?",
        optionsAr: [
          "لأن Python لا تدعم الحلقات الطويلة مهما كانت طبيعة المسألة المدروسة",
          "لأن الخسارة تصبح صفرًا دائمًا",
          "لأن عدد التركيبات ينفجر أسيًا مع الأبعاد",
          "لأن الشبكة تحتاج اتصالًا بالإنترنت",
        ],
        optionsEn: [
          "Because Python cannot run long loops whatever the studied problem's nature",
          "Because loss always becomes zero",
          "Because combinations explode exponentially",
          "Because the grid needs internet access",
        ],
        answer: 2,
        explanationAr:
          "عشر قيم لكل معامل من مئة معامل تعني 10^100 تجربة: لعنة الأبعاد.",
        explanationEn:
          "Ten values for each of a hundred parameters means 10^100 trials: the curse of dimensionality.",
      },
      {
        questionAr: "تعظيم دالة f يكافئ تمامًا:",
        questionEn: "Maximizing a function f is exactly equivalent to:",
        optionsAr: [
          "تصغير مربعها دائمًا",
          "تجاهل قيودها كلها",
          "مضاعفة قيمها في اثنين",
          "تصغير سالبها ‎-f‎",
        ],
        optionsEn: [
          "Always minimizing its square",
          "Ignoring all its constraints",
          "Doubling all its values",
          "Minimizing its negative -f",
        ],
        answer: 3,
        explanationAr:
          "أعلى قمة في f هي أعمق قاع في ‎-f‎، لذلك نحوّل كل مسألة إلى تصغير.",
        explanationEn:
          "The highest peak of f is the deepest valley of -f, so we convert every problem to minimization.",
      },
    ],
  },
  {
    slug: "functions-minima-maxima-contours",
    titleAr:
      "الدوال والقيم الصغرى والعظمى وخطوط الكنتور (Functions, Minima, Maxima, Contours): خريطة الوادي",
    titleEn: "Functions, Minima, Maxima, and Contours: Mapping the Valley",
    summaryAr:
      "قبل أن ننزل الوادي يجب أن نرسم خريطته. تتعلم في هذا الدرس ما الدالة (Function) بمعناها الرياضي الدقيق، والفرق بين القيمة الصغرى المحلية (Local Minimum) والعالمية (Global Minimum)، وكيف تقرأ خطوط الكنتور (Contour Lines) كخريطة طبوغرافية لسطح الخسارة، وتبني في Python مسحًا عدديًا يكشف كل القيعان في دالة ذات واديين.",
    summaryEn:
      "Before descending the valley we must map it. You learn what a function means precisely, the difference between a local minimum and a global minimum, how to read contour lines as a topographic map of the loss surface, and you build a numeric scan in Python revealing every valley bottom in a two-valley function.",
    duration: "70 دقيقة",
    source: "https://www.deeplearningbook.org/contents/numerical.html",
    prerequisitesAr: [
      "الدرس السابق: مكونات مسألة التحسين ودالة الخسارة.",
      "أساسيات Python: دوال وحلقات وقوائم.",
    ],
    prerequisitesEn: [
      "Previous lesson: optimization problem parts and loss functions.",
      "Basic Python: functions, loops, and lists.",
    ],
    objectivesAr: [
      "تعريف الدالة (Function) والمدخل والمخرج والمجال بدقة.",
      "التمييز بين قيمة صغرى محلية وعالمية ونقطة سرجية (Saddle Point).",
      "قراءة خطوط الكنتور (Contour Lines) واستنتاج اتجاه النزول منها.",
      "مسح دالة عدديًا في Python لاكتشاف قيعانها المحلية.",
      "شرح لماذا يصعب ضمان الحل العالمي في نماذج عميقة.",
    ],
    objectivesEn: [
      "Define function, input, output, and domain precisely.",
      "Distinguish local minimum, global minimum, and saddle point.",
      "Read contour lines and infer the descent direction from them.",
      "Scan a function numerically in Python to discover its local minima.",
      "Explain why guaranteeing the global optimum is hard in deep models.",
    ],
    explanationAr: [
      "الدالة (Function) هي قاعدة تعطي لكل مدخل مخرجًا واحدًا محددًا: أدخل w=2 في دالة الخسارة من الدرس السابق تحصل دائمًا على الرقم نفسه. المدخلات المسموحة تسمى المجال (Domain)، والمخرج رقم واحد في مسائلنا غالبًا حتى لو كان المدخل قائمة طويلة من الأوزان. تخيل سطح الخسارة كأرض جبلية: كل نقطة على الخريطة هي تركيبة أوزان، وارتفاع الأرض عندها هو قيمة الخسارة. التدريب هو المشي نزولًا في هذه الأرض بحثًا عن أعمق نقطة، وأنت لا ترى الأرض كلها بل ارتفاع موضع قدميك فقط.",
      "في هذه الأرض توجد أنواع من النقاط الخاصة. القيمة الصغرى العالمية (Global Minimum) هي أعمق نقطة في الأرض كلها. القيمة الصغرى المحلية (Local Minimum) قاع وادٍ صغير: كل خطوة حوله تصعد، لكنه ليس الأعمق في الأرض كلها. القيمة العظمى (Maximum) قمة جبل، والنقطة السرجية (Saddle Point) ممر جبلي: تصعد في اتجاه وتنزل في اتجاه آخر، مثل سرج الحصان. التمييز مهم لأن خوارزميات النزول قد تتوقف في قاع محلي أو تتباطأ عند سرج، بينما نريد غالبًا قاعًا عميقًا بما يكفي لأداء جيد، لا بالضرورة الأعمق مطلقًا.",
      "لرسم أرض ذات بعدين على ورقة نستخدم خطوط الكنتور (Contour Lines): منحنيات تصل النقاط ذات الارتفاع نفسه، كما في خرائط الجبال. خطوط متقاربة تعني منحدرًا حادًا، وخطوط متباعدة تعني أرضًا لطيفة الانحدار، ودوائر مغلقة متداخلة تعني قاعًا أو قمة في مركزها. اتجاه النزول الأشد يكون دائمًا عموديًا على خط الكنتور، وهي حقيقة هندسية ستتحول في الدرس الرابع إلى تعريف التدرج (Gradient). حتى بلا رسم، يمكنك مسح الدالة عدديًا كما في مثال اليوم: عيّن قيمًا كثيرة وابحث عن نقاط أصغر من جارتيها، فتكتشف القيعان المحلية كلها دفعة واحدة.",
    ],
    explanationEn: [
      "A function is a rule giving each input exactly one output: feed w=2 into last lesson's loss and you always get the same number. Allowed inputs form the domain, and the output is usually one number in our problems even when the input is a long list of weights. Picture the loss surface as mountainous land: each map point is a weight combination, and the land height there is the loss value. Training is walking downhill in this land seeking the deepest point, seeing only the height under your feet, not the whole land.",
      "This land has special point types. The global minimum is the deepest point in the whole land. A local minimum is a small valley bottom: every step around it climbs, but it is not the deepest overall. A maximum is a mountain peak, and a saddle point is a mountain pass: climbing in one direction, descending in another, like a horse saddle. The distinction matters because descent algorithms may stop in a local valley or slow at a saddle, while we usually want a valley deep enough for good performance, not necessarily the absolute deepest.",
      "To draw two-dimensional land on paper we use contour lines: curves joining points of equal height, as on mountain maps. Close lines mean a steep slope, spaced lines mean gentle land, and nested closed loops mean a valley or peak at their center. The steepest descent direction is always perpendicular to the contour line, a geometric fact that becomes the gradient definition in lesson four. Even without drawing, you can scan a function numerically as in today's example: sample many values and find points smaller than both neighbors, discovering all local minima at once.",
    ],
    sections: [
      {
        title: {
          ar: "مسح عددي يكشف القيعان (Numeric Scan Reveals Valleys)",
          en: "Numeric Scan Reveals Valleys",
        },
        paragraphs: {
          ar: [
            "خذ دالة ذات واديين: f(x) = (x^2 - 1)^2 + 0.3x. الحد الأول يصنع واديين قرب ‎-1‎ و‎+1‎، والحد الثاني يميل الأرض قليلًا فيجعل أحد الواديين أعمق من الآخر. بدل حل معادلات، نمسح x من ‎-2‎ إلى ‎2‎ بخطوات صغيرة ونطبع القيم، ثم نكتشف برمجيًا النقاط الأصغر من جارتيها. هذه هي روح الاستكشاف العددي: عندما تعجز الصيغ، اسأل الدالة نفسها عند نقاط كثيرة واقرأ شكلها من الأرقام.",
            "لاحظ في المخرجات أن الوادي الأيسر أعمق من الأيمن بسبب الميل 0.3x، فالقاع العالمي يسارًا والقاع المحلي يمينًا. لو بدأ النزول من اليمين لتوقف في القاع المحلي الأعلى خسارة دون أن يعلم بوجود الأعمق. هذا بالضبط ما يحدث في تدريب النماذج: نقطة البداية تحدد أي وادٍ تنتهي فيه، ولذلك تهم التهيئة (Initialization) التي سندرسها لاحقًا، ولذلك أيضًا نجرب بدايات متعددة في المسائل الصغيرة المهمة.",
          ],
          en: [
            "Take a two-valley function: f(x) = (x^2 - 1)^2 + 0.3x. The first term makes valleys near -1 and +1, the second tilts the land slightly so one valley is deeper. Instead of solving equations, scan x from -2 to 2 in small steps, print values, then detect points smaller than both neighbors in code. This is the spirit of numeric exploration: when formulas fail, ask the function itself at many points and read its shape from numbers.",
            "Notice in the output that the left valley is deeper than the right because of the 0.3x tilt, so the global minimum is on the left and a local minimum on the right. Descent starting from the right would stop in the higher local valley without knowing a deeper one exists. Exactly this happens in model training: the starting point decides which valley you end in, which is why initialization matters later, and why we try multiple starts in small important problems.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# دالة ذات واديين: مسح عددي لاكتشاف القيعان المحلية\ndef f(x):\n    return (x * x - 1) ** 2 + 0.3 * x\n\nxs = [(-20 + i) / 10 for i in range(41)]  # من -2.0 إلى 2.0 بخطوة 0.1\nvalues = [f(x) for x in xs]\nfor x, v in zip(xs, values):\n    print(f"x={x:+.1f}  f(x)={v:.3f}")\n\n# قاع محلي: قيمة أصغر من جارتيها المباشرتين\nfor i in range(1, len(xs) - 1):\n    if values[i] < values[i - 1] and values[i] < values[i + 1]:\n        print(f"local minimum near x={xs[i]:+.1f}  f={values[i]:.3f}")',
          explanation: {
            ar: "نعرّف الدالة ذات الواديين، ونولّد إحدى وأربعين نقطة من سالب اثنين إلى اثنين، ونطبع قيمة الدالة عند كل نقطة لترى شكل الأرض رقمًا رقمًا. الحلقة الأخيرة تقارن كل قيمة بجارتها: الأصغر من الجارتين قاع محلي. توقع قاعين: أعمق يسارًا وأعلى يمينًا.",
            en: "We define the two-valley function, generate forty-one points from minus two to two, and print the function value at each so you see the land shape number by number. The last loop compares each value with its neighbors: smaller than both means a local minimum. Expect two valleys: deeper on the left, higher on the right.",
          },
          expectedOutput:
            "x=-2.0  f(x)=8.400\nx=-1.9  f(x)=6.242\nx=-1.8  f(x)=4.478\nx=-1.7  f(x)=3.062\nx=-1.6  f(x)=1.954\nx=-1.5  f(x)=1.113\nx=-1.4  f(x)=0.502\nx=-1.3  f(x)=0.086\nx=-1.2  f(x)=-0.166\nx=-1.1  f(x)=-0.286\nx=-1.0  f(x)=-0.300\nx=-0.9  f(x)=-0.234\nx=-0.8  f(x)=-0.110\nx=-0.7  f(x)=0.050\nx=-0.6  f(x)=0.230\nx=-0.5  f(x)=0.412\nx=-0.4  f(x)=0.586\nx=-0.3  f(x)=0.738\nx=-0.2  f(x)=0.862\nx=-0.1  f(x)=0.950\nx=+0.0  f(x)=1.000\nx=+0.1  f(x)=1.010\nx=+0.2  f(x)=0.982\nx=+0.3  f(x)=0.918\nx=+0.4  f(x)=0.826\nx=+0.5  f(x)=0.713\nx=+0.6  f(x)=0.590\nx=+0.7  f(x)=0.470\nx=+0.8  f(x)=0.370\nx=+0.9  f(x)=0.306\nx=+1.0  f(x)=0.300\nx=+1.1  f(x)=0.374\nx=+1.2  f(x)=0.554\nx=+1.3  f(x)=0.866\nx=+1.4  f(x)=1.342\nx=+1.5  f(x)=2.013\nx=+1.6  f(x)=2.914\nx=+1.7  f(x)=4.082\nx=+1.8  f(x)=5.558\nx=+1.9  f(x)=7.382\nx=+2.0  f(x)=9.600\nlocal minimum near x=-1.0  f=-0.300\nlocal minimum near x=+1.0  f=0.300",
        },
        callout: {
          kind: "note",
          title: {
            ar: "العيّنة ليست الأرض كلها (Samples Are Not the Whole Land)",
            en: "Samples Are Not the Whole Land",
          },
          body: {
            ar: "المسح بخطوة 0.1 قد يفوت قاعًا ضيقًا بين نقطتين. كلما صغرت الخطوة زادت الدقة والكلفة. في أبعاد كثيرة يستحيل المسح أصلًا، فنحتاج المشتقة والتدرج بدل العينات الكثيفة.",
            en: "Scanning with step 0.1 can miss a narrow valley between two points. Smaller steps raise accuracy and cost. In many dimensions scanning is impossible anyway, so we need derivatives and gradients instead of dense samples.",
          },
        },
      },
      {
        title: {
          ar: "قراءة خطوط الكنتور (Reading Contour Lines)",
          en: "Reading Contour Lines",
        },
        paragraphs: {
          ar: [
            "تخيل خريطة كنتور لخسارة نموذج بمعاملين: دوائر متداخلة حول المركز تعني واديًا، وكل دائرة ارتفاع ثابت. إذا وقفت على دائرة وأردت النزول الأسرع، امشِ عموديًا على الدائرة نحو المركز، لا على طولها؛ فالمشي على طول خط الكنتور يبقي الارتفاع ثابتًا تمامًا. وإذا كانت الدوائر بيضاوية ممتدة في اتجاه وضيقة في آخر، فالأرض وادٍ طويل ضيق: النزول عبر الاتجاه الضيق حاد وسريع، وعلى طول الاتجاه الممتد لطيف وبطيء، وهو شكل سيعذب الانحدار التدرجي لاحقًا ويبرر الزخم وآدم.",
            "في النماذج العميقة الأرض ذات ملايين الأبعاد ولا يمكن رسمها، لكن حدس الكنتور يبقى دليلك: اسأل دائمًا هل الوادي ضيق أم واسع؟ هل توجد ممرات سرجية كثيرة؟ هل القيعان المحلية عميقة بما يكفي؟ الأبحاث الحديثة تشير إلى أن القيعان المحلية في الشبكات العميقة غالبًا جيدة الأداء، وأن المشكلة الأكبر هي النقاط السرجية والمناطق المسطحة التي تبطئ النزول. لذلك لا يطارد الممارسون الحل العالمي المثالي، بل قاعًا جيدًا يعمّم على بيانات جديدة.",
          ],
          en: [
            "Picture a contour map of a two-parameter loss: nested loops around a center mean a valley, each loop a constant height. Standing on a loop and wanting the fastest descent, walk perpendicular to the loop toward the center, not along it; walking along a contour keeps height exactly constant. If loops are ellipses stretched in one direction and narrow in another, the land is a long narrow valley: descent across the narrow direction is steep and fast, along the stretched direction gentle and slow, a shape that will torment gradient descent later and justify momentum and Adam.",
            "In deep models the land has millions of dimensions and cannot be drawn, but contour intuition remains your guide: always ask whether the valley is narrow or wide, whether saddle passes abound, whether local valleys are deep enough. Modern research suggests local minima in deep networks are often good performers, and the bigger problem is saddle points and flat regions slowing descent. Practitioners therefore chase not the perfect global optimum but a good valley that generalizes to new data.",
          ],
        },
        table: {
          title: {
            ar: "أنواع النقاط الخاصة (Special Point Types)",
            en: "Special Point Types",
          },
          headers: {
            ar: ["النقطة", "الشكل حولها", "أثرها على التدريب"],
            en: ["Point", "Shape around it", "Effect on training"],
          },
          rows: [
            {
              cellsAr: [
                "صغرى عالمية (Global Minimum)",
                "أعمق نقطة في الأرض كلها",
                "الهدف المثالي نادرًا ما يُضمن",
              ],
              cellsEn: [
                "Global minimum",
                "Deepest point in all the land",
                "Ideal goal, rarely guaranteed",
              ],
            },
            {
              cellsAr: [
                "صغرى محلية (Local Minimum)",
                "قاع وادٍ صغير محاط بصعود",
                "قد يوقف النزول مبكرًا",
              ],
              cellsEn: [
                "Local minimum",
                "Small valley bottom ringed by climbs",
                "May stop descent early",
              ],
            },
            {
              cellsAr: [
                "سرجية (Saddle Point)",
                "صعود في اتجاه ونزول في آخر",
                "تبطئ النزول وتخدع اختبار الميل",
              ],
              cellsEn: [
                "Saddle point",
                "Climbs one way, descends another",
                "Slows descent, fools slope tests",
              ],
            },
            {
              cellsAr: [
                "عظمى (Maximum)",
                "قمة محاطة بنزول من كل جهة",
                "أسوأ نقطة لهدف التصغير",
              ],
              cellsEn: [
                "Maximum",
                "Peak ringed by descents",
                "Worst point for minimization",
              ],
            },
          ],
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "الكنتور وما يعنيه (Contours and Their Meaning)",
          en: "Contours and Their Meaning",
        },
        headers: {
          ar: ["ما تراه", "المعنى", "قرارك"],
          en: ["What you see", "Meaning", "Your decision"],
        },
        rows: [
          {
            cellsAr: ["خطوط متقاربة جدًا", "منحدر حاد", "خطوات صغيرة حذرة"],
            cellsEn: ["Very close lines", "Steep slope", "Small careful steps"],
          },
          {
            cellsAr: [
              "خطوط متباعدة",
              "أرض لطيفة أو مسطحة",
              "خطوات أكبر أو زخم",
            ],
            cellsEn: [
              "Spaced lines",
              "Gentle or flat land",
              "Larger steps or momentum",
            ],
          },
          {
            cellsAr: [
              "دوائر بيضاوية ممتدة",
              "وادٍ طويل ضيق",
              "طريقة تكيفية مثل آدم",
            ],
            cellsEn: [
              "Stretched ellipses",
              "Long narrow valley",
              "Adaptive method like Adam",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قاع محلي ليس فشلًا دائمًا (Local Is Not Always Failure)",
          en: "Local Is Not Always Failure",
        },
        body: {
          ar: "في الشبكات العميقة كثير من القيعان المحلية تعطي أداء ممتازًا. الحكم يكون بأداء التحقق على بيانات جديدة، لا بكون القاع عالميًا نظريًا.",
          en: "In deep networks many local minima perform excellently. Judge by validation performance on new data, not by theoretical globality.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "المسح الخشن يخفي القيعان (Coarse Scans Hide Valleys)",
          en: "Coarse Scans Hide Valleys",
        },
        body: {
          ar: "خطوة مسح كبيرة قد تقفز فوق وادٍ ضيق كامل. عند الاستكشاف العددي جرّب خطوتين مختلفتين وقارن النتائج قبل الوثوق بالخريطة.",
          en: "A large scan step can jump over an entire narrow valley. When exploring numerically, try two different steps and compare before trusting the map.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "المشي على الكنتور لا ينزلك (Walking the Contour Descends Nothing)",
          en: "Walking the Contour Descends Nothing",
        },
        body: {
          ar: "أي حركة على طول خط كنتور تبقي الخسارة ثابتة. النزول الحقيقي عمودي على الخط، وهو ما سيقيسه التدرج بدقة في درس قادم.",
          en: "Any motion along a contour line keeps loss constant. Real descent is perpendicular to the line, exactly what the gradient will measure soon.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اكتشف القمة (Find the Peak)",
          en: "Find the Peak",
        },
        prompt: {
          ar: "عدّل مسح الواديين ليكتشف أيضًا القيمة العظمى المحلية بين الواديين ويطبع موضعها وقيمتها.",
          en: "Modify the two-valley scan to also detect the local maximum between the valleys and print its position and value.",
        },
        hint: {
          ar: "اعكس علامتي المقارنة في كشف القاع.",
          en: "Reverse both comparisons in the valley detector.",
        },
        solution: {
          language: "python",
          code: 'def f(x):\n    return (x * x - 1) ** 2 + 0.3 * x\n\nxs = [(-20 + i) / 10 for i in range(41)]\nvalues = [f(x) for x in xs]\nfor i in range(1, len(xs) - 1):\n    if values[i] > values[i - 1] and values[i] > values[i + 1]:\n        print(f"local maximum near x={xs[i]:+.1f}  f={values[i]:.3f}")',
          explanation: {
            ar: "القمة المحلية قيمة أكبر من جارتيها، وتقع قرب الصفر بين الواديين كما تتوقع من شكل الأرض.",
            en: "A local maximum exceeds both neighbors and sits near zero between the valleys, as the land shape predicts.",
          },
        },
      },
      {
        title: {
          ar: "وادٍ واحد نظيف (One Clean Valley)",
          en: "One Clean Valley",
        },
        prompt: {
          ar: "امسح f(x) = (x-2)**2 + 1 من 0 إلى 4 بخطوة 0.25 واطبع القاع المحلي الوحيد وقيمته، وتحقق أنه عند x=2.",
          en: "Scan f(x) = (x-2)**2 + 1 from 0 to 4 in steps of 0.25, print the single local minimum and its value, and verify it sits at x=2.",
        },
        hint: {
          ar: "نفس كاشف القيعان مع دالة ودالة مجال جديدين.",
          en: "Same valley detector with a new function and range.",
        },
        solution: {
          language: "python",
          code: 'def f(x):\n    return (x - 2) ** 2 + 1\n\nxs = [i * 0.25 for i in range(17)]\nvalues = [f(x) for x in xs]\nfor i in range(1, len(xs) - 1):\n    if values[i] < values[i - 1] and values[i] < values[i + 1]:\n        print(f"minimum at x={xs[i]:.2f}  f={values[i]:.2f}")',
          explanation: {
            ar: "المربع كامل حول 2 فيكون القاع عند x=2 وقيمته 1، وهو قاع عالمي أيضًا لأنه الوحيد.",
            en: "The square is centered at 2, so the bottom is at x=2 with value 1, also global because it is the only one.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الدالة قاعدة تعطي كل مدخل مخرجًا واحدًا، وسطح الخسارة أرض ارتفاعها هو الخسارة.",
      "الصغرى العالمية أعمق نقطة، والمحلية قاع وادٍ صغير، والسرجية ممر يصعد وينزل.",
      "خطوط الكنتور تصل النقاط متساوية الارتفاع، والنزول الأشد عمودي عليها.",
      "نقطة البداية تحدد أي وادٍ ينتهي فيه النزول، فالتهيئة قرار مؤثر.",
    ],
    takeawaysEn: [
      "A function gives each input one output; the loss surface is land whose height is the loss.",
      "Global minimum is deepest, local minimum a small valley, saddle a pass climbing and descending.",
      "Contour lines join equal heights, and steepest descent is perpendicular to them.",
      "The starting point decides which valley descent ends in, so initialization matters.",
    ],
    glossary: [
      {
        term: "Function",
        termAr: "الدالة",
        definition: {
          ar: "قاعدة تعطي كل مدخل مخرجًا واحدًا محددًا.",
          en: "A rule giving each input exactly one output.",
        },
      },
      {
        term: "Global Minimum",
        termAr: "القيمة الصغرى العالمية",
        definition: {
          ar: "أصغر قيمة للدالة على مجالها كله.",
          en: "The smallest function value over its whole domain.",
        },
      },
      {
        term: "Local Minimum",
        termAr: "القيمة الصغرى المحلية",
        definition: {
          ar: "نقطة أصغر من كل جيرانها القريبين دون ضمان العالمية.",
          en: "A point smaller than all nearby neighbors without global guarantee.",
        },
      },
      {
        term: "Saddle Point",
        termAr: "النقطة السرجية",
        definition: {
          ar: "نقطة تصعد في اتجاه وتنزل في اتجاه آخر.",
          en: "A point climbing in one direction and descending in another.",
        },
      },
      {
        term: "Contour Line",
        termAr: "خط الكنتور",
        definition: {
          ar: "منحنى يصل النقاط ذات الارتفاع أو القيمة نفسها.",
          en: "A curve joining points of equal height or value.",
        },
      },
    ],
    code: '# خريطة عددية: مسح دالة ذات واديين واكتشاف قيعانها\ndef f(x):\n    return (x * x - 1) ** 2 + 0.3 * x  # واديان وميل يجعل الأيسر أعمق\n\nxs = [(-20 + i) / 10 for i in range(41)]\nvalues = [f(x) for x in xs]\nbest = min(range(len(xs)), key=lambda i: values[i])\nprint(f"deepest sampled point: x={xs[best]:+.1f}  f={values[best]:.3f}")\nfor i in range(1, len(xs) - 1):\n    if values[i] < values[i - 1] and values[i] < values[i + 1]:\n        print(f"local minimum near x={xs[i]:+.1f}  f={values[i]:.3f}")',
    quiz: [
      {
        questionAr: "القيمة الصغرى المحلية هي نقطة:",
        questionEn: "A local minimum is a point that is:",
        optionsAr: [
          "أصغر من جيرانها القريبين فقط",
          "أصغر من كل نقاط المجال قطعًا بصورة مطلقة لا تقبل أي تقييد",
          "أكبر من جيرانها القريبين كلهم",
          "لا قيمة للدالة عندها أبدًا",
        ],
        optionsEn: [
          "Smaller than its nearby neighbors only",
          "Certainly smallest in the whole domain in an absolute way allowing no qualification",
          "Larger than all its nearby neighbors",
          "Where the function has no value",
        ],
        answer: 0,
        explanationAr:
          "المحلية تتفوق على الجيران القريبين فقط، وقد يوجد قاع أعمق بعيدًا عنها.",
        explanationEn:
          "A local minimum beats only nearby neighbors; a deeper valley may exist far away.",
      },
      {
        questionAr: "خطوط كنتور متقاربة جدًا تعني:",
        questionEn: "Very close contour lines mean:",
        optionsAr: [
          "أرضًا مسطحة تمامًا",
          "منحدرًا حادًا سريع التغير",
          "قاعًا عالميًا مؤكدًا في جميع الحالات الممكنة دائمًا",
          "غياب أي حل ممكن",
        ],
        optionsEn: [
          "Perfectly flat land",
          "A steep, fast-changing slope",
          "A guaranteed global minimum in all possible cases always",
          "No possible solution at all",
        ],
        answer: 1,
        explanationAr:
          "تقارب الخطوط يعني تغير الارتفاع كثيرًا في مسافة قصيرة: منحدر حاد.",
        explanationEn:
          "Close lines mean height changes a lot over a short distance: a steep slope.",
      },
      {
        questionAr: "النقطة السرجية تتميز بأنها:",
        questionEn: "A saddle point is characterized by:",
        optionsAr: [
          "أعمق نقطة في الأرض كلها دون أي استثناء يذكر أبدًا",
          "قمة لا نزول حولها أبدًا",
          "صعود في اتجاه ونزول في آخر",
          "نقطة بلا قيمة معرفة",
        ],
        optionsEn: [
          "The deepest point in all the land without any exception ever",
          "A peak with no descent around it",
          "Climbing one way, descending another",
          "A point with undefined value",
        ],
        answer: 2,
        explanationAr:
          "كالسرج أو الممر الجبلي: اتجاه يصعد واتجاه آخر ينزل من النقطة نفسها.",
        explanationEn:
          "Like a saddle or mountain pass: one direction climbs, another descends from the same point.",
      },
      {
        questionAr: "اتجاه النزول الأشد عند نقطة على خريطة كنتور يكون:",
        questionEn: "The steepest descent direction on a contour map is:",
        optionsAr: [
          "عشوائيًا لا يمكن معرفته",
          "على طول خط الكنتور تمامًا مهما كانت طبيعة المسألة المدروسة",
          "نحو أقرب قمة جبلية دائمًا",
          "عموديًا على خط الكنتور",
        ],
        optionsEn: [
          "Random and unknowable",
          "Exactly along the contour line whatever the studied problem's nature",
          "Always toward the nearest peak",
          "Perpendicular to the contour line",
        ],
        answer: 3,
        explanationAr:
          "المشي على الخط يبقي الارتفاع ثابتًا، فالنزول الأسرع عمودي عليه نحو القيم الأصغر.",
        explanationEn:
          "Walking along the line keeps height constant, so fastest descent is perpendicular toward smaller values.",
      },
    ],
  },
];
