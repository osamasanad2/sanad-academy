import type { CourseLesson } from "@/data/course-types";

export const gitGithubUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "git-branching-merging",
    titleAr:
      "التفرع والدمج: الفرع مؤشر لا نسخة، و`switch` و`checkout`، والتقدم السريع مقابل لقطة الدمج، وحذف الفروع وتسميتها",
    titleEn:
      "Branching and merging: a branch is a pointer not a copy, switch and checkout, fast-forward vs merge commit, deleting and naming branches",
    summaryAr:
      "التفرع هو قدرة `Git` التي غيّرت طريقة عمل الفرق: خطوط عمل متوازية رخيصة تُنشأ في لحظة وتُدمج بثقة. هذا الدرس يبنيها على النموذج الذهني من الدرس الأول: الفرع مؤشر متحرك صغير إلى لقطة، و`HEAD` مؤشر إلى الفرع الحالي، وكل `Commit` جديد يحرّك فرعك وحده تاركًا غيره. ننشئ فروعًا ونبدّل بينها بـ`git switch` الحديث و`git checkout` التاريخي ومتى يستخدم كل منهما، ونفهم ماذا يحدث لشجرة العمل ومنطقة التحضير عند التبديل ومتى يرفض `Git` حمايةً لعملك. ثم الدمج بنوعيه: التقدم السريع (`Fast-Forward`) حين لم يتباعد الفرعان فيتحرك المؤشر فقط، ولقطة الدمج (`Merge Commit`) بأبوين حين تباعدا فيُنسج التاريخان، ومتى تفضّل الفرق كل نوع ومتى تفرض `--no-ff`. ونحذف الفروع المدمجة بأمان ونميّز الحذف القسري، ونضع اتفاقية تسمية فروع تقرأ كخريطة عمل: نوع وقضية ووصف قصير. فرع لكل قصد، ودمج واعٍ، وحذف بعد الدمج: إيقاع العمل المهني كله.",
    summaryEn:
      "Branching is the Git capability that changed how teams work: cheap parallel lines of work created in a moment and merged with confidence. This lesson builds it on the mental model from lesson one: a branch is a small movable pointer to a snapshot, HEAD is a pointer to the current branch, and each new commit moves only your branch, leaving others. We create branches and switch between them with modern git switch and historical git checkout and when each is used, understanding what happens to the working tree and index on switching and when Git refuses to protect your work. Then merging in its two kinds: fast-forward when branches have not diverged so the pointer simply moves, and a merge commit with two parents when they have diverged so histories are woven, and when teams prefer each and when they enforce --no-ff. We delete merged branches safely and distinguish forced deletion, and set a branch naming convention reading like a work map: type, issue and short description. A branch per intent, conscious merging, deletion after merging: the whole rhythm of professional work.",
    duration: "135 دقيقة",
    source:
      "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell",
    prerequisitesAr: [
      "دروس الوحدة السابقة: النموذج الذهني بالمؤشرات والمناطق الثلاث، ولقطات ذرية ورسائل واضحة، وقراءة خريطة `log --graph`.",
      "مستودع تدريبي نظيف الشجرة فيه لقطات متعددة، لتجربة التفرع والدمج والحذف دون مخاطرة بعمل جارٍ.",
      "لا حاجة لـ`GitHub` بعد؛ فروع هذا الدرس محلية، وستصبح لاحقًا فروع طلبات سحب (`Pull Requests`) عند المشاركة.",
    ],
    prerequisitesEn: [
      "Previous unit lessons: the mental model of pointers and three areas, atomic snapshots with clear messages, and reading the log --graph map.",
      "A practice repository with a clean tree and multiple snapshots, to experiment with branching, merging and deleting without risking ongoing work.",
      "No GitHub needed yet; this lesson's branches are local, and will later become pull-request branches when sharing.",
    ],
    objectivesAr: [
      "شرح الفرع كمؤشر متحرك إلى لقطة و`HEAD` كمؤشر إلى الفرع الحالي، والتنبؤ بما يتحرك عند كل `Commit` جديد.",
      "إنشاء الفروع والتبديل بينها بـ`switch` و`checkout`، وفهم حماية `Git` لعملك غير الملتزم عند التبديل.",
      "التمييز بين دمج التقدم السريع ولقطة الدمج بأبوين، واختيار `--no-ff` بوعي حين يهم حفظ حدود الميزة في التاريخ.",
      "حذف الفروع المدمجة بأمان بـ`-d` وتمييز الحذف القسري `-D` ومخاطرته على عمل غير مدمج.",
      "تسمية الفروع باتفاقية نوع وقضية ووصف، واعتماد إيقاع فرع لكل قصد ودمج وحذف بعد اكتماله.",
    ],
    objectivesEn: [
      "Explain a branch as a movable pointer to a snapshot and HEAD as a pointer to the current branch, predicting what moves at each new commit.",
      "Create branches and switch between them with switch and checkout, understanding Git's protection of uncommitted work when switching.",
      "Distinguish fast-forward merging from a two-parent merge commit, choosing --no-ff consciously when preserving feature boundaries in history matters.",
      "Delete merged branches safely with -d and distinguish forced deletion -D and its risk to unmerged work.",
      "Name branches by a type/issue/description convention, adopting the rhythm of a branch per intent, merging, and deleting after completion.",
    ],
    explanationAr: [
      "الفرع في `Git` ليس نسخة مشروع ولا مجلدًا ولا خطًا منسوخًا من التاريخ؛ **الفرع مؤشر متحرك صغير إلى لقطة واحدة**، ملف مرجع فيه بصمة. حين تنشئ فرعًا فأنت تكتب بصمة لقطتك الحالية في مرجع جديد، عملية لحظية مهما كبر المشروع. و`HEAD` مؤشر ثانٍ يشير عادة إلى الفرع الحالي لا إلى لقطة مباشرة، فحين تلتزم لقطة جديدة تُصنع اللقطة بأب هو لقطة فرعك الحالية، ثم يتحرك مؤشر فرعك وحده إلى اللقطة الجديدة، وتبقى الفروع الأخرى حيث كانت. هكذا يتباعد خطا عمل: كل فرع يتقدم بلقطاته، والقاعدة المشتركة في الماضي تربطهما. وحين تفهم المؤشرات يزول سؤال «أين ذهب عملي عند التبديل؟»: عملك لقطات في قاعدة الكائنات، والفروع أسماء تشير إلى أطرافها، والتبديل يعيد بناء شجرة عملك من لقطة الطرف الذي اخترته.",
      "إنشاء فرع والانتقال إليه خطوة واحدة بـ`git switch -c feature/auth` في `Git` الحديث، أو `git checkout -b` تاريخيًا؛ والأمر `switch` أُدخل لأن `checkout` كان يفعل أشياء كثيرة مربكة — تبديل فروع واستعادة ملفات واستخراج لقطات — ففُصلت المهام إلى `switch` للفروع و`restore` للملفات. عند التبديل يعيد `Git` كتابة شجرة العمل ومنطقة التحضير من لقطة الفرع الهدف، لكنه يحمي عملك: تعديلات غير ملتزمة لا تتعارض مع الفرع الهدف تنتقل معك كما هي، وتعديلات تتعارض — ملف عدّلته ويختلف بين الفرعين — تجعل `Git` يرفض التبديل ويشرح السبب بدل دهس عملك. الحلول عند الرفض: التزم عملك في فرعك الحالي، أو خزّنه مؤقتًا بـ`stash` كما في الدرس التالي، أو تخلَّ عنه بوعي. وملفات غير متتبعة تبقى مكانها عبر التبديل عادة، فلا تفاجأ ببقائها.",
      "الدمج يجمع خطي عمل، وله صورتان ميكانيكيتان يجب التمييز بينهما. إن لم يتقدم الفرع الهدف منذ تفرعك — أي لقطته الحالية سلف مباشر لطرف فرعك — فالدمج **تقدم سريع** (`Fast-Forward`): لا لقطة جديدة، بل يتحرك مؤشر الهدف إلى طرف فرعك، ويصبح التاريخ خطًا واحدًا كأن العمل حدث على `main` مباشرة. وإن تباعد الفرعان — تقدم كل منهما بلقطات ليست في الآخر — فالدمج يصنع **لقطة دمج** (`Merge Commit`) بأبوين: طرف الهدف وطرف فرعك، ومحتواها نتيجة جمع التغييرين، وتبقى حدود الميزة مرئية في الرسم البياني. فرق كثيرة تفرض `--no-ff` عند دمج الميزات حتى في حالة التقدم السريع، لتبقى كل ميزة وحدة مرئية قابلة للاسترجاع دفعة واحدة باسترجاع لقطة دمجها؛ وفرق أخرى تفضّل التاريخ الخطي بإعادة الأساس (`Rebase`) كما سنرى لاحقًا. لا صواب مطلقًا؛ المهم أن يختار فريقك بوعي ويثبت، وأن تفهم أنت أي صورة سينتجها دمجك قبل تنفيذه من خريطة `log --graph`.",
      "بعد الدمج يصبح الفرع مؤشرًا زائدًا: لقطاته صارت جزءًا من تاريخ الهدف، فحذفه بـ`git branch -d` آمن ويرفض `Git` حذف فرع غير مدمج حمايةً لعمل قد يضيع بلا مرجع يشير إليه. والحذف القسري `-D` يتجاوز الحماية لتجربة فاشلة قررت التخلي عنها بوعي، وهو قرار لا عادة. إيقاع العمل المهني إذن: فرع قصير العمر لكل قصد — ميزة أو إصلاح — من أحدث `main`، لقطات ذرية عليه، دمج عند الاكتمال والمراجعة، حذف فورًا بعد الدمج. الفروع طويلة العمر المتوازية شهورًا مصدر دمج مؤلم وتعارضات متراكمة؛ قصر العمر فضيلة. والتسمية اتفاقية تقرأ كخريطة: نوع وشرطة مائلة ووصف قصير، ومع قضية عند وجودها، مثل `feature/482-token-refresh` و`fix/cart-tax-total` و`docs/setup-guide`. اسم الفرع أول ما يراه مراجعك؛ اجعله يجيب ماذا ولماذا قبل فتح أي فرق.",
    ],
    explanationEn: [
      "A branch in Git is not a project copy, a folder, or a copied line of history; **a branch is a small movable pointer to one snapshot**, a ref file holding a hash. Creating a branch writes your current snapshot's hash into a new ref, an instant operation however large the project. HEAD is a second pointer usually indicating the current branch, not a snapshot directly, so when you commit a new snapshot it is created with your branch's current snapshot as parent, then only your branch pointer moves to the new snapshot while other branches stay where they were. Thus two lines of work diverge: each branch advances with its snapshots, and their common base in the past connects them. Once you understand pointers, the question 'where did my work go when switching?' dissolves: your work is snapshots in the object database, branches are names pointing at their tips, and switching rebuilds your working tree from the tip you chose.",
      "Creating a branch and moving to it is one step with git switch -c feature/auth in modern Git, or git checkout -b historically; switch was introduced because checkout did too many confusing things—switching branches, restoring files, checking out snapshots—so tasks were split into switch for branches and restore for files. On switching, Git rewrites the working tree and index from the target branch's snapshot, but protects your work: uncommitted edits not conflicting with the target branch travel with you as-is, and conflicting edits—a file you modified that differs between branches—make Git refuse the switch and explain why instead of trampling your work. Solutions on refusal: commit your work on your current branch, stash it temporarily as in the next lesson, or consciously discard it. Untracked files usually stay in place across switching, so do not be surprised by their remaining.",
      "Merging joins two lines of work, with two mechanical forms to distinguish. If the target branch has not advanced since you branched—its current snapshot is a direct ancestor of your branch tip—merging is a **fast-forward**: no new snapshot, the target pointer simply moves to your branch tip, and history becomes one line as if the work happened on main directly. If the branches diverged—each advanced with snapshots not in the other—merging creates a **merge commit** with two parents: the target tip and your branch tip, its content the result of combining both changes, and the feature boundary stays visible in the graph. Many teams enforce --no-ff when merging features even in the fast-forward case, so each feature remains a visible unit revertible at once by reverting its merge snapshot; other teams prefer linear history via rebase as we will see later. No absolute right; what matters is your team choosing consciously and consistently, and you understanding which form your merge will produce before executing it, from the log --graph map.",
      "After merging, the branch becomes a redundant pointer: its snapshots are now part of the target's history, so deleting it with git branch -d is safe, and Git refuses to delete an unmerged branch protecting work that could be lost with no ref pointing to it. Forced deletion -D overrides protection for a failed experiment you consciously abandon, a decision not a habit. The professional rhythm therefore: a short-lived branch per intent—feature or fix—from latest main, atomic snapshots on it, merging on completion and review, deleting immediately after merging. Long-lived parallel branches for months are a source of painful merges and accumulated conflicts; short life is a virtue. Naming is a convention reading like a map: type, slash, short description, with an issue when present, like feature/482-token-refresh, fix/cart-tax-total and docs/setup-guide. The branch name is the first thing your reviewer sees; make it answer what and why before opening any diff.",
    ],
    sections: [
      {
        title: {
          ar: "مؤشرات تتحرك: إنشاء فرع والتبديل وحماية العمل الجاري",
          en: "Moving pointers: creating a branch, switching, and protecting ongoing work",
        },
        paragraphs: {
          ar: [
            "جرّب بنفسك على مستودع تدريبي: أنشئ فرعًا ولاحظ أن لا ملف تغير، لأن المؤشر الجديد يشير إلى اللقطة نفسها. التزم لقطة على الفرع الجديد واعرض الخريطة: تقدم فرعك وحده وبقي `main` عند القاعدة. بدّل عائدًا إلى `main` بـ`git switch main` ولاحظ اختفاء ملفات لقطة فرعك من شجرة العمل — لم تُحذف، بل أعيد بناء الشجرة من لقطة `main` — ثم عد إلى فرعك فتعود. هذه التجربة الصغيرة بيدك أثمن من عشر صفحات شرح؛ بعدها لا يخيفك تبديل ولا تظن عملًا ضاع لأنه اختفى من المجلد.",
            "وحماية العمل الجاري عند التبديل سلوك يجب توقعه لا مفاجأته. عدّل ملفًا دون التزام وبدّل إلى فرع لا يختلف فيه ذلك الملف: ينتقل تعديلك معك، وهو مفيد حين اكتشفت أنك على الفرع الخطأ. عدّل ملفًا يختلف بين الفرعين وحاول التبديل: يرفض `Git` ويعدد الملفات المتعارضة. لا تجبره؛ قرر: التزام هنا، أو تخزين مؤقت، أو تخلٍّ واعٍ. واعرف موضعك دائمًا بـ`git branch` حيث النجمة على الحالي، وبـ`git status` الذي يفتتح باسم فرعك. أغلب كوارث «التزمت على `main` مباشرة» سببها العمل دون معرفة الفرع الحالي؛ اجعل اسم الفرع في موجّه طرفيتك أو عادة نظر قبل كل التزام.",
          ],
          en: [
            "Try it yourself on a practice repository: create a branch and notice no file changed, because the new pointer indicates the same snapshot. Commit a snapshot on the new branch and show the map: only your branch advanced and main stayed at the base. Switch back to main with git switch main and notice your branch snapshot's files vanish from the working tree—not deleted, the tree was rebuilt from main's snapshot—then عد لفرعك and they reappear. This small hands-on experiment is worth ten pages of explanation; after it, switching does not frighten you and you never think work vanished because it left the folder.",
            "Protection of ongoing work when switching is behavior to expect, not be surprised by. Edit a file without committing and switch to a branch where that file does not differ: your edit travels with you, useful when you realize you are on the wrong branch. Edit a file differing between branches and try switching: Git refuses and lists conflicting files. Do not force it; decide: commit here, stash temporarily, or consciously discard. Always know your position with git branch where the asterisk marks current, and git status opening with your branch name. Most 'I committed directly on main' disasters come from working without knowing the current branch; put the branch name in your terminal prompt or make looking a habit before every commit.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git switch -c feature/token-refresh   # إنشاء + تبديل بخطوة واحدة
git branch                            # * feature/token-refresh, main
echo "refresh logic" > src/refresh.js
git add src/refresh.js
git commit -m "feat(auth): add token refresh"
git log --graph --oneline --all --decorate -5
# * a1b2c3d (HEAD -> feature/token-refresh) feat(auth): add token refresh
# * e4f5g6h (main) feat(cart): add discount field
git switch main
ls src/refresh.js    # اختفى من شجرة العمل: أُعيد بناؤه من لقطة main
git switch feature/token-refresh
ls src/refresh.js    # عاد: لا شيء حُذف أبدًا، المؤشرات تحركت`,
          explanation: {
            ar: "فرع يُنشأ لحظيًا، ولقطة تحرّكه وحده دون `main`، وتبديل يعيد بناء شجرة العمل من لقطة الهدف دون حذف أي عمل.",
            en: "A branch created instantly, a snapshot moving only it without main, and switching rebuilding the working tree from the target snapshot without deleting any work.",
          },
          expectedOutput:
            "The graph shows the feature branch one commit ahead of main; refresh.js appears and disappears with switching, proving pointers not copies.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اعرف فرعك قبل كل التزام",
            en: "Tip: know your branch before every commit",
          },
          body: {
            ar: "اسم الفرع في موجّه الطرفية أو نظرة إلى أول سطر في `git status` قبل الالتزام تمنع أشهر خطأ: عمل ميزة يُلتزم على `main` مباشرة ثم يُفكك بصعوبة.",
            en: "The branch name in your terminal prompt or a glance at git status's first line before committing prevents the most famous error: feature work committed directly on main, then painfully untangled.",
          },
        },
      },
      {
        title: {
          ar: "الدمج بصورتيه: تقدم سريع أم لقطة دمج بأبوين؟",
          en: "Merging in its two forms: fast-forward or two-parent merge commit?",
        },
        paragraphs: {
          ar: [
            "قبل أي دمج اقرأ الخريطة وتنبأ بالصورة. إن كان `main` عند قاعدة تفرعك تمامًا ولم يتقدم، فدمج فرعك تقدم سريع: يتحرك مؤشر `main` إلى طرف فرعك ولا لقطة جديدة، ويخبرك `Git` صراحة `Fast-forward`. التاريخ الناتج خطي نظيف لكن حدود الميزة تذوب فيه؛ لا علامة أين بدأت الميزة وانتهت إلا رسائل لقطاتها. إن أراد فريقك حدودًا مرئية واسترجاعًا للميزة دفعة واحدة، فـ`git merge --no-ff feature/...` يفرض لقطة دمج حتى هنا، برسالة توثق الدمج وسببه. كثير من الفرق تدمج طلبات السحب على `GitHub` بلقطة دمج افتراضيًا لهذا السبب، وفرق أخرى تفضّل الخطية؛ افهم الصورتين لتعمل في أي فريق دون مفاجأة.",
            "وإن تقدم `main` بلقطات زملائك أثناء عملك، فالدمج لقطة بأبوين تجمع التاريخين، وقد ينجح تلقائيًا إن لمس كل فرع مناطق مختلفة، أو يتعارض إن عدّل الفرعان الأسطر نفسها — والتعارضات موضوع وحدة لاحقة بعمق، لكن اعرف الآن أنها حالة طبيعية لا كسر: `Git` يوقف الدمج ويسمّي الملفات المتعارضة لتقرر أنت الجمع الصحيح ثم تلتزم لقطة الدمج. ومهما كانت الصورة، ادمج وأنت على الفرع الهدف: `git switch main` ثم `git merge feature/...`، فالدمج يحرّك فرعك الحالي نحو الفرع المذكور لا العكس؛ عكس الاتجاه خطأ مبتدئين شهير يدمج `main` في فرع الميزة حين قصد العكس، وهو أحيانًا مقصود لتحديث فرع طويل لكنه ليس نشر الميزة.",
          ],
          en: [
            "Before any merge read the map and predict the form. If main sits exactly at your branching base and has not advanced, merging your branch is a fast-forward: main's pointer moves to your branch tip, no new snapshot, and Git tells you explicitly 'Fast-forward'. Resulting history is cleanly linear but the feature boundary dissolves in it; no marker where the feature began and ended except its snapshots' messages. If your team wants visible boundaries and reverting the feature at once, git merge --no-ff feature/... forces a merge snapshot even here, with a message documenting the merge and its reason. Many teams merge pull requests on GitHub with a merge commit by default for this reason, others prefer linearity; understand both forms to work in any team without surprise.",
            "If main advanced with teammates' snapshots while you worked, merging is a two-parent snapshot joining both histories, succeeding automatically if each branch touched different regions, or conflicting if both edited the same lines—and conflicts are a later unit's deep topic, but know now they are a natural state, not breakage: Git pauses the merge and names conflicting files for you to decide the correct combination, then commit the merge snapshot. Whatever the form, merge while standing on the target branch: git switch main then git merge feature/..., because merging moves your current branch toward the named branch, not the reverse; reversing direction is a famous beginner error merging main into the feature branch when the opposite was meant, sometimes intended to update a long branch but not publishing the feature.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# حالة 1: main لم يتقدم منذ التفرع -> تقدم سريع
git switch main
git merge feature/token-refresh
# تقدم سريع: مؤشر main تحرك، بلا التزام جديد
git log --graph --oneline --all --decorate -5

# حالة 2: افرض التزام دمج لإبقاء حد الميزة ظاهرًا
git switch main
git merge --no-ff feature/discount-codes -m "merge: discount codes feature"
git log --graph --oneline --all --decorate -8
# *   m1n2o3p (HEAD -> main) merge: discount codes feature
# |\\
# | * a1b2c3d feat(cart): add discount field
# |/
# * e4f5g6h previous main work`,
          explanation: {
            ar: "تقدم سريع حين لم يتباعد الفرعان فيتحرك المؤشر فقط، ولقطة دمج مفروضة بـ`--no-ff` حين تريد حدود ميزة مرئية قابلة للاسترجاع دفعة واحدة.",
            en: "Fast-forward when branches have not diverged, moving only the pointer, and a forced merge commit with --no-ff when you want a visible feature boundary revertible at once.",
          },
          expectedOutput:
            "First merge reports Fast-forward with no new commit; second creates a merge commit whose graph shows the feature branch joining main.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي صورة دمج ومتى؟",
            en: "Decision table: which merge form and when?",
          },
          headers: {
            ar: [
              "حالة الفرعين",
              "الصورة الناتجة",
              "أثر التاريخ",
              "اختيار الفريق",
            ],
            en: [
              "Branches' state",
              "Resulting form",
              "History effect",
              "Team choice",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`main` لم يتقدم منذ التفرع",
                "تقدم سريع افتراضيًا",
                "خطي، حدود الميزة ذائبة",
                "`--no-ff` إن أردت حدودًا واسترجاعًا جماعيًا",
              ],
              cellsEn: [
                "main has not advanced since branching",
                "Fast-forward by default",
                "Linear, feature boundary dissolved",
                "--no-ff if you want boundaries and group revert",
              ],
            },
            {
              cellsAr: [
                "تباعد الفرعان بلقطات لكل منهما",
                "لقطة دمج بأبوين حتمًا",
                "رسم متفرع ينسج التاريخين",
                "طبيعي في العمل المتوازي، يُراجع قبل الدمج",
              ],
              cellsEn: [
                "Branches diverged with snapshots each",
                "Two-parent merge commit necessarily",
                "Branching graph weaving both histories",
                "Natural in parallel work, reviewed before merging",
              ],
            },
            {
              cellsAr: [
                "فرع تجربة فاشلة لن تُدمج",
                "لا دمج؛ حذف قسري `-D` بوعي",
                "لقطاته تبقى بلا مرجع حتى التنظيف",
                "قرار تخلي موثق لا حذف عابر",
              ],
              cellsEn: [
                "Failed experiment branch, never merging",
                "No merge; conscious forced delete -D",
                "Its snapshots remain unreferenced until cleanup",
                "A documented abandonment decision, not casual deletion",
              ],
            },
            {
              cellsAr: [
                "فرع مدمج واكتمل قصده",
                "حذف آمن `-d` فورًا",
                "لقطاته في تاريخ الهدف، مؤشر زائد يزول",
                "إيقاع ثابت: ادمج ثم احذف",
              ],
              cellsEn: [
                "Merged branch, intent complete",
                "Safe delete -d immediately",
                "Its snapshots in target history, redundant pointer gone",
                "Fixed rhythm: merge then delete",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الدمج يحرّك فرعك الحالي نحو المذكور",
            en: "Warning: merging moves your current branch toward the named one",
          },
          body: {
            ar: "لنشر ميزة قف على `main` وادمج فرع الميزة إليه. الوقوف على فرع الميزة ودمج `main` يحدّث فرعك ولا ينشر شيئًا؛ اتجاه الدمج خطأ صامت لا يصرخ به `Git`.",
            en: "To publish a feature stand on main and merge the feature branch into it. Standing on the feature branch merging main updates your branch and publishes nothing; merge direction is a silent error Git does not shout about.",
          },
        },
      },
      {
        title: {
          ar: "حذف الفروع وتسميتها وإيقاع فرع لكل قصد",
          en: "Deleting and naming branches and the branch-per-intent rhythm",
        },
        paragraphs: {
          ar: [
            "بعد دمج ناجح احذف الفرع فورًا بـ`git branch -d feature/...`؛ الحذف الآمن يتحقق أن لقطات الفرع في تاريخ فرعك الحالي ويرفض إن لم تكن، فيحميك من حذف عمل غير مدمج بالخطأ. وإن رفض، فاسأل لماذا قبل تجاوزه: ربما لم تدمج فعلًا، أو دمجت في فرع آخر غير الحالي. الحذف القسري `-D` لتجربة قررت التخلي عنها بعد فهم ما فيها، وتذكّر أن لقطاتها تبقى في قاعدة الكائنات فترة ويمكن استرجاعها من `reflog` إن ندمت قريبًا، لكن لا تعتمد على ذلك خطة. وقائمة فروعك بـ`git branch` يجب أن تقرأ كقائمة عمل جارٍ قصيرة؛ عشرات الفروع القديمة مقبرة تربك كل خريطة ومراجعة، ونظافتها الدورية جزء من حرفة الفريق لا ترف.",
            "التسمية اتفاقية فريق تثبت ولا تُرتجل لكل فرع: نوع من قائمة قصيرة — `feature` و`fix` و`docs` و`refactor` و`chore` — ثم شرطة مائلة، ثم وصف قصير بكلمات مفصولة بشرطات، ورقم قضية في المقدمة إن وجد نظام قضايا. أمثلة: `feature/482-token-refresh` و`fix/cart-tax-total` و`docs/setup-guide`. تجنب أسماء الأشخاص والتواريخ وحدها — `ahmed-work` و`branch2` لا تخبران مراجعًا بشيء — وتجنب المسافات والأحرف الخاصة التي تكسر الأدوات. واجعل الفرع قصير العمر: أيام لا شهور، قصد واحد لا حزمة قصود، من أحدث `main` حتى لا يتباعد كثيرًا. فرع لكل قصد ودمج وحذف هو الإيقاع الذي ستعيشه في طلبات السحب لاحقًا؛ إتقانه محليًا الآن يجعل `GitHub` مجرد نشر لهذا الإيقاع لا تعلمًا جديدًا من الصفر.",
          ],
          en: [
            "After a successful merge delete the branch immediately with git branch -d feature/...; safe deletion verifies the branch's snapshots are in your current branch's history and refuses if not, protecting you from deleting unmerged work by mistake. If it refuses, ask why before overriding: perhaps you did not actually merge, or merged into a branch other than the current one. Forced deletion -D is for an experiment you decided to abandon after understanding what is in it, and remember its snapshots remain in the object database for a while and can be recovered from reflog if you regret soon, but do not rely on that as a plan. Your branch list from git branch should read as a short current-work list; dozens of old branches are a graveyard confusing every map and review, and their periodic cleanup is part of team craft, not luxury.",
            "Naming is a team convention fixed once, not improvised per branch: a type from a short list—feature, fix, docs, refactor, chore—then a slash, then a short hyphenated description, with an issue number up front if an issue system exists. Examples: feature/482-token-refresh, fix/cart-tax-total and docs/setup-guide. Avoid people's names and dates alone—ahmed-work and branch2 tell a reviewer nothing—and avoid spaces and special characters breaking tools. Make the branch short-lived: days not months, one intent not a bundle, from latest main so it does not diverge much. A branch per intent, merging and deleting, is the rhythm you will live in pull requests later; mastering it locally now makes GitHub merely publishing this rhythm, not learning anew from zero.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git branch -d feature/token-refresh
# حُذف فرع feature/token-refresh (كان a1b2c3d).
git branch -d feature/unfinished
# error: the branch 'feature/unfinished' is not fully merged
# -> حقّق قبل الفرض: عمل غير مدمج يعيش هناك
git branch -D experiment/failed-approach   # هجر واعٍ فقط
git branch        # قائمة قصيرة = خريطة عمل حالية، لا مقبرة
git switch -c fix/cart-tax-total main      # تفرّع من أحدث main
git switch -c feature/482-token-refresh main`,
          explanation: {
            ar: "حذف آمن بعد الدمج يرفض غير المدمج حمايةً، وحذف قسري لقرار تخلي واعٍ فقط، وتسمية نوع ووصف وقضية تقرأ كخريطة عمل.",
            en: "Safe deletion after merging refuses unmerged branches protectively, forced deletion only for conscious abandonment, and type/description/issue naming reading like a work map.",
          },
          expectedOutput:
            "Merged branch deletes cleanly; unmerged deletion is refused with an explanation; branch list stays short and descriptive.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: رفض الحذف الآمن رسالة حماية لا عطل",
            en: "Note: safe-delete refusal is a protection message, not a failure",
          },
          body: {
            ar: "حين يرفض `-d` حذف فرع فهو يقول إن لقطات فيه ليست في تاريخك الحالي وقد تضيع بلا مرجع. حقق أولًا: ادمج، أو انقل العمل، أو قرر التخلي بوعي ثم `-D`.",
            en: "When -d refuses to delete a branch it says snapshots in it are not in your current history and could be lost unreferenced. Investigate first: merge, move the work, or consciously abandon then -D.",
          },
        },
      },
      {
        title: {
          ar: "شجرة عمل ثانية (`git worktree`): إصلاح عاجل دون لمس عملك الجاري",
          en: "A second working tree (git worktree): an urgent fix without touching your work in progress",
        },
        paragraphs: {
          ar: [
            "الموقف اليومي: أنت في منتصف ميزة لم تنتهِ، وملفاتك معدّلة ولم تُلتزم بعد، ثم يصلك خلل إنتاجي عاجل يجب إصلاحه من أحدث `main` الآن. الخيارات القديمة مؤلمة: التخزين المؤقت (`stash`) يخفي عملك ثم يعيده بمخاطرة تعارض، أو الالتزام المتعجل يلوث تاريخ الميزة، أو نسخ المستودع كاملًا يهدر مساحة ويشتت الفروع. الحل المهني هو شجرة عمل إضافية (`Worktree`): مجلد ثانٍ على القرص يشارك قاعدة `.git` نفسها والتاريخ والفروع كلها، لكن له ملفاته وفرعه الحالي المستقلان. تعمل في المجلدين معًا كأنهما نافذتان على مستودع واحد، دون أن يلمس أحدهما ملفات الآخر أو منطقة تجهيزه.",
            "قاعدتان تحكمان الأداة. الأولى: الفرع الواحد لا يُستخرج في شجرتين معًا، لأن التزامًا في إحداهما سيحرّك الفرع تحت أقدام الأخرى؛ إن احتجت الفرع نفسه في مكانين فاصنع فرعًا مؤقتًا. الثانية: الإزالة بأمرها لا بحذف المجلد يدويًا، حتى ينظّف `Git` تسجيله الداخلي، وإن حذفت يدويًا فأمر التنظيف (`git worktree prune`) يزيل التسجيلات اليتيمة. استعمالات تتجاوز الطوارئ: مراجعة طلب سحب في مجلد بينما تبني في آخر، وتشغيل اختبارات فرعين متوازيًا لمقارنة أداء، وتجربة إعادة كتابة تاريخ دون مخاطرة بنسختك العاملة. الأثر الجوهري: تبديل السياق يصبح تبديل مجلد لا تبديل حالة، فلا عمل يُخفى ولا يُنسى.",
          ],
          en: [
            "The daily situation: you are mid-feature, files modified and not yet committed, then an urgent production bug arrives that must be fixed from the latest main now. The old options hurt: stash hides your work and restores it with conflict risk, a hasty commit pollutes the feature history, and cloning the whole repository wastes space and scatters branches. The professional answer is an additional working tree (worktree): a second folder on disk sharing the same .git database, history and branches, but with its own files and current branch. You work in both folders at once like two windows on one repository, neither touching the other's files or staging area.",
            "Two rules govern the tool. First, one branch cannot be checked out in two trees at once, because a commit in one would move the branch under the other's feet; if you need the same branch in two places, make a temporary branch. Second, remove with its command, not by deleting the folder manually, so Git cleans its internal registration; if you did delete manually, git worktree prune removes orphaned registrations. Uses beyond emergencies: reviewing a pull request in one folder while building in another, running two branches' tests in parallel to compare performance, and trying a history rewrite without risking your working copy. The core effect: switching context becomes switching folder, not switching state, so no work is hidden or forgotten.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git fetch origin
git worktree add ../hotfix -b fix/login-timeout origin/main
cd ../hotfix
git status --short --branch
# fix the bug, run tests, commit, push, open the pull request
cd ../my-repo
git worktree list
git worktree remove ../hotfix`,
          explanation: {
            ar: "(1) `git fetch origin` يحدّث خريطة الفروع البعيدة فقط دون لمس ملفاتك، فتبدأ الإصلاح من أحدث `main` معروف. (2) `git worktree add ../hotfix -b fix/login-timeout origin/main` ينشئ مجلدًا مجاورًا وفرع إصلاح جديدًا يبدأ من `origin/main` ويستخرجه فيه؛ أثره أن مجلدك الأصلي وملفاته المعدّلة لا يتغيران إطلاقًا. (3) `cd ../hotfix` ينقلك لسياق الإصلاح وحده. (4) `git status --short --branch` يتحقق أنك على فرع الإصلاح وأن المجلد نظيف قبل لمس أي ملف. (5) تصلح وتختبر وتلتزم وتدفع وتفتح طلب سحب من هنا كالمعتاد. (6) تعود لمجلدك الأصلي فتجد عملك كما تركته حرفيًا. (7) `git worktree list` يعرض كل الأشجار وفروعها حتى لا تنسى مجلدًا. (8) بعد دمج الإصلاح، `git worktree remove ../hotfix` يحذف المجلد وتسجيله معًا، ويرفض إن بقيت فيه تغييرات غير ملتزمة حمايةً لعملك.",
            en: "(1) git fetch origin updates only the remote-branch map without touching your files, so the fix starts from the latest known main. (2) git worktree add ../hotfix -b fix/login-timeout origin/main creates a sibling folder and a new fix branch starting at origin/main and checks it out there; its effect is that your original folder and modified files do not change at all. (3) cd ../hotfix moves you into the fix context alone. (4) git status --short --branch verifies you are on the fix branch and the folder is clean before touching any file. (5) You fix, test, commit, push and open a pull request from here as usual. (6) You return to your original folder and find your work exactly as you left it. (7) git worktree list shows every tree and its branch so none is forgotten. (8) After the fix merges, git worktree remove ../hotfix deletes folder and registration together, and refuses if uncommitted changes remain, protecting your work.",
          },
          expectedOutput:
            "Preparing worktree (new branch 'fix/login-timeout')\nbranch 'fix/login-timeout' set up to track 'origin/main'.\nHEAD is now at a1b2c3d Merge pull request #42\n## fix/login-timeout...origin/main",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحذف مجلد الشجرة يدويًا ولا تستخرج الفرع نفسه مرتين",
            en: "Warning: do not delete a worktree folder manually or check out one branch twice",
          },
          body: {
            ar: "الحذف اليدوي يترك تسجيلًا يتيمًا يمنع استخراج الفرع في مكان آخر حتى تشغّل `git worktree prune`. واستخراج الفرع نفسه في شجرتين مرفوض أصلًا من `Git`؛ اصنع فرعًا مؤقتًا بدل محاولة الالتفاف بـ`--force` دون فهم أثره.",
            en: "Manual deletion leaves an orphaned registration blocking checkout of that branch elsewhere until you run git worktree prune. Checking out the same branch in two trees is refused by Git itself; make a temporary branch instead of forcing it without understanding the effect.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "العمل مباشرة على `main` دون فرع قصد",
          en: "Working directly on main without an intent branch",
        },
        body: {
          ar: "لقطات ميزة على `main` تخلط المنشور بقيد العمل وتمنع المراجعة والاسترجاع الجماعي، وتتعارض مع حماية الفروع في الفرق. فرع قصير لكل قصد من أحدث `main` هو الإيقاع الافتراضي، و`main` يبقى قابلًا للنشر دائمًا.",
          en: "Feature snapshots on main mix published with in-progress work, prevent review and group revert, and clash with team branch protection. A short branch per intent from latest main is the default rhythm, and main stays always releasable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فروع طويلة العمر تتباعد شهورًا ثم دمج مؤلم",
          en: "Long-lived branches diverging for months then a painful merge",
        },
        body: {
          ar: "كل يوم تباعد يضيف تعارضات محتملة وسياقًا ينساه أصحابه. قسّم القصد الكبير إلى فروع قصيرة متتابعة تُدمج تباعًا، وحدّث فرعك من `main` بانتظام إن طال، بدل دمج عملاق واحد في النهاية.",
          en: "Every day of divergence adds potential conflicts and context its owners forget. Split a large intent into short sequential branches merged in turn, and update your branch from main regularly if it lengthens, instead of one giant merge at the end.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "حذف قسري `-D` بلا تحقيق في عمل غير مدمج",
          en: "Forced deletion -D without investigating unmerged work",
        },
        body: {
          ar: "الحذف القسري يزيل المرجع الوحيد للقطات غير مدمجة؛ استرجاعها من `reflog` ممكن قريبًا لكنه غير مضمون بعد تنظيف الكائنات. حقق في رفض الحذف الآمن أولًا، واجعل `-D` قرار تخلي موثقًا لا رد فعل لغضب من رسالة حماية.",
          en: "Forced deletion removes the only ref to unmerged snapshots; recovering them from reflog is possible soon but unguaranteed after object cleanup. Investigate safe-delete refusal first, and make -D a documented abandonment decision, not a reaction to a protection message.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: دورة فرع كاملة من الإنشاء إلى الحذف",
          en: "Exercise 1: a full branch cycle from creation to deletion",
        },
        prompt: {
          ar: "نفّذ دورة قصد كاملة: فرع مسمى باتفاقية من أحدث `main`، ولقطتان ذريتان عليه، ودمج بـ`--no-ff` في `main`، وحذف آمن للفرع، مع خريطة `log --graph` قبل الدمج وبعده تثبت الصورة.",
          en: "Execute a full intent cycle: a conventionally named تفرّع من أحدث main, two atomic snapshots on it, a --no-ff merge into main, and safe branch deletion, with log --graph maps before and after merging proving the form.",
        },
        requirements: {
          ar: [
            "اسم الفرع بنوع ووصف وقضية اختيارية، منشأ من `main` صراحة لا من فرع آخر بالصدفة.",
            "قبل الدمج تنبأ بصورة الدمج من الخريطة واكتب تنبؤك، ثم قارنه بما حدث فعلًا.",
            "بعد الدمج والحذف، `git branch` نظيف والخريطة تري لقطة دمج بأبوين وحدود ميزة مرئية.",
          ],
          en: [
            "Branch name with type, description and optional issue, created explicitly from main, not accidentally from another branch.",
            "Before merging, predict the merge form from the map and write your prediction, then compare with what actually happened.",
            "After merging and deleting, git branch is clean and the map shows a two-parent merge snapshot with a visible feature boundary.",
          ],
        },
        hint: {
          ar: "إن لم يتقدم `main` أثناء عملك فالدمج الطبيعي تقدم سريع؛ `--no-ff` هو ما يفرض لقطة الدمج وحدود الميزة المرئية في هذا التمرين.",
          en: "If main did not advance during your work the natural merge is fast-forward; --no-ff is what forces the merge snapshot and visible feature boundary in this exercise.",
        },
        solution: {
          language: "bash",
          code: `git switch main
git switch -c feature/482-token-refresh main
echo "refresh logic" > src/refresh.js
git add src/refresh.js
git commit -m "feat(auth): add token refresh"
echo "refresh tests" > tests/refresh.test.js
git add tests/refresh.test.js
git commit -m "test(auth): cover token refresh expiry"
git log --graph --oneline --all --decorate -6
# تنبؤ: main لم يتقدم، الدمج الطبيعي = تقدم سريع؛
# --no-ff سيفرض التزام دمج يبقي حد الميزة.
git switch main
git merge --no-ff feature/482-token-refresh -m "merge: token refresh feature"
git branch -d feature/482-token-refresh
git log --graph --oneline --all --decorate -6
git branch   # main فقط: خريطة عمل نظيفة`,
          explanation: {
            ar: "دورة كاملة بتنبؤ مسبق بصورة الدمج وفرض لقطة دمج لحدود مرئية وحذف آمن، وهي الإيقاع نفسه الذي ستعيشه في طلبات السحب.",
            en: "A full cycle with prior prediction of merge form, forced merge snapshot for visible boundaries and safe deletion—the same rhythm you will live in pull requests.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تبديل مع عمل جارٍ وحماية `Git`",
          en: "Exercise 2: switching with ongoing work and Git's protection",
        },
        prompt: {
          ar: "جرّب حالتي التبديل مع عمل غير ملتزم: تعديل ينتقل معك لأنه لا يتعارض، وتعديل يرفض `Git` التبديل بسببه، ووثّق قرارك في كل حالة دون إجبار الأداة.",
          en: "Try both switching cases with uncommitted work: an edit traveling with you because it does not conflict, and an edit causing Git to refuse switching, documenting your decision in each case without forcing the tool.",
        },
        requirements: {
          ar: [
            "حالة الانتقال: ملف معدّل لا يختلف بين الفرعين، وأثبت بقاء التعديل بعد التبديل بـ`git status`.",
            "حالة الرفض: ملف يختلف بين الفرعين عدّلته، وسجّل رسالة الرفض والملفات المذكورة فيها.",
            "حل الرفض بقرار واعٍ واحد: التزام على الفرع الحالي أو تخزين مؤقت، لا حذف عشوائي ولا إجبار.",
          ],
          en: [
            "Travel case: a modified file not differing between branches, proving the edit survives switching via git status.",
            "Refusal case: a file differing between branches that you edited, recording the refusal message and files it names.",
            "Resolve refusal with one conscious decision: commit on current branch or stash temporarily, no random deletion or forcing.",
          ],
        },
        hint: {
          ar: "اصنع اختلاف الملف بين الفرعين بلقطة على أحدهما أولًا، ثم عدّل الملف نفسه دون التزام على الآخر وحاول التبديل لترى الحماية.",
          en: "Create the file's difference between branches with a snapshot on one first, then edit the same file uncommitted on the other and try switching to see the protection.",
        },
        solution: {
          language: "bash",
          code: `git switch -c feature/experiment main
echo "branch version" > config.txt
git add config.txt && git commit -m "feat: branch config"
git switch main
echo "uncommitted note" > notes.txt
git add notes.txt
git switch feature/experiment   # ملاحظة مجهزة تسافر: بلا تعارض
git status                      # notes.txt ما زال مجهَّزًا هنا
git switch main
echo "main edit uncommitted" > config.txt
git switch feature/experiment
# error: local changes to config.txt would be overwritten
# قرار: التزم تعديل جانب main على main أولًا.
git add config.txt
git commit -m "chore: main config baseline"
git switch feature/experiment   # الآن نظيف، التبديل ينجح`,
          explanation: {
            ar: "عمل لا يتعارض ينتقل، وعمل يتعارض يُحمى برفض صريح، والحل قرار التزام واعٍ لا إجبار؛ هكذا يتصرف `Git` شريكًا لا خصمًا.",
            en: "Non-conflicting work travels, conflicting work is protected by explicit refusal, and the solution is a conscious commit decision, not forcing; thus Git behaves as a partner, not an opponent.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفرع مؤشر متحرك صغير إلى لقطة و`HEAD` مؤشر إلى الفرع الحالي؛ الالتزام يحرّك فرعك وحده، والتبديل يعيد بناء شجرة العمل من لقطة الهدف.",
      "`switch -c` للإنشاء والانتقال، و`Git` يحمي عملك غير الملتزم: ما لا يتعارض ينتقل معك، وما يتعارض يرفض التبديل بسببه.",
      "تقدم سريع حين لم يتباعد الفرعان فيتحرك المؤشر فقط، ولقطة دمج بأبوين حين تباعدا؛ و`--no-ff` يفرض حدود ميزة مرئية عند الحاجة.",
      "الدمج يحرّك فرعك الحالي نحو المذكور؛ لنشر ميزة قف على `main` وادمج فرعها إليه، وتنبأ بالصورة من الخريطة قبل التنفيذ.",
      "فرع قصير لكل قصد بتسمية نوع ووصف وقضية، ودمج عند الاكتمال، وحذف آمن `-d` فورًا؛ و`-D` لقرار تخلي موثق فقط.",
    ],
    takeawaysEn: [
      "A branch is a small movable pointer to a snapshot and HEAD a pointer to the current branch; committing moves only your branch, switching rebuilds the working tree from the target snapshot.",
      "switch -c to create and move, and Git protects uncommitted work: non-conflicting travels with you, conflicting causes switch refusal.",
      "Fast-forward when branches have not diverged, moving only the pointer, and a two-parent merge commit when they have; --no-ff forces a visible feature boundary when needed.",
      "Merging moves your current branch toward the named one; to publish a feature stand on main and merge its branch in, predicting the form from the map before executing.",
      "A short branch per intent named by type, description and issue, merging on completion, safe deletion -d immediately; -D only for documented abandonment.",
    ],
    glossary: [
      {
        term: "Branch Pointer",
        definition: {
          ar: "مؤشر فرع: مرجع صغير فيه بصمة لقطة الطرف، يتحرك مع كل التزام على ذلك الفرع وحده.",
          en: "Branch pointer: a small ref holding the tip snapshot's hash, moving with each commit on that branch alone.",
        },
      },
      {
        term: "Fast-Forward",
        definition: {
          ar: "تقدم سريع: دمج بلا لقطة جديدة حين يكون الهدف سلفًا مباشرًا لطرف الفرع، فيتحرك مؤشره فقط.",
          en: "Fast-forward: merging with no new snapshot when the target is a direct ancestor of the branch tip, moving only its pointer.",
        },
      },
      {
        term: "Merge Commit",
        definition: {
          ar: "لقطة دمج بأبوين تجمع تاريخين متباعدين، محتواها جمع تغييريهما وحدود الميزة مرئية في الرسم.",
          en: "A two-parent merge snapshot joining diverged histories, its content combining both changes with the feature boundary visible in the graph.",
        },
      },
      {
        term: "--no-ff",
        definition: {
          ar: "خيار يفرض لقطة دمج حتى في حالة التقدم السريع، لحفظ حدود الميزة واسترجاعها دفعة واحدة.",
          en: "An option forcing a merge snapshot even in the fast-forward case, preserving feature boundaries and group revert.",
        },
      },
      {
        term: "Short-Lived Branch",
        definition: {
          ar: "فرع قصير العمر لقصد واحد يُدمج ويُحذف عند اكتماله، بدل فروع متوازية شهورًا تتراكم تعارضاتها.",
          en: "A short-lived branch for one intent, merged and deleted on completion, instead of months-parallel branches accumulating conflicts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-branching-merging-demo.js
// يحاكي مؤشرات الفروع والتقدم السريع والتزامات الدمج.
// شغّل بـ: node git-branching-merging-demo.js

const commits = new Map();
let seq = 0;
function commitOn(branches, branch, message, extraParent) {
  const id = "c" + (++seq);
  const parents = [branches[branch]];
  if (extraParent) parents.push(extraParent);
  commits.set(id, { id, message, parents });
  branches[branch] = id; // مؤشر هذا الفرع فقط يتحرك
  console.log(branch, "->", id, message);
  return id;
}

const branches = { main: "c0" };
commits.set("c0", { id: "c0", message: "initial", parents: [] });

// فرع = مؤشر جديد لنفس الالتزام. فوري، بلا نسخ.
branches["feature/auth"] = branches.main;
console.log("created feature/auth ->", branches["feature/auth"], "(same commit as main)");
commitOn(branches, "feature/auth", "feat(auth): token refresh");
commitOn(branches, "feature/auth", "test(auth): refresh expiry");
console.log("main still at", branches.main, "- only feature pointer moved");

// تقدم سريع: main سلف لطرف feature، حرّك main فقط.
branches.main = branches["feature/auth"];
console.log("fast-forward merge: main ->", branches.main, "(no new commit)");

// تباعد: الجانبان يتقدمان، الدمج يحتاج التزامًا بأبوين.
branches["feature/cart"] = branches.main;
commitOn(branches, "feature/cart", "feat(cart): discount codes");
commitOn(branches, "main", "docs(readme): setup steps");
const mergeId = commitOn(branches, "main", "merge: discount codes", branches["feature/cart"]);
console.log("merge commit", mergeId, "parents:", commits.get(mergeId).parents.join(" + "));
delete branches["feature/cart"];
console.log("deleted merged branch; its commits live on in main history");
console.log("branches now:", Object.keys(branches).join(", "));`,
    quiz: [
      {
        questionAr:
          "أنشأت فرعًا جديدًا في مشروع ضخم فتم فورًا ولم يتغير أي ملف. ما التفسير الصحيح؟",
        questionEn:
          "You created a new branch in a huge project instantly and no file changed. What is the correct explanation?",
        optionsAr: [
          "الفرع مؤشر صغير جديد إلى لقطتك الحالية نفسها؛ لا نسخ ملفات ولا تاريخ، ولهذا هو فوري",
          "`Git` نسخ المشروع في الخلفية دون أن تشعر",
          "الفرع يُنشأ فارغًا ويمتلئ عند أول التزام بنسخ المشروع",
          "الملفات الكبيرة تُستثنى من الفروع الجديدة",
        ],
        optionsEn: [
          "The branch is a new small pointer to your very current snapshot; no file or history copying, hence instant",
          "Git copied the project in the background without you noticing",
          "The branch is created empty and fills at first commit by copying the project",
          "Large files are excluded from new branches",
        ],
        answer: 0,
        explanationAr:
          "الفرع مرجع ببصمة لقطة قائمة. العمل يتباعد لاحقًا حين تحرّك الالتزامات مؤشر فرع دون غيره، لا بنسخ أي شيء عند الإنشاء.",
        explanationEn:
          "A branch is a ref holding an existing snapshot's hash. Work diverges later when commits move one branch pointer without others, not by copying anything at creation.",
      },
      {
        questionAr:
          "عدّلت ملفًا دون التزام وحاولت التبديل إلى فرع يختلف فيه ذلك الملف، فرفض `Git`. ما التصرف المهني؟",
        questionEn:
          "You edited a file uncommitted and tried switching to a branch where that file differs, and Git refused. What is the professional action?",
        optionsAr: [
          "إجبار التبديل بخيار قسري ودهس التعديل",
          "قرار واعٍ: التزم التعديل على فرعك الحالي أو خزّنه مؤقتًا بـ`stash`، ثم بدّل؛ الرفض حماية لعملك لا عطل",
          "حذف مجلد `.git` وإعادة الاستنساخ",
          "تجاهل الرفض والعمل على الفرع الخطأ",
        ],
        optionsEn: [
          "Force the switch with a force option, trampling the edit",
          "A conscious decision: commit the edit on your current branch or stash it temporarily, then switch; refusal protects your work, it is not a failure",
          "Delete the .git folder and re-clone",
          "Ignore the refusal and work on the wrong branch",
        ],
        answer: 1,
        explanationAr:
          "`Git` يرفض دهس عمل غير ملتزم يتعارض مع الهدف. التزام أو تخزين مؤقت قراران يحفظان العمل؛ الإجبار يحوّل حماية إلى خسارة.",
        explanationEn:
          "Git refuses to trample uncommitted work conflicting with the target. Committing or stashing are decisions preserving work; forcing turns protection into loss.",
      },
      {
        questionAr:
          "دمجت فرع ميزة في `main` الذي لم يتقدم منذ تفرعك، فأخبرك `Git` بـ`Fast-forward` ولا لقطة دمج. ماذا حدث وما البديل إن أردت حدود ميزة مرئية؟",
        questionEn:
          "You merged a feature branch into main which had not advanced since branching, and Git reported Fast-forward with no merge snapshot. What happened, and what is the alternative for a visible feature boundary?",
        optionsAr: [
          "فشل الدمج؛ أعد المحاولة حتى تظهر لقطة دمج",
          "حُذفت لقطات الميزة وذابت في لقطة واحدة",
          "تحرك مؤشر `main` إلى طرف فرعك دون لقطة جديدة لأن الهدف سلف مباشر؛ والبديل `--no-ff` لفرض لقطة دمج تحفظ الحدود والاسترجاع الجماعي",
          "الدمج حدث على خادم بعيد لا محليًا",
        ],
        optionsEn: [
          "The merge failed; retry until a merge snapshot appears",
          "Feature snapshots were deleted and dissolved into one snapshot",
          "Main's pointer moved to your branch tip with no new snapshot because the target is a direct ancestor; the alternative is --no-ff forcing a merge snapshot preserving boundaries and group revert",
          "The merge happened on a remote server, not locally",
        ],
        answer: 2,
        explanationAr:
          "التقدم السريع دمج ناجح بصورة خطية، لقطات الميزة باقية كما هي. `--no-ff` قرار فريق لحفظ حدود الميزة وحدة مرئية قابلة للاسترجاع دفعة واحدة.",
        explanationEn:
          "Fast-forward is a successful linear merge, feature snapshots intact. --no-ff is a team decision preserving the feature boundary as a visible unit revertible at once.",
      },
      {
        questionAr:
          "يرفض `git branch -d feature/x` حذف الفرع لأنه غير مدمج كليًا. ما المعنى والتصرف الصحيح؟",
        questionEn:
          "git branch -d feature/x refuses deletion because it is not fully merged. What does it mean and what is the correct action?",
        optionsAr: [
          "الفرع تالف؛ احذفه قسريًا فورًا بـ`-D`",
          "يجب دمج الفرع في كل الفروع الأخرى أولًا",
          "الحذف الآمن لا يعمل إلا على `main`",
          "لقطات في الفرع ليست في تاريخك الحالي وقد تضيع بلا مرجع؛ حقق أولًا — ادمج أو انقل العمل أو قرر التخلي بوعي ثم `-D`",
        ],
        optionsEn: [
          "The branch is corrupt; force-delete immediately with -D",
          "The branch must be merged into every other branch first",
          "Safe deletion only works on main",
          "Snapshots in the branch are not in your current history and could be lost unreferenced; investigate first—merge, move the work, or consciously abandon then -D",
        ],
        answer: 3,
        explanationAr:
          "رفض الحذف الآمن حماية لعمل غير مدمج من الضياع بلا مرجع. التحقيق قبل التجاوز، و`-D` لقرار تخلي موثق لا رد فعل على رسالة حماية.",
        explanationEn:
          "Safe-delete refusal protects unmerged work from being lost unreferenced. Investigate before overriding, and -D is for documented abandonment, not reacting to a protection message.",
      },
    ],
  },
  {
    slug: "git-undoing-safely",
    titleAr:
      "التراجع بأمان: `restore` و`reset` بأنماطه الثلاثة و`stash` و`revert`، وإطار قرار لا يضيّع عملًا أبدًا",
    titleEn:
      "Undoing safely: restore, reset in its three modes, stash and revert, and a decision framework that never loses work",
    summaryAr:
      "الخوف الأول عند كل مبتدئ: أن يضيّع عملًا بأمر تراجع خاطئ. هذا الدرس يحوّل التراجع من رعب إلى إطار قرار هادئ مبني على المناطق الثلاث وعلنية التاريخ. نميّز أدوات التراجع بحسب ما تلمسه: `git restore` لاستعادة ملفات شجرة العمل أو إلغاء تحضيرها دون لمس التاريخ، و`git reset` بأنماطه الثلاثة — `soft` يحرّك الفرع ويبقي التحضير، و`mixed` الافتراضي يحرّك ويفرّغ التحضير ويبقي شجرة العمل، و`hard` يحرّك ويستبدل كل شيء وهو الخطر الحقيقي الوحيد — و`git stash` لتخزين عمل جارٍ مؤقتًا والعودة إليه، و`git revert` لصنع لقطة عكسية تلغي لقطة منشورة دون إعادة كتابة تاريخ يملكه غيرك. وقواعد لا تضيّع عملًا أبدًا: الملتزم محفوظ في قاعدة الكائنات وقابل للاسترجاع من `reflog`، وغير الملتزم هو الهش الوحيد، فالتزم أو خزّن قبل أي عملية جريئة، واقرأ `status` قبل وبعد، ولا تعيد كتابة تاريخ منشور. من يملك الإطار يجرّب بجرأة لأن التراجع مضمون.",
    summaryEn:
      "Every beginner's first fear: losing work with a wrong undo command. This lesson turns undoing from terror into a calm decision framework built on the three areas and history's publicness. We distinguish undo tools by what they touch: git restore to restore working-tree files or unstage them without touching history, git reset in its three modes—soft moves the branch keeping the index, mixed (default) moves and empties the index keeping the working tree, and hard moves and replaces everything, the only real danger—git stash to temporarily store ongoing work and return to it, and git revert to create an inverse snapshot canceling a published snapshot without rewriting history others own. And rules that never lose work: committed work is preserved in the object database and recoverable from reflog, uncommitted work is the only fragile thing, so commit or stash before any bold operation, read status before and after, and never rewrite published history. Whoever owns the framework experiments boldly because retreat is guaranteed.",
    duration: "135 دقيقة",
    source: "https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things",
    prerequisitesAr: [
      "دروس الوحدة السابقة كلها: المناطق الثلاث، والتحضير الجزئي واللقطات الذرية، وفحص التاريخ، والتفرع والدمج بمؤشراته.",
      "مستودع تدريبي تستطيع تدمير نسخته والتعلم من الاسترجاع دون أي عمل مهم على المحك.",
      "فهم أن التاريخ المنشور — ما دفعته وشاركته — قواعد تراجعه مختلفة عن تاريخك المحلي وحده، وسيتعمق مع `GitHub` لاحقًا.",
    ],
    prerequisitesEn: [
      "All previous unit lessons: the three areas, partial staging and atomic snapshots, history inspection, and branching and merging with pointers.",
      "A practice repository whose copy you can destroy and learn recovery from, with no important work at stake.",
      "Understanding that published history—what you pushed and shared—has different undo rules than your local-only history, deepening with GitHub later.",
    ],
    objectivesAr: [
      "استخدام `git restore` و`restore --staged` و`restore --source` لاستعادة ملفات وإلغاء تحضير دون لمس التاريخ.",
      "التمييز الدقيق بين `reset --soft` و`--mixed` و`--hard` بحسب ما يلمسه كل نمط من فرع وتحضير وشجرة عمل.",
      "تخزين عمل جارٍ بـ`stash` مع رسالة وصفية، وعرض المخزن واستعادته بـ`pop` أو `apply` وحذفه بوعي.",
      "استخدام `revert` لإلغاء لقطة منشورة بلقطة عكسية، وفهم لماذا لا يُستخدم `reset` على تاريخ يملكه غيرك.",
      "تطبيق إطار قرار التراجع وقواعد عدم إضاعة العمل: التزم أو خزّن قبل الجرأة، و`reflog` شبكة أمان الملتزم.",
    ],
    objectivesEn: [
      "Use git restore, restore --staged and restore --source to restore files and unstage without touching history.",
      "Precisely distinguish reset --soft, --mixed and --hard by what each mode touches among branch, index and working tree.",
      "Stash ongoing work with a descriptive message, list the stash, restore with pop or apply, and drop consciously.",
      "Use revert to cancel a published snapshot with an inverse snapshot, understanding why reset is not used on history others own.",
      "Apply the undo decision framework and never-lose-work rules: commit or stash before boldness, and reflog as committed work's safety net.",
    ],
    explanationAr: [
      "كل تراجع سؤالان: أي منطقة أريد لمسها، وهل التاريخ المعني منشور يملكه غيري أم محلي لي وحدي؟ ابدأ بالأخف: `git restore <file>` يستبدل نسخة شجرة العمل بنسخة التحضير، فيلغي تحريرًا غير محضّر — وهو تراجع مدمر لذلك التحرير وحده لأنه لم يدخل قاعدة الكائنات أصلًا، فلا `reflog` ينقذه. و`git restore --staged <file>` يلغي التحضير معيدًا نسخة التحضير إلى `HEAD` ويبقي تحريرك في شجرة العمل سالمًا، وهو التراجع الآمن تمامًا عن `add` خاطئ. و`git restore --source=<commit> <file>` يجلب ملفًا كما كان في لقطة محددة إلى شجرة عملك دون تحريك فرع أو تاريخ، طريقة نظيفة لاسترجاع ملف قديم أو مقارنة نسخة. هذه الأدوات الثلاث لا تعيد كتابة أي تاريخ؛ تلمس نسخًا حية فقط، ولهذا هي بداية كل تراجع صغير.",
      "أما `git reset` فيحرّك مؤشر فرعك الحالي إلى لقطة أخرى، وأنماطه الثلاثة تختلف بما يفعله بالتحضير وشجرة العمل بعد التحريك. ‏`--soft`: يتحرك الفرع فقط، وتبقى منطقة التحضير وشجرة العمل كما هما، فتظهر لقطاتك الملغاة تعديلات محضّرة جاهزة لإعادة التزام بشكل مختلف — مثالي لفك لقطة أخيرة وإعادة تقسيمها أو دمج لقطات صغيرة قبل النشر. ‏`--mixed` الافتراضي: يتحرك الفرع ويُفرّغ التحضير إلى حالة اللقطة الهدف، وتبقى شجرة العمل بتعديلاتك غير محضّرة، فتعيد اختيار ما تحضّره من الصفر. ‏`--hard`: يتحرك الفرع ويستبدل التحضير وشجرة العمل بنسخة الهدف، مدمرًا كل تعديل غير ملتزم في طريقه؛ هو الأداة الخطرة الوحيدة في الدرس، مشروع فقط حين تقرر بوعي التخلي عن حالة كاملة والعودة إلى لقطة نظيفة، وبعد التأكد أن لا عمل غير ملتزم يهمك. لاحظ أن حتى `hard` لا يمحو اللقطات الملغاة من قاعدة الكائنات فورًا؛ `reflog` يتذكر موضع فرعك السابق ويمكن العودة إليه، ما لم يكن العمل غير ملتزم أصلًا.",
      "حين تحتاج إخلاء شجرة العمل مؤقتًا دون التزام نصف منجز — تبديل فرع عاجل لإصلاح إنتاج، أو جلب تحديثات فوق عمل جارٍ — فـ`git stash` يخزّن تعديلاتك المتتبعة المحضّرة وغير المحضّرة في مخزن جانبي ويعيد شجرة عملك نظيفة عند `HEAD`، ثم تستعيدها بـ`git stash pop` الذي يطبق ويحذف من المخزن، أو `apply` الذي يطبق ويبقي نسخة احتياطية في المخزن. خزّن دائمًا برسالة وصفية `stash push -m` لأن مخزنًا بلا رسائل مقبرة تعديلات منسية، واعرضه بـ`stash list` وافحص فرقه بـ`stash show -p` قبل الاستعادة، وانتبه أن الملفات غير المتتبعة لا تُخزّن افتراضيًا إلا بـ`-u`. المخزن أداة مؤقتة لأيام لا أرشيف لأسابيع؛ عمل يبقى مخزنًا طويلًا كان أولى به فرع ولقطة مسودة صريحة تراها الخريطة ويراها فريقك.",
      "والحد الفاصل بين `reset` و`revert` هو العلنية. تاريخ لم يغادر جهازك تعيد كتابته بـ`reset` و`amend` بحرية. تاريخ دفعته وشاركته يملكه غيرك نسخًا، فإعادة كتابته تصنع تعارض تاريخين ودفعًا قسريًا يربك الجميع؛ الإلغاء الصحيح `git revert <commit>` يصنع لقطة جديدة تعكس تغييرات اللقطة الهدف بالضبط، فيبقى التاريخ صادقًا: دخل تغيير ثم أُلغي بلقطة موثقة السبب، ويمكن لاحقًا إعادة تطبيق الميزة باسترجاع الاسترجاع نفسه. وقواعد عدم إضاعة العمل تلخص الدرس: **الملتزم محفوظ** في قاعدة الكائنات وقابل للاسترجاع من `reflog` حتى بعد `reset --hard` وحذف فرع، لفترة قبل تنظيف الكائنات؛ **غير الملتزم هش** ولا شبكة له، فالتزم لقطة مسودة أو خزّن قبل أي عملية جريئة؛ اقرأ `status` قبل التراجع وبعده لتتأكد أن ما حدث هو ما قصدته؛ ولا تعيد كتابة منشور. بهذه القواعد تصبح الجرأة في التجربة عادة آمنة لا مقامرة.",
    ],
    explanationEn: [
      "Every undo is two questions: which area do I want to touch, and is the history in question published and owned by others or local to me alone? Start lightest: git restore <file> replaces the working-tree version with the index version, canceling an unstaged edit—a destructive undo for that edit alone because it never entered the object database, so no reflog saves it. git restore --staged <file> unstages, returning the index version to HEAD while keeping your working-tree edit intact, the completely safe undo of a wrong add. git restore --source=<commit> <file> brings a file as it was in a specific snapshot into your working tree without moving branch or history, a clean way to recover an old file or compare a version. These three tools rewrite no history; they touch live copies only, hence they start every small undo.",
      "git reset moves your current branch pointer to another snapshot, and its three modes differ in what they do to index and working tree after moving. --soft: only the branch moves, index and working tree stay as they are, so your canceled snapshots appear as staged edits ready to recommit differently—ideal for undoing a last snapshot to re-split it or squashing small snapshots before publishing. --mixed, the default: branch moves and index resets to the target snapshot's state, working tree keeps your edits unstaged, so you re-choose staging from zero. --hard: branch moves and index and working tree are replaced by the target version, destroying every uncommitted edit in its path; it is the lesson's only dangerous tool, legitimate only when you consciously decide to abandon a whole state and return to a clean snapshot, after confirming no uncommitted work matters to you. Note even hard does not immediately erase canceled snapshots from the object database; reflog remembers your branch's previous position and you can return, unless the work was never committed.",
      "When you need to clear the working tree temporarily without committing a half-finished state—urgent branch switch for a production fix, or pulling updates over ongoing work—git stash stores your tracked staged and unstaged edits in a side store and returns your working tree clean at HEAD, then you restore with git stash pop which applies and removes from the store, or apply which applies and keeps a backup copy in the store. Always stash with a descriptive message stash push -m because an unlabeled store is a graveyard of forgotten edits, list it with stash list and inspect its diff with stash show -p before restoring, and note untracked files are not stashed by default except with -u. The stash is a temporary tool for days, not an archive for weeks; work staying stashed long deserved a branch and an explicit draft snapshot the map and your team can see.",
      "The dividing line between reset and revert is publicness. History that has not left your machine you rewrite with reset and amend freely. History you pushed and shared is owned by others in copies, so rewriting it creates two conflicting histories and a force-push confusing everyone; the correct cancellation git revert <commit> creates a new snapshot exactly inverse to the target snapshot's changes, keeping history honest: a change entered then was canceled by a reason-documented snapshot, and the feature can later be re-applied by reverting the revert itself. The never-lose-work rules summarize the lesson: **committed is preserved** in the object database and recoverable from reflog even after reset --hard and branch deletion, for a period before object cleanup; **uncommitted is fragile** with no net, so commit a draft snapshot or stash before any bold operation; read status before and after undoing to confirm what happened is what you meant; and never rewrite published. With these rules, bold experimentation becomes a safe habit, not gambling.",
    ],
    sections: [
      {
        title: {
          ar: "`restore` بوجوهه الثلاثة: تراجع صغير لا يلمس التاريخ",
          en: "restore in its three faces: small undo touching no history",
        },
        paragraphs: {
          ar: [
            "ميّز الوجوه الثلاثة بالمنطقة المستهدفة. إلغاء تحضير خاطئ: `restore --staged` يعيد التحضير إلى `HEAD` ويبقي تحريرك، آمن تمامًا وقابل للعكس بإعادة التحضير. إلغاء تحرير غير محضّر: `restore` وحده يستبدل شجرة العمل بنسخة التحضير، مدمر لذلك التحرير بلا رجعة لأنه لم يُلتزم قط؛ نفّذه فقط حين تقرر بوعي أن التحرير قمامة، وراجع `git diff` قبله لترى ما ستدمره بعينك. استرجاع ملف من لقطة: `restore --source` يجلب نسخة قديمة إلى شجرة عملك لتلتزمها لقطة جديدة أو تقارنها، دون تحريك أي مؤشر. ثلاثة أوجه، صفر إعادة كتابة تاريخ، وكلها تبدأ بقراءة `status` وتنتهي بقراءته للتأكد.",
            "الخلط الشهير بين `restore` و`reset` سببه أن `checkout` التاريخي كان يفعل عملهما معًا. القاعدة الحديثة: ملفات ومناطق حية فـ`restore`، مؤشر فرع وتاريخ فـ`reset` أو `revert`. وحين تريد استرجاع ملف محذوف من شجرة العمل وهو متتبع، فـ`restore <file>` يعيده من التحضير فورًا؛ وحذف ملتزم تريد عكسه فاسترجاعه من لقطة قبل الحذف بـ`--source` ثم التزام عودته لقطة موثقة. وانتبه أن `restore` على ملف غير متتبع لا يفعل شيئًا؛ غير المتتبع لا نسخة له في أي منطقة أخرى ليُستعاد منها، وحذفه من القرص نهائي. هشاشة غير الملتزم وغير المتتبع هي الدرس العملي: ما يهمك التزمه أو حضّره على الأقل، فالتحضير نفسه يدخل المحتوى قاعدة الكائنات ويمنحه شبكة.",
          ],
          en: [
            "Distinguish the three faces by target area. Undoing wrong staging: restore --staged returns the index to HEAD keeping your edit, completely safe and reversible by re-staging. Canceling an unstaged edit: restore alone replaces the working tree with the index version, destructive to that edit irreversibly because it was never committed; run it only when consciously deciding the edit is garbage, reviewing git diff before it to see what you will destroy with your own eyes. Recovering a file from a snapshot: restore --source brings an old version into your working tree to commit as a new snapshot or compare, moving no pointer. Three faces, zero history rewriting, all starting and ending with reading status to confirm.",
            "The famous confusion between restore and reset stems from historical checkout doing both their jobs. The modern rule: files and live areas get restore, branch pointer and history get reset or revert. When you want a tracked file deleted from the working tree back, restore <file> returns it from the index instantly; a committed deletion you want reversed is recovered from a pre-deletion snapshot with --source then committing its return as a documented snapshot. Note restore on an untracked file does nothing; untracked has no version in any other area to restore from, and deleting it from disk is final. The fragility of uncommitted and untracked is the practical lesson: what matters to you, commit it or at least stage it, since staging itself enters content into the object database granting it a net.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git status
git restore --staged src/app.js   # إلغاء تجهيز: التعديل ينجو في شجرة العمل
git diff src/app.js               # انظر التعديل الذي ما زلت تملكه
git restore src/app.js            # تجاهل تعديلًا غير مجهز: لا تراجع عن هذا
git restore --source=HEAD~3 -- src/auth.js  # نسخة قديمة لشجرة العمل
git status                        # auth.js معدَّل مقابل HEAD، جاهز للمراجعة
git diff src/auth.js              # قارن المستعاد مقابل اللقطة الحالية
# قرّر: التزم الاستعادة كلقطة موثقة، أو استعد مجددًا.`,
          explanation: {
            ar: "إلغاء تحضير آمن يبقي التحرير، وإلغاء تحرير مدمر بلا شبكة، واسترجاع ملف من لقطة قديمة دون تحريك مؤشرات؛ كل وجه بمنطقته.",
            en: "Safe unstaging keeping the edit, destructive edit discard with no net, and recovering a file from an old snapshot moving no pointers; each face by its area.",
          },
          expectedOutput:
            "After --staged the edit remains visible in diff; after plain restore it is gone; --source brings the three-snapshots-ago version as a reviewable modification.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تحرير غير ملتزم يُلغى بـ`restore` لا يعود",
            en: "Warning: an uncommitted edit canceled by restore never returns",
          },
          body: {
            ar: "ما لم يدخل قاعدة الكائنات لا `reflog` له. قبل `restore` المدمر اقرأ `git diff` لترى ما ستفقد، وإن شككت فالتزم لقطة مسودة أو خزّن مؤقتًا بدل التدمير.",
            en: "What never entered the object database has no reflog. Before destructive restore read git diff to see what you will lose, and if in doubt commit a draft snapshot or stash instead of destroying.",
          },
        },
      },
      {
        title: {
          ar: "`reset` بأنماطه الثلاثة: ما الذي يلمسه كل نمط بالضبط؟",
          en: "reset in its three modes: exactly what does each mode touch?",
        },
        paragraphs: {
          ar: [
            "ثبّت الأنماط بجدول ذهني من ثلاثة أعمدة: فرع، تحضير، شجرة عمل. ‏`soft` يلمس الفرع فقط. ‏`mixed` يلمس الفرع والتحضير. ‏`hard` يلمس الثلاثة. وكلها تحرّك فرعك الحالي إلى الهدف الذي تسميه، غالبًا `HEAD~1` لفك آخر لقطة أو بصمة لقطة أقدم. استخدامات مشروعة: `soft` لفك لقطة أخيرة مخلوطة وإعادة تقسيمها بالتحضير الجزئي، أو جمع لقطات مسودة صغيرة في لقطة ذرية واحدة قبل النشر. ‏`mixed` لإعادة اختيار التحضير من الصفر بعد تحضير شامل ندمت عليه. ‏`hard` للتخلي الواعي عن حالة تجربة كاملة والعودة إلى لقطة نظيفة معروفة. وكلها إعادة كتابة تاريخ محلي؛ على تاريخ منشور هي ممنوعة اجتماعيًا وإن أمكنت تقنيًا بدفع قسري.",
            "شبكة الأمان بعد `reset` حتى القاسي هي `reflog`: سجل محلي لمواضع `HEAD` وفرعك السابقة ببصماتها، فتستطيع `git reset --hard <old-hash>` عائدًا إلى ما قبل التراجع إن اكتشفت خطأك، ما دامت الكائنات لم تُنظّف بعد مهلتها الافتراضية الطويلة نسبيًا. جرّب ذلك عمدًا في مستودع تدريبي مرة: التزم، و`reset --hard` راجعًا، ثم استرجع من `reflog`، فينهار خوف «ضاع عملي الملتزم» إلى الأبد. لكن تذكّر حد الشبكة بدقة: تحمي الملتزم والمحضّر، لا تحرير شجرة عمل لم يُحضّر قط. لهذا القاعدة الذهبية قبل أي `reset --hard`: `git status` نظيف أو عملك ملتزم أو مخزن، وإلا فأنت تدمر بلا شبكة.",
          ],
          en: [
            "Fix the modes with a mental table of three columns: branch, index, working tree. soft touches branch only. mixed touches branch and index. hard touches all three. All move your current branch to the target you name, often HEAD~1 to undo the last snapshot or an older snapshot's hash. Legitimate uses: soft to undo a mixed last snapshot and re-split it with partial staging, or gathering small draft snapshots into one atomic snapshot before publishing. mixed to re-choose staging from zero after blanket staging you regretted. hard to consciously abandon a whole experiment state and return to a known clean snapshot. All are local history rewriting; on published history they are socially forbidden even if technically possible with force-push.",
            "The safety net after reset, even hard, is reflog: a local record of HEAD and your branch's previous positions with hashes, so you can git reset --hard <old-hash> back to before the undo if you discover your error, as long as objects have not been cleaned after their relatively long default grace period. Try it deliberately once in a practice repository: commit, reset --hard back, then recover from reflog, and the fear 'my committed work is lost' collapses forever. But remember the net's exact limit: it protects committed and staged, not a working-tree edit never staged. Hence the golden rule before any reset --hard: git status clean or your work committed or stashed, otherwise you destroy with no net.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# تراجع عن آخر التزام، احتفظ بكل شيء مجهَّزًا لإعادة التقسيم:
git reset --soft HEAD~1
git status            # تغييرات الالتزام المتراجع عنه، مجهزة
git add -p            # أعد التقسيم لالتزامات ذرّية (الدرس السابق)

# تراجع عن آخر التزام، احتفظ بالتعديلات غير مجهزة لإعادة الاختيار:
git reset --mixed HEAD~1    # (الوضع الافتراضي)
git status                  # تغييرات حاضرة، لا شيء مجهَّز

# اهجر حالة تجربة كاملة بوعي:
git status                  # يجب أن تكون نظيفة أو العمل ملتزم/مخبأ
git reset --hard HEAD~3     # فرع+فهرس+شجرة لثلاث لقطات مضت

# ندم؟ reflog يتذكر أين كان فرعك:
git reflog -5
git reset --hard HEAD@{1}   # عد لما قبل إعادة التعيين، إن كان ملتزمًا`,
          explanation: {
            ar: "ثلاثة أنماط بثلاثة نطاقات لمس، و`reflog` شبكة استرجاع الملتزم بعد أي منها، بشرط ألا يكون الضائع تحريرًا غير محضّر أصلًا.",
            en: "Three modes with three touch scopes, and reflog as committed work's recovery net after any of them, provided the lost thing was not a never-staged edit.",
          },
          expectedOutput:
            "Soft leaves changes staged, mixed leaves them unstaged, hard returns to a clean older state, and reflog lists the pre-reset position for recovery.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي تراجع لأي حالة؟",
            en: "Decision table: which undo for which situation?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "ما يحدث", "الخطر"],
            en: ["Situation", "Tool", "What happens", "Danger"],
          },
          rows: [
            {
              cellsAr: [
                "حضّرت ملفًا بالخطأ",
                "`restore --staged`",
                "يلغي التحضير ويبقي التحرير",
                "لا خطر؛ قابل للعكس بإعادة التحضير",
              ],
              cellsEn: [
                "Staged a file by mistake",
                "restore --staged",
                "Unstages, keeps the edit",
                "None; reversible by re-staging",
              ],
            },
            {
              cellsAr: [
                "تحرير غير محضّر قمامة",
                "`restore <file>` بعد قراءة `diff`",
                "يستبدل شجرة العمل بنسخة التحضير",
                "مدمر بلا رجعة لذلك التحرير وحده",
              ],
              cellsEn: [
                "Unstaged edit is garbage",
                "restore <file> after reading diff",
                "Replaces working tree with index version",
                "Irreversibly destructive to that edit alone",
              ],
            },
            {
              cellsAr: [
                "آخر لقطة محلية مخلوطة",
                "`reset --soft HEAD~1` ثم `add -p`",
                "يفك اللقطة محضّرة لإعادة تقسيمها",
                "محلي فقط؛ ممنوع على منشور",
              ],
              cellsEn: [
                "Last local snapshot is mixed",
                "reset --soft HEAD~1 then add -p",
                "Undoes snapshot staged for re-splitting",
                "Local only; forbidden on published",
              ],
            },
            {
              cellsAr: [
                "تجربة كاملة تريد التخلي عنها",
                "`reset --hard <clean>` بعد `status` نظيف",
                "فرع وتحضير وشجرة إلى لقطة نظيفة",
                "يدمر غير الملتزم بلا شبكة إن وجد",
              ],
              cellsEn: [
                "Whole experiment to abandon",
                "reset --hard <clean> after clean status",
                "Branch, index and tree to a clean snapshot",
                "Destroys uncommitted with no net if present",
              ],
            },
            {
              cellsAr: [
                "عمل جارٍ يعيق تبديلًا عاجلًا",
                "`stash push -m` ثم `pop` لاحقًا",
                "يخزن مؤقتًا ويعيد شجرة نظيفة",
                "مخزن منسي بلا رسالة مقبرة تعديلات",
              ],
              cellsEn: [
                "Ongoing work blocks urgent switch",
                "stash push -m then pop later",
                "Stores temporarily, returns clean tree",
                "Forgotten unlabeled stash is an edit graveyard",
              ],
            },
            {
              cellsAr: [
                "لقطة منشورة خاطئة",
                "`revert <commit>`",
                "لقطة عكسية جديدة تلغيها بصدق تاريخي",
                "لا خطر تاريخي؛ قد يتعارض ويحتاج حلًا",
              ],
              cellsEn: [
                "Published snapshot is wrong",
                "revert <commit>",
                "New inverse snapshot canceling it honestly",
                "No history danger; may conflict needing resolution",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن عملك: قبل `reset --hard` تأكد أن `status` نظيف",
            en: "Work safety: before reset --hard confirm status is clean",
          },
          body: {
            ar: "`hard` يدمر كل تعديل غير ملتزم في طريقه بلا شبكة. نظافة `status` أو التزام مسودة أو تخزين مؤقت قبل تنفيذه هي الفرق بين تراجع مقصود وخسارة حقيقية.",
            en: "hard destroys every uncommitted edit in its path with no net. A clean status, draft commit or stash before running it is the difference between intended undo and real loss.",
          },
        },
      },
      {
        title: {
          ar: "`stash` للعمل الجاري و`revert` للمنشور وقواعد عدم الضياع",
          en: "stash for ongoing work, revert for published, and never-lose rules",
        },
        paragraphs: {
          ar: [
            "سيناريو `stash` الكلاسيكي: منتصف ميزة غير مكتملة ويصلك إصلاح إنتاج عاجل على `main`. ‏`stash push -m 'wip: token refresh half'` يخزن عملك المتتبع ويعيد شجرة نظيفة، تبدّل وتصلح وتلتزم وتدمج، ثم تعود لفرعك و`stash pop` يعيد عملك كما كان. أضف `-u` إن كان عملك يشمل ملفات جديدة غير متتبعة تريد تخزينها أيضًا، واعرض المخزن بـ`stash list` وافحص أي عنصر بـ`stash show -p stash@{0}` قبل استعادته إن طال غيابه. واستخدم `apply` بدل `pop` حين تريد إبقاء نسخة في المخزن احتياطًا حتى تتأكد أن الاستعادة سليمة، ثم احذفها بـ`stash drop` بوعي. مخزن يتجاوز بضعة عناصر أو أسابيع علامة أن عملًا يستحق فرعًا ولقطة صريحة لا جيبًا منسيًا.",
            "وسيناريو `revert` الكلاسيكي: ميزة دُمجت ونُشرت ثم اكتُشف أنها تكسر شيئًا. ‏`git revert <merge-or-commit>` يصنع لقطة عكسية تلغي تغييراتها وتبقي التاريخ صادقًا ومتفقًا عليه عند كل النسخ، برسالة تشرح سبب الإلغاء ومرجع القضية. قد يتعارض الاسترجاع إن تغيرت المناطق نفسها لاحقًا، فيُحل كتعارض دمج بقرار بشري ثم يُلتزم. وقارن الصورتين أخلاقيًا وعمليًا: `reset` على منشور يقول «لم يحدث هذا أبدًا» ويفرض على الفريق تاريخًا بديلًا، و`revert` يقول «حدث ثم ألغيناه لهذا السبب» ويبقي الجميع على تاريخ واحد. قواعد الدرس الختامية: التزم أو خزّن قبل الجرأة، واقرأ `status` قبل التراجع وبعده، ولا تعيد كتابة منشور، وتذكّر أن الملتزم له `reflog` وغير الملتزم وحده بلا شبكة. بهذا الإطار جرّب بجرأة؛ التراجع المضمون وقود التجربة لا نقيضها.",
          ],
          en: [
            "The classic stash scenario: mid unfinished feature, an urgent production fix arrives on main. stash push -m 'wip: token refresh half' stores your tracked work and returns a clean tree; you switch, fix, commit and merge, then عد لفرعك and stash pop restores your work as it was. Add -u if your work includes ملف جديد غير متتبعs to store too, list the store with stash list and inspect any entry with stash show -p stash@{0} before restoring if it sat long. Use apply instead of pop when you want to keep a store copy as backup until restoration proves sound, then drop it consciously with stash drop. A store exceeding a few entries or weeks signals work deserving a branch and explicit snapshot, not a forgotten pocket.",
            "The classic revert scenario: a feature merged and published, then discovered breaking something. git revert <merge-or-commit> creates an inverse snapshot canceling its changes, keeping history honest and agreed across all copies, with a message explaining the cancellation reason and issue reference. The revert may conflict if the same regions changed later, resolved like a merge conflict by human decision then committed. Compare the two forms ethically and practically: reset on published says 'this never happened' and imposes alternative history on the team; revert says 'it happened then we canceled it for this reason' keeping everyone on one history. The lesson's closing rules: commit or stash before boldness, read status before and after undoing, never rewrite published, and remember committed has reflog while only uncommitted has no net. With this framework experiment boldly; guaranteed retreat is experimentation's fuel, not its opposite.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# إصلاح عاجل يقاطع عمل ميزة نصف منجز:
git stash push -m "wip: token refresh half done" -u
git status                 # شجرة نظيفة، عمل مخزن بأمان
git switch main
git switch -c fix/production-login
# ... إصلاح، التزام، دمج عودة لـmain ...
git switch feature/token-refresh
git stash list             # stash@{0}: wip: token refresh half done
git stash pop              # عمل مستعاد، مدخل المخبأ أُزيل

# ميزة منشورة تكسر الإنتاج: revert، أبدًا reset:
git switch main
git revert a1b2c3d -m "revert: token refresh broke session expiry"
git log --oneline -3       # سجل صادق: ميزة، ثم إلغاؤها`,
          explanation: {
            ar: "تخزين وصفي لعمل جارٍ يعيق إصلاحًا عاجلًا ثم استعادته، واسترجاع منشور بلقطة عكسية صادقة بدل إعادة كتابة تاريخ الفريق.",
            en: "Descriptive stashing of ongoing work blocking an urgent fix then restoring it, and reverting published work with an honest inverse snapshot instead of rewriting team history.",
          },
          expectedOutput:
            "Stash list shows the labeled entry and pop restores the half-finished work; log shows the feature commit followed by its revert commit.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: لقطة مسودة أصدق من مخزن منسي",
            en: "Tip: a draft snapshot is honester than a forgotten stash",
          },
          body: {
            ar: "عمل سيغيب أيامًا يستحق فرعًا ولقطة `wip:` صريحة تراها الخريطة، لا عنصر مخزن بلا سياق. احتفظ بـ`stash` للإخلاء المؤقت القصير برسالة وصفية دائمًا.",
            en: "Work absent for days deserves a branch and an explicit wip: snapshot the map can see, not a context-free stash entry. Reserve stash for short temporary clearing, always with a descriptive message.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "`reset --hard` فوق عمل غير ملتزم مهم",
          en: "reset --hard over important uncommitted work",
        },
        body: {
          ar: "النمط القاسي يدمر تعديلات شجرة العمل والتحضير غير الملتزمة بلا `reflog` ينقذها. `status` نظيف أو التزام مسودة أو تخزين مؤقت قبل تنفيذه شرط لا اقتراح، مهما بدا التراجع بسيطًا.",
          en: "The hard mode destroys uncommitted working-tree and index edits with no reflog to save them. Clean status, draft commit or stash before running it is a condition, not a suggestion, however simple the undo seems.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة كتابة تاريخ منشور بـ`reset` ودفع قسري",
          en: "Rewriting published history with reset and force-push",
        },
        body: {
          ar: "تاريخ يملكه فريقك نسخًا لا يُمحى من عندك وحدك؛ الدفع القسري يفرض تاريخًا بديلًا متعارضًا على الجميع. المنشور الخاطئ يُلغى بـ`revert` بلقطة عكسية صادقة يراها الجميع ويتفقون عليها.",
          en: "History your team owns in copies cannot be erased from your side alone; force-push imposes conflicting alternative history on everyone. Published wrongness is canceled with revert, an honest inverse snapshot everyone sees and agrees on.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مخزن `stash` بلا رسائل يتحول إلى مقبرة أسرار وعمل",
          en: "Unlabeled stash becoming a graveyard of secrets and work",
        },
        body: {
          ar: "عناصر مخزن منسية قد تحمل تعديلات حساسة أو أسرارًا لصقتها للتجربة، وتظهر فجأة عند `pop` خاطئ بعد شهور. رسالة وصفية لكل تخزين، وقائمة قصيرة تُراجع دوريًا، وحذف واعٍ لما انتهى قصده.",
          en: "Forgotten stash entries may carry sensitive edits or secrets pasted for testing, surfacing suddenly on a wrong pop months later. A descriptive message per stash, a short periodically reviewed list, and conscious dropping of what finished its purpose.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فك لقطة مخلوطة بـ`soft` واسترجع من `reflog`",
          en: "Exercise 1: undo a mixed snapshot with soft and recover from reflog",
        },
        prompt: {
          ar: "اصنع لقطة محلية مخلوطة قصدين، فكها بـ`reset --soft` وأعد تقسيمها لقطتين ذريتين. ثم في تجربة منفصلة التزم لقطة وارجع عنها بـ`reset --hard` واسترجعها من `reflog`، موثقًا البصمات قبل وبعد.",
          en: "Create a local snapshot mixing two intents, undo it with reset --soft and re-split it into two atomic snapshots. Then in a separate experiment commit a snapshot, retreat from it with reset --hard, and recover it from reflog, documenting hashes before and after.",
        },
        requirements: {
          ar: [
            "بعد `soft` تكون تعديلات اللقطة المفكوكة محضّرة، وتعيد تقسيمها بـ`add -p` أو إلغاء تحضير واختيار جديد.",
            "قبل `hard` يكون `status` نظيفًا تمامًا، وبصمة اللقطة مسجلة من `log` أو `rev-parse`.",
            "الاسترجاع من `reflog` يعيد الفرع إلى البصمة المسجلة نفسها، مثبتًا أن الملتزم لا يضيع بتراجع مؤشر.",
          ],
          en: [
            "After soft, the undone snapshot's edits are staged, and you re-split them with add -p or unstaging and re-choosing.",
            "Before hard, status is completely clean, and the snapshot hash is recorded from log or rev-parse.",
            "Recovery from reflog returns the branch to the same recorded hash, proving committed work is not lost by pointer retreat.",
          ],
        },
        hint: {
          ar: "`git reflog` يعرض مواضع `HEAD` السابقة بعناوين مثل `HEAD@{1}`؛ بصمة اللقطة قبل `hard` هي هدف عودتك الدقيق.",
          en: "git reflog shows HEAD's previous positions with addresses like HEAD@{1}; the snapshot hash before hard is your precise return target.",
        },
        solution: {
          language: "bash",
          code: `# التزام محلي مختلط بنيتين، ثم تراجع وأعد التقسيم:
git reset --soft HEAD~1
git status                 # النيتان مجهزتان
git restore --staged .     # ألغِ تجهيز الكل، التعديلات تنجو
git add -p                 # اختر أجزاء النية الأولى
git commit -m "fix(cart): include tax in total"
git add -p                 # اختر أجزاء النية الثانية
git commit -m "refactor(cart): rename subtotal"

# تجربة استعادة: عمل ملتزم ينجو من reset صلب عبر reflog
echo "precious" > precious.txt
git add precious.txt && git commit -m "feat: precious work"
git rev-parse HEAD         # سجّل تجزئة H
git reset --hard HEAD~1    # الفرع يتراجع، الحالة كانت نظيفة
ls precious.txt            # اختفى من شجرة العمل
git reflog -3              # ابحث عن H / HEAD@{1}
git reset --hard HEAD@{1}  # عد لـH: precious.txt يعود
ls precious.txt`,
          explanation: {
            ar: "فك ناعم يعيد التقسيم الذري، وتراجع قاسٍ فوق نظافة يُسترجع من `reflog` بالبصمة نفسها؛ الملتزم محفوظ وغير الملتزم وحده هش.",
            en: "Soft undo enables atomic re-splitting, and hard retreat over cleanliness is recovered from reflog at the same hash; committed is preserved, only uncommitted is fragile.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إخلاء عاجل بـ`stash` وإلغاء منشور بـ`revert`",
          en: "Exercise 2: urgent clearing with stash and published cancellation with revert",
        },
        prompt: {
          ar: "حاكِ سيناريوهين: عمل ميزة نصف منجز يعيقه إصلاح عاجل فيُخزّن وصفيًا ويُستعاد بعد الإصلاح، ولقطة «منشورة» خاطئة تُلغى بـ`revert` مع إثبات بقاء التاريخ صادقًا بلقطتين.",
          en: "Simulate two scenarios: half-finished feature work interrupted by an urgent fix, stashed descriptively and restored after the fix; and a wrong 'published' snapshot canceled with revert, proving history stays honest with both snapshots.",
        },
        requirements: {
          ar: [
            "التخزين برسالة وصفية ويشمل ملفًا جديدًا غير متتبع بـ`-u`، والاستعادة بعد إصلاح على فرع آخر.",
            "`stash list` فارغ بعد الاستعادة الناجحة، والعمل النصف منجز عاد كما كان مثبتًا بـ`status`.",
            "بعد `revert` يري `log` اللقطة الخاطئة ولقطة إلغائها معًا، والمحتوى عاد لحالة ما قبل الخطأ.",
          ],
          en: [
            "Stash carries a descriptive message and includes a ملف جديد غير متتبع via -u, restored after a fix on another branch.",
            "stash list is empty after successful restoration, and half-finished work returned as it was, proven by status.",
            "After revert, log shows both the wrong snapshot and its cancellation snapshot, and content returned to pre-error state.",
          ],
        },
        hint: {
          ar: "رتب السيناريوهين على فروع منفصلة حتى لا يختلطا، وسجّل بصمة اللقطة الخاطئة قبل `revert` لتسميها صراحة لا بتخمين `HEAD`.",
          en: "Arrange the two scenarios on separate branches so they do not mix, and record the wrong snapshot's hash before revert to name it explicitly, not guess HEAD.",
        },
        solution: {
          language: "bash",
          code: `git switch -c feature/token-refresh main
echo "half done" > src/refresh.js     # ملف جديد غير متتبع
echo "wip edit" >> src/auth.js        # تعديل متتبع
git stash push -m "wip: token refresh half" -u
git status                            # clean
git switch main
git switch -c fix/urgent-login
echo "urgent fix" >> src/login.js
git add src/login.js && git commit -m "fix(login): urgent session fix"
git switch main && git merge --no-ff fix/urgent-login -m "merge: urgent login fix"
git branch -d fix/urgent-login
git switch feature/token-refresh
git stash list
git stash pop
git status                            # عمل نصف منجز مستعاد
git stash list                        # empty

# لقطة خاطئة منشورة: revert يبقي سجلًا صادقًا
git switch main
echo "broken feature" > src/broken.js
git add src/broken.js && git commit -m "feat: broken feature"
git rev-parse HEAD                    # سجّل تجزئة الخطأ W
git revert HEAD --no-edit
git log --oneline -3                  # ميزة مكسورة + revertها، كلاهما ظاهر
ls src/broken.js                      # اختفى: المحتوى أُلغي، السجل صادق`,
          explanation: {
            ar: "إخلاء وصفي شامل لغير المتتبع واستعادة نظيفة بعد إصلاح عاجل، وإلغاء منشور بلقطة عكسية تبقي التاريخ صادقًا ومتفقًا عليه.",
            en: "Descriptive clearing including untracked files and clean restoration after an urgent fix, and published cancellation by inverse snapshot keeping history honest and agreed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل تراجع سؤالان: أي منطقة تلمس، وهل التاريخ منشور يملكه غيرك أم محلي لك وحدك؛ الإجابتان تختاران الأداة.",
      "`restore --staged` آمن تمامًا، و`restore` وحده يدمر تحريرًا غير ملتزم بلا شبكة، و`restore --source` يجلب ملفًا من لقطة دون تحريك مؤشرات.",
      "`reset` أنماطه بلمسها: `soft` فرع فقط، و`mixed` فرع وتحضير، و`hard` الثلاثة؛ والأخير لا يُنفذ فوق عمل غير ملتزم مهم أبدًا.",
      "`stash` إخلاء مؤقت وصفي لعمل جارٍ يعيق تبديلًا عاجلًا، و`revert` إلغاء منشور بلقطة عكسية صادقة بدل إعادة كتابة تاريخ الفريق.",
      "الملتزم محفوظ ويُسترجع من `reflog`، وغير الملتزم وحده هش؛ التزم أو خزّن قبل الجرأة واقرأ `status` قبل التراجع وبعده.",
    ],
    takeawaysEn: [
      "Every undo is two questions: which area you touch, and whether history is published and owned by others or local to you alone; the answers choose the tool.",
      "restore --staged is completely safe, restore alone destroys an uncommitted edit with no net, and restore --source brings a file from a snapshot moving no pointers.",
      "reset modes by touch: soft branch only, mixed branch and index, hard all three; the last is never run over important uncommitted work.",
      "stash is descriptive temporary clearing for ongoing work blocking an urgent switch, and revert cancels published work with an honest inverse snapshot instead of rewriting team history.",
      "Committed is preserved and recoverable from reflog, only uncommitted is fragile; commit or stash before boldness and read status before and after undoing.",
    ],
    glossary: [
      {
        term: "Restore",
        definition: {
          ar: "استعادة ملفات بين المناطق الحية أو من لقطة مصدر، دون تحريك فرع أو إعادة كتابة تاريخ.",
          en: "Restoring files between live areas or from a source snapshot, without moving a branch or rewriting history.",
        },
      },
      {
        term: "Reset Soft / Mixed / Hard",
        definition: {
          ar: "تحريك مؤشر الفرع إلى لقطة هدف، بلمس التحضير وشجرة العمل بحسب النمط: لا شيء، التحضير، أو كليهما.",
          en: "Moving the branch pointer to a target snapshot, touching index and working tree by mode: neither, index, or both.",
        },
      },
      {
        term: "Stash",
        definition: {
          ar: "مخزن مؤقت لعمل جارٍ متتبع وغير متتبع عند الطلب، يعيد شجرة نظيفة ويُستعاد بـ`pop` أو `apply`.",
          en: "A temporary store for ongoing tracked work and untracked on request, returning a clean tree and restored with pop or apply.",
        },
      },
      {
        term: "Revert",
        definition: {
          ar: "لقطة عكسية جديدة تلغي تغييرات لقطة منشورة مع بقاء التاريخ صادقًا ومتفقًا عليه عند كل النسخ.",
          en: "A new inverse snapshot canceling a published snapshot's changes while history stays honest and agreed across copies.",
        },
      },
      {
        term: "Reflog",
        definition: {
          ar: "سجل محلي لمواضع `HEAD` والفروع السابقة ببصماتها، شبكة استرجاع الملتزم بعد تراجع أو حذف فرع.",
          en: "A local record of HEAD and branches' previous positions with hashes, the recovery net for committed work after undo or branch deletion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-undoing-safely-demo.js
// يحاكي أوضاع reset عبر المناطق الثلاث وrevert.
// شغّل بـ: node git-undoing-safely-demo.js

// حالة: مؤشر فرع، لقطة فهرس، لقطة شجرة عمل.
function makeState() {
  return {
    branch: "c2",
    index: { "app.js": "v2" },
    working: { "app.js": "v2 + uncommitted experiment" },
  };
}
const target = { id: "c1", files: { "app.js": "v1" } };

function reset(mode) {
  const s = makeState();
  s.branch = target.id; // كل وضع يحرك مؤشر الفرع
  if (mode === "mixed" || mode === "hard") s.index = Object.assign({}, target.files);
  if (mode === "hard") s.working = Object.assign({}, target.files);
  console.log(mode.padEnd(6),
    "branch=" + s.branch,
    "index=" + s.index["app.js"],
    "working=" + s.working["app.js"]);
}
reset("soft");   // فرع فقط: المجهَّز + العمل محفوظان
reset("mixed");  // فرع + فهرس: تعديل العمل ينجو غير مجهز
reset("hard");   // الثلاثة: تجربة غير ملتزمة دُمّرت

// Reflog: المواضع الملتزمة تُتذكر محليًا.
const reflog = ["c2 (commit: precious)", "c1 (reset: moving to HEAD~1)"];
console.log("reflog can return branch to:", reflog[0].split(" ")[0]);

// Revert: السجل المنشور ينمو بالتزام معكوس، أبدًا يعيد الكتابة.
const published = ["c1 base", "c2 broken feature"];
published.push("c3 revert: cancel broken feature");
console.log("published history:", published.join(" -> "));
console.log("content back to base, history honest for every copy");

// Stash: اركن عملًا جاريًا، استعده لاحقًا.
let stash = null;
let working = "half-finished feature";
stash = working; working = "clean at HEAD";
console.log("stashed:", stash, "| tree:", working);
working = stash; stash = null;
console.log("popped back:", working, "| stash empty:", stash === null);`,
    quiz: [
      {
        questionAr:
          "آخر لقطة محلية خلطت قصدين وتريد فكها وإعادة تقسيمها دون فقد أي تعديل. أي أداة؟",
        questionEn:
          "Your last local snapshot mixed two intents and you want to undo and re-split it losing no edits. Which tool?",
        optionsAr: [
          "`git reset --hard HEAD~1` ثم إعادة كتابة التعديلات",
          "`git revert HEAD` بلقطة عكسية ثم إعادة العمل",
          "`git restore .` لإلغاء كل التعديلات والبدء نظيفًا",
          "`git reset --soft HEAD~1` فيتحرك الفرع وحده وتبقى التعديلات محضّرة لإعادة تقسيمها بالتحضير الجزئي",
        ],
        optionsEn: [
          "git reset --hard HEAD~1 then rewriting the edits",
          "git revert HEAD with an inverse snapshot then redoing work",
          "git restore . canceling all edits and starting clean",
          "git reset --soft HEAD~1 moving only the branch, edits staying staged for re-splitting with partial staging",
        ],
        answer: 3,
        explanationAr:
          "`soft` يلمس الفرع فقط ويبقي التحضير وشجرة العمل، فتفك اللقطة المخلوطة وتعيد تقسيمها ذريًا. `hard` يدمر، و`revert` للمنشور لا للمحلي.",
        explanationEn:
          "soft touches only the branch keeping index and working tree, so you undo the mixed snapshot and re-split atomically. hard destroys, and revert is for published, not local.",
      },
      {
        questionAr:
          "منتصف ميزة نصف منجزة يصلك إصلاح إنتاج عاجل على `main`. ما الإجراء الآمن؟",
        questionEn:
          "Mid half-finished feature, an urgent production fix arrives on main. What is the safe procedure?",
        optionsAr: [
          "`git stash push -m` برسالة وصفية ومع `-u` إن وجدت ملفات جديدة، ثم إصلاح على فرع من `main`، ثم عودة و`stash pop`",
          "التزام الميزة النصف منجزة على `main` مباشرة لتخليص الشجرة",
          "`git reset --hard` لتخليص الشجرة والبدء بالإصلاح",
          "نسخ المجلد يدويًا وحذف التعديلات من الأصل",
        ],
        optionsEn: [
          "git stash push -m with a descriptive message and -u if new files exist, fix on a branch from main, then return and stash pop",
          "Commit the half-finished feature directly on main to clear the tree",
          "git reset --hard to clear the tree and start the fix",
          "Copy the folder manually and delete edits from the original",
        ],
        answer: 0,
        explanationAr:
          "المخزن الوصفي يخلّي الشجرة دون التزام نصف منجز أو تدمير عمل، والاستعادة بعد الإصلاح تعيد السياق كاملًا. البدائل تلوث `main` أو تدمر أو تخاطر بنسخ يدوية.",
        explanationEn:
          "Descriptive stash clears the tree without committing half-finished work or destroying it, and restoration after the fix returns full context. Alternatives pollute main, destroy, or risk manual copies.",
      },
      {
        questionAr:
          "ميزة دُمجت ودُفعت إلى فريقك ثم اكتُشف أنها تكسر الإنتاج. ما الإلغاء الصحيح؟",
        questionEn:
          "A feature was merged and pushed to your team, then discovered breaking production. What is the correct cancellation?",
        optionsAr: [
          "`git reset --hard` قبل الميزة ودفع قسري ليختفي تاريخها عند الجميع",
          "`git revert` للقطة الميزة أو دمجها، فيصنع لقطة عكسية تلغيها ويبقى التاريخ صادقًا ومتفقًا عليه عند كل النسخ",
          "حذف فرع الميزة، فتختفي لقطاتها من `main`",
          "تجاهلها وإصلاح فوقها بصمت دون توثيق",
        ],
        optionsEn: [
          "git reset --hard before the feature and force-push so its history vanishes for everyone",
          "git revert the feature snapshot or its merge, creating an inverse snapshot canceling it while history stays honest and agreed across copies",
          "Delete the feature branch, so its snapshots vanish from main",
          "Ignore it and fix silently on top without documentation",
        ],
        answer: 1,
        explanationAr:
          "المنشور يملكه غيرك نسخًا؛ إعادة كتابته تصنع تاريخين متعارضين. `revert` يلغي المحتوى بلقطة موثقة ويبقي الجميع على تاريخ واحد صادق.",
        explanationEn:
          "Published work is owned by others in copies; rewriting it creates two conflicting histories. revert cancels content with a documented snapshot keeping everyone on one honest history.",
      },
      {
        questionAr:
          "نفّذت `reset --hard` راجعًا لقطة ملتزمة ثم ندمت. ما وضع عملك الملتزم؟",
        questionEn:
          "You ran reset --hard retreating one committed snapshot, then regretted it. What is your committed work's status?",
        optionsAr: [
          "ضاع نهائيًا؛ `hard` يمحو الكائنات فورًا",
          "يعود تلقائيًا عند إعادة تشغيل الطرفية",
          "محفوظ في قاعدة الكائنات وموضعه السابق في `reflog`؛ تعود إليه بـ`reset --hard` إلى بصمته ما دامت الكائنات لم تُنظّف، بخلاف تحرير غير ملتزم كان سيضيع بلا شبكة",
          "يُستعاد من `stash` تلقائيًا",
        ],
        optionsEn: [
          "Lost forever; hard erases objects immediately",
          "It returns automatically when restarting the terminal",
          "Preserved in the object database with its previous position in reflog; you return via reset --hard to its hash while objects are uncleaned, unlike an uncommitted edit which would be lost with no net",
          "It is restored from stash automatically",
        ],
        answer: 2,
        explanationAr:
          "تحريك المؤشر لا يمحو الكائنات؛ `reflog` يتذكر المواضع السابقة للاسترجاع. الهش وحده غير الملتزم الذي لم يدخل قاعدة الكائنات أصلًا.",
        explanationEn:
          "Moving the pointer does not erase objects; reflog remembers previous positions for recovery. Only uncommitted work, never entering the object database, is fragile.",
      },
    ],
  },
  {
    slug: "git-unit-1-project",
    titleAr:
      "مشروع الوحدة الأولى: إصدار موقع ملف شخصي بمستودع نظيف ومعايير قبول مكتوبة وتاريخ يُقرأ كقصة",
    titleEn:
      "Unit one project: versioning a personal portfolio site with a clean repository, written acceptance criteria, and history reading as a story",
    summaryAr:
      "مشروع ختام الوحدة الأولى يجمع كل ما سبق في منتج واحد حقيقي: موقع ملف شخصي (`Portfolio`) من صفحات `HTML` و`CSS` و`JavaScript` بنيته في دورات الأساسيات، يُصدَّر الآن بمستودع `Git` نظيف من الصفر إلى تاريخ يقرأ كقصة مهنية. تبدأ بمعايير قبول مكتوبة قبل أي أمر — ما الذي يجب أن يكون صحيحًا عند الانتهاء وكيف تتحقق منه بأوامر محددة — ثم إعداد هوية و`.gitignore` و`README` صادق، ولقطة أولى نظيفة مراجعة. ثم عمل بفروع قصيرة لكل قصد: قسم مشاريع، وتحسين تجاوب، وإصلاح، بلقطات ذرية ورسائل `Conventional` وتحضير جزئي عند اختلاط القصود. وتفحص تاريخك بخريطة `log --graph` ونطاقات و`blame`، وتمارس تراجعًا آمنًا واحدًا على الأقل بوعي، وتدمج بـ`--no-ff` وتحذف الفروع، وتختم بوسم إصدار `v1.0.0` ومراجعة ذاتية ضد معايير قبولك بندًا بندًا. الناتج ليس موقعًا فقط، بل مستودع يستطيع مراجع غريب فهمه وتاريخ تستطيع الدفاع عنه، وهو الأساس الذي ستنشره على `GitHub` في الوحدة التالية.",
    summaryEn:
      "The unit one capstone project gathers everything before into one real product: a personal portfolio site of HTML, CSS and JavaScript pages you built in the basics courses, now versioned with a clean Git repository from zero to history reading as a professional story. You start with written acceptance criteria before any command—what must be true at completion and how you verify it with specific commands—then identity setup, .gitignore and an honest README, and a clean reviewed first snapshot. Then work in short branches per intent: a projects section, responsiveness improvement, a fix, with atomic snapshots, conventional messages and partial staging when intents mix. You inspect your history with the log --graph map, ranges and blame, practice at least one conscious safe undo, merge with --no-ff and delete branches, and close with a v1.0.0 release tag and self-review against your acceptance criteria item by item. The output is not just a site, but a repository a stranger reviewer can understand and history you can defend, the foundation you will publish on GitHub in the next unit.",
    duration: "135 دقيقة",
    source: "https://docs.github.com/en/get-started/using-git/about-git",
    prerequisitesAr: [
      "دروس الوحدة الستة السابقة كلها: نموذج ذهني، وإعداد وأول مستودع، وتحضير ذري، وفحص تاريخ، وتفرع ودمج، وتراجع آمن.",
      "موقع ملف شخصي أو صفحة هبوط من دورات `HTML`/`CSS`/`JavaScript`، أو بناؤه الآن بسيطًا؛ التركيز على إصداره لا على تعقيد تصميمه.",
      "لا حساب `GitHub` مطلوب بعد؛ النشر والمشاركة وطلبات السحب وحدة تالية، وهذا المشروع أساسها المحلي النظيف.",
    ],
    prerequisitesEn: [
      "All six previous unit lessons: mental model, setup and first repository, atomic staging, history inspection, branching and merging, safe undo.",
      "A personal portfolio site or landing page from the HTML/CSS/JavaScript courses, or building it simply now; focus is versioning it, not design complexity.",
      "No GitHub account required yet; publishing, sharing and pull requests are the next unit, and this project is their clean local foundation.",
    ],
    objectivesAr: [
      "كتابة معايير قبول مكتوبة وقابلة للتحقق بأوامر محددة قبل بدء المشروع، ومراجعة الناتج ضدها بندًا بندًا في الختام.",
      "تأسيس مستودع نظيف لموقع ملف شخصي: هوية و`.gitignore` مختبَر و`README` صادق ولقطة أولى مراجعة ملفًا ملفًا.",
      "تنفيذ ثلاث وحدات عمل بفروع قصيرة مسماة باتفاقية، بلقطات ذرية ورسائل `Conventional` وتحضير جزئي عند الحاجة.",
      "فحص التاريخ الناتج بخريطة ونطاقات و`blame`، وممارسة تراجع آمن واعٍ واحد على الأقل دون إضاعة عمل.",
      "دمج الفروع بـ`--no-ff` وحذفها، ووسم إصدار `v1.0.0`، وتسليم مستودع يفهمه مراجع غريب من تاريخه و`README`.",
    ],
    objectivesEn: [
      "Write written acceptance criteria verifiable by specific commands before starting the project, and review the output against them item by item at the close.",
      "Found a clean repository for a portfolio site: identity, tested .gitignore, honest README and a first snapshot reviewed file by file.",
      "Execute three work units in short conventionally named branches, with atomic snapshots, conventional messages and partial staging when needed.",
      "Inspect resulting history with map, ranges and blame, and practice at least one conscious safe undo without losing work.",
      "Merge branches with --no-ff and delete them, tag a v1.0.0 release, and deliver a repository a stranger reviewer understands from its history and README.",
    ],
    explanationAr: [
      "المشروع الجيد يبدأ بمعايير قبول مكتوبة لا بأمر `init`. قبل أي تنفيذ اكتب ما يجب أن يكون صحيحًا عند الانتهاء وكيف تتحقق منه: مستودع بهوية صحيحة وفرع `main`، و`.gitignore` يمنع الأسرار والنواتج مثبتًا بـ`check-ignore`، و`README` يشرح المشروع وتشغيله وحالته، وثلاث وحدات عمل مدمجة من فروع قصيرة محذوفة بعد دمجها، وتاريخ لقطاته ذرية ورسائله `Conventional` يقرأ بـ`log --oneline` كقصة، ووسم `v1.0.0` على لقطة الإصدار، وشجرة عمل نظيفة في الختام. كل معيار له أمر تحقق: `status` و`branch` و`log --graph` و`tag` و`show`. معايير بلا أوامر تحقق أمنيات؛ معايير بأوامر عقد مع نفسك تستطيع مراجعته بندًا بندًا وتسليمه بثقة، وهي عادة ستحملها إلى كل مشروع فريقي لاحق حيث المعايير اتفاق فريق لا ذاكرة فرد.",
      "التأسيس يطبق درس أول مستودع بحذافيره على منتجك الحقيقي. تحقق من هويتك الفعالة، واكتب `.gitignore` من قالب نوع مشروعك وخصّصه واختبره على ملف سر وهمي قبل أي تحضير، واكتب `README` صادقًا: من أنت مهنيًا في سطرين، وأقسام الموقع، وكيف يُشغّل محليًا، وحالته وحدوده الحالية بلا مبالغة. ثم لقطة أولى بالاسم ومراجعة `diff --staged` ورسالة قصد. موقع ملف شخصي بسيط من ملفات قليلة مثالي هنا؛ التعقيد المطلوب في حرفة الإصدار لا في التصميم. وإن كان موقعك قائمًا بلا تاريخ فـ`init` فوقه، وإن بدأته الآن فابنِ هيكله الأساسي أولًا ثم التزم. لا تنسخ مجلدات تبعيات أو نواتج بناء إلى المستودع بحجة الاحتياط؛ وصفة التوليد تكفي.",
      "العمل نفسه ثلاث وحدات قصد على الأقل بفروع قصيرة من أحدث `main`: قسم مشاريع يعرض أعمالك، وتحسين تجاوب أو إمكانية وصول، وإصلاح أو تحسين محتوى. كل فرع بتسمية اتفاقية، ولقطات ذرية داخله — هيكل ثم تنسيق ثم محتوى لا كتلة واحدة — ورسائل بنوع ونطاق ووصف، وتحضير جزئي حين تختلط قصود في ملف واحد أثناء جلسة. قبل دمج كل فرع اقرأ نطاقه وفرقه بثلاث نقاط كما سيراه مراجع، وادمج بـ`--no-ff` لتبقى حدود كل وحدة مرئية، واحذف الفرع فورًا. ومارس أثناء المشروع تراجعًا آمنًا واعيًا واحدًا على الأقل في سياق حقيقي: فك لقطة مخلوطة بـ`soft`، أو إخلاء بـ`stash` لتبديل عاجل، أو استرجاع ملف بـ`restore --source`، ووثّق ما فعلت ولماذا. التراجع الممارس في مشروع آمن عضلة تعمل تحت ضغط لاحقًا.",
      "الختام فحص ووسم ومراجعة ذاتية. اعرض خريطة `log --graph --all --decorate` واقرأ تاريخك كمراجع غريب: هل كل لقطة قصد واحد؟ هل الرسائل تقول لماذا؟ هل حدود الوحدات مرئية من لقطات الدمج؟ افحص سطرًا بـ`blame` وافتح لقطته، وابحث بـ`log -S` عن نص دخل وخرج. ثم وسم إصدار مُعلَّق `git tag -a v1.0.0 -m` على لقطة `main` الحالية، فالوسم علامة إصدار ثابتة لا تتحرك مع تقدم الفرع، أساس نشر وإصدارات لاحقة. وأخيرًا راجع معايير قبولك بندًا بندًا بأوامر تحققها وسجّل النتيجة بصدق، بما فيها ما لم يكتمل وخطوته التالية. مستودع بهذا الانضباط جاهز للنشر على `GitHub` في الوحدة التالية، حيث يصبح تاريخك المحلي النظيف واجهتك المهنية أمام مراجعين حقيقيين.",
    ],
    explanationEn: [
      "A good project starts with written acceptance criteria, not an init command. Before any execution write what must be true at completion and how you verify it: a repository with correct identity and main branch, a .gitignore preventing secrets and output proven by check-ignore, a README explaining the project, its running and status, three work units merged from short branches deleted after merging, history with atomic snapshots and conventional messages reading via log --oneline as a story, a v1.0.0 tag on the release snapshot, and a clean working tree at the close. Every criterion has a verification command: status, branch, log --graph, tag and show. Criteria without verification commands are wishes; criteria with commands are a contract with yourself you can review item by item and deliver confidently, a habit you will carry to every later team project where criteria are team agreement, not individual memory.",
      "Founding applies the first-repository lesson exactly to your real product. Verify your effective identity, write .gitignore from your project type's template, customize and test it on a dummy secret file before any staging, and write an honest README: who you are professionally in two lines, site sections, how to run locally, and its current status and limits without exaggeration. Then a first snapshot by name, reviewing diff --staged, with an intent message. A simple portfolio site of few files is ideal here; required complexity is in versioning craft, not design. If your site exists without history, init over it; if starting now, build its basic structure first then commit. Do not copy dependency folders or build output into the repository as backup; the generation recipe suffices.",
      "The work itself is at least three intent units in short branches from latest main: a projects section showcasing your work, a responsiveness or accessibility improvement, and a fix or content improvement. Each branch conventionally named, atomic snapshots inside it—structure then styling then content, not one blob—messages with type, scope and description, and partial staging when intents mix in one file during a session. Before merging each branch read its range and three-dot diff as a reviewer will see it, merge with --no-ff keeping each unit's boundary visible, and delete the branch immediately. During the project practice at least one conscious safe undo in a real context: undoing a mixed snapshot with soft, clearing with stash for an urgent switch, or recovering a file with restore --source, documenting what you did and why. Undo practiced in a safe project is a muscle that works under later pressure.",
      "The close is inspection, tagging and self-review. Display the log --graph --all --decorate map and read your history as a stranger reviewer: is each snapshot one intent? Do messages say why? Are unit boundaries visible from merge snapshots? Inspect a line with blame and open its snapshot, and search with log -S for text that entered and left. Then an annotated release tag git tag -a v1.0.0 -m on main's current snapshot, since a tag is a fixed release marker not moving as the branch advances, the foundation of later publishing and releases. Finally review your acceptance criteria item by item with their verification commands and record results honestly, including what is incomplete and its next step. A repository with this discipline is ready to publish on GitHub in the next unit, where your clean local history becomes your professional face before real reviewers.",
    ],
    sections: [
      {
        title: {
          ar: "معايير القبول المكتوبة والتأسيس النظيف قبل أي عمل",
          en: "Written acceptance criteria and clean founding before any work",
        },
        paragraphs: {
          ar: [
            "اكتب معايير قبولك في ملف أو ملاحظة مشروع قبل أول أمر، بصيغة قابلة للتحقق: كل بند حالة يجب أن تتحقق وأمر يثبتها. مثال: «شجرة عمل نظيفة عند التسليم — يثبتها `git status`»، و«لا أسرار أو نواتج في التاريخ — يثبتها `check-ignore` ومراجعة `log --stat`»، و«ثلاث وحدات مدمجة بحدود مرئية — تثبتها خريطة `log --graph`»، و«وسم إصدار على `main` — يثبته `git tag` و`show v1.0.0`». معايير بهذه الصيغة تحوّل «انتهيت» من شعور إلى فحص، وتمنع توسع النطاق الصامت أثناء العمل؛ ما ليس في المعايير إما يضاف إليها بوعي أو يؤجل لما بعد الإصدار.",
            "ثم التأسيس بترتيب الدرس الثاني: هوية متحقق منها داخل المجلد، و`.gitignore` مكتوب ومختبَر قبل التحضير، و`README` صادق، ولقطة أولى بالاسم مراجعة. قاوم إغراء البدء بالتصميم وتأجيل المستودع؛ تاريخ يبدأ من أول هيكل يوثق نمو المشروع، ومستودع يُضاف في النهاية فوق كتلة ملفات يفقد قصة البناء كلها. وإن كان موقعك قائمًا كبيرًا، فاللقطة الأولى هيكله الحالي كما هو برسالة صادقة، ثم تحسيناتك فروعًا فوقه؛ لا تعيد كتابة الموقع لتبدو البداية مثالية، فالتاريخ الصادق أثمن من تاريخ مُجمَّل.",
          ],
          en: [
            "Write your acceptance criteria in a project file or note before the first command, in verifiable form: each item a state that must hold and a command proving it. Example: 'clean working tree at delivery—proven by git status', 'no secrets or output in history—proven by check-ignore and reviewing log --stat', 'three units merged with visible boundaries—proven by the log --graph map', 'release tag on main—proven by git tag and show v1.0.0'. Criteria in this form turn 'I am done' from a feeling into a check, and prevent silent scope expansion during work; what is not in the criteria is either consciously added or deferred past the release.",
            "Then founding in lesson two's order: identity verified inside the folder, .gitignore written and tested before staging, honest README, and a first snapshot by name, reviewed. Resist the temptation to start with design and postpone the repository; history starting from the first structure documents the project's growth, and a repository added at the end over a blob of files loses the whole building story. If your site already exists large, the first snapshot is its current structure as-is with an honest message, then your improvements as branches above it; do not rewrite the site to make the beginning look perfect, for honest history is worth more than beautified history.",
          ],
        },
        code: {
          language: "bash",
          snippet: `cat > ACCEPTANCE.md <<'EOF'
# معايير قبول Portfolio v1.0.0
- [ ] Identity correct, branch main        (git config user.email)
- [ ] .gitignore blocks secrets/output      (git check-ignore -v .env)
- [ ] README: what, how to run, status      (read it as a stranger)
- [ ] 3 units merged from short branches, deleted after merge
                                            (git log --graph --all)
- [ ] Atomic commits, conventional messages (git log --oneline)
- [ ] One conscious safe undo practiced      (documented in notes)
- [ ] Annotated tag v1.0.0 on main          (git show v1.0.0)
- [ ] Clean working tree at delivery        (git status)
EOF
cd ~/projects/portfolio
git init
git config user.email
printf "node_modules/\\ndist/\\n.env\\n.DS_Store\\n*.log\\n" > .gitignore
echo "SECRET=dummy" > .env
git check-ignore -v .env
git add .gitignore README.md ACCEPTANCE.md index.html style.css
git diff --staged --stat
git commit -m "feat: initial portfolio structure"`,
          explanation: {
            ar: "معايير قبول لكل بند أمر تحقق، ثم تأسيس نظيف بهوية وتجاهل مختبَر ولقطة أولى مراجعة قبل أي عمل تصميمي.",
            en: "Acceptance criteria with a verification command per item, then clean founding with identity, tested ignoring and a reviewed first snapshot before any design work.",
          },
          expectedOutput:
            "check-ignore proves .env is blocked; first commit contains only intended foundation files; ACCEPTANCE.md lists verifiable criteria.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: معيار بلا أمر تحقق أمنية لا معيار",
            en: "Tip: a criterion without a verification command is a wish, not a criterion",
          },
          body: {
            ar: "اكتب بجانب كل بند قبوله الأمر الذي يثبته. عند التسليم تنفّذ الأوامر بندًا بندًا بدل الاعتماد على ذاكرة أو انطباع، فيصبح «انتهيت» ادعاءً مفحوصًا.",
            en: "Write beside each acceptance item the command proving it. At delivery you run the commands item by item instead of relying on memory or impression, making 'done' a checked claim.",
          },
        },
      },
      {
        title: {
          ar: "ثلاث وحدات عمل بفروع قصيرة ولقطات ذرية ودمج واعٍ",
          en: "Three work units in short branches, atomic snapshots and conscious merging",
        },
        paragraphs: {
          ar: [
            "نفّذ الوحدات الثلاث بإيقاع الدرس الخامس نفسه دون اختصار: فرع مسمى من أحدث `main`، ولقطات ذرية داخله، وقراءة نطاق وفرق ثلاثي النقاط قبل الدمج، ودمج `--no-ff`، وحذف فوري. وحدة قسم المشاريع مثلًا: هيكل `HTML` في لقطة، وتنسيق بطاقات في لقطة، ومحتوى مشاريع حقيقي في لقطة، كل برسالة نوعها الصحيح. وحدة التجاوب أو إمكانية الوصول: تعديلات مركزة برسائل `fix` أو `feat` بحسب طبيعتها. وحدة إصلاح أو محتوى: قصد واحد صغير يثبت أن الإيقاع يعمل للصغير كما للكبير. إن اختلطت قصود في جلسة، فالتحضير الجزئي يفكها؛ وإن احتجت تبديلًا عاجلًا، فالمخزن الوصفي يخلّي؛ طبّق أدوات الوحدة في سياقها الحقيقي لا كتمارين معزولة.",
            "راقب جودة تاريخك أثناء بنائه لا في الختام فقط: بعد كل دمج اعرض الخريطة واسأل هل الحدود مرئية والرسائل تقول لماذا واللقطات ذرية. إصلاح عادة أثناء المشروع أرخص من إعادة كتابة تاريخ كامل في نهايته. واحذر توسع النطاق: فكرة جديدة أثناء وحدة إما بند قبول جديد بوعي وفرعها الخاص بعد الحالية، أو ملاحظة لما بعد `v1.0.0`. مشروع ينتهي بمعاييره المكتوبة ووسمه خير من مشروع يتضخم بلا إصدار؛ الإصدار الأول الصادق أساس إصدارات لاحقة، لا اعترافًا بنقص.",
          ],
          en: [
            "Execute the three units with lesson five's exact rhythm, no shortcuts: a named تفرّع من أحدث main, atomic snapshots inside it, reading range and three-dot diff before merging, --no-ff merge, immediate deletion. A projects-section unit, for example: HTML structure in one snapshot, card styling in one, real project content in one, each with its correct message type. A responsiveness or accessibility unit: focused edits with fix or feat messages by their nature. A fix or content unit: one small intent proving the rhythm works for small as for large. If intents mix in a session, partial staging dismantles them; if you need an urgent switch, descriptive stash clears; apply the unit's tools in their real context, not as isolated exercises.",
            "Watch your history's quality while building it, not only at the close: after each merge display the map and ask whether boundaries are visible, messages say why, and snapshots are atomic. Fixing a habit during the project is cheaper than rewriting full history at its end. Beware scope expansion: a new idea during a unit is either a conscious new acceptance item with its own branch after the current one, or a note for after v1.0.0. A project finishing by its written criteria with its tag beats a project swelling without release; an honest first release is the foundation of later releases, not a confession of deficiency.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git switch -c feature/projects-section main
# لقطات ذرّية داخل الفرع: هيكل، تنسيق، محتوى
git add index.html && git commit -m "feat(portfolio): add projects section structure"
git add style.css && git commit -m "style(portfolio): style project cards"
git add index.html && git commit -m "content(portfolio): add real project entries"
git log --oneline main..feature/projects-section
git diff main...feature/projects-section --stat
git switch main
git merge --no-ff feature/projects-section -m "merge: projects section"
git branch -d feature/projects-section

git switch -c fix/responsive-nav main
git add style.css && git commit -m "fix(portfolio): collapse nav on small screens"
git switch main
git merge --no-ff fix/responsive-nav -m "merge: responsive nav fix"
git branch -d fix/responsive-nav
git log --graph --oneline --all --decorate -12`,
          explanation: {
            ar: "وحدتا عمل بإيقاع كامل: فرع مسمى ولقطات ذرية وقراءة نطاق وفرق قبل دمج `--no-ff` وحذف فوري، والخريطة تثبت الحدود.",
            en: "Two work units in full rhythm: named branch, atomic snapshots, range and diff reading before --no-ff merge and immediate deletion, with the map proving boundaries.",
          },
          expectedOutput:
            "Graph shows two merged feature branches with visible boundaries on main; branch list contains only main between units.",
        },
        table: {
          title: {
            ar: "جدول معايير قبول المشروع وأوامر تحققها",
            en: "Project acceptance criteria and their verification commands",
          },
          headers: {
            ar: ["معيار القبول", "أمر التحقق", "نتيجة النجاح", "إن فشل"],
            en: [
              "Acceptance criterion",
              "Verification command",
              "Pass result",
              "If it fails",
            ],
          },
          rows: [
            {
              cellsAr: [
                "هوية صحيحة وفرع `main`",
                "`git config user.email` و`git branch`",
                "بريدك الصحيح و`main` موجود",
                "صحّح الإعداد قبل لقطات جديدة",
              ],
              cellsEn: [
                "Correct identity and main branch",
                "git config user.email and git branch",
                "Your correct email, main exists",
                "Fix config before new snapshots",
              ],
            },
            {
              cellsAr: [
                "لا أسرار أو نواتج في التاريخ",
                "`check-ignore -v .env` و`log --stat`",
                "النمط يمنع، ولا ملفات ممنوعة ملتزمة",
                "أخرج من التتبع ودوّر أي سر منشور",
              ],
              cellsEn: [
                "No secrets or output in history",
                "check-ignore -v .env and log --stat",
                "Pattern blocks, no forbidden files committed",
                "Untrack and rotate any published secret",
              ],
            },
            {
              cellsAr: [
                "ثلاث وحدات مدمجة بحدود مرئية",
                "`log --graph --all --decorate`",
                "ثلاث لقطات دمج وفروع محذوفة",
                "أكمل وحدة ناقصة بفرعها الكامل",
              ],
              cellsEn: [
                "Three units merged, visible boundaries",
                "log --graph --all --decorate",
                "Three merge snapshots, branches deleted",
                "Complete the missing unit in full rhythm",
              ],
            },
            {
              cellsAr: [
                "لقطات ذرية ورسائل `Conventional`",
                "`log --oneline` وقراءة كقصة",
                "كل سطر قصد واحد بنوع واضح",
                "وثّق الدرس ولا تعيد كتابة منشور لاحقًا",
              ],
              cellsEn: [
                "Atomic snapshots, conventional messages",
                "log --oneline read as a story",
                "Each line one intent, clear type",
                "Document the lesson; do not rewrite later published",
              ],
            },
            {
              cellsAr: [
                "وسم `v1.0.0` وشجرة نظيفة",
                "`show v1.0.0` و`git status`",
                "وسم مُعلَّق على `main` ولا تعديلات",
                "التزم أو خزّن الباقي ثم وسّم",
              ],
              cellsEn: [
                "v1.0.0 tag and clean tree",
                "show v1.0.0 and git status",
                "Annotated tag on main, no edits",
                "Commit or stash the rest, then tag",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: توسع النطاق يقتل الإصدار الأول",
            en: "Warning: scope expansion kills the first release",
          },
          body: {
            ar: "كل فكرة جديدة أثناء وحدة إما بند قبول مضاف بوعي وفرعها الخاص، أو ملاحظة لما بعد `v1.0.0`. مشروع ينتهي بمعاييره ووسمه أساس إصدارات، ومشروع يتضخم بلا إصدار لا يسلّم شيئًا.",
            en: "Every new idea during a unit is either a consciously added acceptance item with its own branch, or a note for after v1.0.0. A project finishing by its criteria with its tag founds releases; a swelling project without release delivers nothing.",
          },
        },
      },
      {
        title: {
          ar: "الفحص الختامي والوسم والمراجعة الذاتية بندًا بندًا",
          en: "Closing inspection, tagging, and item-by-item self-review",
        },
        paragraphs: {
          ar: [
            "اقرأ تاريخك النهائي بعين مراجع غريب لا بعين كاتبه: الخريطة أولًا لحدود الوحدات، ثم `log --oneline` لقصة القصود، ثم افتح لقطتين بـ`show` للتحقق أن الرسالة والفرق متطابقان قصدًا، وافحص سطرًا بـ`blame -w` وافتح لقطته، وابحث بـ`log -S` عن نص تعرف أنه دخل. أي لقطة مخلوطة أو رسالة فارغة تجدها الآن درس موثق لتحسين الإيقاع، لا سبب لإعادة كتابة تاريخ ستشاركه قريبًا؛ التاريخ الصادق بتطوره المرئي أثمن مهنيًا من تاريخ مُجمَّل بأثر رجعي. ووثّق تراجعك الآمن الممارس أثناء المشروع: ما الأداة، ولماذا، وما الذي تعلمته عن مناطقك.",
            "ثم الوسم والمراجعة: `git tag -a v1.0.0 -m 'Portfolio first release'` على `main` النظيف، واعرضه بـ`show v1.0.0` لترى رسالة الوسم ولقطته، واعرف أن الوسم المُعلَّق كائن ثابت لا يتحرك بتقدم `main` لاحقًا، فهو مرجع إصدارك الدائم. وراجع معايير قبولك بندًا بندًا منفذًا أمر تحقق كل بند ومسجلًا نتيجته في ملف المعايير نفسه، بما فيها بنود لم تكتمل وخطوتها التالية الصريحة. التسليم الصادق ببند ناقص موثق خير من ادعاء اكتمال يكشفه أول مراجع. بهذا يكتمل أساسك المحلي: مستودع نظيف وتاريخ قصة ووسم إصدار، جاهزًا للنشر والمشاركة وطلبات السحب في الوحدة التالية على `GitHub`.",
          ],
          en: [
            "Read your final history with a stranger reviewer's eye, not the author's: the map first for unit boundaries, then log --oneline for the intent story, then open two snapshots with show verifying message and diff match in intent, inspect a line with blame -w and open its snapshot, and search with log -S for text you know entered. Any mixed snapshot or empty message you find now is a documented lesson for improving rhythm, not a reason to rewrite history you will soon share; honest history with visible growth is professionally worth more than retroactively beautified history. Document your practiced safe undo during the project: which tool, why, and what you learned about your areas.",
            "Then tagging and review: git tag -a v1.0.0 -m 'Portfolio first release' on clean main, display it with show v1.0.0 to see the tag message and its snapshot, and know the annotated tag is a fixed object not moving as main later advances, your permanent release reference. Review your acceptance criteria item by item executing each item's verification command and recording its result in the criteria file itself, including incomplete items and their explicit next step. Honest delivery with a documented incomplete item beats a completeness claim the first reviewer exposes. Thus your local foundation completes: clean repository, story history and release tag, ready for publishing, sharing and pull requests in the next unit on GitHub.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git log --graph --oneline --all --decorate
git log --oneline main
git show HEAD~1 --stat
git blame -w -L 1,10 index.html
git log --oneline -S "projects" -- index.html
git status                    # يجب أن يكون نظيفًا قبل الوسم
git tag -a v1.0.0 -m "Portfolio first release: projects, responsive nav, honest README"
git tag                       # v1.0.0
git show v1.0.0 --stat        # رسالة وسم + لقطة إصدار
# راجع ACCEPTANCE.md بندًا بندًا، مشغّلًا كل أمر تحقق
# ومؤشرًا الخانات بصدق، شاملًا البنود غير المكتملة.`,
          explanation: {
            ar: "فحص ختامي بخريطة وقصة و`show` و`blame` وبحث محتوى، ثم وسم إصدار مُعلَّق على شجرة نظيفة ومراجعة معايير بأوامرها.",
            en: "Closing inspection with map, story, show, blame and content search, then an annotated release tag on a clean tree and criteria review by their commands.",
          },
          expectedOutput:
            "History reads as merged units with conventional messages; v1.0.0 tag exists with its message; status is clean at delivery.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الوسم المُعلَّق علامة إصدار لا فرع آخر",
            en: "Note: an annotated tag is a release marker, not another branch",
          },
          body: {
            ar: "الفرع مؤشر يتحرك مع كل التزام، والوسم المُعلَّق كائن ثابت برسالة وموسِّم يشير إلى لقطة إصدار بعينها ولا يتحرك بتقدم الفرع. لهذا تُبنى الإصدارات والنشر على الوسوم لا على أطراف فروع متحركة.",
            en: "A branch is a pointer moving with each commit; an annotated tag is a fixed object with message and tagger pointing to a specific release snapshot, not moving as the branch advances. Hence releases and publishing build on tags, not moving branch tips.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "البدء بالتصميم وتأجيل المستودع إلى نهاية المشروع",
          en: "Starting with design and postponing the repository to project end",
        },
        body: {
          ar: "مستودع يُضاف فوق كتلة ملفات مكتملة يفقد قصة البناء كلها ويحوّل التاريخ إلى لقطة واحدة عملاقة. التأسيس النظيف أولًا ولقطات أثناء النمو توثق تطور المشروع كما حدث فعلًا.",
          en: "A repository added over a completed blob of files loses the whole building story and turns history into one giant snapshot. Clean founding first and snapshots during growth document the project's evolution as it actually happened.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "معايير قبول ذهنية بلا أوامر تحقق ولا مراجعة ختامية",
          en: "Mental acceptance criteria with no verification commands or closing review",
        },
        body: {
          ar: "«انتهيت» بالشعور تخفي بنودًا ناقصة يكشفها أول مراجع. معايير مكتوبة لكل بند أمر تحقق، ومراجعة بندًا بندًا في الختام بتسجيل صادق، هي ما يجعل التسليم ادعاءً مفحوصًا لا انطباعًا.",
          en: "'Done' by feeling hides incomplete items the first reviewer exposes. Written criteria with a verification command per item, and item-by-item closing review with honest recording, make delivery a checked claim, not an impression.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "نشر مستودع ملف شخصي دون مراجعة تاريخه عن أسرار",
          en: "Publishing a portfolio repository without reviewing its history for secrets",
        },
        body: {
          ar: "موقعك الشخصي سيصبح علنيًا في الوحدة التالية، وتاريخه كله قابل للبحث. قبل أي نشر راجع `log --stat` وابحث بـ`log -S` عن مفاتيح وكلمات مرور، وتأكد أن `.gitignore` كان فعالًا منذ أول لقطة لا أضيف بعد تسرب.",
          en: "Your personal site will become public in the next unit, and its whole history is searchable. Before any publishing review log --stat and search with log -S for keys and passwords, confirming .gitignore was effective since the first snapshot, not added after a leak.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نفّذ المشروع كاملًا بمعاييره المكتوبة",
          en: "Exercise 1: execute the full project by its written criteria",
        },
        prompt: {
          ar: "نفّذ مشروع الوحدة كاملًا على موقع ملفك الشخصي: معايير قبول مكتوبة بأوامر تحقق، وتأسيس نظيف، وثلاث وحدات بفروع قصيرة مدمجة ومحذوفة، وتراجع آمن موثق، ووسم `v1.0.0`، ومراجعة ختامية بندًا بندًا.",
          en: "Execute the full unit project on your portfolio site: written acceptance criteria with verification commands, clean founding, three units in short branches merged and deleted, a documented safe undo, v1.0.0 tag, and item-by-item closing review.",
        },
        requirements: {
          ar: [
            "ملف معايير قبول داخل المستودع، كل بند بأمر تحققه، ومربعاته معلّمة بنتائج المراجعة الختامية الصادقة.",
            "خريطة تاريخ تري ثلاث لقطات دمج بحدود وحدات مرئية، ولا فروع باقية غير `main` عند التسليم.",
            "`log --oneline` يقرأ كقصة قصود بأنواع `Conventional`، وشجرة عمل نظيفة، ووسم مُعلَّق `v1.0.0` على `main`.",
          ],
          en: [
            "An acceptance criteria file inside the repository, each item with its verification command, boxes checked with honest closing-review results.",
            "History map showing three merge snapshots with visible unit boundaries, and no branches remaining besides main at delivery.",
            "log --oneline reading as an intent story with conventional types, clean working tree, and annotated v1.0.0 tag on main.",
          ],
        },
        hint: {
          ar: "اعمل وحدة واحدة في كل مرة بمعيارها، واعرض الخريطة بعد كل دمج؛ إصلاح الإيقاع أثناء المشروع أرخص من مراجعة تاريخ كامل في نهايته.",
          en: "Work one unit at a time by its criterion, displaying the map after each merge; fixing rhythm during the project is cheaper than reviewing full history at its end.",
        },
        solution: {
          language: "bash",
          code: `# أساس (معايير مكتوبة أولًا، في ACCEPTANCE.md)
cd ~/projects/portfolio && git init
git config user.email
printf "node_modules/\\ndist/\\n.env\\n.DS_Store\\n" > .gitignore
git add .gitignore README.md ACCEPTANCE.md index.html style.css
git diff --staged --stat
git commit -m "feat: initial portfolio structure"

# ثلاث وحدات، إيقاع كامل لكل: فرع، التزامات ذرّية، دمج، حذف
git switch -c feature/projects-section main
git add index.html && git commit -m "feat(portfolio): projects section structure"
git add style.css && git commit -m "style(portfolio): project cards"
git switch main
git merge --no-ff feature/projects-section -m "merge: projects section"
git branch -d feature/projects-section

git switch -c fix/responsive-nav main
git add style.css && git commit -m "fix(portfolio): collapse nav on small screens"
git switch main
git merge --no-ff fix/responsive-nav -m "merge: responsive nav"
git branch -d fix/responsive-nav

git switch -c docs/about-content main
git add index.html && git commit -m "content(portfolio): honest about section"
git switch main
git merge --no-ff docs/about-content -m "merge: about content"
git branch -d docs/about-content

# إغلاق: افحص، وسم، راجع المعايير بندًا بندًا
git log --graph --oneline --all --decorate
git status
git tag -a v1.0.0 -m "Portfolio first release"
git show v1.0.0 --stat
git branch   # main فقط`,
          explanation: {
            ar: "مشروع كامل بإيقاع الوحدة: معايير مكتوبة وتأسيس نظيف وثلاث وحدات مدمجة بحدود مرئية ووسم إصدار ومراجعة ختامية بأوامر التحقق.",
            en: "A full project in the unit's rhythm: written criteria, clean founding, three units merged with visible boundaries, release tag and closing review by verification commands.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مراجعة ذاتية كمراجع غريب وتقرير فجوات",
          en: "Exercise 2: self-review as a stranger reviewer and gap report",
        },
        prompt: {
          ar: "راجع مستودع مشروعك كمراجع لم يره قط: اقرأ `README` وحده وحاول تشغيل الموقع، واقرأ التاريخ خريطة وقصة، وابحث عن أسرار، واكتب تقرير فجوات بثلاثة تحسينات مرتبة بالأولوية لما بعد `v1.0.0`.",
          en: "Review your project repository as a reviewer who never saw it: read README alone and try running the site, read history as map and story, search for secrets, and write a gap report with three prioritized improvements for after v1.0.0.",
        },
        requirements: {
          ar: [
            "تشغيل الموقع من تعليمات `README` وحدها دون معرفة سابقة، وتسجيل أي خطوة غامضة أو ناقصة كفجوة.",
            "فحص تاريخ بثلاث أدوات على الأقل: خريطة، و`show` للقطة، وبحث محتوى `log -S` عن سر محتمل.",
            "تقرير فجوات مكتوب بثلاثة تحسينات مرتبة بالأولوية مع سبب كل منها، محفوظ ملاحظة لما بعد الإصدار لا توسعًا صامتًا فيه.",
          ],
          en: [
            "Running the site from README instructions alone without prior knowledge, recording any ambiguous or missing step as a gap.",
            "History inspection with at least three tools: map, show of a snapshot, and content search log -S for a possible secret.",
            "A written gap report with three prioritized improvements and each one's reason, kept as a note for after the release, not silent expansion within it.",
          ],
        },
        hint: {
          ar: "غيّر منظورك حرفيًا: افتح المستودع في مجلد جديد باستنساخ محلي `git clone` من مساره، واعمل كقادم جديد لا يملك إلا ما في المستودع.",
          en: "Change perspective literally: open the repository in a new folder via local git clone from its path, and work as a newcomer owning only what is in the repository.",
        },
        solution: {
          language: "bash",
          code: `cd /tmp && git clone ~/projects/portfolio portfolio-review
cd portfolio-review
cat README.md                 # هل يستطيع غريب تشغيل هذا من README وحده؟
ls                            # ما يتلقاه وافد جديد فعليًا
git log --graph --oneline --all --decorate
git log --oneline main        # هل يقرأ السجل كقصة نية؟
git show HEAD --stat
git log --oneline -S "SECRET" # بحث تسرب أسرار عبر السجل
git log --oneline -S "password"
git tag && git show v1.0.0 --stat
cat > /tmp/gap-report.md <<'EOF'
# تقرير فجوات بعد v1.0.0 (مرتب أولوية)
1. README run steps assume a local server not documented: add exact command.
2. One mixed commit in projects unit: practice add -p discipline next unit.
3. No contact form behavior: decide decorative vs real before publishing.
EOF
cat /tmp/gap-report.md`,
          explanation: {
            ar: "استنساخ محلي كقادم جديد يكشف فجوات `README` والتاريخ والأسرار بعين غريبة، وتقرير مرتب بالأولوية يحوّلها خطة لما بعد الإصدار لا توسعًا فيه.",
            en: "A local clone as a newcomer exposes README, history and secret gaps with stranger eyes, and a prioritized report turns them into a post-release plan, not expansion within it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع مهني يبدأ بمعايير قبول مكتوبة لكل بند أمر تحقق، وينتهي بمراجعتها بندًا بندًا بتسجيل صادق لا بانطباع اكتمال.",
      "تأسيس نظيف أولًا: هوية وتجاهل مختبَر و`README` صادق ولقطة أولى مراجعة، ثم نمو موثق بلقطات أثناء البناء لا كتلة في النهاية.",
      "ثلاث وحدات بفروع قصيرة ولقطات ذرية ورسائل `Conventional` ودمج `--no-ff` وحذف فوري تصنع تاريخًا يقرأ كقصة بحدود مرئية.",
      "فحص ختامي كمراجع غريب — خريطة وقصة و`show` و`blame` وبحث أسرار — يكشف فجوات قبل أن يكشفها مراجع حقيقي عند النشر.",
      "وسم مُعلَّق `v1.0.0` على شجرة نظيفة يختم إصدارًا أول صادقًا، أساس نشر `GitHub` وطلبات سحب الوحدة التالية.",
    ],
    takeawaysEn: [
      "A professional project starts with written acceptance criteria, a verification command per item, and ends reviewing them item by item with honest recording, not a completeness impression.",
      "Clean founding first: identity, tested ignoring, honest README and reviewed first snapshot, then documented growth with snapshots during building, not a blob at the end.",
      "Three units in short branches with atomic snapshots, conventional messages, --no-ff merging and immediate deletion make history reading as a story with visible boundaries.",
      "Closing inspection as a stranger reviewer—map, story, show, blame and secret search—exposes gaps before a real reviewer does at publishing.",
      "An annotated v1.0.0 tag on a clean tree seals an honest first release, the foundation of next unit's GitHub publishing and pull requests.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "معايير قبول: حالات مكتوبة يجب أن تتحقق عند التسليم، لكل منها أمر تحقق، تُراجع بندًا بندًا في الختام.",
          en: "Acceptance criteria: written states that must hold at delivery, each with a verification command, reviewed item by item at the close.",
        },
      },
      {
        term: "Annotated Tag",
        definition: {
          ar: "وسم مُعلَّق: كائن ثابت برسالة وموسِّم يشير إلى لقطة إصدار بعينها ولا يتحرك بتقدم الفرع.",
          en: "Annotated tag: a fixed object with message and tagger pointing to a specific release snapshot, not moving as the branch advances.",
        },
      },
      {
        term: "Portfolio Repository",
        definition: {
          ar: "مستودع ملف شخصي: موقعك المهني مُصدَّرًا بتاريخ نظيف و`README` صادق، واجهتك أمام مراجعين عند النشر.",
          en: "Portfolio repository: your professional site versioned with clean history and honest README, your face before reviewers when published.",
        },
      },
      {
        term: "Gap Report",
        definition: {
          ar: "تقرير فجوات: تحسينات مكتشفة بمراجعة ذاتية مرتبة بالأولوية لما بعد الإصدار، لا توسعًا صامتًا داخله.",
          en: "Gap report: improvements found by self-review, prioritized for after the release, not silent expansion within it.",
        },
      },
      {
        term: "Release v1.0.0",
        definition: {
          ar: "إصدار أول موسوم بمعايير قبول محققة وشجرة نظيفة، أساس إصدارات لاحقة لا اعترافًا بنقص.",
          en: "A first tagged release with acceptance criteria met and a clean tree, the foundation of later releases, not a confession of deficiency.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-unit-1-project-demo.js
// يحاكي تحقق معايير القبول عبر سجل مشروع.
// شغّل بـ: node git-unit-1-project-demo.js

// سجل ملف أعمال مصغر بُني بإيقاع الوحدة.
const history = [
  { id: "c1", message: "feat: initial portfolio structure", parents: [] },
  { id: "c2", message: "feat(portfolio): projects section structure", parents: ["c1"] },
  { id: "c3", message: "style(portfolio): project cards", parents: ["c2"] },
  { id: "c4", message: "merge: projects section", parents: ["c1", "c3"] },
  { id: "c5", message: "fix(portfolio): collapse nav on small screens", parents: ["c4"] },
  { id: "c6", message: "merge: responsive nav", parents: ["c4", "c5"] },
  { id: "c7", message: "content(portfolio): honest about section", parents: ["c6"] },
  { id: "c8", message: "merge: about content", parents: ["c6", "c7"] },
];
const tags = { "v1.0.0": "c8" };
const branches = ["main"]; // فروع ميزات حُذفت بعد الدمج
const workingTreeClean = true;
const ignoredSecrets = true; // check-ignore أثبت حظر .env

const conventional = /^(feat|fix|docs|style|content|refactor|test|chore|merge)(\\(.+\\))?: .+/;
const criteria = [
  ["three merge commits with visible boundaries",
    history.filter((c) => c.parents.length === 2).length === 3],
  ["every message conventional or merge",
    history.every((c) => conventional.test(c.message))],
  ["only main branch remains", branches.length === 1 && branches[0] === "main"],
  ["annotated tag v1.0.0 on latest main", tags["v1.0.0"] === history[history.length - 1].id],
  ["clean working tree at delivery", workingTreeClean],
  ["secrets blocked by .gitignore", ignoredSecrets],
];

let passed = 0;
for (const [name, ok] of criteria) {
  console.log((ok ? "PASS" : "FAIL") + "  " + name);
  if (ok) passed++;
}
console.log("acceptance: " + passed + "/" + criteria.length + " criteria verified");
console.log("history story:");
history.forEach((c) => console.log("  " + c.id + " " + c.message));`,
    quiz: [
      {
        questionAr:
          "قبل بدء مشروع الوحدة، ما أول منتج يجب أن يكتبه المطوّر المهني؟",
        questionEn:
          "Before starting the unit project, what is the first artifact a professional developer should write?",
        optionsAr: [
          "كود الموقع كاملًا ثم المستودع في النهاية",
          "معايير قبول مكتوبة، لكل بند أمر تحقق، تُراجع بندًا بندًا عند التسليم",
          "اسم فرع طويل يصف كل الميزات المخططة",
          "وسم الإصدار قبل أي لقطة",
        ],
        optionsEn: [
          "The full site code, then the repository at the end",
          "Written acceptance criteria, a verification command per item, reviewed item by item at delivery",
          "A long branch name describing all planned features",
          "The release tag before any snapshot",
        ],
        answer: 1,
        explanationAr:
          "معايير مكتوبة قابلة للتحقق تحوّل «انتهيت» إلى فحص وتمنع توسع النطاق الصامت. الكود قبل المستودع يفقد قصة البناء، والوسم ختام لا بداية.",
        explanationEn:
          "Written verifiable criteria turn 'done' into a check and prevent silent scope expansion. Code before repository loses the building story, and tagging is a close, not a start.",
      },
      {
        questionAr:
          "أثناء وحدة قسم المشاريع خطرت فكرة نموذج تواصل كامل ليست في معايير قبولك. ما التصرف المنضبط؟",
        questionEn:
          "During the projects-section unit, a full contact-form idea occurs that is not in your acceptance criteria. What is the disciplined action?",
        optionsAr: [
          "تنفيذها فورًا داخل الفرع الحالي ما دمت في الملف نفسه",
          "إلغاء المشروع وإعادة كتابة المعايير كلها حول الفكرة",
          "تسجيلها ملاحظة لما بعد `v1.0.0` أو إضافتها بند قبول بوعي بفرعها الخاص بعد الوحدة الحالية، لا توسعًا صامتًا داخلها",
          "تنفيذها دون لقطات حتى لا تظهر في التاريخ",
        ],
        optionsEn: [
          "Implement it immediately inside the current branch since you are in the same file",
          "Cancel the project and rewrite all criteria around the idea",
          "Record it as a note for after v1.0.0 or consciously add it as an acceptance item with its own branch after the current unit, not silent expansion within it",
          "Implement it without snapshots so it does not appear in history",
        ],
        answer: 2,
        explanationAr:
          "توسع النطاق الصامت يقتل الإصدار الأول ويخلط قصود الفرع. فكرة جيدة تستحق بندًا وفرعًا واعيًا أو موعدًا بعد الإصدار، لا تهريبًا داخل وحدة جارية.",
        explanationEn:
          "Silent scope expansion kills the first release and mixes branch intents. A good idea deserves a conscious item and branch or a post-release slot, not smuggling inside an ongoing unit.",
      },
      {
        questionAr:
          "ختمت المشروع بوسم `v1.0.0` ثم واصلت العمل على `main` بلقطات جديدة. ماذا يحدث للوسم؟",
        questionEn:
          "You sealed the project with a v1.0.0 tag then continued working on main with new snapshots. What happens to the tag?",
        optionsAr: [
          "يتحرك الوسم مع `main` إلى أحدث لقطة دائمًا",
          "يُحذف الوسم عند أول لقطة بعد إنشائه",
          "يتحول الوسم إلى فرع جديد تلقائيًا",
          "يبقى الوسم المُعلَّق ثابتًا على لقطة الإصدار برسالتها، بينما يتقدم `main` بعده؛ لهذا هو مرجع إصدار دائم",
        ],
        optionsEn: [
          "The tag moves with main to the latest snapshot always",
          "The tag is deleted at the first snapshot after its creation",
          "The tag automatically becomes a new branch",
          "The annotated tag stays fixed on the release snapshot with its message while main advances past it; hence it is a permanent release reference",
        ],
        answer: 3,
        explanationAr:
          "الفرع مؤشر متحرك والوسم علامة ثابتة. ثبات `v1.0.0` على لقطة إصدارها هو ما يجعله أساس نشر واسترجاع وإصدارات لاحقة موثوقًا.",
        explanationEn:
          "A branch is a moving pointer and a tag a fixed marker. v1.0.0 staying on its release snapshot is what makes it a trustworthy foundation for publishing, recovery and later releases.",
      },
      {
        questionAr:
          "مراجعتك الذاتية الختامية وجدت بند قبول ناقصًا قبل التسليم. ما التسليم المهني؟",
        questionEn:
          "Your closing self-review found an incomplete acceptance item before delivery. What is the professional delivery?",
        optionsAr: [
          "تسجيل البند ناقصًا بصدق في ملف المعايير مع خطوته التالية، أو إكماله قبل الوسم؛ لا ادعاء اكتمال يكشفه أول مراجع",
          "حذف البند من المعايير حتى تبدو كلها محققة",
          "وسم الإصدار فورًا وإخفاء النقص في رسالة الوسم",
          "إعادة كتابة التاريخ ليبدو البند مكتملًا منذ البداية",
        ],
        optionsEn: [
          "Record the item honestly incomplete in the criteria file with its next step, or complete it before tagging; no completeness claim the first reviewer exposes",
          "Delete the item from criteria so all appear met",
          "Tag the release immediately and hide the gap in the tag message",
          "Rewrite history so the item looks complete from the start",
        ],
        answer: 0,
        explanationAr:
          "معايير القبول عقد فحص لا واجهة تجميل. بند ناقص موثق بخطوة تالية تسليم صادق، وحذفه أو إخفاؤه يحوّل المعايير إلى كذبة منظمة.",
        explanationEn:
          "Acceptance criteria are a checking contract, not a beautifying facade. A documented incomplete item with a next step is honest delivery; deleting or hiding it turns criteria into an organized lie.",
      },
    ],
  },
];
