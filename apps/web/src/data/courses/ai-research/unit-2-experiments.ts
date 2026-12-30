import type { CourseLesson } from "@/data/course-types";

/** الوحدة الثانية: تصميم التجارب والإحصاء وقابلية إعادة الإنتاج — Unit 2: experiment design, statistics, reproducibility. */
export const aiResearchUnit2Lessons: CourseLesson[] = [
  {
    slug: "baselines-ablations-experiment-design",
    titleAr:
      "خطوط الأساس ودراسات الاستئصال (Baselines & Ablations): تصميم تجربة عادلة تثبت أن فكرتك هي السبب",
    titleEn:
      "Baselines and Ablations: Designing a Fair Experiment Proving Your Idea Is the Cause",
    summaryAr:
      "نتيجة مبهرة بلا مقارنة عادلة لا تثبت شيئًا. تتعلم من الصفر اختيار خطوط أساس (Baselines) قوية لا دمى قش، ودراسات الاستئصال (Ablation Studies) التي تزيل مكوّنًا واحدًا كل مرة لتعرف ما الذي صنع الفرق فعلًا، وضبط المتغيرات المربكة (Confounders)، وتصميم مصفوفة تجارب (Experiment Matrix) بميزانية حساب واقعية. هذه قلب التجربة العلمية في الذكاء الاصطناعي.",
    summaryEn:
      "An impressive result without fair comparison proves nothing. From zero you learn choosing strong baselines, not strawmen; ablation studies removing one component at a time to learn what truly made the difference; controlling confounders; and designing an experiment matrix within a realistic compute budget. This is the heart of scientific experimentation in AI.",
    duration: "85 دقيقة",
    source: "https://arxiv.org/abs/1904.02496",
    prerequisitesAr: [
      "الوحدة الأولى كاملة، خاصة سؤال البحث والفرضية والبيانات والتسرب.",
      "مشروع الوحدة الأولى: سؤال جاهز أو سؤال تختاره للتدريب.",
      "Python أساسي لحلقات وجداول نتائج بسيطة.",
    ],
    prerequisitesEn: [
      "All of Unit 1, especially research question, hypothesis, data, and leakage.",
      "Your Unit 1 project: a ready question, or one chosen for practice.",
      "Basic Python for loops and simple result tables.",
    ],
    objectivesAr: [
      "اختيار خطوط أساس قوية متدرجة: تافه، كلاسيكي، حديث قوي.",
      "تصميم دراسة استئصال تزيل أو تستبدل مكوّنًا واحدًا كل مرة.",
      "ضبط المتغيرات المربكة: بيانات وكلفة وضبط إعدادات متماثلة.",
      "بناء مصفوفة تجارب مرتبة بالأولوية ضمن ميزانية حساب.",
      "تفسير نتائج الاستئصال: ما الضروري وما الزخرفي في طريقتك.",
    ],
    objectivesEn: [
      "Choose strong graded baselines: trivial, classical, and strong recent.",
      "Design an ablation study removing or replacing one component at a time.",
      "Control confounders: identical data, cost, and tuning effort.",
      "Build a prioritized experiment matrix within a compute budget.",
      "Interpret ablation results: what is essential and what is decoration in your method.",
    ],
    explanationAr: [
      "خط الأساس (Baseline) هو الطريقة المرجعية التي تقارن بها فكرتك، وقوة استنتاجك من قوة خط أساسك. خط أساس ضعيف عمدًا — دمية قش (Strawman) — يجعل أي فكرة تبدو عبقرية ويكشفه المحكمون فورًا. خطوط أساس جيدة متدرجة ثلاث طبقات: تافه (Trivial) كالتخمين العشوائي أو صنف الأغلبية يحدد أرضية المهمة، وكلاسيكي قوي (Classical) كأفضل طريقة تقليدية مضبوطة جيدًا، وحديث قوي (Strong Recent) كأفضل طريقة منشورة حديثًا على بياناتك نفسها. إن لم تتفوق فكرتك على الحديث القوي، فربما قيمتها في الكلفة أو البساطة أو التعميم، وهي مساهمات مشروعة إن قستها بصدق.",
      "دراسة الاستئصال (Ablation Study) تجيب: أي مكوّن في طريقتي صنع الفرق فعلًا؟ تزيل مكوّنًا واحدًا كل مرة أو تستبدله بنسخة أبسط، وتعيد القياس بنفس كل شيء آخر. طريقتك فيها تشكيل وانتباه وبيانات إضافية؟ جرّب بلا تشكيل، بلا انتباه، بلا بيانات إضافية، وكلها معًا. النتائج ترسم خريطة مساهمة: مكوّن إزالته تهدم الأداء جوهري، ومكوّن إزالته لا تغير شيئًا زخرفة تحذفها بفخر لأن البساطة فضيلة علمية. بلا استئصال، تدعي أن كل أجزائك عبقرية دون دليل، وقد يكون الفرق كله من مكوّن واحد بسيط أو حتى من بيانات أكثر لا من فكرتك.",
      "المتغير المربك (Confounder) عامل آخر غير فكرتك قد يفسر الفرق: بيانات تدريب أكثر، ضبط إعدادات أطول لطريقتك وإهمال خط الأساس، كلفة حسابية أضعاف، أو تقسيم بيانات أسهل. التجربة العادلة تضبط المربكات: نفس البيانات والتقسيمات، جهد ضبط متماثل لكل طريقة، إعلان الكلفة الحسابية بجانب الدقة دائمًا، وبذور عشوائية متعددة لكل نتيجة. قاعدة ذهبية: اسأل قبل كل تجربة «لو نجحت، ما التفسيرات البديلة المملة؟» وصمم التجربة لتقتلها واحدًا واحدًا. العلم تقدم بقتل التفسيرات البديلة لا بجمع الانتصارات.",
      "مصفوفة التجارب (Experiment Matrix) جدول كل التجارب المخططة: خطوط الأساس، طريقتك الكاملة، استئصالاتها، ومتغيرات الحساسية، مرتبة بأولوية ما يقتل أكبر تفسير بديل أولًا، وبكلفة كل تجربة زمنًا وحسابًا. الميزانية واقعية: تجربة بساعة على وحدة معالجة واحدة تختلف قراراتها عن تجربة بأسبوع على عنقود. ابدأ بالأرخص الأكثر إفادة: خط أساس قوي مضبوط جيدًا قد ينهي مشروعك مبكرًا إن تفوق على فكرتك، وهذا توفير عظيم لا خسارة. وثّق المصفوفة ونتائجها كلها في دفترك، بما فيها التجارب التي لم تعجبك نتائجها.",
    ],
    explanationEn: [
      "A baseline is the reference method your idea is compared against, and your conclusion's strength equals your baseline's strength. A deliberately weak baseline — a strawman — makes any idea look brilliant and reviewers spot it instantly. Good baselines come in three graded layers: trivial, like random guessing or majority class, setting the task floor; classical strong, the best well-tuned traditional method; and strong recent, the best recently published method on your same data. If your idea does not beat the strong recent baseline, its value may lie in cost, simplicity, or generalization — legitimate contributions if measured honestly.",
      "An ablation study answers: which component of my method truly made the difference? Remove one component at a time, or replace it with a simpler version, and re-measure with everything else identical. Your method has diacritics, attention, and extra data? Try without diacritics, without attention, without extra data, and all together. Results map contributions: a component whose removal collapses performance is essential; one whose removal changes nothing is decoration you proudly delete, because simplicity is a scientific virtue. Without ablation you claim all your parts are genius without evidence, while the whole difference may come from one simple component, or even from more data rather than your idea.",
      "A confounder is another factor besides your idea that could explain the difference: more training data, longer tuning for your method while neglecting the baseline, multiples of compute cost, or an easier data split. A fair experiment controls confounders: same data and splits, equal tuning effort per method, compute cost always declared beside accuracy, and multiple random seeds per result. Golden rule: before each experiment ask 'if it succeeds, what are the boring alternative explanations?' and design the experiment to kill them one by one. Science advances by killing alternative explanations, not collecting victories.",
      "An experiment matrix is a table of all planned experiments: baselines, your full method, its ablations, and sensitivity variables, prioritized by what kills the biggest alternative explanation first, with each experiment's time and compute cost. Budgets are real: an hour on one GPU dictates different decisions than a week on a cluster. Start with the cheapest most informative: a well-tuned strong baseline may end your project early by beating your idea — a great saving, not a loss. Document the matrix and all its results in your notebook, including experiments whose outcomes displeased you.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مصفوفة تجارب واستئصال بأرقام افتراضية محسوبة",
          en: "From zero: an experiment matrix and ablation with computed hypothetical numbers",
        },
        paragraphs: {
          ar: [
            "لنصمم تجربة سؤال التشكيل واللهجات: خطوط أساس ثلاثة (أغلبية، قاموس، نموذج لغوي بلا تشكيل)، طريقتك الكاملة (نموذج مع تشكيل وبيانات لهجات إضافية)، واستئصالات: بلا تشكيل، بلا بيانات إضافية. الكود التالي يمثل النتائج الافتراضية ويحسب مساهمة كل مكوّن بفرق الدقة، ويرتب التجارب بالأولوية والكلفة. لاحظ قراءة الاستئصال: إزالة التشكيل تهبط بالدقة كثيرًا فهو جوهري، وإزالة البيانات الإضافية تهبط قليلًا فمساهمتها محدودة بكلفتها.",
            "الأرقام هنا افتراضية تعليمية لتدريب القراءة والتفسير؛ في بحثك كل رقم من تشغيل موثق ببذور متعددة وفترات ثقة كما في الدرس التالي. تدرب على الجملة التي ستكتبها في ورقتك: «أزال الاستئصال كذا فهبطت الدقة من كذا إلى كذا، ما يدل أن المكوّن مسؤول عن معظم التحسن، بينما لم يضف كذا إلا قليلًا فحذفناه تبسيطًا». جملة كهذه بأرقام صادقة أقنع من عشر صفحات ادعاء.",
          ],
          en: [
            "Design the diacritics-and-dialects experiment: three baselines (majority, dictionary, language model without diacritics), your full method (model with diacritics and extra dialect data), and ablations: without diacritics, without extra data. The code below represents hypothetical results, computes each component's contribution as accuracy difference, and orders experiments by priority and cost. Notice ablation reading: removing diacritics drops accuracy greatly, so it is essential; removing extra data drops little, so its contribution is limited relative to its cost.",
            "Numbers here are hypothetical teaching values for reading and interpretation practice; in your research every number comes from documented runs with multiple seeds and confidence intervals, as in the next lesson. Practice the sentence you will write in your paper: 'ablating X dropped accuracy from A to B, showing the component accounts for most of the gain, while Y added little so we removed it for simplicity'. One such sentence with honest numbers persuades more than ten pages of claims.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مصفوفة تجارب افتراضية: خطوط أساس وطريقة كاملة واستئصالات\nresults = {"majority baseline": 54, "dictionary baseline": 72,\n           "LM no diacritics": 86, "full method": 91,\n           "ablate diacritics": 87, "ablate extra data": 90}\nfull = results["full method"]  # دقة الطريقة الكاملة مرجعًا للفروق\nfor name, acc in results.items():\n    print(f"{name:22s} acc={acc}%  diff_vs_full={acc-full:+d}")\nprint("diacritics contribution:", full - results["ablate diacritics"], "points")\nprint("extra data contribution:", full - results["ablate extra data"], "points")',
          explanation: {
            ar: "شرح سطرًا سطرًا: قاموس نتائج افتراضية، طباعة كل تجربة وفرقها عن الكاملة، ثم حساب مساهمة كل مكوّن بطرح نتيجة استئصاله. التشكيل يساهم بأربع نقاط والبيانات الإضافية بنقطة: قرارك البحثي التالي واضح بالأرقام لا بالانطباع.",
            en: "Line by line: hypothetical results dictionary, print each experiment and its difference from full, then compute each component's contribution by subtracting its ablation result. Diacritics contribute four points, extra data one: your next research decision is clear by numbers, not impression.",
          },
          expectedOutput:
            "majority baseline      acc=54%  diff_vs_full=-37\ndictionary baseline    acc=72%  diff_vs_full=-19\nLM no diacritics       acc=86%  diff_vs_full=-5\nfull method            acc=91%  diff_vs_full=+0\nablate diacritics      acc=87%  diff_vs_full=-4\nablate extra data      acc=90%  diff_vs_full=-1\ndiacritics contribution: 4 points\nextra data contribution: 1 points",
        },
      },
      {
        title: {
          ar: "عدالة المقارنة: ضبط الإعدادات والكلفة والبيانات",
          en: "Fair comparison: tuning, cost, and data parity",
        },
        paragraphs: {
          ar: [
            "أشهر ظلم خفي في التجارب: ضبط إعدادات طريقتك أسابيع وتشغيل خط الأساس بإعداداته الافتراضية مرة واحدة. خط أساس غير مضبوط دمية قش مقنعة. العدالة تقتضي جهد ضبط متماثلًا معلنًا: نفس عدد محاولات ضبط المعاملات الفائقة (Hyperparameter Tuning) لكل طريقة، ونفس البيانات والتقسيمات، وإعلان الكلفة: زمن تدريب واستدلال وذاكرة وعدد معاملات بجانب كل دقة. طريقة أدق بنقطة وبكلفة عشرة أضعاف ليست بالضرورة أفضل؛ هي مقايضة يقررها الاستخدام، ومهمتك عرض المقايضة بصدق لا إخفاؤها.",
            "عند إعادة تنفيذ خط أساس من ورقة سابقة، وثّق كل انحراف عن وصفته الأصلية وأسبابه، وإن عجزت عن بلوغ رقمه المنشور قل ذلك صراحة وحقق في السبب: بيانات مختلفة؟ إعدادات ناقصة في الورقة؟ تسرب عندهم؟ صعوبة إعادة التنفيذ نفسها نتيجة بحثية عن قابلية إعادة الإنتاج، ودرسها القادم يفصلها. لا تخفض خط الأساس عمدًا أو سهوًا لتبدو طريقتك أفضل؛ سمعتك البحثية أغلى من نقطة دقة.",
          ],
          en: [
            "The most famous hidden injustice in experiments: tuning your method for weeks while running the baseline once at defaults. An untuned baseline is a disguised strawman. Fairness requires declared equal tuning effort: the same number of hyperparameter tuning trials per method, same data and splits, and declared cost — training and inference time, memory, parameter count — beside every accuracy. A method one point more accurate at ten times the cost is not necessarily better; it is a trade-off the use case decides, and your job is displaying the trade-off honestly, not hiding it.",
            "When reimplementing a baseline from a prior paper, document every deviation from its original recipe and why, and if you cannot reach its published number say so explicitly and investigate: different data? Missing settings in the paper? Leakage on their side? Reimplementation difficulty is itself a research finding about reproducibility, detailed in its coming lesson. Never lower a baseline deliberately or carelessly to make your method look better; your research reputation is worth more than an accuracy point.",
          ],
        },
      },
      {
        title: {
          ar: "تفسير الاستئصال وبناء قصة علمية صادقة",
          en: "Interpreting ablation and building an honest scientific story",
        },
        paragraphs: {
          ar: [
            "نتائج الاستئصال تبني قصة ورقتك العلمية: ما المشكلة، ما فكرتك، أي مكوّن صنع الفرق وبأي قدر، ومتى لا يعمل. مكوّن بلا مساهمة يحذف وتشكر الاستئصال على تبسيط طريقتك. مكوّن مساهمته مشروطة — ينفع اللهجات ولا ينفع الفصحى — اكتشاف أدق من ادعاء عام، ويقود سؤالًا تاليًا. تفاعل المكونات مهم أيضًا: مكوّنان كل منهما وحده ضعيف ومعًا قويان قصة علمية جميلة يظهرها استئصال مزدوج. لا تخفِ استئصالًا محرجًا؛ المحكم سيطلبه، ووجوده مسبقًا علامة نضج.",
            "رتب عرض النتائج من الأرضية للأعلى: خط أساس تافه، كلاسيكي، حديث قوي، طريقتك، ثم استئصالاتها، كلها بأعمدة دقة وكلفة وعدم يقين. القارئ يرى في جدول واحد أين تقف مساهمتك بالضبط. واحذر انتقاء الاستئصالات التي تعجبك فقط؛ مصفوفة معلنة كاملة بنتائجها كلها هي الفرق بين علم وتسويق.",
          ],
          en: [
            "Ablation results build your paper's scientific story: the problem, your idea, which component made the difference and by how much, and when it does not work. A component with no contribution gets deleted, thanking ablation for simplifying your method. A component whose contribution is conditional — helps dialects, not MSA — is a finer discovery than a blanket claim, leading to the next question. Component interaction matters too: two components weak alone but strong together is a beautiful scientific story shown by double ablation. Never hide an embarrassing ablation; reviewers will request it, and having it ready signals maturity.",
            "Order results from floor upward: trivial baseline, classical, strong recent, your method, then its ablations, all with accuracy, cost, and uncertainty columns. The reader sees in one table exactly where your contribution stands. Beware selecting only ablations you like; a fully declared matrix with all results is the difference between science and marketing.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خط أساس ضعيف يهدم ورقة قوية",
            en: "Warning: a weak baseline demolishes a strong paper",
          },
          body: {
            ar: "أول ما يفحصه المحكم الخبير خطوط أساسك. مقارنة بأقوى طريقة حديثة مضبوطة بعدالة، حتى لو خسرت بنقطة، أصدق وأقوى من فوز ساحق على دمية قش.",
            en: "The first thing an expert reviewer checks is your baselines. Comparison against the strongest recent method tuned fairly, even losing by a point, is truer and stronger than a crushing win over a strawman.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: هل مقارنتك عادلة؟",
          en: "Decision: is your comparison fair?",
        },
        headers: {
          ar: ["فحص", "عادل إذا", "ظالم إذا"],
          en: ["Check", "Fair if", "Unfair if"],
        },
        rows: [
          {
            cellsAr: [
              "قوة خط الأساس",
              "أقوى طريقة حديثة على بياناتك",
              "طريقة قديمة ضعيفة مختارة عمدًا",
            ],
            cellsEn: [
              "Baseline strength",
              "Strongest recent method on your data",
              "Deliberately chosen weak old method",
            ],
          },
          {
            cellsAr: [
              "ضبط الإعدادات",
              "جهد ضبط متماثل معلن للكل",
              "أسابيع لطريقتك ومرة لخط الأساس",
            ],
            cellsEn: [
              "Tuning effort",
              "Declared equal tuning for all",
              "Weeks for yours, once for baseline",
            ],
          },
          {
            cellsAr: [
              "البيانات",
              "نفس البيانات والتقسيمات للكل",
              "بيانات أكثر أو أسهل لطريقتك",
            ],
            cellsEn: [
              "Data",
              "Same data and splits for all",
              "More or easier data for your method",
            ],
          },
          {
            cellsAr: ["الكلفة", "معلنة بجانب كل دقة", "مخفية رغم أضعاف الحساب"],
            cellsEn: [
              "Cost",
              "Declared beside every accuracy",
              "Hidden despite multiples of compute",
            ],
          },
          {
            cellsAr: [
              "الاستئصال",
              "كل مكوّن مختبر إزالة واستبدالًا",
              "ادعاء مساهمة كل جزء بلا اختبار",
            ],
            cellsEn: [
              "Ablation",
              "Every component tested by removal/replacement",
              "Claiming each part contributes untested",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دمية قش بدل خط أساس قوي",
          en: "Mistake: a strawman instead of a strong baseline",
        },
        body: {
          ar: "الفوز على الضعيف لا يثبت شيئًا ويكشفه المحكمون. قارن بأقوى طريقة حديثة مضبوطة بعدالة على بياناتك.",
          en: "Beating the weak proves nothing and reviewers spot it. Compare against the strongest recent method tuned fairly on your data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير مكوّنين معًا ثم نسبة الفرق لفكرتك",
          en: "Mistake: changing two components together then crediting your idea",
        },
        body: {
          ar: "تغيير متعدد يجعل السبب مجهولًا. غيّر واحدًا كل مرة في الاستئصال، وادرس التفاعلات باستئصال مزدوج مقصود.",
          en: "Multiple changes make the cause unknown. Change one at a time in ablation, and study interactions with deliberate double ablation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء كلفة حسابية أضعاف",
          en: "Mistake: hiding multiples of compute cost",
        },
        body: {
          ar: "دقة أعلى بكلفة عشرة أضعاف مقايضة لا انتصار مطلق. أعلن الزمن والذاكرة والمعاملات بجانب كل رقم.",
          en: "Higher accuracy at ten times the cost is a trade-off, not absolute victory. Declare time, memory, and parameters beside every number.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة تجارب لسؤالك",
          en: "Exercise: an experiment matrix for your question",
        },
        prompt: {
          ar: "لسؤال مشروعك، ابنِ مصفوفة تجارب: ثلاثة خطوط أساس متدرجة، طريقتك الكاملة، استئصال لكل مكوّن، ولكل تجربة: الغرض (أي تفسير بديل تقتله)، الكلفة التقديرية، والأولوية. رتبها من الأرخص الأكثر إفادة.",
          en: "For your project question, build an experiment matrix: three graded baselines, your full method, an ablation per component, and for each experiment: purpose (which alternative explanation it kills), estimated cost, and priority. Order cheapest most informative first.",
        },
        requirements: {
          ar: [
            "مصفوفة كاملة بأغراض وكلف وأولويات.",
            "خط أساس حديث قوي مضبوط بعدالة مخطط صراحة.",
          ],
          en: [
            "Complete matrix with purposes, costs, priorities.",
            "A strong recent baseline with fair tuning explicitly planned.",
          ],
        },
        hint: {
          ar: "اسأل لكل تجربة: لو نجحت أو فشلت، ماذا سأتعلم؟",
          en: "Ask of each experiment: if it succeeds or fails, what will I learn?",
        },
        solution: {
          language: "markdown",
          code: "| التجربة | تقتل تفسيرًا بديلًا | كلفة | أولوية |\n|---|---|---|---|\n| خط أساس حديث مضبوط | فكرتي ليست جديدة | ساعة | 1 |\n| استئصال التشكيل | الفرق من البيانات لا التشكيل | نصف ساعة | 2 |\n",
          explanation: {
            ar: "مصفوفة مرتبة بقتل التفسيرات البديلة خطة تجربة علمية حقيقية.",
            en: "A matrix ordered by killing alternative explanations is a real scientific experiment plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كشف مقارنة ظالمة وإصلاحها",
          en: "Exercise: spot and fix an unfair comparison",
        },
        prompt: {
          ar: "ورقة تدعي تفوق طريقتها 5 نقاط: خط أساسها من 2018 بإعدادات افتراضية، وبيانات تدريبها ضعف بيانات خط الأساس، وكلفتها غير معلنة، ولا استئصال. اكتب نقدًا بأربعة عيوب، وخطة مقارنة عادلة تصلحها كلها.",
          en: "A paper claims its method wins by 5 points: baseline from 2018 at default settings, its training data double the baseline's, cost undeclared, no ablation. Write a critique with four flaws and a fair comparison plan fixing all of them.",
        },
        requirements: {
          ar: [
            "أربعة عيوب محددة بأثر كل منها على الاستنتاج.",
            "خطة إصلاح: خط أساس حديث، ضبط متماثل، بيانات موحدة، كلفة واستئصال.",
          ],
          en: [
            "Four specific flaws with each one's effect on the conclusion.",
            "Fix plan: recent baseline, equal tuning, unified data, cost and ablation.",
          ],
        },
        hint: {
          ar: "كل عيب اسأل: هل قد يفسر وحده فرق النقاط الخمس؟",
          en: "For each flaw ask: could it alone explain the five-point gap?",
        },
        solution: {
          language: "markdown",
          code: "عيوب: خط أساس قديم غير مضبوط، بيانات مضاعفة، كلفة مخفية، لا استئصال.\nإصلاح: أقوى طريقة حديثة، ضبط متماثل، نفس البيانات، إعلان كلفة، استئصال كل مكوّن.\n",
          explanation: {
            ar: "نقد المقارنات الظالمة مهارة محكم وباحث معًا.",
            en: "Critiquing unfair comparisons is both reviewer and researcher skill.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قوة استنتاجك من قوة خط أساسك؛ لا دمى قش.",
      "خطوط متدرجة: تافه، كلاسيكي قوي، حديث قوي مضبوط بعدالة.",
      "الاستئصال مكوّنًا واحدًا كل مرة يكشف صانع الفرق الحقيقي.",
      "اضبط المربكات: بيانات وضبط وكلفة وبذور متماثلة ومعلنة.",
      "مصفوفة تجارب مرتبة بقتل التفسيرات البديلة ضمن ميزانية واقعية.",
    ],
    takeawaysEn: [
      "Your conclusion's strength equals your baseline's; no strawmen.",
      "Graded baselines: trivial, classical strong, strong recent tuned fairly.",
      "Ablation one component at a time reveals the true difference-maker.",
      "Control confounders: identical declared data, tuning, cost, and seeds.",
      "An experiment matrix ordered by killing alternative explanations within budget.",
    ],
    glossary: [
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "طريقة مرجعية قوية تُقارن بها فكرتك بعدالة.",
          en: "A strong reference method your idea is fairly compared against.",
        },
      },
      {
        term: "دمية القش (Strawman)",
        definition: {
          ar: "خط أساس ضعيف عمدًا يجعل أي فكرة تبدو متفوقة.",
          en: "A deliberately weak baseline making any idea look superior.",
        },
      },
      {
        term: "دراسة الاستئصال (Ablation Study)",
        definition: {
          ar: "إزالة مكوّن واحد كل مرة لقياس مساهمته الحقيقية.",
          en: "Removing one component at a time to measure its true contribution.",
        },
      },
      {
        term: "المتغير المربك (Confounder)",
        definition: {
          ar: "عامل آخر قد يفسر الفرق غير فكرتك نفسها.",
          en: "Another factor that could explain the difference besides your idea.",
        },
      },
      {
        term: "ضبط المعاملات الفائقة (Hyperparameter Tuning)",
        definition: {
          ar: "بحث إعدادات الطريقة المثلى قبل التدريب النهائي.",
          en: "Searching a method's optimal settings before final training.",
        },
      },
      {
        term: "مصفوفة التجارب (Experiment Matrix)",
        definition: {
          ar: "جدول التجارب المخططة بأغراضها وكلفها وأولوياتها.",
          en: "A table of planned experiments with purposes, costs, and priorities.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# طبقات خطوط الأساس الثلاث\nbaselines = ["تافه: أغلبية/عشوائي", "كلاسيكي قوي مضبوط", "حديث قوي على بياناتك"]\nfor i, b in enumerate(baselines, 1):\n    print(i, b)\nprint("rule: قارن بالأقوى، لا بالأضعف")',
    quiz: [
      {
        questionAr:
          "طريقتك تتفوق 8 نقاط على طريقة من 2015 بإعدادات افتراضية. الاستنتاج؟",
        questionEn:
          "Your method beats a 2015 method at default settings by 8 points. Conclusion?",
        optionsAr: [
          "لا شيء تقريبًا؛ خط أساس دمية قش غير مضبوط",
          "تفوق مؤكد على المجال، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "المجال انتهى، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "انشر فورًا بلا مقارنة أخرى، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Almost nothing; an untuned strawman baseline",
          "Confirmed field superiority, without any further checking or fair comparison",
          "The field is finished, because the number alone always suffices for judgment",
          "Publish immediately with no more comparison, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr:
          "المقارنة العادلة بأقوى طريقة حديثة مضبوطة بنفس الجهد والبيانات.",
        explanationEn:
          "Fair comparison means the strongest recent method tuned with equal effort and data.",
      },
      {
        questionAr: "إزالة مكوّن من طريقتك لم تغير الدقة إطلاقًا. التصرف العلمي؟",
        questionEn:
          "Removing a component changed accuracy not at all. Scientific action?",
        optionsAr: [
          "إخفاء الاستئصال، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "حذف المكوّن تبسيطًا وإعلان النتيجة",
          "إعادة التجربة حتى يتغير الرقم، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "ادعاء أنه مهم سرًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Hide the ablation, without any further checking or fair comparison",
          "Delete the component for simplicity and declare the result",
          "Rerun until the number changes, because the number alone always suffices for judgment",
          "Claim it is secretly important, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "مكوّن بلا مساهمة زخرفة؛ حذفه بفخر فضيلة علمية.",
        explanationEn:
          "A component without contribution is decoration; proudly deleting it is a scientific virtue.",
      },
      {
        questionAr:
          "طريقتك أدق بنقطة وبكلفة حسابية عشرة أضعاف خط الأساس. عرضك الصادق؟",
        questionEn:
          "Your method is one point more accurate at ten times the baseline's compute. Honest presentation?",
        optionsAr: [
          "انتصار مطلق، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "إخفاء الكلفة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "مقايضة دقة مقابل كلفة يقررها الاستخدام، معلنة بالأرقام",
          "حذف خط الأساس من الجدول، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Absolute victory, without any further checking or fair comparison",
          "Hide the cost, because the number alone always suffices for judgment",
          "An accuracy-versus-cost trade-off the use case decides, declared in numbers",
          "Delete the baseline from the table, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "إعلان الكلفة بجانب الدقة دائمًا شرط المقارنة العادلة.",
        explanationEn:
          "Declaring cost beside accuracy is always a condition of fair comparison.",
      },
      {
        questionAr: "غيّرت البيانات والطريقة معًا فتحسنت النتيجة. ماذا تعلمت؟",
        questionEn:
          "You changed data and method together and results improved. What did you learn?",
        optionsAr: [
          "الطريقة هي السبب قطعًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "كلاهما عبقري، دون توثيق أو تحقق مستقل من النتيجة",
          "البيانات هي السبب قطعًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "لا تعرف أيهما صنع الفرق؛ يلزم تغيير واحد كل مرة",
        ],
        optionsEn: [
          "The method is certainly the cause, without any further checking or fair comparison",
          "Both are genius, without documentation or independent verification",
          "The data is certainly the cause, because the number alone always suffices for judgment",
          "You do not know which made the difference; change one at a time",
        ],
        answer: 3,
        explanationAr: "الاستئصال المنضبط يغير مكوّنًا واحدًا كل مرة لعزل السبب.",
        explanationEn:
          "Disciplined ablation changes one component at a time to isolate the cause.",
      },
    ],
  },
  {
    slug: "metrics-evaluation-design",
    titleAr:
      "المقاييس وتصميم التقييم (Metrics & Evaluation Design): الرقم الصحيح للسؤال الصحيح",
    titleEn:
      "Metrics and Evaluation Design: The Right Number for the Right Question",
    summaryAr:
      "الدقة (Accuracy) وحدها قد تكذب: نموذج يتنبأ دائمًا بالأغلبية يحقق 95% ولا يفيد أحدًا. تتعلم من الصفر مصفوفة الارتباك (Confusion Matrix)، والدقة والاستدعاء وF1، ومنحنيات ROC وPR، ومقاييس التوليد والترجمة وحدودها، وتقييم الإنسان (Human Evaluation) واتفاق المقيّمين، وتصميم تقييم يقيس ما يهم المستخدم فعلًا لا ما يسهل حسابه.",
    summaryEn:
      "Accuracy alone can lie: a model always predicting the majority scores 95% and helps nobody. From zero you learn the confusion matrix, precision, recall, and F1, ROC and PR curves, generation and translation metrics and their limits, human evaluation and rater agreement, and designing evaluation that measures what users truly care about, not what is easy to compute.",
    duration: "85 دقيقة",
    source: "https://scikit-learn.org/stable/modules/model_evaluation.html",
    prerequisitesAr: [
      "درس خطوط الأساس والاستئصال وتصميم التجربة العادلة.",
      "بيانات وتقسيمات وتسرب من الوحدة الأولى.",
      "نسب وكسور أساسية؛ كل صيغة ستُبنى بمثال عددي.",
    ],
    prerequisitesEn: [
      "The baselines, ablation, and fair experiment lesson.",
      "Data, splits, and leakage from Unit 1.",
      "Basic ratios and fractions; every formula is built with a numeric example.",
    ],
    objectivesAr: [
      "بناء مصفوفة ارتباك وحساب الدقة والاستدعاء وF1 من أعدادها.",
      "اختيار مقياس يناسب كلفة الخطأين: إيجابي كاذب وسلبي كاذب.",
      "قراءة منحنيي ROC وPR ومساحتيهما بحدس صحيح.",
      "نقد مقاييس التوليد والترجمة الآلية وحدود ما تقيسه.",
      "تصميم تقييم إنساني باتفاق مقيّمين وإرشادات واضحة.",
    ],
    objectivesEn: [
      "Build a confusion matrix and compute precision, recall, and F1 from its counts.",
      "Choose a metric fitting the costs of false positives and false negatives.",
      "Read ROC and PR curves and their areas with correct intuition.",
      "Critique generation and machine-translation metrics and their limits.",
      "Design human evaluation with rater agreement and clear guidelines.",
    ],
    explanationAr: [
      "مصفوفة الارتباك (Confusion Matrix) جدول يقارن تنبؤات النموذج بالحقيقة: إيجابي صحيح (True Positive) تنبأ إيجابيًا وكان كذلك، وإيجابي كاذب (False Positive) تنبأ إيجابيًا وخاب، وسلبي كاذب (False Negative) فاته إيجابي حقيقي، وسلبي صحيح (True Negative) أصاب النفي. من هذه الأعداد الأربعة تولد كل المقاييس. الدقة العامة (Accuracy) نسبة الصواب الكلي، وتكذب عند اختلال الأصناف: إن كان 95% من الرسائل ليست مزعجة، فنموذج يقول دائمًا «ليست مزعجة» دقته 95% وقيمته صفر. الرقم الواحد المريح أخطر أرقام البحث.",
      "الدقة النوعية أو الإحكام (Precision) تجيب: من كل ما قال النموذج إنه إيجابي، كم كان صحيحًا؟ والاستدعاء (Recall) يجيب: من كل الإيجابيات الحقيقية، كم أمسك النموذج؟ بينهما مقايضة: تشدد في الإيجابي يرفع الإحكام ويخفض الاستدعاء. مقياس F1 متوسط توافقي يوازنهما في رقم واحد عند الحاجة. اختيار المقياس قرار كلفة أخطاء: كشف مرض خطير يفضل الاستدعاء العالي ولو كثرت الإنذارات الكاذبة، وفلتر رسائل مزعجة يفضل الإحكام حتى لا يضيع بريد مهم. اسأل دائمًا: ما كلفة كل خطأ على إنسان حقيقي؟",
      "عندما يخرج النموذج درجة ثقة لا قرارًا نهائيًا، يرسم منحنى ROC العلاقة بين الاستدعاء ومعدل الإيجابي الكاذب عبر كل العتبات، ومساحته AUC تلخص قدرة التمييز: 1.0 كمال و0.5 عشوائية. منحنى PR يرسم الإحكام مقابل الاستدعاء، وهو أصدق عند ندرة الصنف الإيجابي لأن ROC قد يبدو جميلًا رغم إحكام ضعيف. اختيار العتبة (Threshold) قرار تشغيلي بكلفة الأخطاء لا رقم سحري 0.5. وفي مهام التوليد والترجمة، مقاييس آلية مثل BLEU وROUGE تقيس تشابهًا سطحيًا بالنص المرجعي، لا صحة ولا طلاقة ولا أمانة كاملة؛ أرقامها إشارات تقريبية تحتاج تقييم إنسان بجانبها خاصة للعربية الغنية صرفيًا.",
      "تقييم الإنسان (Human Evaluation) حكم بشري منظم على مخرجات النموذج: طلاقة، صحة، فائدة، سلامة. جودته من إرشادات واضحة بأمثلة، ومقيّمين مؤهلين لغويًا وثقافيًا، وقياس اتفاق المقيّمين (Inter-Rater Agreement) مثل كابا كوهين: اتفاق منخفض يعني المهمة غامضة أو الإرشادات ضعيفة، لا أن المقيّمين كسالى. صمم التقييم من سؤال المستخدم: ماذا يعني نجاح هذا النظام لإنسان يستخدمه؟ ثم اختر مقاييس تقرب ذلك المعنى، واعرض عدة مقاييس معًا بدل رقم وحيد، مع تقسيم النتائج على شرائح: لهجات، أطوال، مجالات، فئات مستخدمين، لأن متوسطًا جميلًا قد يخفي فشلًا كاملًا لشريحة كاملة.",
    ],
    explanationEn: [
      "A confusion matrix compares model predictions with truth: true positive predicted positive and was, false positive predicted positive and was not, false negative missed a real positive, true negative correctly negative. From these four counts all metrics are born. Overall accuracy is the total correct ratio, and it lies under class imbalance: if 95% of messages are not spam, a model always saying 'not spam' has 95% accuracy and zero value. The single comfortable number is research's most dangerous number.",
      "Precision answers: of everything the model called positive, how much was correct? Recall answers: of all real positives, how much did the model catch? Between them a trade-off: stricter positive calls raise precision and lower recall. F1 is a harmonic mean balancing both in one number when needed. Metric choice is an error-cost decision: detecting a dangerous disease prefers high recall even with many false alarms; a spam filter prefers precision so important mail is not lost. Always ask: what does each error cost a real human?",
      "When a model outputs a confidence score rather than a final decision, the ROC curve plots recall against false-positive rate across all thresholds, and its area AUC summarizes discrimination: 1.0 perfection, 0.5 randomness. The PR curve plots precision against recall and is more honest when positives are rare, because ROC can look beautiful despite weak precision. Threshold choice is an operational error-cost decision, not a magic 0.5. In generation and translation, automatic metrics like BLEU and ROUGE measure surface similarity to a reference text, not correctness, fluency, or full faithfulness; their numbers are approximate signals needing human evaluation beside them, especially for morphologically rich Arabic.",
      "Human evaluation is organized human judgment of model outputs: fluency, correctness, usefulness, safety. Its quality comes from clear guidelines with examples, linguistically and culturally qualified raters, and measuring inter-rater agreement such as Cohen's kappa: low agreement means the task is ambiguous or guidelines weak, not that raters are lazy. Design evaluation from the user's question: what does this system's success mean for a human using it? Then choose metrics approximating that meaning, display several metrics together instead of one number, and slice results by dialect, length, domain, and user group, because a beautiful average can hide complete failure for an entire slice.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مصفوفة ارتباك ومقاييس محسوبة بيدك",
          en: "From zero: a confusion matrix and metrics computed by hand",
        },
        paragraphs: {
          ar: [
            "مثال كشف رسائل مزعجة: من 100 رسالة، 20 مزعجة حقيقية و80 سليمة. النموذج أمسك 18 مزعجة وفاتته 2، واتهم 4 سليمة ظلمًا وأصاب 76. مصفوفة الارتباك: إيجابي صحيح 18، سلبي كاذب 2، إيجابي كاذب 4، سلبي صحيح 76. الإحكام 18/(18+4) أي 82%، والاستدعاء 18/20 أي 90%، والدقة العامة 94%. قارن نموذجًا كسولًا يقول دائمًا سليمة: دقة 80% واستدعاء صفر. الأرقام الأربعة الأولى تحكي قصة لا يحكيها رقم الدقة وحده.",
            "الكود التالي يحسب المقاييس من الأعداد ويقارن بالنموذج الكسول. غيّر الأعداد بنفسك: اجعل الإيجابي الكاذب صفرًا ولاحظ الإحكام، واجعل السلبي الكاذب كبيرًا ولاحظ الاستدعاء. حدس المقاييس يبنى بتحريك الأعداد لا بحفظ الصيغ.",
          ],
          en: [
            "Spam detection example: of 100 messages, 20 truly spam and 80 legitimate. The model catches 18 spam, misses 2, falsely accuses 4 legitimate, and correctly passes 76. Confusion matrix: true positive 18, false negative 2, false positive 4, true negative 76. Precision 18/(18+4) = 82%, recall 18/20 = 90%, overall accuracy 94%. Compare a lazy model always saying legitimate: 80% accuracy, zero recall. The first four numbers tell a story accuracy alone never tells.",
            "The code below computes metrics from counts and compares with the lazy model. Change counts yourself: make false positives zero and watch precision; make false negatives large and watch recall. Metric intuition is built by moving counts, not memorizing formulas.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مصفوفة ارتباك ومقاييس من أعدادها الأربعة\ntp, fp, fn, tn = 18, 4, 2, 76  # صحيح إيجابي، كاذب إيجابي، كاذب سلبي، صحيح سلبي\nprecision = tp / (tp + fp)  # الإحكام: صواب ادعاءات الإيجابي\nrecall = tp / (tp + fn)  # الاستدعاء: إمساك الإيجابيات الحقيقية\nf1 = 2 * precision * recall / (precision + recall)  # متوسط توافقي\naccuracy = (tp + tn) / (tp + fp + fn + tn)  # الدقة العامة\nprint(f"precision={precision:.0%} recall={recall:.0%} F1={f1:.0%} accuracy={accuracy:.0%}")\nprint("lazy always-legitimate: accuracy=80% recall=0%")  # نموذج كسول للمقارنة',
          explanation: {
            ar: "شرح سطرًا سطرًا: الأعداد الأربعة، ثم صيغ الإحكام والاستدعاء وF1 والدقة العامة، ومقارنة بالنموذج الكسول. لاحظ أن الدقة العامة أعلى الأرقام وأقلها إفادة هنا؛ اختيار المقياس قرار علمي لا عادة.",
            en: "Line by line: the four counts, then precision, recall, F1, and accuracy formulas, compared with the lazy model. Notice overall accuracy is the highest and least informative number here; metric choice is a scientific decision, not a habit.",
          },
          expectedOutput:
            "precision=82% recall=90% F1=86% accuracy=94%\nlazy always-legitimate: accuracy=80% recall=0%",
        },
      },
      {
        title: {
          ar: "عتبات ومنحنيات وشرائح: التقييم الذي لا يخفي الفشل",
          en: "Thresholds, curves, and slices: evaluation that hides no failure",
        },
        paragraphs: {
          ar: [
            "درجة ثقة النموذج تتحول قرارًا بعتبة: فوقها إيجابي وتحتها سلبي. خفض العتبة يمسك إيجابيات أكثر ويرفع الإنذارات الكاذبة؛ رفعها يعكس. منحنى ROC وPR يعرضان كل العتبات دفعة واحدة، واختيار نقطة التشغيل قرار كلفة: مستشفى وفلتر بريد يختاران نقطتين مختلفتين على نفس المنحنى. أبلغ عن المنحنى أو المساحة مع نقطة تشغيلك المختارة ومبررها، لا رقمًا عند عتبة افتراضية صامتة.",
            "تقسيم النتائج على شرائح (Slice Analysis) واجب خاصة للعربية: دقة كل لهجة، النصوص القصيرة والطويلة، المشكّلة وغير المشكّلة، مجالات الأخبار والتواصل. متوسط 90% قد يعني فصحى 96% ولهجة 70%، وهي معلومة تغير الاستنتاج والمنتج معًا. الكود التالي يحسب دقة شرائح افتراضية ويبرز أضعفها، نموذجًا لجدول يجب أن يرافق كل نتيجة رئيسة في بحثك.",
          ],
          en: [
            "A model's confidence score becomes a decision via a threshold: above it positive, below negative. Lowering the threshold catches more positives and raises false alarms; raising it reverses. ROC and PR curves display all thresholds at once, and choosing the operating point is a cost decision: a hospital and a mail filter choose different points on the same curve. Report the curve or area with your chosen operating point and its justification, not a number at a silent default threshold.",
            "Slice analysis is a duty especially for Arabic: accuracy per dialect, short and long texts, diacritized and not, news and social domains. A 90% average may mean MSA 96% and a dialect 70% — information changing both conclusion and product. The code below computes hypothetical slice accuracies and highlights the weakest, a model for the table that should accompany every headline result in your research.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحليل شرائح: متوسط جميل قد يخفي فشل شريحة كاملة\nslices = {"فصحى": (480, 500), "لهجة أ": (410, 500), "لهجة ب": (350, 500),\n          "نصوص قصيرة": (300, 400), "نصوص مشكّلة": (460, 500)}\nfor name, (correct, total) in slices.items():  # دقة كل شريحة\n    print(f"{name}: {correct/total:.0%} ({correct}/{total})")\nworst = min(slices, key=lambda k: slices[k][0] / slices[k][1])  # أضعف شريحة\nprint("weakest slice:", worst)',
          explanation: {
            ar: "شرح سطرًا سطرًا: قاموس شرائح بصوابها ومجموعها، طباعة دقة كل شريحة، وإبراز الأضعف. لهجة ب عند 70% تحت متوسط يبدو ممتازًا: هذا هو الفشل المخفي الذي يكشفه تحليل الشرائح.",
            en: "Line by line: slices dictionary with correct and total, print each slice's accuracy, highlight the weakest. Dialect B at 70% under an excellent-looking average: the hidden failure slice analysis exposes.",
          },
          expectedOutput:
            "فصحى: 96% (480/500)\nلهجة أ: 82% (410/500)\nلهجة ب: 70% (350/500)\nنصوص قصيرة: 75% (300/400)\nنصوص مشكّلة: 92% (460/500)\nweakest slice: لهجة ب",
        },
      },
      {
        title: {
          ar: "تقييم الإنسان ومقاييس التوليد: حدود الأرقام الآلية",
          en: "Human evaluation and generation metrics: limits of automatic numbers",
        },
        paragraphs: {
          ar: [
            "في التلخيص والترجمة والحوار، لا توجد إجابة صحيحة وحيدة؛ نصوص كثيرة جيدة بصياغات مختلفة. مقاييس BLEU وROUGE تقيس تطابق كلمات أو عبارات مع مرجع بشري، فتعاقب صياغة صحيحة مختلفة وتعطي أرقامًا لا تعني جودة كاملة، وتزداد هشاشتها مع صرف العربية ومرادفاتها. استخدمها إشارة سريعة أثناء التطوير، واحكم نهائيًا بتقييم إنسان منظم: مقيّمون مؤهلون، إرشادات بأمثلة، عينة ممثلة، اتفاق مقيّمين معلن، وأبعاد منفصلة للطلاقة والصحة والفائدة لا درجة واحدة غامضة.",
            "صمم تقييمك الإنساني كما تصمم تجربة: سؤال واضح، عينة عشوائية ممثلة للشرائح، تعمية المقيّمين عن مصدر كل مخرج حتى لا ينحازوا لطريقتك، وترتيب عشوائي للمقارنات الثنائية. اتفاق منخفض إشارة لإصلاح الإرشادات أو تقسيم البعد الغامض، لا لحذف المقيّمين المخالفين. ووثّق كلفة التقييم وزمنه؛ تقييم إنساني صغير منضبط خير من مقياس آلي ضخم يقيس الشيء الخطأ بدقة عالية.",
          ],
          en: [
            "In summarization, translation, and dialogue there is no single correct answer; many good texts differ in phrasing. BLEU and ROUGE measure word or phrase overlap with a human reference, punishing correct different phrasing and giving numbers that do not mean full quality, growing more fragile with Arabic morphology and synonyms. Use them as a quick development signal and judge finally with organized human evaluation: qualified raters, guidelines with examples, a representative sample, declared rater agreement, and separate dimensions for fluency, correctness, and usefulness rather than one vague score.",
            "Design human evaluation like an experiment: a clear question, a representative random sample across slices, raters blinded to each output's source so they do not favor your method, and randomized order for pairwise comparisons. Low agreement signals fixing guidelines or splitting the ambiguous dimension, not deleting disagreeing raters. Document evaluation cost and time; a small disciplined human evaluation beats a huge automatic metric measuring the wrong thing with high precision.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعرض عدة مقاييس وشرائح لا رقمًا وحيدًا",
            en: "Tip: show several metrics and slices, not one number",
          },
          body: {
            ar: "جدول نتائجك الأمين: إحكام واستدعاء وF1 وكلفة وشرائح رئيسة وعدم يقين. رقم وحيد مبهر علامة تسويق؛ لوحة مقاييس متوازنة علامة علم.",
            en: "Your honest results table: precision, recall, F1, cost, main slices, and uncertainty. One flashy number signals marketing; a balanced metric panel signals science.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي مقياس لسؤالك؟",
          en: "Decision: which metric for your question?",
        },
        headers: {
          ar: ["وضعك", "المقياس الأول", "لماذا"],
          en: ["Situation", "First metric", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "أصناف متوازنة وأخطاء متساوية الكلفة",
              "الدقة العامة مع مصفوفة ارتباك",
              "رقم مفهوم وجدول يكشف التفاصيل",
            ],
            cellsEn: [
              "Balanced classes, equal error costs",
              "Accuracy with confusion matrix",
              "Understandable number, table reveals detail",
            ],
          },
          {
            cellsAr: [
              "إيجابي نادر وفاته خطير",
              "الاستدعاء ومنحنى PR",
              "إمساك الحالات أهم من الإنذارات",
            ],
            cellsEn: [
              "Rare positive, missing it is dangerous",
              "Recall and PR curve",
              "Catching cases outweighs false alarms",
            ],
          },
          {
            cellsAr: [
              "إيجابي كاذب مكلف كحذف بريد مهم",
              "الإحكام عند استدعاء مقبول",
              "حماية المستخدم من اتهام ظالم",
            ],
            cellsEn: [
              "Costly false positive, like deleting important mail",
              "Precision at acceptable recall",
              "Protect users from false accusation",
            ],
          },
          {
            cellsAr: [
              "درجات ثقة وعتبة قابلة للضبط",
              "ROC/PR ومساحتاهما ونقطة تشغيل مبررة",
              "كل العتبات مع قرار كلفة صريح",
            ],
            cellsEn: [
              "Confidence scores, tunable threshold",
              "ROC/PR areas and justified operating point",
              "All thresholds with explicit cost decision",
            ],
          },
          {
            cellsAr: [
              "توليد وترجمة وتلخيص عربي",
              "تقييم إنسان منظم بجانب مقاييس آلية",
              "لا إجابة وحيدة والمقاييس سطحية",
            ],
            cellsEn: [
              "Arabic generation, translation, summarization",
              "Organized human evaluation beside automatic metrics",
              "No single answer; metrics are surface-level",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دقة عامة وحيدة على أصناف مختلة",
          en: "Mistake: lone overall accuracy on imbalanced classes",
        },
        body: {
          ar: "نموذج الأغلبية الكسول يتفوق رقميًا ويفشل عمليًا. اعرض مصفوفة ارتباك وإحكامًا واستدعاء وF1.",
          en: "The lazy majority model wins numerically and fails practically. Show confusion matrix, precision, recall, and F1.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عتبة افتراضية صامتة",
          en: "Mistake: a silent default threshold",
        },
        body: {
          ar: "0.5 ليست قانون طبيعة. اختر نقطة تشغيل بكلفة الأخطاء وأعلنها مع المنحنيات.",
          en: "0.5 is not a law of nature. Choose an operating point by error costs and declare it with the curves.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط يخفي فشل شريحة كاملة",
          en: "Mistake: an average hiding a whole slice's failure",
        },
        body: {
          ar: "لهجة أو فئة عند 70% تحت متوسط 90% فشل مخفي. حلل الشرائح واعرض أضعفها صراحة.",
          en: "A dialect or group at 70% under a 90% average is hidden failure. Analyze slices and show the weakest explicitly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة ارتباك ومقاييس من سيناريو",
          en: "Exercise: confusion matrix and metrics from a scenario",
        },
        prompt: {
          ar: "نظام كشف محتوى مسيء: من 200 منشور، 40 مسيئة حقيقية. أمسك 34 وفاتته 6، واتهم 16 سليمًا وأصاب 144. احسب المصفوفة والإحكام والاستدعاء وF1 والدقة، وقارن بنموذج يقول دائمًا سليم، واكتب حكمك: أي خطأ أخطر هنا ولماذا؟",
          en: "Offensive-content detection: of 200 posts, 40 truly offensive. It catches 34, misses 6, falsely accuses 16 clean, correctly passes 144. Compute the matrix, precision, recall, F1, and accuracy, compare with an always-clean model, and judge: which error is more dangerous here and why?",
        },
        requirements: {
          ar: [
            "حسابات صحيحة ومقارنة بالنموذج الكسول.",
            "حكم كلفة أخطاء مبرر بسياق الاستخدام.",
          ],
          en: [
            "Correct calculations and lazy-model comparison.",
            "Error-cost judgment justified by use context.",
          ],
        },
        hint: {
          ar: "الإحكام من ادعاءات النموذج، والاستدعاء من الحقيقة الكاملة.",
          en: "Precision from the model's claims, recall from the full truth.",
        },
        solution: {
          language: "python",
          code: "# حساب مقاييس سيناريو المحتوى المسيء\ntp, fp, fn, tn = 34, 16, 6, 144\np = tp/(tp+fp); r = tp/(tp+fn)\nprint(f'precision={p:.0%} recall={r:.0%} F1={2*p*r/(p+r):.0%} acc={(tp+tn)/200:.0%}')\nprint('always-clean acc=80% recall=0%')",
          explanation: {
            ar: "أرقام متعددة تحكي قصة كلفة الأخطاء التي يخفيها رقم الدقة وحده.",
            en: "Multiple numbers tell the error-cost story lone accuracy hides.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تصميم تقييم إنساني لتلخيص عربي",
          en: "Exercise: design human evaluation for Arabic summarization",
        },
        prompt: {
          ar: "صمم تقييمًا إنسانيًا لمقارنة طريقتي تلخيص عربي: أبعاد الحكم، عينة ممثلة بشرائحها، إرشادات مقيّمين ومؤهلاتهم، تعمية وترتيب عشوائي، قياس اتفاق، وكيف تعرض النتائج بجانب مقياس آلي دون أن يطغى عليها.",
          en: "Design human evaluation comparing two Arabic summarization methods: judgment dimensions, representative sample with slices, rater guidelines and qualifications, blinding and randomized order, agreement measurement, and how to present results beside an automatic metric without it dominating.",
        },
        requirements: {
          ar: [
            "تصميم كامل بأبعاد وعينة وتعمية واتفاق.",
            "عرض نتائج متوازن بين إنسان وآلة.",
          ],
          en: [
            "Complete design with dimensions, sample, blinding, agreement.",
            "Balanced presentation of human and automatic results.",
          ],
        },
        hint: {
          ar: "اسأل: ما الذي يعني ملخصًا جيدًا لقارئ عربي حقيقي؟",
          en: "Ask: what does a good summary mean to a real Arabic reader?",
        },
        solution: {
          language: "markdown",
          code: "# تقييم إنساني لتلخيص عربي\nأبعاد: تغطية، صحة، طلاقة، إيجاز | عينة: 100 نص بشرائح لهجة وطول\nمقيّمون: ناطقون مؤهلون، تعمية مصدر، ترتيب عشوائي، كابا اتفاق معلنة\n",
          explanation: {
            ar: "تقييم إنساني منضبط هو الحكم النهائي حيث تعجز المقاييس السطحية.",
            en: "Disciplined human evaluation is the final judge where surface metrics fail.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصفوفة الارتباك أصل كل المقاييس؛ الدقة العامة وحدها قد تكذب.",
      "الإحكام والاستدعاء مقايضة تحكمها كلفة الخطأين على الإنسان.",
      "ROC وPR يعرضان كل العتبات؛ نقطة التشغيل قرار كلفة معلن.",
      "مقاييس التوليد الآلية إشارات سطحية تحتاج تقييم إنسان منظمًا.",
      "حلل الشرائح دائمًا؛ متوسط جميل قد يخفي فشل لهجة كاملة.",
    ],
    takeawaysEn: [
      "The confusion matrix is every metric's origin; lone accuracy can lie.",
      "Precision and recall trade off, governed by both errors' human costs.",
      "ROC and PR show all thresholds; the operating point is a declared cost decision.",
      "Automatic generation metrics are surface signals needing organized human evaluation.",
      "Always analyze slices; a beautiful average can hide a whole dialect's failure.",
    ],
    glossary: [
      {
        term: "مصفوفة الارتباك (Confusion Matrix)",
        definition: {
          ar: "جدول التنبؤات مقابل الحقيقة بأعدادها الأربعة.",
          en: "A table of predictions versus truth in four counts.",
        },
      },
      {
        term: "الإحكام (Precision)",
        definition: {
          ar: "نسبة صواب ما ادعى النموذج أنه إيجابي.",
          en: "The correct share of what the model claimed positive.",
        },
      },
      {
        term: "الاستدعاء (Recall)",
        definition: {
          ar: "نسبة ما أمسكه النموذج من الإيجابيات الحقيقية.",
          en: "The share of real positives the model caught.",
        },
      },
      {
        term: "مقياس F1 (F1 Score)",
        definition: {
          ar: "متوسط توافقي يوازن الإحكام والاستدعاء.",
          en: "A harmonic mean balancing precision and recall.",
        },
      },
      {
        term: "العتبة (Threshold)",
        definition: {
          ar: "درجة الثقة التي يتحول فوقها التنبؤ قرارًا إيجابيًا.",
          en: "The confidence score above which prediction becomes positive.",
        },
      },
      {
        term: "اتفاق المقيّمين (Inter-Rater Agreement)",
        definition: {
          ar: "تطابق أحكام البشر كمؤشر وضوح مهمة التقييم.",
          en: "Human judges' agreement as an indicator of evaluation clarity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# كلفة الخطأين تحدد المقياس\nscenarios = {"كشف مرض خطير": "استدعاء أولًا", "فلتر بريد مهم": "إحكام أولًا",\n             "أصناف متوازنة": "دقة + مصفوفة ارتباك"}\nfor s, m in scenarios.items():\n    print(s, "->", m)',
    quiz: [
      {
        questionAr:
          "95% من البيانات صنف واحد ونموذجك دقته 95% بتنبؤه دائمًا. حكمك؟",
        questionEn:
          "95% of data is one class and your model scores 95% always predicting it. Verdict?",
        optionsAr: [
          "نموذج كسول عديم القيمة؛ افحص الاستدعاء والمصفوفة",
          "نموذج ممتاز، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "انشر النتيجة فورًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "الدقة تكفي دائمًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "A lazy worthless model; check recall and the matrix",
          "Excellent model, without any further checking or fair comparison",
          "Publish immediately, because the number alone always suffices for judgment",
          "Accuracy always suffices, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr:
          "اختلال الأصناف يجعل الدقة العامة كاذبة؛ الإحكام والاستدعاء يكشفان الحقيقة.",
        explanationEn:
          "Class imbalance makes overall accuracy lie; precision and recall reveal truth.",
      },
      {
        questionAr: "كشف مرض خطير نادر: أي مقايضة تفضل؟",
        questionEn:
          "Detecting a rare dangerous disease: which trade-off do you prefer?",
        optionsAr: [
          "إحكام كامل ولو فاتت حالات، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "استدعاء عالٍ ولو كثرت الإنذارات الكاذبة القابلة للفحص",
          "دقة عامة فقط، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "عتبة 0.5 دائمًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Perfect precision even if cases are missed, without any further checking or fair comparison",
          "High recall even with many checkable false alarms",
          "Overall accuracy only, because the number alone always suffices for judgment",
          "Threshold 0.5 always, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr:
          "كلفة السلبي الكاذب هنا حياة إنسان؛ الإنذار الكاذب يفحص ويستبعد.",
        explanationEn:
          "A false negative here costs a human life; a false alarm gets checked and ruled out.",
      },
      {
        questionAr: "متوسط دقتك 90% ولهجة كاملة عند 70%. عرضك الأمين؟",
        questionEn:
          "Your average accuracy is 90% and a whole dialect sits at 70%. Honest presentation?",
        optionsAr: [
          "المتوسط فقط فهو الأجمل، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "حذف اللهجة من البيانات، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "المتوسط مع تحليل شرائح يبرز ضعف اللهجة صراحة",
          "تغيير المقياس حتى يختفي الفرق، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Average only, it is prettiest, without any further checking or fair comparison",
          "Delete the dialect from data, because the number alone always suffices for judgment",
          "Average with slice analysis explicitly highlighting dialect weakness",
          "Change metric until the gap vanishes, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "تحليل الشرائح واجب؛ إخفاء فشل شريحة تضليل علمي.",
        explanationEn:
          "Slice analysis is a duty; hiding a slice's failure is scientific misleading.",
      },
      {
        questionAr: "مقياس BLEU لترجمتك العربية ارتفع. ما الذي ثبت فعلًا؟",
        questionEn:
          "Your Arabic translation BLEU rose. What is actually proven?",
        optionsAr: [
          "ترجمة صحيحة وطليقة قطعًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "لا حاجة لأي تقييم آخر، دون توثيق أو تحقق مستقل من النتيجة",
          "فهم كامل للعربية، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "تشابه سطحي أكبر بنص مرجعي؛ يلزم تقييم إنسان للحكم",
        ],
        optionsEn: [
          "Certainly correct and fluent translation, without any further checking or fair comparison",
          "No further evaluation needed, without documentation or independent verification",
          "Complete Arabic understanding, because the number alone always suffices for judgment",
          "Greater surface similarity to a reference; human evaluation is needed to judge",
        ],
        answer: 3,
        explanationAr: "المقاييس الآلية إشارات تقريبية لا أحكام جودة نهائية.",
        explanationEn:
          "Automatic metrics are approximate signals, not final quality judgments.",
      },
    ],
  },
  {
    slug: "statistics-seeds-confidence-significance",
    titleAr:
      "الإحصاء للباحث (Statistics): البذور العشوائية وفترات الثقة والدلالة، محسوبة بPython فعليًا",
    titleEn:
      "Statistics for Researchers: Random Seeds, Confidence Intervals, and Significance, Computed in Python",
    summaryAr:
      "فرق نقطتين بين طريقتين قد يكون تقدمًا حقيقيًا أو ضجيج بذرة عشوائية واحدة. تتعلم من الصفر لماذا تختلف النتائج باختلاف البذرة العشوائية (Random Seed)، وكيف تكرر التجارب وتحسب المتوسط والانحراف المعياري وفترة الثقة (Confidence Interval)، وقيمة p والدلالة الإحصائية (Statistical Significance) بحدودها، وحجم الأثر (Effect Size)، وكلها محسوبة أمامك بكود Python حقيقي تخرج أرقامه حرفيًا.",
    summaryEn:
      "A two-point gap between methods may be real progress or one random seed's noise. From zero you learn why results differ by random seed, how to repeat experiments and compute mean, standard deviation, and confidence intervals, p-values and statistical significance with their limits, and effect size — all computed before you in real Python code whose numbers print literally.",
    duration: "90 دقيقة",
    source: "https://arxiv.org/abs/1806.03361",
    prerequisitesAr: [
      "دروس تصميم التجربة والمقاييس وخطوط الأساس.",
      "متوسط ونسبة أساسيان؛ بقية الإحصاء يبنى بأمثلة عددية.",
      "Python أساسي؛ مكتبة statistics القياسية فقط.",
    ],
    prerequisitesEn: [
      "Experiment design, metrics, and baselines lessons.",
      "Basic mean and ratio; remaining statistics built with numeric examples.",
      "Basic Python; only the standard statistics library.",
    ],
    objectivesAr: [
      "شرح أثر البذرة العشوائية ولماذا نتيجة واحدة لا تكفي أبدًا.",
      "تكرار تجربة ببذور متعددة وحساب متوسط وانحراف معياري.",
      "حساب فترة ثقة وتفسيرها تفسيرًا صحيحًا دون مبالغة.",
      "فهم قيمة p والدلالة الإحصائية وحدودهما وأخطاء تفسيرهما.",
      "التمييز بين دلالة إحصائية وأهمية عملية وحجم أثر.",
    ],
    objectivesEn: [
      "Explain random seed effects and why one run never suffices.",
      "Repeat an experiment across seeds and compute mean and standard deviation.",
      "Compute a confidence interval and interpret it correctly without exaggeration.",
      "Understand p-values and statistical significance, their limits and misreadings.",
      "Distinguish statistical significance from practical importance and effect size.",
    ],
    explanationAr: [
      "البذرة العشوائية (Random Seed) رقم يبدأ منه مولد الأرقام شبه العشوائية في التدريب: خلط البيانات، تهيئة الأوزان، إسقاط الخلايا. غيّر البذرة تتغير تفاصيل التدريب وتتغير الدقة النهائية، أحيانًا بنقاط كاملة خاصة مع بيانات صغيرة. نتيجة تشغيل واحد إذن عينة واحدة من توزيع نتائج ممكنة، ومقارنة طريقتين بتشغيل واحد لكل منهما قد تقارن حظ بذرتين لا جودة طريقتين. أبحاث كثيرة ادعت تقدمًا تبخر عند إعادة التشغيل ببذور أخرى. القاعدة الأولى: كرر كل تجربة رئيسة ببذور متعددة — خمس على الأقل عمليًا — وأبلغ عن المتوسط والانتشار لا أفضل تشغيل.",
      "المتوسط (Mean) مركز النتائج، والانحراف المعياري (Standard Deviation) انتشارها حوله: انحراف صغير يعني نتائج مستقرة، وكبير يعني طريقة متقلبة يصعب الوثوق بها ولو متوسطها عاليًا. فترة الثقة (Confidence Interval) مجال يعبّر عن عدم يقين تقدير المتوسط: فترة 95% تعني أن طريقة بنائها تلتقط القيمة الحقيقية في 95% من التكرارات، وعمليًا تقرأ: القيمة الحقيقية غالبًا داخل هذا المجال. فترة واسعة تعني بيانات أو تكرارات غير كافية لحكم دقيق. اعرض نتائجك دائمًا بصيغة متوسط ± فترة ثقة وعدد بذور، لا رقمًا عاريًا.",
      "قيمة p (p-value) احتمال رؤية فرق بهذا الحجم أو أكبر لو لم يكن هناك فرق حقيقي أصلًا (الفرضية الصفرية). قيمة صغيرة كأقل من 0.05 تقليديًا تعني الفرق يصعب تفسيره بالضجيج وحده، فنسميه دالًا إحصائيًا (Statistically Significant). لكن قيمة p لا تقول احتمال صحة فرضيتك، ولا حجم الفرق ولا أهميته. اختبارات مثل اختبار t المزدوج (Paired t-test) تقارن طريقتين على نفس البذور أو التقسيمات. واحذر صيد الدلالة: تجربة تحليلات كثيرة وانتقاء الدال منها يصنع دلالات كاذبة؛ أعلن تحليلك الرئيس مسبقًا وصحح للمقارنات المتعددة عند الحاجة.",
      "حجم الأثر (Effect Size) هو مقدار الفرق عمليًا: فرق 0.1 نقطة قد يكون دالًا إحصائيًا مع بيانات ضخمة لكنه بلا أهمية عملية، وفرق 5 نقاط مع بذور قليلة قد لا يبلغ الدلالة لكنه يستحق بيانات أكثر. الباحث الناضج يعرض الثلاثة معًا: حجم الفرق، عدم يقينه بفترة ثقة، ودلالته. ويقرر بسياق الاستخدام: نقطة دقة إضافية بكلفة مضاعفة قد لا تستحق، وفرق صغير في نظام يستخدمه ملايين قد يعني آلاف المستفيدين. الإحصاء أداة حكم لا بديل عنه؛ الأرقام تجيب «هل الفرق حقيقي وكم حجمه؟» وأنت تجيب «هل يهم؟».",
    ],
    explanationEn: [
      "A random seed is the number from which training's pseudorandom generator starts: data shuffling, weight initialization, dropout. Change the seed and training details change, and final accuracy changes, sometimes by whole points especially with small data. One run's result is thus one sample from a distribution of possible results, and comparing two methods with one run each may compare two seeds' luck, not two methods' quality. Many claimed advances evaporated when rerun with other seeds. First rule: repeat every main experiment across multiple seeds — at least five practically — and report mean and spread, not the best run.",
      "The mean is results' center, and standard deviation their spread around it: small deviation means stable results; large means a volatile method hard to trust however high its mean. A confidence interval is a range expressing uncertainty in the mean estimate: a 95% interval means its construction method captures the true value in 95% of repetitions, read practically as: the true value likely lies in this range. A wide interval means insufficient data or repetitions for precise judgment. Always present results as mean ± confidence interval with seed count, never a naked number.",
      "A p-value is the probability of seeing a difference this large or larger if there were truly no difference (the null hypothesis). A small value, conventionally under 0.05, means the difference is hard to explain by noise alone, called statistically significant. But a p-value does not give your hypothesis's probability of truth, nor the difference's size or importance. Tests like the paired t-test compare two methods on the same seeds or splits. Beware significance hunting: trying many analyses and selecting the significant one manufactures false significance; declare your main analysis in advance and correct for multiple comparisons when needed.",
      "Effect size is the difference's practical magnitude: a 0.1-point gap may be statistically significant with huge data but practically meaningless, while a 5-point gap with few seeds may miss significance yet deserve more data. The mature researcher shows all three together: difference size, its uncertainty via confidence interval, and its significance. Then decides by use context: an extra accuracy point at double cost may not be worth it, while a small difference in a system used by millions may mean thousands of beneficiaries. Statistics is a judgment tool, not its replacement; numbers answer 'is the difference real and how big?' and you answer 'does it matter?'.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: بذور متعددة ومتوسط وانحراف وفترة ثقة محسوبة فعليًا",
          en: "From zero: multiple seeds, mean, deviation, and confidence interval actually computed",
        },
        paragraphs: {
          ar: [
            "لنحاكِ تجربة واقعية: طريقتان قيستا على خمس بذور لكل منهما. الطريقة أ: 86، 88، 85، 87، 86. الطريقة ب: 88، 89، 87، 90، 88. بتشغيل واحد قد تقارن 85 من أ مع 90 من ب فتدعي فرق خمس نقاط، أو 88 مع 87 فتدعي تفوق أ. التكرار يكشف الحقيقة: متوسط ب أعلى بنقطتين بانتشار صغير. الكود التالي يحسب المتوسط والانحراف المعياري وفترة ثقة 95% تقريبية لكل طريقة وفرق المتوسطين، بأرقام تخرج حرفيًا أمامك.",
            "اقرأ المخرجات ببطء: فترة ثقة كل طريقة حول متوسطها، وإن لم تتداخل الفترتان كثيرًا فالفرق مرجح الحقيقة. غيّر أعداد البذور أو قيمها ولاحظ اتساع الفترة وضيقها: تكرارات أكثر وانتشار أصغر يعني حكمًا أدق. هذه الحسابات بمكتبة Python القياسية فقط، فلا عذر لعرض رقم عارٍ بعد اليوم.",
          ],
          en: [
            "Simulate a realistic experiment: two methods measured on five seeds each. Method A: 86, 88, 85, 87, 86. Method B: 88, 89, 87, 90, 88. With one run you might compare A's 85 with B's 90 claiming five points, or 88 with 87 claiming A wins. Repetition reveals truth: B's mean is two points higher with small spread. The code below computes mean, standard deviation, and an approximate 95% confidence interval per method and the mean difference, with numbers printing literally before you.",
            "Read the output slowly: each method's interval around its mean; if intervals barely overlap, the difference is likely real. Change seed counts or values and watch intervals widen and narrow: more repetitions and smaller spread mean sharper judgment. These computations use only Python's standard library, so no excuse remains for presenting a naked number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إحصاء بذور متعددة: متوسط وانحراف وفترة ثقة تقريبية\nimport statistics, math\na = [86, 88, 85, 87, 86]  # دقة الطريقة أ على خمس بذور\nb = [88, 89, 87, 90, 88]  # دقة الطريقة ب على نفس البذور\ndef report(name, xs):\n    mean = statistics.mean(xs)  # المتوسط\n    sd = statistics.stdev(xs)  # الانحراف المعياري للعينة\n    half = 1.96 * sd / math.sqrt(len(xs))  # نصف عرض فترة ثقة 95% تقريبًا\n    print(f"{name}: mean={mean:.1f} sd={sd:.2f} 95%CI=[{mean-half:.1f}, {mean+half:.1f}] n={len(xs)}")\nreport("A", a)\nreport("B", b)\nprint(f"mean difference B-A = {statistics.mean(b)-statistics.mean(a):.1f} points")',
          explanation: {
            ar: "شرح سطرًا سطرًا: قائمتا نتائج بذور، دالة تحسب المتوسط والانحراف المعياري ونصف عرض فترة الثقة، وطباعة لكل طريقة وفرق المتوسطين. النتيجة: ب أعلى بنقطتين وفترتاهما شبه منفصلتين؛ ادعاء مدعوم بتكرار لا بتشغيل محظوظ واحد.",
            en: "Line by line: two seed-result lists, a function computing mean, standard deviation, and confidence-interval half-width, printing per method and the mean difference. Result: B is two points higher with nearly separate intervals; a claim supported by repetition, not one lucky run.",
          },
          expectedOutput:
            "A: mean=86.4 sd=1.14 95%CI=[85.4, 87.4] n=5\nB: mean=88.4 sd=1.14 95%CI=[87.4, 89.4] n=5\nmean difference B-A = 2.0 points",
        },
      },
      {
        title: {
          ar: "اختبار مزدوج وقيمة p: حساب فعلي وتفسير منضبط",
          en: "Paired test and p-value: actual computation and disciplined interpretation",
        },
        paragraphs: {
          ar: [
            "عندما تقيس الطريقتين على نفس البذور أو نفس تقسيمات البيانات، المقارنة مزدوجة (Paired): احسب فرق كل زوج، واسأل هل متوسط الفروق يختلف عن الصفر بما يفوق ضجيجه. اختبار t المزدوج يلخص ذلك في إحصائية t وقيمة p. الكود التالي يحسب فروق ب ناقص أ لكل بذرة، ومتوسطها وانحرافها وإحصائية t، ويقارنها بعتبة تقريبية للدلالة عند درجات حرية أربع. أرقام حقيقية محسوبة أمامك لا ادعاءات محفوظة.",
            "تفسير منضبط: قيمة p صغيرة تعني فرقًا يصعب أن يصنعه الضجيج وحده، لا أن فرضيتك صحيحة باحتمال 95%، ولا أن الفرق مهم عمليًا. اعرض دائمًا حجم الفرق وفترة ثقته بجانب قيمة p، وأعلن عدد البذور والاختبار المستخدم. وإن جربت مقارنات كثيرة، فبعضها سيبدو دالًا بالصدفة؛ صحح للمقارنات المتعددة أو اعتبر النتائج استكشافية تحتاج تأكيدًا مستقلًا.",
          ],
          en: [
            "When you measure both methods on the same seeds or same data splits, comparison is paired: compute each pair's difference and ask whether the mean difference departs from zero beyond its noise. The paired t-test summarizes this in a t statistic and p-value. The code below computes B-minus-A differences per seed, their mean and deviation and the t statistic, comparing against an approximate significance threshold at four degrees of freedom. Real numbers computed before you, not memorized claims.",
            "Disciplined interpretation: a small p-value means a difference noise alone would rarely produce, not that your hypothesis is 95% probably true, nor that the difference matters practically. Always show difference size and its confidence interval beside the p-value, declaring seed count and test used. If you tried many comparisons, some will look significant by chance; correct for multiple comparisons or treat results as exploratory needing independent confirmation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# اختبار t مزدوج يدويًا من فروق البذور المقترنة\nimport statistics, math\na = [86, 88, 85, 87, 86]\nb = [88, 89, 87, 90, 88]\ndiffs = [y - x for x, y in zip(a, b)]  # فرق كل بذرة: ب ناقص أ\nmean_d = statistics.mean(diffs)  # متوسط الفروق\nsd_d = statistics.stdev(diffs)  # انحراف الفروق\nt = mean_d / (sd_d / math.sqrt(len(diffs)))  # إحصائية t المزدوجة\nprint("diffs:", diffs)\nprint(f"mean diff={mean_d:.1f} sd={sd_d:.2f} t={t:.2f} df={len(diffs)-1}")\nprint("critical t (df=4, alpha=0.05 two-sided) approx 2.78 -> significant:", abs(t) > 2.78)',
          explanation: {
            ar: "شرح سطرًا سطرًا: فروق مقترنة لكل بذرة، متوسطها وانحرافها، إحصائية t بقسمة المتوسط على خطئه المعياري، ومقارنة بعتبة الدلالة التقليدية. فروق ثابتة الاتجاه تصنع t كبيرة ودلالة واضحة؛ فروق متذبذبة الإشارة تقتل الدلالة ولو كبر متوسطها.",
            en: "Line by line: paired differences per seed, their mean and deviation, t statistic as mean over its standard error, compared with the conventional significance threshold. Consistently signed differences make large t and clear significance; sign-flipping differences kill significance however large their mean.",
          },
          expectedOutput:
            "diffs: [2, 1, 2, 3, 2]\nmean diff=2.0 sd=0.71 t=6.32 df=4\ncritical t (df=4, alpha=0.05 two-sided) approx 2.78 -> significant: True",
        },
      },
      {
        title: {
          ar: "قوة إحصائية وعدد بذور وحجم أثر: تخطيط قبل التشغيل",
          en: "Statistical power, seed count, and effect size: planning before running",
        },
        paragraphs: {
          ar: [
            "القوة الإحصائية (Statistical Power) احتمال اكتشاف فرق حقيقي موجود فعلًا. بذور قليلة وانتشار كبير يعني قوة ضعيفة: فرق حقيقي قد يفوتك وتعلن خطأ لا فرق. قبل تجربتك الرئيسة، قدّر الانتشار المتوقع من تجربة صغيرة، وحدد أصغر فرق يهمك عمليًا، واختر عدد بذور يكشف فرقًا كهذا بثقة معقولة. خمس بذور حد أدنى عملي شائع، وعشر أفضل عند رخص التشغيل، وبذرة واحدة لا تصلح لادعاء مقارنة أبدًا.",
            "وازن الدلالة والأهمية دائمًا في جملة استنتاجك: «تحسنت الدقة نقطتين (فترة ثقة كذا، خمس بذور، دال إحصائيًا) بكلفة حسابية مماثلة» جملة كاملة. «تحسن دال إحصائيًا» وحده ناقص، و«تحسن نقطتين» بلا عدم يقين ناقص. تذكر أيضًا أن الدلالة لا تصلح تصميمًا معيبًا: تسرب بيانات أو خط أساس ظالم يجعل قيمة p الصغيرة دليلًا دقيقًا على استنتاج خاطئ. الإحصاء يقيس ضجيج العينة؛ العدالة والتصميم مسؤوليتك قبله.",
          ],
          en: [
            "Statistical power is the probability of detecting a real difference that truly exists. Few seeds and large spread mean weak power: a real difference may escape you and you falsely declare none. Before your main experiment, estimate expected spread from a pilot, define the smallest difference you practically care about, and choose a seed count detecting such a difference with reasonable confidence. Five seeds is a common practical minimum, ten better when runs are cheap, and one seed never supports a comparison claim.",
            "Always balance significance and importance in your conclusion sentence: 'accuracy improved two points (confidence interval X, five seeds, statistically significant) at similar compute cost' is complete. 'Significant improvement' alone is incomplete, and 'two-point improvement' without uncertainty is incomplete. Remember significance does not fix flawed design: data leakage or an unfair baseline makes a small p-value precise evidence for a wrong conclusion. Statistics measures sampling noise; fairness and design are your responsibility before it.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أفضل تشغيل ليس نتيجتك",
            en: "Warning: your best run is not your result",
          },
          body: {
            ar: "اختيار أعلى دقة من بذور كثيرة وعرضها وحيدة انتقاء متحيز ينتفخ الادعاء. اعرض المتوسط والانتشار وكل البذور، ودع القارئ يرى التوزيع كاملًا.",
            en: "Picking the highest accuracy from many seeds and showing it alone is biased selection inflating the claim. Show mean, spread, and all seeds, letting readers see the full distribution.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: هل فرقك حقيقي ومهم؟",
          en: "Decision: is your difference real and important?",
        },
        headers: {
          ar: ["دليلك", "حكمك", "خطوتك"],
          en: ["Your evidence", "Judgment", "Next step"],
        },
        rows: [
          {
            cellsAr: [
              "بذرة واحدة وفرق نقطتين",
              "لا حكم؛ قد يكون حظ بذرة",
              "كرر بخمس بذور فأكثر",
            ],
            cellsEn: [
              "One seed, two-point gap",
              "No judgment; may be seed luck",
              "Repeat with five-plus seeds",
            ],
          },
          {
            cellsAr: [
              "متوسط أعلى وفترات ثقة منفصلة",
              "فرق مرجح الحقيقة",
              "اعرض حجم الأثر والكلفة واحكم بالأهمية",
            ],
            cellsEn: [
              "Higher mean, separate intervals",
              "Likely real difference",
              "Show effect size and cost; judge importance",
            ],
          },
          {
            cellsAr: [
              "دال إحصائيًا وفرق 0.1 نقطة",
              "حقيقي غالبًا وغير مهم عمليًا غالبًا",
              "قرار بسياق الاستخدام والكلفة",
            ],
            cellsEn: [
              "Significant, 0.1-point gap",
              "Probably real, probably practically unimportant",
              "Decide by use context and cost",
            ],
          },
          {
            cellsAr: [
              "فرق 5 نقاط وفترة ثقة واسعة تشمل الصفر",
              "واعد غير مثبت",
              "بذور وبيانات أكثر قبل الادعاء",
            ],
            cellsEn: [
              "Five-point gap, wide interval including zero",
              "Promising, unproven",
              "More seeds and data before claiming",
            ],
          },
          {
            cellsAr: [
              "دلالة بعد تجربة عشرين تحليلًا",
              "مشبوهة بصيد الدلالة",
              "تأكيد مستقل أو تصحيح مقارنات متعددة",
            ],
            cellsEn: [
              "Significance after twenty analyses",
              "Suspect significance hunting",
              "Independent confirmation or multiple-comparison correction",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة تشغيل واحد بتشغيل واحد",
          en: "Mistake: comparing one run against one run",
        },
        body: {
          ar: "قد تقارن حظ بذرتين لا طريقتين. كرر ببذور متعددة واعرض متوسطًا وانتشارًا وفترة ثقة.",
          en: "You may compare two seeds' luck, not two methods. Repeat across seeds; show mean, spread, and interval.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير قيمة p احتمالًا لصحة الفرضية",
          en: "Mistake: reading p-value as hypothesis truth probability",
        },
        body: {
          ar: "قيمة p احتمال البيانات تحت الصفرية، لا احتمال فرضيتك. اعرض حجم الأثر وفترة الثقة بجانبها دائمًا.",
          en: "A p-value is data probability under the null, not your hypothesis's probability. Always show effect size and interval beside it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صيد الدلالة بتحليلات كثيرة منتقاة",
          en: "Mistake: significance hunting via many selected analyses",
        },
        body: {
          ar: "من عشرين تحليلًا واحد دال بالصدفة متوقع. أعلن التحليل الرئيس مسبقًا وصحح أو أكّد مستقلًا.",
          en: "Of twenty analyses, one significant by chance is expected. Pre-declare the main analysis; correct or confirm independently.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إحصاء تجربتك ببذور متعددة",
          en: "Exercise: statistics of your experiment across seeds",
        },
        prompt: {
          ar: "شغّل تجربة صغيرة أو محاكاة بخمس بذور فأكثر لطريقتين، واحسب لكل منهما متوسطًا وانحرافًا وفترة ثقة، وفروقًا مقترنة وإحصائية t، واكتب جملة استنتاج كاملة: حجم فرق وعدم يقين ودلالة وكلفة وحكم أهمية.",
          en: "Run a small experiment or simulation with five-plus seeds for two methods, compute each one's mean, deviation, and confidence interval, paired differences and t statistic, and write a complete conclusion sentence: difference size, uncertainty, significance, cost, and importance judgment.",
        },
        requirements: {
          ar: [
            "حسابات كاملة بكود قابل لإعادة التشغيل.",
            "جملة استنتاج بعناصرها الخمسة.",
          ],
          en: [
            "Complete computations with rerunnable code.",
            "Conclusion sentence with all five elements.",
          ],
        },
        hint: {
          ar: "استخدم نفس البذور للطريقتين لتكون المقارنة مزدوجة أقوى.",
          en: "Use the same seeds for both methods so paired comparison is stronger.",
        },
        solution: {
          language: "python",
          code: "# قالب إحصاء بذور متعددة جاهز لنتائجك\nimport statistics, math\na = [80, 82, 81, 83, 82]; b = [83, 84, 82, 85, 84]\nfor name, xs in [('A', a), ('B', b)]:\n    m, sd = statistics.mean(xs), statistics.stdev(xs)\n    print(name, f'mean={m:.1f} sd={sd:.2f} CI95=+/-{1.96*sd/math.sqrt(len(xs)):.1f}')\nd = [y-x for x, y in zip(a, b)]\nprint('diffs', d, 'mean', statistics.mean(d))",
          explanation: {
            ar: "قالب واحد يحول أرقام بذور خام إلى استنتاج إحصائي منضبط.",
            en: "One template turns raw seed numbers into a disciplined statistical conclusion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نقد ادعاء إحصائي معيب",
          en: "Exercise: critique a flawed statistical claim",
        },
        prompt: {
          ar: "ورقة تدعي: «طريقتنا أفضل بنقطة واحدة (تشغيل واحد لكل طريقة، دون فترة ثقة، بعد تجربة 15 إعدادًا واختيار الأفضل، وقيمة p=0.04 من اختبار غير معلن)». اكتب نقدًا بأربعة عيوب وخطة إصلاح إحصائية كاملة.",
          en: "A paper claims: 'our method is one point better (one run per method, no confidence interval, after trying 15 settings and picking the best, p=0.04 from an undeclared test)'. Write a critique with four flaws and a complete statistical fix plan.",
        },
        requirements: {
          ar: [
            "أربعة عيوب بأثر كل منها.",
            "إصلاح: بذور متعددة وفترة ثقة وتحليل معلن وتصحيح انتقاء.",
          ],
          en: [
            "Four flaws with each one's effect.",
            "Fix: multiple seeds, interval, declared analysis, selection correction.",
          ],
        },
        hint: {
          ar: "كل عيب اسأل: هل قد يصنع وحده فرق النقطة المدعى؟",
          en: "For each flaw ask: could it alone manufacture the claimed one-point gap?",
        },
        solution: {
          language: "markdown",
          code: "عيوب: تشغيل واحد، لا عدم يقين، انتقاء أفضل إعداد، اختبار غامض بعد صيد.\nإصلاح: خمس بذور فأكثر، متوسط وفترة ثقة، تحليل رئيس معلن مسبقًا، تصحيح مقارنات.\n",
          explanation: {
            ar: "نقد الادعاءات الإحصائية مهارة قراءة أوراق أساسية.",
            en: "Critiquing statistical claims is a core paper-reading skill.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تشغيل واحد عينة حظ؛ كرر بخمس بذور فأكثر واعرض التوزيع.",
      "متوسط وانحراف وفترة ثقة وعدد بذور مع كل نتيجة رئيسة.",
      "قيمة p تقيس صعوبة تفسير الفرق بالضجيج، لا صحة فرضيتك.",
      "حجم الأثر والأهمية العملية بجانب الدلالة دائمًا.",
      "الإحصاء لا يصلح تصميمًا معيبًا أو مقارنة ظالمة.",
    ],
    takeawaysEn: [
      "One run is a luck sample; repeat five-plus seeds and show the distribution.",
      "Mean, deviation, confidence interval, and seed count with every main result.",
      "A p-value measures how hard noise explains the gap, not hypothesis truth.",
      "Effect size and practical importance always beside significance.",
      "Statistics does not fix flawed design or unfair comparison.",
    ],
    glossary: [
      {
        term: "البذرة العشوائية (Random Seed)",
        definition: {
          ar: "رقم بداية مولد العشوائية يغير تفاصيل التدريب ونتيجته.",
          en: "The pseudorandom generator's starting number changing training details and outcome.",
        },
      },
      {
        term: "الانحراف المعياري (Standard Deviation)",
        definition: {
          ar: "انتشار النتائج حول متوسطها كمقياس استقرار.",
          en: "Results' spread around their mean as a stability measure.",
        },
      },
      {
        term: "فترة الثقة (Confidence Interval)",
        definition: {
          ar: "مجال يعبر عن عدم يقين تقدير المتوسط الحقيقي.",
          en: "A range expressing uncertainty in the true mean estimate.",
        },
      },
      {
        term: "قيمة p (p-value)",
        definition: {
          ar: "احتمال فرق كهذا أو أكبر لو لم يوجد فرق حقيقي.",
          en: "Probability of a difference this large if no real difference existed.",
        },
      },
      {
        term: "الدلالة الإحصائية (Statistical Significance)",
        definition: {
          ar: "فرق يصعب تفسيره بالضجيج وحده عند عتبة معلنة.",
          en: "A difference hard to explain by noise alone at a declared threshold.",
        },
      },
      {
        term: "حجم الأثر (Effect Size)",
        definition: {
          ar: "مقدار الفرق عمليًا بصرف النظر عن دلالته.",
          en: "The difference's practical magnitude regardless of significance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# قاعدة البذور في سطرين\nseeds = 5\nprint(f"minimum seeds per main result: {seeds}")\nprint("report: mean +/- 95% CI, n seeds, effect size, cost")',
    quiz: [
      {
        questionAr:
          "طريقتك 89% بتشغيل واحد وخط الأساس 87% بتشغيل واحد. استنتاجك؟",
        questionEn:
          "Your method 89% in one run, baseline 87% in one run. Your conclusion?",
        optionsAr: [
          "لا حكم؛ قد يكون حظ بذرتين، كرر ببذور متعددة",
          "تفوق مؤكد بنقطتين، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "انشر فورًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "خط الأساس فاشل، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "No judgment; may be two seeds' luck — repeat across seeds",
          "Confirmed two-point superiority, without any further checking or fair comparison",
          "Publish immediately, because the number alone always suffices for judgment",
          "Baseline is a failure, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr:
          "نتيجة واحدة عينة من توزيع؛ التكرار وفترة الثقة يصنعان الحكم.",
        explanationEn:
          "One result is a distribution sample; repetition and intervals make the judgment.",
      },
      {
        questionAr: "قيمة p=0.03 تعني بدقة:",
        questionEn: "A p-value of 0.03 precisely means:",
        optionsAr: [
          "فرضيتك صحيحة باحتمال 97%، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "لو لا فرق حقيقي، رؤية فرق كهذا أو أكبر احتمالها 3%",
          "الفرق مهم عمليًا حتمًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "الطريقة أفضل بثلاث نقاط، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Your hypothesis is 97% probably true, without any further checking or fair comparison",
          "If no real difference, seeing a gap this large or larger has 3% probability",
          "The difference is certainly practically important, because the number alone always suffices for judgment",
          "The method is three points better, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr:
          "قيمة p احتمال بيانات تحت الصفرية، لا احتمال صحة الفرضية.",
        explanationEn:
          "A p-value is data probability under the null, not hypothesis truth probability.",
      },
      {
        questionAr: "فرق 0.1 نقطة دال إحصائيًا ببيانات ضخمة وكلفة مضاعفة. حكمك؟",
        questionEn:
          "A 0.1-point gap, statistically significant with huge data, at double cost. Judgment?",
        optionsAr: [
          "اعتمده فورًا فالدلالة تكفي، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "الدلالة تعني أهمية دائمًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "حقيقي غالبًا لكن أهميته العملية مشكوك فيها مقابل الكلفة",
          "احذف النتيجة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Adopt immediately; significance suffices, without any further checking or fair comparison",
          "Significance always means importance, because the number alone always suffices for judgment",
          "Probably real but practical importance doubtful against cost",
          "Delete the result, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr:
          "حجم الأثر وسياق الاستخدام يحكمان الأهمية لا الدلالة وحدها.",
        explanationEn:
          "Effect size and use context judge importance, not significance alone.",
      },
      {
        questionAr: "أفضل تشغيل من عشر بذور 93% ومتوسطها 88%. نتيجتك المعلنة؟",
        questionEn:
          "Best of ten seeds is 93%, their mean 88%. Your reported result?",
        optionsAr: [
          "93% فهي الأجمل، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "لا تعلن شيئًا، دون توثيق أو تحقق مستقل من النتيجة",
          "أعلى ثلاث بذور فقط، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "متوسط 88% مع انحراف وفترة ثقة وعدد بذور",
        ],
        optionsEn: [
          "93%, it is prettiest, without any further checking or fair comparison",
          "Report nothing, without documentation or independent verification",
          "Top three seeds only, because the number alone always suffices for judgment",
          "Mean 88% with deviation, confidence interval, and seed count",
        ],
        answer: 3,
        explanationAr: "انتقاء الأفضل تحيز؛ التوزيع كاملًا هو النتيجة الأمينة.",
        explanationEn:
          "Selecting the best is bias; the full distribution is the honest result.",
      },
    ],
  },
  {
    slug: "reproducibility-code-release",
    titleAr:
      "قابلية إعادة الإنتاج وإصدار الكود (Reproducibility & Code Release): بحث يستطيع غيرك التحقق منه",
    titleEn: "Reproducibility and Code Release: Research Others Can Verify",
    summaryAr:
      "نتيجة لا يستطيع أحد إعادة إنتاجها ادعاء لا معرفة. تتعلم من الصفر مستويات قابلية إعادة الإنتاج (Reproducibility)، وتثبيت البذور والبيئة والإصدارات، وملف README بحثي، وتراخيص الكود والبيانات، وبطاقة نموذج (Model Card)، وقائمة تحقق إصدار تجعل ورقتك قابلة للفحص والتكرار والبناء عليها، وهي عملة الثقة في المجتمع البحثي.",
    summaryEn:
      "A result nobody can reproduce is a claim, not knowledge. From zero you learn reproducibility levels, fixing seeds, environment, and versions, a research README, code and data licenses, model cards, and a release checklist making your paper checkable, repeatable, and buildable — the currency of trust in the research community.",
    duration: "80 دقيقة",
    source: "https://paperswithcode.com/rc2020",
    prerequisitesAr: [
      "دروس التجربة العادلة والإحصاء والبذور المتعددة.",
      "Git وGitHub أساسيان أو استعداد لتعلمهما من القالب.",
      "Python وبيئات افتراضية بفكرة عامة.",
    ],
    prerequisitesEn: [
      "Fair experiment, statistics, and multiple-seed lessons.",
      "Basic Git and GitHub, or willingness to learn from the template.",
      "Python and a general idea of virtual environments.",
    ],
    objectivesAr: [
      "التمييز بين إعادة التشغيل وإعادة التنفيذ والتكرار المستقل.",
      "تثبيت بذور وبيئة وإصدارات مكتبات وعتاد موثق.",
      "كتابة README بحثي يعيد إنتاج جدول النتائج الرئيس بأمر واحد.",
      "اختيار تراخيص كود وبيانات وبطاقة نموذج بحدود صريحة.",
      "تطبيق قائمة تحقق إصدار قبل نشر أي نتيجة.",
    ],
    objectivesEn: [
      "Distinguish rerunning, reimplementing, and independent replication.",
      "Fix seeds, environment, library versions, and documented hardware.",
      "Write a research README reproducing the main results table in one command.",
      "Choose code and data licenses and a model card with explicit limits.",
      "Apply a release checklist before publishing any result.",
    ],
    explanationAr: [
      "قابلية إعادة الإنتاج (Reproducibility) مستويات: إعادة تشغيل (Rerun) كودك نفسه وبياناتك فيحصل غيرك على أرقامك، وإعادة تنفيذ (Reimplementation) طريقتك من وصف الورقة وحده فيصل لنتائج مقاربة، وتكرار مستقل (Replication) سؤالك ببيانات أو سياق جديد فيتأكد الاستنتاج أو يتحدد نطاقه. كل مستوى أقوى من سابقه. أزمة إعادة إنتاج معروفة في علوم كثيرة، والذكاء الاصطناعي ليس استثناء: نتائج بلا كود، إعدادات ناقصة، بذور منتقاة. ورقة قابلة لإعادة الإنتاج تُستشهد بها أكثر ويُبنى عليها، لأن الثقة عملة المجتمع البحثي.",
      "أساسيات التثبيت: بذور عشوائية ثابتة وموثقة لكل مكتبة، ملف بيئة (Environment File) بإصدارات دقيقة للمكتبات، وصف عتاد وزمن تشغيل، بيانات بتقسيمات ثابتة أو سكربت توليدها، وإعدادات كل تجربة في ملفات لا في ذاكرتك. حاويات مثل Docker تجمد البيئة كاملة عند الحاجة. وثّق أيضًا ما لا يثبت: اختلافات عتاد قد تغير أرقامًا عشرية، فاعرض نتائجك بمتوسطات وفترات ثقة تستوعب ذلك. الهدف ليس تطابقًا رقميًا مستحيلًا دائمًا، بل أن يصل باحث كفء لاستنتاجك نفسه بجهد معقول.",
      "README بحثي جيد يجيب في دقائق: ما هذا المشروع وورقته؟ كيف أثبت البيئة؟ كيف أحصل على البيانات وبأي ترخيص؟ ما الأمر الواحد الذي يعيد إنتاج جدول النتائج الرئيس؟ أين الإعدادات والبذور؟ ما النتائج المتوقعة وكلفتها زمنًا وعتادًا؟ بنية مجلدات واضحة: كود، إعدادات، سكربتات تجارب، نتائج. وترخيص (License) صريح للكود — MIT أو Apache 2.0 شائعان — وللبيانات ترخيصها الخاص، فبلا ترخيص قانونيًا لا يستطيع غيرك استخدام عملك ولو كان علنيًا. بطاقة نموذج (Model Card) توثق الاستخدامات المقصودة والمحظورة والأداء على الشرائح والحدود والتحيزات المعروفة.",
      "قائمة تحقق إصدار قبل النشر: كود نظيف يعمل من نسخ جديد، أمر واحد للجدول الرئيس، بذور وإصدارات مثبتة، بيانات أو روابطها وتراخيصها، نتائج كل التجارب لا المنتقاة، حدود وفشل موثقة، وملف استشهاد (Citation File) يخبر غيرك كيف يستشهد بعملك. اختبر الإصدار كما يختبره غريب: انسخ المستودع في بيئة نظيفة واتبع README حرفيًا؛ كل خطوة تتعثر عندك ستتعثر عند مئة قارئ. إصدار جيد ليس زخرفة أخيرة؛ إنه نصف مساهمتك، وكثير من الأوراق عاشت بكودها أكثر مما عاشت بأرقامها.",
    ],
    explanationEn: [
      "Reproducibility has levels: rerunning your same code and data so others obtain your numbers; reimplementing your method from the paper's description alone reaching comparable results; and independent replication of your question with new data or context confirming the conclusion or bounding its scope. Each level is stronger than the last. A known reproducibility crisis spans many sciences, and AI is no exception: results without code, missing settings, selected seeds. A reproducible paper is cited more and built upon, because trust is the research community's currency.",
      "Fixing basics: fixed documented random seeds for every library, an environment file with exact library versions, hardware and runtime description, data with fixed splits or a generation script, and every experiment's settings in files, not memory. Containers like Docker freeze the whole environment when needed. Document what does not fix too: hardware differences may shift decimal numbers, so present means and confidence intervals absorbing that. The goal is not always impossible numeric identity, but that a competent researcher reaches your same conclusion with reasonable effort.",
      "A good research README answers in minutes: what is this project and its paper? How do I install the environment? How do I obtain data and under what license? What single command reproduces the main results table? Where are settings and seeds? What results and cost in time and hardware to expect? Clear folder structure: code, configs, experiment scripts, results. An explicit license for code — MIT or Apache 2.0 are common — and data its own license, because without a license others legally cannot use your work even if public. A model card documents intended and prohibited uses, slice performance, limits, and known biases.",
      "A release checklist before publishing: clean code working from a fresh clone, one command for the main table, fixed seeds and versions, data or its links and licenses, all experiment results not selected ones, documented limits and failures, and a citation file telling others how to cite your work. Test the release as a stranger would: clone the repository into a clean environment and follow the README literally; every step stumbling for you will stumble for a hundred readers. A good release is not final decoration; it is half your contribution, and many papers lived by their code more than their numbers.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تثبيت بذور وبيئة وإعادة إنتاج رقم واحد",
          en: "From zero: fixing seeds and environment and reproducing one number",
        },
        paragraphs: {
          ar: [
            "لنبنِ أصغر مثال إعادة إنتاج: تجربة محاكاة ببذرة ثابتة تنتج رقمًا واحدًا، وشغّلها مرتين تحصل الرقم نفسه، ثم غيّر البذرة ولاحظ تغيره. هذا هو الفرق بين نتيجة موثقة وصدفة عابرة. في مشروع حقيقي تثبّت بذور Python وNumPy وإطار التعلم العميق معًا، وتسجل إصدارات المكتبات والعتاد بجانب كل نتيجة في ملف نتائج منظم لا في لقطة شاشة.",
            "الكود التالي يولّد ملف بيئة وقائمة تحقق إصدار ويحاكي تجربة ببذرة ثابتة. انسخ القالبين لمشروعك واملأهما من أول تجربة، لا ليلة التسليم؛ توثيق يبنى أثناء العمل صادق، وتوثيق يستذكر لاحقًا تخمين.",
          ],
          en: [
            "Build the smallest reproducibility example: a simulation experiment with a fixed seed producing one number; run it twice for the same number, then change the seed and watch it change. That is the difference between a documented result and a passing coincidence. In a real project you fix Python, NumPy, and deep-learning framework seeds together, recording library versions and hardware beside every result in a structured results file, not a screenshot.",
            "The code below generates an environment file and release checklist and simulates a fixed-seed experiment. Copy both templates into your project and fill them from the first experiment, not submission night; documentation built during work is honest, documentation recalled later is guessing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# إعادة إنتاج صغيرة: بذرة ثابتة تعطي الرقم نفسه كل مرة\nimport random, platform, sys\ndef run_experiment(seed):  # تجربة محاكاة: متوسط عشر درجات عشوائية\n    rng = random.Random(seed)  # مولد ببذرة محددة لا حالة عالمية\n    scores = [rng.uniform(80, 95) for _ in range(10)]\n    return sum(scores) / len(scores)\nprint("seed 42 run1:", round(run_experiment(42), 2))\nprint("seed 42 run2:", round(run_experiment(42), 2))  # يجب أن يطابق الأول\nprint("seed 7      :", round(run_experiment(7), 2))  # بذرة أخرى رقم آخر\nprint("python:", sys.version.split()[0], "| platform:", platform.system())',
          explanation: {
            ar: "شرح سطرًا سطرًا: دالة تجربة بمولد عشوائي محلي ببذرة معطاة، تشغيلان بنفس البذرة يعطيان الرقم نفسه، وبذرة مختلفة رقمًا آخر، ثم توثيق إصدار Python والنظام. هكذا تبدأ قابلية إعادة الإنتاج: كل رقم له بذرة وبيئة يستطيع غيرك استدعاءهما.",
            en: "Line by line: an experiment function with a local seeded random generator, two runs with the same seed giving the same number, a different seed a different number, then documenting Python version and system. Reproducibility starts here: every number has a seed and environment others can invoke.",
          },
          expectedOutput:
            "seed 42 run1: 86.01\nseed 42 run2: 86.01\nseed 7      : 84.7\npython: 3.12.3 | platform: Linux",
        },
      },
      {
        title: {
          ar: "README بحثي وبطاقة نموذج وتراخيص",
          en: "Research README, model card, and licenses",
        },
        paragraphs: {
          ar: [
            "بنية README بحثي عملية: عنوان وورقة مرتبطة، ملخص سطرين، تثبيت بيئة بأمر واحد، بيانات وروابطها وتراخيصها، إعادة إنتاج الجدول الرئيس بأمر واحد ونتائج متوقعة وكلفة، بنية مجلدات، إعدادات وبذور، حدود معروفة، استشهاد وترخيص. اكتبه لقارئ كفء غريب لا يعرف مشروعك؛ كل افتراض ضمني عندك حاجز عنده. حدّثه مع كل تغيير جوهري، فREADME قديم يكذب بثقة أسوأ من غيابه.",
            "بطاقة النموذج (Model Card) ترافق أي نموذج تنشره: غرضه واستخداماته المقصودة والمحظورة، بيانات تدريبه وحدودها، أداؤه على الشرائح ذات الصلة كاللهجات، تحيزاته وفشله المعروف، واعتبارات أخلاقية. وترخيص الكود قرار قانوني: MIT متساهل بسيط، Apache 2.0 يضيف حماية براءات، وتراخيص البيانات منفصلة وقد تقيد الاستخدام التجاري أو إعادة التوزيع. بلا ترخيص صريح، عملك العلني غير قابل للاستخدام القانوني؛ اختر وصرّح.",
          ],
          en: [
            "A practical research README structure: title and linked paper, two-line summary, one-command environment install, data with links and licenses, one-command main-table reproduction with expected results and cost, folder structure, settings and seeds, known limits, citation and license. Write it for a competent stranger who does not know your project; every implicit assumption of yours is a barrier for them. Update it with every substantial change; a stale README lying confidently is worse than none.",
            "A model card accompanies any model you release: its purpose, intended and prohibited uses, training data and limits, performance on relevant slices such as dialects, known biases and failures, and ethical considerations. Code license is a legal decision: MIT is simple and permissive, Apache 2.0 adds patent protection, and data licenses are separate and may restrict commercial use or redistribution. Without an explicit license your public work is legally unusable; choose and declare.",
          ],
        },
      },
      {
        title: {
          ar: "قائمة تحقق إصدار واختبار الغريب",
          en: "Release checklist and the stranger test",
        },
        paragraphs: {
          ar: [
            "قبل إعلان أي نتيجة، مرّ بقائمة تحقق: نسخ نظيف يعمل؟ أمر واحد يعيد الجدول الرئيس؟ بذور وإصدارات وعتاد موثقة؟ بيانات وتراخيص واضحة؟ كل التجارب معروضة لا المنتقاة؟ حدود وفشل مكتوبة؟ README محدث ومختبر حرفيًا؟ ملف استشهاد وترخيص موجودان؟ كل بند ناقص دين ثقة سيدفعه قارئك حيرة أو شكًا. عامل الإصدار كجزء من التجربة لا كتغليف بعدها.",
            "اختبار الغريب أقسى وأصدق اختبار: زميل أو أنت بعد شهر، بيئة نظيفة، README فقط، دون أسئلة شفهية. كل تعثر يوثق ويصلح في التوثيق أو الكود. الكود التالي قائمة تحقق قابلة للطباعة والتتبع لمشروعك؛ حدّث حالتها مع تقدمك نحو أي نشر، ولو كان تقريرًا صغيرًا في دفترك.",
          ],
          en: [
            "Before announcing any result, pass a checklist: fresh clone works? One command reproduces the main table? Seeds, versions, and hardware documented? Data and licenses clear? All experiments shown, not selected? Limits and failures written? README updated and literally tested? Citation file and license present? Every missing item is a trust debt your reader pays in confusion or doubt. Treat the release as part of the experiment, not packaging after it.",
            "The stranger test is the harshest and truest: a colleague, or you after a month, clean environment, README only, no verbal questions. Every stumble is documented and fixed in docs or code. The code below is a printable, trackable checklist for your project; update its status as you progress toward any publication, even a miniature report in your notebook.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قائمة تحقق إصدار بحثي قابلة للتتبع\nchecklist = {"نسخ نظيف يعمل": True, "أمر واحد للجدول الرئيس": True,\n             "بذور وإصدارات وعتاد موثقة": False, "بيانات وتراخيص واضحة": False,\n             "كل التجارب معروضة": True, "حدود وفشل مكتوبة": False,\n             "README مختبر حرفيًا": False, "استشهاد وترخيص": True}\nfor item, done in checklist.items():\n    print(("✓" if done else "○"), item)\nprint(f"ready: {sum(checklist.values())}/{len(checklist)}")  # نسبة الجاهزية',
          explanation: {
            ar: "شرح سطرًا سطرًا: قاموس بنود وحالات، طباعة قائمة التحقق، ونسبة جاهزية. إصدار بأربعة من ثمانية ليس جاهزًا مهما كانت النتيجة مبهرة؛ أكمل البنود قبل الإعلان.",
            en: "Line by line: items and status dictionary, print the checklist, readiness ratio. A release at four of eight is not ready however impressive the result; complete items before announcing.",
          },
          expectedOutput:
            "✓ نسخ نظيف يعمل\n✓ أمر واحد للجدول الرئيس\n○ بذور وإصدارات وعتاد موثقة\n○ بيانات وتراخيص واضحة\n✓ كل التجارب معروضة\n○ حدود وفشل مكتوبة\n○ README مختبر حرفيًا\n✓ استشهاد وترخيص\nready: 4/8",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: هل إصدارك قابل لإعادة الإنتاج؟",
          en: "Decision: is your release reproducible?",
        },
        headers: {
          ar: ["فحص", "جاهز إذا", "غير جاهز إذا"],
          en: ["Check", "Ready if", "Not ready if"],
        },
        rows: [
          {
            cellsAr: [
              "إعادة التشغيل",
              "أمر واحد من نسخ نظيف يعيد الجدول الرئيس",
              "خطوات شفهية وإعدادات في ذاكرتك",
            ],
            cellsEn: [
              "Rerun",
              "One command from fresh clone reproduces main table",
              "Verbal steps and settings in your memory",
            ],
          },
          {
            cellsAr: [
              "البذور والبيئة",
              "بذور وإصدارات وعتاد موثقة لكل نتيجة",
              "أرقام بلا بذرة ولا إصدارات",
            ],
            cellsEn: [
              "Seeds and environment",
              "Seeds, versions, hardware documented per result",
              "Numbers without seed or versions",
            ],
          },
          {
            cellsAr: [
              "البيانات",
              "روابط وتراخيص وتقسيمات ثابتة",
              "بيانات على جهازك فقط بلا وصف",
            ],
            cellsEn: [
              "Data",
              "Links, licenses, fixed splits",
              "Data only on your machine, undescribed",
            ],
          },
          {
            cellsAr: [
              "النتائج المعروضة",
              "كل التجارب بمتوسطات وفترات ثقة",
              "أفضل تشغيل منتقى وحيد",
            ],
            cellsEn: [
              "Shown results",
              "All experiments with means and intervals",
              "One selected best run",
            ],
          },
          {
            cellsAr: [
              "الحدود",
              "فشل وتحيزات واستخدامات محظورة مكتوبة",
              "ادعاء عام بلا حدود",
            ],
            cellsEn: [
              "Limits",
              "Failures, biases, prohibited uses written",
              "Blanket claim without limits",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كود بلا بذور ولا إصدارات موثقة",
          en: "Mistake: code without documented seeds or versions",
        },
        body: {
          ar: "رقم لا يستدعيه غيرك ادعاء. ثبّت البذور والبيئة والعتاد بجانب كل نتيجة من أول تجربة.",
          en: "A number others cannot invoke is a claim. Fix seeds, environment, and hardware beside every result from the first experiment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر كود بلا ترخيص صريح",
          en: "Mistake: publishing code without an explicit license",
        },
        body: {
          ar: "علني لا يعني قابلًا للاستخدام قانونيًا. اختر ترخيص كود وبيانات وصرّح بهما في المستودع.",
          en: "Public does not mean legally usable. Choose code and data licenses and declare them in the repository.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: README لم يُختبر من نسخ نظيف",
          en: "Mistake: a README never tested from a fresh clone",
        },
        body: {
          ar: "خطوات ناقصة تتعثر عند كل قارئ. اختبار الغريب حرفيًا قبل الإعلان واجب لا ترف.",
          en: "Missing steps stumble for every reader. The literal stranger test before announcing is a duty, not luxury.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مستودع بحثي صغير قابل لإعادة الإنتاج",
          en: "Exercise: a miniature reproducible research repository",
        },
        prompt: {
          ar: "أنشئ مستودعًا صغيرًا لتجربة من دروس سابقة: كود ببذور ثابتة، ملف بيئة بإصدارات، README بأمر إعادة إنتاج واحد ونتائج متوقعة، ترخيص صريح، وقائمة تحقق إصدار مكتملة. اختبره من نسخ نظيف في مجلد جديد ووثّق كل تعثر وإصلاحه.",
          en: "Create a miniature repository for an experiment from earlier lessons: code with fixed seeds, environment file with versions, README with one reproduction command and expected results, explicit license, and completed release checklist. Test it from a fresh clone in a new folder and document every stumble and fix.",
        },
        requirements: {
          ar: [
            "مستودع يعمل من نسخ نظيف بأمر واحد.",
            "README وترخيص وقائمة تحقق كاملة وموثقة الاختبار.",
          ],
          en: [
            "Repository works from fresh clone in one command.",
            "README, license, and checklist complete with documented testing.",
          ],
        },
        hint: {
          ar: "اتبع README حرفيًا كغريب؛ لا تستخدم معرفة ضمنية.",
          en: "Follow the README literally as a stranger; use no implicit knowledge.",
        },
        solution: {
          language: "markdown",
          code: "# مشروع بحثي صغير\n## إعادة الإنتاج\npip install -r requirements.txt && python run.py --seed 42\n## النتائج المتوقعة\nmean=88.4 (5 seeds) | License: MIT\n",
          explanation: {
            ar: "مستودع يعيد إنتاجه غريب بأمر واحد هو معيار الإصدار البحثي.",
            en: "A repository a stranger reproduces in one command is the research release standard.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بطاقة نموذج لطريقتك",
          en: "Exercise: a model card for your method",
        },
        prompt: {
          ar: "اكتب بطاقة نموذج لطريقة أو نموذج من مشروعك: غرض واستخدامات مقصودة ومحظورة، بيانات تدريب وحدودها، أداء على شرائح ذات صلة، تحيزات وفشل معروف، واعتبارات أخلاقية. كن صريحًا في الحدود كصراحتك في المزايا.",
          en: "Write a model card for a method or model from your project: purpose, intended and prohibited uses, training data and limits, performance on relevant slices, known biases and failures, and ethical considerations. Be as explicit about limits as advantages.",
        },
        requirements: {
          ar: ["بطاقة كاملة بحدود وفشل صريحة.", "أداء شرائح لا متوسط وحيد."],
          en: [
            "Complete card with explicit limits and failures.",
            "Slice performance, not a lone average.",
          ],
        },
        hint: {
          ar: "اسأل: ما أسوأ استخدام خاطئ محتمل لنموذجي؟ وصرّح بمنعه.",
          en: "Ask: what is my model's worst plausible misuse? Declare it prohibited.",
        },
        solution: {
          language: "markdown",
          code: "# بطاقة نموذج\n- الغرض: ... | مقصود: ... | محظور: قرارات مصيرية بلا مراجعة بشرية\n- بيانات وحدود: ... | أداء شرائح: فصحى .. لهجات ..\n- تحيزات وفشل معروف: ...\n",
          explanation: {
            ar: "بطاقة صادقة الحدود تبني ثقة لا يبنيها ادعاء عام.",
            en: "An honest-limits card builds trust no blanket claim builds.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إعادة تشغيل وتنفيذ وتكرار مستقل مستويات ثقة متصاعدة.",
      "بذور وبيئة وإصدارات وعتاد موثقة بجانب كل رقم.",
      "README بأمر واحد يعيد الجدول الرئيس من نسخ نظيف.",
      "تراخيص صريحة وبطاقة نموذج بحدود واستخدامات محظورة.",
      "اختبار الغريب وقائمة تحقق قبل إعلان أي نتيجة.",
    ],
    takeawaysEn: [
      "Rerun, reimplementation, and independent replication are ascending trust levels.",
      "Seeds, environment, versions, and hardware documented beside every number.",
      "A README with one command reproducing the main table from a fresh clone.",
      "Explicit licenses and a model card with limits and prohibited uses.",
      "Stranger test and checklist before announcing any result.",
    ],
    glossary: [
      {
        term: "قابلية إعادة الإنتاج (Reproducibility)",
        definition: {
          ar: "قدرة غيرك على الوصول لنتائجك واستنتاجك بجهد معقول.",
          en: "Others' ability to reach your results and conclusion with reasonable effort.",
        },
      },
      {
        term: "إعادة التنفيذ (Reimplementation)",
        definition: {
          ar: "بناء الطريقة من وصف الورقة وحده والوصول لنتائج مقاربة.",
          en: "Building the method from the paper description alone to comparable results.",
        },
      },
      {
        term: "التكرار المستقل (Replication)",
        definition: {
          ar: "اختبار الاستنتاج ببيانات أو سياق جديد مستقل.",
          en: "Testing the conclusion with new independent data or context.",
        },
      },
      {
        term: "ملف البيئة (Environment File)",
        definition: {
          ar: "قائمة مكتبات بإصدارات دقيقة لتجميد بيئة التشغيل.",
          en: "A list of libraries with exact versions freezing the runtime environment.",
        },
      },
      {
        term: "بطاقة النموذج (Model Card)",
        definition: {
          ar: "وثيقة غرض النموذج وحدوده وأدائه وتحيزاته.",
          en: "A document of a model's purpose, limits, performance, and biases.",
        },
      },
      {
        term: "الترخيص (License)",
        definition: {
          ar: "إذن قانوني صريح بشروط استخدام الكود أو البيانات.",
          en: "Explicit legal permission with terms for using code or data.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مستويات قابلية إعادة الإنتاج\nlevels = ["إعادة تشغيل: كودك وبياناتك", "إعادة تنفيذ: من وصف الورقة", "تكرار مستقل: بيانات وسياق جديدان"]\nfor i, level in enumerate(levels, 1):\n    print(i, level)',
    quiz: [
      {
        questionAr: "ورقة بلا كود وإعدادات ناقصة وبذرة واحدة منتقاة. حكمك؟",
        questionEn:
          "A paper with no code, missing settings, and one selected seed. Your judgment?",
        optionsAr: [
          "ادعاء ضعيف قابلية التحقق؛ اطلب كودًا وبذورًا وإعدادات كاملة",
          "نتيجة موثوقة تمامًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "الأرقام تكفي دائمًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "المؤلفون مشهورون إذن صحيحة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "A weakly verifiable claim; demand code, seeds, and complete settings",
          "Fully trustworthy result, without any further checking or fair comparison",
          "Numbers always suffice, because the number alone always suffices for judgment",
          "Authors are famous so it is correct, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr: "الثقة من قابلية الفحص لا من شهرة المؤلف أو جمال الرقم.",
        explanationEn:
          "Trust comes from checkability, not author fame or a pretty number.",
      },
      {
        questionAr: "نشرت كودك علنيًا بلا ترخيص. وضع غيرك قانونيًا؟",
        questionEn:
          "You published code publicly without a license. Others' legal position?",
        optionsAr: [
          "يستطيعون استخدامه بحرية كاملة، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "لا إذن قانوني صريح؛ الاستخدام مقيد افتراضيًا",
          "الترخيص زخرفة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "GitHub يرخصه تلقائيًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "They can use it completely freely, without any further checking or fair comparison",
          "No explicit legal permission; use is restricted by default",
          "License is decoration, because the number alone always suffices for judgment",
          "GitHub licenses it automatically, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "علني لا يعني مرخصًا؛ صرّح بترخيص كود وبيانات.",
        explanationEn:
          "Public does not mean licensed; declare code and data licenses.",
      },
      {
        questionAr: "أفضل اختبار لإصدارك البحثي قبل الإعلان؟",
        questionEn: "Best test of your research release before announcing?",
        optionsAr: [
          "قراءته بنفسك راضيًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "عدد نجوم المستودع، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "نسخ نظيف واتباع README حرفيًا كغريب",
          "طول README، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Reading it yourself satisfied, without any further checking or fair comparison",
          "Repository star count, because the number alone always suffices for judgment",
          "Fresh clone following the README literally as a stranger",
          "README length, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "اختبار الغريب يكشف كل خطوة ضمنية ناقصة قبل مئة قارئ.",
        explanationEn:
          "The stranger test exposes every missing implicit step before a hundred readers.",
      },
      {
        questionAr:
          "أرقام إعادة تشغيلك تختلف بعشرية عن المنشور بعتاد مختلف ومتوسطات متقاربة. الحكم؟",
        questionEn:
          "Your rerun numbers differ by a decimal on different hardware with close means. Judgment?",
        optionsAr: [
          "الورقة كاذبة قطعًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "الأرقام يجب أن تتطابق دائمًا حرفيًا، دون توثيق أو تحقق مستقل من النتيجة",
          "احذف كل شيء، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "اختلاف عتاد طبيعي؛ الاستنتاج ثابت بمتوسطات وفترات ثقة",
        ],
        optionsEn: [
          "The paper is certainly false, without any further checking or fair comparison",
          "Numbers must always match literally, without documentation or independent verification",
          "Delete everything, because the number alone always suffices for judgment",
          "Normal hardware variation; conclusion stable via means and intervals",
        ],
        answer: 3,
        explanationAr:
          "الهدف استنتاج يصل إليه غيرك بجهد معقول لا تطابق عشري مستحيل دائمًا.",
        explanationEn:
          "The goal is a conclusion others reach with reasonable effort, not always-impossible decimal identity.",
      },
    ],
  },
  {
    slug: "experiment-tracking-management",
    titleAr:
      "إدارة التجارب وتتبعها (Experiment Tracking & Management): من فوضى ملفات إلى سجل بحثي منظم",
    titleEn:
      "Experiment Tracking and Management: From File Chaos to an Organized Research Record",
    summaryAr:
      "بعد عشرين تجربة بلا تتبع، لن تعرف أي إعدادات صنعت أفضل نتيجة ولا لماذا فشلت أخرى. تتعلم من الصفر تتبع التجارب (Experiment Tracking) بأدوات مثل MLflow وWeights & Biases أو سجل بسيط منظم، وتسمية التجارب وإصداراتها، وإدارة ميزانية الحساب والوقت، واجتماع مراجعة أسبوعي مع نفسك أو فريقك، حتى يتحول عملك من محاولات متناثرة إلى تقدم متراكم قابل للتدقيق.",
    summaryEn:
      "After twenty untracked experiments, you will not know which settings made the best result or why another failed. From zero you learn experiment tracking with tools like MLflow and Weights & Biases or a simple organized log, experiment naming and versioning, compute and time budget management, and a weekly review with yourself or your team — turning scattered attempts into auditable cumulative progress.",
    duration: "75 دقيقة",
    source: "https://mlflow.org/docs/latest/tracking.html",
    prerequisitesAr: [
      "دروس التجربة العادلة والإحصاء وقابلية إعادة الإنتاج.",
      "مشروع بحثي جارٍ أو مخطط بتجارب متعددة.",
      "Git أساسي لتتبع إصدارات الكود.",
    ],
    prerequisitesEn: [
      "Fair experiment, statistics, and reproducibility lessons.",
      "An ongoing or planned research project with multiple experiments.",
      "Basic Git for code version tracking.",
    ],
    objectivesAr: [
      "تسجيل كل تجربة: إعدادات وبذرة وبيانات وكود ونتيجة وكلفة.",
      "استخدام أداة تتبع أو سجل منظم بسيط بلا إفراط أدوات.",
      "تسمية تجارب وإصدارات مفهومة بعد شهور لا بعد دقائق.",
      "إدارة ميزانية حساب ووقت وأولويات مصفوفة تجارب.",
      "مراجعة أسبوعية تحول السجل إلى قرارات تالية واضحة.",
    ],
    objectivesEn: [
      "Log every experiment: settings, seed, data, code, result, and cost.",
      "Use a tracking tool or simple organized log without tool excess.",
      "Name experiments and versions understandably months later, not minutes.",
      "Manage compute and time budgets and experiment-matrix priorities.",
      "Run a weekly review turning the log into clear next decisions.",
    ],
    explanationAr: [
      "تتبع التجارب (Experiment Tracking) هو تسجيل منظم لكل تشغيل: ما السؤال، ما الإعدادات والمعاملات الفائقة، ما نسخة البيانات والكود، ما البذرة، ما النتائج والمقاييس، ما الكلفة زمنًا وحسابًا، وما الاستنتاج. بدونه تتحول أسابيع العمل إلى ملفات بأسماء مثل final_v2_really وذاكرة تخونك عند كتابة الورقة أو سؤال مشرف. أدوات متخصصة مثل MLflow مفتوح المصدر وWeights & Biases تسجل تلقائيًا وترسم منحنيات وتقارن التشغيلات، لكن سجلًا بسيطًا منظمًا في ملف أو جدول بعناوين ثابتة خير من أداة قوية لا تستخدمها. ابدأ بالأبسط الذي تلتزم به فعلًا.",
      "تسمية التجارب فن صغير بعواقب كبيرة: اسم يضم التاريخ والسؤال والمتغير المغيّر، مثل 2026-12-30_diacritics_ablation_seed42، يفهم بعد شهور؛ واسم مثل test3 لا يعني شيئًا بعد يوم. اربط كل تجربة بنسخة كود محددة في Git برقم إيداع (Commit Hash)، ونسخة بيانات معرفة، وملف إعدادات محفوظ لا معاملات مكتوبة في سطر أوامر منسي. قاعدة: أي نتيجة ستذكرها في ورقة أو تقرير يجب أن تستطيع تتبعها من الرقم إلى التشغيل إلى الإعدادات إلى الكود والبيانات في دقائق.",
      "ميزانية الحساب والوقت مورد بحثي كالبيانات: قدّر كلفة كل تجربة قبل تشغيلها، ورتب مصفوفة التجارب بقيمة المعلومة مقابل الكلفة، وابدأ بتجارب صغيرة رخيصة تقتل التفسيرات البديلة الكبرى قبل التشغيلات الطويلة. راقب التشغيلات الطويلة بمنحنيات وسيطة وإيقاف مبكر عند فشل واضح، ولا تطلق عشر تجارب متوازية بلا سؤال لكل منها. باحث يدير ميزانيته ينجز بموارد صغيرة ما يهدره غيره بموارد ضخمة؛ والكلفة المعلنة بجانب النتائج جزء من أمانتك العلمية كما تعلمت في المقارنات العادلة.",
      "مراجعة أسبوعية قصيرة تحول السجل إلى تقدم: ما التجارب التي شغلتها وماذا تعلمت من كل منها بجملة؟ ما التفسيرات البديلة التي ماتت وما الباقي؟ ما التجربة التالية الأعلى قيمة معلومة؟ ما الذي يجب توثيقه أو حذفه أو أرشفته؟ اكتب المراجعة في دفتر بحثك بتاريخها؛ بعد شهر تصبح خريطة قراراتك وأساس قسم التجارب في ورقتك. البحث ماراثون قرارات صغيرة متراكمة، والتتبع والمراجعة هما ما يجعلان التراكم تقدمًا لا دورانًا في مكانك.",
    ],
    explanationEn: [
      "Experiment tracking is organized logging of every run: the question, settings and hyperparameters, data and code versions, seed, results and metrics, time and compute cost, and conclusion. Without it, weeks of work become files named final_v2_really and a memory betraying you at paper writing or a supervisor's question. Specialized tools like open-source MLflow and Weights & Biases log automatically, draw curves, and compare runs, but a simple organized log in a file or table with fixed columns beats a powerful tool you never use. Start with the simplest you will actually commit to.",
      "Experiment naming is a small art with large consequences: a name containing date, question, and changed variable, like 2026-12-30_diacritics_ablation_seed42, is understood months later; test3 means nothing after a day. Link every experiment to a specific Git commit hash, a defined data version, and a saved config file, not parameters typed in a forgotten command line. Rule: any result you will mention in a paper or report must be traceable from number to run to settings to code and data within minutes.",
      "Compute and time budgets are research resources like data: estimate each experiment's cost before running, order the experiment matrix by information value against cost, and start with cheap miniature experiments killing major alternative explanations before long runs. Monitor long runs with intermediate curves and early stopping on clear failure, and never launch ten parallel experiments without a question for each. A researcher managing budget achieves with small resources what others waste with huge ones; declared cost beside results is part of your scientific honesty, as learned in fair comparisons.",
      "A short weekly review turns the log into progress: which experiments ran and what did each teach in one sentence? Which alternative explanations died and which remain? What is the next highest-information experiment? What needs documenting, deleting, or archiving? Write the review dated in your research notebook; after a month it becomes your decision map and the basis of your paper's experiments section. Research is a marathon of accumulating small decisions, and tracking with review is what makes accumulation progress rather than circling in place.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: سجل تجارب بسيط يعمل اليوم",
          en: "From zero: a simple experiment log that works today",
        },
        paragraphs: {
          ar: [
            "ابدأ بسجل تجارب في ملف بيانات منظم: كل صف تجربة بأعمدة ثابتة — معرف، تاريخ، سؤال، متغير مغيّر، بذرة، نسخة كود، نتيجة، كلفة، استنتاج. الكود التالي يبني سجلًا صغيرًا ويضيف تجارب ويستعلم عن الأفضل ويلخص الكلفة الكلية. هذا النموذج البسيط، ملتزمًا به بصدق، يتفوق على أداة متقدمة مهجورة؛ وعندما يكبر مشروعك تنتقل بنفس الحقول إلى MLflow أو غيره دون فقدان عاداتك.",
            "قاعدة التسجيل الفوري: سجل التجربة عند إطلاقها لا عند نجاحها، وحدّث نتيجتها واستنتاجها عند انتهائها في اليوم نفسه. تجربة فاشلة غير مسجلة ستعيدها بعد شهر؛ وتجربة ناجحة غير مسجلة لن تستطيع إعادة إنتاجها ولا الدفاع عنها. السجل ذاكرة مشروعك الخارجية؛ عامله بجدية الكود نفسه.",
          ],
          en: [
            "Start with an experiment log in a structured data file: each row an experiment with fixed columns — ID, date, question, changed variable, seed, code version, result, cost, conclusion. The code below builds a small log, adds experiments, queries the best, and totals cost. This simple model, honestly maintained, beats an abandoned advanced tool; when your project grows you move the same fields to MLflow or similar without losing your habits.",
            "Immediate logging rule: log the experiment at launch, not at success, and update its result and conclusion the day it finishes. An unlogged failed experiment will be repeated in a month; an unlogged successful one cannot be reproduced or defended. The log is your project's external memory; treat it with the same seriousness as code.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سجل تجارب بسيط: إضافة واستعلام وكلفة كلية\nlog = []\ndef add(exp_id, variable, seed, acc, minutes, conclusion):\n    log.append({"id": exp_id, "var": variable, "seed": seed,\n                "acc": acc, "min": minutes, "conclusion": conclusion})\nadd("exp01", "baseline LM", 42, 86.4, 30, "خط أساس قوي")\nadd("exp02", "+diacritics", 42, 90.1, 32, "التشكيل يساعد")\nadd("exp03", "+diacritics", 7, 89.3, 31, "ثابت عبر بذرة أخرى")\nadd("exp04", "+extra data only", 42, 87.0, 45, "مساهمة محدودة بكلفة أعلى")\nbest = max(log, key=lambda e: e["acc"])  # أفضل تجربة مسجلة\nprint(f"experiments={len(log)} total_minutes={sum(e[\'min\'] for e in log)}")\nprint("best:", best["id"], best["var"], best["acc"], "-", best["conclusion"])',
          explanation: {
            ar: "شرح سطرًا سطرًا: قائمة سجل ودالة إضافة بحقول ثابتة، أربع تجارب موثقة باستنتاجات، ثم أفضل تجربة وكلفة كلية. لاحظ أن كل صف يحكي قصة قرار، لا رقمًا معزولًا؛ هذا ما يجعل السجل أداة تفكير لا أرشيف أرقام.",
            en: "Line by line: a log list and add function with fixed fields, four documented experiments with conclusions, then best experiment and total cost. Notice each row tells a decision story, not an isolated number; that makes the log a thinking tool, not a number archive.",
          },
          expectedOutput:
            "experiments=4 total_minutes=138\nbest: exp02 +diacritics 90.1 - التشكيل يساعد",
        },
      },
      {
        title: {
          ar: "أدوات التتبع: MLflow وWeights & Biases بلا إفراط",
          en: "Tracking tools: MLflow and Weights & Biases without excess",
        },
        paragraphs: {
          ar: [
            "عندما تتجاوز تجاربك عشرات التشغيلات بمنحنيات تدريب ومقاييس متعددة، أداة تتبع متخصصة تستحق وقتها. MLflow مفتوح المصدر يعمل محليًا أو على خادمك، يسجل معاملات ومقاييس وملفات لكل تشغيل ويقارنها بواجهة ويب. Weights & Biases خدمة سحابية غنية بالرسوم والتقارير والتعاون. كلتاهما تتكامل مع أطر التعلم العميق بسطور قليلة. اختر بمعايير: خصوصية بياناتك، عمل دون اتصال، تعاون فريق، وكلفة. والأهم: الأداة تسجل ما تخبرها به؛ حقول السؤال والاستنتاج والكلفة قراراتك أنت لا تولدها الأداة.",
            "احذر إفراط الأدوات: أسبوع في إعداد منصة تتبع معقدة لمشروع بعشر تجارب هدر. ابدأ بسجل بسيط، وانتقل عند ألم حقيقي موثق: مقارنات صعبة، منحنيات كثيرة، فريق متعدد. ومهما كانت الأداة، احفظ إعدادات كل تشغيل ونسخة كوده وبياناته وبذرته، وصدّر ملخصات دورية إلى دفترك حتى لا يرتهن تاريخ مشروعك بخدمة خارجية وحدها.",
          ],
          en: [
            "When experiments exceed dozens of runs with training curves and multiple metrics, a specialized tracking tool earns its time. Open-source MLflow runs locally or on your server, logging parameters, metrics, and files per run and comparing them in a web interface. Weights & Biases is a cloud service rich in charts, reports, and collaboration. Both integrate with deep-learning frameworks in a few lines. Choose by criteria: data privacy, offline work, team collaboration, and cost. Most importantly, the tool logs what you tell it; question, conclusion, and cost fields are your decisions, not generated by the tool.",
            "Beware tool excess: a week setting up a complex tracking platform for a ten-experiment project is waste. Start with a simple log and migrate at documented real pain: hard comparisons, many curves, multiple team members. Whatever the tool, save every run's settings, code and data versions, and seed, and export periodic summaries to your notebook so your project history is never hostage to an external service alone.",
          ],
        },
      },
      {
        title: {
          ar: "مراجعة أسبوعية وميزانية: تحويل السجل إلى قرارات",
          en: "Weekly review and budget: turning the log into decisions",
        },
        paragraphs: {
          ar: [
            "خصص ثلاثين دقيقة أسبوعيًا لمراجعة سجلك بأسئلة ثابتة: ماذا تعلمت هذا الأسبوع بجمل قصيرة؟ أي تفسير بديل مات؟ ما أكبر مجهول باقٍ؟ ما التجربة التالية الأعلى قيمة معلومة مقابل كلفتها؟ هل ميزانية الحساب والوقت على المسار؟ اكتب الإجابات مؤرخة في دفترك. هذه المراجعة تمنع انجراف التجارب العشوائية — تشغيل ما يخطر بالبال بدل ما يجيب عن السؤال — وهي الفرق بين مشروع يتقدم ومشروع يدور.",
            "إدارة الميزانية عمليًا: حدد سقف حساب ووقت للمرحلة، وقدّر كلفة مصفوفة تجاربك قبلها، ورتبها بقيمة المعلومة، واترك هامشًا للمفاجآت وإعادة التشغيل ببذور إضافية. تجربة طويلة بلا نقاط حفظ وسيطة مخاطرة؛ احفظ نماذج وسيطة ومنحنيات حتى لا يضيع عمل أيام بعطل واحد. الكود التالي نموذج مراجعة أسبوعية يحسب كلفة الأسبوع وأفضل تقدم ويطبع قالب قرارات.",
          ],
          en: [
            "Reserve thirty weekly minutes to review your log with fixed questions: what did I learn this week in short sentences? Which alternative explanation died? What is the biggest remaining unknown? What is the next highest information-value experiment against its cost? Are compute and time budgets on track? Write dated answers in your notebook. This review prevents random experiment drift — running whatever comes to mind instead of what answers the question — the difference between a progressing project and a circling one.",
            "Budget management practically: set a compute and time ceiling for the phase, estimate your experiment matrix cost beforehand, order by information value, and leave margin for surprises and extra-seed reruns. A long experiment without intermediate checkpoints is a risk; save intermediate models and curves so one failure does not lose days of work. The code below is a weekly-review model computing week cost and best progress and printing a decisions template.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# مراجعة أسبوعية: كلفة وتقدم وقالب قرارات\nweek = [("exp05", 89.8, 35), ("exp06", 90.4, 40), ("exp07", 88.9, 25)]  # معرف ودقة ودقائق\ntotal_min = sum(m for _, _, m in week)  # كلفة الأسبوع زمنيًا\nbest = max(week, key=lambda e: e[1])  # أفضل تجربة هذا الأسبوع\nprint(f"week experiments={len(week)} minutes={total_min} best={best[0]} acc={best[1]}")\nprint("learned: ... | alternative killed: ... | next experiment: ... | budget left: ...")',
          explanation: {
            ar: "شرح سطرًا سطرًا: تجارب الأسبوع بكلفها، مجموع زمني وأفضل نتيجة، وقالب أسئلة المراجعة. املأ القالب بجمل صادقة كل أسبوع؛ بعد شهر ستقرأ قصة تقدم مشروعك كاملة في صفحة واحدة.",
            en: "Line by line: the week's experiments with costs, time total and best result, and the review questions template. Fill the template with honest sentences weekly; after a month you will read your project's whole progress story on one page.",
          },
          expectedOutput:
            "week experiments=3 minutes=100 best=exp06 acc=90.4\nlearned: ... | alternative killed: ... | next experiment: ... | budget left: ...",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي تتبع يناسب مرحلتك؟",
          en: "Decision: which tracking fits your stage?",
        },
        headers: {
          ar: ["مرحلتك", "التتبع الأنسب", "لماذا"],
          en: ["Your stage", "Best tracking", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "مشروع أول بعشر تجارب",
              "سجل بسيط منظم بحقول ثابتة",
              "عادة الالتزام أهم من قوة الأداة",
            ],
            cellsEn: [
              "First project, ten experiments",
              "Simple organized log, fixed fields",
              "Commitment habit beats tool power",
            ],
          },
          {
            cellsAr: [
              "عشرات تشغيلات بمنحنيات",
              "MLflow محلي أو خدمة تتبع",
              "مقارنة ورسوم تلقائية توفر وقتًا",
            ],
            cellsEn: [
              "Dozens of runs with curves",
              "Local MLflow or tracking service",
              "Automatic comparison and charts save time",
            ],
          },
          {
            cellsAr: [
              "فريق متعدد الباحثين",
              "أداة تعاونية بسجل مشترك",
              "رؤية موحدة تمنع تكرار التجارب",
            ],
            cellsEn: [
              "Multi-researcher team",
              "Collaborative tool, shared log",
              "Unified view prevents duplicated experiments",
            ],
          },
          {
            cellsAr: [
              "بيانات حساسة أو بلا اتصال",
              "تتبع محلي على جهازك أو خادمك",
              "خصوصية وتحكم كاملان",
            ],
            cellsEn: [
              "Sensitive data or offline",
              "Local tracking on your machine/server",
              "Full privacy and control",
            ],
          },
          {
            cellsAr: [
              "قبل كتابة الورقة",
              "تصدير ملخص سجل كامل لدفترك",
              "أرقام الورقة تتتبع لمصادرها بدقائق",
            ],
            cellsEn: [
              "Before paper writing",
              "Export full log summary to notebook",
              "Paper numbers trace to sources in minutes",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجارب بلا سجل اعتمادًا على الذاكرة",
          en: "Mistake: experiments without a log, trusting memory",
        },
        body: {
          ar: "الذاكرة تخون بعد أسبوع. سجل عند الإطلاق وحدّث عند الانتهاء في اليوم نفسه، فشلًا ونجاحًا.",
          en: "Memory betrays after a week. Log at launch, update at finish the same day, failure and success.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسماء تجارب لا تعني شيئًا لاحقًا",
          en: "Mistake: experiment names meaning nothing later",
        },
        body: {
          ar: "test3 لغز بعد يوم. اسم بالتاريخ والسؤال والمتغير المغيّر يفهم بعد شهور.",
          en: "test3 is a riddle after a day. A name with date, question, and changed variable is understood months later.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إطلاق تجارب كثيرة بلا سؤال لكل منها",
          en: "Mistake: launching many experiments with no question each",
        },
        body: {
          ar: "حساب بلا سؤال هدر وانجراف. كل تجربة تقتل تفسيرًا بديلًا محددًا أو لا تشغلها.",
          en: "Compute without a question is waste and drift. Every experiment kills a specific alternative explanation or does not run.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سجل تجارب مشروعك",
          en: "Exercise: your project's experiment log",
        },
        prompt: {
          ar: "أنشئ سجل تجارب لمشروعك بالحقول الثابتة من الدرس، وسجل تجاربك السابقة ما أمكن تتبعه بصدق مع علامة على غير الموثق، وخطط تجاربك الثلاث التالية بأسماء مفهومة وكلف تقديرية وأسئلة محددة لكل منها.",
          en: "Create an experiment log for your project with the lesson's fixed fields, log past experiments as honestly traceable marking the undocumented, and plan your next three experiments with understandable names, estimated costs, and a specific question each.",
        },
        requirements: {
          ar: [
            "سجل بحقول كاملة وتجارب سابقة موثقة أو معلمة.",
            "ثلاث تجارب مخططة بأسماء وكلف وأسئلة.",
          ],
          en: [
            "Log with complete fields; past experiments documented or marked.",
            "Three planned experiments with names, costs, and questions.",
          ],
        },
        hint: {
          ar: "لا تخترع إعدادات ماضية نسيتها؛ علّمها غير موثقة بصدق.",
          en: "Do not invent forgotten past settings; mark them undocumented honestly.",
        },
        solution: {
          language: "markdown",
          code: "| id | date | question | variable | seed | code | acc | cost | conclusion |\n|---|---|---|---|---|---|---|---|---|\n| exp01 | 2026-12-30 | أثر التشكيل؟ | +diacritics | 42 | a1b2c3 | 90.1 | 32m | يساعد |\n",
          explanation: {
            ar: "سجل صادق الحقول ذاكرة مشروعك الخارجية القابلة للتدقيق.",
            en: "An honest-field log is your project's auditable external memory.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة أسبوعية وميزانية مرحلة",
          en: "Exercise: weekly review and phase budget",
        },
        prompt: {
          ar: "اكتب مراجعة أسبوعية لمشروعك: ما تعلمته، تفسير بديل مات، أكبر مجهول باقٍ، تجربة تالية أعلى قيمة معلومة. وقدّر ميزانية مرحلتك التالية: تجارب مصفوفة مرتبة بكلفها وسقف زمني وحسابي وهامش مفاجآت.",
          en: "Write a weekly review for your project: what you learned, an alternative explanation that died, biggest remaining unknown, next highest-information experiment. Estimate your next phase budget: matrix experiments ordered with costs, time and compute ceiling, and surprise margin.",
        },
        requirements: {
          ar: [
            "مراجعة بأربعة عناصر مكتوبة بجمل قصيرة.",
            "ميزانية مرتبة القيمة بسقف وهامش.",
          ],
          en: [
            "Review with four elements in short sentences.",
            "Value-ordered budget with ceiling and margin.",
          ],
        },
        hint: {
          ar: "التجربة التالية هي الأعلى معلومة مقابل كلفة لا الأمتع.",
          en: "The next experiment is highest information per cost, not most fun.",
        },
        solution: {
          language: "markdown",
          code: "# مراجعة أسبوعية\nتعلمت: ... | مات تفسير: ... | أكبر مجهول: ... | التالية: ...\nميزانية مرحلة: سقف .. ساعة حساب، مصفوفة مرتبة، هامش 20%\n",
          explanation: {
            ar: "مراجعة وميزانية مكتوبتان تحولان النشاط إلى تقدم متراكم.",
            en: "Written review and budget turn activity into cumulative progress.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سجل كل تجربة عند إطلاقها: سؤال وإعدادات وبذرة وكود ونتيجة وكلفة واستنتاج.",
      "اسم مفهوم بالتاريخ والمتغير، وربط بنسخة كود وبيانات محددة.",
      "ابدأ بأبسط تتبع تلتزم به؛ الأداة عند ألم حقيقي موثق.",
      "ميزانية حساب مرتبة بقيمة المعلومة وتجارب صغيرة أولًا.",
      "مراجعة أسبوعية مكتوبة تحول السجل إلى قرارات تالية.",
    ],
    takeawaysEn: [
      "Log every experiment at launch: question, settings, seed, code, result, cost, conclusion.",
      "Understandable name with date and variable, linked to specific code and data versions.",
      "Start with the simplest tracking you will maintain; tools at documented real pain.",
      "Compute budget ordered by information value, miniature experiments first.",
      "A written weekly review turns the log into next decisions.",
    ],
    glossary: [
      {
        term: "تتبع التجارب (Experiment Tracking)",
        definition: {
          ar: "تسجيل منظم لإعدادات كل تشغيل ونتائجه وكلفته واستنتاجه.",
          en: "Organized logging of every run's settings, results, cost, and conclusion.",
        },
      },
      {
        term: "رقم الإيداع (Commit Hash)",
        definition: {
          ar: "معرف نسخة الكود الدقيقة في Git المرتبطة بتجربة.",
          en: "The exact Git code-version identifier linked to an experiment.",
        },
      },
      {
        term: "ملف الإعدادات (Config File)",
        definition: {
          ar: "ملف يحفظ معاملات تجربة بدل كتابتها في أمر منسي.",
          en: "A file saving experiment parameters instead of a forgotten command.",
        },
      },
      {
        term: "قيمة المعلومة (Information Value)",
        definition: {
          ar: "ما تعلمه من تجربة مقابل كلفتها زمنًا وحسابًا.",
          en: "What an experiment teaches relative to its time and compute cost.",
        },
      },
      {
        term: "الإيقاف المبكر (Early Stopping)",
        definition: {
          ar: "إنهاء تدريب عند توقف التحسن توفيرًا ووقاية من فرط التخصيص.",
          en: "Ending training when improvement stops, saving cost and preventing overfitting.",
        },
      },
      {
        term: "المراجعة الأسبوعية (Weekly Review)",
        definition: {
          ar: "جلسة قرارات دورية من سجل التجارب والدفتر.",
          en: "A periodic decision session from the experiment log and notebook.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# حقول سجل تجربة واحدة لا تُنسى\nfields = ["سؤال", "متغير مغيّر", "بذرة", "نسخة كود", "نتيجة", "كلفة", "استنتاج"]\nprint(" | ".join(fields))\nprint("log at launch, update at finish, review weekly")',
    quiz: [
      {
        questionAr:
          "أفضل نتيجة عندك من تجربة قبل شهر ولا تعرف إعداداتها. الدرس؟",
        questionEn:
          "Your best result is from a month-old experiment whose settings you do not know. Lesson?",
        optionsAr: [
          "سجل عند الإطلاق بحقول ثابتة؛ الذاكرة ليست سجلًا",
          "النتيجة تكفي وحدها، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "خمّن الإعدادات، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "احذف النتيجة وانسها، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Log at launch with fixed fields; memory is not a log",
          "The result alone suffices, without any further checking or fair comparison",
          "Guess the settings, because the number alone always suffices for judgment",
          "Delete the result and forget it, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr: "نتيجة لا تتتبع لمصدرها لا يعاد إنتاجها ولا يدافع عنها.",
        explanationEn:
          "An untraceable result cannot be reproduced or defended.",
      },
      {
        questionAr: "مشروع أول بعشر تجارب بسيطة. تتبعك الأنسب؟",
        questionEn: "First project with ten simple experiments. Best tracking?",
        optionsAr: [
          "منصة معقدة بأسبوع إعداد، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "سجل بسيط منظم تلتزم به فعلًا",
          "لا تتبع حتى يكبر المشروع، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "لقطات شاشة متناثرة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Complex platform, a week of setup, without any further checking or fair comparison",
          "A simple organized log you actually maintain",
          "No tracking until the project grows, because the number alone always suffices for judgment",
          "Scattered screenshots, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "عادة الالتزام أهم من قوة الأداة في البداية.",
        explanationEn: "Commitment habit beats tool power at the start.",
      },
      {
        questionAr: "عشر تجارب متوازية بلا سؤال محدد لكل منها. الحكم؟",
        questionEn:
          "Ten parallel experiments with no specific question each. Judgment?",
        optionsAr: [
          "إنتاجية عالية، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "بحث استكشافي دائمًا مشروع، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "هدر حساب وانجراف؛ كل تجربة تقتل تفسيرًا بديلًا أو لا تشغل",
          "كلما زادت التجارب زاد العلم، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "High productivity, without any further checking or fair comparison",
          "Always legitimate exploration, because the number alone always suffices for judgment",
          "Compute waste and drift; every experiment kills an alternative or does not run",
          "More experiments always means more science, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "قيمة المعلومة مقابل الكلفة ترتب مصفوفة تجاربك.",
        explanationEn:
          "Information value against cost orders your experiment matrix.",
      },
      {
        questionAr: "اسم تجربة يفهم بعد ستة أشهر؟",
        questionEn: "An experiment name understood after six months?",
        optionsAr: [
          "test3، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "final_really2، مهما كانت البيانات أو السياق أو الكلفة",
          "new_run، دون توثيق أو تحقق مستقل من النتيجة",
          "2026-12-30_diacritics_ablation_seed42",
        ],
        optionsEn: [
          "test3, without any further checking or fair comparison",
          "final_really2, whatever the data, context, or cost may be",
          "new_run, without documentation or independent verification",
          "2026-12-30_diacritics_ablation_seed42",
        ],
        answer: 3,
        explanationAr: "تاريخ وسؤال ومتغير وبذرة في الاسم ذاكرة فورية.",
        explanationEn:
          "Date, question, variable, and seed in the name are instant memory.",
      },
    ],
  },
  {
    slug: "negative-results-debugging-research-unit-project",
    titleAr:
      "النتائج السلبية وتصحيح مسار البحث (Negative Results & Debugging Research): عندما لا تعمل الفكرة، ومشروع الوحدة الثانية",
    titleEn:
      "Negative Results and Debugging Research: When the Idea Does Not Work, plus the Unit 2 Project",
    summaryAr:
      "أغلب أفكار البحث لا تعمل كما توقع صاحبها، والفرق بين باحث وآخر ما يفعله عندها. تتعلم من الصفر تشخيص فشل التجربة: خطأ تنفيذ أم بيانات أم فرضية خاطئة، وتصحيح أخطاء النماذج بفحوص صغيرة، وقيمة النتيجة السلبية الموثقة ونشرها، ومتى تصر ومتى تغير السؤال. وتختم بمشروع الوحدة الثانية: تجربة عادلة كاملة بخطوط أساس واستئصال وإحصاء وسجل وقابلية إعادة إنتاج.",
    summaryEn:
      "Most research ideas do not work as their owners expected; the difference between researchers is what they do then. From zero you learn diagnosing experiment failure — implementation bug, data problem, or wrong hypothesis — debugging models with small checks, the value of documented negative results and publishing them, and when to persist versus change the question. You finish with the Unit 2 project: a complete fair experiment with baselines, ablation, statistics, log, and reproducibility.",
    duration: "85 دقيقة",
    source: "https://karpathy.github.io/2019/04/25/recipe/",
    prerequisitesAr: [
      "الوحدة الثانية: خطوط أساس ومقاييس وإحصاء وإعادة إنتاج وتتبع.",
      "سؤال مشروع الوحدة الأولى جاهزًا للتجربة.",
      "صبر على فشل متوقع؛ هذا الدرس يفترضه طبيعيًا.",
    ],
    prerequisitesEn: [
      "Unit 2: baselines, metrics, statistics, reproducibility, tracking.",
      "Your Unit 1 project question ready for experimentation.",
      "Patience with expected failure; this lesson assumes it is normal.",
    ],
    objectivesAr: [
      "تشخيص فشل تجربة: تنفيذ أو بيانات أو مقياس أو فرضية.",
      "فحوص تصحيح صغيرة: فرط تخصيص عينة صغيرة وخط أساس تافه.",
      "توثيق نتيجة سلبية بحيث توفر جهد غيرك وتفيد مجالك.",
      "قرار إصرار أو تغيير سؤال بمعايير لا بانفعال.",
      "إنجاز مشروع الوحدة: تجربة عادلة كاملة موثقة قابلة لإعادة الإنتاج.",
    ],
    objectivesEn: [
      "Diagnose experiment failure: implementation, data, metric, or hypothesis.",
      "Small debugging checks: overfit a tiny sample, trivial baseline.",
      "Document a negative result so it saves others' effort and serves your field.",
      "Decide persistence versus changing question by criteria, not emotion.",
      "Complete the unit project: a full fair documented reproducible experiment.",
    ],
    explanationAr: [
      "عندما تفشل تجربة، أربعة مشتبهين بالترتيب: خطأ تنفيذ (Implementation Bug) في الكود، مشكلة بيانات (Data Problem) كتسرب أو وسوم خاطئة أو تقسيم معيب، مقياس لا يقيس سؤالك، أو فرضية خاطئة فعلًا. المبتدئ يقفز للأخير يائسًا أو ينكره مكابرًا؛ الباحث يفحص بالترتيب من الأرخص. فحوص صغيرة قوية: درّب على عينة صغيرة جدًا حتى فرط التخصيص الكامل — نموذج لا يحفظ عشر أمثلة به خطأ تنفيذ أو تعلم؛ قارن بخط أساس تافه — نتيجة أسوأ من الأغلبية صراخ خطأ؛ افحص أمثلة يدويًا — وسوم ومدخلات ومخرجات بعينك لا بأرقام مجمعة فقط.",
      "تصحيح أخطاء البحث (Debugging Research) منهج لا حدس متناثر: غيّر شيئًا واحدًا كل مرة، وبسّط حتى يعمل ثم أضف تعقيدًا واحدًا كل مرة، وسجل كل فحص ونتيجته في سجل تجاربك. راقب منحنيات التدريب والتحقق: خسارة لا تنخفض مشكلة تعلم أو معدل تعلم، وفجوة ضخمة بين تدريب وتحقق فرط تخصيص أو تسرب توزيع، وأداء تحقق يتدهور بينما تدريب يتحسن إشارة إيقاف مبكر. كثير من «الفرضيات الفاشلة» أخطاء معالجة نص عربي: تطبيع حروف، تشكيل، ترميز، تقطيع كلمات — افحص خط أنابيب البيانات بعينك على أمثلة حقيقية قبل لوم الفكرة.",
      "النتيجة السلبية (Negative Result) الموثقة جيدًا معرفة حقيقية: فكرة معقولة اختبرت بعدالة ولم تعمل في نطاق محدد، بحدود واضحة. قيمتها توفير شهور على غيرك، وتحديد خريطة المجال، وأحيانًا اكتشاف أن السؤال نفسه يحتاج إعادة صياغة. لكن المجال يعاني انحياز نشر (Publication Bias) لصالح النتائج الإيجابية، فتختفي الطرق المسدودة ويعيدها كل قادم. قاوم بتوثيق نتائجك السلبية في دفترك وتقاريرك وأقسام حدود ورقتك، ونشرها حيث أمكن. نتيجة سلبية من تجربة عادلة قوية خير علميًا من نتيجة إيجابية من مقارنة ظالمة.",
      "متى تصر ومتى تغير السؤال؟ معايير لا انفعال: أصلح أخطاء التنفيذ والبيانات أولًا بفحوص موثقة؛ إن بقي الفشل بعد تجربة عادلة قوية وبذور متعددة، فالفرضية في نطاقها الحالي مدحوضة غالبًا. اسأل: هل توجد نسخة أضيق أو مشروطة من الفكرة تستحق اختبارًا واحدًا محددًا مسبقًا؟ هل كلفة الاستمرار مقابل قيمة المعلومة معقولة؟ هل سؤال مجاور أفتح وأهم؟ تغيير السؤال بعد دحض موثق نضج لا هزيمة؛ والإصرار الأعمى على فكرة مدحوضة هدر عمر. وثّق قرارك وأسبابه؛ خريطة طرقك المسدودة جزء من رصيدك البحثي.",
    ],
    explanationEn: [
      "When an experiment fails, four suspects in order: an implementation bug in code, a data problem like leakage, wrong labels, or flawed splits, a metric not measuring your question, or a genuinely wrong hypothesis. Beginners jump to the last in despair or deny it in pride; researchers check in order from cheapest. Powerful small checks: train on a tiny sample to complete overfitting — a model that cannot memorize ten examples has an implementation or learning bug; compare against a trivial baseline — worse than majority screams error; inspect examples manually — labels, inputs, and outputs with your eyes, not only aggregated numbers.",
      "Debugging research is method, not scattered intuition: change one thing at a time, simplify until it works then add one complexity at a time, and log every check and result in your experiment log. Watch training and validation curves: loss not decreasing is a learning or learning-rate problem, a huge train-validation gap is overfitting or distribution leakage, and validation degrading while training improves signals early stopping. Many 'failed hypotheses' are Arabic text-processing errors: letter normalization, diacritics, encoding, tokenization — inspect the data pipeline with your eyes on real examples before blaming the idea.",
      "A well-documented negative result is real knowledge: a reasonable idea tested fairly that did not work in a specified scope, with clear limits. Its value is saving others months, mapping the field, and sometimes revealing the question itself needs reformulation. But the field suffers publication bias toward positive results, so dead ends vanish and every newcomer repeats them. Resist by documenting your negative results in your notebook, reports, and paper limitation sections, publishing where possible. A negative result from a strong fair experiment is scientifically better than a positive result from an unfair comparison.",
      "When persist and when change the question? Criteria, not emotion: fix implementation and data errors first with documented checks; if failure remains after a strong fair experiment across seeds, the hypothesis in its current scope is likely refuted. Ask: is there a narrower or conditional version worth one pre-specified test? Is continuation cost reasonable against information value? Is a neighboring question more open and important? Changing the question after documented refutation is maturity, not defeat; blind persistence on a refuted idea wastes a life. Document your decision and reasons; your dead-end map is part of your research capital.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: فحوص تشخيص صغيرة قبل لوم الفرضية",
          en: "From zero: small diagnostic checks before blaming the hypothesis",
        },
        paragraphs: {
          ar: [
            "لنبنِ قائمة فحوص تشخيص عملية: (1) خط أساس تافه — هل تتفوق طريقتك على الأغلبية والعشوائي أصلًا؟ (2) فرط تخصيص عينة صغيرة — هل يحفظ النموذج عشر أمثلة بدقة كاملة؟ (3) فحص أمثلة يدوي — خمسة مدخلات ووسوم وتنبؤات بعينك. (4) سلامة تقسيمات وتسرب. (5) مقياس يطابق السؤال. الكود التالي يحاكي فحوصًا بأرقام افتراضية ويطبع حكم كل فحص وخطوته التالية. فحص يفشل يوقفك عنده؛ لا معنى لتفسير فرضية فوق خط أنابيب مكسور.",
            "رتب الفحوص من الأرخص والأكثر كشفًا، وسجل نتائجها في سجل تجاربك كتجارب تشخيصية رسمية. كثير من أسابيع الضياع تنتهي بفحص عشر دقائق كان يجب أن يكون أولًا: وسوم مقلوبة، تطبيع عربي يحذف حروفًا، تقسيم يخلط المستقبل بالماضي. التشخيص المنضبط مهارة باحث محترف لا اعتراف ضعف.",
          ],
          en: [
            "Build a practical diagnostic checklist: (1) trivial baseline — does your method beat majority and random at all? (2) tiny-sample overfit — can the model memorize ten examples perfectly? (3) manual example inspection — five inputs, labels, and predictions with your eyes. (4) split and leakage integrity. (5) metric matching the question. The code below simulates checks with hypothetical numbers, printing each check's verdict and next step. A failing check stops you there; interpreting a hypothesis atop a broken pipeline is meaningless.",
            "Order checks cheapest and most revealing first, logging results in your experiment log as formal diagnostic experiments. Many lost weeks end with a ten-minute check that should have been first: flipped labels, Arabic normalization deleting letters, a split mixing future with past. Disciplined diagnosis is a professional researcher skill, not an admission of weakness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحوص تشخيص قبل لوم الفرضية: أرقام افتراضية تعليمية\nchecks = [\n    ("trivial baseline", 54, 86, "طريقتك تتفوق على الأغلبية: خط الأنابيب حي"),\n    ("tiny-sample overfit", 100, 100, "يحفظ عشر أمثلة: التنفيذ يتعلم"),\n    ("manual examples", 5, 5, "وسوم ومدخلات سليمة بعينك"),\n    ("leakage check", 0, 0, "لا تكرار بين تدريب واختبار"),\n]\nfor name, expected, got, verdict in checks:\n    status = "PASS" if got >= expected else "FAIL"\n    print(f"{status} {name}: {verdict}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: قائمة فحوص بقيم متوقعة ومحققة وأحكام، وطباعة حالة كل فحص. فحوص ناجحة كلها مع فشل الفرضية تعني نتيجة سلبية حقيقية تستحق التوثيق؛ فحص فاشل يعني أصلح خط الأنابيب قبل أي استنتاج.",
            en: "Line by line: a checklist with expected and achieved values and verdicts, printing each check's status. All checks passing with hypothesis failure means a real negative result worth documenting; a failing check means fix the pipeline before any conclusion.",
          },
          expectedOutput:
            "PASS trivial baseline: طريقتك تتفوق على الأغلبية: خط الأنابيب حي\nPASS tiny-sample overfit: يحفظ عشر أمثلة: التنفيذ يتعلم\nPASS manual examples: وسوم ومدخلات سليمة بعينك\nPASS leakage check: لا تكرار بين تدريب واختبار",
        },
      },
      {
        title: {
          ar: "توثيق نتيجة سلبية بحيث تفيد غيرك",
          en: "Documenting a negative result so it benefits others",
        },
        paragraphs: {
          ar: [
            "نتيجة سلبية مفيدة توثق كإيجابية تمامًا: سؤال وفرضية معلنة، خطوط أساس قوية، استئصال، بذور متعددة وفترات ثقة، حدود النطاق الذي دُحضت فيه الفكرة، وما لم يُختبر بعد. صياغتها الأمينة: «في نطاق كذا وببيانات كذا لم يحسّن التشكيل الدقة (فرق كذا، فترة ثقة كذا)، خلافًا لتوقعنا» لا «التشكيل لا يفيد أبدًا». تحديد النطاق يحمي من تعميم دحض ضيق، ويترك أبوابًا مشروطة مفتوحة بصدق لبحث لاحق.",
            "انشر نتائجك السلبية حيث تستطيع: قسم حدود ومناقشة في ورقتك، تقرير تقني، مدونة بحثية، أو ورقة نتائج سلبية في ورش متخصصة. كل طريق مسدود موثق يوفر على باحث عربي آخر شهورًا قد لا يملك موارد إهدارها. سمعتك كباحث أمين يوثق فشله كما نجاحه أثمن طويلًا من ادعاء انتصارات منتقاة؛ المجتمع يثق بمن يريه الخريطة كاملة.",
          ],
          en: [
            "A useful negative result is documented exactly like a positive one: declared question and hypothesis, strong baselines, ablation, multiple seeds and confidence intervals, the scope limits within which the idea was refuted, and what remains untested. Honest phrasing: 'in scope X with data Y, diacritics did not improve accuracy (difference D, interval I), contrary to our expectation', not 'diacritics never help'. Bounding scope protects against generalizing a narrow refutation and honestly leaves conditional doors open for later research.",
            "Publish negative results where you can: limitations and discussion sections in your paper, a technical report, a research blog, or negative-results workshops. Every documented dead end saves another Arabic researcher months they may not have resources to waste. Your reputation as an honest researcher documenting failure as success is worth more long-term than claimed selected victories; the community trusts who shows it the full map.",
          ],
        },
      },
      {
        title: {
          ar: "مشروع الوحدة الثانية: تجربة عادلة كاملة من السؤال إلى الإصدار",
          en: "Unit 2 project: a complete fair experiment from question to release",
        },
        paragraphs: {
          ar: [
            "مشروع الوحدة يحول سؤال مشروع الوحدة الأولى إلى تجربة كاملة: خطوط أساس متدرجة مضبوطة بعدالة، طريقتك أو متغيرك المدروس، استئصال لكل مكوّن، مقاييس مناسبة لكلفة الأخطاء مع تحليل شرائح، خمس بذور فأكثر بمتوسطات وفترات ثقة وحجم أثر، سجل تجارب كامل، وقائمة تحقق إعادة إنتاج بمستودع يعمل من نسخ نظيف. إن نجحت الفرضية أو دُحضت، منتجك تقرير تجربة أمين يصلح نواة قسم تجارب في ورقة.",
            "التقييم الذاتي بمئة نقطة: عدالة خطوط أساس وضبط 20، استئصال 15، مقاييس وشرائح 15، إحصاء بذور وفترات ثقة 20، سجل وتتبع 10، إعادة إنتاج وإصدار 10، تفسير صادق وحدود ونتائج سلبية 10. لا نقاط إضافية لأن النتيجة إيجابية؛ العلم يكافئ عدالة الاختبار لا اتجاه النتيجة. في الوحدة التالية ستحول هذا التقرير إلى كتابة ورقة وملصق وتقديم وتحكيم، فاحتفظ بكل أرقامك وسجلاتك منظمة.",
          ],
          en: [
            "The unit project turns your Unit 1 question into a complete experiment: graded baselines tuned fairly, your method or studied variable, ablation per component, metrics fitting error costs with slice analysis, five-plus seeds with means, confidence intervals, and effect size, a complete experiment log, and a reproducibility checklist with a repository working from a fresh clone. Whether the hypothesis succeeds or is refuted, your product is an honest experiment report fit as the core of a paper's experiments section.",
            "Self-assessment out of 100: baseline and tuning fairness 20, ablation 15, metrics and slices 15, seed statistics and intervals 20, log and tracking 10, reproducibility and release 10, honest interpretation with limits and negative results 10. No extra points because the result is positive; science rewards test fairness, not result direction. In the next unit you will turn this report into paper writing, poster, submission, and review, so keep all numbers and logs organized.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قائمة تقييم مشروع الوحدة الثانية بمئة نقطة\nrubric = {"عدالة خطوط أساس": 20, "استئصال": 15, "مقاييس وشرائح": 15,\n          "إحصاء بذور وفترات ثقة": 20, "سجل وتتبع": 10,\n          "إعادة إنتاج وإصدار": 10, "تفسير صادق وحدود": 10}\nprint("total:", sum(rubric.values()))\nfor item, points in rubric.items():\n    print(f"○ {item}: {points}")\nprint("note: لا نقاط لاتجاه النتيجة؛ العدالة هي المعيار")',
          explanation: {
            ar: "شرح سطرًا سطرًا: بنود تقييم ونقاطها ومجموعها مئة، وطباعة قائمة تحقق. مشروع يبلغ 85 فأكثر تجربة بحثية حقيقية مهما كان اتجاه نتيجتها، وأساس متين لكتابة الوحدة الثالثة.",
            en: "Line by line: rubric items, points, and total of one hundred, printing a checklist. A project reaching 85+ is a real research experiment whatever its result direction, and a solid foundation for Unit 3 writing.",
          },
          expectedOutput:
            "total: 100\n○ عدالة خطوط أساس: 20\n○ استئصال: 15\n○ مقاييس وشرائح: 15\n○ إحصاء بذور وفترات ثقة: 20\n○ سجل وتتبع: 10\n○ إعادة إنتاج وإصدار: 10\n○ تفسير صادق وحدود: 10\nnote: لا نقاط لاتجاه النتيجة؛ العدالة هي المعيار",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: فشل تجربتك من أين؟",
          en: "Decision: where does your experiment failure come from?",
        },
        headers: {
          ar: ["عرض", "مشتبه أول", "فحص حاسم"],
          en: ["Symptom", "First suspect", "Decisive check"],
        },
        rows: [
          {
            cellsAr: [
              "أسوأ من خط أساس تافه",
              "خطأ تنفيذ أو وسوم",
              "فحص أمثلة يدوي وفرط تخصيص عينة صغيرة",
            ],
            cellsEn: [
              "Worse than trivial baseline",
              "Implementation or label bug",
              "Manual examples and tiny-sample overfit",
            ],
          },
          {
            cellsAr: [
              "خسارة تدريب لا تنخفض",
              "تعلم أو معدل تعلم أو معالجة بيانات",
              "منحنيات وفحص خط أنابيب بعينك",
            ],
            cellsEn: [
              "Training loss not decreasing",
              "Learning, learning rate, or data processing",
              "Curves and eyeballing the pipeline",
            ],
          },
          {
            cellsAr: [
              "تدريب ممتاز وتحقق منهار",
              "فرط تخصيص أو اختلاف توزيع",
              "فجوة منحنيات وتحليل شرائح وتسرب",
            ],
            cellsEn: [
              "Great train, collapsed validation",
              "Overfitting or distribution shift",
              "Curve gap, slice analysis, leakage",
            ],
          },
          {
            cellsAr: [
              "كل الفحوص ناجحة وفرضية مدحوضة",
              "فرضية خاطئة في نطاقها",
              "بذور متعددة وتجربة عادلة قوية موثقة",
            ],
            cellsEn: [
              "All checks pass, hypothesis refuted",
              "Wrong hypothesis in its scope",
              "Multiple seeds and documented strong fair experiment",
            ],
          },
          {
            cellsAr: [
              "نتيجة تتقلب بعنف بين بذور",
              "انتشار عالٍ وبيانات صغيرة",
              "بذور أكثر وفترات ثقة وقوة إحصائية",
            ],
            cellsEn: [
              "Wildly swinging results across seeds",
              "High spread, small data",
              "More seeds, intervals, statistical power",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوم الفرضية قبل فحص خط الأنابيب",
          en: "Mistake: blaming the hypothesis before checking the pipeline",
        },
        body: {
          ar: "وسوم مقلوبة أو تطبيع عربي مكسور يقلد فشل فرضية. فحوص صغيرة رخيصة أولًا بالترتيب دائمًا.",
          en: "Flipped labels or broken Arabic normalization mimic hypothesis failure. Cheap small checks first, always in order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء نتيجة سلبية من تجربة عادلة",
          en: "Mistake: hiding a negative result from a fair experiment",
        },
        body: {
          ar: "إخفاؤها يهدر جهد غيرك ويشوه خريطة المجال. وثّقها بنطاقها وحدودها وانشرها حيث تستطيع.",
          en: "Hiding it wastes others' effort and distorts the field map. Document it with scope and limits; publish where you can.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصرار أعمى أو هروب انفعالي",
          en: "Mistake: blind persistence or emotional flight",
        },
        body: {
          ar: "قرار الاستمرار بمعايير: فحوص موثقة وكلفة معلومة ونسخة مشروطة محددة مسبقًا، لا كبرياء ولا يأس.",
          en: "Continuation decisions by criteria: documented checks, information cost, a pre-specified conditional version — not pride or despair.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تشخيص فشل موثق",
          en: "Exercise: documented failure diagnosis",
        },
        prompt: {
          ar: "خذ تجربة فاشلة أو محبطة من عملك أو افترض واحدة، ونفّذ فحوص التشخيص الخمسة بالترتيب موثقًا نتيجة كل فحص، وحدد المشتبه الأرجح وخطوة الإصلاح أو إعادة التصميم التالية بمعيار نجاح معلن.",
          en: "Take a failed or frustrating experiment from your work or hypothesize one, run the five diagnostic checks in order documenting each result, and identify the likeliest suspect and next fix or redesign step with a declared success criterion.",
        },
        requirements: {
          ar: [
            "فحوص خمسة موثقة النتائج بالترتيب.",
            "مشتبه أرجح وخطوة تالية بمعيار معلن.",
          ],
          en: [
            "Five checks with documented results in order.",
            "Likeliest suspect and next step with declared criterion.",
          ],
        },
        hint: {
          ar: "أرخص فحص أكثر كشفًا أولًا؛ لا تقفز للفرضية.",
          en: "Cheapest most revealing check first; do not jump to the hypothesis.",
        },
        solution: {
          language: "markdown",
          code: "# تشخيص فشل\n1 خط أساس تافه: .. 2 عينة صغيرة: .. 3 أمثلة يدوية: ..\n4 تسرب: .. 5 مقياس: .. | المشتبه: .. | التالية بمعيار: ..\n",
          explanation: {
            ar: "تشخيص مرتب موثق يحول الإحباط إلى معلومة قابلة للتصرف.",
            en: "Ordered documented diagnosis turns frustration into actionable information.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير نتيجة سلبية أمين",
          en: "Exercise: an honest negative-result report",
        },
        prompt: {
          ar: "اكتب تقرير نتيجة سلبية من مشروعك أو سيناريو افتراضي موثق الأرقام: سؤال وفرضية معلنة، تجربة عادلة بخطوط أساس وبذور وفترات ثقة، نتيجة بنطاق دحضها وحدودها، وما لم يُختبر، ودرس للمجال. صفحة واحدة كثيفة صادقة.",
          en: "Write a negative-result report from your project or a documented hypothetical scenario: declared question and hypothesis, fair experiment with baselines, seeds, and intervals, result with refutation scope and limits, what remains untested, and a lesson for the field. One dense honest page.",
        },
        requirements: {
          ar: [
            "تقرير كامل العناصر بنطاق وحدود صريحة.",
            "لا تعميم دحض ضيق على كل النطاقات.",
          ],
          en: [
            "Complete report with explicit scope and limits.",
            "No generalizing a narrow refutation to all scopes.",
          ],
        },
        hint: {
          ar: "صِف ما دُحض بالضبط، لا ما تتمنى أو تخشى.",
          en: "Describe exactly what was refuted, not what you wish or fear.",
        },
        solution: {
          language: "markdown",
          code: "# نتيجة سلبية موثقة\nسؤال/فرضية: .. | تجربة عادلة: .. | نتيجة وفترة ثقة: ..\nنطاق الدحض وحدوده: .. | لم يُختبر: .. | درس للمجال: ..\n",
          explanation: {
            ar: "تقرير سلبي أمين مساهمة بحثية حقيقية توفر جهد المجتمع.",
            en: "An honest negative report is a real research contribution saving the community effort.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فحص بالترتيب: تنفيذ، بيانات، مقياس، ثم فرضية أخيرًا.",
      "فحوص صغيرة حاسمة: خط أساس تافه وعينة صغيرة وأمثلة يدوية.",
      "نتيجة سلبية موثقة بنطاقها معرفة توفر جهد غيرك.",
      "إصرار أو تغيير سؤال بمعايير موثقة لا كبرياء ولا يأس.",
      "مشروع الوحدة: تجربة عادلة كاملة، والعدالة لا اتجاه النتيجة هي المعيار.",
    ],
    takeawaysEn: [
      "Check in order: implementation, data, metric, then hypothesis last.",
      "Decisive small checks: trivial baseline, tiny sample, manual examples.",
      "A documented negative result with scope is knowledge saving others' effort.",
      "Persist or change question by documented criteria, not pride or despair.",
      "Unit project: a complete fair experiment; fairness, not result direction, is the criterion.",
    ],
    glossary: [
      {
        term: "النتيجة السلبية (Negative Result)",
        definition: {
          ar: "دحض موثق لفرضية معقولة بتجربة عادلة في نطاق محدد.",
          en: "Documented refutation of a reasonable hypothesis by fair experiment in a specified scope.",
        },
      },
      {
        term: "انحياز النشر (Publication Bias)",
        definition: {
          ar: "ميل المجال لنشر النتائج الإيجابية وإخفاء الطرق المسدودة.",
          en: "The field's tendency to publish positive results and hide dead ends.",
        },
      },
      {
        term: "فرط التخصيص (Overfitting)",
        definition: {
          ar: "حفظ بيانات التدريب بدل تعلم نمط يعمم لبيانات جديدة.",
          en: "Memorizing training data instead of learning a pattern generalizing to new data.",
        },
      },
      {
        term: "فحص العينة الصغيرة (Tiny-Sample Check)",
        definition: {
          ar: "تدريب على أمثلة قليلة حتى الحفظ لاختبار سلامة التنفيذ.",
          en: "Training on few examples to memorization to test implementation soundness.",
        },
      },
      {
        term: "خط أنابيب البيانات (Data Pipeline)",
        definition: {
          ar: "سلسلة معالجة البيانات من الخام إلى مدخلات النموذج.",
          en: "The data-processing chain from raw data to model inputs.",
        },
      },
      {
        term: "نطاق الدحض (Refutation Scope)",
        definition: {
          ar: "حدود السياق والبيانات التي ثبت فيها عدم عمل الفكرة.",
          en: "The context and data limits within which the idea was shown not to work.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ترتيب مشتبهي فشل التجربة\nsuspects = ["تنفيذ", "بيانات", "مقياس", "فرضية"]\nfor i, s in enumerate(suspects, 1):\n    print(i, "افحص:", s)\nprint("rule: الأرخص والأكثر كشفًا أولًا")',
    quiz: [
      {
        questionAr: "نتيجتك أسوأ من خط أساس الأغلبية. أول فحص؟",
        questionEn:
          "Your result is worse than the majority baseline. First check?",
        optionsAr: [
          "فحص تنفيذ ووسوم وأمثلة يدوية وعينة صغيرة",
          "إعلان دحض الفرضية، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "نشر النتيجة السلبية فورًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "تغيير المجال، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Check implementation, labels, manual examples, tiny sample",
          "Declare hypothesis refuted, without any further checking or fair comparison",
          "Publish the negative result immediately, because the number alone always suffices for judgment",
          "Change fields, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr: "أسوأ من التافه صراخ خطأ خط أنابيب قبل أي استنتاج علمي.",
        explanationEn:
          "Worse than trivial screams pipeline error before any scientific conclusion.",
      },
      {
        questionAr:
          "كل الفحوص ناجحة وتجربة عادلة ببذور متعددة تدحض فرضيتك. منتجك؟",
        questionEn:
          "All checks pass and a fair multi-seed experiment refutes your hypothesis. Your product?",
        optionsAr: [
          "فشل شخصي يخفى، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "نتيجة سلبية موثقة بنطاقها تفيد المجال وتوفر جهد غيرك",
          "إعادة حتى تنجح الفرضية، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "تغيير الأرقام، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Personal failure to hide, without any further checking or fair comparison",
          "A documented negative result with scope benefiting the field and saving others' effort",
          "Repeat until the hypothesis succeeds, because the number alone always suffices for judgment",
          "Change the numbers, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "دحض عادل موثق معرفة حقيقية لا هزيمة.",
        explanationEn:
          "Fair documented refutation is real knowledge, not defeat.",
      },
      {
        questionAr: "نموذج لا يستطيع حفظ عشر أمثلة تدريب. التشخيص الأرجح؟",
        questionEn:
          "A model cannot memorize ten training examples. Likeliest diagnosis?",
        optionsAr: [
          "فرضية عميقة خاطئة، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "بيانات اختبار صعبة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "خطأ تنفيذ أو تعلم أو معالجة بيانات",
          "المجال مستحيل، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Deep hypothesis wrong, without any further checking or fair comparison",
          "Hard test data, because the number alone always suffices for judgment",
          "Implementation, learning, or data-processing bug",
          "The field is impossible, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "فحص العينة الصغيرة يعزل سلامة التنفيذ والتعلم أولًا.",
        explanationEn:
          "The tiny-sample check isolates implementation and learning soundness first.",
      },
      {
        questionAr: "متى تغير سؤالك البحثي بنضج؟",
        questionEn: "When do you maturely change your research question?",
        optionsAr: [
          "عند أول فشل، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "لا تغيره أبدًا مهما حدث، دون توثيق أو تحقق مستقل من النتيجة",
          "عندما يملّك الموضوع يومًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "بعد فحوص موثقة ودحض عادل وكلفة استمرار تفوق قيمة المعلومة",
        ],
        optionsEn: [
          "At first failure, without any further checking or fair comparison",
          "Never change it whatever happens, without documentation or independent verification",
          "When the topic bores you one day, because the number alone always suffices for judgment",
          "After documented checks, fair refutation, and continuation cost exceeding information value",
        ],
        answer: 3,
        explanationAr: "قرار بمعايير موثقة لا انفعال كبرياء أو يأس.",
        explanationEn:
          "A decision by documented criteria, not pride or despair emotion.",
      },
    ],
  },
];
