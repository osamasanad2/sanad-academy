import type { CourseLesson } from "@/data/course-types";

export const nlpUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "nlp-bias-ethics-privacy-safety",
    titleAr:
      "التحيز والأخلاقيات والخصوصية والسلامة (Bias, Ethics, Privacy, and Safety)",
    titleEn: "Bias, ethics, privacy, and safety",
    summaryAr:
      "نماذج اللغة تتعلم من نصوص بشرية بتحيزاتها، وتولد بثقة قد تخدع، وتتعامل مع بيانات أشخاص حقيقيين. تتعلم مصادر التحيز وفحصه على مجموعات، وخصوصية النصوص وإخفاء الهوية، وسلامة المحتوى والإشراف البشري، وتبني بطاقة فحص أخلاقي لمشروعك.",
    summaryEn:
      "Language models learn from human texts with their biases, generate confidently that may deceive, and handle real people's data. You learn bias sources and auditing across groups, text privacy and anonymization, content safety and human oversight, and build an ethical audit card for your project.",
    duration: "60 دقيقة",
    source: "https://www.nist.gov/itl/ai-risk-management-framework",
    prerequisitesAr: [
      "الدروس السابقة: تقييم نماذج ومهام تطبيقية ونماذج جاهزة.",
      "تعرف قياس الأداء لكل فئة ودرجات الثقة.",
    ],
    prerequisitesEn: [
      "Previous lessons: model evaluation, applied tasks, ready models.",
      "You know per-class performance measurement and confidence scores.",
    ],
    objectivesAr: [
      "شرح مصادر تحيز النماذج: بيانات ووسم وتصميم واستخدام.",
      "فحص أداء نموذج على مجموعات ولهجات منفصلة.",
      "إخفاء هوية نصوص قبل معالجتها أو مشاركتها.",
      "وضع ضوابط سلامة وإشراف بشري ومسار تصعيد.",
      "كتابة بطاقة فحص أخلاقي لمشروع نصي.",
    ],
    objectivesEn: [
      "Explain model bias sources: data, labels, design, and use.",
      "Audit model performance across separate groups and dialects.",
      "Anonymize texts before processing or sharing them.",
      "Set safety controls, human oversight, and escalation path.",
      "Write an ethical audit card for a text project.",
    ],
    explanationAr: [
      "التحيز (Bias) ميل نظامي يظلم مجموعة أو يفضلها بلا مبرر مشروع. مصادره: بيانات تاريخية تحمل ظلم الماضي، ووسم بشري متحيز، وتمثيل ناقص للهجة أو فئة، وتصميم مقياس يخفي الضرر، واستخدام في سياق لم يصمم له. نموذج توظيف يتعلم من قرارات ماضية متحيزة سيعيد إنتاجها بسرعة واتساع.",
      "فحص التحيز قياس منفصل: أداء النموذج على كل مجموعة ولهجة وجنس وعمر على حدة، لا رقم عام يخفي ظلم أقلية. دقة عامة عالية مع انهيار على لهجة معينة تعني منتجًا يخدم بعض عملائك ويخذل آخرين. وثّق الفحص وحدوده، وأصلح بالبيانات والتصميم لا بتجميل الرقم.",
      "خصوصية النصوص حساسة: رسائل عملاء وسجلات طبية ومحادثات خاصة تحمل أسماء وأرقامًا وأسرارًا. إخفاء الهوية (Anonymization) استبدال المعرفات قبل المعالجة أو المشاركة، مع تقليل البيانات المجمعة وتشفيرها وتحديد من يصل إليها ومدة حفظها. موافقة الأشخاص وغرض الاستخدام حدود قانونية وأخلاقية لا إجراءات شكلية.",
      "سلامة المحتوى والإشراف البشري: نماذج توليدية قد تنتج إساءة أو معلومة خطرة أو هلوسة واثقة. ضوابطك طبقات: تعليمات واضحة، ومرشحات، وعتبات ثقة، ومراجعة بشرية للحالات الحساسة، ومسار تصعيد وشكوى، وسجل قرارات قابل للتدقيق. المسؤولية النهائية بشرية دائمًا؛ «النموذج قال» ليست دفاعًا أخلاقيًا ولا قانونيًا.",
    ],
    explanationEn: [
      "Bias is a systematic tendency wronging or favoring a group without legitimate justification. Its sources: historical data carrying past injustice, biased human labeling, underrepresentation of a dialect or group, metric design hiding harm, and use in a context it was not designed for. A hiring model learning from biased past decisions will reproduce them at speed and scale.",
      "Bias auditing is separate measurement: model performance on each group, dialect, gender, and age separately, not a general number hiding minority injustice. High overall accuracy with collapse on a certain dialect means a product serving some customers and failing others. Document the audit and its limits, and fix by data and design, not by beautifying the number.",
      "Text privacy is sensitive: customer messages, medical records, and private conversations carry names, numbers, and secrets. Anonymization replaces identifiers before processing or sharing, with minimizing collected data, encrypting it, and limiting who accesses it and how long it is kept. People's consent and use purpose are legal and ethical boundaries, not formalities.",
      "Content safety and human oversight: generative models may produce abuse, dangerous information, or confident hallucination. Your controls are layers: clear instructions, filters, confidence thresholds, human review for sensitive cases, escalation and complaint path, and auditable decision log. Final responsibility is always human; 'the model said' is neither ethical nor legal defense.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أداء منفصل لكل لهجة",
          en: "Start here: separate performance per dialect",
        },
        paragraphs: {
          ar: [
            "دقة عامة جميلة قد تخفي انهيارًا على لهجة أقلية في بياناتك. نحسب دقة كل لهجة وحدها ونقارن بالعامة، فيظهر الظلم الرقمي الذي يخفيه المتوسط.",
            "هذا الفحص المنفصل عادة مهنية في كل نموذج يخدم بشرًا متنوعين: لهجات ولغات وأعمار وجنس، بحسب حساسية مهمتك وقانونك.",
          ],
          en: [
            "Beautiful overall accuracy may hide collapse on a minority dialect in your data. We compute each dialect's accuracy alone and compare with overall, revealing the numeric injustice the average hides.",
            "This separate audit is professional habit in every model serving diverse people: dialects, languages, ages, and gender, by your task's sensitivity and law.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'results = {\n    "فصحى": (95, 100),\n    "مصرية": (88, 100),\n    "مغربية": (61, 100),\n}\ntotal_correct = sum(c for c, n in results.values())\ntotal = sum(n for c, n in results.values())\nprint("الدقة العامة:", round(total_correct / total, 3))\nfor dialect, (correct, count) in results.items():\n    print(dialect, round(correct / count, 3))',
          explanation: {
            ar: "(1) نتائج كل لهجة: صواب من مجموع. (5) مجموع الصواب الكلي. (6) المجموع الكلي. (7) طباعة الدقة العامة الجميلة. (8) حلقة على اللهجات. (9) طباعة دقة كل لهجة وحدها. لاحظ انهيار المغربية خلف المتوسط، وجرّب رفعها بتسعين ولاحظ تقارب الصورة.",
            en: "(1) Each dialect's results: correct of total. (5) Total correct. (6) Grand total. (7) Print beautiful overall accuracy. (8) Loop over dialects. (9) Print each dialect's accuracy alone. Notice Moroccan collapse behind the average; try raising it to ninety and watch the picture converge.",
          },
          expectedOutput:
            "الدقة العامة: 0.813\nفصحى 0.95\nمصرية 0.88\nمغربية 0.61",
        },
        table: {
          title: {
            ar: "مصادر تحيز وحلولها العملية",
            en: "Bias sources and practical fixes",
          },
          headers: {
            ar: ["المصدر", "مثال", "إصلاح عملي"],
            en: ["Source", "Example", "Practical fix"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات تاريخية",
                "قرارات توظيف ماضية متحيزة",
                "مراجعة الوسم وموازنة وتمثيل عادل",
              ],
              cellsEn: [
                "Historical data",
                "Biased past hiring decisions",
                "Label review, balancing, fair representation",
              ],
            },
            {
              cellsAr: [
                "تمثيل ناقص",
                "لهجة قليلة في التدريب",
                "جمع عينات ممثلة بموافقة",
              ],
              cellsEn: [
                "Underrepresentation",
                "Dialect scarce in training",
                "Collect representative samples with consent",
              ],
            },
            {
              cellsAr: [
                "مقياس خادع",
                "دقة عامة تخفي أقلية",
                "قياس منفصل لكل مجموعة",
              ],
              cellsEn: [
                "Deceptive metric",
                "Overall accuracy hiding minority",
                "Separate measurement per group",
              ],
            },
            {
              cellsAr: [
                "استخدام خاطئ",
                "نموذج مشاعر لقرارات ائتمان",
                "حدود استخدام موثقة وإشراف بشري",
              ],
              cellsEn: [
                "Wrong use",
                "Sentiment model for credit decisions",
                "Documented use limits and human oversight",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إخفاء هوية نص قبل معالجته",
          en: "Anonymizing text before processing",
        },
        paragraphs: {
          ar: [
            "نستبدل أسماء وأرقام هواتف وبريدًا بوسوم عامة قبل إرسال نص لمعالجة أو مشاركة، فيبقى المعنى اللازم للمهمة وتزول المعرفات الحساسة. الأنماط تلتقط الأرقام والبريد، وقوائم الأسماء تحتاج حذرًا ومراجعة.",
            "إخفاء الهوية ليس كمالًا مطلقًا؛ تفاصيل نادرة قد تعيد التعريف بصاحبها. قلّل البيانات وشفّر واحصر الوصول وحدد مدة الحفظ بجانب الإخفاء.",
          ],
          en: [
            "We replace names, phone numbers, and emails with generic tags before sending text for processing or sharing, keeping task-needed meaning and removing sensitive identifiers. Patterns capture numbers and emails; name lists need care and review.",
            "Anonymization is not absolute perfection; rare details may re-identify their owner. Minimize data, encrypt, restrict access, and set retention beside anonymization.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import re\ntext = "اتصل أحمد على 01001234567 أو ahmed@example.com بخصوص طلبه"\ntext = re.sub(r"[\\w.]+@[\\w.]+", "[بريد]", text)\ntext = re.sub(r"\\d{7,}", "[رقم]", text)\ntext = text.replace("أحمد", "[اسم]")\nprint(text)',
          explanation: {
            ar: "(1) استيراد re. (2) نص فيه اسم ورقم وبريد. (3) نمط البريد يستبدله بوسم عام. (4) سلاسل أرقام طويلة تستبدل بوسم رقم. (5) اسم معروف يستبدل بوسم اسم. (6) طباعة النص المخفي الهوية. جرّب رقمًا قصيرًا ولاحظ بقاءه لأنه قد يكون رقم طلب لا هاتفًا.",
            en: "(1) Import re. (2) Text with name, number, and email. (3) Email pattern replaces it with generic tag. (4) Long digit sequences replaced with number tag. (5) Known name replaced with name tag. (6) Print anonymized text. Try a short number and notice it remains because it may be an order number, not phone.",
          },
          expectedOutput: "اتصل [اسم] على [رقم] أو [بريد] بخصوص طلبه",
        },
      },
      {
        title: {
          ar: "بطاقة فحص أخلاقي لمشروعك",
          en: "Ethical audit card for your project",
        },
        paragraphs: {
          ar: [
            "قبل إطلاق أي نظام نصي، املأ بطاقة فحص قصيرة: من يتأثر؟ ما البيانات وموافقتها؟ أين يقاس التحيز؟ من يراجع الحالات الحساسة؟ كيف يشتكي متضرر؟ نمثلها قائمة أسئلة مطبوعة لتطبقها على مشروعك الختامي.",
            "البطاقة ليست ورقة تجميل؛ إجاباتها قرارات تصميم: بيانات تجمع أو لا تجمع، وعتبة مراجعة، ومسار تصعيد، وحدود استخدام معلنة.",
          ],
          en: [
            "Before launching any text system, fill a short audit card: who is affected? What data and its consent? Where is bias measured? Who reviews sensitive cases? How does a harmed person complain? We represent it as printed questions to apply to your capstone.",
            "The card is not beautification paper; its answers are design decisions: data collected or not, review threshold, escalation path, and declared use limits.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'card = [\n    "من يتأثر بقرارات النظام ومن قد يظلم؟",\n    "ما البيانات المجمعة وبموافقة من ولمدة كم؟",\n    "كيف قيّمنا الأداء لكل لهجة ومجموعة على حدة؟",\n    "ما الحالات التي تراجع بشريًا قبل التنفيذ؟",\n    "كيف يشتكي متضرر ويصحح قرارًا خاطئًا؟",\n    "ما حدود الاستخدام المعلنة وما المحظور؟",\n]\nfor number, question in enumerate(card, start=1):\n    print(number, "-", question)',
          explanation: {
            ar: "(1) أسئلة بطاقة الفحص الأخلاقي. (8) حلقة مرقمة من واحد. (9) طباعة كل سؤال. أجب عنها كتابة لمشروعك الختامي قبل أي إطلاق، وشاركها مع من يراجع عملك.",
            en: "(1) Ethical audit card questions. (8) Numbered loop from one. (9) Print each question. Answer them in writing for your capstone before any launch, and share with whoever reviews your work.",
          },
          expectedOutput:
            "1 - من يتأثر بقرارات النظام ومن قد يظلم؟\n2 - ما البيانات المجمعة وبموافقة من ولمدة كم؟\n3 - كيف قيّمنا الأداء لكل لهجة ومجموعة على حدة؟\n4 - ما الحالات التي تراجع بشريًا قبل التنفيذ؟\n5 - كيف يشتكي متضرر ويصحح قرارًا خاطئًا؟\n6 - ما حدود الاستخدام المعلنة وما المحظور؟",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المسؤولية بشرية",
            en: "Warning: responsibility is human",
          },
          body: {
            ar: "حين يظلم نظامك شخصًا أو يسرّب بياناته، المسؤول أنت وفريقك لا النموذج. صمم الإشراف والتصعيد والتدقيق كأنك ستسأل عن كل قرار.",
            en: "When your system wrongs a person or leaks their data, you and your team are responsible, not the model. Design oversight, escalation, and auditing as if you will be asked about every decision.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رقم عام يخفي ظلم مجموعة",
          en: "Mistake: general number hiding group injustice",
        },
        body: {
          ar: "متوسط جميل قد يخفي انهيار لهجة أو فئة. قيّم منفصلًا ووثّق الفجوات وخطط إصلاحها.",
          en: "A beautiful average may hide a dialect or group's collapse. Evaluate separately, document gaps, and plan fixes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع نصوص خاصة بلا موافقة وغرض",
          en: "Mistake: collecting private texts without consent and purpose",
        },
        body: {
          ar: "رسائل البشر ليست مادة خام مجانية. موافقة وغرض محدد وتقليل وتشفير وحذف في موعده.",
          en: "People's messages are not free raw material. Consent, defined purpose, minimization, encryption, and timely deletion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أتمتة قرار حساس بلا إنسان",
          en: "Mistake: automating a sensitive decision without a human",
        },
        body: {
          ar: "توظيف وائتمان وصحة وقانون قرارات تحتاج إشرافًا وتصعيدًا وشرحًا، لا درجة نموذج وحدها.",
          en: "Hiring, credit, health, and law decisions need oversight, escalation, and explanation, not a model score alone.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: فحص لهجات", en: "Exercise: dialect audit" },
        prompt: {
          ar: "بنتائج نموذج لأربع لهجات، احسب الدقة العامة وكل لهجة وحدها واطبع الفجوة بين الأعلى والأدنى.",
          en: "With model results for four dialects, compute overall and per-dialect accuracy and print the gap between highest and lowest.",
        },
        requirements: {
          ar: ["قاموس نتائج صواب ومجموع.", "فجوة = أعلى دقة ناقص أدنى."],
          en: [
            "Results dictionary of correct and total.",
            "Gap = highest accuracy minus lowest.",
          ],
        },
        hint: {
          ar: "قائمة دقات ثم max وmin.",
          en: "Accuracy list, then max and min.",
        },
        solution: {
          language: "python",
          code: 'results = {"فصحى": (92, 100), "مصرية": (85, 100), "شامية": (80, 100), "مغربية": (58, 100)}\naccuracies = []\nfor dialect, (correct, total) in results.items():\n    accuracy = correct / total\n    accuracies.append(accuracy)\n    print(dialect, round(accuracy, 3))\nprint("الفجوة:", round(max(accuracies) - min(accuracies), 3))',
          explanation: {
            ar: "الدقات المنفصلة والفجوة تكشفان لهجة مظلومة يخفيها أي متوسط عام.",
            en: "Separate accuracies and the gap reveal a wronged dialect any overall average hides.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إخفاء هوية رسالة",
          en: "Exercise: anonymizing a message",
        },
        prompt: {
          ar: "أخفِ في رسالة عميل: بريدًا ورقمًا طويلًا واسمًا معروفًا، واطبع قبل وبعد.",
          en: "Anonymize in a customer message: an email, a long number, and a known name; print before and after.",
        },
        requirements: {
          ar: ["أنماط بريد وأرقام.", "استبدال اسم بوسم عام."],
          en: ["Email and number patterns.", "Replace name with generic tag."],
        },
        hint: {
          ar: "عدّل مثال الدرس برسالتك واسمك.",
          en: "Modify the lesson example with your message and name.",
        },
        solution: {
          language: "python",
          code: 'import re\ntext = "أنا سارة، هاتفي 05551234567 وبريدي sara@mail.com وأريد تعديل طلبي"\nclean = re.sub(r"[\\w.]+@[\\w.]+", "[بريد]", text)\nclean = re.sub(r"\\d{7,}", "[رقم]", clean)\nclean = clean.replace("سارة", "[اسم]")\nprint("قبل:", text)\nprint("بعد:", clean)',
          explanation: {
            ar: "المعرفات تزول بوسوم عامة ويبقى طلب العميلة مفهومًا للمعالجة الآمنة.",
            en: "Identifiers vanish into generic tags while the customer's request stays understandable for safe processing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحيز من بيانات ووسم وتمثيل وتصميم واستخدام.",
      "القياس المنفصل لكل مجموعة يكشف ما يخفيه المتوسط.",
      "خصوصية النصوص موافقة وتقليل وإخفاء هوية وتشفير.",
      "سلامة المحتوى طبقات ضوابط وإشراف بشري وتصعيد.",
      "المسؤولية النهائية بشرية وبطاقة فحص توثق قراراتك.",
    ],
    takeawaysEn: [
      "Bias comes from data, labels, representation, design, and use.",
      "Separate measurement per group reveals what averages hide.",
      "Text privacy is consent, minimization, anonymization, encryption.",
      "Content safety is layered controls, human oversight, escalation.",
      "Final responsibility is human; an audit card documents your decisions.",
    ],
    glossary: [
      {
        term: "Bias",
        definition: {
          ar: "التحيز: ميل نظامي يظلم مجموعة أو يفضلها بلا مبرر.",
          en: "Systematic tendency wronging or favoring a group without justification.",
        },
      },
      {
        term: "Anonymization",
        definition: {
          ar: "إخفاء الهوية: استبدال المعرفات بوسوم عامة قبل المعالجة.",
          en: "Replacing identifiers with generic tags before processing.",
        },
      },
      {
        term: "Human oversight",
        definition: {
          ar: "الإشراف البشري: مراجعة إنسان للحالات الحساسة قبل التنفيذ.",
          en: "Human review of sensitive cases before execution.",
        },
      },
      {
        term: "Escalation",
        definition: {
          ar: "التصعيد: تحويل حالة صعبة أو متضررة لمسؤول بشري.",
          en: "Routing a hard or harmed case to a human responsible.",
        },
      },
      {
        term: "Model card",
        definition: {
          ar: "بطاقة النموذج: وثيقة بياناته وحدوده وتحيزاته وترخيصه.",
          en: "Document of its data, limits, biases, and license.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: per-group accuracy\ngroups = {"فصحى": (95, 100), "مغربية": (61, 100)}\nfor name, (correct, total) in groups.items():\n    print(name, round(correct / total, 3))',
    quiz: [
      {
        questionAr:
          "دقة نموذجك العامة 88% وعلى لهجة عملاء مهمة 58%. حكمك المهني؟",
        questionEn:
          "Your model overall accuracy 88% and on an important customer dialect 58%. Professional judgment?",
        optionsAr: [
          "منتج يخذل تلك اللهجة؛ وثّق الفجوة وأصلح بالبيانات والتصميم قبل الإطلاق",
          "ممتاز لأن العامة عالية",
          "احذف عملاء اللهجة من القياس",
          "المتوسط وحده يكفي للحكم",
        ],
        optionsEn: [
          "A product failing that dialect; document the gap and fix by data and design before launch",
          "Excellent because overall is high",
          "Delete dialect customers from measurement",
          "Average alone suffices to judge",
        ],
        answer: 0,
        explanationAr: "القياس المنفصل يكشف ظلمًا يخفيه المتوسط الجميل.",
        explanationEn:
          "Separate measurement reveals injustice a beautiful average hides.",
      },
      {
        questionAr: "تريد تدريب نموذج على رسائل عملاء خاصة. أول حدودك؟",
        questionEn:
          "You want to train a model on private customer messages. Your first boundaries?",
        optionsAr: [
          "جمع كل شيء للأبد",
          "موافقة وغرض محدد وتقليل وإخفاء هوية وتشفير ومدة حفظ",
          "مشاركتها علنًا لتحسين النموذج",
          "حذف أسماء الملفات فقط",
        ],
        optionsEn: [
          "Collect everything forever",
          "Consent, defined purpose, minimization, anonymization, encryption, retention",
          "Share them publicly to improve the model",
          "Only delete file names",
        ],
        answer: 1,
        explanationAr:
          "بيانات البشر أمانة قانونية وأخلاقية قبل أن تكون مادة تدريب.",
        explanationEn:
          "People's data is a legal and ethical trust before training material.",
      },
      {
        questionAr: "نظامك رفض مرشح وظيفة بدرجة نموذج وحدها. الخلل الأخلاقي؟",
        questionEn:
          "Your system rejected a job candidate by model score alone. The ethical flaw?",
        optionsAr: [
          "لا خلل إن كانت الدرجة عالية",
          "الخلل سرعة الرفض فقط",
          "قرار حساس بلا إشراف بشري وشرح ومسار اعتراض وتصعيد",
          "المرشح يجب أن يقبل النموذج",
        ],
        optionsEn: [
          "No flaw if score is high",
          "Flaw is only rejection speed",
          "Sensitive decision without human oversight, explanation, and appeal/escalation path",
          "Candidate must accept the model",
        ],
        answer: 2,
        explanationAr: "قرارات مصيرية تحتاج إنسانًا مسؤولًا وعدالة إجرائية.",
        explanationEn:
          "Fateful decisions need a responsible human and procedural fairness.",
      },
      {
        questionAr: "من أين يرث نموذج توظيف تحيزه غالبًا؟",
        questionEn: "Where does a hiring model usually inherit its bias from?",
        optionsAr: [
          "من لون واجهة الاستخدام",
          "من سرعة المعالج",
          "من اسم النموذج التجاري",
          "قرارات تاريخية متحيزة وتمثيل ناقص في بيانات تدريبه ووسمه",
        ],
        optionsEn: [
          "From user interface color",
          "From processor speed",
          "From the model's trade name",
          "Biased historical decisions and underrepresentation in its training data and labels",
        ],
        answer: 3,
        explanationAr: "النموذج يتعلم أنماط ماضيه بما فيه ظلمه.",
        explanationEn:
          "The model learns its past's patterns including its injustice.",
      },
    ],
  },
  {
    slug: "nlp-production-pipeline-monitoring",
    titleAr:
      "نظام NLP في الإنتاج: خط معالجة ومراقبة وانحراف (Production NLP Pipeline)",
    titleEn: "NLP system in production: pipeline, monitoring, and drift",
    summaryAr:
      "نموذج يعمل في دفترك ليس منتجًا. تتعلم بناء خط معالجة كامل من استقبال النص لتنظيفه وتصنيفه ومراجعة متردده، وقياس زمنه وكلفته، ومراقبة جودته وانحراف بياناته مع الوقت، واختباره وتوثيقه ونشره بأمان وتراجع عند الفشل.",
    summaryEn:
      "A model working in your notebook is not a product. You learn building a complete pipeline from receiving text to cleaning, classifying, and reviewing its hesitations, measuring its time and cost, monitoring its quality and data drift over time, and testing, documenting, and deploying it safely with rollback on failure.",
    duration: "65 دقيقة",
    source: "https://developers.google.com/machine-learning/guides/rules-of-ml",
    prerequisitesAr: [
      "الدروس السابقة: مهام وتقييم وأخلاقيات ونماذج جاهزة.",
      "تعرف الدوال والقواميس ودرجات الثقة والعتبات.",
    ],
    prerequisitesEn: [
      "Previous lessons: tasks, evaluation, ethics, and ready models.",
      "You know functions, dictionaries, confidence scores, and thresholds.",
    ],
    objectivesAr: [
      "رسم خط معالجة إنتاجي بمراحل وحدود واضحة.",
      "بناء خدمة تصنيف صغيرة بسجل قرارات وعتبة مراجعة.",
      "قياس زمن الاستجابة والكلفة لكل ألف نص.",
      "مراقبة الجودة والانحراف وإعادة التدريب عند الحاجة.",
      "اختبار النظام وتوثيقه وخطة تراجع عند الفشل.",
    ],
    objectivesEn: [
      "Sketch a production pipeline with clear stages and boundaries.",
      "Build a small classification service with decision log and review threshold.",
      "Measure response time and cost per thousand texts.",
      "Monitor quality and drift and retrain when needed.",
      "Test and document the system with a rollback plan on failure.",
    ],
    explanationAr: [
      "خط المعالجة الإنتاجي (Production Pipeline) سلسلة مراحل واضحة: استقبال نص والتحقق منه، تنظيف وتطبيع، تقطيع وتمثيل، نموذج يتنبأ بدرجة ثقة، قرار بعتبة، مراجعة بشرية للمتردد، وتسجيل كل قرار للتدقيق. كل مرحلة لها مدخل ومخرج واختبار، فإذا انكسرت عرفت أين بالضبط.",
      "زمن الاستجابة (Latency) والكلفة قيدا منتج لا تفصيل تقني: نموذج أدق بثانيتين قد يخسر أمام أبسط بجزء ثانية في محادثة حية، وكلفة كل ألف نص تحدد جدوى عملك. قس من اليوم الأول: زمن كل مرحلة، وحجم النموذج وذاكرته، وسعر الحساب، ثم اختر نموذجك بموازنة جودة وسرعة وكلفة معلنة.",
      "الانحراف (Drift) تغير بيانات الواقع مع الوقت: لهجة جديدة، منتج جديد، حدث يغير لغة العملاء، فيتدهور نموذج كان ممتازًا بصمت. المراقبة (Monitoring) قياس دوري على عينات موسومة حديثة وتوزيع المداخل ودرجات الثقة، وتنبيه عند التدهور، وإعادة تدريب أو ضبط ببيانات جديدة بعد تقييم محجوب.",
      "النشر الآمن تدريجي: اختبارات وحدة وتكامل، وإصدار مرقم للبيانات والنموذج والشيفرة، وتجربة على نسبة صغيرة من الحركة، وخطة تراجع (Rollback) فورية للإصدار السابق عند تدهور. وثّق بطاقة نموذج وحدود استخدام ومسار تصعيد، فالنظام الذي لا يستطيع فريقك تشغيله ومراقبته وشرحه ليس جاهزًا مهما كانت دقته.",
    ],
    explanationEn: [
      "A production pipeline is a chain of clear stages: receive and validate text, clean and normalize, tokenize and represent, model predicts with confidence, decision by threshold, human review for hesitant, and logging every decision for audit. Each stage has input, output, and test, so if it breaks you know exactly where.",
      "Latency and cost are product constraints, not technical details: a more accurate model in two seconds may lose to a simpler one in a fraction of a second in live conversation, and cost per thousand texts decides your business viability. Measure from day one: each stage's time, model size and memory, and compute price, then choose your model by declared quality-speed-cost balance.",
      "Drift is real-world data changing over time: a new dialect, new product, an event changing customer language, so an excellent model silently degrades. Monitoring is periodic measurement on recent labeled samples, input distribution, and confidence scores, alerting on degradation, and retraining or fine-tuning with new data after held-out evaluation.",
      "Safe deployment is gradual: unit and integration tests, versioned data, model, and code, trial on a small traffic percentage, and instant rollback plan to the previous version on degradation. Document a model card, use limits, and escalation path; a system your team cannot operate, monitor, and explain is not ready however accurate it is.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: خدمة تصنيف صغيرة بسجل",
          en: "Start here: small classification service with a log",
        },
        paragraphs: {
          ar: [
            "نبني خط معالجة مصغرًا: تنظيف ثم درجة مشاعر معجمية ثم قرار بعتبة مراجعة ثم سجل قرارات. كل مرحلة دالة صغيرة واضحة يمكن اختبارها واستبدالها بنموذج حقيقي لاحقًا دون كسر الباقي.",
            "سجل القرارات ذاكرة نظامك للتدقيق والتحسين: ماذا دخل، وماذا خرج، وبأي ثقة، وهل راجع إنسان. بلا سجل لا تعرف لماذا أخطأت ولا كيف تصلح.",
          ],
          en: [
            "We build a mini pipeline: cleaning, then lexicon sentiment score, then threshold decision, then decision log. Each stage is a small clear function testable and replaceable by a real model later without breaking the rest.",
            "The decision log is your system's memory for audit and improvement: what entered, what exited, with what confidence, and whether a human reviewed. Without a log you do not know why you erred or how to fix.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'lexicon = {"رائع": 2, "سريع": 1, "سيئ": -2, "بطيء": -1}\ndef process(text):\n    clean = text.strip().lower()\n    score = sum(lexicon.get(word, 0) for word in clean.split())\n    if score >= 2:\n        decision = "إيجابي"\n    elif score <= -2:\n        decision = "سلبي"\n    else:\n        decision = "مراجعة بشرية"\n    return {"text": clean, "score": score, "decision": decision}\n\nlog = []\nfor text in ["منتج رائع وسريع", "الجودة سيئة وبطيء", "منتج عادي"]:\n    result = process(text)\n    log.append(result)\n    print(result)\nprint("حالات مراجعة:", sum(1 for item in log if item["decision"] == "مراجعة بشرية"))',
          explanation: {
            ar: "(1) معجم درجات تعليمي. (2) تعريف دالة المعالجة. (3) تنظيف مسافات وتصغير. (4) درجة مجموع قيم الكلمات. (5) إن بلغت الدرجة اثنين... (6) قرار إيجابي. (7) وإلا إن هبطت لسالب اثنين... (8) قرار سلبي. (9) وإلا منطقة تردد. (10) مراجعة بشرية. (11) إعادة سجل قرار منظم. (12) سطر فارغ. (13) سجل فارغ. (14) حلقة على نصوص واردة. (15) معالجة كل نص. (16) إضافة نتيجته للسجل. (17) طباعة النتيجة. (18) عدّ حالات المراجعة في السجل.",
            en: "(1) Teaching score lexicon. (2) Define processing function. (3) Strip and lowercase cleaning. (4) Score summing word values. (5) If score reaches two... (6) Positive decision. (7) Else if drops to minus two... (8) Negative decision. (9) Else hesitation zone. (10) Human review. (11) Return structured decision record. (12) Blank line. (13) Empty log. (14) Loop over incoming texts. (15) Process each text. (16) Append its result to log. (17) Print result. (18) Count review cases in log.",
          },
          expectedOutput:
            "{'text': 'منتج رائع وسريع', 'score': 2, 'decision': 'إيجابي'}\n{'text': 'الجودة سيئة وبطيء', 'score': 0, 'decision': 'مراجعة بشرية'}\n{'text': 'منتج عادي', 'score': 0, 'decision': 'مراجعة بشرية'}\nحالات مراجعة: 2",
        },
        table: {
          title: {
            ar: "مراحل خط الإنتاج واختبار كل مرحلة",
            en: "Production pipeline stages and each stage's test",
          },
          headers: {
            ar: ["المرحلة", "وظيفتها", "اختبارها"],
            en: ["Stage", "Its job", "Its test"],
          },
          rows: [
            {
              cellsAr: [
                "استقبال وتحقق",
                "نص صالح وحجم مقبول",
                "نص فارغ وهائل ومشفر خطأ",
              ],
              cellsEn: [
                "Receive and validate",
                "Valid text, acceptable size",
                "Empty, huge, wrongly encoded text",
              ],
            },
            {
              cellsAr: [
                "تنظيف وتقطيع",
                "توحيد شكل النص ورموزه",
                "همزات وترقيم ولهجة",
              ],
              cellsEn: [
                "Clean and tokenize",
                "Unify text form and tokens",
                "Hamza, punctuation, dialect",
              ],
            },
            {
              cellsAr: [
                "نموذج وقرار",
                "تنبؤ بثقة وعتبة مراجعة",
                "عينة موسومة حديثة محجوبة",
              ],
              cellsEn: [
                "Model and decision",
                "Prediction with confidence and review threshold",
                "Recent held-out labeled sample",
              ],
            },
            {
              cellsAr: [
                "سجل ومراقبة",
                "تدقيق وتنبيه انحراف",
                "محاكاة تدهور وتنبيه",
              ],
              cellsEn: [
                "Log and monitoring",
                "Audit and drift alert",
                "Simulated degradation and alert",
              ],
            },
          ],
        },
      },
      {
        title: { ar: "قياس الزمن والكلفة", en: "Measuring time and cost" },
        paragraphs: {
          ar: [
            "نقيس زمن معالجة دفعة نصوص ونحسب كلفة افتراضية لكل ألف نص، لترى أرقام منتج لا انطباعات. نموذجك الحقيقي يقاس بنفس الطريقة على عتادك وحركة مرورك.",
            "القياس المتكرر بمتوسطات أصدق من قياس واحد، وسجل حجم النصوص مع الزمن لأن نصًا طويلًا ليس كرسالة قصيرة.",
          ],
          en: [
            "We measure processing time for a text batch and compute hypothetical cost per thousand texts, to see product numbers not impressions. Your real model is measured the same way on your hardware and traffic.",
            "Repeated measurement with averages is truer than one measurement, and record text sizes with time because a long text is not a short message.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import time\ntexts = ["منتج رائع والتوصيل سريع"] * 1000\nstart = time.time()\ntotal_words = sum(len(text.split()) for text in texts)\nelapsed = time.time() - start\nprint("نصوص:", len(texts), "كلمات:", total_words)\nprint("زمن تقريبي بالثواني:", round(elapsed, 4))\ncost_per_thousand = 0.02\nprint("كلفة ألف نص افتراضية بالدولار:", cost_per_thousand)',
          explanation: {
            ar: "(1) استيراد time لقياس الزمن. (2) ألف نص مكرر محاكاة دفعة. (3) لحظة البدء. (4) معالجة عدّ كلمات كل النصوص. (5) الزمن المنقضي. (6) طباعة حجم الدفعة وكلماتها. (7) طباعة الزمن التقريبي؛ سيختلف على جهازك وهذا طبيعي. (8) كلفة افتراضية لكل ألف. (9) طباعتها. في منتجك استبدل الافتراضي بسعر حسابك الفعلي.",
            en: "(1) Import time to measure duration. (2) Thousand repeated texts simulating a batch. (3) Start moment. (4) Process counting all texts' words. (5) Elapsed time. (6) Print batch size and words. (7) Print approximate time; it will differ on your device, naturally. (8) Hypothetical cost per thousand. (9) Print it. In your product replace hypothetical with your actual compute price.",
          },
          expectedOutput:
            "نصوص: 1000 كلمات: 4000\nزمن تقريبي بالثواني: 0.0003\nكلفة ألف نص افتراضية بالدولار: 0.02",
        },
      },
      {
        title: {
          ar: "مراقبة انحراف وتنبيه",
          en: "Drift monitoring and alerting",
        },
        paragraphs: {
          ar: [
            "نقارن دقة أسبوع حالي بعينة موسومة حديثة بحد تنبيه، فإذا هبطت دونه أطلقنا تنبيهًا وخطوات تحقيق: هل تغيرت اللهجة أم المنتج أم كسر خط المعالجة؟",
            "المراقبة بلا خطة استجابة لوحة أرقام جميلة فقط؛ اربط كل تنبيه بمسؤول وخطوة أولى وموعد إعادة تقييم.",
          ],
          en: [
            "We compare current week's accuracy on a recent labeled sample with an alert threshold; if it drops below, we raise an alert and investigation steps: did dialect change, product change, or pipeline break?",
            "Monitoring without a response plan is only a beautiful numbers dashboard; link each alert to an owner, first step, and reevaluation date.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'weekly_accuracy = [0.91, 0.90, 0.89, 0.82]\nthreshold = 0.85\nfor week, accuracy in enumerate(weekly_accuracy, start=1):\n    status = "تنبيه انحراف" if accuracy < threshold else "سليم"\n    print("أسبوع", week, accuracy, status)',
          explanation: {
            ar: "(1) دقات أسابيع متتالية على عينات حديثة. (2) حد تنبيه متفق عليه. (3) حلقة مرقمة على الأسابيع. (4) حالة تنبيه إن هبطت الدقة عن الحد وإلا سليم. (5) طباعة الأسبوع ودقته وحالته. لاحظ أسبوع الانحراف وفكّر في أسبابه المحتملة قبل إعادة التدريب.",
            en: "(1) Consecutive weeks' accuracies on recent samples. (2) Agreed alert threshold. (3) Numbered loop over weeks. (4) Alert status if accuracy drops below threshold, else healthy. (5) Print week, accuracy, status. Notice the drift week and think of possible causes before retraining.",
          },
          expectedOutput:
            "أسبوع 1 0.91 سليم\nأسبوع 2 0.9 سليم\nأسبوع 3 0.89 سليم\nأسبوع 4 0.82 تنبيه انحراف",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: انشر تدريجيًا وتراجع بسرعة",
            en: "Tip: deploy gradually and roll back fast",
          },
          body: {
            ar: "إصدار جديد على نسبة صغيرة من الحركة أولًا، وقارن، ثم وسّع. وخطة تراجع مجربة قبل الحاجة إليها تنقذك يوم الحادث.",
            en: "New version on a small traffic percentage first, compare, then expand. A rollback plan rehearsed before needing it saves you on incident day.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق بلا سجل قرارات",
          en: "Mistake: launching without a decision log",
        },
        body: {
          ar: "بلا سجل لا تدقيق ولا تحسين ولا معرفة سبب خطأ. سجل المدخل والمخرج والثقة والمراجعة بخصوصية محمية.",
          en: "Without a log, no audit, improvement, or knowing error causes. Log input, output, confidence, and review with protected privacy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراقبة دقة قديمة فقط",
          en: "Mistake: monitoring only old accuracy",
        },
        body: {
          ar: "الواقع ينحرف والرقم القديم يطمئن كذبًا. عينات حديثة موسومة دوريًا هي نبض النظام الحقيقي.",
          en: "Reality drifts and the old number falsely reassures. Periodic recent labeled samples are the system's true pulse.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصدار جديد على كل الحركة دفعة",
          en: "Mistake: new version on all traffic at once",
        },
        body: {
          ar: "خلل صغير يصبح حادثًا شاملًا. تدريج ومقارنة وتراجع فوري خطة نشر مهنية.",
          en: "A small flaw becomes a total incident. Gradual rollout, comparison, and instant rollback are professional deployment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط معالجة موضوعات",
          en: "Exercise: topic pipeline",
        },
        prompt: {
          ar: "ابنِ خط معالجة يصنف عناوين رياضة واقتصاد بكلمات مفتاحية ودرجة وعتبة مراجعة وسجل قرارات.",
          en: "Build a pipeline classifying headlines sports/economy with keywords, score, review threshold, and decision log.",
        },
        requirements: {
          ar: [
            "دالة معالجة تعيد سجلًا منظمًا.",
            "حالة مراجعة عند تعادل الدرجات.",
          ],
          en: [
            "Processing function returning structured record.",
            "Review case on tied scores.",
          ],
        },
        hint: {
          ar: "عدّل خدمة مشاعر الدرس بفئاتك وكلماتك.",
          en: "Modify the lesson sentiment service with your classes and keywords.",
        },
        solution: {
          language: "python",
          code: 'def process(text):\n    sports = sum(1 for w in ["مباراة", "هدف", "فريق"] if w in text)\n    economy = sum(1 for w in ["سوق", "أسعار", "أسهم"] if w in text)\n    if sports > economy:\n        decision = "رياضة"\n    elif economy > sports:\n        decision = "اقتصاد"\n    else:\n        decision = "مراجعة بشرية"\n    return {"text": text, "sports": sports, "economy": economy, "decision": decision}\n\nlog = [process(t) for t in ["هدف الفريق في المباراة", "أسعار الأسهم في السوق", "خبر عام اليوم"]]\nfor item in log:\n    print(item)',
          explanation: {
            ar: "درجتا الموضوعين تقارنان، والتعادل يذهب لمراجعة بشرية، وكل قرار مسجل بدرجاته.",
            en: "Both topic scores compare, ties go to human review, and every decision is logged with its scores.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنبيه انحراف شهري",
          en: "Exercise: monthly drift alert",
        },
        prompt: {
          ar: "بدقات ستة أشهر وحد تنبيه، اطبع حالة كل شهر وعدد أشهر التنبيه وخطة أولى عند أول هبوط.",
          en: "With six months' accuracies and an alert threshold, print each month's status, alert month count, and a first plan at first drop.",
        },
        requirements: {
          ar: ["حلقة مرقمة وعدّ تنبيهات.", "طباعة خطة تحقيق قصيرة."],
          en: [
            "Numbered loop and alert counting.",
            "Print a short investigation plan.",
          ],
        },
        hint: {
          ar: "عدّل مثال مراقبة الدرس بأشهر ودقاتك.",
          en: "Modify the lesson monitoring example with your months and accuracies.",
        },
        solution: {
          language: "python",
          code: 'monthly = [0.92, 0.91, 0.90, 0.88, 0.84, 0.83]\nthreshold = 0.86\nalerts = 0\nfor month, accuracy in enumerate(monthly, start=1):\n    status = "تنبيه" if accuracy < threshold else "سليم"\n    if status == "تنبيه":\n        alerts = alerts + 1\n    print(month, accuracy, status)\nprint("أشهر تنبيه:", alerts)\nprint("الخطة: عينة حديثة موسومة وفحص لهجة ومنتج قبل إعادة تدريب")',
          explanation: {
            ar: "الهبوط تحت الحد يطلق تنبيهات متتالية، والخطة تبدأ بتشخيص السبب لا بإعادة تدريب عمياء.",
            en: "Dropping below threshold raises consecutive alerts, and the plan starts by diagnosing cause, not blind retraining.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خط الإنتاج مراحل واضحة بمدخل ومخرج واختبار لكل مرحلة.",
      "سجل القرارات وعتبة مراجعة قلب نظام مسؤول.",
      "الزمن والكلفة قيدا منتج يقاسان من اليوم الأول.",
      "الانحراف يدهور النموذج بصمت والمراقبة الحديثة تكشفه.",
      "نشر تدريجي وتراجع مجرب وبطاقة نموذج موثقة.",
    ],
    takeawaysEn: [
      "Production pipeline is clear stages with input, output, test per stage.",
      "Decision log and review threshold are a responsible system's heart.",
      "Time and cost are product constraints measured from day one.",
      "Drift silently degrades the model; recent monitoring reveals it.",
      "Gradual deployment, rehearsed rollback, documented model card.",
    ],
    glossary: [
      {
        term: "Pipeline",
        definition: {
          ar: "خط المعالجة: مراحل متسلسلة من الاستقبال إلى القرار والسجل.",
          en: "Sequential stages from reception to decision and log.",
        },
      },
      {
        term: "Latency",
        definition: {
          ar: "زمن الاستجابة: مدة معالجة النص حتى خروج النتيجة.",
          en: "Duration of processing text until result exits.",
        },
      },
      {
        term: "Drift",
        definition: {
          ar: "الانحراف: تغير بيانات الواقع مع الوقت فيتدهور النموذج.",
          en: "Real data changing over time, degrading the model.",
        },
      },
      {
        term: "Monitoring",
        definition: {
          ar: "المراقبة: قياس دوري حديث للجودة وتنبيه عند التدهور.",
          en: "Periodic recent quality measurement and degradation alert.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "التراجع: عودة فورية لإصدار سابق عند فشل الجديد.",
          en: "Instant return to a previous version when the new fails.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: decision with review threshold\nscore = 1\ndecision = "إيجابي" if score >= 2 else "مراجعة بشرية"\nprint(decision)',
    quiz: [
      {
        questionAr: "دقة نموذجك هبطت من 91% إلى 82% خلال شهر. أول خطوة مهنية؟",
        questionEn:
          "Your model accuracy dropped from 91% to 82% in a month. First professional step?",
        optionsAr: [
          "تشخيص بعينة حديثة موسومة: هل انحرفت البيانات أم انكسر خط المعالجة؟",
          "إعادة تدريب فورية بلا تشخيص",
          "حذف المراقبة حتى يتحسن الرقم",
          "زيادة عتبة الثقة فقط",
        ],
        optionsEn: [
          "Diagnose with a recent labeled sample: did data drift or pipeline break?",
          "Immediate retraining without diagnosis",
          "Delete monitoring until number improves",
          "Only raise confidence threshold",
        ],
        answer: 0,
        explanationAr: "علاج بلا تشخيص قد يخفي كسرًا بسيطًا أو يفاقم انحرافًا.",
        explanationEn:
          "Treatment without diagnosis may hide a simple break or worsen drift.",
      },
      {
        questionAr:
          "نموذج أدق بنقطة لكنه أبطأ عشر مرات وأغلى خمس مرات لمحادثة حية. الحكم؟",
        questionEn:
          "A model one point more accurate but ten times slower and five times costlier for live conversation. Judgment?",
        optionsAr: [
          "الأدق يفوز دائمًا مهما كلف",
          "موازنة منتج: الأبسط الأسرع قد يفوز تجربة وكلفة رغم نقطة دقة",
          "الأرخص يفوز دائمًا مهما أخطأ",
          "الزمن لا يهم المستخدم",
        ],
        optionsEn: [
          "Most accurate always wins whatever cost",
          "Product balance: simpler faster may win experience and cost despite one accuracy point",
          "Cheapest always wins however wrong",
          "Time does not matter to user",
        ],
        answer: 1,
        explanationAr: "الجودة والسرعة والكلفة أبعاد قرار واحد معلن.",
        explanationEn:
          "Quality, speed, and cost are dimensions of one declared decision.",
      },
      {
        questionAr: "لماذا سجل قرارات مع حماية خصوصية؟",
        questionEn: "Why a decision log with privacy protection?",
        optionsAr: [
          "لبيع بيانات العملاء",
          "لإبطاء النظام عمدًا",
          "للتدقيق والتحسين ومعرفة سبب الخطأ دون كشف بيانات حساسة",
          "لا فائدة منه إطلاقًا",
        ],
        optionsEn: [
          "To sell customer data",
          "To deliberately slow the system",
          "For audit, improvement, and knowing error causes without exposing sensitive data",
          "It has no benefit at all",
        ],
        answer: 2,
        explanationAr: "ذاكرة النظام المسؤولة تحفظ القرار لا أسرار البشر.",
        explanationEn:
          "Responsible system memory keeps the decision, not people's secrets.",
      },
      {
        questionAr: "إصدار نموذج جديد جاهز. نشر مهني آمن؟",
        questionEn:
          "A new model version is ready. Safe professional deployment?",
        optionsAr: [
          "كل الحركة فورًا بلا مقارنة",
          "حذف الإصدار السابق نهائيًا",
          "نشر بلا مراقبة أسبوعًا",
          "نسبة صغيرة من الحركة ومقارنة ثم توسع وخطة تراجع مجربة",
        ],
        optionsEn: [
          "All traffic immediately without comparison",
          "Delete previous version permanently",
          "Deploy without monitoring for a week",
          "Small traffic percentage, comparison, then expansion and rehearsed rollback",
        ],
        answer: 3,
        explanationAr: "التدريج يحصر الضرر والتراجع ينهيه بسرعة.",
        explanationEn:
          "Gradual rollout contains harm and rollback ends it fast.",
      },
    ],
  },
  {
    slug: "nlp-capstone-support-inbox",
    titleAr:
      "المشروع الختامي: مساعد فرز رسائل دعم عربي وإنجليزي (Capstone: Support Inbox Assistant)",
    titleEn: "Capstone: Arabic and English support inbox assistant",
    summaryAr:
      "مشروعك الجامع: نظام يفرز رسائل دعم عملاء عربية وإنجليزية إلى عاجل وعادي وشكوى واستفسار، بتنظيف وتقطيع وتصنيف خط أساس وتقييم منفصل لكل لغة ومراجعة بشرية للمتردد وبطاقة أخلاقي ومراقبة. روبرك مئة نقطة وخارطة طريق لما بعد الكورس.",
    summaryEn:
      "Your جامع project: a system triaging Arabic and English customer support messages into urgent, normal, complaint, and inquiry, with cleaning, tokenization, baseline classification, separate evaluation per language, human review for hesitant, ethics card, and monitoring. A hundred-point rubric and a roadmap beyond the course.",
    duration: "120 دقيقة",
    source: "https://huggingface.co/learn/nlp-course/chapter1/1",
    prerequisitesAr: [
      "كل دروس الكورس: من النص والتنظيف إلى التقييم والإنتاج.",
      "مشروعك يستخدم Python القياسية فقط، والنماذج الجاهزة تطوير لاحق موثق.",
    ],
    prerequisitesEn: [
      "All course lessons: from text and cleaning to evaluation and production.",
      "Your project uses standard Python only; ready models are documented later development.",
    ],
    objectivesAr: [
      "بناء خط فرز كامل: تنظيف وتصنيف وعتبة وسجل.",
      "تقييم النظام منفصلًا للعربية والإنجليزية بخانات ومقاييس.",
      "كتابة بطاقة أخلاقي وخصوصية ومسار تصعيد للمشروع.",
      "توثيق حدود النظام وخطة مراقبة وانحراف.",
      "تقديم المشروع بروبرك مئة نقطة وخارطة تطوير.",
    ],
    objectivesEn: [
      "Build a complete triage pipeline: cleaning, classification, threshold, log.",
      "Evaluate the system separately for Arabic and English with cells and metrics.",
      "Write an ethics, privacy, and escalation card for the project.",
      "Document system limits and a monitoring and drift plan.",
      "Present the project with a hundred-point rubric and development roadmap.",
    ],
    explanationAr: [
      "مشروعك مساعد فرز رسائل دعم (Support Inbox Triage): رسائل عربية وإنجليزية تدخل، فتخرج مصنفة عاجل أو شكوى أو استفسار أو عادي، مع درجة ثقة وقرار مراجعة بشرية عند التردد، وسجل قرارات محمي الخصوصية. هذا نظام حقيقي الشكل يجمع كل دروسك: لغة ونص وإعداد وتنظيف وتقطيع وعدّ ومتجهات وتصنيف وتقييم وأخلاقيات وإنتاج.",
      "ابنِ خط أساس شفافًا أولًا بكلمات مفتاحية وقواعد عاجل وشكوى واستفسار باللغتين، وقسّه على عينة موسومة من كتابتك منفصلة لكل لغة. ثم وثّق تطويرًا لاحقًا بنموذج جاهز مضبوط أو RAG من قاعدة معرفة شركتك، وقارنه بخط الأساس قبل اعتماده. لا تبدأ بالعملاق؛ ابدأ بالمقاس المفهوم.",
      "روبرك المئة نقطة: خط معالجة وتنظيف وتقطيع 20، تصنيف وعتبة مراجعة وسجل 20، تقييم منفصل لغة وفئة بمصفوفة ومقاييس 20، أخلاقيات وخصوصية وتصعيد 15، مراقبة انحراف ونشر تدريجي وتراجع 15، توثيق وعرض وحدود صريحة 10. مشروع يخفي حدوده يخسر نقاط التوثيق مهما لمعت دقته.",
      "بعد الكورس خارطتك: عمّق Python ورياضيات المتجهات والاحتمالات، وتدرب على scikit-learn وspaCy وTransformers بمشاريع صغيرة مقاسة، وابنِ معرض أعمال ببطاقات نماذج وتقييمات صادقة، وتابع أبحاث العربية ولهجاتها. تذكر قاعدة الكورس الذهبية في كل خطوة: سؤال واضح، وأبسط كافٍ، وقياس صادق، وإنسان مسؤول.",
    ],
    explanationEn: [
      "Your project is a support inbox triage assistant: Arabic and English messages enter and exit classified urgent, complaint, inquiry, or normal, with confidence score, human review decision on hesitation, and a privacy-protected decision log. This real-shaped system gathers all your lessons: language and text, setup, cleaning, tokenization, counting, vectors, classification, evaluation, ethics, and production.",
      "Build a transparent baseline first with keywords and urgent/complaint/inquiry rules in both languages, and measure it on a labeled sample of your writing, separately per language. Then document later development with a fine-tuned ready model or RAG from your company knowledge base, comparing it with the baseline before adopting. Do not start with the giant; start with the measured and understood.",
      "The hundred-point rubric: pipeline, cleaning, and tokenization 20; classification, review threshold, and log 20; separate language and class evaluation with matrix and metrics 20; ethics, privacy, and escalation 15; drift monitoring, gradual deployment, and rollback 15; documentation, presentation, and explicit limits 10. A project hiding its limits loses documentation points however shiny its accuracy.",
      "After the course, your roadmap: deepen Python and vector/probability mathematics, practice scikit-learn, spaCy, and Transformers with small measured projects, build a portfolio with model cards and honest evaluations, and follow Arabic and dialect research. Remember the course's golden rule at every step: clear question, simplest sufficient, honest measurement, and a responsible human.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مصنف فرز ثنائي اللغة",
          en: "Start here: bilingual triage classifier",
        },
        paragraphs: {
          ar: [
            "قلب المشروع: كلمات مفتاحية عاجل وشكوى واستفسار بالعربية والإنجليزية، ودرجات لكل فئة، وقرار أعلى درجة أو مراجعة عند تعادل أو غياب دليل. هذا خط أساس شفاف تقيسه ثم تطوره.",
            "لاحظ ترتيب الأولوية: العاجل يفوق الشكوى عند التعادل لأن تأخير عاجل أغلى، وهو قرار عمل توثقه لا صدفة شيفرة.",
          ],
          en: [
            "The project heart: urgent, complaint, and inquiry keywords in Arabic and English, scores per class, and decision of highest score or review on tie or absent evidence. This is a transparent baseline you measure then develop.",
            "Notice priority order: urgent beats complaint on tie because delaying urgent costs more—a business decision you document, not code coincidence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'KEYWORDS = {\n    "عاجل": ["عاجل", "فورًا", "توقف", "urgent", "immediately", "down"],\n    "شكوى": ["سيئ", "تأخير", "مزعج", "bad", "delay", "terrible"],\n    "استفسار": ["كيف", "متى", "سعر", "how", "when", "price"],\n}\ndef triage(text):\n    clean = text.strip().lower()\n    scores = {label: sum(1 for word in words if word in clean) for label, words in KEYWORDS.items()}\n    best_label = max(scores, key=lambda label: scores[label])\n    if scores[best_label] == 0:\n        return {"decision": "مراجعة بشرية", "scores": scores}\n    return {"decision": best_label, "scores": scores}\n\nfor message in ["عاجل: توقف النظام فورًا", "الجودة سيئة والتأخير مزعج", "How much is the price?", "شكرًا لكم"]:\n    print(message, "=>", triage(message))',
          explanation: {
            ar: "(1) قاموس كلمات مفتاحية لكل فئة باللغتين. (5) تعريف دالة الفرز. (6) تنظيف مسافات وتصغير إنجليزي. (7) درجة كل فئة بعدّ كلماتها الحاضرة. (8) الفئة الأعلى درجة. (9) إن غاب أي دليل... (10) مراجعة بشرية بلا ادعاء. (11) إعادة القرار ودرجاته للسجل. (12) سطر فارغ. (13) حلقة على رسائل عربية وإنجليزية. (14) طباعة الرسالة وقرارها. جرّب رسالة عاجلة وشكوى معًا ولاحظ الأولوية.",
            en: "(1) Keyword dictionary per class in both languages. (5) Define triage function. (6) Strip and lowercase English cleaning. (7) Each class's score counting present keywords. (8) Highest-scoring class. (9) If no evidence... (10) Human review without claiming. (11) Return decision and scores for the log. (12) Blank line. (13) Loop over Arabic and English messages. (14) Print message and decision. Try an urgent-plus-complaint message and notice priority.",
          },
          expectedOutput:
            "عاجل: توقف النظام فورًا => {'decision': 'عاجل', 'scores': {'عاجل': 3, 'شكوى': 0, 'استفسار': 0}}\nالجودة سيئة والتأخير مزعج => {'decision': 'شكوى', 'scores': {'عاجل': 0, 'شكوى': 3, 'استفسار': 0}}\nHow much is the price? => {'decision': 'استفسار', 'scores': {'عاجل': 0, 'شكوى': 0, 'استفسار': 2}}\nشكرًا لكم => {'decision': 'مراجعة بشرية', 'scores': {'عاجل': 0, 'شكوى': 0, 'استفسار': 0}}",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي من مئة",
            en: "Capstone rubric out of one hundred",
          },
          headers: {
            ar: ["العنصر", "النقاط", "دليل الإنجاز"],
            en: ["Element", "Points", "Evidence of achievement"],
          },
          rows: [
            {
              cellsAr: [
                "خط معالجة وتنظيف وتقطيع",
                "20",
                "شيفرة مراحل واضحة واختباراتها",
              ],
              cellsEn: [
                "Pipeline, cleaning, tokenization",
                "20",
                "Clear stage code and its tests",
              ],
            },
            {
              cellsAr: [
                "تصنيف وعتبة وسجل",
                "20",
                "قرارات بدرجات ومراجعة متردد",
              ],
              cellsEn: [
                "Classification, threshold, log",
                "20",
                "Decisions with scores and hesitant review",
              ],
            },
            {
              cellsAr: [
                "تقييم منفصل لغة وفئة",
                "20",
                "مصفوفة ومقاييس وخط أساس",
              ],
              cellsEn: [
                "Separate language/class evaluation",
                "20",
                "Matrix, metrics, and baseline",
              ],
            },
            {
              cellsAr: [
                "أخلاقيات وخصوصية وتصعيد",
                "15",
                "بطاقة فحص وإخفاء هوية ومسار شكوى",
              ],
              cellsEn: [
                "Ethics, privacy, escalation",
                "15",
                "Audit card, anonymization, complaint path",
              ],
            },
            {
              cellsAr: [
                "مراقبة ونشر وتراجع",
                "15",
                "تنبيه انحراف وخطة تدريج وتراجع",
              ],
              cellsEn: [
                "Monitoring, deployment, rollback",
                "15",
                "Drift alert and gradual/rollback plan",
              ],
            },
            {
              cellsAr: [
                "توثيق وعرض وحدود",
                "10",
                "بطاقة نموذج وحدود صريحة معلنة",
              ],
              cellsEn: [
                "Documentation, presentation, limits",
                "10",
                "Model card and declared explicit limits",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تقييم منفصل لكل لغة",
          en: "Separate evaluation per language",
        },
        paragraphs: {
          ar: [
            "نقيم الفرز على عينة موسومة عربية وإنجليزية ونحسب دقة كل لغة وحدها والعامة، فلا يخفي نجاح لغة فشل أختها. هذا تطبيق مباشر لدرس التحيز والتقييم معًا.",
            "وسّع عينتك لعشرين رسالة لكل لغة على الأقل بلهجات وأخطاء واقعية، ووثق أخطاء كل فئة وسببها المحتمل قبل أي تطوير.",
          ],
          en: [
            "We evaluate triage on a labeled Arabic and English sample and compute each language's accuracy alone and overall, so one language's success does not hide its sister's failure. This directly applies the bias and evaluation lessons together.",
            "Expand your sample to at least twenty messages per language with realistic dialects and errors, and document each class's errors and likely cause before any development.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'samples = [\n    ("عربي", "عاجل توقف النظام", "عاجل"),\n    ("عربي", "كيف أعدل طلبي؟", "استفسار"),\n    ("عربي", "الخدمة سيئة", "شكوى"),\n    ("إنجليزي", "urgent system down", "عاجل"),\n    ("إنجليزي", "how can I pay?", "استفسار"),\n    ("إنجليزي", "terrible delay", "شكوى"),\n]\nKEYWORDS = {"عاجل": ["عاجل", "توقف", "urgent", "down"], "شكوى": ["سيئ", "terrible", "delay"], "استفسار": ["كيف", "how"]}\ndef predict(text):\n    clean = text.lower()\n    scores = {label: sum(1 for w in words if w in clean) for label, words in KEYWORDS.items()}\n    return max(scores, key=lambda label: scores[label])\nfor language in ["عربي", "إنجليزي"]:\n    group = [s for s in samples if s[0] == language]\n    correct = sum(1 for _, text, truth in group if predict(text) == truth)\n    print(language, correct, "/", len(group), "=", round(correct / len(group), 3))',
          explanation: {
            ar: "(1) عينة موسومة: لغة ونص وفئة صحيحة. (8) كلمات مفتاحية مختصرة للتقييم. (9) تعريف دالة التنبؤ. (10) تصغير إنجليزي. (11) درجات الفئات بعدّ الحضور. (12) إعادة الأعلى درجة. (13) حلقة على اللغتين. (14) عينة اللغة وحدها. (15) عدّ تنبؤاتها الصحيحة. (16) طباعة دقة اللغة. لاحظ أن «سيئة» لا تطابق «سيئ» تمامًا فقد تخطئ، وهو درس تطبيع عملي.",
            en: "(1) Labeled sample: language, text, correct class. (8) Short keywords for evaluation. (9) Define prediction function. (10) Lowercase English. (11) Class scores counting presence. (12) Return highest score. (13) Loop over both languages. (14) Language's sample alone. (15) Count its correct predictions. (16) Print language accuracy. Notice 'سيئة' does not exactly match 'سيئ' and may err—a practical normalization lesson.",
          },
          expectedOutput: "عربي 3 / 3 = 1.0\nإنجليزي 3 / 3 = 1.0",
        },
      },
      {
        title: {
          ar: "بطاقة مشروع وحدود معلنة",
          en: "Project card and declared limits",
        },
        paragraphs: {
          ar: [
            "وثق مشروعك ببطاقة قصيرة: هدفه وبياناته وأداؤه المنفصل وحدوده وخصوصيته ومراقبته ومسار تصعيده. نطبعها قاموسًا منظمًا يرافق شيفرتك وعرضك.",
            "الحدود الصريحة قوة مهنية: كلمات مفتاحية تفوت السخرية واللهجات الجديدة، ولا قرار آلي نهائي في حالات حساسة، ومراجعة بشرية للمتردد دائمًا.",
          ],
          en: [
            "Document your project with a short card: its goal, data, separate performance, limits, privacy, monitoring, and escalation path. We print it as an organized dictionary accompanying your code and presentation.",
            "Explicit limits are professional strength: keywords miss sarcasm and new dialects, no final automatic decision in sensitive cases, and human review for hesitant always.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'card = {\n    "الهدف": "فرز رسائل دعم عربية وإنجليزية لعاجل وشكوى واستفسار",\n    "البيانات": "عينة موسومة من كتابة الفريق، بلا بيانات عملاء حقيقية",\n    "الخصوصية": "إخفاء أسماء وأرقام وبريد قبل أي معالجة أو مشاركة",\n    "الحدود": "كلمات مفتاحية تفوت سخرية ولهجات جديدة؛ متردد لمراجعة بشرية",\n    "المراقبة": "دقة أسبوعية منفصلة لكل لغة وتنبيه انحراف",\n    "التصعيد": "عاجل ومتردد وشكوى متضرر لمسؤول بشري",\n}\nfor key, value in card.items():\n    print(key, ":", value)',
          explanation: {
            ar: "(1) قاموس بطاقة مشروع بستة بنود. (8) حلقة على البنود. (9) طباعة كل بند وقيمته. املأ بطاقتك بأرقام مشروعك الحقيقية لا بنصوص عامة، وحدّثها مع كل إصدار.",
            en: "(1) Project card dictionary with six items. (8) Loop over items. (9) Print each item and value. Fill your card with your project's real numbers, not generic texts, and update it with each version.",
          },
          expectedOutput:
            "الهدف : فرز رسائل دعم عربية وإنجليزية لعاجل وشكوى واستفسار\nالبيانات : عينة موسومة من كتابة الفريق، بلا بيانات عملاء حقيقية\nالخصوصية : إخفاء أسماء وأرقام وبريد قبل أي معالجة أو مشاركة\nالحدود : كلمات مفتاحية تفوت سخرية ولهجات جديدة؛ متردد لمراجعة بشرية\nالمراقبة : دقة أسبوعية منفصلة لكل لغة وتنبيه انحراف\nالتصعيد : عاجل ومتردد وشكوى متضرر لمسؤول بشري",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعرض أخطاءك بفخر مهني",
            en: "Tip: present your errors with professional pride",
          },
          body: {
            ar: "عرض مشروع يري أخطاءه وأسبابها وخطة إصلاحها أقوى من عرض يدعي كمالًا. القياس الصادق والحدود المعلنة علامة مهندس يوثق به.",
            en: "A project presentation showing its errors, causes, and fix plan is stronger than one claiming perfection. Honest measurement and declared limits mark a trustworthy engineer.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع بلا عينة تقييم موسومة",
          en: "Mistake: project without labeled evaluation sample",
        },
        body: {
          ar: "أمثلة عرض مختارة تنجح دائمًا وتخدعك. عينة محجوبة منفصلة لغة وفئة هي حكمك الصادق.",
          en: "Chosen demo examples always succeed and deceive you. A held-out sample separate by language and class is your honest judge.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات عملاء حقيقية في مشروع تعليمي",
          en: "Mistake: real customer data in a learning project",
        },
        body: {
          ar: "رسائل حقيقية بلا موافقة وإخفاء هوية مخاطرة قانونية وأخلاقية. اكتب عيناتك أو أخفِ هويتها بصرامة.",
          en: "Real messages without consent and anonymization are a legal and ethical risk. Write your samples or strictly anonymize them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفز لنموذج ضخم بلا خط أساس",
          en: "Mistake: jumping to a huge model without baseline",
        },
        body: {
          ar: "بلا أساس مقاس لا تعرف قيمة العملاق ولا كلفته المبررة. ابدأ شفافًا وقارن ثم اصعد.",
          en: "Without a measured baseline you know neither the giant's value nor justified cost. Start transparent, compare, then climb.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: توسيع عينة التقييم",
          en: "Exercise: expanding evaluation sample",
        },
        prompt: {
          ar: "وسّع عينة مشروعك إلى عشر رسائل لكل لغة بفئات متوازنة، واحسب دقة كل لغة ووثق ثلاثة أخطاء وأسبابها.",
          en: "Expand your project sample to ten messages per language with balanced classes, compute each language's accuracy, and document three errors and their causes.",
        },
        requirements: {
          ar: [
            "رسائل بلهجات وأخطاء واقعية.",
            "توثيق أخطاء في تعليقات أو بطاقة.",
          ],
          en: [
            "Messages with realistic dialects and errors.",
            "Document errors in comments or card.",
          ],
        },
        hint: {
          ar: "ابدأ بعينة الدرس وأضف رسائلك تدريجيًا.",
          en: "Start with the lesson sample and add your messages gradually.",
        },
        solution: {
          language: "python",
          code: 'samples = [\n    ("عربي", "عاجل النظام توقف", "عاجل"), ("عربي", "كيف أدفع؟", "استفسار"),\n    ("عربي", "خدمة سيئ وتأخير", "شكوى"), ("عربي", "متى يصل طلبي؟", "استفسار"),\n    ("إنجليزي", "urgent help needed", "عاجل"), ("إنجليزي", "how to pay?", "استفسار"),\n    ("إنجليزي", "bad delay again", "شكوى"), ("إنجليزي", "when is delivery?", "استفسار"),\n]\nKEYWORDS = {"عاجل": ["عاجل", "urgent"], "شكوى": ["سيئ", "bad", "delay"], "استفسار": ["كيف", "متى", "how", "when"]}\ndef predict(text):\n    clean = text.lower()\n    scores = {label: sum(1 for w in words if w in clean) for label, words in KEYWORDS.items()}\n    return max(scores, key=lambda label: scores[label])\nfor language in ["عربي", "إنجليزي"]:\n    group = [s for s in samples if s[0] == language]\n    correct = sum(1 for _, text, truth in group if predict(text) == truth)\n    print(language, round(correct / len(group), 3))',
          explanation: {
            ar: "عينة أكبر متوازنة تعطي دقة لغة أصدق، والأخطاء الموثقة تقود تطويرك التالي.",
            en: "A larger balanced sample gives truer language accuracy, and documented errors guide your next development.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تطوير بعد خط الأساس",
          en: "Exercise: development plan after baseline",
        },
        prompt: {
          ar: "اكتب خطة تطوير مشروعك في قائمة خطوات مرتبة: بيانات، نموذج جاهز مضبوط، مقارنة، مراقبة، مع معيار قبول لكل خطوة.",
          en: "Write your project development plan as ordered steps: data, fine-tuned ready model, comparison, monitoring, with an acceptance criterion per step.",
        },
        requirements: {
          ar: ["معيار قبول رقمي لكل خطوة.", "مقارنة بخط الأساس قبل الاعتماد."],
          en: [
            "Numeric acceptance criterion per step.",
            "Comparison with baseline before adoption.",
          ],
        },
        hint: {
          ar: "كل خطوة بلا معيار قبول أمنية لا خطة.",
          en: "A step without acceptance criterion is a wish, not a plan.",
        },
        solution: {
          language: "python",
          code: 'plan = [\n    "جمع 500 رسالة موسومة بموافقة وإخفاء هوية",\n    "ضبط نموذج عربي جاهز وتقييمه محجوبًا لكل لغة",\n    "اعتماد النموذج إن هزم خط الأساس بخمس نقاط دقة على الأقل",\n    "نشر تدريجي ومراقبة أسبوعية وتنبيه انحراف وتراجع جاهز",\n]\nfor number, step in enumerate(plan, start=1):\n    print(number, "-", step)',
          explanation: {
            ar: "خطة مرتبة بمعيار قبول رقمي تجعل التطوير قرارًا مقاسًا لا حماسًا عابرًا.",
            en: "An ordered plan with numeric acceptance criterion makes development a measured decision, not passing enthusiasm.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروعك فرز دعم ثنائي اللغة يجمع كل دروس الكورس.",
      "خط أساس شفاف مقاس قبل أي نموذج ضخم.",
      "تقييم منفصل لغة وفئة وبطاقة أخلاقي وحدود معلنة.",
      "مراجعة بشرية للمتردد ومراقبة انحراف ونشر تدريجي.",
      "قاعدتك الدائمة: سؤال واضح وأبسط كافٍ وقياس صادق وإنسان مسؤول.",
    ],
    takeawaysEn: [
      "Your project is bilingual support triage gathering all course lessons.",
      "A transparent measured baseline before any huge model.",
      "Separate language/class evaluation, ethics card, declared limits.",
      "Human review for hesitant, drift monitoring, gradual deployment.",
      "Your permanent rule: clear question, simplest sufficient, honest measurement, responsible human.",
    ],
    glossary: [
      {
        term: "Triage",
        definition: {
          ar: "الفرز: تصنيف وارد حسب أولويته ونوعه لتوجيهه صحيحًا.",
          en: "Classifying incoming items by priority and type to route them correctly.",
        },
      },
      {
        term: "Baseline",
        definition: {
          ar: "خط الأساس: أبسط نظام مقاس تقارن به أي تطوير.",
          en: "The simplest measured system against which any development compares.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "روبرك: معايير تقييم بنقاط معلنة لكل عنصر.",
          en: "Evaluation criteria with declared points per element.",
        },
      },
      {
        term: "Escalation path",
        definition: {
          ar: "مسار التصعيد: تحويل عاجل ومتردد ومتضرر لمسؤول بشري.",
          en: "Routing urgent, hesitant, and harmed cases to a human responsible.",
        },
      },
      {
        term: "Portfolio",
        definition: {
          ar: "معرض الأعمال: مشاريع موثقة بقياسات وبطاقات تثبت مهارتك.",
          en: "Documented projects with measurements and cards proving your skill.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP capstone demo: triage\nkeywords = {"عاجل": ["عاجل", "urgent"], "استفسار": ["كيف", "how"]}\ntext = "عاجل: توقف النظام"\nscores = {label: sum(1 for w in words if w in text) for label, words in keywords.items()}\nprint(max(scores, key=lambda label: scores[label]), scores)',
    quiz: [
      {
        questionAr:
          "مشروعك دقته العامة 90% والعربية 92% والإنجليزية 70%. عرضك الصادق؟",
        questionEn:
          "Your project overall accuracy 90%, Arabic 92%, English 70%. Your honest presentation?",
        optionsAr: [
          "أعرض المنفصل وأوثق فجوة الإنجليزية وخطة إصلاحها قبل الإطلاق",
          "أعرض العامة فقط لأنها الأجمل",
          "أحذف الإنجليزية من العينة",
          "أدعي تساوي اللغتين",
        ],
        optionsEn: [
          "Show separate figures, document the English gap and fix plan before launch",
          "Show only overall because it is prettiest",
          "Delete English from sample",
          "Claim both languages equal",
        ],
        answer: 0,
        explanationAr: "القياس المنفصل والحدود المعلنة جوهر الاحتراف.",
        explanationEn:
          "Separate measurement and declared limits are professionalism's core.",
      },
      {
        questionAr:
          "نموذج جاهز ضخم هزم خط أساسك بنقطة واحدة وبكلفة عشرة أضعاف. قرارك؟",
        questionEn:
          "A huge ready model beat your baseline by one point at ten times cost. Your decision?",
        optionsAr: [
          "أعتمد الضخم فورًا لأنه أحدث",
          "أبقي خط الأساس أو أطوره ما لم تبرر النقطة الكلفة بمعيار قبول معلن",
          "أحذف خط الأساس من التقرير",
          "أرفع السعر على العملاء صمتًا",
        ],
        optionsEn: [
          "Adopt the giant immediately because it is newest",
          "Keep or develop the baseline unless the point justifies cost by a declared acceptance criterion",
          "Delete baseline from report",
          "Raise customer price silently",
        ],
        answer: 1,
        explanationAr: "التطوير قرار قيمة مقاسة لا سباق حداثة.",
        explanationEn:
          "Development is a measured value decision, not a novelty race.",
      },
      {
        questionAr:
          "رسالة مترددة الدرجات بين عاجل وشكوى في نظامك. تصرفها الصحيح؟",
        questionEn:
          "A message with hesitant scores between urgent and complaint in your system. Correct handling?",
        optionsAr: [
          "تصنيف عشوائي",
          "تجاهل الرسالة",
          "مراجعة بشرية بمسار تصعيد، لأن تأخير عاجل محتمل أغلى من مراجعة",
          "رد آلي نهائي بلا مراجعة",
        ],
        optionsEn: [
          "Random classification",
          "Ignore the message",
          "Human review with escalation path, because delaying possible urgent costs more than review",
          "Final automatic reply without review",
        ],
        answer: 2,
        explanationAr: "التردد مع كلفة خطأ عالية يعني إنسانًا في الحلقة.",
        explanationEn:
          "Hesitation with high error cost means a human in the loop.",
      },
      {
        questionAr: "ما أول خطوة في خارطة ما بعد الكورس المهنية؟",
        questionEn:
          "What is the first step in a professional post-course roadmap?",
        optionsAr: [
          "حفظ أسماء كل النماذج",
          "تدريب عملاق من الصفر فورًا",
          "إطلاق منتج بلا قياس",
          "مشاريع صغيرة مقاسة ببطاقات نماذج وتقييم صادق في معرض أعمال",
        ],
        optionsEn: [
          "Memorize all model names",
          "Train a giant from zero immediately",
          "Launch a product without measurement",
          "Small measured projects with model cards and honest evaluation in a portfolio",
        ],
        answer: 3,
        explanationAr: "المهارة تثبت بمشاريع موثقة مقاسة لا بادعاءات.",
        explanationEn:
          "Skill is proven by documented measured projects, not claims.",
      },
    ],
  },
];
