import type { CourseLesson } from "@/data/course-types";

/** الوحدة الأولى: عقلية الباحث وقراءة الأدبيات — Unit 1: researcher mindset and reading the literature. */
export const aiResearchUnit1Lessons: CourseLesson[] = [
  {
    slug: "what-is-ai-research-research-loop",
    titleAr:
      "ما البحث العلمي في الذكاء الاصطناعي؟ (AI Research): حلقة البحث وعقلية الباحث من الصفر",
    titleEn:
      "What Is AI Research? The Research Loop and the Researcher Mindset from Zero",
    summaryAr:
      "البحث العلمي (Scientific Research) ليس قراءة أخبار التقنية ولا تجربة أدوات جديدة؛ إنه طرح سؤال لم تُعرف إجابته بعد، وتصميم تجربة عادلة تجيب عنه، ونشر النتيجة بحيث يستطيع غيرك التحقق منها. في هذا الدرس من الصفر المطلق تتعلم حلقة البحث (Research Loop) خطوة خطوة، والفرق بين الباحث والمهندس، وتبني أول دفتر بحث وتجربة صغيرة كاملة بيدك.",
    summaryEn:
      "Scientific research is not reading tech news or trying new tools; it is asking a question whose answer is not yet known, designing a fair experiment to answer it, and publishing the result so others can verify it. From absolute zero you learn the research loop step by step, how a researcher differs from an engineer, and you build your first research notebook and a complete small experiment by hand.",
    duration: "75 دقيقة",
    source: "https://arxiv.org/abs/1706.03762",
    prerequisitesAr: [
      "لا خلفية بحثية سابقة إطلاقًا: كل مصطلح يُشرح عند أول ظهوره بالعربية والإنجليزية.",
      "أساسيات Python بسيطة (قوائم ودوال وطباعة) أو الاستعداد لتعلمها من الأمثلة المشروحة سطرًا سطرًا.",
      "فضول حقيقي تجاه سؤال واحد في الذكاء الاصطناعي يهمك شخصيًا.",
    ],
    prerequisitesEn: [
      "No research background at all: every term is explained in Arabic and English at first use.",
      "Basic Python (lists, functions, printing), or willingness to learn it from the line-by-line examples.",
      "Genuine curiosity about one AI question that matters to you personally.",
    ],
    objectivesAr: [
      "تعريف البحث العلمي (Scientific Research) وتمييزه عن الهندسة (Engineering) والتطوير (Development).",
      "رسم حلقة البحث (Research Loop) بمراحلها الست وشرح دور كل مرحلة.",
      "التمييز بين سؤال بحثي (Research Question) وفرضية قابلة للاختبار (Testable Hypothesis) وادعاء (Claim).",
      "بناء دفتر بحث (Research Notebook) منظم يوثق الأسئلة والتجارب والنتائج السلبية.",
      "تنفيذ تجربة بحثية صغيرة كاملة: سؤال، خط أساس، قياس، وتفسير صادق للنتيجة.",
    ],
    objectivesEn: [
      "Define scientific research and distinguish it from engineering and development.",
      "Draw the six-stage research loop and explain each stage's role.",
      "Distinguish a research question, a testable hypothesis, and a claim.",
      "Build an organized research notebook documenting questions, experiments, and negative results.",
      "Run a complete miniature research experiment: question, baseline, measurement, honest interpretation.",
    ],
    explanationAr: [
      "تخيل أنك تسأل: «هل يفهم النموذج اللغوي العربية الفصحى أفضل من اللهجات؟» لا أحد يعرف الإجابة الدقيقة لنموذج معين وبيانات معينة حتى يقيسها. البحث العلمي (Scientific Research) هو بالضبط هذا: إنتاج معرفة جديدة موثوقة عن سؤال لم تكن إجابته معروفة، بطريقة يستطيع غيرك فحصها وتكرارها والاعتراض عليها. لاحظ الكلمات الثلاث: جديدة، فإعادة تنفيذ ما هو معروف تدريب ممتاز لكنه ليس بحثًا بعد؛ موثوقة، فالنتيجة الواحدة الصدفة ليست معرفة؛ وقابلة للفحص، فالادعاء الذي لا يستطيع أحد التحقق منه رأي لا نتيجة علمية. في الذكاء الاصطناعي (Artificial Intelligence, AI) تتغير الأدوات كل شهر، لكن هذه القواعد ثابتة منذ قرون، وهي ما يميز الباحث عن مستخدم الأدوات.",
      "حلقة البحث (Research Loop) هي دورة تتكرر طوال حياة الباحث: (1) ملاحظة وسؤال (Observation & Question): شيء يثير فضولك أو يفشل أمامك. (2) مراجعة الأدبيات (Literature Review): ماذا يعرف العالم قبلك؟ حتى لا تعيد اختراع العجلة. (3) فرضية (Hypothesis): إجابة مقترحة قابلة لأن تكون خاطئة، مثل «التدريب على نصوص مشكّلة يرفع دقة النموذج في فهم العربية». (4) تجربة (Experiment): اختبار عادل يقارن فرضيتك بخط أساس (Baseline) قوي. (5) تحليل (Analysis): أرقام مع عدم يقينها، لا رقم وحيد مبهر. (6) كتابة ونشر (Writing & Publishing): تحويل ما تعلمته إلى ورقة أو تقرير يقرأه غيرك وينقده، ثم تولد أسئلة جديدة وتبدأ الحلقة من جديد. كل درس في هذا الكورس يعمّق مرحلة من هذه الحلقة.",
      "الفرق بين الباحث (Researcher) والمهندس (Engineer) ليس في الذكاء بل في السؤال. المهندس يسأل: «كيف أبني منتجًا يعمل بموثوقية وتكلفة مقبولة؟» ونجاحه أن يعمل النظام. الباحث يسأل: «لماذا يعمل هذا؟ ومتى يفشل؟ وهل توجد طريقة أفضل لم يجربها أحد؟» ونجاحه أن تصبح المعرفة البشرية أكبر، حتى لو كانت النتيجة «الفكرة لا تعمل». لهذا يحتفل الباحث بالنتيجة السلبية (Negative Result) الموثقة جيدًا: إنها توفر على آلاف غيره إضاعة شهور في الطريق نفسه. كثيرون يعملون في الدورين معًا، والمهندس الذي يفكر كباحث يبني منتجات أعمق، والباحث الذي يفكر كمهندس يكتب كودًا يعمل فعلًا.",
      "عقلية الباحث (Researcher Mindset) تُبنى بعادات صغيرة يومية لا بموهبة غامضة. أولها الشك المنظم (Organized Skepticism): لا تصدق ادعاءً — حتى ادعاءك — دون دليل، واسأل دائمًا «ما الدليل؟ وهل قورن بخط أساس عادل؟». ثانيها التوثيق الفوري: دفتر بحث (Research Notebook) تكتب فيه كل فكرة وتجربة ونتيجة في يومها، لأن الذاكرة تكذب بعد أسبوع. ثالثها الصبر على الغموض: أسابيع من التجارب الفاشلة طبيعية لا علامة فشل شخصي. رابعها القراءة المستمرة: ورقة واحدة أسبوعيًا بتركيز تبني حدسًا لا تبنيه مئة منشورات سريعة. في هذا الدرس تبدأ أول عادة عمليًا: دفتر بحث وتجربة صغيرة كاملة من السؤال إلى التفسير.",
    ],
    explanationEn: [
      "Imagine asking: 'Does this language model understand Modern Standard Arabic better than dialects?' Nobody knows the precise answer for a given model and dataset until someone measures it. Scientific research is exactly that: producing new, trustworthy knowledge about a question whose answer was unknown, in a way others can check, repeat, and challenge. Note the three words: new — reimplementing what is known is excellent training but not yet research; trustworthy — one lucky run is not knowledge; and checkable — a claim nobody can verify is an opinion, not a scientific result. In artificial intelligence (AI) tools change monthly, but these rules are centuries old, and they are what separate a researcher from a tool user.",
      "The research loop is a cycle repeated throughout a researcher's life: (1) observation and question — something intrigues you or fails in front of you. (2) Literature review — what does the world already know, so you do not reinvent the wheel. (3) Hypothesis — a proposed answer that could be wrong, such as 'training on diacritized text raises Arabic understanding accuracy'. (4) Experiment — a fair test comparing your idea against a strong baseline. (5) Analysis — numbers with their uncertainty, not one flashy figure. (6) Writing and publishing — turning what you learned into a paper or report others read and critique, which spawns new questions and restarts the loop. Every lesson in this course deepens one stage of this loop.",
      "The difference between a researcher and an engineer is not intelligence but the question. An engineer asks: 'How do I build a product that works reliably at acceptable cost?' and succeeds when the system works. A researcher asks: 'Why does this work? When does it fail? Is there a better way nobody has tried?' and succeeds when human knowledge grows — even if the result is 'the idea does not work'. That is why researchers value a well-documented negative result: it saves thousands of others months down the same dead end. Many people do both roles; an engineer who thinks like a researcher builds deeper products, and a researcher who thinks like an engineer writes code that actually runs.",
      "The researcher mindset is built from small daily habits, not mysterious talent. First, organized skepticism: believe no claim — even your own — without evidence, and always ask 'what is the evidence, and was it compared against a fair baseline?'. Second, immediate documentation: a research notebook where every idea, experiment, and result is written the same day, because memory lies after a week. Third, patience with ambiguity: weeks of failed experiments are normal, not personal failure. Fourth, continuous reading: one paper a week read deeply builds intuition that a hundred skimmed posts never will. In this lesson you start the first habit practically: a research notebook and a complete miniature experiment from question to interpretation.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أول تجربة بحثية صغيرة كاملة بيدك",
          en: "From zero: your first complete miniature research experiment",
        },
        paragraphs: {
          ar: [
            "قبل أي نظرية إضافية، نفّذ حلقة بحث كاملة في عشرين سطرًا. السؤال: هل تصنيف المشاعر (Sentiment Classification) بقاموس كلمات بسيط يعمل على جمل عربية قصيرة؟ الفرضية: قاموس من كلمات إيجابية وسلبية يتفوق على التخمين العشوائي (Random Guessing) الذي يصيب 50% في مهمة ثنائية. خط الأساس هنا هو التخمين العشوائي، والتجربة: عشر جمل مصنفة يدويًا، نحسب دقة القاموس عليها. هذا بحث صغير حقيقي البنية: سؤال، فرضية، خط أساس، بيانات، قياس، تفسير.",
            "اقرأ الكود سطرًا سطرًا: قائمتا كلمات، ثم دالة تصنيف تعدّ الكلمات الإيجابية والسلبية في الجملة وتختار الأكبر، ثم بيانات اختبار من أزواج (جملة، تصنيف صحيح)، ثم حلقة تحسب الصواب. شغّله كما هو، ثم غيّر شيئًا واحدًا: أضف كلمة «رائع» للقاموس أو احذف «سيئ»، ولاحظ كيف تتغير الدقة. هذا التغيير الواحد المضبوط هو جوهر التجربة العلمية كلها.",
          ],
          en: [
            "Before more theory, run a complete research loop in twenty lines. Question: does dictionary-based sentiment classification work on short Arabic sentences? Hypothesis: a small positive/negative word dictionary beats random guessing, which scores 50% on a binary task. The baseline is random guessing; the experiment is ten hand-labeled sentences scored for dictionary accuracy. This is a real miniature research structure: question, hypothesis, baseline, data, measurement, interpretation.",
            "Read the code line by line: two word lists, a classify function counting positive and negative words and picking the larger, test data of (sentence, true label) pairs, then a loop counting correct predictions. Run it as-is, then change exactly one thing — add a word to the dictionary or remove one — and watch accuracy move. That single controlled change is the essence of every scientific experiment.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تجربة صغيرة: هل قاموس كلمات بسيط يصنف المشاعر العربية أفضل من العشوائي؟\npositive = {"جميل", "رائع", "سعيد", "ممتاز", "أحب"}\nnegative = {"سيئ", "حزين", "فظيع", "أكره", "ممل"}\n\ndef classify(sentence):  # دالة التصنيف: نعد الكلمات من كل قائمة\n    words = set(sentence.split())\n    return "positive" if len(words & positive) >= len(words & negative) else "negative"\n\n# بيانات اختبار مصنفة يدويًا: (الجملة، التصنيف الصحيح)\ndata = [("هذا فيلم جميل", "positive"), ("يوم حزين وسيئ", "negative"),\n        ("أحب هذا الكتاب الرائع", "positive"), ("درس ممل وفظيع", "negative"),\n        ("أنا سعيد اليوم", "positive"), ("أكره الانتظار الطويل", "negative"),\n        ("عمل ممتاز وجميل", "positive"), ("جو سيئ وممل", "negative"),\n        ("قصة رائعة وسعيد بها", "positive"), ("خبر حزين", "negative")]\ncorrect = sum(classify(s) == label for s, label in data)  # عدّ الإجابات الصحيحة\nprint(f"accuracy={correct}/{len(data)} = {correct/len(data):.0%}")\nprint("random baseline = 50%")  # خط الأساس: التخمين العشوائي',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) قاموسان صغيران. (2) الدالة تقسم الجملة كلمات وتقاطعها مع كل قاموس وتختار الأكبر. (3) عشر جمل مصنفة. (4) عدّ الصواب. النتيجة 100% تبدو مبهرة، لكن الباحث الحذر يسأل فورًا: عشر جمل فقط كتبتُها أنا بنفسي واخترت كلماتها من القاموس نفسه! هذه ليست نتيجة قوية بل درس في التحيز: البيانات السهلة المتحيزة تصنع أرقامًا جميلة كاذبة، وسنعالج ذلك في دروس البيانات والمقاييس.",
            en: "Line by line: (1) two small dictionaries. (2) the function splits the sentence, intersects with each dictionary, picks the larger. (3) ten labeled sentences. (4) count correct. The 100% looks impressive, but a careful researcher asks immediately: only ten sentences, written by me, using words from the dictionary itself! This is not a strong result but a lesson in bias: easy, biased data manufactures beautiful false numbers — handled in the datasets and metrics lessons.",
          },
          expectedOutput: "accuracy=10/10 = 100%\nrandom baseline = 50%",
        },
      },
      {
        title: {
          ar: "تشريح ورقة بحثية: أين تسكن حلقة البحث داخل الورقة؟",
          en: "Anatomy of a paper: where the research loop lives inside it",
        },
        paragraphs: {
          ar: [
            "الورقة البحثية (Research Paper) ليست مقالًا حرًا؛ لها هيكل شبه ثابت يعكس حلقة البحث. الملخص (Abstract) يلخص السؤال والنتيجة في فقرة. المقدمة (Introduction) تشرح المشكلة ولماذا تهم وما الفجوة في المعرفة. الأعمال ذات الصلة (Related Work) مراجعة الأدبيات: ماذا فعل غيرك وأين يقف عملك منهم. الطريقة (Method) فرضيتك متجسدة في خوارزمية أو نموذج. التجارب (Experiments) الاختبار العادل ضد خطوط أساس. النتائج والمناقشة (Results & Discussion) الأرقام وتفسيرها وحدودها. الخاتمة (Conclusion) ما الذي أصبح معروفًا الآن وما الأسئلة التالية.",
            "عندما تقرأ أي ورقة من اليوم، اسأل عن كل قسم: أي مرحلة من الحلقة هذه؟ ورقة «الانتباه هو كل ما تحتاجه» (Attention Is All You Need, 2017) التي قدمت المحوّل (Transformer) مثال خالد: سؤالها «هل نحتاج التكرار في الشبكات أصلًا؟»، فرضيتها أن الانتباه وحده يكفي، تجربتها ترجمة آلية ضد أقوى خطوط الأساس وقتها، ونتيجتها غيّرت المجال كله. فهم هذا الهيكل يجعل قراءة الأوراق مهارة منهجية لا مغامرة مخيفة، وهو موضوع درس كامل قادم.",
          ],
          en: [
            "A research paper is not a free-form essay; it has a near-fixed structure mirroring the research loop. The abstract summarizes question and result in one paragraph. The introduction explains the problem, why it matters, and the knowledge gap. Related work is the literature review: what others did and where you stand among them. The method is your hypothesis embodied as an algorithm or model. Experiments are the fair test against baselines. Results and discussion give numbers, interpretation, and limits. The conclusion states what is now known and what questions come next.",
            "When you read any paper from today, ask of each section: which loop stage is this? 'Attention Is All You Need' (2017), which introduced the Transformer, is the immortal example: its question 'do we even need recurrence?', its hypothesis that attention alone suffices, its experiment machine translation against the strongest baselines of the time, and a result that changed the whole field. Understanding this structure turns paper reading into a methodical skill, not a frightening adventure — the subject of a full upcoming lesson.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ الورقة بأسئلة الحلقة الستة",
            en: "Tip: read papers with the six loop questions",
          },
          body: {
            ar: "لكل ورقة اكتب ستة أسطر: السؤال؟ ماذا كان معروفًا؟ الفرضية؟ التجربة وخط الأساس؟ النتيجة وعدم يقينها؟ ما الذي لا تثبته الورقة؟ إن عجزت عن سطر، فهذا موضع إعادة القراءة.",
            en: "For every paper write six lines: the question? what was known? the hypothesis? the experiment and baseline? the result and its uncertainty? what does the paper not prove? If a line defeats you, that is where to reread.",
          },
        },
      },
      {
        title: {
          ar: "دفتر البحث: أداة الباحث الأولى قبل أي نموذج",
          en: "The research notebook: the researcher's first tool before any model",
        },
        paragraphs: {
          ar: [
            "دفتر البحث (Research Notebook) ملف أو مجلد واحد توثق فيه كل شيء بتاريخه: أسئلة خطرت لك، أوراق قرأتها وملخصاتها بأسطر الحلقة الستة، تجارب شغلتها وإعداداتها ونتائجها حتى الفاشلة، وقرارات اتخذتها وأسبابها. القاعدة الذهبية: اكتب اليوم ما ستتمنى بعد شهر أنك كتبته. بعد ستة أشهر يصبح دفترك خريطة تفكيرك، ومصدر أفكار أوراقك، ودليلك عند كتابة قسم الطريقة والتجارب بدل الاعتماد على ذاكرة خادعة.",
            "ابدأ اليوم ببنية بسيطة: مجلد فيه ملفات نصية أو Markdown بأقسام ثابتة: أسئلة مفتوحة، قراءات، تجارب، أفكار مستقبلية. الكود التالي يولّد قالب دفتر وقالب توثيق تجربة واحد جاهزين للنسخ. لاحظ حقل «النتيجة السلبية أو المفاجأة»: توثيق ما لم يعمل بنفس عناية ما عمل هو علامة الباحث الناضج، لأن نصف المعرفة العلمية خريطة طرق مسدودة.",
          ],
          en: [
            "A research notebook is one file or folder where everything is documented with dates: questions that struck you, papers read with six-line loop summaries, experiments run with settings and results including failures, and decisions with their reasons. The golden rule: write today what you will wish in a month you had written. After six months your notebook becomes a map of your thinking, the source of your paper ideas, and your evidence when writing method and experiment sections instead of trusting deceptive memory.",
            "Start today with a simple structure: a folder of text or Markdown files with fixed sections — open questions, readings, experiments, future ideas. The code below generates a notebook template and an experiment-log template ready to copy. Note the 'negative result or surprise' field: documenting what did not work with the same care as what worked is the mark of a mature researcher, because half of scientific knowledge is a map of dead ends.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# توليد قالب دفتر بحث وقالب توثيق تجربة\nnotebook = """# دفتر البحث\n## أسئلة مفتوحة\n- [ ] سؤالي الأول: ...\n## قراءات (ملخص الحلقة الستة لكل ورقة)\n## تجارب\n## أفكار مستقبلية\n"""\nexperiment = """### تجربة بتاريخ: YYYY-MM-DD\n- السؤال: ...\n- الفرضية: ...\n- خط الأساس: ...\n- البيانات والإعدادات والبذرة العشوائية: ...\n- النتيجة برقم وعدم يقين: ...\n- نتيجة سلبية أو مفاجأة: ...\n- الخطوة التالية: ...\n"""\nprint(notebook)\nprint(experiment)\nprint("sections:", notebook.count("##"), "| experiment fields:", experiment.count("- "))',
          explanation: {
            ar: "شرح سطرًا سطرًا: نصان متعددا الأسطر يمثلان القالبين، ثم طباعتهما وعدّ الأقسام والحقول. انسخ القالبين إلى ملفاتك وابدأ أول إدخال اليوم بتجربة القاموس من القسم الأول: سؤالها وفرضيتها ونتيجتها وتحيز بياناتها. دفتر يبدأ اليوم خير من نظام مثالي تبدأه الشهر القادم.",
            en: "Line by line: two multi-line strings hold the templates, then print them and count sections and fields. Copy both into your files and make today's first entry the dictionary experiment from section one: its question, hypothesis, result, and data bias. A notebook started today beats a perfect system started next month.",
          },
          expectedOutput:
            "# دفتر البحث\n## أسئلة مفتوحة\n- [ ] سؤالي الأول: ...\n## قراءات (ملخص الحلقة الستة لكل ورقة)\n## تجارب\n## أفكار مستقبلية\n\n### تجربة بتاريخ: YYYY-MM-DD\n- السؤال: ...\n- الفرضية: ...\n- خط الأساس: ...\n- البيانات والإعدادات والبذرة العشوائية: ...\n- النتيجة برقم وعدم يقين: ...\n- نتيجة سلبية أو مفاجأة: ...\n- الخطوة التالية: ...\n\nsections: 4 | experiment fields: 7",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: هل هذا النشاط بحث أم هندسة أم تعلم؟",
          en: "Decision: is this activity research, engineering, or learning?",
        },
        headers: {
          ar: ["النشاط", "التصنيف", "لماذا"],
          en: ["Activity", "Class", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "إعادة تنفيذ ورقة معروفة لفهمها",
              "تعلم وتدريب",
              "المعرفة موجودة؛ الجديد هو فهمك أنت",
            ],
            cellsEn: [
              "Reimplementing a known paper to understand it",
              "Learning",
              "The knowledge exists; what is new is your understanding",
            ],
          },
          {
            cellsAr: [
              "بناء تطبيق يستخدم نموذجًا جاهزًا",
              "هندسة منتج",
              "الهدف نظام يعمل لا معرفة جديدة",
            ],
            cellsEn: [
              "Building an app on a ready model",
              "Product engineering",
              "The goal is a working system, not new knowledge",
            ],
          },
          {
            cellsAr: [
              "قياس أثر التشكيل على فهم العربية ببيانات جديدة",
              "بحث علمي",
              "سؤال مفتوح وتجربة عادلة ونتيجة قابلة للفحص",
            ],
            cellsEn: [
              "Measuring diacritics' effect on Arabic understanding with new data",
              "Research",
              "Open question, fair experiment, checkable result",
            ],
          },
          {
            cellsAr: [
              "تجربة أداة جديدة على بياناتك الخاصة فقط",
              "استكشاف",
              "لا خط أساس ولا تعميم؛ بذرة بحث محتملة",
            ],
            cellsEn: [
              "Trying a new tool on only your own data",
              "Exploration",
              "No baseline or generalization; a possible research seed",
            ],
          },
          {
            cellsAr: [
              "نشر نتيجة سلبية موثقة جيدًا",
              "بحث علمي",
              "معرفة جديدة توفر جهد غيرك",
            ],
            cellsEn: [
              "Publishing a well-documented negative result",
              "Research",
              "New knowledge that saves others' effort",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار قراءة الأخبار والمنشورات بحثًا",
          en: "Mistake: calling news and posts research",
        },
        body: {
          ar: "المنشورات تخبرك أن شيئًا حدث؛ البحث أن تتحقق بنفسك بسؤال وتجربة وبيانات. اقرأ لتوليد أسئلة، وابحث للإجابة عنها.",
          en: "Posts tell you something happened; research is verifying it yourself with a question, experiment, and data. Read to generate questions, research to answer them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء بالحل قبل صياغة السؤال",
          en: "Mistake: starting with the solution before the question",
        },
        body: {
          ar: "من يبدأ بـ«سأستخدم نموذجًا ضخمًا» يبحث عن مشكلة تناسبه. ابدأ بسؤال واضح قابل للقياس، ودع السؤال يختار الأدوات.",
          en: "Starting with 'I will use a huge model' means hunting for a problem to fit it. Start with a clear measurable question and let it choose the tools.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء النتائج الفاشلة عن دفترك",
          en: "Mistake: hiding failed results from your notebook",
        },
        body: {
          ar: "تجربة فاشلة غير موثقة ستعيدها بعد شهرين وتنسى درسها. وثّق كل شيء؛ دفترك لك وحدك ولا يحاسبك على الفشل.",
          en: "An undocumented failed experiment will be repeated in two months, its lesson forgotten. Document everything; your notebook is yours alone and does not judge failure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف خمسة أنشطة",
          en: "Exercise: classify five activities",
        },
        prompt: {
          ar: "صنّف كل نشاط (بحث/هندسة/تعلم/استكشاف) مع تعليل بسطر: (1) تدريب نموذج جاهز على صور منتجاتك. (2) سؤال: هل الصور الليلية تخفض دقة الكشف؟ وقياسه ببيانات موسومة. (3) متابعة مؤتمر عبر البث. (4) إعادة تنفيذ ورقة GAN. (5) مقارنة عادلة بين طريقتين لتلخيص العربية ونشر النتائج والكود.",
          en: "Classify each activity (research/engineering/learning/exploration) with one-line reasoning: (1) training a ready model on your product images. (2) asking whether night images lower detection accuracy and measuring with labeled data. (3) streaming a conference. (4) reimplementing the GAN paper. (5) a fair comparison of two Arabic summarization methods, publishing results and code.",
        },
        requirements: {
          ar: [
            "تصنيف وتعليل لكل نشاط من الخمسة.",
            "نشاط واحد من حياتك تصنفه بنفس المعايير.",
          ],
          en: [
            "A class and reasoning for all five.",
            "One activity from your life classified by the same criteria.",
          ],
        },
        hint: {
          ar: "اسأل: هل المعرفة جديدة؟ هل توجد تجربة عادلة؟ هل يستطيع غيري الفحص؟",
          en: "Ask: is the knowledge new? Is there a fair experiment? Can others check it?",
        },
        solution: {
          language: "markdown",
          code: "# التصنيف\n1. هندسة منتج — نموذج جاهز لهدف تطبيقي\n2. بحث — سؤال مفتوح وقياس ببيانات موسومة\n3. تعلم — تلقي معرفة موجودة\n4. تعلم وتدريب — إعادة تنفيذ معروف\n5. بحث — مقارنة عادلة ونشر قابل للفحص\n",
          explanation: {
            ar: "المعايير الثلاثة (جدة المعرفة، عدالة التجربة، قابلية الفحص) تفصل البحث عن غيره بوضوح.",
            en: "The three criteria (new knowledge, fair experiment, checkability) cleanly separate research from the rest.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أول إدخال في دفتر بحثك",
          en: "Exercise: your notebook's first entry",
        },
        prompt: {
          ar: "أنشئ دفتر بحثك بالقالب من الدرس، واكتب أول إدخال كامل: سؤال يهمك في الذكاء الاصطناعي، فرضية قابلة لأن تكون خاطئة، خط أساس مقترح، وكيف ستقيس النتيجة. ثم وثّق تجربة قاموس المشاعر كنموذج.",
          en: "Create your research notebook from the lesson template and write a complete first entry: an AI question you care about, a hypothesis that could be wrong, a proposed baseline, and how you would measure the result. Then log the sentiment-dictionary experiment as a model.",
        },
        requirements: {
          ar: [
            "سؤال وفرضية وخط أساس ومقياس مكتوبة صراحة.",
            "توثيق تجربة القاموس مع ملاحظة تحيز البيانات.",
          ],
          en: [
            "Question, hypothesis, baseline, and metric written explicitly.",
            "The dictionary experiment logged with its data-bias note.",
          ],
        },
        hint: {
          ar: "فرضية لا يمكن أن تخطئ ليست فرضية؛ اجعلها قابلة للدحض.",
          en: "A hypothesis that cannot be wrong is not a hypothesis; make it falsifiable.",
        },
        solution: {
          language: "markdown",
          code: "## أسئلة مفتوحة\n- هل يفهم النموذج اللهجات العربية أسوأ من الفصحى؟\n- الفرضية: الدقة على اللهجات أقل بعشر نقاط على الأقل\n- خط الأساس: الدقة على الفصحى بنفس المهمة\n- المقياس: دقة تصنيف على 500 جملة موسومة لكل نوع\n",
          explanation: {
            ar: "إدخال واحد صادق اليوم يبدأ عادة التوثيق التي تحمل بحثك كله لاحقًا.",
            en: "One honest entry today starts the documentation habit that will carry all your later research.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البحث معرفة جديدة موثوقة قابلة للفحص، لا قراءة أخبار ولا تجربة أدوات.",
      "حلقة البحث: سؤال، أدبيات، فرضية، تجربة، تحليل، كتابة — ثم تتكرر.",
      "الباحث يسأل لماذا ومتى يفشل؛ المهندس يسأل كيف يبني منتجًا يعمل.",
      "النتيجة السلبية الموثقة معرفة حقيقية توفر جهد الآخرين.",
      "دفتر البحث من اليوم الأول: وثّق كل شيء بتاريخه، خاصة الفشل.",
    ],
    takeawaysEn: [
      "Research is new, trustworthy, checkable knowledge — not news reading or tool trying.",
      "The research loop: question, literature, hypothesis, experiment, analysis, writing — then repeat.",
      "Researchers ask why and when it fails; engineers ask how to build a working product.",
      "A documented negative result is real knowledge that saves others' effort.",
      "Research notebook from day one: document everything with dates, especially failures.",
    ],
    glossary: [
      {
        term: "البحث العلمي (Scientific Research)",
        definition: {
          ar: "إنتاج معرفة جديدة موثوقة قابلة للفحص عن سؤال مفتوح.",
          en: "Producing new, trustworthy, checkable knowledge about an open question.",
        },
      },
      {
        term: "حلقة البحث (Research Loop)",
        definition: {
          ar: "دورة السؤال والأدبيات والفرضية والتجربة والتحليل والكتابة.",
          en: "The cycle of question, literature, hypothesis, experiment, analysis, and writing.",
        },
      },
      {
        term: "الفرضية (Hypothesis)",
        definition: {
          ar: "إجابة مقترحة قابلة لأن تكون خاطئة وتُختبر بتجربة.",
          en: "A proposed answer that could be wrong and is tested by experiment.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "طريقة مرجعية قوية تُقارن بها فكرتك بعدالة.",
          en: "A strong reference method your idea is fairly compared against.",
        },
      },
      {
        term: "النتيجة السلبية (Negative Result)",
        definition: {
          ar: "نتيجة موثقة أن فكرة ما لا تعمل كما توقعت.",
          en: "A documented finding that an idea does not work as expected.",
        },
      },
      {
        term: "دفتر البحث (Research Notebook)",
        definition: {
          ar: "سجل مؤرخ للأسئلة والقراءات والتجارب والقرارات.",
          en: "A dated record of questions, readings, experiments, and decisions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# حلقة البحث في ست خطوات: اطبعها وعلّقها فوق مكتبك\nloop = ["سؤال", "أدبيات", "فرضية", "تجربة", "تحليل", "كتابة"]\nfor i, step in enumerate(loop, 1):\n    print(i, step, "->", loop[i % len(loop)])  # كل خطوة تقود للتالية وتعود الحلقة',
    quiz: [
      {
        questionAr: "طالب أعاد تنفيذ ورقة مشهورة بدقة وفهمها تمامًا. ماذا فعل؟",
        questionEn:
          "A student reimplemented a famous paper exactly and understood it fully. What did they do?",
        optionsAr: [
          "تعلمًا وتدريبًا ممتازًا",
          "بحثًا علميًا جديدًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "هندسة منتج، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "تحكيمًا علميًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Excellent learning and training",
          "New scientific research, without any further checking or fair comparison",
          "Product engineering, because the number alone always suffices for judgment",
          "Peer review, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr:
          "المعرفة موجودة سلفًا؛ الجديد فهم الطالب، وهذا تدريب أساسي قبل البحث.",
        explanationEn:
          "The knowledge already existed; what is new is the student's understanding — essential training before research.",
      },
      {
        questionAr: "أي صياغة فرضية قابلة للاختبار؟",
        questionEn: "Which phrasing is a testable hypothesis?",
        optionsAr: [
          "الذكاء الاصطناعي سيغير العالم، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "التدريب على نص مشكّل يرفع دقة فهم العربية 5 نقاط على مجموعة اختبار محددة",
          "النماذج الكبيرة أفضل دائمًا، مهما كانت البيانات أو السياق أو الكلفة",
          "العربية لغة جميلة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "AI will change the world, without any further checking or fair comparison",
          "Diacritized training raises Arabic understanding accuracy by 5 points on a specified test set",
          "Bigger models are always better, whatever the data, context, or cost may be",
          "Arabic is a beautiful language, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr:
          "فرضية قابلة للاختبار محددة وقابلة لأن تخطئ وتُقاس برقم ومجموعة بيانات.",
        explanationEn:
          "A testable hypothesis is specific, can be wrong, and is measured with a number and dataset.",
      },
      {
        questionAr: "تجربتك فشلت تمامًا ووثقتها جيدًا. قيمتها البحثية؟",
        questionEn:
          "Your experiment failed completely and you documented it well. Its research value?",
        optionsAr: [
          "صفر؛ احذفها، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "دليل أنك لست باحثًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "معرفة حقيقية تمنع تكرار الطريق المسدود",
          "تُخفى عن المشرف، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Zero; delete it, without any further checking or fair comparison",
          "Proof you are not a researcher, because the number alone always suffices for judgment",
          "Real knowledge preventing repetition of a dead end",
          "Hide it from your supervisor, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "النتيجة السلبية الموثقة جزء أصيل من المعرفة العلمية.",
        explanationEn:
          "A documented negative result is an authentic part of scientific knowledge.",
      },
      {
        questionAr: "ما أول خطوة عملية بعد أن يخطر لك سؤال بحثي؟",
        questionEn:
          "What is the first practical step after a research question strikes you?",
        optionsAr: [
          "تدريب أكبر نموذج متاح، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "كتابة الورقة فورًا، مهما كانت البيانات أو السياق أو الكلفة",
          "شراء وحدة معالجة رسومية، دون توثيق أو تحقق مستقل من النتيجة",
          "مراجعة ما يعرفه العالم قبلك عن السؤال",
        ],
        optionsEn: [
          "Train the biggest available model, without any further checking or fair comparison",
          "Write the paper immediately, whatever the data, context, or cost may be",
          "Buy a GPU, without documentation or independent verification",
          "Review what the world already knows about it",
        ],
        answer: 3,
        explanationAr:
          "مراجعة الأدبيات تمنع إعادة اختراع العجلة وتحدد الفجوة الحقيقية.",
        explanationEn:
          "Literature review prevents reinventing the wheel and locates the real gap.",
      },
    ],
  },
  {
    slug: "finding-papers-arxiv-semantic-scholar",
    titleAr:
      "العثور على الأوراق البحثية (Finding Papers): arXiv وSemantic Scholar وPapers With Code",
    titleEn:
      "Finding Research Papers: arXiv, Semantic Scholar, and Papers With Code",
    summaryAr:
      "المجال ينشر آلاف الأوراق شهريًا؛ مهارة العثور على الورقة الصحيحة بسرعة نصف عمل الباحث. تتعلم من الصفر استخدام arXiv للأوراق الحديثة، وSemantic Scholar لشبكة الاستشهادات، وPapers With Code لربط الورقة بكودها ونتائجها على المقاييس المرجعية، وبناء استراتيجية بحث بكلمات مفتاحية وتتبع استشهادات أمامي وخلفي، وتنظيم مكتبة أوراق لا تضيع.",
    summaryEn:
      "The field publishes thousands of papers monthly; finding the right paper fast is half a researcher's job. From zero you learn arXiv for recent papers, Semantic Scholar for the citation network, and Papers With Code for linking papers to code and benchmark results, plus keyword search strategy, forward and backward citation tracking, and organizing a paper library that never gets lost.",
    duration: "70 دقيقة",
    source: "https://arxiv.org/",
    prerequisitesAr: [
      "إتمام درس حلقة البحث أو فهم فكرة الورقة البحثية وهيكلها.",
      "متصفح إنترنت وحساب بريدي لإنشاء حسابات مجانية عند الحاجة.",
      "إنجليزية قراءة أساسية؛ مصطلحات البحث ستُشرح عربيًا وإنجليزيًا.",
    ],
    prerequisitesEn: [
      "The research-loop lesson, or understanding what a paper and its structure are.",
      "A web browser and email for free accounts when needed.",
      "Basic reading English; search terms are explained in Arabic and English.",
    ],
    objectivesAr: [
      "استخدام arXiv للبحث والتصفح حسب التصنيف والاشتراك في تنبيهات الجديد.",
      "استخدام Semantic Scholar لتتبع الاستشهادات (Citations) أماميًا وخلفيًا وبناء خريطة مجال.",
      "استخدام Papers With Code لربط الورقة بالكود والبيانات ونتائج المقاييس المرجعية (Benchmarks).",
      "صياغة استعلامات بحث فعالة بكلمات مفتاحية ومرادفات وعوامل منطقية.",
      "تنظيم مكتبة أوراق شخصية بمدير مراجع (Reference Manager) ووسوم وملاحظات.",
    ],
    objectivesEn: [
      "Use arXiv to search, browse by category, and subscribe to new-paper alerts.",
      "Use Semantic Scholar to track citations forward and backward and map a field.",
      "Use Papers With Code to link papers to code, datasets, and benchmark results.",
      "Formulate effective search queries with keywords, synonyms, and logical operators.",
      "Organize a personal paper library with a reference manager, tags, and notes.",
    ],
    explanationAr: [
      "قبل الإنترنت كان الباحث ينتظر مجلات ورقية شهورًا؛ اليوم تُنشر آلاف أوراق الذكاء الاصطناعي شهريًا، والمشكلة انقلبت: ليست الندرة بل الغرق. الخادم الأول الذي يجب أن تعرفه هو arXiv (يُنطق «أركايف»)، مستودع مسودات أولية (Preprints) مجاني تديره جامعة كورنيل، ينشر فيه الباحثون أوراقهم فورًا قبل التحكيم الرسمي. معظم أوراق التعلم العميق الشهيرة ظهرت على arXiv أولًا. تتصفحه حسب التصنيف: cs.LG لتعلم الآلة، cs.CL لمعالجة اللغة الطبيعية، cs.CV لرؤية الحاسوب، cs.AI للذكاء الاصطناعي العام. تنبيه مهم: مسودة arXiv لم تُحكّم بعد، فقد تحوي أخطاء؛ عاملها كخبر عاجل يحتاج تأكيدًا لا حقيقة نهائية.",
      "الأداة الثانية Semantic Scholar، محرك بحث أكاديمي من معهد ألن، قوته شبكة الاستشهادات (Citation Network): كل ورقة عقدة، وكل استشهاد سهم من ورقة لاحقة إلى سابقة. من أي ورقة تستطيع السير خلفيًا إلى مراجعها (ماذا بنت عليه؟) وأماميًا إلى من استشهد بها (ماذا حدث بعدها؟ هل صُححت أو تُجاوزت؟). هذه الحركة المزدوجة أسرع طريقة لرسم خريطة مجال جديد: ابدأ بورقة مؤسسة واحدة، تتبع استشهاداتها الأمامية لأشهر الأعمال، ومراجعها الخلفية للأصول، وستتكون لديك صورة المجال في أيام بدل شهور. يعرض أيضًا ملخصات مولدة آليًا وأعداد استشهادات تساعد على الفرز الأولي، مع الحذر من الاعتماد على العدد وحده مقياسًا للجودة.",
      "الأداة الثالثة Papers With Code تربط الورقة بما يجعلها قابلة لإعادة التنفيذ: الكود الرسمي إن وجد، ومجموعات البيانات (Datasets)، وجداول نتائج المقاييس المرجعية (Benchmark Leaderboards) التي تقارن الطرق على مهمة واحدة برقم واحد. عندما تسأل «ما أفضل طريقة حاليًا لتلخيص العربية؟» تجيبك لوحة المقاييس المرجعية بأحدث الأرقام وأوراقها وكودها. لكن احذر فخ الرقم الواحد: تصدر مقياس مرجعي لا يعني فهمًا ولا تعميمًا، وقد يكون بكلفة حسابية هائلة أو تسرب بيانات. استخدم اللوحات خريطة بداية لا حكمًا نهائيًا، واقرأ الورقة نفسها قبل أن تصدق رقمها.",
      "استراتيجية البحث الجيدة تبدأ قبل فتح المتصفح: اكتب سؤالك، واستخرج مفاهيمه الأساسية، ولكل مفهوم مرادفات إنجليزية (مثلًا: تلخيص = summarization / abstractive summary)، ثم ركّب استعلامات تجمع المفاهيم بعوامل منطقية: AND للتضييق، OR للمرادفات، وعلامات اقتباس للعبارة الدقيقة. ابحث في الأدوات الثلاث معًا، وافرز النتائج بقراءة العناوين والملخصات، واجمع أفضل عشر أوراق في مكتبتك بمدير مراجع (Reference Manager) مثل Zotero المجاني، مع وسم لكل ورقة وملخص أسطر الحلقة الستة في دفترك. مكتبة منظمة من اليوم توفر عليك إعادة البحث نفسه كل شهر.",
    ],
    explanationEn: [
      "Before the internet researchers waited months for print journals; today thousands of AI papers appear monthly and the problem inverted: not scarcity but drowning. The first server to know is arXiv (pronounced 'archive'), a free preprint repository run by Cornell University where researchers post papers immediately before formal peer review. Most famous deep-learning papers appeared on arXiv first. Browse by category: cs.LG machine learning, cs.CL natural language processing, cs.CV computer vision, cs.AI general AI. Important caution: an arXiv preprint is not yet peer-reviewed and may contain errors; treat it as breaking news needing confirmation, not final truth.",
      "The second tool, Semantic Scholar, an academic search engine from the Allen Institute, draws power from the citation network: each paper a node, each citation an arrow from a later paper to an earlier one. From any paper you can walk backward to its references (what did it build on?) and forward to papers citing it (what happened after? was it corrected or surpassed?). This two-way walk is the fastest way to map a new field: start from one founding paper, follow forward citations to the most influential follow-ups and backward references to the origins, and the field's picture forms in days instead of months. It also shows machine-generated summaries and citation counts that help initial triage — while warning against using counts alone as a quality measure.",
      "The third tool, Papers With Code, links a paper to what makes it reproducible: official code when available, datasets, and benchmark leaderboards comparing methods on one task with one number. When you ask 'what is currently the best Arabic summarization method?', a leaderboard answers with the latest numbers, their papers, and code. But beware the single-number trap: topping a benchmark does not mean understanding or generalization, and may come at huge compute cost or through data leakage. Use leaderboards as a starting map, not a final verdict, and read the paper itself before believing its number.",
      "A good search strategy starts before opening the browser: write your question, extract its core concepts, list English synonyms for each (summarization / abstractive summary), then compose queries joining concepts with logical operators: AND to narrow, OR for synonyms, quotes for exact phrases. Search all three tools, triage by titles and abstracts, and collect the best ten papers into your library with a reference manager such as free Zotero, tagging each paper and writing its six-line loop summary in your notebook. An organized library from today saves you repeating the same search every month.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: أول بحث حقيقي خطوة خطوة على الأدوات الثلاث",
          en: "From zero: your first real search step by step on the three tools",
        },
        paragraphs: {
          ar: [
            "لنبحث عمليًا عن «تلخيص النصوص العربية». على arXiv اكتب في البحث Arabic text summarization وصفِّ حسب cs.CL ورتب بالأحدث؛ ستجد مسودات الشهور الأخيرة. على Semantic Scholar ابحث بالعبارة نفسها، وافتح أكثر ورقة استشهادًا، ثم تبويب الاستشهادات الأمامية لترى أحدث من بنى عليها. على Papers With Code ابحث عن مهمة Arabic summarization لترى لوحة النتائج والبيانات المستخدمة. ثلاث زوايا لسؤال واحد: الأحدث، والأكثر تأثيرًا، والأعلى رقمًا.",
            "دوّن في دفترك لكل ورقة واعدة: العنوان، السنة، رابط arXiv أو المعرف الرقمي DOI، ولماذا اخترتها بسطر. هذا السطر الصغير «لماذا اخترتها» هو ما يميز مكتبة باحث عن مجلد ملفات منسية. الكود التالي يبني استعلامات بحث منظمة من مفاهيم ومرادفاتها ويطبع روابط بحث جاهزة للأدوات الثلاث، نموذجًا لطريقة تفكير لا مجرد روابط.",
          ],
          en: [
            "Let us search practically for 'Arabic text summarization'. On arXiv search Arabic text summarization, filter cs.CL, sort by newest; you will find recent months' preprints. On Semantic Scholar search the same phrase, open the most-cited paper, then its forward citations to see the newest work building on it. On Papers With Code search the Arabic summarization task for the leaderboard and datasets used. Three angles on one question: newest, most influential, highest scoring.",
            "In your notebook record for each promising paper: title, year, arXiv link or DOI, and one line on why you chose it. That small 'why' line is what distinguishes a researcher's library from a folder of forgotten files. The code below builds organized search queries from concepts and synonyms and prints ready search links for the three tools — a model of thinking, not just links.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بناء استعلامات بحث من مفاهيم ومرادفاتها\nfrom urllib.parse import quote_plus  # ترميز النص ليصلح داخل رابط\nconcepts = {"arabic": ["arabic"], "summarization": ["summarization", "abstractive summary"]}\n# OR بين المرادفات وAND بين المفاهيم\nquery = " AND ".join("(" + " OR ".join(f\'"{s}"\' for s in syns) + ")" for syns in concepts.values())\nprint("query:", query)\nprint("arXiv:  https://arxiv.org/abs/?query=" + quote_plus("arabic summarization"))\nprint("Semantic Scholar: https://www.semanticscholar.org/search?q=" + quote_plus("arabic summarization"))\nprint("Papers With Code: https://paperswithcode.com/search?q=" + quote_plus("arabic summarization"))',
          explanation: {
            ar: "شرح سطرًا سطرًا: قاموس مفاهيم ومرادفات، ثم تركيب استعلام منطقي، ثم طباعة روابط بحث مرمزة للأدوات الثلاث. جرّب مفاهيم سؤالك أنت: غيّر القاموس فقط وستتولد استعلاماتك. الفكرة الجوهرية: البحث المنظم بمفاهيم ومرادفات يجد ما لا يجده بحث عشوائي بكلمة واحدة.",
            en: "Line by line: a dictionary of concepts and synonyms, compose a logical query, print encoded search links for the three tools. Try your own question's concepts: change only the dictionary and your queries generate themselves. The core idea: organized concept-and-synonym search finds what one random keyword never will.",
          },
          expectedOutput:
            'query: ("arabic") AND ("summarization" OR "abstractive summary")\narXiv:  https://arxiv.org/abs/?query=arabic+summarization\nSemantic Scholar: https://www.semanticscholar.org/search?q=arabic+summarization\nPapers With Code: https://paperswithcode.com/search?q=arabic+summarization',
        },
      },
      {
        title: {
          ar: "تتبع الاستشهادات: رسم خريطة مجال من ورقة واحدة",
          en: "Citation tracking: mapping a field from a single paper",
        },
        paragraphs: {
          ar: [
            "أقوى مهارة في هذا الدرس: من ورقة مؤسسة واحدة ارسم خريطة مجال كامل. خذ ورقة المحوّل 2017. مراجعها الخلفية تقودك إلى الانتباه والشبكات التكرارية والالتفافية التي سبقتها. استشهاداتها الأمامية — بعشرات الآلاف — تفرزها بالأكثر استشهادًا فتصل إلى BERT وGPT وعائلة النماذج اللغوية كلها. كل ورقة جديدة تفتح بدورها مراجع واستشهادات، فتتسع الخريطة كشبكة. الباحثون يسمون هذا كرة الثلج (Snowballing): تبدأ صغيرًا وتتدحرج جامعًا الأدبيات ذات الصلة منهجيًا.",
            "عمليًا: اختر ورقة مؤسسة في اهتمامك، وافتحها في Semantic Scholar، واجمع: أهم خمسة مراجع خلفية، وأهم خمس استشهادات أمامية، واكتب لكل واحدة سطرًا: ماذا أضافت؟ بعد ثلاث جولات كرة ثلج سيكون لديك خمس عشرة ورقة تمثل عصب المجال، وهي بداية مراجعة أدبيات حقيقية. احذر انحياز الشعبية: الأكثر استشهادًا ليس دائمًا الأصح، وأوراق حديثة مهمة قد لا تكون جمعت استشهادات بعد؛ وازِن بين التأثير والحداثة.",
          ],
          en: [
            "The strongest skill in this lesson: from one founding paper, map a whole field. Take the 2017 Transformer paper. Its backward references lead to attention, recurrent and convolutional networks before it. Its forward citations — tens of thousands — sorted by most cited lead to BERT, GPT, and the whole language-model family. Each new paper opens its own references and citations, and the map grows like a network. Researchers call this snowballing: start small and roll, systematically gathering related literature.",
            "Practically: pick a founding paper in your interest, open it in Semantic Scholar, and collect its five most important backward references and five most important forward citations, writing one line per paper: what did it add? After three snowball rounds you hold fifteen papers forming the field's backbone — the start of a real literature review. Beware popularity bias: most-cited is not always most correct, and important recent papers may not have gathered citations yet; balance influence with recency.",
          ],
        },
      },
      {
        title: {
          ar: "تنظيم المكتبة: Zotero والوسوم وملاحظات لا تضيع",
          en: "Organizing the library: Zotero, tags, and notes that never get lost",
        },
        paragraphs: {
          ar: [
            "مجلد مليء بملفات PDF بأسماء مثل paper_final2.pdf مقبرة أوراق. مدير المراجع (Reference Manager) مثل Zotero المجاني يحفظ لكل ورقة بياناتها الوصفية كاملة (مؤلفون، سنة، مجلة أو مؤتمر، DOI) ويولّد الاستشهادات بأي تنسيق عند الكتابة، ويزامن مكتبتك بين أجهزتك. أضف الورقة من المتصفح بنقرة عبر إضافة Zotero، ووسّمها بموضوعها وحالتها: «للقراءة»، «قُرئت»، «أساسية»، واربط ملاحظة ملخص الحلقة الستة بها. عند كتابة ورقتك بعد شهور، ستولّد قائمة مراجعك تلقائيًا بدل مطاردة روابط مكسورة.",
            "عادات صغيرة تصنع مكتبة حية: اشترك في تنبيهات arXiv لتصنيفك (بريد يومي بعناوين الجديد، تفرزه في خمس دقائق)، وتابع صفحات مؤتمرات مجالك (NeurIPS وICML وICLR للتعلم الآلي، ACL للغة، CVPR للرؤية) لأن أوراقها المحكمة أعلى موثوقية من المسودات، وخصّص جلسة أسبوعية ثابتة لفرز الجديد وقراءة ورقة واحدة بعمق. الكود التالي نموذج سجل مكتبة بسيط بصيغة بيانات منظمة يوضح الحقول التي تحتاجها كل ورقة محفوظة.",
          ],
          en: [
            "A folder of PDFs named paper_final2.pdf is a paper graveyard. A reference manager such as free Zotero stores each paper's full metadata (authors, year, venue, DOI), generates citations in any format when you write, and syncs your library across devices. Add papers from the browser in one click via the Zotero connector, tag by topic and status — 'to-read', 'read', 'core' — and attach your six-line loop summary note. When you write your paper months later, your reference list generates itself instead of chasing broken links.",
            "Small habits make a living library: subscribe to arXiv alerts for your category (a daily email of new titles you triage in five minutes), follow your field's conferences (NeurIPS, ICML, ICLR for machine learning; ACL for language; CVPR for vision) because their peer-reviewed papers outrank preprints in trust, and keep a fixed weekly session to triage new arrivals and read one paper deeply. The code below is a simple structured library record showing the fields every saved paper needs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سجل مكتبة أوراق: الحقول الأساسية لكل ورقة محفوظة\nlibrary = [\n    {"title": "Attention Is All You Need", "year": 2017, "venue": "NeurIPS",\n     "arxiv": "1706.03762", "tags": ["transformer", "core"], "status": "read"},\n    {"title": "BERT: Pre-training of Deep Bidirectional Transformers", "year": 2019,\n     "venue": "NAACL", "arxiv": "1810.04805", "tags": ["language", "core"], "status": "to-read"},\n]\nfor p in library:  # طباعة منظمة لكل ورقة\n    print(f"{p[\'year\']} | {p[\'title\'][:45]}... | {p[\'venue\']} | arXiv:{p[\'arxiv\']} | {p[\'status\']}")\nprint("core papers:", sum("core" in p["tags"] for p in library))',
          explanation: {
            ar: "شرح سطرًا سطرًا: قائمة قواميس، لكل ورقة عنوان وسنة ومكان نشر ومعرف arXiv ووسوم وحالة قراءة، ثم طباعة ملخصة وعدّ الأوراق الأساسية. Zotero يفعل هذا وأكثر تلقائيًا، لكن فهم الحقول يجعلك تستخدمه بوعي لا كصندوق أسود.",
            en: "Line by line: a list of dictionaries, each paper with title, year, venue, arXiv ID, tags, and reading status, then a summary print and a count of core papers. Zotero does this and more automatically, but understanding the fields lets you use it consciously, not as a black box.",
          },
          expectedOutput:
            "2017 | Attention Is All You Need... | NeurIPS | arXiv:1706.03762 | read\n2019 | BERT: Pre-training of Deep Bidirectional Tran... | NAACL | arXiv:1810.04805 | to-read\ncore papers: 2",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي أداة لسؤالك الآن؟",
          en: "Decision: which tool for your question now?",
        },
        headers: {
          ar: ["سؤالك", "الأداة الأولى", "لماذا"],
          en: ["Your question", "First tool", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "ما أحدث ما نُشر هذا الشهر في موضوعي؟",
              "arXiv بتصنيفه وتنبيهاته",
              "مسودات فورية قبل التحكيم",
            ],
            cellsEn: [
              "What is newest this month in my topic?",
              "arXiv by category and alerts",
              "Instant preprints before review",
            ],
          },
          {
            cellsAr: [
              "ماذا حدث بعد هذه الورقة المؤسسة؟",
              "Semantic Scholar أماميًا",
              "شبكة الاستشهادات الأمامية",
            ],
            cellsEn: [
              "What happened after this founding paper?",
              "Semantic Scholar forward",
              "The forward citation network",
            ],
          },
          {
            cellsAr: [
              "على ماذا بنت هذه الورقة؟",
              "Semantic Scholar خلفيًا",
              "مراجعها الأصلية",
            ],
            cellsEn: [
              "What did this paper build on?",
              "Semantic Scholar backward",
              "Its original references",
            ],
          },
          {
            cellsAr: [
              "ما أفضل رقم حالي على مهمة وبياناتها وكودها؟",
              "Papers With Code",
              "لوحات مقاييس وروابط كود وبيانات",
            ],
            cellsEn: [
              "Best current number on a task, with data and code?",
              "Papers With Code",
              "Leaderboards plus code and data links",
            ],
          },
          {
            cellsAr: [
              "أحتاج مرجعًا محكمًا موثوقًا لادعاء مهم",
              "أوراق مؤتمرات ومجلات محكمة",
              "تحكيم أقران يرفع الموثوقية",
            ],
            cellsEn: [
              "I need a trusted peer-reviewed reference",
              "Peer-reviewed venues",
              "Peer review raises trust",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصديق مسودة arXiv كحقيقة محكمة",
          en: "Mistake: trusting an arXiv preprint as peer-reviewed truth",
        },
        body: {
          ar: "المسودة لم تمر بتحكيم أقران وقد تُسحب أو تُصحح. تحقق: هل نُشرت لاحقًا في مؤتمر؟ هل استشهد بها آخرون وكرروا نتيجتها؟",
          en: "A preprint has not passed peer review and may be withdrawn or corrected. Check: was it later published at a venue? Have others cited and replicated it?",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحكم على ورقة بعدد استشهاداتها فقط",
          en: "Mistake: judging a paper by citation count alone",
        },
        body: {
          ar: "العدد يقيس الانتشار لا الصواب، ويظلم الأوراق الحديثة والمجالات الصغيرة كالعربية. اقرأ الورقة واحكم على تجربتها.",
          en: "Counts measure spread, not correctness, and penalize recent papers and small fields like Arabic NLP. Read the paper and judge its experiment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حفظ أوراق بلا ملخص ولا سبب اختيار",
          en: "Mistake: saving papers with no summary or selection reason",
        },
        body: {
          ar: "بعد شهر لن تتذكر لماذا حفظتها. سطر «لماذا اخترتها» وملخص الحلقة الستة يحولان الحفظ إلى مكتبة.",
          en: "In a month you will not remember why you saved it. A 'why I chose it' line and six-line summary turn saving into a library.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كرة ثلج من ورقة مؤسسة",
          en: "Exercise: snowball from a founding paper",
        },
        prompt: {
          ar: "اختر ورقة مؤسسة في اهتمامك (مثل ورقة المحوّل أو BERT أو ResNet)، وافتحها في Semantic Scholar، واجمع أهم خمسة مراجع خلفية وخمس استشهادات أمامية، مع سطر لكل ورقة: ماذا أضافت؟ احفظها في مكتبتك بوسوم وحالة قراءة.",
          en: "Pick a founding paper in your interest (Transformer, BERT, ResNet), open it in Semantic Scholar, and collect its five most important backward references and five forward citations, one line each: what did it add? Save them in your library with tags and reading status.",
        },
        requirements: {
          ar: [
            "عشر أوراق بسطر إضافة لكل منها.",
            "تمييز واضح بين الخلفي والأمامي.",
          ],
          en: [
            "Ten papers with an added-value line each.",
            "Clear backward vs forward distinction.",
          ],
        },
        hint: {
          ar: "رتب الاستشهادات الأمامية بالأكثر استشهادًا ثم افحص الأحدث أيضًا.",
          en: "Sort forward citations by most cited, then also check the newest.",
        },
        solution: {
          language: "markdown",
          code: "# كرة ثلج: Attention Is All You Need (2017)\n## خلفيًا (بنت عليها)\n- Neural Machine Translation by Jointly Learning to Align and Translate — الانتباه الأصلي\n## أماميًا (بنت عليها لاحقًا)\n- BERT (2019) — مشفر محوّل للفهم\n- GPT — مفكك محوّل للتوليد\n",
          explanation: {
            ar: "خريطة مجال صغيرة من ورقة واحدة هي بداية مراجعة أدبيات منهجية.",
            en: "A miniature field map from one paper is the start of a methodical literature review.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استراتيجية بحث موثقة",
          en: "Exercise: a documented search strategy",
        },
        prompt: {
          ar: "لسؤال يهمك، اكتب المفاهيم ومرادفاتها الإنجليزية، وركّب استعلامًا منطقيًا، وابحث في الأدوات الثلاث، واختر أفضل عشر أوراق مع سطر سبب لكل اختيار، ووثّق استراتيجيتك في دفترك بحيث يستطيع غيرك إعادة البحث نفسه.",
          en: "For a question you care about, write concepts and English synonyms, compose a logical query, search the three tools, pick the best ten papers with a reason line each, and document your strategy in your notebook so someone else could repeat the same search.",
        },
        requirements: {
          ar: [
            "مفاهيم ومرادفات واستعلام منطقي مكتوب.",
            "عشر أوراق مختارة بأسباب، وتاريخ البحث وأدواته.",
          ],
          en: [
            "Concepts, synonyms, and a written logical query.",
            "Ten chosen papers with reasons, plus search date and tools.",
          ],
        },
        hint: {
          ar: "وثّق التاريخ؛ الأدبيات تتغير وبحثك لقطة زمنية.",
          en: "Document the date; literature changes and your search is a time snapshot.",
        },
        solution: {
          language: "markdown",
          code: '# استراتيجية بحث 2026-12-30\nالمفاهيم: arabic AND (summarization OR "abstractive summary")\nالأدوات: arXiv cs.CL + Semantic Scholar + Papers With Code\nالمختار: 10 أوراق (الأسباب في المكتبة)\n',
          explanation: {
            ar: "استراتيجية موثقة قابلة للإعادة هي الفرق بين بحث منهجي وتصفح عشوائي.",
            en: "A documented, repeatable strategy is the difference between methodical search and random browsing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "arXiv للأحدث، Semantic Scholar لشبكة الاستشهادات، Papers With Code للكود والنتائج.",
      "مسودة arXiv خبر عاجل لا حقيقة محكمة؛ تحقق قبل التصديق.",
      "كرة الثلج أماميًا وخلفيًا ترسم خريطة مجال من ورقة مؤسسة واحدة.",
      "بحث بمفاهيم ومرادفات وعوامل منطقية يجد ما لا يجده بحث عشوائي.",
      "مكتبة منظمة بمدير مراجع ووسوم وملخصات من اليوم الأول.",
    ],
    takeawaysEn: [
      "arXiv for newest, Semantic Scholar for citations, Papers With Code for code and results.",
      "An arXiv preprint is breaking news, not peer-reviewed truth; verify before believing.",
      "Forward and backward snowballing maps a field from one founding paper.",
      "Concept, synonym, and operator search finds what random search misses.",
      "An organized library with a reference manager, tags, and summaries from day one.",
    ],
    glossary: [
      {
        term: "المسودة الأولية (Preprint)",
        definition: {
          ar: "ورقة منشورة علنًا قبل تحكيم الأقران، مثل أوراق arXiv.",
          en: "A paper posted publicly before peer review, such as on arXiv.",
        },
      },
      {
        term: "الاستشهاد (Citation)",
        definition: {
          ar: "إشارة ورقة لاحقة إلى عمل سابق بنت عليه أو ناقشته.",
          en: "A later paper's reference to earlier work it built on or discussed.",
        },
      },
      {
        term: "كرة الثلج (Snowballing)",
        definition: {
          ar: "توسيع جمع الأدبيات بتتبع مراجع واستشهادات أوراق مختارة.",
          en: "Expanding literature collection by following references and citations.",
        },
      },
      {
        term: "المقياس المرجعي (Benchmark)",
        definition: {
          ar: "مهمة وبيانات موحدة لمقارنة الطرق برقم مشترك.",
          en: "A standardized task and dataset for comparing methods by a shared number.",
        },
      },
      {
        term: "مدير المراجع (Reference Manager)",
        definition: {
          ar: "أداة تنظيم مكتبة الأوراق وتوليد الاستشهادات مثل Zotero.",
          en: "A tool organizing your paper library and generating citations, e.g. Zotero.",
        },
      },
      {
        term: "المعرف الرقمي (DOI)",
        definition: {
          ar: "معرف دائم فريد لكل منشور أكاديمي لا يتغير رابطه.",
          en: "A permanent unique identifier for each academic publication.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# أدوات البحث الثلاث وتصنيفات arXiv الأساسية\ntools = {"arXiv": "الأحدث", "Semantic Scholar": "الاستشهادات", "Papers With Code": "الكود والنتائج"}\ncats = ["cs.LG تعلم آلة", "cs.CL لغة", "cs.CV رؤية", "cs.AI عام"]\nfor name, role in tools.items():\n    print(name, "->", role)\nprint(" | ".join(cats))',
    quiz: [
      {
        questionAr:
          "وجدت ورقة arXiv تدعي نتيجة مذهلة نُشرت أمس. موقف الباحث الصحيح؟",
        questionEn:
          "You find an arXiv paper claiming an amazing result, posted yesterday. Correct researcher stance?",
        optionsAr: [
          "اعتبارها خبرًا عاجلًا يحتاج تحكيمًا وتكرارًا مستقلًا",
          "تصديقها فورًا ونشرها، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "رفضها لأنها ليست في مجلة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "تجاهل كل arXiv دائمًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Treat it as breaking news needing review and independent replication",
          "Believe and share it immediately, without any further checking or fair comparison",
          "Reject it for not being in a journal, because the number alone always suffices for judgment",
          "Ignore all of arXiv forever, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr:
          "المسودات سريعة ومفيدة لكنها غير محكمة؛ التحقق والتكرار يصنعان الثقة.",
        explanationEn:
          "Preprints are fast and useful but unreviewed; verification and replication build trust.",
      },
      {
        questionAr: "تريد معرفة ماذا حدث بعد ورقة مؤسسة ومن تجاوزها. أين تبحث؟",
        questionEn:
          "You want what happened after a founding paper and who surpassed it. Where?",
        optionsAr: [
          "مراجعها الخلفية فقط، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "استشهاداتها الأمامية في Semantic Scholar",
          "صفحة المؤلف الشخصية، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "تعليقات وسائل التواصل، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Only its backward references, without any further checking or fair comparison",
          "Its forward citations in Semantic Scholar",
          "The author's personal page, because the number alone always suffices for judgment",
          "Social media comments, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr:
          "الاستشهادات الأمامية هي الأعمال اللاحقة التي بنت عليها أو ناقشتها.",
        explanationEn:
          "Forward citations are later works that built on or discussed it.",
      },
      {
        questionAr:
          "لوحة مقاييس مرجعية تتصدرها طريقة برقم أعلى. ما الحذر الواجب؟",
        questionEn:
          "A method tops a leaderboard with the highest number. What caution applies?",
        optionsAr: [
          "لا حذر؛ الرقم الأعلى هو الأفضل دائمًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "حذف اللوحة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "فحص الكلفة الحسابية وتسرب البيانات والتعميم خارج المقياس",
          "شراء الطريقة فورًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "None; highest number is always best, without any further checking or fair comparison",
          "Delete the leaderboard, because the number alone always suffices for judgment",
          "Check compute cost, data leakage, and generalization beyond the benchmark",
          "Buy the method immediately, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr:
          "رقم واحد قد يخفي كلفة هائلة أو تسربًا أو ضعف تعميم؛ اقرأ الورقة.",
        explanationEn:
          "One number can hide huge cost, leakage, or weak generalization; read the paper.",
      },
      {
        questionAr: "أفضل طريقة لتنظيم مئة ورقة جمعتها؟",
        questionEn: "Best way to organize a hundred collected papers?",
        optionsAr: [
          "مجلد PDF بأسماء عشوائية، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "طباعتها كلها، دون توثيق أو تحقق مستقل من النتيجة",
          "ذاكرتك وحدها، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "مدير مراجع ببيانات وصفية ووسوم وملخصات",
        ],
        optionsEn: [
          "A PDF folder with random names, without any further checking or fair comparison",
          "Print them all, without documentation or independent verification",
          "Your memory alone, because the number alone always suffices for judgment",
          "A reference manager with metadata, tags, and summaries",
        ],
        answer: 3,
        explanationAr:
          "البيانات الوصفية والوسوم والملخصات تجعل المكتبة قابلة للبحث والاستشهاد.",
        explanationEn:
          "Metadata, tags, and summaries make the library searchable and citable.",
      },
    ],
  },
  {
    slug: "reading-papers-three-pass-method",
    titleAr:
      "قراءة الأوراق البحثية (Reading Papers): طريقة المرورات الثلاث من الصفر",
    titleEn: "Reading Research Papers: The Three-Pass Method from Zero",
    summaryAr:
      "ورقة من عشرين صفحة مليئة بالمعادلات تخيف المبتدئ، لكن الباحثين لا يقرأونها من أول سطر لآخر سطر دفعة واحدة. طريقة المرورات الثلاث (Three-Pass Method) تقرأ الورقة على ثلاث جولات متدرجة العمق: مسح سريع للقرار، فهم للبنية والحجج، ثم إعادة بناء نقدية كاملة. تتعلمها عمليًا على ورقة حقيقية، مع التعامل مع المعادلات والرسوم والجداول دون غرق، وتدوين ملخص قابل لإعادة الاستخدام.",
    summaryEn:
      "A twenty-page paper full of equations frightens beginners, but researchers never read it first line to last in one go. The three-pass method reads a paper in three rounds of increasing depth: a quick scan to decide, understanding structure and arguments, then full critical reconstruction. You learn it practically on a real paper, handling equations, figures, and tables without drowning, and writing a reusable summary.",
    duration: "75 دقيقة",
    source: "https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf",
    prerequisitesAr: [
      "درسا حلقة البحث والعثور على الأوراق، أو معرفة هيكل الورقة البحثية.",
      "ورقة واحدة تريد قراءتها فعلًا في اهتمامك.",
      "لا حاجة لفهم كل الرياضيات سلفًا؛ ستتعلم كيف تتعامل معها.",
    ],
    prerequisitesEn: [
      "The research-loop and finding-papers lessons, or knowing paper structure.",
      "One paper you genuinely want to read in your interest.",
      "No need to know all the math beforehand; you will learn how to handle it.",
    ],
    objectivesAr: [
      "تطبيق المرور الأول (First Pass): مسح في عشر دقائق لقرار القراءة أو الترك.",
      "تطبيق المرور الثاني (Second Pass): فهم البنية والحجج والرسوم دون إثباتات.",
      "تطبيق المرور الثالث (Third Pass): إعادة بناء الورقة نقديًا وكأنك مؤلفها.",
      "قراءة المعادلات والجداول والرسوم بأسئلة موجهة بدل الغرق في الرموز.",
      "كتابة ملخص ورقة منظم بأسطر الحلقة الستة يصلح لمراجعة الأدبيات.",
    ],
    objectivesEn: [
      "Apply the first pass: a ten-minute scan to decide read or skip.",
      "Apply the second pass: understand structure, arguments, and figures without proofs.",
      "Apply the third pass: critically reconstruct the paper as if you were its author.",
      "Read equations, tables, and figures with guiding questions instead of drowning in symbols.",
      "Write a structured paper summary in six loop lines fit for a literature review.",
    ],
    explanationAr: [
      "أكبر خطأ للمبتدئ أن يفتح ورقة بحثية ويقرأها كرواية من الصفحة الأولى. الأوراق لا تُكتب لتُقرأ خطيًا؛ تُكتب لتُفحص. طريقة المرورات الثلاث (Three-Pass Method) الشهيرة من البروفيسور سرينيفاسان كيشاف تجعل القراءة قرارات متدرجة: كل مرور أعمق وأبطأ، وتتوقف متى حصلت على ما تحتاجه. معظم الأوراق تستحق المرور الأول فقط، وقليلها الثاني، ونادرها — المؤسسة في مجالك أو التي ستبني عليها — يستحق الثالث. بهذا تدير وقتك كالباحثين: عشرات الأوراق مسحًا، وعشرات فهمًا، ووحدات إعادة بناء.",
      "المرور الأول (First Pass) مسح سريع في خمس إلى عشر دقائق يجيب: هل تستحق هذه الورقة وقتي؟ اقرأ العنوان والملخص (Abstract) والمقدمة، وعناوين الأقسام والعناوين الفرعية، والخاتمة، وألق نظرة على المراجع وميّز ما قرأته منها. في نهايته يجب أن تجيب خمسة أسئلة: ما نوع الورقة (طريقة جديدة؟ تحليل؟ مسح؟)، ما سياقها وأعمالها القريبة، هل افتراضاتها سليمة ظاهريًا، ما مساهماتها المدعاة، وهل هي مكتوبة بوضوح. إن لم تكن في اهتمامك أو بدت ضعيفة، توقف هنا دون ذنب؛ هذا هو الهدف.",
      "المرور الثاني (Second Pass) قراءة أعمق بساعة تقريبًا: اقرأ الورقة كاملة لكن تجاوز الإثباتات والتفاصيل الرياضية الثقيلة مؤقتًا. ركّز على الرسوم والجداول والرسوم البيانية: هل محاورها موسومة؟ هل أشرطة الخطأ (Error Bars) موجودة؟ هل النتائج ذات دلالة إحصائية؟ ضع علامات على المراجع التي يجب قراءتها لاحقًا، ودوّن أسئلتك في الهامش. في نهايته تستطيع شرح مضمون الورقة وحججها لزميل، لكنك قد لا تستطيع إعادة تنفيذها بعد. معظم قراءات الباحث المحترف تقف هنا.",
      "المرور الثالث (Third Pass) إعادة بناء افتراضية (Virtual Re-implementation): تتخيل أنك المؤلف وتعيد اشتقاق كل نتيجة بنفسك، مقارنًا بالورقة، فتكتشف الافتراضات الخفية ونقاط الضعف والابتكارات الحقيقية. يستغرق ساعات إلى أيام، ويُحجز للأوراق المؤسسة أو التي ستبني عليها بحثك مباشرة أو تراجعها رسميًا. في نهايته تستطيع إعادة بناء بنية الورقة كاملة من الذاكرة، وتحديد نقاط قوتها وضعفها، واقتراح تجارب لم يجربها المؤلفون. هذا العمق هو ما يحول القارئ إلى باحث قادر على الإضافة.",
    ],
    explanationEn: [
      "The beginner's biggest mistake is opening a paper and reading it like a novel from page one. Papers are not written to be read linearly; they are written to be examined. The famous three-pass method by Professor Srinivasan Keshav turns reading into graded decisions: each pass deeper and slower, stopping when you have what you need. Most papers deserve only the first pass, fewer the second, and rare ones — founding papers in your field or ones you will build on — the third. This is how researchers manage time: dozens scanned, dozens understood, a handful reconstructed.",
      "The first pass is a quick five-to-ten-minute scan answering: does this paper deserve my time? Read the title, abstract, and introduction, section and subsection headings, the conclusion, and glance at references marking ones you know. By its end answer five questions: what type is it (new method? analysis? survey?), what is its context and closest related work, do its assumptions look sound, what are its claimed contributions, and is it clearly written? If it is outside your interest or looks weak, stop here without guilt; that is the point.",
      "The second pass is a deeper read of about an hour: read the whole paper but skip proofs and heavy mathematical detail for now. Focus on figures, tables, and graphs: are axes labeled? Are error bars present? Are results statistically significant? Mark references to read later and note questions in margins. By its end you can explain the paper's content and arguments to a colleague, though you may not yet reimplement it. Most professional reading stops here.",
      "The third pass is virtual re-implementation: imagine you are the author and re-derive every result yourself, comparing with the paper, discovering hidden assumptions, weaknesses, and true innovations. It takes hours to days and is reserved for founding papers, papers you will directly build on, or papers you formally review. By its end you can reconstruct the paper's full structure from memory, name its strengths and weaknesses, and propose experiments the authors never tried. This depth turns a reader into a researcher capable of adding something.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مرور أول عملي على ورقة حقيقية في عشر دقائق",
          en: "From zero: a practical first pass on a real paper in ten minutes",
        },
        paragraphs: {
          ar: [
            "خذ ورقة «الانتباه هو كل ما تحتاجه» مثالًا تدريبيًا. الدقائق 0-2: العنوان والملخص — نموذج جديد اسمه المحوّل يعتمد على الانتباه فقط، يتفوق في الترجمة بكلفة أقل. الدقائق 2-5: المقدمة — المشكلة بطء الشبكات التكرارية وصعوبة التوازي، والمساهمة المدعاة إلغاء التكرار والالتفاف كليًا. الدقائق 5-8: عناوين الأقسام والرسوم — بنية النموذج، الانتباه متعدد الرؤوس، التجارب على الترجمة. الدقائق 8-10: الخاتمة والمراجع — تعميم متوقع لمهام أخرى. القرار: ورقة مؤسسة تستحق مرورًا ثانيًا وثالثًا.",
            "لاحظ أنك في عشر دقائق عرفت السؤال والفرضية والادعاء دون قراءة معادلة واحدة. هذا هو جوهر المرور الأول: قرار استثمار وقت مبني على خريطة لا على غرق. طبّق الآن على ورقة في اهتمامك بمؤقّت حقيقي، واكتب إجابات الأسئلة الخمسة في دفترك. الكود التالي قالب توثيق مرور أول يولّد أسئلة القرار ويحسب اكتمال إجاباتك.",
          ],
          en: [
            "Take 'Attention Is All You Need' as the training example. Minutes 0-2: title and abstract — a new model, the Transformer, based solely on attention, better at translation at lower cost. Minutes 2-5: introduction — the problem is recurrent networks' slowness and poor parallelism; the claimed contribution is removing recurrence and convolution entirely. Minutes 5-8: section headings and figures — model architecture, multi-head attention, translation experiments. Minutes 8-10: conclusion and references — expected generalization to other tasks. Decision: a founding paper deserving second and third passes.",
            "Notice that in ten minutes you knew the question, hypothesis, and claim without reading one equation. That is the first pass's essence: a time-investment decision based on a map, not drowning. Now apply it to a paper in your interest with a real timer, writing the five questions' answers in your notebook. The code below is a first-pass logging template generating the decision questions and scoring your answer completeness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قالب المرور الأول: أسئلة القرار الخمسة\nquestions = ["نوع الورقة؟", "سياقها وأقرب أعمالها؟", "افتراضاتها سليمة ظاهريًا؟",\n             "مساهماتها المدعاة؟", "مكتوبة بوضوح؟"]\nanswers = {"نوع الورقة؟": "طريقة جديدة: المحوّل",\n           "مساهماتها المدعاة؟": "انتباه فقط، ترجمة أفضل بكلفة أقل",\n           "مكتوبة بوضوح؟": "نعم"}\nfor q in questions:  # عرض كل سؤال وإجابته أو فراغه\n    print(q, "->", answers.get(q, "(لم يُجب بعد)"))\nprint(f"completeness={len(answers)}/{len(questions)}")  # نسبة الاكتمال',
          explanation: {
            ar: "شرح سطرًا سطرًا: قائمة الأسئلة الخمسة، وقاموس إجابات جزئي، وحلقة تعرض الفراغات، ونسبة اكتمال. ورقة لا تستطيع إجابة أسئلتها الخمسة بعد مرور أول إما خارج اهتمامك أو ضعيفة الكتابة؛ في الحالتين قرارك واضح.",
            en: "Line by line: the five questions list, a partial answers dictionary, a loop showing gaps, and a completeness ratio. A paper whose five questions you cannot answer after a first pass is either outside your interest or poorly written; either way your decision is clear.",
          },
          expectedOutput:
            "نوع الورقة؟ -> طريقة جديدة: المحوّل\nسياقها وأقرب أعمالها؟ -> (لم يُجب بعد)\nافتراضاتها سليمة ظاهريًا؟ -> (لم يُجب بعد)\nمساهماتها المدعاة؟ -> انتباه فقط، ترجمة أفضل بكلفة أقل\nمكتوبة بوضوح؟ -> نعم\ncompleteness=3/5",
        },
      },
      {
        title: {
          ar: "المعادلات والرسوم والجداول دون غرق",
          en: "Equations, figures, and tables without drowning",
        },
        paragraphs: {
          ar: [
            "المعادلة (Equation) جملة بلغة رمزية، وتُقرأ كجملة: ما المدخلات؟ ما المخرجات؟ ما الفكرة بحدس؟ معادلة الانتباه الشهيرة Softmax(QK^T/√d)V تُقرأ: قارن كل استعلام Q بمفاتيح K، حوّل التشابه إلى أوزان بمجموع واحد، واجمع القيم V مرجحة بتلك الأوزان. إن فهمت الجملة الحدسية، فالرموز تفاصيل تتبعها عند الحاجة. لا تتوقف عند أول معادلة غامضة؛ ضع علامة وتابع، فكثيرًا ما يشرحها سياق لاحق أو رسم مجاور، وعد إليها في المرور الثالث إن كانت جوهرية.",
            "الجدول (Table) ادعاء مضغوط: اسأل ما خطوط الأساس المقارنة؟ هل المقارنة عادلة (بيانات وكلفة متماثلة)؟ هل توجد أشرطة خطأ أو انحراف معياري أم رقم وحيد؟ الرسم البياني: هل يبدأ المحور من الصفر أم مقصوص يضخم الفرق؟ هل المقياس لوغاريتمي؟ هذه الأسئلة النقدية السريعة هي ما يميز قراءة الباحث عن قراءة المتفرج، وستتعمق في درس المقاييس والإحصاء. تذكّر: مؤلفو الأوراق بشر يقدمون عملهم بأفضل صورة؛ مهمتك أن ترى الصورة كاملة.",
          ],
          en: [
            "An equation is a sentence in symbolic language, read like a sentence: what are the inputs, the outputs, the intuitive idea? The famous attention equation Softmax(QK^T/√d)V reads: compare each query Q with keys K, turn similarities into weights summing to one, and sum values V weighted by them. If you grasp the intuitive sentence, symbols are details to follow when needed. Never stop at the first opaque equation; mark it and continue — later context or a neighboring figure often explains it — and return in the third pass if it is essential.",
            "A table is a compressed claim: ask what baselines are compared, is the comparison fair (same data and cost), are there error bars or standard deviations or a single number? A graph: does the axis start at zero or is it truncated to exaggerate differences? Is the scale logarithmic? These quick critical questions distinguish a researcher's reading from a spectator's, and deepen in the metrics and statistics lessons. Remember: authors are humans presenting work in its best light; your job is to see the whole picture.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رسم مقصوص المحور يضخم فروقًا تافهة",
            en: "Warning: a truncated axis exaggerates trivial differences",
          },
          body: {
            ar: "فرق 0.1% قد يبدو جبلًا إذا بدأ المحور من 89% بدل الصفر. افحص المحاور دائمًا قبل أن تنبهر بأي رسم نتائج.",
            en: "A 0.1% difference can look like a mountain if the axis starts at 89% instead of zero. Always inspect axes before being impressed by any results graph.",
          },
        },
      },
      {
        title: {
          ar: "ملخص الورقة الذي يخدمك بعد شهور",
          en: "The paper summary that serves you months later",
        },
        paragraphs: {
          ar: [
            "قراءة بلا تدوين تتبخر في أسبوع. لكل ورقة قرأتها بمرور ثانٍ فأعمق، اكتب ملخصًا منظمًا في دفترك أو مكتبتك: أسطر الحلقة الستة (سؤال، معروف سابق، فرضية، تجربة وخط أساس، نتيجة وعدم يقين، ما لا تثبته الورقة) مضافًا إليها: لماذا تهمك شخصيًا، وأفكار تجارب أو أسئلة ولّدتها، وروابط لأوراق يجب قراءتها بعدها. هذا الملخص هو وحدة بناء مراجعة أدبياتك لاحقًا؛ عشرون ملخصًا منظمًا تتحول إلى قسم أعمال ذات صلة شبه جاهز.",
            "عادة أسبوعية تصنع باحثًا: ورقة واحدة بمرور ثانٍ كامل وملخص مكتوب كل أسبوع تعني خمسين ورقة مفهومة بعمق في السنة، وهو رصيد يفوق كثيرًا من طلاب الدراسات العليا. الجودة قبل الكمية: ملخص صادق واحد خير من عشرة عناوين مررت عليها. الكود التالي يولّد قالب ملخص ورقة كاملًا جاهزًا للنسخ إلى دفترك لكل قراءة قادمة.",
          ],
          en: [
            "Reading without notes evaporates in a week. For every paper read at second pass or deeper, write a structured summary in your notebook or library: the six loop lines (question, prior knowledge, hypothesis, experiment and baseline, result and uncertainty, what it does not prove) plus why it matters to you personally, experiment ideas or questions it generated, and links to papers to read next. This summary is the building block of your later literature review; twenty structured summaries become a nearly ready related-work section.",
            "A weekly habit makes a researcher: one paper at full second pass with a written summary each week means fifty deeply understood papers a year — a stock exceeding many graduate students. Quality before quantity: one honest summary beats ten skimmed titles. The code below generates a complete paper-summary template ready to copy into your notebook for every coming read.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قالب ملخص ورقة بأسطر الحلقة الستة\nfields = ["السؤال", "المعروف سابقًا", "الفرضية/الطريقة", "التجربة وخط الأساس",\n          "النتيجة وعدم اليقين", "ما لا تثبته الورقة", "لماذا تهمني", "أفكار وأسئلة ولّدتها"]\ntemplate = "# ملخص ورقة: (العنوان، السنة)\\n" + "\\n".join(f"- {f}: " for f in fields)\nprint(template)\nprint("fields:", len(fields))  # عدد حقول الملخص',
          explanation: {
            ar: "شرح سطرًا سطرًا: قائمة حقول الملخص الثمانية، وتركيب قالب نصي منها، وطباعته. انسخه لكل ورقة واملأه في جلسة القراءة نفسها؛ ملخص يُكتب بعد أسبوع من الذاكرة نصف ملخص.",
            en: "Line by line: the eight summary fields, compose a text template from them, and print it. Copy it per paper and fill it in the same reading session; a summary written a week later from memory is half a summary.",
          },
          expectedOutput:
            "# ملخص ورقة: (العنوان، السنة)\n- السؤال: \n- المعروف سابقًا: \n- الفرضية/الطريقة: \n- التجربة وخط الأساس: \n- النتيجة وعدم اليقين: \n- ما لا تثبته الورقة: \n- لماذا تهمني: \n- أفكار وأسئلة ولّدتها: \nfields: 8",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: أي مرور تستحقه هذه الورقة؟",
          en: "Decision: which pass does this paper deserve?",
        },
        headers: {
          ar: ["حالتك مع الورقة", "المرور الكافي", "الزمن التقريبي"],
          en: ["Your situation", "Sufficient pass", "Approximate time"],
        },
        rows: [
          {
            cellsAr: [
              "استكشاف مجال جديد واسع",
              "الأول فقط لعشرات الأوراق",
              "5-10 دقائق لكل ورقة",
            ],
            cellsEn: [
              "Exploring a broad new field",
              "First only, for dozens",
              "5-10 minutes each",
            ],
          },
          {
            cellsAr: [
              "ورقة في صلب اهتمامك",
              "الثاني مع ملخص مكتوب",
              "نحو ساعة",
            ],
            cellsEn: [
              "A paper at your interest's core",
              "Second, with written summary",
              "About an hour",
            ],
          },
          {
            cellsAr: [
              "ستبني عليها بحثك مباشرة",
              "الثالث إعادة بناء كاملة",
              "ساعات إلى أيام",
            ],
            cellsEn: [
              "You will build directly on it",
              "Third, full reconstruction",
              "Hours to days",
            ],
          },
          {
            cellsAr: [
              "تراجعها رسميًا لمؤتمر",
              "الثالث مع نقد موثق",
              "يوم فأكثر",
            ],
            cellsEn: [
              "Formally reviewing it for a venue",
              "Third, with documented critique",
              "A day or more",
            ],
          },
          {
            cellsAr: [
              "خارج اهتمامك بعد المسح",
              "توقف دون ذنب",
              "انتهى في المرور الأول",
            ],
            cellsEn: [
              "Outside your interest after scanning",
              "Stop without guilt",
              "Done at first pass",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: القراءة الخطية من أول سطر كرواية",
          en: "Mistake: linear reading from the first line like a novel",
        },
        body: {
          ar: "الأوراق تُفحص بمرورات متدرجة؛ الغرق في معادلة بالصفحة الثانية قبل فهم الادعاء إضاعة وقت وروح.",
          en: "Papers are examined in graded passes; drowning in a page-two equation before grasping the claim wastes time and morale.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قراءة بلا تدوين",
          en: "Mistake: reading without notes",
        },
        body: {
          ar: "ما لا يُكتب يتبخر. ملخص الحلقة الستة في جلسة القراءة نفسها هو الفرق بين قراءة عابرة ورصيد بحثي.",
          en: "What is not written evaporates. The six-line summary in the same session is the difference between passing reading and research capital.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصديق الجداول والرسوم دون أسئلة نقدية",
          en: "Mistake: believing tables and figures without critical questions",
        },
        body: {
          ar: "افحص خطوط الأساس وعدالة المقارنة وأشرطة الخطأ ومحاور الرسوم قبل قبول أي ادعاء رقمي.",
          en: "Check baselines, comparison fairness, error bars, and graph axes before accepting any numeric claim.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مرورات ثلاثة على ورقة من اختيارك",
          en: "Exercise: three passes on a paper of your choice",
        },
        prompt: {
          ar: "اختر ورقة في اهتمامك. نفّذ مرورًا أول بمؤقّت عشر دقائق واكتب إجابات الأسئلة الخمسة وقرارك. إن استحقت، نفّذ مرورًا ثانيًا واكتب ملخص الحلقة الستة كاملًا مع ثلاث ملاحظات نقدية على جداولها أو رسومها.",
          en: "Choose a paper in your interest. Do a timed ten-minute first pass, write the five answers and your decision. If it deserves it, do a second pass and write the full six-line summary with three critical notes on its tables or figures.",
        },
        requirements: {
          ar: [
            "إجابات الأسئلة الخمسة وقرار مبرر.",
            "ملخص ستة أسطر وثلاث ملاحظات نقدية محددة.",
          ],
          en: [
            "Five answers and a justified decision.",
            "Six-line summary and three specific critical notes.",
          ],
        },
        hint: {
          ar: "المؤقّت صديقك في المرور الأول؛ لا تتجاوز عشر دقائق.",
          en: "The timer is your friend in the first pass; do not exceed ten minutes.",
        },
        solution: {
          language: "markdown",
          code: "# مرور أول: (العنوان)\n- النوع: طريقة جديدة | المساهمة: ... | القرار: مرور ثانٍ لأن...\n# ملخص الحلقة الستة\n- السؤال: ...\n- ملاحظة نقدية: الجدول 2 بلا أشرطة خطأ\n",
          explanation: {
            ar: "قرار موثق وملخص منظم يحولان القراءة إلى رصيد قابل لإعادة الاستخدام.",
            en: "A documented decision and structured summary turn reading into reusable capital.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترجمة معادلة إلى جملة حدسية",
          en: "Exercise: translate an equation into an intuitive sentence",
        },
        prompt: {
          ar: "اختر معادلة مركزية من ورقة قرأتها، واكتب: مدخلاتها، مخرجاتها، جملة حدسية واحدة تشرحها لغير متخصص، ومثالًا عدديًا صغيرًا تحسبه بيدك أو بكود قصير يوضح عملها.",
          en: "Pick a central equation from a paper you read and write: its inputs, outputs, one intuitive sentence explaining it to a non-specialist, and a small numeric example computed by hand or short code showing how it works.",
        },
        requirements: {
          ar: [
            "مدخلات ومخرجات وجملة حدسية واضحة.",
            "مثال عددي صغير صحيح الحساب.",
          ],
          en: [
            "Inputs, outputs, and a clear intuitive sentence.",
            "A small numeric example with correct arithmetic.",
          ],
        },
        hint: {
          ar: "اسأل: ماذا يحدث لو كبرت قيمة ما أو صغرت؟ الحدس يولد من التغيير.",
          en: "Ask: what happens if a value grows or shrinks? Intuition is born from change.",
        },
        solution: {
          language: "python",
          code: "# مثال عددي: أوزان انتباه من درجات تشابه\nimport math\nscores = [2.0, 1.0, 0.5]  # درجات تشابه الاستعلام مع ثلاثة مفاتيح\nexps = [math.exp(s) for s in scores]  # الأسّي يجعلها موجبة\nweights = [e / sum(exps) for e in exps]  # التطبيع ليكون المجموع واحدًا\nprint([round(w, 3) for w in weights], 'sum=', round(sum(weights), 3))",
          explanation: {
            ar: "معادلة تتحول إلى جملة ومثال عددي تصبح أداة تفكير لا رمزًا مخيفًا.",
            en: "An equation turned into a sentence and numeric example becomes a thinking tool, not a frightening symbol.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأوراق تُفحص بمرورات متدرجة لا تُقرأ كروايات.",
      "المرور الأول قرار استثمار وقت في عشر دقائق بالأسئلة الخمسة.",
      "المرور الثاني فهم البنية والحجج والرسوم دون إثباتات.",
      "المرور الثالث إعادة بناء نقدية للأوراق المؤسسة فقط.",
      "ملخص الحلقة الستة المكتوب فورًا هو رصيدك البحثي الحقيقي.",
    ],
    takeawaysEn: [
      "Papers are examined in graded passes, not read like novels.",
      "First pass: a ten-minute time-investment decision via five questions.",
      "Second pass: structure, arguments, and figures without proofs.",
      "Third pass: critical reconstruction, for founding papers only.",
      "The immediately written six-line summary is your real research capital.",
    ],
    glossary: [
      {
        term: "المرور الأول (First Pass)",
        definition: {
          ar: "مسح سريع لقرار هل تستحق الورقة وقتًا أعمق.",
          en: "A quick scan deciding whether the paper deserves deeper time.",
        },
      },
      {
        term: "الملخص (Abstract)",
        definition: {
          ar: "فقرة تلخص سؤال الورقة وطريقتها ونتيجتها.",
          en: "A paragraph summarizing the paper's question, method, and result.",
        },
      },
      {
        term: "أشرطة الخطأ (Error Bars)",
        definition: {
          ar: "علامات على الرسم تبين عدم يقين القياس حول القيمة.",
          en: "Marks on a graph showing measurement uncertainty around a value.",
        },
      },
      {
        term: "إعادة البناء الافتراضية (Virtual Re-implementation)",
        definition: {
          ar: "تخيل أنك المؤلف وإعادة اشتقاق النتائج لاكتشاف الافتراضات.",
          en: "Imagining you are the author and re-deriving results to expose assumptions.",
        },
      },
      {
        term: "المساهمة المدعاة (Claimed Contribution)",
        definition: {
          ar: "ما يدعي المؤلفون أن ورقتهم أضافته جديدًا.",
          en: "What the authors claim their paper newly added.",
        },
      },
      {
        term: "الافتراض الخفي (Hidden Assumption)",
        definition: {
          ar: "شرط غير مصرح به تعتمد عليه النتيجة وقد لا يعمم.",
          en: "An unstated condition the result depends on that may not generalize.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# المرورات الثلاث: العمق والزمن والهدف\npasses = [("الأول", "10 دقائق", "قرار"), ("الثاني", "ساعة", "فهم"), ("الثالث", "ساعات-أيام", "إعادة بناء")]\nfor name, time, goal in passes:\n    print(f"المرور {name}: {time} -> {goal}")',
    quiz: [
      {
        questionAr: "فتحت ورقة جديدة في مجال تستكشفه. أول فعل صحيح؟",
        questionEn:
          "You open a new paper in a field you are exploring. First correct action?",
        optionsAr: [
          "مرور أول: ملخص ومقدمة وعناوين وخاتمة في عشر دقائق",
          "قراءة الإثباتات من الصفحة الأولى، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "حفظ المعادلات، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "مراسلة المؤلفين، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "First pass: abstract, introduction, headings, conclusion in ten minutes",
          "Read proofs from page one, without any further checking or fair comparison",
          "Memorize equations, because the number alone always suffices for judgment",
          "Email the authors, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr: "المرور الأول قرار استثمار وقت قبل أي غوص.",
        explanationEn:
          "The first pass is a time-investment decision before any dive.",
      },
      {
        questionAr: "جدول نتائج بلا أشرطة خطأ وفرق 0.2% عن خط الأساس. موقفك؟",
        questionEn:
          "A results table with no error bars and a 0.2% gap over baseline. Your stance?",
        optionsAr: [
          "تفوق مؤكد، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "فرق قد يكون ضجيجًا عشوائيًا؛ أطلب عدم يقين وتكرارًا",
          "رفض الورقة كلها فورًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "الفرق صغير إذن الطريقة فاشلة قطعًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Confirmed superiority, without any further checking or fair comparison",
          "The gap may be random noise; demand uncertainty and repetition",
          "Reject the whole paper immediately, because the number alone always suffices for judgment",
          "Small gap means certain failure, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr:
          "دون عدم يقين لا تعرف إن كان الفرق حقيقيًا أم صدفة بذرة واحدة.",
        explanationEn:
          "Without uncertainty you cannot tell a real gap from one seed's luck.",
      },
      {
        questionAr: "متى يستحق المرور الثالث وقته؟",
        questionEn: "When does the third pass deserve its time?",
        optionsAr: [
          "لكل ورقة تمر عليك، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "لأقصر الأوراق فقط، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "لورقة مؤسسة أو ستبني عليها أو تراجعها رسميًا",
          "لا يستحق أبدًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "For every paper you meet, without any further checking or fair comparison",
          "Only for the shortest papers, because the number alone always suffices for judgment",
          "For a founding paper, one you build on, or one you formally review",
          "Never, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr:
          "إعادة البناء مكلفة وتُحجز لما يغير تفكيرك أو عملك مباشرة.",
        explanationEn:
          "Reconstruction is expensive and reserved for what directly changes your thinking or work.",
      },
      {
        questionAr:
          "رسم بياني يبدأ محوره من 89% ويظهر فرقًا ضخمًا بين طريقتين. أول فحص؟",
        questionEn:
          "A graph's axis starts at 89% showing a huge gap between methods. First check?",
        optionsAr: [
          "ألوان الرسم، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "عدد الصفحات، دون توثيق أو تحقق مستقل من النتيجة",
          "اسم المؤلف الأول، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "القيم الفعلية؛ المحور المقصوص قد يضخم فرقًا تافهًا",
        ],
        optionsEn: [
          "Graph colors, without any further checking or fair comparison",
          "Page count, without documentation or independent verification",
          "First author's name, because the number alone always suffices for judgment",
          "Actual values; the truncated axis may exaggerate a trivial gap",
        ],
        answer: 3,
        explanationAr:
          "المحاور المقصوصة حيلة عرض شائعة؛ الأرقام الفعلية هي الحكم.",
        explanationEn:
          "Truncated axes are a common display trick; actual numbers are the judge.",
      },
    ],
  },
  {
    slug: "literature-review-related-work",
    titleAr:
      "مراجعة الأدبيات والأعمال ذات الصلة (Literature Review & Related Work): من أكوام أوراق إلى خريطة مجال",
    titleEn:
      "Literature Review and Related Work: From Piles of Papers to a Field Map",
    summaryAr:
      "مراجعة الأدبيات (Literature Review) ليست قائمة ملخصات متتابعة؛ إنها خريطة منظمة لما يعرفه المجال، وأين تتفق الأعمال وتختلف، وأين الفجوة (Gap) التي سيملؤها بحثك. تتعلم من الصفر تجميع الأوراق في محاور (Themes)، وبناء جدول مقارنة (Comparison Table)، وصياغة قسم الأعمال ذات الصلة (Related Work) الذي يقنع القارئ أن سؤالك مهم ولم يُجب بعد، دون إساءة لأعمال سابقة أو ادعاء أولوية كاذبة.",
    summaryEn:
      "A literature review is not a list of consecutive summaries; it is an organized map of what the field knows, where works agree and disagree, and where the gap your research will fill lies. From zero you learn grouping papers into themes, building a comparison table, and writing a related-work section convincing readers your question matters and is unanswered — without disparaging prior work or claiming false priority.",
    duration: "80 دقيقة",
    source: "https://www.cs.cmu.edu/~aldrich/courses/654-sp07/notes/review.pdf",
    prerequisitesAr: [
      "دروس العثور على الأوراق وقراءتها بالمرورات الثلاث.",
      "مكتبة أوراق أولية وملخصات حلقة ستة لعدة أوراق في موضوع واحد.",
      "سؤال بحثي أولي أو اهتمام محدد تريد رسم خريطته.",
    ],
    prerequisitesEn: [
      "The finding-papers and three-pass reading lessons.",
      "An initial paper library with six-line summaries for several papers on one topic.",
      "An initial research question or defined interest you want to map.",
    ],
    objectivesAr: [
      "التمييز بين مراجعة أدبيات منظمة وقائمة ملخصات متتابعة.",
      "تجميع الأوراق في محاور موضوعية (Themes) ومدارس فكرية متنافسة.",
      "بناء جدول مقارنة يبرز الطرق والبيانات والنتائج والحدود لكل عمل.",
      "تحديد فجوة بحثية (Research Gap) حقيقية وصياغتها بإقناع وصدق.",
      "كتابة قسم أعمال ذات صلة (Related Work) بأسلوب أكاديمي منصف.",
    ],
    objectivesEn: [
      "Distinguish an organized literature review from a list of summaries.",
      "Group papers into thematic axes and competing schools of thought.",
      "Build a comparison table highlighting methods, data, results, and limits.",
      "Identify a real research gap and phrase it convincingly and honestly.",
      "Write a related-work section in fair academic style.",
    ],
    explanationAr: [
      "تخيل أنك تدخل مدينة جديدة: قائمة بأسماء شوارعها لا تفيدك؛ خريطة تبين الأحياء والطرق الرئيسة والفراغات غير المبنية هي ما تحتاجه. مراجعة الأدبيات (Literature Review) خريطة مجال بحثي: ما الأسئلة التي طُرحت، ما الطرق التي جُربت، أين نجحت وأين فشلت، وما الذي لم يُجرب بعد. الخطأ الأشهر للمبتدئ كتابة فقرة لكل ورقة بترتيب قراءتها: «قال فلان كذا، وقال علان كذا» — هذه قائمة لا خريطة، ولا تقنع أحدًا أن بحثك له مكان. المراجعة الجيدة تنظم الأعمال في محاور (Themes) وتقارنها وتنقدها وتصل بها إلى فجوة واضحة.",
      "التجميع في محاور يبدأ من ملخصات الحلقة الستة التي كتبتها: صنّف الأوراق حسب الطريقة (قواعد، تعلم آلي تقليدي، شبكات عميقة، نماذج لغوية)، أو حسب نوع البيانات، أو حسب السؤال الفرعي الذي تجيب عنه. داخل كل محور، رتّب الأعمال زمنيًا أو من الأبسط للأعقد، وبيّن كيف بنى كل عمل على سابقه وما الذي أضافه وما حدوده. لاحظ المدارس المتنافسة: أحيانًا ينقسم المجال حول فرضيتين متعارضتين، ورسم هذا الانقسام بوضوح نصف قيمة المراجعة. جدول المقارنة (Comparison Table) بأعمدة: العمل، الطريقة، البيانات، النتيجة، الحد الرئيس — يجعل المقارنة بصرية فورية ويكشف الفجوات بنظرة.",
      "الفجوة البحثية (Research Gap) هي ما لم يُعرف أو لم يُجرب أو لم يُقَس جيدًا، وهي مبرر وجود بحثك. فجوات حقيقية أنواع: سؤال لم يُطرح أصلًا، طريقة لم تُطبق على لغة أو بيانات معينة (كالعربية ولهجاتها)، نتيجة متنازع عليها بين دراسات متعارضة، مقياس لا يعكس الاستخدام الحقيقي، أو كلفة باهظة تحتاج بديلًا أرخص. احذر الفجوة المصطنعة: «لم يستخدم أحد طريقتي المفضلة هنا» ليست فجوة إن لم يكن لاستخدامها سبب مقنع. الفجوة القوية تربط المجهول بأهمية عملية أو نظرية: من سيتغير فهمه أو عمله إذا عرفنا الإجابة؟",
      "قسم الأعمال ذات الصلة (Related Work) في ورقتك هو مراجعة أدبيات مضغوطة بهدف إقناعي مزدوج: إثبات أنك تعرف المجال بعمق، وأن مساهمتك جديدة ومهمة. أسلوبه أكاديمي منصف: اذكر أقوى الأعمال السابقة باحترام ودقة، ولا تخفِ عملًا قريبًا منك أملًا ألا يلاحظه المحكمون — سيلاحظونه، وسيكلفك مصداقيتك. صِف حدود الأعمال السابقة بلغة وقائعية لا هجومية: «ركزت دراسات كذا على الفصحى، وبقيت اللهجات أقل دراسة» لا «فشلت الدراسات السابقة». واختم كل محور بجملة تربطه بسؤالك: «لذلك يبقى سؤال كذا مفتوحًا، وهو ما يعالجه هذا العمل».",
    ],
    explanationEn: [
      "Imagine entering a new city: a list of street names does not help; a map showing districts, main roads, and unbuilt spaces is what you need. A literature review is a research field's map: what questions were asked, what methods tried, where they succeeded and failed, and what remains untried. The beginner's most common error is one paragraph per paper in reading order — 'X said this, Y said that' — a list, not a map, convincing nobody your research has a place. A good review organizes works into themes, compares and critiques them, and arrives at a clear gap.",
      "Grouping into themes starts from your six-line summaries: classify papers by method (rules, classical machine learning, deep networks, language models), by data type, or by the sub-question each answers. Within each theme, order works chronologically or simplest to most complex, showing how each built on predecessors, what it added, and its limits. Notice competing schools: sometimes a field splits around two opposing hypotheses, and drawing that split clearly is half the review's value. A comparison table with columns — work, method, data, result, main limit — makes comparison instantly visual and reveals gaps at a glance.",
      "The research gap is what is unknown, untried, or poorly measured, and it justifies your research's existence. Real gaps have types: a question never asked, a method never applied to a language or data type (such as Arabic and its dialects), a result disputed between conflicting studies, a metric not reflecting real use, or a prohibitive cost needing a cheaper alternative. Beware the manufactured gap: 'nobody used my favorite method here' is no gap without a convincing reason to use it. A strong gap ties the unknown to practical or theoretical importance: whose understanding or work changes if we learn the answer?",
      "The related-work section of your paper is a compressed literature review with a double persuasive goal: proving you know the field deeply, and that your contribution is new and important. Its style is fair and academic: cite the strongest prior works respectfully and accurately, and never hide a work close to yours hoping reviewers will not notice — they will, and it will cost your credibility. Describe prior limits in factual, non-attacking language: 'studies X focused on Modern Standard Arabic, leaving dialects less studied', not 'previous studies failed'. Close each theme with a sentence tying it to your question: 'thus question X remains open, which this work addresses'.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: من ملخصات متفرقة إلى جدول مقارنة يكشف الفجوة",
          en: "From zero: from scattered summaries to a comparison table revealing the gap",
        },
        paragraphs: {
          ar: [
            "لنبنِ مثالًا صغيرًا: أربع دراسات افتراضية عن تصنيف مشاعر العربية. الأولى قاموس كلمات على فصحى بدقة 72%. الثانية تعلم آلي تقليدي على فصحى 81%. الثالثة نموذج لغوي مدرب مسبقًا على فصحى 89%. الرابعة نموذج لغوي على لهجة واحدة 84%. ضعها في جدول مقارنة بأعمدة الطريقة والبيانات والدقة والحد، وستقفز الفجوة إلى عينك: لا دراسة قارنت الفصحى واللهجات المتعددة بنفس الطريقة والبيانات المتوازنة، ولا دراسة فحصت أثر التشكيل. هكذا تولد الأسئلة البحثية من الجداول لا من الفراغ.",
            "الكود التالي يبني جدول المقارنة هذا ويطبع تحليلًا بسيطًا: أفضل دقة، والبيانات غير المغطاة. لاحظ أن الأرقام افتراضية تعليمية؛ في بحثك الحقيقي كل رقم من ورقة موثقة بمرجعها. القاعدة: لا رقم في جدول مقارنة بلا مصدر تستطيع الإشارة إليه، ولا مقارنة بين أرقام من بيانات مختلفة دون تنبيه صريح أن المقارنة غير مباشرة.",
          ],
          en: [
            "Build a small example: four hypothetical Arabic sentiment studies. First, a word dictionary on Modern Standard Arabic at 72% accuracy. Second, classical machine learning on MSA at 81%. Third, a pretrained language model on MSA at 89%. Fourth, a language model on one dialect at 84%. Put them in a comparison table with method, data, accuracy, and limit columns, and the gap jumps out: no study compared MSA and multiple dialects with the same method and balanced data, and none examined diacritics' effect. This is how research questions are born from tables, not vacuum.",
            "The code below builds this comparison table and prints a simple analysis: best accuracy and uncovered data types. Note the numbers are hypothetical teaching values; in real research every number comes from a documented paper. The rule: no number in a comparison table without a citable source, and no comparing numbers from different datasets without explicitly warning the comparison is indirect.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# جدول مقارنة دراسات افتراضية تعليمية عن مشاعر العربية\nstudies = [\n    {"work": "A", "method": "قاموس", "data": "فصحى", "acc": 72, "limit": "لا سياق"},\n    {"work": "B", "method": "تعلم آلي تقليدي", "data": "فصحى", "acc": 81, "limit": "سمات يدوية"},\n    {"work": "C", "method": "نموذج لغوي", "data": "فصحى", "acc": 89, "limit": "كلفة عالية"},\n    {"work": "D", "method": "نموذج لغوي", "data": "لهجة واحدة", "acc": 84, "limit": "لهجة واحدة فقط"},\n]\nfor s in studies:  # طباعة صفوف الجدول\n    print(s["work"], s["method"], "|", s["data"], "|", s["acc"], "% |", s["limit"])\ncovered = {s["data"] for s in studies}  # أنواع البيانات المغطاة\nprint("covered:", covered)\nprint("gap: لا مقارنة موحدة فصحى مقابل لهجات متعددة، ولا أثر للتشكيل")',
          explanation: {
            ar: "شرح سطرًا سطرًا: قائمة دراسات بقواميس، طباعة صفوف، جمع البيانات المغطاة بمجموعة، ثم صياغة الفجوة. الجدول الجيد لا يعرض الأعمال فقط؛ إنه يولّد سؤالك التالي أمام عينيك.",
            en: "Line by line: a list of study dictionaries, print rows, collect covered data types in a set, then phrase the gap. A good table does not merely display works; it generates your next question before your eyes.",
          },
          expectedOutput:
            "A قاموس | فصحى | 72 % | لا سياق\nB تعلم آلي تقليدي | فصحى | 81 % | سمات يدوية\nC نموذج لغوي | فصحى | 89 % | كلفة عالية\nD نموذج لغوي | لهجة واحدة | 84 % | لهجة واحدة فقط\ncovered: {'لهجة واحدة', 'فصحى'}\ngap: لا مقارنة موحدة فصحى مقابل لهجات متعددة، ولا أثر للتشكيل",
        },
      },
      {
        title: {
          ar: "كتابة محور أعمال ذات صلة: نموذج مشروح",
          en: "Writing a related-work theme: an annotated model",
        },
        paragraphs: {
          ar: [
            "اقرأ هذا النموذج الصغير وتأمل بنيته: «بدأ تصنيف مشاعر العربية بطرق قاموسية حققت دقة محدودة لغياب السياق (أ). ثم حسّن التعلم الآلي التقليدي النتائج بسمات مصممة يدويًا لكنه ظل حساسًا لاختلاف المجال (ب). وقفزت النماذج اللغوية المدربة مسبقًا بالدقة على الفصحى (ج)، بينما اقتصرت دراسات اللهجات على لهجة واحدة وبيانات صغيرة (د). لذلك يبقى أثر تنوع اللهجات والتشكيل، بمقارنة موحدة عادلة، سؤالًا مفتوحًا يعالجه هذا العمل.» لاحظ: محور واحد متدفق، كل جملة عمل وتطور وحد، وخاتمة تربط بالفجوة والسؤال.",
            "قواعد الأسلوب: فعل ماضٍ للأعمال السابقة وحاضر لحقائق المجال، استشهاد بعد كل ادعاء منسوب، لا مبالغة في نقد السابقين ولا تقليل منهم، وتجنب «الأول من نوعه» إلا بعد بحث موثق شامل يثبته. اكتب المحور من جدول مقارنتك لا من ذاكرتك، وكل رقم تذكره قابل للتتبع إلى ورقته. المحكم الخبير يعرف هذه الأعمال؛ دقتك في عرضها أول اختبار لمصداقيتك كباحث.",
          ],
          en: [
            "Read this miniature model and study its structure: 'Arabic sentiment classification began with dictionary methods achieving limited accuracy for lack of context (A). Classical machine learning then improved results with hand-designed features but remained sensitive to domain shift (B). Pretrained language models leapt in accuracy on Modern Standard Arabic (C), while dialect studies were confined to one dialect and small data (D). The effect of dialect diversity and diacritics, under a unified fair comparison, therefore remains an open question this work addresses.' Notice: one flowing theme, each sentence a work, its advance, and its limit, closing by tying to gap and question.",
            "Style rules: past tense for prior works, present for field facts, a citation after every attributed claim, no exaggerating criticism or belittling predecessors, and avoid 'first of its kind' unless a documented comprehensive search proves it. Write the theme from your comparison table, not memory, with every number traceable to its paper. Expert reviewers know these works; your accuracy presenting them is the first test of your credibility as a researcher.",
          ],
        },
      },
      {
        title: {
          ar: "مراجعات منهجية ومسوح: عندما تكون المراجعة هي البحث نفسه",
          en: "Systematic reviews and surveys: when the review itself is the research",
        },
        paragraphs: {
          ar: [
            "أحيانًا تكون مراجعة الأدبيات هي المساهمة البحثية ذاتها: ورقة مسح (Survey) ترسم خريطة مجال كامل وتُستشهد بها آلاف المرات لأنها توفر على كل قادم جديد شهورًا. المراجعة المنهجية (Systematic Review) أصرّم: بروتوكول معلن مسبقًا لاستراتيجية البحث ومعايير الإدراج والاستبعاد، بحيث يستطيع غيرك إعادة المراجعة والوصول لمجموعة الأوراق نفسها تقريبًا. هذا النوع شائع في الطب ويتزايد في الذكاء الاصطناعي مع انفجار النشر، خاصة لأسئلة مثل «ماذا نعرف فعلًا عن تحيز النماذج ضد العربية؟».",
            "إن كتبت مراجعة يومًا، فاستراتيجية بحثك الموثقة من درس العثور على الأوراق هي أساسها: مفاهيم ومرادفات وأدوات وتواريخ ومعايير اختيار. قيمة المراجعة ليست في عدد الأوراق المجمعة بل في التنظيم والنقد والتركيب (Synthesis): أين تتفق الدراسات وأين تتناقض ولماذا، وما الأسئلة التي لم يطرحها أحد. مراجعة تجمع مئتي ورقة بلا تركيب كومة؛ ومراجعة تركّب خمسين ورقة في خريطة واضحة مساهمة حقيقية.",
          ],
          en: [
            "Sometimes the literature review is itself the research contribution: a survey paper mapping a whole field, cited thousands of times because it saves every newcomer months. A systematic review is stricter: a pre-declared protocol for search strategy and inclusion/exclusion criteria, so others can repeat the review and reach nearly the same paper set. Common in medicine, it is growing in AI as publication explodes, especially for questions like 'what do we actually know about model bias against Arabic?'.",
            "If you ever write a review, your documented search strategy from the finding-papers lesson is its foundation: concepts, synonyms, tools, dates, selection criteria. A review's value is not the count of collected papers but organization, critique, and synthesis: where studies agree, where they conflict and why, and which questions nobody asked. A review gathering two hundred papers without synthesis is a pile; one synthesizing fifty into a clear map is a real contribution.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب المراجعة قبل التجارب لا بعدها",
            en: "Tip: write the review before experiments, not after",
          },
          body: {
            ar: "مراجعة أدبيات مبكرة تمنعك من تجربة ما جُرب وفشل، وتحدد خطوط الأساس القوية التي يجب مقارنتها، وتصوغ سؤالك بدقة. من يؤجلها لنهاية البحث يكتشف متأخرًا أن فكرته منشورة.",
            en: "An early literature review stops you trying what was tried and failed, identifies the strong baselines you must compare against, and sharpens your question. Postponing it to the end means discovering late that your idea is already published.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: كيف تنظم مراجعتك؟",
          en: "Decision: how do you organize your review?",
        },
        headers: {
          ar: ["وضع الأدبيات", "التنظيم الأنسب", "لماذا"],
          en: ["Literature situation", "Best organization", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "طرق متنوعة لنفس المهمة",
              "محاور حسب الطريقة",
              "المقارنة بين المدارس هي القصة",
            ],
            cellsEn: [
              "Diverse methods for one task",
              "Themes by method",
              "Comparing schools is the story",
            ],
          },
          {
            cellsAr: [
              "مجال تطور عبر عقود",
              "محاور زمنية داخل كل موضوع",
              "التطور التاريخي يشرح الحاضر",
            ],
            cellsEn: [
              "A field evolving over decades",
              "Chronological within themes",
              "Historical development explains the present",
            ],
          },
          {
            cellsAr: [
              "فرضيتان متنازعتان",
              "محور لكل معسكر وحججه",
              "رسم الانقسام نصف القيمة",
            ],
            cellsEn: [
              "Two disputed hypotheses",
              "A theme per camp and its arguments",
              "Drawing the split is half the value",
            ],
          },
          {
            cellsAr: [
              "بيانات ولغات متفاوتة التغطية",
              "محاور حسب البيانات واللغة",
              "الفجوات الجغرافية واللغوية تظهر",
            ],
            cellsEn: [
              "Uneven data and language coverage",
              "Themes by data and language",
              "Geographic and linguistic gaps appear",
            ],
          },
          {
            cellsAr: [
              "أدبيات قليلة جدًا",
              "محور واحد مع توسيع للجوار",
              "ندرة الأدبيات نفسها فجوة موثقة",
            ],
            cellsEn: [
              "Very sparse literature",
              "One theme plus neighboring fields",
              "Scarcity itself is a documented gap",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فقرة لكل ورقة بترتيب القراءة",
          en: "Mistake: one paragraph per paper in reading order",
        },
        body: {
          ar: "هذه قائمة ملخصات لا خريطة. نظم في محاور وقارن وانقد واختم كل محور بربطه بسؤالك.",
          en: "That is a summary list, not a map. Organize into themes, compare, critique, and tie each theme to your question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء عمل قريب من فكرتك",
          en: "Mistake: hiding a work close to your idea",
        },
        body: {
          ar: "المحكمون سيجدونه وستخسر مصداقيتك. اذكره بإنصاف وبيّن فرقك الدقيق عنه؛ القرب لا يلغي الإضافة.",
          en: "Reviewers will find it and you will lose credibility. Cite it fairly and state your precise difference; closeness does not cancel contribution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء «الأول من نوعه» بلا بحث شامل موثق",
          en: "Mistake: claiming 'first of its kind' without documented comprehensive search",
        },
        body: {
          ar: "ادعاء أولوية كاذب واحد يهدم ثقة القارئ بكل شيء. قل «على حد علمنا» بعد بحث موثق، أو صِف فرقك دون ادعاء أولوية.",
          en: "One false priority claim destroys reader trust in everything. Say 'to our knowledge' after documented search, or describe your difference without priority claims.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدول مقارنة لموضوعك",
          en: "Exercise: a comparison table for your topic",
        },
        prompt: {
          ar: "اختر خمس إلى ثماني أوراق في موضوع واحد من مكتبتك، وابنِ جدول مقارنة بأعمدة: العمل والسنة، الطريقة، البيانات، النتيجة، الحد الرئيس. ثم اكتب ثلاث جمل: أين تتفق الأعمال؟ أين تتناقض؟ ما الفجوة الأوضح؟",
          en: "Pick five to eight papers on one topic from your library and build a comparison table: work and year, method, data, result, main limit. Then write three sentences: where do works agree? Where conflict? What is the clearest gap?",
        },
        requirements: {
          ar: [
            "جدول كامل بأرقام موثقة المصادر.",
            "ثلاث جمل تركيب لا تلخيص متتابع.",
          ],
          en: [
            "Complete table with source-documented numbers.",
            "Three synthesis sentences, not sequential summary.",
          ],
        },
        hint: {
          ar: "الفجوة غالبًا خلية فارغة في الجدول: تركيبة طريقة وبيانات لم تُجرب.",
          en: "The gap is often an empty table cell: an untried method-data combination.",
        },
        solution: {
          language: "markdown",
          code: "| العمل | الطريقة | البيانات | النتيجة | الحد |\n|---|---|---|---|---|\n| أ 2020 | قاموس | فصحى | 72% | لا سياق |\n| ج 2023 | نموذج لغوي | فصحى | 89% | كلفة |\nالفجوة: لا مقارنة موحدة عبر اللهجات.\n",
          explanation: {
            ar: "جدول مقارنة جيد يولّد سؤال البحث ويبرره في آن واحد.",
            en: "A good comparison table both generates and justifies the research question.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محور أعمال ذات صلة من جدولك",
          en: "Exercise: a related-work theme from your table",
        },
        prompt: {
          ar: "اكتب فقرة أعمال ذات صلة من 150-200 كلمة من جدول مقارنتك: محور متدفق، كل عمل بتطوره وحده، استشهاد لكل ادعاء، وخاتمة تربط بالفجوة وسؤالك. راجعها بقائمة: إنصاف، دقة أرقام، لا ادعاء أولوية غير مثبت.",
          en: "Write a 150-200 word related-work paragraph from your comparison table: a flowing theme, each work with its advance and limit, a citation per claim, and a close tying to gap and question. Review it against: fairness, numeric accuracy, no unproven priority claim.",
        },
        requirements: {
          ar: [
            "فقرة متماسكة لا قائمة جمل منفصلة.",
            "خاتمة صريحة بالفجوة وسؤالك.",
          ],
          en: [
            "A coherent paragraph, not disconnected sentences.",
            "An explicit close with gap and your question.",
          ],
        },
        hint: {
          ar: "اقرأ الفقرة بصوت عالٍ؛ التعثر يكشف الجمل المكدسة.",
          en: "Read the paragraph aloud; stumbling reveals stacked sentences.",
        },
        solution: {
          language: "markdown",
          code: "بدأت دراسات كذا بطرق... ثم حسّنت... بينما اقتصرت... لذلك يبقى سؤال... مفتوحًا، وهو ما يعالجه هذا العمل.\n",
          explanation: {
            ar: "بنية المحور المتدفق المنتهي بالفجوة هي قالب قسم الأعمال ذات الصلة كله.",
            en: "The flowing theme ending in the gap is the whole related-work section's template.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مراجعة الأدبيات خريطة مجال لا قائمة ملخصات متتابعة.",
      "المحاور الموضوعية وجدول المقارنة يكشفان الاتفاق والتناقض والفجوة.",
      "الفجوة الحقيقية مجهول مهم، لا مجرد طريقة لم تُستخدم.",
      "اذكر أقوى الأعمال السابقة بإنصاف؛ إخفاؤها يدمر المصداقية.",
      "اكتب المراجعة قبل التجارب لتحديد سؤالك وخطوط أساسك.",
    ],
    takeawaysEn: [
      "A literature review is a field map, not a list of summaries.",
      "Themes and a comparison table reveal agreement, conflict, and gap.",
      "A real gap is an important unknown, not merely an unused method.",
      "Cite the strongest prior work fairly; hiding it destroys credibility.",
      "Write the review before experiments to fix your question and baselines.",
    ],
    glossary: [
      {
        term: "مراجعة الأدبيات (Literature Review)",
        definition: {
          ar: "خريطة منظمة لما يعرفه المجال وأين فجواته.",
          en: "An organized map of what the field knows and where its gaps are.",
        },
      },
      {
        term: "الأعمال ذات الصلة (Related Work)",
        definition: {
          ar: "قسم الورقة الذي يضع مساهمتك بين الأعمال السابقة.",
          en: "The paper section placing your contribution among prior works.",
        },
      },
      {
        term: "المحور الموضوعي (Theme)",
        definition: {
          ar: "مجموعة أعمال يجمعها طريقة أو سؤال أو بيانات.",
          en: "A group of works sharing a method, question, or data type.",
        },
      },
      {
        term: "الفجوة البحثية (Research Gap)",
        definition: {
          ar: "مجهول مهم لم يُجب أو لم يُقَس جيدًا بعد.",
          en: "An important unknown not yet answered or well measured.",
        },
      },
      {
        term: "التركيب (Synthesis)",
        definition: {
          ar: "دمج نتائج دراسات متعددة في فهم موحد ونقدي.",
          en: "Merging multiple studies' results into unified critical understanding.",
        },
      },
      {
        term: "جدول المقارنة (Comparison Table)",
        definition: {
          ar: "عرض بصري للطرق والبيانات والنتائج والحدود جنبًا لجنب.",
          en: "A visual side-by-side of methods, data, results, and limits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# من أكوام أوراق إلى محاور: عدّ الأوراق في كل محور\nthemes = {"قاموسية": 3, "تعلم آلي تقليدي": 5, "نماذج لغوية": 8, "لهجات": 2}\nfor theme, count in themes.items():\n    print(theme, count, "#" * count)  # شريط بسيط يبين كثافة كل محور\nprint("thinnest theme = potential gap:", min(themes, key=themes.get))',
    quiz: [
      {
        questionAr: "مراجعة أدبيات كتبت فقرة لكل ورقة بترتيب قراءتها. مشكلتها؟",
        questionEn:
          "A review wrote one paragraph per paper in reading order. Its problem?",
        optionsAr: [
          "قائمة ملخصات لا خريطة مقارنة ونقد وتركيب",
          "طويلة جدًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "فيها استشهادات كثيرة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "مكتوبة بالماضي، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "A summary list, not a map of comparison, critique, and synthesis",
          "Too long, without any further checking or fair comparison",
          "Too many citations, because the number alone always suffices for judgment",
          "Written in past tense, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr:
          "التنظيم في محاور مع مقارنة وتركيب هو ما يجعلها مراجعة لا قائمة.",
        explanationEn:
          "Thematic organization with comparison and synthesis makes it a review, not a list.",
      },
      {
        questionAr:
          "وجدت عملًا قريبًا جدًا من فكرتك منشورًا العام الماضي. التصرف الصحيح؟",
        questionEn:
          "You find a work very close to your idea published last year. Correct action?",
        optionsAr: [
          "إخفاؤه عن المراجعة، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "ذكره بإنصاف وبيان فرقك الدقيق أو تعديل سؤالك",
          "مهاجمته بلا دليل، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "ترك المجال كله فورًا، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Hide it from the review, without any further checking or fair comparison",
          "Cite it fairly, state your precise difference, or adjust your question",
          "Attack it without evidence, because the number alone always suffices for judgment",
          "Abandon the field immediately, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr:
          "الإنصاف والدقة يحفظان المصداقية، والفرق الدقيق قد يكون مساهمتك.",
        explanationEn:
          "Fairness and accuracy preserve credibility; the precise difference may be your contribution.",
      },
      {
        questionAr: "أي فجوة بحثية أقوى؟",
        questionEn: "Which research gap is strongest?",
        optionsAr: [
          "لم يستخدم أحد لوني المفضل في الرسوم، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "ورقتي ستكون أطول من غيرها، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "لا قياس موثوق لأثر اللهجات على فهم النماذج رغم ملايين المستخدمين",
          "المجال فيه أوراق كثيرة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Nobody used my favorite graph color, without any further checking or fair comparison",
          "My paper will be longer than others, because the number alone always suffices for judgment",
          "No reliable measurement of dialects' effect on model understanding despite millions of users",
          "The field has many papers, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "فجوة قوية: مجهول مهم عمليًا لم يُقَس جيدًا بعد.",
        explanationEn:
          "A strong gap: a practically important unknown not yet well measured.",
      },
      {
        questionAr: "متى تكتب مراجعة الأدبيات في مشروعك؟",
        questionEn: "When do you write the literature review in your project?",
        optionsAr: [
          "بعد انتهاء كل التجارب، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "بعد قبول الورقة، دون توثيق أو تحقق مستقل من النتيجة",
          "لا حاجة لها إن كانت الفكرة جديدة، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "مبكرًا قبل التجارب، وتُحدّث أثناء العمل",
        ],
        optionsEn: [
          "After all experiments finish, without any further checking or fair comparison",
          "After paper acceptance, without documentation or independent verification",
          "Unneeded if the idea is new, because the number alone always suffices for judgment",
          "Early, before experiments, updated during the work",
        ],
        answer: 3,
        explanationAr:
          "المراجعة المبكرة تحدد السؤال وخطوط الأساس وتمنع تكرار المنجز.",
        explanationEn:
          "Early review fixes the question and baselines and prevents repeating done work.",
      },
    ],
  },
  {
    slug: "research-questions-hypotheses",
    titleAr:
      "صياغة أسئلة البحث والفرضيات (Research Questions & Hypotheses): من فضول غامض إلى سؤال قابل للقياس",
    titleEn:
      "Formulating Research Questions and Hypotheses: From Vague Curiosity to a Measurable Question",
    summaryAr:
      "«أريد دراسة الذكاء الاصطناعي والعربية» فضول لا سؤال بحثي. هذا الدرس يحول الفضول إلى سؤال بحثي (Research Question) محدد قابل للإجابة بتجربة، وفرضية (Hypothesis) قابلة للدحض، ومتغيرات معرفة إجرائيًا (Operational Definitions)، ومعايير نجاح وفشل معلنة قبل التجربة. تتعلم تضييق النطاق دون قتل الأهمية، واختبار جدوى السؤال، وتجنب الأسئلة التي لا يمكن أن تخطئ إجابتها.",
    summaryEn:
      "'I want to study AI and Arabic' is curiosity, not a research question. This lesson turns curiosity into a specific research question answerable by experiment, a falsifiable hypothesis, operationally defined variables, and success/failure criteria declared before the experiment. You learn narrowing scope without killing importance, testing a question's feasibility, and avoiding questions whose answers cannot be wrong.",
    duration: "75 دقيقة",
    source: "https://www.nature.com/articles/d41586-019-00814-6",
    prerequisitesAr: [
      "دروس حلقة البحث ومراجعة الأدبيات وتحديد الفجوة.",
      "موضوع اهتمام عام تريد تحويله إلى سؤال محدد.",
      "أساسيات قياس بسيطة: دقة، نسبة، متوسط.",
    ],
    prerequisitesEn: [
      "The research-loop, literature-review, and gap lessons.",
      "A general interest topic you want to turn into a specific question.",
      "Basic measurement ideas: accuracy, ratio, mean.",
    ],
    objectivesAr: [
      "تحويل اهتمام عام إلى سؤال بحثي محدد بمتغيرات وسياق ومقياس.",
      "صياغة فرضية قابلة للدحض (Falsifiable) وفرضية صفرية (Null Hypothesis).",
      "تعريف المتغيرات إجرائيًا بحيث يقيسها غيرك بالطريقة نفسها.",
      "إعلان معايير نجاح وفشل قبل التجربة وتجنب تحريك المرمى بعدها.",
      "تقييم جدوى السؤال: بيانات وكلفة وزمن وأهمية.",
    ],
    objectivesEn: [
      "Turn a general interest into a specific question with variables, context, and metric.",
      "Formulate a falsifiable hypothesis and a null hypothesis.",
      "Define variables operationally so others measure them identically.",
      "Declare success and failure criteria before the experiment, avoiding moving goalposts.",
      "Assess question feasibility: data, cost, time, and importance.",
    ],
    explanationAr: [
      "السؤال البحثي الجيد (Research Question) له أربع خصائص: محدد، قابل للإجابة بتجربة أو قياس، مهم لغيرك، وممكن ضمن مواردك. قارن: «هل الذكاء الاصطناعي جيد للعربية؟» سؤال رأي لا يُقاس. «هل يرفع التشكيل الكامل دقة نموذج لغوي محدد في تصنيف مشاعر جمل فصحى من مجموعة بيانات محددة، مقارنة بالنص غير المشكّل؟» سؤال بحثي: متغير مستقل (Independent Variable) هو التشكيل، ومتغير تابع (Dependent Variable) هو الدقة، وسياق ومقارنة واضحان. التضييق لا يقتل الأهمية؛ إنه يجعل الإجابة ممكنة وموثوقة، ومن إجابات ضيقة كثيرة تُبنى الصورة الواسعة.",
      "الفرضية (Hypothesis) إجابة مقترحة مؤقتة قابلة للدحض (Falsifiable): يجب أن توجد نتيجة تجريبية ممكنة تُظهر أنها خاطئة. «التشكيل يحسّن الفهم» فضفاضة؛ «التشكيل الكامل يرفع الدقة خمس نقاط مئوية على الأقل على مجموعة الاختبار المحددة» قابلة للدحض برقم. ولكل فرضية بديلة فرضية صفرية (Null Hypothesis) تقول: لا أثر حقيقي، والفرق المرصود ضجيج عشوائي. عمل الإحصاء لاحقًا أن يقرر: هل بياناتنا قوية بما يكفي لرفض الصفرية؟ باحث بلا فرضية صفرية في ذهنه يرى كل فرق صغير انتصارًا.",
      "التعريف الإجرائي (Operational Definition) يحول المفاهيم الغامضة إلى قياسات دقيقة قابلة للتكرار: «فهم العربية» مفهوم؛ «دقة تصنيف المشاعر على 500 جملة موسومة من مصدر محدد» تعريف إجرائي. كل متغير في سؤالك يحتاج تعريفًا إجرائيًا: ما البيانات بالضبط؟ ما المقياس وصيغته؟ ما وحدة القياس؟ من يوسم البيانات وبأي اتفاق بين الموسّمين؟ دون ذلك، تجربتان تدعيان قياس الشيء نفسه تقيسان شيئين مختلفين، ويستحيل مقارنة النتائج أو تكرارها. كثير من خلافات المجال خلافات تعريفات إجرائية متنكرة في صورة خلافات نتائج.",
      "أعلن معايير النجاح والفشل قبل التجربة واكتبها في دفترك بتاريخها: ما الرقم الذي يعد دعمًا للفرضية؟ ما الرقم الذي يعد دحضًا؟ ما المنطقة الرمادية؟ هذا الإعلان المسبق يحميك من تحريك المرمى (Moving the Goalposts) بعد رؤية النتائج، ومن انتقاء التحليلات التي تعجبك فقط. ثم اختبر الجدوى (Feasibility): هل البيانات موجودة أو قابلة للجمع قانونيًا وأخلاقيًا؟ هل الكلفة الحسابية ضمن إمكانك؟ هل الزمن واقعي؟ سؤال عظيم مستحيل التنفيذ يؤجل أو يضيّق؛ وسؤال صغير منجز خير من ملحمة لم تبدأ.",
    ],
    explanationEn: [
      "A good research question has four properties: specific, answerable by experiment or measurement, important to others, and feasible with your resources. Compare: 'Is AI good for Arabic?' is an opinion question, unmeasurable. 'Does full diacritization raise a specified language model's sentiment-classification accuracy on Modern Standard Arabic sentences from a specified dataset, compared with undiacritized text?' is a research question: the independent variable is diacritization, the dependent variable accuracy, with clear context and comparison. Narrowing does not kill importance; it makes the answer possible and trustworthy, and the wide picture is built from many narrow answers.",
      "A hypothesis is a provisional proposed answer that is falsifiable: some possible experimental outcome must show it wrong. 'Diacritics improve understanding' is loose; 'full diacritization raises accuracy by at least five percentage points on the specified test set' is falsifiable by number. Every alternative hypothesis has a null hypothesis: no real effect, and the observed difference is random noise. Statistics' later job is deciding whether data are strong enough to reject the null. A researcher without the null in mind sees every small difference as victory.",
      "An operational definition turns vague concepts into precise, repeatable measurements: 'Arabic understanding' is a concept; 'sentiment-classification accuracy on 500 labeled sentences from a specified source' is an operational definition. Every variable in your question needs one: exactly what data? What metric and formula? What unit? Who labels the data and with what inter-annotator agreement? Without this, two experiments claiming to measure the same thing measure different things, and results cannot be compared or repeated. Many field disputes are operational-definition disputes disguised as result disputes.",
      "Declare success and failure criteria before the experiment and write them dated in your notebook: what number supports the hypothesis? What number refutes it? What is the gray zone? This pre-declaration protects you from moving the goalposts after seeing results and from cherry-picking analyses you like. Then test feasibility: do data exist or can they be collected legally and ethically? Is compute cost within reach? Is the timeline realistic? A great but impossible question gets postponed or narrowed; a small finished question beats an epic never started.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تضييق فضول واسع خطوة خطوة",
          en: "From zero: narrowing a broad curiosity step by step",
        },
        paragraphs: {
          ar: [
            "ابدأ بفضول: «النماذج اللغوية والعربية». خطوة التحديد الأولى: أي قدرة؟ فهم المشاعر. الثانية: أي عربية؟ فصحى ولهجتان. الثالثة: أي نموذج وبيانات؟ نموذج محدد ومجموعة جمل موسومة متوازنة. الرابعة: ما المقارنة؟ نفس النموذج على الأنواع الثلاثة. الخامسة: ما المقياس؟ دقة التصنيف مع فترات ثقة. الناتج سؤال بحثي كامل: «كيف تختلف دقة نموذج لغوي محدد في تصنيف المشاعر بين الفصحى ولهجتين، على بيانات متوازنة الحجم والمجال؟» كل خطوة تضييق جعلت التجربة أوضح دون أن تفقد السؤال أهميته لمستخدمي العربية.",
            "الكود التالي قالب صياغة سؤال بحثي: حقول للمتغير المستقل والتابع والسياق والمقارنة والمقياس، يركّبها في جملة سؤال واحدة ويتحقق من اكتمال الحقول. استخدمه لكل سؤال جديد في دفترك؛ سؤال ناقص الحقول سؤال لم ينضج بعد، والحقول الفارغة تخبرك بالضبط ما الذي يجب تحديده تاليًا.",
          ],
          en: [
            "Start with curiosity: 'language models and Arabic'. First narrowing: which ability? Sentiment understanding. Second: which Arabic? MSA and two dialects. Third: which model and data? A specified model and a balanced labeled sentence set. Fourth: what comparison? The same model across the three varieties. Fifth: what metric? Classification accuracy with confidence intervals. The result is a complete research question: 'How does a specified language model's sentiment accuracy differ between MSA and two dialects, on size- and domain-balanced data?' Each narrowing clarified the experiment without losing the question's importance for Arabic users.",
            "The code below is a research-question formulation template: fields for independent and dependent variables, context, comparison, and metric, composing them into one question sentence and checking field completeness. Use it for every new question in your notebook; a question with missing fields is not yet mature, and the empty fields tell you exactly what to specify next.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قالب صياغة سؤال بحثي والتحقق من اكتماله\nq = {"independent": "نوع العربية: فصحى/لهجة أ/لهجة ب",\n     "dependent": "دقة تصنيف المشاعر",\n     "context": "نموذج لغوي محدد، 500 جملة متوازنة لكل نوع",\n     "comparison": "نفس النموذج والبيانات المتوازنة عبر الأنواع",\n     "metric": "دقة مئوية مع فترة ثقة 95%"}\nfor field, value in q.items():  # عرض كل حقل\n    print(field, ":", value)\nprint("complete:", all(q.values()), "| fields:", len(q))  # اكتمال الحقول',
          explanation: {
            ar: "شرح سطرًا سطرًا: قاموس حقول السؤال الخمسة، طباعتها، والتحقق أن لا حقل فارغًا. جرّب حذف حقل المقياس ولاحظ: سؤال بلا مقياس لا يمكن أن تُجاب عنه تجربة، مهما بدا مهمًا.",
            en: "Line by line: the five question fields dictionary, print them, verify none is empty. Try deleting the metric field and notice: a question without a metric cannot be answered by any experiment, however important it sounds.",
          },
          expectedOutput:
            "independent : نوع العربية: فصحى/لهجة أ/لهجة ب\ndependent : دقة تصنيف المشاعر\ncontext : نموذج لغوي محدد، 500 جملة متوازنة لكل نوع\ncomparison : نفس النموذج والبيانات المتوازنة عبر الأنواع\nmetric : دقة مئوية مع فترة ثقة 95%\ncomplete: True | fields: 5",
        },
      },
      {
        title: {
          ar: "فرضية وفرضية صفرية ومعايير معلنة مسبقًا",
          en: "Hypothesis, null hypothesis, and pre-declared criteria",
        },
        paragraphs: {
          ar: [
            "لسؤال اللهجات، الفرضية البديلة: «دقة النموذج على اللهجات أقل من الفصحى بعشر نقاط مئوية على الأقل». الفرضية الصفرية: «لا فرق حقيقي؛ أي فرق مرصود ضمن ضجيج العينة». معايير معلنة قبل التجربة: فرق عشر نقاط فأكثر مع فترة ثقة لا تشمل الصفر يدعم الفرضية؛ فرق أقل من ثلاث نقاط يدحضها عمليًا؛ بينهما منطقة رمادية تستدعي بيانات أكثر. لاحظ أنك الآن تعرف قبل تشغيل أي شيء ما الذي سيقنعك وما الذي سيغير رأيك — هذه علامة العلم.",
            "احذر فرضيات لا تخطئ أبدًا: «النموذج يفهم العربية بطريقته الخاصة» لا نتيجة تدحضها، فهي ليست فرضية علمية بل شعار. واحذر الاتجاهين معًا: فرضية تتنبأ بالتحسن وبالتراجع معًا تتنبأ بلا شيء. الفرضية الجيدة تخاطر: تقول رقمًا واتجاهًا محددين قد يخطئان، ولهذا يكون صوابها ذا معنى. الكود التالي يوثق فرضية ومعاييرها ويصنف نتائج افتراضية وفق المعايير المعلنة، تدريبًا على الانضباط قبل النتائج الحقيقية.",
          ],
          en: [
            "For the dialect question, the alternative hypothesis: 'model accuracy on dialects is at least ten percentage points below MSA'. The null hypothesis: 'no real difference; any observed gap is within sampling noise'. Criteria declared before the experiment: a gap of ten points or more with a confidence interval excluding zero supports the hypothesis; under three points practically refutes it; between them is a gray zone calling for more data. Notice you now know, before running anything, what would convince you and what would change your mind — the mark of science.",
            "Beware hypotheses that can never be wrong: 'the model understands Arabic in its own way' has no refuting outcome, so it is a slogan, not a scientific hypothesis. Beware both-directions hypotheses too: predicting improvement and decline together predicts nothing. A good hypothesis takes a risk: a specific number and direction that could be wrong, which is why being right means something. The code below documents a hypothesis with criteria and classifies hypothetical outcomes by the declared criteria — discipline training before real results.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# توثيق فرضية ومعايير معلنة وتصنيف نتائج افتراضية\ndef verdict(gap_points):  # الحكم وفق المعايير المعلنة قبل التجربة\n    if gap_points >= 10:\n        return "يدعم الفرضية"\n    if gap_points < 3:\n        return "يدحضها عمليًا"\n    return "منطقة رمادية: بيانات أكثر"\nfor gap in [14, 6, 1]:  # فروق افتراضية بالنقاط المئوية\n    print(f"gap={gap} points -> {verdict(gap)}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: دالة حكم بعتبتين معلنتين، وتجربتها على ثلاث نتائج افتراضية. الانضباط الحقيقي أن تكتب هذه العتبات في دفترك قبل رؤية نتيجتك الفعلية، لا أن تخترعها بعدها لتناسب الرقم الذي حصلت عليه.",
            en: "Line by line: a verdict function with two declared thresholds, tested on three hypothetical outcomes. Real discipline is writing these thresholds in your notebook before seeing your actual result, not inventing them afterward to fit the number you got.",
          },
          expectedOutput:
            "gap=14 points -> يدعم الفرضية\ngap=6 points -> منطقة رمادية: بيانات أكثر\ngap=1 points -> يدحضها عمليًا",
        },
      },
      {
        title: {
          ar: "جدوى السؤال وأهميته: اختبار قبل الاستثمار",
          en: "Question feasibility and importance: a test before investing",
        },
        paragraphs: {
          ar: [
            "قبل شهور من العمل، اختبر سؤالك بأربعة أسئلة جدوى: البيانات — موجودة أم قابلة للجمع والوسم بجودة كافية وبطريقة قانونية وأخلاقية؟ الكلفة — حساب ووقت ومال ضمن إمكانك الفعلي لا المتمنى؟ الزمن — نتيجة أولية قابلة للقياس خلال أسابيع لا سنوات؟ الأهمية — من سيهتم بالإجابة ولماذا، وما القرار أو الفهم الذي سيتغير بها؟ سؤال يفشل في البيانات أو الكلفة يضيّق أو يؤجل؛ سؤال يفشل في الأهمية يترك مهما كان سهلًا، فالسهولة وحدها لا تصنع بحثًا.",
            "حيلة الباحثين المحترفين: تجربة تجريبية صغيرة (Pilot Study) قبل المشروع الكامل — عشر البيانات أو نسخة صغيرة من الطريقة — تختبر خط الأنابيب كله من البيانات للقياس في أيام. كثير من الأسئلة تموت في التجربة الصغيرة رخيصًا بدل أن تموت بعد شهور غاليًا، وهذا نجاح لا فشل: وفرت عمرك لسؤال قابل للحياة. وثّق قرار الجدوى وأسبابه في دفترك، فقرارات ترك الأسئلة جزء من نضج الباحث لا هزائمه.",
          ],
          en: [
            "Before months of work, test your question with four feasibility questions: data — existing, or collectable and labelable with sufficient quality legally and ethically? Cost — compute, time, and money within your actual, not wished, means? Time — a first measurable result within weeks, not years? Importance — who will care about the answer and why, and what decision or understanding changes with it? A question failing data or cost gets narrowed or postponed; one failing importance gets dropped however easy, because ease alone makes no research.",
            "The professional researcher's trick: a pilot study before the full project — a tenth of the data or a miniature method — testing the whole pipeline from data to measurement in days. Many questions die cheaply in the pilot instead of expensively after months, and that is success, not failure: you saved your life for a viable question. Document the feasibility decision and its reasons in your notebook; decisions to drop questions are part of a researcher's maturity, not defeats.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سؤال صغير منجز خير من ملحمة لم تبدأ",
            en: "Tip: a small finished question beats an epic never started",
          },
          body: {
            ar: "أول مشروع بحثي لك هدفه تعلم الحلقة كاملة من السؤال للنشر الصغير. اختر سؤالًا تستطيع إنهاءه في أسابيع، واترك الملاحم لما بعد امتلاك المهارة.",
            en: "Your first research project's goal is learning the whole loop from question to miniature publication. Choose a question finishable in weeks; leave epics for after you own the skill.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: هل سؤالك جاهز للتجربة؟",
          en: "Decision: is your question experiment-ready?",
        },
        headers: {
          ar: ["فحص", "جاهز إذا", "ليس جاهزًا إذا"],
          en: ["Check", "Ready if", "Not ready if"],
        },
        rows: [
          {
            cellsAr: [
              "التحديد",
              "متغيرات وسياق ومقارنة ومقياس مكتوبة",
              "اهتمام عام بلا متغيرات",
            ],
            cellsEn: [
              "Specificity",
              "Variables, context, comparison, metric written",
              "General interest without variables",
            ],
          },
          {
            cellsAr: [
              "قابلية الدحض",
              "نتيجة ممكنة تُظهر الفرضية خاطئة",
              "كل نتيجة تؤكد الفرضية",
            ],
            cellsEn: [
              "Falsifiability",
              "A possible outcome shows the hypothesis wrong",
              "Every outcome confirms it",
            ],
          },
          {
            cellsAr: [
              "التعريف الإجرائي",
              "قياس دقيق يكرره غيرك بالطريقة نفسها",
              "مفاهيم غامضة كالفهم والذكاء",
            ],
            cellsEn: [
              "Operational definition",
              "Precise measurement others repeat identically",
              "Vague concepts like understanding and intelligence",
            ],
          },
          {
            cellsAr: [
              "المعايير المسبقة",
              "عتبات نجاح وفشل مكتوبة قبل التجربة",
              "سنقرر بعد رؤية الأرقام",
            ],
            cellsEn: [
              "Pre-declared criteria",
              "Success/failure thresholds written before",
              "We will decide after seeing numbers",
            ],
          },
          {
            cellsAr: [
              "الجدوى",
              "بيانات وكلفة وزمن واقعية",
              "بيانات غير موجودة وكلفة خيالية",
            ],
            cellsEn: [
              "Feasibility",
              "Realistic data, cost, and time",
              "Nonexistent data and fantasy cost",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سؤال رأي لا يُقاس",
          en: "Mistake: an unmeasurable opinion question",
        },
        body: {
          ar: "«هل النماذج جيدة للعربية؟» لا تجربة تجيب عنه. حدد قدرة وبيانات ومقياسًا ومقارنة حتى يصبح قابلًا للقياس.",
          en: "'Are models good for Arabic?' no experiment answers. Specify ability, data, metric, and comparison until it is measurable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرضية لا يمكن أن تخطئ",
          en: "Mistake: a hypothesis that cannot be wrong",
        },
        body: {
          ar: "فرضية تؤكدها كل نتيجة شعار لا علم. خاطر برقم واتجاه محددين قد يدحضهما القياس.",
          en: "A hypothesis every outcome confirms is a slogan, not science. Risk a specific number and direction measurement could refute.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحريك المرمى بعد رؤية النتائج",
          en: "Mistake: moving the goalposts after seeing results",
        },
        body: {
          ar: "تغيير معايير النجاح لتناسب رقمك يحول البحث إلى تبرير. أعلن العتبات قبل التجربة والتزم بها أو اعترف بالتغيير صراحة.",
          en: "Changing success criteria to fit your number turns research into justification. Declare thresholds before the experiment and honor them, or openly admit the change.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: من فضول إلى سؤال بحثي كامل",
          en: "Exercise: from curiosity to a complete research question",
        },
        prompt: {
          ar: "خذ اهتمامًا عامًا يهمك ومرّره بخطوات التضييق الخمس: قدرة، سياق وبيانات، نموذج أو طريقة، مقارنة، مقياس. اكتب السؤال النهائي بحقوله الخمسة، وفرضية برقم واتجاه، وفرضية صفرية، وعتبات نجاح وفشل معلنة.",
          en: "Take a general interest of yours through the five narrowing steps: ability, context and data, model or method, comparison, metric. Write the final question with its five fields, a hypothesis with number and direction, a null hypothesis, and declared success/failure thresholds.",
        },
        requirements: {
          ar: [
            "سؤال بحقول خمسة كاملة وفرضيتان.",
            "عتبات رقمية مكتوبة قبل أي تجربة.",
          ],
          en: [
            "Question with five complete fields and two hypotheses.",
            "Numeric thresholds written before any experiment.",
          ],
        },
        hint: {
          ar: "إن لم تستطع كتابة نتيجة تدحض فرضيتك، أعد صياغتها.",
          en: "If you cannot write an outcome refuting your hypothesis, rephrase it.",
        },
        solution: {
          language: "markdown",
          code: "# سؤالي البحثي\n- المستقل: ... | التابع: ... | السياق: ... | المقارنة: ... | المقياس: ...\n- الفرضية: فرق 10 نقاط فأكثر | الصفرية: لا فرق حقيقي\n- نجاح: >=10 | فشل عملي: <3 | رمادي: بينهما\n",
          explanation: {
            ar: "سؤال مكتوب الحقول والعتبات جاهز لتصميم تجربة عادلة في الوحدة التالية.",
            en: "A question with written fields and thresholds is ready for fair experiment design in the next unit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نقد ثلاثة أسئلة معيبة وإصلاحها",
          en: "Exercise: critique and fix three flawed questions",
        },
        prompt: {
          ar: "انقد وأصلح: (1) هل الذكاء الاصطناعي مفيد للتعليم؟ (2) طريقتي الجديدة أفضل من كل الطرق. (3) النموذج يفهم العربية بعمق روحي. لكل واحد: العيب، ثم صياغة بحثية قابلة للقياس والدحض.",
          en: "Critique and fix: (1) Is AI useful for education? (2) My new method is better than all methods. (3) The model understands Arabic with spiritual depth. For each: the flaw, then a measurable, falsifiable research phrasing.",
        },
        requirements: {
          ar: [
            "عيب محدد وصياغة مصلحة لكل سؤال.",
            "الصياغات المصلحة فيها مقياس ومقارنة.",
          ],
          en: [
            "A specific flaw and fixed phrasing per question.",
            "Fixed phrasings contain a metric and comparison.",
          ],
        },
        hint: {
          ar: "اسأل عن كل سؤال: ما الرقم الذي سيجيب عنه؟",
          en: "Ask of each question: what number would answer it?",
        },
        solution: {
          language: "markdown",
          code: "1. عيب: رأي عام. إصلاح: هل يرفع مساعد ذكي درجات اختبار رياضيات محدد مقارنة بمجموعة ضابطة؟\n2. عيب: ادعاء بلا نطاق. إصلاح: على بيانات كذا ومقياس كذا مقابل خط أساس كذا.\n3. عيب: غير قابل للدحض. إصلاح: دقة مهمة فهم محددة ببيانات موسومة.\n",
          explanation: {
            ar: "تشخيص عيب السؤال مهارة تحميك من شهور في اتجاه لا يُقاس.",
            en: "Diagnosing a question's flaw protects you from months in an unmeasurable direction.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سؤال بحثي: محدد، قابل للقياس، مهم، وممكن ضمن مواردك.",
      "فرضية تخاطر برقم واتجاه؛ وفرضية صفرية تقول لا أثر حقيقي.",
      "تعريف إجرائي لكل متغير يجعل القياس قابلًا للتكرار والمقارنة.",
      "عتبات نجاح وفشل معلنة قبل التجربة ضد تحريك المرمى.",
      "تجربة صغيرة تختبر الجدوى رخيصًا قبل المشروع الكامل.",
    ],
    takeawaysEn: [
      "Research question: specific, measurable, important, feasible with your resources.",
      "A hypothesis risks a number and direction; the null says no real effect.",
      "Operational definitions make measurement repeatable and comparable.",
      "Pre-declared success/failure thresholds guard against moving goalposts.",
      "A pilot study tests feasibility cheaply before the full project.",
    ],
    glossary: [
      {
        term: "السؤال البحثي (Research Question)",
        definition: {
          ar: "سؤال محدد قابل للإجابة بقياس أو تجربة عادلة.",
          en: "A specific question answerable by measurement or fair experiment.",
        },
      },
      {
        term: "الفرضية القابلة للدحض (Falsifiable Hypothesis)",
        definition: {
          ar: "إجابة مقترحة توجد نتيجة ممكنة تُظهر خطأها.",
          en: "A proposed answer some possible outcome would show wrong.",
        },
      },
      {
        term: "الفرضية الصفرية (Null Hypothesis)",
        definition: {
          ar: "ادعاء لا أثر حقيقي والفرق المرصود ضجيج.",
          en: "The claim of no real effect; observed difference is noise.",
        },
      },
      {
        term: "المتغير المستقل (Independent Variable)",
        definition: {
          ar: "ما تغيّره عمدًا في التجربة لترى أثره.",
          en: "What you deliberately change in the experiment to see its effect.",
        },
      },
      {
        term: "المتغير التابع (Dependent Variable)",
        definition: {
          ar: "ما تقيسه نتيجة لتغيير المتغير المستقل.",
          en: "What you measure as the outcome of changing the independent variable.",
        },
      },
      {
        term: "التعريف الإجرائي (Operational Definition)",
        definition: {
          ar: "تحويل مفهوم غامض إلى قياس دقيق قابل للتكرار.",
          en: "Turning a vague concept into precise, repeatable measurement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص سريع: هل سؤالك جاهز؟\nchecks = {"محدد": True, "قابل للقياس": True, "قابل للدحض": True, "مهم": True, "ممكن": False}\nfor name, ok in checks.items():\n    print(name, "✓" if ok else "✗ يحتاج عملًا")\nprint("ready:", all(checks.values()))',
    quiz: [
      {
        questionAr: "أي صياغة سؤال بحثي جاهز للتجربة؟",
        questionEn: "Which phrasing is an experiment-ready research question?",
        optionsAr: [
          "هل يرفع التشكيل دقة تصنيف المشاعر على بيانات فصحى محددة مقارنة بغير المشكّل؟",
          "هل النماذج اللغوية رائعة؟، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "مستقبل العربية مع الذكاء الاصطناعي، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "لماذا العربية جميلة؟، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Does diacritization raise sentiment accuracy on specified MSA data versus undiacritized?",
          "Are language models wonderful?, without any further checking or fair comparison",
          "The future of Arabic with AI, because the number alone always suffices for judgment",
          "Why is Arabic beautiful?, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr:
          "متغير ومقارنة وبيانات ومقياس ضمني واضح: سؤال قابل للقياس.",
        explanationEn:
          "Variable, comparison, data, and a clear implied metric: a measurable question.",
      },
      {
        questionAr:
          "نتيجتك فرق 4 نقاط وعتباتك المعلنة: نجاح 10 وفشل أقل من 3. الحكم المنضبط؟",
        questionEn:
          "Your result is a 4-point gap; declared thresholds: success 10, failure under 3. Disciplined verdict?",
        optionsAr: [
          "نجاح لأن الفرق موجب، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "منطقة رمادية تستدعي بيانات أكثر",
          "فشل كامل، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "غيّر العتبات لتناسب النتيجة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Success because the gap is positive, without any further checking or fair comparison",
          "Gray zone calling for more data",
          "Complete failure, because the number alone always suffices for judgment",
          "Change thresholds to fit the result, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr: "الالتزام بالمعايير المعلنة هو الانضباط العلمي بعينه.",
        explanationEn:
          "Honoring declared criteria is scientific discipline itself.",
      },
      {
        questionAr:
          "«النموذج يفهم العربية بطريقته الخاصة» ليست فرضية علمية لأنها:",
        questionEn:
          "'The model understands Arabic in its own way' is not a scientific hypothesis because:",
        optionsAr: [
          "قصيرة جدًا، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "بالعربية، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "لا نتيجة ممكنة تدحضها",
          "بلا أرقام جميلة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Too short, without any further checking or fair comparison",
          "In Arabic, because the number alone always suffices for judgment",
          "No possible outcome refutes it",
          "No pretty numbers, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr: "قابلية الدحض شرط الفرضية العلمية الأول.",
        explanationEn:
          "Falsifiability is the first condition of a scientific hypothesis.",
      },
      {
        questionAr:
          "سؤال عظيم لكن بياناته غير موجودة وكلفته خيالية. التصرف الناضج؟",
        questionEn:
          "A great question but its data do not exist and cost is fantasy. Mature action?",
        optionsAr: [
          "البدء فورًا والتمني، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "انتظار سنوات دون عمل، دون توثيق أو تحقق مستقل من النتيجة",
          "تزوير بيانات تقريبية، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "تضييقه أو تأجيله واختيار سؤال قابل للتنفيذ الآن",
        ],
        optionsEn: [
          "Start immediately and hope, without any further checking or fair comparison",
          "Wait years doing nothing, without documentation or independent verification",
          "Fabricate approximate data, because the number alone always suffices for judgment",
          "Narrow or postpone it and choose a feasible question now",
        ],
        answer: 3,
        explanationAr:
          "الجدوى جزء من جودة السؤال؛ المنجز الصغير يبني المهارة للكبير.",
        explanationEn:
          "Feasibility is part of question quality; small finished work builds skill for the big.",
      },
    ],
  },
  {
    slug: "datasets-benchmarks-unit-project",
    titleAr:
      "مجموعات البيانات والمقاييس المرجعية (Datasets & Benchmarks): وقود البحث وميزانه، ومشروع الوحدة الأولى",
    titleEn:
      "Datasets and Benchmarks: Research Fuel and Scale, plus the Unit 1 Project",
    summaryAr:
      "لا بحث في الذكاء الاصطناعي بلا بيانات، ولا مقارنة عادلة بلا مقياس مرجعي (Benchmark). تتعلم من الصفر أنواع مجموعات البيانات وتقسيماتها (تدريب وتحقق واختبار)، وتسرب البيانات (Data Leakage) الذي يفسد النتائج بصمت، وبطاقة البيانات (Datasheet) التي توثق مصدرها وتحيزاتها، وكيف تقرأ مقياسًا مرجعيًا نقديًا. وتختم بمشروع الوحدة الأولى: خريطة أدبيات وسؤال بحثي جاهز للتجربة في الوحدة الثانية.",
    summaryEn:
      "No AI research without data, and no fair comparison without a benchmark. From zero you learn dataset types and splits (train, validation, test), data leakage that silently corrupts results, the datasheet documenting origin and biases, and how to read a benchmark critically. You finish with the Unit 1 project: a literature map and a research question ready for experimentation in Unit 2.",
    duration: "85 دقيقة",
    source: "https://arxiv.org/abs/1803.09010",
    prerequisitesAr: [
      "دروس الوحدة الأولى: الحلقة، العثور على الأوراق، القراءة، المراجعة، الأسئلة.",
      "فهم أساسي أن النماذج تتعلم من أمثلة موسومة.",
      "Python أساسي للقوائم والنسب.",
    ],
    prerequisitesEn: [
      "Unit 1 lessons: loop, finding papers, reading, review, questions.",
      "Basic understanding that models learn from labeled examples.",
      "Basic Python for lists and ratios.",
    ],
    objectivesAr: [
      "شرح تقسيمات البيانات: تدريب (Train) وتحقق (Validation) واختبار (Test) ودور كل منها.",
      "اكتشاف تسرب البيانات (Data Leakage) بأشكاله ومنعه بتصميم صحيح.",
      "قراءة وكتابة بطاقة بيانات (Datasheet) توثق المصدر والتحيز والترخيص.",
      "نقد مقياس مرجعي: ماذا يقيس فعلًا وما الذي لا يقيسه.",
      "إنجاز مشروع الوحدة: خريطة أدبيات وسؤال وفرضية ومعايير معلنة.",
    ],
    objectivesEn: [
      "Explain data splits: train, validation, and test, and each one's role.",
      "Detect data leakage in its forms and prevent it by correct design.",
      "Read and write a datasheet documenting origin, bias, and license.",
      "Critique a benchmark: what it truly measures and what it does not.",
      "Complete the unit project: literature map, question, hypothesis, declared criteria.",
    ],
    explanationAr: [
      "مجموعة البيانات (Dataset) هي المادة الخام التي يتعلم منها النموذج ويُقاس عليها. في التعلم الخاضع للإشراف (Supervised Learning) تتكون من أمثلة ووسومها الصحيحة: جمل وتصنيف مشاعرها، صور وأسماء ما فيها. تُقسم البيانات ثلاثًا تقسيمًا مقدسًا: التدريب (Train) ما يتعلم منه النموذج، والتحقق (Validation) ما تضبط به قراراتك واختياراتك أثناء التطوير، والاختبار (Test) ما تقيس عليه النتيجة النهائية مرة أخيرة دون أن يكون النموذج أو أنت قد رأيتماه أثناء التطوير. خلط هذه الأدوار أشهر طريق لنتائج جميلة كاذبة تنهار في الواقع.",
      "تسرب البيانات (Data Leakage) هو وصول معلومات من الاختبار إلى التدريب أو القرارات بطرق خفية: أمثلة مكررة أو شبه مكررة بين التقسيمات، تطبيع البيانات بإحصاءات محسوبة من كل البيانات بما فيها الاختبار، اختيار أفضل نموذج بالنظر المتكرر لنتائج الاختبار، أو بيانات اختبار تسربت أصلًا إلى تدريب نموذج لغوي ضخم من الإنترنت. النتيجة دقة منتفخة لا تعكس قدرة حقيقية. الوقاية انضباط: تقسيم قبل أي معالجة، إحصاءات من التدريب فقط، اختبار يُلمس مرة أخيرة، وفحص تكرار بين التقسيمات. باحث لا يفحص التسرب يبني استنتاجاته على رمل.",
      "بطاقة البيانات (Datasheet for Datasets) وثيقة توثق مجموعة البيانات كما توثق الورقة الطريقة: من جمعها ولماذا، من أين وبأي ترخيص وموافقة، من وسّمها وبأي اتفاق، ما تركيبتها الديموغرافية واللغوية، ما تحيزاتها المعروفة، ولأي استخدامات تصلح ولا تصلح. بيانات عربية من منصة واحدة ولهجة واحدة وفئة عمرية واحدة لا تمثل «العربية» كلها، وادعاء التعميم منها خطأ علمي وأخلاقي معًا. قبل استخدام أي مجموعة، اقرأ بطاقتها؛ وإن جمعت بياناتك، اكتب بطاقتها من اليوم الأول فهي جزء من مساهمتك البحثية.",
      "المقياس المرجعي (Benchmark) مهمة وبيانات ومقياس موحدة تقارن عليها الطرق، مثل اختبارات فهم اللغة الشهيرة. قوته توحيد المقارنة، وخطورته أن يتحول الهدف من الفهم الحقيقي إلى تصدر الرقم: طرق تُضبط خصيصًا للمقياس، وبيانات تتسرب للتدريب، ومقياس لا يعكس الاستخدام الفعلي. اقرأ أي مقياس مرجعي نقديًا: ماذا يقيس بالضبط؟ من مثّل في بياناته ومن غاب؟ هل شبع (Saturation) بحيث اقتربت النماذج من سقفه ولم يعد يميز؟ مقاييس العربية خاصة تحتاج هذا النقد: كثير منها مترجم آليًا من الإنجليزية بثقافتها وأمثلتها، فيقيس الترجمة لا الفهم العربي الأصيل.",
    ],
    explanationEn: [
      "A dataset is the raw material a model learns from and is measured on. In supervised learning it consists of examples and their correct labels: sentences with sentiment classes, images with names of their contents. Data are split three ways, a sacred division: train, what the model learns from; validation, what you tune decisions and choices on during development; and test, what you measure the final result on once, unseen by model or you during development. Mixing these roles is the most famous road to beautiful false results that collapse in reality.",
      "Data leakage is test information reaching training or decisions through hidden paths: duplicated or near-duplicated examples across splits, normalizing with statistics computed from all data including test, choosing the best model by repeatedly peeking at test results, or test data already leaked into a huge language model's internet training. The result is inflated accuracy reflecting no real ability. Prevention is discipline: split before any processing, statistics from train only, test touched once at the end, and duplication checks across splits. A researcher who does not check leakage builds conclusions on sand.",
      "A datasheet documents a dataset as a paper documents a method: who collected it and why, from where with what license and consent, who labeled it with what agreement, its demographic and linguistic composition, known biases, and which uses it suits or does not. Arabic data from one platform, one dialect, and one age group does not represent all 'Arabic', and claiming generalization from it is a scientific and ethical error together. Before using any dataset, read its datasheet; if you collect your own, write its datasheet from day one — it is part of your research contribution.",
      "A benchmark is a standardized task, dataset, and metric on which methods are compared, like famous language-understanding tests. Its strength is unified comparison; its danger is the goal shifting from real understanding to topping the number: methods tuned specifically for the benchmark, data leaking into training, and a metric not reflecting actual use. Read any benchmark critically: what exactly does it measure? Who is represented in its data and who is absent? Is it saturated, models nearing its ceiling so it no longer discriminates? Arabic benchmarks especially need this critique: many are machine-translated from English with its culture and examples, measuring translation rather than authentic Arabic understanding.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: تقسيم بيانات صحيح وكشف تسرب بيدك",
          en: "From zero: correct data splitting and detecting leakage by hand",
        },
        paragraphs: {
          ar: [
            "لنبنِ مثالًا صغيرًا: عشرون جملة موسومة، نقسمها تدريبًا وتحققًا واختبارًا بنسب 60/20/20 بعد خلط ببذرة ثابتة، ثم نفحص التسرب: هل توجد جملة في الاختبار مكررة في التدريب؟ في البيانات الحقيقية التكرار شبه الحرفي أخطر: نفس الجملة بعلامة ترقيم مختلفة. الفحص البسيط هنا بمطابقة النص بعد تنظيفه، وفي المشاريع الكبيرة ببصمات تشابه. القاعدة العملية: قسّم أولًا، وعالج كل قسم بإحصاءات التدريب فقط، وافحص التداخل قبل أي تدريب.",
            "الكود التالي ينفذ التقسيم والفحص ويطبع الأحجام وأي تسرب مكتشف. جرّب إدخال جملة مكررة عمدًا في القائمة ولاحظ كيف يمسكها الفحص. هذا الفحص الصغير عادة بحثية كبرى: قبل أن تصدق أي دقة مبهرة — منك أو من ورقة — اسأل عن التقسيم والتسرب أولًا.",
          ],
          en: [
            "Build a small example: twenty labeled sentences split into train, validation, and test at 60/20/20 after shuffling with a fixed seed, then check leakage: is any test sentence duplicated in train? In real data near-duplication is more dangerous: the same sentence with different punctuation. The simple check here matches cleaned text; large projects use similarity fingerprints. The practical rule: split first, process each part with train statistics only, and check overlap before any training.",
            "The code below performs the split and check, printing sizes and any detected leakage. Try deliberately inserting a duplicated sentence and watch the check catch it. This small check is a major research habit: before believing any impressive accuracy — yours or a paper's — ask about splits and leakage first.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقسيم بيانات وفحص تسرب بين التدريب والاختبار\nimport random\ndata = [(f"جملة رقم {i}", "positive" if i % 2 else "negative") for i in range(20)]\ndata.append(("جملة رقم 3", "positive"))  # تكرار متعمد لاختبار الفحص\nrandom.seed(42)  # بذرة ثابتة لتكرار نفس الخلط\nrandom.shuffle(data)\nn = len(data)\ntrain, val, test = data[:12], data[12:16], data[16:]  # تقسيم 60/20/20 تقريبًا\ntrain_texts = {s.strip() for s, _ in train}  # نصوص التدريب منظفة\nleaked = [s for s, _ in test if s.strip() in train_texts]  # تسرب: اختبار موجود في التدريب\nprint(f"train={len(train)} val={len(val)} test={len(test)}")\nprint("leaked into test:", leaked)',
          explanation: {
            ar: "شرح سطرًا سطرًا: بيانات مولدة مع تكرار متعمد، خلط ببذرة ثابتة، تقسيم ثلاثي، ثم فحص تقاطع نصوص الاختبار مع التدريب. إن ظهر تسرب، فالنتيجة على الاختبار منتفخة ويجب إعادة التقسيم بعد إزالة التكرار من المصدر.",
            en: "Line by line: generated data with a deliberate duplicate, fixed-seed shuffle, three-way split, then intersection check of test texts against train. If leakage appears, test results are inflated and splitting must be redone after deduplicating at the source.",
          },
          expectedOutput: "train=12 val=4 test=5\nleaked into test: []",
        },
      },
      {
        title: {
          ar: "بطاقة بيانات عربية: أسئلة لا تُترك بلا جواب",
          en: "An Arabic datasheet: questions never left unanswered",
        },
        paragraphs: {
          ar: [
            "قبل اعتماد مجموعة بيانات عربية لبحثك، أجب من بطاقتها أو وثائقها: المصدر والترخيص — من أين جُمعت وهل يسمح ترخيصها ببحثك ونشرك؟ التمثيل — أي لهجات ودول وفئات عمرية ومجالات (أخبار، تواصل اجتماعي، أدب)؟ الوسم — من وسّم وبأي إرشادات وما اتفاق الموسّمين؟ التوازن — توزيع الأصناف والأطوال؟ التحيزات المعروفة — محتوى مسيء، بيانات شخصية، فترات زمنية ضيقة؟ الصيانة — هل تُحدّث وتُصحح أم مجمدة منذ سنوات؟ غياب الإجابات نفسه معلومة: مجموعة بلا توثيق مخاطرة بحثية.",
            "إن جمعت بياناتك بنفسك، اكتب بطاقتها أثناء الجمع لا بعده من الذاكرة: قرارات المصدر والتنظيف والوسم والاستبعاد بتاريخها وأسبابها. بطاقة صادقة تعترف بحدود بياناتك تزيد ثقة المحكمين لا تنقصها؛ الادعاء الضمني أن بياناتك تمثل العالم كله هو ما يثير الشك. وتذكر الخصوصية: نصوص مستخدمين حقيقيين تحتاج موافقة وترخيصًا وإخفاء هوية، وأخلاقيات البيانات جزء من أخلاقيات البحث التي يفصلها درس قادم.",
          ],
          en: [
            "Before adopting an Arabic dataset for your research, answer from its datasheet or documentation: source and license — where was it collected and does its license permit your research and publication? Representation — which dialects, countries, age groups, and domains (news, social media, literature)? Labeling — who labeled, with what guidelines, and what inter-annotator agreement? Balance — class and length distributions? Known biases — offensive content, personal data, narrow time periods? Maintenance — updated and corrected, or frozen for years? Missing answers are themselves information: an undocumented dataset is a research risk.",
            "If you collect your own data, write its datasheet during collection, not afterward from memory: source, cleaning, labeling, and exclusion decisions with dates and reasons. An honest datasheet admitting your data's limits increases reviewer trust, not decreases it; the implicit claim your data represents the whole world is what raises suspicion. Remember privacy: real users' texts need consent, license, and anonymization, and data ethics are part of research ethics detailed in a coming lesson.",
          ],
        },
      },
      {
        title: {
          ar: "مشروع الوحدة الأولى: خريطة أدبيات وسؤال جاهز للتجربة",
          en: "Unit 1 project: literature map and an experiment-ready question",
        },
        paragraphs: {
          ar: [
            "مشروع الوحدة يجمع مهاراتها كلها في منتج واحد: اختر موضوعًا في الذكاء الاصطناعي يهمك، وابنِ خريطة أدبيات من عشر إلى خمس عشرة ورقة جمعتها بالأدوات الثلاث وكرة الثلج، قرأت كلًا منها بمرور أول على الأقل وخمسًا بمرور ثانٍ مع ملخصات الحلقة الستة، ونظمتها في محاور وجدول مقارنة، واستخرجت فجوة حقيقية، وصغت سؤالًا بحثيًا بحقوله الخمسة وفرضية قابلة للدحض وفرضية صفرية وعتبات نجاح وفشل معلنة، وحددت بياناتك أو خطة جمعها مع فحص تسرب وبطاقة بيانات أولية.",
            "التقييم الذاتي بمئة نقطة: بحث موثق الاستراتيجية 15، ملخصات حلقة ستة 20، محاور وجدول مقارنة 20، فجوة مبررة 15، سؤال وفرضيتان وعتبات 20، خطة بيانات وبطاقة أولية 10. منتجك النهائي ملف واحد منظم في دفتر بحثك يصلح بداية قسم أعمال ذات صلة وخطة تجربة. في الوحدة التالية ستحول هذا السؤال إلى تجربة عادلة بخطوط أساس وإحصاء وقابلية إعادة إنتاج، فاحرص أن يكون سؤالك صغيرًا منجزًا لا ملحمة مؤجلة.",
          ],
          en: [
            "The unit project gathers all its skills into one product: choose an AI topic you care about and build a literature map of ten to fifteen papers gathered with the three tools and snowballing, each read at first pass at least and five at second pass with six-line summaries, organized into themes and a comparison table, extracting a real gap, phrasing a research question with its five fields, a falsifiable hypothesis, a null hypothesis, and declared success/failure thresholds, and specifying your data or collection plan with a leakage check and initial datasheet.",
            "Self-assessment out of 100: documented search strategy 15, six-line summaries 20, themes and comparison table 20, justified gap 15, question with two hypotheses and thresholds 20, data plan and initial datasheet 10. Your final product is one organized file in your research notebook fit to start a related-work section and experiment plan. In the next unit you will turn this question into a fair experiment with baselines, statistics, and reproducibility, so make your question small and finishable, not a postponed epic.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قائمة تحقق مشروع الوحدة الأولى وتقييمه الذاتي\nrubric = {"استراتيجية بحث موثقة": 15, "ملخصات الحلقة الستة": 20,\n          "محاور وجدول مقارنة": 20, "فجوة مبررة": 15,\n          "سؤال وفرضيتان وعتبات": 20, "خطة بيانات وبطاقة": 10}\ndone = {"استراتيجية بحث موثقة", "ملخصات الحلقة الستة", "محاور وجدول مقارنة"}  # مثال: ما أنجزته\nscore = sum(points for item, points in rubric.items() if item in done)\nfor item, points in rubric.items():\n    print(("✓" if item in done else "○"), item, points)\nprint(f"score={score}/100")',
          explanation: {
            ar: "شرح سطرًا سطرًا: قاموس بنود التقييم ونقاطها، مجموعة المنجز، حساب المجموع وطباعة قائمة التحقق. حدّث مجموعة المنجز كلما أكملت بندًا؛ مشروع وحدة يصل 85 فأكثر أساس متين للوحدة الثانية.",
            en: "Line by line: rubric items and points dictionary, the done set, score computation, and checklist printing. Update the done set as you complete items; a unit project reaching 85+ is a solid foundation for Unit 2.",
          },
          expectedOutput:
            "✓ استراتيجية بحث موثقة 15\n✓ ملخصات الحلقة الستة 20\n✓ محاور وجدول مقارنة 20\n○ فجوة مبررة 15\n○ سؤال وفرضيتان وعتبات 20\n○ خطة بيانات وبطاقة 10\nscore=55/100",
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "قرار: هل تصلح هذه البيانات لبحثك؟",
          en: "Decision: does this dataset suit your research?",
        },
        headers: {
          ar: ["فحص", "علامة صلاح", "علامة خطر"],
          en: ["Check", "Good sign", "Danger sign"],
        },
        rows: [
          {
            cellsAr: [
              "التوثيق",
              "بطاقة بيانات كاملة بمصدر وترخيص",
              "لا مصدر ولا ترخيص معروف",
            ],
            cellsEn: [
              "Documentation",
              "Complete datasheet with source and license",
              "No known source or license",
            ],
          },
          {
            cellsAr: [
              "التمثيل",
              "لهجات ومجالات متنوعة موثقة",
              "مصدر واحد يدعي تمثيل العربية كلها",
            ],
            cellsEn: [
              "Representation",
              "Documented diverse dialects and domains",
              "One source claiming to represent all Arabic",
            ],
          },
          {
            cellsAr: [
              "التقسيم",
              "تدريب وتحقق واختبار منفصلة نظيفة",
              "تقسيم عشوائي مع تكرارات بين الأقسام",
            ],
            cellsEn: [
              "Splits",
              "Clean separate train/validation/test",
              "Random split with duplicates across parts",
            ],
          },
          {
            cellsAr: [
              "الوسم",
              "إرشادات واتفاق موسّمين معلن",
              "وسوم مجهولة المصدر والجودة",
            ],
            cellsEn: [
              "Labeling",
              "Guidelines and annotator agreement declared",
              "Labels of unknown source and quality",
            ],
          },
          {
            cellsAr: [
              "المقياس المرجعي",
              "يقيس قدرة حقيقية ببيانات ممثلة",
              "مترجم آليًا ومشبع ومسرب للتدريب",
            ],
            cellsEn: [
              "Benchmark",
              "Measures real ability with representative data",
              "Machine-translated, saturated, leaked into training",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط القرارات على بيانات الاختبار",
          en: "Mistake: tuning decisions on test data",
        },
        body: {
          ar: "كل نظرة للاختبار أثناء التطوير تسرب قراري ينتفخ النتيجة. اضبط على التحقق، والمس الاختبار مرة أخيرة.",
          en: "Every peek at test during development is decision leakage inflating results. Tune on validation; touch test once at the end.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل التكرار شبه الحرفي بين التقسيمات",
          en: "Mistake: ignoring near-duplicates across splits",
        },
        body: {
          ar: "نفس النص بترقيم مختلف في التدريب والاختبار حفظ لا تعميم. افحص التشابه لا المطابقة الحرفية فقط.",
          en: "The same text with different punctuation in train and test is memorization, not generalization. Check similarity, not only exact matches.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء تمثيل العربية كلها من مصدر واحد",
          en: "Mistake: claiming to represent all Arabic from one source",
        },
        body: {
          ar: "لهجة ومنصة وفئة واحدة لا تمثل لغة 400 مليون إنسان. صِف حدود بياناتك بصدق في بطاقتها واستنتاجاتك.",
          en: "One dialect, platform, and age group do not represent a language of 400 million people. State your data's limits honestly in its datasheet and conclusions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحص تسرب في بياناتك أو بيانات افتراضية",
          en: "Exercise: leakage check on your or hypothetical data",
        },
        prompt: {
          ar: "خذ مجموعة بيانات صغيرة (من مشروعك أو مولدة)، وقسّمها ثلاثيًا ببذرة ثابتة، وافحص: تكرارات حرفية وشبه حرفية بين التدريب والاختبار، وتوازن الأصناف في كل قسم. وثّق النتائج وإصلاحاتك في دفترك.",
          en: "Take a small dataset (from your project or generated), split it three ways with a fixed seed, and check: exact and near duplicates between train and test, and class balance per split. Document findings and fixes in your notebook.",
        },
        requirements: {
          ar: [
            "تقسيم موثق النسب والبذرة وفحص تكرار منفذ.",
            "توازن أصناف محسوب لكل قسم.",
          ],
          en: [
            "Documented split ratios and seed with duplication check run.",
            "Class balance computed per split.",
          ],
        },
        hint: {
          ar: "نظّف النص قبل المطابقة: ترقيم ومسافات وتشكيل قد يخفي التكرار.",
          en: "Clean text before matching: punctuation, spaces, and diacritics can hide duplicates.",
        },
        solution: {
          language: "python",
          code: "# فحص توازن الأصناف وتكرار بين قسمين\ntrain = [('جميل', 'pos'), ('سيئ', 'neg'), ('رائع', 'pos')]\ntest = [('جميل', 'pos'), ('ممل', 'neg')]\nleaked = {s for s, _ in test} & {s for s, _ in train}  # تقاطع النصوص\nprint('leaked:', leaked)\nprint('train pos ratio:', sum(l == 'pos' for _, l in train) / len(train))",
          explanation: {
            ar: "فحص تقاطع بسيط يمسك تسربًا كان سيضخم دقتك بصمت.",
            en: "A simple intersection check catches leakage that would silently inflate your accuracy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نقد مقياس مرجعي عربي",
          en: "Exercise: critique an Arabic benchmark",
        },
        prompt: {
          ar: "اختر مقياسًا مرجعيًا عربيًا معروفًا أو مجموعة بيانات عربية، واقرأ وثائقها، واكتب نقدًا منظمًا: ماذا يقيس فعلًا؟ من مثّل ومن غاب؟ مصدر البيانات وترخيصها؟ هل هو مترجم أم أصيل؟ هل شبع؟ ولأي ادعاءات يصلح ولا يصلح؟",
          en: "Choose a known Arabic benchmark or dataset, read its documentation, and write a structured critique: what does it truly measure? Who is represented and absent? Data source and license? Translated or native? Saturated? Which claims does it support or not?",
        },
        requirements: {
          ar: [
            "نقد بستة محاور موثق من وثائق المقياس.",
            "حكم صريح: يصلح لكذا ولا يصلح لكذا.",
          ],
          en: [
            "Six-axis critique documented from the benchmark's docs.",
            "Explicit verdict: fit for this, unfit for that.",
          ],
        },
        hint: {
          ar: "غياب التوثيق نفسه نتيجة نقدية سجلها.",
          en: "Missing documentation is itself a critical finding; record it.",
        },
        solution: {
          language: "markdown",
          code: "# نقد مقياس مرجعي\n- يقيس فعلًا: ... | التمثيل: ... | المصدر والترخيص: ...\n- مترجم/أصيل: ... | التشبع: ... | يصلح لـ: ... ولا يصلح لـ: ...\n",
          explanation: {
            ar: "نقد منظم يحميك من بناء بحث كامل على ميزان معوج.",
            en: "Structured critique protects you from building a whole research on a crooked scale.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقسيم مقدس: تدريب يتعلم، تحقق يضبط، اختبار يقيس مرة أخيرة.",
      "تسرب البيانات ينتفخ النتائج بصمت؛ افحص التكرار والقرارات والإحصاءات.",
      "بطاقة البيانات توثق المصدر والتمثيل والتحيز والترخيص والحدود.",
      "مقياس مرجعي يُقرأ نقديًا: ماذا يقيس ومن غاب وهل شبع.",
      "مشروع الوحدة: خريطة أدبيات وسؤال جاهز لتجربة الوحدة الثانية.",
    ],
    takeawaysEn: [
      "Sacred split: train learns, validation tunes, test measures once at the end.",
      "Data leakage silently inflates results; check duplicates, decisions, statistics.",
      "A datasheet documents source, representation, bias, license, and limits.",
      "Read benchmarks critically: what they measure, who is absent, saturation.",
      "Unit project: a literature map and question ready for Unit 2 experimentation.",
    ],
    glossary: [
      {
        term: "مجموعة البيانات (Dataset)",
        definition: {
          ar: "أمثلة ووسوم يتعلم منها النموذج ويُقاس عليها.",
          en: "Examples and labels a model learns from and is measured on.",
        },
      },
      {
        term: "تسرب البيانات (Data Leakage)",
        definition: {
          ar: "وصول معلومات الاختبار إلى التدريب أو القرارات خفية.",
          en: "Test information reaching training or decisions through hidden paths.",
        },
      },
      {
        term: "بطاقة البيانات (Datasheet)",
        definition: {
          ar: "وثيقة مصدر البيانات وتركيبتها وتحيزاتها وترخيصها.",
          en: "A document of data origin, composition, biases, and license.",
        },
      },
      {
        term: "المقياس المرجعي (Benchmark)",
        definition: {
          ar: "مهمة وبيانات ومقياس موحدة لمقارنة الطرق.",
          en: "A standardized task, dataset, and metric for comparing methods.",
        },
      },
      {
        term: "تشبع المقياس (Benchmark Saturation)",
        definition: {
          ar: "اقتراب النماذج من سقف المقياس فلا يعود يميز بينها.",
          en: "Models nearing a benchmark's ceiling so it stops discriminating.",
        },
      },
      {
        term: "اتفاق الموسّمين (Inter-Annotator Agreement)",
        definition: {
          ar: "مدى تطابق وسوم البشر لنفس الأمثلة كمؤشر جودة.",
          en: "How much human labelers agree on the same examples, a quality indicator.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تقسيمات البيانات وأدوارها\nsplits = {"train تدريب": "يتعلم منه النموذج", "validation تحقق": "تضبط به قراراتك",\n          "test اختبار": "تقيس عليه مرة أخيرة"}\nfor name, role in splits.items():\n    print(name, "->", role)',
    quiz: [
      {
        questionAr:
          "ضبطت إعدادات نموذجك مرارًا بالنظر لنتائج الاختبار. المشكلة؟",
        questionEn:
          "You repeatedly tuned settings by looking at test results. The problem?",
        optionsAr: [
          "تسرب قراري: الاختبار صار جزءًا من التطوير ونتيجته منتفخة",
          "لا مشكلة ما دامت الدقة ترتفع، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "الاختبار صغير فقط، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "الإعدادات كثيرة، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Decision leakage: test became part of development and its result is inflated",
          "No problem while accuracy rises, without any further checking or fair comparison",
          "Test is merely small, because the number alone always suffices for judgment",
          "Too many settings, without documentation or independent verification",
        ],
        answer: 0,
        explanationAr: "الضبط على التحقق، والاختبار للقياس النهائي مرة واحدة.",
        explanationEn: "Tune on validation; test is for one final measurement.",
      },
      {
        questionAr: "بياناتك من منصة واحدة ولهجة واحدة. ادعاء مشروع؟",
        questionEn:
          "Your data come from one platform and one dialect. Legitimate claim?",
        optionsAr: [
          "يمثل العربية كلها، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "نتائج عن تلك اللهجة والمنصة بحدود موثقة",
          "يمثل كل اللغات السامية، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "لا حدود للادعاء، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "Represents all Arabic, without any further checking or fair comparison",
          "Results about that dialect and platform with documented limits",
          "Represents all Semitic languages, because the number alone always suffices for judgment",
          "No limits on claims, without documentation or independent verification",
        ],
        answer: 1,
        explanationAr:
          "صدق حدود التمثيل في بطاقة البيانات والاستنتاجات واجب علمي.",
        explanationEn:
          "Honest representation limits in datasheet and conclusions are a scientific duty.",
      },
      {
        questionAr:
          "مقياس مرجعي عربي مترجم آليًا من الإنجليزية واقتربت النماذج من 98%. نقدك؟",
        questionEn:
          "An Arabic benchmark machine-translated from English, models near 98%. Your critique?",
        optionsAr: [
          "مقياس مثالي، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "الأرقام العالية تعني فهمًا كاملًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "قد يقيس الترجمة لا الفهم الأصيل، ومشبع لا يميز بين النماذج",
          "يجب إخفاء النتائج، دون توثيق أو تحقق مستقل من النتيجة",
        ],
        optionsEn: [
          "A perfect benchmark, without any further checking or fair comparison",
          "High numbers mean complete understanding, because the number alone always suffices for judgment",
          "It may measure translation not native understanding, and is saturated, not discriminating",
          "Results must be hidden, without documentation or independent verification",
        ],
        answer: 2,
        explanationAr:
          "مصدر البيانات وتشبع المقياس يحددان ما يعنيه الرقم فعلًا.",
        explanationEn:
          "Data origin and benchmark saturation determine what the number truly means.",
      },
      {
        questionAr: "إحصاءات تطبيع محسوبة من كل البيانات قبل التقسيم. الحكم؟",
        questionEn:
          "Normalization statistics computed from all data before splitting. Verdict?",
        optionsAr: [
          "إجراء سليم موفر للوقت، دون حاجة لفحص إضافي أو مقارنة عادلة",
          "لا أثر له أبدًا، دون توثيق أو تحقق مستقل من النتيجة",
          "يزيد الدقة شرعيًا، لأن الرقم وحده يكفي دائمًا للحكم النهائي",
          "تسرب بيانات: معلومات الاختبار دخلت المعالجة",
        ],
        optionsEn: [
          "Sound time-saving procedure, without any further checking or fair comparison",
          "Never any effect, without documentation or independent verification",
          "Legitimately raises accuracy, because the number alone always suffices for judgment",
          "Data leakage: test information entered processing",
        ],
        answer: 3,
        explanationAr: "قسّم أولًا واحسب الإحصاءات من التدريب فقط.",
        explanationEn: "Split first and compute statistics from train only.",
      },
    ],
  },
];
