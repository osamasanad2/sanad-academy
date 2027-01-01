import type { CourseLesson } from "@/data/course-types";

export const discreteUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "discrete-probability-expected-value",
    titleAr:
      "الاحتمالات المتقطعة (Discrete Probability) والقيمة المتوقعة (Expected Value): عدّ يتحول إلى توقّع",
    titleEn:
      "Discrete probability and expected value: counting turned into expectation",
    summaryAr:
      "الاحتمال (Probability) في فضاء منتهٍ متساوي الإمكان نسبة الحالات المؤيدة إلى الكل، والقيمة المتوقعة (Expected Value) متوسط مرجح طويل الأمد. تتعلّم فضاء العينة (Sample Space) والحدث (Event) والاستقلال (Independence) والاحتمال الشرطي (Conditional Probability) وقاعدة بايز (Bayes' Rule) بصورة أولية، أساس تحليل الخوارزميات العشوائية واختبار A/B.",
    summaryEn:
      "Probability in a finite equally likely space is favorable cases over total, and expected value is the long-run weighted average. You learn sample space, event, independence, conditional probability, and Bayes' rule in first form, the basis of randomized algorithm analysis and A/B testing.",
    duration: "85 دقيقة",
    source: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "الدرس السابق: التباديل والتوافيق وذات الحدين.",
      "كسور ونسب مئوية أساسية.",
    ],
    prerequisitesEn: [
      "Previous lesson: permutations, combinations, binomial theorem.",
      "Basic fractions and percentages.",
    ],
    objectivesAr: [
      "بناء فضاء عينة (Sample Space) متساوي الإمكان وحساب احتمال حدث (Event).",
      "حساب احتمالات بالمتممة والاتحاد والاستقلال (Independence).",
      "حساب احتمال شرطي (Conditional Probability) وتفسيره بدقة.",
      "تطبيق قاعدة بايز (Bayes' Rule) على اختبار تشخيصي بسيط.",
      "حساب قيمة متوقعة (Expected Value) وتباين أولي لقرار عملي.",
    ],
    objectivesEn: [
      "Build an equally likely sample space and compute an event probability.",
      "Compute probabilities by complement, union, and independence.",
      "Compute and interpret conditional probability precisely.",
      "Apply Bayes' rule to a simple diagnostic test.",
      "Compute expected value and first variance for a practical decision.",
    ],
    explanationAr: [
      "فضاء العينة (Sample Space) مجموعة كل النتائج الممكنة، والحدث (Event) مجموعة جزئية منها. إذا تساوت إمكانات النتائج فاحتمال الحدث عدد حالاته على عدد الكل، وهو عدّ خالص من الدرسين السابقين. رمية نرد عادل: احتمال الزوجي 3/6=1/2. شرط تساوي الإمكان جوهري: نرد منحاز أو اختيار غير منتظم يكسر النسبة البسيطة ويحتاج أوزانًا.",
      "قواعد الحساب: المتممة P(Ā)=1−P(A) تختصر «على الأقل واحد». والاتحاد P(A∪B)=P(A)+P(B)−P(A∩B) شمول واستبعاد بثوب احتمالي. والاستقلال (Independence) يعني P(A∩B)=P(A)P(B): معرفة أحدهما لا تغيّر احتمال الآخر، كرميتين منفصلتين. التنافي (Mutual Exclusivity) غير الاستقلال: حدثان متنافيان موجبا الاحتمال لا يستقلان أبدًا لأن وقوع أحدهما ينفي الآخر.",
      "الاحتمال الشرطي (Conditional Probability) ‏P(A|B)=P(A∩B)/P(B) احتمال A داخل عالم تحقق فيه B. وقاعدة بايز (Bayes' Rule) تقلبه: P(A|B)=P(B|A)P(A)/P(B)، فتحدّث اعتقادًا سابقًا (Prior) بدليل جديد. اختبار مرض نادر دقيق قد تكون نتيجته الإيجابية كاذبة غالبًا لأن الأساس (Base Rate) منخفض، وهو أشهر تطبيق يفاجئ الحدس.",
      "القيمة المتوقعة (Expected Value) لمتغير عشوائي (Random Variable) متوسط مرجح: مجموع القيمة في احتمالها. نرد عادل قيمته المتوقعة 3.5 رغم استحالة رميها. هي متوسط طويل الأمد لا وعد لكل مرة، وبها تُقارن قرارات: تكلفة متوقعة لخوارزمية عشوائية، وعائد متوقع لاختبار A/B، مع الانتباه للتباين (Variance) الذي يقيس التشتت حول المتوسط.",
    ],
    explanationEn: [
      "The sample space is the set of all possible outcomes; an event is a subset. With equally likely outcomes, event probability is favorable count over total, pure counting from the previous lessons. Fair die: probability of even is 3/6=1/2. Equal likelihood is essential: a biased die or non-uniform choice breaks the simple ratio and needs weights.",
      "Computation rules: complement P(Ā)=1−P(A) shortcuts 'at least one'. Union P(A∪B)=P(A)+P(B)−P(A∩B) is inclusion-exclusion in probability dress. Independence means P(A∩B)=P(A)P(B): knowing one does not change the other's probability, like separate tosses. Mutual exclusivity is not independence: two positive-probability exclusive events never are independent, since one occurring excludes the other.",
      "Conditional probability P(A|B)=P(A∩B)/P(B) is the probability of A inside a world where B happened. Bayes' rule inverts it: P(A|B)=P(B|A)P(A)/P(B), updating a prior belief with new evidence. An accurate test for a rare disease may mostly produce false positives because the base rate is low, the famous intuition-defying application.",
      "Expected value of a random variable is a weighted average: sum of value times probability. A fair die expects 3.5 though it can never roll it. It is a long-run average, not a per-trial promise, used to compare decisions: expected cost of a randomized algorithm, expected return of an A/B test, while watching variance measuring spread around the mean.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نرد عادل واحد: ما احتمال عدد زوجي؟ نعدّ الحالات فقط.",
            "(1) فضاء العينة أوجه النرد الستة. (2) الحالات المؤيدة هي الزوجية. (3) الاحتمال نسبة المؤيدة إلى الكل. (4) الطباعة تعرض 0.5. غيّر الحدث إلى «أكبر من 4» ولاحظ النسبة 2/6.",
          ],
          en: [
            "One fair die: probability of an even number? Just count cases.",
            "(1) Sample space is the six faces. (2) Favorable cases are the even ones. (3) Probability is favorable over total. (4) Printing shows 0.5. Change the event to 'greater than 4' and notice 2/6.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "faces = [1, 2, 3, 4, 5, 6]\nfavorable = [f for f in faces if f % 2 == 0]\nprint(len(favorable) / len(faces))",
          explanation: {
            ar: "ثلاث حالات مؤيدة من ست.",
            en: "Three favorable cases of six.",
          },
          expectedOutput: "0.5",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق من تساوي الإمكان",
            en: "Tip: verify equal likelihood",
          },
          body: {
            ar: "النسبة البسيطة تشترط نتائج متساوية الإمكان؛ صرّح بالافتراض دائمًا.",
            en: "The simple ratio requires equally likely outcomes; always declare the assumption.",
          },
        },
      },
      {
        title: {
          ar: "المتممة والاستقلال في رميات متكررة",
          en: "Complement and independence in repeated tosses",
        },
        paragraphs: {
          ar: [
            "احتمال ظهور صورة واحدة على الأقل في 3 رميات عملة عادلة: المتممة لا صورة إطلاقًا احتمالها (1/2)³، فالمطلوب 1−1/8=7/8. «على الأقل واحد» إشارة دائمة للمتممة.",
            "الاستقلال يجعل احتمال سلسلة حاصل ضرب احتمالاتها: خمس صور متتالية (1/2)⁵=1/32. لكن بعد أربع صور، احتمال الخامسة يبقى 1/2؛ العملة لا ذاكرة لها، واعتقاد «استحقاق» العكس مغالطة المقامر (Gambler's Fallacy).",
          ],
          en: [
            "Probability of at least one head in 3 fair coin tosses: complement is no heads, probability (1/2)³, so the answer is 1−1/8=7/8. 'At least one' is a permanent complement signal.",
            "Independence makes a sequence probability the product: five heads in a row (1/2)⁵=1/32. But after four heads, the fifth remains 1/2; the coin has no memory, and believing the opposite is 'due' is the gambler's fallacy.",
          ],
        },
        code: {
          language: "python",
          snippet: "print(1 - (1/2) ** 3)\nprint((1/2) ** 5)",
          explanation: {
            ar: "متممة «لا صورة» وسلسلة مستقلة.",
            en: "Complement of 'no heads' and an independent sequence.",
          },
          expectedOutput: "0.875\n0.03125",
        },
        table: {
          title: {
            ar: "قرار: أي قاعدة احتمال؟",
            en: "Decision: which probability rule?",
          },
          headers: {
            ar: ["الصياغة", "القاعدة", "المفتاح"],
            en: ["Wording", "Rule", "Key"],
          },
          rows: [
            {
              cellsAr: ["على الأقل واحد", "المتممة", "1 ناقص احتمال لا شيء"],
              cellsEn: [
                "At least one",
                "Complement",
                "1 minus probability of none",
              ],
            },
            {
              cellsAr: ["أ أو ب", "الاتحاد", "اجمع واطرح التقاطع"],
              cellsEn: ["A or B", "Union", "Add and subtract intersection"],
            },
            {
              cellsAr: ["أ و ب مستقلان", "الضرب", "P(A)P(B)"],
              cellsEn: ["A and B independent", "Product", "P(A)P(B)"],
            },
            {
              cellsAr: [
                "أ علمًا بأن ب",
                "الشرطي وبايز",
                "اقسم على P(B) أو اقلب ببايز",
              ],
              cellsEn: [
                "A given B",
                "Conditional and Bayes",
                "Divide by P(B) or invert by Bayes",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: متنافيان لا مستقلان",
            en: "Note: exclusive is not independent",
          },
          body: {
            ar: "حدثان متنافيان موجبان: وقوع أحدهما يصفّر احتمال الآخر، فلا استقلال.",
            en: "Positive exclusive events: one occurring zeroes the other, so no independence.",
          },
        },
      },
      {
        title: {
          ar: "بايز والقيمة المتوقعة",
          en: "Bayes and expected value",
        },
        paragraphs: {
          ar: [
            "مرض يصيب 1% واختبار يصيب 99% من المرضى ويخطئ إيجابًا في 5% من الأصحاء. إيجابية الاختبار تعني مرضًا باحتمال 0.99×0.01 مقسومًا على مجموع الإيجابيات الحقيقية والكاذبة، نحو 17% فقط. الأساس المنخفض يهيمن.",
            "لعبة تدفع 10 باحتمال 0.1 وصفرًا غير ذلك قيمتها المتوقعة 1. إن كان ثمن اللعب 2 فالقرار خاسر طويل الأمد مهما أغرى الجائزة. القيمة المتوقعة تحوّل الإغراء إلى حساب.",
          ],
          en: [
            "A disease affects 1%; a test catches 99% of patients and false-positives 5% of healthy people. A positive result means disease with probability 0.99×0.01 over total true plus false positives, only about 17%. The low base rate dominates.",
            "A game paying 10 with probability 0.1 and zero otherwise expects 1. If playing costs 2, the decision loses long-term however tempting the prize. Expected value turns temptation into arithmetic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "prior, sens, fpr = 0.01, 0.99, 0.05\npost = sens * prior / (sens * prior + fpr * (1 - prior))\nprint(round(post, 3), 10 * 0.1)",
          explanation: {
            ar: "احتمال بعدي ببايز وقيمة متوقعة للعبة.",
            en: "Posterior by Bayes and a game's expected value.",
          },
          expectedOutput: "0.167 1.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إهمال الأساس",
            en: "Warning: neglecting the base rate",
          },
          body: {
            ar: "دقة اختبار بلا انتشار المرض لا تكفي للحكم على إيجابيته.",
            en: "Test accuracy without disease prevalence cannot judge a positive result.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسبة بلا تساوي إمكان",
          en: "Mistake: ratio without equal likelihood",
        },
        body: {
          ar: "نتائج غير متساوية تحتاج أوزانًا لا عدًّا بسيطًا.",
          en: "Unequal outcomes need weights, not simple counting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مغالطة المقامر",
          en: "Mistake: gambler's fallacy",
        },
        body: {
          ar: "سلسلة ماضية لا تغيّر احتمال رمية مستقلة قادمة.",
          en: "A past streak does not change the next independent toss.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قيمة متوقعة كوعد",
          en: "Mistake: expected value as a promise",
        },
        body: {
          ar: "المتوسط طويل الأمد لا يضمن نتيجة مرة واحدة.",
          en: "A long-run average guarantees no single outcome.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احتمال بالمتممة",
          en: "Exercise: probability by complement",
        },
        prompt: {
          ar: "احتمال ظهور 6 واحدة على الأقل في رميتي نرد عادل، بالمتممة وبالتحقق العددي.",
          en: "Probability of at least one 6 in two fair die rolls, by complement with numeric verification.",
        },
        requirements: {
          ar: ["حساب متممة صريح.", "تحقق بعدّ 36 حالة."],
          en: [
            "Explicit complement computation.",
            "Verification by counting 36 cases.",
          ],
        },
        hint: {
          ar: "1−(5/6)²=11/36.",
          en: "1−(5/6)²=11/36.",
        },
        solution: {
          language: "python",
          code: "cases = [(a, b) for a in range(1, 7) for b in range(1, 7)]\nprint(sum(6 in c for c in cases), len(cases), 1 - (5/6) ** 2)",
          explanation: {
            ar: "11 حالة مؤيدة من 36.",
            en: "11 favorable cases of 36.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قيمة متوقعة لقرار",
          en: "Exercise: expected value for a decision",
        },
        prompt: {
          ar: "عرض: تدفع 3 وتكسب 20 باحتمال 0.1 أو 2 باحتمال 0.5 أو لا شيء. احسب القيمة المتوقعة الصافية وقرّر.",
          en: "Offer: pay 3, win 20 with probability 0.1 or 2 with probability 0.5 or nothing. Compute net expected value and decide.",
        },
        requirements: {
          ar: ["متوسط مرجح ثم طرح التكلفة.", "قرار معلل بالإشارة."],
          en: [
            "Weighted average minus cost.",
            "Decision justified by the sign.",
          ],
        },
        hint: {
          ar: "20×0.1+2×0.5−3=0.",
          en: "20×0.1+2×0.5−3=0.",
        },
        solution: {
          language: "python",
          code: "ev = 20 * 0.1 + 2 * 0.5 - 3\nprint(ev)",
          explanation: {
            ar: "قيمة صافية صفر: عرض عادل حسابيًا.",
            en: "Net zero: a mathematically fair offer.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاحتمال نسبة حالات عند تساوي الإمكان.",
      "«على الأقل واحد» بالمتممة غالبًا.",
      "الاستقلال ضرب، والتنافي غير الاستقلال.",
      "بايز يحدّث سابقًا بدليل ويراعي الأساس.",
      "القيمة المتوقعة متوسط مرجح طويل الأمد.",
    ],
    takeawaysEn: [
      "Probability is a case ratio under equal likelihood.",
      "'At least one' usually means complement.",
      "Independence multiplies; exclusivity is not independence.",
      "Bayes updates a prior with evidence, respecting base rate.",
      "Expected value is a long-run weighted average.",
    ],
    glossary: [
      {
        term: "Sample space",
        termAr: "فضاء العينة",
        definition: {
          ar: "كل النتائج الممكنة للتجربة.",
          en: "All possible outcomes of an experiment.",
        },
      },
      {
        term: "Event",
        termAr: "الحدث",
        definition: {
          ar: "مجموعة جزئية من فضاء العينة.",
          en: "A subset of the sample space.",
        },
      },
      {
        term: "Independence",
        termAr: "الاستقلال",
        definition: {
          ar: "معرفة حدث لا تغيّر احتمال الآخر.",
          en: "Knowing one event does not change the other's probability.",
        },
      },
      {
        term: "Conditional probability",
        termAr: "الاحتمال الشرطي",
        definition: {
          ar: "احتمال حدث داخل عالم تحقق فيه آخر.",
          en: "Probability of an event inside a world where another happened.",
        },
      },
      {
        term: "Expected value",
        termAr: "القيمة المتوقعة",
        definition: {
          ar: "متوسط مرجح بالقيم والاحتمالات.",
          en: "Weighted average of values by probabilities.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(sum(range(1, 7)) / 6)",
    quiz: [
      {
        questionAr: "احتمال مجموع 7 في رميتي نرد عادل؟",
        questionEn: "Probability of sum 7 in two fair dice?",
        optionsAr: ["1/36", "7/36", "1/2", "6/36 أي 1/6"],
        optionsEn: ["1/36", "7/36", "1/2", "6/36, that is 1/6"],
        answer: 3,
        explanationAr: "ست حالات مجموعها 7 من 36.",
        explanationEn: "Six cases sum to 7 out of 36.",
      },
      {
        questionAr: "احتمال لا صورة في 4 رميات عملة عادلة؟",
        questionEn: "Probability of no heads in 4 fair coin tosses?",
        optionsAr: ["1/16", "1/4", "15/16", "1/2"],
        optionsEn: ["1/16", "1/4", "15/16", "1/2"],
        answer: 0,
        explanationAr: "(1/2)⁴=1/16 بالاستقلال.",
        explanationEn: "(1/2)⁴=1/16 by independence.",
      },
      {
        questionAr: "حدثان متنافيان احتمال كل منهما 0.3. هل يستقلان؟",
        questionEn: "Two exclusive events each probability 0.3. Independent?",
        optionsAr: [
          "نعم، لأن مجموعهما أقل من 1",
          "لا، وقوع أحدهما ينفي الآخر",
          "نعم دائمًا",
          "لا يمكن معرفة أي شيء",
        ],
        optionsEn: [
          "Yes, their sum is below 1",
          "No, one occurring excludes the other",
          "Yes always",
          "Nothing can be known",
        ],
        answer: 1,
        explanationAr: "التقاطع صفر لا يساوي 0.09.",
        explanationEn: "Intersection zero does not equal 0.09.",
      },
      {
        questionAr: "قيمة متوقعة للعبة تدفع 6 باحتمال 1/3 وصفرًا غير ذلك؟",
        questionEn:
          "Expected value of a game paying 6 with probability 1/3, else zero?",
        optionsAr: ["6", "3", "2", "1/3"],
        optionsEn: ["6", "3", "2", "1/3"],
        answer: 2,
        explanationAr: "6×1/3=2.",
        explanationEn: "6×1/3=2.",
      },
    ],
  },
  {
    slug: "divisibility-gcd-euclid",
    titleAr:
      "القسمة (Divisibility) والقاسم المشترك الأكبر (GCD) وخوارزمية إقليدس (Euclidean Algorithm)",
    titleEn:
      "Divisibility, greatest common divisor, and the Euclidean algorithm",
    summaryAr:
      "نظرية الأعداد (Number Theory) تبدأ بالقسمة (Divisibility) وخوارزمية القسمة (Division Algorithm) والقاسم المشترك الأكبر (Greatest Common Divisor) والمضاعف المشترك الأصغر (Least Common Multiple). خوارزمية إقليدس (Euclidean Algorithm) أقدم خوارزمية معروفة وما تزال قلب الحساب النمطي والتشفير.",
    summaryEn:
      "Number theory starts with divisibility, the division algorithm, greatest common divisor, and least common multiple. The Euclidean algorithm is the oldest known algorithm and still the heart of modular arithmetic and cryptography.",
    duration: "80 دقيقة",
    source: "https://discrete.openmathbooks.org/dmoi3.html",
    prerequisitesAr: ["الدرس السابق: الاحتمالات المتقطعة.", "قسمة مطولة وباقٍ."],
    prerequisitesEn: [
      "Previous lesson: discrete probability.",
      "Long division and remainders.",
    ],
    objectivesAr: [
      "استخدام خوارزمية القسمة: مقسوم يساوي قاسمًا في خارج زائد باقٍ.",
      "حساب القاسم المشترك الأكبر بخوارزمية إقليدس وتبرير صحتها.",
      "استخراج هوية بيزو (Bezout's Identity) بالخوارزمية الموسعة.",
      "حساب المضاعف المشترك الأصغر من القاسم المشترك.",
      "تمييز الأعداد الأولية نسبيًا (Coprime) وأهميتها للمعكوس النمطي.",
    ],
    objectivesEn: [
      "Use the division algorithm: dividend equals divisor times quotient plus remainder.",
      "Compute the GCD by Euclid's algorithm and justify its correctness.",
      "Extract Bezout's identity by the extended algorithm.",
      "Compute the least common multiple from the GCD.",
      "Recognize coprime numbers and their importance for modular inverses.",
    ],
    explanationAr: [
      "نقول a يقسم b ونكتب a|b إذا وجد صحيح k بحيث b=ak، أي الباقي صفر. خوارزمية القسمة (Division Algorithm) تعمّم: لأي a وb موجب توجد q وr وحيدتان بحيث a=bq+r و0≤r<b. الباقي (Remainder) هو عملية % في البرمجة، وكل حساب نمطي لاحق مبني على هذه الصيغة الوحيدة.",
      "القاسم المشترك الأكبر (Greatest Common Divisor) gcd(a,b) أكبر عدد يقسم كليهما. خوارزمية إقليدس (Euclidean Algorithm) تستبدل الزوج (a,b) بـ(b, a mod b) وتكرر حتى باقٍ صفري، لأن قواسم a وb المشتركة هي قواسم b وباقي قسمتهما نفسها. عدد الخطوات لوغاريتمي، فهي سريعة حتى لأعداد ضخمة، وهي نموذج برهان صحة خوارزمية: ثابت يحفظ المجموعة وكمية تتناقص حتى التوقف.",
      "هوية بيزو (Bezout's Identity): توجد صحيحات x وy بحيث ax+by=gcd(a,b)، وتستخرجها خوارزمية إقليدس الموسعة (Extended Euclidean Algorithm) بتتبع المعاملات عكسيًا. إن كان القاسم 1 فالعددان أوليان نسبيًا (Coprime) وتصبح الهوية ax+by=1، وهي مفتاح المعكوس النمطي في الدرس التالي وحل المعادلات الديوفانتية (Diophantine Equations).",
      "المضاعف المشترك الأصغر (Least Common Multiple) ‏lcm(a,b)=ab/gcd(a,b) لأعداد موجبة، لأنه حاصل ضرب العوامل الأولية بأعلى أسس بينما القاسم بأدناها. تطبيقات: توحيد مقامات، جدولة أحداث دورية تتزامن، وتبسيط كسور بقسمة البسط والمقام على قاسمهما.",
    ],
    explanationEn: [
      "We say a divides b, written a|b, if some integer k has b=ak, remainder zero. The division algorithm generalizes: for any a and positive b there are unique q and r with a=bq+r and 0≤r<b. The remainder is the % operation in programming, and all later modular arithmetic rests on this unique form.",
      "The greatest common divisor gcd(a,b) is the largest number dividing both. Euclid's algorithm replaces the pair (a,b) with (b, a mod b) and repeats until remainder zero, because common divisors of a and b are exactly those of b and the remainder. Steps are logarithmic, fast even for huge numbers, and it models algorithm correctness proof: an invariant preserving the set and a quantity decreasing to termination.",
      "Bezout's identity: integers x and y exist with ax+by=gcd(a,b), extracted by the extended Euclidean algorithm tracking coefficients backwards. If the gcd is 1 the numbers are coprime and the identity becomes ax+by=1, the key to modular inverses next lesson and to Diophantine equations.",
      "Least common multiple lcm(a,b)=ab/gcd(a,b) for positive numbers, since it takes prime factors at highest exponents while gcd takes lowest. Applications: common denominators, scheduling periodic events to coincide, simplifying fractions by dividing numerator and denominator by their gcd.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قاسم مشترك أكبر لعددين صغيرين بخطوات إقليدس ظاهرة.",
            "(1) نبدأ بالزوج 48 و18. (2) الحلقة تستبدل الزوج بـ(الأصغر، باقي القسمة) ما دام الباقي غير صفري. (3) عند التوقف العدد الأول هو القاسم. الخطوات: 48=18×2+12، ثم 18=12×1+6، ثم 12=6×2+0، فالقاسم 6.",
          ],
          en: [
            "Greatest common divisor of two small numbers with Euclid steps visible.",
            "(1) Start with the pair 48 and 18. (2) The loop replaces the pair with (smaller, remainder) while remainder is nonzero. (3) At stop, the first number is the gcd. Steps: 48=18×2+12, then 18=12×1+6, then 12=6×2+0, so gcd is 6.",
          ],
        },
        code: {
          language: "python",
          snippet: "a, b = 48, 18\nwhile b:\n    a, b = b, a % b\nprint(a)",
          explanation: {
            ar: "خوارزمية إقليدس في ثلاثة أسطر.",
            en: "Euclid's algorithm in three lines.",
          },
          expectedOutput: "6",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الباقي يصغّر بسرعة",
            en: "Tip: remainders shrink fast",
          },
          body: {
            ar: "كل خطوتين ينقص العدد الأكبر إلى النصف على الأقل، فالخطوات لوغاريتمية.",
            en: "Every two steps at least halve the larger number, so steps are logarithmic.",
          },
        },
      },
      {
        title: {
          ar: "لماذا إقليدس صحيحة؟ ثابت وتناقص",
          en: "Why is Euclid correct? Invariant and decrease",
        },
        paragraphs: {
          ar: [
            "الصحة بجزأين: مجموعة القواسم المشتركة لا تتغير عند الاستبدال لأن أي قاسم لـa وb يقسم الباقي a−bq، وأي قاسم لـb والباقي يقسم a. والباقي أصغر من القاسم دائمًا فيتناقص الزوج حتى الصفر حتمًا.",
            "هذا قالب إثبات خوارزميات عام: ثابت حلقة (Invariant) يحفظ المطلوب، وكمية متناقصة (Decreasing Measure) تضمن التوقف. ستعيد استخدامه في كل تحليل خوارزميات لاحق.",
          ],
          en: [
            "Correctness has two parts: the common-divisor set never changes under replacement, since any divisor of a and b divides the remainder a−bq, and any divisor of b and remainder divides a. And remainder is always below divisor, so the pair decreases to zero inevitably.",
            "This is a general algorithm-proof template: a loop invariant preserving the goal and a decreasing measure guaranteeing termination. You will reuse it in all later algorithm analysis.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\nprint(math.gcd(1071, 462), math.lcm(21, 6))",
          explanation: {
            ar: "قاسم ومضاعف بمكتبة بايثون الدقيقة.",
            en: "GCD and LCM from Python's exact library.",
          },
          expectedOutput: "21 42",
        },
        table: {
          title: {
            ar: "قرار: أي أداة عددية؟",
            en: "Decision: which number tool?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "المثال"],
            en: ["Question", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: ["أكبر قاسم مشترك؟", "إقليدس", "gcd(48,18)=6"],
              cellsEn: ["Largest common divisor?", "Euclid", "gcd(48,18)=6"],
            },
            {
              cellsAr: ["معاملات بيزو؟", "إقليدس الموسعة", "ax+by=gcd"],
              cellsEn: ["Bezout coefficients?", "Extended Euclid", "ax+by=gcd"],
            },
            {
              cellsAr: ["أصغر مضاعف مشترك؟", "ab/gcd", "lcm(21,6)=42"],
              cellsEn: ["Smallest common multiple?", "ab/gcd", "lcm(21,6)=42"],
            },
            {
              cellsAr: ["تبسيط كسر؟", "اقسم على القاسم", "18/48=3/8"],
              cellsEn: ["Simplify a fraction?", "Divide by gcd", "18/48=3/8"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: gcd مع الصفر",
            en: "Note: gcd with zero",
          },
          body: {
            ar: "gcd(a,0)=a لأن كل قاسم لـa يقسم الصفر؛ قاعدة توقف الخوارزمية.",
            en: "gcd(a,0)=a since every divisor of a divides zero; the algorithm's stopping rule.",
          },
        },
      },
      {
        title: {
          ar: "بيزو والأولية النسبية",
          en: "Bezout and coprimality",
        },
        paragraphs: {
          ar: [
            "لـ48 و18: من خطوات إقليدس عكسيًا نجد 6=18−12 و12=48−2×18 فيكون 6=3×18−48، أي معاملات (−1،3). تحقق: −48+54=6.",
            "إن كان gcd(a,m)=1 فمن بيزو ax+my=1، فيكون ax≡1 بترديد m، أي x معكوس a النمطي. جسر الدرس التالي مبني هنا بالكامل.",
          ],
          en: [
            "For 48 and 18: reversing Euclid steps, 6=18−12 and 12=48−2×18, so 6=3×18−48, coefficients (−1,3). Check: −48+54=6.",
            "If gcd(a,m)=1, Bezout gives ax+my=1, so ax≡1 modulo m: x is a's modular inverse. Next lesson's bridge is built entirely here.",
          ],
        },
        code: {
          language: "python",
          snippet: "print(-1 * 48 + 3 * 18)\nprint(3 * 7 + -2 * 10)",
          explanation: {
            ar: "هويتا بيزو محققتان عدديًا.",
            en: "Two Bezout identities verified numerically.",
          },
          expectedOutput: "6\n1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بيزو بمعاملات صحيحة لا طبيعية",
            en: "Warning: Bezout coefficients are integers, not naturals",
          },
          body: {
            ar: "المعاملات قد تكون سالبة؛ هذا طبيعي وضروري غالبًا.",
            en: "Coefficients may be negative; that is normal and often necessary.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاسم مشترك ليس الأكبر",
          en: "Mistake: a common divisor, not the greatest",
        },
        body: {
          ar: "إقليدس حتى باقٍ صفري يعطي الأكبر حتمًا لا أي قاسم.",
          en: "Euclid to zero remainder gives the greatest, not just any divisor.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: lcm بضرب العددين دائمًا",
          en: "Mistake: lcm always as product",
        },
        body: {
          ar: "الضرب يصح فقط عند الأولية النسبية؛ عمومًا اقسم على القاسم.",
          en: "Product works only when coprime; generally divide by gcd.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: باقٍ سالب في البرمجة",
          en: "Mistake: negative remainders in programming",
        },
        body: {
          ar: "لغات تختلف في إشارة %؛ الرياضيات تفرض باقيًا غير سالب.",
          en: "Languages differ on % sign; mathematics requires nonnegative remainder.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إقليدس بخطوات",
          en: "Exercise: Euclid with steps",
        },
        prompt: {
          ar: "احسب gcd(252,105) بخطوات إقليدس مكتوبة، ثم lcm لهما.",
          en: "Compute gcd(252,105) with written Euclid steps, then their lcm.",
        },
        requirements: {
          ar: ["كل خطوة بصيغة قسمة وباقٍ.", "lcm من صيغة ab/gcd."],
          en: ["Each step as division with remainder.", "LCM from ab/gcd."],
        },
        hint: {
          ar: "252=105×2+42 ثم 105=42×2+21 ثم 42=21×2.",
          en: "252=105×2+42, then 105=42×2+21, then 42=21×2.",
        },
        solution: {
          language: "python",
          code: "import math\nprint(math.gcd(252, 105), math.lcm(252, 105))",
          explanation: {
            ar: "القاسم 21 والمضاعف 1260.",
            en: "GCD 21 and LCM 1260.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بيزو لعددين أوليين نسبيًا",
          en: "Exercise: Bezout for coprime numbers",
        },
        prompt: {
          ar: "أوجد x وy بحيث 17x+5y=1، وفسّر x معكوسًا لـ17 بترديد 5.",
          en: "Find x and y with 17x+5y=1 and interpret x as inverse of 17 modulo 5.",
        },
        requirements: {
          ar: ["معاملات صحيحة محققة.", "ربط بالمعكوس النمطي."],
          en: ["Verified integer coefficients.", "Link to modular inverse."],
        },
        hint: {
          ar: "17×3−5×10=1، و17≡2 ومعكوس 2 بترديد 5 هو 3.",
          en: "17×3−5×10=1; 17≡2 and inverse of 2 mod 5 is 3.",
        },
        solution: {
          language: "python",
          code: "print(17 * 3 + 5 * -10, (17 * 3) % 5)",
          explanation: {
            ar: "الهوية 1، وباقي 51 على 5 يساوي 1.",
            en: "Identity gives 1; 51 mod 5 equals 1.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خوارزمية القسمة: باقٍ وحيد بين صفر والقاسم.",
      "إقليدس تستبدل بالباقي حتى الصفر بخطوات لوغاريتمية.",
      "بيزو: ax+by=gcd بمعاملات صحيحة.",
      "الأولية النسبية gcd=1 مفتاح المعكوس النمطي.",
      "lcm=ab/gcd لأعداد موجبة.",
    ],
    takeawaysEn: [
      "Division algorithm: unique remainder between zero and divisor.",
      "Euclid replaces by remainder to zero in logarithmic steps.",
      "Bezout: ax+by=gcd with integer coefficients.",
      "Coprimality gcd=1 is the key to modular inverses.",
      "lcm=ab/gcd for positive numbers.",
    ],
    glossary: [
      {
        term: "Divisibility",
        termAr: "القسمة",
        definition: {
          ar: "a|b إذا كان الباقي صفرًا.",
          en: "a|b when remainder is zero.",
        },
      },
      {
        term: "Greatest common divisor",
        termAr: "القاسم المشترك الأكبر",
        definition: {
          ar: "أكبر عدد يقسم العددين معًا.",
          en: "Largest number dividing both.",
        },
      },
      {
        term: "Euclidean algorithm",
        termAr: "خوارزمية إقليدس",
        definition: {
          ar: "استبدال متكرر بالباقي حتى الصفر.",
          en: "Repeated replacement by remainder to zero.",
        },
      },
      {
        term: "Bezout's identity",
        termAr: "هوية بيزو",
        definition: {
          ar: "ax+by=gcd(a,b) بمعاملات صحيحة.",
          en: "ax+by=gcd(a,b) with integer coefficients.",
        },
      },
      {
        term: "Coprime",
        termAr: "أوليان نسبيًا",
        definition: {
          ar: "قاسمهما المشترك الأكبر يساوي 1.",
          en: "Their greatest common divisor equals 1.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import math\nprint(math.gcd(84, 30), math.lcm(84, 30))",
    quiz: [
      {
        questionAr: "gcd(84,30) بخطوات إقليدس؟",
        questionEn: "gcd(84,30) by Euclid steps?",
        optionsAr: ["6", "3", "12", "2"],
        optionsEn: ["6", "3", "12", "2"],
        answer: 0,
        explanationAr: "84=30×2+24، 30=24+6، 24=6×4.",
        explanationEn: "84=30×2+24, 30=24+6, 24=6×4.",
      },
      {
        questionAr: "lcm(12,18) يساوي؟",
        questionEn: "lcm(12,18) equals?",
        optionsAr: ["216", "36", "72", "6"],
        optionsEn: ["216", "36", "72", "6"],
        answer: 1,
        explanationAr: "12×18/gcd=216/6=36.",
        explanationEn: "12×18/gcd=216/6=36.",
      },
      {
        questionAr: "عددان أوليان نسبيًا يعني؟",
        questionEn: "Two coprime numbers means?",
        optionsAr: [
          "كلاهما أولي",
          "أحدهما يقسم الآخر",
          "قاسمهما المشترك الأكبر 1",
          "مجموعهما أولي",
        ],
        optionsEn: [
          "Both are prime",
          "One divides the other",
          "Their gcd is 1",
          "Their sum is prime",
        ],
        answer: 2,
        explanationAr: "الأولية النسبية عن القاسم المشترك لا أولية كلٍّ وحده.",
        explanationEn: "Coprimality is about the gcd, not each being prime.",
      },
      {
        questionAr: "لماذا تتوقف خوارزمية إقليدس حتمًا؟",
        questionEn: "Why does Euclid's algorithm always terminate?",
        optionsAr: [
          "لأن الأعداد صغيرة",
          "لأن القاسم يكبر",
          "بالمصادفة غالبًا",
          "البواقي أعداد طبيعية متناقصة",
        ],
        optionsEn: [
          "Because numbers are small",
          "Because the divisor grows",
          "By luck usually",
          "Remainders are decreasing naturals",
        ],
        answer: 3,
        explanationAr: "تناقص صارم في الطبيعية لا يستمر إلى ما لا نهاية.",
        explanationEn: "Strict decrease in naturals cannot continue forever.",
      },
    ],
  },
  {
    slug: "modular-arithmetic-primes",
    titleAr:
      "الحساب النمطي (Modular Arithmetic) والأعداد الأولية (Prime Numbers): تطابق (Congruence) ومعكوس (Inverse) وتجزئة (Hashing)",
    titleEn:
      "Modular arithmetic and prime numbers: congruence, inverses, and hashing",
    summaryAr:
      "التطابق (Congruence) a≡b (mod m) يعني تساوي الباقيين عند القسمة على m، والحساب النمطي (Modular Arithmetic) حساب الساعة الذي تقوم عليه التجزئة (Hashing) والتشفير (Cryptography) وفحوص التكامل. تتعلّم المعكوس النمطي (Modular Inverse) ومبرهنة فيرما الصغيرة (Fermat's Little Theorem) وأساسيات الأولية.",
    summaryEn:
      "Congruence a≡b (mod m) means equal remainders modulo m, and modular arithmetic is clock arithmetic underlying hashing, cryptography, and integrity checks. You learn modular inverses, Fermat's little theorem, and primality basics.",
    duration: "85 دقيقة",
    source: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
    prerequisitesAr: [
      "الدرس السابق: القاسم المشترك وبيزو.",
      "باقي القسمة وعملية %.",
    ],
    prerequisitesEn: [
      "Previous lesson: gcd and Bezout.",
      "Remainders and the % operation.",
    ],
    objectivesAr: [
      "قراءة التطابق وحساب البواقي للأعداد الكبيرة والسالبة.",
      "جمع وضرب وأسّ نمطي باختزال وسيط آمن.",
      "إيجاد معكوس نمطي عند الأولية النسبية وغيابه عند عدمها.",
      "استخدام مبرهنة فيرما الصغيرة لاختزال الأسس بترديد أولي.",
      "ربط النمطية بالتجزئة والتشفير وفحص أرقام التحقق.",
    ],
    objectivesEn: [
      "Read congruence and compute remainders for large and negative numbers.",
      "Add, multiply, and exponentiate modularly with safe intermediate reduction.",
      "Find a modular inverse under coprimality and its absence otherwise.",
      "Use Fermat's little theorem to reduce exponents modulo a prime.",
      "Connect modularity to hashing, cryptography, and check digits.",
    ],
    explanationAr: [
      "التطابق (Congruence) a≡b (mod m) يعني أن m يقسم a−b، أي باقياهما متساويان. الساعة نموذجه: 14≡2 (mod 12). كل عدد يكافئ باقيه بين 0 وm−1، فنختزل قبل الحساب وبعده. الأعداد السالبة تختزل بإضافة مضاعفات m: ‏−3≡4 (mod 7). علاقة التطابق علاقة تكافؤ تقسّم الصحيحة إلى m فئة باقٍ، ربطًا بدرس العلاقات.",
      "الجمع والضرب يحترمان التطابق: اختزل العوامل أولًا ثم احسب ثم اختزل، فلا تتضخم الأعداد. الأسّ النمطي (Modular Exponentiation) بالتربيع المتكرر (Repeated Squaring) يحسب aᵉ mod m بخطوات لوغاريتمية في e مع اختزال كل ضرب، وهو عملية التشفير بالمفتاح العام الأساسية. بايثون pow(a,e,m) تنفذها بدقة وكفاءة.",
      "المعكوس النمطي (Modular Inverse) لـa بترديد m عدد x بحيث ax≡1، ويوجد إذا وفقط إذا gcd(a,m)=1، ويُستخرج ببيزو من الدرس السابق. القسمة النمطية ضرب في المعكوس، وبلا أولية نسبية قد لا يوجد معكوس أو لا تتحدد القسمة. بترديد عدد أولي p كل عنصر غير صفري له معكوس، فالحساب ميدان (Field) كامل العمليات.",
      "مبرهنة فيرما الصغيرة (Fermat's Little Theorem): لعدد أولي p وa لا يقسمه p يكون aᵖ⁻¹≡1 (mod p). تختزل الأسس الكبيرة وتؤسس اختبارات أولية احتمالية: إن خالف عددٌ المبرهنة فهو مركّب حتمًا. التجزئة تردّ بيانات إلى خانات بترديد حجم جدول، وأرقام التحقق في البطاقات والباركود تطابقات تكشف أخطاء إدخال.",
    ],
    explanationEn: [
      "Congruence a≡b (mod m) means m divides a−b: equal remainders. The clock models it: 14≡2 (mod 12). Every number equals its remainder between 0 and m−1, so reduce before and after computing. Negatives reduce by adding multiples of m: −3≡4 (mod 7). Congruence is an equivalence relation partitioning integers into m remainder classes, linking back to relations.",
      "Addition and multiplication respect congruence: reduce factors first, compute, reduce again, so numbers never blow up. Modular exponentiation by repeated squaring computes aᵉ mod m in logarithmic steps in e, reducing each multiplication; it is the core public-key cryptography operation. Python pow(a,e,m) does it exactly and efficiently.",
      "The modular inverse of a modulo m is x with ax≡1, existing iff gcd(a,m)=1, extracted by Bezout from the previous lesson. Modular division is multiplication by the inverse; without coprimality an inverse may not exist or division may be ambiguous. Modulo a prime p every nonzero element has an inverse, making arithmetic a field with all operations.",
      "Fermat's little theorem: for prime p and a not divisible by p, aᵖ⁻¹≡1 (mod p). It reduces large exponents and grounds probabilistic primality tests: violating it proves compositeness. Hashing maps data to slots modulo table size, and check digits in cards and barcodes are congruences detecting input errors.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "ساعة من 12: بعد 14 ساعة من منتصف الليل أين يقف العقرب؟",
            "(1) الساعة بعد 14 ساعة. (2) باقي قسمة 14 على 12 هو 2. (3) الطباعة تعرض 2، أي 14≡2 (mod 12). جرّب 25 و-3 ولاحظ الباقي دائمًا بين 0 و11 في بايثون.",
          ],
          en: [
            "A 12-hour clock: where does the hand stand 14 hours after midnight?",
            "(1) The hour after 14 hours. (2) Remainder of 14 divided by 12 is 2. (3) Printing shows 2, that is 14≡2 (mod 12). Try 25 and -3; Python remainder always lands between 0 and 11.",
          ],
        },
        code: {
          language: "python",
          snippet: "hour = 14\nprint(hour % 12)",
          explanation: {
            ar: "تطابق الساعة: 14 يكافئ 2 بترديد 12.",
            en: "Clock congruence: 14 equals 2 modulo 12.",
          },
          expectedOutput: "2",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختزل مبكرًا ومتكررًا",
            en: "Tip: reduce early and often",
          },
          body: {
            ar: "في الحساب النمطي اختزل بعد كل عملية؛ الأعداد تبقى صغيرة والنتيجة نفسها.",
            en: "In modular arithmetic reduce after each operation; numbers stay small, result unchanged.",
          },
        },
      },
      {
        title: {
          ar: "المعكوس النمطي والقسمة",
          en: "Modular inverse and division",
        },
        paragraphs: {
          ar: [
            "معكوس 3 بترديد 7 هو 5 لأن 15≡1. قسمة 6 على 3 بترديد 7 تعني 6×5=30≡2، وهو الجواب الصحيح لأن 2×3=6. بيزو يستخرج المعكوس دون تجريب.",
            "لا معكوس لـ2 بترديد 6 لأن gcd=2: مضاعفات 2 بترديد 6 زوجية البواقي فلا تبلغ 1 أبدًا. فحص القاسم قبل طلب المعكوس يوفر بحثًا عبثيًا.",
          ],
          en: [
            "Inverse of 3 modulo 7 is 5 because 15≡1. Dividing 6 by 3 modulo 7 means 6×5=30≡2, correct since 2×3=6. Bezout extracts inverses without trial.",
            "No inverse of 2 modulo 6 since gcd=2: multiples of 2 modulo 6 have even remainders, never reaching 1. Checking gcd before requesting an inverse saves futile search.",
          ],
        },
        code: {
          language: "python",
          snippet: "print(pow(3, -1, 7))\nprint((6 * pow(3, -1, 7)) % 7)",
          explanation: {
            ar: "معكوس نمطي وقسمة بضرب المعكوس.",
            en: "Modular inverse and division by multiplying the inverse.",
          },
          expectedOutput: "5\n2",
        },
        table: {
          title: {
            ar: "قرار: هل توجد قسمة نمطية؟",
            en: "Decision: does modular division exist?",
          },
          headers: {
            ar: ["الحالة", "المعكوس", "السبب"],
            en: ["Case", "Inverse", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "gcd(a,m)=1",
                "يوجد وحيد بترديد m",
                "بيزو يعطي ax+my=1",
              ],
              cellsEn: [
                "gcd(a,m)=1",
                "Exists, unique mod m",
                "Bezout gives ax+my=1",
              ],
            },
            {
              cellsAr: ["gcd(a,m)>1", "لا يوجد", "مضاعفات a لا تبلغ 1"],
              cellsEn: [
                "gcd(a,m)>1",
                "Does not exist",
                "Multiples of a never reach 1",
              ],
            },
            {
              cellsAr: [
                "m أولي وa غير صفري",
                "يوجد دائمًا",
                "ميدان كامل العمليات",
              ],
              cellsEn: [
                "m prime, a nonzero",
                "Always exists",
                "A field with all operations",
              ],
            },
            {
              cellsAr: ["a≡0 بترديد m", "لا يوجد", "صفر في أي شيء صفر"],
              cellsEn: [
                "a≡0 mod m",
                "Does not exist",
                "Zero times anything is zero",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: pow بثلاثة وسائط",
            en: "Note: three-argument pow",
          },
          body: {
            ar: "pow(a,e,m) أسّ نمطي كفء، وpow(a,-1,m) معكوس نمطي عند وجوده.",
            en: "pow(a,e,m) is efficient modular exponentiation; pow(a,-1,m) is the modular inverse when it exists.",
          },
        },
      },
      {
        title: {
          ar: "فيرما والتجزئة وأرقام التحقق",
          en: "Fermat, hashing, and check digits",
        },
        paragraphs: {
          ar: [
            "بترديد الأولي 7: ‏3⁶=729 وباقيه 1 كما تتنبأ فيرما. اختزال أس كبير: 3¹⁰⁰ بترديد 7 يساوي 3⁴ لأن الأس يختزل بترديد 6، فيعطي 4. حساب يدوي كان مستحيلًا بلا مبرهنة.",
            "جدول تجزئة من 10 خانات يضع مفتاحًا عدديًا في خانة باقيه على 10؛ تصادم مفتاحين بباقٍ واحد متوقع ببرج الحمام ويعالج بالسلاسل أو الفحص المفتوح في هياكل البيانات.",
          ],
          en: [
            "Modulo prime 7: 3⁶=729 with remainder 1 as Fermat predicts. Reducing a large exponent: 3¹⁰⁰ mod 7 equals 3⁴ since the exponent reduces mod 6, giving 4. Hand computation was impossible without the theorem.",
            "A 10-slot hash table places a numeric key in its remainder slot mod 10; two keys colliding on one remainder is expected by pigeonhole and handled by chaining or open addressing in data structures.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "print(pow(3, 6, 7), pow(3, 100, 7))\nprint(12345 % 10, 67895 % 10)",
          explanation: {
            ar: "فيرما تختزل الأس، والتجزئة تختزل المفتاح لخانة.",
            en: "Fermat reduces exponents; hashing reduces keys to slots.",
          },
          expectedOutput: "1 4\n5 5",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قسمة نمطية ليست قسمة عادية",
            en: "Warning: modular division is not ordinary division",
          },
          body: {
            ar: "لا تقسم ثم تختزل؛ اضرب في المعكوس النمطي إن وجد فقط.",
            en: "Do not divide then reduce; multiply by the modular inverse, if it exists.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معكوس بلا أولية نسبية",
          en: "Mistake: inverse without coprimality",
        },
        body: {
          ar: "إن كان gcd أكبر من 1 فلا معكوس؛ افحص أولًا.",
          en: "If gcd exceeds 1 there is no inverse; check first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسّ عملاق قبل الاختزال",
          en: "Mistake: giant exponent before reduction",
        },
        body: {
          ar: "اختزل كل ضرب وسيط أو استخدم pow بثلاثة وسائط.",
          en: "Reduce each intermediate multiplication or use three-argument pow.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: باقي سالب غير مختزل",
          en: "Mistake: unreduced negative remainder",
        },
        body: {
          ar: "−3 بترديد 7 هو 4؛ أضف مضاعفات المقاس حتى النطاق.",
          en: "−3 modulo 7 is 4; add modulus multiples into range.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معكوس وقسمة نمطية",
          en: "Exercise: inverse and modular division",
        },
        prompt: {
          ar: "أوجد معكوس 11 بترديد 26، ثم احسب 7 مقسومة على 11 بترديد 26 وتحقق بالضرب.",
          en: "Find the inverse of 11 modulo 26, then compute 7 divided by 11 modulo 26 and verify by multiplication.",
        },
        requirements: {
          ar: ["فحص gcd أولًا.", "تحقق أن الناتج في 11 يعيد 7."],
          en: ["Check gcd first.", "Verify result times 11 returns 7."],
        },
        hint: {
          ar: "11×19=209=8×26+1 فالمعكوس 19.",
          en: "11×19=209=8×26+1, so inverse is 19.",
        },
        solution: {
          language: "python",
          code: "inv = pow(11, -1, 26)\nq = (7 * inv) % 26\nprint(inv, q, (q * 11) % 26)",
          explanation: {
            ar: "المعكوس 19 وناتج القسمة 3 والتحقق يعيد 7.",
            en: "Inverse 19, quotient 3, verification returns 7.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أسّ بفيرما",
          en: "Exercise: exponent by Fermat",
        },
        prompt: {
          ar: "احسب 2¹⁰⁰ بترديد 11 باستخدام فيرما، وتحقق بـpow.",
          en: "Compute 2¹⁰⁰ modulo 11 using Fermat and verify with pow.",
        },
        requirements: {
          ar: ["اختزال الأس بترديد 10.", "تحقق عددي مباشر."],
          en: ["Reduce exponent modulo 10.", "Direct numeric verification."],
        },
        hint: {
          ar: "2¹⁰≡1 فالأس 100 مضاعف 10 والناتج 1.",
          en: "2¹⁰≡1 and 100 is a multiple of 10, so result 1.",
        },
        solution: {
          language: "python",
          code: "print(pow(2, 100, 11))",
          explanation: {
            ar: "الناتج 1 كما تتنبأ المبرهنة.",
            en: "Result 1 as the theorem predicts.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التطابق تساوي باقيين، والساعة نموذجه.",
      "اختزل مبكرًا في الجمع والضرب والأسّ.",
      "المعكوس يوجد إذا وفقط إذا gcd=1.",
      "فيرما: aᵖ⁻¹≡1 بترديد أولي p.",
      "التجزئة وأرقام التحقق حساب نمطي تطبيقي.",
    ],
    takeawaysEn: [
      "Congruence is equal remainders; the clock models it.",
      "Reduce early in addition, multiplication, exponentiation.",
      "Inverse exists iff gcd=1.",
      "Fermat: aᵖ⁻¹≡1 modulo prime p.",
      "Hashing and check digits are applied modular arithmetic.",
    ],
    glossary: [
      {
        term: "Congruence",
        termAr: "التطابق",
        definition: {
          ar: "تساوي الباقيين بترديد m.",
          en: "Equal remainders modulo m.",
        },
      },
      {
        term: "Modular inverse",
        termAr: "المعكوس النمطي",
        definition: {
          ar: "x بحيث ax≡1 بترديد m.",
          en: "x with ax≡1 modulo m.",
        },
      },
      {
        term: "Prime number",
        termAr: "العدد الأولي",
        definition: {
          ar: "قاسماه 1 ونفسه فقط.",
          en: "Divisors only 1 and itself.",
        },
      },
      {
        term: "Fermat's little theorem",
        termAr: "مبرهنة فيرما الصغيرة",
        definition: {
          ar: "aᵖ⁻¹≡1 بترديد أولي p.",
          en: "aᵖ⁻¹≡1 modulo prime p.",
        },
      },
      {
        term: "Hashing",
        termAr: "التجزئة",
        definition: {
          ar: "ردّ بيانات إلى خانات بترديد حجم جدول.",
          en: "Mapping data to slots modulo table size.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print(pow(5, 3, 13), pow(5, -1, 13))",
    quiz: [
      {
        questionAr: "باقي −17 عند القسمة على 5 بترديد رياضي؟",
        questionEn: "Remainder of −17 modulo 5 mathematically?",
        optionsAr: ["−2", "3", "2", "−3"],
        optionsEn: ["−2", "3", "2", "−3"],
        answer: 1,
        explanationAr: "−17+20=3 داخل النطاق 0..4.",
        explanationEn: "−17+20=3 inside range 0..4.",
      },
      {
        questionAr: "معكوس 4 بترديد 9؟",
        questionEn: "Inverse of 4 modulo 9?",
        optionsAr: ["4 لأن 16≡7", "2 لأن 8≡−1", "7 لأن 28≡1", "لا يوجد"],
        optionsEn: [
          "4 since 16≡7",
          "2 since 8≡−1",
          "7 since 28≡1",
          "Does not exist",
        ],
        answer: 2,
        explanationAr: "gcd(4,9)=1 و4×7=28 باقيه 1.",
        explanationEn: "gcd(4,9)=1 and 4×7=28 remainder 1.",
      },
      {
        questionAr: "لماذا لا معكوس لـ6 بترديد 10؟",
        questionEn: "Why no inverse of 6 modulo 10?",
        optionsAr: [
          "لأن 6 زوجي فقط",
          "لأن 10 كبير",
          "يوجد وهو 6",
          "gcd(6,10)=2 أكبر من 1",
        ],
        optionsEn: [
          "Only because 6 is even",
          "Because 10 is large",
          "It exists and is 6",
          "gcd(6,10)=2 exceeds 1",
        ],
        answer: 3,
        explanationAr: "مضاعفات 6 بترديد 10 زوجية فلا تبلغ 1.",
        explanationEn: "Multiples of 6 mod 10 are even, never reaching 1.",
      },
      {
        questionAr: "5¹² بترديد 13 بفيرما؟",
        questionEn: "5¹² modulo 13 by Fermat?",
        optionsAr: ["1", "5", "12", "0"],
        optionsEn: ["1", "5", "12", "0"],
        answer: 0,
        explanationAr: "الأس p−1=12 فيعطي 1 مباشرة.",
        explanationEn: "Exponent p−1=12 gives 1 directly.",
      },
    ],
  },
];
