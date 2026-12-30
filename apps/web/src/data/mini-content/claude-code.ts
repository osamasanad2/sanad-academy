import type { MiniLessonBody } from "./types";

// Full written explanations for the Claude Code intensive program,
// expanded beyond the produced lesson videos in both languages.

export const claudeCodeBodies: Record<string, MiniLessonBody> = {
  intro: {
    explanationAr: [
      "هذا البرنامج المكثف مدخل عملي إلى أداتين من شركة Anthropic كثيرًا ما يُخلط بينهما: Claude، المساعد العام الذي تحاوره لتفهم وتكتب وتحلل وتخطط، وClaude Code، وكيل البرمجة المتخصص الذي يعمل داخل مشروعك الحقيقي فيقرأ ملفاته ويعدّل الشيفرة ويشغّل الأوامر والاختبارات. الهدف ليس حفظ تعريفات، بل أن تخرج بقدرة واضحة على اختيار الأداة المناسبة لكل مهمة، واستخدامها من الجوال والمتصفح، وربط عمل الوكيل بـGitHub بأمان، ثم أتمتة ما يتكرر دون أن تفقد السيطرة.",
      "يتكون البرنامج من خمسة عشر درسًا بعد هذا المدخل بمستويات متدرجة: مبتدئ يفهم كيف يعمل الوكيل ويثبّته ويعرف خططه وكلفته ويستخدمه من الجوال، ومتوسط يتقن CLAUDE.md وإدارة السياق والتخطيط والتنفيذ واختبار الكود المولّد وGit ومراجعة طلبات الدمج، ومتقدم يوظّف الوكلاء الفرعيين والأوامر والمهارات وhooks وMCP والأذونات والأمن، واحترافي يبني CI/CD والأتمتة وينتهي بمشاريع وPortfolio وتقييم. كل درس ينتهي بتمرين تطبقه فورًا، لأن المهارة هنا تُبنى بالممارسة لا بالمشاهدة وحدها. وطوال الطريق تبقى أنت القائد: الأداة تقترح وتنفذ، وأنت تراجع وتقرر، ولا اعتماد أعمى على كود مولّد أبدًا. أساسك المؤسس الذي يعمق هذه الأداة هو كورسات Git وLinux وهندسة البرمجيات في المنصة.",
    ],
    explanationEn: [
      "This intensive program is a practical introduction to two tools from Anthropic that are often confused: Claude, the general assistant you talk to in order to understand, write, analyze, and plan, and Claude Code, the specialized coding agent that works inside your real project, reading its files, editing code, and running commands and tests. The goal is not to memorize definitions, but to leave with a clear ability to choose the right tool for each task, use it from your phone and browser, connect the agent's work to GitHub safely, and then automate what repeats without losing control.",
      "The program consists of fifteen lessons after this introduction in graduated levels: beginner, understanding how the agent works, installing it, knowing its plans and cost, and using it from your phone; intermediate, mastering CLAUDE.md, context management, planning, execution, testing generated code, Git, and pull-request review; advanced, employing subagents, commands, skills, hooks, MCP, permissions, and security; and professional, building CI/CD and automation and ending with projects, a portfolio, and assessment. Every lesson ends with an exercise you apply immediately, because this skill is built by practice, not by watching alone. Throughout, you remain the leader: the tool proposes and executes, you review and decide, and never approve generated code blindly. Your founding base deepening this tool is the platform's Git, Linux, and software-engineering courses.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "اشرح لي بمثال من مشروعي [وصف المشروع]: ما الذي أطلبه من Claude في المحادثة، وما الذي أطلبه من Claude Code داخل الملفات؟ أعطني ٣ أمثلة لكل واحد.",
      textEn:
        "Explain with an example from my project [project description]: what do I ask Claude in chat, and what do I ask Claude Code inside the files? Give me 3 examples of each.",
    },
    sections: [
      {
        headingAr: "خريطة البرنامج: أربعة مستويات، نتيجة واحدة",
        headingEn: "The program map: four levels, one outcome",
        paragraphsAr: [
          "المستوى المبتدئ يرسم الحد الفاصل بين Claude وClaude Code وكيف يعمل الوكيل داخليًا، ثم التثبيت الرسمي والخطط والكلفة بلا غموض، ثم سير عمل متنقل من الجوال إلى المتصفح. والمستوى المتوسط يبني إشرافك الهندسي: تعليمات مشروع دائمة في CLAUDE.md، وإدارة سياق نظيفة رخيصة، وتخطيط يُراجع قبل تنفيذ، واختبار كود مولّد بلا اعتماد أعمى، وGit وطلبات دمج تعرض كل تغيير لمراجعتك.",
          "والمستوى المتقدم يوسّع قدرتك بحدود: وكلاء فرعيون بسياق معزول وتفويض متوازٍ، وأوامر ومهارات وhooks تجعل سير عملك قابلًا لإعادة الاستخدام، وتكاملات MCP تصل الوكيل بأدواتك وبياناتك بصلاحيات ضيقة، وأذونات وأمن وخصوصية تحمي أسرارك من الخطأ وحقن البرومبت. والمستوى الاحترافي ينقل كل ذلك إلى فريقك ومهنتك: CI/CD ببوابات جودة ومراجعة وكيل، وأتمتة مجدولة مراقبة، وسبعة مشاريع متدرجة ومعرض أعمال موثّق وتقييم نظري وعملي يثبت كفاءتك مشرفًا على وكيل.",
        ],
        paragraphsEn: [
          "The beginner level draws the line between Claude and Claude Code and how the agent works inside, then official installation, plans, and cost without ambiguity, then a mobile workflow from phone to browser. The intermediate level builds your engineering supervision: permanent project instructions in CLAUDE.md, clean cheap context management, planning reviewed before execution, testing generated code without blind trust, and Git with pull requests showing every change for your review.",
          "The advanced level expands your capability within boundaries: subagents with isolated context and parallel delegation, commands, skills, and hooks making your workflow reusable, MCP integrations connecting the agent to your tools and data with narrow permissions, and permissions, security, and privacy protecting your secrets from error and prompt injection. The professional level carries all of this into your team and career: CI/CD with quality gates and agent review, monitored scheduled automation, and seven graduated projects, a documented portfolio, and theory-plus-practice assessment proving your competence supervising an agent.",
        ],
        stepsAr: [
          "ادرس بالترتيب مستوى بعد مستوى، ولا تقفز إلى الوكلاء الفرعيين وMCP قبل إتقان التخطيط والاختبار وGit.",
          "طبّق تمرين كل درس فورًا على مشروع صغير حقيقي أو تجريبي، لا على أمثلة نظرية فقط.",
          "دوّن قراراتك وملاحظاتك داخل محادثة المشروع نفسها لتجدها عند العودة بعد أيام.",
          "بعد إكمال البرنامج، تابع في كورسات أكاديمية سند الكاملة للتعمق حتى الاحتراف.",
        ],
        stepsEn: [
          "Study in order, level by level, and do not jump to subagents and MCP before mastering planning, testing, and Git.",
          "Apply each lesson's exercise immediately on a small real or practice project, not only on theoretical examples.",
          "Record your decisions and notes inside the project conversation itself so you find them when you return days later.",
          "After finishing the program, continue with Sanad Academy's full courses to go deeper toward professional level.",
        ],
      },
      {
        headingAr: "كيف تتعلم هنا: قصير، عملي، وقابل للقياس",
        headingEn: "How you learn here: short, practical, and measurable",
        paragraphsAr: [
          "صُمم هذا البرنامج مكثفًا عن قصد: كل درس قصير ومركز حول مهارة واحدة، وينتهي بتمرين تطبيقه فورًا، فتخرج بنتيجة عملية لا بمعلومات منسية. القاعدة الذهبية أن لا تنتقل إلى الدرس التالي قبل تنفيذ تمرين الدرس الحالي ولو بصورة مصغرة؛ فالفارق بين من يفهم الوكلاء ومن يستخدمهم فعلًا هو عدد المهام الصغيرة التي أنجزها وراجعها بنفسه. مشروع تجريبي صغير يكفي تمامًا للبداية، ولا تحتاج إلى مشروع ضخم أو خبرة سابقة عميقة.",
          "ستلاحظ أن البرنامج يركز على سير العمل والقرارات أكثر من تركيزه على حفظ الأوامر، لأن الواجهات تتغير بينما تبقى المبادئ: حدّد الهدف والحدود بوضوح، واعمل في خطوات صغيرة قابلة للمراجعة، وتحقق بالاختبارات والنتيجة الفعلية، ولا تعتمد تغييرًا لم تقرأه. من يتقن هذه المبادئ يستطيع الانتقال بين الأدوات والأجهزة بثقة، ومن يحفظ نقرات واجهة بعينها يتعثر عند أول تحديث.",
        ],
        paragraphsEn: [
          "This program is intentionally intensive: each lesson is short and focused on one skill, and ends with an exercise you apply immediately, so you leave with a practical result rather than forgotten information. The golden rule is not to move to the next lesson before doing the current exercise, even in miniature; the difference between someone who understands agents and someone who actually uses them is the number of small tasks they have completed and reviewed themselves. A small practice project is more than enough to start, and you need neither a huge project nor deep prior experience.",
          "You will notice the program focuses on workflow and decisions more than on memorizing commands, because interfaces change while principles remain: define the goal and the boundaries clearly, work in small reviewable steps, verify with tests and the actual result, and never approve a change you have not read. Whoever masters these principles can move between tools and devices with confidence, while whoever memorizes the clicks of one particular interface stumbles at the first update.",
        ],
      },
      {
        headingAr: "أنت القائد: ما الذي لا تفعله الأداة عنك؟",
        headingEn: "You are the leader: what the tool does not do for you",
        paragraphsAr: [
          "مهما بلغت قوة Claude وClaude Code، يبقى الحكم النهائي لك: أنت من يحدد ما يستحق البناء، وما حدود التغيير المسموح، ومتى تكون النتيجة جيدة بما يكفي للنشر. الوكيل قد يخطئ في فهم متطلب غامض، أو يقترح حلًا يعمل لكنه لا يناسب مشروعك على المدى الطويل، ولذلك صُمم سير العمل في هذا البرنامج حول المراجعة البشرية: فروع مستقلة، وطلبات دمج تُقرأ قبل الاعتماد، واختبارات تتحقق، وأتمتة تُراقب ولا تُترك وحدها.",
          "هذا لا يعني أن تكون خبيرًا قبل أن تبدأ؛ بل يعني أن تتعلم أثناء البناء وتسأل عن كل ما لا تفهمه. اطلب من Claude شرح أي تغيير بلغة بسيطة، واطلب من Claude Code توضيح سبب كل تعديل قبل اعتماده، وستجد أن فهمك ينمو مع مشروعك خطوة بخطوة. الأداة لا تلغي فهمك، بل تضاعف سرعة اكتسابه إذا استخدمتها بفضول ومراجعة، وتضعفه إذا اعتمدت كل شيء دون قراءة.",
        ],
        paragraphsEn: [
          "No matter how powerful Claude and Claude Code become, the final judgment is yours: you decide what is worth building, what the allowed boundaries of change are, and when a result is good enough to publish. The agent may misunderstand a vague requirement, or propose a solution that works but does not suit your project in the long run, which is why the workflow in this program is built around human review: separate branches, pull requests read before approval, tests that verify, and automation that is monitored rather than left alone.",
          "This does not mean you must be an expert before starting; it means you learn while building and ask about everything you do not understand. Ask Claude to explain any change in simple language, and ask Claude Code to clarify the reason for each edit before you approve it, and you will find your understanding growing with your project step by step. The tool does not replace your understanding; it multiplies the speed of gaining it if you use it with curiosity and review, and weakens it if you approve everything without reading.",
        ],
      },
    ],
    pitfallsAr: [
      "مشاهدة الدروس كلها دفعة واحدة دون تطبيق، فتتبخر المهارة قبل أن تتحول إلى عادة.",
      "البدء بمشروع ضخم وحساس بدل مشروع صغير آمن للتجربة والخطأ والتعلم.",
      "اعتبار الوكيل بديلًا عن الفهم والمراجعة، واعتماد تغييراته دون قراءتها أو اختبارها.",
    ],
    pitfallsEn: [
      "Watching all the lessons at once without applying them, so the skill evaporates before it becomes a habit.",
      "Starting with a huge, sensitive project instead of a small, safe one for experimenting, erring, and learning.",
      "Treating the agent as a substitute for understanding and review, approving its changes without reading or testing them.",
    ],
    takeawaysAr: [
      "Claude للمحادثة والفهم والتخطيط، وClaude Code للتنفيذ داخل مشروعك الحقيقي.",
      "ستة عشر درسًا بأربعة مستويات: مبتدئ ومتوسط ومتقدم واحترافي حتى المشاريع والتقييم.",
      "كل درس ينتهي بتمرين فوري؛ طبّقه قبل الانتقال إلى الدرس التالي.",
      "أنت القائد دائمًا: الأداة تنفذ، وأنت تراجع وتقرر وتعتمد.",
    ],
    takeawaysEn: [
      "Claude is for conversation, understanding, and planning; Claude Code is for execution inside your real project.",
      "Sixteen lessons in four levels: beginner, intermediate, advanced, and professional through projects and assessment.",
      "Every lesson ends with an immediate exercise; do it before moving to the next lesson.",
      "You are always the leader: the tool executes, and you review, decide, and approve.",
    ],
  },
  "claude-vs-claude-code": {
    explanationAr: [
      "كثيرون يخلطون بين Claude وClaude Code لأنهما يحملان الاسم نفسه ويأتيان من الشركة نفسها، Anthropic، لكنهما أداتان لهدفين مختلفين. Claude مساعد ذكاء اصطناعي عام تحاوره في المتصفح أو تطبيق الجوال: يجيب عن الأسئلة، ويشرح المفاهيم، ويكتب ويحرر النصوص، ويحلل ما تقدمه له، ويساعدك في البرمجة داخل المحادثة نفسها بكتابة الشيفرة وشرحها وتصحيحها. أما Claude Code فهو وكيل برمجة متخصص يعمل داخل مشروعك الفعلي: يقرأ بنية المشروع وملفاته، ويفهم كيف تتصل أجزاؤه، ثم ينفذ مهام كاملة من تعديل الشيفرة في ملفات متعددة إلى تشغيل الأوامر والاختبارات، ويعرض عليك كل تغيير لمراجعته قبل اعتماده.",
      "الصورة الأقرب: Claude عقل تستشيره، وClaude Code مهندس يعمل معك. الأول تتحدث معه عن المشروع، والثاني يعمل داخل المشروع. حين تدرك هذا الفرق تصبح طلباتك أدق ونتائجك أسرع وأنظف، لأنك تضع كل مهمة في أداتها الصحيحة: الفكرة والشرح والكتابة والتخطيط لـClaude، والبناء والإصلاح والتنفيذ داخل ملفات حقيقية لـClaude Code. والأقوى من كل منهما وحده هو الجمع بينهما في سير عمل واحد: تخطط وتفكر مع Claude، وتنفذ مع Claude Code، وتراجع النتيجة بنفسك.",
    ],
    explanationEn: [
      "Many people confuse Claude and Claude Code because they share a name and come from the same company, Anthropic, but they are tools for two different purposes. Claude is a general AI assistant you talk to in the browser or the phone app: it answers questions, explains concepts, writes and edits text, analyzes what you give it, and helps you with programming inside the conversation itself by writing, explaining, and debugging code. Claude Code, by contrast, is a specialized coding agent that works inside your actual project: it reads the project's structure and files, understands how its parts connect, then carries out complete tasks from editing code across multiple files to running commands and tests, showing you every change for review before you approve it.",
      "The closest picture: Claude is a mind you consult, and Claude Code is an engineer who works with you. With the first you talk about the project; the second works inside the project. Once you grasp this difference, your requests become sharper and your results faster and cleaner, because you place each task in its right tool: ideas, explanation, writing, and planning go to Claude, while building, fixing, and executing inside real files go to Claude Code. Stronger than either alone is combining them in one workflow: plan and think with Claude, execute with Claude Code, and review the result yourself.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "مهمتي التالية: [المهمة]. هل تناسب Claude أم Claude Code؟ برّر في سطرين، ثم اكتب البرومبت الجاهز الذي ألصقه في الأداة المناسبة.",
      textEn:
        "My next task: [the task]. Does it suit Claude or Claude Code? Justify in two lines, then write the ready prompt I paste into the right tool.",
    },
    sections: [
      {
        headingAr: "ما Claude؟ المساعد العام في المحادثة",
        headingEn: "What is Claude? The general assistant in conversation",
        paragraphsAr: [
          "Claude نموذج ذكاء اصطناعي من Anthropic تقدمه الشركة عبر واجهة محادثة في المتصفح وتطبيقات الجوال، وهو مصمم ليكون مساعدًا عامًا قويًا في الفهم والكتابة والتحليل والبرمجة. تسأله عن مفهوم لا تفهمه فيشرحه بأمثلة، وتطلب منه صياغة نص أو تلخيص مستند أو مقارنة خيارات، وتعرض عليه شيفرة فيشرحها أو يقترح إصلاحها. قوته في الحوار نفسه: تستطيع أن تناقشه، وتطلب بدائل، وتعمّق الفهم طبقة بعد طبقة قبل أن تتخذ قرارًا.",
          "حدود Claude هي حدود المحادثة: ما يعرفه عن مشروعك هو ما تخبره به أو ترفقه له في تلك المحادثة، وما ينتجه يبقى نصًا تقرأه وتنقله بنفسك إلى ملفاتك. هو لا يفتح مشروعك من تلقاء نفسه، ولا يعدّل ملفاتك مباشرة، ولا يشغّل اختباراتك ليتأكد أن اقتراحه يعمل فعلًا. لذلك هو ممتاز لمرحلة التفكير والتعلم والتخطيط، لكنه ليس أداة التنفيذ داخل مشروع قائم، وتوقع التنفيذ منه هو الخطأ الذي يولّد أكثر الإحباط عند المبتدئين.",
        ],
        paragraphsEn: [
          "Claude is an AI model from Anthropic, offered through a chat interface in the browser and phone apps, designed to be a strong general assistant for understanding, writing, analysis, and programming. You ask it about a concept you do not understand and it explains it with examples; you ask it to draft text, summarize a document, or compare options; you show it code and it explains it or suggests a fix. Its strength is the dialogue itself: you can debate it, ask for alternatives, and deepen your understanding layer by layer before making a decision.",
          "Claude's limits are the limits of the conversation: what it knows about your project is what you tell it or attach in that chat, and what it produces remains text you read and carry into your files yourself. It does not open your project on its own, does not edit your files directly, and does not run your tests to confirm its suggestion actually works. That makes it excellent for the thinking, learning, and planning stage, but not the execution tool inside an existing project, and expecting execution from it is the mistake that creates the most frustration for beginners.",
        ],
      },
      {
        headingAr: "ما Claude Code؟ الوكيل داخل مشروعك",
        headingEn: "What is Claude Code? The agent inside your project",
        paragraphsAr: [
          "Claude Code خطوة أبعد من المحادثة: وكيل برمجة يعيش داخل مشروعك، فيقرأ بنيته وملفاته ويفهم سياقه قبل أن يقترح أو ينفذ. حين تكلّفه بمهمة، يستطيع البحث في الشيفرة عن المواضع ذات الصلة، وتعديل عدة ملفات بصورة متناسقة، وتشغيل أوامر مثل البناء والاختبارات للتحقق من عمله، ثم عرض ملخص بالتغييرات وأسبابها لمراجعتك. بهذا يتحول من مجيب عن أسئلة إلى منفذ لمهام: إضافة ميزة، أو إصلاح خطأ، أو إعادة تنظيم جزء من الشيفرة، مع بقاء قرار الاعتماد النهائي بيدك.",
          "لأن الوكيل يمس ملفات حقيقية ويشغّل أوامر حقيقية، تأتي مع قوته مسؤولية: حدّد المهمة وحدودها بوضوح، واعمل على مشروع محفوظ في Git حتى تستطيع الرجوع عن أي تغيير، وراجع كل تعديل قبل اعتماده كما تراجع عمل أي مهندس ينضم إلى فريقك. ستلاحظ أيضًا أن جودة النتيجة ترتبط بجودة التكليف: مهمة محددة الهدف والحدود ومعيار النجاح تعطي نتيجة أنظف بكثير من طلب غامض مثل «حسّن المشروع».",
        ],
        paragraphsEn: [
          "Claude Code is a step beyond conversation: a coding agent that lives inside your project, reading its structure and files and understanding its context before it proposes or executes. When you assign it a task, it can search the code for the relevant places, edit several files in a consistent way, run commands such as builds and tests to verify its work, and then present a summary of the changes and their reasons for your review. In this way it turns from an answerer of questions into an executor of tasks: adding a feature, fixing a bug, or reorganizing part of the code, while the final approval decision stays in your hands.",
          "Because the agent touches real files and runs real commands, its power comes with responsibility: define the task and its boundaries clearly, work on a project saved in Git so you can undo any change, and review every edit before approving it, just as you would review the work of any engineer joining your team. You will also notice that result quality tracks assignment quality: a task with a defined goal, boundaries, and success criterion yields a far cleaner result than a vague request like 'improve the project'.",
        ],
        table: {
          headersAr: ["وجه المقارنة", "Claude", "Claude Code"],
          headersEn: ["Aspect", "Claude", "Claude Code"],
          rowsAr: [
            [
              "طبيعته",
              "مساعد عام للمحادثة والكتابة والتحليل",
              "وكيل برمجة متخصص يعمل داخل المشروع",
            ],
            [
              "أين يعمل؟",
              "في المتصفح وتطبيق الجوال داخل محادثة",
              "داخل ملفات مشروعك وبنيته الحقيقية",
            ],
            [
              "معرفته بمشروعك",
              "ما تخبره به أو ترفقه في المحادثة",
              "يقرأ بنية المشروع وملفاته بنفسه",
            ],
            [
              "ماذا ينتج؟",
              "نصوص وشروح واقتراحات تنقلها بنفسك",
              "تعديلات فعلية في الملفات مع تشغيل أوامر واختبارات",
            ],
            [
              "التحقق",
              "لا يشغّل شيفرتك؛ التحقق مسؤوليتك",
              "يشغّل البناء والاختبارات ويعرض النتائج",
            ],
            [
              "الأنسب له",
              "الفهم والتخطيط والكتابة واتخاذ القرار",
              "البناء والإصلاح وإعادة التنظيم داخل مشروع قائم",
            ],
            ["دورك معه", "تحاور وتسأل وتقرر", "تكلّف وتراجع كل تغيير وتعتمد"],
          ],
          rowsEn: [
            [
              "Nature",
              "A general assistant for conversation, writing, and analysis",
              "A specialized coding agent working inside the project",
            ],
            [
              "Where it works",
              "In the browser and phone app, inside a chat",
              "Inside your project's real files and structure",
            ],
            [
              "Knowledge of your project",
              "What you tell it or attach in the conversation",
              "Reads the project's structure and files itself",
            ],
            [
              "What it produces",
              "Text, explanations, and suggestions you carry over yourself",
              "Actual edits in files, plus running commands and tests",
            ],
            [
              "Verification",
              "Does not run your code; verification is on you",
              "Runs builds and tests and shows the results",
            ],
            [
              "Best for",
              "Understanding, planning, writing, and deciding",
              "Building, fixing, and reorganizing inside an existing project",
            ],
            [
              "Your role",
              "Converse, ask, and decide",
              "Assign, review every change, and approve",
            ],
          ],
        },
      },
      {
        headingAr: "متى تستخدم كل واحد؟ وكيف يتعاونان؟",
        headingEn: "When to use each, and how they cooperate",
        paragraphsAr: [
          "القاعدة العملية بسيطة: إذا كان سؤالك يبدأ بـ«ما» أو «لماذا» أو «كيف أفكر في»، فابدأ بـClaude؛ وإذا كان طلبك يبدأ بـ«نفّذ» أو «أصلح» أو «أضف إلى المشروع»، فاذهب إلى Claude Code. أمثلة للأول: شرح الفرق بين طريقتين، أو تخطيط أقسام موقع جديد، أو صياغة وصف لميزة، أو فهم رسالة خطأ. وأمثلة للثاني: تنفيذ تلك الخطة في ملفات المشروع، أو إصلاح الخطأ في موضعه، أو تحديث كل المواضع المتأثرة بتغيير واحد بصورة متناسقة.",
          "سير العمل الأقوى يجمعهما في مشروع واحد: تفكر وتخطط مع Claude حتى تستقر الخطة والقرارات، ثم تسلّم مهمة محددة الحدود إلى Claude Code لينفذها داخل المشروع ويشغّل الاختبارات، ثم تراجع التغييرات بنفسك، وتعود إلى Claude عند الحاجة لشرح أي جزء أو مناقشة بديل. بهذا الإيقاع تستفيد من عمق المحادثة وسرعة التنفيذ معًا، ويبقى فهمك حاضرًا في كل مرحلة بدل أن يتحول المشروع إلى صندوق أسود لا تعرف ما بداخله.",
        ],
        paragraphsEn: [
          "The practical rule is simple: if your question starts with 'what', 'why', or 'how should I think about', start with Claude; if your request starts with 'implement', 'fix', or 'add to the project', go to Claude Code. Examples of the first: explaining the difference between two approaches, planning the sections of a new site, drafting a feature description, or understanding an error message. Examples of the second: implementing that plan in the project files, fixing the error in its actual place, or updating every spot affected by one change in a consistent way.",
          "The strongest workflow combines them on one project: think and plan with Claude until the plan and decisions settle, then hand a clearly bounded task to Claude Code to execute inside the project and run the tests, then review the changes yourself, returning to Claude whenever you need an explanation or want to discuss an alternative. With this rhythm you benefit from the depth of conversation and the speed of execution together, and your understanding stays present at every stage instead of the project becoming a black box whose contents you do not know.",
        ],
        stepsAr: [
          "اكتب مهمتك القادمة في سطر واحد، واسأل نفسك: هل هي فهم وتخطيط أم تنفيذ داخل ملفات؟",
          "إن كانت فهمًا أو تخطيطًا، ناقشها مع Claude حتى تصل إلى قرار وخطة واضحة.",
          "إن كانت تنفيذًا، كلّف Claude Code بها مع تحديد الهدف والحدود ومعيار النجاح.",
          "راجع كل تغيير يعرضه الوكيل، واطلب شرح ما لا تفهمه قبل الاعتماد.",
          "شغّل الاختبارات أو تحقق من النتيجة فعليًا، ثم اعتمد أو اطلب تصحيحًا محددًا.",
        ],
        stepsEn: [
          "Write your next task in one line and ask yourself: is it understanding and planning, or execution inside files?",
          "If it is understanding or planning, discuss it with Claude until you reach a decision and a clear plan.",
          "If it is execution, assign it to Claude Code with a defined goal, boundaries, and success criterion.",
          "Review every change the agent shows you, and ask for an explanation of anything you do not understand before approving.",
          "Run the tests or verify the result in practice, then approve or request a specific correction.",
        ],
      },
    ],
    pitfallsAr: [
      "خلط الأداتين: توقع تنفيذ فعلي داخل المشروع من محادثة عامة، أو إضاعة الوكيل في أسئلة شرح.",
      "الثقة دون مراجعة: اعتماد تعديلات الوكيل دون قراءتها أو تشغيل الاختبارات للتحقق منها.",
      "الطلبات الغامضة بلا هدف أو حدود، فتأتي النتيجة واسعة ومبعثرة وصعبة المراجعة.",
    ],
    pitfallsEn: [
      "Confusing the two tools: expecting real execution inside the project from a general chat, or wasting the agent on explanation questions.",
      "Trusting without reviewing: approving the agent's edits without reading them or running tests to verify them.",
      "Vague requests with no goal or boundaries, producing wide, scattered results that are hard to review.",
    ],
    takeawaysAr: [
      "Claude مساعد عام من Anthropic يجيب ويكتب ويحلل داخل المحادثة.",
      "Claude Code وكيل برمجة يقرأ مشروعك كاملًا وينفذ تعديلات ويشغّل أوامر واختبارات.",
      "الفكرة والشرح والتخطيط لـClaude، والبناء والإصلاح داخل المشروع لـClaude Code.",
      "الأقوى الجمع بينهما: خطط مع Claude، ونفّذ مع Claude Code، وراجع بنفسك دائمًا.",
    ],
    takeawaysEn: [
      "Claude is a general assistant from Anthropic that answers, writes, and analyzes inside conversation.",
      "Claude Code is a coding agent that reads your whole project, makes edits, and runs commands and tests.",
      "Ideas, explanation, and planning go to Claude; building and fixing inside the project go to Claude Code.",
      "The strongest approach combines both: plan with Claude, execute with Claude Code, and always review yourself.",
    ],
  },
  "claude-from-phone-browser": {
    explanationAr: [
      "من أقوى مزايا العمل مع Claude أن مشروعك لا يسكن جهازًا واحدًا. تبدأ فكرة من جوالك وأنت في الطريق، وتكملها من متصفح حاسوبك بشاشة أكبر، وتراجع النتائج من أي مكان، لأن حسابك واحد ومحادثاتك ومشاريعك متاحة عبر الأجهزة. هذا يغير علاقتك بالمشروع جذريًا: لم تعد تنتظر جلسة طويلة أمام الحاسوب لتبدأ، بل تلتقط الفكرة لحظة ولادتها، وتتقدم خطوات صغيرة في دقائق الانتظار التي كانت تضيع، ثم تخصص جلسات الحاسوب للمراجعة العميقة والقرارات الكبيرة.",
      "لكن التنقل بين الأجهزة لا ينجح وحده؛ يحتاج إلى سير عمل منظم حتى لا تتحول محادثاتك إلى بعثرة لا تجد فيها شيئًا. في هذا الدرس تبني إيقاعًا عمليًا من أربع محطات: التقاط الفكرة من الجوال كما هي دون تجميل، وتحويلها مع Claude إلى خطة مرتبة وطلبات واضحة، وتنفيذ خطوة واحدة كل مرة، ثم المراجعة وتوثيق القرارات داخل المحادثة نفسها. بهذا التنظيم البسيط يصبح مشروعك المتنقل متماسكًا، وتعود إليه بعد أيام كأنك لم تغب عنه.",
    ],
    explanationEn: [
      "One of the strongest advantages of working with Claude is that your project does not live on a single device. You start an idea on your phone while on the road, continue it from your computer's browser on a larger screen, and review results from anywhere, because your account is one and your conversations and projects are available across devices. This fundamentally changes your relationship with the project: you no longer wait for a long session at the computer to begin; instead you capture the idea the moment it is born, advance in small steps during waiting minutes that used to be wasted, and reserve computer sessions for deep review and big decisions.",
      "But moving between devices does not succeed on its own; it needs an organized workflow so your conversations do not turn into a scatter where you cannot find anything. In this lesson you build a practical rhythm of four stations: capturing the idea on your phone as it is, without polishing, turning it with Claude into an ordered plan and clear requests, executing one step at a time, then reviewing and documenting decisions inside the conversation itself. With this simple organization, your mobile project stays coherent, and you return to it after days as if you never left.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "أنا على جوالي الآن. حوّل هذه الفكرة إلى خطة تنفيذ أستكملها من المتصفح لاحقًا: [الفكرة]. اكتب الهدف والخطوات والأسئلة المفتوحة في قائمة قصيرة قابلة للنسخ.",
      textEn:
        "I am on my phone now. Turn this idea into an execution plan I continue from the browser later: [the idea]. Write the goal, steps, and open questions as a short copy-ready list.",
    },
    sections: [
      {
        headingAr: "سير العمل المتنقل: الجوال للانطلاق، والمتصفح للعمق",
        headingEn:
          "The mobile workflow: phone for launching, browser for depth",
        paragraphsAr: [
          "لكل جهاز دوره الطبيعي في هذا السير. الجوال هو أداة الالتقاط والمتابعة: تسجل الفكرة فورًا قبل نسيانها، وتطرح سؤالًا سريعًا، وتطلب تلخيصًا لما وصلت إليه، وتراجع نتيجة أو توافق على خطوة تالية وأنت بعيد عن مكتبك. أما المتصفح على شاشة أكبر فهو أداة المراجعة العميقة: قراءة الخطة كاملة، ومقارنة البدائل، ومراجعة التغييرات الطويلة، واتخاذ القرارات التي تحتاج إلى تركيز. حين تحترم هذا التقسيم، لا تعود الشاشة الصغيرة عائقًا، لأنك لا تطلب منها ما لا يناسبها.",
          "المحطات الأربع تسير هكذا: اكتب الفكرة كما هي دون تجميل أو ترتيب، فالالتقاط السريع أهم من الصياغة الجميلة؛ ثم اطلب من Claude تحويلها إلى خطة مرتبة بخطوات صغيرة مرتبة بالأولوية؛ ثم نفّذ خطوة واحدة كل مرة واطلب تأكيد إتمامها قبل الانتقال؛ وأخيرًا راجع النتيجة ووثّق قراراتك وسببها داخل المحادثة. التوثيق هو سر الاستمرارية: جملة واحدة تشرح لماذا اخترت هذا الطريق توفر عليك إعادة التفكير كله عند عودتك بعد أسبوع.",
        ],
        paragraphsEn: [
          "Each device has its natural role in this workflow. The phone is the tool for capture and follow-up: you record the idea immediately before forgetting it, ask a quick question, request a summary of where you have reached, and review a result or approve a next step while away from your desk. The browser on a larger screen is the tool for deep review: reading the full plan, comparing alternatives, reviewing long changes, and making decisions that need focus. When you respect this division, the small screen stops being an obstacle, because you no longer ask it for what does not suit it.",
          "The four stations run like this: write the idea as it is, without polishing or ordering, because fast capture matters more than beautiful phrasing; then ask Claude to turn it into an ordered plan of small steps sorted by priority; then execute one step at a time and ask for confirmation of completion before moving on; finally review the result and document your decisions and their reasons inside the conversation. Documentation is the secret of continuity: one sentence explaining why you chose this path saves you from rethinking everything when you return a week later.",
        ],
        stepsAr: [
          "افتح تطبيق Claude على جوالك وسجّل فكرة مشروعك كما هي في محادثة جديدة مخصصة له.",
          "اطلب تحويل الفكرة إلى خطة من خمس خطوات صغيرة مرتبة بالأولوية، مع سبب كل خطوة.",
          "نفّذ الخطوة الأولى فقط، واطلب تأكيدًا وتلخيصًا لما تم قبل الانتقال إلى التالية.",
          "وثّق قرارك وسببه في جملة داخل المحادثة، ثم أكمل المراجعة العميقة من المتصفح لاحقًا.",
        ],
        stepsEn: [
          "Open the Claude app on your phone and record your project idea as it is, in a new conversation dedicated to it.",
          "Ask for the idea to be turned into a plan of five small steps ordered by priority, with the reason for each step.",
          "Execute only the first step, and ask for confirmation and a summary of what was done before moving to the next.",
          "Document your decision and its reason in one sentence inside the conversation, then continue the deep review from the browser later.",
        ],
      },
      {
        headingAr: "تنظيم المشاريع والمحادثات حتى لا تضيع",
        headingEn: "Organizing projects and conversations so nothing gets lost",
        paragraphsAr: [
          "أكبر عدو للعمل المتنقل هو البعثرة: محادثة لكل سؤال عابر، وأفكار مشروع واحد موزعة على خمس محادثات، وعناوين لا تدل على شيء. العلاج بسيط: محادثة رئيسية واحدة لكل مشروع تجمع خطته وقراراته وتقدمه، ومحادثات جانبية قصيرة للأسئلة العابرة التي لا تريد أن تلوث سياق المشروع. سمِّ محادثاتك بأسماء واضحة تدل على المشروع والمرحلة، وستجد أن العودة إلى أي مشروع بعد انقطاع تصبح مسألة ثوانٍ لا بحثًا مرهقًا.",
          "استفد أيضًا من تنظيم المحادثات في مشاريع داخل Claude حين يتوفر ذلك في حسابك، بحيث تجمع محادثات المشروع الواحد وملفاته وتعليماته في مكان واحد يشارك السياق نفسه. وحتى دون أي ميزة تنظيمية، عادة واحدة تصنع الفرق: اختم كل جلسة عمل بطلب تلخيص من ثلاث نقاط: ما تم، وما تقرر، وما الخطوة التالية. هذا التلخيص هو نقطة انطلاقك الجاهزة في الجلسة القادمة، من أي جهاز فتحتها.",
        ],
        paragraphsEn: [
          "The biggest enemy of mobile work is scatter: a conversation for every passing question, one project's ideas spread across five chats, and titles that indicate nothing. The cure is simple: one main conversation per project that gathers its plan, decisions, and progress, and short side conversations for passing questions you do not want polluting the project's context. Name your conversations with clear titles indicating the project and stage, and you will find that returning to any project after a break becomes a matter of seconds, not an exhausting search.",
          "Also benefit from organizing conversations into projects inside Claude when that is available in your account, so one project's conversations, files, and instructions gather in one place sharing the same context. Even without any organizational feature, one habit makes the difference: end every work session by asking for a three-point summary: what was done, what was decided, and what the next step is. That summary is your ready starting point for the next session, from whichever device you open it.",
        ],
      },
      {
        headingAr: "طلبات فعالة من شاشة صغيرة",
        headingEn: "Effective requests from a small screen",
        paragraphsAr: [
          "طلبات الجوال الناجحة قصيرة لكن كاملة: تحدد خطوة واحدة، وهدفها، وما تريده في الرد. بدل رسالة طويلة تحاول شرح المشروع كله من لوحة مفاتيح صغيرة، اكتب طلبًا مركزًا مثل: «نفّذ الخطوة الثانية من الخطة، ولخّص النتيجة في ثلاث نقاط، واذكر ما الخطوة التالية الأهم». بهذا الأسلوب تقل أخطاء الفهم، ويصبح الرد قابلًا للمراجعة السريعة على شاشة الجوال، وتتقدم مشروعك في دقائق الانتظار دون إرهاق.",
          "اجعل التلخيص الدوري عادة ثابتة في طلباتك المتنقلة: اطلب كل بضع خطوات ملخصًا لما تم وما تبقى، واسأل صراحة عن التالي الأهم بدل أن تحاول تذكر الخطة كلها من ذاكرتك. وحين يطول النقاش أو تتشعب الخيارات، لا تجبر نفسك على حسمه من الجوال؛ دوّن نقطة التوقف وانتقل بها إلى المتصفح حيث الشاشة الأكبر والتركيز الأعلى. معرفة ما يؤجل للمراجعة العميقة جزء من مهارة العمل المتنقل، لا علامة ضعف.",
        ],
        paragraphsEn: [
          "Successful phone requests are short but complete: they specify one step, its goal, and what you want in the reply. Instead of a long message trying to explain the whole project from a small keyboard, write a focused request such as: 'Execute step two of the plan, summarize the result in three points, and state the most important next step.' With this style, misunderstanding drops, the reply becomes quickly reviewable on the phone screen, and your project advances in waiting minutes without exhaustion.",
          "Make periodic summarizing a fixed habit in your mobile requests: every few steps, ask for a summary of what is done and what remains, and explicitly ask about the most important next step instead of trying to recall the whole plan from memory. When discussion grows long or options branch out, do not force yourself to settle it from the phone; note the stopping point and take it to the browser, where the screen is larger and focus is higher. Knowing what to defer to deep review is part of the mobile-work skill, not a sign of weakness.",
        ],
      },
    ],
    pitfallsAr: [
      "المحادثات المبعثرة: أفكار المشروع الواحد موزعة على محادثات كثيرة بلا عنوان واضح.",
      "طلبات طويلة مرهقة من الجوال تحاول حسم كل شيء دفعة واحدة من شاشة صغيرة.",
      "غياب توثيق القرارات وأسبابها، فتعيد التفكير من الصفر عند كل عودة للمشروع.",
    ],
    pitfallsEn: [
      "Scattered conversations: one project's ideas spread across many chats with no clear titles.",
      "Long, exhausting requests from the phone trying to settle everything at once on a small screen.",
      "No documentation of decisions and their reasons, so you rethink from zero at every return to the project.",
    ],
    takeawaysAr: [
      "التقط الفكرة فورًا من الجوال كما هي، وحوّلها مع Claude إلى خطة وطلبات واضحة.",
      "الجوال للانطلاق والمتابعة، والمتصفح للمراجعة العميقة والقرارات الكبيرة.",
      "محادثة رئيسية لكل مشروع، وتلخيص من ثلاث نقاط في ختام كل جلسة.",
      "طلبات الجوال قصيرة وكاملة: خطوة واحدة، وتلخيص دوري، وسؤال عن التالي الأهم.",
    ],
    takeawaysEn: [
      "Capture the idea instantly on your phone as it is, and turn it with Claude into a plan and clear requests.",
      "The phone is for launching and following up; the browser is for deep review and big decisions.",
      "One main conversation per project, and a three-point summary at the end of every session.",
      "Phone requests are short and complete: one step, periodic summaries, and asking about the most important next step.",
    ],
  },
  "claude-code-github": {
    explanationAr: [
      "حين يعمل وكيل برمجة مثل Claude Code على مشروعك، يصبح GitHub شبكة أمانك وسجل عملك في الوقت نفسه. الوكيل يمنحك السرعة: يقرأ المشروع، ويعدّل ملفات كثيرة، ويشغّل الاختبارات في دقائق. والفروع وطلبات الدمج تمنحك الأمان: كل مهمة في فرع مستقل لا يمس النسخة المستقرة، وكل تغيير معروض عليك سطرًا بسطر قبل أن يدخل المشروع، وكل خطأ قابل للرجوع عنه بضغطة. دون هذه الشبكة، سرعة الوكيل مخاطرة؛ ومعها، تصبح السرعة ميزة آمنة تستطيع الاعتماد عليها يوميًا، وتراجع طلبات الدمج حتى من جوالك.",
      "الفكرة الجوهرية أنك لا تدمج عمل الوكيل مباشرة في مشروعك أبدًا، بل تستقبله كما تستقبل عمل مهندس جديد في فريقك: في فرع منفصل، مع شرح لما فعله ولماذا، ونتائج اختبارات تثبت أن العمل سليم، وفرصة لك لطلب تصحيح محدد قبل الاعتماد. هذا الدرس يبني هذا السير كاملًا: لماذا GitHub ضرورة مع الوكيل، وكيف تربط مشروعك بمستودع، وقاعدة فرع لكل مهمة، وكيف تراجع طلب الدمج وتعتمده بأمان، والقواعد الدائمة التي تضعها مرة واحدة فيلتزم بها الوكيل في كل مهمة.",
    ],
    explanationEn: [
      "When a coding agent like Claude Code works on your project, GitHub becomes both your safety net and your work record. The agent gives you speed: it reads the project, edits many files, and runs tests in minutes. Branches and pull requests give you safety: every task on a separate branch that does not touch the stable version, every change shown to you line by line before it enters the project, and every mistake reversible with a click. Without this net, the agent's speed is a risk; with it, speed becomes a safe advantage you can rely on daily, reviewing pull requests even from your phone.",
      "The core idea is that you never merge the agent's work directly into your project; you receive it as you would receive the work of a new engineer on your team: on a separate branch, with an explanation of what was done and why, test results proving the work is sound, and a chance for you to request a specific correction before approval. This lesson builds that whole workflow: why GitHub is essential with an agent, how to connect your project to a repository, the one-branch-per-task rule, how to review and approve a pull request safely, and the permanent rules you set once so the agent follows them on every task.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "اعمل على مهمة [المهمة] في فرع مستقل، شغّل الفحوص، ثم افتح طلب دمج بوصف واضح. لا تدمج إلى main ولا تنشر شيئًا قبل مراجعتي وموافقتي.",
      textEn:
        "Work on [the task] on a separate branch, run the checks, then open a pull request with a clear description. Do not merge to main or deploy anything before my review and approval.",
    },
    sections: [
      {
        headingAr: "لماذا GitHub مع الوكيل ضرورة لا رفاهية؟",
        headingEn: "Why GitHub with an agent is a necessity, not a luxury",
        paragraphsAr: [
          "الوكيل القوي يعدّل بسرعة وحجم يفوق ما تستطيع تتبعه من الذاكرة: ملفات متعددة، وأسطر كثيرة، وقرارات صغيرة متراكمة. إذا حدث هذا مباشرة على نسختك الوحيدة من المشروع، فأي خطأ في الفهم قد يفسد عملًا سليمًا، واستعادة الحالة السابقة تصبح بحثًا مؤلمًا. Git يحل هذا بجعل كل تغيير مسجلًا وقابلًا للرجوع، وGitHub يضيف طبقة المراجعة والتعاون: فروع، وطلبات دمج تعرض الفروق بوضوح، واختبارات آلية تعمل عند كل طلب، وسجل كامل بمن غيّر ماذا ومتى ولماذا.",
          "هناك فائدة ثانية لا تقل أهمية: السجل نفسه يصبح ذاكرة مشروعك. كل طلب دمج موثق بشرحه ومراجعته يخبرك بعد أشهر لماذا اتُّخذ قرار معين، ويخبر الوكيل في المهام القادمة بسياق المشروع وأسلوبه. وبهذا يتحول GitHub من مجرد مكان لحفظ الشيفرة إلى نظام إدارة لعمل الوكيل: تكليف واضح، وتنفيذ معزول في فرع، ومراجعة موثقة، واعتماد واعٍ، ورجوع فوري عند أي خطأ.",
        ],
        paragraphsEn: [
          "A powerful agent edits at a speed and volume beyond what you can track from memory: multiple files, many lines, and accumulated small decisions. If this happens directly on your only copy of the project, any misunderstanding can corrupt sound work, and restoring the previous state becomes a painful hunt. Git solves this by making every change recorded and reversible, and GitHub adds the review and collaboration layer: branches, pull requests that show diffs clearly, automated tests that run on every request, and a complete record of who changed what, when, and why.",
          "There is a second benefit no less important: the record itself becomes your project's memory. Every documented pull request, with its explanation and review, tells you months later why a certain decision was made, and tells the agent in future tasks about the project's context and style. In this way GitHub turns from a mere place to store code into a management system for the agent's work: a clear assignment, isolated execution on a branch, documented review, conscious approval, and instant rollback on any mistake.",
        ],
      },
      {
        headingAr: "سير العمل: فرع لكل مهمة، وطلب دمج لكل تغيير",
        headingEn: "The workflow: a branch per task, a pull request per change",
        paragraphsAr: [
          "يبدأ السير بربط مشروعك بمستودع على GitHub وحفظ نسختك المستقرة في الفرع الرئيسي، فهذا الفرع هو خط الأساس الذي لا يُمس مباشرة. ثم لكل مهمة تكلّف بها الوكيل فرع جديد باسم يدل على المهمة، يعمل فيه الوكيل بحرية: يعدّل، ويجرّب، ويشغّل الاختبارات، دون أي خطر على النسخة المستقرة. حين ينتهي، يُفتح طلب دمج يعرض كل تغيير والفروق سطرًا بسطر مع شرح الهدف، وتعمل الاختبارات الآلية للتحقق قبل أن تقرر.",
          "مراجعتك لطلب الدمج هي بوابة الجودة الأخيرة، فلا تتجاوزها مهما بدت النتيجة جميلة. اقرأ ملخص التغييرات أولًا، ثم الفروق في الملفات الحساسة، وتحقق من نجاح الاختبارات، واسأل الوكيل عن أي تعديل لا تفهم سببه. إن كان العمل سليمًا اعتمد الدمج بثقة، وإن وجدت ملاحظة اطلب تصحيحًا محددًا في الفرع نفسه بدل إصلاحه يدويًا بصمت، فيبقى السجل صادقًا ومتكاملًا. ومن جوالك تستطيع قراءة طلب الدمج ونتائج الاختبارات واعتماده أو طلب تعديله، فلا يتوقف تقدم مشروعك على وجودك أمام الحاسوب.",
        ],
        paragraphsEn: [
          "The workflow starts by connecting your project to a repository on GitHub and keeping your stable version on the main branch; that branch is the baseline that is never touched directly. Then for each task you assign the agent, a new branch named after the task is created, where the agent works freely: editing, experimenting, and running tests, with no risk to the stable version. When it finishes, a pull request is opened showing every change and the diffs line by line with an explanation of the goal, and automated tests run to verify before you decide.",
          "Your review of the pull request is the final quality gate, so never skip it no matter how beautiful the result looks. Read the change summary first, then the diffs in sensitive files, confirm the tests pass, and ask the agent about any edit whose reason you do not understand. If the work is sound, approve the merge with confidence; if you spot an issue, request a specific correction on the same branch instead of fixing it silently by hand, keeping the record honest and complete. From your phone you can read the pull request and test results and approve it or request changes, so your project's progress does not depend on you being at the computer.",
        ],
        stepsAr: [
          "اربط مشروعك بمستودع على GitHub، واحفظ النسخة المستقرة في الفرع الرئيسي دون عمل مباشر عليه.",
          "صِف المهمة وحدودها ومعيار نجاحها، واطلب من الوكيل العمل في فرع جديد خاص بها.",
          "دع الوكيل ينفذ في فرعه ويشغّل الاختبارات، ثم يفتح طلب دمج يشرح التغييرات وأسبابها.",
          "راجع طلب الدمج: الملخص، والفروق، ونتائج الاختبارات، واسأل عن كل ما لا تفهمه.",
          "اعتمد الدمج إن كان العمل سليمًا، أو اطلب تصحيحًا محددًا في الفرع نفسه وأعد المراجعة.",
        ],
        stepsEn: [
          "Connect your project to a repository on GitHub, and keep the stable version on the main branch with no direct work on it.",
          "Describe the task, its boundaries, and its success criterion, and ask the agent to work on a new branch dedicated to it.",
          "Let the agent execute on its branch and run the tests, then open a pull request explaining the changes and their reasons.",
          "Review the pull request: the summary, the diffs, and the test results, and ask about anything you do not understand.",
          "Approve the merge if the work is sound, or request a specific correction on the same branch and review again.",
        ],
      },
      {
        headingAr: "قواعد دائمة تصنع وكيلًا موثوقًا",
        headingEn: "Permanent rules that make a trustworthy agent",
        paragraphsAr: [
          "بدل تكرار التعليمات في كل مهمة، ضع قواعد دائمة مكتوبة في مشروعك يقرأها الوكيل ويلتزم بها: فرع جديد لكل مهمة، ولا دمج دون مراجعتك واعتمادك، وشرح أسباب كل تغيير في طلب الدمج، وتشغيل الاختبارات قبل طلب الدمج، والسؤال عند الغموض بدل التخمين، وعدم وضع أي أسرار أو مفاتيح في المستودع أبدًا. هذه القواعد القليلة الواضحة تحوّل سلوك الوكيل من اجتهاد متغير إلى نظام ثابت تستطيع التنبؤ به والثقة به.",
          "أضف إلى قواعدك حدود الصلاحيات: ما الملفات أو الأجزاء التي لا يقترب منها دون إذن صريح، وما الأوامر التي تحتاج موافقتك قبل تنفيذها، وكيف يتصرف عند فشل اختبار أو تعارض مع عمل آخر. كلما كانت الحدود مكتوبة وواضحة، قلّت المفاجآت وزادت سرعتك الآمنة. وراجع هذه القواعد دوريًا وحدّثها بما تعلمته من كل مهمة، فهي وثيقة حية تنمو مع مشروعك وخبرتك.",
        ],
        paragraphsEn: [
          "Instead of repeating instructions on every task, set permanent written rules in your project that the agent reads and follows: a new branch for every task, no merging without your review and approval, explaining the reasons for every change in the pull request, running tests before requesting the merge, asking when things are ambiguous instead of guessing, and never placing any secrets or keys in the repository. These few clear rules turn the agent's behavior from variable improvisation into a stable system you can predict and trust.",
          "Add permission boundaries to your rules: which files or parts it must not approach without explicit permission, which commands need your approval before execution, and how it should behave when a test fails or conflicts with other work. The more written and clear the boundaries, the fewer the surprises and the greater your safe speed. Review these rules periodically and update them with what you learn from each task; they are a living document that grows with your project and your experience.",
        ],
      },
    ],
    pitfallsAr: [
      "العمل مباشرة على الفرع الرئيسي، فيمس أي خطأ من الوكيل النسخة المستقرة فورًا.",
      "دمج طلبات الدمج دون قراءتها، فتتحول المراجعة إلى ختم شكلي وتتسرب الأخطاء.",
      "وضع الأسرار والمفاتيح وكلمات المرور داخل المستودع، فينكشف ما يجب أن يبقى محميًا.",
    ],
    pitfallsEn: [
      "Working directly on the main branch, so any agent mistake immediately touches the stable version.",
      "Merging pull requests without reading them, turning review into a rubber stamp that lets errors slip through.",
      "Placing secrets, keys, and passwords inside the repository, exposing what must stay protected.",
    ],
    takeawaysAr: [
      "الوكيل يمنحك السرعة، والفروع وطلبات الدمج تمنحك الأمان والرجوع الفوري عند الخطأ.",
      "كل مهمة في فرع مستقل، وطلب دمج يعرض كل تغيير، واختبارات تتحقق قبل الدمج.",
      "مراجعتك هي بوابة الجودة الأخيرة؛ لا تعتمد تغييرًا لم تقرأه وتفهم سببه.",
      "قواعد دائمة مكتوبة في المشروع تصنع وكيلًا ثابت السلوك جديرًا بالثقة.",
    ],
    takeawaysEn: [
      "The agent gives you speed; branches and pull requests give you safety and instant rollback on mistakes.",
      "Every task on its own branch, a pull request showing every change, and tests verifying before merging.",
      "Your review is the final quality gate; never approve a change you have not read and understood.",
      "Permanent written rules in the project make an agent with stable, trustworthy behavior.",
    ],
  },
  "claude-automation": {
    explanationAr: [
      "الأتمتة الناجحة ليست أن يعمل كل شيء وحده، بل أن يتوقف وقتك عن الضياع في مهام متكررة لا تحتاج حكمك، ليتفرغ للقرار والمراجعة والإبداع. مع Claude وClaude Code تستطيع بناء هذه الأتمتة خطوة بخطوة: موقعك يُنشر تلقائيًا عند كل دمج تعتمده، وفحوصات الجودة تعمل قبل كل نشر فتمنع وصول الأخطاء إلى الزوار، وتقاريرك ومحتواك يُجهزان مجدولًا في مواعيد ثابتة، وتنبيه فوري يصلك عند أي فشل بدل أن تكتشفه متأخرًا من شكوى أو صدفة. دورك يتحول من منفذ لكل خطوة إلى مصمم للنظام ومراقب له.",
      "لكن الأتمتة المتسرعة الشاملة تصنع فوضى سريعة: صلاحيات مفتوحة، ومهام لا يراقبها أحد، وأخطاء تتكرر بصمت على نطاق واسع. لذلك يبني هذا الدرس الأتمتة على ثلاث قواعد لا تتغير: ابدأ بما يحل ألمًا حقيقيًا متكررًا، وابنِ تدريجيًا مهمة واحدة في كل مرة مع مراقبة أسبوع كامل قبل التوسع، واحمِ النظام بحدود صلاحيات واضحة وتنبيهات فشل فورية وإمكانية إيقاف آمنة. بهذا تصبح الأتمتة نظامًا موثوقًا يعمل عنك، لا مصدر مفاجآت يعمل ضدك.",
    ],
    explanationEn: [
      "Successful automation is not everything running by itself; it is your time stopping its leak into repetitive tasks that do not need your judgment, freeing it for decisions, review, and creativity. With Claude and Claude Code you can build this automation step by step: your site deploys automatically at every merge you approve, quality checks run before every release preventing errors from reaching visitors, your reports and content are prepared on a fixed schedule, and an instant alert reaches you on any failure instead of you discovering it late through a complaint or by chance. Your role shifts from executor of every step to designer and monitor of the system.",
      "But rushed, comprehensive automation creates fast chaos: open permissions, tasks nobody monitors, and errors repeating silently at scale. That is why this lesson builds automation on three unchanging rules: start with what solves a real recurring pain, build gradually one task at a time with a full week of monitoring before expanding, and protect the system with clear permission boundaries, instant failure alerts, and a safe way to stop it. This way automation becomes a trustworthy system working for you, not a source of surprises working against you.",
    ],
    prompt: {
      titleAr: "برومبت حرفي جاهز للنسخ",
      titleEn: "A literal copy-ready prompt",
      textAr:
        "اقترح أتمتة آمنة واحدة لمشروعي [المشروع]: ما الذي يعمل تلقائيًا، ما الذي يبقى بموافقتي، وكيف يصلني تنبيه عند الفشل. ابدأ بالأصغر قيمةً.",
      textEn:
        "Suggest one safe automation for my project [the project]: what runs automatically, what stays behind my approval, and how I get alerted on failure. Start with the smallest valuable one.",
    },
    sections: [
      {
        headingAr: "ما الذي يستحق الأتمتة فعلًا؟",
        headingEn: "What truly deserves automation?",
        paragraphsAr: [
          "ليس كل ما يمكن أتمتته يستحق الأتمتة. المعيار العملي ثلاثي: مهمة تتكرر بانتظام، وتسرق وقتًا ملحوظًا كل مرة، وخطواتها واضحة وقابلة للوصف بقواعد ثابتة. النشر اليدوي بعد كل تعديل، وتشغيل الفحوصات نفسها قبل كل إصدار، وتجميع تقرير أسبوعي من المصادر نفسها، وتلخيص الرسائل أو المحتوى بصيغة ثابتة: كلها مرشحات ممتازة لأن ألمها حقيقي ومتكرر وعائد أتمتتها واضح وقابل للقياس بالوقت الموفر أسبوعيًا.",
          "في المقابل، احذر أتمتة ما يحتاج حكمًا بشريًا في كل مرة، أو ما يتغير شكله باستمرار فتطارد قواعده دون نهاية، أو ما نادرًا ما يحدث فلا يستحق كلفة بنائه وصيانته. وكل مثال أتمتة سليم له حدث واضح يبدأه، مثل دمج معتمد أو موعد مجدول، ونتيجة قابلة للمراقبة تتحقق منها، مثل رابط منشور أو تقرير جاهز أو تنبيه نجاح. الأتمتة الغامضة التي لا تعرف متى تعمل وماذا أنتجت لا يمكن الوثوق بها مهما بدت ذكية.",
        ],
        paragraphsEn: [
          "Not everything that can be automated deserves automation. The practical criterion is threefold: a task that repeats regularly, steals noticeable time each time, and has clear steps describable by fixed rules. Manual deployment after every change, running the same checks before every release, assembling a weekly report from the same sources, and summarizing messages or content in a fixed format are all excellent candidates, because their pain is real and recurring and the return on automating them is clear and measurable in time saved weekly.",
          "Conversely, beware automating what needs human judgment every time, what constantly changes shape so you chase its rules endlessly, or what rarely happens and is not worth the cost of building and maintaining. Every sound automation example has a clear event that starts it, such as an approved merge or a scheduled time, and an observable result you can verify, such as a published link, a ready report, or a success notification. Vague automation where you do not know when it runs or what it produced cannot be trusted, however smart it seems.",
        ],
      },
      {
        headingAr: "النشر والفحوصات: أتمتة مرتبطة باعتمادك",
        headingEn: "Deployment and checks: automation tied to your approval",
        paragraphsAr: [
          "أوضح مثال على الأتمتة الآمنة هو النشر التلقائي المرتبط بطلبات الدمج التي تعلمتها في الدرس السابق: حين تعتمد دمجًا في الفرع الرئيسي بعد مراجعتك، تنطلق سلسلة تلقائية تبني المشروع، وتشغّل فحوصات الجودة والاختبارات، فإن نجحت كلها نُشرت النسخة الجديدة، وإن فشل أي فحص توقف النشر وصلك تنبيه فوري بما فشل وأين. لاحظ أن الأتمتة هنا لا تلغي قرارك بل تنفذ ما بعد قرارك: أنت تعتمد، والنظام ينفذ الخطوات الميكانيكية بدقة لا تنسى خطوة ولا تتجاوز فحصًا.",
          "المهام المجدولة هي الوجه الثاني: تقارير دورية تجهز في موعد ثابت، أو محتوى يُعد ويُجدول، أو فحوصات صحة دورية على موقعك وروابطه. صمم كل مهمة مجدولة بنتيجة واضحة تصلك جاهزة للمراجعة لا للنشر الأعمى، خصوصًا في المحتوى والرسائل الموجهة للناس؛ فالأتمتة تجهز المسودة والبيانات، وكلمتك الأخيرة تبقى قبل أي شيء يصل إلى جمهورك. بهذا تجمع بين سرعة الآلة وحكم الإنسان في المواضع التي تهم فعلًا.",
        ],
        paragraphsEn: [
          "The clearest example of safe automation is automatic deployment tied to the pull requests you learned in the previous lesson: when you approve a merge into the main branch after your review, an automatic chain starts that builds the project and runs quality checks and tests; if all pass, the new version is published, and if any check fails, deployment stops and an instant alert reaches you saying what failed and where. Notice that automation here does not cancel your decision; it executes what comes after it: you approve, and the system performs the mechanical steps with a precision that never forgets a step or skips a check.",
          "Scheduled tasks are the second face: periodic reports prepared at a fixed time, content drafted and scheduled, or regular health checks on your site and its links. Design every scheduled task with a clear result that reaches you ready for review, not for blind publishing, especially with content and messages directed at people; automation prepares the draft and the data, and your final word remains before anything reaches your audience. This way you combine the machine's speed with human judgment in the places that truly matter.",
        ],
        stepsAr: [
          "اختر مهمة متكررة واحدة تؤلمك أسبوعيًا، واكتب خطواتها الحالية كما تنفذها يدويًا.",
          "صمم قاعدة الأتمتة مع Claude: الحدث الذي يبدأها، والخطوات، والنتيجة القابلة للمراقبة.",
          "كلّف Claude Code بتنفيذها في فرع مستقل، وراجع طلب الدمج ونتائج الاختبارات قبل الاعتماد.",
          "فعّل تنبيه فشل فوريًا وطريقة إيقاف آمنة، ثم راقب الأتمتة أسبوعًا كاملًا قبل التوسع.",
          "بعد ثبوت نجاحها، وسّع إلى المهمة التالية بنفس الإيقاع المتدرج.",
        ],
        stepsEn: [
          "Choose one recurring task that pains you weekly, and write down its current steps as you perform them manually.",
          "Design the automation rule with Claude: the event that starts it, the steps, and the observable result.",
          "Assign Claude Code to implement it on a separate branch, and review the pull request and test results before approving.",
          "Enable an instant failure alert and a safe way to stop it, then monitor the automation for a full week before expanding.",
          "After its success is proven, expand to the next task at the same gradual pace.",
        ],
      },
      {
        headingAr: "المراقبة والتنبيهات: أتمتة لا تنام عن أخطائها",
        headingEn:
          "Monitoring and alerts: automation that does not sleep on its errors",
        paragraphsAr: [
          "الأتمتة دون مراقبة وعد كاذب بالراحة؛ فهي قد تفشل بصمت أسابيع بينما تظن أن كل شيء يعمل. لذلك كل أتمتة تبنيها تحتاج ثلاثة عناصر: سجل واضح لكل تنفيذ يبين متى عملت وماذا أنتجت، وتنبيه فوري عند الفشل يصلك في مكان تراه فعلًا، ومراجعة دورية قصيرة تتأكد فيها أن النتائج ما زالت صحيحة وذات قيمة. التنبيه الجيد لا يقول «حدث خطأ» فقط، بل يحدد المهمة وسبب الفشل والخطوة التالية المقترحة، فتعالج المشكلة في دقائق بدل البحث عنها.",
          "الأمان جزء أصيل من المراقبة: امنح كل أتمتة أقل صلاحية تحتاجها فقط، واحفظ المفاتيح والأسرار في مخزن اعتماد آمن لا داخل الشيفرة أو المستودع، وراجع دوريًا ما تملكه كل مهمة من صلاحيات وألغِ ما لم يعد لازمًا. واحتفظ دائمًا بزر إيقاف واضح تستطيع به تعطيل أي أتمتة فورًا عند سلوك غير متوقع، دون أن ينهار بقية النظام. من يملك المراقبة والتنبيه والإيقاف يستطيع التوسع في الأتمتة بثقة، ومن يفتقدها يبني مخاطرة متنامية.",
        ],
        paragraphsEn: [
          "Automation without monitoring is a false promise of rest; it may fail silently for weeks while you think everything works. That is why every automation you build needs three elements: a clear log of each run showing when it ran and what it produced, an instant failure alert that reaches you somewhere you actually look, and a short periodic review confirming the results are still correct and valuable. A good alert does not just say 'an error occurred'; it identifies the task, the cause of failure, and the suggested next step, so you fix the problem in minutes instead of hunting for it.",
          "Security is an inherent part of monitoring: grant each automation only the least privilege it needs, keep keys and secrets in a secure credential store rather than inside code or the repository, and periodically review what permissions each task holds, revoking whatever is no longer necessary. Always keep a clear stop switch with which you can disable any automation immediately upon unexpected behavior, without the rest of the system collapsing. Whoever has monitoring, alerts, and a stop switch can expand automation with confidence; whoever lacks them builds a growing risk.",
        ],
      },
    ],
    pitfallsAr: [
      "الأتمتة دون مراقبة أو تنبيه فشل، فتتعطل المهام بصمت وتكتشفها متأخرًا.",
      "الصلاحيات المفتوحة والمفاتيح داخل الشيفرة، فيتسع أثر أي خطأ أو تسرب.",
      "أتمتة كل شيء دفعة واحدة بدل التدرج مهمة مهمة مع أسبوع مراقبة لكل واحدة.",
    ],
    pitfallsEn: [
      "Automation without monitoring or failure alerts, so tasks break silently and you discover it late.",
      "Open permissions and keys inside the code, widening the impact of any error or leak.",
      "Automating everything at once instead of progressing task by task with a week of monitoring for each.",
    ],
    takeawaysAr: [
      "أتمت ما يحل ألمًا حقيقيًا متكررًا: نشر بعد كل دمج معتمد، وفحوصات قبل كل إصدار.",
      "كل أتمتة سليمة لها حدث واضح يبدأها ونتيجة قابلة للمراقبة تتحقق منها.",
      "ابنِ تدريجيًا: مهمة واحدة، ومراقبة أسبوع كامل، ثم توسع بعد ثبوت النجاح.",
      "تنبيه فوري عند الفشل، وأقل صلاحية ممكنة، وإيقاف آمن دائمًا في متناولك.",
    ],
    takeawaysEn: [
      "Automate what solves real recurring pain: deployment after every approved merge, and checks before every release.",
      "Every sound automation has a clear event that starts it and an observable result you can verify.",
      "Build gradually: one task, a full week of monitoring, then expand after success is proven.",
      "Instant alerts on failure, the least privilege possible, and a safe stop always within reach.",
    ],
  },
};
