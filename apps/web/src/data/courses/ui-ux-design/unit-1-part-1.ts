import type { CourseLesson } from "@/data/course-types";

export const uiUxUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "ui-vs-ux-design-thinking",
    titleAr:
      "واجهة المستخدم (UI) وتجربة المستخدم (UX): الفرق والتفكير التصميمي (Design Thinking)",
    titleEn: "UI vs UX: the difference and design thinking",
    summaryAr:
      "مدخل كورس تصميم واجهات وتجربة المستخدم (UI/UX Design): واجهة المستخدم (User Interface) هي ما يراه المستخدم ويلمسه، وتجربة المستخدم (User Experience) هي رحلته كاملة من أول انطباع حتى إنجاز هدفه والعودة. نرسم الخريطة: قابلية الاستخدام (Usability)، إمكانية الوصول (Accessibility)، التصميم المتمحور حول الإنسان (Human-Centered Design)، ومراحل التفكير التصميمي الخمس من التعاطف إلى الاختبار.",
    summaryEn:
      "Entry to UI/UX Design: the user interface is what users see and touch; user experience is their whole journey from first impression to achieving their goal and returning. We map usability, accessibility, human-centered design, and the five design-thinking stages from empathize to test.",
    duration: "70 دقيقة",
    source: "https://www.nngroup.com/articles/definition-user-experience/",
    prerequisitesAr: [
      "لا خبرة تصميم سابقة مطلوبة؛ يكفي فضول تجاه المنتجات الرقمية التي تستخدمها يوميًا.",
      "مفيد: أساسيات HTML وCSS لفهم ما يمكن بناؤه، لكنها ليست شرطًا للبدء.",
    ],
    prerequisitesEn: [
      "No prior design experience required; curiosity about everyday digital products suffices.",
      "Helpful: HTML/CSS basics to know what can be built, but not required to start.",
    ],
    objectivesAr: [
      "التمييز بين واجهة المستخدم (UI) وتجربة المستخدم (UX) بأمثلة من منتجات حقيقية.",
      "شرح أبعاد قابلية الاستخدام (Usability): تعلّم وكفاءة وتذكّر وأخطاء ورضا.",
      "تطبيق مراحل التفكير التصميمي (Design Thinking) الخمس على مشكلة صغيرة.",
      "التمييز بين تصميم جميل وتصميم نافع بمعايير قابلة للقياس.",
      "رسم خريطة أدوار فريق المنتج: مصمم UX وباحث ومصمم UI وكاتب تجربة ومطور.",
    ],
    objectivesEn: [
      "Distinguish UI from UX with examples from real products.",
      "Explain usability dimensions: learnability, efficiency, memorability, errors, satisfaction.",
      "Apply the five design-thinking stages to a small problem.",
      "Distinguish pretty design from useful design with measurable criteria.",
      "Map product-team roles: UX designer, researcher, UI designer, UX writer, developer.",
    ],
    explanationAr: [
      "تخيّل مطعمًا: قائمة الطعام والديكور والإضاءة هي الواجهة (UI)، أما سهولة الحجز وسرعة الخدمة وطعم الطعام وشعورك عند المغادرة فهي التجربة (UX). في تطبيق بنكي، الأزرار والألوان والخطوط واجهة، بينما عدد الخطوات لتحويل مبلغ ووضوح رسالة الخطأ وثقتك أن المال وصل تجربة. واجهة جميلة فوق تجربة مربكة كقائمة فاخرة في مطعم لا يقدّم الطعام.",
      "قابلية الاستخدام (Usability) عند نيلسن خمسة أبعاد: قابلية التعلّم (Learnability) في أول استخدام، الكفاءة (Efficiency) بعد التعلّم، قابلية التذكّر (Memorability) بعد غياب، الأخطاء (Errors) عددها وشدتها وسهولة التعافي منها، والرضا (Satisfaction) أثناء الاستخدام. منتج يفشل في بُعد واحد قد يخسر مستخدميه رغم نجاحه في البقية؛ تطبيق قوي المزايا صعب التعلّم يُهجر في اليوم الأول.",
      "التفكير التصميمي (Design Thinking) عملية تكرارية: التعاطف (Empathize) بفهم المستخدمين، التعريف (Define) بصياغة المشكلة، توليد الأفكار (Ideate) بلا حكم مبكر، النمذجة (Prototype) بأرخص صورة ممكنة، والاختبار (Test) مع مستخدمين حقيقيين ثم العودة. ليست خطوات خطية تُنجز مرة؛ كل اختبار يعيدك لتعريف أدق. جوهرها تأجيل الحل حتى تُفهم المشكلة.",
      "التصميم المتمحور حول الإنسان (Human-Centered Design) يضع قدرات البشر وحدودهم — ذاكرة قصيرة، انتباه متشتت، أيدٍ مختلفة، نظر متفاوت — في قلب القرار بدل افتراض مستخدم مثالي صبور. لذلك نسأل دائمًا: ما هدف المستخدم؟ ما سياقه؟ ما الذي قد يخطئ فيه؟ وكيف يعرف أنه نجح؟ هذه الأسئلة الأربعة سترافقك في كل درس من هذا الكورس حتى المشروع الختامي.",
    ],
    explanationEn: [
      "Imagine a restaurant: menu, decor, and lighting are the UI; easy booking, fast service, food quality, and how you feel leaving are the UX. In a banking app, buttons, colors, and fonts are UI, while steps to transfer money, clarity of error messages, and confidence the money arrived are UX. A beautiful interface over a confusing experience is a fancy menu in a restaurant that never serves food.",
      "Usability in Nielsen's model has five dimensions: learnability on first use, efficiency after learning, memorability after absence, errors (count, severity, recovery), and satisfaction during use. Failing one dimension can lose users despite excelling at others; a feature-rich app that is hard to learn is abandoned on day one.",
      "Design thinking is iterative: empathize with users, define the problem, ideate without early judgment, prototype in the cheapest possible form, and test with real users, then loop back. It is not a linear checklist done once; every test refines the definition. Its essence is delaying the solution until the problem is understood.",
      "Human-centered design puts human abilities and limits—short memory, scattered attention, varied hands and vision—at the center instead of assuming an ideal patient user. So we always ask: what is the user's goal? What is their context? What might they get wrong? How do they know they succeeded? These four questions accompany every lesson through the capstone.",
    ],
    sections: [
      {
        title: {
          ar: "أين تنتهي الواجهة وتبدأ التجربة؟",
          en: "Where does UI end and UX begin?",
        },
        paragraphs: {
          ar: [
            "كل عنصر مرئي قرار تجربة أيضًا: زر «احذف» الأحمر الكبير بلا تأكيد واجهة وتجربة معًا؛ لونه واجهة، وغياب التراجع (Undo) تجربة. الفصل بينهما للتعليم والتوظيف لا للواقع؛ في المنتج يندمجان. مصمم UI يركز على النظام البصري والمكونات، ومصمم UX على البحث والتدفقات والاختبار، وفي فرق كثيرة شخص واحد يفعل الاثنين.",
            "اختبر أي شاشة بثلاثة أسئلة: هل يعرف المستخدم أين هو؟ هل يعرف ما يستطيع فعله هنا؟ هل يعرف ماذا حدث بعد فعله؟ هذه أسئلة التجربة. ثم اسأل: هل التسلسل البصري (Visual Hierarchy) يقود العين للأهم؟ هل التباين كافٍ؟ هذه أسئلة الواجهة. شاشة تنجح في المجموعتين هي الهدف.",
          ],
          en: [
            "Every visible element is also an experience decision: a big red Delete button with no confirmation is both UI and UX; its color is UI, the missing undo is UX. Separating them serves teaching and hiring, not reality; in the product they merge. UI designers focus on visual systems and components, UX designers on research, flows, and testing, and in many teams one person does both.",
            "Test any screen with three questions: does the user know where they are? What they can do here? What happened after their action? Those are UX questions. Then: does visual hierarchy lead the eye to what matters? Is contrast sufficient? Those are UI questions. A screen passing both sets is the goal.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Screen audit — checkout page\n[UX] Where am I?        -> step 2 of 3, labeled\n[UX] What can I do?     -> pay, edit cart, back\n[UX] What happened?     -> toast: 'Order placed #1234'\n[UI] Hierarchy          -> total price largest, CTA filled\n[UI] Contrast           -> body text 7.1:1 on white",
          explanation: {
            ar: "تدقيق شاشة بأسئلة التجربة والواجهة معًا.",
            en: "Auditing a screen with UX and UI questions together.",
          },
          expectedOutput: "[UX] Where am I?        -> step 2 of 3, labeled",
        },
        table: {
          title: {
            ar: "قرار: أي أداة لأي سؤال؟",
            en: "Decision: which tool for which question?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "المخرج"],
            en: ["Question", "Tool", "Output"],
          },
          rows: [
            {
              cellsAr: [
                "من المستخدم وما مشكلته؟",
                "بحث مستخدم (User Research)",
                "رؤى وشخصيات",
              ],
              cellsEn: [
                "Who is the user and their problem?",
                "User research",
                "Insights and personas",
              ],
            },
            {
              cellsAr: [
                "كيف تترتب المعلومات؟",
                "معمارية معلومات (IA)",
                "خريطة موقع وتنقل",
              ],
              cellsEn: [
                "How is information organized?",
                "Information architecture",
                "Sitemap and navigation",
              ],
            },
            {
              cellsAr: [
                "كيف تبدو وتتفاعل؟",
                "تصميم UI ونمذجة (Prototyping)",
                "شاشات ونموذج تفاعلي",
              ],
              cellsEn: [
                "How does it look and behave?",
                "UI design and prototyping",
                "Screens and interactive prototype",
              ],
            },
            {
              cellsAr: [
                "هل يعمل فعلًا؟",
                "اختبار قابلية استخدام (Usability Testing)",
                "نسب إتمام وأخطاء",
              ],
              cellsEn: [
                "Does it actually work?",
                "Usability testing",
                "Success and error rates",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الجمال جزء من التجربة لا نقيضها",
            en: "Note: beauty is part of UX, not its opposite",
          },
          body: {
            ar: "الأثر الجمالي (Aesthetic-Usability Effect): الناس يرون التصميم الجميل أسهل استخدامًا ويصبرون على عيوبه أكثر. الجمال يخدم التجربة حين لا يضحي بالوضوح.",
            en: "The aesthetic-usability effect: people perceive beautiful design as easier to use and tolerate its flaws longer. Beauty serves UX when it does not sacrifice clarity.",
          },
        },
      },
      {
        title: {
          ar: "التفكير التصميمي عمليًا: من شكوى إلى نموذج",
          en: "Design thinking in practice: from complaint to prototype",
        },
        paragraphs: {
          ar: [
            "مثال: «المستخدمون لا يكملون التسجيل». التعاطف: مقابلات تكشف أن نموذجًا من 14 حقلًا يطلب بيانات لا يملكها المستخدم لحظتها. التعريف: «كيف نساعد زائرًا مترددًا على إنشاء حساب في أقل من دقيقة دون بيانات غير ضرورية؟» توليد أفكار: تسجيل اجتماعي، خطوات متدرجة، تأجيل الحقول. نموذج ورقي في ساعة، اختبار مع خمسة أشخاص في يوم. لاحظ أن الحل لم يكن «زرًا أجمل».",
            "أخطر قفزة هي من الشكوى إلى الحل مباشرة. صياغة «كيف يمكننا...؟» (How Might We) تحوّل المشكلة إلى سؤال قابل للتصميم: محدد بما يكفي للتوجيه، مفتوح بما يكفي لحلول متعددة. «كيف نجعل التسجيل أجمل؟» سؤال ضيق؛ «كيف نزيل كل احتكاك قبل أول قيمة يراها المستخدم؟» سؤال يفتح أبوابًا.",
          ],
          en: [
            "Example: 'users do not finish signup.' Empathize: interviews reveal a 14-field form asking for data users do not have handy. Define: 'How might we help a hesitant visitor create an account in under a minute without unnecessary data?' Ideate: social signup, progressive steps, deferred fields. A paper prototype in an hour, tested with five people in a day. Note the solution was not 'a prettier button.'",
            "The most dangerous leap is from complaint straight to solution. A 'How might we...?' framing turns a problem into a designable question: specific enough to guide, open enough for many solutions. 'How do we make signup prettier?' is narrow; 'How do we remove every friction before the first value users see?' opens doors.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Problem: 68% abandon signup (analytics)\nEmpathize: 6 interviews -> form asks tax ID upfront\nDefine: HMW let visitors reach first value in <60s?\nIdeate: social login / 3 fields now, rest later / guest mode\nPrototype: paper flow, 5 testers, 4/5 finish in 40s",
          explanation: {
            ar: "رحلة مشكلة واحدة عبر مراحل التفكير التصميمي.",
            en: "One problem's journey through design-thinking stages.",
          },
          expectedOutput: "Define: HMW let visitors reach first value in <60s?",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عرّف المشكلة قبل رسم أي شاشة",
            en: "Tip: define the problem before drawing any screen",
          },
          body: {
            ar: "ساعة في تعريف المشكلة توفر أسابيع من إعادة تصميم حل لمشكلة غير موجودة.",
            en: "An hour defining the problem saves weeks redesigning a solution to a problem that does not exist.",
          },
        },
      },
      {
        title: {
          ar: "قياس التجربة: من الانطباع إلى الرقم",
          en: "Measuring experience: from impression to number",
        },
        paragraphs: {
          ar: [
            "ما لا يُقاس يبقى رأيًا. مقاييس تجربة أساسية: نسبة إتمام المهمة (Task Success Rate)، الزمن على المهمة (Time on Task)، نسبة الأخطاء (Error Rate)، ومقياس قابلية استخدام النظام (System Usability Scale - SUS) استبيان من 10 أسئلة يعطي درجة من 100، ومتوسطه العالمي قرب 68. صمم، قس، قارن قبل وبعد؛ هكذا يتحول النقاش من ذوق إلى دليل.",
            "احذر مقاييس الغرور: عدد الشاشات المصممة أو الإعجابات لا يقول شيئًا عن نجاح المستخدم. اسأل عن كل مقياس: لو تحسن، هل حياة المستخدم أفضل فعلًا؟ نسبة إتمام الشراء نعم؛ زمن البقاء في التطبيق قد يعني انخراطًا أو تيهًا. السياق يفسر الرقم دائمًا.",
          ],
          en: [
            "What is not measured stays opinion. Core UX metrics: task success rate, time on task, error rate, and the System Usability Scale (SUS), a 10-question survey scoring out of 100 with a global average near 68. Design, measure, compare before and after; that turns debate from taste into evidence.",
            "Beware vanity metrics: screens designed or likes say nothing about user success. Ask of every metric: if it improves, is the user's life actually better? Checkout completion, yes; time in app may mean engagement or being lost. Context always interprets the number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# SUS score from 10 answers (1-5 each)\nanswers = [4,2,5,1,4,2,5,1,4,2]\nscore = 0\nfor i, a in enumerate(answers):\n    score += (a - 1) if i % 2 == 0 else (5 - a)\nprint('SUS =', score * 2.5)  # 0-100, avg ~68",
          explanation: {
            ar: "حساب درجة SUS من إجابات استبيان.",
            en: "Computing a SUS score from survey answers.",
          },
          expectedOutput: "SUS = 85.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: «المستخدمون يحبون التصميم» ليست نتيجة",
            en: "Warning: 'users love the design' is not a result",
          },
          body: {
            ar: "الحب المعلن في مقابلة لا يساوي إتمام مهمة في اختبار. قس السلوك لا المجاملة.",
            en: "Declared love in an interview is not task completion in a test. Measure behavior, not politeness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: البدء بالألوان والخطوط",
          en: "Mistake: starting with colors and fonts",
        },
        body: {
          ar: "الزخرفة قبل فهم المشكلة تنتج واجهة جميلة لمنتج لا يحتاجه أحد. ابدأ بالمستخدم والمهمة.",
          en: "Decoration before understanding the problem yields a beautiful interface for a product nobody needs. Start with user and task.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: «أنا المستخدم»",
          en: "Mistake: 'I am the user'",
        },
        body: {
          ar: "ذوقك وخبرتك لا يمثلان جمهورك. مصمم شاب على هاتف حديث لا يشبه مستخدمًا مسنًا على اتصال بطيء.",
          en: "Your taste and expertise do not represent your audience. A young designer on a flagship phone is not an elderly user on slow connection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار UX مرحلة تنتهي",
          en: "Mistake: treating UX as a phase that ends",
        },
        body: {
          ar: "التجربة تُصمم وتُقاس وتُحسّن بعد الإطلاق باستمرار؛ الإطلاق بداية التعلم الحقيقي لا نهايته.",
          en: "Experience is designed, measured, and improved continuously after launch; launch is where real learning begins.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق UI/UX لتطبيق تستخدمه",
          en: "Exercise: UI/UX audit of an app you use",
        },
        prompt: {
          ar: "اختر تطبيقًا تستخدمه يوميًا ودوّن ثلاث ملاحظات واجهة وثلاث ملاحظات تجربة، لكل ملاحظة أثر على مهمة محددة.",
          en: "Pick an app you use daily and note three UI observations and three UX observations, each tied to a specific task's impact.",
        },
        requirements: {
          ar: [
            "ست ملاحظات مصنفة UI أو UX مع تبرير.",
            "ملاحظة واحدة على الأقل برقم: خطوات أو ثوانٍ أو أخطاء.",
          ],
          en: [
            "Six observations classified UI or UX with justification.",
            "At least one observation with a number: steps, seconds, or errors.",
          ],
        },
        hint: {
          ar: "نفّذ مهمة واحدة كاملة وسجّل كل لحظة تردد.",
          en: "Perform one complete task and log every hesitation.",
        },
        solution: {
          language: "text",
          code: "App: food delivery — task: reorder last meal\n[UX] 6 taps to reorder; no 'order again' on home\n[UX] Address change buried 3 levels deep\n[UX] No ETA until after payment\n[UI] Price hierarchy clear, CTA contrast strong\n[UI] Tiny 11px gray fees text, hard to read\n[UI] Consistent icons and spacing throughout",
          explanation: {
            ar: "ملاحظات مرتبطة بمهام وأرقام لا انطباعات عامة.",
            en: "Observations tied to tasks and numbers, not general impressions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صياغة «كيف يمكننا»",
          en: "Exercise: frame a How Might We",
        },
        prompt: {
          ar: "حوّل شكوى «المستخدمون لا يجدون الإعدادات» إلى ثلاث صياغات «كيف يمكننا...؟» بدرجات اتساع مختلفة.",
          en: "Turn the complaint 'users cannot find settings' into three How Might We framings of different breadth.",
        },
        requirements: {
          ar: [
            "صياغة ضيقة وأخرى متوسطة وثالثة واسعة.",
            "كل صياغة تذكر مستخدمًا وهدفًا.",
          ],
          en: [
            "One narrow, one medium, one broad framing.",
            "Each framing names a user and a goal.",
          ],
        },
        hint: {
          ar: "اسأل «لماذا؟» خمس مرات قبل الصياغة.",
          en: "Ask 'why?' five times before framing.",
        },
        solution: {
          language: "text",
          code: "Narrow: HMW make the settings icon more visible?\nMedium: HMW help users find any setting in <10s?\nBroad:  HMW remove the need to visit settings at all\n        by surfacing controls where they are used?",
          explanation: {
            ar: "الاتساع المتوسط غالبًا الأخصب: يوجه دون أن يحبس الحل.",
            en: "Medium breadth is usually most fertile: it guides without trapping the solution.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الواجهة ما يُرى ويُلمس؛ التجربة الرحلة كاملة حتى إنجاز الهدف والعودة.",
      "قابلية الاستخدام خمسة أبعاد: تعلّم وكفاءة وتذكّر وأخطاء ورضا.",
      "التفكير التصميمي تكراري: تعاطف وتعريف وأفكار ونموذج واختبار.",
      "عرّف المشكلة بصيغة «كيف يمكننا» قبل رسم أي شاشة.",
      "قس التجربة بأرقام: إتمام مهمة وزمن وأخطاء وSUS.",
    ],
    takeawaysEn: [
      "UI is what is seen and touched; UX is the whole journey to goal completion and return.",
      "Usability has five dimensions: learnability, efficiency, memorability, errors, satisfaction.",
      "Design thinking is iterative: empathize, define, ideate, prototype, test.",
      "Define the problem as How Might We before drawing any screen.",
      "Measure experience with numbers: task success, time, errors, SUS.",
    ],
    glossary: [
      {
        term: "واجهة المستخدم (User Interface - UI)",
        definition: {
          ar: "العناصر المرئية والتفاعلية: أزرار ونصوص وألوان وأيقونات.",
          en: "Visible, interactive elements: buttons, text, colors, icons.",
        },
      },
      {
        term: "تجربة المستخدم (User Experience - UX)",
        definition: {
          ar: "رحلة المستخدم كاملة ومشاعره من أول لقاء حتى ما بعد الإنجاز.",
          en: "The user's whole journey and feelings from first encounter to after completion.",
        },
      },
      {
        term: "قابلية الاستخدام (Usability)",
        definition: {
          ar: "مدى سهولة إنجاز مهام محددة بفعالية وكفاءة ورضا.",
          en: "How easily specified tasks are done effectively, efficiently, satisfyingly.",
        },
      },
      {
        term: "التفكير التصميمي (Design Thinking)",
        definition: {
          ar: "عملية تكرارية: تعاطف وتعريف وأفكار ونمذجة واختبار.",
          en: "Iterative process: empathize, define, ideate, prototype, test.",
        },
      },
      {
        term: "الأثر الجمالي (Aesthetic-Usability Effect)",
        definition: {
          ar: "ميل الناس لاعتبار الجميل أسهل استخدامًا.",
          en: "People's tendency to perceive beautiful design as easier to use.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Problem: 68% abandon signup (analytics)\nEmpathize: 6 interviews -> form asks tax ID upfront\nDefine: HMW let visitors reach first value in <60s?\nIdeate: social login / 3 fields now, rest later / guest mode\nPrototype: paper flow, 5 testers, 4/5 finish in 40s",
    quiz: [
      {
        questionAr:
          "تطبيق مصرفي جميل الألوان لكن تحويل مبلغ يحتاج 9 خطوات ورسائل خطأ غامضة. التشخيص الأدق؟",
        questionEn:
          "A banking app with beautiful colors, but transferring money takes 9 steps with cryptic errors. Best diagnosis?",
        optionsAr: [
          "واجهة جيدة وتجربة ضعيفة: المشكلة في التدفق والوضوح لا الشكل",
          "واجهة ضعيفة وتجربة جيدة",
          "لا مشكلة ما دام جميلًا",
          "المشكلة في سرعة الإنترنت حتمًا",
        ],
        optionsEn: [
          "Good UI, weak UX: the problem is flow and clarity, not looks",
          "Weak UI, good UX",
          "No problem as long as it is beautiful",
          "Definitely an internet-speed problem",
        ],
        answer: 0,
        explanationAr:
          "عدد الخطوات ووضوح الأخطاء تجربة استخدام، لا زخرفة بصرية.",
        explanationEn:
          "Step count and error clarity are experience, not visual decoration.",
      },
      {
        questionAr:
          "فريق يقفز من شكوى «التسجيل صعب» إلى إعادة تلوين زر التسجيل. ما الخطوة المفقودة؟",
        questionEn:
          "A team jumps from 'signup is hard' to recoloring the signup button. What step is missing?",
        optionsAr: [
          "اختيار لون أفتح",
          "التعاطف والتعريف: فهم سبب الصعوبة وصياغة المشكلة قبل الحل",
          "إضافة حركة للزر",
          "تكبير الشعار",
        ],
        optionsEn: [
          "Choosing a lighter color",
          "Empathize and define: understand why it is hard and frame the problem before solving",
          "Animating the button",
          "Enlarging the logo",
        ],
        answer: 1,
        explanationAr: "التفكير التصميمي يؤجل الحل حتى تُفهم المشكلة وتُعرّف.",
        explanationEn:
          "Design thinking delays the solution until the problem is understood and defined.",
      },
      {
        questionAr:
          "درجة SUS لمنتجك 52 بينما المتوسط العالمي قرب 68. الاستنتاج الصحيح؟",
        questionEn:
          "Your product's SUS score is 52 while the global average is near 68. Correct conclusion?",
        optionsAr: [
          "المنتج ممتاز لأن الدرجة فوق 50",
          "SUS يقيس الجمال فقط",
          "قابلية الاستخدام دون المتوسط وتحتاج تحسينًا مقاسًا قبل وبعد",
          "لا معنى للرقم دون ألوان جديدة",
        ],
        optionsEn: [
          "The product is excellent because the score exceeds 50",
          "SUS measures beauty only",
          "Usability is below average and needs measured before/after improvement",
          "The number is meaningless without new colors",
        ],
        answer: 2,
        explanationAr: "SUS من 100 ومتوسطه 68؛ ما دونه إشارة تحسين واضحة.",
        explanationEn:
          "SUS is out of 100 averaging 68; below that is a clear improvement signal.",
      },
      {
        questionAr:
          "مستخدم عاد بعد شهر ونسي كيف ينفذ مهمة كان يتقنها. أي بُعد قابلية استخدام فشل؟",
        questionEn:
          "A user returns after a month and forgot how to do a task they had mastered. Which usability dimension failed?",
        optionsAr: [
          "الكفاءة (Efficiency)",
          "الرضا (Satisfaction)",
          "قابلية التعلّم الأول فقط",
          "قابلية التذكّر (Memorability)",
        ],
        optionsEn: [
          "Efficiency",
          "Satisfaction",
          "First-time learnability only",
          "Memorability",
        ],
        answer: 3,
        explanationAr: "التذكّر بعد غياب بُعد مستقل في نموذج نيلسن الخماسي.",
        explanationEn:
          "Remembering after absence is its own dimension in Nielsen's five.",
      },
    ],
  },
  {
    slug: "user-research-interviews-surveys",
    titleAr:
      "بحث المستخدم (User Research): مقابلات واستبيانات وتحليلات بلا انحياز",
    titleEn: "User research: interviews, surveys, and analytics without bias",
    summaryAr:
      "لا تصميم بلا دليل. بحث المستخدم (User Research) يجمع ما يقوله الناس وما يفعلونه فعلًا: مقابلات معمقة (Interviews)، استبيانات (Surveys)، تحليلات سلوك (Analytics)، وملاحظة ميدانية (Field Observation). نتعلم صياغة أسئلة غير موجهة، تجنيد مشاركين ممثلين، وتحليل النتائج إلى رؤى (Insights) قابلة للتصميم لا انطباعات.",
    summaryEn:
      "No design without evidence. User research gathers what people say and what they actually do: in-depth interviews, surveys, behavior analytics, and field observation. We learn non-leading questions, recruiting representative participants, and turning findings into designable insights, not impressions.",
    duration: "75 دقيقة",
    source: "https://www.nngroup.com/articles/which-ux-research-methods/",
    prerequisitesAr: [
      "الدرس السابق: الفرق بين UI وUX والتفكير التصميمي ومرحلة التعاطف.",
      "أخلاقية: موافقة مستنيرة (Informed Consent) وخصوصية المشاركين في كل بحث.",
    ],
    prerequisitesEn: [
      "Previous lesson: UI vs UX, design thinking, and the empathize stage.",
      "Ethics: informed consent and participant privacy in every study.",
    ],
    objectivesAr: [
      "اختيار طريقة البحث المناسبة لسؤالك: نوعي أو كمي، سلوكي أو اتجاهي.",
      "كتابة دليل مقابلة (Interview Guide) بأسئلة مفتوحة غير موجهة.",
      "تصميم استبيان (Survey) بلا أسئلة مزدوجة أو محملة وانحياز ترتيب.",
      "قراءة تحليلات (Analytics) بلا الوقوع في فخ الارتباط والسببية.",
      "تحويل الملاحظات الخام إلى رؤى (Insights) مرتبة بالأثر والتكرار.",
    ],
    objectivesEn: [
      "Choose the right research method: qualitative or quantitative, behavioral or attitudinal.",
      "Write an interview guide with open, non-leading questions.",
      "Design a survey without double-barreled or loaded questions and order bias.",
      "Read analytics without the correlation-causation trap.",
      "Turn raw notes into insights ranked by impact and frequency.",
    ],
    explanationAr: [
      "خريطة طرق البحث محوران: نوعي (Qualitative) يجيب «لماذا؟» وكمي (Quantitative) يجيب «كم؟»؛ وسلوكي (Behavioral) يرصد ما يفعله الناس واتجاهي (Attitudinal) يسأل ما يقولونه. المقابلة نوعية اتجاهية، التحليلات كمية سلوكية، اختبار الاستخدام نوعي سلوكي، والاستبيان كمي اتجاهي. سؤالك يختار الطريقة: «لماذا يهجرون الدفع؟» مقابلة وملاحظة؛ «كم يهجرون؟» تحليلات.",
      "المقابلة الجيدة أسئلة عن الماضي لا المستقبل: «حدثني عن آخر مرة حجزت رحلة» لا «هل ستستخدم ميزة حجز ذكية؟» الناس يبالغون في نواياهم ويجاملون. اسأل عن وقائع محددة، وتعمق بـ«لماذا؟» و«ثم ماذا حدث؟»، واصمت بعد الإجابة؛ الصمت يستخرج أعمق الرؤى. خمس إلى ثماني مقابلات لكل شريحة تكشف الأنماط الكبرى عادة.",
      "الاستبيان يقيس الانتشار لا العمق، وأخطاؤه قاتلة بصمت: سؤال مزدوج «هل التصميم جميل وسريع؟» إجابته لا تُفسر؛ سؤال محمل «ألا توافق أن...؟» يوجه الإجابة؛ عينة من متابعيك على التواصل منحازة لعشاقك. استبيان قصير، أسئلة محايدة، مقياس متوازن، وعينة تمثل جمهورك الفعلي لا الأقرب إليك.",
      "التحليلات تخبرك أين ينزف المستخدمون لا لماذا. قمع تحويل (Funnel) يهبط 40% عند خطوة الدفع يحدد موضع المشكلة؛ المقابلات والاختبارات تفسرها. وانتبه: ارتباط لا يعني سببية؛ من يستخدم الميزة الجديدة يحتفظ أكثر قد يكون لأن المتحمسين يجربون أولًا. الدليل القوي مثلث: سلوك مقاس + تفسير نوعي + تجربة مقارنة.",
    ],
    explanationEn: [
      "The research-methods map has two axes: qualitative answers 'why?', quantitative answers 'how many?'; behavioral observes what people do, attitudinal asks what they say. Interviews are qualitative-attitudinal, analytics quantitative-behavioral, usability testing qualitative-behavioral, surveys quantitative-attitudinal. Your question picks the method: 'why do they abandon checkout?' needs interviews and observation; 'how many abandon?' needs analytics.",
      "Good interviews ask about the past, not the future: 'Tell me about the last time you booked a trip,' not 'Would you use a smart booking feature?' People overstate intentions and flatter. Ask about specific events, probe with 'why?' and 'then what happened?', and stay silent after answers; silence extracts the deepest insights. Five to eight interviews per segment usually reveal major patterns.",
      "Surveys measure prevalence, not depth, and their errors kill silently: a double-barreled 'Is the design beautiful and fast?' is uninterpretable; a loaded 'Don't you agree that...?' steers answers; sampling your social followers biases toward fans. Keep surveys short, questions neutral, scales balanced, and the sample representative of your real audience, not the nearest people.",
      "Analytics tell you where users bleed, not why. A funnel dropping 40% at payment locates the problem; interviews and tests explain it. Beware: correlation is not causation; users of a new feature retaining more may be because enthusiasts try first. Strong evidence triangulates: measured behavior + qualitative explanation + comparative experiment.",
    ],
    sections: [
      {
        title: {
          ar: "دليل مقابلة يفتح الكلام لا يوجهه",
          en: "An interview guide that opens talk, not steers it",
        },
        paragraphs: {
          ar: [
            "ابدأ بأسئلة سياق دافئة، ثم وقائع أخيرة محددة، ثم تعمق، واختم بـ«ما الذي لم أسألك عنه؟». تجنب أسئلة نعم/لا المغلقة والافتراضات «عندما تستخدم ميزتنا الرائعة...». سجّل بإذن، ودوّن اقتباسات حرفية؛ صوت المستخدم في التقرير أقنع من ملخصك.",
            "التجنيد (Recruiting) نصف الجودة: عرّف شريحتك بسلوك لا ديموغرافيا فقط — «حجز رحلة عبر الإنترنت في آخر 3 أشهر» أفضل من «عمر 25-35». استبعد العاملين في المجال نفسه والأقارب؛ يعرفون أكثر مما ينبغي ويجاملون أكثر مما ينبغي.",
          ],
          en: [
            "Start with warm context questions, then specific recent events, then probing, and close with 'What did I not ask about?' Avoid closed yes/no and loaded assumptions like 'When you use our amazing feature...'. Record with permission and capture verbatim quotes; the user's voice persuades more than your summary.",
            "Recruiting is half the quality: define segments by behavior, not only demographics—'booked a trip online in the last 3 months' beats 'age 25-35'. Exclude industry insiders and relatives; they know too much and flatter too much.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Interview guide — travel booking (45 min)\nWarm-up: Tell me about your last trip.\nEvent: Walk me through booking it, step by step.\nProbe: What was hardest? What did you do then?\nProbe: What did you compare before paying?\nClose: What should I have asked but did not?",
          explanation: {
            ar: "دليل مقابلة من الوقائع إلى التعمق.",
            en: "An interview guide from events to probing.",
          },
          expectedOutput: "Event: Walk me through booking it, step by step.",
        },
        table: {
          title: {
            ar: "قرار: أي طريقة لأي سؤال بحثي؟",
            en: "Decision: which method for which research question?",
          },
          headers: {
            ar: ["السؤال", "الطريقة", "لماذا"],
            en: ["Question", "Method", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "لماذا يهجرون الدفع؟",
                "مقابلات + اختبار استخدام",
                "تفسير الدوافع والعوائق",
              ],
              cellsEn: [
                "Why do they abandon checkout?",
                "Interviews + usability test",
                "Explains motives and barriers",
              ],
            },
            {
              cellsAr: [
                "كم نسبة الهجر وأين؟",
                "تحليلات وقمع تحويل",
                "قياس الحجم والموضع",
              ],
              cellsEn: [
                "How much abandonment, where?",
                "Analytics and funnel",
                "Measures size and location",
              ],
            },
            {
              cellsAr: [
                "ما مدى انتشار الرضا؟",
                "استبيان ممثل",
                "نسب بهامش خطأ معروف",
              ],
              cellsEn: [
                "How widespread is satisfaction?",
                "Representative survey",
                "Percentages with known error",
              ],
            },
            {
              cellsAr: [
                "كيف يعملون في بيئتهم؟",
                "ملاحظة ميدانية",
                "سياق حقيقي لا مختبر",
              ],
              cellsEn: [
                "How do they work in context?",
                "Field observation",
                "Real context, not lab",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن آخر مرة، لا عن الرأي العام",
            en: "Tip: ask about the last time, not general opinion",
          },
          body: {
            ar: "«آخر مرة» تستدعي ذاكرة وقائع؛ «عادةً» تستدعي صورة ذاتية مثالية.",
            en: "'Last time' recalls facts; 'usually' recalls an idealized self-image.",
          },
        },
      },
      {
        title: {
          ar: "استبيان نظيف: محايد وقصير وممثل",
          en: "A clean survey: neutral, short, representative",
        },
        paragraphs: {
          ar: [
            "كل سؤال يجب أن يغيّر قرارًا؛ إن لم تعرف ماذا ستفعل بإجابته احذفه. مقاييس ليكرت (Likert Scale) متوازنة بخمس درجات وخيار «لا ينطبق». رتّب من العام إلى الخاص، وضع الديموغرافيا أخيرًا، واختبر الاستبيان على ثلاثة أشخاص قبل إطلاقه؛ ستكتشف غموضًا لم تره.",
            "حجم العينة يحدد هامش الخطأ: 100 إجابة ±10% تقريبًا، 400 إجابة ±5%. لا تعرض نسبًا بعشرية من عينة صغيرة توهم الدقة. ووثّق من أجاب ومن لم يجب؛ انحياز عدم الاستجابة (Nonresponse Bias) يخفي الغاضبين الذين غادروا أصلًا.",
          ],
          en: [
            "Every question must change a decision; if you do not know what its answer would change, delete it. Balanced five-point Likert scales with a 'not applicable' option. Order general to specific, demographics last, and pilot with three people before launch; you will find ambiguity you missed.",
            "Sample size sets margin of error: 100 responses ≈ ±10%, 400 ≈ ±5%. Do not show decimal percentages from tiny samples feigning precision. Document who responded and who did not; nonresponse bias hides the angry users who already left.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Bad:  Is our app beautiful and fast? (double-barreled)\nBad:  Don't you love our new design? (loaded)\nGood: How easy was completing your last order?\n      1 Very hard ... 5 Very easy / Not applicable\nGood: Which one feature would you miss most? [open]",
          explanation: {
            ar: "أسئلة مريضة وأسئلة سليمة جنبًا إلى جنب.",
            en: "Sick questions and healthy ones side by side.",
          },
          expectedOutput: "Good: How easy was completing your last order?",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عينة المعجبين تكذب بلطف",
            en: "Warning: a fan sample lies politely",
          },
          body: {
            ar: "استبيان متابعيك يقيس رضا من بقوا، لا أسباب رحيل من غادروا.",
            en: "Surveying your followers measures survivors' satisfaction, not why leavers left.",
          },
        },
      },
      {
        title: {
          ar: "من الملاحظات إلى الرؤى: التحليل الموضوعي",
          en: "From notes to insights: thematic analysis",
        },
        paragraphs: {
          ar: [
            "اجمع الاقتباسات والملاحظات، ورمّزها (Coding) بوسوم قصيرة، ثم جمّع الوسوم في موضوعات (Themes)، ثم صغ كل موضوع رؤية: «المستخدمون يؤجلون الدفع خوفًا من رسوم خفية، فيقارنون السعر النهائي في تبويب آخر». الرؤية الجيدة تربط ملاحظة بسلوك بأثر على المنتج، وتقترح اتجاه تصميم.",
            "رتّب الرؤى بشدة الأثر وتكراره وكلفة الإصلاح. رؤية واحدة شديدة — «لا أحد وجد زر إتمام الشراء» — تسبق عشر ملاحظات تجميلية. وشارك الرؤى بقصص واقتباسات وأرقام معًا؛ الفريق يقتنع بالثلاثة لا بواحد.",
          ],
          en: [
            "Collect quotes and notes, code them with short tags, group tags into themes, then phrase each theme as an insight: 'Users delay payment fearing hidden fees, so they compare final prices in another tab.' A good insight links observation to behavior to product impact, and suggests a design direction.",
            "Rank insights by severity, frequency, and fix cost. One severe insight—'nobody found the checkout button'—outranks ten cosmetic notes. Share insights as stories, quotes, and numbers together; teams are persuaded by all three.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Tag frequency from 8 interviews (thematic coding)\nfrom collections import Counter\ntags = ['hidden fees','slow search','hidden fees',\n        'guest checkout','hidden fees','slow search',\n        'hidden fees','guest checkout']\nfor tag, n in Counter(tags).most_common():\n    print(f'{tag:15s} {n}/8 participants')",
          explanation: {
            ar: "تكرار الوسوم يرتب الموضوعات قبل صياغة الرؤى.",
            en: "Tag frequency ranks themes before phrasing insights.",
          },
          expectedOutput: "hidden fees     4/8 participants\nslow search     2/8 participants\nguest checkout  2/8 participants",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الرؤية ليست ملاحظة",
            en: "Note: an insight is not an observation",
          },
          body: {
            ar: "«4 من 8 ذكروا الرسوم» ملاحظة؛ «الخوف من الرسوم يدفع للمقارنة الخارجية» رؤية قابلة للتصميم.",
            en: "'4 of 8 mentioned fees' is an observation; 'fee fear drives external comparison' is a designable insight.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سؤال الناس عما سيفعلونه",
          en: "Mistake: asking people what they will do",
        },
        body: {
          ar: "النوايا المعلنة تتضخم؛ «سأشتري» في مقابلة لا تساوي بطاقة ائتمان في متجر. اسأل عن الماضي وراقب السلوك.",
          en: "Stated intentions inflate; 'I would buy' in an interview is not a credit card in a store. Ask about the past, watch behavior.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحث لتأكيد قرار متخذ",
          en: "Mistake: research to confirm a made decision",
        },
        body: {
          ar: "إن كان الحل مقررًا سلفًا فالبحث مسرحية. حدد قبل البحث ما النتيجة التي ستغير قرارك.",
          en: "If the solution is pre-decided, research is theater. Decide beforehand what result would change your mind.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجنيد الأصدقاء والزملاء",
          en: "Mistake: recruiting friends and colleagues",
        },
        body: {
          ar: "يعرفون المنتج والمصطلحات ويجاملونك؛ نتائجهم لا تمثل مستخدمك الحقيقي.",
          en: "They know the product and jargon and flatter you; their results do not represent real users.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إصلاح أسئلة موجهة",
          en: "Exercise: fix leading questions",
        },
        prompt: {
          ar: "أعد صياغة ثلاثة أسئلة موجهة من عندك إلى أسئلة محايدة عن وقائع أخيرة، واشرح انحياز كل أصل.",
          en: "Rewrite three leading questions of your own into neutral questions about recent events, explaining each original's bias.",
        },
        requirements: {
          ar: [
            "ثلاثة أزواج: قبل وبعد مع شرح الانحياز.",
            "كل سؤال جديد عن واقعة محددة أخيرة.",
          ],
          en: [
            "Three before/after pairs with bias explained.",
            "Each new question about a specific recent event.",
          ],
        },
        hint: {
          ar: "احذف الصفات الإيجابية من السؤال أولًا.",
          en: "Delete positive adjectives from the question first.",
        },
        solution: {
          language: "text",
          code: "Before: Don't you love our fast new checkout?\nAfter:  Walk me through your last checkout.\n        Where, if anywhere, did you slow down?\nBias removed: loaded praise + yes/no closure",
          explanation: {
            ar: "السؤال المحايد يفتح قصة؛ الموجه يستخرج مجاملة.",
            en: "A neutral question opens a story; a leading one extracts flattery.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة بحث مصغرة",
          en: "Exercise: a mini research plan",
        },
        prompt: {
          ar: "لمنتج تختاره اكتب خطة بحث: سؤال رئيس، طريقتان متكاملتان، شريحة مشاركين، وثلاثة قرارات ستتغير بالنتائج.",
          en: "For a product you choose, write a research plan: main question, two complementary methods, participant segment, and three decisions results would change.",
        },
        requirements: {
          ar: ["طريقة نوعية وأخرى كمية على الأقل.", "معيار تجنيد سلوكي واضح."],
          en: [
            "At least one qualitative and one quantitative method.",
            "A clear behavioral recruiting criterion.",
          ],
        },
        hint: {
          ar: "ابدأ بالقرار الذي تريد اتخاذه ثم ارجع للسؤال.",
          en: "Start from the decision you must make, then work back to the question.",
        },
        solution: {
          language: "text",
          code: "Question: Why do new users skip onboarding?\nMethods: funnel analytics (where) +\n         6 interviews, signed up <7d, skipped (why)\nDecisions: shorten flow? defer steps? add value preview?",
          explanation: {
            ar: "خطة تربط الطرق بقرارات لا بجمع بيانات للزينة.",
            en: "A plan tying methods to decisions, not data collection for decoration.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سؤالك يختار الطريقة: لماذا نوعي، كم كمي، فعل سلوكي، قول اتجاهي.",
      "المقابلات عن وقائع أخيرة لا نوايا مستقبلية، بأسئلة مفتوحة محايدة.",
      "الاستبيان قصير محايد ممثل، وحجم عينته يحدد هامش خطئه.",
      "التحليلات تحدد موضع النزيف؛ البحث النوعي يفسر سببه.",
      "الرؤية تربط ملاحظة بسلوك بأثر واتجاه تصميم.",
    ],
    takeawaysEn: [
      "Your question picks the method: why=qualitative, how many=quantitative, do=behavioral, say=attitudinal.",
      "Interviews ask about recent events, not future intentions, with open neutral questions.",
      "Surveys are short, neutral, representative; sample size sets margin of error.",
      "Analytics locate the bleeding; qualitative research explains its cause.",
      "An insight links observation to behavior to impact to design direction.",
    ],
    glossary: [
      {
        term: "بحث المستخدم (User Research)",
        definition: {
          ar: "دراسة منهجية للمستخدمين وسلوكهم وسياقهم لتوجيه التصميم.",
          en: "Systematic study of users, behavior, and context to guide design.",
        },
      },
      {
        term: "سؤال موجه (Leading Question)",
        definition: {
          ar: "سؤال يوحي بالإجابة المرغوبة ويفسد البيانات.",
          en: "A question suggesting the desired answer, corrupting data.",
        },
      },
      {
        term: "قمع التحويل (Conversion Funnel)",
        definition: {
          ar: "خطوات متتابعة ونسب انتقال المستخدمين بينها.",
          en: "Sequential steps and user transition rates between them.",
        },
      },
      {
        term: "الرؤية (Insight)",
        definition: {
          ar: "فهم قابل للتصميم يربط ملاحظة بسلوك وأثر.",
          en: "Designable understanding linking observation, behavior, impact.",
        },
      },
      {
        term: "الموافقة المستنيرة (Informed Consent)",
        definition: {
          ar: "إذن المشارك بعد فهم هدف البحث واستخدام بياناته.",
          en: "Participant permission after understanding purpose and data use.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Bad:  Is our app beautiful and fast? (double-barreled)\nBad:  Don't you love our new design? (loaded)\nGood: How easy was completing your last order?\n      1 Very hard ... 5 Very easy / Not applicable\nGood: Which one feature would you miss most? [open]",
    quiz: [
      {
        questionAr:
          "تريد معرفة لماذا يهجر المستخدمون الدفع. الطريقة الأنسب بداية؟",
        questionEn:
          "You want to know why users abandon checkout. Best starting method?",
        optionsAr: [
          "استبيان رضا عام لمتابعيك",
          "مقابلات واختبار استخدام لتفسير الدوافع والعوائق",
          "عدّ الإعجابات على منشور",
          "سؤال الفريق عن رأيه",
        ],
        optionsEn: [
          "A general satisfaction survey of your followers",
          "Interviews and usability testing to explain motives and barriers",
          "Counting likes on a post",
          "Asking the team its opinion",
        ],
        answer: 1,
        explanationAr: "«لماذا» سؤال نوعي؛ الأرقام وحدها تحدد الموضع لا السبب.",
        explanationEn:
          "'Why' is qualitative; numbers alone locate, not explain.",
      },
      {
        questionAr: "أي سؤال مقابلة سليم؟",
        questionEn: "Which interview question is sound?",
        optionsAr: [
          "ألا تحب ميزة الحجز الذكي الجديدة؟",
          "هل ستستخدم تطبيقنا يوميًا؟",
          "حدثني عن آخر مرة حجزت فيها رحلة، خطوة بخطوة",
          "تصميمنا جميل وسريع، صحيح؟",
        ],
        optionsEn: [
          "Don't you love our new smart booking feature?",
          "Will you use our app daily?",
          "Tell me about the last time you booked a trip, step by step",
          "Our design is beautiful and fast, right?",
        ],
        answer: 2,
        explanationAr: "واقعة أخيرة محددة بلا توجيه ولا تنبؤ مستقبلي.",
        explanationEn:
          "A specific recent event, no leading, no future prediction.",
      },
      {
        questionAr: "استبيان من 80 إجابة يعرض «63.7% راضون». المشكلة؟",
        questionEn:
          "A survey of 80 responses reports '63.7% satisfied.' The problem?",
        optionsAr: [
          "النسبة يجب أن تكون 100%",
          "الاستبيانات لا تقيس الرضا أبدًا",
          "العينة كبيرة جدًا",
          "دقة وهمية: هامش الخطأ قرب ±11% فالعشرية بلا معنى",
        ],
        optionsEn: [
          "The percentage should be 100%",
          "Surveys can never measure satisfaction",
          "The sample is too large",
          "False precision: margin of error is about ±11%, so decimals are meaningless",
        ],
        answer: 3,
        explanationAr: "حجم العينة يحدد هامش الخطأ؛ لا تعرض دقة لا تملكها.",
        explanationEn:
          "Sample size sets margin of error; do not display precision you do not have.",
      },
      {
        questionAr:
          "مستخدمو الميزة الجديدة يحتفظون أكثر. استنتاج متسرع يجب تجنبه؟",
        questionEn:
          "New-feature users retain more. Which hasty conclusion must be avoided?",
        optionsAr: [
          "الميزة سبب الاحتفاظ؛ فقد يكون المتحمسون جرّبوها أولًا",
          "يستحق الأمر تجربة مقارنة",
          "الارتباط يستحق التحقق",
          "قد توجد عوامل مربكة",
        ],
        optionsEn: [
          "The feature causes retention; enthusiasts may have tried it first",
          "It deserves a comparative experiment",
          "The correlation deserves verification",
          "Confounding factors may exist",
        ],
        answer: 0,
        explanationAr: "الارتباط لا يعني سببية دون تجربة مضبوطة.",
        explanationEn:
          "Correlation is not causation without a controlled experiment.",
      },
    ],
  },
  {
    slug: "personas-empathy-journey-maps",
    titleAr:
      "الشخصيات (Personas) وخرائط التعاطف والرحلة (Empathy & Journey Maps)",
    titleEn: "Personas, empathy maps, and journey maps",
    summaryAr:
      "تحويل البحث إلى أدوات تصميم حية: شخصيات مستخدم (Personas) مبنية على بيانات لا خيال، خريطة تعاطف (Empathy Map) لما يقوله المستخدم ويفكر ويشعر ويفعل، وخريطة رحلة (Journey Map) بمراحلها ونقاط ألمها (Pain Points) وفرصها (Opportunities) من الوعي حتى الولاء.",
    summaryEn:
      "Turning research into living design tools: data-based user personas, not fiction; an empathy map of what users say, think, feel, and do; and a journey map with stages, pain points, and opportunities from awareness to loyalty.",
    duration: "70 دقيقة",
    source: "https://www.nngroup.com/articles/persona/",
    prerequisitesAr: [
      "الدرس السابق: بحث المستخدم وجمع الرؤى من مقابلات واستبيانات وتحليلات.",
      "رؤى بحث حقيقية أو افتراضية موثقة المصدر لبناء الشخصيات عليها.",
    ],
    prerequisitesEn: [
      "Previous lesson: user research and gathering insights from interviews, surveys, analytics.",
      "Real or documented hypothetical research insights to build personas on.",
    ],
    objectivesAr: [
      "بناء شخصية مستخدم (Persona) من بيانات بحث بأهداف وإحباطات وسلوك.",
      "التمييز بين شخصية أولية (Primary Persona) وثانوية وسلبية مضادة.",
      "رسم خريطة تعاطف (Empathy Map) بأرباعها الأربعة من اقتباسات حقيقية.",
      "رسم خريطة رحلة (Journey Map) بمراحل وأفعال ومشاعر ونقاط ألم وفرص.",
      "استخدام هذه الأدوات في قرارات تصميم ونقاشات فريق لا تعليقها على الحائط.",
    ],
    objectivesEn: [
      "Build a user persona from research data with goals, frustrations, behavior.",
      "Distinguish primary, secondary, and anti-personas.",
      "Draw an empathy map's four quadrants from real quotes.",
      "Draw a journey map with stages, actions, feelings, pain points, opportunities.",
      "Use these tools in design decisions and team debates, not wall decoration.",
    ],
    explanationAr: [
      "الشخصية (Persona) نموذج أثري لشريحة مستخدمين حقيقية: اسم وصورة لإنسانية التذكر، لكن قلبها أهداف (Goals) وإحباطات (Frustrations) وسلوكيات وسياق واقتباس يلخصها. شخصية بلا بيانات بحث خيال أدبي خطير: يصمم الفريق لشخص لا وجود له بثقة كاملة. كل ادعاء في الشخصية يجب أن يشير إلى دليل: مقابلة أو تحليل أو استبيان.",
      "لا تصمم للجميع في آن: شخصية أولية (Primary Persona) واحدة تقود القرارات عند التعارض، وثانوية تُخدم دون إضرار بالأولية، وشخصية مضادة (Anti-Persona) لمن لا تخدمهم عمدًا — كالمحتال أو الباحث عن مجاني فقط — حتى لا تنحرف المزايا. سؤال «لمن هذا؟» يختصر نقاشات طويلة حين تكون الإجابة شخصية محددة لا «المستخدمين».",
      "خريطة التعاطف (Empathy Map) أربعة أرباع: يقول (Says) اقتباسات حرفية، يفكر (Thinks) ما لا يقال بصوت، يشعر (Feels) عواطف ومخاوف، يفعل (Does) سلوك مرصود. قيمتها في التناقضات: يقول «السعر لا يهمني» ويفعل مقارنة أسعار في ثلاثة تبويبات. التناقض بين القول والفعل منجم رؤى التصميم.",
      "خريطة الرحلة (Journey Map) تصور تجربة عبر الزمن: مراحل (وعي، بحث، شراء، استخدام، دعم، ولاء)، في كل مرحلة أفعال المستخدم وأفكاره ومشاعره على منحنى عاطفي ونقاط تماس (Touchpoints) ونقاط ألم وفرص تحسين. تكشف أن أشد ألم قد يكون خارج الشاشة: انتظار توصيل أو رد دعم. صمم الرحلة كلها لا الشاشات فقط.",
    ],
    explanationEn: [
      "A persona is an archetype of a real user segment: name and photo for memorability, but its heart is goals, frustrations, behaviors, context, and a summarizing quote. A persona without research data is dangerous fiction: the team designs confidently for someone who does not exist. Every claim in a persona should point to evidence: interview, analytics, or survey.",
      "Do not design for everyone at once: one primary persona leads decisions under conflict, secondary personas are served without harming the primary, and an anti-persona names who you deliberately do not serve—fraudsters or free-only seekers—so features do not drift. 'Who is this for?' shortens long debates when the answer is a specific persona, not 'users.'",
      "An empathy map has four quadrants: Says (verbatim quotes), Thinks (unspoken thoughts), Feels (emotions and fears), Does (observed behavior). Its value lies in contradictions: says 'price does not matter to me' but does price comparison across three tabs. The say-do gap is a goldmine of design insight.",
      "A journey map visualizes experience over time: stages (awareness, research, purchase, use, support, loyalty), each with user actions, thoughts, feelings on an emotional curve, touchpoints, pain points, and improvement opportunities. It reveals the worst pain may be off-screen: delivery waiting or support replies. Design the whole journey, not only screens.",
    ],
    sections: [
      {
        title: {
          ar: "شخصية تُبنى على دليل لا على خيال",
          en: "A persona built on evidence, not imagination",
        },
        paragraphs: {
          ar: [
            "ابدأ بتجميع أنماط سلوكية من البحث: من يبحث عن سعر، من يبحث عن سرعة، من يخاف الخطأ. كل نمط متكرر مرشح شخصية. املأ: هدف رئيس، مهام متكررة، إحباطات موثقة، سياق استخدام (جهاز، مكان، وقت)، مستوى خبرة تقنية، واقتباس حقيقي. احذف كل تفصيل لا يغير قرار تصميم: لون السيارة المفضل زينة.",
            "حدّث الشخصيات كلما جاء بحث جديد، وعلّم افتراضاتها بعلامة حتى تتحقق. شخصية عمرها سنتان لمنتج تغير جمهوره بوصلة مكسورة. واجعلها حاضرة في النقاش: «هل سارة، المشغولة على هاتفها في المترو، ستكمل هذا النموذج؟» سؤال يهزم «المستخدم سيجدها سهلة».",
          ],
          en: [
            "Start by clustering behavioral patterns from research: price seekers, speed seekers, error-fearers. Each recurring pattern is a persona candidate. Fill in: main goal, recurring tasks, documented frustrations, usage context (device, place, time), tech expertise, and a real quote. Delete every detail that changes no design decision: favorite car color is decoration.",
            "Update personas as new research arrives and mark assumptions until verified. A two-year-old persona for a product whose audience changed is a broken compass. Keep it present in debate: 'Will Sara, busy on her phone in the metro, finish this form?' beats 'users will find it easy.'",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Persona: Sara, 34, clinic receptionist (PRIMARY)\nGoal: book family appointments in <2 min on phone\nContext: metro commute, one hand, patchy signal\nFrustration: forms lose data when connection drops\nQuote: 'If it asks twice, I close it.' (Interview #4)\nEvidence: 6/8 interviews, 71% mobile traffic",
          explanation: {
            ar: "بطاقة شخصية كل ادعاء فيها مربوط بدليل.",
            en: "A persona card with every claim tied to evidence.",
          },
          expectedOutput:
            "Quote: 'If it asks twice, I close it.' (Interview #4)",
        },
        table: {
          title: {
            ar: "قرار: أي أداة لأي سؤال؟",
            en: "Decision: which tool for which question?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "المخرج"],
            en: ["Question", "Tool", "Output"],
          },
          rows: [
            {
              cellsAr: [
                "لمن نصمم؟",
                "شخصيات (Personas)",
                "شريحة أولية بأهداف وإحباطات",
              ],
              cellsEn: [
                "Who do we design for?",
                "Personas",
                "Primary segment with goals and frustrations",
              ],
            },
            {
              cellsAr: [
                "ماذا يشعر ويفكر؟",
                "خريطة تعاطف (Empathy Map)",
                "فجوات قول وفعل",
              ],
              cellsEn: [
                "What do they feel and think?",
                "Empathy map",
                "Say-do gaps",
              ],
            },
            {
              cellsAr: [
                "أين يتألم عبر الزمن؟",
                "خريطة رحلة (Journey Map)",
                "نقاط ألم وفرص مرتبة",
              ],
              cellsEn: [
                "Where do they hurt over time?",
                "Journey map",
                "Ranked pain points and opportunities",
              ],
            },
            {
              cellsAr: [
                "لمن لا نصمم؟",
                "شخصية مضادة (Anti-Persona)",
                "حدود نطاق واضحة",
              ],
              cellsEn: [
                "Who do we not design for?",
                "Anti-persona",
                "Clear scope boundaries",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شخصية من خيال الفريق أخطر من لا شخصية",
            en: "Warning: a persona from team imagination is worse than none",
          },
          body: {
            ar: "تمنح ثقة زائفة وتبرر قرارات بلا دليل. إن غاب البحث سمّها افتراضًا وخطط للتحقق.",
            en: "It grants false confidence and justifies decisions without evidence. Without research, label it an assumption and plan verification.",
          },
        },
      },
      {
        title: {
          ar: "خريطة التعاطف: أين يتناقض القول والفعل؟",
          en: "Empathy map: where do say and do contradict?",
        },
        paragraphs: {
          ar: [
            "املأ الأرباع من مادة بحث حقيقية لا تخمين جلسة عصف. «يقول» اقتباسات، «يفعل» ملاحظات سلوك، «يفكر ويشعر» استنتاج معلّم كاستنتاج. ثم ابحث عن فجوات: يقول يريد مزايا أكثر ويفعل استخدام ثلاث فقط؛ يشعر بقلق أمني ويفعل إعادة كلمة المرور نفسها. كل فجوة فرضية تصميم.",
            "خريطة تعاطف لكل شخصية رئيسية تكفي؛ لا ترسم عشر خرائط تنسى كلها. استخدمها قبل جلسات الأفكار لتذكير الفريق بإنسان حقيقي، وبعد الاختبارات لتحديثها بما تعلمتموه. أداة حية تتغير أو وثيقة ميتة.",
          ],
          en: [
            "Fill quadrants from real research material, not brainstorm guessing. Says = quotes, Does = observed behavior, Thinks/Feels = inference labeled as inference. Then hunt gaps: says wants more features, does use only three; feels security anxiety, does reuse the same password. Each gap is a design hypothesis.",
            "One empathy map per primary persona suffices; do not draw ten that all get forgotten. Use it before ideation to remind the team of a real human, and after testing to update it with learning. A living tool that changes, or a dead document.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Empathy map — Sara (clinic booking)\nSAYS:  'Just let me pick a time quickly.'\nTHINKS:'Will they charge me if I cancel?'\nFEELS: anxious about double-booking, rushed\nDOES:  screenshots confirmation, calls to verify\nGAP: says app is fine, but phones to confirm ->\n     trust gap: add verifiable booking code",
          explanation: {
            ar: "فجوة قول وفعل تتحول فرضية تصميم.",
            en: "A say-do gap becomes a design hypothesis.",
          },
          expectedOutput: "GAP: says app is fine, but phones to confirm ->",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقتباس واحد حقيقي يهزم فقرة تخمين",
            en: "Tip: one real quote beats a paragraph of guessing",
          },
          body: {
            ar: "دوّن مصدر كل عنصر في الخريطة: مقابلة رقم كذا أو تحليل كذا.",
            en: "Note each map element's source: interview number or analytics report.",
          },
        },
      },
      {
        title: {
          ar: "خريطة الرحلة: المنحنى العاطفي يكشف الأولويات",
          en: "Journey map: the emotional curve reveals priorities",
        },
        paragraphs: {
          ar: [
            "ارسم مراحل الرحلة أفقيًا، وتحت كل مرحلة: فعل المستخدم، نقطة التماس، شعوره على مقياس من -2 إلى +2، نقطة الألم، والفرصة. المنحنى العاطفي (Emotional Curve) يجعل أشد انخفاض أولوية إصلاح واضحة للجميع بلا جدال. أضف بيانات حقيقية: نسبة هجر كل مرحلة وزمنها.",
            "رحلة «الحالة الحالية» (Current State) توثق الواقع بألمه؛ رحلة «الحالة المستقبلية» (Future State) تصمم التحسين. لا تخلطهما في خريطة واحدة متفائلة تخفي المشاكل. واشمل ما قبل المنتج وبعده: إعلان وعد، توصيل، دعم، إلغاء؛ التجربة لا تبدأ عند تسجيل الدخول.",
          ],
          en: [
            "Draw journey stages horizontally; under each: user action, touchpoint, feeling on a -2 to +2 scale, pain point, and opportunity. The emotional curve makes the deepest dip everyone's obvious fix priority. Add real data: abandonment rate and time per stage.",
            "A current-state journey documents reality with its pain; a future-state journey designs improvement. Do not merge them into one optimistic map hiding problems. Include before and after the product: ad promise, delivery, support, cancellation; experience does not start at login.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Journey — clinic booking (Sara)\nStage:   Discover  Book     Pay      Visit    Follow-up\nFeeling:   +1       -2       -1        +2        +1\nPain:    -        form     hidden   -         no reminder\n                  resets   fees\nOpportunity: autosave, total price upfront, reminders",
          explanation: {
            ar: "منحنى عاطفي يحدد أشد نقطة ألم وأولويتها.",
            en: "An emotional curve pinpointing the worst pain and its priority.",
          },
          expectedOutput: "Feeling:   +1       -2       -1        +2        +1",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أشد ألم قد يكون خارج الشاشة",
            en: "Note: the worst pain may be off-screen",
          },
          body: {
            ar: "انتظار بلا معلومة ورد دعم بطيء يدمران تجربة شاشاتها مثالية.",
            en: "Uninformed waiting and slow support replies destroy an experience with perfect screens.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شخصية ديموغرافية فقط",
          en: "Mistake: a demographics-only persona",
        },
        body: {
          ar: "«أحمد، 30، مهندس» لا يصمم شيئًا. الأهداف والسلوك والسياق هي ما يقود القرارات.",
          en: "'Ahmed, 30, engineer' designs nothing. Goals, behavior, and context drive decisions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خمس شخصيات أولية",
          en: "Mistake: five primary personas",
        },
        body: {
          ar: "إن كان الجميع أولوية فلا أولوية. شخصية أولية واحدة تحسم التعارضات.",
          en: "If everyone is a priority, nothing is. One primary persona resolves conflicts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خريطة رحلة من داخل الشركة",
          en: "Mistake: an inside-out journey map",
        },
        body: {
          ar: "مراحل بأسماء أقسامكم الداخلية لا أفعال المستخدم. ارسم بعيون المستخدم لا الهيكل التنظيمي.",
          en: "Stages named after your internal departments, not user actions. Draw through the user's eyes, not the org chart.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بطاقة شخصية بدليل",
          en: "Exercise: an evidence-based persona card",
        },
        prompt: {
          ar: "ابنِ شخصية أولية لمنتج تختاره من ملاحظات بحث حقيقية أو مقابلات تجريها، واربط كل ادعاء بمصدره.",
          en: "Build a primary persona for a chosen product from real research notes or interviews you run, tying each claim to its source.",
        },
        requirements: {
          ar: [
            "هدف وإحباطان وسياق واقتباس حقيقي.",
            "علامة «افتراض» على كل ما لم يتحقق بعد.",
          ],
          en: [
            "A goal, two frustrations, context, and a real quote.",
            "An 'assumption' mark on anything unverified.",
          ],
        },
        hint: {
          ar: "قابل ثلاثة أشخاص قبل كتابة البطاقة.",
          en: "Interview three people before writing the card.",
        },
        solution: {
          language: "text",
          code: "Persona: Omar, delivery rider (PRIMARY)\nGoal: accept best-paying order without stopping\nContext: motorcycle, gloves, sunlight glare\nFrustration: tiny tap targets; audio alerts missed\nQuote: 'I tap with my knuckle.' (Field obs. #2)",
          explanation: {
            ar: "سياق فيزيائي حقيقي يقود قرارات حجم وتباين وصوت.",
            en: "Real physical context drives size, contrast, and audio decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة رحلة بمنحنى عاطفي",
          en: "Exercise: a journey map with emotional curve",
        },
        prompt: {
          ar: "ارسم رحلة حجز أو شراء من خمس مراحل بمشاعر ونقاط ألم وفرصة لكل مرحلة، وحدد أولوية إصلاح واحدة مبررة.",
          en: "Draw a booking or purchase journey in five stages with feelings, pain points, and an opportunity per stage, naming one justified fix priority.",
        },
        requirements: {
          ar: [
            "خمس مراحل من قبل المنتج إلى بعده.",
            "أولوية واحدة بشدة ألم وتكرار.",
          ],
          en: [
            "Five stages from before the product to after it.",
            "One priority justified by pain severity and frequency.",
          ],
        },
        hint: {
          ar: "عش الرحلة بنفسك وسجّل شعورك لحظة بلحظة.",
          en: "Live the journey yourself and log feelings moment by moment.",
        },
        solution: {
          language: "text",
          code: "Discover +1 | Compare 0 | Checkout -2 | Wait -1 | Use +2\nWorst dip: checkout surprise fees (38% abandon)\nPriority fix: total price on product page",
          explanation: {
            ar: "المنحنى والبيانات معًا يحسمان الأولوية.",
            en: "Curve plus data together settle the priority.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشخصية نموذج شريحة حقيقية بأهداف وإحباطات وسياق ودليل.",
      "شخصية أولية واحدة تحسم التعارض؛ المضادة تحدد من لا تخدم.",
      "خريطة التعاطف تكشف فجوات القول والفعل الذهبية.",
      "خريطة الرحلة ترسم المشاعر والألم عبر الزمن كله لا الشاشات فقط.",
      "أدوات حية تُحدّث بالبحث الجديد أو وثائق ميتة على الحائط.",
    ],
    takeawaysEn: [
      "A persona models a real segment with goals, frustrations, context, evidence.",
      "One primary persona resolves conflicts; the anti-persona bounds scope.",
      "Empathy maps reveal golden say-do gaps.",
      "Journey maps chart feelings and pain across all time, not only screens.",
      "Living tools updated by new research, or dead wall documents.",
    ],
    glossary: [
      {
        term: "شخصية المستخدم (Persona)",
        definition: {
          ar: "نموذج أثري لشريحة مستخدمين مبني على بحث.",
          en: "Archetype of a user segment built on research.",
        },
      },
      {
        term: "خريطة التعاطف (Empathy Map)",
        definition: {
          ar: "أرباع يقول ويفكر ويشعر ويفعل لمستخدم نموذجي.",
          en: "Says/thinks/feels/does quadrants for a typical user.",
        },
      },
      {
        term: "خريطة الرحلة (Journey Map)",
        definition: {
          ar: "تصور مراحل تجربة ومشاعرها ونقاط ألمها عبر الزمن.",
          en: "Visualization of experience stages, feelings, pain over time.",
        },
      },
      {
        term: "نقطة ألم (Pain Point)",
        definition: {
          ar: "لحظة إحباط أو عائق في رحلة المستخدم.",
          en: "A frustration or obstacle moment in the user journey.",
        },
      },
      {
        term: "نقطة تماس (Touchpoint)",
        definition: {
          ar: "كل لقاء بين المستخدم والمنتج أو العلامة.",
          en: "Every encounter between user and product or brand.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Empathy map — Sara (clinic booking)\nSAYS:  'Just let me pick a time quickly.'\nTHINKS:'Will they charge me if I cancel?'\nFEELS: anxious about double-booking, rushed\nDOES:  screenshots confirmation, calls to verify\nGAP: says app is fine, but phones to confirm ->\n     trust gap: add verifiable booking code",
    quiz: [
      {
        questionAr: "شخصية كتبها الفريق في جلسة عصف بلا أي بحث. الخطر الأكبر؟",
        questionEn:
          "A persona written in a brainstorm with no research. The biggest danger?",
        optionsAr: [
          "الاسم غير واقعي",
          "الصورة غير مناسبة",
          "ثقة زائفة بتصميم لشخص قد لا يوجد",
          "البطاقة طويلة",
        ],
        optionsEn: [
          "The name is unrealistic",
          "The photo is unsuitable",
          "False confidence designing for someone who may not exist",
          "The card is too long",
        ],
        answer: 2,
        explanationAr: "الشخصية بلا دليل خيال يبرر قرارات بلا أساس.",
        explanationEn:
          "A persona without evidence is fiction justifying baseless decisions.",
      },
      {
        questionAr:
          "مستخدم يقول «السعر لا يهمني» ويقارن في ثلاثة تبويبات. أين يظهر هذا في خريطة التعاطف؟",
        questionEn:
          "A user says 'price doesn't matter' yet compares in three tabs. Where does this show in an empathy map?",
        optionsAr: [
          "في ربع «يشعر» فقط",
          "لا يظهر أصلًا",
          "في اسم الشخصية",
          "فجوة بين «يقول» و«يفعل» تكشف دافعًا حقيقيًا",
        ],
        optionsEn: [
          "Only in the Feels quadrant",
          "It does not show at all",
          "In the persona's name",
          "A gap between Says and Does revealing a real driver",
        ],
        answer: 3,
        explanationAr: "تناقض القول والفعل منجم رؤى في خريطة التعاطف.",
        explanationEn:
          "Say-do contradiction is an insight goldmine in empathy maps.",
      },
      {
        questionAr: "فريق يخدم الجميع بلا شخصية أولية. النتيجة المعتادة؟",
        questionEn:
          "A team serves everyone with no primary persona. The usual result?",
        optionsAr: [
          "قرارات متناقضة ومنتج متوسط للجميع ممتاز لا أحد",
          "منتج مثالي لكل الشرائح",
          "سرعة قرار أعلى",
          "رضا شامل",
        ],
        optionsEn: [
          "Contradictory decisions and a product mediocre for all, excellent for none",
          "A perfect product for every segment",
          "Faster decisions",
          "Universal satisfaction",
        ],
        answer: 0,
        explanationAr: "الأولية الواحدة تحسم التعارضات بين احتياجات الشرائح.",
        explanationEn:
          "One primary persona resolves conflicts between segment needs.",
      },
      {
        questionAr:
          "أشد انخفاض في المنحنى العاطفي لخريطة رحلة عند «انتظار التوصيل بلا معلومة». الدرس؟",
        questionEn:
          "The deepest emotional dip in a journey map is 'waiting for delivery with no information.' The lesson?",
        optionsAr: [
          "الشاشات وحدها تصنع التجربة",
          "أشد ألم قد يكون خارج الشاشة ويستحق أولوية إصلاح",
          "الانتظار لا علاقة له بالتصميم",
          "احذف مرحلة التوصيل من الخريطة",
        ],
        optionsEn: [
          "Screens alone make the experience",
          "The worst pain may be off-screen and deserve fix priority",
          "Waiting is unrelated to design",
          "Delete the delivery stage from the map",
        ],
        answer: 1,
        explanationAr: "الرحلة تشمل ما قبل المنتج وبعده لا الشاشات فقط.",
        explanationEn:
          "The journey includes before and after the product, not only screens.",
      },
    ],
  },
  {
    slug: "problem-definition-jtbd-value",
    titleAr:
      "تعريف المشكلة (Problem Definition) والوظائف المطلوبة (Jobs To Be Done) وعرض القيمة",
    titleEn: "Problem definition, Jobs To Be Done, and value proposition",
    summaryAr:
      "قبل الحلول: ما المشكلة بالضبط ولمن ولماذا الآن؟ إطار الوظائف المطلوبة إنجازها (Jobs To Be Done - JTBD) يرى الناس «يوظفون» منتجات لإحراز تقدم في ظرف معين، وبيان المشكلة (Problem Statement) وعرض القيمة (Value Proposition) يحوّلان البحث إلى بوصلة تصميم وقياس نجاح.",
    summaryEn:
      "Before solutions: what exactly is the problem, for whom, and why now? Jobs To Be Done sees people 'hiring' products to make progress in a circumstance; the problem statement and value proposition turn research into a design compass and success measure.",
    duration: "65 دقيقة",
    source: "https://www.nngroup.com/articles/problem-statements/",
    prerequisitesAr: [
      "الدروس السابقة: بحث المستخدم والشخصيات وخرائط الرحلة ونقاط الألم.",
      "رؤى بحث جاهزة لتحويلها إلى تعريف مشكلة.",
    ],
    prerequisitesEn: [
      "Previous lessons: user research, personas, journey maps, pain points.",
      "Research insights ready to convert into a problem definition.",
    ],
    objectivesAr: [
      "كتابة بيان مشكلة (Problem Statement) بمستخدم وحاجة وسياق وأثر.",
      "صياغة وظيفة مطلوبة (Job To Be Done) بصيغة ظرف ودافع ونتيجة.",
      "التمييز بين وظيفة وظيفية وعاطفية واجتماعية في قرار الشراء.",
      "بناء عرض قيمة (Value Proposition) يربط آلام المستخدم بمكاسبه.",
      "تعريف مقاييس نجاح (Success Metrics) قبل التصميم لا بعده.",
    ],
    objectivesEn: [
      "Write a problem statement with user, need, context, and impact.",
      "Phrase a Job To Be Done as circumstance, motivation, outcome.",
      "Distinguish functional, emotional, and social jobs in buying decisions.",
      "Build a value proposition linking user pains to gains.",
      "Define success metrics before designing, not after.",
    ],
    explanationAr: [
      "بيان المشكلة الجيد جملة واحدة مشحونة: «أمهات عاملات يحتجن حجز مواعيد أطفالهن في دقائق من الهاتف لأن الاتصال بالعيادة يستغرق انتظارًا طويلًا في ساعات العمل، فيؤجلن الرعاية». مستخدم محدد، حاجة، سياق، عائق حالي، وأثر. بيان غامض «نحتاج تطبيق حجز أفضل» لا يوجه قرارًا واحدًا؛ بيان دقيق يحسم مئة قرار صغير لاحقًا.",
      "إطار الوظائف المطلوبة (JTBD) من كلايتون كريستنسن: الناس لا يشترون مثقابًا بل ثقبًا في الحائط، بل صورة معلقة وشعور إنجاز. صيغة الوظيفة: «عندما [ظرف]، أريد [دافع]، حتى [نتيجة]». المنافس الحقيقي ليس منتجًا مشابهًا بل أي بديل يوظف للمهمة نفسها: جدول ورقي، مكالمة، أو عدم فعل شيء أصلًا — وهو المنافس الأقوى غالبًا.",
      "لكل وظيفة ثلاثة أبعاد: وظيفي (إنجاز المهمة)، عاطفي (الشعور أثناءها: ثقة، راحة، فخر)، واجتماعي (كيف أبدو أمام الآخرين). تطبيق توصيل طعام وظيفته إطعام، عاطفيًا تجنب طبخ متعب، اجتماعيًا إكرام ضيوف بمستوى لائق. تصميم يخدم الوظيفي وحده يخسر أمام من يخدم الثلاثة.",
      "عرض القيمة (Value Proposition) وعد محدد: لمن، ما المشكلة، ما الحل، ولماذا نحن أفضل من البديل الحالي، بدليل. لوحة عرض القيمة تربط مهام العميل وآلامه (Pains) ومكاسبه (Gains) بمنتجك ومسكنات آلامه (Pain Relievers) وصانعات مكاسبه (Gain Creators). وعد لا يستطيع المستخدم ترديده بجملة واحدة وعد غير واضح.",
    ],
    explanationEn: [
      "A good problem statement is one charged sentence: 'Working mothers need to book children's appointments in minutes from their phone because calling the clinic means long waits during work hours, so they postpone care.' Specific user, need, context, current obstacle, impact. A vague 'we need a better booking app' guides no decision; a precise statement settles a hundred small decisions later.",
      "Jobs To Be Done, from Clayton Christensen: people do not buy a drill but a hole in the wall—indeed a hung picture and a feeling of accomplishment. Job format: 'When [circumstance], I want to [motivation], so I can [outcome].' The real competitor is not a similar product but any alternative hired for the same job: a paper sheet, a phone call, or doing nothing—which is usually the strongest competitor.",
      "Every job has three dimensions: functional (getting the task done), emotional (feeling during it: confidence, relief, pride), and social (how I look to others). A food-delivery app's function is feeding, emotionally avoiding exhausting cooking, socially hosting guests decently. Design serving only the functional loses to whoever serves all three.",
      "A value proposition is a specific promise: for whom, what problem, what solution, and why we beat the current alternative, with proof. The value-proposition canvas links customer jobs, pains, and gains to your product, pain relievers, and gain creators. A promise users cannot repeat in one sentence is an unclear promise.",
    ],
    sections: [
      {
        title: {
          ar: "بيان مشكلة يحسم القرارات الصغيرة",
          en: "A problem statement that settles small decisions",
        },
        paragraphs: {
          ar: [
            "اختبر بيانك بسؤال: لو تعارضت ميزتان، هل يحسم البيان أيهما أولى؟ «أمهات عاملات في دقائق من الهاتف» يحسم: إعادة حجز بنقرة قبل تقارير مفصلة. أضف قيودًا حقيقية: أجهزة ضعيفة، لغتان، اتصال متقطع؛ القيود المعلنة مبكرًا توفر إعادة عمل مؤلمة.",
            "احذر بيانًا يخفي حلًا: «المستخدمون يحتاجون زر حجز أكبر» حل متنكر مشكلة. ارجع خطوة: ما العائق الفعلي؟ لا يجدون المواعيد؟ يخافون الالتزام؟ كل عائق حل مختلف. المشكلة الحقيقية تفتح حلولًا؛ الحل المتنكر يحبس الفريق في واحد.",
          ],
          en: [
            "Test your statement: if two features conflict, does it settle priority? 'Working mothers, in minutes, from phone' settles it: one-tap rebooking before detailed reports. Add real constraints: weak devices, two languages, patchy connection; constraints declared early save painful rework.",
            "Beware a statement hiding a solution: 'Users need a bigger booking button' is a solution disguised as a problem. Step back: what is the actual obstacle? Cannot find slots? Fear commitment? Each obstacle implies a different solution. A real problem opens solutions; a disguised solution traps the team in one.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Weak: We need a better booking app.\nStrong: Working mothers need to book children's\nappointments in minutes from their phone because\ncalling means long waits in work hours, so care\nis postponed. Constraints: Arabic/English, weak\nconnection, one-handed use.",
          explanation: {
            ar: "بيان مشكلة بمستخدم وسياق وعائق وأثر وقيود.",
            en: "A problem statement with user, context, obstacle, impact, constraints.",
          },
          expectedOutput: "Strong: Working mothers need to book children's",
        },
        table: {
          title: {
            ar: "قرار: بيان مشكلة أم حل متنكر؟",
            en: "Decision: problem statement or disguised solution?",
          },
          headers: {
            ar: ["الصياغة", "النوع", "الأثر"],
            en: ["Wording", "Type", "Effect"],
          },
          rows: [
            {
              cellsAr: [
                "نحتاج زر حجز أكبر",
                "حل متنكر",
                "يحبس الفريق في حل واحد",
              ],
              cellsEn: [
                "We need a bigger booking button",
                "Disguised solution",
                "Traps team in one solution",
              ],
            },
            {
              cellsAr: [
                "أمهات يؤجلن الرعاية لصعوبة الاتصال",
                "مشكلة حقيقية",
                "تفتح حلولًا متعددة",
              ],
              cellsEn: [
                "Mothers postpone care due to calling difficulty",
                "Real problem",
                "Opens multiple solutions",
              ],
            },
            {
              cellsAr: [
                "المستخدمون يريدون تطبيقًا أسرع",
                "غامضة",
                "لا تحسم قرارًا",
              ],
              cellsEn: [
                "Users want a faster app",
                "Vague",
                "Settles no decision",
              ],
            },
            {
              cellsAr: [
                "حجز في دقيقتين بلا مكالمة مع تذكير",
                "عرض قيمة",
                "وعد قابل للقياس والترديد",
              ],
              cellsEn: [
                "Book in 2 minutes, no call, with reminder",
                "Value proposition",
                "Measurable, repeatable promise",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إن لم يحسم البيان تعارضًا فهو غامض",
            en: "Tip: if the statement settles no conflict, it is vague",
          },
          body: {
            ar: "أعد صياغته حتى يرتب ميزتين متنافستين بوضوح.",
            en: "Rewrite it until it clearly ranks two competing features.",
          },
        },
      },
      {
        title: {
          ar: "الوظيفة المطلوبة: ظرف ودافع ونتيجة",
          en: "The job: circumstance, motivation, outcome",
        },
        paragraphs: {
          ar: [
            "صيغة JTBD: «عندما أستعد لاجتماع عميل مهم، أريد التأكد أن عرضي يعمل على أي شاشة، حتى أبدو محترفًا ولا أرتبك». لاحظ غياب اسم منتج؛ الوظيفة تسبق الحل وتبقى بعده. اجمع وظائف من مقابلات «آخر مرة وظفت فيها بديلًا» واسأل ما الذي دفع للتبديل وما الذي كاد يمنعه.",
            "قوى التقدم والتراجع: دفع المشكلة الحالية وجذب الحل الجديد يقابلان قلق التبديل وعادة الحاضر. تصميم يقلل قلق التبديل — استيراد بيانات، تجربة مجانية بلا بطاقة، تراجع سهل — قد يفوز أكثر من مزايا إضافية. الناس لا يرفضون الأفضل؛ يخافون كلفة الانتقال إليه.",
          ],
          en: [
            "JTBD format: 'When preparing for an important client meeting, I want to ensure my presentation works on any screen, so I look professional and stay calm.' Note no product name; the job precedes the solution and outlives it. Collect jobs from 'last time you hired an alternative' interviews, asking what pushed switching and what nearly prevented it.",
            "Forces of progress and regression: push of the current problem and pull of the new solution oppose switching anxiety and present habit. Design reducing switching anxiety—data import, card-free trial, easy undo—may win more than extra features. People do not reject the better; they fear the cost of moving to it.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Job: When my child is sick at night, I want to\nfind a trusted doctor fast, so I feel in control\ninstead of panicking.\nFunctional: book appointment\nEmotional: calm and confidence\nSocial: be seen as a caring, capable parent",
          explanation: {
            ar: "وظيفة بأبعادها الوظيفية والعاطفية والاجتماعية.",
            en: "A job with functional, emotional, and social dimensions.",
          },
          expectedOutput: "Job: When my child is sick at night, I want to",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: «عدم فعل شيء» منافسك الأقوى",
            en: "Note: 'doing nothing' is your strongest competitor",
          },
          body: {
            ar: "أغلب الناس يبقون على العادة الحالية رغم ألمها؛ صمم لتقليل كلفة التبديل لا لإضافة مزايا فقط.",
            en: "Most people keep current habits despite pain; design to cut switching cost, not only add features.",
          },
        },
      },
      {
        title: {
          ar: "عرض قيمة ومقاييس نجاح قبل أول شاشة",
          en: "Value proposition and success metrics before the first screen",
        },
        paragraphs: {
          ar: [
            "صغ عرض القيمة بجملة يرددها المستخدم: «احجز موعد طفلك في دقيقتين من هاتفك، بلا انتظار مكالمة، مع تذكير تلقائي». ثم حدد مقاييس نجاح: نسبة إتمام الحجز، زمن الحجز الوسيط، نسبة عدم الحضور، رضا SUS. مقياس بلا خط أساس (Baseline) حالي لا يثبت تحسنًا؛ قس الوضع الحالي أولًا.",
            "وازن مقاييس عمل ومستخدم: تحويل أعلى بأساليب خادعة يربح ربعًا ويخسر ثقة عمر. مقياس شمالي واحد (North Star Metric) يلخص القيمة المسلمة — «مواعيد مكتملة ناجحة أسبوعيًا» — تحرسه مقاييس جودة: أخطاء وشكاوى وإلغاءات. نمو بلا حراسة انحراف.",
          ],
          en: [
            "Phrase the value proposition as a sentence users repeat: 'Book your child's appointment in two minutes from your phone, no call waiting, with automatic reminders.' Then define success metrics: booking completion rate, median booking time, no-show rate, SUS satisfaction. A metric without a current baseline proves no improvement; measure the present first.",
            "Balance business and user metrics: higher conversion via dark patterns wins a quarter and loses lifetime trust. One North Star metric summarizing delivered value—'successful completed appointments weekly'—guarded by quality metrics: errors, complaints, cancellations. Growth without guardrails drifts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Baseline before redesign (measure first!)\nbaseline = {'completion': 0.42, 'median_min': 6.5,\n            'no_show': 0.18, 'sus': 58}\ntargets  = {'completion': 0.70, 'median_min': 2.0,\n            'no_show': 0.10, 'sus': 75}\nfor k in baseline:\n    print(k, baseline[k], '->', targets[k])",
          explanation: {
            ar: "خط أساس وأهداف مقاسة قبل إعادة التصميم.",
            en: "Baseline and targets measured before redesign.",
          },
          expectedOutput: "completion 0.42 -> 0.7\nmedian_min 6.5 -> 2.0\nno_show 0.18 -> 0.1\nsus 58 -> 75",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مقياس واحد بلا حراسة يفسد التصميم",
            en: "Warning: one unguarded metric corrupts design",
          },
          body: {
            ar: "تحويل وحده يدفع للخداع؛ أضف مقاييس ثقة ورضا وأخطاء حراسة.",
            en: "Conversion alone pushes deception; add trust, satisfaction, and error guardrails.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشكلة بلا مستخدم محدد",
          en: "Mistake: a problem with no specific user",
        },
        body: {
          ar: "«المستخدمون يعانون» لا تصمم شيئًا. سمِّ الشريحة والسياق والعائق.",
          en: "'Users struggle' designs nothing. Name the segment, context, obstacle.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وظيفة باسم منتج",
          en: "Mistake: a job named after a product",
        },
        body: {
          ar: "«أريد تطبيق حجز» ليست وظيفة؛ الوظيفة تقدم في ظرف، والمنتج وسيلة قابلة للاستبدال.",
          en: "'I want a booking app' is not a job; the job is progress in a circumstance, the product a replaceable means.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقاييس نجاح بعد الإطلاق",
          en: "Mistake: success metrics after launch",
        },
        body: {
          ar: "بلا خط أساس وأهداف معلنة قبل التصميم، أي نتيجة تُروى نجاحًا.",
          en: "Without baseline and targets declared before design, any result gets narrated as success.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بيان مشكلة وعرض قيمة",
          en: "Exercise: problem statement and value proposition",
        },
        prompt: {
          ar: "لمنتج تختاره اكتب بيان مشكلة كامل العناصر وعرض قيمة بجملة واحدة ومقياسي نجاح بخط أساس تقديري موثق المصدر.",
          en: "For a chosen product, write a complete problem statement, a one-sentence value proposition, and two success metrics with a sourced estimated baseline.",
        },
        requirements: {
          ar: [
            "مستخدم وسياق وعائق وأثر في البيان.",
            "مقياسان: واحد مستخدم وواحد عمل.",
          ],
          en: [
            "User, context, obstacle, impact in the statement.",
            "Two metrics: one user, one business.",
          ],
        },
        hint: {
          ar: "ابدأ بأشد نقطة ألم في خريطة رحلة سابقة.",
          en: "Start from the worst pain point in an earlier journey map.",
        },
        solution: {
          language: "text",
          code: "Problem: Freelancers lose invoices in chat threads\nand chase payments late, hurting cash flow.\nValue: Send, track, and auto-remind invoices\nfrom your phone in one minute.\nMetrics: paid-on-time 55%->75%; SUS 62->78",
          explanation: {
            ar: "بيان ووعد ومقاييس مترابطة تحسم قرارات المزايا.",
            en: "Linked statement, promise, and metrics settling feature decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ثلاث وظائف لمنتج واحد",
          en: "Exercise: three jobs for one product",
        },
        prompt: {
          ar: "اكتب وظيفة وظيفية وعاطفية واجتماعية لمنتج تستخدمه، بصيغة عندما/أريد/حتى، واذكر بديلًا منافسًا لكل وظيفة.",
          en: "Write functional, emotional, and social jobs for a product you use, in when/I want/so format, naming a competing alternative per job.",
        },
        requirements: {
          ar: [
            "ثلاث وظائف بصيغة كاملة.",
            "بديل منافس غير رقمي واحد على الأقل.",
          ],
          en: [
            "Three jobs in full format.",
            "At least one non-digital competing alternative.",
          ],
        },
        hint: {
          ar: "اسأل: ما الذي كنت سأفعله لولا هذا المنتج؟",
          en: "Ask: what would I do without this product?",
        },
        solution: {
          language: "text",
          code: "Functional: When splitting a bill, I want exact\nshares fast, so nobody overpays. Alt: calculator.\nEmotional: ...so I feel fair, not stingy.\nSocial: ...so friends see me as generous and clear.",
          explanation: {
            ar: "الأبعاد الثلاثة تفسر لماذا تفوز منتجات متساوية المزايا.",
            en: "The three dimensions explain why feature-equal products win.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بيان المشكلة: مستخدم وحاجة وسياق وعائق وأثر في جملة مشحونة.",
      "الوظيفة المطلوبة تقدم في ظرف، لا اسم منتج أو ميزة.",
      "لكل وظيفة أبعاد وظيفية وعاطفية واجتماعية.",
      "عرض القيمة وعد بجملة يرددها المستخدم ويثبته قياس.",
      "خط أساس ومقاييس نجاح وحراسة قبل أول شاشة.",
    ],
    takeawaysEn: [
      "Problem statement: user, need, context, obstacle, impact in one charged sentence.",
      "A job is progress in a circumstance, not a product or feature name.",
      "Every job has functional, emotional, and social dimensions.",
      "Value proposition: a promise users repeat, proven by measurement.",
      "Baseline, success metrics, and guardrails before the first screen.",
    ],
    glossary: [
      {
        term: "بيان المشكلة (Problem Statement)",
        definition: {
          ar: "صياغة مركزة لمستخدم وحاجة وعائق وأثر.",
          en: "Focused phrasing of user, need, obstacle, impact.",
        },
      },
      {
        term: "الوظائف المطلوبة (Jobs To Be Done)",
        definition: {
          ar: "إطار يرى المنتجات موظفة لإحراز تقدم في ظرف.",
          en: "Framework seeing products hired for progress in a circumstance.",
        },
      },
      {
        term: "عرض القيمة (Value Proposition)",
        definition: {
          ar: "وعد محدد بقيمة لشريحة مقابل بديلها الحالي.",
          en: "Specific value promise to a segment vs its current alternative.",
        },
      },
      {
        term: "المقياس الشمالي (North Star Metric)",
        definition: {
          ar: "مقياس واحد يلخص القيمة المسلمة للمستخدم.",
          en: "One metric summarizing value delivered to users.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياس الوضع الحالي قبل أي تغيير للمقارنة.",
          en: "Measurement of the current state before change, for comparison.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Job: When my child is sick at night, I want to\nfind a trusted doctor fast, so I feel in control\ninstead of panicking.\nFunctional: book appointment\nEmotional: calm and confidence\nSocial: be seen as a caring, capable parent",
    quiz: [
      {
        questionAr: "أي صياغة بيان مشكلة سليم؟",
        questionEn: "Which is a sound problem statement?",
        optionsAr: [
          "نحتاج تطبيق حجز أجمل",
          "المستخدمون يريدون مزايا أكثر",
          "زر الحجز يجب أن يكبر",
          "أمهات عاملات يؤجلن رعاية أطفالهن لطول انتظار مكالمة الحجز في ساعات العمل",
        ],
        optionsEn: [
          "We need a prettier booking app",
          "Users want more features",
          "The booking button must grow",
          "Working mothers postpone children's care due to long booking-call waits in work hours",
        ],
        answer: 3,
        explanationAr: "مستخدم وسياق وعائق وأثر، بلا حل متنكر.",
        explanationEn:
          "User, context, obstacle, impact, with no disguised solution.",
      },
      {
        questionAr: "في JTBD، منافس تطبيق حجز المواعيد الأقوى غالبًا؟",
        questionEn: "In JTBD, a booking app's strongest competitor is usually?",
        optionsAr: [
          "المكالمة الهاتفية أو تأجيل الحجز أصلًا",
          "تطبيق حجز بلون مختلف",
          "لا منافس له",
          "محرك بحث",
        ],
        optionsEn: [
          "The phone call or postponing booking altogether",
          "A booking app in a different color",
          "It has no competitor",
          "A search engine",
        ],
        answer: 0,
        explanationAr: "المنافس أي بديل يوظف للمهمة، وعدم الفعل أقواها.",
        explanationEn:
          "The competitor is any alternative hired for the job; doing nothing is strongest.",
      },
      {
        questionAr:
          "مستخدم يشتري ساعة فاخرة ليبدو ناجحًا أمام زملائه. أي بُعد وظيفة يهيمن؟",
        questionEn:
          "A user buys a luxury watch to look successful to colleagues. Which job dimension dominates?",
        optionsAr: [
          "الوظيفي (Functional)",
          "الاجتماعي (Social)",
          "لا وظيفة هنا",
          "التقني",
        ],
        optionsEn: ["Functional", "Social", "No job here", "Technical"],
        answer: 1,
        explanationAr: "كيف أبدو أمام الآخرين بُعد اجتماعي صريح.",
        explanationEn:
          "How I look to others is explicitly the social dimension.",
      },
      {
        questionAr: "لماذا يُقاس خط الأساس قبل إعادة التصميم؟",
        questionEn: "Why measure a baseline before redesign?",
        optionsAr: [
          "لإطالة المشروع",
          "لإرضاء الإدارة فقط",
          "لإثبات التحسن بمقارنة قبل وبعد لا برواية انطباعية",
          "لا حاجة له إن كان التصميم جميلًا",
        ],
        optionsEn: [
          "To lengthen the project",
          "Only to please management",
          "To prove improvement by before/after comparison, not impressionistic narration",
          "It is unnecessary if design is beautiful",
        ],
        answer: 2,
        explanationAr: "بلا أساس، أي نتيجة بعدية تُدعى نجاحًا.",
        explanationEn:
          "Without a baseline, any later result gets claimed as success.",
      },
    ],
  },
];
