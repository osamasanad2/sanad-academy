import type { CourseLesson } from "@/data/course-types";

export const gitGithubUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "git-mental-model-objects",
    titleAr:
      "النموذج الذهني لـ`Git`: لقطات لا فروق، وكائنات `Blob` و`Tree` و`Commit` و`Tag`، والمناطق الثلاث",
    titleEn:
      "The Git mental model: snapshots not diffs, blob/tree/commit/tag objects, and the three areas",
    summaryAr:
      "مدخل دورة `Git` و`GitHub` في المسار الموجّه، وموضعها صريح منذ الدرس الأول: تأتي بعد أساسيات `HTML` و`CSS` و`JavaScript`، وقبل أي مشروع فريقي أو دورة إطار عمل، لأن كل دورة لاحقة في المنصة ستفترض أنك تحفظ عملك في مستودع (`Repository`) وتسترجعه وتشاركه. الأداة صالحة من اليوم الأول في كل دورة تالية: مشروعك التدريبي الصغير نفسه يستحق تاريخًا. نبني هنا النموذج الذهني الذي يفسّر كل أمر لاحق: ‏`Git` لا يحفظ فروقًا (`Diffs`) بين إصدارات الملفات كما تفعل أنظمة قديمة، بل لقطات (`Snapshots`) كاملة لحالة المشروع، مخزّنة في قاعدة كائنات موجّهة بالمحتوى (`Content-Addressable`) من أربعة أنواع: `Blob` لمحتوى ملف، و`Tree` لمجلد، و`Commit` للقطة مع أبويها ورسالتها، و`Tag` لعلامة إصدار. ونفكك مجلد `.git` من الداخل، ونميّز المناطق الثلاث التي يعيش فيها عملك: شجرة العمل (`Working Tree`) ومنطقة التحضير (`Index`/`Staging Area`) و`HEAD`، لأن تسعين بالمئة من حيرة المبتدئين هي سؤال واحد: أين توجد نسختي الآن، وأي أمر ينقلها إلى أين؟",
    summaryEn:
      "The entry to the Git and GitHub course in the guided path, with its placement explicit from lesson one: it comes after HTML, CSS and JavaScript basics, and before any team project or framework course, because every later course on the platform will assume you can save, restore and share your work in a repository. The tool is usable from day one of every later course: even your small practice project deserves a history. Here we build the mental model that explains every later command: Git does not store diffs between file versions like older systems, but complete snapshots of project state, kept in a content-addressable object database of four types: blob for file content, tree for a directory, commit for a snapshot with its parents and message, and tag for a release marker. We dissect the .git directory from inside and distinguish the three areas your work lives in—the working tree, the index (staging area) and HEAD—because ninety percent of beginner confusion is one question: where is my copy right now, and which command moves it where?",
    duration: "140 دقيقة",
    source: "https://git-scm.com/book/en/v2/Git-Internals-Git-Objects",
    prerequisitesAr: [
      "موضع الدورة في المسار الموجّه: بعد أساسيات `HTML` و`CSS` و`JavaScript`، وقبل أي مشروع فريقي أو دورة إطار؛ نفترض أن لديك ملفات مشروع صغير تريد حفظ تاريخها.",
      "راحة أساسية مع سطر الأوامر (`Terminal`): التنقل بين المجلدات بـ`cd` وعرضها بـ`ls` وإنشاء ملفات؛ لن نشرح الطرفية من الصفر.",
      "لا خبرة سابقة بأنظمة تحكم بالإصدارات مطلوبة، ولا حساب `GitHub` بعد؛ الوحدة الأولى محلية بالكامل وتعمل دون إنترنت.",
    ],
    prerequisitesEn: [
      "Course placement in the guided path: after HTML, CSS and JavaScript basics, before any team project or framework course; we assume you have a small project's files whose history you want to keep.",
      "Basic terminal comfort: moving between folders with cd, listing with ls, creating files; we will not teach the terminal from zero.",
      "No prior version-control experience required, and no GitHub account yet; unit one is entirely local and works offline.",
    ],
    objectivesAr: [
      "شرح لماذا يحفظ `Git` لقطات كاملة لا فروقًا، وكيف يجعل التوجيه بالمحتوى (`Content Addressing`) التكرار رخيصًا والفساد قابلًا للكشف.",
      "التمييز بين الكائنات الأربعة `Blob` و`Tree` و`Commit` و`Tag` وتتبّع كيف تشير إلى بعضها ببصمات `SHA`.",
      "قراءة تشريح مجلد `.git` ومعرفة أين تعيش الكائنات والمراجع (`Refs`) و`HEAD` وملف `index`.",
      "تحديد المنطقة التي يعيش فيها أي تغيير: شجرة العمل أو منطقة التحضير أو آخر `Commit` عند `HEAD`، والتنبؤ بأثر كل أمر نقل بينها.",
      "استخدام `Git` من اليوم الأول في أي دورة لاحقة: مستودع لكل مشروع تدريبي، ولقطة عند كل خطوة تعمل.",
    ],
    objectivesEn: [
      "Explain why Git stores complete snapshots not diffs, and how content addressing makes duplication cheap and corruption detectable.",
      "Distinguish the four objects—blob, tree, commit and tag—and trace how they reference each other by SHA hashes.",
      "Read the anatomy of the .git directory and know where objects, refs, HEAD and the index file live.",
      "Locate which area any change lives in: working tree, staging area, or the latest commit at HEAD, and predict each move command's effect.",
      "Use Git from day one of any later course: a repository per practice project, and a snapshot at every working step.",
    ],
    explanationAr: [
      "أول ما يجب أن ينهار في ذهن القادم من حفظ نسخ يدوية — مجلدات باسم «المشروع-نهائي-٢» — هو افتراض أن نظام الإصدارات دفتر فروق. أنظمة أقدم مثل `Subversion` كانت تحفظ لكل ملف سلسلة تغييرات، فاسترجاع حالة قديمة يعني إعادة تطبيق فروق كثيرة. ‏`Git` قلب الفكرة: **كل `Commit` لقطة كاملة لحالة مشروعك في لحظة ما**، كصورة فوتوغرافية لا كقائمة تعديلات على صورة سابقة. يبدو هذا مهدرًا حتى تفهم الحيلة: الملف الذي لم يتغير بين لقطتين لا يُنسخ؛ اللقطة الجديدة تشير إلى الكائن نفسه الذي أشارت إليه السابقة. فاللقطات كاملة منطقيًا ورخيصة فيزيائيًا، واسترجاع أي حالة قديمة قراءة مباشرة لا إعادة بناء. وكل أمر لاحق في هذه الدورة — التفرع، والدمج، والتراجع، والمقارنة — يصبح مفهومًا حين تراه تعاملًا مع لقطات وروابط بينها لا مع ملفات حية تتبدل.",
      "تحت اللقطات قاعدة كائنات موجّهة بالمحتوى: كل كائن يُخزّن تحت بصمة (`Hash`) محسوبة من محتواه نفسه، تاريخيًا `SHA-1` وجارٍ الانتقال إلى `SHA-256`. الأنواع أربعة فقط. ‏`Blob` هو محتوى ملف خامًا بلا اسم ولا صلاحيات؛ الملف نفسه في مجلدين أو مشروعين هو `Blob` واحد. ‏`Tree` هو مجلد: قائمة أسماء تشير كل منها إلى `Blob` أو `Tree` فرعي مع صلاحياته، فتتشكل شجرة المشروع كلها من `Tree` جذري واحد. ‏`Commit` يشير إلى `Tree` جذري يمثل اللقطة، وإلى `Commit` أب واحد أو أكثر يمثل التاريخ، ويحمل المؤلف والوقت والرسالة. و`Tag` المُعلَّق (`Annotated Tag`) كائن يشير إلى `Commit` مع رسالة وموقّع، علامة إصدار لا تتحرك. لأن البصمة من المحتوى، تغيير حرف واحد يغيّر بصمة الـ`Blob` وبصمة كل `Tree` فوقه وبصمة الـ`Commit`؛ فالتاريخ سلسلة بصمات متداخلة يستحيل تعديل ماضيها بصمت، وهذه هي سلامة `Git` كلها.",
      "كل هذا يعيش في مجلد واحد خفي اسمه `.git` في جذر مشروعك، وفهم تشريحه يزيل رهبة «السحر». داخله: مجلد `objects` فيه الكائنات الأربعة مخزنة ببصماتها، ومجلد `refs` فيه المراجع — أسماء بشرية مثل اسم فرع أو وسم تشير كل منها إلى بصمة `Commit` — وملف `HEAD` الصغير الذي يقول أين تقف الآن غالبًا باسم الفرع الحالي، وملف `index` الثنائي وهو منطقة التحضير نفسها، وملف `config` بإعدادات هذا المستودع. حذف `.git` يعني حذف التاريخ كله وبقاء ملفاتك الحالية عارية؛ ونسخ المشروع بمجلده `.git` نسخٌ للمستودع كاملًا بتاريخه، لأن `Git` موزّع (`Distributed`): كل نسخة تحمل القاعدة كلها لا مجرد آخر حالة. لهذا تعمل دون إنترنت، ولهذا لا يوجد خادم مركزي يملك «الحقيقة» وحده؛ `GitHub` لاحقًا مجرد نسخة أخرى تتزامن معها.",
      "أما عملك اليومي فيتنقل بين ثلاث مناطق يجب أن تراها دائمًا. **شجرة العمل** (`Working Tree`) هي ملفاتك على القرص كما تحررها الآن. **منطقة التحضير** (`Index` أو `Staging Area`) هي اللقطة القادمة قيد التجميع: نسخ من الملفات كما اخترتها أنت لتكون في الـ`Commit` التالي، وهي ما يميز `Git` عن أنظمة تلتقط كل شيء دفعة واحدة؛ تستطيع تحضير نصف تعديلاتك وترك النصف الآخر. و**`HEAD`** مؤشر إلى آخر `Commit` على فرعك الحالي، أي آخر لقطة محفوظة. كل أمر أساسي نقلٌ بين هذه المناطق: `git add` ينسخ من شجرة العمل إلى التحضير، و`git commit` يجمّد التحضير لقطة جديدة ويحرّك `HEAD` إليها، و`git restore` يعيد ملفًا من التحضير أو من `HEAD` إلى شجرة العمل. حين تتيه اسأل: أين نسختي الآن، وأي منطقة سيلمسها هذا الأمر؟ تسعون بالمئة من أخطاء المبتدئين — «حفظت ولم يظهر»، «اختفى تعديلي» — إجابتها منطقة لم ينتبهوا لها.",
    ],
    explanationEn: [
      "The first thing that must collapse for anyone arriving from manual copies—folders named 'project-final-2'—is the assumption that a version system is a ledger of diffs. Older systems like Subversion stored a chain of changes per file, so restoring an old state meant replaying many diffs. Git inverted the idea: **every commit is a complete snapshot of your project's state at a moment**, a photograph, not a list of edits to a previous photograph. That sounds wasteful until you see the trick: a file unchanged between two snapshots is not copied; the new snapshot points at the same object the old one pointed at. Snapshots are complete logically and cheap physically, and restoring any old state is a direct read, not a rebuild. Every later command in this course—branching, merging, undoing, comparing—becomes intelligible when you see it as dealing with snapshots and links between them, not with live mutating files.",
      "Under the snapshots sits a content-addressable object database: every object is stored under a hash computed from its own content, historically SHA-1 with a migration to SHA-256 under way. There are only four types. A blob is raw file content with no name and no permissions; the same file in two folders or two projects is one blob. A tree is a directory: a list of names each pointing to a blob or a sub-tree with its permissions, so the whole project tree forms from one root tree. A commit points to a root tree representing the snapshot, and to one or more parent commits representing history, carrying author, time and message. An annotated tag is an object pointing to a commit with a message and tagger, a release marker that does not move. Because the hash comes from content, changing one character changes the blob's hash, every tree above it, and the commit's hash; history is a chain of nested hashes whose past cannot be silently edited, and that is the whole of Git's integrity.",
      "All of this lives in one hidden folder named .git at your project root, and understanding its anatomy removes the fear of 'magic'. Inside: an objects folder holding the four object types stored by hash, a refs folder holding references—human names like a branch or tag name each pointing to a commit hash—a small HEAD file saying where you currently stand, usually naming the current branch, a binary index file which is the staging area itself, and a config file with this repository's settings. Deleting .git deletes the entire history while your current files remain bare; copying the project with its .git folder copies the whole repository with its history, because Git is distributed: every copy carries the entire database, not just the latest state. That is why you work offline, and why no central server alone owns 'the truth'; GitHub later is just another copy you synchronize with.",
      "Your daily work moves between three areas you must always see. The **working tree** is your files on disk as you edit them now. The **index**, or staging area, is the next snapshot under assembly: copies of files exactly as you chose them for the next commit, and it is what distinguishes Git from systems that capture everything at once; you can stage half your changes and leave the other half. **HEAD** is a pointer to the latest commit on your current branch, the last saved snapshot. Every basic command is a move between these areas: git add copies from working tree to index, git commit freezes the index as a new snapshot and moves HEAD to it, git restore brings a file back from the index or HEAD into the working tree. When lost, ask: where is my copy now, and which area will this command touch? Ninety percent of beginner errors—'I saved and it did not appear', 'my edit vanished'—are answered by an area they were not watching.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما Git وGitHub؟",
            "en": "From zero, no background 1: what is Git وGitHub?"
          },
          "paragraphs": {
            "ar": [
              "Git يحفظ تاريخ تعديلات مشروعك محليًا، وGitHub يستضيفه على الإنترنت للمشاركة والعمل الجماعي.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات Git وGitHub خطوة بخطوة",
            "en": "From zero 2: set up Git وGitHub tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Git من git-scm.com وتحقق بـ git --version، ثم عرّف اسمك وبريدك بـ git config. أنشئ حساب GitHub مجانيًا.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في Git وGitHub",
            "en": "From zero 3: your first practical success in Git وGitHub"
          },
          "paragraphs": {
            "ar": [
              "في مجلد مشروع: git init ثم أنشئ ملفًا ثم git add . ثم git commit -m \"first\"؛ حفظت أول نسخة من تاريخ مشروعك.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: أساسيات الطرفية ثم حفظ النسخ والفروع ثم الدمج وحل التعارضات ومعالجة الأخطاء ثم العمل الجماعي المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        "title": {
          "ar": "ابدأ عمليًا أولًا: ثبّت Git وعرّف هويتك",
          "en": "Start hands-on: install Git and set your identity"
        },
        "paragraphs": {
          "ar": [
            "قبل نموذج Git الداخلي، جهّز عدّتك: ثبّت Git من git-scm.com، ثم عرّف اسمك وبريدك بالأمرين أدناه؛ كل التزام (Commit) ستحفظه سيحمل هذه الهوية، وبدونها يرفض Git أول التزام لك. استخدم بريد حسابك في GitHub نفسه لترتبط التزاماتك بحسابك لاحقًا.",
            "ثم أنشئ مجلدًا تجريبيًا وحوّله إلى مستودع بأمر git init، واصنع ملفًا صغيرًا واعرض حالته بأمر git status. حين ترى ملفك مذكورًا كغير متعقَّب فقد بدأت فعليًا، وبقية الدرس تشرح ما يحدث خلف هذه الأوامر."
          ],
          "en": [
            "Before Git's internal model, prepare your kit: install Git from git-scm.com, then set your name and email with the two commands below; every commit you save carries this identity, and without it Git refuses your first commit. Use the same email as your GitHub account so commits link to it later.",
            "Then create a scratch folder, turn it into a repository with git init, make a small file, and show its state with git status. When you see your file listed as untracked you have truly started, and the rest of the lesson explains what happens behind these commands."
          ]
        },
        "code": {
          "language": "bash",
          "snippet": "# تثبيت الهوية مرة واحدة على جهازك\ngit config --global user.name \"Your Name\"\ngit config --global user.email \"you@example.com\"\n\n# أول مستودع تجريبي\nmkdir sanad-git && cd sanad-git\ngit init\necho \"أول ملف\" > hello.txt\ngit status",
          "explanation": {
            "ar": "أمرا هوية مرة واحدة، ثم إنشاء مستودع وملف وعرض الحالة؛ هذه هي نقطة الصفر التي يفترضها كل درس قادم.",
            "en": "Two identity commands once, then create a repository and a file and show status; this is the ground zero every coming lesson assumes."
          },
          "expectedOutput": "Initialized empty Git repository in .../sanad-git/.git/\nOn branch main\nUntracked files:\n  hello.txt"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "لا تستخدم بريدًا وهميًا في مشاريعك الحقيقية؛ الهوية التي تضبطها اليوم ستظهر في سجل كل مشروع تنشره.",
            "en": "Do not use a fake email in real projects; the identity you set today appears in the history of every project you publish."
          }
        }
      },
      {
        title: {
          ar: "الكائنات الأربعة بيدك: `hash-object` و`cat-file` يكشفان القاعدة",
          en: "The four objects in your hands: hash-object and cat-file expose the database",
        },
        paragraphs: {
          ar: [
            "أسرع طريق لتصديق النموذج أن تلمسه: أنشئ مستودعًا فارغًا، وادفع نصًا إلى قاعدة الكائنات بأمر `git hash-object -w`، ثم اقرأه بـ`git cat-file -p` من بصمته وحدها. لاحظ أن المحتوى نفسه يعطي البصمة نفسها دائمًا وفي أي مستودع على الأرض، وأن الـ`Blob` لا يعرف اسم ملفه أصلًا؛ الاسم يعيش في الـ`Tree` الذي يشير إليه. ثم بعد أول `Commit` حقيقي تتبّع السلسلة: `git cat-file -p HEAD` يريك الـ`Tree` الجذري والأب والمؤلف والرسالة، و`git cat-file -p HEAD^{tree}` يريك أسماء الملفات وبصمات الـ`Blob` خلفها. هذه ليست أوامر يومية، بل أشعة سينية تستخدمها مرة لتفهم، ثم كلما شككت فيما يفعله أمر عالي المستوى.",
            "جرّب أيضًا تعديل حرف واحد في الملف واحسب بصمته من جديد: بصمة مختلفة كليًا لا تشبه الأولى، لأن البصمة التزام بالمحتوى كله لا ملخص تقريبي. ومن هنا خاصيتان عمليتان: إزالة التكرار تلقائية، فمئة لقطة لملف لم يتغير تشير إلى `Blob` واحد؛ والتحقق من السلامة مدمج، فأمر `git fsck` يعيد حساب البصمات ويكشف أي كائن تالف أو مفقود. وحين يقول لك أحدهم «لا تعدّل تاريخًا منشورًا» فالسبب ميكانيكي: تعديل `Commit` قديم يغيّر بصمته وبصمات كل من يشير إليه، فيصبح تاريخًا آخر لا نسخة معدّلة من التاريخ نفسه.",
          ],
          en: [
            "The fastest way to believe the model is to touch it: create an empty repository, push text into the object database with git hash-object -w, then read it back with git cat-file -p from its hash alone. Notice the same content always yields the same hash, in any repository on Earth, and that the blob does not know its file name at all; the name lives in the tree pointing to it. Then after a first real commit, trace the chain: git cat-file -p HEAD shows the root tree, parent, author and message, and git cat-file -p HEAD^{tree} shows file names and the blob hashes behind them. These are not daily commands but X-rays you use once to understand, then whenever you doubt what a high-level command is doing.",
            "Also try changing one character in the file and hashing again: a completely different hash, because the hash commits to the whole content, not an approximate summary. Two practical properties follow: deduplication is automatic, so a hundred snapshots of an unchanged file point to one blob; and integrity checking is built in, as git fsck recomputes hashes and exposes any corrupt or missing object. When someone says 'do not rewrite published history', the reason is mechanical: editing an old commit changes its hash and the hashes of everything pointing to it, producing a different history, not an edited copy of the same one.",
          ],
        },
        code: {
          language: "bash",
          snippet: `mkdir demo && cd demo && git init
echo "لقطة مرحبا" > note.txt
git hash-object -w note.txt
# يطبع تجزئة 40 حرفًا، مثل 3f8a... (نفس المحتوى، نفس التجزئة في كل مكان)
git cat-file -t <hash>    # blob
git cat-file -p <hash>    # لقطة مرحبا
echo "لقطة مرحبا!" > note.txt
git hash-object note.txt   # تجزئة مختلفة تمامًا: تغيّر حرف واحد
ls .git/objects            # كائنات مخزنة بمجلدات بادئة التجزئة`,
          explanation: {
            ar: "ندفع محتوى إلى قاعدة الكائنات ونقرأه ببصمته، ثم نرى أن تغيير حرف واحد ينتج بصمة جديدة كليًا؛ هذا هو التوجيه بالمحتوى بيدك.",
            en: "We push content into the object database and read it by hash, then see one changed character produce a wholly new hash; that is content addressing in your hands.",
          },
          expectedOutput:
            "blob, then the file content; the second hash differs completely from the first despite a one-character change.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: البصمة عنوان لا رقم تسلسلي",
            en: "Note: the hash is an address, not a sequence number",
          },
          body: {
            ar: "بصمات `Git` لا تقول أي `Commit` أحدث؛ الترتيب يأتي من روابط الأبوة داخل كل `Commit`. لهذا تستطيع فروع متوازية أن توجد دون تنسيق مركزي، ولهذا الاختصار بأول سبعة أحرف من البصمة يكفي غالبًا لتعريف كائن.",
            en: "Git hashes do not say which commit is newer; order comes from parent links inside each commit. That is why parallel branches can exist without central coordination, and why the first seven hash characters usually suffice to identify an object.",
          },
        },
      },
      {
        title: {
          ar: "المناطق الثلاث في جلسة واحدة: أين نسختي الآن؟",
          en: "The three areas in one session: where is my copy now?",
        },
        paragraphs: {
          ar: [
            "تتبّع ملفًا واحدًا عبر المناطق بأوامر المقارنة الثلاثة التي لا غنى عنها. بعد تحرير ملف محفوظ سابقًا، ‏`git diff` يقارن شجرة العمل بمنطقة التحضير فيريك ما لم تحضّره بعد. بعد `git add` يصمت `git diff` لأن شجرة العمل والتحضير تطابقا، بينما `git diff --staged` يقارن التحضير بـ`HEAD` فيريك ما سيدخل اللقطة القادمة بالضبط. و`git diff HEAD` يجمع المقارنتين: كل ما يختلف عن آخر لقطة محفوظة. من يقرأ هذه المقارنات الثلاث بوعي لا يقول أبدًا «حفظت ولم يظهر»؛ يعرف أن الحفظ في المحرر يمس شجرة العمل فقط، وأن `add` و`commit` خطوتان منفصلتان مقصودتان لا بيروقراطية.",
            "النقطة الدقيقة التي تفاجئ الجميع: ‏`git add` ينسخ محتوى الملف لحظة تنفيذه، لا يعلّم الملف «للحفظ لاحقًا». فإذا حضّرت ملفًا ثم واصلت تحريره، صار لديك ثلاث نسخ مختلفة فعلًا: نسخة `HEAD` القديمة، ونسخة التحضير الوسطى، ونسخة شجرة العمل الأحدث، والـ`Commit` التالي سيأخذ نسخة التحضير لا ما تراه في محررك. هذه ليست مصيدة بل ميزة مقصودة: تحضّر جزءًا مكتملًا من عملك وتواصل تجربة جزء آخر دون أن يلوث اللقطة. لكنها تعني أن عادة «أضيف كل شيء ثم أحرر قليلًا ثم ألتزم» تنتج لقطات لا تطابق ما ظننت؛ الحل أن تراجع `git diff --staged` قبل كل `Commit` كما تراجع بريدًا مهمًا قبل إرساله.",
          ],
          en: [
            "Trace one file across the areas with the three indispensable comparisons. After editing a previously saved file, git diff compares the working tree with the index, showing what you have not staged yet. After git add, git diff falls silent because working tree and index match, while git diff --staged compares the index with HEAD, showing exactly what will enter the next snapshot. And git diff HEAD combines both: everything differing from the last saved snapshot. Whoever reads these three comparisons consciously never says 'I saved and it did not appear'; they know saving in the editor touches only the working tree, and that add and commit are two deliberate separate steps, not bureaucracy.",
            "The subtle point that surprises everyone: git add copies the file's content at the moment it runs; it does not mark the file 'to be saved later'. So if you stage a file then keep editing it, you truly have three different versions: HEAD's old one, the index's middle one, and the working tree's newest, and the next commit will take the index version, not what you see in your editor. This is not a trap but a deliberate feature: you stage a finished part of your work and keep experimenting on another part without polluting the snapshot. But it means the habit 'add everything, edit a little more, then commit' produces snapshots that do not match what you thought; the cure is reviewing git diff --staged before every commit, as you would review an important email before sending.",
          ],
        },
        code: {
          language: "bash",
          snippet: `echo "version one" > app.txt
git add app.txt && git commit -m "feat: first version"
echo "version two" > app.txt
git diff              # شجرة العمل مقابل الفهرس: يعرض تغيير النسخة الثانية
git add app.txt
git diff              # صامت: شجرة العمل == الفهرس الآن
git diff --staged     # الفهرس مقابل HEAD: ما سيحتويه الالتزام التالي
echo "version three (experiment)" > app.txt
git status            # app.txt مُجهَّز ومعدَّل معًا: ثلاث نسخ موجودة
git commit -m "feat: second version"   # يلتزم النسخة الثانية، لا الثالثة`,
          explanation: {
            ar: "نفس الملف بثلاث نسخ في ثلاث مناطق، والمقارنات الثلاث تكشف كل نسخة؛ الـ`Commit` يأخذ نسخة التحضير لا أحدث تحرير في المحرر.",
            en: "The same file in three versions across three areas, revealed by the three comparisons; the commit takes the index version, not the editor's latest edit.",
          },
          expectedOutput:
            "git status reports app.txt under both 'Changes to be committed' and 'Changes not staged'; the commit contains version two while version three stays uncommitted.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي أمر ينقل بين أي منطقتين؟",
            en: "Decision table: which command moves between which areas?",
          },
          headers: {
            ar: ["الأمر", "من ← إلى", "ماذا يحدث فعلًا", "متى تستخدمه"],
            en: [
              "Command",
              "From → to",
              "What actually happens",
              "When you use it",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`git add <file>`",
                "شجرة العمل ← التحضير",
                "ينسخ محتوى الملف الآن إلى اللقطة القادمة",
                "اخترت أن هذا التغيير جزء من الـ`Commit` التالي",
              ],
              cellsEn: [
                "git add <file>",
                "Working tree → index",
                "Copies the file's content now into the next snapshot",
                "You decided this change belongs in the next commit",
              ],
            },
            {
              cellsAr: [
                "`git commit`",
                "التحضير ← قاعدة الكائنات",
                "يجمّد التحضير `Commit` جديدًا ويحرّك الفرع و`HEAD`",
                "اكتملت وحدة عمل منطقية تستحق لقطة ورسالة",
              ],
              cellsEn: [
                "git commit",
                "Index → object database",
                "Freezes the index as a new commit, moves branch and HEAD",
                "A logical unit of work is complete and deserves a snapshot",
              ],
            },
            {
              cellsAr: [
                "`git restore <file>`",
                "التحضير ← شجرة العمل",
                "يستبدل تحريرك غير المحضّر بنسخة التحضير",
                "تريد التخلص من تحرير لم تحضّره بعد",
              ],
              cellsEn: [
                "git restore <file>",
                "Index → working tree",
                "Replaces your unstaged edit with the index version",
                "You want to discard an edit you never staged",
              ],
            },
            {
              cellsAr: [
                "`git restore --staged <file>`",
                "`HEAD` ← التحضير",
                "يلغي التحضير ويبقي تحريرك في شجرة العمل",
                "حضّرت بالخطأ وتريد إعادة الاختيار",
              ],
              cellsEn: [
                "git restore --staged <file>",
                "HEAD → index",
                "Unstages while keeping your edit in the working tree",
                "You staged by mistake and want to choose again",
              ],
            },
            {
              cellsAr: [
                "`git diff` / `--staged` / `HEAD`",
                "مقارنة بلا نقل",
                "يعرض الفرق بين منطقتين دون لمس أي نسخة",
                "قبل كل `add` وكل `commit`، دائمًا",
              ],
              cellsEn: [
                "git diff / --staged / HEAD",
                "Comparison, no move",
                "Shows the difference between two areas, touching nothing",
                "Before every add and every commit, always",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `add` نسخٌ لحظي لا وعد مستقبلي",
            en: "Warning: add is an instant copy, not a future promise",
          },
          body: {
            ar: "تحرير ملف بعد تحضيره لا يحدّث نسخة التحضير تلقائيًا. إن أردت التحرير الأحدث في اللقطة فأعد `git add`، وإن أردته خارجها فاتركه؛ لكن قرّر بوعي وراجع `git diff --staged` قبل الالتزام.",
            en: "Editing a file after staging does not update the index copy automatically. If you want the newer edit in the snapshot, run git add again; if you want it out, leave it; but decide consciously and review git diff --staged before committing.",
          },
        },
      },
      {
        title: {
          ar: "تشريح `.git` وموضع الدورة: مستودع لكل مشروع من اليوم الأول",
          en: "Anatomy of .git and course placement: a repository per project from day one",
        },
        paragraphs: {
          ar: [
            "افتح مجلد `.git` وانظر بعينك: ملف `HEAD` سطر واحد غالبًا مثل `ref: refs/heads/main` يقول إنك على فرع `main`، ومجلد `refs/heads` فيه ملف لكل فرع محتواه بصمة `Commit` واحدة، ومجلد `objects` فيه مجلدات بأول حرفين من البصمات. الفرع إذن ليس نسخة من المشروع ولا مجلدًا؛ **الفرع مؤشر متحرك من ٤١ بايت تقريبًا إلى `Commit`**، ولهذا إنشاء فرع فوري ورخيص مهما كبر المشروع، ولهذا التبديل بين الفروع إعادة كتابة لشجرة العمل من لقطة أخرى لا نسخ مشروع. وحين تفهم أن أغلب أوامر `Git` تحرّك مؤشرات أو تضيف كائنات لا تعدّل كائنات قائمة، يزول خوف «كسرت المستودع»؛ الكائنات القديمة تبقى حتى ينظّفها جامع قمامة بعد مهلة، وسجل `reflog` يتذكر أين كانت مؤشراتك.",
            "وضع هذا في مسارك: أنهيت أساسيات الويب، وكل دورة لاحقة — `React` و`Node.js` و`Flutter` وغيرها — ستنتج مشاريع أطول عمرًا وأكثر ملفات. القاعدة من اليوم: **مستودع لكل مشروع تدريبي مهما صغُر، و`Commit` عند كل خطوة تعمل**، لا عند نهاية اليوم فقط. صفحة هبوط من درس `HTML` تستحق مستودعًا؛ تجربة `JavaScript` تستحق لقطات قبل كل تغيير جريء، فتصبح التجربة آمنة لأن التراجع مضمون. وقبل أي مشروع فريقي لاحقًا ستكون هذه العضلة — لقطات صغيرة ورسائل واضحة وقراءة `status` و`diff` — هي الفرق بين زميل يُراجَع عمله بسهولة وزميل يسلّم كتلة تغييرات واحدة غامضة. `GitHub` في الوحدات التالية سيضيف المشاركة والمراجعة، لكنه يقف على هذا الأساس المحلي كله.",
          ],
          en: [
            "Open the .git folder and look with your own eyes: the HEAD file is usually one line like ref: refs/heads/main saying you are on branch main, the refs/heads folder holds one file per branch whose content is a single commit hash, and the objects folder holds subfolders named by the first two hash characters. A branch is therefore not a copy of the project nor a folder; **a branch is a movable pointer of about 41 bytes to a commit**, which is why creating a branch is instant and cheap however large the project, and why switching branches rewrites the working tree from another snapshot rather than copying a project. Once you grasp that most Git commands move pointers or add objects rather than editing existing objects, the fear of 'I broke the repository' dissolves; old objects remain until a garbage collector cleans them after a grace period, and the reflog remembers where your pointers were.",
            "Place this in your path: you finished web basics, and every later course—React, Node.js, Flutter and others—will produce longer-lived projects with more files. The rule from today: **a repository for every practice project however small, and a commit at every working step**, not only at day's end. A landing page from an HTML lesson deserves a repository; a JavaScript experiment deserves snapshots before each bold change, making experimentation safe because retreat is guaranteed. Before any later team project, this muscle—small snapshots, clear messages, reading status and diff—will be the difference between a teammate whose work is easy to review and one who delivers a single opaque blob of changes. GitHub in later units adds sharing and review, but it stands entirely on this local foundation.",
          ],
        },
        code: {
          language: "bash",
          snippet: `cat .git/HEAD                 # ref: refs/heads/main
cat .git/refs/heads/main      # تجزئة التزام واحدة: الفرع كله
ls .git                       # HEAD  config  index  objects  refs  hooks
git log --oneline             # السجل = تتبع روابط الأب من HEAD
git reflog                    # أين أشار HEAD مؤخرًا: شبكة أمانك
# الفرع مؤشر 41 بايت، فهذا فوري بأي حجم مشروع:
git branch experiment
cat .git/refs/heads/experiment   # نفس تجزئة main، حتى تتباعد الالتزامات`,
          explanation: {
            ar: "الفرع ملف صغير فيه بصمة، و`HEAD` يشير إلى الفرع الحالي، و`reflog` يتذكر مواضع مؤشراتك السابقة؛ لا نسخ مشاريع في أي مكان.",
            en: "A branch is a small file holding a hash, HEAD points at the current branch, and reflog remembers your pointers' past positions; no project copies anywhere.",
          },
          expectedOutput:
            "HEAD contains a ref line; both branch files contain the identical hash until new commits move one of them.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: التزم عند كل خطوة تعمل، لا عند الكمال",
            en: "Tip: commit at every working step, not at perfection",
          },
          body: {
            ar: "اللقطة الرخيصة هي قوة `Git`؛ `Commit` صغير بعد كل جزء يعمل يجعل التراجع والتشخيص والمقارنة سهلة. من ينتظر اكتمال الميزة كلها يخسر شبكة الأمان طوال الطريق ويكتب رسالة واحدة غامضة عن عشر تغييرات.",
            en: "The cheap snapshot is Git's power; a small commit after each working part makes retreat, diagnosis and comparison easy. Waiting for the whole feature loses the safety net all along the way and yields one vague message about ten changes.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اعتبار `Git` نسخًا احتياطيًا سحابيًا تلقائيًا",
          en: "Treating Git as automatic cloud backup",
        },
        body: {
          ar: "`Git` محلي بالكامل؛ لقطاتك على قرصك فقط حتى تدفعها إلى نسخة أخرى مثل `GitHub` في الوحدات التالية. قرص يتلف قبل أي دفع يعني تاريخًا ضائعًا رغم عشرات الـ`Commit`؛ الالتزام والدفع عادتان مختلفتان.",
          en: "Git is entirely local; your snapshots live only on your disk until you push them to another copy such as GitHub in later units. A disk dying before any push means lost history despite dozens of commits; committing and pushing are different habits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الخلط بين حفظ المحرر والتحضير والالتزام",
          en: "Confusing editor save, staging and committing",
        },
        body: {
          ar: "حفظ الملف في المحرر يمس شجرة العمل فقط؛ لا شيء يدخل التاريخ قبل `git add` ثم `git commit`. أغلب شكاوى «اختفى عملي» عملٌ لم يتجاوز شجرة العمل أصلًا ثم استُبدل بتبديل فرع أو استعادة.",
          en: "Saving in the editor touches only the working tree; nothing enters history before git add then git commit. Most 'my work vanished' complaints are work that never left the working tree, then got overwritten by a branch switch or restore.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "حذف مجلد `.git` أو تحرير كائناته يدويًا",
          en: "Deleting .git or hand-editing its objects",
        },
        body: {
          ar: "مجلد `.git` هو المستودع نفسه: تاريخك وفروعك ومنطقة تحضيرك. حذفه يمحو التاريخ نهائيًا، وتحرير ملفاته يدويًا قد يفسد المراجع. تعامل معه بأوامر `Git` فقط، وانسخه مع المشروع حين تنقل مستودعًا.",
          en: "The .git folder is the repository itself: your history, branches and index. Deleting it erases history permanently, and hand-editing its files can corrupt refs. Touch it only through Git commands, and copy it with the project when moving a repository.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تتبّع سلسلة الكائنات من `HEAD` إلى `Blob`",
          en: "Exercise 1: trace the object chain from HEAD to blob",
        },
        prompt: {
          ar: "في مستودع فيه `Commit` واحد على الأقل وملف داخل مجلد فرعي، تتبّع السلسلة كاملة بأوامر `cat-file`: من `HEAD` إلى الـ`Commit` إلى الـ`Tree` الجذري إلى `Tree` المجلد إلى `Blob` الملف، وسجّل نوع كل كائن وبصمته.",
          en: "In a repository with at least one commit and a file inside a subfolder, trace the full chain with cat-file: from HEAD to the commit, to the root tree, to the folder tree, to the file's blob, recording each object's type and hash.",
        },
        requirements: {
          ar: [
            "استخدم `git cat-file -t` لإثبات نوع كل كائن قبل قراءة محتواه بـ`-p`.",
            "أثبت أن اسم الملف يعيش في الـ`Tree` لا في الـ`Blob`، بقراءة الـ`Blob` وحده.",
            "غيّر حرفًا في الملف واحسب بصمته بـ`hash-object` دون كتابة، وقارنها ببصمة الـ`Blob` المحفوظ.",
          ],
          en: [
            "Use git cat-file -t to prove each object's type before reading its content with -p.",
            "Prove the file name lives in the tree, not the blob, by reading the blob alone.",
            "Change one character and hash with hash-object without writing, comparing to the stored blob's hash.",
          ],
        },
        hint: {
          ar: "ابدأ بـ`git cat-file -p HEAD` وخذ بصمة الـ`Tree` من سطره الأول، ثم امشِ خلف كل بصمة تظهر لك؛ السلسلة تقودك بنفسها.",
          en: "Start with git cat-file -p HEAD, take the tree hash from its first line, then follow each hash that appears; the chain leads you itself.",
        },
        solution: {
          language: "bash",
          code: `git cat-file -t HEAD              # commit
git cat-file -p HEAD              # tree <hash> والأب والمؤلف والرسالة
git cat-file -p HEAD^{tree}       # 100644 blob <hash>  README.md
                                  # 040000 tree <hash>  src
git cat-file -p HEAD:src          # شجرة src/: أسماء + تجزئات blobs
git cat-file -p HEAD:src/app.js   # محتوى blob فقط: لا اسم ملف داخله
git cat-file -t HEAD:src/app.js   # blob
echo "one char changed" >> src/app.js
git hash-object src/app.js        # تجزئة جديدة، تختلف عن blob المخزن`,
          explanation: {
            ar: "السلسلة كاملة: `Commit` يشير إلى `Tree` جذري، والـ`Tree` يحمل الأسماء وبصمات ما تحتها، والـ`Blob` محتوى أعمى عن اسمه؛ وتغيير حرف يصنع بصمة جديدة.",
            en: "The full chain: commit points to root tree, trees carry names and hashes below them, the blob is content blind to its name; one changed character makes a new hash.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ثلاث نسخ لملف واحد بوعي كامل",
          en: "Exercise 2: three versions of one file, fully consciously",
        },
        prompt: {
          ar: "اصنع ملفًا بثلاث نسخ مختلفة في المناطق الثلاث في آن واحد، واعرض كل نسخة بأمرها الصحيح، ثم التزم بنسخة التحضير فقط وأثبت أن نسخة شجرة العمل بقيت خارج اللقطة.",
          en: "Create one file with three different versions in the three areas simultaneously, display each version with its correct command, then commit only the index version and prove the working-tree version stayed outside the snapshot.",
        },
        requirements: {
          ar: [
            "النسخ الثلاث مميزة بنص واضح: `HEAD` و`STAGED` و`WORKING` داخل المحتوى نفسه.",
            "اعرض نسخة `HEAD` بـ`git show HEAD:<file>`، ونسخة التحضير بـ`git show :<file>`، ونسخة شجرة العمل بقراءة الملف مباشرة.",
            "بعد الـ`Commit` أثبت بـ`git status` و`git show HEAD:<file>` أن الملتزم هو `STAGED` وأن `WORKING` ما زال تعديلًا غير ملتزم.",
          ],
          en: [
            "The three versions are labeled in content itself: HEAD, STAGED and WORKING.",
            "Show HEAD's version with git show HEAD:<file>, the index version with git show :<file>, and the working tree by reading the file directly.",
            "After committing, prove with git status and git show HEAD:<file> that STAGED was committed and WORKING remains an uncommitted modification.",
          ],
        },
        hint: {
          ar: "النقطتان الرأسيتان قبل اسم الملف في `git show :file` تعنيان نسخة منطقة التحضير تحديدًا؛ هذه هي الأداة التي يجهلها أغلب المبتدئين.",
          en: "The colon before the file name in git show :file means specifically the index version; this is the tool most beginners never learn.",
        },
        solution: {
          language: "bash",
          code: `echo "نسخة HEAD" > state.txt
git add state.txt && git commit -m "feat: head version"
echo "STAGED version" > state.txt
git add state.txt
echo "نسخة العمل" > state.txt
git show HEAD:state.txt     # نسخة HEAD
git show :state.txt         # نسخة مُجهَّزة (الفهرس)
cat state.txt               # نسخة العمل
git commit -m "feat: staged version"
git show HEAD:state.txt     # نسخة مُجهَّزة: اللقطة أخذت الفهرس
git status                  # state.txt ما زال معدَّلًا: نسخة العمل خارجًا`,
          explanation: {
            ar: "ثلاث نسخ حقيقية متعايشة، لكل منها أمر عرض، واللقطة أخذت نسخة التحضير وحدها تاركة تجربة شجرة العمل حرة لخطوة تالية.",
            en: "Three real coexisting versions, each with its display command, and the snapshot took only the index version, leaving the working-tree experiment free for a next step.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Git` يحفظ لقطات كاملة لا فروقًا؛ الملف غير المتغير يُشار إليه لا يُنسخ، فاللقطات رخيصة والاسترجاع مباشر.",
      "أربعة كائنات فقط: `Blob` محتوى، و`Tree` مجلد بالأسماء، و`Commit` لقطة بأبوين ورسالة، و`Tag` علامة إصدار، وكلها معنونة ببصمة محتواها.",
      "مجلد `.git` هو المستودع كله: كائنات ومراجع و`HEAD` ومنطقة تحضير؛ كل نسخة موزعة تحمل التاريخ كاملًا وتعمل دون إنترنت.",
      "عملك يعيش في ثلاث مناطق: شجرة العمل والتحضير و`HEAD`؛ و`add` نسخ لحظي إلى التحضير، و`commit` تجميد للتحضير لقطة جديدة.",
      "الفرع مؤشر صغير إلى `Commit` لا نسخة مشروع؛ لهذا التفرع فوري، ولهذا مستودع لكل مشروع تدريبي من اليوم الأول عادة بلا كلفة.",
    ],
    takeawaysEn: [
      "Git stores complete snapshots, not diffs; unchanged files are pointed to, not copied, so snapshots are cheap and restore is direct.",
      "Only four objects: blob content, tree directory with names, commit snapshot with parents and message, tag release marker—all addressed by content hash.",
      "The .git folder is the whole repository: objects, refs, HEAD and index; every distributed copy carries full history and works offline.",
      "Your work lives in three areas: working tree, index and HEAD; add is an instant copy into the index, commit freezes the index as a new snapshot.",
      "A branch is a small pointer to a commit, not a project copy; that is why branching is instant, and why a repository per practice project from day one costs nothing.",
    ],
    glossary: [
      {
        term: "Snapshot",
        definition: {
          ar: "لقطة: حالة المشروع كاملة في لحظة `Commit`، تشير إلى كائنات قائمة للملفات غير المتغيرة بدل نسخها.",
          en: "Snapshot: the project's complete state at a commit, pointing to existing objects for unchanged files instead of copying them.",
        },
      },
      {
        term: "Blob",
        definition: {
          ar: "كائن محتوى ملف خام بلا اسم ولا صلاحيات، معنون ببصمة محتواه؛ الاسم يعيش في الـ`Tree` المشير إليه.",
          en: "A raw file-content object with no name or permissions, addressed by its content hash; the name lives in the tree pointing to it.",
        },
      },
      {
        term: "Tree",
        definition: {
          ar: "كائن مجلد: قائمة أسماء تشير إلى `Blob` أو `Tree` فرعي مع الصلاحيات؛ جذره يمثل لقطة المشروع كلها.",
          en: "A directory object: a list of names pointing to blobs or sub-trees with permissions; its root represents the whole project snapshot.",
        },
      },
      {
        term: "Index / Staging Area",
        definition: {
          ar: "منطقة التحضير: اللقطة القادمة قيد التجميع، نسخ مختارة من ملفاتك كما ستظهر في الـ`Commit` التالي بالضبط.",
          en: "The staging area: the next snapshot under assembly, chosen copies of your files exactly as they will appear in the next commit.",
        },
      },
      {
        term: "HEAD",
        definition: {
          ar: "مؤشر موضعك الحالي، غالبًا اسم الفرع الذي تقف عليه، ومنه يبدأ تتبع التاريخ عبر روابط الأبوة.",
          en: "A pointer to your current position, usually the name of the branch you stand on, from which history tracing via parent links begins.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-mental-model-objects-demo.js
// يحاكي قاعدة كائنات Git القابلة للعنونة بالمحتوى والمناطق الثلاث.
// شغّل بـ: node git-mental-model-objects-demo.js

const crypto = require("crypto");
const hash = (text) =>
  crypto.createHash("sha1").update(text).digest("hex").slice(0, 10);

// قاعدة الكائنات: تجزئة -> كائن. العنونة بالمحتوى تعني أن
// نفس المحتوى يصل دائمًا لنفس العنوان (إزالة تكرار).
const objects = new Map();
function store(type, body) {
  const id = hash(type + " " + body);
  if (!objects.has(id)) objects.set(id, { type, body });
  return id;
}
const blob = (content) => store("blob", content);
const tree = (entries) =>
  store("tree", entries.map((e) => e.name + " " + e.id).join("\\n"));
const commit = (treeId, parent, message) =>
  store("commit", "tree " + treeId + "\\nparent " + parent + "\\n" + message);

// ثلاث مناطق: شجرة العمل (القرص)، الفهرس (اللقطة التالية)، HEAD.
const workingTree = { "index.html": "<h1>v1</h1>", "style.css": "body{}" };
let index = {};
let head = null;

function stage(name) {
  index[name] = blob(workingTree[name]); // add = نسخ فوري للمحتوى
}
function commitIndex(message) {
  const entries = Object.keys(index).sort().map((name) => ({ name, id: index[name] }));
  head = commit(tree(entries), head || "none", message);
  console.log("commit " + head + "  " + message);
  return head;
}

Object.keys(workingTree).forEach(stage);
const first = commitIndex("feat: landing page v1");

// عدّل ملفًا، جهّزه، ثم واصل التعديل: ثلاث نسخ موجودة.
workingTree["index.html"] = "<h1>v2 staged</h1>";
stage("index.html");
workingTree["index.html"] = "<h1>v3 experiment</h1>";
console.log("HEAD blob   :", objects.get(index["style.css"]).body, "(unchanged file, same blob reused)");
console.log("staged blob :", objects.get(index["index.html"]).body);
console.log("working tree:", workingTree["index.html"]);
const second = commitIndex("feat: heading v2");
console.log("committed snapshot contains the STAGED version, not v3.");
console.log("parent link:", objects.get(second).body.split("\\n")[1], "-> first commit", first);
console.log("objects stored:", objects.size, "(snapshots share unchanged blobs)");`,
    quiz: [
      {
        questionAr:
          "مشروع فيه ملف صور كبير لم يتغير عبر مئة `Commit`. كم نسخة من محتواه في قاعدة كائنات `Git`، ولماذا؟",
        questionEn:
          "A project has a large image file unchanged across a hundred commits. How many copies of its content exist in Git's object database, and why?",
        optionsAr: [
          "نسخة واحدة؛ كل لقطة تشير إلى الـ`Blob` نفسه لأن عنوانه بصمة محتواه الثابت",
          "مئة نسخة؛ كل لقطة كاملة تنسخ كل الملفات فيزيائيًا",
          "نسختان؛ الأولى والأخيرة فقط، وما بينهما فروق",
          "لا نسخ؛ `Git` يحفظ اسم الملف فقط ويعيد توليد المحتوى",
        ],
        optionsEn: [
          "One copy; every snapshot points to the same blob because its address is its unchanged content hash",
          "A hundred copies; every complete snapshot physically copies all files",
          "Two copies; only first and last, with diffs between",
          "No copies; Git stores only the file name and regenerates content",
        ],
        answer: 0,
        explanationAr:
          "اللقطات كاملة منطقيًا ورخيصة فيزيائيًا: المحتوى الثابت بصمته ثابتة، فتشير إليه كل اللقطات دون نسخ. هذا هو التوجيه بالمحتوى.",
        explanationEn:
          "Snapshots are complete logically and cheap physically: unchanged content has an unchanged hash, so all snapshots point to it without copying. That is content addressing.",
      },
      {
        questionAr:
          "حضّرت ملفًا بـ`git add` ثم واصلت تحريره، ثم نفّذت `git commit`. ماذا دخل اللقطة؟",
        questionEn:
          "You staged a file with git add, kept editing it, then ran git commit. What entered the snapshot?",
        optionsAr: [
          "أحدث تحرير في المحرر، لأن `add` علّم الملف للحفظ",
          "نسخة الملف لحظة `git add`؛ التحرير اللاحق بقي في شجرة العمل خارج اللقطة",
          "النسختان معًا في `Commit` واحد مدمج",
          "لا شيء؛ `Git` يرفض الالتزام وملف محضّر ومعدّل معًا",
        ],
        optionsEn: [
          "The editor's latest edit, because add marked the file for saving",
          "The file's version at the moment of git add; the later edit stayed in the working tree outside the snapshot",
          "Both versions together in one merged commit",
          "Nothing; Git refuses to commit when a file is both staged and modified",
        ],
        answer: 1,
        explanationAr:
          "`add` نسخ لحظي للمحتوى إلى منطقة التحضير، والـ`Commit` يجمّد التحضير. التحرير بعد التحضير نسخة ثالثة في شجرة العمل تنتظر قرارك.",
        explanationEn:
          "Add is an instant content copy into the index, and commit freezes the index. Editing after staging is a third version in the working tree awaiting your decision.",
      },
      {
        questionAr:
          "زميل نسخ مجلد المشروع دون مجلد `.git` وأرسله إليك قائلًا «هذا المستودع كاملًا». ما الذي ينقصك فعلًا؟",
        questionEn:
          "A colleague copied the project folder without the .git folder and sent it saying 'this is the complete repository'. What are you actually missing?",
        optionsAr: [
          "لا شيء مهم؛ الملفات الحالية هي المستودع",
          "إعدادات المحرر فقط",
          "التاريخ كله: الكائنات والفروع والمراجع ومنطقة التحضير؛ لديك ملفات عارية بلا أي لقطات سابقة",
          "ملفات الصور فقط لأنها مخزنة في `.git`",
        ],
        optionsEn: [
          "Nothing important; the current files are the repository",
          "Only editor settings",
          "The entire history: objects, branches, refs and index; you have bare files with no past snapshots",
          "Only image files, because they are stored in .git",
        ],
        answer: 2,
        explanationAr:
          "مجلد `.git` هو المستودع نفسه. بدونه لا تاريخ ولا فروع ولا إمكانية تراجع أو مقارنة؛ مجرد نسخة ملفات لحظية كأي نسخ يدوي قديم.",
        explanationEn:
          "The .git folder is the repository itself. Without it there is no history, no branches, no retreat or comparison; just a momentary file copy like any old manual copy.",
      },
      {
        questionAr:
          "لماذا إنشاء فرع في مشروع ضخم بملايين الأسطر عملية فورية في `Git`؟",
        questionEn:
          "Why is creating a branch in a huge project of millions of lines an instant operation in Git?",
        optionsAr: [
          "لأن `Git` يضغط المشروع كله عند إنشاء الفرع",
          "لأن الفرع يُنشأ على الخادم لا على جهازك",
          "لأن الملفات الكبيرة تُستثنى من الفروع تلقائيًا",
          "لأن الفرع مؤشر صغير إلى `Commit` قائم، لا نسخة من الملفات؛ إنشاؤه كتابة بصمة واحدة في ملف مرجع",
        ],
        optionsEn: [
          "Because Git compresses the whole project when creating a branch",
          "Because the branch is created on the server, not your machine",
          "Because large files are automatically excluded from branches",
          "Because a branch is a small pointer to an existing commit, not a copy of files; creating it writes one hash into a ref file",
        ],
        answer: 3,
        explanationAr:
          "الفرع مرجع من بايتات قليلة يشير إلى لقطة موجودة أصلًا في قاعدة الكائنات. لا نسخ ولا ضغط؛ لهذا التفرع والتبديل رخيصان دائمًا.",
        explanationEn:
          "A branch is a few-byte reference pointing to a snapshot already in the object database. No copying or compression; that is why branching and switching are always cheap.",
      },
    ],
  },
  {
    slug: "git-setup-first-repo",
    titleAr:
      "إعداد `Git` وأول مستودع: الهوية، و`init` مقابل `clone`، وحرفة `.gitignore`، و`README`، ونظافة أول `Commit`",
    titleEn:
      "Git setup and your first repository: identity, init vs clone, .gitignore craft, README, and first-commit hygiene",
    summaryAr:
      "بعد النموذج الذهني نضع الأداة على جهازك ونولّد أول مستودع نظيف. نثبّت `Git` ونتحقق من إصداره، ونضبط هوية المؤلف (`user.name` و`user.email`) على المستوى العام (`--global`) مع فهم مستويات الإعداد الثلاثة ومتى تتجاوزها محليًا، ونضبط الفرع الافتراضي ومحرر الرسائل ونهايات الأسطر بما يناسب نظامك. ثم قرار البداية: `git init` لمشروع جديد أو قائم على جهازك، مقابل `git clone` لنسخ مستودع موجود بتاريخه كاملًا، والفرق الجوهري بينهما في المراجع والريموت (`Remote`). ونبني حرفة `.gitignore` قبل أول `Commit` لا بعده: استبعاد التبعيات ونواتج البناء والأسرار وملفات النظام بأنماط دقيقة، مع فهم أن التجاهل لا يمحو ما التُزم سابقًا. ونكتب `README` يقدّم المشروع بصدق، وننفّذ أول `Commit` بنظافة: مراجعة `status`، وتحضير مقصود، ورسالة تصف لماذا. أول مستودع نظيف عادة تُنسخ في كل دورة لاحقة.",
    summaryEn:
      "After the mental model we put the tool on your machine and birth a first clean repository. We install Git and verify its version, set author identity (user.name and user.email) globally while understanding the three configuration levels and when to override locally, and configure the default branch, message editor and line endings for your system. Then the starting decision: git init for a new or existing local project, versus git clone to copy an existing repository with its full history, and the essential difference in refs and remotes. We build .gitignore craft before the first commit, not after: excluding dependencies, build output, secrets and OS files with precise patterns, understanding that ignoring does not erase what was already committed. We write a README that presents the project honestly, and execute a first commit cleanly: reviewing status, staging deliberately, and a message explaining why. A clean first repository is a habit copied into every later course.",
    duration: "130 دقيقة",
    source:
      "https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup",
    prerequisitesAr: [
      "درس النموذج الذهني السابق: تعرف اللقطات والمناطق الثلاث ومجلد `.git`، فهذا الدرس يبني أول مستودع على ذلك الفهم.",
      "مشروع صغير قائم أو فكرة صفحة من دورات `HTML`/`CSS`/`JavaScript` لتكون مادة أول مستودع حقيقي لا مثالًا فارغًا.",
      "صلاحية تثبيت برامج على جهازك وطرفية تعمل؛ لا حساب `GitHub` مطلوب بعد في هذه الوحدة المحلية.",
    ],
    prerequisitesEn: [
      "The previous mental-model lesson: you know snapshots, the three areas and the .git folder; this lesson builds a first repository on that understanding.",
      "A small existing project or a page idea from the HTML/CSS/JavaScript courses, to be the material of a real first repository, not an empty example.",
      "Permission to install software on your machine and a working terminal; no GitHub account required yet in this local unit.",
    ],
    objectivesAr: [
      "تثبيت `Git` والتحقق من إصداره، وضبط الهوية والفرع الافتراضي والمحرر على المستوى العام بوعي بمستويات الإعداد.",
      "الحكم بين `git init` و`git clone` بحسب مصدر المشروع، وفهم ما يجلبه كل منهما من تاريخ ومراجع وريموت.",
      "كتابة `.gitignore` دقيق قبل أول `Commit`: تبعيات ونواتج بناء وأسرار وملفات نظام، بأنماط لا تبتلع ملفات مشروعة.",
      "كتابة `README` صادق يجيب: ما المشروع، وكيف يُشغَّل، وما حالته، دون مبالغة تسويقية.",
      "تنفيذ أول `Commit` بنظافة مهنية: مراجعة `status`، وتحضير مقصود ملفًا ملفًا، ورسالة تصف القصد لا قائمة ملفات.",
    ],
    objectivesEn: [
      "Install Git and verify its version, and set identity, default branch and editor globally with awareness of configuration levels.",
      "Decide between git init and git clone by project origin, understanding what each brings in history, refs and remotes.",
      "Write a precise .gitignore before the first commit: dependencies, build output, secrets and OS files, with patterns that do not swallow legitimate files.",
      "Write an honest README answering what the project is, how to run it, and its status, without marketing exaggeration.",
      "Execute a first commit with professional hygiene: reviewing status, staging deliberately file by file, and a message describing intent, not a file list.",
    ],
    explanationAr: [
      "تثبيت `Git` خطوة واحدة على كل نظام — مدير حزم على `Linux`، ومثبّت رسمي أو `Homebrew` على `macOS`، ومثبّت `git-scm.com` على `Windows` الذي يجلب معه `Git Bash` — ثم التحقق بـ`git --version` لأن إصدارك يحدد ما هو متاح من أوامر حديثة مثل `switch` و`restore`. أول إعداد إلزامي هو الهوية: كل `Commit` يحمل اسم مؤلف وبريده مختومين داخل الكائن نفسه إلى الأبد، فاضبط `user.name` و`user.email` مرة واحدة بـ`--global` ليُكتبا في ملف إعدادك الشخصي ويُستخدما في كل مستودعاتك. مستويات الإعداد ثلاثة تتجاوز بعضها: نظامي (`--system`) لكل المستخدمين، وعام (`--global`) لك، ومحلي داخل `.git/config` لهذا المستودع وحده — والأخير هو الحل حين تعمل على مشروع عميل بهوية مختلفة أو بريد شركة، دون لمس إعدادك العام. خطأ الهوية لا يمنع الالتزام لكنه يلوث التاريخ باسم «unknown» أو بريد شخصي في مشروع عمل، وإصلاحه لاحقًا إعادة كتابة تاريخ مؤلمة؛ اضبطه قبل أول `Commit` في حياتك.",
      "قرار البداية سؤال واحد: هل للمشروع تاريخ موجود في مكان آخر؟ إن كان جديدًا أو ملفات على جهازك بلا تاريخ، فـ`git init` داخل مجلده يخلق `.git` فارغًا وفرعًا أوليًا تنتظر أول لقطة، دون لمس ملفاتك. وإن كان مستودعًا قائمًا — مشروع فريق، أو مكتبة تريد دراستها، أو نسختك على `GitHub` لاحقًا — فـ`git clone` ينسخ قاعدة الكائنات كلها بتاريخها، ويضبط ريموتًا (`Remote`) اسمه `origin` يشير إلى المصدر، ويستخرج أحدث لقطة إلى شجرة عملك جاهزة. الفرق الجوهري: `init` يبدأ تاريخًا من الصفر بلا أي ريموت، و`clone` يرث تاريخًا وعلاقة بمصدر. خطأ شائع: تنزيل ملف `ZIP` من مستودع ثم `init` فوقه، فتخسر التاريخ والعلاقة بالمصدر وتفقد القدرة على جلب التحديثات؛ إن وُجد مستودع فاستنسخه. واضبط أيضًا `init.defaultBranch` على `main` ليبدأ كل مستودع جديد بالاسم الحديث المتعارف عليه بدل `master` القديم.",
      "قبل أول `Commit` تأتي حرفة `.gitignore`، لأن ما يدخل التاريخ يصعب إخراجه: حذفه لاحقًا يبقيه في اللقطات القديمة، وسرٌّ تسرّب في لقطة واحدة تسرّب إلى الأبد عمليًا. الملف قائمة أنماط لملفات لا تُتتبّع: مجلدات التبعيات (`node_modules/`) لأنها تُستعاد بأمر تثبيت، ونواتج البناء (`dist/` و`build/`) لأنها تُولّد من المصدر، وملفات البيئة والأسرار (`.env`) لأنها لا تخص التاريخ أصلًا، وملفات نظام التشغيل والمحرر (`.DS_Store` و`.idea/`). الأنماط لغة صغيرة: شرطة مائلة أخيرة تعني مجلدًا، ونجمة تعني أي أحرف، وعلامة تعجب تنفي نمطًا سابقًا لاستثناء ملف، وشرطة بادئة تثبّت النمط في الجذر. القاعدة الذهبية: **كل ما يُولّد من شيء آخر ملتزم لا يُلتزم**؛ التزم المصدر ووصفة التوليد (`package.json`) واترك الناتج. وافهم الحد: `.gitignore` يمنع تتبع ملفات جديدة فقط، فملف التُزم قبل تجاهله يبقى متتبعًا حتى تزيله من التحضير صراحة بـ`git rm --cached`.",
      "أخيرًا وجه المشروع وأول لقطة. ملف `README.md` في الجذر هو ما يقرأه كل قادم — زميل، أو مراجع، أو أنت بعد ستة أشهر — فاكتب فيه بصدق: ما المشروع في سطرين، وكيف يُثبّت ويُشغّل بأوامر منسوخة تعمل فعلًا، وما حالته الحالية وحدوده المعروفة. مشروع تدريبي صغير يستحق `README` صغيرًا صادقًا لا صفحة تسويقية منسوخة. ثم أول `Commit` بنظافة: `git status` لترى كل ما هو غير متتبع، وتحضير مقصود — ملفات المصدر و`.gitignore` و`README` — لا `git add .` الأعمى قبل أن تعرف ما في المجلد، ثم مراجعة `git diff --staged`، ثم رسالة تصف قصد اللقطة مثل «feat: initial landing page structure» لا «first commit» الفارغة ولا قائمة أسماء ملفات يراها القارئ بنفسه. هذه الطقوس الخمس دقائق هي الفرق بين مستودع يُبنى عليه ومستودع يُعتذر عنه.",
    ],
    explanationEn: [
      "Installing Git is one step per system—a package manager on Linux, the official installer or Homebrew on macOS, and the git-scm.com installer on Windows which brings Git Bash—then verifying with git --version because your version determines which modern commands like switch and restore exist. The first mandatory setup is identity: every commit carries an author name and email sealed inside the object forever, so set user.name and user.email once with --global to write them into your personal config for all your repositories. Configuration has three overriding levels: system (--system) for all users, global (--global) for you, and local inside .git/config for this repository alone—and the last is the answer when working on a client project with a different identity or company email, without touching your global setup. A wrong identity does not block committing but pollutes history with 'unknown' or a personal email in a work project, and fixing it later means painful history rewriting; set it before the first commit of your life.",
      "The starting decision is one question: does the project have existing history somewhere? If it is new or files on your machine without history, git init inside its folder creates an empty .git and an initial branch awaiting a first snapshot, without touching your files. If it is an existing repository—a team project, a library you want to study, or your GitHub copy later—git clone copies the entire object database with its history, configures a remote named origin pointing at the source, and checks out the latest snapshot into your working tree ready to use. The essential difference: init starts history from zero with no remote, clone inherits history and a relationship to a source. A common error: downloading a ZIP from a repository then running init over it, losing history and the source relationship and the ability to fetch updates; if a repository exists, clone it. Also set init.defaultBranch to main so every new repository starts with the modern conventional name instead of the old master.",
      "Before the first commit comes .gitignore craft, because what enters history is hard to remove: deleting it later leaves it in old snapshots, and a secret leaked in one snapshot is leaked practically forever. The file lists patterns for untracked files: dependency folders (node_modules/) because they are restored by an install command, build output (dist/, build/) because it is generated from source, environment and secret files (.env) because they never belong in history, and OS/editor files (.DS_Store, .idea/). Patterns are a small language: a trailing slash means a directory, an asterisk means any characters, an exclamation negates an earlier pattern to except a file, and a leading slash anchors the pattern at the root. The golden rule: **whatever is generated from something else committed is not committed**; commit the source and the generation recipe (package.json) and leave the output. Understand the limit: .gitignore only prevents tracking new files; a file committed before being ignored stays tracked until you explicitly remove it from the index with git rm --cached.",
      "Finally, the project's face and first snapshot. README.md at the root is what every arrival reads—a teammate, a reviewer, or you in six months—so write honestly: what the project is in two lines, how to install and run it with copyable commands that actually work, and its current status and known limits. A small practice project deserves a small honest README, not a copied marketing page. Then a clean first commit: git status to see everything untracked, deliberate staging—source files, .gitignore and README—not a blind git add . before you know what is in the folder, then reviewing git diff --staged, then a message describing the snapshot's intent like 'feat: initial landing page structure', not an empty 'first commit' nor a list of file names the reader can see themselves. These five-minute rituals are the difference between a repository built upon and one apologized for.",
    ],
    sections: [
      {
        title: {
          ar: "الهوية ومستويات الإعداد: اختم لقطاتك باسمك الصحيح من أول مرة",
          en: "Identity and configuration levels: seal your snapshots with the right name from the first time",
        },
        paragraphs: {
          ar: [
            "الإعداد العام يُكتب مرة ويخدم كل مستودعاتك، لكن اعرف أين يعيش كل مستوى لتتجاوزه بوعي. ‏`git config --list --show-origin` يعرض كل إعداد وملفه المصدر، فترى بنفسك أن العام من ملف بيتك والمحلي من `.git/config`. اضبط مع الهوية: الفرع الافتراضي `main`، ومحرر رسائل تعرفه فعلًا بدل محرر يفاجئك في منتصف عملية، و`core.autocrlf` بحسب نظامك حتى لا تتحول نهايات الأسطر بين `Windows` و`Linux` إلى فروق وهمية في كل ملف. وعلى `Windows` خاصة، اختيار نهايات الأسطر عند التثبيت قرار يطاردك في كل مراجعة إن أخطأته؛ القاعدة الحديثة ترك الملفات بنهايات `LF` في المستودع وتحويلها محليًا فقط عند الحاجة.",
            "حين تعمل على مشروع عميل أو شركة بهوية مختلفة، لا تغيّر إعدادك العام ذهابًا وإيابًا؛ اضبط الهوية محليًا داخل ذلك المستودع وحده فيتجاوز العام تلقائيًا، وتحقق بـ`git config user.email` داخل المجلد قبل أول `Commit` هناك. وتذكّر أن البريد في الـ`Commit` علني لكل من يصل إلى المستودع، فاستخدم بريدًا تقبل ظهوره في التاريخ، ولاحقًا على `GitHub` تستطيع استخدام بريد `noreply` الخاص بالمنصة إن أردت إخفاء بريدك الحقيقي مع بقاء مساهماتك منسوبة لحسابك. الهوية ليست إجراء شكليًا؛ هي توقيع كل لقطة ستصنعها في مسيرتك.",
          ],
          en: [
            "Global configuration is written once and serves all your repositories, but know where each level lives so you can override consciously. git config --list --show-origin displays every setting with its source file, so you see yourself that global comes from your home file and local from .git/config. Alongside identity set: the default branch main, a message editor you actually know instead of one surprising you mid-operation, and core.autocrlf for your system so line endings between Windows and Linux do not become phantom diffs in every file. On Windows especially, the line-ending choice at install haunts every review if wrong; the modern rule is keeping LF endings in the repository and converting locally only when needed.",
            "When working on a client or company project with a different identity, do not flip your global config back and forth; set identity locally inside that repository alone so it overrides global automatically, and verify with git config user.email inside the folder before the first commit there. Remember the email in a commit is public to everyone reaching the repository, so use an address you accept appearing in history; later on GitHub you can use the platform's noreply email to hide your real address while contributions still attribute to your account. Identity is not a formality; it is the signature on every snapshot of your career.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global core.editor "code --wait"   # محرر تعرفه
git config --list --show-origin | head -20      # أين يعيش كل إعداد
# داخل مستودع عميل واحد فقط، تجاوز الهوية محليًا:
# git config user.email "you@client-company.example"
git config user.email   # القيمة الفعالة هنا: المحلي يفوز على العام`,
          explanation: {
            ar: "هوية وفرع افتراضي ومحرر على المستوى العام مرة واحدة، وتجاوز محلي عند الحاجة، مع إثبات مصدر كل إعداد بدل التخمين.",
            en: "Identity, default branch and editor set globally once, local override when needed, with each setting's origin proven instead of guessed.",
          },
          expectedOutput:
            "git config user.email prints the effective address for the current repository; --show-origin lists the file each value came from.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الهوية تُختم داخل الكائن إلى الأبد",
            en: "Warning: identity is sealed inside the object forever",
          },
          body: {
            ar: "اسم المؤلف وبريده جزء من محتوى الـ`Commit` وبصمته؛ تغيير إعدادك لاحقًا لا يصلح اللقطات القديمة. اضبط الهوية قبل أول `Commit`، وتحقق منها عند دخول أي مستودع عمل جديد.",
            en: "Author name and email are part of the commit's content and hash; changing your config later does not fix old snapshots. Set identity before the first commit, and verify it when entering any new work repository.",
          },
        },
      },
      {
        title: {
          ar: "`init` مقابل `clone`: هل للمشروع تاريخ في مكان آخر؟",
          en: "init vs clone: does the project have history somewhere else?",
        },
        paragraphs: {
          ar: [
            "المقارنة عملية بحتة. ‏`git init` في مجلد مشروعك القائم لا يلمس ملفاتك؛ يخلق `.git` ويعلن أن التاريخ يبدأ الآن من لقطتك الأولى، بلا ريموت وبلا أي علاقة بأحد. تستطيع لاحقًا إضافة ريموت ودفع تاريخك إلى `GitHub` كما سنفعل في الوحدات التالية، فيصبح مستودعك المحلي أصلًا له نسخ. أما `git clone <url>` فيبني مجلدًا جديدًا فيه قاعدة الكائنات كاملة، وريموت `origin` مضبوط، وفرع محلي يتتبع فرع المصدر، وشجرة عمل مستخرجة من أحدث لقطة؛ تبدأ العمل فورًا وتجلب التحديثات بأمر واحد. القاعدة: مشروع يولد عندك فـ`init`، ومشروع موجود عند غيرك أو عندك في مكان آخر فـ`clone`، ولا ثالث لهما.",
            "أخطاء البداية الشهيرة ثلاثة. تنزيل `ZIP` ثم `init` فوقه يقطعك عن التاريخ والتحديثات. وتنفيذ `init` في مجلد أب ضخم — مجلد البيت نفسه أو مجلد مشاريعك كلها — يجعل مستودعًا عملاقًا يبتلع كل شيء تحته بما فيه مستودعات أخرى؛ المستودع حدوده مجلد مشروع واحد. و`clone` داخل مستودع قائم يخلق مستودعًا متداخلًا يربك الأدوات والبشر. قبل أي بداية اسأل: أين حدود هذا المشروع بالضبط، وهل له تاريخ؟ إجابتان تحددان الأمر والمجلد، وكل ما بعدها تفاصيل.",
          ],
          en: [
            "The comparison is purely practical. git init in your existing project folder touches none of your files; it creates .git and declares history starts now from your first snapshot, with no remote and no relationship to anyone. Later you can add a remote and push your history to GitHub as we will in later units, making your local repository an origin with copies. git clone <url> builds a new folder with the complete object database, an origin remote configured, a local branch tracking the source branch, and a working tree checked out from the latest snapshot; you start work immediately and fetch updates with one command. The rule: a project born with you gets init, a project existing elsewhere—yours or others'—gets clone, and there is no third way.",
            "Three famous starting errors. Downloading a ZIP then init over it cuts you off from history and updates. Running init in a huge parent folder—your home folder itself or your all-projects folder—creates a giant repository swallowing everything beneath it including other repositories; a repository's boundary is one project folder. And cloning inside an existing repository creates a nested repository confusing tools and humans. Before any start ask: where exactly are this project's boundaries, and does it have history? Two answers determine the command and folder; everything after is detail.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# حالة A: مشروع وُلد هنا (ملفات محلية جديدة أو موجودة)
cd ~/projects/landing-page
git init
git status            # ملفات غير متتبعة، بلا التزامات بعد، فرع main

# حالة B: مشروع موجود أصلًا في مكان ما بسجل
cd ~/projects
git clone https://github.com/example/some-library.git
cd some-library
git remote -v         # origin يشير للمصدر
git log --oneline -3  # السجل الكامل وصل مع الاستنساخ`,
          explanation: {
            ar: "بدايتان مختلفتان جوهريًا: `init` تاريخ يبدأ عندك بلا ريموت، و`clone` تاريخ موروث كامل مع ريموت `origin` جاهز للتزامن.",
            en: "Two essentially different starts: init begins history with you and no remote; clone inherits full history with an origin remote ready to synchronize.",
          },
          expectedOutput:
            "After init, status shows untracked files and no commits; after clone, log shows existing history and remote -v shows origin fetch/push URLs.",
        },
        table: {
          title: {
            ar: "جدول قرار: `init` أم `clone` أم لا شيء؟",
            en: "Decision table: init, clone, or neither?",
          },
          headers: {
            ar: ["الحالة", "الأمر الصحيح", "ما تحصل عليه", "الخطأ الشائع"],
            en: [
              "Situation",
              "Correct command",
              "What you get",
              "Common mistake",
            ],
          },
          rows: [
            {
              cellsAr: [
                "مشروع جديد تكتبه من الصفر",
                "`git init` في مجلده",
                "تاريخ يبدأ بلقطتك الأولى، بلا ريموت",
                "انتظار اكتمال المشروع قبل بدء التاريخ",
              ],
              cellsEn: [
                "New project you write from zero",
                "git init in its folder",
                "History starting at your first snapshot, no remote",
                "Waiting for project completion before starting history",
              ],
            },
            {
              cellsAr: [
                "ملفات قائمة عندك بلا تاريخ",
                "`git init` في مجلدها",
                "ملفاتك كما هي، والتاريخ من الآن",
                "`init` في المجلد الأب فيبتلع مشاريع أخرى",
              ],
              cellsEn: [
                "Existing local files, no history",
                "git init in their folder",
                "Your files untouched, history from now",
                "init in the parent folder swallowing other projects",
              ],
            },
            {
              cellsAr: [
                "مستودع فريق أو مكتبة موجودة",
                "`git clone <url>`",
                "التاريخ كاملًا وريموت `origin` وفرع متتبع",
                "تنزيل `ZIP` ثم `init` وقطع العلاقة بالمصدر",
              ],
              cellsEn: [
                "Existing team repo or library",
                "git clone <url>",
                "Full history, origin remote, tracking branch",
                "Downloading a ZIP then init, severing the source link",
              ],
            },
            {
              cellsAr: [
                "مجلد داخل مستودع قائم",
                "لا شيء؛ أنت داخل مستودع أصلًا",
                "ملفاتك جزء من تاريخ المستودع الأب",
                "`init` متداخل يخلق مستودعًا داخل مستودع",
              ],
              cellsEn: [
                "Folder inside an existing repository",
                "Neither; you are already in a repo",
                "Your files belong to the parent repo's history",
                "Nested init creating a repo inside a repo",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق أين تقف قبل أي أمر بداية",
            en: "Tip: verify where you stand before any starting command",
          },
          body: {
            ar: "أمر `git status` في أي مجلد يخبرك فورًا: داخل مستودع أم لا، وعلى أي فرع. عادة ثانيتين تمنع مستودعات متداخلة وعملاقة يصعب فكها لاحقًا.",
            en: "git status in any folder tells you instantly whether you are inside a repository and on which branch. A two-second habit preventing nested and giant repositories that are hard to untangle later.",
          },
        },
      },
      {
        title: {
          ar: "حرفة `.gitignore` وأول `Commit` نظيف مع `README` صادق",
          en: ".gitignore craft and a clean first commit with an honest README",
        },
        paragraphs: {
          ar: [
            "اكتب `.gitignore` قبل تحضير أي شيء، وابدأ من قوالب جاهزة لنوع مشروعك — قوالب `GitHub` الرسمية لكل لغة وإطار — ثم خصّصها بدل اختراعها من الصفر ونسيان نمط مهم. راجع الأنماط بعين القاعدة الذهبية: تبعيات تُثبّت، ونواتج تُبنى، وأسرار لا تُشارك، وملفات نظام ومحرر شخصية. واحذر الأنماط الفضفاضة: نمط مثل `*.log` معقول، أما `*` مع استثناءات فمصيدة تنسى ملفات مشروعة بصمت، ونمط `config` العاري قد يبتلع ملف إعداد مشروعًا في مجلد فرعي. اختبر تجاهلك بـ`git status` وبـ`git check-ignore -v <file>` الذي يخبرك أي سطر تجاهل ملفًا بعينه، قبل أول `Commit` لا بعد اكتشاف تسرب.",
            "ثم طقوس أول لقطة: `README.md` صادق قصير، و`git status` لقراءة المشهد كاملًا، وتحضير مقصود بالاسم، ومراجعة `git diff --staged`، ورسالة قصد واضحة. لاحظ أن `.gitignore` و`README` نفسهما يُلتزمان؛ هما جزء من عقد المشروع مع كل قادم. وبعد الالتزام اعرض `git log --stat` لترى لقطتك الأولى وملفاتها، وتأكد أن لا `node_modules` ولا `.env` تسللا. إن تسلل شيء، فالآن — قبل أي دفع أو مشاركة — هو وقت الإصلاح الرخيص: إزالة من التاريخ المحلي وإعادة التزام، بينما بعد النشر يصبح السر المنشور سرًا محروقًا يجب تدويره لا مجرد حذفه.",
          ],
          en: [
            "Write .gitignore before staging anything, starting from ready templates for your project type—GitHub's official templates per language and framework—then customize instead of inventing from zero and forgetting an important pattern. Review patterns with the golden rule's eye: dependencies install, outputs build, secrets never share, OS and editor files are personal. Beware loose patterns: *.log is reasonable, but * with exceptions is a trap silently forgetting legitimate files, and a bare config pattern may swallow a legitimate config file in a subfolder. Test your ignoring with git status and git check-ignore -v <file>, which tells you which line ignored a given file, before the first commit, not after discovering a leak.",
            "Then the first-snapshot ritual: a short honest README.md, git status to read the whole scene, deliberate staging by name, reviewing git diff --staged, and a clear intent message. Note .gitignore and README themselves are committed; they are part of the project's contract with every arrival. After committing, show git log --stat to see your first snapshot and its files, confirming no node_modules or .env slipped in. If something slipped, now—before any push or sharing—is the cheap repair time: remove from local history and recommit, whereas after publishing, a published secret is a burned secret to rotate, not merely delete.",
          ],
        },
        code: {
          language: "bash",
          snippet: `cat > .gitignore <<'EOF'
# اعتماديات ومخرجات بناء: تُولَّد من جديد، أبدًا تُتلتزم
node_modules/
dist/
build/
# أسرار وبيئة محلية
.env
.env.local
# ضجيج نظام تشغيل ومحرر
.DS_Store
.idea/
*.log
EOF
cat > README.md <<'EOF'
# Landing Page
A practice landing page from the HTML/CSS course.
## Run
Open index.html in a browser. No build step.
## Status
Learning project; layout complete, form is decorative.
EOF
git status
git check-ignore -v .env        # يثبت أي نمط يتجاهله
git add .gitignore README.md index.html style.css
git diff --staged --stat        # راجع بالضبط ما يدخل السجل
git commit -m "feat: initial landing page structure"
git log --stat -1`,
          explanation: {
            ar: "تجاهل مكتوب ومختبَر قبل التحضير، و`README` صادق، وتحضير بالاسم ومراجعة قبل أول لقطة؛ نظافة تُنسخ في كل مشروع لاحق.",
            en: "Ignoring written and tested before staging, an honest README, staging by name and review before the first snapshot; hygiene copied into every later project.",
          },
          expectedOutput:
            "check-ignore names the .env line; the commit contains only the four intended files, with no dependencies or secrets.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: السر الملتزم مرة واحدة سر محروق بعد النشر",
            en: "Security: a secret committed once is burned after publishing",
          },
          body: {
            ar: "حذف `.env` في `Commit` لاحق لا يمحوه من اللقطات السابقة؛ كل من يستنسخ المستودع يقرأ التاريخ كله. الوقاية بـ`.gitignore` قبل أول تحضير، وإن تسرّب سر منشور فدوّره فورًا عند مزوّده ولا تكتفِ بحذفه.",
            en: "Deleting .env in a later commit does not erase it from earlier snapshots; anyone cloning reads the whole history. Prevention is .gitignore before first staging, and if a published secret leaks, rotate it at its provider immediately, do not merely delete it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "`git add .` الأعمى في أول `Commit`",
          en: "Blind git add . in the first commit",
        },
        body: {
          ar: "قبل أن تعرف محتويات المجلد كلها، التحضير الشامل قد يبتلع أسرارًا ونواتج بناء وملفات شخصية في لقطة يصعب تنظيفها بعد النشر. حضّر بالاسم وراجع `status` و`diff --staged` حتى تصبح `.gitignore` موثوقة ومختبَرة.",
          en: "Before you know the folder's full contents, blanket staging can swallow secrets, build output and personal files into a snapshot hard to clean after publishing. Stage by name and review status and diff --staged until .gitignore is trusted and tested.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ظن أن `.gitignore` يمحو ما التُزم سابقًا",
          en: "Thinking .gitignore erases what was already committed",
        },
        body: {
          ar: "التجاهل يمنع تتبع ملفات جديدة فقط؛ ملف ملتزم يبقى متتبعًا وتظهر تعديلاته رغم إضافته إلى `.gitignore`. الحل `git rm --cached <file>` لإخراجه من التحضير مع بقائه على القرص، والتزام ذلك الإخراج.",
          en: "Ignoring only prevents tracking new files; a committed file stays tracked and its edits keep appearing despite being added to .gitignore. The fix is git rm --cached <file> to remove it from the index while keeping it on disk, then committing that removal.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "هوية خاطئة أو بريد شخصي في مستودع عمل",
          en: "Wrong identity or personal email in a work repository",
        },
        body: {
          ar: "الهوية تُختم في كل `Commit` وعلنية لمن يصل للمستودع. تحقق بـ`git config user.email` عند دخول مستودع جديد، واضبط تجاوزًا محليًا لهوية العمل بدل تلويث التاريخ أو كشف بريدك الشخصي.",
          en: "Identity is sealed in every commit and public to whoever reaches the repository. Verify with git config user.email when entering a new repository, and set a local override for work identity instead of polluting history or exposing your personal email.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أول مستودع نظيف لمشروعك التدريبي",
          en: "Exercise 1: a clean first repository for your practice project",
        },
        prompt: {
          ar: "خذ مشروعًا صغيرًا من دورات الأساسيات وحوّله إلى مستودع نظيف: هوية مضبوطة، و`.gitignore` مناسب لنوعه، و`README` صادق، وأول `Commit` مراجَع ملفًا ملفًا.",
          en: "Take a small project from the basics courses and turn it into a clean repository: identity set, a .gitignore fit for its type, an honest README, and a first commit reviewed file by file.",
        },
        requirements: {
          ar: [
            "تحقق من الهوية الفعالة داخل المجلد قبل أول `Commit` واعرض مصدرها بـ`--show-origin`.",
            "`.gitignore` يغطي التبعيات والنواتج والأسرار وملفات النظام، ومختبَر بـ`check-ignore` على ملف سرّي وهمي.",
            "أول `Commit` يحوي المصدر و`.gitignore` و`README` فقط، مثبتًا بـ`git log --stat -1`، ورسالته تصف القصد.",
          ],
          en: [
            "Verify the effective identity inside the folder before the first commit and show its origin with --show-origin.",
            ".gitignore covers dependencies, output, secrets and OS files, tested with check-ignore on a dummy secret file.",
            "The first commit contains only source, .gitignore and README, proven by git log --stat -1, with an intent-describing message.",
          ],
        },
        hint: {
          ar: "ابدأ من قالب `.gitignore` رسمي لنوع مشروعك ثم احذف ما لا ينطبق؛ البدء من قالب يمنع نسيان أنماط لا تعرفها بعد.",
          en: "Start from an official .gitignore template for your project type and delete what does not apply; starting from a template prevents forgetting patterns you do not know yet.",
        },
        solution: {
          language: "bash",
          code: `cd ~/projects/landing-page
git init
git config user.email
git config --list --show-origin | grep user
printf "node_modules/\\ndist/\\n.env\\n.DS_Store\\n*.log\\n" > .gitignore
echo "SECRET=dummy" > .env
git check-ignore -v .env     # .gitignore:3:.env  .env
printf "# Landing Page\\nPractice page. Open index.html to run.\\n" > README.md
git status                   # .env يجب ألا يظهر غير متتبع
git add .gitignore README.md index.html style.css
git diff --staged --stat
git commit -m "feat: initial landing page structure"
git log --stat -1            # بالضبط الملفات المقصودة`,
          explanation: {
            ar: "هوية موثقة المصدر، وتجاهل مختبَر قبل التحضير فلا يظهر السر في `status` أصلًا، ولقطة أولى نظيفة مثبتة بالإحصاء.",
            en: "Identity with proven origin, ignoring tested before staging so the secret never appears in status, and a clean first snapshot proven by stat.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إخراج ملف ملتزم بالخطأ من التتبع",
          en: "Exercise 2: untracking a file committed by mistake",
        },
        prompt: {
          ar: "في مستودع تدريبي، التزم ملف `debug.log` عمدًا، ثم أضفه إلى `.gitignore` ولاحظ أنه ما زال متتبعًا، ثم أخرجه من التتبع دون حذفه من القرص والتزم الإخراج.",
          en: "In a practice repository, deliberately commit a debug.log file, then add it to .gitignore and observe it is still tracked, then untrack it without deleting it from disk and commit the removal.",
        },
        requirements: {
          ar: [
            "أثبت بعد إضافة النمط أن تعديل `debug.log` ما زال يظهر في `git status` رغم التجاهل.",
            "استخدم `git rm --cached` لا الحذف العادي، وأثبت بقاء الملف على القرص بعدها.",
            "بعد التزام الإخراج، عدّل الملف وأثبت أن `git status` صامت عنه تمامًا.",
          ],
          en: [
            "Prove that after adding the pattern, editing debug.log still appears in git status despite the ignore rule.",
            "Use git rm --cached, not plain deletion, and prove the file remains on disk afterwards.",
            "After committing the removal, edit the file and prove git status is completely silent about it.",
          ],
        },
        hint: {
          ar: "خيار `--cached` يعني: أخرج من منطقة التحضير والتاريخ القادم فقط، واترك نسخة شجرة العمل وشأنها.",
          en: "The --cached option means: remove from the index and future history only, and leave the working-tree copy alone.",
        },
        solution: {
          language: "bash",
          code: `echo "run 1" > debug.log
git add debug.log && git commit -m "chore: add debug log by mistake"
echo "*.log" >> .gitignore
echo "run 2" >> debug.log
git status              # ما زال معدَّلًا: التجاهل لا يلغي التتبع
git rm --cached debug.log
ls debug.log            # ما زال على القرص
git add .gitignore
git commit -m "chore: stop tracking debug logs"
echo "run 3" >> debug.log
git status              # صامت عن debug.log: الآن متجاهَل حقًا`,
          explanation: {
            ar: "التجاهل وحده لا يكفي لملف ملتزم؛ الإخراج من التحضير بـ`--cached` مع التزام الإخراج هو ما يجعل النمط يعمل من الآن فصاعدًا.",
            en: "Ignoring alone does not suffice for a committed file; removing from the index with --cached and committing that removal is what makes the pattern work from now on.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهوية تُضبط مرة بـ`--global` قبل أول `Commit` وتُتجاوز محليًا لهوية العمل؛ تُختم في كل لقطة إلى الأبد وعلنية لمن يصل للمستودع.",
      "`init` لتاريخ يولد عندك بلا ريموت، و`clone` لتاريخ موجود يرثه كاملًا مع ريموت `origin`؛ تنزيل `ZIP` ليس بديلًا عن أي منهما.",
      "`.gitignore` يُكتب ويُختبَر قبل أول تحضير: كل ما يُولّد من ملتزم آخر لا يُلتزم، والأسرار لا تدخل التاريخ أصلًا.",
      "التجاهل يمنع تتبع الجديد فقط؛ الملتزم سابقًا يخرج بـ`git rm --cached` والتزام الإخراج، والسر المنشور يُدوَّر لا يُحذف فقط.",
      "أول `Commit` نظيف طقس ثابت: `README` صادق، و`status`، وتحضير بالاسم، ومراجعة `diff --staged`، ورسالة قصد واضحة.",
    ],
    takeawaysEn: [
      "Identity is set once with --global before the first commit and overridden locally for work; it is sealed in every snapshot forever and public to repository readers.",
      "Init for history born with you and no remote, clone for existing history inherited whole with an origin remote; downloading a ZIP substitutes for neither.",
      ".gitignore is written and tested before first staging: whatever is generated from another committed thing is not committed, and secrets never enter history.",
      "Ignoring prevents tracking new files only; previously committed files leave via git rm --cached plus committing the removal, and a published secret is rotated, not just deleted.",
      "A clean first commit is a fixed ritual: honest README, status, staging by name, reviewing diff --staged, and a clear intent message.",
    ],
    glossary: [
      {
        term: "Repository",
        definition: {
          ar: "مستودع: مجلد مشروع مع مجلد `.git` فيه قاعدة الكائنات والتاريخ والفروع؛ حدوده مشروع واحد.",
          en: "Repository: a project folder with a .git directory holding the object database, history and branches; its boundary is one project.",
        },
      },
      {
        term: "Clone",
        definition: {
          ar: "استنساخ: نسخ مستودع موجود بقاعدة كائناته وتاريخه كاملًا، مع ريموت `origin` وفرع متتبع وشجرة عمل جاهزة.",
          en: "Clone: copying an existing repository with its full object database and history, plus an origin remote, tracking branch and ready working tree.",
        },
      },
      {
        term: "Remote",
        definition: {
          ar: "ريموت: اسم لنسخة أخرى من المستودع في مكان آخر، غالبًا `origin`، تتزامن معها دفعًا وجلبًا.",
          en: "Remote: a name for another copy of the repository elsewhere, usually origin, which you synchronize with by pushing and fetching.",
        },
      },
      {
        term: ".gitignore",
        definition: {
          ar: "ملف أنماط لملفات لا تُتتبّع: تبعيات ونواتج بناء وأسرار وملفات نظام؛ يمنع الجديد ولا يمحو الملتزم سابقًا.",
          en: "A pattern file for untracked files: dependencies, build output, secrets and OS files; it prevents new tracking and does not erase previously committed files.",
        },
      },
      {
        term: "Global vs Local Config",
        definition: {
          ar: "إعداد عام لشخصك في كل مستودعاتك، ومحلي داخل مستودع واحد يتجاوز العام؛ والأخير لهوية العمل المختلفة.",
          en: "Global config for you across all repositories, and local config inside one repository overriding global; the latter serves a different work identity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-setup-first-repo-demo.js
// يحاكي مطابقة أنماط .gitignore وتجاوزات مستويات الإعدادات.
// شغّل بـ: node git-setup-first-repo-demo.js

// --- مستويات الإعدادات: المحلي يتجاوز العام يتجاوز النظام ---
const config = {
  system: { "core.autocrlf": "true" },
  global: { "user.name": "Sara", "user.email": "sara@example.com", "init.defaultBranch": "main" },
  local: { "user.email": "sara@client.example" },
};
function effective(key) {
  for (const level of ["local", "global", "system"]) {
    if (config[level][key]) return key + " = " + config[level][key] + "  (from " + level + ")";
  }
  return key + " is unset";
}
console.log(effective("user.name"));
console.log(effective("user.email")); // المحلي يفوز داخل مستودع العميل
console.log(effective("init.defaultBranch"));

// --- مطابقة .gitignore (لغة أنماط مبسطة) ---
const patterns = ["node_modules/", "dist/", ".env", ".DS_Store", "*.log", "!important.log"];
function matches(pattern, path) {
  if (pattern.endsWith("/")) return path.startsWith(pattern) || path.includes("/" + pattern);
  if (pattern.startsWith("*.")) return path.endsWith(pattern.slice(1));
  return path === pattern || path.endsWith("/" + pattern);
}
function isIgnored(path, tracked) {
  if (tracked) return false; // التجاهل أبدًا لا يلغي تتبع ملف ملتزم
  let ignored = false;
  for (const raw of patterns) {
    const negated = raw.startsWith("!");
    const pattern = negated ? raw.slice(1) : raw;
    if (matches(pattern, path)) ignored = !negated;
  }
  return ignored;
}
const files = [
  ["index.html", false], ["node_modules/react/index.js", false],
  ["dist/bundle.js", false], [".env", false], ["debug.log", false],
  ["important.log", false], ["src/app.js", false], ["old.log", true],
];
for (const [path, tracked] of files) {
  console.log((isIgnored(path, tracked) ? "IGNORED " : "tracked ") + path +
    (tracked ? "  (already committed: needs git rm --cached)" : ""));
}`,
    quiz: [
      {
        questionAr:
          "تريد دراسة مكتبة مفتوحة المصدر وتجربة تعديلات عليها ومتابعة تحديثاتها. ما البداية الصحيحة؟",
        questionEn:
          "You want to study an open-source library, experiment with changes, and follow its updates. What is the correct start?",
        optionsAr: [
          "تنزيل `ZIP` ثم `git init` فوقه لتاريخ نظيف",
          "`git clone` لعنوان المستودع، فيأتي التاريخ كاملًا وريموت `origin` لجلب التحديثات",
          "نسخ الملفات يدويًا دون أي مستودع",
          "`git init` فارغ ثم نسخ الملفات إليه ملفًا ملفًا",
        ],
        optionsEn: [
          "Download a ZIP then git init over it for a clean history",
          "git clone the repository URL, bringing full history and an origin remote to fetch updates",
          "Copy files manually with no repository at all",
          "Empty git init then copy files in one by one",
        ],
        answer: 1,
        explanationAr:
          "للمشروع تاريخ موجود، فالاستنساخ يرثه كاملًا مع علاقة بالمصدر لجلب التحديثات. `ZIP` مع `init` يقطع التاريخ والعلاقة معًا.",
        explanationEn:
          "The project has existing history, so cloning inherits it whole with a source relationship for fetching updates. ZIP plus init severs both history and relationship.",
      },
      {
        questionAr:
          "أضفت `.env` إلى `.gitignore` لكن تعديلاته ما زالت تظهر في `git status`. ما التفسير والإصلاح؟",
        questionEn:
          "You added .env to .gitignore but its edits still appear in git status. What is the explanation and fix?",
        optionsAr: [
          "النمط مكتوب خطأ حتمًا؛ أعد كتابته بنجمة",
          "يجب حذف ملف `.env` من القرص ليعمل التجاهل",
          "الملف التُزم قبل تجاهله فبقي متتبعًا؛ أخرجه بـ`git rm --cached .env` والتزم الإخراج، ودوّر السر إن كان قد نُشر",
          "أعد تشغيل الطرفية ليتحدث التجاهل",
        ],
        optionsEn: [
          "The pattern must be miswritten; rewrite it with an asterisk",
          "You must delete .env from disk for ignoring to work",
          "The file was committed before being ignored so it stayed tracked; remove it with git rm --cached .env, commit the removal, and rotate the secret if it was published",
          "Restart the terminal for ignoring to refresh",
        ],
        answer: 2,
        explanationAr:
          "التجاهل يمنع تتبع الجديد فقط. الملتزم سابقًا يحتاج إخراجًا صريحًا من التحضير، والسر الذي دخل تاريخًا منشورًا يُدوَّر عند مزوّده.",
        explanationEn:
          "Ignoring prevents new tracking only. A previously committed file needs explicit removal from the index, and a secret that entered published history is rotated at its provider.",
      },
      {
        questionAr:
          "تعمل على مشروع عميل يريد أن تظهر مساهماتك ببريد شركته، وبريدك العام شخصي. ما الحل الأنظف؟",
        questionEn:
          "You work on a client project wanting your contributions under its company email, while your global email is personal. What is the cleanest solution?",
        optionsAr: [
          "غيّر إعدادك العام قبل كل `Commit` وأعده بعدها",
          "استخدم البريد الشخصي؛ الهوية لا تهم أحدًا",
          "أنشئ حساب نظام تشغيل منفصلًا للمشروع",
          "اضبط `user.email` محليًا داخل مستودع العميل وحده فيتجاوز العام تلقائيًا، وتحقق منه قبل أول `Commit` هناك",
        ],
        optionsEn: [
          "Change your global config before every commit and change it back after",
          "Use the personal email; identity matters to no one",
          "Create a separate operating-system account for the project",
          "Set user.email locally inside the client repository alone so it overrides global automatically, and verify before the first commit there",
        ],
        answer: 3,
        explanationAr:
          "مستويات الإعداد مصممة لهذا بالضبط: المحلي يتجاوز العام داخل مستودع واحد دون لمس بقية مشاريعك أو ذاكرتك.",
        explanationEn:
          "Configuration levels exist exactly for this: local overrides global inside one repository without touching your other projects or your memory.",
      },
      {
        questionAr:
          "أي ملف من التالية يجب أن يدخل أول `Commit` لمشروع ويب بـ`npm`؟",
        questionEn:
          "Which of these files should enter the first commit of an npm web project?",
        optionsAr: [
          "`package.json` لأنه وصفة توليد التبعيات، بينما `node_modules/` ناتج يُستعاد بالتثبيت فيُتجاهل",
          "`node_modules/` كاملًا حتى يعمل المشروع دون إنترنت",
          "`.env` حتى يعرف الفريق القيم المطلوبة بقيمها الحقيقية",
          "`dist/` المبني حتى لا يحتاج القادم بناء المشروع",
        ],
        optionsEn: [
          "package.json, because it is the recipe generating dependencies, while node_modules/ is output restored by install and is ignored",
          "The whole node_modules/ so the project works offline",
          ".env so the team knows required values with their real contents",
          "The built dist/ so arrivals need not build the project",
        ],
        answer: 0,
        explanationAr:
          "القاعدة الذهبية: التزم المصدر ووصفة التوليد واترك الناتج. التبعيات والنواتج تُولّد، والأسرار لا تدخل التاريخ أصلًا؛ يُلتزم مثال `.env.example` بلا قيم حقيقية عند الحاجة.",
        explanationEn:
          "The golden rule: commit source and generation recipe, leave output. Dependencies and build results are generated, secrets never enter history; commit a value-free .env.example when needed.",
      },
    ],
  },
  {
    slug: "git-staging-commits",
    titleAr:
      "التحضير والالتزام بحرفة: `add` و`status` و`diff`، والتحضير الجزئي `add -p`، ولقطات ذرية ورسائل `Conventional`، و`amend`",
    titleEn:
      "Staging and committing with craft: add, status and diff, partial staging with add -p, atomic commits, conventional messages, and amend",
    summaryAr:
      "قلب العمل اليومي في `Git` ليس أوامر غريبة بل دورة قصيرة تتقنها: عدّل، واقرأ `git status`، وراجع `git diff`، وحضّر بقصد، وراجع المحضّر، والتزم برسالة تصف لماذا. هذا الدرس يحوّل الدورة من عادة عشوائية — تحضير كل شيء والتزام كتلة واحدة برسالة «تعديلات» — إلى حرفة: فهم حالات الملف في `status` (غير متتبع، ومعدّل، ومحضّر، ومحضّر ومعدّل معًا)، وقراءة `diff` بعناوين مقاطعه (`Hunks`) وسطوره المضافة والمحذوفة، والتحضير الجزئي بـ`git add -p` لتقسيم ملف واحد عدّلت فيه شيئين إلى لقطتين منطقيتين. ثم مبدأ اللقطات الذرية (`Atomic Commits`): كل `Commit` تغيير منطقي واحد يبني المشروع ويُفهم ويُسترجع وحده، ورسائل بأسلوب `Conventional Commits` — نوع ونطاق ووصف أمرّي ثم جسم يشرح لماذا — تجعل التاريخ قابلًا للقراءة والبحث وتوليد سجل تغييرات. ونختم بـ`git commit --amend` لإصلاح آخر لقطة قبل نشرها، وحدوده الصارمة بعد النشر.",
    summaryEn:
      "The heart of daily Git work is not exotic commands but a short cycle you master: edit, read git status, review git diff, stage with intent, review the staged, and commit with a message explaining why. This lesson turns that cycle from a random habit—staging everything and committing one blob with the message 'changes'—into craft: understanding file states in status (untracked, modified, staged, and staged-and-modified at once), reading diff with its hunk headers and added/removed lines, and partial staging with git add -p to split one file where you changed two things into two logical snapshots. Then the atomic commits principle: each commit is one logical change that builds, is understood, and can be reverted alone, with Conventional Commits messages—type, scope and imperative description, then a body explaining why—making history readable, searchable, and changelog-generating. We close with git commit --amend to fix the last snapshot before publishing, and its strict limits after publishing.",
    duration: "135 دقيقة",
    source:
      "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
    prerequisitesAr: [
      "الدرسان السابقان: النموذج الذهني بالمناطق الثلاث، ومستودع أول نظيف بهوية و`.gitignore`؛ هذا الدرس يعمّق دورة العمل اليومية فوقهما.",
      "مشروع تدريبي صغير تستطيع تعديل ملفاته بحرية وتجربة تقسيم التعديلات دون خوف على عمل مهم.",
      "لا حاجة لحساب `GitHub`؛ كل ما هنا محلي، لكن الرسائل واللقطات الذرية هي ما سيقرأه مراجعوك لاحقًا هناك.",
    ],
    prerequisitesEn: [
      "The two previous lessons: the mental model with three areas, and a clean first repository with identity and .gitignore; this lesson deepens the daily cycle on top of them.",
      "A small practice project whose files you can edit freely and experiment with splitting changes without fear for important work.",
      "No GitHub account needed; everything here is local, but messages and atomic snapshots are what your reviewers will later read there.",
    ],
    objectivesAr: [
      "قراءة `git status` بطلاقة: تمييز غير المتتبع والمعدّل والمحضّر والمحضّر-والمعدّل، والتنبؤ بما سيدخل اللقطة القادمة.",
      "قراءة `git diff` و`git diff --staged`: عناوين المقاطع (`Hunks`) وسياق الأسطر ومعنى الإضافة والحذف.",
      "استخدام التحضير الجزئي `git add -p` لتقسيم تعديلات ملف واحد إلى لقطات منطقية منفصلة، مع تقسيم المقاطع وتحريرها عند الحاجة.",
      "بناء لقطات ذرية: تغيير منطقي واحد لكل `Commit` يبني ويُختبر ويُسترجع وحده دون جرّ تغييرات غريبة.",
      "كتابة رسائل `Conventional Commits` بنوع ونطاق ووصف وجسم يشرح لماذا، وإصلاح آخر لقطة بـ`--amend` قبل نشرها فقط.",
    ],
    objectivesEn: [
      "Read git status fluently: distinguish untracked, modified, staged, and staged-and-modified, and predict what enters the next snapshot.",
      "Read git diff and git diff --staged: hunk headers, line context, and the meaning of additions and deletions.",
      "Use partial staging git add -p to split one file's edits into separate logical snapshots, splitting and editing hunks when needed.",
      "Build atomic commits: one logical change per commit that builds, tests, and reverts alone without dragging unrelated changes.",
      "Write Conventional Commits messages with type, scope, description and a why-explaining body, and fix the last snapshot with --amend only before publishing.",
    ],
    explanationAr: [
      "حالة أي ملف في `Git` تُقرأ من علاقته بالمناطق الثلاث، و`git status` هو مترجمها الصادق. ملف **غير متتبع** (`Untracked`) موجود في شجرة العمل ولا تعرفه منطقة التحضير ولا `HEAD`؛ لن يدخل أي لقطة حتى تحضّره صراحة. ملف **معدّل** (`Modified`) متتبع سابقًا لكن نسخة شجرة العمل تختلف عن التحضير. ملف **محضّر** (`Staged`) نسخة تحضيره تختلف عن `HEAD` وسيدخل اللقطة القادمة كما هو. والحالة التي تربك الجميع: ملف محضّر ومعدّل معًا يظهر في القسمين، لأن لديه نسخة تحضير تنتظر الالتزام ونسخة شجرة عمل أحدث تنتظر قرارًا. و`git status -s` يعطي الصورة المضغوطة بحرفين لكل ملف: الأول لحالة التحضير والثاني لشجرة العمل. عادة المحترف: `status` قبل كل تحضير وبعده وقبل كل التزام، لا بوصفه أمرًا استكشافيًا بل لوحة قيادة تقرأها قبل تحريك أي مؤشر.",
      "أما `git diff` فهو عدسة المقارنة بين منطقتين، وقراءته مهارة مستقلة. بلا خيارات يقارن شجرة العمل بالتحضير: ما عدّلته ولم تحضّره. وبـ`--staged` يقارن التحضير بـ`HEAD`: ما سيلتزم بالضبط. وبـ`HEAD` يقارن شجرة العمل بآخر لقطة شاملًا القسمين. مخرجاته مقاطع (`Hunks`): عنوان مثل `@@ -10,7 +10,9 @@` يعني المقطع يبدأ عند السطر ١٠، طوله ٧ أسطر في القديم و٩ في الجديد، ثم أسطر سياق بلا علامة، وأسطر محذوفة تبدأ بـ`-` ومضافة بـ`+`. اقرأ الـ`diff` قبل تحضيره وبعد تحضيره؛ نصف أخطاء «التزمت شيئًا لم أقصده» — سطر تنقيح منسي، وسر لصقته للتجربة، وتغيير تنسيق شامل من المحرر — تُكشف في قراءة ثلاثين ثانية قبل الالتزام لا في مراجعة زميل بعد النشر.",
      "التحضير الجزئي هو ما يحوّل منطقة التحضير من بوابة إلى أداة تحرير للتاريخ. حين تعدّل في ملف واحد إصلاح خطأ وإعادة تسمية وتجربة نصف منجزة، فـ`git add -p` يعرض عليك كل مقطع (`Hunk`) على حدة وتقرر: `y` لتحضيره، و`n` لتركه، و`s` لتقسيمه إلى مقاطع أصغر، و`e` لتحريره يدويًا سطرًا سطرًا، و`q` للخروج. هكذا تصنع من جلسة عمل فوضوية واحدة سلسلة لقطات منطقية نظيفة، كل واحدة قابلة للمراجعة والاسترجاع وحدها. هذه القدرة هي الحجة العملية لمنطقة التحضير أصلًا؛ من يحضّر كل شيء دائمًا بـ`git add .` لا يستخدم نصف تصميم `Git`. وتذكّر أن التحضير الجزئي نسخٌ للمقاطع المختارة إلى التحضير؛ ما تركته يبقى في شجرة العمل حرًا للقطة تالية أو للحذف.",
      "اللقطة الذرية (`Atomic Commit`) تغيير منطقي واحد مكتمل: يبني المشروع، وتنجح اختباراته، ويمكن فهمه من رسالته، واسترجاعه وحده دون كسر غيره. ليست صغيرة بعدد الأسطر بالضرورة — إعادة تسمية شاملة قد تمس مئة ملف وتبقى ذرية لأنها قصد واحد — بل متماسكة بالقصد: إصلاح خطأ لا يختلط بميزة، وتنسيق شامل لا يختلط بمنطق، وتحديث تبعية لا يختلط بإعادة هيكلة. ورسالتها بأسلوب `Conventional Commits`: سطر أول بصيغة نوع ونطاق اختياري ووصف أمرّي قصير مثل `fix(auth): reject expired tokens`، ثم سطر فارغ، ثم جسم يشرح **لماذا** لا ماذا — فالـ`diff` يقول ماذا تغير، والرسالة وحدها تقول لماذا كان التغيير صوابًا وما البدائل المرفوضة. الأنواع الشائعة: `feat` لميزة، و`fix` لإصلاح، و`docs` لتوثيق، و`refactor` لإعادة هيكلة بلا تغيير سلوك، و`test` لاختبارات، و`chore` لصيانة. تاريخ بهذه الرسائل يُقرأ كقصة، ويُبحث فيه، ويُولّد منه سجل تغييرات وإصدارات دلالية آليًا. وأخيرًا `--amend` يعيد كتابة آخر لقطة — رسالة أو ملف منسي — بدمج تحضيرك الحالي فيها وصنع `Commit` جديد ببصمة جديدة؛ مشروع قبل النشر فقط، لأن بعد الدفع يصبح إعادة كتابة لتاريخ يملكه غيرك.",
    ],
    explanationEn: [
      "Any file's state in Git is read from its relation to the three areas, and git status is its honest translator. An **untracked** file exists in the working tree unknown to index and HEAD; it enters no snapshot until you stage it explicitly. A **modified** file is tracked but its working-tree version differs from the index. A **staged** file's index version differs from HEAD and will enter the next snapshot as-is. And the state confusing everyone: a file staged and modified at once appears in both sections, because it has an index version awaiting commit and a newer working-tree version awaiting a decision. git status -s gives the compressed picture with two letters per file: the first for index state, the second for working tree. The professional habit: status before every staging, after it, and before every commit—not as an exploratory command but a dashboard you read before moving any pointer.",
      "git diff is the comparison lens between two areas, and reading it is a skill of its own. With no options it compares working tree to index: what you edited and have not staged. With --staged it compares index to HEAD: exactly what will be committed. With HEAD it compares working tree to the last snapshot, covering both sections. Its output is hunks: a header like @@ -10,7 +10,9 @@ means the hunk starts at line 10, spanning 7 lines in the old and 9 in the new, then context lines unmarked, deleted lines starting with -, added with +. Read the diff before staging and after staging; half of 'I committed something I did not mean' errors—a forgotten debug line, a secret pasted for testing, a sweeping editor reformat—are caught in a thirty-second read before committing, not in a colleague's review after publishing.",
      "Partial staging turns the index from a gate into a history-editing tool. When in one file you fix a bug, rename something, and half-finish an experiment, git add -p shows you each hunk separately to decide: y to stage it, n to leave it, s to split it into smaller hunks, e to edit it manually line by line, q to quit. Thus from one chaotic work session you craft a series of clean logical snapshots, each reviewable and revertible alone. This capability is the practical argument for the staging area's existence; whoever always stages everything with git add . uses half of Git's design. Remember partial staging copies chosen hunks into the index; what you leave stays in the working tree free for a later snapshot or deletion.",
      "An atomic commit is one complete logical change: the project builds, its tests pass, it can be understood from its message, and it can be reverted alone without breaking others. It is not necessarily small in lines—a sweeping rename may touch a hundred files and stay atomic because it is one intent—but coherent in intent: a bug fix does not mix with a feature, mass formatting does not mix with logic, a dependency update does not mix with refactoring. Its message follows Conventional Commits: a first line of type, optional scope and short imperative description like fix(auth): reject expired tokens, then a blank line, then a body explaining **why**, not what—the diff says what changed, and only the message says why the change was right and what alternatives were rejected. Common types: feat for a feature, fix for a bug fix, docs, refactor for behavior-preserving restructuring, test, and chore for maintenance. History with such messages reads as a story, is searchable, and generates changelogs and semantic versions automatically. Finally, --amend rewrites the last snapshot—message or forgotten file—merging your current index into it and creating a new commit with a new hash; legitimate only before publishing, because after pushing it rewrites history others own.",
    ],
    sections: [
      {
        title: {
          ar: "دورة العمل اليومية بوعي: `status` ثم `diff` ثم تحضير ثم مراجعة ثم التزام",
          en: "The daily cycle consciously: status, diff, stage, review, commit",
        },
        paragraphs: {
          ar: [
            "اجعل الدورة طقسًا ثابتًا لا يتغير ترتيبه. عدّل، ثم `git status` لتقرأ المشهد: ما غير المتتبع، وما المعدّل، وما المحضّر سلفًا من خطوة سابقة. ثم `git diff` لقراءة تعديلاتك غير المحضّرة بعين مراجع لا بعين كاتبها؛ ستندهش كم سطر تنقيح وتجربة منسية تكتشف. حضّر بقصد — بالاسم أو بالمجلد أو جزئيًا — ثم `git diff --staged` لقراءة ما سيدخل اللقطة بالضبط، فهذه آخر فرصة رخيصة للإمساك بالخطأ. ثم التزم برسالة قصد. خمس خطوات في دقيقة واحدة تصنع تاريخًا يثق به فريقك؛ اختصارها بـ`add .` ورسالة عابرة يصنع تاريخًا يعتذر عنه الجميع ولا يجرؤ أحد على استرجاع أي لقطة منه خوفًا مما تخفيه.",
            "اقرأ مخرجات `status` القصيرة `git status -s` كلوحة: حرفان لكل ملف، الأول للتحضير والثاني لشجرة العمل، و`??` لغير المتتبع. ملف يظهر `MM` محضّر ومعدّل معًا: نسختان مختلفتان تنتظران قرارين. وملف `A ` محضّر جديد لم يكن في `HEAD`. و` M` معدّل غير محضّر. هذه اللوحة المضغوطة هي ما يراه المحترف في موجّه طرفيته أصلًا؛ تعلّم قراءتها يجعل حالة مستودعك معلومة دائمًا دون أوامر إضافية. وحين يفاجئك سطر فيها، توقف واسأل أي منطقة ولماذا، قبل أن تحضّر فوق المفاجأة وتدفنها في لقطة.",
          ],
          en: [
            "Make the cycle a fixed ritual whose order never changes. Edit, then git status to read the scene: what is untracked, what modified, what already staged from a previous step. Then git diff to read your unstaged edits with a reviewer's eye, not the author's; you will be surprised how many forgotten debug and experiment lines you catch. Stage with intent—by name, folder, or partially—then git diff --staged to read exactly what enters the snapshot, the last cheap chance to catch an error. Then commit with an intent message. Five steps in one minute make history your team trusts; shortcutting them with add . and a passing message makes history everyone apologizes for and nobody dares revert any snapshot of, fearing what it hides.",
            "Read short status output git status -s as a dashboard: two letters per file, first for index, second for working tree, and ?? for untracked. A file showing MM is staged and modified at once: two different versions awaiting two decisions. A_ is a newly staged file not in HEAD. _M is modified unstaged. This compressed dashboard is what professionals see in their terminal prompt anyway; learning to read it makes your repository state always known without extra commands. When a line in it surprises you, stop and ask which area and why, before staging over the surprise and burying it in a snapshot.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git status              # اقرأ المشهد قبل لمس أي شيء
git diff                # تعديلات غير مجهزة، تُقرأ كمراجع
git add src/auth.js     # جهّز بقصد، بالاسم
git status -s           # M  src/auth.js   (staged)
                         #  M src/app.js    (modified, unstaged)
                         # ?? notes.txt     (untracked)
git diff --staged       # بالضبط ما تحتويه اللقطة التالية
git commit -m "fix(auth): reject expired tokens before session lookup"
git status              # نظيف عدا ما تركته عمدًا`,
          explanation: {
            ar: "الدورة الكاملة بترتيبها: قراءة المشهد، ومراجعة غير المحضّر، وتحضير مقصود، ومراجعة المحضّر، ثم التزام برسالة قصد.",
            en: "The full cycle in order: read the scene, review unstaged, stage deliberately, review staged, then commit with an intent message.",
          },
          expectedOutput:
            "Short status shows the three states distinctly; the commit contains only src/auth.js, and remaining work stays visible for the next snapshot.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: راجع `diff --staged` كأنك مراجع زميلك",
            en: "Tip: review diff --staged as if reviewing a colleague",
          },
          body: {
            ar: "عين الكاتب ترى ما قصدته، وعين المراجع ترى ما كتبته فعلًا. قراءة المحضّر قبل الالتزام تمسك أسطر التنقيح والأسرار الملصقة وتغييرات التنسيق الشاملة وهي رخيصة الإصلاح.",
            en: "The author's eye sees what you meant; the reviewer's eye sees what you actually wrote. Reading the staged diff before committing catches debug lines, pasted secrets and sweeping reformats while they are cheap to fix.",
          },
        },
      },
      {
        title: {
          ar: "التحضير الجزئي `add -p`: من جلسة فوضوية إلى لقطات منطقية",
          en: "Partial staging add -p: from a chaotic session to logical snapshots",
        },
        paragraphs: {
          ar: [
            "الواقع أن جلسة العمل لا تحترم حدود اللقطات: تصلح خطأ، وأثناءه تعيد تسمية متغير، وتلاحظ تعليقًا قديمًا فتصححه، وتجرب فكرة نصف منجزة. الخيار البدائي لقطة واحدة تخلط الأربعة، أو إعادة العمل من الصفر بترتيب نظيف. ‏`git add -p` هو الخيار الثالث المحترف: يعرض كل مقطع تعديل ويطلب قرارك. حضّر مقاطع إصلاح الخطأ والتزمها، ثم مقاطع إعادة التسمية والتزمها، واترك التجربة في شجرة العمل. مفاتيحه الأساسية: `y` نعم، و`n` لا، و`s` تقسيم المقطع إن خلط قصدين متجاورين، و`e` تحرير يدوي حين تحتاج سطرًا من مقطع دون بقية، و`a` تحضير الباقي كله، و`q` خروج. أول مرات سيبدو بطيئًا؛ بعد أسبوع يصبح أسرع من فك تشابك لقطة مخلوطة في مراجعة.",
            "حدود الأداة يجب معرفتها: التحضير الجزئي يعمل على مقاطع نصية، فالملفات الثنائية والصور تُحضّر كاملة أو لا. وتحرير مقطع يدويًا بـ`e` قد ينتج نسخة تحضير لا تبني المشروع إن فصلت سطرًا عن سياقه؛ لذلك بعد أي تحضير جزئي معقد، اختبر ما حضّرته فعلًا لا ما في شجرة عملك — أدوات مثل `git stash` المؤقت أو تشغيل الاختبارات على المحضّر عبر خطافات (`Hooks`) تحقق ذلك. القاعدة: كل لقطة ذرية يجب أن تبني وحدها، لأن قيمتها كلها في قابليتها للاسترجاع والفحص الثنائي (`bisect`) لاحقًا؛ لقطة لا تبني تكسر الأداتين معًا.",
          ],
          en: [
            "Reality is that a work session does not respect snapshot boundaries: you fix a bug, rename a variable along the way, notice a stale comment and correct it, and try a half-finished idea. The primitive options are one snapshot mixing all four, or redoing work from zero in clean order. git add -p is the professional third option: it shows each edit hunk and asks your decision. Stage the bug-fix hunks and commit them, then the rename hunks and commit them, and leave the experiment in the working tree. Its core keys: y yes, n no, s split the hunk if it mixes two adjacent intents, e manual edit when you need one line of a hunk without the rest, a stage all remaining, q quit. The first times feel slow; after a week it is faster than untangling a mixed snapshot in review.",
            "Know the tool's limits: partial staging works on text hunks, so binary files and images stage whole or not at all. Manually editing a hunk with e can produce an index version that does not build if you separate a line from its context; so after any complex partial staging, test what you actually staged, not what is in your working tree—tools like temporary stash or running tests on the staged content via hooks achieve that. The rule: every atomic snapshot must build alone, because its whole value is revertibility and later bisecting; a snapshot that does not build breaks both tools together.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# ملف واحد، ثلاث نيات مختلطة: إصلاح خطأ + إعادة تسمية + تجربة
git add -p src/cart.js
# جزء 1: إصلاح حساب المجموع      -> y
# جزء 2: إعادة تسمية متغير subtotal   -> n   (اتركه لالتزامه الخاص)
# جزء 3: كود خصم تجريبي -> n   (اتركه في شجرة العمل)
git diff --staged        # إصلاح الخطأ فقط مجهَّز
git commit -m "fix(cart): include tax in order total"
git add -p src/cart.js   # الآن جهّز أجزاء إعادة التسمية
git commit -m "refactor(cart): rename subtotal to itemsTotal"
git status               # التجربة ما زالت غير ملتزمة، بالتصميم`,
          explanation: {
            ar: "جلسة واحدة مخلوطة تُفكك إلى لقطتين ذريتين بقرار لكل مقطع، والتجربة تبقى في شجرة العمل دون أن تلوث أي لقطة.",
            en: "One mixed session is dismantled into two atomic snapshots by a decision per hunk, and the experiment stays in the working tree polluting no snapshot.",
          },
          expectedOutput:
            "Two separate commits each containing one intent; git status still shows the experimental change as modified and unstaged.",
        },
        table: {
          title: {
            ar: "جدول قرار: كيف تحضّر بحسب شكل تعديلاتك؟",
            en: "Decision table: how to stage given your edits' shape?",
          },
          headers: {
            ar: [
              "شكل التعديلات",
              "طريقة التحضير",
              "لماذا",
              "المخاطرة إن أخطأت",
            ],
            en: ["Edits' shape", "Staging method", "Why", "Risk if wrong"],
          },
          rows: [
            {
              cellsAr: [
                "قصد واحد في ملفات معروفة",
                "`git add <files>` بالاسم",
                "سريع ومقصود ومراجع بـ`status`",
                "نسيان ملف جديد غير متتبع من القصد نفسه",
              ],
              cellsEn: [
                "One intent in known files",
                "git add <files> by name",
                "Fast, deliberate, checked by status",
                "Forgetting a ملف جديد غير متتبع of the same intent",
              ],
            },
            {
              cellsAr: [
                "قصد واحد يشمل كل ما تغير فعلًا",
                "`git add -A` بعد قراءة `status` و`diff`",
                "شامل لكن بوعي كامل بالمشهد",
                "ابتلاع ملف لم تنتبه لوجوده في المجلد",
              ],
              cellsEn: [
                "One intent covering truly everything changed",
                "git add -A after reading status and diff",
                "Comprehensive but fully scene-aware",
                "Swallowing a file you never noticed in the folder",
              ],
            },
            {
              cellsAr: [
                "قصود متعددة في ملف واحد",
                "`git add -p` مقطعًا مقطعًا",
                "يفصل اللقطات المنطقية من جلسة واحدة",
                "نسخة محضّرة لا تبني إن فصلت سطرًا عن سياقه",
              ],
              cellsEn: [
                "Multiple intents in one file",
                "git add -p hunk by hunk",
                "Separates logical snapshots from one session",
                "A staged version that does not build if a line is split from context",
              ],
            },
            {
              cellsAr: [
                "حذف أو إعادة تسمية ملفات",
                "`git add -A` أو `git rm`/`git mv` صراحة",
                "يسجل الحذف والتسمية في التحضير",
                "حذف من القرص فقط يبقى حذفًا غير محضّر يفاجئك",
              ],
              cellsEn: [
                "Deleting or renaming files",
                "git add -A or explicit git rm/git mv",
                "Records deletion and rename in the index",
                "Deleting from disk only leaves an unstaged deletion surprising you",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لقطة جزئية لا تبني تكسر الاسترجاع والفحص",
            en: "Warning: a partial snapshot that does not build breaks revert and bisect",
          },
          body: {
            ar: "قيمة اللقطة الذرية أنها تُسترجع وتُفحص وحدها. إن حضّرت نصف تغيير وتركت نصفه اللازم للبناء، صارت اللقطة فخًا لمن يرجع إليها. اختبر المحضّر فعلًا قبل الالتزام عند أي تقسيم معقد.",
            en: "An atomic snapshot's value is being reverted and bisected alone. Staging half a change and leaving its build-required half makes the snapshot a trap for whoever returns to it. Test the actual staged content before committing any complex split.",
          },
        },
      },
      {
        title: {
          ar: "رسائل `Conventional Commits` و`amend`: التاريخ يُكتب لقارئ مستقبلي",
          en: "Conventional Commits messages and amend: history is written for a future reader",
        },
        paragraphs: {
          ar: [
            "رسالة الـ`Commit` وثيقة لقارئ بعد ستة أشهر يسأل: لماذا تغير هذا؟ صيغة `Conventional Commits` تعطي هيكلًا خفيفًا: نوع (`feat`/`fix`/`docs`/`refactor`/`test`/`chore`)، ونطاق اختياري بين قوسين يحدد المنطقة، ووصف أمرّي قصير بصيغة «افعل كذا» لا «فعلت كذا»، وسطر أول لا يتجاوز نحو خمسين حرفًا ليُقرأ في قوائم التاريخ. ثم جسم اختياري بعد سطر فارغ يشرح لماذا: المشكلة، والبدائل المرفوضة، والأثر الجانبي المقصود. وتذييلات عند الحاجة مثل `BREAKING CHANGE:` لتغيير كاسر أو مرجع قضية. فوائد الهيكل تتجاوز الذوق: بحث في التاريخ بالنوع، وسجل تغييرات مولّد آليًا، وترقيم إصدارات دلالي مشتق من الأنواع، ومراجع يفهم قصد اللقطة قبل فتح فرقها. رسالة «تعديلات» أو «إصلاحات» تخبر القارئ أن الكاتب لم يفكر، فيضطر لقراءة كل سطر بنفسه.",
            "أما `--amend` فأداة إصلاح آخر لقطة قبل نشرها: نسيت ملفًا من القصد نفسه، أو أخطأت في الرسالة، أو تركت سطر تنقيح. حضّر الإصلاح ثم `git commit --amend` فيدمج تحضيرك في اللقطة السابقة وينتج `Commit` جديدًا ببصمة جديدة يحل محل القديم على فرعك، ويفتح المحرر لتعديل الرسالة أو `--no-edit` لإبقائها. الحد الصارم: قبل الدفع والمشاركة فقط. بعد أن يصل الـ`Commit` إلى غيرك، تعديله يصنع تاريخًا موازيًا يتعارض مع نسخهم، والإصلاح الصحيح عندها لقطة جديدة تصحح لا إعادة كتابة. قاعدة عملية: `--amend` لما لم يغادر جهازك، ولقطة تصحيحية لما غادره؛ ومن يخلطهما يفرض على فريقه دمج تاريخين بدل قراءة تصحيح واحد.",
          ],
          en: [
            "A commit message is a document for a reader six months later asking: why did this change? The Conventional Commits format gives light structure: a type (feat/fix/docs/refactor/test/chore), an optional scope in parentheses naming the area, a short imperative description in 'do X' form not 'did X', and a first line within about fifty characters to read well in history lists. Then an optional body after a blank line explaining why: the problem, rejected alternatives, intended side effect. Footers when needed like BREAKING CHANGE: for a breaking change or an issue reference. The structure's benefits exceed taste: searching history by type, automatically generated changelogs, semantic versioning derived from types, and a reviewer understanding a snapshot's intent before opening its diff. A message like 'changes' or 'fixes' tells the reader the author did not think, forcing them to read every line themselves.",
            "As for --amend, it is the tool to fix the last snapshot before publishing: you forgot a file of the same intent, mistyped the message, or left a debug line. Stage the fix then git commit --amend merges your index into the previous snapshot producing a new commit with a new hash replacing the old on your branch, opening the editor to edit the message or --no-edit to keep it. The strict limit: before pushing and sharing only. After the commit reaches others, amending creates parallel history conflicting with their copies, and the correct fix then is a new correcting snapshot, not a rewrite. Practical rule: --amend for what has not left your machine, a corrective commit for what has; mixing them forces your team to merge two histories instead of reading one correction.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git commit -m "fix(auth): reject expired tokens before session lookup" -m "Expired tokens were reaching the session store and
returning a valid session for up to an hour. Rejecting at
the token check keeps the failure explicit and logged.

Refs: #482"
git log --oneline -5
# a1b2c3d fix(auth): reject expired tokens before session lookup
# e4f5g6h feat(cart): add discount code field
# i7j8k9l docs(readme): document local setup steps

# نسيت ملف اختبار من نفس النية، لم يُدفع بعد:
git add tests/auth.test.js
git commit --amend --no-edit
git log --oneline -1   # نفس الرسالة، تجزئة جديدة، الاختبار الآن مشمول`,
          explanation: {
            ar: "رسالة بنوع ونطاق ووصف أمرّي وجسم يشرح لماذا ومرجع قضية، ثم إلحاق ملف منسي بآخر لقطة قبل نشرها بـ`--amend`.",
            en: "A message with type, scope, imperative description, why-body and issue reference, then attaching a forgotten file to the last snapshot before publishing via --amend.",
          },
          expectedOutput:
            "Oneline log reads as a story of intents; after amend the top commit has a new hash and includes the test file, with no extra commit created.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الجسم يشرح لماذا، والفرق يقول ماذا",
            en: "Note: the body explains why, the diff says what",
          },
          body: {
            ar: "لا تكرر في الرسالة قائمة الملفات والأسطر؛ القارئ يراها في الـ`diff`. اكتب ما لا يراه: المشكلة الأصلية، ولماذا هذا الحل دون بدائله، وما يجب الحذر منه مستقبلًا.",
            en: "Do not repeat the file and line list in the message; the reader sees it in the diff. Write what they cannot see: the original problem, why this solution over its alternatives, and what to watch in future.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "لقطة واحدة عملاقة تخلط ميزة وإصلاحًا وتنسيقًا",
          en: "One giant snapshot mixing feature, fix and formatting",
        },
        body: {
          ar: "اللقطة المخلوطة لا تُراجع ولا تُسترجع ولا تُفحص ثنائيًا؛ أي مشكلة فيها تفرض قبول الكل أو رفض الكل. فككها بالتحضير الجزئي إلى قصود منفصلة، واجعل إعادة التنسيق الشاملة لقطة `style` وحدها دائمًا.",
          en: "A mixed snapshot cannot be reviewed, reverted or bisected; any problem in it forces accepting all or rejecting all. Dismantle it with partial staging into separate intents, and always make mass reformatting its own style commit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رسائل فارغة: «تعديلات» و«إصلاح» و«نهائي»",
          en: "Empty messages: 'changes', 'fix', 'final'",
        },
        body: {
          ar: "رسالة بلا قصد تجعل التاريخ أرشيفًا أعمى؛ لا بحث ولا مراجعة ولا استرجاع واثق. نوع ونطاق ووصف أمرّي في السطر الأول، ولماذا في الجسم عند أي تغيير غير بديهي، هي الحد الأدنى المهني.",
          en: "A message without intent makes history a blind archive; no searching, reviewing or confident reverting. Type, scope and imperative description in the first line, and why in the body for any non-obvious change, are the professional minimum.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "`--amend` بعد الدفع والمشاركة",
          en: "--amend after pushing and sharing",
        },
        body: {
          ar: "تعديل لقطة وصلت إلى غيرك يصنع تاريخًا موازيًا متعارضًا ويفرض دفعًا قسريًا يربك كل نسخة. بعد النشر صحّح بلقطة جديدة، واحتفظ بـ`--amend` لما لم يغادر جهازك بعد.",
          en: "Amending a snapshot that reached others creates conflicting parallel history and forces a force-push confusing every copy. After publishing, correct with a new commit, and reserve --amend for what has not left your machine.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فكك جلسة مخلوطة إلى ثلاث لقطات ذرية",
          en: "Exercise 1: dismantle a mixed session into three atomic snapshots",
        },
        prompt: {
          ar: "في ملف واحد، اصنع ثلاثة تعديلات مخلوطة عمدًا: إصلاح خطأ، وإعادة تسمية، وتحديث تعليق. ثم فككها بالتحضير الجزئي إلى ثلاث لقطات ذرية برسائل `Conventional`، وأثبت محتوى كل لقطة بـ`git show --stat`.",
          en: "In one file, deliberately make three mixed edits: a bug fix, a rename, and a comment update. Then dismantle them with partial staging into three atomic snapshots with conventional messages, proving each snapshot's content with git show --stat.",
        },
        requirements: {
          ar: [
            "كل لقطة تحوي قصدًا واحدًا فقط، مثبتًا بقراءة `git show` لكل لقطة لا بالإحصاء وحده.",
            "الرسائل بأنواع صحيحة: `fix` للإصلاح، و`refactor` لإعادة التسمية، و`docs` للتعليق.",
            "بعد اللقطات الثلاث تكون شجرة العمل نظيفة، و`git log --oneline` يقرأ كقصة قصود واضحة.",
          ],
          en: [
            "Each snapshot contains one intent only, proven by reading git show for each, not stat alone.",
            "Messages carry correct types: fix for the bug, refactor for the rename, docs for the comment.",
            "After the three snapshots the working tree is clean, and git log --oneline reads as a story of clear intents.",
          ],
        },
        hint: {
          ar: "إن تجاور قصدان في مقطع واحد استخدم `s` للتقسيم، وإن بقي مخلوطًا استخدم `e` لتحرير المقطع سطرًا سطرًا، ثم اختبر أن المحضّر يبني.",
          en: "If two intents sit adjacent in one hunk use s to split, and if still mixed use e to edit the hunk line by line, then test that the staged content builds.",
        },
        solution: {
          language: "bash",
          code: `# بعد إجراء التعديلات الثلاثة المختلطة في src/cart.js:
git diff src/cart.js          # اقرأ النيات الثلاث مختلطة
git add -p src/cart.js        # y على جزء إصلاح الخطأ فقط
git diff --staged             # تحقق: الإصلاح وحده
git commit -m "fix(cart): include tax in order total"
git add -p src/cart.js        # y على جزء إعادة التسمية فقط
git commit -m "refactor(cart): rename subtotal to itemsTotal"
git add src/cart.js           # التعليق فقط يبقى
git commit -m "docs(cart): correct total calculation comment"
git log --oneline -3
git show --stat HEAD~2        # التزام إصلاح: نية واحدة
git status                    # clean`,
          explanation: {
            ar: "قرار لكل مقطع يفصل القصود الثلاثة، ومراجعة المحضّر قبل كل التزام تثبت الذرية، والتاريخ النهائي قصة واضحة قابلة للاسترجاع جزءًا جزءًا.",
            en: "A decision per hunk separates the three intents, reviewing staged before each commit proves atomicity, and final history is a clear story revertible part by part.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إصلاح آخر لقطة بـ`amend` وحدوده",
          en: "Exercise 2: fixing the last snapshot with amend and its limits",
        },
        prompt: {
          ar: "التزم تغييرًا برسالة ضعيفة ونسيان ملف اختبار من قصده نفسه، ثم أصلح اللقطة بـ`--amend` محضّرًا الاختبار ومعدّلًا الرسالة، وأثبت تغير البصمة وبقاء عدد اللقطات ثابتًا.",
          en: "Commit a change with a weak message forgetting a test file of the same intent, then fix the snapshot with --amend staging the test and editing the message, proving the hash changed and commit count stayed constant.",
        },
        requirements: {
          ar: [
            "سجّل بصمة اللقطة وعدد لقطات التاريخ قبل الإصلاح وبعده للمقارنة الصريحة.",
            "الرسالة الجديدة بصيغة `Conventional` كاملة مع جسم يشرح لماذا عند الحاجة.",
            "اشرح في تعليق أو ملاحظة لماذا كان هذا الإصلاح مشروعًا هنا ومتى يصبح ممنوعًا بعد الدفع.",
          ],
          en: [
            "Record the snapshot hash and history commit count before and after the fix for explicit comparison.",
            "The new message is full conventional format with a why-body where needed.",
            "Explain in a comment or note why this fix was legitimate here and when it becomes forbidden after pushing.",
          ],
        },
        hint: {
          ar: "`git rev-parse HEAD` يعطيك البصمة، و`git rev-list --count HEAD` عدد اللقطات؛ قارنهما قبل وبعد لتثبت أن `amend` استبدال لا إضافة.",
          en: "git rev-parse HEAD gives the hash and git rev-list --count HEAD the commit count; compare before and after to prove amend is replacement, not addition.",
        },
        solution: {
          language: "bash",
          code: `git add src/auth.js
git commit -m "fix stuff"
git rev-parse HEAD            # hash A
git rev-list --count HEAD     # N commits
git add tests/auth.test.js    # ملف منسي، نفس النية
git commit --amend -m "fix(auth): reject expired tokens" -m "Expired tokens reached the session store; reject at token check."
git rev-parse HEAD            # تجزئة B، مختلفة عن A
git rev-list --count HEAD     # ما زال N: استبدال، لا إضافة
git log --oneline -1
# مشروع فقط لأن لا شيء دُفع/شُورك بعد.
# بعد النشر، صحّح بالتزام جديد بدلًا من ذلك.`,
          explanation: {
            ar: "البصمة تغيرت والعدد ثابت: `--amend` استبدل آخر لقطة بنسخة مصححة، وهو مشروع فقط لأن التاريخ لم يغادر الجهاز بعد.",
            en: "Hash changed, count constant: --amend replaced the last snapshot with a corrected version, legitimate only because history had not left the machine yet.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الدورة اليومية طقس ثابت: `status`، ثم `diff`، ثم تحضير بقصد، ثم `diff --staged`، ثم التزام برسالة قصد؛ لا اختصارات عمياء.",
      "حالات الملف تُقرأ من المناطق الثلاث، والملف المحضّر والمعدّل معًا نسختان تنتظران قرارين لا خطأ في الأداة.",
      "التحضير الجزئي `add -p` يفكك جلسة مخلوطة إلى لقطات منطقية، بشرط أن تبني كل لقطة وحدها وتُختبر محضّرة فعلًا.",
      "اللقطة الذرية قصد واحد متماسك يبني ويُفهم ويُسترجع وحده، مهما كان عدد ملفاته.",
      "رسائل `Conventional Commits` بنوع ونطاق ووصف أمرّي وجسم يشرح لماذا، و`--amend` لإصلاح آخر لقطة قبل نشرها فقط.",
    ],
    takeawaysEn: [
      "The daily cycle is a fixed ritual: status, diff, stage with intent, diff --staged, commit with an intent message; no blind shortcuts.",
      "File states are read from the three areas, and a staged-and-modified file is two versions awaiting two decisions, not a tool error.",
      "Partial staging add -p dismantles a mixed session into logical snapshots, provided each snapshot builds alone and is tested as staged.",
      "An atomic commit is one coherent intent that builds, is understood, and reverts alone, whatever its file count.",
      "Conventional Commits messages with type, scope, imperative description and why-body, and --amend only to fix the last snapshot before publishing.",
    ],
    glossary: [
      {
        term: "Hunk",
        definition: {
          ar: "مقطع تعديل في `diff`: مجموعة أسطر متجاورة متغيرة مع سياقها، وحدة قرار التحضير الجزئي.",
          en: "A diff hunk: a group of adjacent changed lines with context, the unit of partial-staging decisions.",
        },
      },
      {
        term: "Atomic Commit",
        definition: {
          ar: "لقطة ذرية: تغيير منطقي واحد مكتمل يبني ويُفهم ويُسترجع وحده دون جرّ قصود غريبة.",
          en: "Atomic commit: one complete logical change that builds, is understood, and reverts alone without dragging foreign intents.",
        },
      },
      {
        term: "Partial Staging",
        definition: {
          ar: "تحضير جزئي بـ`add -p`: اختيار مقاطع من ملف واحد للقطة القادمة وترك بقية تعديلاته في شجرة العمل.",
          en: "Partial staging with add -p: choosing hunks of one file for the next snapshot and leaving its other edits in the working tree.",
        },
      },
      {
        term: "Conventional Commits",
        definition: {
          ar: "صيغة رسائل بنوع ونطاق ووصف أمرّي وجسم يشرح لماذا، تجعل التاريخ قابلًا للبحث وتوليد سجل تغييرات.",
          en: "A message format with type, scope, imperative description and why-body, making history searchable and changelog-generating.",
        },
      },
      {
        term: "Amend",
        definition: {
          ar: "إعادة كتابة آخر لقطة بدمج تحضير حالي فيها أو تعديل رسالتها، ببصمة جديدة، قبل النشر فقط.",
          en: "Rewriting the last snapshot by merging current index into it or editing its message, with a new hash, only before publishing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-staging-commits-demo.js
// يحاكي آلة حالات التجهيز والتجهيز الجزئي (الأجزاء).
// شغّل بـ: node git-staging-commits-demo.js

// الملف قائمة أجزاء. HEAD والفهرس وشجرة العمل كل منها
// يحمل نسخته من كل جزء: ثلاث نسخ يمكن أن تتعايش.
const head = { fix: "total = items", rename: "subtotal", comment: "// old" };
let index = Object.assign({}, head);
let working = Object.assign({}, head);

function stateOf(name) {
  const staged = index[name] !== head[name];
  const modified = working[name] !== index[name];
  if (staged && modified) return "MM staged+modified";
  if (staged) return "M  staged";
  if (modified) return " M modified";
  return "   clean";
}
function status(label) {
  console.log(label);
  for (const name of Object.keys(head)) console.log("  " + stateOf(name) + "  " + name);
}

// جلسة فوضوية: ثلاث نيات عُدّلت دفعة في ملف واحد.
working.fix = "total = items + tax";
working.rename = "itemsTotal";
working.comment = "// includes tax";
status("After mixed edits (nothing staged):");

// git add -p: جهّز جزء إصلاح الخطأ فقط.
index.fix = working.fix;
status("After add -p choosing only the fix hunk:");
console.log("staged diff would show: fix:", head.fix, "->", index.fix);

// الالتزام يجمّد الفهرس؛ التعديلات الباقية تبقى في شجرة العمل.
const committed = Object.assign({}, index);
Object.assign(head, index);
console.log("committed fix(cart):", committed.fix);
status("After commit (rename + comment still pending):");

// جهّز الباقي في التزام ذرّي ثانٍ.
index = Object.assign({}, working);
Object.assign(head, index);
status("After second commit:");
console.log("Two atomic snapshots from one chaotic session.");`,
    quiz: [
      {
        questionAr:
          "ملف يظهر في `git status` تحت «Changes to be committed» و«Changes not staged» معًا. ما التفسير الصحيح؟",
        questionEn:
          "A file appears in git status under both 'Changes to be committed' and 'Changes not staged'. What is the correct explanation?",
        optionsAr: [
          "خلل في `Git`؛ احذف منطقة التحضير وأعد البدء",
          "الملف مكرر في مجلدين مختلفين",
          "لديه نسخة محضّرة ستدخل اللقطة القادمة ونسخة شجرة عمل أحدث عدّلتها بعد التحضير تنتظر قرارًا منفصلًا",
          "الملف محذوف ومضاف في آن واحد حتمًا",
        ],
        optionsEn: [
          "A Git bug; delete the index and restart",
          "The file is duplicated in two different folders",
          "It has a staged version entering the next snapshot and a newer working-tree version edited after staging awaiting a separate decision",
          "The file is necessarily deleted and added at once",
        ],
        answer: 2,
        explanationAr:
          "التحضير نسخ لحظي؛ التحرير بعده يصنع نسخة ثالثة. القسمان معًا صورة صادقة لنسختين مختلفتين، وقرارك: إعادة تحضير أو التزام المحضّر وترك الأحدث.",
        explanationEn:
          "Staging is an instant copy; editing after it creates a third version. Both sections together honestly picture two different versions; your decision: re-stage, or commit the staged and leave the newer.",
      },
      {
        questionAr:
          "في ملف واحد أصلحت خطأ وأعدت تسمية متغير وجربت ميزة نصف منجزة. ما الطريقة المحترفة للالتزام؟",
        questionEn:
          "In one file you fixed a bug, renamed a variable, and tried a half-finished feature. What is the professional way to commit?",
        optionsAr: [
          "لقطة واحدة برسالة شاملة تذكر الثلاثة",
          "حذف التجربة وإعادة العمل كله بترتيب نظيف",
          "التزام الملف كاملًا ثلاث مرات برسائل مختلفة",
          "`git add -p` لاختيار مقاطع كل قصد في لقطة ذرية منفصلة، وترك التجربة في شجرة العمل حتى تكتمل",
        ],
        optionsEn: [
          "One snapshot with a comprehensive message mentioning all three",
          "Delete the experiment and redo all work in clean order",
          "Commit the whole file three times with different messages",
          "git add -p to choose each intent's hunks into a separate atomic snapshot, leaving the experiment in the working tree until complete",
        ],
        answer: 3,
        explanationAr:
          "التحضير الجزئي وُجد لهذا بالضبط: فك تشابك جلسة مخلوطة إلى قصود قابلة للمراجعة والاسترجاع منفصلة، دون إعادة عمل أو لقطة مخلوطة.",
        explanationEn:
          "Partial staging exists exactly for this: untangling a mixed session into separately reviewable and revertible intents, without redoing work or a mixed snapshot.",
      },
      {
        questionAr:
          "أي رسالة `Commit` هي الأقوى مهنيًا لإصلاح تسرب جلسات منتهية؟",
        questionEn:
          "Which commit message is professionally strongest for fixing expired-session leakage?",
        optionsAr: [
          "`fix(auth): reject expired tokens before session lookup` مع جسم يشرح أن الجلسات كانت تبقى صالحة ساعة بعد الانتهاء",
          "`fix` فقط، فالفرق يشرح كل شيء",
          "`تعديلات نهائية على ملف auth.js وسطرين آخرين`",
          "`Fixed the bug where expired tokens were still working in auth` بصيغة ماضٍ وبلا نوع",
        ],
        optionsEn: [
          "fix(auth): reject expired tokens before session lookup, with a body explaining sessions stayed valid an hour past expiry",
          "Just 'fix', since the diff explains everything",
          "'Final changes to auth.js and two other lines'",
          "'Fixed the bug where expired tokens were still working in auth' in past tense with no type",
        ],
        answer: 0,
        explanationAr:
          "نوع ونطاق ووصف أمرّي قصير، وجسم يشرح لماذا وخطورة المشكلة. الفرق يقول ماذا تغير، والرسالة وحدها تحفظ سبب التغيير لقارئ مستقبلي.",
        explanationEn:
          "Type, scope and short imperative description, with a body explaining why and the problem's severity. The diff says what changed; only the message preserves the reason for a future reader.",
      },
      {
        questionAr:
          "دفعت لقطتك إلى مستودع الفريق، ثم اكتشفت سطر تنقيح منسيًا فيها. ما الإصلاح الصحيح؟",
        questionEn:
          "You pushed your snapshot to the team repository, then discovered a forgotten debug line in it. What is the correct fix?",
        optionsAr: [
          "`git commit --amend` ثم دفع قسري ليحل التاريخ المصحح محل القديم عند الجميع",
          "لقطة تصحيحية جديدة تزيل سطر التنقيح برسالة واضحة، لأن المنشور تاريخ يملكه غيرك ولا يُعاد كتابته",
          "تجاهله؛ أسطر التنقيح لا تضر في الإنتاج",
          "حذف المستودع وإعادة إنشائه نظيفًا",
        ],
        optionsEn: [
          "git commit --amend then force-push so corrected history replaces the old for everyone",
          "A new corrective snapshot removing the debug line with a clear message, because published history is owned by others and is not rewritten",
          "Ignore it; debug lines do no harm in production",
          "Delete the repository and recreate it clean",
        ],
        answer: 1,
        explanationAr:
          "`--amend` لما لم يغادر جهازك. بعد النشر، إعادة الكتابة تصنع تاريخًا موازيًا متعارضًا؛ التصحيح بلقطة جديدة صادقة هو الطريق المهني.",
        explanationEn:
          "--amend is for what has not left your machine. After publishing, rewriting creates conflicting parallel history; correcting with an honest new snapshot is the professional path.",
      },
    ],
  },
  {
    slug: "git-history-inspection",
    titleAr:
      "فحص التاريخ كمحقق: `log` برسم بياني، و`show`، ونطاقات `diff`، و`blame`، ومدخل `bisect`، والبحث بـ`log -S` و`-G`",
    titleEn:
      "Inspecting history like a detective: log graph, show, diff ranges, blame, bisect intro, and searching with log -S and -G",
    summaryAr:
      "التاريخ الذي كتبته بلقطات ذرية ورسائل واضحة في الدرس السابق يصبح الآن أداة تحقيق. هذا الدرس يعلّمك قراءة التاريخ لا مجرد عرضه: `git log` بخياراته التي تحوّله من قائمة طويلة إلى رسم بياني للفروع والدمج (`--graph --oneline --all --decorate`)، وتصفيته بالمؤلف والتاريخ والمسار والرسالة. و`git show` لفتح لقطة واحدة بفرقها كاملًا أو ملف عند لقطة بعينها. ونطاقات المقارنة بنقطتين وثلاث نقاط (`A..B` و`A...B`) للإجابة عن أسئلة دقيقة: ماذا سيجلب الدمج، وماذا تغير منذ نقطة التفرع. و`git blame` لمعرفة آخر من لمس كل سطر ومتى ولماذا — أداة فهم سياق لا أداة لوم — مع تتبع النقل وإعادة التسمية. ومدخل `git bisect` للبحث الثنائي عن اللقطة التي أدخلت خطأ عبر تاريخ طويل بخطوات لوغاريتمية. والبحث في محتوى التاريخ نفسه بـ`log -S` عن ظهور سلسلة أو اختفائها وبـ`-G` عن نمط تعبير منتظم. من يتقن الفحص لا يسأل «من كسر هذا؟» بل يثبت متى ولماذا وكيف يُصلح.",
    summaryEn:
      "The history you wrote with atomic snapshots and clear messages in the previous lesson now becomes an investigation tool. This lesson teaches reading history, not merely displaying it: git log with options turning it from a long list into a branch-and-merge graph (--graph --oneline --all --decorate), filtered by author, date, path and message. git show to open one snapshot with its full diff, or a file at a specific snapshot. Comparison ranges with two dots and three dots (A..B and A...B) answering precise questions: what a merge will bring, and what changed since the branching point. git blame to know who last touched each line, when and why—a context-understanding tool, not a blame tool—with move and rename following. An intro to git bisect for binary-searching the snapshot that introduced a bug across long history in logarithmic steps. And searching history content itself with log -S for a string's appearance or disappearance and -G for a regex pattern. Whoever masters inspection does not ask 'who broke this?' but proves when, why, and how to fix it.",
    duration: "130 دقيقة",
    source:
      "https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History",
    prerequisitesAr: [
      "الدرس السابق: لقطات ذرية ورسائل `Conventional`؛ جودة الفحص هنا تتناسب طرديًا مع جودة التاريخ الذي كتبته هناك.",
      "مستودع تدريبي فيه عشر لقطات على الأقل وفرع أو فرعان إن أمكن، لتكون الرسوم والنطاقات ذات معنى مرئي.",
      "إلمام أساسي بتعبيرات منتظمة (`Regex`) بسيطة للبحث بـ`-G`، دون حاجة لإتقانها المتقدم.",
    ],
    prerequisitesEn: [
      "The previous lesson: atomic snapshots and conventional messages; inspection quality here is directly proportional to the history quality you wrote there.",
      "A practice repository with at least ten snapshots and a branch or two if possible, so graphs and ranges have visible meaning.",
      "Basic familiarity with simple regular expressions for -G searching, without needing advanced mastery.",
    ],
    objectivesAr: [
      "قراءة `git log --graph --oneline --all --decorate` كخريطة فروع ودمج، وتصفية التاريخ بالمؤلف والتاريخ والمسار ونص الرسالة.",
      "استخدام `git show` لفتح لقطة بفرقها، وملف عند لقطة محددة، دون لمس شجرة العمل.",
      "التمييز بين نطاقي `A..B` و`A...B` واختيار الصحيح لسؤال الدمج أو سؤال ما تغير منذ التفرع.",
      "استخدام `git blame` لفهم سياق سطر — آخر لمسة ولقطتها ورسالتها — مع تجاهل التنسيق وتتبع النقل عند الحاجة.",
      "تشغيل `git bisect` لإيجاد لقطة إدخال خطأ بحثًا ثنائيًا، والبحث في المحتوى بـ`log -S` و`-G` عن ظهور أو اختفاء نص.",
    ],
    objectivesEn: [
      "Read git log --graph --oneline --all --decorate as a branch and merge map, filtering history by author, date, path and message text.",
      "Use git show to open a snapshot with its diff, and a file at a specific snapshot, without touching the working tree.",
      "Distinguish ranges A..B and A...B and choose correctly for the merge question or the changed-since-branching question.",
      "Use git blame to understand a line's context—last touch, its snapshot and message—ignoring whitespace and following moves when needed.",
      "Run git bisect to binary-search the bug-introducing snapshot, and search content with log -S and -G for text appearance or disappearance.",
    ],
    explanationAr: [
      "أمر `git log` بلا خيارات يعرض التاريخ كاملًا برسائله الكاملة، وهو مفيد مرة ومرهق دائمًا. الصيغة اليومية للمحترف: `git log --graph --oneline --all --decorate` — رسم بياني بخطوط تصل اللقطات بأبويها فيُرى التفرع والدمج، وسطر واحد لكل لقطة ببصمتها المختصرة ورسالتها الأولى، وكل الفروع لا الحالي فقط، وزخارف تسمي أطراف الفروع والوسوم و`HEAD`. بهذه الخريطة تجيب بنظرة: أين فرعي من `main`، وهل دُمج، وكم لقطة بيننا. ثم التصفية تجعل التاريخ الطويل قابلًا للسؤال: `--author` بمؤلف، و`--since` و`--until` بزمن، ومسار ملف بعد `--` لتاريخ ملف واحد، و`--grep` بنص رسالة، و`-n` بعدد. و`--stat` يضيف ملفات كل لقطة وأحجام تغييرها، و`-p` فرقها كاملًا حين تحتاج العمق. التاريخ الجيد الرسائل يجعل `--grep` بحثًا في القصد لا في الضجيج.",
      "حين تحدد لقطة مشتبهًا بها، `git show <commit>` يفتحها: رسالتها الكاملة وفرقها عن أبيها، فترى القصد والتنفيذ معًا. و`git show <commit>:<path>` يعرض ملفًا كما كان في تلك اللقطة دون تبديل فرع أو لمس شجرة عملك، وهو أسرع جواب عن «كيف كان هذا الملف قبل التغيير؟». أما نطاقات المقارنة فدقتها في النقاط: `A..B` يعني اللقطات في `B` وليست في `A` — ما سيجلبه دمج `B` إلى `A` أو دفعك إلى خادم — و`git log main..feature` قائمة عمل فرعك بالضبط. و`A...B` بثلاث نقاط يعني التماثل: ما في أي منهما وليس في قاعدتهما المشتركة، وفي `diff` تحديدًا `git diff A...B` يقارن `B` بنقطة التفرع المشتركة، فيريك تغييرات فرعك وحدها دون ضجيج ما تقدم به `main` أثناء عملك؛ وهو ما تعرضه منصات المراجعة فعليًا. خلط النطاقين ينتج فروقًا عملاقة مضللة تنسب إليك تغييرات غيرك.",
      "أمر `git blame <file>` يعلّق كل سطر بآخر لقطة لمسته: بصمتها ومؤلفها وتاريخها ورقم السطر الأصلي. اسمه مؤسف؛ استخدامه المهني فهم السياق لا توزيع اللوم: سطر غريب يبدو خطأ قد يكون إصلاحًا مقصودًا لحالة حدّية، ورسالة لقطته تشرح لماذا قبل أن «تصلّحه» وتعيد الخطأ. من `blame` تقفز إلى `git show` للقطة فتقرأ القصد كاملًا. خيارات تنقذه من الضجيج: `-w` لتجاهل تغييرات المسافات فلا يسرق إعادة تنسيق شاملة ملكية كل سطر، و`-M` و`-C` لتتبع الأسطر المنقولة والمنسوخة بين الملفات، ونطاق أسطر `-L` للتركيز على دالة واحدة. وحين يطاردك سطر عبر إعادة تسمية ملف، فـ`git log --follow -- <file>` يتتبع تاريخه عبر الأسماء. القاعدة الأخلاقية والعملية معًا: `blame` يجيب متى ولماذا تغير، لا من نلوم؛ الفرق بين فريق يتعلم وفريق يخفي أخطاءه يبدأ من هذا الاستخدام.",
      "حين تعرف أن خطأ لم يكن موجودًا في إصدار قديم وموجود الآن، فالبحث الخطي في مئات اللقطات هدر؛ `git bisect` بحث ثنائي مؤتمت: تعلّم لقطة سيئة (`bisect bad`) ولقطة جيدة معروفة (`bisect good <old>`)، فيستخرج `Git` لقطة المنتصف إلى شجرة عملك، تختبر وتعلّمها جيدة أو سيئة، ويتكرر التنصيف حتى يعزل اللقطة الأولى السيئة بالضبط — نحو عشر خطوات لألف لقطة. ويمكن أتمتته كاملًا بـ`bisect run <script>` إن كان لديك اختبار يفشل بوجود الخطأ وينجح بغيابه، وهنا تظهر قيمة اللقطات الذرية البانية: كل محطة فحص يجب أن تبني وتُختبر وحدها. وأخيرًا البحث في المحتوى: `git log -S 'functionName'` يجد اللقطات التي تغير فيها عدد مرات ظهور السلسلة — أُضيفت أو حُذفت — و`-G 'regex'` يجد أي لقطة مسّ فرقها نمطًا، أوسع وأضجيج. بهما تجيب: متى دخلت هذه الدالة، ومتى اختفى هذا الإعداد، ومن لمس هذا النص عبر التاريخ كله.",
    ],
    explanationEn: [
      "git log with no options shows full history with full messages, useful once and exhausting always. The professional daily form: git log --graph --oneline --all --decorate—a graph with lines connecting snapshots to parents so branching and merging are visible, one line per snapshot with short hash and first message line, all branches not just current, and decorations naming branch tips, tags and HEAD. With this map you answer at a glance: where is my branch relative to main, was it merged, how many snapshots between us. Then filtering makes long history question-able: --author by author, --since and --until by time, a file path after -- for one file's history, --grep by message text, -n by count. --stat adds each snapshot's files and change sizes, and -p its full diff when you need depth. Well-messaged history makes --grep a search in intent, not noise.",
      "When you identify a suspect snapshot, git show <commit> opens it: full message and diff against its parent, so you see intent and execution together. git show <commit>:<path> displays a file as it was in that snapshot without switching branches or touching your working tree, the fastest answer to 'how was this file before the change?'. Comparison ranges' precision is in the dots: A..B means snapshots in B not in A—what merging B into A or pushing will bring—and git log main..feature is exactly your branch's work list. A...B with three dots means symmetric difference: what is in either but not their common base, and in diff specifically git diff A...B compares B against the common branching point, showing your branch's changes alone without noise from main advancing while you worked; it is what review platforms actually display. Confusing the ranges produces giant misleading diffs attributing others' changes to you.",
      "git blame <file> annotates each line with the last snapshot that touched it: hash, author, date and original line number. Its name is unfortunate; its professional use is understanding context, not distributing blame: a strange line that looks like a bug may be a deliberate fix for an edge case, and its snapshot's message explains why before you 'fix' it and reintroduce the bug. From blame you jump to git show for the snapshot and read the full intent. Options rescue it from noise: -w to ignore whitespace changes so a mass reformat does not steal ownership of every line, -M and -C to follow moved and copied lines between files, and a line range -L to focus on one function. When a line haunts you across a file rename, git log --follow -- <file> traces its history across names. The ethical and practical rule together: blame answers when and why it changed, not whom to blame; the difference between a team that learns and one that hides its mistakes starts with this usage.",
      "When you know a bug was absent in an old release and present now, linear search through hundreds of snapshots is waste; git bisect is automated binary search: mark a bad snapshot (bisect bad) and a known good one (bisect good <old>), Git checks out the midpoint snapshot into your working tree, you test and mark it good or bad, and halving repeats until it isolates the exact first bad snapshot—about ten steps for a thousand snapshots. It can be fully automated with bisect run <script> if you have a test failing with the bug and passing without it, and here atomic building snapshots show their value: every checkpoint must build and test alone. Finally, content search: git log -S 'functionName' finds snapshots where the string's occurrence count changed—added or removed—and -G 'regex' finds any snapshot whose diff touched a pattern, broader and noisier. With them you answer: when did this function enter, when did this setting vanish, who touched this text across all history.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة التاريخ وتصفيتها: `log` يجيب أسئلة لا يعرض قوائم",
          en: "Mapping and filtering history: log answers questions, not lists",
        },
        paragraphs: {
          ar: [
            "ابدأ كل تحقيق بالخريطة: `git log --graph --oneline --all --decorate -20` ترى الفروع والدمج وأطرافها في شاشة واحدة. الخطوط الرأسية فروع متوازية، ونقاط الالتقاء لقطات دمج بأبوين، والزخارف بين قوسين أسماء الفروع والوسوم عند أطرافها وموضع `HEAD`. من هذه الصورة تعرف إن كان فرعك متقدمًا أو متأخرًا أو منفصلًا عن `main` قبل أي عملية دمج أو دفع. واختصارها في إعدادك باسم مستعار (`Alias`) مثل `git lg` عادة محترفين؛ تاريخ يُقرأ بسهولة تاريخ يُقرأ فعلًا قبل القرارات لا بعد الكوارث.",
            "ثم صفِّ بحسب سؤالك لا بحسب فضولك. تاريخ ملف واحد: `git log --oneline -- src/auth.js`، ومع `--follow` عبر إعادة التسمية. عملك هذا الأسبوع: `--author` باسمك و`--since` بتاريخ. لقطات إصلاحات منطقة: `--grep` بنمط رسالة مثل `fix(auth)`. وما سيجلبه فرع: نطاق `main..feature`. واجمع الخيارات بحرية؛ فهي تتقاطع تصفيةً. و`--stat` حين يهمك حجم التغيير وملفاته دون فرقه، و`-p` حين تحتاج الفرق نفسه لقطة لقطة. مهارة الفحص ليست حفظ الخيارات بل صياغة السؤال أولًا: ماذا أريد أن أعرف بالضبط، وأي تصفية تعزله؟",
          ],
          en: [
            "Start every investigation with the map: git log --graph --oneline --all --decorate -20 shows branches, merges and their tips on one screen. Vertical lines are parallel branches, meeting points are merge snapshots with two parents, and decorations in parentheses are branch and tag names at their tips and HEAD's position. From this picture you know whether your branch is ahead, behind or diverged from main before any merge or push. Aliasing it in your config as something like git lg is a professional habit; history that is easy to read is history actually read before decisions, not after disasters.",
            "Then filter by your question, not your curiosity. One file's history: git log --oneline -- src/auth.js, with --follow across renames. Your work this week: --author with your name and --since with a date. A region's fix snapshots: --grep with a message pattern like fix(auth). What a branch will bring: the range main..feature. Combine options freely; they intersect as filters. --stat when change size and files matter without the diff, -p when you need the diff itself snapshot by snapshot. Inspection skill is not memorizing options but formulating the question first: what exactly do I want to know, and which filter isolates it?",
          ],
        },
        code: {
          language: "bash",
          snippet: `git log --graph --oneline --all --decorate -15
# * a1b2c3d (HEAD -> feature/auth) fix(auth): reject expired tokens
# * e4f5g6h feat(auth): add token refresh
# | * i7j8k9l (main) docs(readme): update setup steps
# |/
# * m1n2o3p feat(cart): add discount field
git log --oneline main..feature/auth     # بالضبط عمل فرعي
git log --oneline --follow -- src/auth.js  # ملف واحد، عبر إعادات التسمية
git log --oneline --grep="fix(auth)"     # ابحث عن النية في الرسائل
git log --oneline --since="2 weeks ago" --author="Your Name"
git config --global alias.lg "log --graph --oneline --all --decorate"`,
          explanation: {
            ar: "خريطة فروع ودمج في شاشة، ثم تصفيات بحسب النطاق والملف والرسالة والمؤلف والزمن، واسم مستعار يجعل الخريطة عادة يومية.",
            en: "A branch-and-merge map on one screen, then filters by range, file, message, author and time, with an alias making the map a daily habit.",
          },
          expectedOutput:
            "The graph shows feature/auth diverged from main; each filter returns only the snapshots matching its question.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صِغ السؤال قبل اختيار خيارات `log`",
            en: "Tip: formulate the question before choosing log options",
          },
          body: {
            ar: "«ما لقطات فرعي؟» نطاق، و«متى تغير هذا الملف؟» مسار مع `--follow`، و«من أصلح المصادقة؟» بحث رسالة. سؤال دقيق يعني تصفية واحدة وجوابًا في ثوانٍ بدل تمرير تاريخ كامل بعين متعبة.",
            en: "'What are my branch's snapshots?' is a range, 'when did this file change?' is a path with --follow, 'who fixed auth?' is a message search. A precise question means one filter and an answer in seconds instead of scrolling full history with tired eyes.",
          },
        },
      },
      {
        title: {
          ar: "`show` ونطاقات النقطتين والثلاث: مقارنة دقيقة بلا ضجيج غيرك",
          en: "show and two-dot vs three-dot ranges: precise comparison without others' noise",
        },
        paragraphs: {
          ar: [
            "بعد تحديد لقطة من الخريطة، افتحها بـ`git show`: الرسالة الكاملة بجسمها، ثم الفرق عن أبيها. هكذا تقرأ القصد والتنفيذ معًا وتحكم إن كان التغيير صوابًا أو مصدر خطأ. ولملف عند لقطة: `git show HEAD~3:src/auth.js` يعرض نسخته قبل ثلاث لقطات دون لمس شجرة عملك، و`git show main:README.md` نسخة فرع آخر وأنت على فرعك. هذه القراءة بلا تبديل تحمي عملك الجاري من عبث التحقيق؛ لا حاجة لاستخراج لقطات قديمة فوق تعديلات غير ملتزمة إلا في `bisect` المنظم. وقارن ملفًا بين لقطتين بـ`git diff A B -- path` حين يهمك ملف واحد لا المشروع كله.",
            "النطاقات مصدر أخطاء صامتة، فثبّت معناها بمثال: تفرعت من `main` عند لقطة قاعدة، ثم تقدم `main` بلقطات زملائك وتقدم فرعك بلقطاتك. ‏`git log main..feature` لقطاتك وحدك، و`git log feature..main` ما فاتك من زملائك. و`git diff main...feature` بثلاث نقاط يقارن فرعك بنقطة التفرع، فيريك تغييراتك وحدها كما سيراها مراجعك، بينما `git diff main..feature` بنقطتين يقارن الطرفين الحاليين مباشرة فيخلط تغييراتك بعكس تغييرات زملائك ويبدو فرقًا عملاقًا مضللًا. قاعدة عملية: لمراجعة عمل فرع استخدم ثلاث نقاط، ولمعرفة ما سيجلبه دمج أو دفع استخدم نقطتين في `log`.",
          ],
          en: [
            "After identifying a snapshot from the map, open it with git show: the full message with its body, then the diff against its parent. Thus you read intent and execution together and judge whether the change was right or a bug source. For a file at a snapshot: git show HEAD~3:src/auth.js displays its version three snapshots ago without touching your working tree, and git show main:README.md another branch's version while you stand on yours. This switch-free reading protects your ongoing work from investigation mess; no need to check out old snapshots over uncommitted edits except in organized bisect. Compare one file between two snapshots with git diff A B -- path when one file matters, not the whole project.",
            "Ranges are a source of silent errors, so fix their meaning with an example: you branched from main at a base snapshot, then main advanced with teammates' snapshots and your branch with yours. git log main..feature is your snapshots alone, git log feature..main what you missed from teammates. git diff main...feature with three dots compares your branch to the branching point, showing your changes alone as your reviewer will see them, while git diff main..feature with two dots compares current tips directly, mixing your changes with the inverse of teammates' and looking like a giant misleading diff. Practical rule: to review branch work use three dots; to know what a merge or push will bring use two dots in log.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git show a1b2c3d                 # رسالة كاملة + فرق لقطة واحدة
git show HEAD~3:src/auth.js      # ملف كما كان قبل 3 لقطات
git show main:README.md          # ملف فرع آخر، بلا تبديل
git log --oneline main..feature/auth    # لقطاتي فقط
git log --oneline feature/auth..main    # ما ينقصني من main
git diff main...feature/auth --stat     # تغييراتي منذ التفرع
git diff main..feature/auth --stat      # طرف لطرف: يشمل معكوس الآخرين
git diff HEAD~1 HEAD -- src/auth.js     # ملف واحد بين لقطتين`,
          explanation: {
            ar: "فتح لقطة وملف عند لقطة دون تبديل، ونطاقا نقطتين للقطات وثلاث نقاط لفرق الفرع منذ التفرع، بلا خلط تغييرات الزملاء بعملك.",
            en: "Opening a snapshot and a file at a snapshot without switching, two-dot range for snapshots and three-dot for branch diff since branching, without mixing teammates' changes into your work.",
          },
          expectedOutput:
            "Three-dot diff stat lists only your branch's files; two-dot stat additionally lists files changed on main since you branched.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة فحص لأي سؤال؟",
            en: "Decision table: which inspection tool for which question?",
          },
          headers: {
            ar: ["سؤال التحقيق", "الأداة", "ما تراه", "فخ شائع"],
            en: [
              "Investigation question",
              "Tool",
              "What you see",
              "Common trap",
            ],
          },
          rows: [
            {
              cellsAr: [
                "أين فرعي من `main`؟",
                "`log --graph --all --decorate`",
                "خريطة فروع ودمج وأطراف مسماة",
                "قراءة قائمة خطية وتخمين التفرع",
              ],
              cellsEn: [
                "Where is my branch vs main?",
                "log --graph --all --decorate",
                "Branch/merge map with named tips",
                "Reading a linear list and guessing branching",
              ],
            },
            {
              cellsAr: [
                "ماذا فعلت هذه اللقطة ولماذا؟",
                "`git show <commit>`",
                "رسالة كاملة وفرق عن الأب",
                "الحكم من سطر الرسالة وحده دون الفرق",
              ],
              cellsEn: [
                "What did this snapshot do and why?",
                "git show <commit>",
                "Full message and diff vs parent",
                "Judging from the message line alone without the diff",
              ],
            },
            {
              cellsAr: [
                "ماذا سيجلبه دمج فرعي؟",
                "`log main..feature` و`diff main...feature`",
                "لقطاتي وحدها وفرقها منذ التفرع",
                "نقطتان في `diff` تخلطان تغييرات الزملاء",
              ],
              cellsEn: [
                "What will merging my branch bring?",
                "log main..feature and diff main...feature",
                "My snapshots alone and their diff since branching",
                "Two dots in diff mixing teammates' changes",
              ],
            },
            {
              cellsAr: [
                "لماذا هذا السطر الغريب هنا؟",
                "`blame -w` ثم `show` للقطته",
                "آخر لمسة ورسالة قصدها الكاملة",
                "إعادة تنسيق تسرق الملكية دون `-w`",
              ],
              cellsEn: [
                "Why is this strange line here?",
                "blame -w then show its snapshot",
                "Last touch and its full intent message",
                "A reformat stealing ownership without -w",
              ],
            },
            {
              cellsAr: [
                "أي لقطة أدخلت الخطأ؟",
                "`bisect` بين جيدة معروفة وسيئة حالية",
                "أول لقطة سيئة بعزل ثنائي",
                "لقطات لا تبني تكسر محطات الفحص",
              ],
              cellsEn: [
                "Which snapshot introduced the bug?",
                "bisect between known good and current bad",
                "First bad snapshot by binary isolation",
                "Non-building snapshots breaking checkpoints",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نقطتان في `diff` تنسبان إليك عمل غيرك",
            en: "Warning: two dots in diff attribute others' work to you",
          },
          body: {
            ar: "مقارنة طرفي فرعين متباعدين مباشرة تخلط تغييراتك بعكس ما تقدم به الطرف الآخر. لمراجعة عمل فرع منذ تفرعه استخدم ثلاث نقاط دائمًا، كما تفعل منصات المراجعة.",
            en: "Comparing diverged branch tips directly mixes your changes with the inverse of the other side's progress. To review branch work since branching always use three dots, as review platforms do.",
          },
        },
      },
      {
        title: {
          ar: "`blame` للسياق و`bisect` للعزل والبحث بالمحتوى `-S` و`-G`",
          en: "blame for context, bisect for isolation, and content search -S and -G",
        },
        paragraphs: {
          ar: [
            "سطر غريب في شيفرة قديمة: لا تحذفه قبل فهمه. ‏`git blame -w -L 40,60 src/auth.js` يريك آخر لقطة لمست كل سطر في النطاق متجاهلًا التنسيق، فتأخذ بصمة اللقطة إلى `git show` وتقرأ رسالتها: غالبًا إصلاح حالة حدّية موثق بجسم رسالة جيد، فيتحول «خطأ واضح» إلى حكمة محفوظة. وإن كان السطر منقولًا من ملف آخر فـ`-M` و`-C` يتتبعان أصله. استخدم `blame` بصوت عالٍ في فريقك بلغة السياق — «لقطة كذا أضافت هذا لسبب كذا» — لا بلغة الأشخاص؛ فريق يخاف `blame` يخفي أخطاءه، وفريق يثق به يوثق قصده في الرسائل لأنه يعرف أنها ستُقرأ.",
            "وحين يظهر خطأ لا تعرف مدخله، `bisect` يعزله بلا تخمين: علّم الحالي سيئًا وإصدارًا قديمًا سليمًا جيدًا، واختبر كل منتصف يعرضه عليك وعلّمه، حتى يسمي لك أول لقطة سيئة بفرقها ورسالتها. أتمته بـ`bisect run` مع سكربت اختبار يخرج بصفر عند السلامة وبغير صفر عند الخطأ، فيعمل وحده عبر مئات اللقطات. واختم التحقيق بالبحث بالمحتوى: `log -S 'refreshToken'` يجد لقطات ظهور السلسلة واختفائها عبر التاريخ، و`log -G 'token.*expir'` يجد كل فرق مسّ نمطًا. الأول دقيق لولادة نص وموته، والثاني واسع لتتبع موضوع عبر صياغات متغيرة. بهذه الأدوات مجتمعة يصبح التاريخ ذاكرة مشروع قابلة للاستجواب لا أرشيفًا صامتًا.",
          ],
          en: [
            "A strange line in old code: do not delete it before understanding it. git blame -w -L 40,60 src/auth.js shows the last snapshot touching each line in the range ignoring formatting; take that snapshot's hash to git show and read its message: usually a documented edge-case fix with a good message body, turning an 'obvious bug' into preserved wisdom. If the line was moved from another file, -M and -C trace its origin. Use blame aloud in your team in context language—'snapshot X added this for reason Y'—not people language; a team fearing blame hides its mistakes, and a team trusting it documents intent in messages knowing they will be read.",
            "When a bug appears whose entry you do not know, bisect isolates it without guessing: mark current bad and an old healthy release good, test each midpoint it presents and mark it, until it names the first bad snapshot with its diff and message. Automate with bisect run and a test script exiting zero when healthy and non-zero when buggy, and it works alone across hundreds of snapshots. Close the investigation with content search: log -S 'refreshToken' finds snapshots where the string appeared and vanished across history, and log -G 'token.*expir' finds every diff touching a pattern. The first is precise for a text's birth and death, the second broad for tracking a topic across changing phrasings. Together these tools make history an interrogable project memory, not a silent archive.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git blame -w -L 40,60 src/auth.js
# a1b2c3d4 (Your Name 2026-12-20 41) if (token.expired) return reject();
git show a1b2c3d4        # اقرأ لماذا يوجد ذلك السطر قبل لمسه

git bisect start
git bisect bad HEAD
git bisect good v1.2.0          # آخر إصدار سليم معروف
# Git يفحص نقاط المنتصف؛ اختبر كلًا، ثم:
git bisect good                 # أو: git bisect bad
# ... يتكرر ~log2(N) مرة، ثم يسمي أول التزام سيئ
git bisect reset                # عد لفرعك

git log --oneline -S "refreshToken" -- src/   # ميلاد/موت سلسلة
git log --oneline -G "token.*expir"           # أي فرق يلمس النمط`,
          explanation: {
            ar: "سياق سطر من `blame` إلى رسالة لقطته، وعزل لقطة الخطأ بتنصيف مؤتمت، وبحث محتوى عن ولادة سلسلة أو نمط عبر التاريخ.",
            en: "Line context from blame to its snapshot's message, bug-snapshot isolation by automated halving, and content search for a string's or pattern's history.",
          },
          expectedOutput:
            "Blame names the snapshot behind the guard line; bisect ends naming the first bad commit; -S lists only snapshots where refreshToken appeared or vanished.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `bisect` يكافئ اللقطات الذرية البانية",
            en: "Note: bisect rewards atomic building snapshots",
          },
          body: {
            ar: "كل محطة تنصيف يجب أن تبني وتُختبر وحدها ليكون حكم جيد/سيئ ممكنًا. تاريخ بلقطات مخلوطة لا تبني يجعل العزل تخمينًا؛ حرفة الدرس السابق هي وقود تحقيق هذا الدرس.",
            en: "Every halving checkpoint must build and test alone for a good/bad judgment to be possible. History with mixed non-building snapshots makes isolation guesswork; the previous lesson's craft is this lesson's investigation fuel.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `blame` للوم الأشخاص لا لفهم السياق",
          en: "Using blame to fault people, not understand context",
        },
        body: {
          ar: "آخر من لمس سطرًا قد يكون منسّقه أو ناقله لا صاحب قراره، ورسالة اللقطة أهم من اسم مؤلفها. فريق يعاقب بـ`blame` يتعلم إخفاء الأخطاء وتجنب لمس الشيفرة القديمة؛ اسأل لماذا تغير لا من نلوم.",
          en: "The last person to touch a line may be its formatter or mover, not its decision maker, and the snapshot's message matters more than its author's name. A team punishing with blame learns to hide mistakes and avoid old code; ask why it changed, not whom to fault.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخراج لقطات قديمة فوق عمل غير ملتزم للتحقيق",
          en: "Checking out old snapshots over uncommitted work to investigate",
        },
        body: {
          ar: "التبديل اليدوي بين اللقطات مع تعديلات جارية يخلط العمل بالتحقيق ويعرضه للضياع. اقرأ بـ`show` و`diff` دون تبديل، واحتفظ بالاستخراج المنظم لـ`bisect` بعد حفظ عملك أو تخزينه مؤقتًا.",
          en: "Manually switching between snapshots with ongoing edits mixes work with investigation and risks losing it. Read with show and diff without switching, and reserve organized checkout for bisect after saving or stashing your work.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "نسيان أن التاريخ قابل للبحث عن الأسرار أيضًا",
          en: "Forgetting history is searchable for secrets too",
        },
        body: {
          ar: "أدوات هذا الدرس نفسها — `log -S` و`grep` في الفروق — يستخدمها مهاجم لاستخراج سر التُزم مرة وحُذف لاحقًا. حذف السر من الحاضر لا يمحوه من التاريخ؛ الوقاية قبل الالتزام، والتدوير فور الاكتشاف بعد النشر.",
          en: "This lesson's own tools—log -S and grepping diffs—are used by an attacker to extract a secret committed once and deleted later. Deleting a secret from the present does not erase it from history; prevention before committing, rotation immediately upon discovery after publishing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحقيق كامل في سطر غريب",
          en: "Exercise 1: a full investigation of a strange line",
        },
        prompt: {
          ar: "اختر سطرًا غير بديهي في مشروعك التدريبي أو اصنع واحدًا بلقطة موثقة، ثم حقق فيه: `blame` لآخر لمسة، و`show` لقصد لقطتها، وتاريخ الملف عبر إعادة تسمية إن وجدت، وخلاصة مكتوبة بلماذا يوجد السطر.",
          en: "Choose a non-obvious line in your practice project or create one with a documented snapshot, then investigate it: blame for last touch, show for its snapshot's intent, file history across any rename, and a written summary of why the line exists.",
        },
        requirements: {
          ar: [
            "استخدم `blame -w` على نطاق أسطر محدد لا الملف كله، وسجّل بصمة اللقطة المسؤولة.",
            "اقرأ رسالة اللقطة كاملة وفرقها بـ`show`، وميّز بين من لمس السطر ومن قرر وجوده إن اختلفا.",
            "الخلاصة تجيب: متى دخل السطر، ولماذا، وما الذي ينكسر إن حُذف اليوم، مدعومة ببصمات لا بانطباعات.",
          ],
          en: [
            "Use blame -w on a specific line range, not the whole file, and record the responsible snapshot's hash.",
            "Read the snapshot's full message and diff with show, distinguishing who touched the line from who decided it exists if they differ.",
            "The summary answers when the line entered, why, and what breaks if deleted today, supported by hashes, not impressions.",
          ],
        },
        hint: {
          ar: "إن سرقت إعادة تنسيق ملكية السطر، فـ`-w` يتجاوزها؛ وإن كان منقولًا فأضف `-M -C` لتتبع أصله قبل إعادة التنسيق والنقل معًا.",
          en: "If a reformat stole the line's ownership, -w bypasses it; if it was moved, add -M -C to trace its origin before both reformat and move.",
        },
        solution: {
          language: "bash",
          code: `git blame -w -L 40,45 src/auth.js
# a1b2c3d4 (Your Name 2026-12-20 41) if (token.expired) return reject();
git show a1b2c3d4
# fix(auth): reject expired tokens before session lookup
# الجسم يشرح أن الجلسات بقيت صالحة ساعة بعد الانتهاء.
git log --oneline --follow -- src/auth.js | head -10
git log --oneline -S "token.expired" -- src/auth.js
# ملخص: دخل في a1b2c3d4 لإغلاق تسرب انتهاء؛
# حذفه اليوم يعيد فتح جلسات لرموز منتهية.`,
          explanation: {
            ar: "من سطر إلى لقطة إلى قصد موثق إلى تاريخ ملف وبحث محتوى يؤكد الولادة؛ تحقيق مغلق ببصمات وأسباب لا بتخمين أو لوم.",
            en: "From line to snapshot to documented intent to file history and content search confirming birth; a closed investigation with hashes and reasons, not guessing or blame.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اعزل لقطة خطأ مزروع بـ`bisect` مؤتمت",
          en: "Exercise 2: isolate a planted bug snapshot with automated bisect",
        },
        prompt: {
          ar: "في مستودع تدريبي، ازرع خطأ في لقطة وسط سلسلة لقطات سليمة قبلها وبعدها، واكتب سكربت اختبار يكشفه، ثم اعزل اللقطة المزروعة بـ`bisect run` دون النظر إلى التاريخ يدويًا.",
          en: "In a practice repository, plant a bug in one snapshot amid healthy snapshots before and after, write a test script detecting it, then isolate the planted snapshot with bisect run without manually reading history.",
        },
        requirements: {
          ar: [
            "سكربت الاختبار يخرج بصفر عند السلامة وبغير صفر عند وجود الخطأ، ومختبَر على الطرفين قبل بدء التنصيف.",
            "حدّا التنصيف صريحان: لقطة جيدة معروفة قبل الزرع ولقطة سيئة حالية بعده.",
            "النتيجة تسمي اللقطة المزروعة ببصمتها، ثم `bisect reset` يعيدك إلى فرعك نظيفًا.",
          ],
          en: [
            "The test script exits zero when healthy and non-zero when buggy, tested on both ends before halving begins.",
            "Halving bounds are explicit: a known good snapshot before planting and a current bad one after.",
            "The result names the planted snapshot by hash, then bisect reset returns you cleanly to your branch.",
          ],
        },
        hint: {
          ar: "اجعل سكربت الاختبار بسيطًا وحتميًا: بحث عن سلسلة الخطأ أو تشغيل اختبار وحدة واحد؛ `bisect run` يثق برمز خروجك ثقة عمياء.",
          en: "Keep the test script simple and deterministic: grep for the bug string or run one unit test; bisect run trusts your exit code blindly.",
        },
        solution: {
          language: "bash",
          code: `cat > /tmp/check-bug.sh <<'EOF'
#!/bin/sh
# سليم: خروج 0. خطأ حاضر: خروج 1.
if grep -q "total = items;" src/cart.js; then exit 1; fi
exit 0
EOF
chmod +x /tmp/check-bug.sh
git bisect start
git bisect bad HEAD
git bisect good HEAD~12        # سليم معروف، قبل الزرع
git bisect run /tmp/check-bug.sh
# <hash> هو أول التزام سيئ (اللقطة المزروعة)
git show --stat HEAD           # افحص اللقطة المعزولة
git bisect reset               # عد لفرعك، نظيف`,
          explanation: {
            ar: "اختبار حتمي برمز خروج واضح يقود تنصيفًا آليًا عبر التاريخ حتى لقطة الزرع بالضبط، بلا قراءة يدوية أو تخمين.",
            en: "A deterministic test with a clear exit code drives automated halving across history to the exact planted snapshot, with no manual reading or guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خريطة `log --graph --oneline --all --decorate` هي بداية كل تحقيق، والتصفية بالمؤلف والزمن والمسار والرسالة تجيب أسئلة دقيقة.",
      "`show` يفتح لقطة بقصدها وفرقها وملفًا عند لقطة دون لمس شجرة العمل؛ التحقيق قراءة لا تبديل فوق عمل جارٍ.",
      "نقطتان `A..B` لقطات في `B` دون `A`، وثلاث نقاط في `diff` فرق فرعك منذ التفرع؛ خلطهما ينسب إليك عمل غيرك.",
      "`blame -w` ثم `show` يفسران لماذا يوجد سطر، بلغة سياق لا لوم؛ ورسالة اللقطة أهم من اسم آخر من لمسه.",
      "`bisect` يعزل أول لقطة سيئة بتنصيف لوغاريتمي قابل للأتمتة، و`log -S`/`-G` يبحثان في محتوى التاريخ عن ولادة نص وموته.",
    ],
    takeawaysEn: [
      "The log --graph --oneline --all --decorate map starts every investigation, and filtering by author, time, path and message answers precise questions.",
      "show opens a snapshot with intent and diff, and a file at a snapshot, without touching the working tree; investigation is reading, not switching over ongoing work.",
      "Two dots A..B are snapshots in B not A, three dots in diff are your branch's diff since branching; confusing them attributes others' work to you.",
      "blame -w then show explain why a line exists, in context language not blame; the snapshot's message matters more than the last toucher's name.",
      "bisect isolates the first bad snapshot by automatable logarithmic halving, and log -S/-G search history content for a text's birth and death.",
    ],
    glossary: [
      {
        term: "Decorate",
        definition: {
          ar: "زخارف `log`: أسماء الفروع والوسوم وموضع `HEAD` معروضة عند لقطاتها في الخريطة.",
          en: "Log decorations: branch and tag names and HEAD's position displayed at their snapshots on the map.",
        },
      },
      {
        term: "Range A..B",
        definition: {
          ar: "نطاق نقطتين: اللقطات الموجودة في `B` وغير الموجودة في `A`، أي ما سيجلبه دمج أو دفع.",
          en: "Two-dot range: snapshots in B not in A, i.e. what a merge or push will bring.",
        },
      },
      {
        term: "Range A...B",
        definition: {
          ar: "نطاق ثلاث نقاط: في `diff` يقارن `B` بنقطة التفرع المشتركة فيعرض تغييرات فرعك وحدها.",
          en: "Three-dot range: in diff it compares B to the common branching point, showing your branch's changes alone.",
        },
      },
      {
        term: "Blame",
        definition: {
          ar: "تعليق كل سطر بآخر لقطة لمسته ومؤلفها وتاريخها؛ أداة فهم سياق تقود إلى رسالة اللقطة لا أداة لوم.",
          en: "Annotating each line with the last snapshot touching it, its author and date; a context tool leading to the snapshot message, not a blame tool.",
        },
      },
      {
        term: "Bisect",
        definition: {
          ar: "بحث ثنائي مؤتمت بين لقطة جيدة معروفة وسيئة حالية لعزل أول لقطة أدخلت خطأ بخطوات لوغاريتمية.",
          en: "Automated binary search between a known good and current bad snapshot isolating the first bug-introducing snapshot in logarithmic steps.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-history-inspection-demo.js
// يحاكي bisect (بحث ثنائي عبر السجل) وبحث pickaxe.
// شغّل بـ: node git-history-inspection-demo.js

// 64 لقطة؛ خطأ زُرع في اللقطة 37 وبقي.
const history = [];
for (let i = 0; i < 64; i++) {
  history.push({
    id: "c" + i,
    message: i === 37 ? "feat(cart): new total" : "commit " + i,
    buggy: i >= 37,
    content: i >= 20 ? "refreshToken rotation" : "basic login",
  });
}

// bisect: نصّف بين سليم معروف (0) وسيئ معروف (63).
let good = 0, bad = 63, steps = 0;
while (bad - good > 1) {
  const mid = Math.floor((good + bad) / 2);
  steps++;
  console.log("test " + history[mid].id + ": " + (history[mid].buggy ? "BAD" : "good"));
  if (history[mid].buggy) bad = mid; else good = mid;
}
console.log("first bad commit:", history[bad].id, history[bad].message);
console.log("isolated in", steps, "steps instead of scanning 64 commits");

// Pickaxe -S: لقطات تغيّر فيها عدد مرات سلسلة.
function pickaxe(needle) {
  const hits = [];
  let prev = 0;
  for (const commit of history) {
    const count = commit.content.split(needle).length - 1;
    if (count !== prev) hits.push(commit.id + " (" + prev + " -> " + count + ")");
    prev = count;
  }
  return hits;
}
console.log("log -S refreshToken:", pickaxe("refreshToken").join(", "));

// نطاقات: main تقدم لـc50، feature تفرع عند c40 بـ3 التزامات خاصة.
const mainOnly = ["c41", "c45", "c50"];
const featureOnly = ["f1", "f2", "f3"];
console.log("log main..feature :", featureOnly.join(" "), "(my work)");
console.log("log feature..main :", mainOnly.join(" "), "(what I missed)");
console.log("diff main...feature: only feature changes since branch point c40");`,
    quiz: [
      {
        questionAr:
          "فرعك تفرع من `main` قبل أسبوع، وتقدم `main` بلقطات زملائك. تريد رؤية تغييرات فرعك وحدها كما سيراها مراجعك. أي أمر؟",
        questionEn:
          "Your branch forked from main a week ago, and main advanced with teammates' snapshots. You want your branch's changes alone as your reviewer will see them. Which command?",
        optionsAr: [
          "`git diff main..feature` بنقطتين لمقارنة الطرفين الحاليين",
          "`git diff` وحده دون نطاق",
          "`git log --all` وقراءة كل شيء يدويًا",
          "`git diff main...feature` بثلاث نقاط لمقارنة فرعك بنقطة التفرع المشتركة",
        ],
        optionsEn: [
          "git diff main..feature with two dots comparing current tips",
          "git diff alone with no range",
          "git log --all and reading everything manually",
          "git diff main...feature with three dots comparing your branch to the common branching point",
        ],
        answer: 3,
        explanationAr:
          "ثلاث نقاط تعزل تغييراتك منذ التفرع دون عكس تقدم زملائك. نقطتان تقارنان الطرفين فتخلطان عملك بعملهم في فرق مضلل.",
        explanationEn:
          "Three dots isolate your changes since branching without the inverse of teammates' progress. Two dots compare tips, mixing your work with theirs in a misleading diff.",
      },
      {
        questionAr:
          "سطر غريب يبدو خطأ واضحًا في شيفرة قديمة، وتريد حذفه. ما الخطوة المهنية الأولى؟",
        questionEn:
          "A strange line looks like an obvious bug in old code, and you want to delete it. What is the professional first step?",
        optionsAr: [
          "`git blame -w` على نطاقه ثم `git show` للقطته لقراءة لماذا أُضيف، فقد يكون إصلاح حالة حدّية موثقًا",
          "احذفه والتزم؛ الشيفرة الغريبة عبء دائمًا",
          "اسأل الفريق من كتبه ليلومه على الخطأ",
          "علّق عليه بتعليق تحذيري واتركه للأبد",
        ],
        optionsEn: [
          "git blame -w on its range then git show its snapshot to read why it was added; it may be a documented edge-case fix",
          "Delete and commit it; strange code is always a burden",
          "Ask the team who wrote it to blame them for the bug",
          "Add a warning comment and leave it forever",
        ],
        answer: 0,
        explanationAr:
          "`blame` للسياق لا للوم: رسالة اللقطة قد تشرح حالة حدّية لا تراها اليوم. حذف بلا فهم يعيد أخطاء أُصلحت عمدًا ووثّقت.",
        explanationEn:
          "Blame is for context, not fault: the snapshot message may explain an edge case invisible today. Deleting without understanding reintroduces deliberately fixed and documented bugs.",
      },
      {
        questionAr:
          "خطأ لم يكن في إصدار `v1.2.0` وموجود الآن بعد مئات اللقطات، ولديك اختبار يكشفه. أسرع عزل موثوق؟",
        questionEn:
          "A bug was absent in v1.2.0 and present now after hundreds of snapshots, and you have a test detecting it. Fastest reliable isolation?",
        optionsAr: [
          "قراءة كل لقطة من الأحدث إلى الأقدم حتى تجد المشتبه",
          "`git bisect` بين `v1.2.0` جيدة والحالي سيئًا، مؤتمتًا بـ`bisect run` وسكربت الاختبار، فيعزل أول لقطة سيئة بخطوات لوغاريتمية",
          "`git blame` على ملف الخطأ وتخمين أن آخر لمسة هي السبب",
          "استرجاع لقطات عشوائية حتى يختفي الخطأ",
        ],
        optionsEn: [
          "Reading every snapshot newest to oldest until finding the suspect",
          "git bisect between v1.2.0 good and current bad, automated with bisect run and the test script, isolating the first bad snapshot in logarithmic steps",
          "git blame on the bug file and guessing the last touch is the cause",
          "Reverting random snapshots until the bug disappears",
        ],
        answer: 1,
        explanationAr:
          "التنصيف المؤتمت يحوّل مئات اللقطات إلى نحو عشر محطات اختبار، ويشترط لقطات بانية قابلة للاختبار وحدها — ثمرة اللقطات الذرية.",
        explanationEn:
          "Automated halving turns hundreds of snapshots into about ten test checkpoints, requiring building snapshots testable alone—the fruit of atomic commits.",
      },
      {
        questionAr:
          "تريد معرفة متى دخلت دالة `refreshToken` إلى المشروع ومتى اختفت نسختها القديمة. أي بحث أدق؟",
        questionEn:
          "You want to know when the refreshToken function entered the project and when its old version vanished. Which search is most precise?",
        optionsAr: [
          "`git log --grep=refreshToken` في رسائل اللقطات فقط",
          "`git blame` على الملف الحالي، فهو يرى التاريخ كله",
          "`git log -S refreshToken` لأنه يجد اللقطات التي تغير فيها عدد مرات ظهور السلسلة إضافة أو حذفًا",
          "`git log -p` وقراءة كل الفروق يدويًا",
        ],
        optionsEn: [
          "git log --grep=refreshToken in snapshot messages only",
          "git blame on the current file, since it sees all history",
          "git log -S refreshToken, because it finds snapshots where the string's occurrence count changed by addition or removal",
          "git log -p and reading all diffs manually",
        ],
        answer: 2,
        explanationAr:
          "بحث المحتوى `-S` مصمم لولادة سلسلة وموتها عبر التاريخ، بينما `--grep` يبحث الرسائل و`blame` يرى الحاضر فقط و`-p` اليدوي هدر.",
        explanationEn:
          "Content search -S is designed for a string's birth and death across history, while --grep searches messages, blame sees only the present, and manual -p is waste.",
      },
    ],
  },
];
