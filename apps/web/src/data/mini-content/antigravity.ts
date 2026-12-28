import type { MiniLessonBody } from "./types";

// Full written explanations for the Google Antigravity intensive program,
// expanded beyond the lesson videos: what the agent-first environment is,
// how to run the task-plan-execute-verify loop, and how GitHub becomes the
// safety net — with an honest split between phone (planning and review)
// and computer (execution).
export const antigravityBodies: Record<string, MiniLessonBody> = {
  intro: {
    explanationAr: [
      "هذا البرنامج المكثف مدخلك السريع والعملي إلى Google Antigravity، بيئة التطوير التي أطلقتها جوجل في أواخر عام 2025 بفكرة مختلفة عن المحررات المعتادة: بدل مساعد يقترح إكمال السطر الذي تكتبه، تعمل مع وكلاء ذكاء اصطناعي يستلمون مهمة كاملة، فيخططون لها، وينفذونها عبر المحرر والطرفية والمتصفح، ثم يقدمون أدلة على ما أنجزوه. دورك في هذه البيئة لا يختفي، بل يتغير: تصبح المشرف الذي يحدد الهدف والحدود، ويراجع الخطة قبل التنفيذ، ويتحقق من الأدلة قبل الاعتماد. هذا التحول في الدور هو جوهر البرنامج كله، ومن يفهمه مبكرًا يستفيد من الوكلاء دون أن يفقد السيطرة على مشروعه.",
      "يتكون البرنامج من ثلاثة دروس مركزة بعد هذا المدخل: الأول يعرفك بما هو Antigravity وكيف تختلف فكرة الوكيل عن المساعد التقليدي وأين يعمل بصدق، والثاني يدربك على دورة العمل الرباعية من كتابة المهمة إلى التحقق بالأدلة، والثالث يربط كل ذلك بـGitHub بوصفه شبكة الأمان التي تحفظ كل تعديل وتتيح مراجعته من جوالك. وبصدق منذ البداية: Antigravity تطبيق حاسوب لأنظمة ويندوز وماك ولينكس، وليس تطبيق جوال رسميًا؛ دور جوالك الحقيقي هو التخطيط وكتابة الطلبات ومراجعة الكود وطلبات الدمج من أي مكان، بينما التنفيذ الثقيل يبقى على الحاسوب. كل درس ينتهي بتمرين تطبقه فورًا، لأن قيادة الوكلاء مهارة تُبنى بالممارسة لا بالمشاهدة.",
    ],
    explanationEn: [
      "This intensive program is your fast, practical entry into Google Antigravity, the development environment Google launched in late 2025 around a different idea from the usual editors: instead of an assistant that suggests how to complete the line you are typing, you work with AI agents that receive a complete task, plan it, execute it across the editor, the terminal, and the browser, and then present evidence of what they did. Your role does not disappear in this environment; it changes. You become the supervisor who sets the goal and the limits, reviews the plan before execution, and verifies the evidence before approving. That shift in role is the heart of the whole program, and whoever grasps it early benefits from agents without losing control of their project.",
      "The program consists of three focused lessons after this introduction: the first explains what Antigravity is, how the agent idea differs from a traditional assistant, and where it honestly runs; the second trains you on the four-step loop from writing the task to verifying with evidence; and the third connects all of it to GitHub as the safety net that records every change and lets you review it from your phone. And honestly from the start: Antigravity is a desktop application for Windows, macOS, and Linux, not an official phone app. Your phone's real role is planning, drafting requests, and reviewing code and pull requests from anywhere, while the heavy execution stays on the computer. Every lesson ends with an exercise you apply immediately, because leading agents is a skill built by practice, not by watching.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "أنت وكيل تخطيط في Antigravity. مهمتي: [المهمة]. اعرض خطة تنفيذ مرقّمة مع الملفات التي ستلمسها والمخاطر، ولا تبدأ التنفيذ حتى أوافق على الخطة.",
      textEn: "You are a planning agent in Antigravity. My task: [the task]. Show a numbered execution plan with the files you will touch and the risks, and do not start implementing until I approve the plan.",
    },
    sections: [
      {
        headingAr: "لماذا يهمك هذا التحول الآن؟",
        headingEn: "Why does this shift matter to you now?",
        paragraphsAr: [
          "لسنوات كان دور الذكاء الاصطناعي في البرمجة مساعدًا داخل المحرر: يكمل سطرًا، أو يقترح دالة، أو يشرح خطأ. أما البيئات المبنية على الوكلاء أولًا فتنقل وحدة العمل من السطر إلى المهمة: تقول للوكيل «أضف صفحة تسجيل دخول مع التحقق من المدخلات» فيفكك الهدف إلى خطوات، وينشئ الملفات ويعدلها، ويشغل الأوامر، ويفتح النتيجة في المتصفح ليتأكد منها. هذا لا يعني أن البرمجة انتهت، بل أن قيمة المبرمج انتقلت أكثر نحو وضوح التفكير: تعريف المشكلة جيدًا، ورسم الحدود، والحكم على جودة النتيجة.",
          "من يتعلم قيادة الوكلاء مبكرًا يكسب ميزة حقيقية في السرعة دون التضحية بالجودة، بشرط أن يقود بوعي لا بثقة عمياء. الوكيل سريع لكنه قد يخطئ بثقة، وقد يغير ما لم تطلب تغييره إن لم تضع حدودًا، وقد يقدم نتيجة تبدو صحيحة وهي ناقصة. لذلك يركز هذا البرنامج على مهارات الإشراف: كتابة مهمة محددة، ومراجعة الخطة وهي ما تزال على الورق، وطلب أدلة تحقق قبل الاعتماد، وحفظ كل شيء في GitHub بحيث يمكن الرجوع عن أي خطأ. هذه المهارات تبقى نافعة مهما تغيرت الأدوات.",
        ],
        paragraphsEn: [
          "For years, AI's role in programming was an assistant inside the editor: completing a line, suggesting a function, or explaining an error. Agent-first environments move the unit of work from the line to the task: you tell the agent to add a login page with input validation, and it breaks the goal into steps, creates and edits files, runs commands, and opens the result in the browser to check it. This does not mean programming is over; it means the programmer's value shifts further toward clarity of thought: defining the problem well, drawing the boundaries, and judging the quality of the result.",
          "Whoever learns to lead agents early gains a real speed advantage without sacrificing quality, provided they lead consciously rather than with blind trust. An agent is fast, but it can be confidently wrong, it can change things you never asked it to change if you set no limits, and it can present a result that looks right while being incomplete. That is why this program focuses on supervision skills: writing a precise task, reviewing the plan while it is still on paper, demanding verification evidence before approving, and keeping everything in GitHub so any mistake can be rolled back. These skills stay useful no matter how the tools change.",
        ],
      },
      {
        headingAr: "خريطة البرنامج: ثلاثة دروس وثلاث مهارات",
        headingEn: "Program map: three lessons, three skills",
        paragraphsAr: [
          "الدرس الأول يبني الفهم: ما Antigravity، ومن أطلقه ومتى، وكيف يعمل الوكيل عبر المحرر والطرفية والمتصفح ويقدم أدلة تحقق مثل اللقطات ونتائج الاختبارات، وأين يعمل فعليًا وما دور جوالك بلا مبالغة، ولمن يناسب هذا الأسلوب ولمن لا يناسب. هذا الفهم يمنع أكثر خيبات الأمل شيوعًا، مثل توقع تطبيق جوال رسمي أو توقع أن يعمل الوكيل وحده دون إشراف.",
          "الدرس الثاني يبني المهارة اليومية: دورة العمل الرباعية «مهمة، خطة، تنفيذ، تحقق»، وكيف تكتب مهمة فيها هدف وحدود ومعيار نجاح، وكيف تراجع الخطة قبل أن يبدأ التنفيذ، وكيف تصحح المسار بملاحظات محددة عندما يخطئ الوكيل. أما الدرس الثالث فيبني الأمان: ربط المشروع بـGitHub، وفرع منفصل لكل مهمة وكيل، وطلب دمج يُراجع قبل الاعتماد، ومراجعة من الجوال أينما كنت. فهم ثم مهارة ثم أمان: بهذا الترتيب تخرج قادرًا على قيادة وكيل في مشروع حقيقي صغير.",
        ],
        paragraphsEn: [
          "The first lesson builds understanding: what Antigravity is, who launched it and when, how the agent works across the editor, terminal, and browser and presents verification evidence such as screenshots and test results, where it actually runs and what your phone's role is without exaggeration, and who this style suits and who it does not. This understanding prevents the most common disappointments, such as expecting an official phone app or expecting the agent to work alone without supervision.",
          "The second lesson builds the daily skill: the four-step loop of task, plan, execution, and verification; how to write a task with a goal, limits, and success criteria; how to review the plan before execution begins; and how to correct course with specific feedback when the agent errs. The third lesson builds safety: connecting the project to GitHub, a separate branch for each agent task, a pull request reviewed before merging, and reviewing from your phone wherever you are. Understanding, then skill, then safety: in that order you finish able to lead an agent on a small real project.",
        ],
      },
      {
        headingAr: "كيف تستفيد من البرنامج إلى أقصى حد؟",
        headingEn: "How to get the most out of the program",
        paragraphsAr: [
          "تعامل مع كل درس كجلسة عمل لا كمحاضرة: شاهد أو اقرأ، ثم طبق التمرين فورًا على مشروع صغير لا تخاف عليه، مثل صفحة شخصية أو أداة بسيطة. ابدأ بمهام محدودة وواضحة النتيجة، وراقب كيف يخطط الوكيل وينفذ، ودوّن ملاحظاتك عن الصياغات التي أعطت نتائج أفضل. بهذه الطريقة تتراكم لديك خبرة حقيقية في القيادة، وهي أهم من حفظ أسماء الأزرار التي قد تتغير مع كل تحديث.",
          "وإذا لم يكن لديك حاسوب متاح الآن، فلا تؤجل التعلم كله: استخدم جوالك فيما يجيد فعله، أي قراءة الدروس، وصياغة أفكار المشاريع والمهام، وتعلم أساسيات GitHub ومراجعة طلبات الدمج، ثم نفّذ جلسات الوكيل عندما تصل إلى حاسوب. المهم أن تعرف حدود كل جهاز بصدق حتى لا تبني خطتك على وعد غير موجود. وبعد هذا البرنامج المكثف، أكمل في كورسات أكاديمية سند الكاملة في لغات البرمجة وأطر العمل، لأن فهمك للكود هو ما يجعل إشرافك على الوكيل حقيقيًا لا شكليًا.",
        ],
        paragraphsEn: [
          "Treat each lesson as a work session, not a lecture: watch or read, then apply the exercise immediately on a small project you are not afraid to break, such as a personal page or a simple tool. Start with bounded tasks whose result is easy to judge, watch how the agent plans and executes, and note which phrasings produced better outcomes. This is how real leadership experience accumulates, and it matters more than memorizing button names that may change with every update.",
          "If you do not have a computer available right now, do not postpone all learning: use your phone for what it genuinely does well, namely reading the lessons, drafting project ideas and tasks, and learning GitHub basics and pull-request review, then run the agent sessions when you reach a computer. What matters is knowing each device's limits honestly so your plan is not built on a promise that does not exist. After this intensive program, continue with Sanad Academy's full courses in programming languages and frameworks, because your understanding of code is what makes your supervision of the agent real rather than ceremonial.",
        ],
        stepsAr: [
          "جهّز مشروعًا تجريبيًا صغيرًا لا تخاف من كسره لتطبيق التمارين عليه.",
          "ادرس الدروس بالترتيب: الفهم أولًا، ثم دورة العمل، ثم GitHub.",
          "طبّق تمرين كل درس فورًا قبل الانتقال إلى الدرس التالي.",
          "دوّن صياغات المهام التي نجحت وملاحظات التصحيح التي أصلحت الأخطاء.",
          "بعد الإنهاء، اختر كورسًا كاملًا في أكاديمية سند لتعمق فهمك للكود الذي تشرف عليه.",
        ],
        stepsEn: [
          "Prepare a small practice project you are not afraid to break for the exercises.",
          "Study the lessons in order: understanding first, then the work loop, then GitHub.",
          "Apply each lesson's exercise immediately before moving to the next lesson.",
          "Write down the task phrasings that worked and the corrections that fixed mistakes.",
          "When you finish, pick a full Sanad Academy course to deepen your understanding of the code you supervise.",
        ],
      },
    ],
    pitfallsAr: [
      "الدخول بتوقع أن Antigravity تطبيق جوال يبني المشاريع من الهاتف وحده، ثم الإحباط عند اكتشاف أنه تطبيق حاسوب؛ اعرف دور كل جهاز منذ البداية.",
      "مشاهدة الدروس كلها دون تطبيق التمارين، فتخرج بمعلومات عن الوكلاء دون مهارة قيادتهم فعليًا.",
      "البدء بمشروع كبير أو حساس كأول تجربة مع الوكيل، بدل مهمة صغيرة محدودة على مشروع تجريبي تتعلم فيها بأمان.",
    ],
    pitfallsEn: [
      "Starting with the expectation that Antigravity is a phone app that builds projects from the phone alone, then feeling frustrated upon discovering it is a desktop application; know each device's role from the start.",
      "Watching all the lessons without doing the exercises, leaving with information about agents but no actual skill in leading them.",
      "Beginning with a large or sensitive project as your first agent experience, instead of a small bounded task on a practice project where you learn safely.",
    ],
    takeawaysAr: [
      "Antigravity بيئة جوجل للبرمجة بالوكلاء: الوكيل يخطط وينفذ ويتحقق، وأنت المشرف صاحب القرار.",
      "البرنامج ثلاث مهارات بالترتيب: فهم الوكلاء، ودورة العمل الرباعية، وشبكة أمان GitHub.",
      "التنفيذ على الحاسوب، والجوال للتخطيط وكتابة الطلبات ومراجعة الكود وطلبات الدمج.",
      "قيادة الوكلاء مهارة تُبنى بمهام صغيرة وتمارين فورية، لا بالمشاهدة وحدها.",
    ],
    takeawaysEn: [
      "Antigravity is Google's agent-first coding environment: the agent plans, executes, and verifies, and you are the supervisor who decides.",
      "The program builds three skills in order: understanding agents, the four-step work loop, and the GitHub safety net.",
      "Execution happens on the computer; the phone is for planning, drafting requests, and reviewing code and pull requests.",
      "Leading agents is a skill built through small tasks and immediate exercises, not watching alone.",
    ],
  },
  "what-is-antigravity": {
    explanationAr: [
      "في أواخر عام 2025 أطلقت جوجل Google Antigravity، بيئة تطوير جديدة مبنية على فكرة «الوكلاء أولًا» وتعمل بنماذج Gemini من جوجل. الفرق الجوهري عن المحرر التقليدي المزود بمساعد ذكاء اصطناعي هو وحدة العمل: المساعد التقليدي يتعامل مع السطر أو الدالة التي تكتبها الآن، أما الوكيل فيستلم مهمة كاملة بصياغة طبيعية، فيضع خطة لتنفيذها، ثم يعمل عبر المحرر والطرفية والمتصفح: ينشئ الملفات ويعدلها، ويشغل الأوامر والاختبارات، ويفتح النتيجة ليتأكد من مظهرها وسلوكها، ثم يقدم لك أدلة تحقق مثل لقطات الشاشة ونتائج الاختبارات وملخص ما تغير. أنت في هذا النموذج لست كاتب كل سطر، بل المشرف الذي يحدد المهمة ويراجع الخطة ويحكم على الأدلة.",
      "وبصدق كامل عن مكان العمل: Antigravity تطبيق حاسوب لأنظمة ويندوز وماك ولينكس، وليس له تطبيق جوال رسمي حتى وقت كتابة هذا الدرس. هذا لا يجعل جوالك بلا دور؛ بل له دور حقيقي ومهم في التخطيط وكتابة الطلبات ومراجعة الكود وطلبات الدمج على GitHub من أي مكان، بينما يبقى التنفيذ الفعلي للمهمة على الحاسوب حيث يعمل الوكيل. من يعدك بأنك ستبني مشروعًا كاملًا من الجوال وحده داخل Antigravity يبالغ، ومن يفهم تقسيم الأدوار هذا يخطط يومه بذكاء: يجهز الأفكار والمهام من جواله، وينفذ ويراجع الأدلة على حاسوبه، ويتابع المراجعة والاعتماد من جواله أينما كان.",
    ],
    explanationEn: [
      "In late 2025, Google launched Google Antigravity, a new development environment built on an agent-first idea and powered by Google's Gemini models. The essential difference from a traditional editor with an AI assistant is the unit of work: a traditional assistant deals with the line or function you are writing right now, whereas an agent receives a complete task in natural language, makes a plan to carry it out, and then works across the editor, the terminal, and the browser: creating and editing files, running commands and tests, and opening the result to check its appearance and behavior, before presenting you with verification evidence such as screenshots, test results, and a summary of what changed. In this model you are not the writer of every line; you are the supervisor who defines the task, reviews the plan, and judges the evidence.",
      "And with full honesty about where it runs: Antigravity is a desktop application for Windows, macOS, and Linux, and it has no official phone app as of this lesson. That does not leave your phone without a role; it has a real and important one in planning, drafting requests, and reviewing code and pull requests on GitHub from anywhere, while the actual execution of the task stays on the computer where the agent works. Anyone promising you will build a complete project from the phone alone inside Antigravity is exaggerating, and whoever understands this division of roles plans their day smartly: preparing ideas and tasks from the phone, executing and reviewing evidence on the computer, and following up review and approval from the phone wherever they are.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "اشرح لي الفرق بين وضع التخطيط ووضع التنفيذ السريع في Antigravity بمثال عملي واحد على مشروعي [وصف المشروع]، ومتى أختار كل وضع.",
      textEn: "Explain the difference between planning mode and fast execution mode in Antigravity with one practical example on my project [project description], and when I should choose each mode.",
    },
    sections: [
      {
        headingAr: "الوكيل مقابل المساعد التقليدي",
        headingEn: "The agent versus the traditional assistant",
        paragraphsAr: [
          "المساعد التقليدي داخل المحرر يشبه زميلًا يجلس بجانبك ويكمل جملتك: يقترح إكمال سطر، أو يولد دالة طلبتها، أو يشرح رسالة خطأ، لكنه لا يتحرك من تلقاء نفسه؛ أنت من يقود كل خطوة ويجمع القطع. هذا النموذج ممتاز للتحكم الدقيق وللتعلم أثناء الكتابة، لكنه يبقي عبء التخطيط والتنقل بين الملفات وتشغيل الأوامر والتحقق عليك بالكامل. كلما كبرت المهمة وتعددت ملفاتها، صار هذا العبء هو عنق الزجاجة الحقيقي.",
          "الوكيل في Antigravity يشبه موظفًا كفئًا تسلمه مهمة مكتوبة: يفهم الهدف، ويقترح خطة، وبعد موافقتك ينفذ عبر أدوات البيئة نفسها، فيحرر الملفات ويشغل الطرفية ويتصفح النتيجة، ثم يعود إليك بأدلة لا بمجرد ادعاء أنه انتهى. قوة هذا النموذج في المهام متعددة الخطوات والملفات، وثمنه أنك تحتاج مهارة إشراف: مهمة واضحة الحدود، ومراجعة للخطة قبل التنفيذ، وحكمًا على الأدلة بعده. النموذجان لا يلغي أحدهما الآخر؛ ستكتب بنفسك أحيانًا وتسلم للوكيل أحيانًا، والمهارة هي معرفة متى تستخدم كل أسلوب.",
        ],
        paragraphsEn: [
          "A traditional assistant inside the editor is like a colleague sitting beside you finishing your sentence: it suggests a line completion, generates a function you asked for, or explains an error message, but it does not move on its own; you drive every step and assemble the pieces. This model is excellent for fine control and for learning while writing, but it leaves the full burden of planning, moving between files, running commands, and verifying on you. As tasks grow and span more files, that burden becomes the real bottleneck.",
          "An agent in Antigravity is like a capable employee you hand a written task: it understands the goal, proposes a plan, and after your approval executes through the environment's own tools, editing files, running the terminal, and browsing the result, then returns to you with evidence rather than a mere claim that it finished. This model's strength is multi-step, multi-file tasks, and its price is that you need supervision skill: a task with clear limits, a plan review before execution, and judgment of the evidence afterward. Neither model cancels the other; sometimes you will write yourself and sometimes you will delegate to the agent, and the skill is knowing when to use each style.",
        ],
        table: {
          headersAr: ["وجه المقارنة", "المساعد التقليدي", "الوكيل في Antigravity"],
          headersEn: ["Aspect", "Traditional assistant", "Agent in Antigravity"],
          rowsAr: [
            ["وحدة العمل", "سطر أو دالة تكتبها الآن", "مهمة كاملة تصفها بلغة طبيعية"],
            ["من يخطط؟", "أنت، خطوة بخطوة", "الوكيل يقترح خطة وأنت تراجعها وتوافق"],
            ["أدوات التنفيذ", "المحرر غالبًا", "المحرر والطرفية والمتصفح معًا"],
            ["إثبات النتيجة", "ترى الاقتراح وتحكم بنفسك", "أدلة تحقق: لقطات ونتائج اختبارات وملخص تغييرات"],
            ["دورك الأساسي", "كاتب الكود وقائده لحظة بلحظة", "مشرف يحدد الهدف والحدود ويعتمد النتيجة"],
            ["يناسب أكثر", "التحكم الدقيق والتعلم أثناء الكتابة", "المهام متعددة الخطوات والملفات"],
          ],
          rowsEn: [
            ["Unit of work", "A line or function you are writing now", "A complete task described in natural language"],
            ["Who plans?", "You, step by step", "The agent proposes a plan; you review and approve"],
            ["Execution tools", "Mostly the editor", "Editor, terminal, and browser together"],
            ["Proving the result", "You see the suggestion and judge it yourself", "Verification evidence: screenshots, test results, change summary"],
            ["Your main role", "Code writer driving moment by moment", "Supervisor setting goal and limits and approving the result"],
            ["Best suited for", "Fine control and learning while writing", "Multi-step, multi-file tasks"],
          ],
        },
      },
      {
        headingAr: "أين يعمل؟ ودور جوالك بصدق",
        headingEn: "Where does it run? Your phone's honest role",
        paragraphsAr: [
          "Antigravity بيئة تطوير على الحاسوب: تثبته على ويندوز أو ماك أو لينكس، وتفتح فيه مشروعك المحلي، فيعمل الوكيل على ملفاتك وأدواتك مباشرة. هذا منطقي لأن التنفيذ يحتاج ملفات المشروع وبيئة التشغيل والطرفية والمتصفح في مكان واحد. وحتى وقت كتابة هذا الدرس لا يوجد تطبيق جوال رسمي لـAntigravity، فلا تبحث عنه في المتاجر ولا تثق بتطبيقات تدعي أنها هو؛ تحقق دائمًا من قنوات جوجل الرسمية قبل التثبيت أو تسجيل الدخول بحسابك.",
          "دور جوالك مع ذلك حقيقي ولا يستهان به إذا وضعته في مكانه الصحيح: التخطيط وكتابة مسودات المهام والطلبات وأنت بعيد عن مكتبك، ومراجعة الكود وطلبات الدمج والتعليق عليها واعتمادها عبر GitHub من أي مكان، ومتابعة تقدم المشروع وقراءة ملخصات التغييرات. بهذا التقسيم لا يضيع وقت الانتظار والتنقل، ويبقى التنفيذ الثقيل حيث يجب أن يكون. الخطأ الشائع هو قلب الأدوار: انتظار أن ينفذ الجوال ما لا يستطيع، وإهمال ما يستطيع فعله فعلًا في التخطيط والمراجعة.",
        ],
        paragraphsEn: [
          "Antigravity is a development environment on the computer: you install it on Windows, macOS, or Linux and open your local project in it, so the agent works directly on your files and tools. This makes sense because execution needs the project files, the runtime, the terminal, and the browser in one place. As of this lesson there is no official Antigravity phone app, so do not search the stores for one and do not trust apps claiming to be it; always verify through Google's official channels before installing or signing in with your account.",
          "Your phone's role is nonetheless real and valuable when placed correctly: planning and drafting tasks and requests while away from your desk, reviewing code and pull requests, commenting on them, and approving them through GitHub from anywhere, and following project progress and reading change summaries. With this division, waiting and commuting time is not wasted, and heavy execution stays where it belongs. The common mistake is reversing the roles: expecting the phone to execute what it cannot, while neglecting what it genuinely can do in planning and review.",
        ],
      },
      {
        headingAr: "لمن يناسب؟ وكيف تبدأ بأمان؟",
        headingEn: "Who does it suit, and how do you start safely?",
        paragraphsAr: [
          "يناسب Antigravity من لديه حاسوب ومشروع أو فكرة مشروع، ويريد تسريع المهام متعددة الخطوات: بناء ميزة، أو إصلاح خطأ يمس ملفات عدة، أو تجهيز هيكل مشروع جديد، مع بقائه مشرفًا يراجع ويعتمد. ويناسب المتعلم الذي يريد رؤية كيف تُفكك مهمة كاملة إلى خطوات، فيتعلم التخطيط من خطط الوكيل نفسه. أما من لا يملك حاسوبًا إطلاقًا، أو يريد نتيجة دون أي مراجعة أو فهم، أو يعمل على نظام حساس لا يحتمل التجربة، فعليه أن يبدأ بمسارات أخرى أو بمهام تجريبية معزولة حتى تتكون لديه مهارة الإشراف.",
          "البداية الآمنة بسيطة: ثبّت البيئة من مصدرها الرسمي، وافتح مشروعًا تجريبيًا صغيرًا أو نسخة من مشروعك لا تخشى كسرها، ثم أعط الوكيل مهمة واحدة محدودة فيها هدف واضح وحدود صريحة ومعيار تحقق، مثل إضافة قسم جديد إلى صفحة دون تغيير ملفات قاعدة البيانات، مع عرض لقطة للنتيجة قبل الاعتماد. راقب الخطة قبل التنفيذ والأدلة بعده، وكرر بمهام أكبر تدريجيًا. هكذا تبني ثقة مبنية على تجربة، لا على وعود.",
        ],
        paragraphsEn: [
          "Antigravity suits someone who has a computer and a project or project idea and wants to speed up multi-step tasks: building a feature, fixing a bug that touches several files, or scaffolding a new project, while remaining the supervisor who reviews and approves. It also suits a learner who wants to see how a complete task is broken into steps, learning planning from the agent's own plans. As for someone with no computer at all, or who wants results with no review or understanding, or who works on a sensitive system that cannot tolerate experimentation, they should start with other paths or isolated practice tasks until supervision skill forms.",
          "A safe start is simple: install the environment from its official source, open a small practice project or a copy of your project you are not afraid to break, then give the agent one bounded task with a clear goal, explicit limits, and a verification criterion, such as adding a new section to a page without changing database files, with a screenshot of the result shown before approval. Watch the plan before execution and the evidence after it, and repeat with gradually larger tasks. This builds trust based on experience, not promises.",
        ],
        stepsAr: [
          "ثبّت Antigravity على حاسوبك من قناة جوجل الرسمية فقط.",
          "افتح مشروعًا تجريبيًا صغيرًا أو نسخة آمنة من مشروعك.",
          "اكتب مهمة واحدة محدودة: هدف واضح، وحدود صريحة، ومعيار تحقق.",
          "راجع خطة الوكيل وعدّلها قبل أن توافق على التنفيذ.",
          "اطلب أدلة التحقق، كاللقطات ونتائج الاختبارات، قبل اعتماد النتيجة.",
        ],
        stepsEn: [
          "Install Antigravity on your computer from Google's official channel only.",
          "Open a small practice project or a safe copy of your project.",
          "Write one bounded task: a clear goal, explicit limits, and a verification criterion.",
          "Review the agent's plan and adjust it before approving execution.",
          "Demand verification evidence, such as screenshots and test results, before approving the outcome.",
        ],
      },
    ],
    pitfallsAr: [
      "توقع تطبيق جوال رسمي لـAntigravity غير موجود، أو تثبيت تطبيقات مقلدة تدعي أنها هو؛ التنفيذ على الحاسوب والجوال للتخطيط والمراجعة.",
      "إعطاء الوكيل مهمة بلا حدود، فيغير ملفات أو سلوكيات لم تقصد تغييرها؛ الحدود الصريحة جزء من المهمة لا إضافة اختيارية.",
      "اعتماد النتيجة لمجرد أن الوكيل قال إنه انتهى، دون النظر في أدلة التحقق كاللقطات ونتائج الاختبارات وملخص التغييرات.",
    ],
    pitfallsEn: [
      "Expecting an official Antigravity phone app that does not exist, or installing imitations claiming to be it; execution is on the computer and the phone is for planning and review.",
      "Giving the agent a task with no limits, so it changes files or behaviors you never meant to change; explicit limits are part of the task, not an optional extra.",
      "Approving the result merely because the agent says it finished, without examining verification evidence such as screenshots, test results, and the change summary.",
    ],
    takeawaysAr: [
      "Antigravity بيئة تطوير من جوجل أُطلقت أواخر 2025، مبنية على الوكلاء أولًا وتعمل بنماذج Gemini.",
      "الوكيل يستلم مهمة كاملة فيخطط وينفذ عبر المحرر والطرفية والمتصفح ويقدم أدلة تحقق، وأنت المشرف.",
      "البيئة تعمل على الحاسوب (ويندوز وماك ولينكس) ولا تطبيق جوال رسميًا لها؛ الجوال للتخطيط والمراجعة عبر GitHub.",
      "المهمة الجيدة فيها هدف واضح وحدود صريحة ومعيار تحقق، والبداية الآمنة مهمة صغيرة على مشروع تجريبي.",
    ],
    takeawaysEn: [
      "Antigravity is a development environment from Google launched in late 2025, built agent-first and powered by Gemini models.",
      "The agent receives a complete task, plans, executes across editor, terminal, and browser, and presents verification evidence; you supervise.",
      "The environment runs on the computer (Windows, macOS, Linux) with no official phone app; the phone is for planning and GitHub review.",
      "A good task has a clear goal, explicit limits, and a verification criterion, and a safe start is a small task on a practice project.",
    ],
  },
  "coding-with-agents": {
    explanationAr: [
      "البرمجة بالوكلاء في Antigravity ليست أن ترمي طلبًا غامضًا وتنتظر معجزة، بل دورة عمل رباعية منضبطة: مهمة واضحة تكتبها أنت، ثم خطة يقترحها الوكيل تراجعها وتعدلها قبل أي تنفيذ، ثم تنفيذ تراقبه وتتدخل فيه عند الحاجة، ثم تحقق بالأدلة والاختبارات قبل الاعتماد. قوتك الحقيقية في هذه الدورة تتركز في طرفيها: مرحلة المهمة حيث تحدد الهدف والحدود ومعيار النجاح، ومرحلة التحقق حيث تحكم على الأدلة لا على الانطباع. من يتقن الطرفين يحصل من الوكيل نفسه على نتائج أفضل بكثير ممن يكتب طلبًا سريعًا ويعتمد أول نتيجة، لأن الوكيل ينفذ ما فُهم منه، وجودة الفهم تبدأ من جودة المهمة.",
      "بهذا الإيقاع تنجز مهام متعددة الملفات كانت تأخذ أيامًا في ساعات، دون أن تفقد السيطرة أو تفهم ما حدث في مشروعك. السر ليس في سرعة الوكيل وحده، بل في أن كل مرحلة لها بوابة مراجعة رخيصة: تعديل الخطة على الورق أرخص من إصلاح تنفيذ خاطئ، واكتشاف النقص في الأدلة أرخص من اكتشافه عند المستخدم. في هذا الدرس تتعلم كتابة مهمة احترافية، ومراجعة الخطة بأسئلة محددة، والتحقق بالأدلة والاختبارات، وتصحيح المسار بملاحظات تصف المشكلة والمطلوب ومعيار إعادة الاختبار. ويمكنك تجهيز صياغة المهمة ومراجعة ملخصات النتائج من جوالك، بينما تجري جلسة التنفيذ نفسها على الحاسوب حيث يعمل الوكيل.",
    ],
    explanationEn: [
      "Coding with agents in Antigravity is not throwing a vague request and waiting for a miracle; it is a disciplined four-step loop: a clear task you write, then a plan the agent proposes that you review and adjust before any execution, then execution you monitor and intervene in when needed, then verification with evidence and tests before approval. Your real power in this loop is concentrated at its two ends: the task stage, where you define the goal, the limits, and the success criteria, and the verification stage, where you judge evidence rather than impressions. Whoever masters both ends gets far better results from the very same agent than someone who writes a quick request and approves the first outcome, because the agent executes what it understood, and the quality of understanding starts with the quality of the task.",
      "With this rhythm you complete multi-file tasks that used to take days in hours, without losing control or understanding of what happened in your project. The secret is not the agent's speed alone, but that each stage has a cheap review gate: adjusting the plan on paper is cheaper than repairing a wrong execution, and catching a gap in the evidence is cheaper than catching it at the user. In this lesson you learn to write a professional task, review the plan with specific questions, verify with evidence and tests, and correct course with feedback that describes the problem, the requirement, and the retest criterion. You can draft the task wording and review result summaries from your phone, while the execution session itself runs on the computer where the agent works.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "نفّذ هذه الميزة الصغيرة فقط: [الميزة]. اعمل في خطوات صغيرة، شغّل الاختبارات بعد كل خطوة، واعرض لي ملخص التغييرات قبل أن تعتبر المهمة منتهية.",
      textEn: "Implement only this small feature: [the feature]. Work in small steps, run the tests after each step, and show me a summary of the changes before considering the task done.",
    },
    sections: [
      {
        headingAr: "كتابة مهمة وكيل احترافية",
        headingEn: "Writing a professional agent task",
        paragraphsAr: [
          "المهمة الاحترافية تجيب عن أربعة أسئلة قبل أن يبدأ الوكيل: ما الهدف؟ وما السياق اللازم؟ وما الحدود التي لا يتجاوزها؟ وكيف سنعرف أن المهمة نجحت؟ فبدل «حسّن صفحة المنتجات» اكتب: «أضف بحثًا فوريًا في صفحة المنتجات يصفي القائمة أثناء الكتابة، دون تغيير بنية قاعدة البيانات أو واجهات API، ومع الحفاظ على التصميم الحالي؛ معيار النجاح أن تعمل الصفحة على الجوال والحاسوب وأن تنجح الاختبارات الحالية، واعرض لقطة قبل الاعتماد». لاحظ أن كل جملة هنا تمنع انحرافًا محتملًا: الهدف يمنع العمل العشوائي، والحدود تمنع التغييرات الجانبية، ومعيار النجاح يجعل التحقق موضوعيًا.",
          "قسّم المهام الكبيرة إلى مهام صغيرة متتابعة، كل واحدة قابلة للمراجعة والاعتماد وحدها. مهمة عملاقة مثل «ابنِ متجرًا كاملًا» تنتج خطة ضخمة يصعب مراجعتها ونتيجة يصعب التحقق منها، وأي خطأ فيها ينتشر في كل شيء. أما «أنشئ صفحة قائمة المنتجات ببيانات تجريبية» ثم «أضف صفحة تفاصيل المنتج» ثم «اربط سلة الشراء» فكل خطوة تبني على أساس معتمد. القاعدة العملية: إذا لم تستطع وصف معيار نجاح المهمة في جملة أو جملتين، فالمهمة أكبر مما يجب وقسمها.",
        ],
        paragraphsEn: [
          "A professional task answers four questions before the agent starts: What is the goal? What context is needed? What limits must it not cross? And how will we know the task succeeded? Instead of asking to improve the products page, write: add instant search to the products page that filters the list as the user types, without changing the database structure or the APIs, keeping the current design; success means the page works on phone and computer, existing tests pass, and a screenshot is shown before approval. Notice that every sentence prevents a possible drift: the goal prevents random work, the limits prevent side changes, and the success criterion makes verification objective.",
          "Break large tasks into small sequential ones, each reviewable and approvable on its own. A giant task like building a complete store produces a huge plan that is hard to review and a result that is hard to verify, and any error in it spreads everywhere. Whereas creating the product list page with sample data, then adding the product details page, then wiring the cart, each step builds on an approved foundation. The practical rule: if you cannot describe the task's success criterion in one or two sentences, the task is too big and should be split.",
        ],
        stepsAr: [
          "اكتب الهدف في جملة واحدة تصف النتيجة لا طريقة التنفيذ.",
          "أضف السياق اللازم: الملفات أو الصفحات المعنية والسلوك الحالي.",
          "صرّح بالحدود: ما لا يجوز تغييره، كقاعدة البيانات أو التصميم أو واجهات API.",
          "حدد معيار النجاح: اختبارات تنجح، وسلوك يظهر، وأدلة تُعرض قبل الاعتماد.",
          "إذا تعذر وصف معيار النجاح باختصار، قسّم المهمة إلى مهام أصغر متتابعة.",
        ],
        stepsEn: [
          "Write the goal in one sentence describing the outcome, not the implementation method.",
          "Add the needed context: the files or pages involved and the current behavior.",
          "State the limits explicitly: what must not change, such as the database, the design, or the APIs.",
          "Define the success criterion: tests passing, behavior visible, and evidence shown before approval.",
          "If the success criterion cannot be stated briefly, split the task into smaller sequential tasks.",
        ],
      },
      {
        headingAr: "مراجعة الخطة ومراقبة التنفيذ",
        headingEn: "Reviewing the plan and monitoring execution",
        paragraphsAr: [
          "عندما يقترح الوكيل خطته، لا توافق تلقائيًا؛ هذه أرخص مرحلة للتصحيح في الدورة كلها. اقرأ الخطة بأسئلة محددة: هل فهم الهدف كما قصدته؟ هل الملفات التي سيعدلها هي المتوقعة، أم دخلت ملفات لا علاقة لها بالمهمة؟ هل احترم الحدود التي وضعتها؟ هل خطوات التحقق في الخطة كافية لإثبات معيار النجاح؟ تعديل سطر في الخطة الآن يوفر عليك فك تنفيذ كامل لاحقًا، وملاحظة دقيقة مثل «لا تنشئ مكتبة جديدة، استخدم أداة البحث الموجودة في المشروع» توجه التنفيذ كله في الاتجاه الصحيح.",
          "أثناء التنفيذ دورك المراقبة الواعية لا الغياب الكامل: تابع ما يفعله الوكيل، وتدخل إذا انحرف عن الخطة المعتمدة أو بدأ يعالج مشكلة جانبية لم تطلبها أو كرر محاولة فاشلة بالطريقة نفسها. التدخل المبكر بملاحظة محددة أفضل من ترك الانحراف يكبر ثم رفض النتيجة كلها. وفي المقابل لا تقاطع كل خطوة صغيرة؛ اترك للوكيل مساحة العمل داخل الخطة والحدود، واحتفظ بتدخلك للحظات التي يتغير فيها المسار فعلًا. هذا التوازن بين الثقة والرقابة هو حرفة المشرف.",
        ],
        paragraphsEn: [
          "When the agent proposes its plan, do not approve automatically; this is the cheapest correction stage in the whole loop. Read the plan with specific questions: Did it understand the goal as you meant it? Are the files it will modify the expected ones, or have unrelated files crept in? Did it respect the limits you set? Are the verification steps in the plan sufficient to prove the success criterion? Adjusting one line in the plan now saves you from undoing a full execution later, and a precise note such as telling it not to add a new library but to use the project's existing search utility steers the entire execution in the right direction.",
          "During execution your role is conscious monitoring, not total absence: follow what the agent is doing and intervene if it drifts from the approved plan, starts fixing a side issue you never asked about, or repeats a failed attempt the same way. Early intervention with a specific note beats letting the drift grow and then rejecting the whole result. Conversely, do not interrupt every small step; give the agent room to work within the plan and limits, and reserve your intervention for moments when the course genuinely changes. This balance between trust and oversight is the supervisor's craft.",
        ],
      },
      {
        headingAr: "التحقق بالأدلة وتصحيح المسار",
        headingEn: "Verifying with evidence and correcting course",
        paragraphsAr: [
          "عند انتهاء التنفيذ، لا تعتمد بناءً على ملخص الوكيل وحده؛ اطلب الأدلة وقارنها بمعيار النجاح الذي كتبته في المهمة: لقطات للنتيجة على مقاسات مختلفة، ونتائج الاختبارات الحالية والجديدة، وملخص الملفات المتغيرة وسبب كل تغيير. جرّب بنفسك الحالات الحدية التي تهمك: مدخلات فارغة، ونص طويل، وشاشة جوال ضيقة. ميزة بلا اختبار أو دليل قد تعمل في العرض وتنكسر عند أول مستخدم حقيقي، والأخطاء الصامتة تصل دائمًا في أسوأ وقت. الاعتماد قرارك، والأدلة هي ما يجعله قرارًا مستنيرًا.",
          "إذا وجدت خطأ، فملاحظة التصحيح الفعالة تصف ثلاثة أشياء: المشكلة كما ظهرت، والمطلوب بدلًا منها، ومعيار إعادة الاختبار. قارن «هذا خطأ، أصلحه» بـ«البحث يخفي المنتجات كلها عند كتابة حرف عربي؛ المطلوب أن يعمل مع النص العربي والإنجليزي، وأعد الاختبار بلقطة لبحث عربي ناجح ونتائج الاختبارات». الثانية تعطي الوكيل هدفًا قابلًا للقياس، فيعود بإصلاح محدد ودليل جديد، بدل تخمين ما قصدته. بهذه الدقة يحصل المدير الجيد من الوكيل نفسه على نتائج أفضل، وتتحول الأخطاء إلى خطوات تعلم لا إلى إحباط.",
        ],
        paragraphsEn: [
          "When execution finishes, do not approve based on the agent's summary alone; demand the evidence and compare it against the success criterion you wrote in the task: screenshots of the result at different sizes, results of existing and new tests, and a summary of changed files with the reason for each change. Try the edge cases that matter to you yourself: empty input, long text, a narrow phone screen. A feature without a test or evidence may work in the demo and break with the first real user, and silent errors always surface at the worst time. Approval is your decision, and evidence is what makes it an informed one.",
          "If you find a mistake, effective correction feedback describes three things: the problem as it appeared, what is required instead, and the retest criterion. Compare saying this is wrong, fix it, with saying the search hides all products when an Arabic letter is typed; it must work with Arabic and English text, and retest with a screenshot of a successful Arabic search plus the test results. The second gives the agent a measurable target, so it returns with a specific fix and new evidence instead of guessing what you meant. With this precision a good manager gets better results from the same agent, and mistakes become learning steps rather than frustration.",
        ],
      },
    ],
    pitfallsAr: [
      "تخطي مراجعة الخطة والموافقة الفورية، مع أنها أرخص مرحلة للتصحيح؛ خطأ في الخطة يتحول إلى تنفيذ كامل في الاتجاه الخاطئ.",
      "إعطاء مهام عملاقة دفعة واحدة بدل تقسيمها إلى مهام صغيرة متتابعة لكل منها معيار نجاح واضح وقابل للمراجعة.",
      "قبول ميزة دون اختبار أو أدلة تحقق، أو تصحيح الأخطاء بملاحظات غامضة مثل «هذا خطأ أصلحه» دون وصف المشكلة والمطلوب ومعيار إعادة الاختبار.",
    ],
    pitfallsEn: [
      "Skipping plan review and approving instantly, even though it is the cheapest correction stage; a plan error becomes a full execution in the wrong direction.",
      "Giving giant tasks all at once instead of splitting them into small sequential tasks, each with a clear, reviewable success criterion.",
      "Accepting a feature without tests or verification evidence, or correcting mistakes with vague feedback like saying this is wrong, fix it, without describing the problem, the requirement, and the retest criterion.",
    ],
    takeawaysAr: [
      "دورة العمل الرباعية: مهمة واضحة، خطة تُراجع قبل التنفيذ، تنفيذ يُراقب، وتحقق بالأدلة قبل الاعتماد.",
      "المهمة الاحترافية فيها هدف وسياق وحدود صريحة ومعيار نجاح قابل للقياس.",
      "مراجعة الخطة أرخص نقطة تصحيح، والمهام الصغيرة المتتابعة أسلم من المهمة العملاقة.",
      "ملاحظة التصحيح الفعالة تصف المشكلة والمطلوب ومعيار إعادة الاختبار، فتعود بإصلاح محدد ودليل جديد.",
    ],
    takeawaysEn: [
      "The four-step loop: a clear task, a plan reviewed before execution, monitored execution, and verification with evidence before approval.",
      "A professional task contains a goal, context, explicit limits, and a measurable success criterion.",
      "Plan review is the cheapest correction point, and small sequential tasks are safer than one giant task.",
      "Effective correction feedback describes the problem, the requirement, and the retest criterion, returning a specific fix with new evidence.",
    ],
  },
  "antigravity-github": {
    explanationAr: [
      "الوكيل في Antigravity يبني بسرعة، لكن السرعة بلا ذاكرة ولا مراجعة مخاطرة. هنا يأتي دور GitHub بوصفه شبكة أمانك الكاملة: كل تعديل محفوظ بتاريخه وسببه في سجل واضح، وكل مهمة وكيل تجري في فرع منفصل لا يمس النسخة المستقرة من مشروعك، وطلب الدمج يعرض التغييرات كلها لمراجعتك قبل أن تصبح جزءًا من المشروع، وإن أخطأ الوكيل أو ساءت النتيجة ترجع إلى نسخة سابقة سليمة بدل إصلاح الفوضى يدويًا. مع مساعد يقترح سطرًا قد تستغني مؤقتًا عن هذا الانضباط، أما مع وكيل يعدل ملفات كثيرة وينفذ أوامر، فـGitHub ليس رفاهية بل شرط أمان.",
      "والأجمل أن GitHub هو الجسر الذي يجعل جوالك شريكًا حقيقيًا في العمل رغم أن التنفيذ على الحاسوب: تفتح طلب الدمج من تطبيق GitHub على جوالك أينما كنت، فتقرأ ملخص التغييرات والملفات المعدلة، وتعلق على سطر بعينه، وتطلب تعديلًا، أو تعتمد الدمج بثقة. بهذا يكتمل تقسيم الأدوار الصادق الذي بنينا عليه البرنامج: تخطط وتراجع وتعتمد من الجوال، وينفذ الوكيل على الحاسوب، ويحفظ GitHub التاريخ ويربط الطرفين. في هذا الدرس تتعلم ربط المشروع بمستودع، وقاعدة فرع لكل مهمة، ومراجعة طلب الدمج بوعي، وقواعد العمل التي تضعها مرة فيلتزم بها الوكيل دائمًا.",
    ],
    explanationEn: [
      "The agent in Antigravity builds fast, but speed without memory or review is a risk. This is where GitHub comes in as your complete safety net: every change is saved with its history and reason in a clear log, every agent task runs on a separate branch that does not touch the stable version of your project, the pull request presents all changes for your review before they become part of the project, and if the agent errs or the result is poor, you roll back to a previous sound version instead of repairing the mess by hand. With an assistant suggesting a line you might temporarily skip this discipline, but with an agent editing many files and running commands, GitHub is not a luxury; it is a safety requirement.",
      "Best of all, GitHub is the bridge that makes your phone a real partner in the work even though execution is on the computer: you open the pull request from the GitHub app on your phone wherever you are, read the change summary and the modified files, comment on a specific line, request an adjustment, or approve the merge with confidence. This completes the honest division of roles the program is built on: you plan, review, and approve from the phone, the agent executes on the computer, and GitHub keeps the history and connects both sides. In this lesson you learn to connect the project to a repository, the branch-per-task rule, reviewing a pull request consciously, and the working rules you set once for the agent to always follow.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr: "جهّز طلب دمج لتغييراتي: عنوان واضح، وصف بما تغيّر ولماذا، قائمة تحقق للاختبار، وأي خطوة نشر مطلوبة. لا تدمج بنفسك.",
      textEn: "Prepare a pull request for my changes: a clear title, a description of what changed and why, a testing checklist, and any required deployment step. Do not merge it yourself.",
    },
    sections: [
      {
        headingAr: "لماذا GitHub مع الوكلاء ضرورة؟",
        headingEn: "Why is GitHub essential with agents?",
        paragraphsAr: [
          "الوكيل يغير أشياء كثيرة في وقت قصير: ملفات تُنشأ وتُعدل، وأوامر تُنفذ، واعتماديات قد تُضاف. دون سجل منظم يستحيل بعد أيام أن تتذكر ما تغير ولماذا، أو أن تميز تغييرات الوكيل من تغييراتك، أو أن تتراجع عن جزء واحد دون كسر الباقي. Git يحفظ كل تعديل في التزامات موثقة برسائل تشرح السبب، وGitHub يرفع هذا السجل إلى مكان آمن خارج حاسوبك ويعرضه بواجهة مراجعة واضحة. النتيجة أن كل عمل للوكيل يصبح قابلًا للفحص والمقارنة والرجوع، وهي الصفات التي تحول السرعة من مخاطرة إلى ميزة.",
          "الفرع المنفصل لكل مهمة هو قلب الأمان: يعمل الوكيل في فرعه الخاص بينما يبقى الفرع الرئيسي مستقرًا يمثل النسخة السليمة المعتمدة. إن نجحت المهمة واجتازت المراجعة دُمجت، وإن فشلت أو انحرفت حُذف الفرع وكأن شيئًا لم يكن، دون أن يتأثر المشروع. وطلب الدمج هو بوابة المراجعة بين الحالتين: يعرض الفروق ملفًا ملفًا وسطرًا سطرًا، مع وصف يشرح ما فُعل ولماذا وكيف تُحقق منه. بهذا لا يدخل أي تغيير من الوكيل إلى مشروعك المستقر إلا بعد أن تراه وتوافق عليه.",
        ],
        paragraphsEn: [
          "An agent changes many things in a short time: files are created and edited, commands are run, and dependencies may be added. Without an organized record, days later it is impossible to remember what changed and why, to distinguish the agent's changes from yours, or to undo one part without breaking the rest. Git saves every change in commits documented with messages explaining the reason, and GitHub lifts that record to a safe place beyond your computer and presents it in a clear review interface. The result is that all agent work becomes inspectable, comparable, and reversible, the qualities that turn speed from a risk into an advantage.",
          "A separate branch for each task is the heart of the safety: the agent works on its own branch while the main branch stays stable, representing the sound approved version. If the task succeeds and passes review it is merged; if it fails or drifts, the branch is deleted as if nothing happened, without affecting the project. The pull request is the review gate between the two states: it shows the differences file by file and line by line, with a description explaining what was done, why, and how it was verified. This way no agent change enters your stable project except after you have seen it and approved it.",
        ],
        table: {
          headersAr: ["الموقف", "دون GitHub", "مع GitHub وفروع وطلبات دمج"],
          headersEn: ["Situation", "Without GitHub", "With GitHub, branches, and pull requests"],
          rowsAr: [
            ["الوكيل غيّر ملفات كثيرة", "لا تعرف بالضبط ما تغير ولماذا", "سجل التزامات وملخص فروق واضح لكل تغيير"],
            ["النتيجة سيئة أو منحرفة", "إصلاح يدوي مرهق أو فقدان عمل سابق", "حذف الفرع أو الرجوع لنسخة سابقة سليمة"],
            ["مراجعة قبل الاعتماد", "تعتمد بناءً على انطباع أو ملخص الوكيل", "طلب دمج يعرض الفروق سطرًا سطرًا لمراجعتك"],
            ["المتابعة بعيدًا عن الحاسوب", "تنتظر حتى تعود إلى مكتبك", "مراجعة وتعليق واعتماد من تطبيق GitHub على الجوال"],
            ["تعطل الحاسوب أو ضياعه", "قد يضيع المشروع وتاريخه معًا", "نسخة كاملة بتاريخها محفوظة في المستودع"],
          ],
          rowsEn: [
            ["The agent changed many files", "You do not know exactly what changed or why", "A commit log and a clear diff summary for every change"],
            ["The result is poor or drifted", "Exhausting manual repair or loss of earlier work", "Delete the branch or roll back to a previous sound version"],
            ["Review before approval", "You approve based on impression or the agent's summary", "A pull request showing diffs line by line for your review"],
            ["Following up away from the computer", "You wait until you return to your desk", "Review, comment, and approve from the GitHub phone app"],
            ["Computer failure or loss", "The project and its history may be lost together", "A complete copy with its history saved in the repository"],
          ],
        },
      },
      {
        headingAr: "ربط المشروع والعمل بالفروع بأمان",
        headingEn: "Connecting the project and branching safely",
        paragraphsAr: [
          "الربط خطوات بسيطة تتم مرة واحدة: أنشئ مستودعًا على GitHub لمشروعك، واربط مجلد المشروع المحلي الذي تفتحه في Antigravity بهذا المستودع، وادفع النسخة الحالية لتكون نقطة البداية الموثقة. قبل أول دفع، تأكد أن ملف التجاهل يستبعد ما لا يجب نشره: المفاتيح السرية وملفات البيئة والمجلدات المؤقتة واعتماديات الحزم، فما يُدفع إلى مستودع قد يراه آخرون أو يبقى في التاريخ حتى بعد حذفه. هذه الدقيقة من الحذر في البداية تمنع أكثر الحوادث الأمنية شيوعًا عند العمل مع الوكلاء وغيرهم.",
          "ثم اجعل إيقاع كل مهمة ثابتًا: فرع جديد باسم يصف المهمة، وتنفيذ الوكيل داخل الفرع، والتزامات صغيرة برسائل تشرح السبب لا مجرد «تعديلات»، ثم دفع الفرع وفتح طلب دمج بوصف يلخص ما فُعل وكيف تُحقق منه ونتائج الاختبارات. لا يعمل الوكيل على الفرع الرئيسي مباشرة أبدًا، ولا يدمج طلباته بنفسه؛ الدمج قرارك بعد المراجعة. هذا الإيقاع الثابت يجعل كل مهمة وحدة مستقلة قابلة للفحص والاعتماد أو الرفض، ويمنع تراكم تغييرات مجهولة المصدر في مشروعك.",
        ],
        paragraphsEn: [
          "Connecting is a few simple steps done once: create a GitHub repository for your project, link the local project folder you open in Antigravity to that repository, and push the current version as the documented starting point. Before the first push, make sure the ignore file excludes what must never be published: secret keys, environment files, temporary folders, and package dependencies, because whatever is pushed to a repository may be seen by others or remain in history even after deletion. This minute of caution at the start prevents the most common security incidents when working with agents and others.",
          "Then make every task follow a fixed rhythm: a new branch named after the task, agent execution inside that branch, small commits with messages explaining the reason rather than merely saying changes, then pushing the branch and opening a pull request whose description summarizes what was done, how it was verified, and the test results. The agent never works directly on the main branch and never merges its own pull requests; merging is your decision after review. This fixed rhythm makes each task an independent unit that can be inspected, approved, or rejected, and prevents changes of unknown origin from accumulating in your project.",
        ],
        stepsAr: [
          "أنشئ مستودعًا على GitHub واربط به مجلد مشروعك المحلي المفتوح في Antigravity.",
          "قبل أول دفع، جهّز ملف التجاهل لاستبعاد المفاتيح السرية وملفات البيئة والمجلدات المؤقتة.",
          "ادفع النسخة الحالية لتكون نقطة بداية موثقة في الفرع الرئيسي المستقر.",
          "لكل مهمة وكيل: أنشئ فرعًا جديدًا باسم يصف المهمة، ولا تعمل على الرئيسي مباشرة.",
          "بعد التنفيذ والتحقق، افتح طلب دمج بوصف يلخص التغيير وسببه ونتائج الاختبارات.",
          "راجع طلب الدمج واعتمده بنفسك؛ لا تسمح للوكيل بدمج عمله ذاتيًا.",
        ],
        stepsEn: [
          "Create a GitHub repository and link your local project folder, open in Antigravity, to it.",
          "Before the first push, prepare the ignore file to exclude secret keys, environment files, and temporary folders.",
          "Push the current version as the documented starting point on the stable main branch.",
          "For each agent task, create a new branch named after the task; never work directly on main.",
          "After execution and verification, open a pull request describing the change, its reason, and test results.",
          "Review the pull request and merge it yourself; never let the agent merge its own work.",
        ],
      },
      {
        headingAr: "المراجعة من الجوال وقواعد العمل الدائمة",
        headingEn: "Phone review and permanent working rules",
        paragraphsAr: [
          "مراجعة طلب الدمج من الجوال ليست تصفحًا سريعًا واعتمادًا أعمى؛ لها منهج: اقرأ وصف الطلب أولًا لتفهم القصد، ثم مر على قائمة الملفات المتغيرة واسأل عن أي ملف غير متوقع، ثم افحص الفروق المهمة سطرًا سطرًا، وتأكد أن نتائج الاختبارات وأدلة التحقق مرفقة ومقنعة، وعلّق على الأسطر التي تحتاج توضيحًا أو تعديلًا بدل رفض كل شيء. من جوالك تستطيع أيضًا طلب تغييرات محددة فيعود الوكيل إلى فرعه ويصلح، ثم تعيد المراجعة. هكذا يصبح وقت التنقل والانتظار وقت مراجعة منتجًا، ويبقى قرار الدمج بيدك أينما كنت.",
          "وأخيرًا، ضع قواعد عمل دائمة مكتوبة يلتزم بها الوكيل في كل مهمة: فرع جديد لكل مهمة، ولا دمج ذاتي، وتوثيق أسباب التغييرات في رسائل الالتزامات ووصف طلب الدمج، وتشغيل الاختبارات قبل طلب الدمج، والسؤال عند الغموض بدل التخمين، وعدم لمس الملفات أو الأسرار خارج حدود المهمة. القواعد الواضحة المكتوبة هي الفرق بين فوضى سريعة وإنتاج موثوق، لأنها تحول انضباطك الشخصي إلى نظام يعمل حتى عندما لا تنتبه. راجع هذه القواعد وطورها كلما تعلمت درسًا جديدًا من مهمة سابقة.",
        ],
        paragraphsEn: [
          "Reviewing a pull request from the phone is not a quick scroll and blind approval; it has a method: read the pull request description first to understand the intent, then go through the changed-files list and question any unexpected file, then inspect the important diffs line by line, make sure test results and verification evidence are attached and convincing, and comment on lines needing clarification or adjustment instead of rejecting everything. From your phone you can also request specific changes, so the agent returns to its branch and fixes them, and you review again. This turns commuting and waiting time into productive review time, and the merge decision stays in your hands wherever you are.",
          "Finally, set permanent written working rules the agent follows in every task: a new branch per task, no self-merging, documenting the reasons for changes in commit messages and the pull request description, running tests before requesting a merge, asking when things are ambiguous instead of guessing, and never touching files or secrets outside the task limits. Clear written rules are the difference between fast chaos and reliable production, because they turn your personal discipline into a system that works even when you are not paying attention. Review and refine these rules whenever a past task teaches you a new lesson.",
        ],
      },
    ],
    pitfallsAr: [
      "العمل مباشرة على الفرع الرئيسي، فيمس انحراف الوكيل النسخة المستقرة ويصعب التراجع؛ فرع منفصل لكل مهمة قاعدة لا تُكسر.",
      "دمج طلبات الدمج دون قراءتها اعتمادًا على ملخص الوكيل، فتتحول بوابة المراجعة إلى ختم شكلي وتدخل الأخطاء إلى المشروع بموافقتك.",
      "وضع المفاتيح السرية أو ملفات البيئة داخل الكود ودفعها إلى المستودع، حيث قد تبقى في التاريخ حتى بعد حذفها؛ استبعدها بملف التجاهل منذ البداية.",
    ],
    pitfallsEn: [
      "Working directly on the main branch, so an agent drift touches the stable version and rollback becomes hard; a separate branch per task is an unbreakable rule.",
      "Merging pull requests without reading them, relying on the agent's summary, turning the review gate into a rubber stamp and letting errors into the project with your approval.",
      "Putting secret keys or environment files in the code and pushing them to the repository, where they may remain in history even after deletion; exclude them with the ignore file from the start.",
    ],
    takeawaysAr: [
      "GitHub شبكة أمان الوكيل: تاريخ موثق، وفروع معزولة، وطلبات دمج تُراجع، ورجوع فوري عند الخطأ.",
      "القاعدة الذهبية: فرع منفصل لكل مهمة وكيل، ولا عمل على الرئيسي ولا دمج ذاتي أبدًا.",
      "مراجعة طلب الدمج من الجوال منهج لا تصفح: وصف، فملفات متغيرة، ففروق، فأدلة واختبارات، ثم قرار.",
      "قواعد عمل مكتوبة دائمة تحول انضباطك إلى نظام، وهي الفرق بين فوضى سريعة وإنتاج موثوق.",
    ],
    takeawaysEn: [
      "GitHub is the agent's safety net: documented history, isolated branches, reviewed pull requests, and instant rollback on error.",
      "The golden rule: a separate branch for each agent task, never work on main, and never allow self-merging.",
      "Phone pull-request review is a method, not a scroll: description, changed files, diffs, evidence and tests, then the decision.",
      "Permanent written working rules turn your discipline into a system, the difference between fast chaos and reliable production.",
    ],
  },
};
