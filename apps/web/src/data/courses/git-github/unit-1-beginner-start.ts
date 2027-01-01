/**
 * بداية لطيفة مقسّمة من الدرس الأول الضخم القديم
 * (git-mental-model-objects): ثلاثة دروس قصيرة بقالب خطاف، أول
 * نتيجة، شرح سطر بسطر، جرّب بيدك، أخطاء شائعة، تحقق سريع.
 * الدرس العميق الأصلي لم يُحذف؛ انتقل إلى نهاية الوحدة باسم
 * git-mental-model-objects-deep-dive.
 */
import type { CourseLesson } from "@/data/course-types";

export const gitBeginnerStartLessons: CourseLesson[] = [
  {
    slug: "git-mental-model-objects",
    titleAr: "وداعًا لمجلدات مشروع نهائي اثنين",
    titleEn: "Goodbye to final-project-two folders",
    summaryAr:
      "درس قصير ودافئ: نفهم مشكلة النسخ المتعددة بتشبيه من حياتك، ثم ننشئ أول مستودع يحفظ تاريخ مشروعك بهدوء.",
    summaryEn:
      "A short, warm lesson: we understand the many-copies problem with an analogy from your life, then create a first repository that keeps your project's history calmly.",
    duration: "15 دقيقة",
    source: "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects",
    objectivesAr: [
      "شرح مشكلة نسخ المجلدات المتكررة.",
      "إنشاء مستودع داخل مجلد مشروعك.",
      "التحقق من حالة المستودع بأمر واحد.",
    ],
    objectivesEn: [
      "Explain the repeated folder-copy problem.",
      "Create a repository inside your project folder.",
      "Check the repository state with one command.",
    ],
    explanationAr: [
      "حين يكبر مشروعك، تحتاج ذاكرة أمينة تروي قصته: ماذا تغيّر، ومتى، ولماذا. هذه الذاكرة هي موضوع كورسنا، وتبدأ من مجلد واحد منظم.",
    ],
    explanationEn: [
      "As your project grows, you need a faithful memory telling its story: what changed, when, and why. That memory is our course's subject, and it starts from one organized folder.",
    ],
    sections: [
      {
        title: {
          ar: "مجلدات تتكاثر على سطح مكتبك",
          en: "Folders multiplying on your desktop",
        },
        paragraphs: {
          ar: [
            "تخيّل سطح مكتبك بعد شهر من العمل على مشروع: مجلد اسمه المشروع، وبجانبه المشروع النهائي، ثم المشروع النهائي اثنين، ثم نسخة أخيرة فعلًا هذه المرة. كل نسخة تختلف عن أختها بسطر أو سطرين، ولا تعرف أيها الأحدث، ولا تستطيع العودة إلى ما كان يعمل أمس دون مخاطرة.",
            "المشكلة ليست فيك؛ المشكلة أن نسخ المجلدات طريقة بدائية لحفظ التاريخ. ما تحتاجه دفتر يوميات ذكي يسكن داخل مجلد مشروعك نفسه، يلتقط صورة كاملة عند كل خطوة مهمة، ويخبرك دائمًا أين أنت الآن. اليوم نزرع هذا الدفتر في مجلدك.",
          ],
          en: [
            "Imagine your desktop after a month working on a project: a folder called the project, beside it the final project, then final project two, then really-final-this-time. Each copy differs from its sister by a line or two, you do not know which is newest, and you cannot return to what worked yesterday without risk.",
            "The problem is not you; copying folders is a primitive way to keep history. What you need is a smart diary living inside your project folder itself, taking a complete snapshot at each important step and always telling you where you are now. Today we plant that diary in your folder.",
          ],
        },
      },
      {
        title: {
          ar: "أول نتيجة خلال ستين ثانية",
          en: "Your first result within sixty seconds",
        },
        paragraphs: {
          ar: [
            "افتح الطرفية داخل مجلد مشروعك، أو أنشئ مجلدًا جديدًا وادخله، ثم نفّذ الأمرين التاليين. الأول يزرع الدفتر داخل المجلد، والثاني يسأله عن الحال فيجيبك أن لا شيء محفوظًا بعد. ظهور الجواب يعني أن مستودعك وُلد بنجاح.",
          ],
          en: [
            "Open the terminal inside your project folder, or create a new folder and enter it, then run the two commands below. The first plants the diary inside the folder, and the second asks how things stand; it answers that nothing is saved yet. Seeing that answer means your repository was born successfully.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# ازرع دفتر التاريخ داخل مجلد المشروع\ngit init\n# اسأل الدفتر عن الحال الآن\ngit status",
          expectedOutput:
            "Initialized empty Git repository in .../.git/\nOn branch main\nNo commits yet",
          explanation: {
            ar: "السطر الأول يؤكد إنشاء المستودع، وبقية الجواب تقول إن لا نقاط حفظ بعد.",
            en: "The first line confirms the repository was created; the rest says there are no save points yet.",
          },
        },
      },
      {
        title: {
          ar: "نقرأ الأمرين جزءًا جزءًا",
          en: "Reading the two commands piece by piece",
        },
        paragraphs: {
          ar: [
            "كل أمر يبدأ باسم الأداة نفسها، ثم كلمة تقول ماذا تريد منها. الأمر الأول كلمته تعني: ابدأ هنا، فينشئ مجلدًا خفيًا صغيرًا داخل مشروعك يسكن فيه الدفتر وكل الصور الملتقطة لاحقًا. لا تحذف هذا المجلد الخفي أبدًا ولا تحرّر محتوياته بيدك؛ هو ذاكرة مشروعك كلها.",
            "والأمر الثاني كلمته تعني: ما الحال؟ وهو سؤالك اليومي الأهم، يخبرك ما تغيّر وما ينتظر الحفظ وما حُفظ فعلًا. اجعله عادة قبل كل خطوة وبعدها. مصطلحاتك ثلاثة: المستودع وهو المجلد مع دفتره، والتهيئة وهي زرع الدفتر، والحالة وهي جواب سؤال ما الحال.",
          ],
          en: [
            "Each command starts with the tool's own name, then a word saying what you want from it. The first command's word means: start here, creating a small hidden folder inside your project where the diary and all later snapshots live. Never delete this hidden folder or edit its contents by hand; it is your project's whole memory.",
            "The second command's word means: how do things stand? It is your most important daily question, telling you what changed, what awaits saving, and what is already saved. Make it a habit before and after every step. Your three terms: the repository is the folder with its diary, initialization is planting the diary, and status is the answer to how things stand.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: أنشئ ملفًا واسأل عن الحال",
          en: "Try it yourself: create a file and ask the status",
        },
        paragraphs: {
          ar: [
            "أنشئ ملفًا نصيًا صغيرًا داخل مجلد مشروعك واكتب فيه سطرًا يعرّف بمشروعك، ثم اسأل عن الحال من جديد. سترى اسم ملفك ظاهرًا في الجواب مع علامة تعني أن الدفتر لاحظه لكنه لا يتابعه بعد. لاحظ الفرق بين الجوابين قبل الملف وبعده؛ هذا الفرق هو قلب الدرس التالي.",
            "لا تحفظ شيئًا بعد ولا تستعجل؛ اليوم زرعنا الدفتر وتعلّمنا سؤاله. في الدرس التالي نعرّف الدفتر بهويتك ونلتقط أول صورة كاملة لمشروعك، كنقطة حفظ في لعبة ترجع إليها متى شئت.",
          ],
          en: [
            "Create a small text file inside your project folder and write a line introducing your project, then ask the status again. You will see your file's name in the answer with a mark meaning the diary noticed it but does not track it yet. Notice the difference between the answers before and after the file; that difference is the heart of the next lesson.",
            "Save nothing yet and do not hurry; today we planted the diary and learned to ask it. Next lesson we introduce you to the diary and take your project's first complete snapshot, like a game save point you can return to whenever you wish.",
          ],
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مستودعك الأول",
          en: "Your first repository",
        },
        prompt: {
          ar: "أنشئ مجلد مشروع جديدًا، وازرع فيه المستودع، واسأل عن الحال مرتين: قبل إنشاء ملف وبعده.",
          en: "Create a new project folder, plant the repository in it, and ask the status twice: before creating a file and after.",
        },
        hint: {
          ar: "أمر التهيئة مرة واحدة، وأمر الحالة قبل الملف وبعده للمقارنة.",
          en: "The initialization command once, and the status command before and after the file to compare.",
        },
        solution: {
          language: "bash",
          code: 'mkdir my-project\ncd my-project\ngit init\ngit status\necho "# مشروعي الأول" > README.md\ngit status',
          explanation: {
            ar: "الجواب الثاني يذكر ملفك الجديد، والأول لا يذكر أي ملف.",
            en: "The second answer mentions your new file; the first mentions none.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "التهيئة في مجلد خاطئ",
          en: "Initializing in the wrong folder",
        },
        mistake: {
          ar: "زرعت الدفتر في مجلدك الرئيسي بدل مجلد المشروع، فصار يتابع كل شيء حوله.",
          en: "You planted the diary in your home folder instead of the project folder, so it tracks everything around it.",
        },
        fix: {
          ar: "تأكد أنك داخل مجلد المشروع قبل التهيئة، واسأل عن الحال لترى نطاق المتابعة.",
          en: "Make sure you are inside the project folder before initializing, and ask the status to see the tracking scope.",
        },
      },
      {
        title: {
          ar: "حذف المجلد الخفي",
          en: "Deleting the hidden folder",
        },
        mistake: {
          ar: "حذفت مجلد الدفتر ظنًا أنه زائد، فذهبت ذاكرة المشروع وتاريخه كله.",
          en: "You deleted the diary folder thinking it was extra, and the project's memory and whole history vanished.",
        },
        fix: {
          ar: "المجلد الخفي هو التاريخ نفسه؛ لا تحذفه ولا تحرّر داخله بيدك أبدًا.",
          en: "The hidden folder is the history itself; never delete it or hand-edit inside it.",
        },
        errorMessage:
          "fatal: not a git repository (or any of the parent directories): .git",
      },
      {
        title: {
          ar: "الأمر غير معروف",
          en: "The command is unknown",
        },
        mistake: {
          ar: "الطرفية لا تعرف الأداة لأنها غير مثبّتة بعد على جهازك.",
          en: "The terminal does not know the tool because it is not installed on your machine yet.",
        },
        fix: {
          ar: "ثبّتها من موقعها الرسمي، ثم أغلق الطرفية وافتحها وجرّب من جديد.",
          en: "Install it from its official site, then close and reopen the terminal and try again.",
        },
        errorMessage: "git: command not found",
      },
    ],
    microCheck: {
      question: {
        ar: "ماذا يفعل أمر التهيئة داخل مجلد مشروعك؟",
        en: "What does the initialization command do inside your project folder?",
      },
      options: {
        ar: [
          "ينشئ مجلدًا خفيًا يسكنه دفتر التاريخ",
          "يرفع مشروعك إلى الإنترنت فورًا",
          "يحذف النسخ القديمة من المجلدات",
        ],
        en: [
          "Creates a hidden folder where the history diary lives",
          "Uploads your project to the internet at once",
          "Deletes old folder copies",
        ],
      },
      answer: 0,
      hint: {
        ar: "الدفتر يسكن داخل مجلدك، ولا شيء يغادر جهازك في هذه الخطوة.",
        en: "The diary lives inside your folder; nothing leaves your machine in this step.",
      },
      explanation: {
        ar: "التهيئة تزرع الذاكرة محليًا داخل المشروع، والرفع إلى الإنترنت خطوة لاحقة مختلفة.",
        en: "Initialization plants the memory locally inside the project; uploading is a later, different step.",
      },
    },
    takeawaysAr: [
      "نسخ المجلدات ذاكرة بدائية خطرة.",
      "المستودع مجلد مع دفتر تاريخ خفي.",
      "اسأل عن الحال قبل كل خطوة وبعدها.",
    ],
    takeawaysEn: [
      "Copying folders is a dangerous primitive memory.",
      "A repository is a folder with a hidden history diary.",
      "Ask the status before and after every step.",
    ],
    glossary: [
      {
        term: "repository",
        termAr: "المستودع",
        definition: {
          ar: "مجلد المشروع مع دفتر تاريخه الخفي.",
          en: "The project folder with its hidden history diary.",
        },
      },
      {
        term: "git init",
        termAr: "التهيئة",
        definition: {
          ar: "أمر زرع دفتر التاريخ داخل المجلد.",
          en: "The command planting the history diary in the folder.",
        },
      },
      {
        term: "git status",
        termAr: "الحالة",
        definition: {
          ar: "أمر يخبرك ما تغيّر وما ينتظر الحفظ.",
          en: "A command telling you what changed and awaits saving.",
        },
      },
    ],
    code: "git init\ngit status",
    quiz: [
      {
        questionAr: "أين يسكن دفتر التاريخ؟",
        questionEn: "Where does the history diary live?",
        optionsAr: [
          "في مجلد خفي داخل مشروعك",
          "على موقع الشركة دائمًا",
          "في مجلد التنزيلات",
        ],
        optionsEn: [
          "In a hidden folder inside your project",
          "Always on the company's site",
          "In the downloads folder",
        ],
        answer: 0,
        explanationAr: "الذاكرة محلية داخل المشروع أولًا.",
        explanationEn: "The memory is local inside the project first.",
      },
      {
        questionAr: "ما سؤالك اليومي الأهم؟",
        questionEn: "What is your most important daily question?",
        optionsAr: ["ما الحال الآن؟", "كم حجم المجلد؟", "من حذف الملف؟"],
        optionsEn: [
          "How do things stand now?",
          "How big is the folder?",
          "Who deleted the file?",
        ],
        answer: 0,
        explanationAr: "الحالة تخبرك أين أنت قبل أي خطوة.",
        explanationEn: "Status tells you where you are before any step.",
      },
    ],
    playgroundMode: "readonly",
  },
  {
    slug: "git-first-save-point",
    titleAr: "نقطة حفظ لعبتك الأولى: حضّر ثم التقط الصورة",
    titleEn: "Your first game save point: prepare, then snapshot",
    summaryAr:
      "نعرّف الدفتر بهويتك، ثم نحضّر ملفك ونلتقط أول صورة كاملة لمشروعك برسالة واضحة، ونتحقق أن كل شيء نظيف.",
    summaryEn:
      "We introduce you to the diary, then prepare your file and take your project's first complete snapshot with a clear message, and verify all is clean.",
    duration: "20 دقيقة",
    source: "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects",
    objectivesAr: [
      "تعريف هويتك للدفتر مرة واحدة.",
      "تحضير ملف والتقاط أول نقطة حفظ.",
      "قراءة سجل نقاط الحفظ والتحقق من النظافة.",
    ],
    objectivesEn: [
      "Introduce your identity to the diary once.",
      "Prepare a file and take the first save point.",
      "Read the save-point log and verify cleanliness.",
    ],
    explanationAr: [
      "نقطة الحفظ صورة كاملة لمشروعك في لحظة مهمة، برسالة تشرح لماذا التقطتها. ترجع إليها متى شئت، فلا تخاف التجربة بعدها.",
    ],
    explanationEn: [
      "A save point is a complete snapshot of your project at an important moment, with a message explaining why you took it. You can return to it anytime, so experimenting after it is fearless.",
    ],
    sections: [
      {
        title: {
          ar: "نقطة حفظ قبل معركة صعبة في لعبة",
          en: "A save point before a hard game battle",
        },
        paragraphs: {
          ar: [
            "تخيّل لعبة تحبها: قبل معركة صعبة تحفظ تقدمك، فإذا خسرت عدت إلى نقطة الحفظ وحاولت بطريقة أخرى، دون أن تخسر ساعات من اللعب. الحفظ لا يمنع الخسارة، لكنه يجعلها رخيصة ومفيدة بدل أن تكون كارثة.",
            "مشروعك لعبة من هذا النوع: قبل تجربة جريئة أو تغيير كبير، تلتقط صورة كاملة لحالته برسالة تشرح قصدك. إن نجحت التجربة أكملت، وإن فشلت عدت إلى الصورة. اليوم أول نقطة حفظ لك، وستشعر بعدها بحرية التجربة الحقيقية.",
          ],
          en: [
            "Imagine a game you love: before a hard battle you save your progress, so if you lose you return to the save point and try differently, without losing hours of play. Saving does not prevent losing, but it makes losing cheap and useful instead of a disaster.",
            "Your project is a game of this kind: before a bold experiment or a big change, you snapshot its complete state with a message explaining your intent. If the experiment succeeds you continue; if it fails you return to the snapshot. Today is your first save point, and after it you will feel the real freedom to experiment.",
          ],
        },
      },
      {
        title: {
          ar: "أول نتيجة خلال ستين ثانية",
          en: "Your first result within sixty seconds",
        },
        paragraphs: {
          ar: [
            "داخل مستودعك من الدرس السابق، نفّذ الأسطر التالية بعد وضع اسمك وبريدك. ستحضّر ملف التعريف ثم تلتقط صورته الأولى، ويجيبك الدفتر بسطر يؤكد الحفظ ورقم قصير يميّز هذه النقطة عن غيرها. هذا الرقم عنوان صورتك في الذاكرة.",
          ],
          en: [
            "Inside your repository from the previous lesson, run the lines below after putting your name and email. You prepare the intro file, then take its first snapshot, and the diary answers with a line confirming the save and a short number distinguishing this point. That number is your snapshot's address in memory.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# عرّف الدفتر بهويتك مرة واحدة\ngit config user.name "طالب سند"\ngit config user.email "student@example.com"\n# حضّر الملف ثم التقط الصورة\ngit add README.md\ngit commit -m "أول نقطة حفظ: ملف تعريف المشروع"',
          expectedOutput:
            "[main 2658352] أول نقطة حفظ: ملف تعريف المشروع\n 1 file changed, 1 insertion(+)",
          explanation: {
            ar: "ظهرت رسالتك مع رقم قصير هو عنوان نقطة الحفظ، وملف واحد دخل الصورة.",
            en: "Your message appeared with a short number, the save point's address, and one file entered the snapshot.",
          },
        },
      },
      {
        title: {
          ar: "نقرأ الأسطر سطرًا سطرًا",
          en: "Reading the lines one by one",
        },
        paragraphs: {
          ar: [
            "سطران التعريف يخبران الدفتر من صاحب كل صورة، فيوقّع كل نقطة حفظ باسمك وبريدك، وهذا مهم حين يعمل فريق كامل على المشروع نفسه. تفعلهما مرة واحدة في المستودع، ثم تنساهما. أما أمر التحضير فيقول للدفتر: هذا الملف جاهز، ضعه في الصورة القادمة. التحضير اختيار واعٍ لما يدخل الصورة، لا نسخ تلقائي لكل شيء.",
            "وأمر الالتقاط يأخذ الصورة فعلًا ويرفق رسالتك التي تشرح لماذا. اكتب رسالة تخبر قارئًا بعد شهر ماذا حدث، لا كلمة غامضة مثل تعديل. مصطلحاتك ثلاثة: الهوية توقيعك، والتحضير اختيار ما يدخل الصورة، والالتزام هو نقطة الحفظ نفسها برسالتها.",
          ],
          en: [
            "The two identity lines tell the diary who owns each snapshot, signing every save point with your name and email, which matters when a whole team works on the same project. You do them once in the repository, then forget them. The prepare command tells the diary: this file is ready, put it in the next snapshot. Preparing is a conscious choice of what enters the snapshot, not an automatic copy of everything.",
            "The snapshot command actually takes the picture and attaches your message explaining why. Write a message telling a reader a month later what happened, not a vague word like update. Your three terms: identity is your signature, staging is choosing what enters the snapshot, and a commit is the save point itself with its message.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: نقطة حفظ ثانية",
          en: "Try it yourself: a second save point",
        },
        paragraphs: {
          ar: [
            "عدّل سطرًا في ملف التعريف، واسأل عن الحال لترى التغيير منتظرًا، ثم حضّر الملف والتقط صورة ثانية برسالة تصف التعديل. بعدها اعرض سجل نقاط الحفظ وسترى قصتك في سطرين مرتبين من الأحدث إلى الأقدم، واسأل عن الحال لتجد الجواب نظيفًا لا شيء ينتظر.",
            "لاحظ إيقاع العمل الذي ستكرره طوال حياتك المهنية: غيّر، اسأل عن الحال، حضّر، التقط، تحقق. خمس خطوات صغيرة واثقة. الدرس التالي يرسم خريطة المناطق الثلاث التي يتنقل بينها ملفك، ودرس الغوص العميق نهاية الوحدة يكشف كيف تُحفظ الصور داخل الدفتر فعلًا.",
          ],
          en: [
            "Edit a line in the intro file, ask the status to see the change waiting, then prepare the file and take a second snapshot with a message describing the edit. Then show the save-point log and you will see your story in two lines ordered newest to oldest, and ask the status to find the answer clean, nothing waiting.",
            "Notice the work rhythm you will repeat throughout your career: change, ask status, prepare, snapshot, verify. Five small confident steps. The next lesson maps the three areas your file moves between, and the deep-dive lesson at the unit's end reveals how snapshots are actually stored inside the diary.",
          ],
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قصتك في نقطتين",
          en: "Your story in two points",
        },
        prompt: {
          ar: "التقط نقطتي حفظ لملفك برسالتين واضحتين، ثم اعرض السجل.",
          en: "Take two save points for your file with two clear messages, then show the log.",
        },
        hint: {
          ar: "بين النقطتين عدّل الملف، وحضّره من جديد قبل الصورة الثانية.",
          en: "Between the points, edit the file and prepare it again before the second snapshot.",
        },
        solution: {
          language: "bash",
          code: 'git add README.md\ngit commit -m "ملف تعريف المشروع"\n# عدّل الملف هنا\ngit add README.md\ngit commit -m "توضيح هدف المشروع"\ngit log --oneline',
          explanation: {
            ar: "سطرا السجل يرويان قصتك من الأحدث إلى الأقدم.",
            en: "The two log lines tell your story from newest to oldest.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "نسيان تعريف الهوية",
          en: "Forgetting to set identity",
        },
        mistake: {
          ar: "حاولت الالتقاط قبل تعريف اسمك وبريدك، فرفض الدفتر صورة بلا توقيع.",
          en: "You tried to snapshot before setting your name and email, so the diary refused an unsigned picture.",
        },
        fix: {
          ar: "عرّف الاسم والبريد مرة واحدة كما في الدرس، ثم التقط من جديد.",
          en: "Set name and email once as in the lesson, then snapshot again.",
        },
        errorMessage: "*** Please tell me who you are.",
      },
      {
        title: {
          ar: "الالتقاط قبل التحضير",
          en: "Snapshotting before preparing",
        },
        mistake: {
          ar: "التقطت دون تحضير، فقال الدفتر إن لا شيء جاهزًا للصورة.",
          en: "You snapshotted without preparing, so the diary said nothing is ready for the picture.",
        },
        fix: {
          ar: "حضّر الملف أولًا، واسأل عن الحال لتراه جاهزًا، ثم التقط.",
          en: "Prepare the file first, ask the status to see it ready, then snapshot.",
        },
        errorMessage: "nothing added to commit but untracked files present",
      },
      {
        title: {
          ar: "رسالة غامضة لا تشرح شيئًا",
          en: "A vague message explaining nothing",
        },
        mistake: {
          ar: "كتبت رسالة مثل تعديل، فبعد شهر لن تعرف ماذا حدث في هذه النقطة.",
          en: "You wrote a message like update, so a month later you will not know what happened at this point.",
        },
        fix: {
          ar: "اكتب رسالة تصف ماذا ولماذا بجملة قصيرة واضحة.",
          en: "Write a message describing what and why in one short clear sentence.",
        },
      },
    ],
    microCheck: {
      question: {
        ar: "ما ترتيب خطوات نقطة الحفظ الصحيح؟",
        en: "What is the correct order of save-point steps?",
      },
      options: {
        ar: [
          "غيّر، حضّر، التقط برسالة واضحة",
          "التقط، ثم غيّر، ثم حضّر",
          "حضّر قبل أن يوجد أي تغيير دائمًا",
        ],
        en: [
          "Change, prepare, snapshot with a clear message",
          "Snapshot, then change, then prepare",
          "Always prepare before any change exists",
        ],
      },
      answer: 0,
      hint: {
        ar: "الصورة تلتقط ما حضّرته من تغييراتك، فالتحضير قبل الالتقاط.",
        en: "The snapshot captures what you prepared from your changes, so preparing comes before snapping.",
      },
      explanation: {
        ar: "التغيير أولًا، ثم اختيار ما يدخل الصورة بالتحضير، ثم الالتقاط برسالة.",
        en: "Change first, then choose what enters the snapshot by preparing, then snap with a message.",
      },
    },
    takeawaysAr: [
      "الهوية توقيعك على كل نقطة حفظ.",
      "التحضير اختيار واعٍ لما يدخل الصورة.",
      "الرسالة الواضحة تشرح ماذا ولماذا.",
    ],
    takeawaysEn: [
      "Identity is your signature on every save point.",
      "Staging is a conscious choice of what enters.",
      "A clear message explains what and why.",
    ],
    glossary: [
      {
        term: "git add",
        termAr: "التحضير",
        definition: {
          ar: "اختيار ملف ليدخل الصورة القادمة.",
          en: "Choosing a file to enter the next snapshot.",
        },
      },
      {
        term: "git commit",
        termAr: "الالتزام",
        definition: {
          ar: "نقطة حفظ كاملة برسالة شرح.",
          en: "A complete save point with an explaining message.",
        },
      },
      {
        term: "git log",
        termAr: "السجل",
        definition: {
          ar: "قائمة نقاط الحفظ من الأحدث إلى الأقدم.",
          en: "The list of save points, newest to oldest.",
        },
      },
    ],
    code: 'git add README.md\ngit commit -m "أول نقطة حفظ: ملف تعريف المشروع"\ngit log --oneline',
    quiz: [
      {
        questionAr: "لماذا نحضّر قبل الالتقاط؟",
        questionEn: "Why prepare before snapshotting?",
        optionsAr: [
          "لنختار بوعي ما يدخل الصورة",
          "لأن الالتقاط بطيء",
          "لنسخ المجلد كله",
        ],
        optionsEn: [
          "To consciously choose what enters the snapshot",
          "Because snapshotting is slow",
          "To copy the whole folder",
        ],
        answer: 0,
        explanationAr: "التحضير قرار، لا خطوة شكلية.",
        explanationEn: "Staging is a decision, not a formality.",
      },
      {
        questionAr: "ماذا يوقّع كل نقطة حفظ؟",
        questionEn: "What signs every save point?",
        optionsAr: [
          "اسمك وبريدك المعرفان مرة واحدة",
          "اسم المجلد",
          "رقم الصورة فقط",
        ],
        optionsEn: [
          "Your name and email set once",
          "The folder name",
          "Only the snapshot number",
        ],
        answer: 0,
        explanationAr: "الهوية توقيع صاحب الصورة.",
        explanationEn: "Identity signs the snapshot's owner.",
      },
    ],
    playgroundMode: "readonly",
  },
  {
    slug: "git-three-areas-first-steps",
    titleAr: "خريطة المناطق الثلاث: أين نسختي الآن؟",
    titleEn: "Map of the three areas: where is my copy now?",
    summaryAr:
      "نرسم خريطة بسيطة لرحلة ملفك بين مكتبك وطاولة التحضير ودفتر التاريخ، فلا يضيع منك أي تغيير بعد اليوم.",
    summaryEn:
      "We draw a simple map of your file's journey between your desk, the preparation table, and the history diary, so no change is ever lost on you again.",
    duration: "18 دقيقة",
    source: "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects",
    objectivesAr: [
      "تسمية المناطق الثلاث ووصف كل واحدة.",
      "تتبّع ملف واحد عبر المناطق الثلاث.",
      "قراءة جواب الحالة ومعرفة موضع التغيير.",
    ],
    objectivesEn: [
      "Name the three areas and describe each.",
      "Track one file across the three areas.",
      "Read the status answer and locate a change.",
    ],
    explanationAr: [
      "كل تغيير في مشروعك يسكن منطقة من ثلاث في أي لحظة. معرفة منطقته تجيب عن سؤالك الأهم عند الحيرة: أين نسختي الآن؟",
    ],
    explanationEn: [
      "Every change in your project lives in one of three areas at any moment. Knowing its area answers your most important confused question: where is my copy now?",
    ],
    sections: [
      {
        title: {
          ar: "مكتبك وطاولة التجهيز وخزانة الأرشيف",
          en: "Your desk, preparation table, and archive cabinet",
        },
        paragraphs: {
          ar: [
            "تخيّل غرفة عمل فيها ثلاثة أماكن: مكتبك حيث تكتب وتعدّل بحرية، وطاولة تجهيز تضع عليها ما قررت إرساله، وخزانة أرشيف تحفظ النسخ الرسمية الموقعة بتاريخها. الورقة على مكتبك مسودة، وعلى الطاولة قرار، وفي الخزانة تاريخ لا يُمس.",
            "ملفك في مشروعك يتنقل بين ثلاثة أماكن مقابلة تمامًا. حين تفهم الخريطة، يختفي أكثر حيرة المبتدئين: لماذا لم يُحفظ تعديلي؟ أين ذهب ملفي؟ الجواب دائمًا أن التغيير في منطقة غير التي ظننتها، وسؤال الحالة يخبرك بالمنطقة بدقة.",
          ],
          en: [
            "Imagine a work room with three places: your desk where you write and edit freely, a preparation table where you place what you decided to send, and an archive cabinet keeping official copies signed with their dates. A paper on your desk is a draft, on the table a decision, and in the cabinet untouchable history.",
            "Your project file moves between three exactly matching places. When you understand the map, most beginner confusion vanishes: why was my edit not saved? Where did my file go? The answer is always that the change is in a different area than you thought, and the status question tells you the area precisely.",
          ],
        },
      },
      {
        title: {
          ar: "أول نتيجة خلال ستين ثانية",
          en: "Your first result within sixty seconds",
        },
        paragraphs: {
          ar: [
            "في مستودعك، عدّل ملف التعريف ثم اسأل عن الحال، وحضّر الملف واسأل من جديد، وقارن الجوابين. في الأول التغيير على مكتبك، وفي الثاني انتقل إلى طاولة التجهيز. أنت الآن ترى ملفك يتنقل بين المناطق بعينيك.",
          ],
          en: [
            "In your repository, edit the intro file then ask the status, prepare the file and ask again, and compare the answers. In the first, the change is on your desk; in the second, it moved to the preparation table. You are now watching your file move between areas with your own eyes.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بعد تعديل الملف: أين التغيير؟\ngit status --short\n# حضّر الملف واسأل من جديد\ngit add README.md\ngit status --short",
          expectedOutput: " M README.md\nM  README.md",
          explanation: {
            ar: "موضع حرف التعديل تغيّر: قبل التحضير في عمود المكتب، وبعده في عمود الطاولة.",
            en: "The modification letter moved: before preparing in the desk column, after in the table column.",
          },
        },
      },
      {
        title: {
          ar: "نسمّي المناطق الثلاث ونقرأ العلامات",
          en: "Naming the three areas and reading the marks",
        },
        paragraphs: {
          ar: [
            "المنطقة الأولى مجلد عملك، وهو مكتبك حيث تعدّل الملفات بحرية ولا يعرف الدفتر عن تعديلاتك إلا حين تسأله. والثانية منطقة التحضير، وهي طاولة التجهيز التي تضع عليها نسخة ما قررت أن يدخل الصورة القادمة. والثالثة المستودع نفسه، خزانة الأرشيف التي تحفظ نقاط الحفظ الموقعة إلى الأبد.",
            "جواب الحالة المختصر عمودان: الأول لطاولة التجهيز والثاني لمكتبك، وحرف التعديل في أي عمود يخبرك أين التغيير. وعلامتا الاستفهام تعنيان ملفًا جديدًا لم يدخل المتابعة بعد. مصطلحاتك ثلاثة هي أسماء المناطق نفسها، وهي أهم خريطة في الكورس كله.",
          ],
          en: [
            "The first area is your working folder, your desk where you edit files freely and the diary knows nothing of your edits until you ask. The second is the staging area, the preparation table where you place a copy of what you decided enters the next snapshot. The third is the repository itself, the archive cabinet keeping signed save points forever.",
            "The short status answer has two columns: the first for the preparation table and the second for your desk, and the modification letter in either column tells you where the change is. Two question marks mean a new file not yet tracked. Your three terms are the areas' names themselves, the most important map in the whole course.",
          ],
        },
      },
      {
        title: {
          ar: "جرّب بيدك: ثلاث نسخ لملف واحد",
          en: "Try it yourself: three copies of one file",
        },
        paragraphs: {
          ar: [
            "التقط نقطة حفظ لملفك، ثم عدّله وحضّره، ثم عدّله مرة ثانية دون تحضير، واسأل عن الحال. الآن للملف ثلاث نسخ حقيقية: واحدة في الأرشيف، وواحدة على الطاولة، وواحدة على مكتبك. اقرأ العلامات وحدّد موضع كل نسخة قبل أن تلتقط الصورة التالية.",
            "حين تلتقط، تدخل نسخة الطاولة إلى الأرشيف، وتبقى نسخة مكتبك الأحدث منتظرة قرارك. فهم هذا الفرق يقيك أشهر مفاجأة للمبتدئين. درس التحضير والالتزام القادم يعمّق الحرفة، ودرس الغوص العميق نهاية الوحدة يكشف كائنات الدفتر الداخلية التي تحفظ الصور.",
          ],
          en: [
            "Snapshot your file, then edit and prepare it, then edit it again without preparing, and ask the status. Now the file has three real copies: one in the archive, one on the table, and one on your desk. Read the marks and locate each copy before taking the next snapshot.",
            "When you snapshot, the table copy enters the archive, and your newest desk copy remains awaiting your decision. Understanding this difference spares you the most famous beginner surprise. The coming staging lesson deepens the craft, and the deep-dive lesson at the unit's end reveals the diary's internal objects that store snapshots.",
          ],
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حدّد المنطقة",
          en: "Locate the area",
        },
        prompt: {
          ar: "اصنع تغييرًا على مكتبك، وآخر على الطاولة، واكتب بجانب كل علامة منطقتها.",
          en: "Make one change on your desk and another on the table, and write each mark's area beside it.",
        },
        hint: {
          ar: "العمود الأول للطاولة والثاني للمكتب في جواب الحالة المختصر.",
          en: "The first column is the table, the second the desk, in the short status answer.",
        },
        solution: {
          language: "bash",
          code: "git status --short\n# عدّل وحضّر ثم عدّل من جديد\ngit add README.md\ngit status --short",
          explanation: {
            ar: "حرفا التعديل في العمودين معًا يعنيان نسختين مختلفتين تنتظران قرارك.",
            en: "Modification letters in both columns mean two different copies awaiting your decision.",
          },
        },
      },
    ],
    commonMistakes: [
      {
        title: {
          ar: "الظن أن التحضير وعد بالمستقبل",
          en: "Thinking staging promises the future",
        },
        mistake: {
          ar: "حضّرت ملفًا ثم عدّلته، وظننت أن التعديل الجديد دخل الصورة تلقائيًا.",
          en: "You prepared a file then edited it, thinking the new edit entered the snapshot automatically.",
        },
        fix: {
          ar: "التحضير نسخة لحظية؛ أي تعديل بعده يحتاج تحضيرًا جديدًا ليدخل الصورة.",
          en: "Staging is a momentary copy; any later edit needs preparing again to enter the snapshot.",
        },
        errorMessage: "MM README.md",
      },
      {
        title: {
          ar: "الخلط بين حفظ المحرر ونقطة الحفظ",
          en: "Confusing editor save with save point",
        },
        mistake: {
          ar: "حفظت في المحرر وظننت أن التاريخ حُفظ، لكن الحفظ في المحرر يكتب على مكتبك فقط.",
          en: "You saved in the editor and thought history was saved, but editor saving writes only to your desk.",
        },
        fix: {
          ar: "نقطة الحفظ تحتاج تحضيرًا والتقاطًا؛ اسأل عن الحال لتتأكد أين تغييرك.",
          en: "A save point needs preparing and snapping; ask the status to confirm where your change is.",
        },
        errorMessage: " M README.md",
      },
      {
        title: {
          ar: "تحرير داخل مجلد الدفتر الخفي",
          en: "Editing inside the hidden diary folder",
        },
        mistake: {
          ar: "فتحت مجلد الأرشيف وعدّلت داخله بيدك، فخاطرت بفساد التاريخ كله.",
          en: "You opened the archive folder and edited inside it by hand, risking corrupting the whole history.",
        },
        fix: {
          ar: "لا تلمس داخل المجلد الخفي أبدًا؛ كل التعامل عبر الأوامر التي تتعلمها.",
          en: "Never touch inside the hidden folder; all dealing is through the commands you learn.",
        },
        errorMessage: "fatal: bad object HEAD",
      },
    ],
    microCheck: {
      question: {
        ar: "عدّلت ملفًا وحفظته في المحرر فقط. أين تغييرك؟",
        en: "You edited a file and saved it in the editor only. Where is your change?",
      },
      options: {
        ar: [
          "على مكتبك في مجلد العمل",
          "في خزانة الأرشيف محفوظًا للأبد",
          "على طاولة التحضير جاهزًا للصورة",
        ],
        en: [
          "On your desk in the working folder",
          "In the archive cabinet saved forever",
          "On the preparation table ready for the snapshot",
        ],
      },
      answer: 0,
      hint: {
        ar: "حفظ المحرر يكتب على المكتب فقط، ولا ينقل شيئًا بنفسه.",
        en: "Editor saving writes to the desk only and moves nothing by itself.",
      },
      explanation: {
        ar: "التغيير على المكتب حتى تحضّره إلى الطاولة ثم تلتقطه إلى الأرشيف.",
        en: "The change stays on the desk until you prepare it to the table, then snap it to the archive.",
      },
    },
    takeawaysAr: [
      "المكتب للتعديل والطاولة للقرار والأرشيف للتاريخ.",
      "التحضير نسخة لحظية لا وعد مستقبلي.",
      "علامات الحالة تخبرك بمنطقة كل تغيير.",
    ],
    takeawaysEn: [
      "Desk for editing, table for decision, archive for history.",
      "Staging is a momentary copy, not a future promise.",
      "Status marks tell you each change's area.",
    ],
    glossary: [
      {
        term: "working tree",
        termAr: "مجلد العمل",
        definition: {
          ar: "مكتبك حيث تعدّل الملفات بحرية.",
          en: "Your desk where you edit files freely.",
        },
      },
      {
        term: "staging area",
        termAr: "منطقة التحضير",
        definition: {
          ar: "طاولة تجهيز ما سيدخل الصورة القادمة.",
          en: "The preparation table for what enters the next snapshot.",
        },
      },
      {
        term: "repository",
        termAr: "المستودع",
        definition: {
          ar: "خزانة الأرشيف التي تحفظ نقاط الحفظ.",
          en: "The archive cabinet keeping save points.",
        },
      },
    ],
    code: "git status --short\ngit add README.md\ngit status --short",
    quiz: [
      {
        questionAr: "حضّرت ملفًا ثم عدّلته. ماذا يدخل الصورة؟",
        questionEn:
          "You prepared a file then edited it. What enters the snapshot?",
        optionsAr: [
          "نسخة الطاولة قبل التعديل الأخير",
          "أحدث نسخة على المكتب تلقائيًا",
          "لا شيء أبدًا",
        ],
        optionsEn: [
          "The table copy before the last edit",
          "The newest desk copy automatically",
          "Nothing ever",
        ],
        answer: 0,
        explanationAr: "الصورة تلتقط نسخة الطاولة كما حضّرتها.",
        explanationEn: "The snapshot captures the table copy as prepared.",
      },
      {
        questionAr: "علامتا الاستفهام في الحالة تعنيان؟",
        questionEn: "Two question marks in status mean?",
        optionsAr: [
          "ملفًا جديدًا لم يدخل المتابعة بعد",
          "ملفًا محذوفًا",
          "خطأ في الدفتر",
        ],
        optionsEn: [
          "A new file not yet tracked",
          "A deleted file",
          "An error in the diary",
        ],
        answer: 0,
        explanationAr: "الجديد ينتظر أول تحضير ليدخل المتابعة.",
        explanationEn: "The new file awaits first staging to be tracked.",
      },
    ],
    playgroundMode: "readonly",
  },
];
