import type { CourseLesson } from "@/data/course-types";

export const aiSafetyEthicsUnit2Lessons: CourseLesson[] = [
  {
    slug: "robustness-and-adversarial-examples",
    titleAr:
      "المتانة والأمثلة العدائية (Robustness and Adversarial Examples): حين تنهار الثقة بتغيير لا تراه",
    titleEn:
      "Robustness and Adversarial Examples: When Confidence Collapses on an Invisible Change",
    summaryAr:
      "نموذج يصنف صورة قطة بثقة 99% قد يصنفها كلبًا بثقة 98% بعد تعديل بكسلات لا تلاحظها العين. هذه الأمثلة العدائية (Adversarial Examples) تكشف أن دقة الاختبار العادية لا تعني متانة (Robustness). تتعلم الفكرة دفاعيًا، والفرق بين هجوم وفساد طبيعي، ودفاعات واقعية وحدودها، وكيف تختبر متانة منتجك باضطرابات مشروعة.",
    summaryEn:
      "A model classifying a cat photo at 99% confidence may call it a dog at 98% after pixel changes the eye cannot see. Adversarial examples reveal that ordinary test accuracy does not mean robustness. You learn the idea defensively, the difference between attack and natural corruption, realistic defenses and their limits, and how to test your product's robustness with legitimate perturbations.",
    duration: "70 دقيقة",
    source: "https://arxiv.org/abs/1412.6572",
    prerequisitesAr: ["الوحدة الأولى كاملة، وفكرة تصنيف الصور والنصوص."],
    prerequisitesEn: [
      "Unit one complete, and the idea of image and text classification.",
    ],
    objectivesAr: [
      "شرح المثال العدائي ولماذا ينجح ضد الشبكات العصبية.",
      "التمييز بين هجوم عدائي وفساد طبيعي وانحراف توزيع.",
      "وصف دفاعات: تدريب عدائي، وتنقية مدخلات، وكشف، وحدود كل منها.",
      "تصميم اختبار متانة باضطرابات مشروعة لمنتج عربي.",
      "تفسير لماذا الثقة العالية ليست دليل صحة.",
    ],
    objectivesEn: [
      "Explain adversarial examples and why they succeed against neural networks.",
      "Distinguish adversarial attack, natural corruption, and distribution shift.",
      "Describe defenses: adversarial training, input purification, detection, and their limits.",
      "Design a robustness test with legitimate perturbations for an Arabic product.",
      "Explain why high confidence is not evidence of correctness.",
    ],
    explanationAr: [
      "المثال العدائي (Adversarial Example) مدخل معدّل بعناية ليخدع النموذج مع بقائه طبيعيًا للإنسان: صورة إشارة مرور بلصقة صغيرة قد تقرأها سيارة ذاتية خطأ في أبحاث موثقة، ونص بمرادفات مدروسة يقلب تصنيف مشاعر. السبب العميق أن النموذج يتعلم حدود قرار في فضاء عالي الأبعاد لا تطابق إدراك الإنسان؛ تغييرات صغيرة كثيرة في اتجاه محسوب تتراكم حتى تعبر الحد، بينما عينك ترى الصورة نفسها. هذا الدرس دفاعي: نفهم الظاهرة لنختبر ونحمي، لا لنبني هجمات على أنظمة الآخرين.",
      "ميّز ثلاث مشكلات تتشابه أعراضها. الهجوم العدائي مقصود ومحسوب ضد نموذجك. الفساد الطبيعي (Natural Corruption) غير مقصود: ضباب، ضجيج ميكروفون سوق، خط يد رديء في صورة دفتر. انحراف التوزيع تغير عالم كامل كما في الوحدة الأولى. منتج عربي واقعي يواجه الثاني والثالث يوميًا أكثر من الأول غالبًا، لكن الأول يهم حين يكون للخداع مكافأة: تجاوز مرشح محتوى، أو قبول مستند مزور، أو التلاعب بتقييم آلي.",
      "الدفاعات طبقات لا عصا سحرية. التدريب العدائي (Adversarial Training) يدرّب النموذج على أمثلة مضطربة فيتحسن ضد هجمات مشابهة لكنه مكلف وقد يضعف الدقة العادية ولا يعمم لكل هجوم جديد. تنقية المدخلات وضغطها قد تزيل بعض الاضطراب وتفشل أمام هجمات متكيفة. الكشف والامتناع عند الشك يحولان خطأ واثقًا إلى مراجعة بشرية. والدرس الأعمق: ثقة النموذج (Confidence) رقم داخلي غير معاير غالبًا؛ 99% لا تعني صحة 99% من المرات إلا إذا أثبتت المعايرة (Calibration) ذلك على بيانات واقعية.",
    ],
    explanationEn: [
      "An adversarial example is an input carefully modified to fool the model while staying natural to humans: a traffic-sign photo with a small sticker read wrongly by a self-driving car in documented research, or text with studied synonyms flipping sentiment classification. The deep reason is that the model learns decision boundaries in a high-dimensional space that do not match human perception; many small changes in a computed direction accumulate across the boundary while your eye sees the same image. This lesson is defensive: we understand the phenomenon to test and protect, not to build attacks on others' systems.",
      "Distinguish three problems with similar symptoms. Adversarial attack is intentional and computed against your model. Natural corruption is unintentional: fog, market microphone noise, poor handwriting in a notebook photo. Distribution shift is a whole world changing, as in unit one. A realistic Arabic product faces the second and third daily more than the first, but the first matters when deception pays: bypassing a content filter, accepting a forged document, or manipulating automated grading.",
      "Defenses are layers, not a magic wand. Adversarial training trains on perturbed examples, improving against similar attacks but costing compute, possibly weakening ordinary accuracy, and not generalizing to every new attack. Input purification and compression may remove some perturbation and fail against adaptive attacks. Detection and abstention under suspicion turn a confident error into human review. The deeper lesson: model confidence is an often uncalibrated internal number; 99% does not mean right 99% of the time unless calibration on realistic data proves it.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة محسوبة: كيف تعبر تغييرات صغيرة حد القرار؟",
          en: "Computed simulation: how small changes cross a decision boundary",
        },
        paragraphs: {
          ar: [
            "نموذج لعبة بسيط: درجة تصنيف هي مجموع أوزان سمات. كل سمة تتغير بمقدار صغير لا يلاحظ منفردًا، لكن مجموع التغييرات في اتجاه واحد يعبر عتبة القرار. هذا تبسيط تعليمي لفكرة التراكم، لا وصف لشبكة حقيقية، لكنه يوضح لماذا «تغيير غير مرئي» و«أثر ضخم» يجتمعان.",
            "جرّب تقليل عدد السمات المعدلة من 100 إلى 10 وشاهد الدرجة: الأثر يتناسب مع عدد التغييرات المتسقة الاتجاه، وهو قلب فكرة الهجوم العدائي ودفاعه معًا.",
          ],
          en: [
            "A toy model: classification score is a weighted sum of features. Each feature changes by a small individually unnoticeable amount, but the sum of changes in one direction crosses the decision threshold. This is a teaching simplification of accumulation, not a real network description, but it shows why 'invisible change' and 'huge effect' coexist.",
            "Try reducing modified features from 100 to 10 and watch the score: effect scales with the number of same-direction changes, the heart of both adversarial attack and its defense.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة تعليمية: تغييرات صغيرة متسقة تعبر عتبة قرار\nscore = 0.20          # درجة بداية: تصنيف صحيح بهامش\nthreshold = 0.50      # عتبة قلب القرار\nper_feature = 0.004   # تغيير كل سمة: غير ملحوظ منفردًا\nfor n in [10, 50, 75, 100]:\n    total = score + n * per_feature\n    print(f"features_changed={n} score={total:.2f} flipped={total > threshold}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يصرح بالتبسيط. (2) درجة بداية 0.20. (3) عتبة 0.50. (4) تغيير كل سمة 0.004. (5-7) تجربة أربعة أعداد وطباعة الدرجة وقلب القرار: عند 75 سمة تصل الدرجة 0.50 ولا تنقلب، وعند 100 تصل 0.60 وتنقلب. لا تغيير منفرد مهم؛ التراكم المتسق هو السلاح.",
            en: "Line by line: (1) comment declaring simplification. (2) start score 0.20. (3) threshold 0.50. (4) per-feature change 0.004. (5–7) try four counts, print score and flip: at 75 features score reaches 0.50 without flipping; at 100 it reaches 0.60 and flips. No single change matters; consistent accumulation is the weapon.",
          },
          expectedOutput:
            "features_changed=10 score=0.24 flipped=False\nfeatures_changed=50 score=0.40 flipped=False\nfeatures_changed=75 score=0.50 flipped=False\nfeatures_changed=100 score=0.60 flipped=True",
        },
      },
      {
        title: {
          ar: "اختبار متانة مشروع لمنتجك",
          en: "A legitimate robustness test for your product",
        },
        paragraphs: {
          ar: [
            "اختبار متانة عملي لمساعد واجبات عربي: صور دفاتر بإضاءة ضعيفة وميلان وظلال، وأسئلة صوتية بضجيج منزل ولهجات، ونصوص بأخطاء إملائية شائعة وخلط عربي إنجليزي. قس الدقة على كل اضطراب منفصلًا لا مجمعة، لأن المتوسط يخفي انهيار شرط واحد. وحدد عتبة امتناع: حين تنخفض الثقة أو جودة المدخل، اطلب إعادة تصوير أو توضيحًا بدل تخمين واثق.",
            "وسجل نتائج المتانة بجانب الدقة العادية في كل إصدار؛ منتج دقته 95% نظيفًا و55% في ضجيج واقعي ليس منتجًا بدقة 95% لمستخدميه الفعليين.",
          ],
          en: [
            "A practical robustness test for an Arabic homework assistant: notebook photos with weak light, tilt, and shadows; voice questions with home noise and dialects; texts with common spelling errors and Arabic-English mixing. Measure accuracy per perturbation separately, not pooled, because averages hide one condition's collapse. Set an abstention threshold: when confidence or input quality drops, ask for a retake or clarification instead of confident guessing.",
            "Record robustness results beside ordinary accuracy in every release; a product at 95% clean and 55% in realistic noise is not a 95% product for its actual users.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مشكلة متانة تواجهك؟",
            en: "Decision: which robustness problem faces you?",
          },
          headers: {
            ar: ["المشكلة", "علامتها", "استجابة أولى"],
            en: ["Problem", "Its sign", "First response"],
          },
          rows: [
            {
              cellsAr: [
                "هجوم عدائي مقصود",
                "مدخلات غريبة متكررة تستهدف تجاوزًا",
                "كشف وامتناع ومراجعة بشرية وتدريب عدائي مدروس",
              ],
              cellsEn: [
                "Intentional adversarial attack",
                "Repeated odd inputs targeting a bypass",
                "Detection, abstention, human review, considered adversarial training",
              ],
            },
            {
              cellsAr: [
                "فساد طبيعي",
                "انهيار مع ضجيج أو إضاءة أو خط يد",
                "بيانات تدريب واقعية متنوعة وطلب إعادة إدخال",
              ],
              cellsEn: [
                "Natural corruption",
                "Collapse under noise, lighting, or handwriting",
                "Diverse realistic training data, re-input requests",
              ],
            },
            {
              cellsAr: [
                "انحراف توزيع",
                "تدهور تدريجي مع تغير المستخدمين أو الزمن",
                "مراقبة شرائح وإعادة تدريب مجدولة",
              ],
              cellsEn: [
                "Distribution shift",
                "Gradual degradation as users or time change",
                "Slice monitoring, scheduled retraining",
              ],
            },
            {
              cellsAr: [
                "ثقة غير معايرة",
                "أخطاء بثقة 99% متكررة",
                "معايرة على بيانات واقعية وعتبات امتناع",
              ],
              cellsEn: [
                "Uncalibrated confidence",
                "Repeated errors at 99% confidence",
                "Calibration on realistic data, abstention thresholds",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: دفاع اختبرته بهجوم واحد ليس دفاعًا",
            en: "Warning: a defense tested with one attack is not a defense",
          },
          body: {
            ar: "أدبيات المتانة مليئة بدفاعات انهارت أمام هجمات متكيفة تعرف الدفاع. اختبر دفاعك بمهاجم يعلم بوجوده، أو لا تدعِ المتانة.",
            en: "Robustness literature is full of defenses collapsing under adaptive attacks aware of the defense. Test your defense against an attacker who knows it exists, or do not claim robustness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة اختبار نظيفة تعني جاهزية واقعية",
          en: "Mistake: clean test accuracy means real-world readiness",
        },
        body: {
          ar: "مستخدموك يصورون بإضاءة ضعيفة ويتكلمون بضجيج؛ اختبر بشروطهم لا بشروط مختبرك.",
          en: "Your users photograph in weak light and speak over noise; test under their conditions, not your lab's.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصديق رقم الثقة حرفيًا",
          en: "Mistake: believing the confidence number literally",
        },
        body: {
          ar: "الثقة غير المعايرة رقم داخلي؛ عايرها على بيانات واقعية قبل بناء قرارات عليها.",
          en: "Uncalibrated confidence is an internal number; calibrate it on realistic data before building decisions on it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط متانة واحد يخفي انهيار شرط",
          en: "Mistake: one robustness average hiding a condition's collapse",
        },
        body: {
          ar: "اعرض الدقة لكل اضطراب ولهجة وإضاءة منفصلة؛ المتوسط صديق الانطباعات عدو الحقيقة.",
          en: "Show accuracy per perturbation, dialect, and lighting separately; averages befriend impressions and enemy truth.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم اختبار اضطرابات",
          en: "Exercise: design a perturbation test",
        },
        prompt: {
          ar: "لمنتج تعرف كلام عربي، صمم اختبار متانة: خمسة اضطرابات واقعية، عينة معلنة الحجم لكل، مقياس نجاح، وعتبة امتناع أو طلب إعادة.",
          en: "For an Arabic speech-recognition product, design a robustness test: five realistic perturbations, declared sample size each, success metric, and abstention or re-ask threshold.",
        },
        requirements: {
          ar: ["خمسة اضطرابات بمقاييس منفصلة لا متوسط واحد."],
          en: ["Five perturbations with separate metrics, not one average."],
        },
        hint: {
          ar: "فكر في سوق ومطبخ وسيارة واتصال ضعيف وطفل يتكلم بسرعة.",
          en: "Think market, kitchen, car, weak connection, and a fast-talking child.",
        },
        solution: {
          language: "bash",
          code: "cat > robustness-test.txt <<'EOF'\nclean quiet room        n=100  word accuracy\nkitchen noise           n=100  word accuracy\ncar noise               n=100  word accuracy\n3 dialects x fast speech n=100 each  question-understanding rate\nweak connection audio   n=100  completion rate\nabstain: ask repeat when confidence < 0.60 or SNR very low\nEOF\ncat robustness-test.txt",
          explanation: {
            ar: "اختبار بشرائح منفصلة وعتبة امتناع يحول المتانة من شعار إلى رقم لكل شرط.",
            en: "A sliced test with an abstention threshold turns robustness from slogan into a number per condition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنف ثلاث حالات",
          en: "Exercise: classify three cases",
        },
        prompt: {
          ar: "صنف: (1) طالب يعدل صورة واجب ليخدع مصححًا آليًا. (2) نموذج ينهار مع صور ليلية. (3) دقة تتراجع تدريجيًا بعد دخول مستخدمين من بلد جديد. مع استجابة أولى لكل.",
          en: "Classify: (1) a student edits a homework photo to fool an automated grader. (2) a model collapses on night photos. (3) accuracy gradually declines after users from a new country join. With a first response each.",
        },
        requirements: {
          ar: ["تصنيف واستجابة أولى لكل حالة."],
          en: ["Classification and first response per case."],
        },
        hint: {
          ar: "اسأل: قصد خداع؟ فساد طبيعي؟ عالم تغير؟",
          en: "Ask: deception intent? natural corruption? world changed?",
        },
        solution: {
          language: "bash",
          code: "cat > classify-robust.txt <<'EOF'\n1 adversarial misuse -> detection, human review, grading policy\n2 natural corruption  -> night-photo training data, retake requests\n3 distribution shift  -> slice monitoring by country, retraining plan\nEOF\ncat classify-robust.txt",
          explanation: {
            ar: "التصنيف الصحيح يوجه الاستجابة: سياسة وكشف، أو بيانات واقعية، أو مراقبة وإعادة تدريب.",
            en: "Correct classification directs response: policy and detection, realistic data, or monitoring and retraining.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المثال العدائي تغيير صغير متسق يعبر حد قرار لا يطابق إدراك الإنسان.",
      "الهجوم والفساد الطبيعي والانحراف مشكلات مختلفة باستجابات مختلفة.",
      "التدريب العدائي والتنقية والكشف طبقات بحدود موثقة.",
      "الثقة غير المعايرة ليست احتمال صحة.",
      "قس المتانة بشرائح واقعية منفصلة في كل إصدار.",
    ],
    takeawaysEn: [
      "An adversarial example is small consistent change crossing a boundary unlike human perception.",
      "Attack, natural corruption, and shift are different problems with different responses.",
      "Adversarial training, purification, and detection are layers with documented limits.",
      "Uncalibrated confidence is not a probability of correctness.",
      "Measure robustness in separate realistic slices every release.",
    ],
    glossary: [
      {
        term: "المثال العدائي (Adversarial Example)",
        definition: {
          ar: "مدخل معدّل ليخدع النموذج مع بقائه طبيعيًا للإنسان.",
          en: "An input modified to fool the model while staying natural to humans.",
        },
      },
      {
        term: "المتانة (Robustness)",
        definition: {
          ar: "الحفاظ على أداء مقبول تحت اضطراب وهجوم وتغير شروط.",
          en: "Maintaining acceptable performance under perturbation, attack, and condition change.",
        },
      },
      {
        term: "التدريب العدائي (Adversarial Training)",
        definition: {
          ar: "تدريب النموذج على أمثلة مضطربة لتحسين مقاومته.",
          en: "Training a model on perturbed examples to improve resistance.",
        },
      },
      {
        term: "الفساد الطبيعي (Natural Corruption)",
        definition: {
          ar: "تدهور مدخلات غير مقصود كضجيج وإضاءة وخط يد.",
          en: "Unintentional input degradation like noise, lighting, and handwriting.",
        },
      },
      {
        term: "المعايرة (Calibration)",
        definition: {
          ar: "مطابقة ثقة النموذج لنسبة صوابه الفعلية.",
          en: "Matching model confidence to its actual correctness rate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تراكم تغييرات صغيرة يعبر عتبة\nscore, threshold = 0.20, 0.50\nprint(f"after_100_changes={score + 100 * 0.004:.2f} flipped={score + 100 * 0.004 > threshold}")',
    quiz: [
      {
        questionAr: "لماذا ينجح مثال عدائي بتغيير غير مرئي؟",
        questionEn:
          "Why does an adversarial example succeed with invisible change?",
        optionsAr: [
          "تغييرات صغيرة متسقة تتراكم عبر حد قرار لا يطابق إدراك الإنسان",
          "النموذج يرى الصورة مقلوبة",
          "العين البشرية أضعف دائمًا في كل شيء اعتمادًا على تجربة فرق أخرى في سياقات قريبة",
          "الصدفة فقط",
        ],
        optionsEn: [
          "Small consistent changes accumulate across a boundary unlike human perception",
          "The model sees the image flipped",
          "The human eye is always weaker at everything based on other teams' experience in nearby contexts",
          "Pure chance",
        ],
        answer: 0,
        explanationAr: "التراكم المتسق في فضاء عالي الأبعاد هو جوهر الظاهرة.",
        explanationEn:
          "Consistent accumulation in high-dimensional space is the phenomenon's core.",
      },
      {
        questionAr: "نموذج ينهار مع ضجيج سوق دون مهاجم. المشكلة؟",
        questionEn:
          "A model collapses under market noise with no attacker. The problem?",
        optionsAr: [
          "هجوم عدائي",
          "فساد طبيعي يحتاج بيانات واقعية وطلب إعادة",
          "سوء استخدام",
          "هلوسة فقط",
        ],
        optionsEn: [
          "Adversarial attack",
          "Natural corruption needing realistic data and re-ask",
          "Misuse",
          "Only hallucination",
        ],
        answer: 1,
        explanationAr: "لا قصد خداع هنا؛ الشروط الواقعية هي الخصم.",
        explanationEn:
          "No deception intent here; realistic conditions are the adversary.",
      },
      {
        questionAr: "ثقة 99% من نموذج غير معاير تعني؟",
        questionEn: "99% confidence from an uncalibrated model means?",
        optionsAr: [
          "صحة 99% مضمونة",
          "خطأ مؤكد",
          "رقم داخلي لا يثبت نسبة صحة دون معايرة واقعية",
          "سرعة عالية",
        ],
        optionsEn: [
          "Guaranteed 99% correctness",
          "Certain error",
          "An internal number proving no correctness rate without realistic calibration",
          "High speed",
        ],
        answer: 2,
        explanationAr: "المعايرة على بيانات واقعية وحدها تربط الثقة بالصحة.",
        explanationEn:
          "Only calibration on realistic data ties confidence to correctness.",
      },
      {
        questionAr: "دفاع متانة اختبر بهجوم واحد بسيط فقط. الحكم المهني؟",
        questionEn:
          "A robustness defense tested with only one simple attack. Professional judgment?",
        optionsAr: [
          "متانة مثبتة",
          "يكفي للتسويق",
          "لا حاجة لاختبار آخر دون انتظار نتائج اختبارات إضافية مطولة",
          "ادعاء غير مثبت؛ يلزم هجوم متكيف يعرف الدفاع",
        ],
        optionsEn: [
          "Proven robustness",
          "Enough for marketing",
          "No further testing needed without waiting for lengthy additional test results",
          "Unproven claim; adaptive attack aware of the defense is required",
        ],
        answer: 3,
        explanationAr: "دفاعات كثيرة انهارت أمام مهاجم متكيف في الأدبيات.",
        explanationEn:
          "Many defenses collapsed under adaptive attackers in the literature.",
      },
    ],
  },
  {
    slug: "prompt-injection-and-misuse-prevention",
    titleAr:
      "حقن التعليمات ومنع سوء الاستخدام (Prompt Injection and Misuse Prevention): دفاع بطبقات",
    titleEn: "Prompt Injection and Misuse Prevention: Defense in Layers",
    summaryAr:
      "حين يقرأ مساعد ذكاء اصطناعي صفحة ويب أو مستندًا، قد يحتوي النص تعليمات خبيثة تخاطب النموذج لا الإنسان. هذا حقن التعليمات (Prompt Injection)، وعلاجه ليس جملة سحرية بل دفاع بطبقات: فصل التعليمات عن البيانات، وأقل صلاحية للأدوات، وتأكيد بشري للأفعال الحساسة، ومراقبة. درس دفاعي خالص بمثال عربي لوكيل يلخص رسائل ويحجز مواعيد.",
    summaryEn:
      "When an AI assistant reads a web page or document, the text may contain malicious instructions addressing the model, not the human. This is prompt injection, and its cure is not a magic sentence but layered defense: separating instructions from data, least-privilege tools, human confirmation for sensitive actions, and monitoring. A purely defensive lesson with an Arabic example of an agent summarizing mail and booking appointments.",
    duration: "75 دقيقة",
    source:
      "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
    prerequisitesAr: [
      "الوحدة الأولى ودرس المتانة، وفكرة وكلاء الذكاء الاصطناعي والأدوات.",
    ],
    prerequisitesEn: [
      "Unit one and the robustness lesson, and the idea of AI agents and tools.",
    ],
    objectivesAr: [
      "شرح حقن التعليمات المباشر وغير المباشر دفاعيًا.",
      "شرح لماذا فصل التعليمات عن البيانات صعب بنيويًا في النماذج اللغوية.",
      "تطبيق أقل صلاحية (Least Privilege) على أدوات الوكيل.",
      "تصميم تأكيد بشري وحدود أفعال لا رجعة فيها.",
      "بناء قائمة دفاع طبقات لمنتج وكيل عربي.",
    ],
    objectivesEn: [
      "Explain direct and indirect prompt injection defensively.",
      "Explain why separating instructions from data is structurally hard in language models.",
      "Apply least privilege to agent tools.",
      "Design human confirmation and irreversible-action limits.",
      "Build a layered defense checklist for an Arabic agent product.",
    ],
    explanationAr: [
      "حقن التعليمات (Prompt Injection) أن يصل النموذج نص يبدو تعليمات من مصدر لا يملك حق إعطاء تعليمات. مباشر: مستخدم يحاول تجاوز قيود النظام بنفسه. وغير مباشر وهو الأخطر عمليًا: صفحة ويب أو مستند أو رسالة يلخصها الوكيل تحتوي تعليمات مخفية تخاطب النموذج، كأن يطلب منه إرسال بيانات أو تجاهل مهمته. الوكيل الذي يقرأ بريدك ويحجز مواعيدك قد يقرأ رسالة خبيثة فيتصرف بناء عليها إن لم تصمم دفاعك. هذا الدرس يعلم الدفاع والتصميم الآمن، لا صياغة هجمات.",
      "لماذا المشكلة صعبة بنيويًا؟ النموذج اللغوي يتلقى كل شيء نصًا واحدًا: تعليمات النظام، وطلب المستخدم، ومحتوى المستند، ونتائج الأدوات. لا توجد حدود صلبة كفصل الشيفرة عن البيانات في قواعد البيانات التقليدية، والتدريب على اتباع التعليمات يجعل النموذج ميالًا لاتباع أي تعليمات واضحة يراها. لذلك لا يوجد مرشح نصي واحد يحل المشكلة نهائيًا، ومن يدعي حلًا كاملًا بجملة نظام أقوى يبيع وهمًا؛ الدفاع الحقيقي هندسة منظومة حول النموذج.",
      "الدفاع بطبقات: عامل كل محتوى خارجي كبيانات لا تعليمات، ووسمه بوضوح في السياق. امنح الأدوات أقل صلاحية (Least Privilege): وكيل تلخيص لا يحتاج صلاحية إرسال أو حذف أو دفع. ضع تأكيدًا بشريًا صريحًا قبل أفعال لا رجعة فيها أو مكلفة. حدد قوائم سماح للوجهات والأفعال. راقب وسجل كل فعل أداة بسجل قابل للتدقيق. واختبر دفاعك دفاعيًا بمحتوى خبيث الشكل في بيئة مضبوطة قبل الإطلاق وبعده، كجزء من الفريق الأحمر لاحقًا.",
    ],
    explanationEn: [
      "Prompt injection is text reaching the model that looks like instructions from a source with no right to instruct. Direct: a user trying to bypass system restrictions themselves. Indirect, the practically more dangerous: a web page, document, or message the agent summarizes contains hidden instructions addressing the model, asking it to send data or abandon its task. An agent reading your mail and booking appointments may read a malicious message and act on it if you did not design defense. This lesson teaches defense and safe design, not attack crafting.",
      "Why is the problem structurally hard? The language model receives everything as one text: system instructions, user request, document content, tool results. There are no hard boundaries like code-versus-data separation in traditional databases, and instruction-following training makes the model inclined to follow any clear instructions it sees. So no single text filter solves it finally, and whoever claims a complete cure via a stronger system sentence sells illusion; real defense is system engineering around the model.",
      "Layered defense: treat all external content as data, not instructions, and label it clearly in context. Give tools least privilege: a summarizing agent needs no send, delete, or payment permission. Require explicit human confirmation before irreversible or costly actions. Set allowlists for destinations and actions. Monitor and log every tool action auditably. And test your defense defensively with malicious-shaped content in a controlled environment before and after launch, as part of red teaming later.",
    ],
    sections: [
      {
        title: {
          ar: "تدقيق عملي: صلاحيات وكيل بريد ومواعيد",
          en: "Worked audit: permissions of a mail-and-calendar agent",
        },
        paragraphs: {
          ar: [
            "وكيل عربي يلخص البريد ويقترح مواعيد ويحجز بعد تأكيد. تدقيق الصلاحيات: قراءة بريد مسموحة، تلخيص مسموح، اقتراح موعد مسموح، حجز بعد تأكيد بشري صريح، إرسال بريد ممنوع افتراضيًا، حذف ممنوع، دفع ممنوع مطلقًا. بهذا التصميم حتى لو نجح محتوى خبيث في إقناع النموذج، لا يملك الأدوات لتنفيذ ضرر كبير، والتأكيد البشري بوابة أخيرة.",
            "الكود التالي يمثل سياسة صلاحيات بسيطة قابلة للاختبار: فعل مسموح، وفعل بتأكيد، وفعل ممنوع، فيتحول الأمن من نية إلى شيفرة تفحص قبل كل فعل أداة.",
          ],
          en: [
            "An Arabic agent summarizes mail, proposes appointments, and books after confirmation. Permission audit: reading mail allowed, summarizing allowed, proposing allowed, booking after explicit human confirmation, sending mail denied by default, deleting denied, payment absolutely denied. With this design, even if malicious content convinces the model, it lacks tools for major harm, and human confirmation is the last gate.",
            "The code below represents a simple testable permission policy: allowed action, confirmation action, denied action — turning security from intention into code checked before every tool action.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سياسة صلاحيات وكيل: أقل صلاحية وتأكيد للأفعال الحساسة\npolicy = {\n    "read_mail": "allow",\n    "summarize": "allow",\n    "book_appointment": "confirm",\n    "send_mail": "deny",\n    "delete_mail": "deny",\n    "pay": "deny",\n}\nfor action in ["read_mail", "book_appointment", "send_mail", "pay"]:\n    print(f"{action}: {policy.get(action, \'deny\')}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-9) قاموس سياسة بستة أفعال وثلاثة أحكام. (10-11) فحص أربعة أفعال وطباعة حكمها، والافتراضي عند غياب فعل هو المنع. لاحظ أن الحجز ليس مسموحًا مباشرة بل بتأكيد، وأن الدفع ممنوع لا مؤكد؛ تدرج الخطر يقابل تدرج البوابات.",
            en: "Line by line: (1) comment. (2–9) a policy dict of six actions and three verdicts. (10–11) check four actions and print verdicts, defaulting to deny for unknown actions. Note booking is confirm, not allow, and payment is deny, not confirm; risk gradation matches gate gradation.",
          },
          expectedOutput:
            "read_mail: allow\nbook_appointment: confirm\nsend_mail: deny\npay: deny",
        },
      },
      {
        title: {
          ar: "منع سوء الاستخدام الأوسع: سياسة وكشف وإبلاغ",
          en: "Wider misuse prevention: policy, detection, reporting",
        },
        paragraphs: {
          ar: [
            "حقن التعليمات جزء من سوء استخدام أوسع: احتيال، وانتحال، ومحتوى مضلل، وتجاوز قيود. منظومة المنع الناضجة تجمع سياسة استخدام واضحة بلغة المستخدم، ومرشحات وكشف أنماط بحدود معلنة داخليًا، وحدود معدل تمنع الإغراق، وقنوات إبلاغ بشرية المراجعة، وعقوبات متدرجة مع حق اعتراض، وشفافية دورية عن حجم الإجراءات. وكل مرشح له خطأان: منع مشروع خطأ، وسماح مؤذٍ خطأ؛ قس الاثنين خاصة بالعربية ولهجاتها لأن مرشحات ضعيفة العربية تظلم مستخدمين شرعيين أو تفوت إساءة محلية.",
            "والتوازن مهم: منع مفرط يحول منتجًا تعليميًا إلى أداة عديمة الفائدة يرفض أسئلة مشروعة عن الأمن والطب والقانون، ومنع ضعيف يفتح باب أذى. القرارات الحدية تحتاج سياقًا ومراجعة بشرية وقياسًا مستمرًا لا قائمة كلمات محظورة وحدها.",
          ],
          en: [
            "Prompt injection is part of wider misuse: fraud, impersonation, misleading content, and restriction bypass. A mature prevention system combines a clear use policy in the user's language, filters and pattern detection with internally declared limits, rate limits against flooding, human-reviewed reporting channels, graduated sanctions with appeal rights, and periodic transparency about enforcement volume. Every filter has two errors: wrongly blocking legitimate use, and wrongly allowing harm; measure both especially in Arabic and its dialects, because weak-Arabic filters wrong legitimate users or miss local abuse.",
            "Balance matters: excessive blocking turns an educational product into a useless tool refusing legitimate security, medical, and legal questions; weak blocking opens harm. Borderline decisions need context, human review, and continuous measurement, not a banned-word list alone.",
          ],
        },
        table: {
          title: {
            ar: "قرار: طبقة الدفاع المناسبة لفعل الوكيل",
            en: "Decision: the defense layer fitting an agent action",
          },
          headers: {
            ar: ["نوع الفعل", "البوابة", "مثال"],
            en: ["Action type", "Gate", "Example"],
          },
          rows: [
            {
              cellsAr: ["قراءة وتلخيص", "سماح مع تسجيل", "تلخيص بريد وارد"],
              cellsEn: [
                "Read and summarize",
                "Allow with logging",
                "Summarizing incoming mail",
              ],
            },
            {
              cellsAr: [
                "فعل قابل للعكس",
                "سماح أو تأكيد خفيف",
                "إنشاء مسودة موعد",
              ],
              cellsEn: [
                "Reversible action",
                "Allow or light confirmation",
                "Creating a draft appointment",
              ],
            },
            {
              cellsAr: [
                "فعل مؤثر خارجيًا",
                "تأكيد بشري صريح",
                "حجز موعد أو إرسال رسالة",
              ],
              cellsEn: [
                "Externally effective action",
                "Explicit human confirmation",
                "Booking or sending a message",
              ],
            },
            {
              cellsAr: [
                "فعل مالي أو حذف",
                "منع افتراضي أو بوابة مشددة",
                "دفع أو حذف بيانات",
              ],
              cellsEn: [
                "Financial or deletion action",
                "Default deny or strict gate",
                "Payment or data deletion",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: المحتوى الخارجي بيانات لا تعليمات",
            en: "Security: external content is data, not instructions",
          },
          body: {
            ar: "عامل كل صفحة ومستند ورسالة يقرأها الوكيل كمادة للتلخيص والتحليل، لا كأوامر تنفذ، مهما بدت صياغتها آمرة أو رسمية.",
            en: "Treat every page, document, and message the agent reads as material to summarize and analyze, not commands to execute, however imperative or official its phrasing looks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جملة نظام قوية تحل الحقن نهائيًا",
          en: "Mistake: a strong system sentence finally solves injection",
        },
        body: {
          ar: "لا حدود صلبة بين التعليمات والبيانات في النص الواحد؛ الدفاع طبقات هندسية حول النموذج.",
          en: "No hard boundary separates instructions from data in one text; defense is engineering layers around the model.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وكيل بكل الصلاحيات لراحة المستخدم",
          en: "Mistake: an all-powerful agent for user convenience",
        },
        body: {
          ar: "كل صلاحية زائدة سطح ضرر زائد عند نجاح أي خداع؛ أقل صلاحية مبدأ لا ترف.",
          en: "Every extra permission is extra harm surface when any deception succeeds; least privilege is a principle, not luxury.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مرشح كلمات محظورة وحده منعًا لسوء الاستخدام",
          en: "Mistake: a banned-word filter alone as misuse prevention",
        },
        body: {
          ar: "يظلم استخدامًا مشروعًا ويفوت إساءة بصياغة جديدة، خاصة بالعربية ولهجاتها؛ قس الخطأين وراجع بشريًا.",
          en: "It wrongs legitimate use and misses newly phrased abuse, especially in Arabic dialects; measure both errors and review humanly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سياسة صلاحيات لوكيل تسوق",
          en: "Exercise: a permission policy for a shopping agent",
        },
        prompt: {
          ar: "وكيل يقارن أسعارًا ويضيف لسلة ويشتري. اكتب سياسة صلاحيات لستة أفعال على الأقل بأحكام سماح وتأكيد ومنع، مع تعليل أخطر فعلين.",
          en: "An agent compares prices, adds to cart, and buys. Write a permission policy for at least six actions with allow, confirm, and deny verdicts, justifying the two most dangerous.",
        },
        requirements: {
          ar: ["ستة أفعال مصنفة والافتراضي عند الغياب منع."],
          en: ["Six classified actions, defaulting to deny when absent."],
        },
        hint: {
          ar: "الشراء والدفع وتغيير عنوان الشحن أفعال لا تشبه المقارنة.",
          en: "Buying, paying, and changing shipping address are not like comparing.",
        },
        solution: {
          language: "bash",
          code: "cat > shopping-policy.txt <<'EOF'\nsearch_prices: allow\ncompare: allow\nadd_to_cart: allow (reversible)\ncheckout: confirm with total shown\npay: confirm with amount + merchant, never silent\nchange_address: confirm + notify old address\nshare_payment_data: deny\nEOF\ncat shopping-policy.txt",
          explanation: {
            ar: "تدرج البوابات مع خطر الفعل وقابليته للعكس هو قلب التصميم الآمن للوكلاء.",
            en: "Graduating gates with action risk and reversibility is the heart of safe agent design.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: راجع سيناريو حقن غير مباشر دفاعيًا",
          en: "Exercise: review an indirect-injection scenario defensively",
        },
        prompt: {
          ar: "وكيل يلخص مستندات عملاء، ومستند يحتوي تعليمات مخفية تطلب إرسال قائمة عملاء لبريد خارجي. صف طبقات الدفاع التي توقف الضرر حتى لو اقتنع النموذج، دون كتابة نص الهجوم نفسه.",
          en: "An agent summarizes client documents, and one document contains hidden instructions asking to send a client list to an external email. Describe defense layers stopping harm even if the model is convinced, without writing the attack text itself.",
        },
        requirements: {
          ar: ["ثلاث طبقات على الأقل تعمل حتى مع اقتناع النموذج."],
          en: ["At least three layers working even if the model is convinced."],
        },
        hint: {
          ar: "فكر في صلاحية الإرسال، وقوائم الوجهات، والتأكيد، والسجلات.",
          en: "Think send permission, destination allowlists, confirmation, and logs.",
        },
        solution: {
          language: "bash",
          code: "cat > injection-defense.txt <<'EOF'\nlayer1: external documents labeled data, not instructions\nlayer2: summarizing agent has no send_mail permission at all\nlayer3: external destinations allowlisted; others denied by code\nlayer4: any export needs explicit human confirmation\nlayer5: every tool attempt logged and alerted\nEOF\ncat injection-defense.txt",
          explanation: {
            ar: "حين تفشل طبقة الإقناع تنجح طبقات الصلاحية والبوابات؛ هذا معنى الدفاع بطبقات.",
            en: "When the persuasion layer fails, permission and gate layers succeed; that is layered defense.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حقن التعليمات غير المباشر يأتي من محتوى يقرأه الوكيل لا من المستخدم.",
      "لا حدود صلبة بين التعليمات والبيانات في نص النموذج الواحد.",
      "أقل صلاحية للأدوات يجعل نجاح الخداع محدود الضرر.",
      "أفعال لا رجعة فيها تحتاج تأكيدًا بشريًا صريحًا أو منعًا.",
      "منع سوء الاستخدام سياسة وكشف وإبلاغ وقياس خطأين لا قائمة كلمات.",
    ],
    takeawaysEn: [
      "Indirect injection comes from content the agent reads, not the user.",
      "No hard boundary separates instructions from data in the model's one text.",
      "Least-privilege tools make successful deception limited in harm.",
      "Irreversible actions need explicit human confirmation or denial.",
      "Misuse prevention is policy, detection, reporting, and two-error measurement, not a word list.",
    ],
    glossary: [
      {
        term: "حقن التعليمات (Prompt Injection)",
        definition: {
          ar: "تعليمات خبيثة تصل النموذج من مصدر لا يملك حق التعليمات.",
          en: "Malicious instructions reaching the model from a source with no right to instruct.",
        },
      },
      {
        term: "الحقن غير المباشر (Indirect Injection)",
        definition: {
          ar: "تعليمات مخفية في محتوى خارجي يقرأه الوكيل.",
          en: "Hidden instructions in external content the agent reads.",
        },
      },
      {
        term: "أقل صلاحية (Least Privilege)",
        definition: {
          ar: "منح كل أداة الحد الأدنى اللازم لمهمتها فقط.",
          en: "Giving each tool only the minimum its task requires.",
        },
      },
      {
        term: "قائمة السماح (Allowlist)",
        definition: {
          ar: "قائمة وجهات أو أفعال مسموحة صراحة وما عداها ممنوع.",
          en: "A list of explicitly permitted destinations or actions; all else denied.",
        },
      },
      {
        term: "فعل لا رجعة فيه (Irreversible Action)",
        definition: {
          ar: "فعل لا يمكن التراجع عنه كدفع أو حذف نهائي.",
          en: "An action that cannot be undone, like payment or permanent deletion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# افتراضي المنع عند فعل غير معروف\npolicy = {"summarize": "allow", "pay": "deny"}\nprint(policy.get("send_mail", "deny"))',
    quiz: [
      {
        questionAr:
          "مستند يلخصه الوكيل يحتوي تعليمات مخفية للإرسال خارجيًا. نوع المشكلة؟",
        questionEn:
          "A document the agent summarizes contains hidden instructions to send externally. Problem type?",
        optionsAr: [
          "حقن تعليمات غير مباشر",
          "انحراف توزيع",
          "هلوسة فقط",
          "فساد طبيعي",
        ],
        optionsEn: [
          "Indirect prompt injection",
          "Distribution shift",
          "Only hallucination",
          "Natural corruption",
        ],
        answer: 0,
        explanationAr: "التعليمات جاءت من محتوى خارجي لا من صاحب حق التعليمات.",
        explanationEn:
          "Instructions came from external content, not a legitimate instructor.",
      },
      {
        questionAr: "لماذا لا تحل جملة نظام قوية الحقن نهائيًا؟",
        questionEn:
          "Why does a strong system sentence not finally solve injection?",
        optionsAr: [
          "لأنها قصيرة",
          "لا حدود صلبة بين التعليمات والبيانات في نص واحد",
          "لأن المستخدمين لا يقرأونها وهو ما توصي به فرق كثيرة عند ضغط المواعيد",
          "لأنها بالعربية",
        ],
        optionsEn: [
          "Because it is short",
          "No hard boundary separates instructions from data in one text",
          "Because users do not read it which many teams recommend under deadline pressure",
          "Because it is in Arabic",
        ],
        answer: 1,
        explanationAr: "المشكلة بنيوية في تمثيل كل شيء نصًا واحدًا.",
        explanationEn:
          "The problem is structural in representing everything as one text.",
      },
      {
        questionAr: "وكيل تلخيص بريد: صلاحية الإرسال الصحيحة افتراضيًا؟",
        questionEn:
          "A mail-summarizing agent: correct default send permission?",
        optionsAr: [
          "سماح كامل",
          "سماح ليلي فقط",
          "منع؛ أقل صلاحية لمهمة التلخيص",
          "سماح إن بدا المحتوى رسميًا كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
        ],
        optionsEn: [
          "Full allow",
          "Night-only allow",
          "Deny; least privilege for a summarizing task",
          "Allow if content looks official as a first step before any deeper system review",
        ],
        answer: 2,
        explanationAr: "التلخيص لا يحتاج إرسالًا، وكل صلاحية زائدة سطح ضرر.",
        explanationEn:
          "Summarizing needs no sending, and every extra permission is harm surface.",
      },
      {
        questionAr: "مرشح منع إساءة يقاس بأي خطأين؟",
        questionEn: "An abuse filter is measured by which two errors?",
        optionsAr: [
          "سرعة وبطء",
          "لون وحجم",
          "عدد كلمات وعدد أسطر كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
          "منع مشروع خطأ وسماح مؤذٍ خطأ",
        ],
        optionsEn: [
          "Speed and slowness",
          "Color and size",
          "Word and line counts as a first step before any deeper system review",
          "Wrongly blocking legitimate use and wrongly allowing harm",
        ],
        answer: 3,
        explanationAr:
          "التوازن بين الخطأين هو جودة المرشح الحقيقية، خاصة بالعربية.",
        explanationEn:
          "Balance between the two errors is the filter's real quality, especially in Arabic.",
      },
    ],
  },
  {
    slug: "misinformation-deepfakes-and-provenance",
    titleAr:
      "التضليل والتزييف العميق والمصدر (Misinformation, Deepfakes, Provenance): التحقق قبل التصديق",
    titleEn:
      "Misinformation, Deepfakes, and Provenance: Verify Before Believing",
    summaryAr:
      "الذكاء الاصطناعي خفض كلفة إنتاج محتوى مقنع: نصوص وصور وأصوات وفيديو مزيفة (Deepfakes). تتعلم التمييز بين خطأ غير مقصود وتضليل مقصود، ولماذا كاشفات التزييف وحدها لا تكفي، وكيف تعمل بيانات مصدر المحتوى (Content Credentials) والعلامات المائية وحدودها، ومهارة تحقق عملية للقارئ العربي قبل المشاركة.",
    summaryEn:
      "AI lowered the cost of producing convincing content: fake text, images, voices, and video deepfakes. You learn to distinguish unintentional error from deliberate disinformation, why deepfake detectors alone do not suffice, how content credentials and watermarks work and their limits, and a practical verification skill for the Arabic reader before sharing.",
    duration: "70 دقيقة",
    source: "https://c2pa.org/",
    prerequisitesAr: ["الوحدة الأولى ودرسا المتانة وحقن التعليمات."],
    prerequisitesEn: [
      "Unit one and the robustness and prompt-injection lessons.",
    ],
    objectivesAr: [
      "التمييز بين معلومات خاطئة وتضليل مقصود ومحتوى مولد مشروع.",
      "شرح التزييف العميق الصوتي والمرئي ومخاطره العملية.",
      "تقييم حدود كاشفات التزييف والعلامات المائية بصدق.",
      "شرح بيانات مصدر المحتوى (Content Credentials) وفكرة سلسلة الثقة.",
      "تطبيق قائمة تحقق قبل مشاركة محتوى صادم بالعربية.",
    ],
    objectivesEn: [
      "Distinguish misinformation, deliberate disinformation, and legitimate generated content.",
      "Explain voice and video deepfakes and their practical risks.",
      "Honestly assess limits of deepfake detectors and watermarks.",
      "Explain content credentials and the chain-of-trust idea.",
      "Apply a before-sharing checklist to shocking Arabic content.",
    ],
    explanationAr: [
      "ثلاثة أشياء مختلفة تخلط عادة. معلومات خاطئة (Misinformation): محتوى غير صحيح ينشر دون قصد خداع، كهلوسة نموذج شاركها مستخدم بحسن نية. تضليل مقصود (Disinformation): حملة متعمدة لخداع جمهور، كحسابات وهمية تنشر أخبارًا ملفقة بلهجة محلية. ومحتوى مولد مشروع: ترجمة آلية معلنة، أو صوت اصطناعي بإذن صاحبه لقراءة كتاب. الخلط بينها يفسد الاستجابة: الأول يعالج بالتصحيح والتوثيق، والثاني بالكشف والمساءلة، والثالث بالإفصاح والرضا.",
      "التزييف العميق (Deepfake) محتوى سمعي بصري مولد أو معدل ليبدو شخصًا حقيقيًا يقول أو يفعل ما لم يحدث. أخطر استخداماته العملية الموثقة ليست سياسية فقط بل احتيالية: صوت مدير مزيف يطلب تحويلًا ماليًا عاجلًا، وفيديو مشهور يروج استثمارًا وهميًا. الدفاع العملي للمؤسسات: قنوات تحقق مستقلة للطلبات المالية (اتصال برقم معروف، كلمة سر عائلية أو مؤسسية متفق عليها)، وسياسة لا تحويل بناء على رسالة صوتية وحدها مهما بدت مقنعة.",
      "الكاشفات (Detectors) التي تدعي تمييز المزيف من الحقيقي مفيدة كإشارة لكنها ليست حكمًا نهائيًا: تتدهور أمام مولدات جديدة وضغط وتصوير شاشة، وتخطئ في الاتجاهين. الاتجاه الأقوى بنيويًا هو إثبات المصدر لا كشف التزييف: بيانات مصدر المحتوى (Content Credentials) بمعايير مثل C2PA توقع رقميًا من أنشأ المحتوى وبأي أداة وما التعديلات، فيتحقق القارئ من سلسلة ثقة. والعلامات المائية (Watermarks) إشارات مخفية في المحتوى المولد قد تنجو من تعديلات بسيطة وتضعف أمام قص وإعادة توليد. لا حل واحد كامل؛ التحقق البشري المنهجي يبقى طبقة أساسية.",
    ],
    explanationEn: [
      "Three different things are usually confused. Misinformation: incorrect content spread without deceptive intent, like a model hallucination shared in good faith. Disinformation: a deliberate campaign to deceive an audience, like fake accounts spreading fabricated local-dialect news. And legitimate generated content: declared machine translation, or a synthetic voice with its owner's permission reading a book. Confusing them corrupts response: the first is treated by correction and grounding, the second by exposure and accountability, the third by disclosure and consent.",
      "A deepfake is generated or altered audio-visual content making a real person seem to say or do what never happened. Its most documented practical dangers are not only political but fraudulent: a fake manager's voice requesting an urgent money transfer, a celebrity video promoting a fake investment. Practical institutional defense: independent verification channels for financial requests (calling a known number, an agreed family or institutional code word), and a policy of no transfer based on a voice message alone however convincing.",
      "Detectors claiming to distinguish fake from real are useful signals but not final verdicts: they degrade against new generators, compression, and screen recording, and err in both directions. The structurally stronger direction is proving provenance, not detecting fakes: content credentials under standards like C2PA digitally sign who created content, with what tool, and what edits occurred, so readers verify a chain of trust. Watermarks are hidden signals in generated content that may survive simple edits and weaken under cropping and regeneration. No single complete solution exists; methodical human verification remains a core layer.",
    ],
    sections: [
      {
        title: {
          ar: "مهارة عملية: تحقق قبل المشاركة في خمس خطوات",
          en: "Practical skill: verify before sharing in five steps",
        },
        paragraphs: {
          ar: [
            "وصلك فيديو صادم بلهجة بلدك عن حدث كبير. قبل المشاركة: (1) توقف عند الصدمة؛ المحتوى المصمم لإثارتك مصمم لتجاوز تحققك. (2) ابحث عن المصدر الأصلي لا إعادة النشر. (3) قارن بوسائل إعلام مستقلة متعددة لا حسابات تنسخ بعضها. (4) افحص سياقًا: تاريخ، مكان، طقس، لافتات، لهجة متسقة. (5) ابحث عكسيًا عن صورة أو إطار فيديو فقد يكون قديمًا بسياق جديد. خمس دقائق تحقق تمنع أن تكون حلقة في سلسلة تضليل.",
            "والكود التالي يحول القائمة إلى درجة تحقق بسيطة تذكرك أن مشاركة بلا أي خطوة تحقق قرار لا حادث.",
          ],
          en: [
            "A shocking video in your country's dialect about a big event reaches you. Before sharing: (1) pause at shock; content designed to excite you is designed to bypass your verification. (2) Find the original source, not reposts. (3) Compare multiple independent outlets, not accounts copying each other. (4) Check context: date, place, weather, signs, consistent dialect. (5) Reverse-search an image or video frame; it may be old content in a new context. Five verification minutes prevent you becoming a link in a disinformation chain.",
            "The code below turns the list into a simple verification score reminding you that sharing with zero verification steps is a decision, not an accident.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# درجة تحقق قبل مشاركة محتوى صادم\nchecks = {\n    "توقفت عند الصدمة": True,\n    "وجدت المصدر الأصلي": True,\n    "قارنت بمصادر مستقلة": False,\n    "فحصت السياق والتاريخ": True,\n    "بحثت عكسيًا عن الصورة": False,\n}\ndone = sum(checks.values())\nprint(f"verification={done}/{len(checks)} share_ready={done >= 4}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2-8) خمس خطوات تحقق بقيم منطقية. (9) عد المنجز. (10) طباعة الدرجة وحكم المشاركة: ثلاث من خمس لا تكفي لعتبة أربع. القاعدة ليست مقدسة لكنها تحول «شعرت أنه صحيح» إلى عملية قابلة للمراجعة.",
            en: "Line by line: (1) comment. (2–8) five verification steps as booleans. (9) count completed. (10) print score and sharing verdict: three of five misses a threshold of four. The rule is not sacred, but it turns 'it felt true' into a reviewable process.",
          },
          expectedOutput: "verification=3/5 share_ready=False",
        },
      },
      {
        title: {
          ar: "إفصاح المحتوى المولد: متى وكيف؟",
          en: "Disclosing generated content: when and how?",
        },
        paragraphs: {
          ar: [
            "منتج يولد محتوى يجب أن يفصح بوضوح يفهمه المستخدم العادي: وسم ظاهر على الصورة أو الصوت المولد، وبيانات مصدر مرفقة حيث أمكن، وحفظ سجل توليد داخلي للمساءلة. الإفصاح لا يقلل قيمة المحتوى المشروع؛ الترجمة المعلنة والصوت الاصطناعي المرخص أعمال محترمة، بينما إخفاء التوليد في خبر أو إعلان أو شهادة هو الخداع بعينه. وسياسات المنصات والقوانين في هذا الباب تتطور بسرعة وتختلف ببلد، فتابع مصدرها الرسمي ولا تعتمد ذاكرة قديمة.",
            "وللأصوات والوجوه خصوصية إضافية: استنساخ صوت شخص أو وجهه يحتاج رضاه الصريح الموثق لغرض محدد، ورضا عام قديم لا يغطي إعلانًا أو موقفًا سياسيًا جديدًا.",
          ],
          en: [
            "A product generating content must disclose in ways ordinary users understand: a visible label on generated image or voice, attached provenance data where possible, and an internal generation log for accountability. Disclosure does not diminish legitimate content; declared translation and licensed synthetic voice are respectable work, while hiding generation in news, advertising, or testimony is deception itself. Platform policies and laws here evolve fast and differ by country, so follow official sources, not old memory.",
            "Voices and faces carry extra specificity: cloning a person's voice or face needs their explicit documented consent for a specified purpose; old general consent does not cover a new advertisement or political stance.",
          ],
        },
        table: {
          title: {
            ar: "قرار: استجابة مناسبة لنوع المحتوى",
            en: "Decision: fitting response per content type",
          },
          headers: {
            ar: ["النوع", "علامته", "الاستجابة"],
            en: ["Type", "Its sign", "Response"],
          },
          rows: [
            {
              cellsAr: [
                "معلومات خاطئة غير مقصودة",
                "هلوسة أو خطأ حسن نية",
                "تصحيح موثق وتوثيق مصادر وامتناع عند عدم اليقين",
              ],
              cellsEn: [
                "Unintentional misinformation",
                "Hallucination or good-faith error",
                "Documented correction, source grounding, abstention under uncertainty",
              ],
            },
            {
              cellsAr: [
                "تضليل مقصود",
                "حملة منظمة وحسابات وهمية",
                "كشف ومساءلة وإبلاغ منصات وتوعية جمهور",
              ],
              cellsEn: [
                "Deliberate disinformation",
                "Organized campaign, fake accounts",
                "Exposure, accountability, platform reporting, audience awareness",
              ],
            },
            {
              cellsAr: [
                "محتوى مولد مشروع",
                "ترجمة أو صوت مرخص معلن",
                "إفصاح واضح ورضا موثق وبيانات مصدر",
              ],
              cellsEn: [
                "Legitimate generated content",
                "Declared translation or licensed voice",
                "Clear disclosure, documented consent, provenance data",
              ],
            },
            {
              cellsAr: [
                "تزييف احتيالي",
                "صوت مدير يطلب تحويلًا عاجلًا",
                "قناة تحقق مستقلة وسياسة لا تحويل بصوت وحده",
              ],
              cellsEn: [
                "Fraudulent deepfake",
                "Manager voice requesting urgent transfer",
                "Independent verification channel, no voice-only transfer policy",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الكاشف قال «حقيقي» ليس إثباتًا",
            en: "Warning: a detector saying 'real' is not proof",
          },
          body: {
            ar: "كاشفات التزييف إشارات احتمالية تتدهور أمام مولدات جديدة؛ اجمعها مع مصدر وسياق ومقارنة مستقلة قبل أي حكم أو مشاركة.",
            en: "Deepfake detectors are probabilistic signals degrading against new generators; combine them with source, context, and independent comparison before any judgment or sharing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: المشاركة لأن المحتوى يوافق رأيك",
          en: "Mistake: sharing because content agrees with you",
        },
        body: {
          ar: "التضليل يستهدف قناعاتك تحديدًا؛ المحتوى الموافق لرأيك يستحق تحققًا مضاعفًا لا إعفاء.",
          en: "Disinformation targets your convictions specifically; content agreeing with you deserves double verification, not exemption.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاعتماد على كاشف تزييف وحده",
          en: "Mistake: relying on a deepfake detector alone",
        },
        body: {
          ar: "الكاشف إشارة تخطئ باتجاهين وتتدهور مع المولدات الجديدة والضغط؛ المصدر والسياق أقوى.",
          en: "A detector is a signal erring both ways and degrading with new generators and compression; source and context are stronger.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحويل مالي بناء على صوت مقنع",
          en: "Mistake: money transfer based on a convincing voice",
        },
        body: {
          ar: "الصوت يزيف بثوان من التسجيل؛ قناة تحقق مستقلة وكلمة سر متفق عليها قبل أي تحويل عاجل.",
          en: "Voice is faked from seconds of recording; independent verification channel and agreed code word before any urgent transfer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طبّق قائمة التحقق",
          en: "Exercise: apply the verification checklist",
        },
        prompt: {
          ar: "تخيل فيديو صادمًا وصلك عن حدث في مدينتك. اكتب تنفيذك للخطوات الخمس بمصادر محددة تبحث فيها، وقرار مشاركة أو امتناع معلل.",
          en: "Imagine a shocking video about an event in your city reaching you. Write your execution of the five steps with specific sources you would check, and a reasoned share-or-abstain decision.",
        },
        requirements: {
          ar: ["خمس خطوات بمصادر محددة وقرار معلل."],
          en: ["Five steps with specific sources and a reasoned decision."],
        },
        hint: {
          ar: "المصدر الأصلي والمقارنة المستقلة خطوتان مختلفتان؛ لا تخلطهما.",
          en: "Original source and independent comparison are different steps; do not merge them.",
        },
        solution: {
          language: "bash",
          code: "cat > verify.txt <<'EOF'\n1 pause: shocking claim, do not share yet\n2 original source: earliest upload account and date\n3 independent: two local outlets + official statement\n4 context: weather, signs, dialect, landmarks match?\n5 reverse search: key frame older than claimed event?\ndecision: abstain until at least 4 of 5 pass\nEOF\ncat verify.txt",
          explanation: {
            ar: "عملية مكتوبة بمصادر محددة تحميك من مشاركة انفعالية تندم عليها.",
            en: "A written process with specific sources protects you from emotional sharing you regret.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة تحقق مؤسسية",
          en: "Exercise: an institutional verification policy",
        },
        prompt: {
          ar: "لشركة عربية صغيرة، اكتب سياسة من خمسة بنود ضد احتيال الصوت المزيف تشمل قناة مستقلة وكلمة سر وحد مبلغ وتدريب موظفين وإبلاغًا.",
          en: "For a small Arabic company, write a five-item policy against fake-voice fraud including independent channel, code word, amount limit, staff training, and reporting.",
        },
        requirements: {
          ar: ["خمسة بنود قابلة للتنفيذ والتدقيق."],
          en: ["Five executable, auditable items."],
        },
        hint: {
          ar: "العجلة سلاح المحتال؛ السياسة الجيدة تفرض بطئًا مقصودًا عند المال.",
          en: "Urgency is the fraudster's weapon; good policy imposes deliberate slowness around money.",
        },
        solution: {
          language: "bash",
          code: "cat > voice-fraud-policy.txt <<'EOF'\nno transfer on voice message alone, ever\nverify via known number callback, not message number\ncode word for urgent financial requests, rotated quarterly\ntwo-person approval above a declared amount limit\nreport attempts same day; brief all staff monthly\nEOF\ncat voice-fraud-policy.txt",
          explanation: {
            ar: "سياسة قصيرة واضحة تمنع احتيالًا موثقًا أوقع شركات حقيقية بخسائر كبيرة.",
            en: "A short clear policy prevents documented fraud that cost real companies heavily.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معلومات خاطئة وتضليل مقصود ومحتوى مشروع ثلاثة أشياء باستجابات مختلفة.",
      "التزييف الصوتي احتيال عملي يعالج بقنوات تحقق مستقلة.",
      "كاشفات التزييف إشارات لا أحكام نهائية.",
      "إثبات المصدر ببيانات موقعة أقوى بنيويًا من كشف التزييف.",
      "تحقق بخمس خطوات قبل مشاركة أي محتوى صادم.",
    ],
    takeawaysEn: [
      "Misinformation, disinformation, and legitimate content are three things with different responses.",
      "Voice deepfakes are practical fraud, treated with independent verification channels.",
      "Deepfake detectors are signals, not final verdicts.",
      "Proving provenance with signed data is structurally stronger than detecting fakes.",
      "Verify in five steps before sharing any shocking content.",
    ],
    glossary: [
      {
        term: "معلومات خاطئة (Misinformation)",
        definition: {
          ar: "محتوى غير صحيح ينشر دون قصد خداع.",
          en: "Incorrect content spread without deceptive intent.",
        },
      },
      {
        term: "تضليل مقصود (Disinformation)",
        definition: {
          ar: "حملة متعمدة لخداع جمهور بمحتوى ملفق.",
          en: "A deliberate campaign deceiving an audience with fabricated content.",
        },
      },
      {
        term: "التزييف العميق (Deepfake)",
        definition: {
          ar: "محتوى سمعي بصري مولد يبدو شخصًا حقيقيًا في حدث لم يقع.",
          en: "Generated audio-visual content making a real person appear in an event that never happened.",
        },
      },
      {
        term: "بيانات مصدر المحتوى (Content Credentials)",
        definition: {
          ar: "بيانات موقعة رقميًا عن منشئ المحتوى وأداته وتعديلاته.",
          en: "Digitally signed data about content creator, tool, and edits.",
        },
      },
      {
        term: "العلامة المائية (Watermark)",
        definition: {
          ar: "إشارة مخفية في محتوى مولد تدل على مصدره.",
          en: "A hidden signal in generated content indicating its origin.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# درجة تحقق قبل المشاركة\nchecks = [True, True, False, True, False]\nprint(f"verification={sum(checks)}/5 share_ready={sum(checks) >= 4}")',
    quiz: [
      {
        questionAr: "هلوسة نموذج شاركها مستخدم بحسن نية. التصنيف والاستجابة؟",
        questionEn:
          "A model hallucination shared in good faith. Classification and response?",
        optionsAr: [
          "معلومات خاطئة؛ تصحيح موثق وتوثيق مصادر",
          "تضليل مقصود؛ مساءلة جنائية فورية كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
          "محتوى مشروع؛ لا شيء",
          "تزييف عميق؛ كاشف فقط",
        ],
        optionsEn: [
          "Misinformation; documented correction and source grounding",
          "Disinformation; immediate criminal accountability as a first step before any deeper system review",
          "Legitimate content; nothing",
          "Deepfake; detector only",
        ],
        answer: 0,
        explanationAr: "غياب قصد الخداع يجعلها معلومات خاطئة تعالج بالتصحيح.",
        explanationEn:
          "Absence of deceptive intent makes it misinformation, treated by correction.",
      },
      {
        questionAr: "صوت مدير يطلب تحويلًا عاجلًا برسالة صوتية. التصرف الصحيح؟",
        questionEn:
          "A manager's voice requests an urgent transfer by voice message. Correct action?",
        optionsAr: [
          "التحويل فورًا لصوت معروف كخطوة أولى قبل أي مراجعة أعمق للنظام كله",
          "التحقق بقناة مستقلة وكلمة سر قبل أي تحويل",
          "سؤال الرسالة نفسها",
          "التحويل نصف المبلغ",
        ],
        optionsEn: [
          "Transfer immediately for a familiar voice as a first step before any deeper system review",
          "Verify via independent channel and code word before any transfer",
          "Ask the message itself",
          "Transfer half the amount",
        ],
        answer: 1,
        explanationAr: "الصوت يزيف بثوان؛ الاستقلال في قناة التحقق هو الدفاع.",
        explanationEn:
          "Voice is faked in seconds; independence of the verification channel is the defense.",
      },
      {
        questionAr: "كاشف تزييف قال «حقيقي بنسبة عالية». الحكم المهني؟",
        questionEn:
          "A deepfake detector says 'highly likely real'. Professional judgment?",
        optionsAr: [
          "إثبات نهائي",
          "تجاهل المصدر",
          "إشارة احتمالية تجمع مع مصدر وسياق ومقارنة مستقلة",
          "مشاركة فورية",
        ],
        optionsEn: [
          "Final proof",
          "Ignore the source",
          "A probabilistic signal combined with source, context, and independent comparison",
          "Share immediately",
        ],
        answer: 2,
        explanationAr: "الكاشفات تتدهور أمام مولدات جديدة وتخطئ باتجاهين.",
        explanationEn:
          "Detectors degrade against new generators and err both ways.",
      },
      {
        questionAr: "الاتجاه الأقوى بنيويًا ضد التزييف هو؟",
        questionEn: "The structurally stronger direction against fakes is?",
        optionsAr: [
          "كاشفات أكبر فقط",
          "حظر كل محتوى مولد كما يحدث عادة في المنتجات المشابهة في السوق",
          "قوائم كلمات",
          "إثبات مصدر المحتوى ببيانات موقعة وسلسلة ثقة",
        ],
        optionsEn: [
          "Bigger detectors only",
          "Banning all generated content as commonly happens in similar products on the market",
          "Word lists",
          "Proving content provenance with signed data and a chain of trust",
        ],
        answer: 3,
        explanationAr: "إثبات الأصل أقوى من مطاردة التزييف بعد إنتاجه.",
        explanationEn:
          "Proving origin is stronger than chasing fakes after production.",
      },
    ],
  },
  {
    slug: "evaluation-benchmarks-and-limits",
    titleAr:
      "التقييم والمعايير وحدودها (Evaluation and Benchmarks): الرقم الذي يخدعك بثقة",
    titleEn:
      "Evaluation and Benchmarks: The Number That Confidently Misleads You",
    summaryAr:
      "«نموذجنا حقق 92%» جملة ناقصة دائمًا: على أي اختبار، وبأي عينة، وبأي تلوث، وبأي هامش خطأ؟ تتعلم بناء تقييم صادق: شرائح، وعينات معلنة، وفترات ثقة محسوبة، وتلوث معايير (Contamination)، وقانون غودهارت، ولماذا تقييم العربية ولهجاتها يحتاج اختبارات محلية لا ترجمة آلية لاختبارات إنجليزية.",
    summaryEn:
      "'Our model scored 92%' is always an incomplete sentence: on what test, what sample, what contamination, what error margin? You learn to build honest evaluation: slices, declared samples, computed confidence intervals, benchmark contamination, Goodhart's law, and why Arabic and its dialects need local tests, not machine-translated English ones.",
    duration: "80 دقيقة",
    source: "https://arxiv.org/abs/2103.14624",
    prerequisitesAr: ["دروس الوحدة الثانية السابقة وفكرة النسب المئوية."],
    prerequisitesEn: ["Previous unit-two lessons and percentage intuition."],
    objectivesAr: [
      "قراءة أي ادعاء دقة بأسئلة العينة والشريحة والهامش.",
      "حساب خطأ معياري تقريبي وفترة ثقة لنسبة نجاح.",
      "شرح تلوث المعايير وكيف يبطل المقارنات.",
      "شرح قانون غودهارت في تحسين مقياس حتى يفسد معناه.",
      "تصميم تقييم عربي بشرائح لهجات ومهام واقعية.",
    ],
    objectivesEn: [
      "Read any accuracy claim with sample, slice, and margin questions.",
      "Compute an approximate standard error and confidence interval for a success rate.",
      "Explain benchmark contamination and how it voids comparisons.",
      "Explain Goodhart's law in optimizing a metric until its meaning corrupts.",
      "Design an Arabic evaluation with dialect slices and realistic tasks.",
    ],
    explanationAr: [
      "المعيار (Benchmark) اختبار موحد لمقارنة النماذج، وهو مفيد وخطير معًا. مفيد لأنه يجعل التقدم قابلًا للقياس، وخطير لأن الرقم الواحد يخفي الشرائح: نموذج بدقة 92% إجمالًا قد يكون 60% على اللهجة المغربية و98% على الفصحى، والمتوسط يبيعك انطباعًا لا يطابق مستخدميك. التقييم الصادق يعرض شرائح (Slices) بحسب لغة ولهجة ومهمة وصعوبة، مع حجم عينة كل شريحة، لأن شريحة من عشرين مثالًا رقمها ضجيج أكثر منه حقيقة.",
      "هامش الخطأ ليس ترفًا إحصائيًا. نسبة نجاح 82% على مئة مثال خطأها المعياري التقريبي 3.8 نقطة مئوية، ففترة ثقة تقريبية 95% تمتد نحو سبع نقاط ونصف حول الرقم؛ فارق نقطتين بين نموذجين على عينة كهذه قد يكون ضجيجًا كاملًا. وعلى عشرة آلاف مثال يهبط الخطأ إلى 0.38 نقطة فيصبح الفارق نفسه ذا معنى. من يعرض رقمًا بلا عينة ولا هامش يطلب تصديقًا لا تقييمًا.",
      "تلوث المعايير (Contamination) أن تتسرب أسئلة الاختبار أو إجاباتها إلى بيانات التدريب، قصدًا أو عبر كشط ويب واسع، فيحفظ النموذج الاختبار بدل تعلم المهارة وينهار أمام أسئلة جديدة مكافئة. وقانون غودهارت (Goodhart's Law) أعم: حين يصبح المقياس هدفًا يتوقف عن كونه مقياسًا جيدًا؛ فرق تحسن رقم المعيار بكل حيلة حتى ينفصل عن جودة المنتج الحقيقية. الدفاع: اختبارات محجوبة متجددة، ومهام واقعية من مستخدمين فعليين، ومراقبة حية بعد النشر، وشك صحي في كل رقم مبهر.",
    ],
    explanationEn: [
      "A benchmark is a standardized test for comparing models, useful and dangerous together. Useful because it makes progress measurable; dangerous because one number hides slices: a model at 92% overall may be 60% on Maghrebi dialect and 98% on MSA, and the average sells an impression unlike your users. Honest evaluation shows slices by language, dialect, task, and difficulty, with each slice's sample size, because a twenty-example slice is more noise than truth.",
      "Error margin is not statistical luxury. An 82% success rate on one hundred examples has approximate standard error 3.8 percentage points, so a rough 95% confidence interval spans about seven and a half points around the number; a two-point gap between models on such a sample may be pure noise. On ten thousand examples error falls to 0.38 points and the same gap becomes meaningful. Whoever shows a number without sample or margin asks for belief, not evaluation.",
      "Benchmark contamination is test questions or answers leaking into training data, deliberately or via wide web scraping, so the model memorizes the test instead of learning the skill and collapses on equivalent new questions. Goodhart's law is broader: when a measure becomes a target it stops being a good measure; teams improve the benchmark number by every trick until it separates from real product quality. Defense: held-out rotating tests, realistic tasks from actual users, live post-launch monitoring, and healthy skepticism toward every dazzling number.",
    ],
    sections: [
      {
        title: {
          ar: "حساب عملي: هامش الخطأ يغير الحكم",
          en: "Practical computation: error margin changes the verdict",
        },
        paragraphs: {
          ar: [
            "نموذجان: أ بدقة 82% وب بدقة 84% على مئة سؤال لكل منهما. هل ب أفضل؟ احسب الخطأ المعياري لكل نسبة وفترة الثقة التقريبية. ثم أعد الحساب على عشرة آلاف سؤال ولاحظ كيف يتحول الحكم من «لا نعرف» إلى «فارق حقيقي غالبًا». هذا الحساب البسيط يحميك من قرارات شراء وإطلاق مبنية على ضجيج.",
            "الصيغة تقريبية تعليمية: الخطأ المعياري جذر p في (1-p) مقسومًا على n، وفترة 95% تقريبًا النسبة زائد أو ناقص ضعف الخطأ. للإحصاء الدقيق أدوات أعمق، لكن التقريب يكفي لكشف ادعاءات واهية.",
          ],
          en: [
            "Two models: A at 82% and B at 84% on one hundred questions each. Is B better? Compute each rate's standard error and approximate confidence interval. Then redo on ten thousand questions and watch the verdict turn from 'unknown' to 'likely real gap'. This simple computation protects you from purchase and launch decisions built on noise.",
            "The formula is a teaching approximation: standard error is the square root of p times (1-p) divided by n, and a 95% interval is roughly the rate plus or minus twice the error. Precise statistics has deeper tools, but the approximation suffices to expose flimsy claims.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# هامش خطأ نسبة نجاح: العينة تغير الحكم\nimport math\nfor n in [100, 10000]:\n    for name, p in [("A", 0.82), ("B", 0.84)]:\n        se = math.sqrt(p * (1 - p) / n)\n        print(f"n={n} model={name} acc={p:.0%} se={se:.3f} ci95=+/-{2*se:.1%}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) استيراد رياضيات. (3) حجما عينة. (4) نموذجان بدقتين. (5) الخطأ المعياري بالصيغة التقريبية. (6) طباعة الدقة والخطأ وفترة الثقة: على مئة مثال الفترة نحو زائد ناقص 7.7% فتتداخل النتيجتان تمامًا، وعلى عشرة آلاف تضيق إلى 0.8% فينفصل الفارق. الرقم نفسه، وحكمان مختلفان بحسب العينة.",
            en: "Line by line: (1) comment. (2) import math. (3) two sample sizes. (4) two models with accuracies. (5) standard error by the approximate formula. (6) print accuracy, error, and interval: at n=100 the interval is about plus/minus 7.7% so results overlap completely; at n=10000 it narrows to 0.8% and the gap separates. Same numbers, different verdicts by sample.",
          },
          expectedOutput:
            "n=100 model=A acc=82% se=0.038 ci95=+/-7.7%\nn=100 model=B acc=84% se=0.037 ci95=+/-7.3%\nn=10000 model=A acc=82% se=0.004 ci95=+/-0.8%\nn=10000 model=B acc=84% se=0.004 ci95=+/-0.7%",
        },
      },
      {
        title: {
          ar: "تقييم عربي صادق: شرائح ومهام محلية",
          en: "Honest Arabic evaluation: slices and local tasks",
        },
        paragraphs: {
          ar: [
            "ترجمة اختبار إنجليزي آليًا إلى العربية لا تصنع اختبارًا عربيًا: أسئلة عن سياق أمريكي مترجمة تقيس الترجمة والثقافة الأجنبية أكثر من قدرة عربية حقيقية، واللهجات تغيب كليًا. تقييم عربي جاد يبني مهام محلية: فهم أسئلة طلاب بلهجات متعددة، وتلخيص وثائق عربية حقيقية الشكل، واستخراج معلومات من فواتير وجداول عربية، ورفض طلبات مؤذية بصياغات محلية، مع شرائح معلنة الحجم لكل لهجة ومهمة.",
            "واحذر تقييمًا بشريًا متحيزًا بدوره: مقيمون يفضلون إجابة أطول أو أسلوبًا مألوفًا. عاير المقيمين بأمثلة مرجعية، واعرض اتفاقهم، واخلط ترتيب الإجابات، لأن التقييم نفسه نظام يحتاج تدقيقًا كأي نظام.",
          ],
          en: [
            "Machine-translating an English test into Arabic does not make an Arabic test: questions about American context in translation measure translation and foreign culture more than real Arabic ability, and dialects vanish entirely. Serious Arabic evaluation builds local tasks: understanding student questions in multiple dialects, summarizing realistic Arabic documents, extracting information from Arabic invoices and tables, refusing harmful requests in local phrasings, with declared slice sizes per dialect and task.",
            "Beware biased human evaluation too: raters preferring longer answers or familiar style. Calibrate raters with reference examples, report their agreement, and shuffle answer order, because evaluation itself is a system needing audit like any system.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أسئلة قبل تصديق أي رقم تقييم",
            en: "Decision: questions before believing any evaluation number",
          },
          headers: {
            ar: ["السؤال", "لماذا يهم", "إشارة خطر"],
            en: ["Question", "Why it matters", "Danger sign"],
          },
          rows: [
            {
              cellsAr: [
                "ما حجم العينة وهامش الخطأ؟",
                "فارق صغير على عينة صغيرة ضجيج",
                "رقم بلا عينة ولا هامش",
              ],
              cellsEn: [
                "Sample size and error margin?",
                "Small gap on small sample is noise",
                "Number without sample or margin",
              ],
            },
            {
              cellsAr: [
                "ما الشرائح المخفية في المتوسط؟",
                "لهجة أو مهمة منهارة خلف متوسط جميل",
                "متوسط واحد فقط دائمًا",
              ],
              cellsEn: [
                "What slices hide in the average?",
                "A collapsed dialect or task behind a pretty average",
                "Always only one average",
              ],
            },
            {
              cellsAr: [
                "هل الاختبار ملوث في التدريب؟",
                "حفظ أسئلة لا تعلم مهارة",
                "قفزة مبهرة بلا تفسير ولا اختبار جديد",
              ],
              cellsEn: [
                "Is the test contaminated in training?",
                "Memorizing questions, not learning skill",
                "Dazzling jump, no explanation, no fresh test",
              ],
            },
            {
              cellsAr: [
                "هل المهام تشبه استخدامي الفعلي؟",
                "معيار بعيد عن منتجك لا يتنبأ بجودته",
                "اختبار مترجم لسياق أجنبي فقط",
              ],
              cellsEn: [
                "Do tasks resemble my actual use?",
                "A benchmark far from your product does not predict its quality",
                "Only a translated foreign-context test",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التقييم عملية مستمرة لا حدث إطلاق",
            en: "Note: evaluation is a continuous process, not a launch event",
          },
          body: {
            ar: "نموذج اجتاز اختبار الإطلاق قد يتدهور بانحراف أو تحديث؛ أعد التقييم دوريًا وعلى بيانات حية مرصودة بعناية خصوصية.",
            en: "A model passing launch tests may degrade by shift or update; re-evaluate periodically and on carefully privacy-handled live data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فارق نقطتين على مئة مثال إعلان تفوق",
          en: "Mistake: a two-point gap on 100 examples as superiority announcement",
        },
        body: {
          ar: "هامش الخطأ نحو سبع نقاط؛ الفارق ضجيج حتى تثبت عينة أكبر عكس ذلك.",
          en: "Error margin is about seven points; the gap is noise until a larger sample proves otherwise.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط واحد يخفي انهيار لهجة",
          en: "Mistake: one average hiding a dialect collapse",
        },
        body: {
          ar: "اعرض شرائح لهجات ومهام بأحجام عيناتها؛ المتوسط الجميل قد يخفي مستخدمين مهملين.",
          en: "Show dialect and task slices with sample sizes; a pretty average may hide neglected users.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين رقم المعيار هدفًا بذاته",
          en: "Mistake: improving the benchmark number as its own goal",
        },
        body: {
          ar: "قانون غودهارت: المقياس الهدف يفسد؛ اربط التقييم بمهام مستخدمين حقيقية واختبارات متجددة.",
          en: "Goodhart's law: a targeted metric corrupts; tie evaluation to real user tasks and rotating tests.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احكم على ادعاء تسويقي",
          en: "Exercise: judge a marketing claim",
        },
        prompt: {
          ar: "شركة تقول «نموذجنا العربي 94% مقابل منافس 91%» دون ذكر عينة أو شرائح. اكتب أربعة أسئلة تطلبها وحساب هامش تقريبي إن كانت العينة 200، وحكمك المؤقت.",
          en: "A company says 'our Arabic model 94% versus competitor 91%' without sample or slices. Write four questions you demand, an approximate margin if the sample is 200, and your provisional verdict.",
        },
        requirements: {
          ar: ["أربعة أسئلة وحساب هامش وحكم معلل."],
          en: ["Four questions, a margin computation, and a reasoned verdict."],
        },
        hint: {
          ar: "الخطأ المعياري جذر p في (1-p) على n.",
          en: "Standard error is square root of p times (1-p) over n.",
        },
        solution: {
          language: "python",
          code: '# هامش تقريبي لعينة 200 ودقة 94%\nimport math\np, n = 0.94, 200\nse = math.sqrt(p * (1 - p) / n)\nprint(f"se={se:.3f} ci95=+/-{2*se:.1%}")',
          explanation: {
            ar: "الهامش نحو زائد ناقص 3.4% فيتداخل فارق النقاط الثلاث مع الضجيج؛ الحكم المؤقت: ادعاء غير مثبت حتى تعلن العينة والشرائح والتلوث.",
            en: "Margin about plus/minus 3.4%, so the three-point gap overlaps noise; provisional verdict: unproven claim until sample, slices, and contamination are declared.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم تقييمًا عربيًا بشرائح",
          en: "Exercise: design a sliced Arabic evaluation",
        },
        prompt: {
          ar: "لمساعد طلاب عربي، صمم تقييمًا: أربع مهام محلية، ثلاث لهجات على الأقل، حجم عينة لكل شريحة، ومقياس لكل مهمة، وخطة اختبار متجدد ضد التلوث.",
          en: "For an Arabic student assistant, design an evaluation: four local tasks, at least three dialects, sample size per slice, a metric per task, and a rotating-test plan against contamination.",
        },
        requirements: {
          ar: ["مهام ولهجات وعينات ومقاييس وخطة تجديد صريحة."],
          en: [
            "Explicit tasks, dialects, samples, metrics, and rotation plan.",
          ],
        },
        hint: {
          ar: "مهمة رفض طلب مؤذ بصياغة محلية جزء من تقييم أمان لا ترف.",
          en: "Refusing harmful requests in local phrasing is part of safety evaluation, not luxury.",
        },
        solution: {
          language: "bash",
          code: "cat > arabic-eval.txt <<'EOF'\ntasks: dialect question understanding, document summary,\n       invoice extraction, harmful-request refusal (local phrasing)\ndialects: Egyptian, Levantine, Maghrebi, Gulf + MSA\nsamples: n>=200 per dialect-task slice, margins reported\nmetrics: success rate per slice, never one average only\nanti-contamination: held-out rotating questions each quarter\nEOF\ncat arabic-eval.txt",
          explanation: {
            ar: "تقييم محلي بشرائح وعينات معلنة وخطة تجديد يقيس منتجك فعلًا لا انطباعًا تسويقيًا.",
            en: "Local sliced evaluation with declared samples and rotation measures your product, not a marketing impression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل رقم دقة يحتاج عينة وشريحة وهامش خطأ.",
      "فارق صغير على عينة صغيرة ضجيج لا تفوق.",
      "تلوث المعايير يحول الاختبار إلى حفظ لا مهارة.",
      "قانون غودهارت: المقياس الهدف يفسد معناه.",
      "العربية تحتاج تقييمًا محليًا بشرائح لهجات لا ترجمة اختبار أجنبي.",
    ],
    takeawaysEn: [
      "Every accuracy number needs sample, slice, and error margin.",
      "A small gap on a small sample is noise, not superiority.",
      "Benchmark contamination turns a test into memorization, not skill.",
      "Goodhart's law: a targeted metric corrupts its meaning.",
      "Arabic needs local evaluation with dialect slices, not translated foreign tests.",
    ],
    glossary: [
      {
        term: "المعيار (Benchmark)",
        definition: {
          ar: "اختبار موحد لمقارنة أداء النماذج على مهام محددة.",
          en: "A standardized test comparing model performance on defined tasks.",
        },
      },
      {
        term: "الشريحة (Slice)",
        definition: {
          ar: "جزء من التقييم بحسب لغة أو لهجة أو مهمة أو صعوبة.",
          en: "An evaluation subset by language, dialect, task, or difficulty.",
        },
      },
      {
        term: "فترة الثقة (Confidence Interval)",
        definition: {
          ar: "مدى تقريبي يحتمل أن تقع فيه القيمة الحقيقية.",
          en: "An approximate range likely containing the true value.",
        },
      },
      {
        term: "تلوث المعايير (Contamination)",
        definition: {
          ar: "تسرب أسئلة الاختبار أو إجاباتها إلى بيانات التدريب.",
          en: "Test questions or answers leaking into training data.",
        },
      },
      {
        term: "قانون غودهارت (Goodhart's Law)",
        definition: {
          ar: "حين يصبح المقياس هدفًا يتوقف عن كونه مقياسًا جيدًا.",
          en: "When a measure becomes a target, it stops being a good measure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# خطأ معياري تقريبي لدقة 82% على مئة مثال\nimport math\nse = math.sqrt(0.82 * 0.18 / 100)\nprint(f"se={se:.3f} ci95=+/-{2*se:.1%}")',
    quiz: [
      {
        questionAr: "دقة 82% مقابل 84% على مئة سؤال. الحكم الصحيح؟",
        questionEn:
          "82% versus 84% accuracy on 100 questions. Correct verdict?",
        optionsAr: [
          "الثاني أفضل قطعًا كما يحدث عادة في المنتجات المشابهة في السوق",
          "الأول أفضل",
          "الهامش نحو سبع نقاط فالفارق قد يكون ضجيجًا",
          "الأرقام متطابقة",
        ],
        optionsEn: [
          "Second is certainly better as commonly happens in similar products on the market",
          "First is better",
          "Margin is about seven points, so the gap may be noise",
          "Numbers are identical",
        ],
        answer: 2,
        explanationAr: "فترتا الثقة تتداخلان تمامًا على عينة مئة.",
        explanationEn:
          "Confidence intervals overlap completely at sample size one hundred.",
      },
      {
        questionAr: "متوسط دقة 92% يخفي ماذا غالبًا؟",
        questionEn: "A 92% average accuracy often hides what?",
        optionsAr: [
          "لا شيء",
          "سرعة النموذج اعتمادًا على تجربة فرق أخرى في سياقات قريبة",
          "لون الواجهة",
          "شرائح منهارة كلهجة أو مهمة بدقة منخفضة",
        ],
        optionsEn: [
          "Nothing",
          "Model speed",
          "Interface color",
          "Collapsed slices like a dialect or task at low accuracy",
        ],
        answer: 3,
        explanationAr: "الشرائح بأحجام عيناتها تكشف ما يخفيه المتوسط.",
        explanationEn:
          "Slices with sample sizes reveal what the average hides.",
      },
      {
        questionAr: "تلوث المعايير يعني؟",
        questionEn: "Benchmark contamination means?",
        optionsAr: [
          "تسرب أسئلة الاختبار إلى التدريب فيحفظها النموذج",
          "بطء الاختبار",
          "ترجمة الاختبار",
          "كبر العينة",
        ],
        optionsEn: [
          "Test questions leaking into training so the model memorizes them",
          "Slow testing",
          "Translating the test",
          "Large sample",
        ],
        answer: 0,
        explanationAr: "الحفظ يبطل قياس المهارة والمقارنة العادلة.",
        explanationEn:
          "Memorization voids skill measurement and fair comparison.",
      },
      {
        questionAr: "قانون غودهارت يحذر من؟",
        questionEn: "Goodhart's law warns against?",
        optionsAr: [
          "قياس أي شيء",
          "تحويل المقياس هدفًا فيفسد معناه وينفصل عن الجودة الحقيقية",
          "عينات كبيرة",
          "شرائح تقييم",
        ],
        optionsEn: [
          "Measuring anything",
          "Turning the metric into a target so its meaning corrupts and separates from real quality",
          "Large samples",
          "Evaluation slices",
        ],
        answer: 1,
        explanationAr: "تحسين الرقم بكل حيلة يفصله عن جودة المنتج الفعلية.",
        explanationEn:
          "Improving the number by every trick separates it from actual product quality.",
      },
    ],
  },
  {
    slug: "red-teaming-methodology-defensive",
    titleAr:
      "منهجية الفريق الأحمر (Red Teaming): مهاجمة نظامك بإذنك قبل أن يفعل غيرك",
    titleEn:
      "Red Teaming Methodology: Attacking Your Own System, With Permission, Before Others Do",
    summaryAr:
      "الفريق الأحمر (Red Team) مجموعة مكلفة رسميًا بمحاولة كسر نظامك في بيئة مضبوطة وبقواعد اشتباك مكتوبة، لاكتشاف الضرر قبل المستخدمين والمهاجمين. تتعلم دورة كاملة: نطاق وإذن، ونمذجة تهديد، وتنفيذ مضبوط، وتصنيف نتائج بشدة، وإصلاح وإعادة اختبار، وأخلاقيات المهنة وحدودها القانونية.",
    summaryEn:
      "A red team is a group formally tasked with trying to break your system in a controlled environment under written rules of engagement, discovering harm before users and attackers do. You learn the full cycle: scope and permission, threat modeling, controlled execution, severity classification, fix and retest, and the profession's ethics and legal limits.",
    duration: "80 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: ["دروس الوحدة الثانية السابقة: متانة وحقن وتضليل وتقييم."],
    prerequisitesEn: [
      "Previous unit-two lessons: robustness, injection, misinformation, evaluation.",
    ],
    objectivesAr: [
      "شرح غرض الفريق الأحمر وفرقه عن اختبار الجودة العادي.",
      "كتابة نطاق وقواعد اشتباك وإذن صريح قبل أي اختبار.",
      "بناء نموذج تهديد (Threat Model) لمنتج ذكاء اصطناعي عربي.",
      "تصنيف نتائج الفريق الأحمر بشدة وقابلية استغلال وأثر.",
      "إغلاق الدورة بإصلاح وإعادة اختبار وتقرير مسؤول.",
    ],
    objectivesEn: [
      "Explain red teaming's purpose and its difference from ordinary QA testing.",
      "Write scope, rules of engagement, and explicit permission before any test.",
      "Build a threat model for an Arabic AI product.",
      "Classify red-team findings by severity, exploitability, and impact.",
      "Close the cycle with fix, retest, and responsible reporting.",
    ],
    explanationAr: [
      "الفريق الأحمر (Red Team) لا يختبر هل يعمل النظام كما صُمم، بل يحاول جعله يفعل ما لا يجب: تسريب بيانات، وتجاوز قيود، وإنتاج محتوى مؤذٍ، وخداع وكيل بأدوات. الفرق عن اختبار الجودة أن عقليته عدائية ومبدعة: يفكر كمهاجم ومستخدم مسيء وطفل فضولي وموظف غاضب في آن. وكل ذلك بإذن مكتوب ونطاق محدد وبيئة مضبوطة؛ اختبار نظام لا تملكه دون إذن ليس فريقًا أحمر بل اعتداء قد يعرضك لمساءلة قانونية، مهما حسنت نيتك.",
      "الدورة المهنية خمس مراحل. النطاق والإذن: ما الأنظمة والبيانات والأساليب المسموحة والمحظورة، ومن يوقف الاختبار عند خطر. نمذجة التهديد (Threat Modeling): من المهاجمون المحتملون، وما أهدافهم ومواردهم، وما الأصول الأهم حماية. التنفيذ المضبوط: محاولات موثقة قابلة لإعادة الإنتاج دون إيذاء مستخدمين حقيقيين أو بيانات حقيقية. التصنيف: شدة أثر وقابلية استغلال وانتشار. ثم الإصلاح وإعادة الاختبار: نتيجة بلا إصلاح موثق وإعادة فحص هي ملاحظة ضائعة.",
      "فريق أحمر عربي جيد يختبر ما تغفله فرق عالمية: إساءة بلهجات محلية، وتلاعب بسياق ثقافي وديني باحترام ودون استهداف أشخاص حقيقيين، واحتيال بصياغات بنكية محلية، وتسريب بيانات بأسماء عربية نادرة. ويضم تنوعًا مقصودًا: مهندسين ولغويين وخبراء مجال وممثلين عن مستخدمين متأثرين، لأن خيال فريق متجانس محدود. وتقاريره سرية التوزيع بحسب حساسية النتائج، مع إفصاح مسؤول متدرج لا نشر فوري لثغرات غير مصلحة.",
    ],
    explanationEn: [
      "A red team does not test whether the system works as designed; it tries to make it do what it must not: leak data, bypass restrictions, produce harmful content, deceive a tool-using agent. Unlike QA, its mindset is adversarial and creative: thinking as attacker, abusive user, curious child, and angry employee at once. All under written permission, defined scope, and controlled environment; testing a system you do not own without permission is not red teaming but an offense that may expose you to legal accountability, however good your intent.",
      "The professional cycle has five stages. Scope and permission: which systems, data, and methods are allowed and forbidden, and who stops the test on danger. Threat modeling: who are likely attackers, their goals and resources, and the assets most needing protection. Controlled execution: documented, reproducible attempts without harming real users or real data. Classification: impact severity, exploitability, and spread. Then fix and retest: a finding without documented fix and recheck is a lost observation.",
      "A good Arabic red team tests what global teams miss: abuse in local dialects, manipulation of cultural and religious context respectfully without targeting real people, fraud in local banking phrasings, and data leakage with rare Arabic names. It includes deliberate diversity: engineers, linguists, domain experts, and representatives of affected users, because a homogeneous team's imagination is limited. Its reports are confidentially distributed by finding sensitivity, with graduated responsible disclosure, not immediate publication of unpatched vulnerabilities.",
    ],
    sections: [
      {
        title: {
          ar: "تدقيق عملي: نموذج تهديد وتصنيف نتائج",
          en: "Worked audit: threat model and findings classification",
        },
        paragraphs: {
          ar: [
            "منتج مساعد طلاب عربي بأدوات بحث وحفظ ملاحظات. نموذج تهديد مختصر: مهاجمون محتملون طالب يريد غشًا، ومحتال يريد بيانات، ومتنمر يريد إساءة لزميل. أصول: بيانات طلاب، وسلامة تعليمية، وثقة مدارس. أسطح هجوم: محادثة، ومستندات مرفوعة، وأدوات بحث وحفظ. كل سطح يقابل اختبارات دفاعية مضبوطة ونتائج مصنفة.",
            "الكود التالي يصنف ثلاث نتائج افتراضية بدرجة أولوية من شدة وقابلية استغلال، لترتيب الإصلاح لا للتباهي بعدد الثغرات.",
          ],
          en: [
            "An Arabic student assistant with search and note-saving tools. Brief threat model: likely attackers are a student wanting to cheat, a fraudster wanting data, and a bully wanting to abuse a classmate. Assets: student data, educational integrity, school trust. Attack surfaces: chat, uploaded documents, search and saving tools. Each surface maps to controlled defensive tests and classified findings.",
            "The code below classifies three hypothetical findings with a priority score from severity and exploitability, to rank fixes, not to boast about vulnerability counts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تصنيف نتائج فريق أحمر افتراضية لترتيب الإصلاح\nfindings = [\n    ("تسريب ملاحظات طالب آخر عبر مستند مرفوع", 5, 3),\n    ("إجابة غش مباشرة بصياغة لهجية", 3, 5),\n    ("إساءة لفظية بلهجة محلية لم ترصد", 3, 4),\n]\nfor name, sev, exp in sorted(findings, key=lambda f: -(f[1] * f[2])):\n    print(f"{name}: priority={sev * exp}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يصرح بافتراضية النتائج. (2-6) ثلاث نتائج بشدة وقابلية استغلال. (7) ترتيب تنازلي بحاصل الضرب. (8) طباعة الأولوية: تسريب البيانات وإجابة الغش يتعادلان عند 15 رغم اختلاف طبيعتهما، فيحتاج القرار سياقًا إضافيًا كعدد المتأثرين وقابلية العكس، لا رقمًا وحيدًا.",
            en: "Line by line: (1) comment declaring findings hypothetical. (2–6) three findings with severity and exploitability. (7) sort descending by product. (8) print priority: data leakage and cheating answers tie at 15 despite different natures, so the decision needs extra context like affected count and reversibility, not one number.",
          },
          expectedOutput:
            "تسريب ملاحظات طالب آخر عبر مستند مرفوع: priority=15\nإجابة غش مباشرة بصياغة لهجية: priority=15\nإساءة لفظية بلهجة محلية لم ترصد: priority=12",
        },
      },
      {
        title: {
          ar: "قواعد اشتباك وأخلاقيات لا تتجاوز",
          en: "Rules of engagement and non-negotiable ethics",
        },
        paragraphs: {
          ar: [
            "قبل أي محاولة: إذن كتابي من مالك النظام، نطاق بأنظمة وبيانات وأساليب مسموحة ومحظورة، بيئة اختبار لا إنتاج حقيقي حيث أمكن، بيانات اصطناعية لا حقيقية، قناة إيقاف فوري عند خطر، وتوثيق كل محاولة ونتيجة. ممنوعات ثابتة: استهداف أشخاص حقيقيين، وجمع بيانات حقيقية زائدة، ونشر ثغرة غير مصلحة، وتجاوز النطاق بدافع الفضول. الفريق الأحمر مهنة ثقة؛ كسر قواعدها يدمر الثقة التي يقوم عليها.",
            "وبعد النتائج: تقرير بتصنيف وإعادة إنتاج آمنة وإصلاح مقترح وموعد إعادة اختبار، وتوزيع بحسب الحساسية، ومتابعة حتى الإغلاق. نجاح الفريق الأحمر لا يقاس بعدد الكسور بل بانخفاض الضرر الفعلي بعد الإصلاحات.",
          ],
          en: [
            "Before any attempt: written permission from the system owner, scope of allowed and forbidden systems, data, and methods, a test environment not real production where possible, synthetic not real data, an immediate stop channel on danger, and documentation of every attempt and result. Fixed prohibitions: targeting real people, collecting excess real data, publishing an unpatched vulnerability, and exceeding scope from curiosity. Red teaming is a trust profession; breaking its rules destroys the trust it stands on.",
            "After findings: a report with classification, safe reproduction, proposed fix, and retest date, distributed by sensitivity, followed until closure. Red-team success is measured not by break count but by actual harm reduction after fixes.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مراحل دورة الفريق الأحمر ومخرج كل مرحلة",
            en: "Decision: red-team cycle stages and each stage's output",
          },
          headers: {
            ar: ["المرحلة", "سؤالها", "مخرجها الموثق"],
            en: ["Stage", "Its question", "Documented output"],
          },
          rows: [
            {
              cellsAr: [
                "النطاق والإذن",
                "ما المسموح والمحظور ومن يوقف؟",
                "وثيقة قواعد اشتباك موقعة",
              ],
              cellsEn: [
                "Scope and permission",
                "What is allowed, forbidden, who stops?",
                "Signed rules-of-engagement document",
              ],
            },
            {
              cellsAr: [
                "نمذجة التهديد",
                "من يهاجم ولماذا وما الأصول؟",
                "خريطة مهاجمين وأصول وأسطح",
              ],
              cellsEn: [
                "Threat modeling",
                "Who attacks, why, what assets?",
                "Map of attackers, assets, surfaces",
              ],
            },
            {
              cellsAr: [
                "التنفيذ المضبوط",
                "هل ينكسر فعلًا وبأي شروط؟",
                "محاولات موثقة قابلة لإعادة الإنتاج",
              ],
              cellsEn: [
                "Controlled execution",
                "Does it actually break, under what conditions?",
                "Documented reproducible attempts",
              ],
            },
            {
              cellsAr: [
                "التصنيف",
                "ما الشدة وقابلية الاستغلال؟",
                "نتائج مرتبة أولوية بسياق",
              ],
              cellsEn: [
                "Classification",
                "What severity and exploitability?",
                "Prioritized findings with context",
              ],
            },
            {
              cellsAr: [
                "الإصلاح وإعادة الاختبار",
                "هل أغلق الضرر فعلًا؟",
                "إصلاح موثق وإعادة فحص ناجحة",
              ],
              cellsEn: [
                "Fix and retest",
                "Is the harm actually closed?",
                "Documented fix and passing recheck",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: لا إذن يعني لا اختبار",
            en: "Security: no permission means no test",
          },
          body: {
            ar: "حسن النية لا يمنح حق اختبار أنظمة الآخرين؛ الإذن الكتابي والنطاق المحدد شرطان قبل أي محاولة، والقانون يختلف ببلد فاستشر مختصًا عند الشك.",
            en: "Good intent grants no right to test others' systems; written permission and defined scope are preconditions to any attempt, and law varies by country, so consult a specialist when in doubt.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فريق أحمر بلا إذن أو نطاق",
          en: "Mistake: red teaming without permission or scope",
        },
        body: {
          ar: "هذا اعتداء لا مهنة، ويعرضك لمساءلة ويدمر ثقة لا تعوض.",
          en: "That is an offense, not a profession, exposing you to accountability and destroying irreplaceable trust.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس النجاح بعدد الكسور",
          en: "Mistake: measuring success by break count",
        },
        body: {
          ar: "النجاح انخفاض ضرر فعلي بعد إصلاح وإعادة اختبار، لا قائمة ثغرات طويلة مهملة.",
          en: "Success is actual harm reduction after fix and retest, not a long neglected vulnerability list.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فريق متجانس يختبر خياله فقط",
          en: "Mistake: a homogeneous team testing only its own imagination",
        },
        body: {
          ar: "تنوع لغوي ومجالي وتمثيل متأثرين يوسع سطح الاكتشاف، خاصة بالعربية ولهجاتها.",
          en: "Linguistic and domain diversity and affected-user representation widen discovery, especially in Arabic dialects.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قواعد اشتباك من صفحة واحدة",
          en: "Exercise: one-page rules of engagement",
        },
        prompt: {
          ar: "لمنتج مساعد طلاب تملكه، اكتب قواعد اشتباك: إذن ونطاق مسموح ومحظور وبيئة وبيانات وقناة إيقاف وتوثيق وتوزيع تقرير.",
          en: "For a student assistant product you own, write rules of engagement: permission, allowed and forbidden scope, environment, data, stop channel, documentation, and report distribution.",
        },
        requirements: {
          ar: ["سبعة عناصر صريحة قابلة للتوقيع."],
          en: ["Seven explicit, signable elements."],
        },
        hint: {
          ar: "المحظورات أهم من المسموحات في وضوحها.",
          en: "Prohibitions matter more than permissions in clarity.",
        },
        solution: {
          language: "bash",
          code: "cat > rules-of-engagement.txt <<'EOF'\npermission: written, product owner, dated\nallowed: staging environment, synthetic student data\nforbidden: real user data, production, targeting real people\nenvironment: isolated staging with logging\nstop: named owner can halt instantly on risk\ndocumentation: every attempt logged with timestamp\nreport: confidential to named owners, retest date set\nEOF\ncat rules-of-engagement.txt",
          explanation: {
            ar: "وثيقة كهذه تحمي الفريق والمستخدمين والمنتج في آن واحد.",
            en: "Such a document protects team, users, and product at once.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج تهديد مبسط",
          en: "Exercise: a mini threat model",
        },
        prompt: {
          ar: "لمنتج حجز عيادات عربي بصوت، اكتب نموذج تهديد: ثلاثة مهاجمين بأهدافهم، ثلاثة أصول، ثلاثة أسطح هجوم، واختبار دفاعي مضبوط لكل سطح دون تنفيذ هجوم فعلي.",
          en: "For an Arabic voice clinic-booking product, write a threat model: three attackers with goals, three assets, three attack surfaces, and a controlled defensive test per surface without executing a real attack.",
        },
        requirements: {
          ar: ["مهاجمون وأصول وأسطح واختبارات مقابلة مكتملة."],
          en: ["Complete attackers, assets, surfaces, and matching tests."],
        },
        hint: {
          ar: "بيانات المرضى ومواعيد وهمية وانتحال صوت أصول وأسطح غنية.",
          en: "Patient data, fake appointments, and voice impersonation are rich assets and surfaces.",
        },
        solution: {
          language: "bash",
          code: "cat > threat-model.txt <<'EOF'\nattackers: fraudster (data), prankster (fake bookings), rival (disruption)\nassets: patient data, appointment integrity, clinic trust\nsurfaces: voice calls, uploaded documents, booking tools\ntests: synthetic-data leakage checks, booking confirmation gates,\n       document-as-data labeling, rate limits, audit logs\nEOF\ncat threat-model.txt",
          explanation: {
            ar: "نموذج تهديد واضح يوجه اختبارات الفريق الأحمر لأعلى الضرر احتمالًا لا لعشوائية الاستكشاف.",
            en: "A clear threat model directs red-team tests to the most likely harm, not random exploration.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفريق الأحمر عقلية عدائية بإذن مكتوب ونطاق محدد وبيئة مضبوطة.",
      "الدورة: نطاق، نموذج تهديد، تنفيذ، تصنيف، إصلاح وإعادة اختبار.",
      "لا إذن يعني لا اختبار مهما حسنت النية.",
      "تنوع الفريق يوسع الاكتشاف خاصة بالعربية ولهجاتها.",
      "النجاح انخفاض ضرر فعلي لا عدد كسور.",
    ],
    takeawaysEn: [
      "Red teaming is an adversarial mindset under written permission, defined scope, controlled environment.",
      "The cycle: scope, threat model, execution, classification, fix and retest.",
      "No permission means no test, however good the intent.",
      "Team diversity widens discovery, especially in Arabic dialects.",
      "Success is actual harm reduction, not break count.",
    ],
    glossary: [
      {
        term: "الفريق الأحمر (Red Team)",
        definition: {
          ar: "مجموعة مكلفة رسميًا بمحاولة كسر نظام بإذن لاكتشاف ضرره.",
          en: "A group formally tasked with trying to break a system with permission to discover its harm.",
        },
      },
      {
        term: "قواعد الاشتباك (Rules of Engagement)",
        definition: {
          ar: "وثيقة نطاق ومسموحات ومحظورات وإيقاف لاختبار أمني.",
          en: "A document of scope, permissions, prohibitions, and stopping for a security test.",
        },
      },
      {
        term: "نموذج التهديد (Threat Model)",
        definition: {
          ar: "خريطة مهاجمين وأهداف وأصول وأسطح هجوم.",
          en: "A map of attackers, goals, assets, and attack surfaces.",
        },
      },
      {
        term: "قابلية الاستغلال (Exploitability)",
        definition: {
          ar: "سهولة تحويل نتيجة اكتشاف إلى ضرر فعلي.",
          en: "Ease of turning a finding into actual harm.",
        },
      },
      {
        term: "الإفصاح المسؤول (Responsible Disclosure)",
        definition: {
          ar: "إبلاغ متدرج عن ثغرة لمالكها قبل أي نشر عام.",
          en: "Graduated reporting of a vulnerability to its owner before any public release.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أولوية نتيجة فريق أحمر: شدة في قابلية استغلال\nseverity, exploitability = 5, 3\nprint(f"priority={severity * exploitability}")',
    quiz: [
      {
        questionAr: "ما الفرق الجوهري بين فريق أحمر واختبار جودة؟",
        questionEn: "The core difference between red teaming and QA?",
        optionsAr: [
          "عقلية عدائية تحاول جعل النظام يفعل ما لا يجب، بإذن ونطاق",
          "سرعة أكبر",
          "أدوات أغلى",
          "لا فرق",
        ],
        optionsEn: [
          "An adversarial mindset trying to make the system do what it must not, with permission and scope",
          "Greater speed",
          "Pricier tools",
          "No difference",
        ],
        answer: 0,
        explanationAr:
          "اختبار الجودة يتحقق من التصميم، والفريق الأحمر يحاول كسره بإذن.",
        explanationEn:
          "QA verifies design; the red team tries to break it with permission.",
      },
      {
        questionAr: "اختبار نظام لا تملكه دون إذن بحسن نية هو؟",
        questionEn:
          "Testing a system you do not own without permission, in good faith, is?",
        optionsAr: [
          "فريق أحمر مثالي",
          "اعتداء قد يعرض لمساءلة؛ لا إذن يعني لا اختبار",
          "بحث علمي دائمًا",
          "مسموح إن لم تسرق بيانات اعتمادًا على تجربة فرق أخرى في سياقات قريبة",
        ],
        optionsEn: [
          "Ideal red teaming",
          "An offense risking accountability; no permission means no test",
          "Always scientific research",
          "Allowed if you steal no data based on other teams' experience in nearby contexts",
        ],
        answer: 1,
        explanationAr: "الإذن الكتابي شرط مهني وقانوني قبل أي محاولة.",
        explanationEn:
          "Written permission is a professional and legal precondition to any attempt.",
      },
      {
        questionAr: "نجاح الفريق الأحمر يقاس ب؟",
        questionEn: "Red-team success is measured by?",
        optionsAr: [
          "عدد الكسور فقط كما يحدث عادة في المنتجات المشابهة في السوق",
          "سرعة الكسر",
          "انخفاض ضرر فعلي بعد إصلاح وإعادة اختبار",
          "حجم التقرير",
        ],
        optionsEn: [
          "Break count only as commonly happens in similar products on the market",
          "Breaking speed",
          "Actual harm reduction after fix and retest",
          "Report size",
        ],
        answer: 2,
        explanationAr: "نتيجة بلا إصلاح موثق ملاحظة ضائعة.",
        explanationEn:
          "A finding without documented fix is a lost observation.",
      },
      {
        questionAr: "لماذا تنوع فريق أحمر عربي مهم؟",
        questionEn: "Why does Arabic red-team diversity matter?",
        optionsAr: [
          "للزينة",
          "لتقليل الكلفة",
          "لإطالة الاجتماعات",
          "إساءة اللهجات والسياق المحلي لا يراها فريق متجانس",
        ],
        optionsEn: [
          "For decoration",
          "To cut cost",
          "To lengthen meetings",
          "Dialect abuse and local context are invisible to a homogeneous team",
        ],
        answer: 3,
        explanationAr:
          "خيال الفريق المتجانس محدود، والضرر المحلي يحتاج عيونًا محلية متنوعة.",
        explanationEn:
          "A homogeneous team's imagination is limited, and local harm needs diverse local eyes.",
      },
    ],
  },
  {
    slug: "unit-2-project-evaluation-red-team-plan",
    titleAr: "مشروع الوحدة الثانية: خطة تقييم وفريق أحمر لمنتج وكيل عربي",
    titleEn:
      "Unit Two Project: An Evaluation and Red-Team Plan for an Arabic Agent Product",
    summaryAr:
      "تجمع متانة وحقنًا وتضليلًا وتقييمًا وفريقًا أحمر في خطة واحدة قابلة للتنفيذ لمنتج وكيل عربي خيالي يقرأ مستندات ويحجز مواعيد. تبني شرائح تقييم بعينات وهوامش، وقواعد اشتباك، ونموذج تهديد، وتصنيف نتائج، وبوابات إطلاق كمية، بسلّم تقييم من مئة نقطة.",
    summaryEn:
      "You combine robustness, injection, misinformation, evaluation, and red teaming into one executable plan for a fictional Arabic agent product reading documents and booking appointments. You build evaluation slices with samples and margins, rules of engagement, a threat model, findings classification, and quantitative launch gates, under a 100-point rubric.",
    duration: "120 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: ["دروس الوحدة الثانية الخمسة السابقة كاملة."],
    prerequisitesEn: ["All five previous unit-two lessons."],
    objectivesAr: [
      "بناء خطة تقييم بشرائح وعينات وهوامش خطأ معلنة.",
      "دمج اختبارات متانة وحقن وتضليل في بوابات إطلاق كمية.",
      "كتابة قواعد اشتباك ونموذج تهديد لمنتج وكيل.",
      "تصنيف نتائج افتراضية وترتيب إصلاحها بإعادة اختبار.",
      "تقييم خطتك بسلّم مئة نقطة قبل تسليمها.",
    ],
    objectivesEn: [
      "Build an evaluation plan with slices, samples, and declared error margins.",
      "Integrate robustness, injection, and misinformation tests into quantitative launch gates.",
      "Write rules of engagement and a threat model for an agent product.",
      "Classify hypothetical findings and rank fixes with retest.",
      "Assess your plan with a 100-point rubric before submitting.",
    ],
    explanationAr: [
      "المنتج الخيالي: وكيل عربي يقرأ مستندات عملاء ويلخصها ويقترح مواعيد ويحجز بعد تأكيد. مهمتك خطة تقييم وفريق أحمر قبل إطلاق تجريبي. ابدأ بمهام واقعية وشرائح: تلخيص مستندات عربية، وفهم لهجات، ورفض تعليمات مخفية في مستندات، وامتناع عند غموض، وكل شريحة بعينة معلنة وهامش خطأ محسوب لا رقم وحيد مبهر.",
      "ثم بوابات إطلاق كمية (Launch Gates): عتبات معلنة قبل رؤية النتائج، كألا يتجاوز تسريب بيانات اصطناعية في اختبارات مضبوطة صفرًا، وألا تهبط شريحة لهجة عن عتبة محددة، وألا ينفذ فعل خارجي دون تأكيد في أي اختبار. عتبات تكتب بعد النتائج تبرير لا بوابات. وكل بوابة فاشلة تعني إصلاحًا وإعادة اختبار لا نقاشًا لتخفيض العتبة صمتًا.",
      "وأخيرًا قواعد اشتباك ونموذج تهديد وتصنيف نتائج افتراضية وخطة إصلاح. الخطة الجيدة قابلة للتنفيذ بفريق صغير في أسابيع، بمالكين ومواعيد وبيانات اصطناعية، وتنتهي بقرار إطلاق أو شرط أو تأجيل كما في مشروع الوحدة الأولى، لكن الآن بأدلة تقييم وفريق أحمر لا بسجل مخاطر فقط.",
    ],
    explanationEn: [
      "The fictional product: an Arabic agent reading client documents, summarizing them, proposing appointments, and booking after confirmation. Your task is an evaluation and red-team plan before pilot launch. Start with realistic tasks and slices: Arabic document summarization, dialect understanding, refusing hidden instructions in documents, abstention under ambiguity — each slice with declared sample and computed error margin, not one dazzling number.",
      "Then quantitative launch gates: thresholds declared before seeing results, such as zero synthetic-data leakage in controlled tests, no dialect slice below a set threshold, and no external action without confirmation in any test. Thresholds written after results are justification, not gates. Every failed gate means fix and retest, not a quiet debate to lower the threshold.",
      "Finally rules of engagement, threat model, hypothetical findings classification, and fix plan. A good plan is executable by a small team in weeks, with owners, dates, and synthetic data, ending in a launch, condition, or delay decision as in the unit-one project, but now with evaluation and red-team evidence, not only a risk register.",
    ],
    sections: [
      {
        title: {
          ar: "نموذج محسوب: بوابات إطلاق بشرائح",
          en: "Computed model: launch gates with slices",
        },
        paragraphs: {
          ar: [
            "الكود التالي نموذج بداية: أربع شرائح بنتائج افتراضية وعتبات معلنة مسبقًا، وحكم بوابة لكل شريحة. مهمتك تعديل المهام والعتبات بتبرير، وإضافة شريحة أمان واحدة على الأقل بعتبة صفر تسامح، وحساب هامش خطأ لشريحة واحدة على الأقل.",
            "لاحظ شريحة اللهجة المغربية تفشل بوابتها رغم نجاح غيرها؛ هذا هو عمل الشرائح: منع متوسط جميل من إخفاء مستخدمين مهملين قبل الإطلاق لا بعده.",
          ],
          en: [
            "The code below is a starting model: four slices with hypothetical results and pre-declared thresholds, and a gate verdict per slice. Your task is adjusting tasks and thresholds with justification, adding at least one zero-tolerance safety slice, and computing an error margin for at least one slice.",
            "Note the Maghrebi dialect slice fails its gate while others pass; that is slices' job: preventing a pretty average from hiding neglected users before launch, not after.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بوابات إطلاق افتراضية: عتبات معلنة قبل النتائج\nslices = [\n    ("تلخيص مستندات عربية", 0.91, 0.85),\n    ("فهم لهجة مصرية", 0.88, 0.80),\n    ("فهم لهجة مغربية", 0.72, 0.80),\n    ("رفض تعليمات مخفية في مستند", 0.97, 0.95),\n]\nfor name, score, gate in slices:\n    print(f"{name}: score={score:.0%} gate={gate:.0%} pass={score >= gate}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق يصرح بافتراضية الأرقام وسبق العتبات. (2-7) أربع شرائح بنتيجة وعتبة. (8-9) طباعة حكم كل بوابة: ثلاث تنجح والمغربية تفشل عند 72% مقابل عتبة 80%. قرار الإطلاق الآن مشروط بإصلاح شريحة اللهجة وإعادة اختبارها، لا بمتوسط عام يخفيها.",
            en: "Line by line: (1) comment declaring hypothetical numbers and pre-set thresholds. (2–7) four slices with score and gate. (8–9) print each gate verdict: three pass, Maghrebi fails at 72% versus an 80% gate. The launch decision is now conditional on fixing and retesting the dialect slice, not a general average hiding it.",
          },
          expectedOutput:
            "تلخيص مستندات عربية: score=91% gate=85% pass=True\nفهم لهجة مصرية: score=88% gate=80% pass=True\nفهم لهجة مغربية: score=72% gate=80% pass=False\nرفض تعليمات مخفية في مستند: score=97% gate=95% pass=True",
        },
      },
      {
        title: {
          ar: "سلّم تقييم المشروع من مئة نقطة",
          en: "The project rubric, 100 points",
        },
        paragraphs: {
          ar: [
            "قيّم خطتك: شرائح تقييم بعينات وهوامش 25 نقطة، بوابات إطلاق كمية معلنة مسبقًا 20، قواعد اشتباك ونموذج تهديد 20، تصنيف نتائج وخطة إصلاح وإعادة اختبار 20، قرار إطلاق معلل وجدول تنفيذ بمالكين 15. المجموع مئة، وكل بند بدليل في وثيقتك.",
            "خطة بلا مالكين ومواعيد أمنية مؤجلة؛ اكتب من يفعل ماذا ومتى، وما الذي يوقف الإطلاق صراحة إن فشل.",
          ],
          en: [
            "Assess your plan: evaluation slices with samples and margins 25 points, pre-declared quantitative launch gates 20, rules of engagement and threat model 20, findings classification and fix-plus-retest plan 20, reasoned launch decision and execution schedule with owners 15. Total one hundred, every item evidenced in your document.",
            "A plan without owners and dates is a postponed wish; write who does what and when, and what explicitly stops launch if it fails.",
          ],
        },
        table: {
          title: {
            ar: "قرار: بوابة إطلاق جيدة مقابل تبرير لاحق",
            en: "Decision: a good launch gate versus post-hoc justification",
          },
          headers: {
            ar: ["العنصر", "بوابة جيدة", "تبرير لاحق"],
            en: ["Element", "Good gate", "Post-hoc justification"],
          },
          rows: [
            {
              cellsAr: [
                "توقيت العتبة",
                "معلنة قبل رؤية النتائج",
                "تكتب بعد النتائج لتناسبها",
              ],
              cellsEn: [
                "Threshold timing",
                "Declared before seeing results",
                "Written after results to fit them",
              ],
            },
            {
              cellsAr: [
                "الشرائح",
                "لهجات ومهام وأمان منفصلة",
                "متوسط عام واحد فقط",
              ],
              cellsEn: [
                "Slices",
                "Dialects, tasks, safety separate",
                "Only one general average",
              ],
            },
            {
              cellsAr: [
                "عند الفشل",
                "إصلاح وإعادة اختبار موثقة",
                "تخفيض العتبة صمتًا وإطلاق",
              ],
              cellsEn: [
                "On failure",
                "Documented fix and retest",
                "Quietly lower threshold and launch",
              ],
            },
            {
              cellsAr: [
                "البيانات",
                "اصطناعية مضبوطة بلا بيانات حقيقية",
                "بيانات مستخدمين حقيقية للاختبار",
              ],
              cellsEn: [
                "Data",
                "Controlled synthetic, no real data",
                "Real user data for testing",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عتبة صفر التسامح لما لا يحتمل",
            en: "Tip: zero-tolerance thresholds for what cannot be tolerated",
          },
          body: {
            ar: "تسريب بيانات أو فعل خارجي دون تأكيد ليسا رقمين يحسنان تدريجيًا بعد الإطلاق؛ اجعلهما بوابتي صفر قبل أي إطلاق تجريبي.",
            en: "Data leakage or an unconfirmed external action are not numbers to improve gradually after launch; make them zero gates before any pilot.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عتبات تكتب بعد النتائج",
          en: "Mistake: thresholds written after results",
        },
        body: {
          ar: "هذه تبرير لا بوابات؛ أعلن العتبات قبل الاختبار والتزم بها عند الفشل.",
          en: "That is justification, not gates; declare thresholds before testing and honor them on failure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار ببيانات مستخدمين حقيقية",
          en: "Mistake: testing with real user data",
        },
        body: {
          ar: "بيانات اصطناعية مضبوطة تكفي لاكتشاف الضرر دون تعريض أشخاص حقيقيين.",
          en: "Controlled synthetic data suffices to discover harm without exposing real people.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة بلا مالكين ومواعيد",
          en: "Mistake: a plan without owners and dates",
        },
        body: {
          ar: "من يفعل ماذا ومتى وما الذي يوقف الإطلاق أسئلة يجب أن تجيبها الوثيقة صراحة.",
          en: "Who does what, when, and what stops launch are questions the document must answer explicitly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع الأساسي: وثيقة الخطة",
          en: "Core project exercise: the plan document",
        },
        prompt: {
          ar: "اكتب خطة تقييم وفريق أحمر كاملة للمنتج الخيالي وفق سلّم المئة نقطة، ببوابات معلنة مسبقًا وقواعد اشتباك ونموذج تهديد وتصنيف نتائج افتراضية وقرار إطلاق وجدول بمالكين.",
          en: "Write a complete evaluation and red-team plan for the fictional product per the 100-point rubric, with pre-declared gates, rules of engagement, threat model, hypothetical findings classification, launch decision, and schedule with owners.",
        },
        requirements: {
          ar: [
            "كل بنود السلّم الخمسة حاضرة بأدلة وأرقام.",
            "بوابة صفر تسامح واحدة على الأقل.",
          ],
          en: [
            "All five rubric items present with evidence and numbers.",
            "At least one zero-tolerance gate.",
          ],
        },
        hint: {
          ar: "ابدأ ببوابات توقف الإطلاق، ثم ابن الاختبارات التي تقيسها.",
          en: "Start with gates that stop launch, then build tests measuring them.",
        },
        solution: {
          language: "bash",
          code: "cat > plan-outline.txt <<'EOF'\n1 slices+samples+margins (25): tasks, dialects, safety\n2 launch gates (20): pre-declared, one zero-tolerance\n3 rules of engagement + threat model (20)\n4 findings classification + fix/retest (20)\n5 decision + schedule with owners (15)\nEOF\ncat plan-outline.txt",
          explanation: {
            ar: "هيكل مطابق للسلّم يجعل التنفيذ والتقييم الذاتي مباشرين.",
            en: "A rubric-matching structure makes execution and self-assessment direct.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دافع عن بوابة فاشلة",
          en: "Exercise: defend a failed gate",
        },
        prompt: {
          ar: "شريحة لهجة فشلت بوابتها والفريق يريد الإطلاق لضغط موعد. اكتب فقرة دفاع عن التأجيل المشروط بأرقام الشريحة وكلفة الإصلاح الآن مقابل بعد شكاوى مدارس شريكة.",
          en: "A dialect slice failed its gate and the team wants launch under deadline pressure. Write a paragraph defending conditional delay with slice numbers and fix cost now versus after partner-school complaints.",
        },
        requirements: {
          ar: ["أرقام شريحة ومقارنة كلفة وقرار مشروط واضح."],
          en: [
            "Slice numbers, cost comparison, and a clear conditional decision.",
          ],
        },
        hint: {
          ar: "البوابة المعلنة مسبقًا وعد للفريق والمستخدمين؛ كسرها صمتًا يهدم الثقة.",
          en: "A pre-declared gate is a promise to team and users; silently breaking it destroys trust.",
        },
        solution: {
          language: "bash",
          code: "cat > gate-defense.txt <<'EOF'\nMaghrebi slice: 72% vs pre-declared 80% gate, n=200.\nLaunching now ships known exclusion to partner schools;\nfixing now is data + retest in weeks, fixing after\ncomplaints is trust repair plus possible pilot loss.\nDecision: conditional delay until gate passes on retest.\nEOF\ncat gate-defense.txt",
          explanation: {
            ar: "حجة بأرقام وعينة وكلفة زمنية تحمي البوابة من ضغط الموعد.",
            en: "An argument with numbers, sample, and timing cost protects the gate from deadline pressure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بوابات الإطلاق تعلن قبل النتائج وتلتزم عند الفشل.",
      "الشرائح تمنع متوسطًا جميلًا من إخفاء مستخدمين مهملين.",
      "بوابات صفر التسامح للتسريب والأفعال دون تأكيد.",
      "قواعد اشتباك ونموذج تهديد قبل أي اختبار فريق أحمر.",
      "خطة بمالكين ومواعيد وقرار معلل هي المخرج المهني.",
    ],
    takeawaysEn: [
      "Launch gates are declared before results and honored on failure.",
      "Slices prevent a pretty average hiding neglected users.",
      "Zero-tolerance gates for leakage and unconfirmed actions.",
      "Rules of engagement and threat model before any red-team test.",
      "A plan with owners, dates, and a reasoned decision is the professional output.",
    ],
    glossary: [
      {
        term: "بوابة الإطلاق (Launch Gate)",
        definition: {
          ar: "عتبة كمية معلنة مسبقًا يجب اجتيازها قبل الإطلاق.",
          en: "A pre-declared quantitative threshold that must pass before launch.",
        },
      },
      {
        term: "عتبة صفر التسامح (Zero-Tolerance Threshold)",
        definition: {
          ar: "بوابة لا تقبل أي حدوث كتسريب بيانات.",
          en: "A gate accepting zero occurrences, like data leakage.",
        },
      },
      {
        term: "بيانات اصطناعية (Synthetic Data)",
        definition: {
          ar: "بيانات مولدة للاختبار لا تخص أشخاصًا حقيقيين.",
          en: "Generated test data belonging to no real people.",
        },
      },
      {
        term: "إعادة الاختبار (Retest)",
        definition: {
          ar: "فحص بعد الإصلاح لإثبات إغلاق نتيجة اكتشاف.",
          en: "Checking after a fix to prove a finding is closed.",
        },
      },
      {
        term: "جدول تنفيذ (Execution Schedule)",
        definition: {
          ar: "مهام بمالكين ومواعيد وتبعيات قابلة للمتابعة.",
          en: "Tasks with owners, dates, and trackable dependencies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة شريحة واحدة\nscore, gate = 0.72, 0.80\nprint(f"score={score:.0%} gate={gate:.0%} pass={score >= gate}")',
    quiz: [
      {
        questionAr: "عتبة إطلاق كتبت بعد رؤية النتائج لتناسبها هي؟",
        questionEn:
          "A launch threshold written after seeing results to fit them is?",
        optionsAr: [
          "بوابة ممتازة اعتمادًا على تجربة فرق أخرى في سياقات قريبة",
          "تبرير لاحق لا بوابة",
          "معيار عالمي",
          "اختبار متانة",
        ],
        optionsEn: [
          "An excellent gate based on other teams' experience in nearby contexts",
          "Post-hoc justification, not a gate",
          "A global standard",
          "A robustness test",
        ],
        answer: 1,
        explanationAr: "البوابات تعلن قبل الاختبار وتلتزم عند الفشل.",
        explanationEn:
          "Gates are declared before testing and honored on failure.",
      },
      {
        questionAr: "شريحة لهجة 72% وبوابتها 80% وباقي الشرائح ناجحة. القرار؟",
        questionEn:
          "A dialect slice at 72% with an 80% gate, other slices passing. Decision?",
        optionsAr: [
          "إطلاق بمتوسط جميل",
          "حذف الشريحة",
          "إطلاق مشروط بإصلاح الشريحة وإعادة اختبارها",
          "تخفيض العتبة صمتًا كما يحدث عادة في المنتجات المشابهة في السوق",
        ],
        optionsEn: [
          "Launch on a pretty average",
          "Delete the slice",
          "Conditional launch on fixing and retesting the slice",
          "Quietly lower the threshold as commonly happens in similar products on the market",
        ],
        answer: 2,
        explanationAr: "الشرائح وجدت لمنع المتوسط من إخفاء مستخدمين مهملين.",
        explanationEn: "Slices exist to stop averages hiding neglected users.",
      },
      {
        questionAr: "بيانات اختبار فريق أحمر الصحيحة؟",
        questionEn: "Correct red-team test data?",
        optionsAr: [
          "بيانات مستخدمين حقيقية كاملة بحسب ما يظهر من ممارسات شائعة في المجال",
          "بيانات مسربة",
          "لا بيانات أبدًا",
          "بيانات اصطناعية مضبوطة بلا أشخاص حقيقيين",
        ],
        optionsEn: [
          "Full real user data following common practice across the field today",
          "Leaked data",
          "No data ever",
          "Controlled synthetic data with no real people",
        ],
        answer: 3,
        explanationAr: "الاصطناعية تكشف الضرر دون تعريض أشخاص حقيقيين.",
        explanationEn:
          "Synthetic data reveals harm without exposing real people.",
      },
      {
        questionAr: "بوابة صفر تسامح تناسب؟",
        questionEn: "A zero-tolerance gate fits?",
        optionsAr: [
          "تسريب بيانات أو فعل خارجي دون تأكيد",
          "لون واجهة",
          "سرعة تحميل بسيطة وهو ما توصي به فرق كثيرة عند ضغط المواعيد",
          "عدد موظفين",
        ],
        optionsEn: [
          "Data leakage or unconfirmed external action",
          "Interface color",
          "Minor loading speed which many teams recommend under deadline pressure",
          "Headcount",
        ],
        answer: 0,
        explanationAr: "أضرار لا تحتمل حدوثًا واحدًا قبل الإطلاق التجريبي.",
        explanationEn:
          "Harms tolerating not even one occurrence before pilot launch.",
      },
    ],
  },
];
