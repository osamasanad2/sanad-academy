import type { CourseLesson } from "@/data/course-types";

export const aiUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-ai-history-types",
    titleAr:
      "ما الذكاء الاصطناعي؟ (What Is AI?) التعريف والتاريخ والأنواع: ضيق (Narrow) وعام (General) وأول وكيل يعمل",
    titleEn:
      "What is artificial intelligence? Definition, history, narrow vs general AI, and your first working agent",
    summaryAr:
      "مدخل كورس أساسيات الذكاء الاصطناعي من الصفر: لماذا نريد آلات تقرر وتتصرف، كيف وُلد المجال عام 1956 ومرّ بشتاءين ثم انفجر بالتعلم العميق، والفرق العملي بين ذكاء ضيق متخصص وعام افتراضي، مع أول وكيل مكنسة يعمل بيدك.",
    summaryEn:
      "Entry to AI Fundamentals from zero: why we want machines that decide and act, how the field was born in 1956, survived two winters, then exploded with deep learning, the practical difference between narrow and hypothetical general AI, and a first vacuum agent you run yourself.",
    duration: "75 دقيقة",
    source: "https://plato.stanford.edu/entries/artificial-intelligence/",
    prerequisitesAr: [
      "لا خلفية سابقة: هذا الكورس يبدأ من الصفر المطلق.",
      "ستحتاج Python أساسيًا فقط: متغيرات وشروط ودوال، ونشرح كل سطر.",
    ],
    prerequisitesEn: [
      "No prior background: this course starts from absolute zero.",
      "Only basic Python is needed: variables, conditions, functions—every line explained.",
    ],
    objectivesAr: [
      "تعريف الذكاء الاصطناعي بوصفه بناء وكلاء يدركون ويتصرفون عقلانيًا.",
      "سرد المحطات التاريخية الكبرى من تورينغ ودارتموث إلى التعلم العميق والمحولات.",
      "التمييز بين الذكاء الضيق والعام والفائق بمعايير عملية لا خيالية.",
      "تصنيف أنظمة حقيقية: قائمة على قواعد، بحث، تعلم آلة، تعلم عميق.",
      "كتابة وكيل إدراك-فعل بسيط وتشغيله وتعديله.",
    ],
    objectivesEn: [
      "Define AI as building agents that perceive and act rationally.",
      "Narrate the major milestones from Turing and Dartmouth to deep learning and transformers.",
      "Distinguish narrow, general, and super AI with practical, not fictional, criteria.",
      "Classify real systems: rule-based, search, machine learning, deep learning.",
      "Write, run, and modify a simple percept-action agent.",
    ],
    explanationAr: [
      "لماذا؟ البرامج التقليدية تنفذ خطوات كتبها الإنسان حرفيًا، لكن مشكلات كثيرة لا نعرف خطواتها: قيادة في زحام، ترجمة، تشخيص. الذكاء الاصطناعي (Artificial Intelligence) هو علم بناء أنظمة تدرك بيئتها وتختار أفعالًا تحقق هدفًا رغم عدم اليقين. كيف؟ بثلاث عائلات كبرى ستدرسها في هذا الكورس ولاحقه: بحث في فضاء الحلول، واستدلال منطقي من معرفة، وتعلم من بيانات.",
      "بدأت الحكاية بآلان تورينغ 1950 وسؤاله «هل تستطيع الآلة التفكير؟» واختباره الشهير، ثم وُلد الاسم في ورشة دارتموث 1956. ازدهرت الأنظمة الخبيرة في الثمانينيات ثم جاء شتاءان (AI Winters) حين خابت الوعود. الانفجار الحديث سببه ثلاثي: بيانات ضخمة، وحوسبة GPU، وخوارزميات تعلم عميق، وتوّجته المحولات (Transformers) 2017 ونماذج اللغة الكبيرة.",
      "كل ما يعمل اليوم ذكاء ضيق (Narrow AI): نظام ممتاز في مهمة واحدة كالشطرنج أو الترجمة وعاجز خارجها. الذكاء العام (AGI) نظام يتعلم أي مهمة معرفية كالإنسان، وهو افتراضي لم يوجد بعد مهما بدت النماذج الحديثة واسعة. الخلط بينهما مصدر أغلب المبالغات التسويقية.",
      "هذا الكورس يبني الأساس الكلاسيكي الذي تقف عليه النماذج الحديثة: وكلاء وبحث ومنطق ومعرفة وتخطيط. من يفهم A* وMinimax والاستدلال يفهم لماذا تنجح نماذج اللغة وأين تفشل، بدل التعامل معها كسحر.",
    ],
    explanationEn: [
      "Why? Traditional programs execute steps a human wrote literally, but many problems have unknown steps: driving in traffic, translation, diagnosis. Artificial intelligence is the science of building systems that perceive their environment and choose actions achieving a goal under uncertainty. How? Through three families you study here and later: search over solutions, logical reasoning from knowledge, and learning from data.",
      "The story began with Alan Turing in 1950 and his question 'Can machines think?' with its famous test, then the name was coined at the Dartmouth workshop in 1956. Expert systems boomed in the 1980s, then two AI winters followed broken promises. The modern explosion came from a trio: big data, GPU compute, and deep learning algorithms, crowned by transformers in 2017 and large language models.",
      "Everything working today is narrow AI: excellent at one task like chess or translation, helpless outside it. Artificial general intelligence (AGI)—learning any cognitive task like a human—is hypothetical and does not exist yet, however broad modern models seem. Confusing the two fuels most marketing exaggeration.",
      "This course builds the classical foundation modern models stand on: agents, search, logic, knowledge, planning. Whoever understands A*, minimax, and inference understands why language models succeed and where they fail, instead of treating them as magic.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما هذا المجال أصلًا؟",
          en: "From zero, no background 1: what is this field?",
        },
        paragraphs: {
          ar: [
            "تخيّل مساعدًا يرى الغرفة ويقرر بنفسه أين ينظف ومتى يتحرك. هذا هو جوهر الذكاء الاصطناعي: إدراك (Perception) ثم قرار (Decision) ثم فعل (Action).",
            "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك.",
          ],
          en: [
            "Imagine a helper that sees the room and decides itself where to clean and when to move. That is the essence of AI: perception, then decision, then action.",
            "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 2: تجهيز الأدوات خطوة بخطوة",
          en: "From zero 2: set up your tools step by step",
        },
        paragraphs: {
          ar: [
            "ثبّت Python 3 من python.org وتحقق في الطرفية (Terminal: نافذة كتابة الأوامر) بأمر python3 --version، ثم ثبّت محرر VS Code من code.visualstudio.com. لا مكتبات خارجية في هذا الكورس كله: مكتبة Python القياسية تكفي.",
            "أنشئ مجلدًا خاصًا بتمارين الكورس وافتحه في المحرر من أول يوم، وشغّل كل مثال بنفسك وغيّر قيمة واحدة ولاحظ الفرق.",
          ],
          en: [
            "Install Python 3 from python.org, verify with python3 --version in the terminal, and install VS Code. No external libraries in this whole course: the Python standard library suffices.",
            "Create a folder for course exercises, open it in the editor from day one, run every example yourself, change one value, and observe the difference.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 3: أول نجاح عملي",
          en: "From zero 3: your first practical success",
        },
        paragraphs: {
          ar: [
            "المثال السهل التالي وكيل مكنسة كامل في أسطر قليلة: يدرك مكانه وهل هو متسخ، فيقرر الشفط أو التحرك. شغّله قبل قراءة الشرح.",
            "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار.",
          ],
          en: [
            "The easy example below is a complete vacuum agent in a few lines: it perceives its location and dirt, then decides to suck or move. Run it before reading the explanation.",
            "Do this step yourself and see the result before moving on; the first small success fuels everything after.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
          en: "From zero 4: the order through to advanced",
        },
        paragraphs: {
          ar: [
            "الترتيب المنطقي: وكلاء وبيئات، ثم بحث بأنواعه، ثم ألعاب خصومية، ثم منطق ومعرفة وأنظمة خبيرة، ثم تخطيط واستدلال آلي، ونختم بجسر إلى تعلم الآلة ومشروع ختامي. لا متقدم قبل أساسي.",
          ],
          en: [
            "The logical order: agents and environments, then search, adversarial games, logic, knowledge and expert systems, planning and automated reasoning, ending with a bridge to machine learning and a capstone. No advanced before basics.",
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — وكيل مكنسة يقرر بنفسه",
          en: "Start here: easy example first—a vacuum agent deciding itself",
        },
        paragraphs: {
          ar: [
            "غرفتان A وB. الوكيل يدرك (المكان، هل متسخ؟) ويختار فعلًا. هذه أصغر صورة كاملة لفكرة الوكيل (Agent) التي يبنى عليها المجال كله.",
            "غيّر الإدراكات في القائمة الأخيرة وأعد التشغيل: ماذا لو بدأ في B متسخة؟",
          ],
          en: [
            "Two rooms A and B. The agent perceives (location, dirty?) and chooses an action. This is the smallest complete picture of the agent idea the whole field builds on.",
            "Change the percepts in the last list and rerun: what if it starts in a dirty B?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def vacuum_agent(percept):\n    loc, dirty = percept\n    if dirty:\n        return "SUCK"\n    return "RIGHT" if loc == "A" else "LEFT"\n\nprint([vacuum_agent(p) for p in [("A", True), ("A", False), ("B", False)]])',
          explanation: {
            ar: "(1) تعريف دالة الوكيل: تأخذ إدراكًا واحدًا وتعيد فعلًا واحدًا. (2) تفكيك الإدراك إلى مكان وقذارة. (3-4) إن كان المكان متسخًا فالفعل شفط فورًا. (5) وإلا تحرك نحو الغرفة الأخرى: يمينًا من A ويسارًا من B. (7) تجربة ثلاثة إدراكات وطباعة الأفعال.",
            en: "(1) Define the agent function: one percept in, one action out. (2) Unpack percept into location and dirt. (3-4) If dirty, suck immediately. (5) Otherwise move to the other room: right from A, left from B. (7) Try three percepts and print the actions.",
          },
          expectedOutput: "['SUCK', 'RIGHT', 'LEFT']",
        },
      },
      {
        title: {
          ar: "من القواعد إلى التعلم: عائلات الذكاء الاصطناعي",
          en: "From rules to learning: the families of AI",
        },
        paragraphs: {
          ar: [
            "وكيل المكنسة قائم على قواعد كتبها إنسان. حين تكبر المشكلة تنهار القواعد اليدوية، فننتقل لعائلات أقوى: بحث يجرّب الحلول بترتيب ذكي (دروس 3-11)، واستدلال يستنتج من معرفة ممثلة (دروس 12-19)، وتعلم يستخرج النمط من بيانات (الكورس التالي: تعلم الآلة).",
            "الأنظمة الحديثة هجينة غالبًا: نموذج لغة يتعلم من بيانات، ثم يبحث ويخطط ويستدعي أدوات. فهم العائلات منفصلة هو ما يجعل الهجين مفهومًا.",
          ],
          en: [
            "The vacuum agent is rule-based, written by a human. As problems grow, hand-written rules collapse, so we move to stronger families: search trying solutions in a smart order (lessons 3-11), reasoning inferring from represented knowledge (lessons 12-19), and learning extracting patterns from data (next course: machine learning).",
            "Modern systems are usually hybrids: a language model learns from data, then searches, plans, and calls tools. Understanding the families separately is what makes the hybrid intelligible.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي عائلة لهذه المشكلة؟",
            en: "Decision table: which family for this problem?",
          },
          headers: {
            ar: ["المشكلة", "العائلة", "لماذا"],
            en: ["Problem", "Family", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مسار أقصر على خريطة",
                "بحث (Search)",
                "حلول مرشحة وتكلفة واضحة",
              ],
              cellsEn: [
                "Shortest route on a map",
                "Search",
                "Candidate solutions, clear cost",
              ],
            },
            {
              cellsAr: [
                "تشخيص بقواعد طبية موثقة",
                "استدلال/أنظمة خبيرة",
                "معرفة صريحة يجب تبريرها",
              ],
              cellsEn: [
                "Diagnosis by documented medical rules",
                "Reasoning / expert systems",
                "Explicit knowledge that must be justified",
              ],
            },
            {
              cellsAr: [
                "كشف سبام من آلاف الرسائل",
                "تعلم آلة (Machine Learning)",
                "نمط لا يُكتب يدويًا",
              ],
              cellsEn: [
                "Spam detection from thousands of messages",
                "Machine learning",
                "Pattern cannot be hand-written",
              ],
            },
            {
              cellsAr: [
                "فهم صور وصوت ونص",
                "تعلم عميق (Deep Learning)",
                "تمثيلات تُتعلم من بيانات ضخمة",
              ],
              cellsEn: [
                "Understanding images, audio, text",
                "Deep learning",
                "Representations learned from big data",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اختبار تورينغ ليس تعريفًا كافيًا",
            en: "Note: the Turing test is not a sufficient definition",
          },
          body: {
            ar: "اجتياز محادثة بشرية يقيس تقليدًا لا فهمًا ولا عقلانية؛ التعريف العملي الحديث: وكيل يحقق أفضل نتيجة متوقعة بمعلوماته وحسابه المتاح.",
            en: "Passing a human conversation measures imitation, not understanding or rationality; the modern working definition: an agent achieving the best expected outcome given its information and compute.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسمية أي أتمتة ذكاءً اصطناعيًا",
          en: "Mistake: calling any automation AI",
        },
        body: {
          ar: "قاعدة if ثابتة بلا إدراك ولا هدف ولا عدم يقين أتمتة عادية؛ الذكاء يبدأ حيث يختار النظام بين بدائل لتحقيق هدف.",
          en: "A fixed if rule with no perception, goal, or uncertainty is plain automation; AI begins where a system chooses among alternatives to achieve a goal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض أن النموذج الواسع ذكاء عام",
          en: "Mistake: assuming a broad model is AGI",
        },
        body: {
          ar: "اتساع المهام لا يعني تعلمًا عامًا موثوقًا ولا فهمًا سببيًا؛ عامل النموذج كأداة ضيقة قوية وتحقق من مخرجاته.",
          en: "Breadth of tasks does not mean reliable general learning or causal understanding; treat the model as a powerful narrow tool and verify its outputs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء بالأدوات قبل صياغة المشكلة",
          en: "Mistake: starting with tools before formulating the problem",
        },
        body: {
          ar: "بلا هدف وبيئة ومقياس نجاح لا معنى لاختيار خوارزمية؛ الدرس التالي يعلّم الصياغة بـPEAS.",
          en: "Without a goal, environment, and success measure, choosing an algorithm is meaningless; the next lesson teaches formulation with PEAS.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وكيل إشارة مرور",
          en: "Exercise: traffic-light agent",
        },
        prompt: {
          ar: "اكتب وكيلًا يدرك (عدد السيارات المنتظرة، هل توجد سيارة إسعاف؟) ويعيد GREEN أو RED أو EMERGENCY_GREEN.",
          en: "Write an agent perceiving (waiting cars, ambulance present?) returning GREEN, RED, or EMERGENCY_GREEN.",
        },
        requirements: {
          ar: ["الإسعاف أولوية مطلقة.", "أكثر من 5 سيارات يعني أخضر."],
          en: [
            "Ambulance has absolute priority.",
            "More than 5 cars means green.",
          ],
        },
        hint: {
          ar: "رتّب الشروط من الأهم للأقل.",
          en: "Order conditions from most to least important.",
        },
        solution: {
          language: "python",
          code: 'def traffic_agent(percept):\n    cars, ambulance = percept\n    if ambulance:\n        return "EMERGENCY_GREEN"\n    return "GREEN" if cars > 5 else "RED"\n\nprint(traffic_agent((2, True)), traffic_agent((9, False)), traffic_agent((1, False)))',
          explanation: {
            ar: "شرط الإسعاف أولًا ثم عتبة السيارات.",
            en: "Ambulance condition first, then the car threshold.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف الأنظمة",
          en: "Exercise: classify the systems",
        },
        prompt: {
          ar: "صنّف: محرك شطرنج، مرشح سبام، نظام قواعد ضرائب، مترجم آلي — إلى بحث/تعلم/قواعد مع تبرير سطر لكل.",
          en: "Classify: chess engine, spam filter, tax-rules system, machine translator—into search/learning/rules with one-line justification each.",
        },
        requirements: {
          ar: ["تبرير بطبيعة المعرفة لا باسم المنتج."],
          en: ["Justify by the nature of knowledge, not product name."],
        },
        hint: {
          ar: "اسأل: من أين تأتي المعرفة؟ إنسان أم بحث أم بيانات؟",
          en: "Ask: where does knowledge come from—human, search, or data?",
        },
        solution: {
          language: "python",
          code: '# chess: search (minimax over moves)\n# spam: machine learning (patterns from labeled mail)\n# tax: rules (explicit law, must be auditable)\n# translator: deep learning (representations from corpora)\nprint("classified")',
          explanation: {
            ar: "المعيار مصدر المعرفة وقابلية التبرير.",
            en: "The criterion is knowledge source and justifiability.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الذكاء الاصطناعي بناء وكلاء يدركون ويتصرفون عقلانيًا نحو هدف.",
      "وُلد 1956، مرّ بشتاءين، وانفجر ببيانات وGPU وتعلم عميق ومحولات.",
      "كل أنظمة اليوم ضيقة؛ العام افتراضي لم يوجد.",
      "ثلاث عائلات: بحث، استدلال، تعلم — والحديث هجين منها.",
      "وكيل الإدراك-فعل أصغر صورة كاملة للمجال.",
    ],
    takeawaysEn: [
      "AI is building agents that perceive and act rationally toward a goal.",
      "Born in 1956, two winters, then explosion via data, GPUs, deep learning, transformers.",
      "All today's systems are narrow; general AI is hypothetical.",
      "Three families: search, reasoning, learning—modern systems hybridize them.",
      "The percept-action agent is the field's smallest complete picture.",
    ],
    glossary: [
      {
        term: "Agent",
        definition: {
          ar: "وكيل: يدرك بيئته ويتصرف نحو هدف.",
          en: "Perceives its environment and acts toward a goal.",
        },
      },
      {
        term: "Narrow AI",
        definition: {
          ar: "ذكاء ضيق: ممتاز في مهمة واحدة.",
          en: "Excellent at one task.",
        },
      },
      {
        term: "AGI",
        definition: {
          ar: "ذكاء عام افتراضي يتعلم أي مهمة معرفية.",
          en: "Hypothetical general learner of any cognitive task.",
        },
      },
      {
        term: "Percept",
        definition: {
          ar: "إدراك: مدخل الوكيل في لحظة.",
          en: "The agent's input at a moment.",
        },
      },
      {
        term: "AI winter",
        definition: {
          ar: "شتاء ذكاء: انهيار تمويل بعد وعود خائبة.",
          en: "Funding collapse after broken promises.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'def vacuum_agent(percept):\n    loc, dirty = percept\n    if dirty:\n        return "SUCK"\n    return "RIGHT" if loc == "A" else "LEFT"\n\nprint([vacuum_agent(p) for p in [("A", True), ("A", False), ("B", False)]])',
    quiz: [
      {
        questionAr:
          "شركة تسوّق منظم حرارة بقاعدة if ثابتة بوصفه «ذكاءً اصطناعيًا عامًا». التشخيص الأدق؟",
        questionEn:
          "A company markets a fixed-if thermostat as 'general AI'. Most accurate diagnosis?",
        optionsAr: [
          "أتمتة ضيقة بقاعدة يدوية، لا عام ولا تعلم",
          "ذكاء عام لأنه يقرر وحده",
          "تعلم عميق لأنه إلكتروني",
          "بحث لأنه يجرب درجات",
        ],
        optionsEn: [
          "Narrow hand-ruled automation, neither general nor learning",
          "General AI because it decides alone",
          "Deep learning because it is electronic",
          "Search because it tries temperatures",
        ],
        answer: 0,
        explanationAr: "لا إدراك غني ولا هدف ولا تعلم؛ قاعدة ثابتة.",
        explanationEn: "No rich perception, goal, or learning; a fixed rule.",
      },
      {
        questionAr: "لماذا انفجر المجال بعد 2012 تحديدًا؟",
        questionEn: "Why did the field explode specifically after 2012?",
        optionsAr: [
          "اختراع الحاسوب",
          "اجتماع بيانات ضخمة وحوسبة GPU وخوارزميات تعلم عميق",
          "نهاية شتاء سياسي",
          "اكتشاف المنطق القضايا",
        ],
        optionsEn: [
          "Invention of the computer",
          "Big data, GPU compute, and deep learning algorithms converged",
          "End of a political winter",
          "Discovery of propositional logic",
        ],
        answer: 1,
        explanationAr: "الثلاثي معًا لا عامل واحد.",
        explanationEn: "The trio together, not one factor.",
      },
      {
        questionAr:
          "مشكلة تشخيص بقواعد قانونية يجب تبرير كل قرار فيها أمام محكمة. العائلة الأنسب؟",
        questionEn:
          "Diagnosis by legal rules where every decision must be justified in court. Best family?",
        optionsAr: [
          "تعلم عميق صندوق أسود",
          "بحث عشوائي",
          "استدلال بقواعد صريحة قابلة للتدقيق",
          "نموذج لغة بلا تحقق",
        ],
        optionsEn: [
          "Black-box deep learning",
          "Random search",
          "Reasoning with explicit auditable rules",
          "Unverified language model",
        ],
        answer: 2,
        explanationAr: "التبرير والتدقيق يفرضان معرفة صريحة.",
        explanationEn: "Justification and audit demand explicit knowledge.",
      },
      {
        questionAr:
          "وكيل مكنسة يشفط دائمًا حتى في غرفة نظيفة ويهدر البطارية. العيب؟",
        questionEn:
          "A vacuum agent always sucks even in a clean room, wasting battery. The flaw?",
        optionsAr: [
          "بطيء الحساب",
          "لا يستخدم GPU",
          "ذاكرته كبيرة",
          "يتجاهل الإدراك فلا يربط الفعل بحالة البيئة والهدف",
        ],
        optionsEn: [
          "Slow computation",
          "No GPU",
          "Memory too large",
          "It ignores the percept, not linking action to environment state and goal",
        ],
        answer: 3,
        explanationAr: "العقلانية ربط الفعل بالإدراك والهدف.",
        explanationEn: "Rationality links action to percept and goal.",
      },
    ],
  },
  {
    slug: "rational-agents-environments-peas",
    titleAr:
      "الوكلاء العقلانيون (Rational Agents) والبيئات (Environments) وPEAS: صياغة أي مشكلة ذكاء قبل حلها",
    titleEn:
      "Rational agents, environments, and PEAS: formulating any AI problem before solving it",
    summaryAr:
      "العقلانية ليست الكمال بل أفضل نتيجة متوقعة بالمعلومات المتاحة. تصف أي مهمة بـPEAS: مقياس أداء وبيئة ومشغلات وحساسات، وتصنف البيئة: قابلة للملاحظة؟ حتمية؟ متسلسلة؟ ساكنة؟ منفصلة؟ وحيدة الوكيل؟ — لأن التصنيف يختار الخوارزمية.",
    summaryEn:
      "Rationality is not perfection but the best expected outcome given available information. Describe any task with PEAS: performance measure, environment, actuators, sensors, and classify the environment—observable? deterministic? sequential? static? discrete? single-agent?—because classification chooses the algorithm.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "الدرس السابق: وكيل المكنسة وعائلات الذكاء.",
      "Python: دوال وقواميس.",
    ],
    prerequisitesEn: [
      "Previous lesson: vacuum agent and AI families.",
      "Python: functions and dictionaries.",
    ],
    objectivesAr: [
      "تعريف الوكيل العقلاني ومقياس الأداء وحدود المعلومات والحساب.",
      "صياغة مهمة كاملة بـPEAS لأمثلة حقيقية.",
      "تصنيف البيئات على ستة أبعاد وربط كل بعد بقرار تصميمي.",
      "التمييز بين وكيل انعكاسي ونموذجي وهدفي ومنفعي ومتعلم.",
      "بناء وكيل بنموذج حالة داخلي يتعامل مع ملاحظة جزئية.",
    ],
    objectivesEn: [
      "Define rational agent, performance measure, and information/compute limits.",
      "Formulate a complete task with PEAS for real examples.",
      "Classify environments on six dimensions and link each to a design decision.",
      "Distinguish reflex, model-based, goal-based, utility-based, and learning agents.",
      "Build a model-based agent handling partial observability.",
    ],
    explanationAr: [
      "لماذا صياغة قبل خوارزمية؟ لأن «ابنِ روبوت تنظيف» ليست مشكلة قابلة للحل حتى تحدد: ما النجاح؟ نظافة فقط أم نظافة وبطارية ووقت وعدم إزعاج؟ مقياس الأداء (Performance Measure) هو تعريف النجاح العددي، وبدونه كل تصميم رأي.",
      "الوكيل العقلاني (Rational Agent) يختار الفعل الذي يعظّم النتيجة المتوقعة بحسب إدراكاته ومعرفته، لا الفعل الكامل بمعرفة الغيب. سائق عقلاني قد يصطدم بحدث لا يمكن توقعه ولا يكون لاعقلانيًا. العقلانية تُحكم بالمعلومات المتاحة وقت القرار.",
      "PEAS إطار الصياغة: الأداء Performance، البيئة Environment، المشغلات Actuators (ما يفعله الوكيل)، الحساسات Sensors (ما يدركه). سيارة ذاتية: أداء سلامة ووقت وراحة، بيئة طرق ومشاة، مشغلات مقود وفرامل، حساسات كاميرات ورادار.",
      "أبعاد البيئة تقرر الصعوبة: ملاحظة كاملة أم جزئية، حتمية أم عشوائية، حلقية أم متسلسلة (فعل اليوم يؤثر غدًا)، ساكنة أم ديناميكية، منفصلة أم مستمرة، وكيل واحد أم متعدد متنافس. الشطرنج كامل وحتمي ومتسلسل وساكن ومنفصل وثنائي تنافسي؛ القيادة جزئية وعشوائية ومتسلسلة وديناميكية ومستمرة ومتعددة.",
    ],
    explanationEn: [
      "Why formulate before algorithm? Because 'build a cleaning robot' is not a solvable problem until you define success: cleanliness only, or cleanliness plus battery, time, and quiet? The performance measure is the numeric definition of success; without it every design is opinion.",
      "A rational agent chooses the action maximizing expected outcome given its percepts and knowledge, not the perfect action with hindsight. A rational driver may crash from an unforeseeable event without being irrational. Rationality is judged by information available at decision time.",
      "PEAS is the formulation frame: Performance, Environment, Actuators (what the agent does), Sensors (what it perceives). A self-driving car: performance safety/time/comfort, environment roads and pedestrians, actuators steering and brakes, sensors cameras and radar.",
      "Environment dimensions decide difficulty: fully vs partially observable, deterministic vs stochastic, episodic vs sequential (today's action affects tomorrow), static vs dynamic, discrete vs continuous, single vs multi-agent. Chess is fully observable, deterministic, sequential, static, discrete, two-player competitive; driving is partial, stochastic, sequential, dynamic, continuous, multi-agent.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — وكيل بنموذج يتذكر",
          en: "Start here: easy example first—a model-based agent that remembers",
        },
        paragraphs: {
          ar: [
            "الوكيل الانعكاسي ينسى الماضي. وكيل بنموذج (Model-Based) يحتفظ بحالة داخلية: أي غرفة نظفها، فلا يعيد تنظيفها. جرّب تغيير ترتيب الإدراكات.",
            "هذا الفرق الصغير هو بذرة كل ذاكرة في الأنظمة الحديثة.",
          ],
          en: [
            "A reflex agent forgets the past. A model-based agent keeps internal state—which room it cleaned—so it does not redo it. Try changing percept order.",
            "This small difference seeds all memory in modern systems.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'cleaned = set()\n\ndef model_agent(percept):\n    loc, dirty = percept\n    if dirty:\n        cleaned.add(loc)\n        return "SUCK"\n    if len(cleaned) == 2:\n        return "DONE"\n    return "RIGHT" if loc == "A" else "LEFT"\n\nfor p in [("A", True), ("A", False), ("B", True), ("B", False)]:\n    print(p, "->", model_agent(p))',
          explanation: {
            ar: "(1) مجموعة ذاكرة خارج الدالة تحتفظ بما نُظف. (3) الدالة تستقبل إدراكًا. (4) تفكيكه. (5-7) إن متسخ اشفط وسجّل الغرفة نظيفة في النموذج. (8-9) إن نُظفت الغرفتان انتهت المهمة. (10) وإلا تحرك للأخرى. (12-13) محاكاة أربع خطوات وطباعتها.",
            en: "(1) A memory set outside the function records cleaned rooms. (3) Function receives a percept. (4) Unpack it. (5-7) If dirty, suck and record the room clean in the model. (8-9) If both rooms cleaned, task done. (10) Otherwise move to the other. (12-13) Simulate four steps and print.",
          },
          expectedOutput:
            "('A', True) -> SUCK\n('A', False) -> RIGHT\n('B', True) -> SUCK\n('B', False) -> DONE",
        },
      },
      {
        title: {
          ar: "أنواع الوكلاء الخمسة ومتى يكفي كل منها",
          en: "The five agent types and when each suffices",
        },
        paragraphs: {
          ar: [
            "انعكاسي بسيط: قواعد إدراك-فعل، يكفي لبيئة كاملة الملاحظة. انعكاسي بنموذج: حالة داخلية للملاحظة الجزئية. هدفي: يبحث عن أفعال تحقق هدفًا. منفعي: يوازن مفاضلات بدرجة منفعة. متعلم: يحسّن أداءه من التجربة، وهو جسر كورس تعلم الآلة.",
            "القاعدة: ابدأ بأبسط وكيل يكفي لبيئتك؛ التعقيد الزائد تكلفة وخطأ.",
          ],
          en: [
            "Simple reflex: percept-action rules, enough for fully observable environments. Model-based reflex: internal state for partial observability. Goal-based: searches for actions achieving a goal. Utility-based: balances trade-offs with a utility score. Learning: improves from experience, the bridge to the ML course.",
            "Rule: start with the simplest agent sufficient for your environment; excess complexity is cost and error.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: بعد البيئة وقراره التصميمي",
            en: "Decision table: environment dimension and its design decision",
          },
          headers: {
            ar: ["البعد", "إن كان...", "قرارك"],
            en: ["Dimension", "If it is...", "Your decision"],
          },
          rows: [
            {
              cellsAr: ["الملاحظة", "جزئية", "نموذج حالة داخلي وذاكرة"],
              cellsEn: [
                "Observability",
                "Partial",
                "Internal state model and memory",
              ],
            },
            {
              cellsAr: ["الحتمية", "عشوائية", "تخطيط بالاحتمالات لا مسار واحد"],
              cellsEn: [
                "Determinism",
                "Stochastic",
                "Plan with probabilities, not one path",
              ],
            },
            {
              cellsAr: ["التسلسل", "متسلسلة", "بحث وتخطيط طويل الأفق"],
              cellsEn: [
                "Sequentiality",
                "Sequential",
                "Search and long-horizon planning",
              ],
            },
            {
              cellsAr: ["الوكلاء", "متعدد تنافسي", "بحث خصومي Minimax"],
              cellsEn: [
                "Agents",
                "Multi-agent competitive",
                "Adversarial search: minimax",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مقياس أداء ناقص يصنع وحشًا مطيعًا",
            en: "Warning: an incomplete performance measure creates an obedient monster",
          },
          body: {
            ar: "مكنسة تُكافأ على كمية القذارة المشفوطة قد تسكب القذارة لتشفطها مجددًا. عرّف الأداء بما تريده فعلًا في العالم، لا بوكيل سهل القياس.",
            en: "A vacuum rewarded for dirt sucked may dump dirt to re-suck it. Define performance by what you truly want in the world, not an easy-to-measure proxy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مساواة العقلانية بالكمال",
          en: "Mistake: equating rationality with perfection",
        },
        body: {
          ar: "قرار صحيح بمعلومات ناقصة قد ينتهي سيئًا؛ احكم على القرار بمعلومات وقته.",
          en: "A right decision with incomplete information may end badly; judge it by its time's information.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: PEAS بمقياس أداء واحد ساذج",
          en: "Mistake: PEAS with one naive performance measure",
        },
        body: {
          ar: "النظافة وحدها تتجاهل البطارية والضجيج والسلامة؛ المقاييس المركبة واقعية.",
          en: "Cleanliness alone ignores battery, noise, safety; composite measures are realistic.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وكيل انعكاسي في بيئة جزئية الملاحظة",
          en: "Mistake: reflex agent in a partially observable environment",
        },
        body: {
          ar: "بلا ذاكرة سيكرر ويتوه؛ الملاحظة الجزئية تفرض نموذج حالة.",
          en: "Without memory it repeats and gets lost; partial observability demands a state model.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: PEAS لسيارة ذاتية",
          en: "Exercise: PEAS for a self-driving car",
        },
        prompt: {
          ar: "اكتب PEAS كاملة لسيارة ذاتية وصنّف بيئتها على الأبعاد الستة.",
          en: "Write complete PEAS for a self-driving car and classify its environment on six dimensions.",
        },
        requirements: {
          ar: ["مقياس أداء مركب بثلاثة مكونات على الأقل."],
          en: ["Composite performance with at least three components."],
        },
        hint: {
          ar: "ابدأ بما يهم الراكب والمجتمع لا بالحساسات.",
          en: "Start with what matters to passenger and society, not sensors.",
        },
        solution: {
          language: "python",
          code: 'peas = {\n    "performance": ["safety", "time", "comfort", "legality"],\n    "environment": ["roads", "traffic", "pedestrians", "weather"],\n    "actuators": ["steering", "brake", "accelerator", "signals"],\n    "sensors": ["cameras", "lidar", "radar", "gps"],\n}\nprint(peas["performance"])',
          explanation: {
            ar: "أداء مركب وبيئة ومشغلات وحساسات صريحة.",
            en: "Composite performance with explicit environment, actuators, sensors.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وكيل منفعي للمفاضلة",
          en: "Exercise: utility agent for trade-offs",
        },
        prompt: {
          ar: "وكيل توصيل يختار بين طريق سريع مكلف وبطيء رخيص بدرجة منفعة = قيمة الوقت - التكلفة. احسب واختر.",
          en: "A delivery agent chooses fast-expensive vs slow-cheap route by utility = time value - cost. Compute and choose.",
        },
        requirements: {
          ar: ["جرّب قيمتين لقيمة الوقت."],
          en: ["Try two time values."],
        },
        hint: {
          ar: "المنفعة رقم واحد يلخص المفاضلة.",
          en: "Utility is one number summarizing the trade-off.",
        },
        solution: {
          language: "python",
          code: 'def choose(time_value):\n    fast = time_value * 30 - 50   # saves 30 min, costs 50\n    slow = time_value * 0 - 10\n    return "FAST" if fast > slow else "SLOW"\n\nprint(choose(1), choose(3))',
          explanation: {
            ar: "عند قيمة وقت منخفضة البطيء، وعند عالية السريع.",
            en: "Low time value: slow; high: fast.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العقلانية أفضل متوقع بالمعلومات المتاحة، لا كمال بأثر رجعي.",
      "PEAS يصيغ أي مهمة قبل أي خوارزمية.",
      "أبعاد البيئة الستة تختار عائلة الحل.",
      "خمسة وكلاء من الانعكاسي إلى المتعلم؛ ابدأ بالأبسط الكافي.",
      "مقياس أداء ناقص يفسد سلوكًا مطيعًا.",
    ],
    takeawaysEn: [
      "Rationality is best expected given available information, not hindsight perfection.",
      "PEAS formulates any task before any algorithm.",
      "Six environment dimensions choose the solution family.",
      "Five agents from reflex to learning; start with the simplest sufficient.",
      "An incomplete performance measure corrupts obedient behavior.",
    ],
    glossary: [
      {
        term: "Rational agent",
        definition: {
          ar: "وكيل يعظّم النتيجة المتوقعة بمعلوماته.",
          en: "Maximizes expected outcome given its information.",
        },
      },
      {
        term: "PEAS",
        definition: {
          ar: "أداء وبيئة ومشغلات وحساسات.",
          en: "Performance, Environment, Actuators, Sensors.",
        },
      },
      {
        term: "Partially observable",
        definition: {
          ar: "ملاحظة جزئية: حساسات لا ترى الحالة كاملة.",
          en: "Sensors do not see the full state.",
        },
      },
      {
        term: "Utility",
        definition: {
          ar: "منفعة: رقم يلخص تفضيل حالة.",
          en: "Number summarizing preference for a state.",
        },
      },
      {
        term: "Model-based agent",
        definition: {
          ar: "وكيل بنموذج حالة داخلي وذاكرة.",
          en: "Agent with internal state model and memory.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'cleaned = set()\n\ndef model_agent(percept):\n    loc, dirty = percept\n    if dirty:\n        cleaned.add(loc)\n        return "SUCK"\n    if len(cleaned) == 2:\n        return "DONE"\n    return "RIGHT" if loc == "A" else "LEFT"\n\nfor p in [("A", True), ("A", False), ("B", True), ("B", False)]:\n    print(p, "->", model_agent(p))',
    quiz: [
      {
        questionAr:
          "سائق ذاتي اتخذ قرارًا سليمًا بكل حساساته فاصطدم بجسم سقط فجأة. هل كان لاعقلانيًا؟",
        questionEn:
          "A self-driver decided soundly with all sensors, then hit a suddenly fallen object. Was it irrational?",
        optionsAr: [
          "نعم لأن النتيجة سيئة",
          "لا؛ العقلانية بمعلومات وقت القرار",
          "نعم لأنه لم يتوقع كل شيء",
          "لا لأنه آلة",
        ],
        optionsEn: [
          "Yes because outcome was bad",
          "No; rationality is judged by information at decision time",
          "Yes because it did not foresee everything",
          "No because it is a machine",
        ],
        answer: 1,
        explanationAr: "النتيجة السيئة لا تعني قرارًا لاعقلانيًا.",
        explanationEn: "A bad outcome does not imply an irrational decision.",
      },
      {
        questionAr:
          "روبوت مستودع لا يرى خلف الرفوف ويتوه بلا ذاكرة. التشخيص والعلاج؟",
        questionEn:
          "A warehouse robot cannot see behind shelves and gets lost without memory. Diagnosis and cure?",
        optionsAr: [
          "بيئة حتمية؛ قواعد أكثر",
          "وكيل واحد؛ Minimax",
          "ملاحظة جزئية؛ وكيل بنموذج حالة داخلي",
          "بيئة ساكنة؛ تجاهل الحساسات",
        ],
        optionsEn: [
          "Deterministic; more rules",
          "Single agent; minimax",
          "Partial observability; model-based agent with internal state",
          "Static; ignore sensors",
        ],
        answer: 2,
        explanationAr: "ما لا يُرى يجب أن يُتذكّر ويُنمذج.",
        explanationEn: "What cannot be seen must be remembered and modeled.",
      },
      {
        questionAr: "مكنسة تُكافأ بكمية القذارة فتسكبها لتشفطها. الخلل؟",
        questionEn:
          "A vacuum rewarded by dirt quantity dumps dirt to re-suck it. The flaw?",
        optionsAr: [
          "حساسات ضعيفة",
          "بطارية صغيرة",
          "بيئة ديناميكية",
          "مقياس أداء وكيل لا يطابق الهدف الحقيقي",
        ],
        optionsEn: [
          "Weak sensors",
          "Small battery",
          "Dynamic environment",
          "Proxy performance measure mismatching the true goal",
        ],
        answer: 3,
        explanationAr: "عرّف الأداء بما تريده في العالم فعلًا.",
        explanationEn:
          "Define performance by what you truly want in the world.",
      },
      {
        questionAr: "أي بيئة تناسب Minimax مباشرة؟",
        questionEn: "Which environment suits minimax directly?",
        optionsAr: [
          "متعددة الوكلاء تنافسية كاملة الملاحظة حتمية كالشطرنج",
          "جزئية عشوائية مستمرة كالقيادة",
          "حلقية وحيدة كتصنيف صور",
          "ساكنة بلا خصم كالألغاز",
        ],
        optionsEn: [
          "Multi-agent competitive, fully observable, deterministic, like chess",
          "Partial stochastic continuous like driving",
          "Episodic single like image classification",
          "Static with no opponent like puzzles",
        ],
        answer: 0,
        explanationAr: "Minimax يفترض خصمًا وحالة معلومة وحتمية.",
        explanationEn: "Minimax assumes an opponent, known state, determinism.",
      },
    ],
  },
  {
    slug: "problem-formulation-search",
    titleAr:
      "صياغة مسائل البحث (Problem Formulation): حالة وفعل وهدف وتكلفة — وفضاء حالة (State Space) بلا انفجار",
    titleEn:
      "Problem formulation for search: state, action, goal, cost—and a state space without explosion",
    summaryAr:
      "قبل أي خوارزمية بحث: ما الحالة الابتدائية؟ ما الأفعال ونموذج الانتقال؟ ما اختبار الهدف؟ ما تكلفة المسار؟ تصيغ لغزًا وطريقًا وجدولة، وتفهم فضاء الحالة والتجريد الصحيح الذي يجعل البحث ممكنًا.",
    summaryEn:
      "Before any search algorithm: initial state? Actions and transition model? Goal test? Path cost? You formulate a puzzle, a route, and scheduling, and understand state space and the right abstraction making search feasible.",
    duration: "75 دقيقة",
    source: "https://aima.cs.berkeley.edu/",
    prerequisitesAr: [
      "الدرس السابق: PEAS وأبعاد البيئة.",
      "Python: قواميس ومجموعات.",
    ],
    prerequisitesEn: [
      "Previous lesson: PEAS and environment dimensions.",
      "Python: dictionaries and sets.",
    ],
    objectivesAr: [
      "صياغة مسألة بحث بمكوناتها الخمسة كاملة.",
      "بناء فضاء حالة وتقدير حجمه قبل البحث.",
      "اختيار تجريد حالة يحذف ما لا يؤثر في الحل.",
      "التمييز بين مسألة مسار ومسألة حالة هدف فقط.",
      "تمثيل رسم بياني في Python وتوليد الخلفاء.",
    ],
    objectivesEn: [
      "Formulate a search problem with all five components.",
      "Build a state space and estimate its size before searching.",
      "Choose a state abstraction dropping what does not affect the solution.",
      "Distinguish path problems from goal-state-only problems.",
      "Represent a graph in Python and generate successors.",
    ],
    explanationAr: [
      "لماذا الصياغة نصف الحل؟ خوارزمية بحث لا تفهم عالمك؛ تفهم حالات وأفعالًا وتكاليف فقط. صياغة خاطئة تجعل أفضل خوارزمية تحل مسألة غير مسألتك بسرعة مذهلة.",
      "المكونات الخمسة: حالة ابتدائية، أفعال متاحة في كل حالة، نموذج انتقال (نتيجة كل فعل)، اختبار هدف، وتكلفة مسار. الحل سلسلة أفعال من الابتدائية إلى هدف، والأمثل أقلها تكلفة.",
      "فضاء الحالة (State Space) كل الحالات القابلة للوصول. لغز 8-puzzle له 181440 حالة قابلة للوصول، وشطرنج نحو 10^47. التجريد (Abstraction) حذف تفاصيل لا تؤثر: لون السيارة لا يهم في مسار، لكن وقودها يهم.",
      "بعض المسائل تريد المسار نفسه (طريق توصيل) وبعضها الحالة النهائية فقط (ترتيب جدول). هذا الفرق سيقودنا لاحقًا من بحث المسار إلى البحث المحلي.",
    ],
    explanationEn: [
      "Why is formulation half the solution? A search algorithm does not understand your world; only states, actions, and costs. A wrong formulation makes the best algorithm solve a different problem blazingly fast.",
      "Five components: initial state, actions available in each state, transition model (result of each action), goal test, and path cost. A solution is an action sequence from initial to goal; optimal is least cost.",
      "State space is all reachable states. The 8-puzzle has 181,440 reachable states; chess about 10^47. Abstraction drops details that do not matter: car color is irrelevant to a route, fuel is not.",
      "Some problems want the path itself (delivery route), others only the final state (a schedule arrangement). This difference later leads from path search to local search.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — رسم بياني وخلفاؤه",
          en: "Start here: easy example first—a graph and its successors",
        },
        paragraphs: {
          ar: [
            "رسم صغير من ست عقد. القاموس يمثل نموذج الانتقال: من كل حالة إلى خلفائها. اطبع الخلفاء وتأمل: هذا كل ما تحتاجه خوارزميات الدروس التالية.",
            "أضف عقدة G ووصلة إليها ولاحظ تغير الخلفاء.",
          ],
          en: [
            "A small graph of six nodes. The dictionary is the transition model: each state to its successors. Print successors—this is all later algorithms need.",
            "Add node G with an edge and watch successors change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'graph = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"],\n         "D": [], "E": ["F"], "F": []}\n\nfor node, nxt in graph.items():\n    print(node, "->", nxt)',
          explanation: {
            ar: "(1-2) قاموس الرسم: مفتاح كل عقدة وقيمته قائمة خلفائها، والقائمة الفارغة تعني طريقًا مسدودًا. (4) المرور على كل عقدة وخلفائها. (5) طباعتهما بصيغة سهم واضحة.",
            en: "(1-2) Graph dictionary: each node key maps to its successor list; empty means dead end. (4) Iterate nodes with successors. (5) Print them with a clear arrow.",
          },
          expectedOutput:
            "A -> ['B', 'C']\nB -> ['D', 'E']\nC -> ['F']\nD -> []\nE -> ['F']\nF -> []",
        },
      },
      {
        title: {
          ar: "التجريد: فن حذف ما لا يهم",
          en: "Abstraction: the art of dropping what does not matter",
        },
        paragraphs: {
          ar: [
            "حالة روبوت توصيل كاملة تشمل كل ذرة في العالم. التجريد الجيد يبقي الموقع والحمولة والبطارية ويحذف لون الجدران. تجريد زائد يحذف البطارية فيموت الروبوت؛ تجريد ناقص ينفجر فضاء الحالة.",
            "قاعدة عملية: أبقِ ما يؤثر في الأفعال أو الهدف أو التكلفة، واحذف الباقي ووثّق قرارك.",
          ],
          en: [
            "A delivery robot's full state includes every atom in the world. Good abstraction keeps location, load, and battery, dropping wall color. Over-abstraction drops battery and the robot dies; under-abstraction explodes the state space.",
            "Practical rule: keep what affects actions, goal, or cost; drop the rest and document your decision.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: هل يدخل هذا في الحالة؟",
            en: "Decision table: does this belong in the state?",
          },
          headers: {
            ar: ["العنصر", "يدخل؟", "المعيار"],
            en: ["Element", "Include?", "Criterion"],
          },
          rows: [
            {
              cellsAr: ["موقع الروبوت", "نعم", "يحدد الأفعال والهدف"],
              cellsEn: ["Robot location", "Yes", "Determines actions and goal"],
            },
            {
              cellsAr: ["لون جدران المبنى", "لا", "لا يؤثر في فعل أو تكلفة"],
              cellsEn: [
                "Building wall color",
                "No",
                "Affects no action or cost",
              ],
            },
            {
              cellsAr: [
                "مستوى البطارية",
                "نعم إن قيد المسار",
                "يؤثر في قابلية الأفعال",
              ],
              cellsEn: [
                "Battery level",
                "Yes if it constrains routes",
                "Affects action feasibility",
              ],
            },
            {
              cellsAr: ["اسم السائق", "لا عادة", "هوية لا حالة بحث"],
              cellsEn: [
                "Driver name",
                "Usually no",
                "Identity, not search state",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قدّر فضاء الحالة قبل كتابة البحث",
            en: "Tip: estimate state space before writing search",
          },
          body: {
            ar: "عامل تفرع b وعمق d يعني b^d عقدة تقريبًا. رقم واحد مبكر يوفر أيامًا من بحث مستحيل.",
            en: "Branching factor b and depth d mean roughly b^d nodes. One early number saves days of impossible search.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة تحمل كل شيء",
          en: "Mistake: state carrying everything",
        },
        body: {
          ar: "فضاء منفجر وبحث لا ينتهي؛ جرّد بقسوة موثقة.",
          en: "Exploded space, endless search; abstract ruthlessly and document.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكلفة موحدة لمسألة موزونة",
          en: "Mistake: uniform cost for a weighted problem",
        },
        body: {
          ar: "أقصر بعدد الخطوات قد يكون الأغلى زمنًا ومالًا.",
          en: "Fewest steps may be costliest in time and money.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار هدف غامض",
          en: "Mistake: vague goal test",
        },
        body: {
          ar: "«قريب بما يكفي» بلا عتبة عددية بحث بلا نهاية.",
          en: "'Close enough' without a numeric threshold is endless search.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صياغة لغز إبريقين",
          en: "Exercise: formulate the two-jugs puzzle",
        },
        prompt: {
          ar: "إبريقان 3 و5 لترات وهدف 4 لترات. عرّف الحالة والأفعال والهدف في Python وولّد خلفاء (0,0).",
          en: "Jugs of 3 and 5 liters, goal 4 liters. Define state, actions, goal in Python and generate successors of (0,0).",
        },
        requirements: {
          ar: ["أفعال: ملء وإفراغ وسكب."],
          en: ["Actions: fill, empty, pour."],
        },
        hint: {
          ar: "الحالة زوج (في الأول، في الثاني).",
          en: "State is a pair (in first, in second).",
        },
        solution: {
          language: "python",
          code: "def successors(s):\n    a, b = s\n    return {(3, b), (a, 5), (0, b), (a, 0),\n            (max(0, a - (5 - b)), min(5, a + b)),\n            (min(3, a + b), max(0, b - (3 - a)))}\n\nprint(sorted(successors((0, 0))))",
          explanation: {
            ar: "ملء وإفراغ وسكب بحدود سعة الإبريقين.",
            en: "Fill, empty, pour bounded by jug capacities.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقدير فضاء حالة",
          en: "Exercise: estimate a state space",
        },
        prompt: {
          ar: "عامل تفرع 4 وعمق 12: كم عقدة تقريبًا؟ وماذا لو خفض التجريد التفرع إلى 3؟",
          en: "Branching 4, depth 12: roughly how many nodes? What if abstraction cuts branching to 3?",
        },
        requirements: {
          ar: ["قارن الرقمين واستنتج."],
          en: ["Compare both numbers and conclude."],
        },
        hint: {
          ar: "الأسّي يعاقب كل زيادة صغيرة بقسوة.",
          en: "Exponentials punish every small increase harshly.",
        },
        solution: {
          language: "python",
          code: "print(4**12, 3**12)",
          explanation: {
            ar: "خفض التفرع بواحد يقلص الفضاء أكثر من ثلاثين مرة.",
            en: "Cutting branching by one shrinks space over thirtyfold.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الصياغة خمسة مكونات: ابتدائية وأفعال وانتقال وهدف وتكلفة.",
      "فضاء الحالة قد ينفجر أسّيًا مع التفرع والعمق.",
      "التجريد الجيد يبقي المؤثر في فعل وهدف وتكلفة فقط.",
      "مسائل مسار تريد الطريق، ومسائل حالة تريد النهاية فقط.",
      "قدّر الحجم قبل كتابة أي بحث.",
    ],
    takeawaysEn: [
      "Formulation has five components: initial, actions, transition, goal, cost.",
      "State space can explode exponentially with branching and depth.",
      "Good abstraction keeps only what affects action, goal, cost.",
      "Path problems want the route; state problems want only the end.",
      "Estimate size before writing any search.",
    ],
    glossary: [
      {
        term: "State space",
        definition: {
          ar: "فضاء الحالة: كل الحالات القابلة للوصول.",
          en: "All reachable states.",
        },
      },
      {
        term: "Transition model",
        definition: {
          ar: "نموذج انتقال: نتيجة كل فعل في حالة.",
          en: "Result of each action in a state.",
        },
      },
      {
        term: "Abstraction",
        definition: {
          ar: "تجريد: حذف تفاصيل لا تؤثر في الحل.",
          en: "Dropping details not affecting the solution.",
        },
      },
      {
        term: "Branching factor",
        definition: {
          ar: "عامل تفرع: متوسط الخلفاء لكل عقدة.",
          en: "Average successors per node.",
        },
      },
      {
        term: "Path cost",
        definition: {
          ar: "تكلفة مسار: مجموع تكاليف خطواته.",
          en: "Sum of step costs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'graph = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"],\n         "D": [], "E": ["F"], "F": []}\n\nfor node, nxt in graph.items():\n    print(node, "->", nxt)',
    quiz: [
      {
        questionAr:
          "بحث مسار توصيل تجاهل البطارية فمات الروبوت منتصف الطريق. الخلل؟",
        questionEn:
          "Delivery route search ignored battery; robot died mid-route. The flaw?",
        optionsAr: [
          "خوارزمية بطيئة",
          "هدف غامض",
          "تجريد زائد حذف عنصرًا يقيد الأفعال",
          "تفرع صغير",
        ],
        optionsEn: [
          "Slow algorithm",
          "Vague goal",
          "Over-abstraction dropped an element constraining actions",
          "Small branching",
        ],
        answer: 2,
        explanationAr: "البطارية تؤثر في قابلية المسار فتدخل الحالة.",
        explanationEn:
          "Battery affects route feasibility, so it belongs in state.",
      },
      {
        questionAr:
          "مسألة جدولة تريد ترتيبًا نهائيًا صالحًا ولا يهم ترتيب بنائه. نوعها؟",
        questionEn:
          "Scheduling wants a valid final arrangement; construction order irrelevant. Its type?",
        optionsAr: [
          "مسألة مسار أمثل",
          "بحث خصومي",
          "استدلال منطقي",
          "مسألة حالة هدف، تناسب البحث المحلي",
        ],
        optionsEn: [
          "Optimal path problem",
          "Adversarial search",
          "Logical reasoning",
          "Goal-state problem, suited to local search",
        ],
        answer: 3,
        explanationAr: "النهاية فقط تهم لا الطريق إليها.",
        explanationEn: "Only the end matters, not the path to it.",
      },
      {
        questionAr: "تفرع 10 وعمق 8 بلا ذاكرة حالات مزارة. التقدير والخطر؟",
        questionEn:
          "Branching 10, depth 8, no visited memory. Estimate and danger?",
        optionsAr: [
          "نحو 100 مليون عقدة وانفجار زمن وذاكرة",
          "80 عقدة فقط",
          "800 عقدة",
          "لا خطر",
        ],
        optionsEn: [
          "About 100 million nodes; time and memory explosion",
          "Only 80 nodes",
          "800 nodes",
          "No danger",
        ],
        answer: 0,
        explanationAr: "10^8 أسّي لا خطي.",
        explanationEn: "10^8 is exponential, not linear.",
      },
      {
        questionAr: "أقصر مسار بعدد الخطوات كلّف ضعف مسار أطول خطوات. الدرس؟",
        questionEn:
          "Fewest-steps path cost double a longer-steps path. The lesson?",
        optionsAr: [
          "الخطوات دائمًا أرخص",
          "التكلفة الحقيقية موزونة لا عدد خطوات",
          "الهدف خاطئ",
          "الرسم ناقص",
        ],
        optionsEn: [
          "Steps always cheaper",
          "True cost is weighted, not step count",
          "Goal is wrong",
          "Graph incomplete",
        ],
        answer: 1,
        explanationAr: "صياغة التكلفة تحدد معنى الأمثل.",
        explanationEn: "Cost formulation defines what optimal means.",
      },
    ],
  },
  {
    slug: "breadth-first-search",
    titleAr:
      "البحث بالعرض أولًا (Breadth-First Search): طابور (Queue) وأقصر مسار بعدد الخطوات وضمانات كاملة",
    titleEn:
      "Breadth-first search: a queue, fewest-steps shortest path, and complete guarantees",
    summaryAr:
      "BFS يستكشف طبقة بعد طبقة بطابور FIFO، فيجد أقصر مسار بعدد الخطوات ويضمن الحل إن وجد، بثمن ذاكرة أسّية. تنفذه على رسم وشبكة، وتتعلم متى يكون الخيار الصحيح ومتى يقتلك.",
    summaryEn:
      "BFS explores layer by layer with a FIFO queue, finding the fewest-steps path and guaranteeing a solution if one exists, at exponential memory cost. You implement it on a graph and grid, learning when it is right and when it kills you.",
    duration: "75 دقيقة",
    source: "https://docs.python.org/3/library/collections.html",
    prerequisitesAr: [
      "الدرس السابق: صياغة مسألة ورسم بياني.",
      "Python: قوائم وقواميس.",
    ],
    prerequisitesEn: [
      "Previous lesson: problem formulation and graphs.",
      "Python: lists and dictionaries.",
    ],
    objectivesAr: [
      "تنفيذ BFS بطابور ومجموعة مزارة وروابط أب.",
      "إثبات لماذا يجد BFS أقل عدد خطوات.",
      "حساب تعقيد الزمن والذاكرة بدلالة التفرع والعمق.",
      "استعادة المسار من روابط الأب.",
      "اختيار BFS أو رفضه بمعايير تكلفة وذاكرة.",
    ],
    objectivesEn: [
      "Implement BFS with queue, visited set, and parent links.",
      "Prove why BFS finds fewest steps.",
      "Compute time and memory complexity in branching and depth.",
      "Reconstruct the path from parent links.",
      "Choose or reject BFS by cost and memory criteria.",
    ],
    explanationAr: [
      "لماذا طبقة بعد طبقة؟ لأنك إن أردت أقرب حل بعدد الخطوات فلا تقفز عميقًا قبل فحص كل ما هو أقرب. BFS يجسد هذا: طابور (Queue) أول داخل أول خارج FIFO، فيُفحص عمق d كاملًا قبل d+1.",
      "الضمانات: كامل (Complete) يجد الحل إن وجد بتفرع منتهٍ، وأمثل (Optimal) بعدد الخطوات إن تساوت تكاليف الخطوات. إن اختلفت التكاليف انهارت الأمثلية وستحتاج UCS في درس لاحق.",
      "الثمن ذاكرة: يحتفظ بكل الجبهة (Frontier) فتنمو كـb^d. تفرع 10 وعمق 8 يعني مئة مليون عقدة في الذاكرة. الزمن أيضًا O(b^d). BFS قوي في الرسوم الصغيرة والشبكات والمسافات غير الموزونة.",
      "تفصيلة تنفيذ حاسمة: علّم العقدة مزارة عند إدخالها الطابور لا عند إخراجها، وإلا دخلت مرات كثيرة وانفجر العمل في الرسوم الكثيفة.",
    ],
    explanationEn: [
      "Why layer by layer? If you want the closest solution in steps, do not dive deep before checking everything nearer. BFS embodies this: a FIFO queue, so depth d is fully checked before d+1.",
      "Guarantees: complete—finds a solution if one exists with finite branching—and optimal in steps if step costs are equal. If costs differ, optimality collapses and you will need UCS later.",
      "The price is memory: it keeps the whole frontier, growing as b^d. Branching 10, depth 8 means a hundred million nodes in memory. Time is also O(b^d). BFS shines on small graphs, grids, and unweighted distances.",
      "A crucial implementation detail: mark a node visited when enqueuing, not dequeuing, or it enters many times and work explodes on dense graphs.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — BFS على رسم صغير",
          en: "Start here: easy example first—BFS on a small graph",
        },
        paragraphs: {
          ar: [
            "من A إلى F. تتبع ترتيب الزيارة طبقة طبقة ثم المسار المستعاد. غيّر الهدف إلى E ولاحظ قصر المسار.",
            "الطابور deque من مكتبة Python القياسية: popleft سريع.",
          ],
          en: [
            "From A to F. Follow visit order layer by layer, then the reconstructed path. Change goal to E and watch the path shorten.",
            "The deque queue from Python's standard library: popleft is fast.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\n\ngraph = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"],\n         "D": [], "E": ["F"], "F": []}\n\ndef bfs(start, goal):\n    q = deque([start]); seen = {start}; parent = {start: None}; order = []\n    while q:\n        n = q.popleft(); order.append(n)\n        if n == goal: break\n        for m in graph[n]:\n            if m not in seen:\n                seen.add(m); parent[m] = n; q.append(m)\n    path = []; n = goal\n    while n: path.append(n); n = parent[n]\n    return order, path[::-1]\n\norder, path = bfs("A", "F")\nprint("BFS order:", order)\nprint("BFS path:", " -> ".join(path))',
          explanation: {
            ar: "(1) استيراد الطابور. (3-4) الرسم. (6) دالة البحث. (7) طابور يبدأ بالبداية ومجموعة مزارة وروابط أب وترتيب زيارة. (8-10) إخراج الأقدم وتسجيله والتوقف عند الهدف. (11-13) إدخال الخلفاء الجدد وتعليمهم مزارين فورًا وربط أبيهم. (14-15) استعادة المسار عكسيًا من الهدف. (16) إعادة الترتيب والمسار. (18-20) التشغيل والطباعة.",
            en: "(1) Import the queue. (3-4) The graph. (6) Search function. (7) Queue seeded with start, visited set, parents, visit order. (8-10) Dequeue oldest, record, stop at goal. (11-13) Enqueue new successors, mark visited immediately, link parent. (14-15) Reconstruct path backward from goal. (16) Return order and path. (18-20) Run and print.",
          },
          expectedOutput:
            "BFS order: ['A', 'B', 'C', 'D', 'E', 'F']\nBFS path: A -> C -> F",
        },
      },
      {
        title: {
          ar: "BFS على شبكة: أقصر طريق في متاهة",
          en: "BFS on a grid: shortest path in a maze",
        },
        paragraphs: {
          ar: [
            "الشبكة رسم ضمني: كل خلية عقدة وجيرانها الأربعة خلفاء، والجدران محذوفة. BFS هنا أساس ألعاب وروبوتات وخرائط غير موزونة.",
            "نفس الكود تقريبًا؛ يتغير توليد الخلفاء فقط. هذه قوة الصياغة الموحدة.",
          ],
          en: [
            "A grid is an implicit graph: each cell a node, its four neighbors successors, walls removed. BFS here underlies games, robots, and unweighted maps.",
            "Nearly the same code; only successor generation changes. That is the power of unified formulation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from collections import deque\n\ngrid = ["S..", ".#.", "..G"]\nstart, goal = (0, 0), (2, 2)\nq = deque([start]); parent = {start: None}\nwhile q:\n    r, c = q.popleft()\n    if (r, c) == goal: break\n    for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:\n        nxt = (r + dr, c + dc)\n        if 0 <= nxt[0] < 3 and 0 <= nxt[1] < 3 \\\n           and grid[nxt[0]][nxt[1]] != "#" and nxt not in parent:\n            parent[nxt] = (r, c); q.append(nxt)\npath = []; n = goal\nwhile n: path.append(n); n = parent[n]\nprint(path[::-1], "steps:", len(path) - 1)',
          explanation: {
            ar: "(1) الطابور. (3) شبكة بجدار. (4) بداية وهدف. (5) طابور وروابط أب. (6-8) إخراج وتوقف عند الهدف. (9) الاتجاهات الأربعة. (10-13) جار داخل الحدود وليس جدارًا وغير مزار يدخل الطابور. (14-15) استعادة المسار. (16) طباعة المسار وعدد الخطوات.",
            en: "(1) Queue. (3) Grid with a wall. (4) Start and goal. (5) Queue and parents. (6-8) Dequeue, stop at goal. (9) Four directions. (10-13) In-bounds non-wall unvisited neighbor enqueues. (14-15) Reconstruct path. (16) Print path and step count.",
          },
          expectedOutput: "[(0, 0), (1, 0), (2, 0), (2, 1), (2, 2)] steps: 4",
        },
        table: {
          title: {
            ar: "جدول قرار: BFS أم لا؟",
            en: "Decision table: BFS or not?",
          },
          headers: {
            ar: ["الحالة", "BFS؟", "لماذا"],
            en: ["Situation", "BFS?", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مسافات غير موزونة وذاكرة كافية",
                "نعم",
                "أمثل بعدد الخطوات وكامل",
              ],
              cellsEn: [
                "Unweighted distances, enough memory",
                "Yes",
                "Optimal in steps and complete",
              ],
            },
            {
              cellsAr: [
                "تكاليف خطوات مختلفة",
                "لا: UCS",
                "الأمثل تكلفة لا خطوات",
              ],
              cellsEn: [
                "Differing step costs",
                "No: UCS",
                "Optimal is cost, not steps",
              ],
            },
            {
              cellsAr: [
                "عمق كبير وتفرع واسع",
                "لا: DFS/A*",
                "ذاكرة الجبهة تنفجر",
              ],
              cellsEn: [
                "Deep, wide branching",
                "No: DFS/A*",
                "Frontier memory explodes",
              ],
            },
            {
              cellsAr: ["أقرب عقدة تحقق شرطًا", "نعم", "أول مطابقة هي الأقرب"],
              cellsEn: [
                "Nearest node satisfying a condition",
                "Yes",
                "First match is nearest",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الذاكرة تقتل BFS قبل الزمن",
            en: "Warning: memory kills BFS before time",
          },
          body: {
            ar: "عمق 12 وتفرع 10 يعني تريليون عقدة جبهة. إن لم تستطع تخزين الجبهة فلا تبدأ BFS أصلًا.",
            en: "Depth 12, branching 10 means a trillion frontier nodes. If you cannot store the frontier, do not start BFS at all.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعليم المزارة عند الإخراج",
          en: "Mistake: marking visited at dequeue",
        },
        body: {
          ar: "العقدة تدخل الطابور مرات كثيرة في رسم كثيف.",
          en: "Node enqueues many times in a dense graph.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: BFS لتكاليف موزونة",
          en: "Mistake: BFS for weighted costs",
        },
        body: {
          ar: "أقل خطوات قد يكون الأغلى؛ استخدم UCS.",
          en: "Fewest steps may be costliest; use UCS.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة كطابور بـpop(0)",
          en: "Mistake: list as queue with pop(0)",
        },
        body: {
          ar: "إزاحة كل العناصر O(n) كل مرة؛ deque الحل.",
          en: "Shifting all elements is O(n) each time; deque is the fix.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مسافات من مصدر",
          en: "Exercise: distances from a source",
        },
        prompt: {
          ar: "عدّل BFS ليطبع مسافة كل عقدة من A بعدد الخطوات.",
          en: "Modify BFS to print each node's step distance from A.",
        },
        requirements: {
          ar: ["قاموس مسافة يرافق الطابور."],
          en: ["A distance dictionary accompanies the queue."],
        },
        hint: {
          ar: "مسافة الخلف = مسافة الأب + 1.",
          en: "Successor distance = parent distance + 1.",
        },
        solution: {
          language: "python",
          code: 'from collections import deque\ngraph = {"A":["B","C"],"B":["D","E"],"C":["F"],"D":[],"E":["F"],"F":[]}\ndist = {"A": 0}; q = deque(["A"])\nwhile q:\n    n = q.popleft()\n    for m in graph[n]:\n        if m not in dist:\n            dist[m] = dist[n] + 1; q.append(m)\nprint(dist)',
          explanation: {
            ar: "أول وصول لأي عقدة هو الأقرب بفضل الطبقات.",
            en: "First arrival at any node is nearest thanks to layers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أقرب مخرج",
          en: "Exercise: nearest exit",
        },
        prompt: {
          ar: "شبكة فيها مخارج متعددة E: أوجد أقربها من S بـBFS متعدد الأهداف.",
          en: "Grid with multiple exits E: find the nearest from S with multi-goal BFS.",
        },
        requirements: {
          ar: ["اختبار هدف: الخلية E."],
          en: ["Goal test: cell is E."],
        },
        hint: {
          ar: "أول E يخرج من الطابور هو الأقرب.",
          en: "First E dequeued is nearest.",
        },
        solution: {
          language: "python",
          code: 'from collections import deque\ngrid = ["S..E", ".##.", "E..."]\nq = deque([((0,0),0)]); seen = {(0,0)}\nwhile q:\n    (r,c),d = q.popleft()\n    if grid[r][c] == "E":\n        print("exit", (r,c), "dist", d); break\n    for dr,dc in [(1,0),(-1,0),(0,1),(0,-1)]:\n        n=(r+dr,c+dc)\n        if 0<=n[0]<3 and 0<=n[1]<4 and grid[n[0]][n[1]]!="#" and n not in seen:\n            seen.add(n); q.append((n,d+1))',
          explanation: {
            ar: "BFS يضمن أول هدف هو الأقرب خطوات.",
            en: "BFS guarantees first goal is nearest in steps.",
          },
        },
      },
    ],
    takeawaysAr: [
      "BFS طبقات بطابور FIFO فيجد أقل خطوات.",
      "كامل وأمثل إن تساوت التكاليف فقط.",
      "ذاكرة الجبهة b^d هي الثمن القاتل.",
      "علّم المزارة عند الإدخال لا الإخراج.",
      "الشبكة رسم ضمني بنفس الخوارزمية.",
    ],
    takeawaysEn: [
      "BFS layers with a FIFO queue find fewest steps.",
      "Complete and optimal only if costs are equal.",
      "Frontier memory b^d is the killing price.",
      "Mark visited at enqueue, not dequeue.",
      "A grid is an implicit graph with the same algorithm.",
    ],
    glossary: [
      {
        term: "Frontier",
        definition: {
          ar: "جبهة: عقد مكتشفة لم تُفحص بعد.",
          en: "Discovered but unexpanded nodes.",
        },
      },
      {
        term: "Complete",
        definition: {
          ar: "كامل: يجد الحل إن وجد.",
          en: "Finds a solution if one exists.",
        },
      },
      {
        term: "Optimal",
        definition: {
          ar: "أمثل: يجد أرخص حل.",
          en: "Finds the cheapest solution.",
        },
      },
      {
        term: "FIFO queue",
        definition: {
          ar: "طابور أول داخل أول خارج.",
          en: "First in, first out queue.",
        },
      },
      {
        term: "Visited set",
        definition: {
          ar: "مجموعة مزارة تمنع إعادة العمل.",
          en: "Prevents repeated work.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'from collections import deque\n\ngraph = {"A": ["B", "C"], "B": ["D", "E"], "C": ["F"],\n         "D": [], "E": ["F"], "F": []}\n\ndef bfs(start, goal):\n    q = deque([start]); seen = {start}; parent = {start: None}; order = []\n    while q:\n        n = q.popleft(); order.append(n)\n        if n == goal: break\n        for m in graph[n]:\n            if m not in seen:\n                seen.add(m); parent[m] = n; q.append(m)\n    path = []; n = goal\n    while n: path.append(n); n = parent[n]\n    return order, path[::-1]\n\norder, path = bfs("A", "F")\nprint("BFS order:", order)\nprint("BFS path:", " -> ".join(path))',
    quiz: [
      {
        questionAr:
          "طريقان: خطوتان بتكلفة 100 لكل، وثلاث خطوات بتكلفة 1 لكل. BFS اختار الأول. الحكم؟",
        questionEn:
          "Two routes: 2 steps at cost 100 each, 3 steps at cost 1 each. BFS chose the first. Verdict?",
        optionsAr: [
          "BFS أخطأ برمجيًا",
          "المسار الأول أرخص فعلًا",
          "لا حل",
          "BFS أمثل خطوات لا تكلفة؛ المشكلة موزونة وتحتاج UCS",
        ],
        optionsEn: [
          "BFS has a bug",
          "First path is truly cheaper",
          "No solution",
          "BFS is step-optimal not cost-optimal; weighted problem needs UCS",
        ],
        answer: 3,
        explanationAr: "ضمان BFS مشروط بتساوي التكاليف.",
        explanationEn: "BFS guarantee requires equal costs.",
      },
      {
        questionAr: "BFS انفجرت ذاكرته عند عمق 14. السبب الجوهري؟",
        questionEn: "BFS memory exploded at depth 14. Root cause?",
        optionsAr: [
          "الجبهة تنمو أسّيًا b^d ويحتفظ بها كلها",
          "الطابور بطيء",
          "الرسم موجه",
          "الهدف بعيد فقط",
        ],
        optionsEn: [
          "Frontier grows exponentially b^d and it keeps all of it",
          "Queue is slow",
          "Graph is directed",
          "Goal merely far",
        ],
        answer: 0,
        explanationAr: "ذاكرة BFS أسّية بالعمق.",
        explanationEn: "BFS memory is exponential in depth.",
      },
      {
        questionAr: "عقدة دخلت الطابور 50 مرة فبطؤ البحث. الإصلاح؟",
        questionEn: "A node enqueued 50 times, slowing search. Fix?",
        optionsAr: [
          "طابور أكبر",
          "تعليمها مزارة عند أول إدخال",
          "حذف مجموعة المزارة",
          "بحث أعمق",
        ],
        optionsEn: [
          "Bigger queue",
          "Mark visited at first enqueue",
          "Remove visited set",
          "Search deeper",
        ],
        answer: 1,
        explanationAr: "التعليم المبكر يمنع التكرار.",
        explanationEn: "Early marking prevents duplicates.",
      },
      {
        questionAr: "أقرب محطة وقود في شبكة طرق غير موزونة. الأنسب؟",
        questionEn:
          "Nearest fuel station in an unweighted road grid. Best fit?",
        optionsAr: [
          "DFS عميق",
          "Minimax",
          "BFS: أول محطة تخرج هي الأقرب",
          "بحث محلي",
        ],
        optionsEn: [
          "Deep DFS",
          "Minimax",
          "BFS: first station dequeued is nearest",
          "Local search",
        ],
        answer: 2,
        explanationAr: "الطبقات تضمن الأقرب أولًا.",
        explanationEn: "Layers guarantee nearest first.",
      },
    ],
  },
];
