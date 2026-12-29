import type { CourseLesson } from "@/data/course-types";

export const nlpUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "nlp-pretrained-models-huggingface",
    titleAr:
      "استخدام نماذج جاهزة: خط أنابيب Hugging Face (Using Pretrained Models)",
    titleEn: "Using pretrained models: the Hugging Face pipeline",
    summaryAr:
      "لا تدرب من الصفر ما دربه غيرك: نماذج جاهزة مدربة مسبقًا تستدعيها بأسطر قليلة عبر مكتبة Transformers وخط الأنابيب. تتعلم اختيار نموذج لمهمتك ولغتك، وقراءة بطاقته وحدوده وترخيصه، وتجرب واجهة خط أنابيب محاكاة بيدك قبل التثبيت الفعلي.",
    summaryEn:
      "Do not train from zero what others trained: ready pretrained models you call in few lines via the Transformers library and pipeline. You learn choosing a model for your task and language, reading its card, limits, and license, and try a simulated pipeline interface by hand before actual installation.",
    duration: "60 دقيقة",
    source: "https://huggingface.co/docs/transformers/pipeline_tutorial",
    prerequisitesAr: [
      "الدرس السابق: محولات وتدريب مسبق وضبط دقيق.",
      "تعرف pip والبيئة الافتراضية والدوال والقواميس.",
    ],
    prerequisitesEn: [
      "Previous lesson: transformers, pretraining, and fine-tuning.",
      "You know pip, virtual environments, functions, and dictionaries.",
    ],
    objectivesAr: [
      "شرح خط الأنابيب: مهمة ونموذج ومقطع في استدعاء واحد.",
      "اختيار نموذج جاهز بمهمته ولغته وحجمه وترخيصه.",
      "قراءة بطاقة نموذج: بياناته وتقييمه وحدوده.",
      "محاكاة واجهة pipeline ونتائجها بدرجات ثقة.",
      "معرفة كلفة التحميل والحساب والخصوصية عند الاستخدام.",
    ],
    objectivesEn: [
      "Explain the pipeline: task, model, and tokenizer in one call.",
      "Choose a ready model by task, language, size, and license.",
      "Read a model card: its data, evaluation, and limits.",
      "Simulate the pipeline interface and its results with confidence scores.",
      "Know download, compute, and privacy costs when using models.",
    ],
    explanationAr: [
      "منصة Hugging Face مكتبة مجتمعية ضخمة للنماذج الجاهزة، ومكتبتها Transformers تشغلها، وخط الأنابيب (Pipeline) واجهة مختصرة: تسمي المهمة فيجهز النموذج والمقطع والمعالجة ويعيد نتيجة منظمة. تثبيتها في بيئتك الافتراضية بأمر pip install transformers، وأول استدعاء يحمّل أوزان النموذج من الإنترنت ويخزنها محليًا.",
      "اختيار النموذج قرار هندسي: مهمته مطابقة لمهمتك، ولغته تدعم العربية ولهجتك، وحجمه يناسب ذاكرتك وسرعتك، وترخيصه يسمح استخدامك التجاري أو البحثي. نموذج عربي متخصص صغير قد يتفوق على عملاق إنجليزي في شكاوى عملائك، والأكبر ليس الأفضل دائمًا بعد حساب الكلفة والزمن.",
      "بطاقة النموذج (Model Card) وثيقته: على أي بيانات تدرب، وكيف قُيّم، وأين يفشل، وما تحيزاته المعروفة. قراءتها قبل الإنتاج واجب مهني لا رفاهية، خاصة مع نصوص بشر حقيقيين. جرّب النموذج على أمثلة من مجالك ولهجتك بنفسك ولا تثق برقم تقييم على بيانات غيرك وحدها.",
      "درجة الثقة (Confidence Score) المرافقة للنتيجة تقدير النموذج لا ضمان صواب؛ درجة 0.99 قد تخطئ بثقة. وخصوصية بياناتك مسؤوليتك: نموذج محلي يبقي النص عندك، وواجهة سحابية ترسله لغيرك بشروطها. وازن بين الراحة والكلفة والخصوصية والتحكم عند كل اختيار.",
    ],
    explanationEn: [
      "Hugging Face is a huge community library of ready models, its Transformers library runs them, and the pipeline is a shortcut interface: name the task and it prepares model, tokenizer, and processing, returning a structured result. Install it in your virtual environment with pip install transformers; first call downloads model weights from the internet and caches them locally.",
      "Choosing a model is an engineering decision: its task matches yours, its language supports Arabic and your dialect, its size fits your memory and speed, and its license permits your commercial or research use. A small specialized Arabic model may beat an English giant on your customer complaints, and bigger is not always better after cost and time.",
      "The model card is its document: what data it trained on, how it was evaluated, where it fails, and its known biases. Reading it before production is professional duty, not luxury, especially with real people's texts. Try the model on examples from your domain and dialect yourself; do not trust an evaluation number on others' data alone.",
      "The confidence score accompanying a result is the model's estimate, not a correctness guarantee; 0.99 can err confidently. Your data privacy is your responsibility: a local model keeps text with you, a cloud API sends it to others under its terms. Balance convenience, cost, privacy, and control at every choice.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: واجهة خط الأنابيب محاكاة",
          en: "Start here: simulating the pipeline interface",
        },
        paragraphs: {
          ar: [
            "قبل تثبيت أي مكتبة، نحاكي شكل الاستدعاء والنتيجة بقواعد بسيطة: دالة تستقبل مهمة ونصًا وتعيد قائمة نتائج بوسم ودرجة. حين تثبت Transformers لاحقًا ستجد الواجهة الحقيقية بنفس الروح: مهمة ثم نص ثم نتيجة منظمة.",
            "المحاكاة هنا للتعليم فقط ونتائجها من كلمات مفتاحية، بينما النموذج الحقيقي محول مدرب مسبقًا يفهم السياق. لا تخلط بين فهم الواجهة وجودة النموذج خلفها.",
          ],
          en: [
            "Before installing any library, we simulate the call and result shape with simple rules: a function taking a task and text, returning a result list with label and score. When you later install Transformers, the real interface has the same spirit: task, then text, then structured result.",
            "This simulation is for teaching only, its results from keywords, while a real model is a pretrained transformer understanding context. Do not confuse understanding the interface with the model quality behind it.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def pipeline(task, text):\n    positive_words = ["رائع", "ممتاز", "سريع", "جميل"]\n    hits = sum(1 for word in positive_words if word in text)\n    score = 0.55 + 0.1 * hits\n    label = "إيجابي" if hits > 0 else "سلبي"\n    return [{"label": label, "score": round(min(score, 0.99), 2)}]\n\nclassifier = lambda text: pipeline("sentiment-analysis", text)\nprint(classifier("منتج رائع والتوصيل سريع"))\nprint(classifier("الجودة سيئة والتأخير كبير"))',
          explanation: {
            ar: "(1) تعريف دالة pipeline تستقبل مهمة ونصًا محاكاة للواجهة. (2) كلمات إيجابية مفتاحية. (3) عدّ حضورها في النص. (4) درجة ثقة تعليمية تزيد مع الحضور. (5) وسم إيجابي إن وجدت كلمة وإلا سلبي. (6) نتيجة قائمة فيها قاموس وسم ودرجة كشكل النماذج الحقيقية. (7) سطر فارغ. (8) مصنف مختصر يثبت المهمة. (9) تجربة تعليق إيجابي. (10) تجربة تعليق سلبي. في الاستخدام الحقيقي تستبدل تعريف الدالة باستيراد المكتبة.",
            en: "(1) Define pipeline function taking task and text, simulating the interface. (2) Positive keywords. (3) Count their presence in text. (4) Teaching confidence score rising with presence. (5) Positive label if a word found, else negative. (6) Result list with label-score dictionary, like real models' shape. (7) Blank line. (8) Shortcut classifier fixing the task. (9) Try a positive review. (10) Try a negative review. In real use you replace the function definition with importing the library.",
          },
          expectedOutput:
            "[{'label': 'إيجابي', 'score': 0.75}]\n[{'label': 'سلبي', 'score': 0.55}]",
        },
        table: {
          title: {
            ar: "اختيار نموذج جاهز بأسئلة حاسمة",
            en: "Choosing a ready model with decisive questions",
          },
          headers: {
            ar: ["السؤال", "لماذا يهم", "أين تجد الجواب"],
            en: ["Question", "Why it matters", "Where to find the answer"],
          },
          rows: [
            {
              cellsAr: [
                "هل مهمته مهمتي؟",
                "نموذج ترجمة لا يصنف مشاعر",
                "وسم المهمة في المنصة",
              ],
              cellsEn: [
                "Is its task mine?",
                "A translation model does not classify sentiment",
                "Task tag on the platform",
              ],
            },
            {
              cellsAr: [
                "هل يدعم عربيتي ولهجتي؟",
                "تدريب إنجليزي يضعف بالعربية",
                "بطاقة النموذج وتجربتك",
              ],
              cellsEn: [
                "Does it support my Arabic and dialect?",
                "English training weakens on Arabic",
                "Model card and your trial",
              ],
            },
            {
              cellsAr: [
                "هل حجمه يناسب عتادي؟",
                "ذاكرة وزمن وكلفة تشغيل",
                "حجم الملفات والمعاملات",
              ],
              cellsEn: [
                "Does its size fit my hardware?",
                "Memory, time, running cost",
                "File size and parameters",
              ],
            },
            {
              cellsAr: [
                "هل ترخيصه يسمح استخدامي؟",
                "تجاري أم بحثي فقط",
                "قسم الترخيص في البطاقة",
              ],
              cellsEn: [
                "Does its license permit my use?",
                "Commercial or research only",
                "License section in the card",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قراءة نتيجة ودرجة ثقة بحذر",
          en: "Reading a result and confidence score carefully",
        },
        paragraphs: {
          ar: [
            "نتائج النماذج الجاهزة قوائم قواميس بوسم ودرجة، وأحيانًا كل الفئات بدرجاتها. نرتب الدرجات ونقرأ الفارق بين الأولى والثانية: فارق صغير يعني ترددًا يستحق مراجعة بشرية.",
            "عتبة ثقة تضعها أنت: فوقها قبول آلي، ودونها تحويل لإنسان. اختيار العتبة موازنة بين أتمتة أكثر وأخطاء أقل، وتقاس على بيانات اختبارك لا بمزاجك.",
          ],
          en: [
            "Ready model results are lists of label-score dictionaries, sometimes all classes with scores. We rank scores and read the gap between first and second: a small gap means hesitation deserving human review.",
            "A confidence threshold you set: above it automatic acceptance, below it routing to a human. Choosing the threshold balances more automation against fewer errors, measured on your test data, not by mood.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'results = [\n    {"label": "إيجابي", "score": 0.52},\n    {"label": "سلبي", "score": 0.48},\n]\nranked = sorted(results, key=lambda item: item["score"], reverse=True)\ngap = ranked[0]["score"] - ranked[1]["score"]\nprint("الأول:", ranked[0])\nprint("الفارق:", round(gap, 2))\nprint("القرار:", "قبول آلي" if gap > 0.2 else "مراجعة بشرية")',
          explanation: {
            ar: "(1) نتائج نموذج بفئتين ودرجتين متقاربتين. (4) ترتيب تنازلي بالدرجة. (5) فارق الأولى عن الثانية. (6) طباعة الفائز. (7) طباعة الفارق الصغير. (8) قرار بعتبة فارق: قبول أو مراجعة بشرية. جرّب درجة أولى 0.95 ولاحظ انقلاب القرار.",
            en: "(1) Model results with two classes and close scores. (4) Rank descending by score. (5) Gap between first and second. (6) Print the winner. (7) Print the small gap. (8) Decision by gap threshold: accept or human review. Try a first score of 0.95 and watch the decision flip.",
          },
          expectedOutput:
            "الأول: {'label': 'إيجابي', 'score': 0.52}\nالفارق: 0.04\nالقرار: مراجعة بشرية",
        },
      },
      {
        title: {
          ar: "خطة تجربة نموذج قبل اعتماده",
          en: "A plan to trial a model before adopting it",
        },
        paragraphs: {
          ar: [
            "قبل أن يعتمد فريقك نموذجًا جاهزًا، جرّبه على عينة من نصوصكم الحقيقية بلهجتكم وأخطائكم الإملائية، وقارنه بخط أساس بسيط، واحسب زمنه وكلفته لكل ألف نص. نمثل خطة التجربة قائمة خطوات مطبوعة لتطبقها فعلًا.",
            "نموذج يتفوق على بيانات بطاقته قد يفشل على لهجتك أو مجال عملك؛ عينتك أنت هي الحكم، والتقييم المفصل درسه قادم.",
          ],
          en: [
            "Before your team adopts a ready model, trial it on a sample of your real texts with your dialect and spelling errors, compare it with a simple baseline, and compute its time and cost per thousand texts. We represent the trial plan as printed steps to actually apply.",
            "A model excelling on its card's data may fail on your dialect or domain; your sample is the judge, and detailed evaluation has its coming lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'plan = [\n    "اجمع 200 نص حقيقي من مجالك ووسمها يدويًا",\n    "شغّل النموذج الجاهز وخط أساس بسيط عليها",\n    "قارن الدقة لكل فئة لا الدقة العامة فقط",\n    "احسب الزمن والكلفة لكل ألف نص",\n    "اقرأ بطاقة النموذج وترخيصه وحدوده",\n    "قرر: اعتماد أو ضبط دقيق أو بديل أبسط",\n]\nfor number, step in enumerate(plan, start=1):\n    print(number, "-", step)',
          explanation: {
            ar: "(1) قائمة خطوات خطة التجربة. (8) حلقة مرقمة من واحد بـenumerate. (9) طباعة رقم الخطوة ونصها. نفذ الخطة فعلًا على نموذج تختاره ووثق نتائجها قبل أي اعتماد.",
            en: "(1) Trial plan steps list. (8) Numbered loop from one with enumerate. (9) Print step number and text. Actually execute the plan on a model you choose and document results before any adoption.",
          },
          expectedOutput:
            "1 - اجمع 200 نص حقيقي من مجالك ووسمها يدويًا\n2 - شغّل النموذج الجاهز وخط أساس بسيط عليها\n3 - قارن الدقة لكل فئة لا الدقة العامة فقط\n4 - احسب الزمن والكلفة لكل ألف نص\n5 - اقرأ بطاقة النموذج وترخيصه وحدوده\n6 - قرر: اعتماد أو ضبط دقيق أو بديل أبسط",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خصوصية النصوص المرسلة",
            en: "Warning: privacy of sent texts",
          },
          body: {
            ar: "واجهة سحابية تعني خروج نصوص عملائك من عندك. راجع شروط الخدمة وموافقات الخصوصية، أو شغّل النموذج محليًا للنصوص الحساسة.",
            en: "A cloud API means your customers' texts leave you. Review service terms and privacy consents, or run the model locally for sensitive texts.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار بالأكبر حجمًا فقط",
          en: "Mistake: choosing by biggest size only",
        },
        body: {
          ar: "عملاق إنجليزي قد يخسر أمام عربي متخصص صغير في مجالك، ويكلف أضعافًا. جرّب على عينتك وقارن.",
          en: "An English giant may lose to a small specialized Arabic model in your domain, costing multiples. Trial on your sample and compare.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل الترخيص",
          en: "Mistake: ignoring the license",
        },
        body: {
          ar: "نموذج بحثي فقط في منتج تجاري مخالفة قانونية. اقرأ ترخيص البطاقة قبل البناء عليه.",
          en: "A research-only model in a commercial product is a legal violation. Read the card's license before building on it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثقة عمياء بدرجة الثقة",
          en: "Mistake: blind trust in confidence score",
        },
        body: {
          ar: "درجة عالية قد ترافق خطأ واثقًا خاصة خارج مجال تدريب النموذج. عتبة ومراجعة بشرية وتقييم دوري.",
          en: "High score may accompany confident error, especially outside the model's training domain. Threshold, human review, and periodic evaluation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: محاكاة مهمة أخرى",
          en: "Exercise: simulating another task",
        },
        prompt: {
          ar: "حاكِ خط أنابيب تصنيف موضوعات بكلمات مفتاحية رياضة واقتصاد يعيد وسمًا ودرجة، وجرّبه على عنوانين.",
          en: "Simulate a topic-classification pipeline with sports and economy keywords returning label and score, and try it on two headlines.",
        },
        requirements: {
          ar: ["واجهة مهمة ونص ونتيجة منظمة.", "درجة ثقة محسوبة من الحضور."],
          en: [
            "Task-text interface and structured result.",
            "Confidence score computed from presence.",
          ],
        },
        hint: {
          ar: "عدّل محاكاة الدرس بفئاتك وكلماتك.",
          en: "Modify the lesson simulation with your classes and keywords.",
        },
        solution: {
          language: "python",
          code: 'def pipeline(task, text):\n    sports = ["مباراة", "هدف", "فريق"]\n    economy = ["سوق", "أسعار", "أسهم"]\n    s = sum(1 for w in sports if w in text)\n    e = sum(1 for w in economy if w in text)\n    label = "رياضة" if s >= e else "اقتصاد"\n    return [{"label": label, "score": round(0.5 + 0.15 * max(s, e), 2)}]\n\nprint(pipeline("topic", "هدف الفريق في المباراة"))\nprint(pipeline("topic", "أسعار الأسهم في السوق"))',
          explanation: {
            ar: "عدّ كلمات كل موضوع يقرر الوسم، والدرجة ترتفع مع قوة الحضور كمحاكاة تعليمية.",
            en: "Counting each topic's words decides the label, and score rises with presence strength as teaching simulation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عتبة مراجعة بشرية",
          en: "Exercise: human review threshold",
        },
        prompt: {
          ar: "بنتائج نموذج لثلاثة نصوص بدرجات مختلفة، قرر لكل نص قبولًا آليًا أو مراجعة بشرية بعتبة 0.8.",
          en: "With model results for three texts at different scores, decide each automatic acceptance or human review at threshold 0.8.",
        },
        requirements: {
          ar: ["حلقة على النتائج.", "طباعة الوسم والدرجة والقرار."],
          en: ["Loop over results.", "Print label, score, and decision."],
        },
        hint: {
          ar: "عبارة شرطية مختصرة للقرار.",
          en: "A short conditional expression for the decision.",
        },
        solution: {
          language: "python",
          code: 'results = [("إيجابي", 0.95), ("سلبي", 0.61), ("إيجابي", 0.83)]\nfor label, score in results:\n    decision = "قبول آلي" if score >= 0.8 else "مراجعة بشرية"\n    print(label, score, decision)',
          explanation: {
            ar: "الدرجات فوق العتبة تقبل آليًا، والمترددة تذهب لإنسان يراجعها.",
            en: "Scores above threshold accept automatically; hesitant ones go to a human reviewer.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خط الأنابيب مهمة ونموذج ومقطع في استدعاء واحد.",
      "اختر بمهمة ولغة وحجم وترخيص لا بالحجم وحده.",
      "بطاقة النموذج وثيقة بيانات وتقييم وحدود وتحيز.",
      "درجة الثقة تقدير لا ضمان، والعتبة قرارك المقاس.",
      "جرّب على عينتك الحقيقية قبل أي اعتماد إنتاجي.",
    ],
    takeawaysEn: [
      "The pipeline is task, model, and tokenizer in one call.",
      "Choose by task, language, size, and license, not size alone.",
      "The model card documents data, evaluation, limits, and bias.",
      "Confidence score is an estimate, not guarantee; threshold is your measured decision.",
      "Trial on your real sample before any production adoption.",
    ],
    glossary: [
      {
        term: "Pipeline",
        definition: {
          ar: "خط الأنابيب: واجهة تختصر مهمة ونموذجًا ومقطعًا في استدعاء.",
          en: "An interface shortcutting task, model, and tokenizer in one call.",
        },
      },
      {
        term: "Pretrained model",
        definition: {
          ar: "النموذج المدرب مسبقًا: جاهز تعلم اللغة من نصوص هائلة.",
          en: "A ready model that learned language from huge texts.",
        },
      },
      {
        term: "Model card",
        definition: {
          ar: "بطاقة النموذج: وثيقة بياناته وتقييمه وحدوده وترخيصه.",
          en: "Document of its data, evaluation, limits, and license.",
        },
      },
      {
        term: "Confidence score",
        definition: {
          ar: "درجة الثقة: تقدير النموذج لقوة نتيجته لا ضمان صوابها.",
          en: "The model's estimate of its result strength, not correctness guarantee.",
        },
      },
      {
        term: "License",
        definition: {
          ar: "الترخيص: شروط استخدام النموذج تجاريًا أو بحثيًا.",
          en: "Terms for using the model commercially or in research.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: pipeline result shape\nresult = [{"label": "إيجابي", "score": 0.92}]\nprint(result[0]["label"], result[0]["score"])',
    quiz: [
      {
        questionAr:
          "نموذج عملاق إنجليزي ونموذج عربي صغير متخصص لشكاوى عملائك العرب. الحكم؟",
        questionEn:
          "An English giant model and a small specialized Arabic model for your Arab customers' complaints. The judge?",
        optionsAr: [
          "تجربة الاثنين على عينة شكاواكم الحقيقية ومقارنة الدقة والكلفة",
          "الأكبر يفوز دائمًا",
          "الأصغر يفوز دائمًا",
          "اسم الشركة الأكبر",
        ],
        optionsEn: [
          "Trial both on a sample of your real complaints and compare accuracy and cost",
          "Biggest always wins",
          "Smallest always wins",
          "Bigger company name",
        ],
        answer: 0,
        explanationAr: "ملاءمة اللغة والمجال والكلفة تحسم لا الحجم وحده.",
        explanationEn:
          "Language and domain fit and cost decide, not size alone.",
      },
      {
        questionAr: "درجة ثقة نموذج 0.99 على نص بلهجة لم يتدرب عليها. موقفك؟",
        questionEn:
          "Model confidence 0.99 on a dialect text it never trained on. Your stance?",
        optionsAr: [
          "قبول مؤكد بلا مراجعة",
          "حذر؛ الثقة تقدير قد يخطئ خارج مجال التدريب وتحتاج تقييمًا على عينتك",
          "رفض مؤكد لأنه واثق",
          "الدرجة تعني صوابًا مضمونًا",
        ],
        optionsEn: [
          "Certain acceptance without review",
          "Caution; confidence is an estimate that may err outside training domain and needs evaluation on your sample",
          "Certain rejection because it is confident",
          "Score means guaranteed correctness",
        ],
        answer: 1,
        explanationAr: "الثقة العالية خارج المجال علامة خطر لا أمان.",
        explanationEn:
          "High confidence outside domain is a danger sign, not safety.",
      },
      {
        questionAr: "قبل بناء منتج تجاري على نموذج جاهز، ما الوثيقة الحاسمة؟",
        questionEn:
          "Before building a commercial product on a ready model, the decisive document?",
        optionsAr: [
          "عدد نجوم المنصة فقط",
          "اسم النموذج التجاري",
          "بطاقة النموذج: ترخيصه وبياناته وحدوده وتقييمه",
          "حجم ملفاته فقط",
        ],
        optionsEn: [
          "Platform star count only",
          "The model's trade name",
          "The model card: its license, data, limits, and evaluation",
          "Its file size only",
        ],
        answer: 2,
        explanationAr: "الترخيص والحدود قرارات قانونية وهندسية لا ترف.",
        explanationEn:
          "License and limits are legal and engineering decisions, not luxury.",
      },
      {
        questionAr: "نصوص عملاء حساسة ونموذج سحابي مريح. الموازنة الصحيحة؟",
        questionEn:
          "Sensitive customer texts and a convenient cloud model. Correct balance?",
        optionsAr: [
          "أرسل كل شيء فورًا",
          "احذف النصوص كلها",
          "الخصوصية شأن النموذج وحده",
          "راجع الخصوصية والشروط أو شغّل محليًا؛ الراحة لا تلغي مسؤولية البيانات",
        ],
        optionsEn: [
          "Send everything immediately",
          "Delete all texts",
          "Privacy is the model's concern alone",
          "Review privacy and terms or run locally; convenience does not cancel data responsibility",
        ],
        answer: 3,
        explanationAr: "بيانات البشر أمانة قانونية وأخلاقية عندك.",
        explanationEn: "People's data is a legal and ethical trust with you.",
      },
    ],
  },
  {
    slug: "nlp-ner-pos-sentiment-tasks",
    titleAr:
      "مهام تطبيقية أولى: مشاعر وكيانات ووسم نحوي (Sentiment, NER, and POS Tasks)",
    titleEn:
      "First applied tasks: sentiment, entities, and part-of-speech tagging",
    summaryAr:
      "ثلاث مهام تشغل أنظمة حقيقية كل يوم: تحليل مشاعر التعليقات، واستخراج الكيانات المسماة كالأشخاص والمدن والتواريخ، والوسم النحوي لأجزاء الكلام. تبني نسخًا تعليمية بقواعد وكلمات مفتاحية، وتفهم كيف تنفذها النماذج المدربة بدقة أعلى وحدودها.",
    summaryEn:
      "Three tasks running real systems daily: review sentiment analysis, named entity extraction such as people, cities, and dates, and part-of-speech tagging. You build teaching versions with rules and keywords, and understand how trained models do them more accurately and their limits.",
    duration: "65 دقيقة",
    source: "https://spacy.io/usage/linguistic-features",
    prerequisitesAr: [
      "الدروس السابقة: تصنيف ونماذج جاهزة وخط أنابيب.",
      "تعرف القواميس والمجموعات والحلقات والأنماط.",
    ],
    prerequisitesEn: [
      "Previous lessons: classification, ready models, and pipeline.",
      "You know dictionaries, sets, loops, and patterns.",
    ],
    objectivesAr: [
      "بناء محلل مشاعر معجمي وملاحظة أثر النفي والمكثفات.",
      "استخراج كيانات بقوائم وأنماط: شخص ومدينة ورقم وتاريخ.",
      "وسم أجزاء كلام بسيط: اسم وفعل وصفة وحرف.",
      "التمييز بين قواعد يدوية ونماذج مدربة لكل مهمة.",
      "تقييم أخطاء المهام على لهجة وأسماء جديدة.",
    ],
    objectivesEn: [
      "Build a lexicon sentiment analyzer and notice negation and intensifier effects.",
      "Extract entities with lists and patterns: person, city, number, date.",
      "Tag simple parts of speech: noun, verb, adjective, particle.",
      "Distinguish hand rules from trained models per task.",
      "Evaluate task errors on dialect and new names.",
    ],
    explanationAr: [
      "تحليل المشاعر (Sentiment Analysis) تصنيف شعور النص إيجابيًا أو سلبيًا أو محايدًا، وأحيانًا درجات ومشاعر أدق كالغضب والفرح. أبسط صوره معجمية (Lexicon-Based): قاموس كلمات بقيم شعور تجمعها، مع معالجة النفي «لا أحب» والمكثفات «جدًا» والسخرية التي تخدع كل الأساليب. النماذج المدربة تفهم السياق أفضل لكنها ترث تحيز بياناتها.",
      "استخراج الكيانات المسماة (Named Entity Recognition) وتختصر NER هو العثور على أسماء الأشخاص والمنظمات والمدن والتواريخ والمبالغ ووسم نوع كل منها. قواعد وأنماط تلتقط الأرقام والتواريخ بثقة، وقوائم معروفة تلتقط المدن، لكن اسم شخص جديد في جملة عادية يحتاج نموذجًا مدربًا يقرأ السياق كما تفعل spaCy ونماذج المحولات المضبوطة.",
      "الوسم النحوي (Part-of-Speech Tagging) تصنيف كل كلمة: اسم أو فعل أو صفة أو حرف أو ضمير. يفيد استخراج العبارات وفهم البنية وتحسين مهام لاحقة. العربية صرفها غني والكلمة الواحدة تحمل لواصق، فوسمها أصعب من الإنجليزية ويحتاج أدوات متخصصة، لكن فكرة الوسم واحدة.",
      "القواعد اليدوية شفافة وسريعة البدء وتفشل بصمت أمام الجديد واللهجات، والنماذج المدربة تعمم وتحتاج بيانات وتقييمًا وكلفة. المهندس الحكيم يبدأ بقاعدة أو خط أساس، يقيس على عينة حقيقية، ثم يصعد لنموذج عند الحاجة المثبتة، ويبقي قواعد حارسة للأرقام والتواريخ الحساسة.",
    ],
    explanationEn: [
      "Sentiment analysis classifies text feeling as positive, negative, or neutral, sometimes degrees and finer emotions like anger and joy. Its simplest form is lexicon-based: a dictionary of words with sentiment values you sum, handling negation 'I do not love', intensifiers 'very', and sarcasm that deceives all methods. Trained models understand context better but inherit data bias.",
      "Named entity recognition (NER) finds names of people, organizations, cities, dates, and amounts and tags each type. Rules and patterns capture numbers and dates confidently, known lists capture cities, but a new person's name in an ordinary sentence needs a trained model reading context, as spaCy and fine-tuned transformers do.",
      "Part-of-speech tagging classifies each word: noun, verb, adjective, particle, or pronoun. It helps phrase extraction, structure understanding, and improving later tasks. Arabic morphology is rich and one word carries clitics, so its tagging is harder than English and needs specialized tools, but the tagging idea is one.",
      "Hand rules are transparent and fast to start, failing silently before novelty and dialects; trained models generalize and need data, evaluation, and cost. The wise engineer starts with a rule or baseline, measures on a real sample, then climbs to a model when proven needed, keeping guard rules for sensitive numbers and dates.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مشاعر بمعجم ونفي",
          en: "Start here: sentiment with lexicon and negation",
        },
        paragraphs: {
          ar: [
            "معجم كلمات بقيم موجبة وسالبة، نجمع قيم كلمات التعليق ونقلب قيمة ما بعد النفي. لاحظ كيف يغير «لا» نتيجة جملة كاملة، وهو درس يتكرر في كل مهام النص.",
            "المكثف «جدًا» يضاعف قيمة ما قبله في نسخ أذكى، والسخرية «رائع، تأخر أسبوع» تبقى فخًا حتى للنماذج الكبيرة أحيانًا.",
          ],
          en: [
            "A lexicon of words with positive and negative values; we sum review words' values and flip the value after negation. Notice how 'لا' (not) changes a whole sentence's result—a lesson repeating in all text tasks.",
            "The intensifier 'جدًا' (very) multiplies the preceding value in smarter versions, and sarcasm 'great, delayed a week' remains a trap even for large models sometimes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'lexicon = {"رائع": 2, "سريع": 1, "جميل": 1, "سيئ": -2, "بطيء": -1, "مزعج": -1}\ndef sentiment(text):\n    words = text.split()\n    score = 0\n    negate = False\n    for word in words:\n        if word in ["لا", "لم", "غير"]:\n            negate = True\n            continue\n        value = lexicon.get(word, 0)\n        score = score + (-value if negate else value)\n        negate = False\n    return score\n\nfor text in ["منتج رائع وسريع", "منتج لا رائع ولا سريع", "الجودة سيئة والتوصيل بطيء"]:\n    print(text, "=>", sentiment(text))',
          explanation: {
            ar: "(1) معجم قيم شعور. (2) تعريف دالة المشاعر. (3) تقطيع النص. (4) درجة تبدأ صفرًا. (5) علم نفي يبدأ مطفأ. (6) حلقة على الكلمات. (7) إن كانت كلمة نفي... (8) شغّل العلم. (9) وتابع للكلمة التالية. (10) قيمة الكلمة من المعجم أو صفر. (11) أضف القيمة مقلوبة إن كان النفي مشغلًا. (12) أطفئ العلم بعد كلمة واحدة. (13) إعادة الدرجة. (14) سطر فارغ. (15) تجربة ثلاث جمل. (16) طباعة كل جملة ودرجتها.",
            en: "(1) Sentiment value lexicon. (2) Define sentiment function. (3) Split text. (4) Score starts zero. (5) Negation flag starts off. (6) Loop over words. (7) If negation word... (8) Turn flag on. (9) Continue to next word. (10) Word's lexicon value or zero. (11) Add value flipped if negation on. (12) Turn flag off after one word. (13) Return score. (14) Blank line. (15) Try three sentences. (16) Print each sentence and score.",
          },
          expectedOutput:
            "منتج رائع وسريع => 2\nمنتج لا رائع ولا سريع => -1\nالجودة سيئة والتوصيل بطيء => -1",
        },
        table: {
          title: {
            ar: "قواعد أم نموذج مدرب لكل مهمة؟",
            en: "Rules or trained model per task?",
          },
          headers: {
            ar: ["المهمة", "القواعد تنجح في", "النموذج يتفوق في"],
            en: ["Task", "Rules succeed at", "Model excels at"],
          },
          rows: [
            {
              cellsAr: ["مشاعر", "كلمات واضحة ونفي بسيط", "سياق وسخرية ولهجة"],
              cellsEn: [
                "Sentiment",
                "Clear words, simple negation",
                "Context, sarcasm, dialect",
              ],
            },
            {
              cellsAr: [
                "كيانات",
                "أرقام وتواريخ ومدن معروفة",
                "أسماء جديدة بسياقها",
              ],
              cellsEn: [
                "Entities",
                "Numbers, dates, known cities",
                "New names by context",
              ],
            },
            {
              cellsAr: ["وسم نحوي", "كلمات وظيفية ثابتة", "صرف غني وغموض نحوي"],
              cellsEn: [
                "POS tagging",
                "Fixed function words",
                "Rich morphology, grammatical ambiguity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استخراج كيانات بقوائم وأنماط",
          en: "Extracting entities with lists and patterns",
        },
        paragraphs: {
          ar: [
            "نستخرج مدنًا من قائمة معروفة وأرقامًا بنمط، من جملة طلب حقيقية الشكل. هذا نصف NER العملي: ما له شكل ثابت أو قائمة مغلقة تلتقطه القواعد بثقة عالية وكلفة صفرية.",
            "الاسم الجديد غير المدرج يفوت القائمة، وهنا يأتي النموذج المدرب ليقرأ سياق «السيد فلان» و«شركة كذا» فيلتقط ما لم يره من قبل.",
          ],
          en: [
            "We extract cities from a known list and numbers by pattern, from a realistic order sentence. This is half of practical NER: what has fixed shape or closed list, rules capture with high confidence and zero cost.",
            "A new unlisted name escapes the list, and here the trained model reads context of 'Mr. So-and-so' and 'such company' to capture what it never saw.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import re\ncities = {"القاهرة", "الرياض", "دبي", "عمان", "بغداد"}\ntext = "طلب أحمد من القاهرة رقم 4521 بقيمة 750 جنيهًا"\nwords = text.split()\nfound_cities = [w for w in words if w in cities]\nnumbers = re.findall(r"\\d+", text)\nprint("مدن:", found_cities)\nprint("أرقام:", numbers)',
          explanation: {
            ar: "(1) استيراد re للأنماط. (2) مجموعة مدن معروفة. (3) جملة طلب فيها مدينة ورقمان. (4) تقطيعها كلمات. (5) كلمات موجودة في قائمة المدن. (6) النمط \\d+ يلتقط سلاسل الأرقام. (7) طباعة المدن. (8) طباعة الأرقام. جرّب مدينة غير مدرجة ولاحظ فواتها.",
            en: "(1) Import re for patterns. (2) Known cities set. (3) Order sentence with a city and two numbers. (4) Split into words. (5) Words present in city list. (6) Pattern \\d+ captures digit sequences. (7) Print cities. (8) Print numbers. Try an unlisted city and notice it escapes.",
          },
          expectedOutput: "مدن: ['القاهرة']\nأرقام: ['4521', '750']",
        },
      },
      {
        title: { ar: "وسم نحوي مبسط", en: "Simplified part-of-speech tagging" },
        paragraphs: {
          ar: [
            "نوسم كلمات جملة بقاموس صغير وقاعدة افتراضية: ما عرفناه وسمناه، والمجهول نفترضه اسمًا. النماذج الحقيقية تستخدم سياق الجملة كلها لحسم كلمة تحتمل اسمًا وفعلًا.",
            "الوسم أساس لاستخراج عبارات اسمية وفهم من فعل ماذا، ويغذي مهام أعمق كالتلخيص والأسئلة.",
          ],
          en: [
            "We tag sentence words with a small dictionary and default rule: what we know we tag, unknown we assume noun. Real models use whole sentence context to decide a word possibly noun or verb.",
            "Tagging is a foundation for extracting noun phrases and understanding who did what, feeding deeper tasks like summarization and questions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'tags = {"الطالب": "اسم", "كتب": "فعل", "الدرس": "اسم", "بجد": "حال", "في": "حرف", "المدرسة": "اسم"}\nsentence = "الطالب كتب الدرس بجد في المدرسة"\nfor word in sentence.split():\n    print(word, ":", tags.get(word, "اسم؟"))',
          explanation: {
            ar: "(1) قاموس وسم تعليمي. (2) جملة عربية بسيطة. (3) حلقة على كلماتها. (4) طباعة الكلمة ووسمها أو افتراض اسم مع علامة استفهام للمجهول. جرّب كلمة «علم» وفكّر: اسم أم فعل بحسب سياقها؟",
            en: "(1) Teaching tag dictionary. (2) Simple Arabic sentence. (3) Loop over its words. (4) Print word and tag, or assume noun with question mark for unknown. Try the word 'علم' and think: noun or verb by its context?",
          },
          expectedOutput:
            "الطالب : اسم\nكتب : فعل\nالدرس : اسم\nبجد : حال\nفي : حرف\nالمدرسة : اسم",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بقاعدة وقس",
            en: "Tip: start with a rule and measure",
          },
          body: {
            ar: "قاعدة شفافة اليوم خير من نموذج غامض غدًا بلا قياس. ابنِ خط الأساس، واجمع أخطاءه، وستعرف بالضبط ما يحتاجه النموذج الأذكى.",
            en: "A transparent rule today beats a mysterious model tomorrow without measurement. Build the baseline, collect its errors, and you will know exactly what the smarter model needs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشاعر بلا نفي ومكثفات",
          en: "Mistake: sentiment without negation and intensifiers",
        },
        body: {
          ar: "«لا أحب» و«أحب جدًا» و«أحب قليلًا» درجات مختلفة يمحوها جمع أعمى. عالج النفي والتكثيف صراحة.",
          en: "'I do not love', 'I love very much', and 'I love a little' are different degrees blind summing erases. Handle negation and intensification explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قوائم كيانات لا تُحدّث",
          en: "Mistake: entity lists never updated",
        },
        body: {
          ar: "مدن ومنتجات وأسماء جديدة تظهر دائمًا. راجع القوائم دوريًا أو ادعمها بنموذج سياقي.",
          en: "New cities, products, and names always appear. Review lists periodically or support them with a contextual model.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سخرية ولهجة بلا عينة اختبار",
          en: "Mistake: sarcasm and dialect without test sample",
        },
        body: {
          ar: "أسلوبك قد ينهار على لهجة عملائك الحقيقية. اختبر على نصوصهم لا على أمثلة كتابية نظيفة.",
          en: "Your method may collapse on your customers' real dialect. Test on their texts, not clean textbook examples.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مشاعر بمكثف",
          en: "Exercise: sentiment with intensifier",
        },
        prompt: {
          ar: "طوّر محلل المشاعر بحيث تضاعف كلمة «جدًا» قيمة الكلمة قبلها، وجرّبه على ثلاث جمل.",
          en: "Extend the sentiment analyzer so 'جدًا' (very) doubles the preceding word's value, and try it on three sentences.",
        },
        requirements: {
          ar: ["تتبع آخر قيمة مضافة.", "جملة فيها جدًا بعد كلمة سلبية."],
          en: [
            "Track the last added value.",
            "A sentence with جدًا after a negative word.",
          ],
        },
        hint: {
          ar: "عند رؤية جدًا أضف آخر قيمة مرة أخرى.",
          en: "On seeing جدًا, add the last value again.",
        },
        solution: {
          language: "python",
          code: 'lexicon = {"رائع": 2, "سريع": 1, "سيئ": -2, "بطيء": -1}\ndef sentiment(text):\n    score = 0\n    last = 0\n    for word in text.split():\n        if word == "جدًا":\n            score = score + last\n            continue\n        last = lexicon.get(word, 0)\n        score = score + last\n    return score\n\nfor text in ["منتج رائع", "منتج رائع جدًا", "التوصيل بطيء جدًا"]:\n    print(text, sentiment(text))',
          explanation: {
            ar: "المكثف يعيد إضافة آخر قيمة فيضاعف أثرها إيجابًا أو سلبًا بحسب الكلمة قبله.",
            en: "The intensifier re-adds the last value, doubling its effect positively or negatively by the preceding word.",
          },
        },
      },
      {
        title: { ar: "تمرين: كيانات طلب", en: "Exercise: order entities" },
        prompt: {
          ar: "استخرج من جملة طلب: مدينة من قائمة، وكل الأرقام، وكلمة بعد «السيد» كاسم شخص مرشح.",
          en: "Extract from an order sentence: a city from a list, all numbers, and the word after 'السيد' as candidate person name.",
        },
        requirements: {
          ar: ["نمط أرقام وقائمة مدن.", "موضع كلمة السيد وما بعدها."],
          en: [
            "Number pattern and city list.",
            "Position of السيد and what follows.",
          ],
        },
        hint: {
          ar: "index تجد موضع كلمة في القائمة.",
          en: "index finds a word's position in the list.",
        },
        solution: {
          language: "python",
          code: 'import re\ncities = {"القاهرة", "الرياض", "دبي"}\ntext = "طلب السيد كريم من دبي رقم 7781 بقيمة 300 درهم"\nwords = text.split()\nprint("مدينة:", [w for w in words if w in cities])\nprint("أرقام:", re.findall(r"\\d+", text))\nprint("شخص مرشح:", words[words.index("السيد") + 1])',
          explanation: {
            ar: "القائمة تلتقط المدينة والنمط الأرقام والسياق بعد لقب السيد يرشح اسم الشخص.",
            en: "The list captures the city, pattern the numbers, and context after the title السيد nominates the person name.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشاعر تصنيف شعور يحتاج نفيًا ومكثفات وسياقًا.",
      "NER استخراج أسماء وأنواعها بقواعد ونماذج سياق.",
      "الوسم النحوي تصنيف كل كلمة اسمًا وفعلًا وصفة.",
      "القواعد شفافة سريعة والنماذج تعمم للجديد واللهجة.",
      "ابدأ بخط أساس وقس أخطاءه قبل الصعود لنموذج.",
    ],
    takeawaysEn: [
      "Sentiment is feeling classification needing negation, intensifiers, and context.",
      "NER extracts names and types with rules and contextual models.",
      "POS tagging classifies each word as noun, verb, adjective.",
      "Rules are transparent and fast; models generalize to novelty and dialect.",
      "Start with a baseline and measure its errors before climbing to a model.",
    ],
    glossary: [
      {
        term: "Sentiment analysis",
        definition: {
          ar: "تحليل المشاعر: تصنيف شعور النص إيجابيًا وسلبيًا ومحايدًا.",
          en: "Classifying text feeling as positive, negative, neutral.",
        },
      },
      {
        term: "Named Entity Recognition (NER)",
        definition: {
          ar: "استخراج الكيانات المسماة: أسماء أشخاص ومدن وتواريخ وأنواعها.",
          en: "Extracting names of people, cities, dates, and their types.",
        },
      },
      {
        term: "Part-of-speech tagging",
        definition: {
          ar: "الوسم النحوي: تصنيف كل كلمة اسمًا وفعلًا وصفة وحرفًا.",
          en: "Classifying each word as noun, verb, adjective, particle.",
        },
      },
      {
        term: "Lexicon",
        definition: {
          ar: "المعجم: قاموس كلمات بقيم أو وسوم جاهزة.",
          en: "A dictionary of words with ready values or tags.",
        },
      },
      {
        term: "Intensifier",
        definition: {
          ar: "المكثف: كلمة تقوي ما قبلها مثل جدًا وكثيرًا.",
          en: "A word strengthening what precedes it, like very.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: entity extraction\nimport re\ntext = "سافر أحمد إلى القاهرة يوم 15 مارس"\nprint("numbers:", re.findall(r"\\d+", text))\nprint("city found:", "القاهرة" in text)',
    quiz: [
      {
        questionAr:
          "تعليق: «رائع، تأخر الطلب أسبوعًا كاملًا». محلل معجمي قال إيجابي. المشكلة؟",
        questionEn:
          "Review: 'Great, the order was delayed a whole week.' Lexicon analyzer said positive. The problem?",
        optionsAr: [
          "سخرية يخدعها سطح الكلمات ويحتاج سياقًا أو نموذجًا مدربًا",
          "كلمة رائع سلبية أصلًا",
          "الجملة بلا مشاعر",
          "المعجم يحتاج أرقامًا",
        ],
        optionsEn: [
          "Sarcasm deceiving word surface, needing context or a trained model",
          "رائع is originally negative",
          "Sentence has no sentiment",
          "Lexicon needs numbers",
        ],
        answer: 0,
        explanationAr: "السخرية تقلب المعنى بسياق الموقف لا بمفرداتها.",
        explanationEn:
          "Sarcasm flips meaning by situation context, not vocabulary.",
      },
      {
        questionAr:
          "اسم عميل جديد لم يظهر من قبل فات استخراج قائمتك. الحل الجذري؟",
        questionEn:
          "A new customer name never seen escaped your list extraction. Root solution?",
        optionsAr: [
          "قائمة أطول بكل أسماء العالم",
          "نموذج NER مدرب يقرأ سياق الاسم في الجملة",
          "حذف الأسماء من النص",
          "تكبير الحروف العربية",
        ],
        optionsEn: [
          "A longer list of all world names",
          "A trained NER model reading the name's sentence context",
          "Delete names from text",
          "Uppercase Arabic letters",
        ],
        answer: 1,
        explanationAr: "السياق يعمم للأسماء الجديدة حيث تنتهي القوائم.",
        explanationEn: "Context generalizes to new names where lists end.",
      },
      {
        questionAr: "لماذا وسم العربية النحوي أصعب من الإنجليزية غالبًا؟",
        questionEn: "Why is Arabic POS tagging usually harder than English?",
        optionsAr: [
          "العربية بلا أفعال",
          "حروفها أكثر عددًا فقط",
          "صرف غني ولواصق تحمل معاني نحوية داخل الكلمة الواحدة",
          "لا توجد أدوات عربية",
        ],
        optionsEn: [
          "Arabic has no verbs",
          "Its letters are merely more numerous",
          "Rich morphology and clitics carrying grammatical meanings inside one word",
          "No Arabic tools exist",
        ],
        answer: 2,
        explanationAr: "الكلمة العربية وحدة صرفية مركبة تحتاج تحليلًا أعمق.",
        explanationEn:
          "The Arabic word is a compound morphological unit needing deeper analysis.",
      },
      {
        questionAr: "متى تكفي قواعد يدوية ولا تحتاج نموذجًا مدربًا؟",
        questionEn: "When do hand rules suffice without a trained model?",
        optionsAr: [
          "دائمًا في كل مهمة",
          "عند غياب أي بيانات اختبار",
          "عند الحاجة لفهم سخرية",
          "أشكال ثابتة كالأرقام والتواريخ وقوائم مغلقة مقاسة بدقة عالية",
        ],
        optionsEn: [
          "Always in every task",
          "When no test data exists",
          "When sarcasm understanding is needed",
          "Fixed shapes like numbers and dates and closed lists measured highly accurately",
        ],
        answer: 3,
        explanationAr: "الثابت الشكل تلتقطه القاعدة بثقة وكلفة صفرية.",
        explanationEn:
          "Fixed shape is captured by rules confidently at zero cost.",
      },
    ],
  },
  {
    slug: "nlp-translation-summarization-qa-rag",
    titleAr:
      "مهام تطبيقية ثانية: ترجمة وتلخيص وأسئلة وبحث معزز (Translation, Summarization, QA, and RAG)",
    titleEn:
      "Second applied tasks: translation, summarization, questions, and retrieval-augmented generation",
    summaryAr:
      "مهام توليد وفهم كبرى: الترجمة الآلية، والتلخيص الاستخراجي والتوليدي، والإجابة عن الأسئلة من نص، والبحث المعزز بالتوليد الذي يربط النموذج بمصادرك ليجيب منها لا من ذاكرته. تبني ملخصًا استخراجيًا ومجيب أسئلة بحثيًا صغيرين بيدك.",
    summaryEn:
      "Major generation and understanding tasks: machine translation, extractive and abstractive summarization, question answering from text, and retrieval-augmented generation linking the model to your sources so it answers from them, not its memory. You build a small extractive summarizer and retrieval question answerer by hand.",
    duration: "70 دقيقة",
    source: "https://huggingface.co/learn/nlp-course/chapter1/3",
    prerequisitesAr: [
      "الدروس السابقة: تضمينات وبحث تشابه ونماذج جاهزة ومحولات.",
      "تعرف تقطيع الجمل وعدّ الكلمات وTF-IDF.",
    ],
    prerequisitesEn: [
      "Previous lessons: embeddings, similarity search, ready models, transformers.",
      "You know sentence splitting, word counting, and TF-IDF.",
    ],
    objectivesAr: [
      "التمييز بين ترجمة وتلخيص استخراجي وتوليدي.",
      "بناء ملخص استخراجي بدرجات جمل من كلمات مفتاحية.",
      "بناء إجابة أسئلة باسترجاع أقرب فقرة من مصدر.",
      "شرح RAG: استرجاع ثم توليد مقيد بالمصادر.",
      "معرفة مخاطر الهلوسة وضرورة الإسناد والتحقق.",
    ],
    objectivesEn: [
      "Distinguish translation and extractive versus abstractive summarization.",
      "Build an extractive summary by sentence scores from keywords.",
      "Build question answering by retrieving the closest source paragraph.",
      "Explain RAG: retrieval then generation constrained by sources.",
      "Know hallucination risks and the need for citation and verification.",
    ],
    explanationAr: [
      "الترجمة الآلية (Machine Translation) تحويل نص من لغة لأخرى محافظًا على المعنى والأسلوب، ونماذج المحولات أتقنتها بتعلم مقابلات سياقية لا كلمة بكلمة. صعوباتها عربية خاصة: لهجات وأمثال وضمائر مستترة وترتيب جملة مختلف، وتقييمها يحتاج بشرًا يقرؤون المعنى لا مطابقة حروف.",
      "التلخيص نوعان: استخراجي (Extractive) يختار أهم جمل النص الأصلي كما هي، فهو أمين وسريع وقابل للتتبع؛ وتوليدي (Abstractive) يعيد صياغة المعنى بكلمات جديدة كالإنسان، فهو أجمل قراءة وأخطر هلوسة. اختيارك بحسب حساسية المحتوى: تقارير رسمية استخراجية غالبًا، ونشرة تسويقية توليدية بمراجعة.",
      "الإجابة عن الأسئلة (Question Answering) قد تستخرج مقطع الإجابة من نص معطى، أو تولد إجابة من معرفة النموذج. الثانية مريحة وخطرة لأن ذاكرة النموذج قديمة وقد تهلوس. البحث المعزز بالتوليد (Retrieval-Augmented Generation) ويختصر RAG يحل هذا: يسترجع أولًا فقرات من مصادرك الموثوقة، ثم يطلب من النموذج الإجابة منها فقط مع إسناد.",
      "نظام RAG عمليًا: تقطع مستنداتك فقرات، تحولها تضمينات، تخزنها قاعدة متجهات، وعند السؤال تسترجع الأقرب معنى وتضعها سياقًا أمام النموذج. جودته من جودة مصادرِك وتقطيعك واسترجاعك قبل نموذجك؛ قمامة تدخل قمامة تخرج ولو بأجمل صياغة.",
    ],
    explanationEn: [
      "Machine translation converts text from one language to another preserving meaning and style, and transformers mastered it by learning contextual correspondences, not word by word. Its Arabic difficulties are specific: dialects, proverbs, hidden pronouns, and different sentence order; its evaluation needs humans reading meaning, not letter matching.",
      "Summarization has two types: extractive chooses the original text's most important sentences as they are—faithful, fast, traceable; abstractive rephrases meaning in new words like a human—nicer to read and more hallucination-prone. Your choice follows content sensitivity: official reports often extractive, marketing newsletters abstractive with review.",
      "Question answering may extract the answer span from given text, or generate an answer from model knowledge. The second is convenient and dangerous because model memory is old and may hallucinate. Retrieval-augmented generation (RAG) solves this: first retrieve paragraphs from your trusted sources, then ask the model to answer from them only, with citation.",
      "A practical RAG system: split your documents into paragraphs, convert them to embeddings, store them in a vector database, and at question time retrieve the meaning-closest and place them as context before the model. Its quality comes from your sources, chunking, and retrieval before your model; garbage in, garbage out, however beautiful the wording.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: ملخص استخراجي بدرجات جمل",
          en: "Start here: extractive summary by sentence scores",
        },
        paragraphs: {
          ar: [
            "نقسم فقرة جملًا، ونعطي كل جملة درجة بعدّ كلماتها المفتاحية المتكررة في النص، ونختار الأعلى جملتين بترتيبهما الأصلي. هذا ملخص أمين لا يخترع كلمة واحدة.",
            "النماذج التوليدية تلخص أجمل، لكن الاستخراجي خط أساس ممتاز للمحتوى الحساس ولقياس أي ملخص توليدي ضده.",
          ],
          en: [
            "We split a paragraph into sentences, score each by counting its keywords repeated in the text, and choose the top two in original order. This is a faithful summary inventing not one word.",
            "Generative models summarize more beautifully, but extractive is an excellent baseline for sensitive content and for measuring any abstractive summary against.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import Counter\ntext = "الذكاء الاصطناعي يغير التعليم بسرعة. الطلاب يتعلمون بمساعد ذكي شخصي. الطقس اليوم مشمس وجميل. التعليم بالذكاء الاصطناعي يحتاج معلمين مدربين."\nsentences = [s.strip() for s in text.split(".") if s.strip()]\nwords = [w for s in sentences for w in s.split()]\ncounts = Counter(words)\nscored = []\nfor index, sentence in enumerate(sentences):\n    score = sum(counts[w] for w in sentence.split())\n    scored.append((score, index, sentence))\nbest = sorted(scored, reverse=True)[:2]\nfor score, index, sentence in sorted(best, key=lambda item: item[1]):\n    print(sentence)',
          explanation: {
            ar: "(1) استيراد Counter. (2) فقرة فيها جملة طقس دخيلة. (3) تقطيعها جملًا عند النقطة. (4) كل كلمات الفقرة قائمة واحدة. (5) عدّ تكرار الكلمات. (6) قائمة درجات فارغة. (7) حلقة على الجمل بمواضعها. (8) درجة الجملة مجموع تكرار كلماتها. (9) حفظ الدرجة والموضع والجملة. (10) أعلى جملتين بالدرجة. (11) إعادة ترتيبهما بموضعهما الأصلي. (12) طباعة الملخص. لاحظ استبعاد جملة الطقس.",
            en: "(1) Import Counter. (2) Paragraph with an intruding weather sentence. (3) Split into sentences at periods. (4) All paragraph words in one list. (5) Count word frequencies. (6) Empty scores list. (7) Loop over sentences with positions. (8) Sentence score is sum of its words' frequencies. (9) Store score, position, sentence. (10) Top two sentences by score. (11) Reorder them by original position. (12) Print summary. Notice the weather sentence excluded.",
          },
          expectedOutput:
            "الذكاء الاصطناعي يغير التعليم بسرعة\nالتعليم بالذكاء الاصطناعي يحتاج معلمين مدربين",
        },
        table: {
          title: {
            ar: "استخراجي أم توليدي؟",
            en: "Extractive or abstractive?",
          },
          headers: {
            ar: ["وجه المقارنة", "استخراجي", "توليدي"],
            en: ["Comparison", "Extractive", "Abstractive"],
          },
          rows: [
            {
              cellsAr: [
                "الأمانة للمصدر",
                "جمل أصلية حرفيًا",
                "صياغة جديدة قد تهلوس",
              ],
              cellsEn: [
                "Source fidelity",
                "Original sentences verbatim",
                "New wording may hallucinate",
              ],
            },
            {
              cellsAr: ["القراءة", "قد تكون مقطعة الأسلوب", "سلسة كالإنسان"],
              cellsEn: [
                "Readability",
                "May be choppy in style",
                "Fluent like a human",
              ],
            },
            {
              cellsAr: [
                "الكلفة والسرعة",
                "رخيص وسريع",
                "نموذج كبير وكلفة أعلى",
              ],
              cellsEn: [
                "Cost and speed",
                "Cheap and fast",
                "Large model, higher cost",
              ],
            },
            {
              cellsAr: [
                "يناسب",
                "تقارير حساسة وقانونية",
                "نشرة ومحتوى تسويقي بمراجعة",
              ],
              cellsEn: [
                "Fits",
                "Sensitive and legal reports",
                "Newsletters and marketing with review",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إجابة باسترجاع أقرب فقرة",
          en: "Answering by retrieving the closest paragraph",
        },
        paragraphs: {
          ar: [
            "عندنا فقرات مصدر موثوق وسؤال، نسترجع الفقرة الأكثر كلمات مشتركة مع السؤال ونقدمها إجابة مسندة لمصدرها. هذه بذرة RAG: الإجابة من مصادرك لا من ذاكرة نموذج.",
            "الاسترجاع الحقيقي بتضمينات معنى يلتقط المرادفات، وعدّ الكلمات هنا تبسيط تعليمي للمنطق نفسه: قرّب ثم أجب من المقرب.",
          ],
          en: [
            "We have trusted source paragraphs and a question; we retrieve the paragraph with most shared words with the question and present it as a sourced answer. This is RAG's seed: answer from your sources, not model memory.",
            "Real retrieval with meaning embeddings captures synonyms; word counting here is a teaching simplification of the same logic: retrieve close, then answer from the retrieved.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'sources = [\n    "ساعات العمل من الأحد إلى الخميس من التاسعة صباحًا",\n    "سياسة الاسترجاع خلال ثلاثين يومًا مع الفاتورة",\n    "الشحن المجاني للطلبات فوق مئتي جنيه داخل القاهرة",\n]\nquestion = "ما سياسة الاسترجاع ومدتها؟"\nquery_words = set(question.replace("؟", "").split())\nbest = None\nbest_score = -1\nfor source in sources:\n    score = len(query_words & set(source.split()))\n    if score > best_score:\n        best, best_score = source, score\nprint("السؤال:", question)\nprint("الإجابة من المصدر:", best)',
          explanation: {
            ar: "(1) فقرات مصدر موثوق. (5) سؤال العميل. (6) كلمات السؤال مجموعة بعد حذف علامة الاستفهام. (7) أفضل فقرة لم تحدد بعد. (8) أفضل درجة تبدأ سالبة. (9) حلقة على الفقرات. (10) درجة الفقرة عدد كلماتها المشتركة مع السؤال؛ علامة & تقاطع مجموعتين. (11) إن تفوقت الدرجة... (12) حدّث الأفضل ودرجته. (13) طباعة السؤال. (14) طباعة الإجابة المسترجعة. جرّب سؤال شحن ولاحظ تغير الفقرة.",
            en: "(1) Trusted source paragraphs. (5) Customer question. (6) Question words as a set after removing question mark. (7) Best paragraph not yet set. (8) Best score starts negative. (9) Loop over paragraphs. (10) Paragraph score is shared word count with question; & is set intersection. (11) If score wins... (12) Update best and its score. (13) Print question. (14) Print retrieved answer. Try a shipping question and watch the paragraph change.",
          },
          expectedOutput:
            "السؤال: ما سياسة الاسترجاع ومدتها؟\nالإجابة من المصدر: سياسة الاسترجاع خلال ثلاثين يومًا مع الفاتورة",
        },
      },
      {
        title: {
          ar: "ترجمة بقاموس ثم حدودها",
          en: "Dictionary translation and its limits",
        },
        paragraphs: {
          ar: [
            "ترجمة كلمة بكلمة بقاموس صغير توضح لماذا فشلت الترجمة الحرفية تاريخيًا: ترتيب الكلمات والتعابير الاصطلاحية والمعاني المتعددة تحتاج سياق الجملة كلها، وهو ما تعلمته المحولات.",
            "جرّب ترجمة «أحب القهوة» حرفيًا تنجح، و«يدي على قلبي» بمعنى القلق تنهار. النموذج السياقي يختار المعنى بالموقف لا بالقاموس وحده.",
          ],
          en: [
            "Word-by-word translation with a small dictionary shows why literal translation historically failed: word order, idioms, and multiple meanings need whole-sentence context, which transformers learned.",
            "Try translating 'I love coffee' literally and it succeeds; an Arabic idiom meaning anxiety collapses. The contextual model chooses meaning by situation, not dictionary alone.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'dictionary = {"أحب": "I love", "القهوة": "coffee", "صباحًا": "in the morning", "يدي": "my hand", "على": "on", "قلبي": "my heart"}\nfor sentence in ["أحب القهوة صباحًا", "يدي على قلبي"]:\n    translated = " ".join(dictionary.get(word, word) for word in sentence.split())\n    print(sentence, "=>", translated)',
          explanation: {
            ar: "(1) قاموس ترجمة تعليمي. (2) حلقة على جملتين إحداهما تعبير اصطلاحي. (3) ترجمة كل كلمة بقاموسها ودمجها بمسافات. (4) طباعة الأصل والترجمة. لاحظ نجاح الأولى وانهيار معنى الثانية رغم صحة كلماتها.",
            en: "(1) Teaching translation dictionary. (2) Loop over two sentences, one idiomatic. (3) Translate each word by dictionary and join with spaces. (4) Print original and translation. Notice the first succeeds and the second's meaning collapses despite correct words.",
          },
          expectedOutput:
            "أحب القهوة صباحًا => I love coffee in the morning\nيدي على قلبي => my hand on my heart",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إسناد الإجابة لمصدرها",
            en: "Warning: cite the answer's source",
          },
          body: {
            ar: "في RAG اعرض مصدر الفقرة المسترجعة مع الإجابة، وإن لم تجد مصدرًا قريبًا قل لا أعرف بدل توليد إجابة مخترعة بثقة.",
            en: "In RAG show the retrieved paragraph's source with the answer, and if no close source is found say I do not know instead of generating an invented confident answer.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تلخيص توليدي لمحتوى حساس بلا مراجعة",
          en: "Mistake: abstractive summary of sensitive content without review",
        },
        body: {
          ar: "أرقام وشروط قانونية قد تتبدل بالصياغة. استخراجي أو مراجعة بشرية صارمة للمحتوى الحساس.",
          en: "Numbers and legal terms may change in rephrasing. Extractive or strict human review for sensitive content.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: RAG بمصادر قديمة أو ملوثة",
          en: "Mistake: RAG with old or polluted sources",
        },
        body: {
          ar: "النموذج سيجيب بثقة من مصدر خاطئ استرجعته. حدّث مصادرك ونقّها ونسّخ إصداراتها.",
          en: "The model will confidently answer from a wrong source you retrieved. Update, clean, and version your sources.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إجابة بلا مصدر قريب",
          en: "Mistake: answering with no close source",
        },
        body: {
          ar: "إن كان أقرب مصدر بعيدًا عن السؤال، فالصواب الاعتذار والتحويل لإنسان لا الاختراع.",
          en: "If the closest source is far from the question, the right move is apologizing and routing to a human, not inventing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ملخص ثلاث جمل",
          en: "Exercise: three-sentence summary",
        },
        prompt: {
          ar: "بفقرة من خمس جمل تكتبها، لخّص استخراجيًا بأعلى جملتين درجة كلمات مفتاحية وبترتيبهما الأصلي.",
          en: "With a five-sentence paragraph you write, summarize extractively with the top two keyword-scored sentences in original order.",
        },
        requirements: {
          ar: [
            "درجة لكل جملة بعدّ كلماتها المتكررة.",
            "جملة دخيلة واحدة على الأقل تستبعد.",
          ],
          en: [
            "Score per sentence by repeated word counts.",
            "At least one intruding sentence excluded.",
          ],
        },
        hint: {
          ar: "عدّل مثال ملخص الدرس بفقرتك.",
          en: "Modify the lesson summary example with your paragraph.",
        },
        solution: {
          language: "python",
          code: 'from collections import Counter\ntext = "الرياضة تحسن الصحة والنوم. ممارسة الرياضة يوميًا تقوي القلب. أسعار الذهب ارتفعت اليوم. الصحة الجيدة تحتاج رياضة وغذاء متوازنًا. النوم العميق يريح الجسم والعقل."\nsentences = [s.strip() for s in text.split(".") if s.strip()]\ncounts = Counter(w for s in sentences for w in s.split())\nscored = [(sum(counts[w] for w in s.split()), i, s) for i, s in enumerate(sentences)]\nbest = sorted(scored, reverse=True)[:2]\nfor score, index, sentence in sorted(best, key=lambda item: item[1]):\n    print(sentence)',
          explanation: {
            ar: "جمل الرياضة والصحة تتقاسم كلمات مفتاحية فتتصدر، وجملة الذهب الدخيلة تستبعد.",
            en: "Sport and health sentences share keywords and top the list; the intruding gold sentence is excluded.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مجيب مصادر صغير",
          en: "Exercise: small source answerer",
        },
        prompt: {
          ar: "بأربع فقرات مصدر وسؤالين، استرجع أقرب فقرة لكل سؤال واطبعها مع درجتها، واعتذر إن كانت الدرجة صفرًا.",
          en: "With four source paragraphs and two questions, retrieve the closest paragraph per question, print with score, and apologize if score is zero.",
        },
        requirements: {
          ar: ["تقاطع كلمات للدرجة.", "شرط اعتذار عند صفر."],
          en: ["Word intersection for score.", "Apology condition at zero."],
        },
        hint: {
          ar: "دالة استرجاع تستدعى لكل سؤال.",
          en: "A retrieval function called per question.",
        },
        solution: {
          language: "python",
          code: 'sources = ["مواعيد العيادة من السبت إلى الخميس", "الحجز بالهاتف أو الموقع الإلكتروني", "الكشف الأول مجاني للأطفال", "العنوان شارع الجامعة بجوار المكتبة"]\ndef answer(question):\n    query = set(question.replace("؟", "").split())\n    best, best_score = None, 0\n    for source in sources:\n        score = len(query & set(source.split()))\n        if score > best_score:\n            best, best_score = source, score\n    return best if best_score > 0 else "لا أعرف، حوّل لموظف"\n\nprint(answer("كيف يتم الحجز؟"))\nprint(answer("هل يوجد موقف سيارات؟"))',
          explanation: {
            ar: "سؤال الحجز يسترجع فقرة الحجز، وسؤال الموقف بلا مصدر قريب يعتذر بدل الاختراع.",
            en: "The booking question retrieves the booking paragraph; the parking question with no close source apologizes instead of inventing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الترجمة السياقية تتجاوز القاموس الحرفي والتعابير.",
      "التلخيص الاستخراجي أمين والتوليدي أجمل وأخطر.",
      "RAG استرجاع من مصادرك ثم توليد مقيد بها ومسند.",
      "جودة RAG من مصادرك وتقطيعك واسترجاعك قبل نموذجك.",
      "لا مصدر قريب يعني لا أعرف، لا إجابة مخترعة.",
    ],
    takeawaysEn: [
      "Contextual translation surpasses literal dictionary and idioms.",
      "Extractive summary is faithful; abstractive is nicer and riskier.",
      "RAG is retrieval from your sources then generation constrained and cited.",
      "RAG quality comes from sources, chunking, retrieval before model.",
      "No close source means I do not know, not an invented answer.",
    ],
    glossary: [
      {
        term: "Machine translation",
        definition: {
          ar: "الترجمة الآلية: تحويل نص بين لغتين بسياقه ومعناه.",
          en: "Converting text between languages with context and meaning.",
        },
      },
      {
        term: "Extractive summarization",
        definition: {
          ar: "التلخيص الاستخراجي: اختيار أهم جمل الأصل كما هي.",
          en: "Choosing the original's most important sentences as they are.",
        },
      },
      {
        term: "Abstractive summarization",
        definition: {
          ar: "التلخيص التوليدي: إعادة صياغة المعنى بكلمات جديدة.",
          en: "Rephrasing meaning in new words.",
        },
      },
      {
        term: "RAG",
        definition: {
          ar: "البحث المعزز بالتوليد: استرجاع مصادر ثم إجابة مقيدة بها.",
          en: "Retrieving sources then answering constrained by them.",
        },
      },
      {
        term: "Hallucination",
        definition: {
          ar: "الهلوسة: توليد معلومة مخترعة بصياغة واثقة.",
          en: "Generating invented information in confident wording.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: retrieval answer\nsources = ["الشحن خلال يومين", "الاسترجاع خلال ثلاثين يومًا"]\nquery = set("ما مدة الاسترجاع؟".replace("؟", "").split())\nbest = max(sources, key=lambda s: len(query & set(s.split())))\nprint(best)',
    quiz: [
      {
        questionAr:
          "تقرير قانوني بأرقام وشروط دقيقة يحتاج تلخيصًا. الاختيار الأسلم؟",
        questionEn:
          "A legal report with precise numbers and terms needs summarizing. Safest choice?",
        optionsAr: [
          "استخراجي بجمل أصلية أو توليدي بمراجعة بشرية صارمة",
          "توليدي حر بلا مراجعة",
          "حذف الأرقام والشروط",
          "ترجمة التقرير أولًا",
        ],
        optionsEn: [
          "Extractive with original sentences or abstractive with strict human review",
          "Free abstractive without review",
          "Delete numbers and terms",
          "Translate the report first",
        ],
        answer: 0,
        explanationAr: "حساسية المحتوى تفرض أمانة المصدر على جمال الصياغة.",
        explanationEn:
          "Content sensitivity imposes source fidelity over wording beauty.",
      },
      {
        questionAr:
          "روبوت RAG يجيب من سياسة استرجاع قديمة حذفتها الشركة. الخلل أين؟",
        questionEn:
          "A RAG bot answers from an old return policy the company deleted. Where is the flaw?",
        optionsAr: [
          "في درجة حرارة التوليد فقط",
          "في المصادر المسترجعة القديمة لا في صياغة النموذج",
          "في لغة السؤال",
          "لا خلل ما دامت الصياغة جميلة",
        ],
        optionsEn: [
          "Only in generation temperature",
          "In the old retrieved sources, not the model's wording",
          "In question language",
          "No flaw if wording is beautiful",
        ],
        answer: 1,
        explanationAr: "RAG أمين لمصادره؛ مصادر خاطئة تعني إجابات خاطئة واثقة.",
        explanationEn:
          "RAG is faithful to its sources; wrong sources mean confidently wrong answers.",
      },
      {
        questionAr: "أقرب مصدر لسؤال عميل درجته صفر. تصرف النظام الصحيح؟",
        questionEn:
          "The closest source to a customer question scores zero. Correct system behavior?",
        optionsAr: [
          "توليد إجابة محتملة بثقة",
          "اختيار مصدر عشوائي",
          "الاعتذار والتحويل لإنسان بدل اختراع إجابة",
          "تجاهل العميل",
        ],
        optionsEn: [
          "Generate a plausible answer confidently",
          "Choose a random source",
          "Apologize and route to a human instead of inventing an answer",
          "Ignore the customer",
        ],
        answer: 2,
        explanationAr: "غياب المصدر يعني غياب الإذن بالإجابة في RAG المنضبط.",
        explanationEn:
          "Absence of source means absence of permission to answer in disciplined RAG.",
      },
      {
        questionAr: "لماذا تفشل ترجمة قاموس كلمة بكلمة في التعابير الاصطلاحية؟",
        questionEn:
          "Why does word-by-word dictionary translation fail on idioms?",
        optionsAr: [
          "لأن القاموس صغير دائمًا",
          "لأن التعابير بلا معنى",
          "لأن الترجمة مستحيلة",
          "لأن معنى التعبير من سياقه الكلي لا مجموع كلماته الحرفية",
        ],
        optionsEn: [
          "Because dictionary is always small",
          "Because idioms are meaningless",
          "Because translation is impossible",
          "Because idiom meaning comes from whole context, not sum of literal words",
        ],
        answer: 3,
        explanationAr: "السياق يحسم المعنى الذي تعجز عنه المقابلات المنفردة.",
        explanationEn:
          "Context decides meaning that single correspondences cannot.",
      },
    ],
  },
  {
    slug: "nlp-evaluation-metrics",
    titleAr: "تقييم النماذج: دقة وضبط واستدعاء وقياس عادل (Model Evaluation)",
    titleEn:
      "Model evaluation: accuracy, precision, recall, and fair measurement",
    summaryAr:
      "نموذج بلا قياس صادق وهم. تتعلم مصفوفة الارتباك والدقة والضبط والاستدعاء وF1 بحساب يدوي، وقياس الترجمة والتلخيص، وخط الأساس والتسرب واختبار البشر، وكيف تختار مقياسًا يناسب كلفة أخطائك لا مقياسًا يجمّل نتيجتك.",
    summaryEn:
      "A model without honest measurement is an illusion. You learn confusion matrix, accuracy, precision, recall, and F1 by manual calculation, translation and summarization measurement, baselines, leakage, and human testing, and how to choose a metric fitting your error costs, not one beautifying your result.",
    duration: "70 دقيقة",
    source: "https://scikit-learn.org/stable/modules/model_evaluation.html",
    prerequisitesAr: [
      "الدروس السابقة: تصنيف وتقسيم تدريب واختبار ومهام تطبيقية.",
      "تعرف النسب والقسمة والقواميس والحلقات.",
    ],
    prerequisitesEn: [
      "Previous lessons: classification, train/test split, applied tasks.",
      "You know ratios, division, dictionaries, and loops.",
    ],
    objectivesAr: [
      "بناء مصفوفة ارتباك من تنبؤات وصوابها.",
      "حساب الدقة والضبط والاستدعاء وF1 وتفسير كل منها.",
      "اختيار مقياس بحسب كلفة الخطأين في مهمتك.",
      "قياس ترجمة وتلخيص بحدود المقاييس الآلية.",
      "كشف التسرب وخط الأساس الضعيف وتقييم البشر.",
    ],
    objectivesEn: [
      "Build a confusion matrix from predictions and truth.",
      "Compute accuracy, precision, recall, and F1 and interpret each.",
      "Choose a metric by the two errors' costs in your task.",
      "Measure translation and summarization with automatic metric limits.",
      "Detect leakage, weak baselines, and human evaluation.",
    ],
    explanationAr: [
      "مصفوفة الارتباك (Confusion Matrix) جدول يقارن تنبؤ النموذج بالصواب: إيجابي صحيح أصابه، وإيجابي كاذب ادعاه خطأ، وسلبي كاذب فاته، وسلبي صحيح نفاه صوابًا. كل مقاييس التصنيف تولد من هذه الخانات الأربع، وقراءتها تخبرك نوع أخطائك لا عددها فقط.",
      "الدقة (Accuracy) نسبة الصواب الكلي وتضلل مع اختلال الفئات. الضبط (Precision) من كل ما ادعاه النموذج إيجابيًا كم كان صوابًا، والاستدعاء (Recall) من كل الإيجابي الحقيقي كم التقطه. مقياس F1 متوسط توافقي يوازنهما في رقم واحد. كشف الاحتيال يقدّم الاستدعاء فلا يفوت محتال، وفلتر البريد يقدّم الضبط فلا يضيع بريد مهم.",
      "مقاييس التوليد أصعب: BLEU للترجمة وROUGE للتلخيص يقارنان كلمات الناتج بمرجع بشري، فيكافئان التشابه السطحي وقد يعاقبان صياغة صحيحة مختلفة. لذلك يجمع المحترفون مقياسًا آليًا سريعًا وتقييم بشر يقرؤون المعنى والطلاقة والأمانة، خاصة بالعربية ولهجاتها.",
      "قياس عادل يعني اختبارًا محجوبًا لم يلمسه التدريب ولا الضبط ولا اختيار النموذج مرارًا، وخط أساس (Baseline) بسيط تقارن به: أغلبية الفئات أو قواعد أو بايز. نموذج لا يهزم خط أساسه لا يستحق كلفته، وتسرب (Leakage) معلومة الاختبار إلى التدريب يجعل كل أرقامك كذبًا جميلًا.",
    ],
    explanationEn: [
      "The confusion matrix is a table comparing model prediction with truth: true positive it caught, false positive it wrongly claimed, false negative it missed, true negative it rightly denied. All classification metrics are born from these four cells, and reading it tells you your error types, not only their count.",
      "Accuracy is overall correctness ratio and misleads with class imbalance. Precision is, of all the model claimed positive, how much was right; recall is, of all true positives, how much it caught. F1 is a harmonic mean balancing them in one number. Fraud detection prioritizes recall so no fraudster escapes; spam filtering prioritizes precision so no important mail is lost.",
      "Generation metrics are harder: BLEU for translation and ROUGE for summarization compare output words with a human reference, rewarding surface similarity and possibly punishing correct different wording. Professionals therefore combine a fast automatic metric with human evaluation reading meaning, fluency, and fidelity, especially in Arabic and its dialects.",
      "Fair measurement means a held-out test untouched by training, tuning, or repeated model selection, and a simple baseline to compare against: majority class, rules, or Bayes. A model not beating its baseline does not deserve its cost, and leakage of test information into training makes all your numbers beautiful lies.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مصفوفة ارتباك بيدك",
          en: "Start here: confusion matrix by hand",
        },
        paragraphs: {
          ar: [
            "تنبؤات نموذج مشاعر وصوابها لعشرة تعليقات، نعدّ الخانات الأربع ونطبعها. من هذه الأعداد الأربعة وحدها ستولد كل مقاييس الدرس، فافهمها جيدًا قبل أي صيغة.",
            "اقرأ كل خانة جملة: إيجابي كاذب يعني مدحنا تعليقًا غاضبًا، وسلبي كاذب يعني ظلمنا تعليقًا سعيدًا، ولكل منهما كلفة مختلفة في عملك.",
          ],
          en: [
            "Sentiment model predictions and truth for ten reviews; we count the four cells and print them. From these four numbers alone all the lesson's metrics are born, so understand them well before any formula.",
            "Read each cell as a sentence: false positive means we praised an angry review; false negative means we wronged a happy review; each has a different cost in your work.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'truth = ["إيجابي", "إيجابي", "سلبي", "سلبي", "إيجابي", "سلبي", "إيجابي", "سلبي", "سلبي", "إيجابي"]\npred = ["إيجابي", "سلبي", "سلبي", "إيجابي", "إيجابي", "سلبي", "إيجابي", "سلبي", "إيجابي", "إيجابي"]\ntp = sum(1 for t, p in zip(truth, pred) if t == "إيجابي" and p == "إيجابي")\nfp = sum(1 for t, p in zip(truth, pred) if t == "سلبي" and p == "إيجابي")\nfn = sum(1 for t, p in zip(truth, pred) if t == "إيجابي" and p == "سلبي")\ntn = sum(1 for t, p in zip(truth, pred) if t == "سلبي" and p == "سلبي")\nprint("إيجابي صحيح:", tp, "إيجابي كاذب:", fp)\nprint("سلبي كاذب:", fn, "سلبي صحيح:", tn)',
          explanation: {
            ar: "(1) الصواب الحقيقي لعشرة تعليقات. (2) تنبؤات النموذج لها بنفس الترتيب. (3) عدّ إيجابي صحيح: صواب وتنبؤ إيجابيان. (4) إيجابي كاذب: صواب سلبي وتنبؤ إيجابي. (5) سلبي كاذب: صواب إيجابي وتنبؤ سلبي. (6) سلبي صحيح: كلاهما سلبي. (7) طباعة الصف الأول. (8) طباعة الصف الثاني. تحقق أن مجموع الخانات عشرة.",
            en: "(1) True labels for ten reviews. (2) Model predictions in same order. (3) Count true positive: truth and prediction positive. (4) False positive: truth negative, prediction positive. (5) False negative: truth positive, prediction negative. (6) True negative: both negative. (7) Print first row. (8) Print second row. Verify cells sum to ten.",
          },
          expectedOutput:
            "إيجابي صحيح: 4 إيجابي كاذب: 2\nسلبي كاذب: 1 سلبي صحيح: 3",
        },
        table: {
          title: {
            ar: "خانات المصفوفة وكلفتها",
            en: "Matrix cells and their costs",
          },
          headers: {
            ar: ["الخانة", "معناها", "مثال كلفة"],
            en: ["Cell", "Its meaning", "Cost example"],
          },
          rows: [
            {
              cellsAr: [
                "إيجابي صحيح",
                "التقطنا الإيجابي فعلًا",
                "عميل سعيد عرفناه",
              ],
              cellsEn: [
                "True positive",
                "We caught the truly positive",
                "Happy customer recognized",
              ],
            },
            {
              cellsAr: [
                "إيجابي كاذب",
                "ادعينا إيجابية غير موجودة",
                "غاضب عاملناه كسعيد ففاتنا إصلاحه",
              ],
              cellsEn: [
                "False positive",
                "We claimed non-existent positivity",
                "Angry treated as happy, missed fixing",
              ],
            },
            {
              cellsAr: [
                "سلبي كاذب",
                "فاتنا إيجابي حقيقي",
                "سعيد ظنناه غاضبًا فأزعجناه بمتابعة",
              ],
              cellsEn: [
                "False negative",
                "We missed a true positive",
                "Happy thought angry, annoyed with follow-up",
              ],
            },
            {
              cellsAr: [
                "سلبي صحيح",
                "نفينا السلبية صوابًا",
                "غاضب عرفناه وتدخلنا",
              ],
              cellsEn: [
                "True negative",
                "We rightly denied negativity",
                "Angry recognized and we intervened",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "دقة وضبط واستدعاء وF1",
          en: "Accuracy, precision, recall, and F1",
        },
        paragraphs: {
          ar: [
            "من خانات المثال السابق نحسب المقاييس الأربعة ونفسر كل رقم جملة عربية. لاحظ أن الدقة وحدها تخفي نوعي الخطأ، والضبط والاستدعاء يكشفانهما منفصلين.",
            "اختيار المقياس قرار عمل لا رياضيات فقط: اسأل أي خطأ أغلى عندك، ثم راقب مقياسه أولًا دون إهمال البقية.",
          ],
          en: [
            "From the previous example's cells we compute the four metrics and interpret each number as an Arabic sentence. Notice accuracy alone hides both error types, while precision and recall reveal them separately.",
            "Choosing a metric is a business decision, not only mathematics: ask which error costs you more, then watch its metric first without neglecting the rest.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'tp, fp, fn, tn = 4, 2, 1, 3\naccuracy = (tp + tn) / (tp + fp + fn + tn)\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nf1 = 2 * precision * recall / (precision + recall)\nprint("الدقة:", round(accuracy, 3))\nprint("الضبط:", round(precision, 3))\nprint("الاستدعاء:", round(recall, 3))\nprint("F1:", round(f1, 3))',
          explanation: {
            ar: "(1) خانات المصفوفة من المثال السابق. (2) الدقة: الصواب كله على المجموع. (3) الضبط: إيجابي صحيح على كل ادعاء إيجابي. (4) الاستدعاء: إيجابي صحيح على كل إيجابي حقيقي. (5) F1 متوسط توافقي يوازن الضبط والاستدعاء. (6) طباعة الدقة. (7) طباعة الضبط. (8) طباعة الاستدعاء. (9) طباعة F1. جرّب جعل إيجابي كاذب صفرًا ولاحظ صعود الضبط لواحد.",
            en: "(1) Matrix cells from previous example. (2) Accuracy: all correct over total. (3) Precision: true positive over all positive claims. (4) Recall: true positive over all true positives. (5) F1 harmonic mean balancing precision and recall. (6) Print accuracy. (7) Print precision. (8) Print recall. (9) Print F1. Try making false positive zero and watch precision rise to one.",
          },
          expectedOutput: "الدقة: 0.7\nالضبط: 0.667\nالاستدعاء: 0.8\nF1: 0.727",
        },
      },
      {
        title: {
          ar: "خط أساس وتقييم توليد بسيط",
          en: "Baseline and simple generation evaluation",
        },
        paragraphs: {
          ar: [
            "نقارن نموذجنا بخط أساس الأغلبية: تنبؤ الفئة الأكثر دائمًا. إن لم يتفوق نموذجك المعقد عليه بوضوح، فكلفته غير مبررة مهما بدا رقمه جميلًا وحده.",
            "وللتلخيص نقيس تداخل كلمات الملخص مع مرجع بشري نسبة بسيطة تشبه روح ROUGE، مع تذكر أنها تكافئ التشابه السطحي لا صحة المعنى.",
          ],
          en: [
            "We compare our model with the majority baseline: always predict the most frequent class. If your complex model does not clearly beat it, its cost is unjustified however beautiful its number alone looks.",
            "For summarization we measure summary word overlap with a human reference, a simple ratio resembling ROUGE's spirit, remembering it rewards surface similarity, not meaning correctness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'truth = ["إيجابي"] * 9 + ["سلبي"]\nbaseline_accuracy = truth.count("إيجابي") / len(truth)\nprint("دقة خط أساس الأغلبية:", baseline_accuracy)\nreference = set("الذكاء الاصطناعي يغير التعليم".split())\nsummary = set("الذكاء الاصطناعي يطور التعليم والطب".split())\noverlap = len(reference & summary) / len(reference)\nprint("تداخل كلمات الملخص:", round(overlap, 3))',
          explanation: {
            ar: "(1) صواب مختل: تسعة إيجابي وسلبي واحد. (2) دقة تنبؤ الأغلبية دائمًا. (3) طباعتها تسعين بالمئة رغم غباء الأسلوب. (4) كلمات مرجع بشري مجموعة. (5) كلمات ملخص نموذج مجموعة. (6) نسبة المشترك إلى المرجع. (7) طباعة التداخل. الدرس: رقم جميل بلا خط أساس وسياق قد يكون خدعة.",
            en: "(1) Imbalanced truth: nine positive, one negative. (2) Accuracy of always predicting majority. (3) Print it ninety percent despite the method's dumbness. (4) Human reference words as set. (5) Model summary words as set. (6) Shared ratio to reference. (7) Print overlap. Lesson: a beautiful number without baseline and context may be a trick.",
          },
          expectedOutput: "دقة خط أساس الأغلبية: 0.9\nتداخل كلمات الملخص: 0.75",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التسرب يفسد كل قياس",
            en: "Warning: leakage corrupts every measurement",
          },
          body: {
            ar: "مفردات أو ضبط أو اختيار نموذج لمس الاختبار يجعل نتيجتك متفائلة كاذبة. اعزل الاختبار من أول يوم ولا تفتحه إلا للقياس الأخير.",
            en: "Vocabulary, tuning, or model selection touching the test makes your result falsely optimistic. Isolate the test from day one and open it only for final measurement.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة واحدة مع فئات مختلة",
          en: "Mistake: single accuracy with imbalanced classes",
        },
        body: {
          ar: "أغلبية تسعين بالمئة تعطي دقة جميلة لنموذج أعمى عن الأقلية المهمة. اعرض ضبط واستدعاء كل فئة.",
          en: "Ninety percent majority gives beautiful accuracy to a model blind to the important minority. Show each class's precision and recall.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقياس آلي وحده للترجمة والتلخيص",
          en: "Mistake: automatic metric alone for translation and summary",
        },
        body: {
          ar: "BLEU وROUGE سطحيان؛ صياغة صحيحة مختلفة قد تعاقب وخطأ معنوي قد يكافأ. أضف تقييم بشر.",
          en: "BLEU and ROUGE are surface-level; correct different wording may be punished and meaning error rewarded. Add human evaluation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار نموذج على الاختبار مرارًا",
          en: "Mistake: repeatedly selecting a model on the test",
        },
        body: {
          ar: "كل اختيار بالاختبار يحوله تدريبًا مقنعًا. استخدم قسم تحقق للاختيار واختبارًا أخيرًا واحدًا.",
          en: "Each selection by test turns it into disguised training. Use a validation split for selection and one final test.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مقاييس كشف احتيال",
          en: "Exercise: fraud detection metrics",
        },
        prompt: {
          ar: "بخانات مصفوفة تختارها لكشف احتيال، احسب الضبط والاستدعاء واشرح أيهما تقدم ولماذا في تعليق.",
          en: "With matrix cells you choose for fraud detection, compute precision and recall and explain which you prioritize and why in a comment.",
        },
        requirements: {
          ar: ["أعداد واقعية مختلة الفئات.", "تعليق يبرر أولوية المقياس."],
          en: [
            "Realistic imbalanced numbers.",
            "Comment justifying metric priority.",
          ],
        },
        hint: {
          ar: "فوات محتال أغلى من إنذار كاذب غالبًا.",
          en: "Missing a fraudster is usually costlier than a false alarm.",
        },
        solution: {
          language: "python",
          code: '# نقدم الاستدعاء لأن فوات احتيال أغلى من مراجعة إنذار كاذب\ntp, fp, fn, tn = 45, 20, 5, 930\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nprint("الضبط:", round(precision, 3))\nprint("الاستدعاء:", round(recall, 3))',
          explanation: {
            ar: "الاستدعاء العالي يعني التقاط معظم الاحتيال، وثمنه إنذارات كاذبة تراجع بشريًا.",
            en: "High recall means catching most fraud, at the cost of false alarms reviewed by humans.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هزم خط الأساس",
          en: "Exercise: beating the baseline",
        },
        prompt: {
          ar: "بصواب وتنبؤات نموذج، احسب دقة النموذج ودقة أغلبية الفئات واطبع الفرق وحكمًا على جدوى النموذج.",
          en: "With truth and model predictions, compute model accuracy and majority accuracy, print the difference and a judgment on model worth.",
        },
        requirements: {
          ar: ["عدّ الصواب بمقارنة القائمتين.", "حكم شرطي بحسب الفرق."],
          en: [
            "Count correctness by comparing lists.",
            "Conditional judgment by difference.",
          ],
        },
        hint: {
          ar: "zip يقارن كل تنبؤ بصوابه.",
          en: "zip compares each prediction with its truth.",
        },
        solution: {
          language: "python",
          code: 'truth = ["إيجابي", "سلبي", "إيجابي", "إيجابي", "سلبي", "إيجابي", "سلبي", "إيجابي"]\npred = ["إيجابي", "سلبي", "سلبي", "إيجابي", "سلبي", "إيجابي", "إيجابي", "إيجابي"]\nmodel_accuracy = sum(1 for t, p in zip(truth, pred) if t == p) / len(truth)\nbaseline = max(truth.count("إيجابي"), truth.count("سلبي")) / len(truth)\nprint("النموذج:", model_accuracy, "الأساس:", baseline)\nprint("يستحق؟", "نعم" if model_accuracy > baseline else "لا")',
          explanation: {
            ar: "مقارنة الدقتين تكشف إن كان النموذج يضيف قيمة فوق تنبؤ الأغلبية الأعمى.",
            en: "Comparing accuracies reveals whether the model adds value above blind majority prediction.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصفوفة الارتباك أصل كل مقاييس التصنيف الأربعة.",
      "الدقة تضلل مع الاختلال، والضبط والاستدعاء يكشفان الخطأين.",
      "F1 يوازن الضبط والاستدعاء في رقم واحد.",
      "مقاييس التوليد سطحية تحتاج تقييم بشر بجانبها.",
      "اختبار محجوب وخط أساس بسيط شرطا قياس عادل.",
    ],
    takeawaysEn: [
      "The confusion matrix is the origin of all four classification metrics.",
      "Accuracy misleads with imbalance; precision and recall reveal both errors.",
      "F1 balances precision and recall in one number.",
      "Generation metrics are surface-level, needing human evaluation beside them.",
      "Held-out test and simple baseline are conditions of fair measurement.",
    ],
    glossary: [
      {
        term: "Confusion matrix",
        definition: {
          ar: "مصفوفة الارتباك: جدول تنبؤ مقابل صواب بأربع خانات.",
          en: "A prediction-versus-truth table with four cells.",
        },
      },
      {
        term: "Precision",
        definition: {
          ar: "الضبط: من ادعاءات الإيجابي كم كان صوابًا.",
          en: "Of positive claims, how many were right.",
        },
      },
      {
        term: "Recall",
        definition: {
          ar: "الاستدعاء: من الإيجابي الحقيقي كم التقط النموذج.",
          en: "Of true positives, how many the model caught.",
        },
      },
      {
        term: "F1 score",
        definition: {
          ar: "مقياس يوازن الضبط والاستدعاء بمتوسط توافقي.",
          en: "A metric balancing precision and recall by harmonic mean.",
        },
      },
      {
        term: "Leakage",
        definition: {
          ar: "التسرب: وصول معلومة الاختبار إلى التدريب فيفسد القياس.",
          en: "Test information reaching training, corrupting measurement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — NLP demo: precision and recall\ntp, fp, fn = 8, 2, 1\nprint("precision:", round(tp / (tp + fp), 3))\nprint("recall:", round(tp / (tp + fn), 3))',
    quiz: [
      {
        questionAr:
          "كشف احتيال: فوات محتال يكلف آلافًا وإنذار كاذب يكلف مراجعة دقائق. تقدم أي مقياس؟",
        questionEn:
          "Fraud detection: missing a fraudster costs thousands, false alarm costs minutes of review. Prioritize which metric?",
        optionsAr: [
          "الاستدعاء، لالتقاط أكبر قدر من الاحتيال الحقيقي",
          "الضبط وحده",
          "الدقة العامة وحدها",
          "سرعة النموذج فقط",
        ],
        optionsEn: [
          "Recall, to catch as much true fraud as possible",
          "Precision alone",
          "Overall accuracy alone",
          "Model speed only",
        ],
        answer: 0,
        explanationAr: "كلفة الخطأ تحدد المقياس الحارس في مهمتك.",
        explanationEn:
          "Error cost determines the guarding metric in your task.",
      },
      {
        questionAr: "دقة نموذجك 92% وخط أساس الأغلبية 91%. استنتاجك؟",
        questionEn:
          "Your model accuracy 92% and majority baseline 91%. Your conclusion?",
        optionsAr: [
          "نموذج عبقري مؤكد",
          "قيمة مضافة هزيلة قد لا تبرر كلفة النموذج وتعقيده",
          "الأساس يجب حذفه",
          "الدقة وحدها تكفي للإنتاج",
        ],
        optionsEn: [
          "Certainly a genius model",
          "Marginal added value possibly not justifying model cost and complexity",
          "Baseline must be deleted",
          "Accuracy alone suffices for production",
        ],
        answer: 1,
        explanationAr: "المقارنة بالأساس تكشف القيمة الحقيقية لا الرقم المجرد.",
        explanationEn:
          "Baseline comparison reveals true value, not the bare number.",
      },
      {
        questionAr: "ملخص توليدي درجته ROUGE عالية لكنه بدّل رقمًا مهمًا. الدرس؟",
        questionEn:
          "An abstractive summary scores high ROUGE but changed an important number. The lesson?",
        optionsAr: [
          "ROUGE يكذب دائمًا فاحذفه",
          "الرقم لا يهم في الملخص",
          "المقياس السطحي لا يضمن صحة المعنى؛ راجع بشرًا المحتوى الحساس",
          "الملخص ممتاز بلا شك",
        ],
        optionsEn: [
          "ROUGE always lies, delete it",
          "Numbers do not matter in summaries",
          "Surface metric does not guarantee meaning correctness; human-review sensitive content",
          "Summary is undoubtedly excellent",
        ],
        answer: 2,
        explanationAr: "تداخل الكلمات لا يرى انقلاب الحقائق.",
        explanationEn: "Word overlap does not see fact flipping.",
      },
      {
        questionAr:
          "ضبطت عتبة نموذجك على الاختبار عشر مرات واخترت الأفضل. قياسك؟",
        questionEn:
          "You tuned your model's threshold on the test ten times and chose the best. Your measurement?",
        optionsAr: [
          "أدق قياس ممكن",
          "لا أثر للاختيار المتكرر",
          "العتبة لا علاقة لها بالقياس",
          "ملوث؛ الاختبار صار أداة اختيار لا قياسًا أخيرًا صادقًا",
        ],
        optionsEn: [
          "Most accurate possible measurement",
          "Repeated selection has no effect",
          "Threshold is unrelated to measurement",
          "Contaminated; test became a selection tool, not honest final measurement",
        ],
        answer: 3,
        explanationAr: "الاختيار بالاختبار تسرب مقنع يفائل النتيجة.",
        explanationEn:
          "Selection by test is disguised leakage flattering the result.",
      },
    ],
  },
];
