import type { MiniLessonBody } from "./types";

// Expansion bodies for the intensive «Vibe Coding» program (16 lessons).
// The original four lessons keep their slugs and bodies in vibe-coding.ts;
// these twelve lessons complete the leveled path around them.

export const vibeCodingExpansionBodies: Record<string, MiniLessonBody> = {
  "idea-to-spec": {
    explanationAr: [
      "أكبر سبب لنتائج مخيبة في فايب كودينج ليس ضعف النموذج، بل فكرة غامضة لم تتحول إلى مواصفة. المواصفة (Specification) وثيقة قصيرة تجيب قبل أي كود: لمن نبني؟ وما المشكلة؟ وما الميزات في الإصدار الأول فقط؟ وما الذي لن نبنيه الآن؟ وكيف نعرف أننا نجحنا؟ حين تكتب هذه الإجابات في صفحة واحدة، يتحول طلبك من أمنية عامة إلى عقد واضح يستطيع النموذج تنفيذه وتستطيع أنت مراجعته بندًا بندًا.",
      "المواصفة الجيدة صغيرة عمدًا: إصدار أول بثلاث إلى خمس ميزات أساسية يصل إلى مستخدم حقيقي بسرعة، ثم تتعلم من استخدامه قبل إضافة المزيد. هذا هو معنى الحد الأدنى القابل للاستخدام (MVP). وكل ميزة مؤجلة تُكتب صراحة في قائمة «لن نبني الآن» حتى لا يتسلل توسع النطاق (Scope Creep) الذي يقتل المشاريع الصغيرة. في هذا الدرس تحول فكرتك إلى مواصفة بمعايير قبول قابلة للاختبار، وهي المهارة التي تفصل من يبني منتجًا عمن يراكم شاشات.",
    ],
    explanationEn: [
      "The biggest cause of disappointing vibe-coding results is not a weak model; it is a vague idea that never became a specification. A specification is a short document that answers, before any code: who are we building for? What is the problem? Which features are in version one only? What will we not build now? And how will we know we succeeded? When you write those answers on one page, your request turns from a general wish into a clear contract the model can execute and you can review item by item.",
      "A good spec is deliberately small: a first release with three to five core features that reaches a real user quickly, so you learn from real use before adding more. That is the minimum viable product (MVP). Every postponed feature is written explicitly in a «not now» list so scope creep, which kills small projects, cannot sneak in. In this lesson you turn your idea into a spec with testable acceptance criteria — the skill that separates building a product from accumulating screens.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "حوّل فكرتي إلى مواصفة من صفحة واحدة: [الفكرة]. اكتب: المستخدم المستهدف، المشكلة، ٣-٥ ميزات للإصدار الأول فقط، قائمة «لن نبني الآن»، ومعيار قبول قابلًا للاختبار لكل ميزة. اسألني عن أي غموض قبل أن تقترح أي كود.",
      textEn:
        "Turn my idea into a one-page specification: [the idea]. Write: the target user, the problem, only 3-5 features for version one, a «not now» list, and a testable acceptance criterion for each feature. Ask me about any ambiguity before suggesting any code.",
    },
    sections: [
      {
        headingAr: "من الفكرة إلى مواصفة: الأسئلة الخمسة",
        headingEn: "From idea to spec: the five questions",
        paragraphsAr: [
          "ابدأ بالمستخدم والمشكلة لا بالميزات: «أصحاب متاجر صغيرة يضيعون طلبات واتساب» أوضح من «تطبيق طلبات». ثم حدد رحلة المستخدم الأساسية في ثلاث خطوات: ماذا يفعل أولًا؟ ثم ماذا؟ وما النتيجة التي يخرج بها؟ هذه الرحلة هي عمود الإصدار الأول، وكل ميزة لا تخدمها مؤجلة مهما بدت جذابة. واكتب البيانات التي يحتاجها التطبيق: ما الذي يُحفظ؟ ولمن يظهر؟ فهذا يمهد لقاعدة البيانات والمصادقة لاحقًا.",
          "ثم ضع حدودًا صريحة: أجهزة مستهدفة، ولغة الواجهة واتجاهها، وما لن تبنيه الآن كالدفع أو الإشعارات أو تعدد اللغات. وأخيرًا معايير القبول: جمل قابلة للتحقق مثل «يستطيع الزائر إرسال طلب في أقل من دقيقة ويصله تأكيد». المعيار القابل للاختبار يحميك من جدال «هل انتهينا؟» لأنه يحوّل النجاح إلى قائمة فحص لا انطباع.",
        ],
        paragraphsEn: [
          "Start with the user and the problem, not the features: «small shop owners lose WhatsApp orders» is clearer than «an orders app». Then define the core user journey in three steps: what do they do first? Then what? And what result do they leave with? That journey is the spine of version one, and any feature that does not serve it is postponed, however attractive. Write down the data the app needs: what is stored, and who sees it? That prepares you for databases and authentication later.",
          "Then set explicit boundaries: target devices, interface language and direction, and what you will not build now, such as payments, notifications, or multiple languages. Finally, acceptance criteria: verifiable sentences like «a visitor can submit an order in under a minute and receives a confirmation». A testable criterion protects you from arguing about whether you are done, because it turns success into a checklist rather than an impression.",
        ],
        table: {
          headersAr: ["عنصر المواصفة", "سؤال يجيب عنه", "مثال ضعيف ← مثال قوي"],
          headersEn: [
            "Spec element",
            "Question it answers",
            "Weak example → strong example",
          ],
          rowsAr: [
            [
              "المستخدم والمشكلة",
              "لمن نبني ولماذا؟",
              "«تطبيق حجوزات» ← «عيادات صغيرة تخسر حجوزات الهاتف»",
            ],
            [
              "ميزات الإصدار الأول",
              "ما الحد الأدنى المفيد؟",
              "«كل شيء» ← عرض مواعيد، حجز، تأكيد",
            ],
            [
              "لن نبني الآن",
              "ما المؤجل صراحة؟",
              "صمت ← لا دفع ولا إشعارات في الإصدار الأول",
            ],
            [
              "معيار القبول",
              "كيف نتحقق من النجاح؟",
              "«يعمل جيدًا» ← «حجز كامل في أقل من دقيقتين»",
            ],
          ],
          rowsEn: [
            [
              "User and problem",
              "Who for, and why?",
              "«A booking app» → «small clinics lose phone bookings»",
            ],
            [
              "Version-one features",
              "What is the useful minimum?",
              "«Everything» → show slots, book, confirm",
            ],
            [
              "Not now",
              "What is explicitly postponed?",
              "Silence → no payments or notifications in v1",
            ],
            [
              "Acceptance criterion",
              "How do we verify success?",
              "«Works well» → «a full booking in under two minutes»",
            ],
          ],
        },
      },
      {
        headingAr: "تقسيم المواصفة إلى مهام صغيرة قابلة للمراجعة",
        headingEn: "Splitting the spec into small reviewable tasks",
        paragraphsAr: [
          "المواصفة لا تُنفذ دفعة واحدة؛ تُقسم إلى مهام صغيرة كل منها تنتهي بنتيجة تراها وتختبرها: هيكل الصفحات، ثم نموذج الإدخال، ثم الحفظ، ثم العرض. اطلب من النموذج خطة مهام مرتبة بالاعتماديات قبل التنفيذ، وراجعها: هل كل مهمة صغيرة بما يكفي لمراجعتها في دقائق؟ وهل ترتيبها يبني الأساس قبل الزخرفة؟ مهمة واحدة في كل مرة تعني أن الخطأ يُحصر في آخر تغيير، لا في مشروع كامل تغير دفعة واحدة.",
          "واحتفظ بالمواصفة ملفًا داخل مشروعك يقرأه الوكيل في كل جلسة، وحدّثه كلما تغير قرار. هكذا تصبح المواصفة ذاكرة المشروع لا ورقة منسية، وستبني عليها دروس تعليمات الوكلاء والوكلاء المتعددين لاحقًا. وكلما طلبت ميزة جديدة، اسأل أولًا: هل هي في المواصفة؟ فإن لم تكن، حدّث المواصفة بوعي أو أجّل الميزة.",
        ],
        paragraphsEn: [
          "A spec is not executed in one shot; it is split into small tasks, each ending in a result you can see and test: page structure, then the input form, then saving, then display. Ask the model for a task plan ordered by dependencies before implementation, and review it: is each task small enough to review in minutes? Does the order build the foundation before decoration? One task at a time means an error is confined to the last change, not a whole project that changed at once.",
          "Keep the spec as a file inside your project that the agent reads every session, and update it whenever a decision changes. That makes the spec the project's memory rather than a forgotten sheet, and later lessons on agent instructions and multi-agent work build on it. Whenever you request a new feature, ask first: is it in the spec? If not, update the spec consciously or postpone the feature.",
        ],
        stepsAr: [
          "اكتب المستخدم والمشكلة في جملة واحدة لكل منهما، دون ذكر أي ميزة بعد.",
          "حدد رحلة المستخدم الأساسية في ثلاث خطوات، واستخرج منها 3-5 ميزات فقط للإصدار الأول.",
          "اكتب قائمة «لن نبني الآن» ومعيار قبول قابلًا للاختبار لكل ميزة.",
          "اطلب من النموذج نقد المواصفة وطرح أسئلة الغموض قبل أي كود، ثم عدّلها.",
          "اطلب خطة مهام صغيرة مرتبة، واعتمدها، ونفّذ مهمة واحدة في كل مرة مع مراجعة.",
        ],
        stepsEn: [
          "Write the user and the problem in one sentence each, without naming any feature yet.",
          "Define the core user journey in three steps and derive only 3-5 version-one features from it.",
          "Write the «not now» list and a testable acceptance criterion for each feature.",
          "Ask the model to critique the spec and raise ambiguity questions before any code, then revise it.",
          "Ask for a small ordered task plan, approve it, and implement one task at a time with review.",
        ],
      },
      {
        headingAr: "أمثلة: مواصفة ضعيفة ومواصفة تنجح",
        headingEn: "Examples: a weak spec and one that works",
        paragraphsAr: [
          "قارن طلبين لتطبيق مهام: الأول «اصنع تطبيق مهام جميلًا فيه كل شيء»، فينتج النموذج شاشات كثيرة بلا أولوية ويستهلك وقتك وميزانيتك في ميزات لم تطلبها. الثاني: «لطلاب ينسون واجباتهم: إضافة مهمة بتاريخ، قائمة اليوم، تعليم كمنجزة؛ لن نبني الآن مشاركة ولا إشعارات؛ القبول: إضافة مهمة في أقل من عشر ثوانٍ وبقاء البيانات بعد إغلاق الصفحة». الثاني أصغر لكنه قابل للبناء والاختبار والإطلاق، والتوسع بعده قرار مبني على استخدام حقيقي.",
          "لاحظ أن المواصفة لا تحدد التقنية مبكرًا إلا لسبب: لا تفرض إطارًا أو قاعدة بيانات لأنك سمعت اسمها، بل صف الحاجة ودع النموذج يقترح مع التعليل، ثم قرر. الاستثناء قيود حقيقية كاستضافة مجانية أو عمل دون خادم في الإصدار الأول. الفصل بين «ماذا» و«كيف» يجعل مواصفتك ثابتة حتى لو تغيرت الأداة، وهو درس هندسي يرافقك في كل مشروع.",
        ],
        paragraphsEn: [
          "Compare two requests for a task app: the first, «make a beautiful task app with everything», produces many screens with no priority and burns your time and budget on features you never asked for. The second: «for students who forget homework: add a task with a date, today's list, mark done; not now: sharing or notifications; acceptance: adding a task in under ten seconds and data surviving a page close». The second is smaller but buildable, testable, and launchable, and expanding after it is a decision based on real use.",
          "Notice that the spec does not fix the technology early without a reason: do not impose a framework or database because you heard its name; describe the need, let the model propose with reasoning, then decide. The exception is real constraints such as free hosting or no backend in version one. Separating «what» from «how» keeps your spec stable even if the tool changes — an engineering lesson that accompanies every project.",
        ],
      },
    ],
    pitfallsAr: [
      "البدء بالميزات قبل المستخدم والمشكلة، فتبني شاشات لا يحتاجها أحد؛ ابدأ دائمًا بمن ولماذا.",
      "إصدار أول ضخم بلا قائمة «لن نبني الآن»، فيتوسع النطاق حتى لا يُطلق شيء؛ صغّر حتى تستطيع الإطلاق.",
      "معايير قبول انطباعية مثل «سريع وجميل» لا يمكن اختبارها؛ اكتبها أرقامًا وسلوكًا قابلًا للملاحظة.",
    ],
    pitfallsEn: [
      "Starting with features before the user and problem, building screens nobody needs; always start with who and why.",
      "A huge version one with no «not now» list, so scope expands until nothing launches; shrink until you can ship.",
      "Impressionistic acceptance criteria like «fast and beautiful» that cannot be tested; write them as numbers and observable behavior.",
    ],
    takeawaysAr: [
      "المواصفة صفحة واحدة: مستخدم ومشكلة وميزات إصدار أول و«لن نبني الآن» ومعايير قبول قابلة للاختبار.",
      "الإصدار الأول الصغير (MVP) يصل لمستخدم حقيقي بسرعة، والتوسع بعده مبني على استخدام لا تخمين.",
      "قسّم المواصفة مهام صغيرة مرتبة، مهمة واحدة في كل مرة مع مراجعة، واحفظها ملفًا في المشروع.",
      "افصل «ماذا نبني» عن «كيف نبنيه»؛ لا تفرض تقنية بلا سبب حقيقي.",
    ],
    takeawaysEn: [
      "A spec is one page: user, problem, version-one features, a «not now» list, and testable acceptance criteria.",
      "A small MVP reaches a real user quickly; expanding after it is based on use, not guessing.",
      "Split the spec into small ordered tasks, one at a time with review, and keep it as a file in the project.",
      "Separate «what we build» from «how we build it»; never impose a technology without a real reason.",
    ],
  },
  "prompt-and-agent-instructions": {
    explanationAr: [
      "هندسة البرومبت للبرمجة (Prompt Engineering) ليست عبارات سحرية، بل كتابة تعليمات دقيقة كالتي تعطيها لمهندس جديد في فريقك: السياق، والهدف، والقيود، وما لا يجب لمسه، وكيف يتحقق من عمله، وما الذي يعرضه عليك قبل الاعتماد. النموذج لا يقرأ ذهنك؛ كل غموض تتركه سيملؤه بتخمين قد لا يعجبك. وكلما كان طلبك محددًا بنطاق صغير ومعيار نجاح واضح، قلّت جولات التصحيح وقلّ استهلاكك للوقت والميزانية.",
      "وتتجاوز المهارة طلبًا واحدًا إلى تعليمات دائمة للوكيل (Agent Instructions) تُحفظ في ملف داخل المشروع — بأسماء تختلف حسب الأداة مثل AGENTS.md أو ملفات قواعد المحرر — يقرأها الوكيل في كل جلسة: بنية المشروع، وأوامر التشغيل والاختبار، وأسلوب الكود، وقواعد الأمن، ومتى يتوقف ويسأل. بهذا لا تعيد شرح مشروعك في كل محادثة، ويتصرف أي وكيل جديد كأنه يعرف فريقك. هذا الدرس يبني البرومبت الاحترافي وملف التعليمات معًا.",
    ],
    explanationEn: [
      "Prompt engineering for coding is not magic phrases; it is writing precise instructions like those you would give a new engineer on your team: the context, the goal, the constraints, what must not be touched, how to verify the work, and what to show you before approval. The model does not read your mind; every ambiguity you leave will be filled with a guess you may not like. The more specific your request, with a small scope and a clear success criterion, the fewer correction rounds and the less time and budget you burn.",
      "The skill extends beyond a single request to permanent agent instructions saved in a file inside the project — named differently by tool, such as AGENTS.md or editor rule files — that the agent reads every session: project structure, run and test commands, code style, security rules, and when to stop and ask. That way you never re-explain your project in every chat, and any new agent behaves as if it knows your team. This lesson builds both the professional prompt and the instructions file.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "المهمة: [تغيير واحد محدد]. السياق: [أين في المشروع ولماذا]. القيود: لا تغيّر [ملفات/سلوك]، وحافظ على [أسلوب/توافق]. قبل التنفيذ اعرض خطتك في ٣ نقاط وانتظر موافقتي. بعد التنفيذ: شغّل [أمر الاختبار]، ولخّص ما تغيّر وكيف تحققت منه، واذكر أي مخاطرة متبقية.",
      textEn:
        "Task: [one specific change]. Context: [where in the project and why]. Constraints: do not change [files/behavior], and preserve [style/compatibility]. Before implementing, show your plan in 3 points and wait for my approval. After implementing: run [test command], summarize what changed and how you verified it, and name any remaining risk.",
    },
    sections: [
      {
        headingAr: "تشريح البرومبت البرمجي الاحترافي",
        headingEn: "Anatomy of a professional coding prompt",
        paragraphsAr: [
          "البرومبت القوي خمسة أجزاء: مهمة واحدة محددة بفعل ونتيجة، وسياق يكفي لفهم أين ولماذا، وقيود تمنع الانحراف (ملفات لا تُلمس، توافق يجب حفظه، مكتبات ممنوعة)، ومعيار نجاح قابل للفحص، وطلب تحقق وتقرير في النهاية. قارن «حسّن صفحة المنتجات» بـ«في صفحة المنتجات أضف بحثًا بالاسم يصفّي القائمة أثناء الكتابة دون إعادة تحميل، ولا تغيّر شكل البطاقات، وتأكد أن البحث يعمل مع العربية والإنجليزية واعرض لي كيف اختبرته». الثاني يُنفذ مرة واحدة غالبًا.",
          "وأعطِ أمثلة عند الحاجة: مثال مدخل ومخرج متوقع يزيل غموضًا لا تزيله فقرات. واطلب الخطة قبل التنفيذ في المهام الكبيرة، فمراجعة خطة من ثلاث نقاط أرخص بكثير من مراجعة كود بُني على فهم خاطئ. وحدد حجم التغيير: «أصغر تغيير يحقق الهدف» قاعدة ذهبية تمنع إعادة كتابة المشروع عند كل طلب صغير.",
        ],
        paragraphsEn: [
          "A strong prompt has five parts: one specific task with a verb and a result, enough context to understand where and why, constraints that prevent drift (files not to touch, compatibility to preserve, forbidden libraries), a checkable success criterion, and a request to verify and report at the end. Compare «improve the products page» with «on the products page add search by name that filters the list while typing without reload, do not change the card design, make sure search works with Arabic and English, and show me how you tested it». The second usually succeeds in one round.",
          "Give examples when needed: one input and expected output removes ambiguity that paragraphs cannot. Ask for the plan before implementation on large tasks; reviewing a three-point plan is far cheaper than reviewing code built on a misunderstanding. And bound the change size: «the smallest change that achieves the goal» is a golden rule that prevents rewriting the project for every small request.",
        ],
        table: {
          headersAr: ["الجزء", "ماذا تكتب؟", "خطأ شائع"],
          headersEn: ["Part", "What to write", "Common mistake"],
          rowsAr: [
            ["المهمة", "تغيير واحد بفعل ونتيجة واضحة", "خمس مهام في طلب واحد"],
            [
              "السياق",
              "أين في المشروع ولماذا الآن",
              "افتراض أن النموذج يعرف مشروعك",
            ],
            [
              "القيود",
              "ما لا يُلمس وما يجب حفظه",
              "ترك الحرية كاملة ثم الغضب من النتيجة",
            ],
            [
              "معيار النجاح",
              "سلوك قابل للفحص والاختبار",
              "«اجعله أفضل» دون تعريف",
            ],
            [
              "التحقق والتقرير",
              "اختبار يُشغّل وملخص ومخاطر",
              "قبول «تم» دون دليل",
            ],
          ],
          rowsEn: [
            [
              "Task",
              "One change with a verb and clear result",
              "Five tasks in one request",
            ],
            [
              "Context",
              "Where in the project and why now",
              "Assuming the model knows your project",
            ],
            [
              "Constraints",
              "What not to touch and what to preserve",
              "Full freedom, then anger at the result",
            ],
            [
              "Success criterion",
              "Checkable, testable behavior",
              "«Make it better» with no definition",
            ],
            [
              "Verify and report",
              "A test to run, a summary, risks",
              "Accepting «done» with no evidence",
            ],
          ],
        },
      },
      {
        headingAr: "تعليمات الوكيل الدائمة: ذاكرة مشروعك المكتوبة",
        headingEn:
          "Permanent agent instructions: your project's written memory",
        paragraphsAr: [
          "ملف التعليمات يختصر ما يتكرر في كل طلب: وصف المشروع وجمهوره، وبنية المجلدات، وأوامر التثبيت والتشغيل والاختبار والبناء حرفيًا، وأسلوب الكود والتسمية، وقواعد لا تُكسر كعدم وضع أسرار في الكود وعدم تغيير واجهات عامة دون إخبارك، ومتى يتوقف الوكيل ويسأل بدل التخمين. اكتبه قصيرًا ومحددًا؛ ملف من صفحة أو صفحتين يُقرأ ويُتبع، أما موسوعة من عشرين صفحة فيتجاهلها النموذج عمليًا أو تستهلك سياقه.",
          "وحدّث الملف كلما تعلمت درسًا: خطأ تكرر مرتين يتحول إلى قاعدة مكتوبة، وقرار تقني اتخذته يُسجل بسببه. هكذا تتراكم خبرة مشروعك في ملف واحد ينتقل معه بين الأدوات والوكلاء والأشخاص، وهو أساس العمل متعدد الوكلاء لاحقًا. واطلب من الوكيل نفسه مراجعة الملف دوريًا واقتراح اختصاره، فالتعليمات المتضخمة المتناقضة أخطر من غيابها.",
        ],
        paragraphsEn: [
          "The instructions file captures what repeats in every request: what the project is and who it serves, folder structure, the exact install, run, test, and build commands, code and naming style, unbreakable rules such as never putting secrets in code and never changing public interfaces without telling you, and when the agent must stop and ask instead of guessing. Keep it short and specific; a one- or two-page file gets read and followed, while a twenty-page encyclopedia is effectively ignored or eats the context.",
          "Update the file whenever you learn a lesson: a mistake that repeats twice becomes a written rule, and a technical decision is recorded with its reason. That is how your project's experience accumulates in one file that travels with it across tools, agents, and people — the foundation of multi-agent work later. Ask the agent itself to review the file periodically and suggest trimming it, because bloated, contradictory instructions are more dangerous than none.",
        ],
        stepsAr: [
          "اطلب من الوكيل استكشاف مشروعك واقتراح مسودة ملف تعليمات: بنية وأوامر وأسلوب وقواعد أمن.",
          "راجع المسودة بنفسك: احذف العام، وأضف قيودك الحقيقية ومتى يتوقف ويسأل.",
          "جرّب مهمة صغيرة بالملف الجديد وقارن النتيجة بما قبلها: هل احترم القيود وشغّل الاختبار؟",
          "كل خطأ يتكرر حوّله إلى سطر في الملف، وكل قرار تقني سجّله بسببه في سطر واحد.",
          "راجع الملف كل فترة واختصره؛ الهدف صفحة أو صفحتان واضحتان لا موسوعة.",
        ],
        stepsEn: [
          "Ask the agent to explore your project and propose a draft instructions file: structure, commands, style, security rules.",
          "Review the draft yourself: delete the generic parts, add your real constraints and when to stop and ask.",
          "Try a small task with the new file and compare: did it respect constraints and run the test?",
          "Turn every repeated mistake into a line in the file, and record every technical decision with its reason in one line.",
          "Review the file periodically and trim it; the goal is one or two clear pages, not an encyclopedia.",
        ],
      },
      {
        headingAr: "إدارة المحادثة: تصحيح المسار دون فقدان السياق",
        headingEn:
          "Managing the conversation: correcting course without losing context",
        paragraphsAr: [
          "عندما ينحرف النموذج، لا تكرر الطلب نفسه بصوت أعلى؛ شخّص الانحراف: هل فهم المهمة خطأ؟ أم تجاوز قيدًا؟ أم أخطأ في التنفيذ؟ ثم صحح بجملة تحدد الفرق بين ما حدث وما تريد، مع مثال إن أمكن. وإذا طالت المحادثة وتشابكت، لخّص الحالة في فقرة وابدأ جلسة جديدة بها مع ملف التعليمات والمواصفة؛ السياق النظيف غالبًا أذكى من سياق طويل مليء بمحاولات فاشلة يقلدها النموذج.",
          "واطلب الشرح باستمرار: «اشرح لماذا اخترت هذا الحل وما البديل» يحوّل كل مهمة إلى درس، ويكشف افتراضات خاطئة قبل أن تترسخ في الكود. وتذكّر أن البرومبت الجيد لا يعفيك من المراجعة؛ هو يجعل المراجعة ممكنة لأنك تعرف ما طلبت وما معيار قبوله. هذه العقلية — تعليمات دقيقة، خطة قبل تنفيذ، دليل بعد تنفيذ — هي جوهر العمل الاحترافي مع أي وكيل.",
        ],
        paragraphsEn: [
          "When the model drifts, do not repeat the same request louder; diagnose the drift: did it misunderstand the task, violate a constraint, or err in implementation? Then correct with a sentence naming the difference between what happened and what you want, with an example if possible. If the conversation grows long and tangled, summarize the state in a paragraph and start a fresh session with it plus the instructions file and spec; clean context is usually smarter than long context full of failed attempts the model imitates.",
          "Keep asking for explanations: «explain why you chose this solution and what the alternative was» turns every task into a lesson and exposes wrong assumptions before they harden into code. And remember a good prompt does not exempt you from review; it makes review possible because you know what you asked and what acceptance looks like. That mindset — precise instructions, plan before implementation, evidence after — is the core of professional work with any agent.",
        ],
      },
    ],
    pitfallsAr: [
      "طلبات غامضة بلا قيود ولا معيار نجاح، ثم لوم النموذج؛ الغموض الذي تتركه يملؤه تخمين.",
      "ملف تعليمات متضخم متناقض لا يُقرأ؛ اختصره لصفحة أو صفحتين وحدّثه مع كل درس متكرر.",
      "محادثة طويلة متشابكة تُصلح فوق إصلاح؛ لخّص الحالة وابدأ جلسة نظيفة بالمواصفة والتعليمات.",
    ],
    pitfallsEn: [
      "Vague requests with no constraints or success criterion, then blaming the model; ambiguity you leave gets filled by guessing.",
      "A bloated, contradictory instructions file nobody reads; trim it to one or two pages and update it with each repeated lesson.",
      "A long tangled conversation patched over patches; summarize the state and start a clean session with the spec and instructions.",
    ],
    takeawaysAr: [
      "البرومبت الاحترافي: مهمة واحدة، سياق، قيود، معيار نجاح قابل للفحص، تحقق وتقرير بدليل.",
      "اطلب الخطة قبل التنفيذ في المهام الكبيرة، وحدد «أصغر تغيير يحقق الهدف».",
      "ملف تعليمات الوكيل ذاكرة مشروعك: بنية وأوامر وأسلوب وقواعد أمن ومتى يتوقف ويسأل.",
      "صحّح الانحراف بتشخيصه لا بتكرار الطلب، وابدأ جلسة نظيفة حين يتشابك السياق.",
    ],
    takeawaysEn: [
      "A professional prompt: one task, context, constraints, a checkable success criterion, verification and an evidence report.",
      "Ask for the plan before implementation on large tasks, and bound it to the smallest change that achieves the goal.",
      "The agent instructions file is your project's memory: structure, commands, style, security rules, and when to stop and ask.",
      "Correct drift by diagnosing it, not repeating the request, and start a clean session when context tangles.",
    ],
  },
  "tools-landscape": {
    explanationAr: [
      "أدوات فايب كودينج ليست نوعًا واحدًا: محررات ذكية تعمل على حاسوبك داخل مشروع قائم مثل Cursor وWindsurf، ومنصات متصفح تبني وتنشر من المحادثة مثل Replit وLovable وBolt. اختيار الأداة الخاطئة لنوع مشروعك يكلفك وقتًا ومالًا: من يريد نموذجًا أوليًا سريعًا من الهاتف لا يحتاج محررًا احترافيًا، ومن يصون مشروعًا كبيرًا قائمًا سيختنق في منصة مغلقة. هذا الدرس يقارن الأدوات الخمس بقدراتها وخططها كما تحققنا منها في 2026-12-28، مع تنبيه صريح أن الأسماء والخطط تتغير بسرعة ويجب إعادة التحقق من صفحة الأسعار الرسمية قبل أي اشتراك.",
      "انتبه لتغيرين كبيرين حديثين: Cursor أصبح اسمه Grok Build في نهاية نوفمبر 2026 وانتقلت خططه للعملاء الجدد إلى اشتراك X (مجاني محدود، وPlus بسعر 8 دولارات، وPremium بسعر 30 دولارًا، وأعلى من ذلك)، مع بقاء خطط قديمة كـPro بسعر 20 دولارًا لأصحابها. وWindsurf أصبح Devin Desktop في يونيو 2026 بوكيل Devin Local بدل Cascade، وخططه مجاني وPro بسعر 20 دولارًا وMax بسعر 200 دولار. من يقرأ مقالات قديمة سيجد أسماء وأسعارًا لم تعد موجودة؛ لذلك مهارة التحقق من المصدر الرسمي جزء من الدرس نفسه.",
    ],
    explanationEn: [
      "Vibe-coding tools are not one kind: smart editors that run on your computer inside an existing project, such as Cursor and Windsurf, and browser platforms that build and publish from chat, such as Replit, Lovable, and Bolt. Choosing the wrong tool for your project type costs time and money: someone who wants a quick prototype from a phone does not need a professional editor, and someone maintaining a large existing project will suffocate in a closed platform. This lesson compares the five tools by capability and plan as verified on 2026-12-28, with an explicit warning that names and plans change fast and the official pricing page must be rechecked before any subscription.",
      "Note two recent major changes: Cursor was renamed Grok Build at the end of November 2026 and its plans for new customers moved into The X Subscription (limited free, Plus at $8, Premium at $30, and higher), while legacy plans such as Pro at $20 remain for existing subscribers. Windsurf became Devin Desktop in June 2026 with the Devin Local agent replacing Cascade, on Free, Pro at $20, and Max at $200 plans. Old articles will show names and prices that no longer exist; verifying from the official source is itself part of this lesson.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "ساعدني أختار أداة فايب كودينج لمشروعي: [وصف المشروع وحجمه]. جهازي [هاتف/حاسوب] وميزانيتي الشهرية [المبلغ] وخبرتي [مستواي]. قارن بين محرر ذكي ومنصة متصفح من حيث: البدء، ملكية الكود والتصدير، النشر، والكلفة عند النمو. لا تذكر أسعارًا من ذاكرتك؛ نبّهني أن أتحقق من صفحة الأسعار الرسمية اليوم.",
      textEn:
        "Help me choose a vibe-coding tool for my project: [project description and size]. My device is [phone/computer], monthly budget [amount], experience [level]. Compare a smart editor versus a browser platform on: getting started, code ownership and export, publishing, and cost as it grows. Do not quote prices from memory; remind me to verify on the official pricing page today.",
    },
    sections: [
      {
        headingAr: "عائلتان: محررات ذكية ومنصات متصفح",
        headingEn: "Two families: smart editors and browser platforms",
        paragraphsAr: [
          "المحررات الذكية (Cursor/Grok Build وWindsurf/Devin Desktop) تعمل على حاسوبك فوق ملفات مشروعك الحقيقية: ترى بنية الكود كاملة، وتحرر ملفات متعددة، وتشغّل أوامر الطرفية والاختبارات، وتتكامل مع Git. قوتها في المشاريع القائمة الكبيرة والتحكم الكامل وملكية الكود، وثمنها أنك تحتاج حاسوبًا وإعداد بيئة وفهمًا أساسيًا لما يجري. هي خيار من يبني منتجًا سيصونه طويلًا أو يعمل ضمن فريق.",
          "منصات المتصفح (Replit وLovable وBolt) تبدأ من المحادثة: تصف فيُبنى التطبيق مع معاينة فورية واستضافة وقاعدة بيانات ومصادقة جاهزة غالبًا، دون تثبيت شيء، ومن الهاتف أحيانًا. قوتها سرعة البدء والنشر، وحدودها أنك داخل نظام المنصة: حدود استخدام بالاعتمادات أو التوكنات، وقيود على التصدير أو النطاق المخصص في الخطط المجانية، وكلفة تنمو مع الاستخدام. هي خيار النماذج الأولية والتعلم والإطلاق السريع، مع خطة خروج واضحة إن كبر المشروع.",
        ],
        paragraphsEn: [
          "Smart editors (Cursor/Grok Build and Windsurf/Devin Desktop) run on your computer over your real project files: they see the full codebase, edit multiple files, run terminal commands and tests, and integrate with Git. Their strength is large existing projects, full control, and code ownership; their price is needing a computer, environment setup, and a basic understanding of what is happening. They suit someone building a product to maintain long-term or working in a team.",
          "Browser platforms (Replit, Lovable, and Bolt) start from chat: you describe, and the app is built with instant preview and often ready hosting, database, and authentication, with nothing to install and sometimes from a phone. Their strength is speed of starting and publishing; their limits are living inside the platform's system: usage limits in credits or tokens, export or custom-domain restrictions on free plans, and cost that grows with usage. They suit prototypes, learning, and fast launches, with a clear exit plan if the project grows.",
        ],
        table: {
          headersAr: [
            "الأداة (تحقق 2026-12-28)",
            "النوع والقدرة الأبرز",
            "الخطط باختصار (دولار/شهر، قبل الضريبة)",
          ],
          headersEn: [
            "Tool (verified 2026-12-28)",
            "Type and standout capability",
            "Plans in brief (USD/month, before tax)",
          ],
          rowsAr: [
            [
              "Cursor ← Grok Build",
              "محرر ذكي على الحاسوب، وكيل وإكمال ومراجعة كود",
              "مجاني محدود، Plus ‏8، Premium ‏30، Super ‏100، Ultra ‏200؛ Pro القديم 20 لأصحابه",
            ],
            [
              "Windsurf ← Devin Desktop",
              "محرر ذكي بوكيل Devin Local ووكلاء سحابة",
              "مجاني بحصة خفيفة، Pro ‏20، Max ‏200، Teams ‏80",
            ],
            [
              "Replit",
              "منصة متصفح: وكيل يبني وينشر مع قاعدة ومصادقة",
              "لا مجاني للجدد (تجربة Core ‏3 أيام)، Core ‏20، Pro من 100",
            ],
            [
              "Lovable",
              "منصة متصفح لبناء تطبيقات ويب من وصف، خلفية مدمجة",
              "مجاني 5 اعتمادات بناء/يوم (حد 30/شهر)، Pro من 25 لـ100 اعتماد، Business من 50",
            ],
            [
              "Bolt",
              "منصة متصفح من StackBlitz، بناء واستضافة وقواعد",
              "مجاني مليون توكن/شهر (300 ألف/يوم)، Pro من 25 لـ10 ملايين توكن، Teams ‏30/عضو",
            ],
          ],
          rowsEn: [
            [
              "Cursor → Grok Build",
              "Smart editor on your computer: agent, completion, code review",
              "Limited free, Plus $8, Premium $30, Super $100, Ultra $200; legacy Pro $20 for existing subscribers",
            ],
            [
              "Windsurf → Devin Desktop",
              "Smart editor with Devin Local agent and cloud agents",
              "Free with a light quota, Pro $20, Max $200, Teams $80",
            ],
            [
              "Replit",
              "Browser platform: agent builds and publishes with database and auth",
              "No free plan for new users (3-day Core trial), Core $20, Pro from $100",
            ],
            [
              "Lovable",
              "Browser platform building web apps from a description, built-in backend",
              "Free 5 build credits/day (30/month cap), Pro from $25 for 100 credits, Business from $50",
            ],
            [
              "Bolt",
              "Browser platform by StackBlitz: building, hosting, databases",
              "Free 1M tokens/month (300K/day), Pro from $25 for 10M tokens, Teams $30/member",
            ],
          ],
        },
      },
      {
        headingAr: "كيف تختار وتدير الكلفة دون مفاجآت؟",
        headingEn: "How to choose and manage cost without surprises",
        paragraphsAr: [
          "اختر بسؤالين: أين يعيش مشروعي؟ إن كان كودًا قائمًا على حاسوبك أو ضمن فريق، فمحرر ذكي. وإن كانت فكرة تريد رؤيتها منشورة اليوم من الهاتف أو المتصفح، فمنصة متصفح. ثم اسأل عن الخروج قبل الدخول: هل أستطيع تصدير الكود كاملًا وربطه بـGitHub؟ وهل قاعدة البيانات قابلة للنقل؟ وهل النطاق المخصص وإزالة شارة المنصة مدفوعان؟ إجابات هذه الأسئلة تحدد إن كانت المنصة جسرًا أم قفصًا.",
          "وأدر الكلفة بوعي: الاعتمادات والتوكنات تُستهلك أسرع في الطلبات الغامضة وإعادة البناء المتكررة، فالمواصفة والمهام الصغيرة من الدروس السابقة توفر مالًا حرفيًا. ابدأ بالمجاني أو التجربة، وراقب استهلاكك أسبوعًا قبل الاشتراك، وضع سقف إنفاق إن أتاحته المنصة، وراجع صفحة الأسعار الرسمية يوم الاشتراك لأن الخطط تتغير كما رأيت في إعادة تسميتين خلال أشهر. ولا تدفع سنويًا لأداة لم تستقر عليها بعد.",
        ],
        paragraphsEn: [
          "Choose with two questions: where does my project live? If it is existing code on your computer or within a team, a smart editor. If it is an idea you want published today from a phone or browser, a browser platform. Then ask about exit before entry: can I export the full code and connect it to GitHub? Is the database portable? Are a custom domain and removing the platform badge paid? Those answers decide whether the platform is a bridge or a cage.",
          "Manage cost consciously: credits and tokens burn fastest on vague requests and repeated rebuilds, so the spec and small tasks from earlier lessons literally save money. Start free or on a trial, watch your usage for a week before subscribing, set a spending cap if the platform offers one, and recheck the official pricing page on subscription day because plans change, as two renames within months showed. Never pay annually for a tool you have not settled on.",
        ],
        stepsAr: [
          "حدد نوع مشروعك: كود قائم على حاسوب أم فكرة تريد نشرها سريعًا من المتصفح أو الهاتف؟",
          "جرّب أداة واحدة من العائلة المناسبة بمشروعك الصغير نفسه على الخطة المجانية أو التجربة.",
          "تحقق من الخروج: تصدير الكود، ربط GitHub، نقل قاعدة البيانات، النطاق المخصص والشارة.",
          "راقب استهلاك الاعتمادات أو التوكنات أسبوعًا، واحسب كلفة شهرك الحقيقي قبل أي اشتراك.",
          "راجع صفحة الأسعار الرسمية يوم القرار، وابدأ شهريًا لا سنويًا حتى تستقر الأداة في سير عملك.",
        ],
        stepsEn: [
          "Define your project type: existing code on a computer, or an idea to publish quickly from browser or phone?",
          "Try one tool from the right family on your same small project, on the free plan or trial.",
          "Verify the exit: code export, GitHub connection, database portability, custom domain and badge.",
          "Watch credit or token consumption for a week and compute your real monthly cost before subscribing.",
          "Recheck the official pricing page on decision day, and start monthly, not annually, until the tool settles into your workflow.",
        ],
      },
      {
        headingAr: "حدود يجب أن تعرفها قبل أن تعتمد على أداة",
        headingEn: "Limits to know before depending on a tool",
        paragraphsAr: [
          "كل أداة تخفي تعقيدًا ستدفع ثمنه لاحقًا إن لم تفهمه: منصة تبني لك المصادقة وقاعدة البيانات بسرعة قد تترك إعدادات أمنية افتراضية تحتاج مراجعة، ومحرر ذكي يحرر عشرين ملفًا دفعة واحدة قد يكسر ما لا تراه إن لم تشغّل الاختبارات. الأداة تسرّع التنفيذ ولا تنقل المسؤولية؛ دروس الاختبار والأمن وإعادة الهيكلة القادمة هي شبكة أمانك أيًا كانت أداتك.",
          "واحذر الارتباط الكامل بأداة واحدة: احتفظ بكودك في GitHub، ومواصفتك وتعليمات وكيلك ملفات في المشروع، وبياناتك قابلة للتصدير. عندها تغيير الأداة قرار تسوق لا أزمة وجود. وتذكّر أن مهارة فايب كودينج الحقيقية — مواصفة دقيقة، مهام صغيرة، مراجعة واختبار — تنتقل معك بين الأدوات كلها، بينما حفظ أزرار أداة بعينها يتبخر مع أول إعادة تسمية.",
        ],
        paragraphsEn: [
          "Every tool hides complexity you will pay for later if you do not understand it: a platform that builds authentication and a database for you quickly may leave default security settings needing review, and a smart editor changing twenty files at once may break what you cannot see if you do not run tests. The tool speeds execution; it does not transfer responsibility. The coming lessons on testing, security, and refactoring are your safety net whatever your tool.",
          "Beware total dependence on one tool: keep your code in GitHub, your spec and agent instructions as files in the project, and your data exportable. Then changing tools is a shopping decision, not an existential crisis. And remember the real vibe-coding skill — a precise spec, small tasks, review and testing — travels with you across all tools, while memorizing one tool's buttons evaporates at the first rename.",
        ],
      },
    ],
    pitfallsAr: [
      "الاعتماد على أسعار وأسماء من مقالات قديمة؛ Cursor وWindsurf تغير اسمهما وخططهما في 2026، فتحقق رسميًا قبل الاشتراك.",
      "اختيار منصة مغلقة لمشروع طويل العمر دون فحص التصدير وGitHub ونقل البيانات؛ اسأل عن الخروج قبل الدخول.",
      "حرق الاعتمادات بطلبات غامضة وإعادة بناء متكررة؛ المواصفة والمهام الصغيرة توفر مالًا حرفيًا.",
    ],
    pitfallsEn: [
      "Relying on prices and names from old articles; Cursor and Windsurf changed names and plans in 2026, so verify officially before subscribing.",
      "Choosing a closed platform for a long-lived project without checking export, GitHub, and data portability; ask about exit before entry.",
      "Burning credits on vague requests and repeated rebuilds; a spec and small tasks literally save money.",
    ],
    takeawaysAr: [
      "عائلتان: محررات ذكية لمشروع قائم على حاسوبك، ومنصات متصفح لنموذج أولي ونشر سريع.",
      "تحقق 2026-12-28: Cursor أصبح Grok Build، وWindsurf أصبح Devin Desktop، وReplit بلا مجاني للجدد، وLovable وBolt بحدود اعتمادات وتوكنات مجانية واضحة.",
      "اسأل عن الخروج قبل الدخول: تصدير الكود وGitHub ونقل البيانات والنطاق والشارة.",
      "مهارتك الحقيقية تنتقل بين الأدوات؛ احتفظ بكودك ومواصفتك وتعليماتك خارج أي منصة.",
    ],
    takeawaysEn: [
      "Two families: smart editors for an existing project on your computer, browser platforms for a prototype and fast publishing.",
      "Verified 2026-12-28: Cursor became Grok Build, Windsurf became Devin Desktop, Replit has no free plan for new users, and Lovable and Bolt have clear free credit/token limits.",
      "Ask about exit before entry: code export, GitHub, data portability, domain, and badge.",
      "Your real skill travels between tools; keep your code, spec, and instructions outside any platform.",
    ],
  },

  "frontend-with-ai": {
    explanationAr: [
      "الواجهة (Frontend) هي ما يراه المستخدم ويلمسه: بنية الصفحة بـHTML، ومظهرها بـCSS، وتفاعلها بـJavaScript. حين تطلب من نموذج «صفحة جميلة» فهو يكتب هذه الطبقات الثلاث معًا، وفهمك لها — ولو بأساسيات كورسات HTML وCSS وJavaScript في المنصة — هو ما يجعلك تطلب بدقة وتراجع بوعي بدل قبول أي نتيجة. لا تحتاج إتقانها قبل البدء، لكن كل مفهوم تتعلمه يجعل طلباتك أدق وإصلاحاتك أسرع.",
      "في هذا الدرس تبني واجهة متجاوبة (Responsive) تعمل على الهاتف والحاسوب، بأقسام دلالية واضحة، وحالات تفاعل كاملة: تحميل وفراغ وخطأ ونجاح، وإتاحة (Accessibility) لمن يستخدم لوحة مفاتيح أو قارئ شاشة. هذه ليست زخارف؛ واجهة تنكسر على الهاتف أو تصمت عند الخطأ تفقد مستخدميك مهما كانت فكرتك قوية. وستربط كل جزء بكورسه المؤسس في المنصة لتتعمق عند الحاجة.",
    ],
    explanationEn: [
      "The frontend is what the user sees and touches: page structure with HTML, appearance with CSS, and interaction with JavaScript. When you ask a model for «a beautiful page» it writes these three layers together, and your understanding of them — even the basics from the platform HTML, CSS, and JavaScript courses — is what lets you request precisely and review consciously instead of accepting any result. You do not need mastery before starting, but every concept you learn makes your requests sharper and your fixes faster.",
      "In this lesson you build a responsive frontend that works on phone and computer, with clear semantic sections, complete interaction states — loading, empty, error, and success — and accessibility for keyboard and screen-reader users. These are not decorations; a frontend that breaks on phones or stays silent on error loses your users however strong the idea. You will link each part to its founding course on the platform to go deeper when needed.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "ابنِ واجهة [وصف الصفحة] عربية RTL متجاوبة: HTML دلالي بأقسام واضحة، CSS بألوان [هويتي] وخط مقروء، وJavaScript لتفاعل [التفاعل]. أضف حالات تحميل وفراغ وخطأ ونجاح، وتأكد من تباين الألوان والتنقل بلوحة المفاتيح. اشرح لي ببساطة ما دور كل ملف، وأين أغيّر النصوص والألوان بنفسي.",
      textEn:
        "Build a responsive Arabic RTL frontend for [page description]: semantic HTML with clear sections, CSS in [my brand] colors with a readable font, and JavaScript for [the interaction]. Add loading, empty, error, and success states, and ensure color contrast and keyboard navigation. Explain simply what each file does and where I change texts and colors myself.",
    },
    sections: [
      {
        headingAr: "الطبقات الثلاث وربطها بكورسات المنصة",
        headingEn: "The three layers and their platform courses",
        paragraphsAr: [
          "HTML هي الهيكل والمعنى: عناوين وفقرات وأزرار ونماذج بأسماء دلالية تصف دورها، وهي ما يقرأه محرك البحث وقارئ الشاشة. CSS هي المظهر والتخطيط: ألوان ومسافات وشبكات وتجاوب مع عرض الشاشة. JavaScript هي السلوك: الاستجابة للنقر، والتحقق من النموذج، وجلب البيانات وعرضها. حين يخلط النموذج الطبقات في ملف واحد ضخم، اطلب فصلها أو تنظيمها؛ الفصل يجعل التعديل والمراجعة ممكنين.",
          "الربط الصريح بالأساس: كورس HTML في المنصة يعلمك العناصر الدلالية والنماذج، وكورس CSS يعلمك التخطيط والتجاوب، وكورس JavaScript يعلمك الأحداث والتعامل مع الصفحة والبيانات. لست مطالبًا بإنهائها قبل هذا البرنامج، لكن كلما علقت في طلب واجهة أو مراجعتها، فذلك مؤشر دقيق على الدرس الذي تحتاجه منها. هكذا يخدم فايب كودينج التعلم العميق بدل أن يحل محله.",
        ],
        paragraphsEn: [
          "HTML is structure and meaning: headings, paragraphs, buttons, and forms with semantic names describing their role — what search engines and screen readers read. CSS is appearance and layout: colors, spacing, grids, and responsiveness to screen width. JavaScript is behavior: responding to clicks, validating a form, fetching and displaying data. When the model mixes the layers into one huge file, ask it to separate or organize them; separation makes editing and review possible.",
          "The explicit link to foundations: the platform HTML course teaches semantic elements and forms, the CSS course teaches layout and responsiveness, and the JavaScript course teaches events and working with the page and data. You are not required to finish them before this program, but whenever you get stuck requesting or reviewing a frontend, that is a precise pointer to the lesson you need from them. That is how vibe coding serves deep learning instead of replacing it.",
        ],
        table: {
          headersAr: [
            "الطبقة",
            "مسؤوليتها",
            "كورسها المؤسس في المنصة",
            "اطلب وافحص",
          ],
          headersEn: [
            "Layer",
            "Responsibility",
            "Founding platform course",
            "Request and check",
          ],
          rowsAr: [
            [
              "HTML",
              "البنية والمعنى والنماذج",
              "HTML",
              "أقسام دلالية وعناوين مرتبة ونص بديل للصور",
            ],
            [
              "CSS",
              "المظهر والتخطيط والتجاوب",
              "CSS",
              "هاتف وحاسوب، تباين، مسافات مريحة للمس",
            ],
            [
              "JavaScript",
              "التفاعل والتحقق وجلب البيانات",
              "JavaScript",
              "حالات تحميل وفراغ وخطأ ونجاح ظاهرة",
            ],
          ],
          rowsEn: [
            [
              "HTML",
              "Structure, meaning, forms",
              "HTML",
              "Semantic sections, ordered headings, image alt text",
            ],
            [
              "CSS",
              "Appearance, layout, responsiveness",
              "CSS",
              "Phone and computer, contrast, comfortable touch spacing",
            ],
            [
              "JavaScript",
              "Interaction, validation, fetching data",
              "JavaScript",
              "Visible loading, empty, error, and success states",
            ],
          ],
        },
      },
      {
        headingAr: "التجاوب والحالات والإتاحة: ما ينساه النموذج",
        headingEn:
          "Responsiveness, states, accessibility: what the model forgets",
        paragraphsAr: [
          "النماذج تبني غالبًا للحالة السعيدة على شاشة واسعة: بيانات موجودة، واتصال سريع، ومستخدم يرى ويلمس بدقة. عملك أن تطلب بقية الحالات صراحة: ماذا يظهر أثناء التحميل؟ وعند عدم وجود بيانات؟ وعند فشل الطلب؟ وهل الأزرار كبيرة بما يكفي للإصبع؟ وهل النص مقروء بتباين كافٍ؟ وهل يمكن إكمال النموذج بلوحة المفاتيح وحدها مع مؤشر تركيز ظاهر؟ كل سؤال من هذه يتحول إلى بند في طلبك وقائمة فحصك.",
          "واختبر بنفسك على هاتفك الحقيقي لا على معاينة واسعة فقط: مرّر، وانقر كل زر، واملأ النموذج ببيانات خاطئة، واقطع الاتصال لحظة. أخطاء الواجهة تُكتشف باللمس لا بالقراءة. واطلب من النموذج إصلاح ملاحظة واحدة في كل مرة مع شرح السبب، فتتعلم مفردات الواجهة أثناء الإصلاح: تجاوز أفقي، وتباين، وحالة تركيز، ونقطة تحول للشاشات.",
        ],
        paragraphsEn: [
          "Models usually build for the happy path on a wide screen: data present, fast connection, a user who sees and taps precisely. Your job is to request the other states explicitly: what shows while loading? When there is no data? When the request fails? Are buttons big enough for a finger? Is text readable with enough contrast? Can the form be completed by keyboard alone with a visible focus indicator? Each of these questions becomes an item in your request and your checklist.",
          "Test yourself on your real phone, not only a wide preview: scroll, tap every button, fill the form with wrong data, cut the connection for a moment. Frontend bugs are discovered by touch, not reading. Ask the model to fix one observation at a time with the reason explained, so you learn frontend vocabulary while fixing: horizontal overflow, contrast, focus state, screen breakpoint.",
        ],
        stepsAr: [
          "اطلب الواجهة بأقسام دلالية وهوية ألوان وخط، واطلب شرح دور كل ملف وأين تعدّل بنفسك.",
          "اطلب صراحة حالات التحميل والفراغ والخطأ والنجاح لكل تفاعل يجلب بيانات أو يرسلها.",
          "اختبر على هاتفك: تمرير ونقر ونموذج خاطئ وقطع اتصال، ودوّن الملاحظات.",
          "اطلب إصلاح ملاحظة واحدة في كل مرة مع شرح السبب بلغة بسيطة.",
          "تحقق من الإتاحة: تباين، تنقل بلوحة مفاتيح، نص بديل للصور، عناوين مرتبة.",
        ],
        stepsEn: [
          "Request the frontend with semantic sections, brand colors and font, and an explanation of each file and where you edit.",
          "Explicitly request loading, empty, error, and success states for every interaction that fetches or sends data.",
          "Test on your phone: scroll, tap, wrong form data, cut connection, and note observations.",
          "Ask for one observation fixed at a time with the reason explained in simple language.",
          "Check accessibility: contrast, keyboard navigation, image alt text, ordered headings.",
        ],
      },
      {
        headingAr: "من واجهة جميلة إلى واجهة قابلة للصيانة",
        headingEn: "From a beautiful frontend to a maintainable one",
        paragraphsAr: [
          "الواجهة التي تُبنى بطلبات متفرقة تتراكم فيها ألوان وأحجام مكررة وأسماء غامضة، فيصبح تغيير لون الهوية بحثًا في عشرات المواضع. اطلب مبكرًا متغيرات تصميم موحدة (ألوان ومسافات وخطوط في مكان واحد) ومكونات متكررة موحدة كزر وبطاقة. هذا النظام الصغير هو ما يجعل تعديلاتك اللاحقة سريعة وآمنة، وهو بذرة أنظمة التصميم الاحترافية.",
          "واحذر مكتبات وتأثيرات ثقيلة يضيفها النموذج للإبهار: كل مكتبة كلفة تحميل وصيانة وأمن. اسأل عن كل إضافة: ما حاجتها؟ وهل يمكن بلا مكتبة؟ واجهة خفيفة سريعة على هاتف متوسط واتصال ضعيف تخدم مستخدميك أكثر من استعراض بصري ينهار عند أول زيارة حقيقية. الأداء جزء من التصميم لا مرحلة لاحقة.",
        ],
        paragraphsEn: [
          "A frontend built by scattered requests accumulates repeated colors, sizes, and vague names, so changing the brand color becomes a hunt through dozens of places. Ask early for unified design variables (colors, spacing, fonts in one place) and unified repeated components such as a button and a card. That small system makes later edits fast and safe; it is the seed of professional design systems.",
          "Beware heavy libraries and effects the model adds for show: every library is loading, maintenance, and security cost. Ask about each addition: what is it for, and can we do without it? A light, fast frontend on a mid-range phone and weak connection serves your users more than a visual showpiece that collapses on the first real visit. Performance is part of design, not a later phase.",
        ],
      },
    ],
    pitfallsAr: [
      "قبول واجهة للحالة السعيدة فقط بلا حالات تحميل وفراغ وخطأ؛ اطلبها صراحة واختبرها بنفسك.",
      "اختبار المعاينة الواسعة فقط وإهمال الهاتف الحقيقي؛ أخطاء التجاوب واللمس لا تظهر إلا عليه.",
      "ألوان وأحجام مكررة بلا متغيرات موحدة، فيصبح كل تعديل بحثًا مؤلمًا؛ وحّد نظام التصميم مبكرًا.",
    ],
    pitfallsEn: [
      "Accepting a happy-path-only frontend with no loading, empty, or error states; request them explicitly and test them yourself.",
      "Testing only the wide preview and neglecting a real phone; responsiveness and touch bugs appear only there.",
      "Repeated colors and sizes with no unified variables, making every edit a painful hunt; unify the design system early.",
    ],
    takeawaysAr: [
      "الواجهة ثلاث طبقات: HTML للبنية، CSS للمظهر والتجاوب، JavaScript للتفاعل — ولكل منها كورس مؤسس في المنصة.",
      "اطلب الحالات الأربع دائمًا: تحميل وفراغ وخطأ ونجاح، واختبر على هاتفك الحقيقي.",
      "الإتاحة والأداء جزء من التصميم: تباين ولوحة مفاتيح ونص بديل وواجهة خفيفة سريعة.",
      "متغيرات ومكونات موحدة مبكرًا تجعل الواجهة قابلة للصيانة لا مجرد جميلة.",
    ],
    takeawaysEn: [
      "The frontend is three layers: HTML for structure, CSS for appearance and responsiveness, JavaScript for interaction — each with a founding platform course.",
      "Always request the four states: loading, empty, error, and success, and test on your real phone.",
      "Accessibility and performance are part of design: contrast, keyboard, alt text, and a light fast frontend.",
      "Unified variables and components early make the frontend maintainable, not merely beautiful.",
    ],
  },
  "git-github-workflow": {
    explanationAr: [
      "Git نظام لتتبع نسخ الكود: كل تعديل معتمد يُحفظ لقطة (Commit) برسالة تشرح سببه، فتستطيع الرجوع لأي نقطة سابقة ومعرفة من غيّر ماذا ولماذا. وGitHub منصة تستضيف مستودعك (Repository) وتضيف الفروع وطلبات الدمج والمراجعة والنشر. مع وكيل يكتب كودًا بسرعة، Git ليس رفاهية؛ هو شبكة الأمان التي تجعل التجربة جريئة لأن التراجع ممكن دائمًا.",
      "سير العمل الاحترافي بسيط في جوهره: فرع (Branch) منفصل لكل مهمة، وتعديلات صغيرة برسائل واضحة، وطلب دمج (Pull Request) يُراجع قبل أن يصل إلى الفرع الرئيسي، ولا دمج دون اختبار وموافقة. في هذا الدرس تمارس هذا السير مع وكيلك: تطلب منه العمل على فرع، وتراجع فرق التغييرات بنفسك، وتقرر الدمج. ويرتبط الدرس بكورس Git وGitHub الكامل في المنصة للتعمق.",
    ],
    explanationEn: [
      "Git is a system for tracking code versions: every approved change is saved as a snapshot (a commit) with a message explaining why, so you can return to any earlier point and know who changed what and why. GitHub hosts your repository and adds branches, pull requests, review, and publishing. With an agent writing code fast, Git is not a luxury; it is the safety net that makes bold experimentation possible because rollback is always available.",
      "The professional workflow is simple at its core: a separate branch for each task, small changes with clear messages, a pull request reviewed before reaching the main branch, and no merging without testing and approval. In this lesson you practice that workflow with your agent: you ask it to work on a branch, review the diff yourself, and decide the merge. The lesson links to the full Git and GitHub course on the platform for depth.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "اعمل على فرع جديد اسمه [feat/المهمة] ولا تعدّل الفرع الرئيسي مباشرة. نفّذ [المهمة] بأصغر تغيير ممكن، ثم اعرض لي ملخص فرق التغييرات ونتائج الاختبارات واقترح رسالة commit واضحة. لا تدمج ولا تنشر قبل موافقتي الصريحة.",
      textEn:
        "Work on a new branch named [feat/task] and do not modify the main branch directly. Implement [the task] with the smallest possible change, then show me a diff summary, test results, and a clear suggested commit message. Do not merge or deploy before my explicit approval.",
    },
    sections: [
      {
        headingAr: "المفاهيم الأربعة التي تحتاجها فعلًا",
        headingEn: "The four concepts you actually need",
        paragraphsAr: [
          "المستودع مجلد مشروعك مع تاريخه الكامل. والـCommit لقطة محفوظة برسالة: «أضف بحث المنتجات» أوضح من «تعديلات». والفرع خط عمل موازٍ لا يمس الرئيسي حتى يثبت نجاحه. وطلب الدمج مقترح بإدخال فرع إلى الرئيسي مع عرض الفرق ونتائج الاختبارات ومناقشة قبل الاعتماد. بهذه الأربعة تستطيع قيادة وكيل بأمان؛ بقية Git تفاصيل تتعلمها من كورسه عند الحاجة.",
          "القاعدة العملية: لقطة قبل كل تجربة جريئة، وفرع لكل مهمة، ورسالة تشرح السبب لا الفعل فقط. حين يكسر الوكيل شيئًا — وسيحدث — لا تصلح فوق الكسر عشوائيًا؛ قارن الفرق مع آخر لقطة سليمة أو ارجع إليها وابدأ من جديد بتعليمات أدق. الرجوع النظيف مهارة احترافية لا هزيمة.",
        ],
        paragraphsEn: [
          "The repository is your project folder with its full history. A commit is a saved snapshot with a message: «add product search» is clearer than «changes». A branch is a parallel line of work that does not touch main until it proves itself. A pull request proposes bringing a branch into main, showing the diff, test results, and discussion before approval. With these four you can lead an agent safely; the rest of Git is detail you learn from its course when needed.",
          "The practical rule: a snapshot before every bold experiment, a branch per task, and a message explaining why, not only what. When the agent breaks something — and it will — do not patch randomly over the breakage; compare the diff against the last good snapshot or roll back to it and restart with sharper instructions. A clean rollback is a professional skill, not a defeat.",
        ],
        table: {
          headersAr: ["المفهوم", "معناه بلغة بسيطة", "قاعدتك مع الوكيل"],
          headersEn: ["Concept", "Plain meaning", "Your rule with the agent"],
          rowsAr: [
            [
              "Commit",
              "لقطة محفوظة برسالة سبب",
              "لقطات صغيرة متكررة برسائل واضحة",
            ],
            [
              "Branch",
              "خط عمل موازٍ آمن",
              "فرع منفصل لكل مهمة، لا عمل على الرئيسي",
            ],
            [
              "Pull Request",
              "مقترح دمج مع فرق واختبارات",
              "راجع الفرق بنفسك قبل أي دمج",
            ],
            [
              "Rollback",
              "رجوع للقطة سليمة سابقة",
              "ارجع نظيفًا بدل إصلاح فوق كسر",
            ],
          ],
          rowsEn: [
            [
              "Commit",
              "A saved snapshot with a reason message",
              "Small frequent snapshots with clear messages",
            ],
            [
              "Branch",
              "A safe parallel line of work",
              "A separate branch per task, never work on main",
            ],
            [
              "Pull Request",
              "A merge proposal with diff and tests",
              "Review the diff yourself before any merge",
            ],
            [
              "Rollback",
              "Returning to a previous good snapshot",
              "Roll back cleanly instead of patching over breakage",
            ],
          ],
        },
      },
      {
        headingAr: "مراجعة طلب الدمج: قراءة الفرق بعين ناقدة",
        headingEn: "Reviewing a pull request: reading the diff critically",
        paragraphsAr: [
          "فرق التغييرات (Diff) يعرض الأسطر المضافة والمحذوفة ملفًا ملفًا. لا تحتاج فهم كل سطر، لكن اسأل: هل تغيرت ملفات لم تطلبها؟ هل حُذف شيء مهم؟ هل ظهرت أسرار أو مفاتيح؟ هل التغيير أكبر بكثير من المهمة؟ هذه الأسئلة الأربعة تكشف معظم كوارث الوكلاء. واطلب من الوكيل شرح الفرق بلغة بسيطة وربط كل ملف متغير بالمهمة، فما لا يستطيع تعليله لا يُدمج.",
          "وتأكد أن الاختبارات شُغّلت ونجحت قبل الدمج، وأن وصف طلب الدمج يلخص ماذا ولماذا وكيف اختُبر. في فرق العمل يراجع شخص آخر؛ وحدك، كن أنت ذلك الشخص بفاصل زمني قصير وعين جديدة. الدمج قرارك الصريح دائمًا، ولا تمنح وكيلًا صلاحية دمج أو نشر تلقائي دون مراجعة في مشروع يهمك.",
        ],
        paragraphsEn: [
          "The diff shows added and removed lines file by file. You do not need to understand every line, but ask: did files change that you never requested? Was something important deleted? Did secrets or keys appear? Is the change far bigger than the task? Those four questions expose most agent disasters. Ask the agent to explain the diff in simple language and tie each changed file to the task; what it cannot justify does not get merged.",
          "Confirm tests ran and passed before merging, and that the pull request description summarizes what, why, and how it was tested. In teams another person reviews; alone, be that person after a short break with fresh eyes. Merging is always your explicit decision; never grant an agent merge or auto-deploy permission without review on a project that matters to you.",
        ],
        stepsAr: [
          "قبل المهمة: تأكد أن الرئيسي سليم ومحفوظ، واطلب فرعًا جديدًا باسم واضح للمهمة.",
          "نفّذ المهمة بأصغر تغيير، واطلب ملخص الفرق ونتائج الاختبارات ورسالة commit مقترحة.",
          "راجع الفرق بالأسئلة الأربعة: ملفات غير مطلوبة؟ حذف مهم؟ أسرار؟ حجم مبالغ؟",
          "اختبر النتيجة بنفسك كما يراها المستخدم، ثم ادمج بموافقتك الصريحة أو اطلب تعديلًا.",
          "إن كُسر شيء، ارجع لآخر لقطة سليمة نظيفًا وأعد المحاولة بتعليمات أدق.",
        ],
        stepsEn: [
          "Before the task: confirm main is healthy and saved, and ask for a new clearly named branch.",
          "Implement with the smallest change, and ask for a diff summary, test results, and a suggested commit message.",
          "Review the diff with the four questions: unrequested files? important deletions? secrets? excessive size?",
          "Test the result yourself as the user sees it, then merge with your explicit approval or request changes.",
          "If something broke, roll back cleanly to the last good snapshot and retry with sharper instructions.",
        ],
      },
      {
        headingAr: "أسرار وصلاحيات: ما لا يدخل المستودع أبدًا",
        headingEn: "Secrets and permissions: what never enters the repository",
        paragraphsAr: [
          "كلمات المرور ومفاتيح API والرموز السرية لا تُكتب في الكود ولا تُرفع إلى GitHub أبدًا، حتى في مستودع خاص؛ فالتاريخ يحتفظ بها ولو حذفتها لاحقًا، والتسرب يحدث بخطأ واحد. مكانها متغيرات البيئة (Environment Variables) وإعدادات المنصة السرية، ويُرفع فقط ملف مثال بلا قيم حقيقية. اطلب من وكيلك فحص الفرق بحثًا عن أسرار قبل كل رفع، وفعّل تنبيهات GitHub الأمنية إن توفرت.",
          "وامنح الوكيل والأدوات أقل صلاحية تكفي: وصول لمستودعات محددة لا حسابك كله، ومراجعة دورية للصلاحيات الممنوحة وإلغاء ما انتهت حاجته، وتحقق بخطوتين على حسابك. هذه العادات الصغيرة هي الفرق بين مشروع آمن ومشروع يُخترق من مفتاح منسي في لقطة قديمة، وسيعمقها درس الأمن لاحقًا.",
        ],
        paragraphsEn: [
          "Passwords, API keys, and secret tokens are never written in code or pushed to GitHub, even in a private repository; history keeps them even if you delete them later, and one mistake leaks them. Their place is environment variables and the platform's secret settings, with only a value-free example file committed. Ask your agent to scan the diff for secrets before every push, and enable GitHub security alerts if available.",
          "Grant the agent and tools the least sufficient permission: access to specific repositories, not your whole account, periodic review of granted permissions revoking what is no longer needed, and two-factor authentication on your account. These small habits are the difference between a safe project and one breached through a forgotten key in an old snapshot; the security lesson later deepens this.",
        ],
      },
    ],
    pitfallsAr: [
      "العمل مباشرة على الفرع الرئيسي، فكل خطأ وكيل يصبح خطأ منشورًا؛ فرع لكل مهمة ودمج بموافقة.",
      "دمج طلب دون قراءة الفرق أو تشغيل الاختبارات اعتمادًا على «تم»؛ راجع بالأسئلة الأربعة دائمًا.",
      "رفع مفاتيح سرية في الكود ولو لمستودع خاص؛ الأسرار في متغيرات البيئة فقط أبدًا في Git.",
    ],
    pitfallsEn: [
      "Working directly on the main branch, so every agent mistake becomes a published mistake; a branch per task, merge by approval.",
      "Merging a pull request without reading the diff or running tests, trusting «done»; always review with the four questions.",
      "Pushing secret keys in code even to a private repository; secrets live in environment variables only, never in Git.",
    ],
    takeawaysAr: [
      "Git شبكة أمانك مع الوكيل: لقطات صغيرة برسائل سبب، وفرع لكل مهمة، ورجوع نظيف عند الكسر.",
      "طلب الدمج يُراجع بالفرق والاختبارات، والدمج قرارك الصريح دائمًا لا صلاحية تلقائية للوكيل.",
      "الأسرار لا تدخل المستودع أبدًا؛ مكانها متغيرات البيئة، والصلاحيات بأقل قدر يكفي.",
      "تعمق في كورس Git وGitHub في المنصة حين تحتاج تفاصيل أبعد من المفاهيم الأربعة.",
    ],
    takeawaysEn: [
      "Git is your safety net with an agent: small snapshots with reason messages, a branch per task, clean rollback on breakage.",
      "A pull request is reviewed via diff and tests, and merging is always your explicit decision, never an automatic agent permission.",
      "Secrets never enter the repository; they belong in environment variables, with least-sufficient permissions.",
      "Go deeper in the platform Git and GitHub course when you need detail beyond the four concepts.",
    ],
  },
  "backend-apis-databases": {
    explanationAr: [
      "الخادم (Backend) هو الجزء الذي لا يراه المستخدم: يستقبل الطلبات، ويتحقق من الصلاحيات، ويقرأ البيانات ويكتبها في قاعدة البيانات (Database)، ويرد عبر واجهات برمجية (APIs). الواجهة وحدها تعرض؛ الخادم هو من يحفظ ويحمي ويقرر. حين يبني لك نموذج تطبيقًا «كاملًا» فهو يكتب هذه الطبقات، وفهمك لحدودها — ما يحدث في المتصفح وما يجب أن يحدث على الخادم — هو ما يمنع كوارث كشف البيانات والأسرار.",
      "في هذا الدرس تصمم مع وكيلك نموذج بيانات بسيطًا، ونقاط API واضحة، وقواعد تحقق على الخادم، وتربطه بكورسات Backend في المنصة مثل Node.js وDjango وLaravel وREST وOpenAPI وقواعد البيانات وSQL وPostgreSQL. الهدف ليس أن تصبح مهندس خادم في درس، بل أن تطلب وتراجع بوعي: ما البيانات؟ ومن يراها؟ وما الذي يُتحقق منه على الخادم حتمًا؟",
    ],
    explanationEn: [
      "The backend is the part the user does not see: it receives requests, checks permissions, reads and writes data in the database, and responds through APIs. The frontend alone displays; the backend stores, protects, and decides. When a model builds you a «complete» app it writes these layers, and your understanding of their boundaries — what happens in the browser versus what must happen on the server — prevents data and secret exposure disasters.",
      "In this lesson you design with your agent a simple data model, clear API endpoints, and server-side validation rules, linked to the platform backend courses such as Node.js, Django, Laravel, REST and OpenAPI, databases, SQL, and PostgreSQL. The goal is not to become a backend engineer in one lesson, but to request and review consciously: what is the data, who sees it, and what must be validated on the server without exception?",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "صمّم قبل أي كود: نموذج بيانات لتطبيق [الوصف] بجداول وحقول وعلاقات، وقائمة نقاط API (طريقة ومسار ومدخلات ومخرجات وصلاحية كل نقطة)، وقواعد تحقق على الخادم لكل مدخل. اعرض التصميم جدولًا وانتظر موافقتي، ثم نفّذ أصغر شريحة كاملة: نقطة واحدة من الواجهة إلى قاعدة البيانات مع اختبارها.",
      textEn:
        "Design before any code: a data model for [the app] with tables, fields, and relations; a list of API endpoints (method, path, inputs, outputs, and permission for each); and server-side validation rules for every input. Show the design as a table and wait for my approval, then implement the smallest complete slice: one endpoint from frontend to database, tested.",
    },
    sections: [
      {
        headingAr: "نموذج البيانات أولًا: جداول وعلاقات وملكية",
        headingEn: "Data model first: tables, relations, ownership",
        paragraphsAr: [
          "ابدأ بالأسماء لا الشاشات: ما الكيانات في تطبيقك؟ مستخدم، منتج، طلب. وما حقول كل كيان وعلاقاته؟ طلب ينتمي لمستخدم ويحتوي منتجات. وسؤال الملكية حاسم: كل صف بيانات لمن ينتمي؟ ومن يحق له رؤيته أو تعديله؟ إجابة هذا السؤال في التصميم تمنع أشهر ثغرات التطبيقات المولّدة: مستخدم يرى بيانات غيره بتغيير رقم في الرابط.",
          "اطلب التصميم جدولًا تراجعه قبل التنفيذ، واسأل عن الحقول الإلزامية والفريدة كالبريد، وعن حذف البيانات: حذف فعلي أم أرشفة؟ وعن النسخ الاحتياطي واستعادته. قاعدة بيانات بلا خطة نسخ احتياطي مقامرة ببيانات مستخدميك. وتعمق عند الحاجة في كورسات أساسيات قواعد البيانات وSQL وPostgreSQL في المنصة، فهي الأساس الذي يقف عليه كل خادم.",
        ],
        paragraphsEn: [
          "Start with nouns, not screens: what are your app's entities? User, product, order. What are each entity's fields and relations? An order belongs to a user and contains products. And the ownership question is decisive: every data row belongs to whom, and who may see or edit it? Answering that in design prevents the most famous generated-app flaw: a user seeing another's data by changing a number in the URL.",
          "Ask for the design as a table you review before implementation, and ask about required and unique fields such as email, about deletion — real delete or archiving — and about backup and restore. A database with no backup plan gambles with your users' data. Go deeper when needed in the platform database fundamentals, SQL, and PostgreSQL courses; they are the foundation every backend stands on.",
        ],
        table: {
          headersAr: ["سؤال التصميم", "لماذا يهم؟", "مثال قرار"],
          headersEn: ["Design question", "Why it matters", "Example decision"],
          rowsAr: [
            [
              "ما الكيانات وعلاقاتها؟",
              "يحدد الجداول وروابطها",
              "طلب ينتمي لمستخدم ويحتوي منتجات",
            ],
            [
              "لمن ينتمي كل صف؟",
              "يمنع رؤية بيانات الغير",
              "كل طلب يحمل معرف مالكه ويُفحص دائمًا",
            ],
            [
              "ما الإلزامي والفريد؟",
              "يمنع بيانات فاسدة ومكررة",
              "بريد فريد، سعر لا يقبل السالب",
            ],
            [
              "حذف أم أرشفة؟ نسخ احتياطي؟",
              "يحمي من فقدان لا يُعوض",
              "أرشفة الطلبات ونسخ يومي قابل للاستعادة",
            ],
          ],
          rowsEn: [
            [
              "What entities and relations?",
              "Defines tables and their links",
              "An order belongs to a user and contains products",
            ],
            [
              "Who owns each row?",
              "Prevents seeing others' data",
              "Every order carries its owner id, always checked",
            ],
            [
              "What is required and unique?",
              "Prevents corrupt and duplicate data",
              "Unique email; price rejects negatives",
            ],
            [
              "Delete or archive? Backups?",
              "Protects against irreversible loss",
              "Archive orders; daily restorable backup",
            ],
          ],
        },
      },
      {
        headingAr: "APIs: عقد واضح بين الواجهة والخادم",
        headingEn: "APIs: a clear contract between frontend and backend",
        paragraphsAr: [
          "كل نقطة API عقد: طريقة ومسار ومدخلات ومخرجات وصلاحية ورسائل خطأ مفهومة. اطلب قائمة النقاط قبل التنفيذ وراجعها: هل توجد نقطة تعيد بيانات أكثر مما تحتاجه الشاشة؟ هل توجد عملية حساسة بلا صلاحية؟ هل الأخطاء ترد بصيغة موحدة تستطيع الواجهة عرضها؟ هذا العقد هو ما توثقه كورسات REST وOpenAPI في المنصة، وهو ما يجعل تغيير الواجهة أو الخادم مستقلًا آمنًا.",
          "ونفّذ شريحة عمودية صغيرة كاملة أولًا: نقطة واحدة من زر في الواجهة إلى صف في قاعدة البيانات والعودة، مع اختبارها. الشريحة الكاملة تكشف مشاكل الربط مبكرًا، بينما بناء كل الواجهة ثم كل الخادم يؤجل الاكتشاف إلى النهاية حيث الإصلاح أغلى. ثم كرر شريحة بعد شريحة بحسب مواصفتك.",
        ],
        paragraphsEn: [
          "Each API endpoint is a contract: method, path, inputs, outputs, permission, and understandable error messages. Ask for the endpoint list before implementation and review it: does any endpoint return more data than the screen needs? Is any sensitive operation missing a permission? Do errors return in a unified format the frontend can display? That contract is what the platform REST and OpenAPI courses document, and it makes changing frontend or backend independently safe.",
          "Implement one small complete vertical slice first: a single endpoint from a frontend button to a database row and back, tested. A complete slice exposes integration problems early, while building all the frontend then all the backend postpones discovery to the end, where fixing costs most. Then repeat slice by slice according to your spec.",
        ],
        stepsAr: [
          "اطلب نموذج البيانات جدولًا: كيانات وحقول وعلاقات وملكية كل صف، وراجعه قبل أي كود.",
          "اطلب قائمة نقاط API بعقودها وصلاحياتها ورسائل خطئها، واحذف ما يعيد بيانات زائدة.",
          "اعتمد التصميم، ثم نفّذ شريحة عمودية واحدة كاملة من الواجهة إلى قاعدة البيانات واختبرها.",
          "تحقق أن التحقق من المدخلات والصلاحيات يحدث على الخادم لا في المتصفح فقط.",
          "فعّل النسخ الاحتياطي وجرّب الاستعادة مرة واحدة على الأقل قبل مستخدمين حقيقيين.",
        ],
        stepsEn: [
          "Ask for the data model as a table: entities, fields, relations, and ownership of each row; review before any code.",
          "Ask for the API endpoint list with contracts, permissions, and error messages; remove anything returning excess data.",
          "Approve the design, then implement one complete vertical slice from frontend to database and test it.",
          "Verify that input validation and permission checks happen on the server, not only in the browser.",
          "Enable backups and test a restore at least once before real users arrive.",
        ],
      },
      {
        headingAr: "قاعدة ذهبية: لا تثق بالمتصفح أبدًا",
        headingEn: "Golden rule: never trust the browser",
        paragraphsAr: [
          "كل ما يحدث في متصفح المستخدم يستطيع المستخدم تغييره: الأسعار، والصلاحيات، والتحقق من النموذج. لذلك كل قرار مهم يُعاد فحصه على الخادم: هل هذا المستخدم مالك البيانات؟ هل السعر صحيح من قاعدة البيانات لا من الطلب؟ هل المدخلات ضمن الحدود؟ الواجهة تتحقق لتجربة لطيفة، والخادم يتحقق للأمان؛ الخلط بينهما أشهر أخطاء الكود المولّد وأخطرها.",
          "وكذلك الأسرار: مفاتيح قواعد البيانات وخدمات الدفع تعيش على الخادم في متغيرات بيئة، ولا تصل إلى كود المتصفح أبدًا. اطلب من وكيلك صراحة إثبات أن لا سر في حزمة الواجهة، وافحص بنفسك ما يظهر في أدوات المتصفح. هذه القاعدة وحدها تمنع فئة كاملة من الاختراقات السهلة.",
        ],
        paragraphsEn: [
          "Everything in the user's browser can be changed by the user: prices, permissions, form validation. So every important decision is rechecked on the server: is this user the data owner? Is the price correct from the database, not from the request? Are inputs within limits? The frontend validates for a pleasant experience; the server validates for security. Confusing the two is the most famous and dangerous generated-code mistake.",
          "Secrets likewise: database and payment-service keys live on the server in environment variables and never reach browser code. Ask your agent explicitly to prove no secret is in the frontend bundle, and inspect yourself what appears in browser tools. That single rule prevents a whole class of easy breaches.",
        ],
      },
    ],
    pitfallsAr: [
      "بناء كل الواجهة ثم اكتشاف أن نموذج البيانات لا يناسبها؛ صمّم البيانات والعقد أولًا ونفّذ شريحة كاملة.",
      "تحقق وصلاحيات في المتصفح فقط، فيغيّرها أي مستخدم؛ كل قرار مهم يُفحص على الخادم حتمًا.",
      "أسرار في كود الواجهة أو قاعدة بلا نسخ احتياطي مجرّب الاستعادة؛ كلاهما كارثة تنتظر وقتها.",
    ],
    pitfallsEn: [
      "Building the whole frontend then discovering the data model does not fit it; design data and contract first, implement a complete slice.",
      "Validation and permissions only in the browser, changeable by any user; every important decision is checked on the server, without exception.",
      "Secrets in frontend code, or a database with no restore-tested backup; both are disasters waiting for their moment.",
    ],
    takeawaysAr: [
      "الخادم يحفظ ويحمي ويقرر؛ الواجهة تعرض فقط، وحدود الطبقات تحدد أمان تطبيقك.",
      "نموذج بيانات بملكية واضحة لكل صف، وعقد API بصلاحيات، قبل أي كود.",
      "شريحة عمودية كاملة صغيرة أولًا، ثم تكرار؛ لا واجهة كاملة ثم خادم كامل.",
      "لا تثق بالمتصفح: تحقق وصلاحيات وأسرار على الخادم، ونسخ احتياطي مجرّب الاستعادة.",
    ],
    takeawaysEn: [
      "The backend stores, protects, and decides; the frontend only displays, and layer boundaries define your app's safety.",
      "A data model with clear ownership per row and an API contract with permissions, before any code.",
      "One small complete vertical slice first, then repeat; never all frontend then all backend.",
      "Never trust the browser: validation, permissions, and secrets on the server, and a restore-tested backup.",
    ],
  },

  "auth-users-permissions": {
    explanationAr: [
      "المصادقة (Authentication) تجيب: من أنت؟ والتفويض (Authorization) يجيب: ما الذي يحق لك فعله؟ الخلط بينهما أو الاكتفاء بالأولى من أشهر ثغرات التطبيقات المولّدة: مستخدم مسجل دخوله يستطيع رؤية بيانات غيره أو تنفيذ عمليات إدارية لأن أحدًا لم يفحص صلاحيته على الخادم. في هذا الدرس تبني تسجيلًا ودخولًا وجلسات وأدوارًا بمساعدة وكيلك، بقاعدة ثابتة: لا تخترع نظام مصادقة بنفسك، بل استخدم ما يوفره الإطار أو منصة موثوقة.",
      "كلمات المرور لا تُحفظ نصًا صريحًا أبدًا بل مجزأة (Hashed) بخوارزمية مخصصة يوفرها الإطار، والجلسات والرموز لها عمر وانتهاء وإلغاء، واستعادة كلمة المرور عبر رابط مؤقت آمن، وتسجيل الدخول الاجتماعي عبر OAuth إن احتجته. كل تفصيلة من هذه حقل ألغام إن اخترعتها؛ وكلها محلولة في أدوات ناضجة. دورك أن تطلب الحل الناضج وتراجع الإعدادات والصلاحيات، لا أن تكتب تشفيرًا بنفسك.",
    ],
    explanationEn: [
      "Authentication answers: who are you? Authorization answers: what are you allowed to do? Confusing them, or settling for the first, is among the most famous generated-app flaws: a logged-in user can see others' data or perform admin operations because nobody checked their permission on the server. In this lesson you build registration, login, sessions, and roles with your agent, under a fixed rule: never invent an authentication system yourself; use what the framework or a trusted platform provides.",
      "Passwords are never stored in plain text but hashed with a dedicated algorithm the framework provides; sessions and tokens have lifetimes, expiry, and revocation; password recovery goes through a secure temporary link; social login uses OAuth if you need it. Each of these details is a minefield if you invent it, and all are solved in mature tools. Your job is to request the mature solution and review settings and permissions, not to write cryptography yourself.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "أضف مصادقة باستخدام [حل الإطار/المنصة الناضج] لا نظامًا مخترعًا: تسجيل ودخول وخروج واستعادة كلمة مرور برابط مؤقت. الأدوار: [مستخدم/مشرف] وصلاحيات كل دور كذا: [القائمة]. كل فحص صلاحية على الخادم، وكل صف بيانات يُفحص مالكه. بعد التنفيذ اعرض لي كيف اختبرت: دخول خاطئ، ومستخدم يحاول رؤية بيانات غيره، ومستخدم عادي يحاول عملية مشرف.",
      textEn:
        "Add authentication using [the mature framework/platform solution], not an invented system: registration, login, logout, and password recovery via a temporary link. Roles: [user/admin] with these permissions each: [the list]. Every permission check on the server, and every data row's owner checked. After implementing, show me how you tested: wrong login, a user trying to see another's data, and a normal user attempting an admin operation.",
    },
    sections: [
      {
        headingAr: "مصادقة ناضجة: ما تطلبه وما ترفضه",
        headingEn: "Mature authentication: what to request and what to refuse",
        paragraphsAr: [
          "اطلب حل الإطار الرسمي أو خدمة مصادقة موثوقة، وارفض أي كود يخزن كلمة المرور نصًا أو يجزئها بخوارزمية سريعة عامة أو يخترع رموز جلسات بنفسه. واسأل عن: انتهاء الجلسة وإلغائها عند تغيير كلمة المرور، وحماية نماذج الدخول من المحاولات المتكررة، ورسائل خطأ لا تكشف هل البريد مسجل أم لا، وتأكيد البريد إن كان حسابك حساسًا. هذه الأسئلة في طلبك تجعل النموذج يبني بمعايير ناضجة لا بأقصر طريق.",
          "وحدد أدوارك وصلاحياتها جدولًا قبل التنفيذ: ماذا يرى المستخدم العادي ويفعل؟ وماذا يضيف المشرف؟ وهل توجد بيانات عامة بلا دخول؟ جدول الصلاحيات هذا يتحول إلى فحوص على الخادم واختبارات، ويمنع نمو صلاحيات عشوائي مع كل ميزة جديدة. وكل عملية حساسة — حذف، تعديل بيانات غيرك، إعدادات — تحتاج فحص صلاحية صريحًا لا مجرد إخفاء زر في الواجهة.",
        ],
        paragraphsEn: [
          "Request the framework's official solution or a trusted auth service, and refuse any code that stores passwords in plain text, hashes them with a fast general algorithm, or invents session tokens itself. Ask about: session expiry and revocation on password change, protecting login forms from repeated attempts, error messages that do not reveal whether an email is registered, and email confirmation if your account is sensitive. Those questions in your request make the model build to mature standards, not the shortest path.",
          "Define your roles and permissions as a table before implementation: what does a normal user see and do? What does an admin add? Is any data public without login? That permission table becomes server checks and tests, and prevents random permission growth with every new feature. Every sensitive operation — deleting, editing another's data, settings — needs an explicit permission check, not merely hiding a button in the frontend.",
        ],
        table: {
          headersAr: ["العنصر", "الحل الناضج", "علامة خطر ترفضها"],
          headersEn: ["Element", "Mature solution", "Danger sign to refuse"],
          rowsAr: [
            [
              "كلمات المرور",
              "تجزئة مخصصة من الإطار",
              "نص صريح أو تجزئة سريعة عامة",
            ],
            [
              "الجلسات والرموز",
              "عمر وانتهاء وإلغاء عند تغيير كلمة المرور",
              "رمز لا ينتهي ولا يُلغى أبدًا",
            ],
            [
              "استعادة كلمة المرور",
              "رابط مؤقت وحيد الاستخدام",
              "إرسال كلمة المرور القديمة بالبريد",
            ],
            [
              "الصلاحيات",
              "فحص على الخادم لكل عملية وصف",
              "إخفاء الزر في الواجهة فقط",
            ],
          ],
          rowsEn: [
            [
              "Passwords",
              "Dedicated hashing from the framework",
              "Plain text or a fast general hash",
            ],
            [
              "Sessions and tokens",
              "Lifetime, expiry, revocation on password change",
              "A token that never expires or revokes",
            ],
            [
              "Password recovery",
              "A temporary single-use link",
              "Emailing the old password",
            ],
            [
              "Permissions",
              "Server check for every operation and row",
              "Merely hiding the button in the frontend",
            ],
          ],
        },
      },
      {
        headingAr: "اختبار الصلاحيات: كن المهاجم على تطبيقك",
        headingEn: "Testing permissions: be the attacker on your own app",
        paragraphsAr: [
          "بعد التنفيذ اختبر بثلاثة حسابات: زائر بلا دخول، ومستخدم عادي، ومشرف. جرّب بحساب عادي فتح رابط بيانات مستخدم آخر بتغيير المعرف، وتنفيذ عملية مشرف مباشرة، وإرسال طلب بلا جلسة. كل محاولة يجب أن تُرفض على الخادم برسالة واضحة. هذا الاختبار اليدوي البسيط يكشف أشهر ثغرات الكود المولّد قبل أن يكشفها مستخدم حقيقي، واطلب من وكيلك تحويله إلى اختبارات آلية تبقى في المشروع.",
          "وراجع ما يظهر في الواجهة من بيانات: هل تصل إلى المتصفح حقول لا يحتاجها كحالة حسابات أخرى أو ملاحظات داخلية؟ تقليل البيانات المعروضة قاعدة أمنية وسرعة معًا. وراجع سجلات الخادم: يجب ألا تحتوي كلمات مرور أو رموزًا أبدًا. بهذه الفحوص تصبح المصادقة نظامًا تثق به لا شاشة دخول جميلة تخفي بابًا مفتوحًا.",
        ],
        paragraphsEn: [
          "After implementation, test with three accounts: a visitor with no login, a normal user, and an admin. With the normal account, try opening another user's data link by changing the id, performing an admin operation directly, and sending a request with no session. Every attempt must be rejected on the server with a clear message. That simple manual test exposes the most famous generated-code flaws before a real user does; ask your agent to turn it into automated tests that stay in the project.",
          "Review what data reaches the frontend: do fields it does not need arrive, such as other accounts' status or internal notes? Minimizing exposed data is both a security and a speed rule. And check server logs: they must never contain passwords or tokens. With these checks, authentication becomes a system you trust, not a beautiful login screen hiding an open door.",
        ],
        stepsAr: [
          "اكتب جدول الأدوار والصلاحيات قبل التنفيذ، واطلب حل مصادقة ناضجًا من الإطار أو منصة موثوقة.",
          "ارفض صراحة: كلمات مرور صريحة، رموز لا تنتهي، صلاحيات في الواجهة فقط.",
          "اختبر بثلاثة حسابات: زائر ومستخدم ومشرف، وحاول تجاوز الصلاحيات بتغيير المعرفات.",
          "اطلب تحويل اختبارات التجاوز إلى اختبارات آلية دائمة في المشروع.",
          "راجع البيانات الواصلة للمتصفح وسجلات الخادم بحثًا عن حقول زائدة أو أسرار.",
        ],
        stepsEn: [
          "Write the roles and permissions table before implementation, and request a mature auth solution from the framework or a trusted platform.",
          "Explicitly refuse: plain passwords, never-expiring tokens, frontend-only permissions.",
          "Test with three accounts — visitor, user, admin — and try bypassing permissions by changing ids.",
          "Ask for the bypass tests to become permanent automated tests in the project.",
          "Review data reaching the browser and server logs for excess fields or secrets.",
        ],
      },
      {
        headingAr: "تجربة مستخدم آمنة لا تعاقب الصادقين",
        headingEn: "A safe user experience that does not punish the honest",
        paragraphsAr: [
          "الأمن الجيد لا يعني تعذيب المستخدم: رسائل خطأ واضحة دون كشف معلومات، واستعادة كلمة مرور تعمل فعلًا وتصل بسرعة، وجلسة تبقى مدة معقولة على جهازه الشخصي، وتنبيه عند دخول من جهاز جديد إن كان الحساب حساسًا. اطلب هذه التفاصيل صراحة، فالنموذج يبني شاشة الدخول وينسى رحلة الاستعادة والانتهاء غالبًا.",
          "وفكّر في الخصوصية من البداية: اجمع أقل بيانات تحتاجها، واشرح للمستخدم لماذا، ووفّر حذف الحساب وبياناته إن جمعت بيانات شخصية. الثقة رأس مال منتجك، والمصادقة أول مكان يلمسها فيه المستخدم. واربط تعمقك بكورسات Backend وأمن تطبيقات الويب في المنصة حين يكبر تطبيقك وتزداد حساسية بياناته.",
        ],
        paragraphsEn: [
          "Good security does not mean torturing the user: clear error messages without leaking information, password recovery that actually works and arrives quickly, a session that lasts a reasonable time on a personal device, and an alert on new-device login if the account is sensitive. Request these details explicitly; the model builds the login screen and usually forgets the recovery and expiry journeys.",
          "Think about privacy from the start: collect the least data you need, explain to the user why, and provide account and data deletion if you collect personal data. Trust is your product's capital, and authentication is the first place the user touches it. Link your depth to the platform backend and web application security courses as your app grows and its data becomes more sensitive.",
        ],
      },
    ],
    pitfallsAr: [
      "اختراع نظام مصادقة أو تجزئة كلمات مرور بنفسك أو قبولها من النموذج؛ استخدم حل الإطار الناضج دائمًا.",
      "صلاحيات بإخفاء الأزرار في الواجهة فقط، فيتجاوزها أي مستخدم بطلب مباشر؛ الفحص على الخادم حتمًا.",
      "نسيان رحلات الاستعادة وانتهاء الجلسة وإلغائها؛ اختبرها كما تختبر الدخول نفسه.",
    ],
    pitfallsEn: [
      "Inventing an auth system or password hashing yourself or accepting it from the model; always use the framework's mature solution.",
      "Permissions by hiding frontend buttons only, bypassed by any direct request; checks belong on the server, without exception.",
      "Forgetting recovery, session expiry, and revocation journeys; test them as you test login itself.",
    ],
    takeawaysAr: [
      "المصادقة من أنت، والتفويض ما يحق لك؛ وكلاهما يُفحص على الخادم لكل عملية وصف بيانات.",
      "لا تخترع مصادقة: حل ناضج من الإطار، كلمات مرور مجزأة مخصصًا، جلسات تنتهي وتُلغى.",
      "جدول أدوار وصلاحيات قبل التنفيذ، واختبار تجاوز بثلاثة حسابات يتحول لاختبارات آلية.",
      "أقل بيانات، ورسائل لا تكشف، واستعادة تعمل، وحذف حساب متاح: ثقة المستخدم تبدأ هنا.",
    ],
    takeawaysEn: [
      "Authentication is who you are, authorization is what you may do; both are checked on the server for every operation and data row.",
      "Never invent authentication: a mature framework solution, dedicated password hashing, sessions that expire and revoke.",
      "A roles and permissions table before implementation, and bypass testing with three accounts turned into automated tests.",
      "Least data, non-revealing messages, working recovery, available account deletion: user trust starts here.",
    ],
  },
  "debugging-testing-review": {
    explanationAr: [
      "الكود المولّد يبدو مقنعًا حتى وهو خاطئ: أسماء جميلة وتعليقات واثقة قد تخفي منطقًا مكسورًا أو حالة حدّية منسية. لذلك الفحص والاختبار ومراجعة الكود ليست مرحلة أخيرة بل عادة كل مهمة. في هذا الدرس تتعلم دورة تصحيح منضبطة: إعادة إنتاج الخطأ، وعزله، ووصفه بدقة للوكيل، وإصلاحه بأصغر تغيير، وإثبات الإصلاح باختبار يبقى. وتراجع الكود المولّد بأسئلة ثابتة بدل قراءته كرواية.",
      "الاختبارات الآلية شبكتك: اختبار وحدة لمنطق صغير، واختبار تكامل لنقطة API، واختبار رحلة مستخدم كاملة للمسارات الحرجة. لست مطالبًا بتغطية كل شيء، بل بحماية ما يكسر منتجك إن تعطل: الدخول، والحفظ، والدفع إن وجد، وصلاحيات البيانات. كل خطأ يصلح بلا اختبار سيعود يومًا؛ وكل اختبار تكتبه اليوم يشتري لك جرأة تغيير الغد.",
    ],
    explanationEn: [
      "Generated code looks convincing even when wrong: beautiful names and confident comments can hide broken logic or a forgotten edge case. So debugging, testing, and code review are not a final phase but a habit for every task. In this lesson you learn a disciplined debugging cycle: reproduce the bug, isolate it, describe it precisely to the agent, fix it with the smallest change, and prove the fix with a test that stays. And you review generated code with fixed questions instead of reading it like a novel.",
      "Automated tests are your net: a unit test for small logic, an integration test for an API endpoint, and a full user-journey test for critical paths. You are not required to cover everything, only to protect what breaks your product if it fails: login, saving, payment if present, and data permissions. Every bug fixed without a test returns one day; every test you write today buys tomorrow's courage to change.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "عندي خطأ: [ماذا فعلت، ماذا توقعت، ماذا حدث فعلًا، ورسالة الخطأ حرفيًا]. أولًا أعد إنتاج الخطأ واعزل سببه واشرحه لي قبل أي إصلاح. ثم أصلحه بأصغر تغيير ممكن، وأضف اختبارًا آليًا كان سيفشل قبل الإصلاح وينجح بعده، وشغّل الاختبارات كلها واعرض النتائج. لا تغيّر سلوكًا آخر.",
      textEn:
        "I have a bug: [what I did, what I expected, what actually happened, and the exact error message]. First reproduce the bug, isolate its cause, and explain it to me before any fix. Then fix it with the smallest possible change, add an automated test that would have failed before the fix and passes after, run all tests, and show results. Do not change any other behavior.",
    },
    sections: [
      {
        headingAr: "دورة التصحيح المنضبطة مع الوكيل",
        headingEn: "The disciplined debugging cycle with the agent",
        paragraphsAr: [
          "وصف الخطأ الجيد نصف الإصلاح: خطوات إعادة إنتاج مرقمة، والمتوقع مقابل الفعلي، ورسالة الخطأ حرفيًا، ومتى بدأ يظهر وآخر تغيير قبله. «لا يعمل» تجعل النموذج يخمن ويصلح عشوائيًا فيكسر غيره. واطلب إعادة الإنتاج والعزل والشرح قبل الإصلاح؛ وكيل يشرح السبب بدقة غالبًا يصلح مرة واحدة، ووكيل يقفز للحل يراكم إصلاحات فوق تخمينات.",
          "ثم أصغر إصلاح ممكن، واختبار يثبته، وتشغيل الاختبارات كلها لا الجديد فقط، لأن إصلاحًا يكسر ميزة أخرى ليس إصلاحًا. وراجع فرق التغيير: هل مسّ الإصلاح ملفات لا علاقة لها؟ هل تغير سلوك لم تطلبه؟ هذه الدورة — إعادة إنتاج، عزل، شرح، إصلاح صغير، اختبار، مراجعة — هي ما يميز من يدير وكيلًا كمهندس أول عمن يطارد أخطاءه.",
        ],
        paragraphsEn: [
          "A good bug description is half the fix: numbered reproduction steps, expected versus actual, the exact error message, when it started, and the last change before it. «It does not work» makes the model guess and patch randomly, breaking other things. Ask for reproduction, isolation, and explanation before the fix; an agent that explains the cause precisely usually fixes once, while one that jumps to a solution stacks patches over guesses.",
          "Then the smallest possible fix, a test proving it, and running all tests, not only the new one, because a fix that breaks another feature is not a fix. Review the diff: did the fix touch unrelated files? Did unrequested behavior change? That cycle — reproduce, isolate, explain, small fix, test, review — is what distinguishes managing an agent like a senior engineer from chasing its bugs.",
        ],
        table: {
          headersAr: ["الخطوة", "ماذا تطلب؟", "دليل إتمامها"],
          headersEn: ["Step", "What to ask", "Evidence of completion"],
          rowsAr: [
            [
              "إعادة إنتاج",
              "خطوات مرقمة تظهر الخطأ كل مرة",
              "الخطأ يظهر بثبات قبل الإصلاح",
            ],
            ["عزل وشرح", "السبب الجذري بلغة بسيطة", "شرح يربط السبب بالأعراض"],
            ["إصلاح صغير", "أصغر تغيير يعالج السبب", "فرق تغيير محدود ومراجع"],
            [
              "اختبار مثبت",
              "اختبار يفشل قبل وينجح بعد",
              "نتائج اختبارات معروضة كلها",
            ],
          ],
          rowsEn: [
            [
              "Reproduce",
              "Numbered steps showing the bug every time",
              "The bug appears reliably before the fix",
            ],
            [
              "Isolate and explain",
              "The root cause in simple language",
              "An explanation tying cause to symptoms",
            ],
            [
              "Small fix",
              "The smallest change addressing the cause",
              "A limited, reviewed diff",
            ],
            [
              "Proving test",
              "A test failing before, passing after",
              "All test results shown",
            ],
          ],
        },
      },
      {
        headingAr: "مراجعة الكود المولّد بأسئلة ثابتة",
        headingEn: "Reviewing generated code with fixed questions",
        paragraphsAr: [
          "لا تقرأ الكود المولّد سطرًا سطرًا كأنه امتحان؛ راجعه بقائمة أسئلة: هل يفعل ما طلبت فقط أم أضاف سلوكًا خفيًا؟ هل يتحقق من المدخلات والصلاحيات على الخادم؟ هل يعالج الأخطاء برسائل مفهومة أم يبتلعها صامتًا؟ هل توجد أسرار أو بيانات زائدة تصل للمتصفح؟ هل الأسماء واضحة والتكرار قليل؟ هل توجد مكتبة جديدة وما مبررها؟ إجابة أي سؤال بـ«لا أعرف» تعني سؤالًا للوكيل قبل الاعتماد.",
          "واطلب من وكيل ثانٍ أو جلسة جديدة مراجعة عمل الأولى بعين ناقدة، فالنموذج يدافع عن كوده في سياقه ويكشف عيوبه في سياق جديد. هذه المراجعة المتبادلة بذرة العمل متعدد الوكلاء لاحقًا. وتذكّر أن التعليقات الواثقة في الكود المولّد ليست دليل صحة؛ الدليل اختبار ناجح وسلوك تراه بنفسك.",
        ],
        paragraphsEn: [
          "Do not read generated code line by line like an exam; review it with a question list: does it do only what I asked, or add hidden behavior? Does it validate inputs and permissions on the server? Does it handle errors with understandable messages or swallow them silently? Are there secrets or excess data reaching the browser? Are names clear and duplication low? Is there a new library and what justifies it? Answering any question with «I do not know» means a question for the agent before approval.",
          "Ask a second agent or a fresh session to review the first one's work critically; a model defends its code in its own context and exposes its flaws in a new one. That mutual review is the seed of multi-agent work later. And remember confident comments in generated code are not evidence of correctness; evidence is a passing test and behavior you see yourself.",
        ],
        stepsAr: [
          "لكل مهمة: اطلب اختبارًا للسلوك الجديد وتشغيل الاختبارات كلها وعرض النتائج قبل الاعتماد.",
          "راجع الفرق بقائمة الأسئلة الثابتة، واسأل الوكيل عن كل «لا أعرف» قبل الدمج.",
          "عند خطأ: صف إعادة الإنتاج والمتوقع والفعلي ورسالة الخطأ حرفيًا، واطلب العزل والشرح أولًا.",
          "أصلح بأصغر تغيير مع اختبار كان سيفشل قبل الإصلاح، وراجع أن لا سلوك آخر تغير.",
          "اطلب مراجعة نقدية من جلسة جديدة للمهام الحساسة كالمصادقة والدفع والبيانات.",
        ],
        stepsEn: [
          "For every task: ask for a test of the new behavior, run all tests, and show results before approval.",
          "Review the diff with the fixed question list, and ask the agent about every «I do not know» before merging.",
          "On a bug: describe reproduction, expected, actual, and the exact error; ask for isolation and explanation first.",
          "Fix with the smallest change plus a test that would have failed before, and verify no other behavior changed.",
          "Ask a fresh session for critical review of sensitive tasks such as auth, payment, and data.",
        ],
      },
      {
        headingAr: "اختبارات تحمي المنتج لا تستعرض التغطية",
        headingEn: "Tests that protect the product, not show off coverage",
        paragraphsAr: [
          "ابدأ بالمسارات الحرجة: تسجيل ودخول، إنشاء البيانات وحفظها، صلاحيات لا تتجاوز، ورحلة الشراء أو الحجز كاملة إن وجدت. اختبار رحلة واحدة حقيقية يحمي أكثر من عشرين اختبارًا لتفاصيل تافهة. وكل خطأ يصلك من مستخدم يتحول إلى اختبار قبل إصلاحه، فتتحول أخطاء الماضي إلى حراس دائمين.",
          "وشغّل الاختبارات تلقائيًا عند كل طلب دمج إن أتاحت منصتك ذلك، فلا يعتمد الانضباط على ذاكرتك. وحين يفشل اختبار، لا تحذفه لتخضر النتائج؛ الفشل رسالة إما أن الكود كسر أو أن الاختبار يحتاج تحديثًا واعيًا، والتمييز بينهما قرارك بعد فهم السبب. بهذا تصبح الاختبارات ذاكرة منتجك التنفيذية.",
        ],
        paragraphsEn: [
          "Start with critical paths: registration and login, creating and saving data, permissions that cannot be bypassed, and the full purchase or booking journey if present. One real journey test protects more than twenty tests of trivial details. Every bug reported by a user becomes a test before its fix, turning past bugs into permanent guards.",
          "Run tests automatically on every pull request if your platform allows, so discipline does not depend on your memory. When a test fails, never delete it to make results green; failure is a message that either the code broke or the test needs a conscious update, and distinguishing them is your decision after understanding the cause. That makes tests your product's executable memory.",
        ],
      },
    ],
    pitfallsAr: [
      "وصف خطأ بـ«لا يعمل» فيخمن النموذج ويكسر غيره؛ صف إعادة الإنتاج والمتوقع والفعلي حرفيًا.",
      "قبول إصلاح بلا اختبار مثبت ولا تشغيل الاختبارات كلها؛ خطأ بلا اختبار سيعود حتمًا.",
      "الثقة بتعليقات الكود الواثقة بدل الدليل؛ الدليل اختبار ناجح وسلوك تراه بنفسك.",
    ],
    pitfallsEn: [
      "Describing a bug as «it does not work», so the model guesses and breaks other things; describe reproduction, expected, and actual exactly.",
      "Accepting a fix with no proving test and without running all tests; a bug without a test will surely return.",
      "Trusting confident code comments instead of evidence; evidence is a passing test and behavior you see yourself.",
    ],
    takeawaysAr: [
      "دورة التصحيح: إعادة إنتاج، عزل وشرح، أصغر إصلاح، اختبار مثبت، تشغيل الكل، مراجعة الفرق.",
      "راجع الكود المولّد بأسئلة ثابتة عن السلوك الخفي والصلاحيات والأخطاء والأسرار والمكتبات.",
      "اختبارات للمسارات الحرجة أولًا، وكل خطأ مستخدم يتحول إلى اختبار دائم.",
      "مراجعة جلسة جديدة لعمل الأولى تكشف ما يدافع عنه سياقها الأصلي.",
    ],
    takeawaysEn: [
      "The debugging cycle: reproduce, isolate and explain, smallest fix, proving test, run all, review the diff.",
      "Review generated code with fixed questions about hidden behavior, permissions, errors, secrets, and libraries.",
      "Tests for critical paths first, and every user-reported bug becomes a permanent test.",
      "A fresh session reviewing the first one's work exposes what its original context defends.",
    ],
  },
  "security-generated-code": {
    explanationAr: [
      "الكود المولّد يرث أخطاء البشر الشائعة ويضيف ثقة زائدة: حقن قواعد بيانات، وثغرات XSS، وصلاحيات ناقصة، وأسرار مكشوفة، ومكتبات قديمة أو مخترعة، ورفع ملفات بلا فحص. الأمن في فايب كودينج ليس مرحلة أخيرة ولا إضافة تجميلية؛ هو قائمة فحص ترافق كل ميزة، خاصة ما يمس الحسابات والبيانات والدفع. هذا الدرس يعلمك أشهر ثغرات الكود المولّد وكيف تطلب إغلاقها وتتحقق منه، ويرتبط بكورس أمن تطبيقات الويب في المنصة للتعمق.",
      "القاعدة الأم: لا تثق بأي مدخل من المستخدم، وامنح أقل صلاحية، وقلل سطح الهجوم، وافترض أن كل ما يصل للمتصفح مكشوف. النموذج يستطيع كتابة كود آمن إن طلبت بمعايير صريحة ومراجعة أمنية منفصلة، لكنه لن يفعل تلقائيًا بثبات. مسؤولية الأمن عليك أنت صاحب المنتج، والقانون والمستخدم لا يعذرانك بأن وكيلًا كتب الكود.",
    ],
    explanationEn: [
      "Generated code inherits common human mistakes and adds excess confidence: database injection, XSS flaws, missing permissions, exposed secrets, outdated or invented libraries, and file uploads without checks. Security in vibe coding is not a final phase or a cosmetic addition; it is a checklist accompanying every feature, especially anything touching accounts, data, and payment. This lesson teaches the most famous generated-code vulnerabilities and how to request and verify their closure, linked to the platform web application security course for depth.",
      "The mother rule: trust no user input, grant least privilege, minimize attack surface, and assume everything reaching the browser is exposed. The model can write secure code if you request explicit standards and a separate security review, but it will not do so reliably on its own. Security responsibility is yours as the product owner; neither law nor users excuse you because an agent wrote the code.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "راجع هذا التغيير أمنيًا فقط دون تعديل: ابحث عن حقن قواعد بيانات، XSS، صلاحيات ناقصة أو تجاوز ملكية بيانات، أسرار مكشوفة، رفع ملفات بلا فحص، ومكتبات جديدة أو قديمة. لكل ملاحظة: الخطورة، ومثال استغلال آمن على بيئة اختبار، والإصلاح المقترح. لا تصلح شيئًا قبل أن أراجع القائمة وأوافق.",
      textEn:
        "Review this change for security only, without modifying: look for database injection, XSS, missing permissions or data-ownership bypass, exposed secrets, unchecked file uploads, and new or outdated libraries. For each finding: severity, a safe exploitation example on a test environment, and the proposed fix. Fix nothing before I review the list and approve.",
    },
    sections: [
      {
        headingAr: "أشهر ثغرات الكود المولّد وكيف تُغلق",
        headingEn: "The most famous generated-code flaws and how they close",
        paragraphsAr: [
          "حقن SQL يحدث حين يُلصق مدخل المستخدم في استعلام قاعدة البيانات نصًا، وعلاجه الاستعلامات المُعلمة (Parameterized) التي يوفرها الإطار أو ORM. وXSS حين يُعرض مدخل مستخدم في صفحة غيره دون ترميز آمن، وعلاجه الترميز الافتراضي في أطر الواجهة وعدم تجاوزه. وتجاوز الملكية حين يرى مستخدم بيانات غيره بتغيير معرف، وعلاجه فحص المالك على الخادم لكل صف. هذه الثلاثة وحدها تغلق معظم اختراقات التطبيقات الصغيرة.",
          "وتضاف: أسرار في الكود أو الواجهة، ورفع ملفات يقبل أي نوع وحجم فيُستغل للتخزين أو التنفيذ، ونقاط API بلا حد لمعدل الطلبات فتُستنزف أو تُخمن كلمات المرور، ومكتبات يخترع النموذج أسماءها أو يقترح نسخًا قديمة مثقوبة. اطلب فحص كل بند صراحة في مراجعة أمنية منفصلة عن مراجعة الميزة، فعين الأمن تبحث عن الشر لا عن الوظيفة.",
        ],
        paragraphsEn: [
          "SQL injection happens when user input is pasted as text into a database query; its cure is parameterized queries provided by the framework or ORM. XSS happens when one user's input is displayed in another's page without safe encoding; its cure is the frontend framework's default encoding, never bypassed. Ownership bypass happens when a user sees another's data by changing an id; its cure is checking the owner on the server for every row. Those three alone close most small-app breaches.",
          "Add: secrets in code or frontend, file uploads accepting any type and size and thus abused for storage or execution, API endpoints with no rate limit so they get drained or passwords guessed, and libraries whose names the model invents or whose old vulnerable versions it suggests. Request each item explicitly in a security review separate from feature review; the security eye hunts for evil, not function.",
        ],
        table: {
          headersAr: [
            "الثغرة",
            "كيف تظهر في كود مولّد؟",
            "الإغلاق الذي تطلبه وتتحقق منه",
          ],
          headersEn: [
            "Flaw",
            "How it appears in generated code",
            "Closure to request and verify",
          ],
          rowsAr: [
            [
              "حقن SQL",
              "لصق مدخل المستخدم في الاستعلام",
              "استعلامات مُعلمة عبر الإطار/ORM فقط",
            ],
            [
              "XSS",
              "عرض مدخل مستخدم دون ترميز",
              "ترميز افتراضي وعدم تجاوزه أبدًا",
            ],
            [
              "تجاوز الملكية",
              "بيانات غيرك بتغيير المعرف",
              "فحص مالك كل صف على الخادم",
            ],
            [
              "أسرار مكشوفة",
              "مفاتيح في الكود أو حزمة الواجهة",
              "متغيرات بيئة خادمية وفحص الحزمة",
            ],
            [
              "رفع ملفات",
              "قبول أي نوع وحجم",
              "قائمة أنواع وحجم أقصى وتخزين آمن",
            ],
            [
              "مكتبات",
              "أسماء مخترعة أو نسخ قديمة",
              "تحقق من وجودها وحداثتها قبل الإضافة",
            ],
          ],
          rowsEn: [
            [
              "SQL injection",
              "User input pasted into the query",
              "Parameterized queries via framework/ORM only",
            ],
            [
              "XSS",
              "User input displayed without encoding",
              "Default encoding, never bypassed",
            ],
            [
              "Ownership bypass",
              "Another's data by changing the id",
              "Owner check per row on the server",
            ],
            [
              "Exposed secrets",
              "Keys in code or the frontend bundle",
              "Server environment variables and bundle scan",
            ],
            [
              "File uploads",
              "Any type and size accepted",
              "Type allowlist, max size, safe storage",
            ],
            [
              "Libraries",
              "Invented names or old versions",
              "Verify existence and freshness before adding",
            ],
          ],
        },
      },
      {
        headingAr: "مراجعة أمنية منفصلة واختبار اختراق آمن",
        headingEn: "A separate security review and safe penetration testing",
        paragraphsAr: [
          "اجعل لكل ميزة حساسة مراجعتين: مراجعة وظيفة تسأل هل تعمل؟ ومراجعة أمن تسأل كيف تُستغل؟ اطلب الثانية من جلسة جديدة بقائمة الثغرات أعلاه، مع خطورة كل ملاحظة وإصلاحها المقترح، ووافق على الإصلاحات واحدًا واحدًا مع اختبارات تثبت الإغلاق. واختبر بنفسك على بيئة اختبار بحساباتك: تجاوز ملكية، ومدخلات خبيثة في النماذج، ورفع ملف مرفوض النوع. الاختبار على تطبيقك وبياناتك فقط، لا على أنظمة غيرك أبدًا.",
          "وحدّث مكتباتك دوريًا وراجع تنبيهات منصتك الأمنية، فثغرة مكتشفة في مكتبة تستخدمها تصبح ثغرتك إن أهملتها. واحتفظ بنسخ احتياطية وخطة استجابة بسيطة: كيف توقف الخدمة؟ وكيف تلغي مفاتيح مسربة؟ وكيف تخبر مستخدميك بصدق؟ خطة مكتوبة قبل الحادثة أرخص بكثير من ارتجال أثناءها.",
        ],
        paragraphsEn: [
          "Give every sensitive feature two reviews: a function review asking does it work, and a security review asking how is it exploited? Request the second from a fresh session with the flaw list above, each finding's severity and proposed fix, and approve fixes one by one with tests proving closure. Test yourself on a test environment with your own accounts: ownership bypass, malicious form inputs, uploading a rejected file type. Test only on your own app and data, never on others' systems.",
          "Update your libraries periodically and review your platform's security alerts; a discovered flaw in a library you use becomes your flaw if you neglect it. Keep backups and a simple response plan: how do you stop the service, revoke leaked keys, and tell your users honestly? A plan written before an incident is far cheaper than improvising during one.",
        ],
        stepsAr: [
          "لكل ميزة حساسة: مراجعة وظيفة ومراجعة أمن منفصلة من جلسة جديدة بقائمة الثغرات الست.",
          "وافق على إصلاحات الأمن واحدًا واحدًا، واطلب اختبارًا يثبت إغلاق كل ثغرة.",
          "اختبر بنفسك على بيئة اختبار وحساباتك فقط: ملكية ومدخلات ورفع ملفات مرفوضة.",
          "راجع المكتبات والتنبيهات الأمنية دوريًا وحدّث ما يحتاج تحديثًا بأصغر تغيير مختبر.",
          "اكتب خطة استجابة قصيرة: إيقاف خدمة وإلغاء مفاتيح وإخبار مستخدمين ونسخ احتياطية.",
        ],
        stepsEn: [
          "For every sensitive feature: a function review and a separate security review from a fresh session with the six-flaw list.",
          "Approve security fixes one by one, and ask for a test proving each flaw is closed.",
          "Test yourself on a test environment with your accounts only: ownership, inputs, rejected uploads.",
          "Review libraries and security alerts periodically and update what needs it with the smallest tested change.",
          "Write a short response plan: stop service, revoke keys, inform users, backups.",
        ],
      },
      {
        headingAr: "حدود صادقة: متى تحتاج خبير أمن؟",
        headingEn: "Honest limits: when do you need a security expert?",
        paragraphsAr: [
          "فايب كودينج المسؤول يكفي لنموذج أولي ومنتج صغير ببيانات محدودة الحساسية مع قائمة الفحص هذه. لكن مدفوعات مباشرة، أو بيانات صحية أو مالية حساسة، أو أعداد مستخدمين كبيرة، ترفع المخاطرة إلى مستوى يستحق مراجعة خبير أمن بشري واختبار اختراق مهنيًا قبل الإطلاق. معرفة هذا الحد وحده علامة احتراف، وتجاهله مقامرة بسمعتك وبيانات مستخدميك.",
          "وتعمق في كورس أمن تطبيقات الويب في المنصة لتفهم عائلات الثغرات ودفاعاتها بعمق، واربط كل درس فيه بميزة في تطبيقك. الأمن مهارة تتراكم بالمراجعات المتكررة، وكل قائمة فحص تطبقها اليوم تجعل طلباتك القادمة أكثر أمانًا تلقائيًا لأنك ستكتبها في تعليمات وكيلك الدائمة.",
        ],
        paragraphsEn: [
          "Responsible vibe coding suffices for a prototype and a small product with limited-sensitivity data, with this checklist. But direct payments, sensitive health or financial data, or large user numbers raise the risk to a level deserving a human security expert's review and professional penetration testing before launch. Knowing that limit alone is a sign of professionalism; ignoring it gambles with your reputation and your users' data.",
          "Go deeper in the platform web application security course to understand flaw families and their defenses in depth, linking each lesson to a feature in your app. Security is a skill accumulated through repeated reviews, and every checklist you apply today makes your future requests safer automatically because you will write it into your agent's permanent instructions.",
        ],
      },
    ],
    pitfallsAr: [
      "اعتبار الأمن مرحلة أخيرة بعد الإطلاق؛ قائمة الفحص ترافق كل ميزة حساسة منذ تصميمها.",
      "الثقة بأن النموذج كتب كودًا آمنًا تلقائيًا؛ اطلب مراجعة أمن منفصلة واختبر الإغلاق بنفسك.",
      "تجاوز حد المخاطرة بمدفوعات أو بيانات حساسة دون خبير بشري؛ اعرف متى تستدعي محترفًا.",
    ],
    pitfallsEn: [
      "Treating security as a final phase after launch; the checklist accompanies every sensitive feature from its design.",
      "Trusting that the model wrote secure code automatically; request a separate security review and test closure yourself.",
      "Exceeding the risk limit with payments or sensitive data without a human expert; know when to call a professional.",
    ],
    takeawaysAr: [
      "أشهر ثغرات الكود المولّد: حقن وXSS وتجاوز ملكية وأسرار ورفع ملفات ومكتبات مخترعة أو قديمة.",
      "لا تثق بمدخل، أقل صلاحية، أصغر سطح هجوم، وكل ما في المتصفح مكشوف.",
      "مراجعة أمن منفصلة من جلسة جديدة لكل ميزة حساسة، وإصلاحات باختبارات إغلاق.",
      "مدفوعات وبيانات حساسة وحجم كبير تستحق خبير أمن بشريًا قبل الإطلاق.",
    ],
    takeawaysEn: [
      "The most famous generated-code flaws: injection, XSS, ownership bypass, secrets, file uploads, invented or old libraries.",
      "Trust no input, least privilege, smallest attack surface, and everything in the browser is exposed.",
      "A separate security review from a fresh session for every sensitive feature, fixes with closure tests.",
      "Payments, sensitive data, and large scale deserve a human security expert before launch.",
    ],
  },

  "refactoring-maintainability": {
    explanationAr: [
      "إعادة الهيكلة (Refactoring) تحسين بنية الكود الداخلية دون تغيير سلوكه الظاهر: تفكيك ملف ضخم، وتوحيد تكرار، وتسمية أوضح، وفصل مسؤوليات مختلطة. مشاريع فايب كودينج تتراكم فيها الفوضى بسرعة خاصة لأن كل طلب يضيف طبقة فوق سابقتها، حتى يصبح كل تعديل صغير مغامرة تكسر شيئًا بعيدًا. إعادة الهيكلة المنتظمة الصغيرة هي ما يبقي مشروعك قابلًا للنمو بدل أن يختنق بنجاحه الأول.",
      "القاعدة الذهبية: لا إعادة هيكلة بلا اختبارات تحمي السلوك، ولا خلط بين إعادة هيكلة وميزة جديدة في تغيير واحد. خطوات صغيرة، واختبارات خضراء بعد كل خطوة، وفرع منفصل ومراجعة فرق. في هذا الدرس تشخص دينك التقني (Technical Debt) مع وكيلك، وتخطط سداده بأولويات، وتنفذ إعادة هيكلة آمنة واحدة كاملة.",
    ],
    explanationEn: [
      "Refactoring improves code's internal structure without changing its visible behavior: splitting a huge file, unifying duplication, clearer naming, separating mixed responsibilities. Vibe-coding projects accumulate mess especially fast because each request adds a layer over the previous, until every small edit becomes an adventure that breaks something distant. Regular small refactoring is what keeps your project able to grow instead of choking on its first success.",
      "The golden rule: no refactoring without tests protecting behavior, and never mix refactoring with a new feature in one change. Small steps, green tests after each step, a separate branch, and diff review. In this lesson you diagnose your technical debt with your agent, plan repaying it by priority, and execute one complete safe refactoring.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "شخّص الدين التقني في مشروعي دون تعديل: أكبر الملفات، التكرار، المسؤوليات المختلطة، والأسماء الغامضة، مرتبة بأثرها على سرعة التعديل وخطر الكسر. ثم اقترح خطة إعادة هيكلة بخطوات صغيرة كل منها تحافظ على السلوك وتثبتها الاختبارات. لا تنفذ قبل موافقتي على الخطة.",
      textEn:
        "Diagnose the technical debt in my project without modifying: the largest files, duplication, mixed responsibilities, and vague names, ordered by impact on edit speed and breakage risk. Then propose a refactoring plan in small steps, each preserving behavior and proven by tests. Do not implement before I approve the plan.",
    },
    sections: [
      {
        headingAr: "تشخيص الدين التقني وترتيب أولوياته",
        headingEn: "Diagnosing technical debt and prioritizing it",
        paragraphsAr: [
          "علامات الدين واضحة: ملف واحد يفعل كل شيء، ونفس المنطق مكرر في ثلاثة مواضع يتغير أحدها وينسى الباقي، وأسماء لا تشرح نفسها، وميزة تخاف لمسها. اطلب تشخيصًا مرتبًا بالأثر لا بالحجم فقط: ما الذي يبطئ كل تعديل؟ وما الذي يكسر غالبًا؟ الدين في مسار تعديلاتك اليومية يُسدد أولًا، والدين في ركن نادر اللمس قد ينتظر بلا ضرر.",
          "ووثّق قراراتك المعمارية القصيرة: لماذا اخترنا هذه البنية؟ وما البديل المرفوض؟ سجل قرارات من سطرين لكل قرار يمنع وكيلًا جديدًا من هدم اختيار مقصود ظنًا أنه خطأ. هذا التوثيق جزء من ذاكرة المشروع مع المواصفة وتعليمات الوكيل، وسيخدم العمل متعدد الوكلاء في الدرس التالي.",
        ],
        paragraphsEn: [
          "Debt signs are clear: one file doing everything, the same logic duplicated in three places where one changes and the rest are forgotten, names that do not explain themselves, a feature you fear touching. Ask for a diagnosis ordered by impact, not size alone: what slows every edit? What breaks often? Debt in your daily edit path is repaid first; debt in a rarely touched corner can wait harmlessly.",
          "Document your short architectural decisions: why did we choose this structure, and what alternative was rejected? A two-line decision record prevents a new agent from demolishing a deliberate choice thinking it a mistake. That documentation is part of project memory alongside the spec and agent instructions, and serves multi-agent work in the next lesson.",
        ],
        table: {
          headersAr: ["علامة دين", "خطرها", "إعادة هيكلة آمنة"],
          headersEn: ["Debt sign", "Its risk", "Safe refactoring"],
          rowsAr: [
            [
              "ملف ضخم متعدد المسؤوليات",
              "كل تعديل يمس كل شيء",
              "فصل مسؤولية واحدة في كل خطوة مختبرة",
            ],
            [
              "منطق مكرر في مواضع",
              "إصلاح ينسى نسخة فيبقى خطأ",
              "توحيد في دالة/مكون واحد مع اختبارات",
            ],
            [
              "أسماء غامضة",
              "فهم بطيء وأخطاء طلبات",
              "إعادة تسمية شاملة بأداة آمنة ومراجعة",
            ],
            [
              "ميزة تخاف لمسها",
              "تجميد منتجك خوفًا",
              "اختبارات حماية أولًا ثم تحسين تدريجي",
            ],
          ],
          rowsEn: [
            [
              "Huge multi-responsibility file",
              "Every edit touches everything",
              "Separate one responsibility per tested step",
            ],
            [
              "Logic duplicated in places",
              "A fix forgets a copy, bug remains",
              "Unify into one function/component with tests",
            ],
            [
              "Vague names",
              "Slow understanding, request errors",
              "Safe tool-assisted rename with review",
            ],
            [
              "A feature you fear touching",
              "Your product freezes from fear",
              "Protective tests first, then gradual improvement",
            ],
          ],
        },
      },
      {
        headingAr: "تنفيذ آمن: اختبارات أولًا وخطوات صغيرة",
        headingEn: "Safe execution: tests first and small steps",
        paragraphsAr: [
          "قبل لمس البنية، تأكد أن اختبارات المسارات المتأثرة موجودة وخضراء؛ إن غابت، كتابتها هي الخطوة الأولى لا عائقًا. ثم خطوة إعادة هيكلة واحدة: انقل مسؤولية، أو وحّد تكرارًا، أو أعد تسمية، وشغّل الاختبارات، وراجع الفرق، واحفظ لقطة. تكرار خطوات صغيرة مثبتة أسرع فعليًا من إعادة كتابة كبيرة تنهار في منتصفها وتتركك بين بنيتين.",
          "وارفض إعادة الكتابة الكاملة (Rewrite) إلا لسبب قاهر موثق؛ فهي تمحو دروسًا مخفية في الكود القديم عن حالات حدّية اكتُشفت بالتجربة، وتؤجل منتجك شهورًا. التحسين التدريجي داخل بنية تعمل يتفوق غالبًا على بداية نظيفة متخيلة. واسأل وكيلك دائمًا: ما أصغر خطوة تحسن هذا دون تغيير سلوك؟",
        ],
        paragraphsEn: [
          "Before touching structure, confirm tests for the affected paths exist and are green; if absent, writing them is step one, not an obstacle. Then one refactoring step: move a responsibility, unify duplication, or rename, run tests, review the diff, save a snapshot. Repeating small proven steps is actually faster than a big rewrite collapsing halfway and leaving you between two structures.",
          "Refuse a full rewrite except for a documented compelling reason; it erases hidden lessons in old code about edge cases discovered by experience, and postpones your product for months. Gradual improvement inside a working structure usually beats an imagined clean start. Always ask your agent: what is the smallest step improving this without changing behavior?",
        ],
        stepsAr: [
          "اطلب تشخيص دين مرتبًا بالأثر على سرعة التعديل وخطر الكسر، دون أي تعديل بعد.",
          "اختر دينًا واحدًا في مسار تعديلاتك اليومية، وتأكد أن اختبارات حمايته موجودة وخضراء.",
          "نفّذ خطوة إعادة هيكلة واحدة صغيرة على فرع، وشغّل الاختبارات كلها وراجع الفرق.",
          "احفظ لقطة برسالة تشرح التحسين، وكرر خطوة بعد خطوة بدل إعادة كتابة كبيرة.",
          "وثّق أي قرار معماري اتخذته بسطرين: الاختيار وسببه والبديل المرفوض.",
        ],
        stepsEn: [
          "Ask for a debt diagnosis ordered by impact on edit speed and breakage risk, with no modification yet.",
          "Pick one debt item in your daily edit path and confirm its protective tests exist and are green.",
          "Execute one small refactoring step on a branch, run all tests, and review the diff.",
          "Save a snapshot with a message explaining the improvement, and repeat step by step instead of a big rewrite.",
          "Document any architectural decision in two lines: the choice, its reason, and the rejected alternative.",
        ],
      },
      {
        headingAr: "قابلية صيانة تُبنى في كل طلب لا تُستدرك",
        headingEn:
          "Maintainability built into every request, not caught up later",
        paragraphsAr: [
          "أرخص إعادة هيكلة هي التي لا تحتاجها: اكتب في تعليمات وكيلك الدائمة قواعد بنية واضحة — فصل طبقات، وحد لحجم الملفات، وتسمية واصفة، وعدم تكرار منطق، واختبار لكل ميزة. عندها يولد الكود الجديد نظيفًا غالبًا، وتصبح إعادة الهيكلة صيانة دورية خفيفة لا عملية إنقاذ. راجع هذه القواعد كلما لاحظت نمط فوضى يتكرر.",
          "وقس نجاحك بزمن التعديل الآمن: كم يستغرق تغيير بسيط من الطلب إلى النشر المختبر؟ إن كان يتناقص أو ثابتًا مع نمو المشروع، فبنيتك صحية. وإن كان يتضاعف، فالدين يتراكم أسرع من سداده ووقت خطة صريحة. هذا المقياس البسيط يحول الصيانة من شعور غامض إلى قرار إداري واضح.",
        ],
        paragraphsEn: [
          "The cheapest refactoring is the one you never need: write clear structure rules into your agent's permanent instructions — layer separation, a file-size limit, descriptive naming, no duplicated logic, a test per feature. Then new code is usually born clean, and refactoring becomes light periodic maintenance, not a rescue operation. Review those rules whenever you notice a repeating mess pattern.",
          "Measure success by safe-edit time: how long does a simple change take from request to tested deployment? If it shrinks or stays flat as the project grows, your structure is healthy. If it multiplies, debt accumulates faster than repayment and it is time for an explicit plan. That simple metric turns maintenance from a vague feeling into a clear management decision.",
        ],
      },
    ],
    pitfallsAr: [
      "خلط إعادة هيكلة وميزة جديدة في تغيير واحد، فلا تعرف مصدر أي كسر؛ افصلهما دائمًا.",
      "إعادة هيكلة بلا اختبارات حماية، فتغير السلوك صامتًا؛ الاختبارات الخضراء قبل وبعد كل خطوة.",
      "إعادة كتابة كاملة حماسية تمحو دروس الكود القديم؛ تحسين تدريجي مثبت يتفوق غالبًا.",
    ],
    pitfallsEn: [
      "Mixing refactoring and a new feature in one change, so you cannot tell the source of any breakage; always separate them.",
      "Refactoring without protective tests, silently changing behavior; green tests before and after every step.",
      "An enthusiastic full rewrite erasing old code's lessons; gradual proven improvement usually wins.",
    ],
    takeawaysAr: [
      "إعادة الهيكلة تحسين بنية دون تغيير سلوك، بخطوات صغيرة مثبتة باختبارات خضراء.",
      "شخّص الدين بالأثر على تعديلاتك اليومية وسدد الأقرب لمسارك أولًا.",
      "لا خلط مع ميزات، ولا إعادة كتابة كاملة إلا لسبب قاهر موثق.",
      "قواعد بنية في تعليمات الوكيل الدائمة تجعل الكود الجديد يولد نظيفًا.",
    ],
    takeawaysEn: [
      "Refactoring improves structure without changing behavior, in small steps proven by green tests.",
      "Diagnose debt by impact on your daily edits and repay what is closest to your path first.",
      "Never mix with features, and no full rewrite except for a documented compelling reason.",
      "Structure rules in the agent's permanent instructions make new code born clean.",
    ],
  },
  "multi-agent-context-memory": {
    explanationAr: [
      "وكيل واحد يبني؛ وكلاء متعددون بأدوار واضحة يبنون ويراجعون ويختبرون بالتوازي: مخطط يفكك المهمة، ومنفذ يكتب الكود، ومراجع ينقده، ومختبر يتحقق. لكن تعدد الوكلاء بلا إدارة سياق وذاكرة مشروع ينتج فوضى أسرع: قرارات متناقضة، وتعديلات متصادمة على الملفات نفسها، وسياق يفيض فينسى الوكيل قيودك. هذا الدرس يدير الوكلاء كفريق صغير: أدوار وحدود وذاكرة مكتوبة ودمج بمراجعة.",
      "ذاكرة المشروع هي ملفاتك الثلاثة التي بنيتها: المواصفة ماذا نبني، وتعليمات الوكيل كيف نعمل، وسجل القرارات لماذا اخترنا. يقرأها كل وكيل قبل مهمته ويحدّثها بعدها، فلا يعتمد الفريق على ذاكرة محادثة تتبخر. وإدارة السياق تعني إعطاء كل وكيل ما يحتاجه لمهمته فقط: ملفات ذات صلة وهدف وقيود ومعيار قبول، لا المشروع كله في كل مرة.",
    ],
    explanationEn: [
      "One agent builds; multiple agents with clear roles build, review, and test in parallel: a planner decomposes the task, an implementer writes code, a reviewer critiques it, and a tester verifies. But multiple agents without context management and project memory produce faster chaos: contradictory decisions, colliding edits to the same files, and overflowing context where the agent forgets your constraints. This lesson manages agents like a small team: roles, boundaries, written memory, and merge by review.",
      "Project memory is the three files you built: the spec says what we build, agent instructions say how we work, and the decision log says why we chose. Every agent reads them before its task and updates them after, so the team never depends on evaporating chat memory. Context management means giving each agent only what its task needs: relevant files, goal, constraints, and acceptance criterion — not the whole project every time.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "أنت وكيل [مخطط/منفذ/مراجع/مختبر] في مشروعي. اقرأ أولًا المواصفة وتعليمات الوكيل وسجل القرارات. مهمتك الوحيدة: [المهمة وحدودها والملفات المسموحة]. لا تتجاوز دورك ولا تعدّل ملفات وكيل آخر. في النهاية: لخّص ما فعلت، وما تحققت منه بدليل، وأي قرار يحتاج موافقتي، وما يجب تحديثه في ذاكرة المشروع.",
      textEn:
        "You are the [planner/implementer/reviewer/tester] agent on my project. First read the spec, agent instructions, and decision log. Your only task: [the task, its boundaries, and allowed files]. Do not exceed your role or edit another agent's files. At the end: summarize what you did, what you verified with evidence, any decision needing my approval, and what project memory should update.",
    },
    sections: [
      {
        headingAr: "أدوار واضحة وحدود ملفات تمنع التصادم",
        headingEn: "Clear roles and file boundaries preventing collisions",
        paragraphsAr: [
          "قسّم العمل بأدوار لا بأشخاص وهميين: مخطط ينتج خطة مهام واعتماديات دون كود، ومنفذ ينفذ مهمة واحدة على فرع، ومراجع يقرأ الفرق بعين ناقدة أمنًا ووظيفة، ومختبر يشغّل الاختبارات ويجرب الرحلات. وامنع تصادم الملفات: وكيلان لا يعدلان الملفات نفسها في وقت واحد؛ إما مهام مستقلة الملفات بالتوازي، أو تسلسل صريح ينتظر فيه التالي دمج السابق.",
          "وأنت القائد لا المتفرج: تعتمد الخطة، وتوزع المهام بحدودها، وتراجع طلبات الدمج، وتقرر عند تعارض اقتراحات الوكلاء. تعدد الوكلاء يضاعف سرعتك إن أدرته، ويضاعف فوضاك إن تركته. ابدأ بوكيلين فقط — منفذ ومراجع — حتى يستقر سير عملك، ثم أضف أدوارًا عند حاجة حقيقية لا استعراضًا.",
        ],
        paragraphsEn: [
          "Divide work by roles, not imaginary people: a planner produces a task plan and dependencies without code, an implementer executes one task on a branch, a reviewer reads the diff critically for security and function, and a tester runs tests and tries journeys. Prevent file collisions: two agents never edit the same files at once; either file-independent tasks in parallel, or an explicit sequence where the next waits for the previous merge.",
          "You are the leader, not a spectator: you approve the plan, assign tasks with boundaries, review pull requests, and decide when agent proposals conflict. Multiple agents multiply your speed if you manage them, and multiply your chaos if you do not. Start with just two — implementer and reviewer — until your workflow stabilizes, then add roles for real need, not show.",
        ],
        table: {
          headersAr: ["الدور", "ينتج", "لا يفعل"],
          headersEn: ["Role", "Produces", "Does not"],
          rowsAr: [
            ["مخطط", "خطة مهام واعتماديات ومخاطر", "كتابة كود أو تغيير ملفات"],
            [
              "منفذ",
              "مهمة واحدة على فرع مع اختبارات",
              "تجاوز حدود مهمته أو ملفات غيره",
            ],
            [
              "مراجع",
              "ملاحظات وظيفة وأمن على الفرق",
              "تعديل الكود بنفسه دون طلب",
            ],
            ["مختبر", "نتائج اختبارات ورحلات بدليل", "اعتماد الدمج بدلًا عنك"],
          ],
          rowsEn: [
            [
              "Planner",
              "Task plan, dependencies, risks",
              "Write code or change files",
            ],
            [
              "Implementer",
              "One task on a branch with tests",
              "Exceed task boundaries or others' files",
            ],
            [
              "Reviewer",
              "Function and security notes on the diff",
              "Edit code itself unasked",
            ],
            [
              "Tester",
              "Test and journey results with evidence",
              "Approve merging instead of you",
            ],
          ],
        },
      },
      {
        headingAr: "إدارة السياق: ما يحتاجه الوكيل فقط",
        headingEn: "Context management: only what the agent needs",
        paragraphsAr: [
          "سياق الوكيل ذاكرة عمل محدودة: كل ملف زائد ومحادثة طويلة يزاحمان قيودك المهمة حتى تُنسى. أعطِ كل مهمة حزمة سياق مركزة: هدفها وقيودها ومعيار قبولها والملفات ذات الصلة وملفات ذاكرة المشروع الثلاثة. وابدأ جلسات جديدة للمهام الجديدة بدل محادثة واحدة لا نهائية تحمل أخطاء الماضي وتخميناته.",
          "ولخّص عند الانتقال: فقرة حالة — أين وصلنا، وما تقرر، وما التالي، وما المحظور — تنقل العمل بين الوكلاء والجلسات دون إعادة شرح. واطلب من كل وكيل تحديث ذاكرة المشروع بما تعلمه: قرار اتُّخذ، وقيد اكتُشف، وخطأ تكرر. ذاكرة تُحدّث باستمرار تجعل وكيل الغد أذكى من وكيل اليوم دون جهد إضافي منك.",
        ],
        paragraphsEn: [
          "An agent's context is limited working memory: every excess file and long conversation crowds out your important constraints until they are forgotten. Give each task a focused context package: its goal, constraints, acceptance criterion, relevant files, and the three project-memory files. Start fresh sessions for new tasks instead of one endless conversation carrying past mistakes and guesses.",
          "Summarize at handoffs: a state paragraph — where we are, what was decided, what is next, what is forbidden — moves work between agents and sessions without re-explaining. Ask each agent to update project memory with what it learned: a decision made, a constraint discovered, a repeated mistake. Continuously updated memory makes tomorrow's agent smarter than today's with no extra effort from you.",
        ],
        stepsAr: [
          "جهّز ذاكرة المشروع: مواصفة وتعليمات وكيل وسجل قرارات، واجعل قراءتها أول كل مهمة.",
          "ابدأ بوكيلين: منفذ على فرع ومراجع من جلسة جديدة يقرأ الفرق أمنًا ووظيفة.",
          "وزّع مهام بحدود ملفات واضحة؛ لا وكيلين على الملفات نفسها في وقت واحد أبدًا.",
          "أعطِ كل مهمة حزمة سياق مركزة، ولخّص الحالة فقرة عند كل انتقال بين وكيلين.",
          "ادمج بمراجعتك وموافقتك، وحدّث ذاكرة المشروع بما تعلمه الفريق بعد كل مهمة.",
        ],
        stepsEn: [
          "Prepare project memory: spec, agent instructions, decision log, and make reading them the start of every task.",
          "Start with two agents: an implementer on a branch and a reviewer from a fresh session reading the diff for security and function.",
          "Assign tasks with clear file boundaries; never two agents on the same files at once.",
          "Give each task a focused context package, and summarize state in a paragraph at every agent handoff.",
          "Merge by your review and approval, and update project memory with what the team learned after each task.",
        ],
      },
      {
        headingAr: "كلفة وحدود: متى لا تحتاج وكلاء متعددين؟",
        headingEn: "Cost and limits: when do you not need multiple agents?",
        paragraphsAr: [
          "كل وكيل إضافي كلفة اعتمادات ووقت إدارة ومراجعة؛ لمهمة صغيرة واضحة وكيل واحد منضبط أسرع وأرخص. تعدد الوكلاء يبرر نفسه في مهام كبيرة قابلة للتقسيم المستقل، أو مراجعة حساسة تستحق عينًا ثانية، أو استكشاف بدائل متوازية قبل قرار. اسأل قبل كل توسع: ما الذي سيضيفه الوكيل الجديد تحديدًا؟ فإن غابت إجابة دقيقة، فهو استعراض مكلف.",
          "وتذكّر أن اتفاق وكلاء متعددين على خطأ ممكن، خاصة إن شاركوا السياق والافتراضات نفسها؛ التنوع الحقيقي في الدور والسياق والأسئلة. ومسؤولية الدمج والنشر تبقى عليك مهما تعدد الفريق. بهذه الحدود يصبح تعدد الوكلاء مضاعف قوة حقيقيًا لا مسرحية إنتاجية.",
        ],
        paragraphsEn: [
          "Every extra agent costs credits and management and review time; for a small clear task, one disciplined agent is faster and cheaper. Multiple agents justify themselves on large independently divisible tasks, sensitive review deserving a second eye, or parallel exploration of alternatives before a decision. Ask before every expansion: what exactly will the new agent add? Without a precise answer, it is expensive show.",
          "Remember multiple agents can agree on a mistake, especially sharing the same context and assumptions; real diversity is in role, context, and questions. Merge and deployment responsibility remains yours however large the team. With those limits, multi-agent work becomes a real force multiplier, not productivity theater.",
        ],
      },
    ],
    pitfallsAr: [
      "وكلاء متعددون بلا أدوار وحدود ملفات، فيتصادمون ويتناقضون أسرع مما يبنون.",
      "الاعتماد على ذاكرة محادثة تتبخر بدل ملفات ذاكرة مشروع تُقرأ وتُحدّث كل مهمة.",
      "توسع وكلاء استعراضي يضاعف الكلفة والإدارة دون إضافة دقيقة؛ ابدأ بمنفذ ومراجع فقط.",
    ],
    pitfallsEn: [
      "Multiple agents with no roles or file boundaries, colliding and contradicting faster than they build.",
      "Relying on evaporating chat memory instead of project-memory files read and updated every task.",
      "Showy agent expansion multiplying cost and management with no precise addition; start with implementer and reviewer only.",
    ],
    takeawaysAr: [
      "أدوار واضحة: مخطط ومنفذ ومراجع ومختبر، وحدود ملفات تمنع التصادم، وأنت القائد والدمج بقرارك.",
      "ذاكرة المشروع ثلاث ملفات: مواصفة وتعليمات وسجل قرارات، تُقرأ أول كل مهمة وتُحدّث بعدها.",
      "حزمة سياق مركزة لكل مهمة وجلسات نظيفة وتلخيص حالة عند الانتقال.",
      "وكيل إضافي يجب أن يبرر كلفته بإضافة دقيقة؛ ابدأ بمنفذ ومراجع.",
    ],
    takeawaysEn: [
      "Clear roles: planner, implementer, reviewer, tester, file boundaries preventing collisions, and you lead with merge by your decision.",
      "Project memory is three files: spec, instructions, decision log, read at every task start and updated after.",
      "A focused context package per task, clean sessions, and a state summary at handoffs.",
      "An extra agent must justify its cost with a precise addition; start with implementer and reviewer.",
    ],
  },
  "projects-portfolio-career": {
    explanationAr: [
      "المهارة تثبت بالمشاريع لا بعدد الدروس. هذا الدرس الختامي يحول ما بنيته إلى Portfolio متدرج: صفحة تعريفية وصفحة هبوط، ثم تطبيق بمصادقة، ثم لوحة تحكم full-stack، ثم متجر إلكتروني، ثم منتج SaaS صغير، ثم تطبيق إنتاجي تختاره من مشكلة حقيقية حولك. كل مشروع بمواصفة واختبارات وأمن ونشر ومراقبة وتوثيق، لأن مشروعًا واحدًا مكتملًا بهذه المعايير يقنع عميلًا أو صاحب عمل أكثر من عشرة نماذج ناقصة.",
      "وستتعلم تقييم نفسك بمعايير صريحة، وتقديم عملك وتسعيره وتسليمه بمهارات عمل حقيقية: نطاق مكتوب، ومراحل ودفعات، وتواصل واضح، وتسليم موثق وصيانة. دون وعود دخل مضمون؛ السوق يكافئ منتجًا يعمل وموثوقية مثبتة، لا ادعاءات. ونهاية البرنامج بداية تعمقك في كورسات المنصة المؤسسة بحسب هدفك التالي.",
    ],
    explanationEn: [
      "Skill is proven by projects, not lesson counts. This final lesson turns what you built into a graduated portfolio: a profile page and landing page, then an app with authentication, then a full-stack dashboard, then an e-commerce store, then a small SaaS product, then a production app you choose from a real problem around you. Each project with a spec, tests, security, deployment, monitoring, and documentation, because one project completed to those standards convinces a client or employer more than ten incomplete prototypes.",
      "You will also learn to assess yourself by explicit criteria, and to present, price, and deliver your work with real work skills: a written scope, milestones and payments, clear communication, documented delivery, and maintenance. With no guaranteed-income promises; the market rewards a working product and proven reliability, not claims. The program's end is the start of your depth in the platform's founding courses according to your next goal.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "قيّم مشروعي [الرابط/الوصف] بمعايير صريحة من ١٠: مواصفة واضحة، واجهة متجاوبة وحالات كاملة، خادم وبيانات وصلاحيات، اختبارات، أمن، نشر ومراقبة، توثيق. لكل معيار: الدرجة، ودليلها، وأهم إصلاح واحد يرفعها. كن صارمًا وصادقًا، ولا تجاملني.",
      textEn:
        "Assess my project [link/description] by explicit criteria out of 10: clear spec, responsive frontend with complete states, backend, data and permissions, tests, security, deployment and monitoring, documentation. For each criterion: the score, its evidence, and the single most important fix to raise it. Be strict and honest; do not flatter me.",
    },
    sections: [
      {
        headingAr: "سلّم المشاريع المتدرج: من صفحة إلى منتج",
        headingEn: "The graduated project ladder: from page to product",
        paragraphsAr: [
          "كل مشروع يضيف طبقة واحدة جديدة فوق مهارات سابقة: التعريفية والهبوط تثبتان الواجهة والنشر، وتطبيق المصادقة يضيف الحسابات والصلاحيات، ولوحة التحكم تضيف بيانات وعمليات كاملة ورسومًا، والمتجر يضيف منتجات وسلة وطلبات ودفعًا عبر مزود موثوق لا تخترعه، وSaaS يضيف اشتراكات وحدود خطط ومستخدمين متعددين، والإنتاجي يجمع كل ذلك على مشكلة حقيقية بمستخدمين فعليين ومراقبة وصيانة.",
          "لا تقفز السلّم: متجر قبل إتقان المصادقة والصلاحيات مخاطرة ببيانات عملاء، وSaaS قبل اختبارات ومراقبة وعد لا تستطيع الوفاء به. وأكمل كل مشروع لنهايته — نشر وتوثيق ودراسة حالة قصيرة: المشكلة والحل والتقنيات وما تعلمته — قبل بدء التالي. Portfolio من ستة مشاريع مكتملة موثقة هو هدف البرنامج العملي.",
        ],
        paragraphsEn: [
          "Each project adds one new layer over previous skills: profile and landing prove frontend and publishing; the auth app adds accounts and permissions; the dashboard adds data, full operations, and charts; the store adds products, cart, orders, and payment through a trusted provider you never invent; SaaS adds subscriptions, plan limits, and multiple users; and the production app combines all of it on a real problem with actual users, monitoring, and maintenance.",
          "Do not skip the ladder: a store before mastering auth and permissions risks customer data, and SaaS before tests and monitoring is a promise you cannot keep. Complete each project to its end — deployment, documentation, and a short case study: problem, solution, technologies, what you learned — before starting the next. A portfolio of six completed, documented projects is the program's practical goal.",
        ],
        table: {
          headersAr: ["المشروع", "الطبقة الجديدة", "دليل إكماله"],
          headersEn: ["Project", "New layer", "Proof of completion"],
          rowsAr: [
            [
              "صفحة تعريفية + هبوط",
              "واجهة متجاوبة ونشر",
              "رابط حي واختبار هاتف وحالات كاملة",
            ],
            [
              "تطبيق مصادقة",
              "حسابات وأدوار وصلاحيات خادم",
              "اختبارات تجاوز صلاحيات ناجحة",
            ],
            [
              "لوحة تحكم full-stack",
              "بيانات وعمليات ورسوم وAPIs",
              "شريحة كاملة مختبرة ونسخ احتياطي",
            ],
            [
              "متجر إلكتروني",
              "منتجات وسلة وطلبات ودفع موثوق",
              "رحلة شراء اختبارية كاملة آمنة",
            ],
            [
              "SaaS صغير",
              "اشتراكات وحدود خطط ومستخدمون",
              "حدود خطط مفروضة على الخادم",
            ],
            [
              "تطبيق إنتاجي",
              "مستخدمون حقيقيون ومراقبة وصيانة",
              "مراقبة وتنبيهات ودراسة حالة منشورة",
            ],
          ],
          rowsEn: [
            [
              "Profile + landing page",
              "Responsive frontend and publishing",
              "Live link, phone test, complete states",
            ],
            [
              "Authentication app",
              "Accounts, roles, server permissions",
              "Passing permission-bypass tests",
            ],
            [
              "Full-stack dashboard",
              "Data, operations, charts, APIs",
              "Tested complete slice and backups",
            ],
            [
              "E-commerce store",
              "Products, cart, orders, trusted payment",
              "A complete safe test purchase journey",
            ],
            [
              "Small SaaS",
              "Subscriptions, plan limits, users",
              "Plan limits enforced on the server",
            ],
            [
              "Production app",
              "Real users, monitoring, maintenance",
              "Monitoring, alerts, published case study",
            ],
          ],
        },
      },
      {
        headingAr: "تقييم صريح ومهارات عمل وتسليم احترافي",
        headingEn: "Honest assessment, work skills, professional delivery",
        paragraphsAr: [
          "قيّم كل مشروع بمعايير مكتوبة: مواصفة، وواجهة وحالات، وخادم وصلاحيات، واختبارات، وأمن، ونشر ومراقبة، وتوثيق. درجة بلا دليل مجاملة؛ اطلب الدليل وأهم إصلاح واحد لكل معيار، وحوّل الإصلاحات إلى مهام. هذا التقييم الذاتي الصارم هو ما يجعل مشروعك التالي أفضل، وهو عينه ما سيقيمك به عميل أو صاحب عمل.",
          "ومهارات العمل جزء من المهارة: نطاق مكتوب قبل البدء يحدد الميزات وما ليس فيها، ومراحل بمواعيد ودفعات مرتبطة بتسليمات، وتواصل منتظم قصير يظهر تقدمًا حقيقيًا، وتسليم موثق بحسابات وصلاحيات وطريقة تشغيل وصيانة، واتفاق صيانة واضح بعد الإطلاق. قدّر كلفتك بوقتك وكلفة الأدوات والاستضافة ومخاطرة التعديلات، ولا تعد بنتائج دخل أو مواعيد مستحيلة. الموثوقية المثبتة تبني سمعة تدوم.",
        ],
        paragraphsEn: [
          "Assess each project by written criteria: spec, frontend and states, backend and permissions, tests, security, deployment and monitoring, documentation. A score without evidence is flattery; ask for the evidence and the single most important fix per criterion, and turn fixes into tasks. That strict self-assessment makes your next project better, and it is exactly how a client or employer will assess you.",
          "Work skills are part of the skill: a written scope before starting defining features and what is excluded, milestones with dates and payments tied to deliverables, short regular communication showing real progress, documented delivery with accounts, permissions, and how to run and maintain, and a clear maintenance agreement after launch. Estimate your cost from your time, tool and hosting costs, and change risk, and never promise income results or impossible dates. Proven reliability builds a lasting reputation.",
        ],
        stepsAr: [
          "اختر مشروعك التالي من السلّم بحسب طبقتك الحالية، واكتب مواصفته ومعايير قبوله قبل البناء.",
          "ابنه بمهام صغيرة على فروع، مع اختبارات وأمن ونشر ومراقبة، حتى يكتمل رابطه الحي.",
          "وثّقه بدراسة حالة قصيرة: المشكلة والحل والتقنيات والدروس، وأضفه إلى Portfolio.",
          "قيّمه بالمعايير السبعة بدليل، وحوّل أهم إصلاح لكل معيار إلى مهمة منفذة.",
          "قدّمه كعمل احترافي: نطاق مكتوب ومراحل وتسليم موثق وخطة صيانة، دون وعود مضمونة.",
        ],
        stepsEn: [
          "Choose your next ladder project by your current layer, and write its spec and acceptance criteria before building.",
          "Build it in small tasks on branches, with tests, security, deployment, and monitoring, until its live link is complete.",
          "Document it with a short case study: problem, solution, technologies, lessons, and add it to your portfolio.",
          "Assess it by the seven criteria with evidence, and turn each criterion's top fix into an executed task.",
          "Present it as professional work: written scope, milestones, documented delivery, maintenance plan, no guaranteed promises.",
        ],
      },
      {
        headingAr: "إلى أين بعد البرنامج؟ تعمق موجه لا تشتت",
        headingEn: "Where after the program? Directed depth, not scatter",
        paragraphsAr: [
          "نهاية البرنامج خريطة لا خط نهاية: إن أحببت الواجهة فتعمق في HTML وCSS وJavaScript ثم إطار واجهة، وإن أحببت الخادم ففي كورسات Backend وقواعد البيانات وAPIs، وإن شدك الأمن ففي أمن تطبيقات الويب، وإن أردت وكلاء أعمق فبرنامجا Claude Code وGoogle Antigravity المكثفان، وإن أردت تحويل المهارة لخدمات فبرنامج أول دخل من الذكاء الاصطناعي. اختر مسارًا واحدًا بحسب مشروعك الإنتاجي وهدفك، لا كل المسارات معًا.",
          "وتذكّر حد البرنامج بصدق: أنت الآن تبني منتجات صغيرة كاملة بمسؤولية وتراجع وتختبر وتؤمّن وتنشر وتراقب، وهذه مهارة حقيقية قابلة للبيع والتوظيف المبتدئ. أما الأنظمة الضخمة والبيانات الحساسة جدًا فتتطلب تعمقًا وخبرة وفريقًا. من يعرف حدوده ويبني داخلها بجودة، ويوسعها بمشروع بعد مشروع، هو المحترف الذي يثق به السوق.",
        ],
        paragraphsEn: [
          "The program's end is a map, not a finish line: if you loved the frontend, deepen HTML, CSS, and JavaScript then a frontend framework; if the backend, the backend, database, and API courses; if security pulled you, web application security; if deeper agents, the Claude Code and Google Antigravity intensive programs; and if turning skill into services, the First Income with AI program. Choose one path by your production project and goal, not all paths at once.",
          "Remember the program's honest limit: you now build complete small products responsibly — reviewing, testing, securing, deploying, and monitoring — and that is a real skill, sellable and employable at entry level. Huge systems and highly sensitive data require depth, experience, and a team. Whoever knows their limits, builds within them with quality, and expands them project by project is the professional the market trusts.",
        ],
      },
    ],
    pitfallsAr: [
      "قفز سلّم المشاريع إلى متجر أو SaaS قبل المصادقة والاختبارات والمراقبة؛ كل طبقة في وقتها.",
      "مشاريع ناقصة كثيرة بلا نشر وتوثيق ودراسة حالة؛ مكتمل موثق واحد يقنع أكثر من عشرة ناقصة.",
      "وعود دخل أو مواعيد مستحيلة لعميل؛ نطاق مكتوب ومراحل وتسليم موثق وموثوقية مثبتة.",
    ],
    pitfallsEn: [
      "Skipping the project ladder to a store or SaaS before auth, tests, and monitoring; each layer in its time.",
      "Many incomplete projects with no deployment, documentation, or case study; one completed and documented convinces more than ten incomplete.",
      "Promising a client income or impossible dates; written scope, milestones, documented delivery, proven reliability.",
    ],
    takeawaysAr: [
      "Portfolio متدرج من ستة مشاريع: تعريفية وهبوط، مصادقة، لوحة full-stack، متجر، SaaS، إنتاجي.",
      "كل مشروع مكتمل بمواصفة واختبارات وأمن ونشر ومراقبة وتوثيق ودراسة حالة.",
      "تقييم بمعايير ودليل، ومهارات عمل: نطاق ومراحل وتسليم موثق وصيانة دون وعود مضمونة.",
      "بعد البرنامج مسار تعمق واحد موجه بكورسات المنصة بحسب هدفك ومشروعك الإنتاجي.",
    ],
    takeawaysEn: [
      "A graduated portfolio of six projects: profile and landing, auth, full-stack dashboard, store, SaaS, production.",
      "Each project complete with spec, tests, security, deployment, monitoring, documentation, and a case study.",
      "Assessment by criteria with evidence, and work skills: scope, milestones, documented delivery, maintenance, no guaranteed promises.",
      "After the program, one directed depth path through platform courses by your goal and production project.",
    ],
  },
};
