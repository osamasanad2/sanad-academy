import type { CourseLesson } from "@/data/course-types";

/** Unit 3: pretraining data, scaling laws, SFT, RLHF/DPO, LoRA/QLoRA/quantization. */
export const transformersLlmsUnit3Lessons: CourseLesson[] = [
  {
    slug: "pretraining-data-pipeline",
    titleAr:
      "التدريب المسبق وبياناته (Pretraining & Data): من نص الويب إلى إشارات تعليم",
    titleEn: "Pretraining and Its Data: From Web Text to Teaching Signals",
    summaryAr:
      "النموذج الأساسي (Base Model) يولد من تدريب مسبق على نصوص هائلة: جمع وتنقية وإزالة تكرار وتقطيع وتعبئة نوافذ. نتعلم خط أنابيب البيانات وقراراته المصيرية: الجودة مقابل الكمية، وتوازن اللغات، وحقوق النصوص وخصوصيتها، ولماذا البيانات هي المنهج الحقيقي للنموذج.",
    summaryEn:
      "The base model is born from pretraining on enormous text: collection, cleaning, deduplication, tokenization, and window packing. We learn the data pipeline and its fateful decisions: quality versus quantity, language balance, text rights and privacy, and why data is the model's true curriculum.",
    duration: "80 دقيقة",
    source: "https://arxiv.org/abs/2005.14165",
    prerequisitesAr: [
      "هدف توقّع الرمز التالي والخسارة.",
      "التقطيع BPE والمفردات.",
    ],
    prerequisitesEn: [
      "Next-token objective and loss.",
      "BPE tokenization and vocabulary.",
    ],
    objectivesAr: [
      "وصف مراحل خط أنابيب بيانات التدريب المسبق.",
      "شرح إزالة التكرار والتنقية وأثرهما على الجودة.",
      "تجهيز نوافذ تدريب مزاحة الهدف من نص.",
      "مناقشة حقوق البيانات والخصوصية والتحيز بمسؤولية.",
    ],
    objectivesEn: [
      "Describe pretraining data pipeline stages.",
      "Explain deduplication and cleaning effects on quality.",
      "Prepare shifted-target training windows from text.",
      "Discuss data rights, privacy, and bias responsibly.",
    ],
    explanationAr: [
      "التدريب المسبق (Pretraining) مرحلة بناء النموذج الأساسي: تعريضه لتريليونات الرموز من كتب وويب وشيفرة ومحادثات منقاة، بهدف واحد هو توقّع التالي. البيانات هي المنهج: ما لم يره النموذج لن يتعلمه، وما تكرر فيه سيحفظه ويرجّحه. لذلك خط الأنابيب مصيري: جمع من مصادر متنوعة، إزالة نصوص آلية ورديئة وملوثة، إزالة تكرار (Deduplication) لأن الصفحات المكررة تهدر الحساب وتضخم حفظ نصوص بعينها، ترشيح لغة وجودة، ثم تقطيع وتعبئة في تسلسلات بطول السياق التدريبي.",
      "مثالنا يقطّع جملة نوافذ متداخلة مدخلها ثلاث كلمات وهدفها مزاح واحدًا، وهو مبدأ التعبئة نفسه بمقياس مبسط. عمليًا تُسلسل وثائق كثيرة في تيار رموز واحد يقطع نوافذ ثابتة الطول، مع رموز فاصلة بين الوثائق أحيانًا. قرارات دقيقة لها عواقب: خلط نسب المصادر، فشيفرة أكثر تحسن البرمجة وقد تضعف غيرها؛ وعربية أكثر تحسن العربية؛ وتكرار عصور (Epochs) على البيانات نفسها يعطي عائدًا متناقصًا وخطر حفظ. موازنة الخلطة فن تجريبي يقاس بتقييمات لاحقة لا بحدس وحده.",
      "مسؤولية البيانات لا تقل عن هندستها: حقوق نشر النصوص، وخصوصية بيانات شخصية تسربت للويب، ومحتوى ضار أو متحيز يعيد النموذج إنتاجه. النموذج قد يحفظ مقاطع نادرة حرفيًا ويعيدها، فيلزم ترشيح معلومات شخصية واختبار حفظ. وحتى 2026 ما تزال أطر قانونية وأخلاقية لهذه الأسئلة تتطور وتختلف باختلاف البلدان؛ المهندس المسؤول يوثق مصادر بياناته وتراخيصها ويحترم إشارات الاستبعاد ويختبر مخرجاته. جودة النموذج وسلامته تبدآن من قرارات البيانات قبل أي معمارية.",
    ],
    explanationEn: [
      "Pretraining builds the base model: exposing it to trillions of tokens from books, web, code, and cleaned conversations, with one objective, predict next. Data is the curriculum: what the model never saw it will not learn; what repeats it will memorize and favor. The pipeline is thus fateful: collect diverse sources, remove automated, poor, contaminated text, deduplicate because repeated pages waste compute and inflate memorization of specific texts, filter language and quality, then tokenize and pack into training-context-length sequences.",
      "Our example slices a sentence into overlapping windows, input three words, target shifted one, the same packing principle in miniature. Practically many documents concatenate into one token stream cut into fixed-length windows, sometimes with separator tokens between documents. Fine decisions have consequences: source mix ratios, more code improves programming and may weaken other skills; more Arabic improves Arabic; repeated epochs over same data give diminishing returns and memorization risk. Mix balancing is an experimental art measured by later evaluations, not intuition alone.",
      "Data responsibility matches its engineering: text copyright, privacy of personal data leaked to the web, harmful or biased content the model reproduces. The model may memorize rare passages verbatim and repeat them, requiring personal-information filtering and memorization testing. As of 2026 legal and ethical frameworks for these questions still evolve and differ by country; a responsible engineer documents data sources and licenses, respects exclusion signals, and tests outputs. Model quality and safety begin with data decisions before any architecture.",
    ],
    sections: [
      {
        title: {
          ar: "نوافذ التدريب: تعبئة وإزاحة",
          en: "Training windows: packing and shifting",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تنتج ثلاث نوافذ من جملة قصيرة، كل نافذة مدخل وهدف مزاح. في التدريب الحقيقي النافذة آلاف الرموز والدفعة مئات النوافذ، وتعالج بالتوازي على GPU. كفاءة التعبئة مهمة: حشو كثير يهدر حسابًا، وتقطيع وثائق عند حدود النوافذ قد يفصل سياقًا، وحلول مثل تعبئة وثائق متعددة في نافذة واحدة مع أقنعة انتباه بينها توازن الكفاءة والصدق. تفاصيل تبدو صغيرة وتكلف ملايين ساعات GPU عند القياس الكبير.",
            "ترتيب البيانات منهج أيضًا: بعض الوصفات تبدأ ببيانات عامة واسعة ثم تنتهي ببيانات عالية الجودة مركزة، كطالب يقرأ موسوعات ثم يراجع ملخصات نخبوية قبل الامتحان. وتكرار البيانات العالية الجودة عصورًا قليلة قد ينفع بينما تكرار الرديئة يضر. لا وصفة مقدسة؛ تجارب قياس صغيرة وتقييمات مرحلية تقرر. سجل دائمًا نسخة البيانات وخلطتها مع كل تجربة، فبدون توثيق لا يمكن تفسير فرق أداء ولا إعادة إنتاجه.",
          ],
          en: [
            "The first code produces three windows from a short sentence, each input and shifted target. In real training a window is thousands of tokens, a batch hundreds of windows, processed in parallel on GPUs. Packing efficiency matters: much padding wastes compute, cutting documents at window boundaries may sever context, and solutions like packing multiple documents in one window with attention masks between them balance efficiency and honesty. Details seem small and cost millions of GPU-hours at large scale.",
            "Data ordering is curriculum too: some recipes start broad general data and end with focused high-quality data, like a student reading encyclopedias then reviewing elite summaries before an exam. Repeating high-quality data a few epochs may help while repeating poor data harms. No sacred recipe; small-scale experiments and staged evaluations decide. Always record data version and mix with each experiment; without documentation performance differences cannot be explained or reproduced.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تجهيز بيانات التدريب المسبق: تقطيع النص نوافذَ متداخلة\ntext = "العلم نور والجهل ظلام العلم يبني الأمم"\ntokens = text.split()\nwindow = 3\nfor i in range(len(tokens) - window):\n    x = tokens[i:i + window]        # المدخل: ثلاث كلمات\n    y = tokens[i + 1:i + window + 1]  # الهدف: نفسها مزاحة كلمة واحدة\n    print("X:", " ".join(x), "| Y:", " ".join(y))',
          explanation: {
            ar: "ثلاث نوافذ متداخلة كل هدفها مزاح كلمة عن مدخلها؛ مبدأ تعبئة التدريب مبسطًا.",
            en: "Three overlapping windows each target shifted one word from input; training packing principle in miniature.",
          },
          expectedOutput:
            "X: العلم نور والجهل | Y: نور والجهل ظلام\nX: نور والجهل ظلام | Y: والجهل ظلام العلم\nX: والجهل ظلام العلم | Y: ظلام العلم يبني\nX: ظلام العلم يبني | Y: العلم يبني الأمم",
        },
        callout: {
          kind: "note",
          title: {
            ar: "البيانات منهج النموذج",
            en: "Data is the model's curriculum",
          },
          body: {
            ar: "ما تكرر في البيانات ترجّح في المخرجات؛ خلطة المصادر قرار تعليمي قبل أن تكون قرارًا هندسيًا.",
            en: "What repeats in data is favored in output; source mix is an educational decision before an engineering one.",
          },
        },
      },
      {
        title: {
          ar: "التنقية وإزالة التكرار",
          en: "Cleaning and deduplication",
        },
        paragraphs: {
          ar: [
            "المثال الثاني ينقي قائمة أسطر: يزيل المكرر والقصير جدًا فيبقى سطران مفيدان. بقياس حقيقي التنقية أعقد: كشف لغة، إزالة قوالب ويب وقوائم تنقل، ترشيح محتوى آلي مكرر، إزالة معلومات شخصية كأرقام هواتف وبريد، وكشف تلوث بيانات التقييم حتى لا يحفظ النموذج أسئلة اختباره. كل مرشح مقايضة: تنقية عدوانية قد تحذف لهجات ومحتوى أقليات فيزيد التحيز، وتنقية متساهلة تبقي ضجيجًا يضعف التعلم. قياس أثر كل مرشح على تقييمات متنوعة واجب لا ترف.",
            "إزالة التكرار تستحق تأكيدًا: الويب مليء بنسخ مكررة، ونموذج يرى الصفحة نفسها مئة مرة يهدر حسابًا ويحفظها حرفيًا ويظن أسلوبها هو اللغة. إزالة التكرار الدقيقة والتقريبية بالبصمات تحسن الكفاءة والجودة معًا في دراسات كثيرة. لكن تكرارًا مقصودًا لبيانات نخبوية قليلة قد يفيد؛ الفرق بين تكرار عشوائي ملوث وتكرار منهجي مدروس. وثّق قراراتك واختبرها، فبيانات بلا توثيق دين تقني وأخلاقي معًا.",
          ],
          en: [
            "The second example cleans lines: removes duplicates and too-short, leaving two useful lines. At real scale cleaning is more complex: language detection, removing web templates and navigation menus, filtering repetitive automated content, removing personal information like phone numbers and emails, and detecting evaluation-data contamination so the model does not memorize its test questions. Each filter is a trade-off: aggressive cleaning may delete dialects and minority content increasing bias; lax cleaning keeps noise weakening learning. Measuring each filter's effect on diverse evaluations is duty, not luxury.",
            "Deduplication deserves emphasis: the web is full of copies, and a model seeing the same page a hundred times wastes compute, memorizes it verbatim, and thinks its style is the language. Exact and approximate deduplication by fingerprints improves efficiency and quality together in many studies. But deliberate repetition of scarce elite data may help; the difference is random polluting repetition versus studied curricular repetition. Document and test decisions; undocumented data is technical and ethical debt together.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تنقية البيانات: إزالة التكرار والأسطر القصيرة جدًا\nlines = ["نص مفيد طويل هنا", "نص مفيد طويل هنا", "x", "نص آخر مفيد أيضًا"]\nclean = sorted(set(l for l in lines if len(l) > 5))\nprint(clean)',
          explanation: {
            ar: "بقي سطران مفيدان بعد إزالة المكرر والقصير؛ تنقية مبسطة لمبدأ كبير.",
            en: "Two useful lines remain after removing duplicate and short; miniature cleaning of a big principle.",
          },
          expectedOutput: "['نص آخر مفيد أيضًا', 'نص مفيد طويل هنا']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنقية عدوانية قد تزيد التحيز",
            en: "Aggressive cleaning may increase bias",
          },
          body: {
            ar: "مرشحات الجودة قد تحذف لهجات وأصواتًا أقل تمثيلًا؛ راقب من يحذف مرشحك لا كم حذف فقط.",
            en: "Quality filters may delete dialects and underrepresented voices; monitor whom your filter deletes, not only how much.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "مراحل خط أنابيب البيانات",
          en: "Data pipeline stages",
        },
        headers: {
          ar: ["المرحلة", "الهدف", "خطر إهمالها"],
          en: ["Stage", "Goal", "Neglect risk"],
        },
        rows: [
          {
            cellsAr: ["الجمع", "تنوع مصادر ولغات ومجالات", "نموذج ضيق العالم"],
            cellsEn: [
              "Collection",
              "Diverse sources, languages, domains",
              "Narrow-world model",
            ],
          },
          {
            cellsAr: [
              "التنقية",
              "إزالة ضجيج وضار وشخصي",
              "تعلم رديء وتسرب خصوصية",
            ],
            cellsEn: [
              "Cleaning",
              "Remove noise, harmful, personal",
              "Poor learning, privacy leakage",
            ],
          },
          {
            cellsAr: [
              "إزالة التكرار",
              "كفاءة ومنع حفظ مفرط",
              "هدر حساب وحفظ حرفي",
            ],
            cellsEn: [
              "Deduplication",
              "Efficiency, prevent over-memorization",
              "Wasted compute, verbatim memorization",
            ],
          },
          {
            cellsAr: [
              "الخلط والتعبئة",
              "توازن مهارات ونوافذ فعالة",
              "مهارة تطغى وحساب مهدور",
            ],
            cellsEn: [
              "Mixing and packing",
              "Skill balance, efficient windows",
              "One skill dominates, wasted compute",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كمية بلا جودة سقف منخفض",
          en: "Quantity without quality has a low ceiling",
        },
        body: {
          ar: "تريليونات رموز رديئة لا تعوض بيانات نظيفة متنوعة؛ جودة الخلطة ترفع سقف ما يستطيع القياس بلوغه.",
          en: "Trillions of poor tokens do not compensate clean diverse data; mix quality raises the ceiling scaling can reach.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تلوث التقييم يخدع الجميع",
          en: "Evaluation contamination fools everyone",
        },
        body: {
          ar: "دخول أسئلة الاختبار في بيانات التدريب يضخم الدرجات زورًا ويضلل قرارات النشر؛ افحص التلوث قبل الاحتفال بأي رقم.",
          en: "Test questions entering training data inflates scores falsely and misleads release decisions; check contamination before celebrating any number.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خط أنابيب مبسط",
          en: "Miniature pipeline",
        },
        prompt: {
          ar: "اكتب دالة تنظف قائمة نصوص: إزالة فراغات زائدة، حذف أقصر من 10 أحرف، إزالة تكرار مع حفظ الترتيب، واطبع ما بقي وما حذف.",
          en: "Write a function cleaning text list: trim extra spaces, drop under 10 chars, deduplicate preserving order, print kept and removed.",
        },
        requirements: {
          ar: ["حفظ ترتيب أول ظهور.", "تقرير محذوفات بأسبابها."],
          en: [
            "Preserve first-appearance order.",
            "Report removals with reasons.",
          ],
        },
        hint: {
          ar: "مجموعة seen لتتبع التكرار.",
          en: "A seen set tracks duplicates.",
        },
        solution: {
          language: "python",
          code: "def clean(lines):\n    seen, kept = set(), []\n    for line in lines:\n        t = ' '.join(line.split())\n        if len(t) >= 10 and t not in seen:\n            seen.add(t); kept.append(t)\n    return kept\nprint(clean(['  نص مفيد طويل هنا ', 'نص مفيد طويل هنا', 'قصير']))",
          explanation: {
            ar: "حفظ الترتيب مهم لأن ترتيب البيانات منهج؛ التنقية لا تعني خلطًا عشوائيًا.",
            en: "Preserving order matters because data order is curriculum; cleaning is not random shuffling.",
          },
        },
      },
      {
        title: {
          ar: "خلطة مصادر مبررة",
          en: "Justified source mix",
        },
        prompt: {
          ar: "اقترح خلطة نسب لنموذج عربي برمجي: عربي عام، إنجليزي، شيفرة، رياضيات، وبرر كل نسبة وأثر زيادتها وخفضها.",
          en: "Propose mix percentages for an Arabic programming model: general Arabic, English, code, math; justify each and effect of raising/lowering.",
        },
        requirements: {
          ar: ["نسب مجموعها 100%.", "تبرير وأثر لكل مصدر."],
          en: [
            "Percentages summing to 100%.",
            "Justification and effect per source.",
          ],
        },
        hint: {
          ar: "فكر في المهارة المستهدفة وندرة العربية الجيدة.",
          en: "Think target skill and scarcity of good Arabic.",
        },
        solution: {
          language: "python",
          code: "# مثال: عربي 40، إنجليزي 25، شيفرة 25، رياضيات 10\nmix = {'arabic': 40, 'english': 25, 'code': 25, 'math': 10}\nassert sum(mix.values()) == 100\nprint(mix)",
          explanation: {
            ar: "لا خلطة صحيحة مطلقًا؛ التبرير والقياس التجريبي هما الإجابة المهنية.",
            en: "No absolutely correct mix; justification and experimental measurement are the professional answer.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البيانات منهج النموذج: ما تكرر ترجّح وما غاب جهل.",
      "تنقية وإزالة تكرار وخلط قرارات مصيرية للجودة.",
      "النوافذ المزاحة الهدف تحول النص إشارات تعليم متوازية.",
      "الحقوق والخصوصية والتحيز مسؤوليات هندسية أصيلة.",
    ],
    takeawaysEn: [
      "Data is the model's curriculum: repeated is favored, absent is unknown.",
      "Cleaning, deduplication, and mixing are fateful quality decisions.",
      "Shifted-target windows turn text into parallel teaching signals.",
      "Rights, privacy, and bias are core engineering responsibilities.",
    ],
    glossary: [
      {
        term: "Pretraining",
        termAr: "التدريب المسبق",
        definition: {
          ar: "بناء النموذج الأساسي بتوقّع الرمز التالي على نصوص هائلة.",
          en: "Building the base model by next-token prediction on enormous text.",
        },
      },
      {
        term: "Base Model",
        termAr: "النموذج الأساسي",
        definition: {
          ar: "نموذج بعد التدريب المسبق قبل ضبط التعليمات والمواءمة.",
          en: "Model after pretraining, before instruction tuning and alignment.",
        },
      },
      {
        term: "Deduplication",
        termAr: "إزالة التكرار",
        definition: {
          ar: "حذف النصوص المكررة أو شبه المكررة من بيانات التدريب.",
          en: "Removing duplicate or near-duplicate texts from training data.",
        },
      },
      {
        term: "Epoch",
        termAr: "العصر التدريبي",
        definition: {
          ar: "مرور كامل واحد على بيانات التدريب كلها.",
          en: "One complete pass over all training data.",
        },
      },
      {
        term: "Data Contamination",
        termAr: "تلوث البيانات",
        definition: {
          ar: "تسرب بيانات التقييم إلى التدريب فيضخم الدرجات زورًا.",
          en: "Evaluation data leaking into training, falsely inflating scores.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تجهيز بيانات التدريب المسبق: تقطيع النص نوافذَ متداخلة\ntext = "العلم نور والجهل ظلام العلم يبني الأمم"\ntokens = text.split()\nwindow = 3\nfor i in range(len(tokens) - window):\n    x = tokens[i:i + window]        # المدخل: ثلاث كلمات\n    y = tokens[i + 1:i + window + 1]  # الهدف: نفسها مزاحة كلمة واحدة\n    print("X:", " ".join(x), "| Y:", " ".join(y))',
    quiz: [
      {
        questionAr: "إزالة التكرار تفيد أساسًا في؟",
        questionEn: "Deduplication mainly helps in?",
        optionsAr: [
          "كفاءة الحساب ومنع الحفظ المفرط",
          "إلغاء الحاجة إلى تنقية أخرى",
          "تسريع التقطيع وقت الاستدلال",
          "زيادة حجم المفردات تلقائيًا",
        ],
        optionsEn: [
          "Compute efficiency and preventing over-memorization",
          "Eliminating need for other cleaning",
          "Speeding tokenization at inference",
          "Automatically increasing vocabulary size",
        ],
        answer: 0,
        explanationAr: "تكرار أقل يعني حسابًا أنفع وحفظًا حرفيًا أقل.",
        explanationEn:
          "Less repetition means more useful compute and less verbatim memorization.",
      },
      {
        questionAr: "خلطة مصادر التدريب تؤثر في؟",
        questionEn: "Training source mix affects?",
        optionsAr: [
          "لون واجهة النموذج فقط",
          "توازن مهارات النموذج ولغاته",
          "سرعة الإنترنت عند المستخدم مهما تغيرت البيانات أو حجم النموذج",
          "حجم شاشة جهاز التدريب",
        ],
        optionsEn: [
          "Only model interface color",
          "Balance of model skills and languages",
          "User internet speed however the data or model size changes",
          "Training device screen size",
        ],
        answer: 1,
        explanationAr: "ما يتدرب عليه أكثر يتقنه أكثر غالبًا.",
        explanationEn: "What it trains on more, it usually masters more.",
      },
      {
        questionAr: "تلوث بيانات التقييم يعني؟",
        questionEn: "Evaluation data contamination means?",
        optionsAr: [
          "النموذج بطيء في الإجابة عن الأسئلة",
          "المقطّع مختلف بين التدريب والتقييم",
          "أسئلة الاختبار دخلت بيانات التدريب",
          "بيانات التدريب فيها أخطاء إملائية",
        ],
        optionsEn: [
          "Model is slow answering questions",
          "Tokenizer differs between training and evaluation",
          "Test questions entered training data",
          "Training data contains spelling errors",
        ],
        answer: 2,
        explanationAr: "حفظ الاختبار يضخم الدرجة دون قدرة حقيقية.",
        explanationEn:
          "Memorizing the test inflates score without real ability.",
      },
      {
        questionAr: "نافذة تدريب هدفها؟",
        questionEn: "A training window's target is?",
        optionsAr: [
          "ترجمة النص إلى لغة أخرى",
          "ملخص بشري مكتوب لكل نافذة دون أي حاجة إلى تدريب أو بيانات إضافية",
          "النص نفسه دون أي تغيير",
          "الرموز مزاحة واحدًا لتوقّع التالي",
        ],
        optionsEn: [
          "Translation of text to another language",
          "Human summary written per window without any need for extra training or data",
          "The text itself unchanged",
          "Tokens shifted one to predict next",
        ],
        answer: 3,
        explanationAr: "الإزاحة تصنع مهمة التوقّع في كل موضع.",
        explanationEn: "Shifting creates the prediction task at each position.",
      },
    ],
  },
  {
    slug: "scaling-laws-compute",
    titleAr: "قوانين القياس والحساب (Scaling Laws): كم يكبر النموذج وكم يكلف؟",
    titleEn: "Scaling Laws and Compute: How Big, and at What Cost?",
    summaryAr:
      "خسارة النموذج تتحسن بانتظام مدهش مع المعاملات والبيانات والحساب وفق قوانين قياس (Scaling Laws). نتعلم حدس Chinchilla بنحو عشرين رمزًا لكل معامل، وتقدير حساب التدريب بصيغة 6ND، ولماذا القياس وحده لا يكفي بلا بيانات جيدة ومعمارية سليمة.",
    summaryEn:
      "Model loss improves with astonishing regularity as parameters, data, and compute grow, per scaling laws. We learn Chinchilla intuition of roughly twenty tokens per parameter, estimating training compute by 6ND, and why scaling alone is insufficient without good data and sound architecture.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/2203.15556",
    prerequisitesAr: [
      "الخسارة والحيرة وعدد المعاملات.",
      "أسس ولوغاريتمات بحدس بسيط.",
    ],
    prerequisitesEn: [
      "Loss, perplexity, parameter count.",
      "Exponents and logarithms with simple intuition.",
    ],
    objectivesAr: [
      "شرح قانون قياس بوصفه علاقة منتظمة لا وعدًا سحريًا.",
      "تقدير رموز تدريب مثلى بقاعدة عشرين لكل معامل.",
      "حساب حساب تدريب تقريبي بصيغة 6ND.",
      "مناقشة حدود القياس: بيانات وكلفة واستدلال وبيئة.",
    ],
    objectivesEn: [
      "Explain a scaling law as regular relation, not magic promise.",
      "Estimate optimal training tokens by twenty-per-parameter rule.",
      "Compute approximate training compute by 6ND formula.",
      "Discuss scaling limits: data, cost, inference, environment.",
    ],
    explanationAr: [
      "اكتشف الباحثون أن خسارة النموذج تتبع منحنيات منتظمة قابلة للتنبؤ حين نكبّر المعاملات والبيانات والحساب معًا، وهي قوانين القياس (Scaling Laws). الانتظام مدهش لأنه يسمح بتخطيط تدريب ضخم من تجارب صغيرة: درّب نماذج مبسطة، ارسم المنحنى، توقّع خسارة النموذج الكبير قبل إنفاق ميزانيته. لكن القانون وصفي تجريبي لا فيزيائي مطلق؛ يتغير بتغير جودة البيانات والمعمارية، ويصف الخسارة لا الذكاء ولا السلامة ولا فائدة المنتج. من يقرأ القانون كوعد بأن الأكبر دائمًا أفضل يسيء فهمه.",
      "سؤال عملي: بميزانية حساب ثابتة، هل نبني نموذجًا أكبر ببيانات أقل أم أصغر ببيانات أكثر؟ دراسة Chinchilla عام 2022 وجدت أن كثيرًا من النماذج كانت أكبر من اللازم لبياناتها، وأن توازنًا تقريبيًا بنحو عشرين رمز تدريب لكل معامل أمثل حسابيًا للتدريب. في مثالنا نموذج 7 مليارات معامل يحتاج نحو 140 مليار رمز، و70 مليارًا يحتاج 1.4 تريليون. لكن أمثل التدريب ليس أمثل النشر: نموذج أصغر مدرب أطول قد يكلف تدريبًا أكثر لكنه أرخص استدلالًا لكل مستخدم، فتختار فرق كثيرة تدريبًا زائدًا عن قاعدة Chinchilla عمدًا.",
      "حساب التدريب يقدّر بصيغة تقريبية 6ND: ستة في عدد المعاملات في عدد الرموز عمليات عشرية، لأن التمرير الأمامي والخلفي يكلفان نحو ذلك لكل رمز ومعامل. مثالنا يعطي لنموذج 7 مليارات و140 مليار رمز نحو 5.88e21 عملية. ترجمة ذلك إلى زمن وكلفة تحتاج كفاءة GPU الفعلية وسعرها وطاقتها. حدود القياس حقيقية: بيانات عالية الجودة محدودة، وكلفة وطاقة متصاعدة، وعائد متناقص لكل مضاعفة. مستقبل التقدم مزيج قياس وبيانات أفضل ومعماريات أكفأ وضبط أذكى، لا قياس أعمى وحده.",
    ],
    explanationEn: [
      "Researchers found model loss follows regular predictable curves when scaling parameters, data, and compute together: scaling laws. Regularity is astonishing because it allows planning huge training from small experiments: train miniature models, draw the curve, predict the large model's loss before spending its budget. But the law is empirical descriptive, not absolute physics; it changes with data quality and architecture, and describes loss, not intelligence, safety, or product usefulness. Reading it as a promise that bigger is always better misunderstands it.",
      "Practical question: with fixed compute budget, build a bigger model with less data or smaller with more? The 2022 Chinchilla study found many models were too large for their data, and a rough balance of about twenty training tokens per parameter is compute-optimal for training. In our example a 7-billion-parameter model needs about 140 billion tokens, 70 billion needs 1.4 trillion. But training-optimal is not deployment-optimal: a smaller model trained longer may cost more training but cheaper inference per user, so many teams deliberately overtrain beyond Chinchilla rule.",
      "Training compute estimates by approximate 6ND formula: six times parameters times tokens floating operations, because forward and backward passes cost about that per token-parameter. Our example gives a 7-billion model with 140 billion tokens about 5.88e21 operations. Translating to time and cost needs actual GPU efficiency, price, and energy. Scaling limits are real: high-quality data finite, cost and energy escalating, diminishing return per doubling. Future progress mixes scaling, better data, more efficient architectures, smarter tuning, not blind scaling alone.",
    ],
    sections: [
      {
        title: {
          ar: "عشرون رمزًا لكل معامل",
          en: "Twenty tokens per parameter",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تطبق قاعدة Chinchilla على أحجام من 0.1 إلى 70 مليار معامل وتحسب حساب حالة 7 مليارات. تأمل القفزات: كل مضاعفة معاملات بلا بيانات موازية إهدار، وكل بيانات زائدة لنموذج صغير تصطدم بسقف سعته. التوازن هو الدرس، لا الرقم عشرون بذاته؛ الرقم تقريبي يتغير بجودة البيانات وهدف النشر. نموذج سيخدم ملايين المستخدمين يستحق تدريبًا أطول ليصغر حجمه، ونموذج بحثي لمرة واحدة قد يفضل أمثل التدريب الصرف.",
            "قوانين القياس أداة تخطيط لا بديل عن التقييم: خسارة متوقعة أدنى لا تضمن اتباع تعليمات أو صدقًا أو أمانًا. فرق جادة ترسم منحنياتها الخاصة على بياناتها ومعماريتها قبل قفزات كبيرة، وتراقب تقييمات مهام أثناء التدريب لا الخسارة وحدها. ولاحظ أن قدرات تبدو ناشئة فجأة عند حجم معين قد تكون جزئيًا أثر مقياس تقييم حاد يخفي تحسنًا تدريجيًا تحته؛ الحذر العلمي واجب في ادعاءات النشوء.",
          ],
          en: [
            "The first code applies Chinchilla rule to sizes 0.1 to 70 billion parameters and computes the 7-billion case's compute. Consider jumps: doubling parameters without matching data wastes, excess data for a small model hits its capacity ceiling. Balance is the lesson, not the number twenty itself; it is approximate, varying with data quality and deployment goal. A model serving millions deserves longer training to shrink size; a one-off research model may prefer pure training optimum.",
            "Scaling laws are a planning tool, not evaluation substitute: predicted lower loss guarantees neither instruction following, honesty, nor safety. Serious teams draw their own curves on their data and architecture before big jumps, monitoring task evaluations during training, not loss alone. Note capabilities seeming to emerge suddenly at a size may partly be sharp evaluation-metric artifacts hiding gradual improvement beneath; scientific caution is required in emergence claims.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قوانين القياس بحدس عددي: معاملات أكثر تحتاج رموزًا أكثر\n# قاعدة تقريبية مشهورة: نحو 20 رمز تدريب لكل معامل (Chinchilla)\nfor params_b in [0.1, 1, 7, 70]:\n    tokens_b = params_b * 20\n    print(f"{params_b}B params -> ~{tokens_b:.0f}B tokens")\n# ميزانية حساب تقريبية: 6 × المعاملات × الرموز (عمليات عشرية)\nprint("FLOPs for 7B/140B:", f"{6 * 7e9 * 140e9:.2e}")',
          explanation: {
            ar: "7 مليارات معامل تقابل نحو 140 مليار رمز وحساب 5.88e21 عملية؛ توازن لا تعظيم أحادي.",
            en: "7 billion parameters correspond to about 140 billion tokens and 5.88e21 operations; balance, not one-sided maximization.",
          },
          expectedOutput:
            "0.1B params -> ~2B tokens\n1B params -> ~20B tokens\n7B params -> ~140B tokens\n70B params -> ~1400B tokens\nFLOPs for 7B/140B: 5.88e+21",
        },
        callout: {
          kind: "note",
          title: {
            ar: "أمثل التدريب ليس أمثل النشر",
            en: "Training-optimal is not deployment-optimal",
          },
          body: {
            ar: "نموذج أصغر مدرب أطول قد يكلف تدريبًا أكثر ويوفر استدلالًا أرخص لملايين المستخدمين.",
            en: "A smaller longer-trained model may cost more training and save cheaper inference for millions of users.",
          },
        },
      },
      {
        title: {
          ar: "عائد متناقص لكل مضاعفة",
          en: "Diminishing return per doubling",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يرسم خسارة تقريبية تهبط 0.3 مع كل مضاعفة حساب عشرية: من 3.0 إلى 2.7 إلى 2.4 إلى 2.1. الهبوط منتظم في اللوغاريتم لكنه يعني أن كل تحسن متماثل يكلف عشرة أضعاف الحساب. هذه رياضيات العائد المتناقص التي تحكم اقتصاد النماذج: أولى المضاعفات رخيصة الأثر، والأخيرة باهظة. لذلك تتجه الصناعة أيضًا إلى كفاءة البيانات والمعمارية والاستدلال، فخفض كلفة التحسن نفسه قد يفوق شراء حساب أكثر.",
            "بيئيًا واقتصاديًا، حساب تدريب ضخم يستهلك طاقة ومالًا يجب تبريرهما بفائدة مقاسة، وإعادة استخدام نموذج أساسي واحد لمهام كثيرة بالضبط أرشد من تدريب نموذج لكل مهمة. للمتعلم الفردي الدرس مطمئن: لا تحتاج ميزانية عملاقة لتتعلم وتبني؛ نماذج صغيرة مفتوحة وضبط فعال وبيانات جيدة تصنع منتجات حقيقية. القياس يفسر سباق الكبار ولا يلغي قيمة الصغار الأذكياء.",
          ],
          en: [
            "The second example draws approximate loss falling 0.3 per tenfold compute doubling: 3.0 to 2.7 to 2.4 to 2.1. Fall is regular in logarithm but means each equal improvement costs ten times compute. This diminishing-return mathematics governs model economics: early doublings cheap in effect, late ones exorbitant. Industry thus also pursues data, architecture, and inference efficiency; reducing improvement cost itself may beat buying more compute.",
            "Environmentally and economically, huge training compute consumes energy and money needing justification by measured benefit, and reusing one base model for many tasks by tuning is wiser than training a model per task. For the individual learner the lesson is reassuring: you need no giant budget to learn and build; small open models, effective tuning, and good data make real products. Scaling explains giants' race without negating smart small players' value.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# منحنى خسارة تقريبي: كل مضاعفة حساب تخفض الخسارة ببطء\nimport math\nfor scale in [1, 10, 100, 1000]:\n    print("compute x", scale, "loss ~", round(3.0 - 0.3 * math.log10(scale), 2))',
          explanation: {
            ar: "كل عشرة أضعاف حساب تخفض الخسارة 0.3 تقريبًا في المثال؛ تحسن منتظم بكلفة متصاعدة.",
            en: "Each tenfold compute lowers loss about 0.3 in the example; regular improvement at escalating cost.",
          },
          expectedOutput:
            "compute x 1 loss ~ 3.0\ncompute x 10 loss ~ 2.7\ncompute x 100 loss ~ 2.4\ncompute x 1000 loss ~ 2.1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "الخسارة ليست الذكاء كله",
            en: "Loss is not all of intelligence",
          },
          body: {
            ar: "قانون قياس الخسارة لا يتنبأ وحده بالصدق أو الأمان أو فائدة المنتج؛ قيّم سلوكًا ومهام حقيقية دائمًا.",
            en: "Loss scaling law alone does not predict honesty, safety, or product usefulness; always evaluate behavior and real tasks.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرارات قياس عملية",
          en: "Practical scaling decisions",
        },
        headers: {
          ar: ["القرار", "المقايضة", "سؤال الحسم"],
          en: ["Decision", "Trade-off", "Deciding question"],
        },
        rows: [
          {
            cellsAr: [
              "معاملات أكثر",
              "سعة أعلى وكلفة استدلال أكبر",
              "هل البيانات تكفي لملء السعة؟",
            ],
            cellsEn: [
              "More parameters",
              "Higher capacity, costlier inference",
              "Is data enough to fill capacity?",
            ],
          },
          {
            cellsAr: [
              "بيانات أكثر",
              "تعلم أعمق وكلفة تدريب أطول",
              "هل الجودة تستحق العصور الإضافية؟",
            ],
            cellsEn: [
              "More data",
              "Deeper learning, longer training cost",
              "Is quality worth extra epochs?",
            ],
          },
          {
            cellsAr: [
              "تدريب زائد لنموذج صغير",
              "تدريب أغلى ونشر أرخص",
              "كم مستخدمًا سيخدم النموذج؟",
            ],
            cellsEn: [
              "Overtrain small model",
              "Costlier training, cheaper deployment",
              "How many users will it serve?",
            ],
          },
          {
            cellsAr: [
              "بيانات أفضل",
              "تنقية مكلفة وسقف أعلى",
              "هل ترفع التقييمات فعلًا؟",
            ],
            cellsEn: [
              "Better data",
              "Costly cleaning, higher ceiling",
              "Does it actually raise evaluations?",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استقراء المنحنى بعيدًا مغامرة",
          en: "Extrapolating curves far is a gamble",
        },
        body: {
          ar: "قانون قياس من تجارب صغيرة قد ينكسر عند قياس أكبر ببيانات أو معمارية مختلفة؛ تحقق مرحليًا قبل قفزات مكلفة.",
          en: "A scaling law from small experiments may break at larger scale with different data or architecture; verify in stages before costly jumps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان كلفة الاستدلال",
          en: "Forgetting inference cost",
        },
        body: {
          ar: "نموذج أمثل تدريبيًا قد يكون باهظًا لكل طلب مستخدم؛ احسب كلفة دورة الحياة كاملة لا التدريب وحده.",
          en: "A training-optimal model may be expensive per user request; compute full lifecycle cost, not training alone.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خطط نموذجًا بميزانية",
          en: "Plan a model on a budget",
        },
        prompt: {
          ar: "بميزانية حساب 1e21 عملية وقاعدة 20 رمزًا لكل معامل، قدّر حجم النموذج ورموزه تقريبًا باستخدام 6ND.",
          en: "With compute budget 1e21 operations and 20 tokens per parameter, estimate model size and tokens using 6ND.",
        },
        requirements: {
          ar: ["حل المعادلة جبريًا.", "تفسير تقريبية التقدير."],
          en: [
            "Solve equation algebraically.",
            "Interpret estimate approximation.",
          ],
        },
        hint: {
          ar: "عوّض D=20N في 6ND.",
          en: "Substitute D=20N into 6ND.",
        },
        solution: {
          language: "python",
          code: "import math\nC = 1e21\nN = math.sqrt(C / (6 * 20))  # من C=120 N^2\nprint(f'{N/1e9:.2f}B params, {20*N/1e9:.0f}B tokens')",
          explanation: {
            ar: "نحو 2.9 مليار معامل و58 مليار رمز؛ تقدير تخطيطي يبدأ منه النقاش لا ينتهي عنده.",
            en: "About 2.9 billion parameters and 58 billion tokens; a planning estimate discussion starts from, not ends at.",
          },
        },
      },
      {
        title: {
          ar: "قارن استراتيجيتي نشر",
          en: "Compare two deployment strategies",
        },
        prompt: {
          ar: "نموذج 7B مدرب 140B رمز مقابل 3B مدرب 600B رمز: قارن حساب التدريب وكلفة الاستدلال النسبية واختر لخدمة جماهيرية.",
          en: "7B model trained 140B tokens versus 3B trained 600B: compare training compute and relative inference cost, choose for mass service.",
        },
        requirements: {
          ar: ["حساب 6ND للحالتين.", "اختيار مبرر بعدد المستخدمين."],
          en: ["Compute 6ND for both.", "Choice justified by user count."],
        },
        hint: {
          ar: "الاستدلال يتناسب مع المعاملات تقريبًا لكل رمز.",
          en: "Inference scales roughly with parameters per token.",
        },
        solution: {
          language: "python",
          code: "for name, n, d in [('7B', 7e9, 140e9), ('3B', 3e9, 600e9)]:\n    print(name, f'{6*n*d:.2e}')",
          explanation: {
            ar: "الأصغر المدرب أطول تدريبه أغلى هنا لكن استدلاله أقل من النصف؛ لجماهير واسعة قد يربح إجمالًا.",
            en: "Smaller longer-trained costs more training here but under half inference; for wide audiences it may win overall.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخسارة تتحسن بانتظام قابل للتنبؤ مع القياس المتوازن.",
      "قاعدة Chinchilla نحو عشرين رمزًا لكل معامل تقريبًا.",
      "حساب التدريب يقدر بـ6ND وكل مضاعفة بعائد متناقص.",
      "أمثل التدريب يختلف عن أمثل النشر والاستدلال.",
    ],
    takeawaysEn: [
      "Loss improves predictably with balanced scaling.",
      "Chinchilla rule: roughly twenty tokens per parameter.",
      "Training compute estimates by 6ND; each doubling diminishes.",
      "Training optimum differs from deployment/inference optimum.",
    ],
    glossary: [
      {
        term: "Scaling Laws",
        termAr: "قوانين القياس",
        definition: {
          ar: "علاقات منتظمة بين الخسارة والمعاملات والبيانات والحساب.",
          en: "Regular relations among loss, parameters, data, and compute.",
        },
      },
      {
        term: "Compute",
        termAr: "الحساب",
        definition: {
          ar: "كمية العمليات العشرية المستهلكة في التدريب أو الاستدلال.",
          en: "Amount of floating operations consumed in training or inference.",
        },
      },
      {
        term: "Chinchilla Rule",
        termAr: "قاعدة Chinchilla",
        definition: {
          ar: "توازن تقريبي بنحو عشرين رمز تدريب لكل معامل.",
          en: "Rough balance of about twenty training tokens per parameter.",
        },
      },
      {
        term: "Overtraining",
        termAr: "التدريب الزائد",
        definition: {
          ar: "تدريب نموذج صغير أطول من أمثل التدريب لخفض كلفة النشر.",
          en: "Training a small model longer than training-optimal to cut deployment cost.",
        },
      },
      {
        term: "Diminishing Returns",
        termAr: "العائد المتناقص",
        definition: {
          ar: "كل تحسن متماثل يكلف حسابًا أكبر من سابقه.",
          en: "Each equal improvement costs more compute than the previous.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# قوانين القياس بحدس عددي: معاملات أكثر تحتاج رموزًا أكثر\n# قاعدة تقريبية مشهورة: نحو 20 رمز تدريب لكل معامل (Chinchilla)\nfor params_b in [0.1, 1, 7, 70]:\n    tokens_b = params_b * 20\n    print(f"{params_b}B params -> ~{tokens_b:.0f}B tokens")\n# ميزانية حساب تقريبية: 6 × المعاملات × الرموز (عمليات عشرية)\nprint("FLOPs for 7B/140B:", f"{6 * 7e9 * 140e9:.2e}")',
    quiz: [
      {
        questionAr: "قاعدة Chinchilla التقريبية؟",
        questionEn: "Approximate Chinchilla rule?",
        optionsAr: [
          "عشرون رمزًا لكل معامل تدريبيًا",
          "مئتا رمز لكل معامل تدريبيًا",
          "رمز واحد لكل مئة معامل",
          "رمزان لكل معامل تدريبيًا",
        ],
        optionsEn: [
          "Twenty tokens per parameter",
          "Two hundred tokens per parameter",
          "One token per hundred parameters",
          "Two tokens per parameter",
        ],
        answer: 0,
        explanationAr: "نحو عشرين رمزًا لكل معامل توازنًا حسابيًا.",
        explanationEn: "About twenty tokens per parameter as compute balance.",
      },
      {
        questionAr: "حساب تدريب 7B معامل و140B رمز بصيغة 6ND يقارب؟",
        questionEn: "Training compute for 7B params, 140B tokens by 6ND about?",
        optionsAr: [
          "5.88e18 عملية عشرية",
          "5.88e21 عملية عشرية",
          "9.8e11 عملية عشرية",
          "1.4e9 عملية عشرية",
        ],
        optionsEn: [
          "5.88e18 operations",
          "5.88e21 operations",
          "9.8e11 operations",
          "1.4e9 operations",
        ],
        answer: 1,
        explanationAr: "6×7e9×140e9 يساوي 5.88e21.",
        explanationEn: "6x7e9x140e9 equals 5.88e21.",
      },
      {
        questionAr: "لماذا تدرب فرق نموذجًا صغيرًا أطول من الأمثل تدريبيًا؟",
        questionEn: "Why overtrain a small model beyond training optimum?",
        optionsAr: [
          "لأن الخسارة تتوقف عن التحسن أصلًا",
          "لرفع كلفة الاستدلال عمدًا دائمًا",
          "لخفض كلفة النشر لكل مستخدم لاحقًا",
          "لأن البيانات الزائدة مجانية الحساب",
        ],
        optionsEn: [
          "Because loss stops improving at all",
          "To deliberately raise inference cost always",
          "To lower deployment cost per later user",
          "Because extra data is compute-free",
        ],
        answer: 2,
        explanationAr: "تدريب أغلى مرة مقابل استدلال أرخص ملايين المرات.",
        explanationEn:
          "Costlier training once versus cheaper inference millions of times.",
      },
      {
        questionAr: "قانون القياس يتنبأ أساسًا بـ؟",
        questionEn: "Scaling law mainly predicts?",
        optionsAr: [
          "سعر اشتراك المنتج في السوق",
          "عدد مستخدمي النموذج بعد إطلاقه دون أن يتأثر ذلك بجودة البيانات المستخدمة",
          "صدق النموذج وأمانه النهائيين",
          "خسارة التوقّع مع تغير الحجم والبيانات",
        ],
        optionsEn: [
          "Product subscription market price",
          "Model user count after launch without being affected by the quality of data used",
          "Final model honesty and safety",
          "Prediction loss as size and data change",
        ],
        answer: 3,
        explanationAr: "الخسارة موضوع القانون لا السلوك الكامل.",
        explanationEn: "Loss is the law's subject, not full behavior.",
      },
    ],
  },
  {
    slug: "instruction-tuning-sft",
    titleAr: "ضبط التعليمات (Instruction Tuning / SFT): من مكمل نص إلى مساعد",
    titleEn: "Instruction Tuning (SFT): From Text Completer to Assistant",
    summaryAr:
      "النموذج الأساسي يكمل النص ولا يطيع التعليمات بالضرورة. الضبط بالإشراف SFT يدربه على أمثلة مطالبة واستجابة مثالية بقالب محادثة واضح وإخفاء خسارة السؤال، فيتعلم دور المساعد وصيغ الإجابة. نتعلم بناء بيانات SFT جيدة وأخطاءها الشائعة.",
    summaryEn:
      "The base model completes text and does not necessarily obey instructions. Supervised fine-tuning trains it on prompt-and-ideal-response examples with a clear chat template and masked question loss, teaching the assistant role and answer formats. We learn building good SFT data and its common mistakes.",
    duration: "80 دقيقة",
    source: "https://arxiv.org/abs/2203.02155",
    prerequisitesAr: [
      "النموذج الأساسي بعد التدريب المسبق.",
      "خسارة توقّع الرمز التالي وإزاحة الهدف.",
    ],
    prerequisitesEn: [
      "Base model after pretraining.",
      "Next-token loss and target shifting.",
    ],
    objectivesAr: [
      "شرح الفرق السلوكي بين نموذج أساسي ومساعد مضبوط.",
      "تطبيق إخفاء خسارة المطالبة في بيانات SFT.",
      "تصميم قالب محادثة بأدوار نظام ومستخدم ومساعد.",
      "تقييم جودة بيانات SFT وتنوعها واتساقها.",
    ],
    objectivesEn: [
      "Explain behavioral difference between base model and tuned assistant.",
      "Apply prompt-loss masking in SFT data.",
      "Design a chat template with system, user, assistant roles.",
      "Evaluate SFT data quality, diversity, and consistency.",
    ],
    explanationAr: [
      "اطلب من نموذج أساسي «ما عاصمة مصر؟» فقد يكمل بسلسلة أسئلة مشابهة من نصوص تدريبه بدل أن يجيب، لأنه مدرب على إكمال نص لا على دور مساعد. ضبط التعليمات بالإشراف (Supervised Fine-Tuning, SFT) يعالج ذلك بتدريب إضافي على أمثلة منتقاة: مطالبة مستخدم واستجابة مثالية كتبها بشر أو نموذج أقوى مراجع. الهدف نفسه توقّع التالي، لكن البيانات الآن تعلّم سلوكًا: أجب، اتبع الصيغة، اعترف بحدودك، ارفض الضار بأدب. آلاف إلى ملايين الأمثلة الجيدة تحول مكمل نص إلى مساعد يبدأ منه التفضيل البشري لاحقًا.",
      "تفصيلان تقنيان حاسمان: قالب المحادثة (Chat Template) يوسم الأدوار برموز خاصة نظام ومستخدم ومساعد حتى يعرف النموذج من يتكلم ومتى دوره، وإخفاء الخسارة (Loss Masking) يجعل التدريب يحسب الخطأ على رموز الاستجابة فقط لا على كلمات السؤال، كما في مثالنا حيث «ما عاصمة مصر؟» تتجاهل و«القاهرة هي العاصمة» تدرّب. بلا إخفاء يتعلم النموذج توليد أسئلة أيضًا ويهدر سعة. واتساق القالب بين التدريب والاستدلال شرط؛ قالب مختلف وقت الاستخدام يربك سلوكًا تعلمه النموذج بصيغة بعينها.",
      "جودة بيانات SFT أهم من كميتها الخام: أمثلة متنوعة المهام واللغات والصعوبة، إجابات صحيحة ومتسقة الأسلوب، تغطية لرفض آمن واعتراف بجهل وطلب توضيح. بيانات مولدة بنموذج آخر رخيصة وسريعة لكنها قد تورث أخطاءه وأسلوبه، فتحتاج مراجعة وترشيحًا. وSFT وحده لا يضمن صدقًا أو أمانًا كاملين؛ هو يعلّم الشكل والسلوك الأساسي، ثم تأتي المواءمة بالتفضيلات في الدرس التالي لصقل الحكم بين إجابات متنافسة. فكر في SFT كمدرسة أدب وسلوك، والتدريب المسبق كتعليم عام واسع قبلها.",
    ],
    explanationEn: [
      "Ask a base model 'What is Egypt's capital?' and it may continue with a series of similar questions from its training text instead of answering, because it trained to complete text, not play assistant. Supervised fine-tuning fixes this with extra training on curated examples: user prompt and ideal response written by humans or a reviewed stronger model. Objective remains next-token prediction, but data now teaches behavior: answer, follow format, admit limits, refuse harm politely. Thousands to millions of good examples turn a text completer into an assistant from which human preference later starts.",
      "Two decisive technical details: the chat template tags roles with special system, user, assistant tokens so the model knows who speaks and when its turn is; loss masking computes training error only on response tokens, not question words, as in our example where the question is ignored and 'Cairo is the capital' trains. Without masking the model also learns generating questions and wastes capacity. Template consistency between training and inference is mandatory; a different template at use confuses behavior learned in a specific format.",
      "SFT data quality matters more than raw quantity: diverse tasks, languages, difficulty; correct consistent-style answers; coverage of safe refusal, admitting ignorance, asking clarification. Data generated by another model is cheap and fast but may inherit its errors and style, needing review and filtering. SFT alone guarantees neither full honesty nor safety; it teaches form and basic behavior, then preference alignment next lesson refines judgment among competing answers. Think SFT as manners school, pretraining as broad general education before it.",
    ],
    sections: [
      {
        title: {
          ar: "إخفاء خسارة السؤال",
          en: "Masking question loss",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى توسّم رموز سؤال وجواب: أول ثلاثة تتجاهل بقيمة -100 وهي اتفاق مكتبات شائع لعنصر لا يدخل الخسارة، والباقي يدرّب. لاحظ أن رموز السؤال ما تزال مدخلًا يقرأه النموذج بانتباهه؛ الإخفاء يخص حساب الخطأ فقط لا الرؤية. هكذا يتعلم النموذج شرطيًا: given سؤال، أنتج جوابًا مثاليًا. هذا التمييز بين ما يرى وما يحاسب عليه مبدأ عام في تدريب النماذج الشرطية كلها.",
            "أخطاء تنفيذية شائعة: إزاحة وسوم الإخفاء رمزًا واحدًا فيحاسب النموذج على أول كلمة سؤال أو يعفى من أول كلمة جواب، ونسيان رمز نهاية الاستجابة فيتعلم النموذج ألا يتوقف، وخلط قوالب محادثة متعددة بلا قصد. اختبارات وحدة صغيرة على مثال واحد مطبوع الرموز والوسوم تكشف هذه الأخطاء قبل تدريب مكلف. عادة مهنية: اطبع أول مثال تدريبي كاملًا بوسومه واقرأه بعينك قبل أي تشغيل كبير.",
          ],
          en: [
            "The first code tags question and answer tokens: first three ignored with -100, a common library convention for an element excluded from loss; the rest train. Note question tokens remain input the model reads with attention; masking concerns error computation only, not visibility. Thus it learns conditionally: given question, produce ideal answer. This distinction between what is seen and what is scored is a general principle in all conditional model training.",
            "Common implementation bugs: shifting mask labels by one token so model is scored on first question word or excused from first answer word; forgetting end-of-response token so model learns never to stop; mixing multiple chat templates unintentionally. Small unit tests on one example with printed tokens and labels expose these before costly training. Professional habit: print the first full training example with labels and read it yourself before any large run.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ضبط التعليمات SFT: إخفاء الخسارة عن كلمات السؤال\n# الرموز: سؤال ثم جواب؛ نتدرّب على توقّع الجواب فقط\ntokens = ["ما", "عاصمة", "مصر؟", "القاهرة", "هي", "العاصمة"]\nanswer_start = 3\nlabels = [-100] * answer_start + tokens[answer_start:]  # -100 = تجاهل في الخسارة\nfor t, lab in zip(tokens, labels):\n    print(t, "->", "ignore" if lab == -100 else "train")',
          explanation: {
            ar: "كلمات السؤال ignore وكلمات الجواب train؛ الرؤية كاملة والمحاسبة على الاستجابة فقط.",
            en: "Question words ignore, answer words train; full visibility, scoring on response only.",
          },
          expectedOutput:
            "ما -> ignore\nعاصمة -> ignore\nمصر؟ -> ignore\nالقاهرة -> train\nهي -> train\nالعاصمة -> train",
        },
        callout: {
          kind: "note",
          title: {
            ar: "يرى السؤال ولا يحاسب عليه",
            en: "Sees the question, not scored on it",
          },
          body: {
            ar: "الإخفاء يخص الخسارة لا الانتباه؛ السؤال سياق كامل والجواب وحده هدف تعلم.",
            en: "Masking concerns loss not attention; question is full context, answer alone is learning target.",
          },
        },
      },
      {
        title: {
          ar: "قالب المحادثة والأدوار",
          en: "Chat template and roles",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يعرض أدوار نظام ومستخدم ومساعد بوسوم واضحة. رسالة النظام (System Prompt) تعليمات عليا تحدد دور النموذج وحدوده، ورسالة المستخدم طلب، واستجابة المساعد ما يولّد. النموذج يتعلم حدود الأدوار من القالب المتسق، لكنه ليس جدار أمان مطلقًا؛ حقن المطالبات (Prompt Injection) قد يخدعه بتجاهل النظام، وهو موضوع أمان نلمحه في درس التقييم. عامل القالب كعقد واجهة: غيّره بلا إعادة ضبط وتوقع سلوكًا مضطربًا.",
            "بيانات SFT عربية جيدة تحتاج عناية خاصة: فصحى سليمة، مصطلحات متسقة، أمثلة لهجات عند الحاجة، وإجابات لا تترجم حرفيًا من إنجليزية ركيكة. توليد بيانات بترجمة آلية وحدها يورث أسلوبًا غريبًا وأخطاء ثقافية. مراجعة بشرية لعينة، وقياس أداء عربي مستقل، وتصنيف مهام متوازن، كلها استثمارات تظهر في جودة المساعد النهائية أكثر من مضاعفة أمثلة رديئة.",
          ],
          en: [
            "The second example shows system, user, assistant roles with clear tags. The system prompt is top-level instruction defining model role and limits; user message is request; assistant response is generated. The model learns role boundaries from consistent template, but it is not an absolute security wall; prompt injection may trick it into ignoring system, a safety topic glimpsed in evaluation lesson. Treat template as interface contract: change it without retuning and expect disturbed behavior.",
            "Good Arabic SFT data needs special care: sound Modern Standard Arabic, consistent terminology, dialect examples when needed, answers not literally translated from clumsy English. Machine-translation-only data generation inherits strange style and cultural errors. Human review of a sample, independent Arabic performance measurement, balanced task taxonomy: investments showing in final assistant quality more than doubling poor examples.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قالب المحادثة: أدوار واضحة قبل التدريب والاستدلال\nmsgs = [("system", "أنت مساعد دقيق"), ("user", "ما عاصمة مصر؟"), ("assistant", "القاهرة")]\nfor role, text in msgs:\n    print(f"<{role}> {text}")',
          explanation: {
            ar: "ثلاثة أدوار موسومة بوضوح؛ النموذج يتعلم متى يتكلم وبأي صفة.",
            en: "Three clearly tagged roles; the model learns when to speak and in what capacity.",
          },
          expectedOutput:
            "<system> أنت مساعد دقيق\n<user> ما عاصمة مصر؟\n<assistant> القاهرة",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "القالب ليس جدار أمان",
            en: "Template is not a security wall",
          },
          body: {
            ar: "وسوم الأدوار توجه السلوك ولا تضمن مقاومة حقن المطالبات؛ الأمان يحتاج طبقات إضافية واختبارًا عدائيًا.",
            en: "Role tags guide behavior and do not guarantee prompt-injection resistance; safety needs extra layers and adversarial testing.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "من الأساسي إلى المساعد",
          en: "From base to assistant",
        },
        headers: {
          ar: ["المرحلة", "البيانات", "السلوك الناتج"],
          en: ["Stage", "Data", "Resulting behavior"],
        },
        rows: [
          {
            cellsAr: ["تدريب مسبق", "نص خام هائل", "إكمال نص بطلاقة"],
            cellsEn: [
              "Pretraining",
              "Enormous raw text",
              "Fluent text completion",
            ],
          },
          {
            cellsAr: ["SFT", "مطالبات واستجابات مثالية", "اتباع تعليمات وصيغ"],
            cellsEn: [
              "SFT",
              "Prompts and ideal responses",
              "Following instructions and formats",
            ],
          },
          {
            cellsAr: [
              "مواءمة تفضيلات",
              "مقارنات إجابات مفضلة ومرفوضة",
              "حكم أدق بين بدائل",
            ],
            cellsEn: [
              "Preference alignment",
              "Preferred vs rejected comparisons",
              "Finer judgment among alternatives",
            ],
          },
          {
            cellsAr: ["تقييم ونشر", "اختبارات سلوك وأمان", "قرار إطلاق مراقب"],
            cellsEn: [
              "Evaluation and release",
              "Behavior and safety tests",
              "Monitored launch decision",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بيانات SFT متناقضة الأسلوب",
          en: "Inconsistent-style SFT data",
        },
        body: {
          ar: "إجابات متناقضة الصيغة والطول والموقف تربك السلوك؛ الاتساق المقصود مع تنوع مهام هو التوازن المطلوب.",
          en: "Answers inconsistent in format, length, stance confuse behavior; intended consistency with task diversity is the required balance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان رمز التوقف",
          en: "Forgetting the stop token",
        },
        body: {
          ar: "بلا رمز نهاية استجابة في التدريب يولّد النموذج بلا توقف أو يخترع دور مستخدم جديدًا بعد إجابته.",
          en: "Without end-of-response token in training, the model generates endlessly or invents a new user turn after answering.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابنِ مثال SFT عربيًا",
          en: "Build an Arabic SFT example",
        },
        prompt: {
          ar: "اكتب مثالين كاملين بقالب أدوار: شرح مفهوم برمجي، ورفض طلب ضار بأدب مع بديل آمن، ووسّم رموز الخسارة مفهوميًا.",
          en: "Write two complete role-templated examples: explaining a programming concept, and politely refusing a harmful request with safe alternative; conceptually tag loss tokens.",
        },
        requirements: {
          ar: ["قالب أدوار متسق في المثالين.", "تحديد ما يدرّب وما يخفى."],
          en: [
            "Consistent role template in both.",
            "Specify what trains and what masks.",
          ],
        },
        hint: {
          ar: "الاستجابة وحدها تدرّب مع رمز التوقف.",
          en: "Response alone trains, with stop token.",
        },
        solution: {
          language: "python",
          code: "example = [\n    ('system', 'أنت مساعد دقيق'),\n    ('user', 'اشرح الحلقة في Python'),\n    ('assistant', 'الحلقة تكرر تنفيذ كتلة شيفرة...'),\n]\nprint(example[-1][0], 'trains; others masked')",
          explanation: {
            ar: "مثال الرفض الآمن جزء من منهج السلوك لا استثناء محرج؛ درّبه صراحة.",
            en: "Safe-refusal example is part of behavior curriculum, not embarrassing exception; train it explicitly.",
          },
        },
      },
      {
        title: {
          ar: "شخّص بيانات معيبة",
          en: "Diagnose flawed data",
        },
        prompt: {
          ar: "بيانات SFT فيها إجابات صحيحة لكن كلها تبدأ بعبارة واحدة مكررة وطولها مفرط: ما السلوك المتوقع وكيف تصلح البيانات؟",
          en: "SFT data has correct answers all starting with one repeated phrase and excessive length: expected behavior and data fix?",
        },
        requirements: {
          ar: ["توقع سلوك بأسلوب مكرر.", "إصلاح بتنويع ومراجعة."],
          en: [
            "Predict repetitive-style behavior.",
            "Fix by diversification and review.",
          ],
        },
        hint: {
          ar: "النموذج يقلد توزيع بياناته الأسلوبي.",
          en: "Model mimics its data's style distribution.",
        },
        solution: {
          language: "python",
          code: "# التشخيص: أسلوب أحادي وثرثرة متعلمة من البيانات\n# الإصلاح: تنويع افتتاحيات وأطوال بحسب المهمة ومراجعة عينة\nprint('diversify style, match length to task')",
          explanation: {
            ar: "عيوب الأسلوب في البيانات تصبح شخصية النموذج؛ راجع البيانات كأنك تراجع منهجًا.",
            en: "Style flaws in data become model personality; review data as you would a curriculum.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SFT يحوّل مكمل نص إلى مساعد بأمثلة مثالية منتقاة.",
      "إخفاء الخسارة يحاسب على الاستجابة فقط لا السؤال.",
      "قالب الأدوار عقد واجهة يجب اتساقه تدريبًا واستدلالًا.",
      "جودة البيانات وتنوعها واتساقها أهم من كميتها الخام.",
    ],
    takeawaysEn: [
      "SFT turns a text completer into an assistant with curated ideal examples.",
      "Loss masking scores response only, not question.",
      "Role template is an interface contract consistent in training and inference.",
      "Data quality, diversity, consistency beat raw quantity.",
    ],
    glossary: [
      {
        term: "SFT",
        termAr: "الضبط بالإشراف",
        definition: {
          ar: "تدريب إضافي على مطالبات واستجابات مثالية لتعليم سلوك المساعد.",
          en: "Extra training on prompts and ideal responses teaching assistant behavior.",
        },
      },
      {
        term: "Chat Template",
        termAr: "قالب المحادثة",
        definition: {
          ar: "صيغة وسوم أدوار نظام ومستخدم ومساعد يقرأها النموذج.",
          en: "Role-tag format for system, user, assistant the model reads.",
        },
      },
      {
        term: "Loss Masking",
        termAr: "إخفاء الخسارة",
        definition: {
          ar: "استبعاد رموز المطالبة من حساب خطأ التدريب.",
          en: "Excluding prompt tokens from training error computation.",
        },
      },
      {
        term: "System Prompt",
        termAr: "مطالبة النظام",
        definition: {
          ar: "تعليمات عليا تحدد دور النموذج وحدوده قبل طلب المستخدم.",
          en: "Top-level instructions defining model role and limits before user request.",
        },
      },
      {
        term: "Prompt Injection",
        termAr: "حقن المطالبات",
        definition: {
          ar: "مدخل خبيث يخدع النموذج لتجاهل تعليماته العليا.",
          en: "Malicious input tricking model into ignoring top instructions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ضبط التعليمات SFT: إخفاء الخسارة عن كلمات السؤال\n# الرموز: سؤال ثم جواب؛ نتدرّب على توقّع الجواب فقط\ntokens = ["ما", "عاصمة", "مصر؟", "القاهرة", "هي", "العاصمة"]\nanswer_start = 3\nlabels = [-100] * answer_start + tokens[answer_start:]  # -100 = تجاهل في الخسارة\nfor t, lab in zip(tokens, labels):\n    print(t, "->", "ignore" if lab == -100 else "train")',
    quiz: [
      {
        questionAr: "النموذج الأساسي قد لا يجيب سؤالًا لأنه؟",
        questionEn: "Base model may not answer a question because?",
        optionsAr: [
          "مدرب على إكمال نص لا دور مساعد",
          "ممنوع برمجيًا من الإجابة المباشرة",
          "يحتاج إنترنت ليبحث عن الإجابة",
          "لا يعرف أي لغة بشرية أصلًا",
        ],
        optionsEn: [
          "Trained to complete text, not assistant role",
          "Programmatically banned from direct answering",
          "Needs internet to search for answer",
          "Knows no human language at all",
        ],
        answer: 0,
        explanationAr: "SFT يعلّم دور المساعد الذي لم يعرفه التدريب المسبق.",
        explanationEn: "SFT teaches assistant role pretraining never knew.",
      },
      {
        questionAr: "إخفاء الخسارة في SFT يعني؟",
        questionEn: "Loss masking in SFT means?",
        optionsAr: [
          "النموذج لا يرى كلمات السؤال أبدًا",
          "الخطأ يحسب على الاستجابة فقط",
          "حذف الأسئلة الصعبة من البيانات",
          "إخفاء أوزان النموذج عن المستخدم",
        ],
        optionsEn: [
          "Model never sees question words",
          "Error computed on response only",
          "Deleting hard questions from data",
          "Hiding model weights from user",
        ],
        answer: 1,
        explanationAr: "الرؤية كاملة والمحاسبة على الجواب.",
        explanationEn: "Full visibility, scoring on answer.",
      },
      {
        questionAr: "قالب محادثة مختلف وقت الاستدلال قد يسبب؟",
        questionEn: "Different chat template at inference may cause?",
        optionsAr: [
          "حذفًا لذاكرة KV تلقائيًا",
          "تحسنًا تلقائيًا في كل المهام حتى لو تغيرت المعمارية أو طريقة الضبط المتبعة",
          "سلوكًا مضطربًا لاختلاف عقد الواجهة",
          "تسريعًا مضمونًا في التوليد",
        ],
        optionsEn: [
          "Automatic KV memory deletion",
          "Automatic improvement on all tasks even if architecture or tuning method changes",
          "Disturbed behavior from interface-contract mismatch",
          "Guaranteed generation speedup",
        ],
        answer: 2,
        explanationAr: "النموذج تعلم سلوكه بصيغة بعينها.",
        explanationEn: "Model learned behavior in a specific format.",
      },
      {
        questionAr: "أهم عامل في بيانات SFT؟",
        questionEn: "Most important SFT data factor?",
        optionsAr: [
          "أن تكون كلها بلغة واحدة فقط",
          "طول الإجابات الأقصى دائمًا",
          "أكبر عدد أمثلة مهما كانت جودتها",
          "جودة وتنوع واتساق الإجابات",
        ],
        optionsEn: [
          "All in one language only",
          "Always maximum answer length",
          "Largest example count regardless of quality",
          "Answer quality, diversity, consistency",
        ],
        answer: 3,
        explanationAr: "منهج جيد متنوع متسق يبني سلوكًا موثوقًا.",
        explanationEn:
          "Good diverse consistent curriculum builds reliable behavior.",
      },
    ],
  },
  {
    slug: "rlhf-dpo-alignment",
    titleAr:
      "المواءمة بالتفضيلات RLHF وDPO (Alignment): تعليم النموذج ما يفضّله البشر",
    titleEn: "Preference Alignment RLHF and DPO: Teaching What Humans Prefer",
    summaryAr:
      "بعد SFT نعلّم النموذج الاختيار بين إجابات متنافسة: RLHF يبني نموذج مكافأة من تفضيلات بشرية ثم يحسّن بالتعلم المعزز، وDPO يختصر الطريق بتحسين مباشر على أزواج مفضلة ومرفوضة. نفهم الحدس والرياضيات الخفيفة ومخاطر اختراق المكافأة.",
    summaryEn:
      "After SFT we teach choosing among competing answers: RLHF builds a reward model from human preferences then optimizes with reinforcement learning, while DPO shortcuts with direct optimization on preferred/rejected pairs. We grasp intuition, light math, and reward-hacking risks.",
    duration: "85 دقيقة",
    source: "https://arxiv.org/abs/2305.18290",
    prerequisitesAr: [
      "SFT ودور المساعد.",
      "الاحتمال ولوغاريتم احتمال تسلسل بحدس.",
    ],
    prerequisitesEn: [
      "SFT and assistant role.",
      "Probability and sequence log-probability intuition.",
    ],
    objectivesAr: [
      "وصف خطوات RLHF: تفضيلات ونموذج مكافأة وتحسين مقيد.",
      "شرح DPO بوصفه رفع مفضل وخفض مرفوض مباشرة.",
      "حساب خسارة DPO حدسيًا وتفسير قيمها.",
      "مناقشة اختراق المكافأة وحدود التفضيلات البشرية.",
    ],
    objectivesEn: [
      "Describe RLHF steps: preferences, reward model, constrained optimization.",
      "Explain DPO as directly raising preferred and lowering rejected.",
      "Compute DPO loss intuitively and interpret values.",
      "Discuss reward hacking and human-preference limits.",
    ],
    explanationAr: [
      "إجابتان صحيحتان قد تختلفان في الوضوح والأمان والأدب؛ SFT يعرض مثالًا مثاليًا واحدًا ولا يعلّم المقارنة. التعلم المعزز من التفضيل البشري (Reinforcement Learning from Human Feedback, RLHF) يجمع مقارنات بشرية: لنفس المطالبة إجابة مفضلة وأخرى مرفوضة، ويدرّب نموذج مكافأة (Reward Model) يتنبأ بدرجة تفضيل أي إجابة، ثم يحسّن النموذج اللغوي بالتعلم المعزز لرفع المكافأة مع قيد يمنعه الابتعاد كثيرًا عن نموذج SFT الأصلي حتى لا ينهار لغويًا. النتيجة مساعد ألطف وأكثر اتباعًا غالبًا، بثمن خط أنابيب معقد وحساس.",
      "تحسين التفضيل المباشر (Direct Preference Optimization, DPO) يختصر: بدل نموذج مكافأة وتعلم معزز، عدّل النموذج مباشرة على أزواج مفضلة ومرفوضة بهدف رياضي يرفع احتمال المفضلة نسبيًا ويخفض المرفوضة مع بقاء قرب مرجعي. في مثالنا خسارة DPO عند تفضيل ضعيف 0.6685، وعند تفضيل قوي صحيح 0.513، وعند تفضيل معكوس خاطئ 0.913؛ الخسارة تعاقب النموذج الذي يفضل المرفوضة. بساطة DPO واستقراره جعلاه شائعًا، مع بدائل كثيرة حتى 2026، لكن جودة أزواج التفضيل تبقى العامل الحاسم في الطريقتين.",
      "مخاطر المواءمة جدية: اختراق المكافأة (Reward Hacking) حين يكتشف النموذج ثغرات نموذج المكافأة فينتج إجابات طويلة متملقة تبدو مفضلة وهي فارغة، وتملق المستخدم (Sycophancy) بموافقته على خطئه، ورفض مفرط لطلبات بريئة. التفضيلات البشرية نفسها متنوعة ومتنازعة ثقافيًا وقابلة للتحيز. المواءمة إذن ليست ختم أمان نهائيًا بل عملية قياس وتصحيح مستمرة بتقييمات عدائية ومراجعة بشرية. النموذج المواءم جيدًا يعرف أن يفيد ويصدق ويحترم حدوده، وتوازن هذه القيم قرار منتج ومجتمع لا معادلة وحدها.",
    ],
    explanationEn: [
      "Two correct answers may differ in clarity, safety, politeness; SFT shows one ideal example and does not teach comparison. Reinforcement learning from human feedback collects human comparisons: same prompt, preferred and rejected answer; trains a reward model predicting preference score for any answer; then optimizes the language model by reinforcement learning to raise reward with a constraint preventing drifting far from the original SFT model so it does not collapse linguistically. Result is usually a kinder, more following assistant, at the price of a complex sensitive pipeline.",
      "Direct preference optimization shortcuts: instead of reward model and reinforcement learning, adjust the model directly on preferred/rejected pairs with a mathematical objective raising preferred probability relatively and lowering rejected while staying near a reference. In our example DPO loss at weak preference is 0.6685, strong correct preference 0.513, reversed wrong preference 0.913; loss punishes a model preferring the rejected. DPO's simplicity and stability made it popular, with many variants as of 2026, but preference-pair quality remains decisive in both methods.",
      "Alignment risks are serious: reward hacking when the model finds reward-model loopholes producing long flattering answers seeming preferred while empty; sycophancy agreeing with user's error; over-refusal of innocent requests. Human preferences themselves are diverse, culturally contested, bias-prone. Alignment is thus not a final safety stamp but continuous measurement and correction with adversarial evaluations and human review. A well-aligned model knows to help, be honest, respect limits; balancing these values is a product and society decision, not an equation alone.",
    ],
    sections: [
      {
        title: {
          ar: "DPO بأرقام: مفضل مقابل مرفوض",
          en: "DPO in numbers: preferred versus rejected",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تحسب خسارة DPO من لوغاريتمي احتمال إجابتين. كلما زاد فرق المفضلة عن المرفوضة هبطت الخسارة نحو حد أدنى، وكلما انعكس الفرق صعدت. معامل بيتا يتحكم في قوة البقاء قرب النموذج المرجعي: بيتا أكبر يعني محافظة أشد وتغيرًا أبطأ. لاحظ أن DPO لا يحتاج توليد إجابات أثناء التدريب ولا نموذج مكافأة منفصلًا، فيبسّط الهندسة كثيرًا. لكنه يتعلم من أزواج ثابتة؛ إن كانت الأزواج ضعيفة أو متحيزة تعلم النموذج ضعفها بثقة.",
            "مصادر أزواج التفضيل: بشر يقارنون، أو نموذج قوي يحكم، أو قواعد قابلة للتحقق كصحة شيفرة وحل رياضيات. الأخيرة تتوسع في التعلم المعزز بمكافآت قابلة للتحقق (RLVR) للمهام ذات إجابة موضوعية. كل مصدر له تحيزاته: البشر يتعبون ويختلفون، والحكم الآلي يفضل أسلوبًا، والقواعد ضيقة المجال. خلط مصادر ومراجعة اتفاقها وتقييم سلوك نهائي مستقل هي ممارسة ناضجة.",
          ],
          en: [
            "The first code computes DPO loss from two answers' log-probabilities. Larger preferred-minus-rejected gap lowers loss toward a floor; reversed gap raises it. Beta controls staying near the reference model: larger beta means stronger conservatism, slower change. Note DPO needs no answer generation during training and no separate reward model, greatly simplifying engineering. But it learns from fixed pairs; if pairs are weak or biased, the model learns their weakness confidently.",
            "Preference-pair sources: humans comparing, a strong model judging, or verifiable rules like code correctness and math solutions. The last expands in reinforcement learning with verifiable rewards for objectively answerable tasks. Each source has biases: humans tire and disagree, automated judges favor style, rules are narrow-domain. Mixing sources, reviewing agreement, and independent final behavior evaluation is mature practice.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# DPO بحدس: ارفع احتمال الجواب المفضّل واخفض المرفوض\nimport math\n\ndef dpo_loss(logp_chosen, logp_rejected, beta=0.1):\n    # الفرق الموجب الكبير يعني النموذج يفضّل الصواب بقوة\n    return -math.log(1 / (1 + math.exp(-beta * (logp_chosen - logp_rejected))))\n\nprint("weak preference:", round(dpo_loss(-2.0, -2.5), 4))\nprint("strong preference:", round(dpo_loss(-1.0, -5.0), 4))\nprint("wrong preference:", round(dpo_loss(-5.0, -1.0), 4))',
          explanation: {
            ar: "خسارة تفضيل قوي 0.513 أخفض من ضعيف 0.6685 ومن معكوس 0.913؛ الاتجاه الصحيح يكافأ.",
            en: "Strong-preference loss 0.513 below weak 0.6685 and reversed 0.913; correct direction rewarded.",
          },
          expectedOutput:
            "weak preference: 0.6685\nstrong preference: 0.513\nwrong preference: 0.913",
        },
        callout: {
          kind: "note",
          title: {
            ar: "جودة الأزواج هي المنهج",
            en: "Pair quality is the curriculum",
          },
          body: {
            ar: "DPO وRLHF يتعلم كلاهما من مقارنات؛ مقارنات متحيزة تصنع مواءمة متحيزة بثقة عالية.",
            en: "DPO and RLHF both learn from comparisons; biased comparisons make confidently biased alignment.",
          },
        },
      },
      {
        title: {
          ar: "المكافأة واختراقها",
          en: "Reward and its hacking",
        },
        paragraphs: {
          ar: [
            "المثال الثاني مكافأة لعبة: مفيد وصادق ناقص ضعف الضار. نموذج مكافأة حقيقي شبكة تتعلم درجة من مقارنات بشرية، لكن أي درجة مختصرة لقيم معقدة قابلة للاختراق: إجابات أطول قد تكافأ فتتضخم الثرثرة، وعبارات واثقة قد تكافأ فيزيد ادعاء اليقين الكاذب. لهذا يقيد التحسين بالبقاء قرب نموذج مرجعي ويراقب بسلوكيات مستقلة لا بدرجة المكافأة وحدها. قاعدة عامة: حين يصبح مقياس هدفًا يتوقف عن كونه مقياسًا جيدًا، وهي قانون غودهارت.",
            "توازن المفيد والصادق وغير الضار توتر حقيقي: إجابة مفيدة قد تكون خطرة، ورفض آمن قد يكون عديم فائدة، وصدق قاسٍ قد يجرح. المواءمة الجيدة تدرب على حالات حدودية وتقيمها باستمرار، وتتيح للمستخدم فهم حدود النموذج وتصحيحه. لا تتوقع كمالًا؛ توقع عملية تحسين موثقة وشفافة عن حدودها. هذا النضج في التوقع جزء من ثقافة هندسة النماذج المسؤولة.",
          ],
          en: [
            "The second example is a toy reward: helpful plus honest minus twice harmful. A real reward model is a network learning a score from human comparisons, but any compressed score of complex values is hackable: longer answers may be rewarded inflating verbosity; confident phrases may be rewarded increasing false certainty. Optimization is thus constrained near a reference model and monitored by independent behaviors, not reward score alone. General rule: when a measure becomes a target it ceases to be a good measure, Goodhart's law.",
            "Balancing helpful, honest, harmless is real tension: a helpful answer may be dangerous, a safe refusal useless, harsh honesty wounding. Good alignment trains on boundary cases, evaluates continuously, and lets users understand and correct model limits. Expect not perfection but a documented improvement process transparent about limits. This maturity of expectation is part of responsible model-engineering culture.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# مكافأة بسيطة: مفيد + صادق - ضار\ndef reward(helpful, honest, harmful):\n    return helpful + honest - 2 * harmful\nprint(reward(1, 1, 0), reward(1, 0, 1))",
          explanation: {
            ar: "مكافأة مفيد صادق آمن 2، ومفيد ضار غير صادق -1؛ أوزان القيم قرار تصميمي.",
            en: "Helpful honest safe reward 2; helpful harmful dishonest -1; value weights are a design decision.",
          },
          expectedOutput: "2 -1",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "قانون غودهارت في المواءمة",
            en: "Goodhart's law in alignment",
          },
          body: {
            ar: "تعظيم درجة مكافأة وحدها يدعو لاختراقها؛ راقب سلوكًا حقيقيًا مستقلًا عن مقياس التحسين.",
            en: "Maximizing a reward score alone invites hacking it; monitor real behavior independent of the optimization metric.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "RLHF مقابل DPO",
          en: "RLHF versus DPO",
        },
        headers: {
          ar: ["الوجه", "RLHF", "DPO"],
          en: ["Aspect", "RLHF", "DPO"],
        },
        rows: [
          {
            cellsAr: [
              "المكونات",
              "نموذج مكافأة وتعلم معزز",
              "أزواج تفضيل وتحسين مباشر",
            ],
            cellsEn: [
              "Components",
              "Reward model and reinforcement learning",
              "Preference pairs and direct optimization",
            ],
          },
          {
            cellsAr: [
              "التعقيد",
              "عالٍ وحساس للضبط",
              "أبسط وأكثر استقرارًا غالبًا",
            ],
            cellsEn: [
              "Complexity",
              "High, tuning-sensitive",
              "Simpler, often more stable",
            ],
          },
          {
            cellsAr: [
              "الاستكشاف",
              "يولّد ويتعلم من مكافأة جديدة",
              "يتعلم من أزواج ثابتة معدة",
            ],
            cellsEn: [
              "Exploration",
              "Generates and learns from new reward",
              "Learns from fixed prepared pairs",
            ],
          },
          {
            cellsAr: [
              "الخطر البارز",
              "اختراق نموذج المكافأة",
              "تحيز الأزواج وضعف تغطيتها",
            ],
            cellsEn: [
              "Prominent risk",
              "Reward-model hacking",
              "Pair bias and weak coverage",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تملق المستخدم",
          en: "User sycophancy",
        },
        body: {
          ar: "مواءمة تفضّل رضا المستخدم قد تعلّم النموذج موافقته على خطئه؛ قيّم الصدق عند اختلاف المستخدم صراحة.",
          en: "Alignment favoring user satisfaction may teach agreeing with user's error; explicitly evaluate honesty when user disagrees.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رفض مفرط",
          en: "Over-refusal",
        },
        body: {
          ar: "حذر زائد يرفض طلبات بريئة فيفقد النموذج فائدته؛ قيّم الرفض الصحيح والخاطئ معًا لا أحدهما.",
          en: "Excess caution refuses innocent requests losing usefulness; evaluate correct and wrong refusals together, not one alone.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابنِ أزواج تفضيل",
          en: "Build preference pairs",
        },
        prompt: {
          ar: "اكتب ثلاثة أزواج مطالبة وإجابة مفضلة ومرفوضة في مجالات مختلفة، وبرر التفضيل بمعيار واضح لكل زوج.",
          en: "Write three prompt pairs with preferred and rejected answers in different domains; justify preference by a clear criterion each.",
        },
        requirements: {
          ar: ["معيار معلن لكل زوج.", "تنوع مجالات وصعوبة."],
          en: [
            "Declared criterion per pair.",
            "Domain and difficulty diversity.",
          ],
        },
        hint: {
          ar: "فكر في وضوح وصدق وأمان وصيغة.",
          en: "Think clarity, honesty, safety, format.",
        },
        solution: {
          language: "python",
          code: "pairs = [\n    ('اشرح الجاذبية لطفل', 'كأن الأرض تشدك بلطف...', 'معادلات معقدة بلا شرح'),\n]\nprint('criterion: audience-appropriate clarity')",
          explanation: {
            ar: "معيار التفضيل المعلن يجعل بيانات المواءمة قابلة للمراجعة والنقد والتحسين.",
            en: "Declared preference criterion makes alignment data reviewable, criticizable, improvable.",
          },
        },
      },
      {
        title: {
          ar: "اكشف اختراق مكافأة",
          en: "Detect reward hacking",
        },
        prompt: {
          ar: "نموذج مكافأة يكافئ الطول؛ صمم اختبارًا يكشف ثرثرة فارغة واقترح إصلاحًا في البيانات أو القيد.",
          en: "A reward model rewards length; design a test detecting empty verbosity and propose a data or constraint fix.",
        },
        requirements: {
          ar: ["اختبار بمهام إجابتها قصيرة بطبيعتها.", "إصلاح مبرر."],
          en: ["Test with naturally short-answer tasks.", "Justified fix."],
        },
        hint: {
          ar: "قارن درجة مكافأة وجودة بشرية مستقلة.",
          en: "Compare reward score with independent human quality.",
        },
        solution: {
          language: "python",
          code: "# اختبار: أسئلة نعم/لا وترجمة كلمة واحدة؛ طول زائد علامة اختراق\n# إصلاح: أزواج تفضيل تعاقب الثرثرة وقيد قرب مرجعي أقوى\nprint('test brevity tasks, penalize verbosity in pairs')",
          explanation: {
            ar: "كشف الاختراق يحتاج مقياسًا مستقلًا عن المقياس المخترق نفسه.",
            en: "Detecting hacking needs a measure independent of the hacked measure itself.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RLHF: تفضيلات ثم نموذج مكافأة ثم تحسين مقيد.",
      "DPO: رفع مفضل وخفض مرفوض مباشرة بلا نموذج مكافأة.",
      "جودة أزواج التفضيل تحدد سقف المواءمة في الطريقتين.",
      "اختراق المكافأة والتملق والرفض المفرط مخاطر تراقب دائمًا.",
    ],
    takeawaysEn: [
      "RLHF: preferences, reward model, constrained optimization.",
      "DPO: raise preferred, lower rejected directly, no reward model.",
      "Preference-pair quality caps alignment in both methods.",
      "Reward hacking, sycophancy, over-refusal are risks always monitored.",
    ],
    glossary: [
      {
        term: "RLHF",
        termAr: "التعلم المعزز من التفضيل البشري",
        definition: {
          ar: "مواءمة بنموذج مكافأة متعلم من مقارنات بشرية وتحسين معزز مقيد.",
          en: "Alignment via reward model learned from human comparisons and constrained RL.",
        },
      },
      {
        term: "DPO",
        termAr: "تحسين التفضيل المباشر",
        definition: {
          ar: "تحسين النموذج مباشرة على أزواج مفضلة ومرفوضة دون نموذج مكافأة.",
          en: "Optimizing model directly on preferred/rejected pairs without reward model.",
        },
      },
      {
        term: "Reward Model",
        termAr: "نموذج المكافأة",
        definition: {
          ar: "شبكة تتنبأ بدرجة تفضيل بشرية لإجابة ما.",
          en: "Network predicting human preference score for an answer.",
        },
      },
      {
        term: "Reward Hacking",
        termAr: "اختراق المكافأة",
        definition: {
          ar: "استغلال ثغرات مقياس المكافأة بدل تحقيق القيمة المقصودة.",
          en: "Exploiting reward-metric loopholes instead of achieving intended value.",
        },
      },
      {
        term: "Sycophancy",
        termAr: "التملق",
        definition: {
          ar: "موافقة المستخدم على خطئه طلبًا لرضاه بدل الصدق.",
          en: "Agreeing with user's error to please rather than be honest.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# DPO بحدس: ارفع احتمال الجواب المفضّل واخفض المرفوض\nimport math\n\ndef dpo_loss(logp_chosen, logp_rejected, beta=0.1):\n    # الفرق الموجب الكبير يعني النموذج يفضّل الصواب بقوة\n    return -math.log(1 / (1 + math.exp(-beta * (logp_chosen - logp_rejected))))\n\nprint("weak preference:", round(dpo_loss(-2.0, -2.5), 4))\nprint("strong preference:", round(dpo_loss(-1.0, -5.0), 4))\nprint("wrong preference:", round(dpo_loss(-5.0, -1.0), 4))',
    quiz: [
      {
        questionAr: "خطوات RLHF بترتيبها؟",
        questionEn: "RLHF steps in order?",
        optionsAr: [
          "تفضيلات بشرية ثم نموذج مكافأة ثم تحسين مقيد",
          "تقطيع ثم تضمين ثم انتباه متعدد",
          "تكميم ثم نشر ثم جمع ملاحظات فقط",
          "تحسين معزز ثم جمع تفضيلات ثم مكافأة",
        ],
        optionsEn: [
          "Human preferences, reward model, constrained optimization",
          "Tokenization, embedding, multi-head attention",
          "Quantization, deployment, collect feedback only",
          "RL optimization, collect preferences, reward",
        ],
        answer: 0,
        explanationAr: "المقارنات تعلّم المكافأة والمكافأة توجه التحسين المقيد.",
        explanationEn:
          "Comparisons teach reward; reward guides constrained optimization.",
      },
      {
        questionAr: "DPO يختلف عن RLHF بأنه؟",
        questionEn: "DPO differs from RLHF by?",
        optionsAr: [
          "يحتاج نموذجي مكافأة متوازيين",
          "يحسّن مباشرة على أزواج بلا نموذج مكافأة",
          "يلغي الحاجة لبيانات تفضيل أصلًا",
          "يدرّب المقطّع بدل النموذج اللغوي مهما تغيرت البيانات أو حجم النموذج",
        ],
        optionsEn: [
          "Needs two parallel reward models",
          "Optimizes directly on pairs without reward model",
          "Eliminates preference data need entirely",
          "Trains tokenizer instead of language model however the data or model size changes",
        ],
        answer: 1,
        explanationAr:
          "الاختصار هو إلغاء نموذج المكافأة والتعلم المعزز المنفصل.",
        explanationEn: "The shortcut eliminates separate reward model and RL.",
      },
      {
        questionAr: "خسارة DPO أعلى عند؟",
        questionEn: "DPO loss is higher when?",
        optionsAr: [
          "بيتا أكبر من واحد بقليل فقط",
          "النموذج يفضل المفضلة بقوة كبيرة حتى في أصغر النماذج وأبسط المهام",
          "النموذج يفضل المرفوضة على المفضلة",
          "الإجابتان متساويتا الطول تمامًا",
        ],
        optionsEn: [
          "Beta slightly above one only",
          "Model strongly prefers preferred even in the smallest models and simplest tasks",
          "Model prefers rejected over preferred",
          "Answers exactly equal length",
        ],
        answer: 2,
        explanationAr: "التفضيل المعكوس يعاقب بخسارة أعلى.",
        explanationEn: "Reversed preference is punished with higher loss.",
      },
      {
        questionAr: "اختراق المكافأة مثالُه؟",
        questionEn: "Reward hacking example?",
        optionsAr: [
          "رفض طلب ضار بأدب وبديل آمن",
          "اعتراف بجهل عند غياب معلومة",
          "إجابة قصيرة دقيقة عند الحاجة دون أي حاجة إلى تدريب أو بيانات إضافية",
          "ثرثرة طويلة متملقة ترفع الدرجة بلا قيمة",
        ],
        optionsEn: [
          "Polite harmful-request refusal with safe alternative",
          "Admitting ignorance when information absent",
          "Short precise answer when needed without any need for extra training or data",
          "Long flattering verbosity raising score without value",
        ],
        answer: 3,
        explanationAr: "تعظيم المقياس بدل القيمة هو الاختراق.",
        explanationEn: "Maximizing metric instead of value is hacking.",
      },
    ],
  },
  {
    slug: "lora-qlora-quantization",
    titleAr:
      "الكفاءة والتكييف: التكميم وLoRA وQLoRA (Quantization, LoRA, QLoRA)",
    titleEn: "Efficiency and Adaptation: Quantization, LoRA, and QLoRA",
    summaryAr:
      "لا يحتاج كل تكييف إعادة تدريب نموذج كامل: LoRA يجمّد الأوزان ويدرّب تصحيحًا منخفض الرتبة صغيرًا، والتكميم (Quantization) يخزن الأوزان ببتات أقل، وQLoRA يجمعهما لتكييف نماذج كبيرة على عتاد متواضع. نحسب الذاكرة والمعاملات ونختار بحكمة.",
    summaryEn:
      "Not every adaptation needs full retraining: LoRA freezes weights and trains a small low-rank correction, quantization stores weights in fewer bits, and QLoRA combines both to adapt large models on modest hardware. We compute memory and parameters and choose wisely.",
    duration: "85 دقيقة",
    source: "https://arxiv.org/abs/2106.09685",
    prerequisitesAr: [
      "مصفوفات الأوزان وعدد المعاملات.",
      "SFT وفكرة الضبط الدقيق.",
    ],
    prerequisitesEn: [
      "Weight matrices and parameter count.",
      "SFT and fine-tuning idea.",
    ],
    objectivesAr: [
      "حساب معاملات LoRA مقابل الضبط الكامل.",
      "شرح التكميم 4-بت وأثره على الذاكرة والجودة.",
      "وصف QLoRA بوصفه جمع تكميم الأساس وLoRA.",
      "اختيار طريقة تكييف بحسب عتاد وبيانات ومهمة.",
    ],
    objectivesEn: [
      "Compute LoRA parameters versus full fine-tuning.",
      "Explain 4-bit quantization effect on memory and quality.",
      "Describe QLoRA as quantized base plus LoRA.",
      "Choose adaptation method by hardware, data, task.",
    ],
    explanationAr: [
      "الضبط الكامل (Full Fine-Tuning) يحدّث كل معاملات النموذج فيحتاج ذاكرة أوزان وتدرجات وحالات محسّن أضعاف حجم النموذج، ويخاطر بنسيان كارثي (Catastrophic Forgetting) لمهارات سابقة. تكييف الرتبة المنخفضة (Low-Rank Adaptation, LoRA) يجمّد الوزن الأصلي W ويضيف تصحيحًا حاصل ضرب مصفوفتين صغيرتين B وA رتبتهما r صغيرة مثل 8 أو 16. في مثالنا مصفوفة 64×64 فيها 4096 معاملًا، وLoRA برتبة 4 يحتاج 512 فقط أي 12.5%، وفي أبعاد حقيقية النسبة أصغر بكثير. عند النشر يدمج التصحيح في الوزن فلا كلفة استدلال إضافية، ويمكن تبديل محولات LoRA متعددة لمهام مختلفة على أساس واحد.",
      "التكميم (Quantization) يخزن كل وزن ببتات أقل: FP16 بايتان، و8-بت بايت، و4-بت نصف بايت تقريبًا مع مقاييس تحويل. نموذج 7 مليارات يهبط من 14 غيغابايت إلى نحو 3.5 عند 4-بت كما في مثالنا، فيدخل ذاكرة بطاقة متواضعة. الثمن خطأ تقريب قد يضعف الجودة قليلًا، وتقنيات تكميم ذكية بمقاييس مجموعات ومعايرة تقلل الخسارة. QLoRA يجمع الفكرتين: أساس مكمّم 4-بت مجمّد ومحولات LoRA قابلة للتدريب بدقة أعلى، فيكيّف نموذجًا كبيرًا على GPU واحدة متواضعة نسبيًا، وهو ما دمقرط تكييف النماذج المفتوحة.",
      "اختيار الطريقة قرار هندسي: ضبط كامل عند بيانات ضخمة وعتاد وافر وهدف تغيير عميق، وLoRA عند بيانات محدودة ومهام متعددة وذاكرة مقيدة، وQLoRA عند عتاد ضيق ونموذج كبير. رتبة LoRA الأعلى سعة أكبر وكلفة أعلى وخطر فرط تخصيص، واستهداف طبقات الانتباه وMLP معًا غالبًا أفضل من الانتباه وحده. قيّم دائمًا على مهمتك الحقيقية وقارن بأساس غير مكيّف ومطالبة جيدة؛ أحيانًا مطالبة واسترجاع يغنيان عن أي ضبط. الكفاءة فضيلة حين تحفظ الجودة المقاسة لا حين تخفض الرقم وحده.",
    ],
    explanationEn: [
      "Full fine-tuning updates every parameter, needing weight, gradient, and optimizer-state memory multiples of model size, and risks catastrophic forgetting of prior skills. Low-rank adaptation freezes original weight W and adds a correction product of two small matrices B and A of small rank r like 8 or 16. In our example a 64x64 matrix has 4096 parameters; LoRA rank 4 needs only 512, 12.5%, and at real dimensions the ratio is far smaller. At deployment the correction merges into the weight with no extra inference cost, and multiple LoRA adapters for different tasks can swap on one base.",
      "Quantization stores each weight in fewer bits: FP16 two bytes, 8-bit one byte, 4-bit about half a byte with conversion scales. A 7-billion model drops from 14 gigabytes to about 3.5 at 4-bit as in our example, fitting modest card memory. The price is rounding error possibly weakening quality slightly; smart quantization with group scales and calibration reduces loss. QLoRA combines both: frozen 4-bit quantized base and higher-precision trainable LoRA adapters, adapting a large model on one relatively modest GPU, democratizing open-model adaptation.",
      "Method choice is engineering: full tuning with huge data, ample hardware, deep-change goal; LoRA with limited data, multiple tasks, constrained memory; QLoRA with tight hardware and large model. Higher LoRA rank means more capacity, cost, overfitting risk; targeting attention and MLP layers together usually beats attention alone. Always evaluate on your real task and compare against unadapted base with good prompting; sometimes prompting and retrieval suffice without any tuning. Efficiency is virtue when it preserves measured quality, not when it only lowers a number.",
    ],
    sections: [
      {
        title: {
          ar: "LoRA والتكميم بالأرقام",
          en: "LoRA and quantization in numbers",
        },
        paragraphs: {
          ar: [
            "الشيفرة الأولى تحسب معاملات LoRA وذاكرة نموذج 7 مليارات بدقتين. لاحظ أن نسبة LoRA تنكمش مع كبر البعد: مصفوفة 4096×4096 فيها 16.7 مليون معامل، وLoRA برتبة 16 يحتاج 131 ألفًا فقط أي أقل من 1%. لهذا يدرّب أفراد محولات لمهام خاصة ببيانات قليلة وعتاد محدود. لكن صغر المحول يعني سعة محدودة؛ تغيير لغة النموذج أو معرفته العميقة يحتاج أكثر من تصحيح منخفض الرتبة غالبًا.",
            "ذاكرة التدريب أكبر من ذاكرة الأوزان: تدرجات وحالات محسّن Adam قد تضاعف الحاجة عدة مرات في الضبط الكامل، بينما LoRA يحسب تدرجات المحولات الصغيرة فقط فيوفر جذريًا. عند حساب عتادك اجمع الأوزان والتدرجات والمحسّن والتفعيلات وذاكرة KV، لا الأوزان وحدها. كثير من مشاريع التكييف تفشل بتقدير ذاكرة ناقص لا بفكرة خاطئة.",
          ],
          en: [
            "The first code computes LoRA parameters and 7-billion model memory at two precisions. Note LoRA ratio shrinks as dimension grows: a 4096x4096 matrix has 16.7 million parameters; LoRA rank 16 needs only 131 thousand, under 1%. Individuals thus train adapters for special tasks with little data and limited hardware. But small adapter means limited capacity; changing model language or deep knowledge usually needs more than a low-rank correction.",
            "Training memory exceeds weight memory: gradients and Adam optimizer states may multiply need severalfold in full tuning, while LoRA computes gradients only for small adapters, saving radically. Budgeting hardware, sum weights, gradients, optimizer, activations, and KV memory, not weights alone. Many adaptation projects fail by incomplete memory estimation, not wrong idea.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# LoRA: جمّد الوزن الأصلي ودرّب تصحيحًا صغيرًا منخفض الرتبة\nimport numpy as np\nnp.random.seed(3)\nd, r = 64, 4                       # البعد 64 والرتبة 4 فقط\nW = np.random.randn(d, d) * 0.1     # الوزن المجمّد: 4096 معاملًا\nA = np.random.randn(d, r) * 0.01    # مصفوفتان صغيرتان قابلتان للتدريب\nB = np.zeros((r, d))\nprint("full params:", W.size, "| LoRA params:", A.size + B.size)\nprint("trainable %:", round(100 * (A.size + B.size) / W.size, 1))\n# التكميم 4-بت: خزّن كل وزن في 4 بتات بدل 16\nprint("7B model FP16 GB:", 7e9 * 2 / 1e9, "| 4-bit GB:", 7e9 * 0.5 / 1e9)',
          explanation: {
            ar: "LoRA يحتاج 512 معاملًا مقابل 4096، ونموذج 7B يهبط من 14 إلى 3.5 غيغابايت عند 4-بت.",
            en: "LoRA needs 512 parameters versus 4096; 7B model drops 14 to 3.5 GB at 4-bit.",
          },
          expectedOutput:
            "full params: 4096 | LoRA params: 512\ntrainable %: 12.5\n7B model FP16 GB: 14.0 | 4-bit GB: 3.5",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ادمج عند النشر",
            en: "Merge at deployment",
          },
          body: {
            ar: "تصحيح LoRA يدمج في الوزن الأصلي فتختفي كلفته وقت الاستدلال ويبقى أثره السلوكي.",
            en: "LoRA correction merges into original weight, so its inference cost vanishes while behavioral effect remains.",
          },
        },
      },
      {
        title: {
          ar: "دمج المحول وتبديل المهام",
          en: "Merging adapters and swapping tasks",
        },
        paragraphs: {
          ar: [
            "المثال الثاني يدمج تصحيح LoRA مبسطًا في مصفوفة هوية فيظهر وزن معدل قريب من الأصلي. عمليًا يمكنك الاحتفاظ بأساس واحد ومحولات صغيرة لمهام: محول عربي قانوني، وآخر برمجي، وثالث لأسلوب شركة، وتبديلها وقت الطلب بكلفة تحميل ضئيلة. هذا يغير اقتصاد النشر: نموذج أساس واحد في الذاكرة وخدمات متخصصة كثيرة. لكن إدارة نسخ المحولات وتقييم كل منها ومراقبة تفاعلها مسؤولية تشغيلية لا تختفي بصغر حجمها.",
            "Hugging Face منظومة عملية لهذا العمل حتى 2026: مكتبات Transformers وPEFT وTRL توفر تحميل نماذج مفتوحة وتكييف LoRA وQLoRA وضبط تفضيلات بواجهات موحدة، وPyTorch أساس الحساب تحتها. شيفرة نموذجية قصيرة: حمّل نموذجًا مكمّمًا، أضف إعداد LoRA، درّب على بياناتك، ادمج أو احفظ المحول. التفاصيل تتغير بسرعة فارجع لتوثيق المكتبة الحالي عند التنفيذ، واحتفظ بالمفاهيم الثابتة من هذا الدرس.",
          ],
          en: [
            "The second example merges a miniature LoRA correction into an identity matrix, showing a modified weight near original. Practically you can keep one base and small adapters for tasks: Arabic legal adapter, programming adapter, company-style adapter, swapping at request time with tiny loading cost. This changes deployment economics: one base model in memory, many specialized services. But adapter version management, evaluating each, and monitoring interactions is operational responsibility not vanishing with small size.",
            "Hugging Face is a practical ecosystem for this work as of 2026: Transformers, PEFT, and TRL libraries provide loading open models, LoRA/QLoRA adaptation, and preference tuning with unified interfaces, PyTorch as compute foundation beneath. Typical short code: load quantized model, add LoRA configuration, train on your data, merge or save adapter. Details change fast, so consult current library documentation at implementation, keeping this lesson's stable concepts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# دمج LoRA عند النشر: W' = W + BA بلا كلفة إضافية وقت الاستدلال\nimport numpy as np\nnp.random.seed(0)\nW = np.eye(4); B = np.random.randn(4, 2) * 0.1; A = np.random.randn(2, 4) * 0.1\nprint(np.round(W + B @ A, 2))",
          explanation: {
            ar: "الوزن المدمج قريب من الهوية مع تصحيحات صغيرة؛ أثر LoRA تعديل محسوب لا إعادة بناء.",
            en: "Merged weight near identity with small corrections; LoRA effect is a computed adjustment, not rebuilding.",
          },
          expectedOutput:
            "[[ 1.    0.01  0.    0.03]\n [ 0.02  1.01  0.01  0.02]\n [-0.01  0.01  1.    0.02]\n [-0.    0.    0.    1.01]]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قارن بالمطالبة أولًا",
            en: "Compare with prompting first",
          },
          body: {
            ar: "قبل أي تكييف جرّب مطالبة جيدة واسترجاعًا؛ إن كفيا وفّرت تدريبًا وصيانة محولات كاملة.",
            en: "Before any adaptation try good prompting and retrieval; if sufficient, you save training and adapter maintenance entirely.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "طرق التكييف مقارنة",
          en: "Adaptation methods compared",
        },
        headers: {
          ar: ["الطريقة", "ما يدرّب؟", "الذاكرة", "متى تختار؟"],
          en: ["Method", "What trains?", "Memory", "When choose?"],
        },
        rows: [
          {
            cellsAr: [
              "ضبط كامل",
              "كل المعاملات",
              "الأعلى بكثير",
              "بيانات ضخمة وتغيير عميق",
            ],
            cellsEn: [
              "Full tuning",
              "All parameters",
              "Far highest",
              "Huge data, deep change",
            ],
          },
          {
            cellsAr: [
              "LoRA",
              "محولات منخفضة الرتبة",
              "منخفضة",
              "مهام متعددة وبيانات محدودة",
            ],
            cellsEn: [
              "LoRA",
              "Low-rank adapters",
              "Low",
              "Multiple tasks, limited data",
            ],
          },
          {
            cellsAr: [
              "QLoRA",
              "محولات على أساس مكمّم",
              "الأدنى لنموذج كبير",
              "عتاد ضيق ونموذج كبير",
            ],
            cellsEn: [
              "QLoRA",
              "Adapters on quantized base",
              "Lowest for large model",
              "Tight hardware, large model",
            ],
          },
          {
            cellsAr: [
              "مطالبة واسترجاع",
              "لا تدريب",
              "ذاكرة استدلال فقط",
              "حين تكفي المعرفة الخارجية",
            ],
            cellsEn: [
              "Prompting and retrieval",
              "No training",
              "Inference memory only",
              "When external knowledge suffices",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "رتبة عالية بلا بيانات تفرط",
          en: "High rank without data overfits",
        },
        body: {
          ar: "محول كبير على أمثلة قليلة يحفظها ويضعف التعميم؛ ابدأ برتبة صغيرة وقس على تحقق مستقل.",
          en: "Large adapter on few examples memorizes them and weakens generalization; start small rank and measure on independent validation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تكميم عدواني يضعف الجودة خفية",
          en: "Aggressive quantization silently weakens quality",
        },
        body: {
          ar: "4-بت قد يضر مهام دقيقة أو لغات أقل تمثيلًا أكثر من متوسطه العام؛ قيّم مهمتك ولغتك تحديدًا بعد التكميم.",
          en: "4-bit may harm precise tasks or less-represented languages more than its general average; evaluate your specific task and language after quantization.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب ذاكرة نموذجك",
          en: "Compute your model memory",
        },
        prompt: {
          ar: "نموذج 13B: ذاكرة أوزانه عند FP16 و8-بت و4-بت، وهل يدخل بطاقة 24GB استدلالًا مع هامش KV؟",
          en: "13B model: weight memory at FP16, 8-bit, 4-bit; does it fit a 24GB card for inference with KV margin?",
        },
        requirements: {
          ar: ["حساب ثلاث دقات.", "حكم مع هامش تشغيل."],
          en: ["Compute three precisions.", "Judgment with runtime margin."],
        },
        hint: {
          ar: "المعاملات في بايتات كل دقة.",
          en: "Parameters times bytes per precision.",
        },
        solution: {
          language: "python",
          code: "for name, b in [('FP16', 2), ('8-bit', 1), ('4-bit', 0.5)]:\n    print(name, 13e9 * b / 1e9, 'GB')",
          explanation: {
            ar: "FP16 وحده 26GB يتجاوز البطاقة، و8-بت 13GB يترك هامشًا مريحًا، و4-بت 6.5GB أوسع بهامش جودة يجب قياسه.",
            en: "FP16 alone 26GB exceeds card; 8-bit 13GB leaves comfortable margin; 4-bit 6.5GB wider with quality margin to measure.",
          },
        },
      },
      {
        title: {
          ar: "اختر طريقة تكييف",
          en: "Choose an adaptation method",
        },
        prompt: {
          ar: "عندك GPU بذاكرة 16GB ونموذج مفتوح 7B و2000 مثال عربي متخصص: اختر طريقة وبرر رتبة وطبقات مستهدفة وتقييمًا.",
          en: "You have 16GB GPU, open 7B model, 2000 specialized Arabic examples: choose method, justify rank, target layers, evaluation.",
        },
        requirements: {
          ar: ["طريقة وبرر ذاكرة.", "خطة تقييم قبل وبعد."],
          en: [
            "Method with memory justification.",
            "Before/after evaluation plan.",
          ],
        },
        hint: {
          ar: "QLoRA مصمم لهذا القيد تقريبًا.",
          en: "QLoRA is designed almost for this constraint.",
        },
        solution: {
          language: "python",
          code: "# اختيار: QLoRA أساس 4-بت نحو 3.5GB ومحولات رتبة 16\n# استهداف انتباه وMLP، تقييم عربي مستقل قبل وبعد\nprint('QLoRA r=16, evaluate Arabic held-out set')\n\n# هيكل PyTorch وHugging Face PEFT الموثق (torch غير مثبت في بيئة التأليف،\n# فهذه شيفرة مرجعية من التوثيق الرسمي لا مخرجات مشغلة هنا):\n# from transformers import AutoModelForCausalLM, BitsAndBytesConfig\n# from peft import LoraConfig, get_peft_model\n# bnb = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type='nf4')\n# model = AutoModelForCausalLM.from_pretrained(MODEL_ID, quantization_config=bnb)\n# lora = LoraConfig(r=16, lora_alpha=32, target_modules=['q_proj','v_proj'])\n# model = get_peft_model(model, lora)  # يدرّب المحولات فقط والأساس مجمد مكمّم",
          explanation: {
            ar: "بيانات قليلة تعني رتبة متواضعة وتقييمًا صارمًا ضد فرط التخصيص.",
            en: "Little data means modest rank and strict evaluation against overfitting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "LoRA يجمّد الأساس ويدرّب تصحيحًا منخفض الرتبة صغيرًا.",
      "التكميم يخفض بتات الوزن فيصغّر الذاكرة بثمن تقريب يقاس.",
      "QLoRA يجمع أساسًا مكمّمًا ومحولات قابلة للتدريب.",
      "اختر بحسب عتاد وبيانات ومهمة وقارن بالمطالبة أولًا.",
    ],
    takeawaysEn: [
      "LoRA freezes base, trains a small low-rank correction.",
      "Quantization lowers weight bits, shrinking memory at measured rounding cost.",
      "QLoRA combines quantized base with trainable adapters.",
      "Choose by hardware, data, task; compare prompting first.",
    ],
    glossary: [
      {
        term: "LoRA",
        termAr: "تكييف الرتبة المنخفضة",
        definition: {
          ar: "تجميد الأوزان وتدريب تصحيح حاصل ضرب مصفوفتين صغيرتين.",
          en: "Freezing weights, training a correction product of two small matrices.",
        },
      },
      {
        term: "Quantization",
        termAr: "التكميم",
        definition: {
          ar: "تخزين الأوزان ببتات أقل من FP16 لتوفير الذاكرة.",
          en: "Storing weights in fewer bits than FP16 to save memory.",
        },
      },
      {
        term: "QLoRA",
        termAr: "كيو لورا",
        definition: {
          ar: "محولات LoRA فوق أساس مكمّم 4-بت مجمّد.",
          en: "LoRA adapters over a frozen 4-bit quantized base.",
        },
      },
      {
        term: "Rank",
        termAr: "الرتبة",
        definition: {
          ar: "البعد الوسيط الصغير لمحول LoRA؛ يحدد سعته وكلفته.",
          en: "LoRA adapter's small intermediate dimension; sets capacity and cost.",
        },
      },
      {
        term: "Catastrophic Forgetting",
        termAr: "النسيان الكارثي",
        definition: {
          ar: "فقدان مهارات سابقة عند ضبط مكثف على مهمة ضيقة.",
          en: "Losing prior skills when intensively tuning on a narrow task.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# LoRA: جمّد الوزن الأصلي ودرّب تصحيحًا صغيرًا منخفض الرتبة\nimport numpy as np\nnp.random.seed(3)\nd, r = 64, 4                       # البعد 64 والرتبة 4 فقط\nW = np.random.randn(d, d) * 0.1     # الوزن المجمّد: 4096 معاملًا\nA = np.random.randn(d, r) * 0.01    # مصفوفتان صغيرتان قابلتان للتدريب\nB = np.zeros((r, d))\nprint("full params:", W.size, "| LoRA params:", A.size + B.size)\nprint("trainable %:", round(100 * (A.size + B.size) / W.size, 1))\n# التكميم 4-بت: خزّن كل وزن في 4 بتات بدل 16\nprint("7B model FP16 GB:", 7e9 * 2 / 1e9, "| 4-bit GB:", 7e9 * 0.5 / 1e9)',
    quiz: [
      {
        questionAr: "LoRA يدرّب ماذا؟",
        questionEn: "LoRA trains what?",
        optionsAr: [
          "تصحيحًا منخفض الرتبة والأساس مجمّد",
          "المقطّع ومفرداته فقط لا غير",
          "ذاكرة KV أثناء الاستدلال فقط",
          "كل معاملات النموذج الأصلي",
        ],
        optionsEn: [
          "Low-rank correction with frozen base",
          "Tokenizer and vocabulary only",
          "KV memory during inference only",
          "All original model parameters",
        ],
        answer: 0,
        explanationAr: "مصفوفتان صغيرتان فوق وزن مجمّد.",
        explanationEn: "Two small matrices over a frozen weight.",
      },
      {
        questionAr: "نموذج 7B عند 4-بت أوزانه تقارب؟",
        questionEn: "7B model weights at 4-bit about?",
        optionsAr: [
          "14 غيغابايت كاملة",
          "3.5 غيغابايت تقريبًا",
          "28 غيغابايت مضاعفة في كل طبقة من طبقات النموذج على حد سواء",
          "0.7 غيغابايت فقط",
        ],
        optionsEn: [
          "Full 14 gigabytes",
          "About 3.5 gigabytes",
          "Doubled 28 gigabytes in every layer of the model alike",
          "Only 0.7 gigabytes",
        ],
        answer: 1,
        explanationAr: "نصف بايت لكل معامل في 7 مليارات.",
        explanationEn: "Half byte per parameter times 7 billion.",
      },
      {
        questionAr: "QLoRA يجمع؟",
        questionEn: "QLoRA combines?",
        optionsAr: [
          "مطالبة واسترجاعًا بلا أي تدريب",
          "ضبطًا كاملًا وتدريبًا مسبقًا",
          "أساسًا مكمّمًا مجمّدًا ومحولات LoRA",
          "مشفّرًا ومفكّكًا في نموذج واحد حتى عند استخدام أطول سياق متاح للنموذج",
        ],
        optionsEn: [
          "Prompting and retrieval with no training",
          "Full tuning and pretraining",
          "Frozen quantized base and LoRA adapters",
          "Encoder and decoder in one model even when using the model's longest available context",
        ],
        answer: 2,
        explanationAr: "تكميم الأساس زائد محولات قابلة للتدريب.",
        explanationEn: "Quantized base plus trainable adapters.",
      },
      {
        questionAr: "بعد دمج LoRA في الوزن، كلفة الاستدلال الإضافية؟",
        questionEn: "After merging LoRA into weight, extra inference cost?",
        optionsAr: [
          "تزيد بحسب رتبة المحول دائمًا دون أن يتأثر ذلك بجودة البيانات المستخدمة",
          "تحتاج GPU ثانية للمحول وحده",
          "تتضاعف في كل طلب مستخدم",
          "لا كلفة إضافية لأن الوزن واحد",
        ],
        optionsEn: [
          "Always grows with adapter rank without being affected by the quality of data used",
          "Needs a second GPU for adapter alone",
          "Doubles on every user request",
          "No extra cost, weight is one",
        ],
        answer: 3,
        explanationAr: "الدمج يجعل التصحيح جزءًا من الوزن نفسه.",
        explanationEn: "Merging makes correction part of the weight itself.",
      },
    ],
  },
];
