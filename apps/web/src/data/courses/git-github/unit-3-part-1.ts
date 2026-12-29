import type { CourseLesson } from "@/data/course-types";

export const gitGithubUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "git-advanced-recovery-reflog",
    titleAr:
      "الإنقاذ المتقدم في `Git`: سجل المراجع `reflog` والكائنات المعلّقة واستعادة الفروع والالتزامات والـ`stash` المحذوفة",
    titleEn:
      "Advanced Git recovery: the reflog, dangling objects, and recovering deleted branches, commits and stashes",
    summaryAr:
      "الوحدة الثالثة من دورة `Git` و`GitHub` في المسار الموجّه هي وحدة الاحتراف: بعد أن أتقنت في الوحدتين الأولى والثانية الأساسيات والفروع والدمج والتعاون عبر `GitHub`، نتعامل هنا مع المواقف التي تفصل الهاوي عن المحترف، وأولها الكارثة الصامتة: التزام اختفى بعد `reset --hard`، أو فرع حُذف بالخطأ، أو `stash` ضاع. الحقيقة المطمئنة التي يبنى عليها الدرس كله أن `Git` نادرًا ما يحذف شيئًا فورًا؛ فكل حركة لرأس فرع أو لـ`HEAD` تُسجَّل في سجل المراجع (`reflog`)، والكائنات التي فقدت مراجعها تبقى معلّقة (`dangling`) في قاعدة الكائنات حتى يمر جامع القمامة (`gc`) بعد أسابيع. نتعلم قراءة `git reflog` واستعادة التزام بعينه، وفحص سلامة المستودع بـ`git fsck --lost-found` لاصطياد الكائنات المعلّقة، وإحياء فرع محذوف من آخر قيمة عرفها سجل `HEAD`، واستعادة `stash` أُسقط بـ`drop` أو `clear`، مع قاعدة ذهبية تسبق كل إنقاذ: **توقّف، لا تشغّل `gc`، وانسخ المستودع قبل أي محاولة**. وفي النهاية نبني محاكاة `JavaScript` لمكدّس `reflog` تثبت منطق الاستعادة برمجيًا.",
    summaryEn:
      "Unit 3 of the Git & GitHub course in the guided path is the professional unit: after mastering fundamentals, branching, merging and GitHub collaboration in units 1 and 2, we now handle the situations that separate amateurs from professionals, starting with the silent disaster—a commit gone after reset --hard, a branch deleted by mistake, a lost stash. The reassuring truth this whole lesson rests on is that Git rarely deletes anything immediately; every movement of a branch tip or HEAD is recorded in the reflog, and objects that lost their references stay dangling in the object database until garbage collection (gc) runs weeks later. We learn to read git reflog and restore a specific commit, check repository integrity with git fsck --lost-found to hunt dangling objects, revive a deleted branch from the last value HEAD's reflog knew, and recover a stash dropped with drop or clear, under a golden rule preceding every rescue: **stop, do not run gc, and copy the repository before any attempt**. Finally we build a JavaScript simulation of a reflog stack proving the recovery logic in code.",
    duration: "130 دقيقة",
    source: "https://git-scm.com/docs/git-reflog",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: أول دروس الوحدة الثالثة (الاحترافية) من دورة `Git` و`GitHub`، بعد وحدة الأساسيات ووحدة الفروع والدمج والتعاون؛ نفترض `commit` و`branch` و`reset` و`stash` معرفةً جاهزة لا نعيد شرحها.",
      "فهم أن الالتزام (`commit`) كائن له بصمة `SHA` وأن الفرع مجرد مؤشر متحرك إليه، وهي الفكرة التي تجعل الاستعادة ممكنة أصلًا.",
      "راحة مع سطر الأوامر وقراءة مخرجاته؛ سنعمل في مستودع تجريبي آمن قبل لمس أي مستودع حقيقي.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: first lesson of unit 3 (the professional unit) of the Git & GitHub course, after the fundamentals unit and the branching/merging/collaboration unit; commit, branch, reset and stash are assumed ready knowledge we do not reteach.",
      "Understanding that a commit is an object with a SHA fingerprint and a branch is merely a movable pointer to it—the idea that makes recovery possible at all.",
      "Comfort with the command line and reading its output; we work in a safe practice repository before touching any real one.",
    ],
    objectivesAr: [
      "قراءة `git reflog` وتحديد موضع الالتزام المفقود بصيغة `HEAD@{n}` أو ببصمته مباشرة.",
      "استعادة التزام بعد `reset --hard` خاطئ بإنشاء فرع إنقاذ أو بالعودة المحسوبة دون تدمير عمل أحدث.",
      "استخدام `git fsck --lost-found` لاكتشاف الكائنات المعلّقة (`dangling commits`) حين لا يكفي `reflog`.",
      "إحياء فرع محذوف واستعادة `stash` مُسقَط من سجل مراجع `refs/stash` أو من الكائنات المعلّقة.",
      "تطبيق بروتوكول الإنقاذ الآمن: إيقاف الكتابة، ونسخ المستودع، وتوثيق البصمات قبل أي تعديل.",
    ],
    objectivesEn: [
      "Read git reflog and locate the lost commit via HEAD@{n} notation or its raw SHA.",
      "Recover a commit after a mistaken reset --hard by creating a rescue branch or a calculated return without destroying newer work.",
      "Use git fsck --lost-found to discover dangling objects when the reflog is not enough.",
      "Revive a deleted branch and recover a dropped stash from the refs/stash reflog or from dangling objects.",
      "Apply the safe rescue protocol: stop writing, copy the repository, and record SHAs before any modification.",
    ],
    explanationAr: [
      "لماذا لا يضيع عملك في `Git` بالسهولة التي تخشاها؟ لأن نموذج البيانات نفسه مصمم على عدم الحذف. كل التزام كائن ثابت المحتوى يُخزَّن ببصمته في `.git/objects`، والفرع ليس إلا ملفًا صغيرًا فيه بصمة آخر التزام، و`HEAD` مؤشر إلى الفرع الحالي. حين تنفّذ `git reset --hard HEAD~3` فأنت لا تمحو الالتزامات الثلاثة؛ أنت فقط تحرّك مؤشر الفرع إلى الوراء وتعيد كتابة مجلد العمل. الالتزامات نفسها ما زالت في قاعدة الكائنات كاملة بأشجارها وملفاتها، وكل ما فقدته هو **المرجع** الذي كان يشير إليها. والسؤال الحقيقي في أي إنقاذ ليس «هل ما زال العمل موجودًا؟» بل «كيف أجد بصمته؟» — وهنا يأتي دور سجل المراجع.",
      "سجل المراجع (`reflog`) هو دفتر يوميات محلي يسجّل كل قيمة أخذها كل مرجع عبر الزمن: كل `commit` و`reset` و`checkout` و`merge` و`rebase` يضيف سطرًا فيه البصمة القديمة والجديدة والسبب والتوقيت. أمر `git reflog` يعرض سجل `HEAD`، و`git reflog show <branch>` يعرض سجل فرع بعينه، وصيغة `HEAD@{2}` تعني «أين كان `HEAD` قبل حركتين». ملاحظتان حاسمتان: السجل **محلي فقط** لا يُدفع إلى الخادم ولا يراه زملاؤك، وله عمر افتراضي؛ فإدخالات المراجع القابلة للوصول تنتهي بعد تسعين يومًا (`gc.reflogExpire`) وغير القابلة بعد ثلاثين (`gc.reflogExpireUnreachable`)، وبعدها قد يكنس جامع القمامة الكائنات فعلًا. لذلك فالإنقاذ سباق هادئ مع الزمن: كلما اكتشفت الفقد أبكر، كان الحل سطرًا واحدًا.",
      "حين لا يكفي `reflog` — لأن الفرع حُذف فسجله ذهب معه، أو لأنك تعمل في نسخة جديدة، أو لأن `stash` أُسقط — تنتقل إلى الطبقة الأعمق: فحص الكائنات المعلّقة. أمر `git fsck --lost-found` يمشي على قاعدة الكائنات كلها ويتحقق من سلامتها وروابطها، ويبلّغ عن الكائنات التي لا يصل إليها أي مرجع (`dangling commit` أو `dangling blob`) ويكتبها في `.git/lost-found`. كل التزام معلّق مرشح لأن يكون عملك المفقود؛ تفحصه بـ`git show <sha>` أو `git log -1 --stat <sha>` حتى تتعرف عليه، ثم تمنحه مرجعًا جديدًا بفرع إنقاذ فيصبح آمنًا من الكنس. أما الـ`stash` فهو في الحقيقة التزام (بل التزامان أو ثلاثة) يشير إليه مرجع `refs/stash` وله سجل مراجع خاص به، فحتى بعد `git stash drop` يبقى الالتزام قابلًا للاصطياد بـ`fsck` أو من سجل `git reflog show stash` إن لم يُمسح.",
      "بروتوكول الإنقاذ الاحترافي يسبق الأوامر: **توقّف عن الكتابة** في المستودع المصاب، فكل عملية جديدة قد تدفع إدخالات قديمة خارج السجل أو تطلق `gc` تلقائيًا؛ **انسخ مجلد المستودع كاملًا** نسخة احتياطية قبل أي محاولة، فالإنقاذ الخاطئ على النسخة الوحيدة قد يحوّل فقدًا قابلًا للعكس إلى فقد نهائي؛ **وثّق البصمات** التي تجدها في ملف نصي فورًا؛ و**أنشئ فرع إنقاذ** (`git branch rescue/<name> <sha>`) عند أول بصمة مرشحة بدل القفز بـ`reset` الأعمى، لأن الفرع يثبّت الكائن ويمنحك مساحة فحص آمنة. وتذكّر حدود النموذج بصدق: ما لم يُلتزم قط — تعديلات مجلد عمل لم تُضف ولم تُحفظ في `stash` — لا يعرفه `Git` أصلًا ولا ينقذه أي سجل؛ فالالتزام المبكر المتكرر هو بوليصة التأمين الحقيقية، و`reflog` شبكة الأمان لا خطة العمل.",
    ],
    explanationEn: [
      "Why does your work not vanish in Git as easily as you fear? Because the data model itself is designed around not deleting. Every commit is an immutable object stored by its fingerprint in .git/objects, a branch is just a small file holding the latest commit's SHA, and HEAD points at the current branch. When you run git reset --hard HEAD~3 you do not erase the three commits; you only move the branch pointer backward and rewrite the working tree. The commits themselves remain complete in the object database with their trees and files, and all you lost is the **reference** that pointed at them. The real question in any rescue is not 'does the work still exist?' but 'how do I find its SHA?'—and that is where the reflog comes in.",
      "The reflog is a local journal recording every value each reference has taken over time: every commit, reset, checkout, merge and rebase adds a line with old and new SHAs, the reason, and a timestamp. git reflog shows HEAD's journal, git reflog show <branch> shows a specific branch's, and HEAD@{2} means 'where HEAD was two moves ago'. Two decisive notes: the journal is **local only**, never pushed to the server or seen by teammates, and it has a lifetime; reachable reflog entries expire after ninety days (gc.reflogExpire) and unreachable ones after thirty (gc.reflogExpireUnreachable), after which garbage collection may truly sweep the objects. Rescue is therefore a calm race against time: the earlier you notice the loss, the more the fix is a single line.",
      "When the reflog is not enough—because the branch was deleted and its journal went with it, because you are in a fresh clone, or because a stash was dropped—you descend to the deeper layer: hunting dangling objects. git fsck --lost-found walks the whole object database verifying integrity and links, reports objects no reference can reach (dangling commit or dangling blob), and writes them under .git/lost-found. Every dangling commit is a candidate for your lost work; inspect it with git show <sha> or git log -1 --stat <sha> until you recognize it, then grant it a new reference with a rescue branch so it is safe from sweeping. A stash, meanwhile, is really a commit (or two or three) referenced by refs/stash with its own reflog, so even after git stash drop the commit remains catchable via fsck or via git reflog show stash if not yet cleared.",
      "The professional rescue protocol precedes the commands: **stop writing** to the injured repository, since every new operation may push old entries out of the journal or trigger automatic gc; **copy the whole repository folder** as a backup before any attempt, because a wrong rescue on the only copy can turn a reversible loss into a final one; **record the SHAs** you find in a text file immediately; and **create a rescue branch** (git branch rescue/<name> <sha>) at the first candidate SHA instead of blindly jumping with reset, because the branch pins the object and gives you a safe inspection space. And remember the model's limits honestly: what was never committed—working-tree edits never added nor stashed—is unknown to Git entirely and no journal rescues it; committing early and often is the real insurance policy, and the reflog is the safety net, not the work plan.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة `reflog` واستعادة التزام بعد `reset --hard` خاطئ",
          en: "Reading the reflog and recovering a commit after a mistaken reset --hard",
        },
        paragraphs: {
          ar: [
            "السيناريو الكلاسيكي: قصدت التراجع التزامًا واحدًا فنفّذت `git reset --hard HEAD~3` فاختفت ثلاثة التزامات من `git log`. لا تنفّذ أي أمر كتابة آخر؛ اعرض السجل أولًا. ستجد سطرًا يصف الـ`reset` نفسه، والسطر الذي قبله يحمل بصمة رأس الفرع قبل الكارثة. الصيغة `HEAD@{1}` تشير إلى الموضع السابق مباشرة، لكن الاعتماد على البصمة الصريحة أسلم لأن العدّاد يتحرك مع كل عملية. افحص المرشح بـ`git show` أو `git log -1` لتتأكد أنه عملك، ثم ثبّته بفرع إنقاذ قبل أي شيء آخر.",
            "بعد التثبيت تختار طريقة العودة بوعي: إن لم تكتب عملًا جديدًا بعد الـ`reset` الخاطئ، فالعودة الكاملة بـ`git reset --hard <sha>` آمنة لأن السجل سيحتفظ أيضًا بموضعك الحالي إن ندمت. أما إن بنيت التزامات جديدة فوق الموضع الخاطئ، فالـ`reset` سيدمّرها ظاهريًا؛ الأصح حينها دمج فرع الإنقاذ (`git merge rescue/...`) أو انتقاء الالتزامات المفقودة (`git cherry-pick`) فوق عملك الجديد. القاعدة: فرع الإنقاذ أولًا دائمًا، والقرار بعد الفحص لا قبله.",
          ],
          en: [
            "The classic scenario: you meant to undo one commit but ran git reset --hard HEAD~3 and three commits vanished from git log. Run no further writing command; show the journal first. You will find a line describing the reset itself, and the line before it holds the branch tip's SHA from before the disaster. HEAD@{1} refers to the immediately previous position, but relying on the explicit SHA is safer because the counter moves with every operation. Inspect the candidate with git show or git log -1 to confirm it is your work, then pin it with a rescue branch before anything else.",
            "After pinning, choose the return method deliberately: if you wrote no new work after الخطأn reset, a full return with git reset --hard <sha> is safe because the journal also keeps your current position if you regret it. But if you built new commits on top of the wrong position, reset would apparently destroy them; the correct move then is merging the rescue branch (git merge rescue/...) or cherry-picking the lost commits onto your new work. The rule: rescue branch first, always; the decision after inspection, not before.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# 1) توقف. انظر للسجل قبل كتابة أي شيء.
git reflog -8
# a1b2c3d HEAD@{0}: reset: moving to HEAD~3
# e4f5a6b HEAD@{1}: commit: feat: add payment retry logic
# ...

# 2) افحص الالتزام المرشح (للقراءة فقط).
git show --stat e4f5a6b

# 3) ثبّته بفرع إنقاذ فورًا.
git branch rescue/payment-retry e4f5a6b

# 4a) لا عمل جديد منذ الخطأ: عودة كاملة.
git reset --hard rescue/payment-retry

# 4b) أو عمل جديد موجود: اجلب الالتزامات المفقودة فوقه.
git cherry-pick e4f5a6b`,
          explanation: {
            ar: "السجل يكشف بصمة ما قبل الـ`reset`، والفحص للقراءة فقط، وفرع الإنقاذ يثبّت الكائن قبل اختيار العودة الكاملة أو الانتقاء فوق عمل أحدث.",
            en: "The journal reveals the pre-reset SHA, inspection is read-only, and the rescue branch pins the object before choosing a full return or cherry-picking over newer work.",
          },
          expectedOutput:
            "git reflog lists the reset at HEAD@{0} and the lost commit at HEAD@{1}; after pinning and returning, git log shows the recovered commits again.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تشغّل `git gc` أثناء الإنقاذ",
            en: "Warning: never run git gc during a rescue",
          },
          body: {
            ar: "جامع القمامة هو الآلية الوحيدة التي تحذف الكائنات المعلّقة وإدخالات السجل المنتهية فعلًا. تشغيله يدويًا أو عبر أدوات تنظيف أثناء أزمة فقد قد يحوّل عملًا قابلًا للاستعادة إلى رماد. أجّل أي تنظيف حتى ينتهي الإنقاذ ويُدفع العمل المستعاد إلى الخادم.",
            en: "Garbage collection is the one mechanism that truly deletes dangling objects and expired reflog entries. Running it manually or via cleanup tools during a loss crisis can turn recoverable work into ash. Postpone all cleanup until the rescue ends and the recovered work is pushed to the server.",
          },
        },
      },
      {
        title: {
          ar: "إحياء فرع محذوف و`stash` مُسقَط: حين يختفي المرجع وسجله",
          en: "Reviving a deleted branch and a dropped stash: when the reference and its journal vanish",
        },
        paragraphs: {
          ar: [
            "حذف فرع بـ`git branch -D feature/x` يمحو مرجعه وسجل مراجع ذلك الفرع معًا، فلا تجد `git reflog show feature/x` شيئًا. لكن سجل `HEAD` غالبًا ما زال يذكر آخر مرة وقفت فيها على ذلك الفرع أو التزمت عليه، لأن كل `checkout` و`commit` سُجّل هناك. ابحث في `git reflog` عن سطر يذكر اسم الفرع أو رسالة التزامه الأخير، خذ البصمة، وأعد إنشاء الفرع عندها. وإن لم تجد أثرًا في سجل `HEAD` — لأنك لم تقف عليه مؤخرًا في هذه النسخة — انتقل إلى `fsck` كما في القسم التالي. ولاحظ أن الفرع المدفوع سابقًا إلى الخادم له نسخة مرجعية بعيدة (`origin/feature/x`) قد تنقذك فورًا إن لم تُحذف هناك أيضًا.",
            "الـ`stash` قصة مشابهة بطبقة إضافية: كل إدخال `stash` التزام دمج خاص يشير إليه `refs/stash`، وسجل مراجع هذا المرجع هو قائمة الـ`stash` نفسها. أمر `git stash drop` أو `clear` يزيل الإدخال من القائمة لكن التزام الـ`stash` يبقى معلّقًا في قاعدة الكائنات. الاستعادة: اعرض `git fsck --lost-found` وابحث عن التزامات معلّقة رسالتها تبدأ بـ`WIP on` أو `On <branch>:`، افحص فروقها بـ`git show <sha>`، ثم طبّقها بـ`git stash apply <sha>` الذي يقبل بصمة مباشرة، أو أنشئ فرعًا منها. وإن كان الإسقاط حديثًا فقد يكفي `git reflog show stash` لالتقاط البصمة دون فحص شامل.",
          ],
          en: [
            "Deleting a branch with git branch -D feature/x erases its reference and that branch's reflog together, so git reflog show feature/x finds nothing. But HEAD's journal usually still mentions the last time you stood on that branch or committed on it, because every checkout and commit was recorded there. Search git reflog for a line naming the branch or its last commit message, take the SHA, and recreate the branch there. If HEAD's journal has no trace—because you did not stand on it recently in this clone—move to fsck as in the next section. Note also that a branch previously pushed has a remote-tracking reference (origin/feature/x) that may rescue you instantly if it was not deleted there too.",
            "A stash is a similar story with an extra layer: each stash entry is a special merge commit referenced by refs/stash, and that reference's reflog is the stash list itself. git stash drop or clear removes the entry from the list, but the stash commit stays dangling in the object database. Recovery: run git fsck --lost-found and look for dangling commits whose message starts with WIP on or On <branch>:, inspect their diff with git show <sha>, then apply with git stash apply <sha>, which accepts a raw SHA, or create a branch from it. If the drop was recent, git reflog show stash may suffice to grab the SHA without a full scan.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# فرع محذوف: سجل HEAD يتذكر الوقوف عليه.
git reflog | grep -i "feature/payment"
# 9c8b7a6 HEAD@{12}: checkout: moving from feature/payment to main
git branch feature/payment 9c8b7a6
git log --oneline -3 feature/payment

# مخبأ مسقط: جرّب سجله الخاص أولًا.
git reflog show stash
# إن كان فارغًا، اصطد التزامات متدلية وتعرّف رسالة WIP.
git fsck --lost-found
# dangling commit 5d4c3b2a1f...
git show --stat 5d4c3b2a1f
git stash apply 5d4c3b2a1f`,
          explanation: {
            ar: "الفرع المحذوف يُبعث من ذاكرة `HEAD`، والـ`stash` المُسقَط من سجل `refs/stash` أو من التزام معلّق رسالته `WIP on`، ويُطبَّق ببصمته مباشرة.",
            en: "The deleted branch is revived from HEAD's memory, and the dropped stash from the refs/stash journal or a dangling WIP commit, applied directly by SHA.",
          },
          expectedOutput:
            "The branch reappears pointing at its old tip with its commits intact; the stash diff reapplies to the working tree.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة إنقاذ لأي فقد؟",
            en: "Decision table: which rescue tool for which loss?",
          },
          headers: {
            ar: [
              "نوع الفقد",
              "الأداة الأولى",
              "البديل عند الفشل",
              "النافذة الزمنية",
            ],
            en: ["Loss type", "First tool", "Fallback", "Time window"],
          },
          rows: [
            {
              cellsAr: [
                "`reset --hard` خاطئ",
                "`git reflog` ثم فرع إنقاذ",
                "`git fsck --lost-found`",
                "حتى انتهاء السجل (30–90 يومًا)",
              ],
              cellsEn: [
                "Mistaken reset --hard",
                "git reflog then rescue branch",
                "git fsck --lost-found",
                "Until reflog expiry (30–90 days)",
              ],
            },
            {
              cellsAr: [
                "فرع محذوف محليًا",
                "سجل `HEAD` بحثًا عن اسمه",
                "المرجع البعيد أو `fsck`",
                "حسب حداثة الوقوف عليه",
              ],
              cellsEn: [
                "Locally deleted branch",
                "HEAD reflog searched by name",
                "Remote-tracking ref or fsck",
                "Depends on recent visits",
              ],
            },
            {
              cellsAr: [
                "`stash` مُسقَط",
                "`git reflog show stash`",
                "التزام `WIP` معلّق عبر `fsck`",
                "حتى كنس الكائنات المعلّقة",
              ],
              cellsEn: [
                "Dropped stash",
                "git reflog show stash",
                "Dangling WIP commit via fsck",
                "Until dangling objects are swept",
              ],
            },
            {
              cellsAr: [
                "تعديلات لم تُضف ولم تُلتزم",
                "لا أداة في `Git`",
                "سجل محررك أو نسخ نظام التشغيل",
                "غالبًا ضائعة نهائيًا",
              ],
              cellsEn: [
                "Edits never added or committed",
                "No Git tool exists",
                "Editor history or OS backups",
                "Usually lost for good",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ادفع فروعك ولو غير مكتملة",
            en: "Tip: push your branches even when unfinished",
          },
          body: {
            ar: "فرع مدفوع إلى الخادم — ولو مسودة (`draft`) — له نسخة خارج جهازك تنجو من حذف محلي ومن عطل قرص ومن انتهاء سجل. اجعل دفع نهاية اليوم عادة؛ فأرخص إنقاذ هو الذي لا تحتاجه.",
            en: "A branch pushed to the server—even as a draft—has a copy outside your machine that survives local deletion, disk failure and reflog expiry. Make the end-of-day push a habit; the cheapest rescue is the one you never need.",
          },
        },
      },
      {
        title: {
          ar: "`git fsck` والكائنات المعلّقة: الغوص إلى قاعدة الكائنات",
          en: "git fsck and dangling objects: diving into the object database",
        },
        paragraphs: {
          ar: [
            "أمر `git fsck` (فحص سلامة نظام الملفات) هو أداة التحقق العميق: يمشي على كل كائن في `.git/objects`، يتحقق من بصمته وروابطه، ويصنّف ما يجده: كائنات قابلة للوصول من المراجع والسجلات، وكائنات معلّقة (`dangling`) سليمة لكن لا مرجع يصلها، وكائنات غير قابلة للوصول (`unreachable`) بمعنى أوسع. خيار `--lost-found` يكتب المعلّقة في `.git/lost-found/commit/` و`.git/lost-found/other/` لتفحصها على مهل، وخيار `--no-reflogs` يجعله يتجاهل السجلات فيكشف ما سيضيع لو انتهت — مفيد لاختبار قابلية الإنقاذ قبل أن تثق بها. في مستودع كبير قد يطبع مئات الأسطر؛ صفِّها بالبحث عن `dangling commit` ورتّب المرشحين بتاريخ الالتزام ورسالته.",
            "التعرف على الالتزام الصحيح بين المعلّقة مهارة تحقيق: `git log -1 --format=fuller <sha>` يعرض المؤلف والتاريخ والرسالة، و`git show --stat <sha>` يعرض الملفات الملموسة، و`git branch --contains` لن يفيد لأنه معلّق أصلًا. قارن التاريخ بلحظة الفقد والرسالة بعملك والملفات بموضوعه، وعند أول مرشح مقنع أنشئ فرع إنقاذ فورًا — الفرع يحوّل الكائن من معلّق مهدد بالكنس إلى مرجع شرعي دائم. وإن وجدت `dangling blob` فقط فذلك محتوى ملف أُضيف إلى منطقة التجهيز (`git add`) ولم يُلتزم؛ تستعيده بـ`git cat-file -p <sha>` إلى ملف جديد. بعد الإنقاذ، ادفع الفرع المستعاد إلى الخادم ووثّق الحادثة لفريقك؛ فالإنقاذ الصامت لا يعلّم أحدًا.",
          ],
          en: [
            "git fsck (file system check) is the deep verification tool: it walks every object in .git/objects, verifies fingerprints and links, and classifies what it finds—objects reachable from references and reflogs, dangling objects that are intact but unreferenced, and unreachable objects in the broader sense. --lost-found writes the dangling ones under .git/lost-found/commit/ and .git/lost-found/other/ for leisurely inspection, and --no-reflogs makes it ignore journals, revealing what would be lost if they expired—useful for testing rescuability before trusting it. In a large repository it may print hundreds of lines; filter for dangling commit and sort candidates by commit date and message.",
            "Recognizing the right commit among the dangling is detective work: git log -1 --format=fuller <sha> shows author, date and message, git show --stat <sha> shows touched files, and git branch --contains is useless precisely because it dangles. Compare the date with the moment of loss, the message with your work, and the files with its topic; at the first convincing candidate create a rescue branch immediately—the branch converts the object from sweep-threatened dangling to a permanent legitimate reference. If you find only a dangling blob, that is file content that was staged (git add) but never committed; recover it with git cat-file -p <sha> into a new file. After the rescue, push the recovered branch to the server and document the incident for your team; a silent rescue teaches nobody.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# Deep scan: list dangling commits only.
git fsck --lost-found 2>/dev/null | grep "dangling commit"
# dangling commit 7f6e5d4c3b2a...
# dangling commit 1a2b3c4d5e6f...

# حدد كل مرشح بالتاريخ والرسالة والملفات.
for sha in 7f6e5d4c3b2a 1a2b3c4d5e6f; do
  git log -1 --format="%h %ci %s" "$sha"
done
git show --stat 7f6e5d4c3b2a

# ثبّت المتعرَّف عليه، ثم ادفعه للأمان.
git branch rescue/recovered-work 7f6e5d4c3b2a
git push -u origin rescue/recovered-work

# محتوى ملف مجهَّز لم يُلتزم أبدًا:
git cat-file -p <blob-sha> > recovered-file.txt`,
          explanation: {
            ar: "الفحص العميق يعدّد الالتزامات المعلّقة، والتعرف عليها بالتاريخ والرسالة والملفات، والتثبيت بفرع ثم الدفع ينهيان الخطر نهائيًا.",
            en: "The deep scan lists dangling commits, identification uses date, message and files, and pinning with a branch then pushing ends the danger for good.",
          },
          expectedOutput:
            "A short list of dangling commit SHAs with dates and messages; the recognized commit becomes a pushed rescue branch.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `reflog` لا يسافر مع النسخ",
            en: "Note: the reflog does not travel with clones",
          },
          body: {
            ar: "نسخة جديدة (`git clone`) تبدأ بسجل فارغ ولا تحمل كائنات معلّقة من جهازك الأصلي. إن ضاع عمل على جهاز، فالإنقاذ يكون على ذلك الجهاز نفسه ونسخته من المستودع، لا من نسخة زميل ولا من الخادم الذي لم يرَ العمل قط.",
            en: "A fresh clone starts with an empty reflog and carries none of your original machine's dangling objects. If work was lost on a machine, the rescue happens on that machine and its copy of the repository—not from a teammate's clone or a server that never saw the work.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الذعر والكتابة العشوائية بعد الفقد",
          en: "Panic and random writing after a loss",
        },
        body: {
          ar: "كل `commit` أو `checkout` أو `reset` إضافي أثناء الذعر يحرّك عدّادات `HEAD@{n}` وقد يطلق كنسًا تلقائيًا، فيصعّب التعرف على البصمة الصحيحة. توقّف، انسخ مجلد المستودع، واعمل للقراءة فقط حتى تثبّت فرع إنقاذ.",
          en: "Every extra commit, checkout or reset during panic moves HEAD@{n} counters and may trigger automatic sweeping, making the right SHA harder to identify. Stop, copy the repository folder, and work read-only until a rescue branch is pinned.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "القفز بـ`reset --hard` إلى بصمة غير مفحوصة",
          en: "Jumping with reset --hard to an uninspected SHA",
        },
        body: {
          ar: "بصمة خاطئة من السجل قد تعيدك إلى حالة أقدم وتمسح عملًا أحدث من مجلد العمل. افحص بـ`git show` أولًا، وثبّت فرع إنقاذ، وتذكّر أن موضعك الحالي نفسه سيدخل السجل فيمكن التراجع — بشرط ألا تكون قد دمرت تعديلات غير ملتزمة.",
          en: "A wrong SHA from the journal can return you to an older state and wipe newer work from the working tree. Inspect with git show first, pin a rescue branch, and remember your current position also enters the journal so you can go back—provided you did not destroy uncommitted edits.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "اعتبار المحذوف من التاريخ محذوفًا من الأجهزة",
          en: "Assuming history-deleted means device-deleted",
        },
        body: {
          ar: "الوجه الآخر لقدرة الإنقاذ: التزام أزلته من فرع مدفوع قد يبقى في نسخ زملائك وسجلاتهم وكائناتهم المعلّقة. إزالة سرّ تسرّب في التزام لا تكتمل بحذف المرجع؛ الدرس الثالث من هذه الوحدة يعالج الاستجابة الصحيحة: التدوير أولًا ثم إعادة كتابة التاريخ.",
          en: "The flip side of rescuability: a commit you removed from a pushed branch may survive in teammates' clones, reflogs and dangling objects. Removing a leaked secret from a commit is not completed by deleting the reference; lesson three of this unit covers the correct response: rotate first, then rewrite history.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: كارثة مصطنعة وإنقاذ موثق",
          en: "Exercise 1: a staged disaster and a documented rescue",
        },
        prompt: {
          ar: "في مستودع تجريبي جديد، اصنع ثلاثة التزامات، ثم نفّذ `git reset --hard HEAD~2` متظاهرًا بالخطأ، واستعد الالتزامين المفقودين بفرع إنقاذ، ووثّق كل خطوة وبصمة في ملف `rescue-log.md`.",
          en: "In a fresh practice repository, make three commits, then run git reset --hard HEAD~2 pretending it was a mistake, recover the two lost commits with a rescue branch, and document every step and SHA in rescue-log.md.",
        },
        requirements: {
          ar: [
            "قبل الإنقاذ انسخ مجلد المستودع نسخة احتياطية واذكر ذلك في السجل.",
            "استخدم `git reflog` لالتقاط البصمة وافحصها بـ`git show --stat` قبل أي كتابة.",
            "أنشئ `rescue/lost-commits` ثم ادمج أو عُد، وتحقق بـ`git log --oneline` أن الالتزامات الثلاثة ظاهرة.",
          ],
          en: [
            "Before rescuing, copy the repository folder as a backup and note it in the log.",
            "Use git reflog to capture the SHA and inspect it with git show --stat before any writing.",
            "Create rescue/lost-commits, then merge or return, and verify with git log --oneline that all three commits show.",
          ],
        },
        hint: {
          ar: "سطر الـ`reset` في السجل هو `HEAD@{0}`، وبصمة ما قبل الكارثة في السطر الذي يليه؛ لا تعتمد على العدّاد بل انسخ البصمة الصريحة.",
          en: "The reset line in the journal is HEAD@{0}, and the pre-disaster SHA is on the next line; do not rely on the counter—copy the explicit SHA.",
        },
        solution: {
          language: "bash",
          code: `mkdir rescue-lab && cd rescue-lab && git init -b main
echo one > a.txt && git add . && git commit -m "feat: one"
echo two > b.txt && git add . && git commit -m "feat: two"
echo three > c.txt && git add . && git commit -m "feat: three"

git reset --hard HEAD~2        # كارثة المجهَّز
cp -r ../rescue-lab ../rescue-lab-backup

git reflog -5                  # ابحث عن SHA قبل إعادة التعيين، مثل HEAD@{1}
git show --stat HEAD@{1}       # تحقق: feat: three
git branch rescue/lost-commits HEAD@{1}
git reset --hard rescue/lost-commits
git log --oneline              # الالتزامات الثلاثة كلها عادت`,
          explanation: {
            ar: "النسخة الاحتياطية أولًا، ثم التقاط البصمة من السجل وفحصها وتثبيتها بفرع إنقاذ قبل العودة، فيعود التاريخ كاملًا دون مخاطرة.",
            en: "Backup first, then capture the SHA from the journal, inspect and pin it with a rescue branch before returning, so history comes back whole without risk.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اصطياد `stash` مُسقَط عبر الكائنات المعلّقة",
          en: "Exercise 2: hunting a dropped stash via dangling objects",
        },
        prompt: {
          ar: "عدّل ملفًا ملتزمًا، احفظ التعديل بـ`git stash push -m`، ثم أسقطه بـ`git stash drop`، واستعده دون الاعتماد على قائمة الـ`stash`، موثقًا كيف تعرفت على التزامه المعلّق.",
          en: "Modify a committed file, stash the change with git stash push -m, then drop it with git stash drop, and recover it without relying on the stash list, documenting how you recognized its dangling commit.",
        },
        requirements: {
          ar: [
            "بعد الإسقاط تحقق أن `git stash list` فارغة فعلًا قبل بدء الصيد.",
            "استخدم `git fsck --lost-found` وصفِّ الالتزامات المعلّقة، وتعرّف على رسالة `WIP on` أو رسالتك الخاصة.",
            "طبّق الاستعادة بـ`git stash apply <sha>` وتحقق من عودة التعديل بـ`git diff`.",
          ],
          en: [
            "After dropping, verify git stash list is truly empty before starting the hunt.",
            "Use git fsck --lost-found, filter dangling commits, and recognize the WIP on message or your custom one.",
            "Apply the recovery with git stash apply <sha> and verify the change returned via git diff.",
          ],
        },
        hint: {
          ar: "الـ`stash` التزام دمج؛ رسالته وتاريخه وملفاته في `git show --stat` بصمات تعرف لا تخطئها إن أسقطته للتو.",
          en: "A stash is a merge commit; its message, date and files in git show --stat are unmistakable fingerprints if you just dropped it.",
        },
        solution: {
          language: "bash",
          code: `echo "important draft" >> a.txt
git stash push -m "draft: important paragraph"
git stash drop                 # الخطأ
git stash list                 # فارغ: القائمة نسيته

git fsck --lost-found 2>/dev/null | grep "dangling commit"
# dangling commit 8e7d6c5b4a39...
git log -1 --format="%ci %s" 8e7d6c5b4a39
# 2026-12-27 10:15:00 +0200 On main: draft: important paragraph
git show --stat 8e7d6c5b4a39   # يلمس a.txt: متعرَّف عليه
git stash apply 8e7d6c5b4a39
git diff                       # فقرة المسودة عادت`,
          explanation: {
            ar: "القائمة نسيت الـ`stash` لكن كائنه بقي معلّقًا؛ الرسالة والتاريخ والملفات عرّفته، و`stash apply` بالبصمة أعاد تعديله إلى مجلد العمل.",
            en: "The list forgot the stash but its object stayed dangling; message, date and files identified it, and stash apply by SHA returned its change to the working tree.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Git` نادرًا ما يحذف فورًا: `reset` وحذف الفرع وإسقاط الـ`stash` يزيلون مراجع، والكائنات تبقى حتى انتهاء السجل وكنس `gc`.",
      "`git reflog` دفتر يوميات محلي لكل حركة مرجع؛ بصمة ما قبل الكارثة فيه، وفرع الإنقاذ يثبّتها قبل أي قرار.",
      "حين يختفي المرجع وسجله، يصطاد `git fsck --lost-found` الالتزامات المعلّقة وتُعرَف بالتاريخ والرسالة والملفات.",
      "بروتوكول الإنقاذ: توقّف عن الكتابة، انسخ المستودع، وثّق البصمات، أنشئ فرع إنقاذ، ثم ادفع المستعاد إلى الخادم.",
      "ما لم يُلتزم أو يُحفظ في `stash` قط لا ينقذه شيء؛ الالتزام المبكر والدفع اليومي هما التأمين الحقيقي.",
    ],
    takeawaysEn: [
      "Git rarely deletes immediately: reset, branch deletion and stash drop remove references, while objects survive until reflog expiry and gc sweeping.",
      "git reflog is a local journal of every reference movement; the pre-disaster SHA is in it, and a rescue branch pins it before any decision.",
      "When the reference and its journal vanish, git fsck --lost-found hunts dangling commits, recognized by date, message and files.",
      "The rescue protocol: stop writing, copy the repository, record SHAs, create a rescue branch, then push the recovered work to the server.",
      "What was never committed or stashed cannot be rescued by anything; committing early and pushing daily are the real insurance.",
    ],
    glossary: [
      {
        term: "Reflog",
        definition: {
          ar: "سجل المراجع: دفتر محلي يوثّق كل قيمة أخذها `HEAD` وكل فرع عبر الزمن، وهو خط الإنقاذ الأول بعد أي حركة خاطئة.",
          en: "Reflog: a local journal documenting every value HEAD and each branch have taken over time, the first rescue line after any wrong move.",
        },
      },
      {
        term: "Dangling object",
        definition: {
          ar: "كائن معلّق: التزام أو ملف سليم في قاعدة الكائنات لا يصل إليه أي مرجع، يبقى قابلًا للاستعادة حتى يكنسه `gc`.",
          en: "Dangling object: an intact commit or blob in the object database that no reference reaches, recoverable until gc sweeps it.",
        },
      },
      {
        term: "git fsck",
        definition: {
          ar: "أمر فحص سلامة قاعدة الكائنات وروابطها، ويكشف الكائنات المعلّقة وغير القابلة للوصول خاصة مع `--lost-found`.",
          en: "The command verifying object-database integrity and links, revealing dangling and unreachable objects especially with --lost-found.",
        },
      },
      {
        term: "Rescue branch",
        definition: {
          ar: "فرع إنقاذ: مرجع جديد يُنشأ فورًا عند بصمة مرشحة لتثبيت الكائن ومنع كنسه ومنح مساحة فحص آمنة قبل القرار.",
          en: "Rescue branch: a new reference created immediately at a candidate SHA to pin the object, prevent sweeping, and give safe inspection space before deciding.",
        },
      },
      {
        term: "Garbage collection (gc)",
        definition: {
          ar: "جمع القمامة: عملية `git gc` التي تحزم الكائنات وتحذف فعلًا ما انتهى سجله ولا مرجع له، وهي حدّ نافذة الإنقاذ.",
          en: "Garbage collection: git gc packing objects and truly deleting what expired from the reflog with no reference—the edge of the rescue window.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-advanced-recovery-reflog-demo.js
// يحاكي مكدس reflog: reset يحرك مؤشرًا، الكائنات تنجو،
// والاستعادة إيجاد SHA القديم في السجل وتثبيته.

const objects = new Map(); // sha -> التزام (أبدًا يُحذف هنا)
const reflog = [];         // سجل تحركات HEAD، الأحدث أخيرًا
let head = null;
let counter = 0;

function commit(message) {
  counter += 1;
  const sha = "sha" + counter;
  objects.set(sha, { sha: sha, message: message, parent: head });
  reflog.push({ from: head, to: sha, action: "commit: " + message });
  head = sha;
  return sha;
}

function resetHard(stepsBack) {
  let target = head;
  for (let i = 0; i < stepsBack; i++) target = objects.get(target).parent;
  reflog.push({ from: head, to: target, action: "reset: moving to HEAD~" + stepsBack });
  head = target;
}

function logFrom(sha) {
  const out = [];
  let cur = sha;
  while (cur) { out.push(objects.get(cur).message); cur = objects.get(cur).parent; }
  return out.reverse();
}

commit("feat: one");
commit("feat: two");
commit("feat: three");
console.log("Before disaster:", logFrom(head).join(" -> "));

resetHard(2); // reset --hard HEAD~2 الخاطئ
console.log("After reset:   ", logFrom(head).join(" -> "));
console.log("Objects still in database:", objects.size);

// إنقاذ: اقرأ السجل عكسيًا، ابحث عن موضع قبل إعادة التعيين.
const resetEntry = reflog[reflog.length - 1];
const lostSha = resetEntry.from;
console.log("Reflog says HEAD was at", lostSha, "(" + objects.get(lostSha).message + ")");

const rescueBranch = { name: "rescue/lost-commits", sha: lostSha };
head = rescueBranch.sha; // ثبّت أولًا، ثم عد
console.log("Recovered via", rescueBranch.name + ":", logFrom(head).join(" -> "));
console.log("Lesson: reset removed a reference, not the objects.");`,
    quiz: [
      {
        questionAr:
          "نفّذت `git reset --hard HEAD~3` بالخطأ قبل دقيقة ولم تكتب شيئًا بعده. ما أول خطوة صحيحة؟",
        questionEn:
          "You mistakenly ran git reset --hard HEAD~3 a minute ago and wrote nothing since. What is the correct first step?",
        optionsAr: [
          "اعرض `git reflog` لالتقاط بصمة ما قبل الـ`reset`، افحصها، وثبّتها بفرع إنقاذ قبل أي كتابة",
          "شغّل `git gc` لتنظيف المستودع ثم ابحث عن الالتزامات",
          "احذف المستودع وانسخه من جديد من الخادم",
          "أعد كتابة الالتزامات الثلاثة من الذاكرة فورًا",
        ],
        optionsEn: [
          "Show git reflog to capture the pre-reset SHA, inspect it, and pin it with a rescue branch before any writing",
          "Run git gc to clean the repository, then search for the commits",
          "Delete the repository and clone it fresh from the server",
          "Rewrite the three commits from memory immediately",
        ],
        answer: 0,
        explanationAr:
          "الالتزامات لم تُحذف بل فقدت مرجعها، وسجل `HEAD` يحمل بصمة ما قبل الـ`reset`. الفحص والتثبيت بفرع إنقاذ قبل الكتابة هو البروتوكول؛ أما `gc` فقد يكنسها نهائيًا.",
        explanationEn:
          "The commits were not deleted, only dereferenced, and HEAD's journal holds the pre-reset SHA. Inspecting and pinning with a rescue branch before writing is the protocol; gc might sweep them for good.",
      },
      {
        questionAr:
          "حذفت فرع `feature/x` بـ`git branch -D` ولم يكن مدفوعًا قط، و`git reflog show feature/x` لا يعطي شيئًا. أين تبحث تاليًا؟",
        questionEn:
          "You deleted branch feature/x with git branch -D, it was never pushed, and git reflog show feature/x gives nothing. Where do you search next?",
        optionsAr: [
          "في سجل مراجع الخادم عبر `git reflog` البعيد",
          "في سجل `HEAD` بحثًا عن آخر وقوف أو التزام على الفرع، ثم في الكائنات المعلّقة عبر `git fsck --lost-found`",
          "في ملف `.gitignore` الذي يحتفظ بأسماء الفروع المحذوفة",
          "لا مكان؛ حذف الفرع يحذف التزاماته فورًا ونهائيًا",
        ],
        optionsEn: [
          "In the server's reflog via a remote git reflog",
          "In HEAD's reflog for the last visit or commit on the branch, then among dangling objects via git fsck --lost-found",
          "In .gitignore, which keeps deleted branch names",
          "Nowhere; deleting a branch deletes its commits immediately and finally",
        ],
        answer: 1,
        explanationAr:
          "حذف الفرع يمحو مرجعه وسجله، لكن سجل `HEAD` يذكر وقوفك عليه، والالتزامات نفسها معلّقة في قاعدة الكائنات يصطادها `fsck`. لا يوجد سجل مراجع على الخادم لعمل لم يُدفع.",
        explanationEn:
          "Deleting the branch erases its reference and journal, but HEAD's reflog remembers your visits, and the commits dangle in the object database for fsck to catch. There is no server reflog for never-pushed work.",
      },
      {
        questionAr:
          "أسقطت `stash` مهمًا بـ`git stash clear` والقائمة فارغة. كيف تستعيده؟",
        questionEn:
          "You dropped an important stash with git stash clear and the list is empty. How do you recover it?",
        optionsAr: [
          "استحال الأمر؛ `clear` يمسح محتوى الـ`stash` من القرص",
          "أعد تشغيل `git stash pop` وسيعيد آخر إدخال محذوف",
          "اصطد التزامه المعلّق بـ`git fsck --lost-found`، تعرّف عليه من رسالة `WIP on`، ثم طبّقه بـ`git stash apply <sha>`",
          "انسخ المستودع من الخادم حيث تُحفظ الـ`stash`ات تلقائيًا",
        ],
        optionsEn: [
          "It is impossible; clear wipes stash content from disk",
          "Run git stash pop again and it restores the last deleted entry",
          "Hunt its dangling commit with git fsck --lost-found, recognize it by the WIP on message, then apply it with git stash apply <sha>",
          "Clone from the server where stashes are stored automatically",
        ],
        answer: 2,
        explanationAr:
          "الـ`stash` التزام حقيقي؛ `clear` يزيل إدخاله من قائمة `refs/stash` لكن الكائن يبقى معلّقًا حتى الكنس، ويُطبَّق ببصمته مباشرة. الـ`stash`ات لا تُدفع إلى الخادم أبدًا.",
        explanationEn:
          "A stash is a real commit; clear removes its refs/stash entry but the object stays dangling until swept, and it applies directly by SHA. Stashes are never pushed to the server.",
      },
      {
        questionAr:
          "زميل عدّل ملفات لساعات دون أي `git add` أو `commit` أو `stash`، ثم نفّذ `git checkout -- .` فاختفت تعديلاته. ما الحكم الصادق؟",
        questionEn:
          "A teammate edited files for hours with no git add, commit or stash, then ran git checkout -- . and the edits vanished. What is the honest verdict?",
        optionsAr: [
          "`git reflog` سيعيد التعديلات لأن كل حركة مسجلة",
          "`git fsck` سيجد التعديلات كائنات معلّقة",
          "الخادم يحتفظ بنسخة تلقائية من مجلد العمل",
          "لا أداة في `Git` تنقذها؛ ما لم يدخل قاعدة الكائنات لا يعرفه `Git`، والبحث يكون في سجل المحرر أو نسخ نظام التشغيل",
        ],
        optionsEn: [
          "git reflog will restore the edits because every move is recorded",
          "git fsck will find the edits as dangling objects",
          "The server keeps an automatic copy of the working tree",
          "No Git tool rescues them; what never entered the object database is unknown to Git, and the search belongs in editor history or OS backups",
        ],
        answer: 3,
        explanationAr:
          "السجل والكائنات المعلّقة يحميان ما دخل قاعدة الكائنات فقط. تعديلات مجلد عمل لم تُضف قط ليست كائنات أصلًا، فلا بصمة ولا سجل لها؛ الدرس هو الالتزام المبكر المتكرر.",
        explanationEn:
          "The reflog and dangling objects protect only what entered the object database. Working-tree edits never added are not objects at all—no SHA, no journal; the lesson is committing early and often.",
      },
    ],
  },
  {
    slug: "git-large-repos-monorepos",
    titleAr:
      "المستودعات الكبيرة والمستودع الأحادي (`Monorepo`): `Git LFS` والنسخ الجزئي والخروج المتفرق وقرار الوحدات الفرعية مقابل الأشجار الفرعية",
    titleEn:
      "Large repositories and monorepos: Git LFS, partial clone and sparse checkout, and the submodules vs subtrees decision",
    summaryAr:
      "الدرس الثاني من الوحدة الاحترافية في دورة `Git` و`GitHub` ضمن المسار الموجّه يعالج الألم الذي يظهر حين يكبر المشروع: نسخ (`clone`) يستغرق ساعة، ومجلد `.git` بعشرات الجيجابايت، وملفات وسائط ونماذج تعلم آلي تتضخم في التاريخ ولا تنكمش أبدًا. نفهم أولًا لماذا يعاني `Git` مع الملفات الثنائية الكبيرة — كل نسخة جديدة من ملف بلا ضغط فروق فعّال تبقى في التاريخ للأبد — ثم نبني الحلول بترتيبها الصحيح: `Git LFS` لاستبدال الملفات الكبيرة بمؤشرات نصية صغيرة وتخزين المحتوى خارج التاريخ، والنسخ الجزئي (`partial clone`) بمرشحات `blob:none` و`tree:0` لجلب الكائنات عند الحاجة فقط، والخروج المتفرق (`sparse checkout`) لعرض مجلدات فريقك فقط من مستودع أحادي ضخم، مع صيغة `cone` الحديثة السريعة. ثم نقارن بصدق بين الوحدات الفرعية (`submodules`) والأشجار الفرعية (`subtrees`) لدمج مستودعات داخل مستودع، ونختم بمفاضلات المستودع الأحادي (`monorepo`) مقابل المتعدد: رؤية موحدة وتغييرات ذرية عبر المشاريع، مقابل حاجة صارمة لأدوات ملكية (`CODEOWNERS`) وبناء انتقائي وحدود صلاحيات. القاعدة الجامعة: **لا تعالج حجم المستودع بأداة واحدة؛ عالجه بطبقات: ما يُخزَّن، وما يُجلَب، وما يُعرَض**.",
    summaryEn:
      "Lesson two of the professional unit in the Git & GitHub course within the guided path treats the pain that appears as a project grows: a clone taking an hour, a .git folder of tens of gigabytes, media files and ML models swelling in history and never shrinking. We first understand why Git suffers with large binary files—every new version of a file with no effective delta compression stays in history forever—then build the solutions in their correct order: Git LFS to replace large files with small text pointers and store content outside history, partial clone with blob:none and tree:0 filters to fetch objects only on demand, and sparse checkout to show only your team's folders from a huge monorepo, with the modern fast cone pattern. Then we compare honestly between submodules and subtrees for embedding repositories inside a repository, and close with monorepo versus polyrepo trade-offs: unified visibility and atomic cross-project changes, against a strict need for ownership tooling (CODEOWNERS), selective builds and permission boundaries. The unifying rule: **do not treat repository size with one tool; treat it in layers—what is stored, what is fetched, and what is shown**.",
    duration: "135 دقيقة",
    source: "https://git-scm.com/docs/partial-clone",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: ثاني دروس الوحدة الثالثة الاحترافية من دورة `Git` و`GitHub`، بعد درس الإنقاذ بـ`reflog`؛ نفترض النسخ والدفع والسحب والفروع من الوحدتين السابقتين معرفةً جاهزة.",
      "فهم نموذج كائنات `Git` الأساسي: التزام وشجرة (`tree`) ومحتوى ملف (`blob`)، لأن مرشحات النسخ الجزئي تتكلم بهذه اللغة حرفيًا.",
      "لا خبرة مستودعات ضخمة مطلوبة؛ سنبني الأمثلة على مستودع تجريبي ونحاكي الأحجام برمجيًا قبل أي تطبيق حقيقي.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: second lesson of unit 3, the professional unit of the Git & GitHub course, after the reflog rescue lesson; clone, push, pull and branching from the previous units are assumed ready knowledge.",
      "Understanding Git's basic object model—commit, tree, and blob—because partial-clone filters speak exactly this language.",
      "No huge-repository experience required; we build examples on a practice repository and simulate sizes in code before any real application.",
    ],
    objectivesAr: [
      "تشخيص لماذا تتضخم الملفات الثنائية الكبيرة في تاريخ `Git` ولماذا لا يحل حذفها لاحقًا المشكلة.",
      "تهيئة `Git LFS` بأنماط ملفات مدروسة وفهم المؤشر النصي وحدود الحصة والتخزين على `GitHub`.",
      "استخدام النسخ الجزئي (`--filter=blob:none`) والخروج المتفرق بصيغة `cone` لتقليص ما يُجلَب وما يُعرَض.",
      "الاختيار بين `submodules` و`subtrees` بمعايير مكتوبة: من يحرر الكود المدمج، وكم مرة، وبأي صلاحيات.",
      "تقييم مفاضلة المستودع الأحادي مقابل المتعدد لفريقك بأدوات الملكية والبناء الانتقائي اللازمة.",
    ],
    objectivesEn: [
      "Diagnose why large binary files bloat Git history and why deleting them later does not solve it.",
      "Configure Git LFS with deliberate file patterns and understand the text pointer plus GitHub quota and storage limits.",
      "Use partial clone (--filter=blob:none) and cone-mode sparse checkout to shrink what is fetched and what is shown.",
      "Choose between submodules and subtrees with written criteria: who edits the embedded code, how often, and with what permissions.",
      "Evaluate the monorepo versus polyrepo trade-off for your team with the ownership and selective-build tooling it requires.",
    ],
    explanationAr: [
      "لماذا يختنق `Git` بالملفات الكبيرة؟ لأن تصميمه يفترض نصوصًا صغيرة تتغير أسطرًا: كل التزام يخزّن لقطة كاملة منطقيًا، وضغط الفروق (`delta compression`) يجعل نسخ ملف نصي متعاقبة رخيصة لأنها متشابهة. أما ملف فيديو أو نموذج تعلم آلي أو أرشيف مضغوط أصلًا، فكل تعديل بسيط فيه ينتج محتوى شبه جديد لا ينضغط ولا يتفارق، فتتراكم نسخ كاملة بحجم مئات الميجا في التاريخ. والفخ الأقسى أن حذف الملف في التزام لاحق لا يصغّر شيئًا؛ النسخ القديمة باقية في التزامات سابقة وكل نسخ جديد (`clone`) يجلبها كلها. لذلك فالوقاية قبل أول التزام بالملف الكبير أرخص بمراحل من إعادة كتابة التاريخ لاحقًا — وهي عملية الدرس التالي المؤلمة — وأول قرار في أي مشروع فيه وسائط أو بيانات: **ما الذي لا يدخل تاريخ `Git` أصلًا؟**",
      "إجابة `Git LFS` (`Large File Storage`) أنيقة: الملف الكبير لا يدخل التاريخ، بل يدخل مكانه ملف مؤشر نصي صغير فيه بصمة المحتوى وحجمه وعنوانه، والمحتوى الفعلي يعيش في تخزين كائنات منفصل على الخادم يُجلَب عند الخروج (`checkout`) فقط للنسخة المطلوبة. التهيئة بنمط في `.gitattributes` يعلن أي امتدادات تُدار بـ`LFS`، وكل مطوّر يحتاج تثبيت إضافة `git-lfs` وتفعيلها مرة واحدة، وإلا رأى ملفات المؤشرات النصية بدل المحتوى وانهار بناؤه بصمت محيّر. حدود يجب معرفتها بصدق: حصة تخزين ونطاق على `GitHub` ليست مجانية بلا سقف، والملفات المدارة بـ`LFS` لا تُدمج ولا تُقارن نصيًا، وتحويل ملفات تاريخية قديمة إلى `LFS` يتطلب إعادة كتابة تاريخ (`git lfs migrate`) بتنسيق فريق كامل. و`LFS` لا يعالج مستودعًا ضخمًا بملايين الملفات النصية الصغيرة؛ تلك مشكلة طبقة أخرى.",
      "الطبقة الثانية هي ما يُجلَب وما يُعرَض. النسخ الجزئي (`partial clone`) يكسر افتراض «انسخ كل شيء»: بمرشح `--filter=blob:none` تجلب الالتزامات والأشجار كلها لكن بلا محتوى ملفات، فيجلب `Git` أي محتوى عند أول حاجة إليه من الخادم بشفافية؛ وبمرشح أشد `--filter=tree:0` تجلب الالتزامات فقط وتُجلَب الأشجار والمحتويات عند الطلب، فينهار زمن النسخ الأولي لمستودع عملاق إلى دقائق. والخروج المتفرق (`sparse checkout`) يكمل الصورة محليًا: بصيغة `cone` الحديثة تحدد مجلدات فريقك فيظهر في مجلد العمل ما يخصك فقط، بينما تبقى بقية الشجرة خارج القرص وخارج بحث محررك وفهرسته. الجمع بينهما — نسخ جزئي بلا محتويات وخروج متفرق لمجلدين — هو وصفة العمل اليومي في مستودعات الشركات الأحاديّة الضخمة، وثمنه اعتماد على خادم يدعم المرشحات واتصال عند جلب كائنات جديدة، وتأخير لحظي أول مرة تفتح ملفًا قديمًا.",
      "أما دمج مستودع داخل مستودع فله فلسفتان متعاكستان. الوحدات الفرعية (`submodules`) مرجع صريح: المستودع الأب يخزّن عنوان المستودع الابن وبصمة التزام محددة منه، فيبقى الابن مستقلًا بتاريخه وصلاحياته، لكن تجربة الاستخدام مليئة بالأفخاخ: نسخ يحتاج `--recurse-submodules`، وحالة منفصلة الرأس (`detached HEAD`)، ونسيان تحديث المؤشر بعد تعديل الابن. الأشجار الفرعية (`subtrees`) تنسخ محتوى الابن وتاريخه داخل الأب نفسه، فلا اعتماد خارجيًا ولا خطوات إضافية عند النسخ، لكن التاريخين يختلطان والمساهمة عودةً إلى الابن الأصلي أصعب وأثقل. والمستودع الأحادي (`monorepo`) هو تعميم الفكرة: كل مشاريع الشركة في مستودع واحد بتغييرات ذرية عبر الحدود ورؤية موحدة وأدوات مشتركة، مقابل حاجة لا مفر منها إلى ملكية معلنة (`CODEOWNERS`) وبناء واختبار انتقائيين يمسّان المتأثر فقط وحدود صلاحيات مدروسة — فالمستودع الأحادي بلا أدواته ليس استراتيجية بل ازدحام. اختر بمعايير فريقك المكتوبة لا بموضة الشركات الكبرى.",
    ],
    explanationEn: [
      "Why does Git choke on large files? Because its design assumes small texts changing by lines: every commit stores a logical full snapshot, and delta compression makes successive versions of a text file cheap because they resemble each other. But a video file, an ML model, or an already-compressed archive produces near-new content with every small edit that neither compresses nor deltas, so full copies of hundreds of megabytes accumulate in history. The cruellest trap is that deleting the file in a later commit shrinks nothing; old copies remain in earlier commits and every fresh clone fetches them all. Prevention before the first commit of a large file is therefore vastly cheaper than rewriting history later—the painful operation of the next lesson—and the first decision in any project with media or data is: **what never enters Git history at all?**",
      "Git LFS (Large File Storage) answers elegantly: the large file does not enter history; in its place goes a small text pointer file holding the content's fingerprint, size and address, while the actual content lives in separate object storage on the server, fetched at checkout only for the needed version. Configuration is a pattern in .gitattributes declaring which extensions LFS manages, and every developer must install the git-lfs extension and enable it once, or they will see text pointer files instead of content and their build breaks in confusing silence. Limits to know honestly: storage and bandwidth quota on GitHub is not free without a ceiling, LFS-managed files do not merge or diff textually, and converting old historical files to LFS requires history rewriting (git lfs migrate) coordinated across the whole team. And LFS does not treat a huge repository of millions of small text files; that is another layer's problem.",
      "The second layer is what is fetched and what is shown. Partial clone breaks the 'copy everything' assumption: with --filter=blob:none you fetch all commits and trees but no file contents, and Git fetches any content transparently from the server at first need; with the stricter --filter=tree:0 you fetch commits only and trees and contents arrive on demand, collapsing the initial clone of a giant repository to minutes. Sparse checkout completes the picture locally: in modern cone mode you name your team's folders so only what concerns you appears in the working tree, while the rest of the tree stays off disk and out of your editor's search and indexing. Combining both—blobless partial clone plus sparse checkout of two folders—is the daily-work recipe in giant corporate monorepos, at the price of depending on a server supporting filters, connectivity when fetching new objects, and a momentary delay the first time you open an old file.",
      "Embedding a repository inside a repository has two opposite philosophies. Submodules are an explicit reference: the parent stores the child's URL and one pinned commit SHA, so the child stays independent with its history and permissions, but the experience is full of traps: cloning needs --recurse-submodules, detached HEAD states, and forgetting to update the pointer after editing the child. Subtrees copy the child's content and history inside the parent itself, so there is no external dependency and no extra clone steps, but the histories intertwine and contributing back to the original child is harder and heavier. The monorepo generalizes the idea: all company projects in one repository with atomic cross-boundary changes, unified visibility and shared tooling, against an unavoidable need for declared ownership (CODEOWNERS), selective build and test touching only what is affected, and deliberate permission boundaries—a monorepo without its tooling is not a strategy but congestion. Choose by your team's written criteria, not by big-company fashion.",
    ],
    sections: [
      {
        title: {
          ar: "`Git LFS` من التهيئة إلى المؤشر: ما الذي يدخل التاريخ فعلًا؟",
          en: "Git LFS from setup to pointer: what actually enters history?",
        },
        paragraphs: {
          ar: [
            "التهيئة الصحيحة تبدأ قبل أول ملف كبير: تثبيت الإضافة وتفعيلها، ثم إعلان الأنماط بـ`git lfs track` الذي يكتب في `.gitattributes` سطرًا يربط الامتداد بمرشحات `LFS`، ثم التزام `.gitattributes` نفسه حتى يرثه كل الفريق. اختر الأنماط بوعي: فيديو وصور خام ونماذج وأرشيفات مرشحة طبيعية، أما ملفات نصية كبيرة تتغير أسطرًا فقد تستفيد من فروق `Git` العادية أكثر مما تستفيد من `LFS` الذي يعامل كل نسخة كتلة كاملة. وبعد التهيئة يصبح العمل شفافًا: `git add` و`commit` و`push` كالمعتاد، لكن الدفع يرفع المحتوى إلى تخزين `LFS` والتاريخ يحمل المؤشر فقط.",
            "تحقق بنفسك مما دخل التاريخ: اعرض الملف كما يراه الالتزام بـ`git show HEAD:path` فترى المؤشر النصي ببصمته وحجمه، بينما ملف مجلد العمل هو المحتوى الكامل. هذا الفهم يفسّر أعطالًا شائعة: زميل بلا إضافة `LFS` يرى مؤشرات نصية فينهار تطبيقه، وملف أُضيف قبل إعلان نمطه بقي في التاريخ كاملًا ولا يحوّله إعلان النمط لاحقًا تلقائيًا، وحصة `GitHub` تنفد فيفشل الدفع برسالة تخزين لا علاقة لها بالشيفرة. وعند الحاجة لتحويل تاريخ قديم، أداة `git lfs migrate import` تعيد كتابة التاريخ — عملية فريق كاملة بتنسيق وتجميد دفع، لا أمرًا فرديًا عابرًا.",
          ],
          en: [
            "Correct setup starts before the first large file: install the extension and enable it, then declare patterns with git lfs track, which writes a line in .gitattributes binding the extension to LFS filters, then commit .gitattributes itself so the whole team inherits it. Choose patterns deliberately: video, raw images, models and archives are natural candidates, while large text files changing by lines may benefit from ordinary Git deltas more than from LFS, which treats every version as a whole block. After setup work becomes transparent: git add, commit and push as usual, but the push uploads content to LFS storage while history carries only the pointer.",
            "Verify yourself what entered history: show the file as the commit sees it with git show HEAD:path and you see the text pointer with its fingerprint and size, while the working-tree file is the full content. This understanding explains common failures: a teammate without the LFS extension sees text pointers and their app breaks; a file added before its pattern was declared stayed whole in history and declaring the pattern later does not convert it automatically; and GitHub quota runs out so pushes fail with a storage message unrelated to code. When old history must convert, git lfs migrate import rewrites history—a whole-team operation with coordination and a push freeze, not a casual individual command.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# مرة واحدة لكل آلة، ثم أنماط لكل مستودع.
git lfs install
git lfs track "*.mp4" "*.psd" "models/*.onnx"
git add .gitattributes
git commit -m "chore: track media and models with Git LFS"

# سير عمل طبيعي بعدها؛ المحتوى يذهب لتخزين LFS.
git add assets/intro.mp4
git commit -m "feat: add intro video"
git push

# ما يحتويه السجل فعليًا: مؤشر نصي صغير.
git show HEAD:assets/intro.mp4
# version https://git-lfs.github.com/spec/v1
# oid sha256:9f2c...
# size 48234496

git lfs ls-files   # اسرد ملفات يديرها LFS في هذا الفحص`,
          explanation: {
            ar: "النمط في `.gitattributes` يوجّه الملفات الكبيرة إلى تخزين `LFS`، والتاريخ يحمل مؤشرًا نصيًا صغيرًا بالبصمة والحجم بدل المحتوى.",
            en: "The .gitattributes pattern routes large files to LFS storage, and history carries a tiny text pointer with fingerprint and size instead of content.",
          },
          expectedOutput:
            "git show prints the three-line LFS pointer; git lfs ls-files lists intro.mp4 with its oid; the working file is the real 48MB video.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: النمط لا يحوّل الماضي",
            en: "Warning: a pattern does not convert the past",
          },
          body: {
            ar: "إعلان `*.mp4` اليوم يجعل فيديوهات الغد مؤشرات، لكن فيديو الأمس الملتزم كاملًا يبقى في التاريخ يثقل كل نسخ. التحويل الرجعي يحتاج `git lfs migrate` وإعادة كتابة تاريخ بتنسيق الفريق كله، فابدأ بـ`LFS` من أول يوم.",
            en: "Declaring *.mp4 today makes tomorrow's videos pointers, but yesterday's fully-committed video stays in history weighing every clone. Retroactive conversion needs git lfs migrate and a team-coordinated history rewrite, so start with LFS from day one.",
          },
        },
      },
      {
        title: {
          ar: "النسخ الجزئي والخروج المتفرق: اجلب أقل، واعرض أقل",
          en: "Partial clone and sparse checkout: fetch less, show less",
        },
        paragraphs: {
          ar: [
            "في مستودع أحادي بعشر سنوات تاريخ وملايين الملفات، النسخ الكامل عقوبة على كل موظف جديد. النسخ الجزئي بمرشح `blob:none` يجلب التاريخ والهيكل كاملين — فتعمل أوامر `log` و`blame` الهيكلية فورًا — ويؤجل محتوى الملفات حتى تلمسه فعلًا بخروج أو عرض، فيجلبه `Git` من الخادم بشفافية ويسجّله محليًا. والمرشح الأشد `tree:0` يؤجل حتى الأشجار، فيصلح للفحص السريع وأتمتة لا تحتاج إلا رؤوس الالتزامات. المقابل الصادق: أول لمس لملف قديم يحتاج اتصالًا وخادمًا يدعم المرشحات (`GitHub` يدعمها)، وعمليات تمسح التاريخ كله كالبحث في كل المحتوى ستجلب كائنات كثيرة دفعة واحدة فتتأخر.",
            "الخروج المتفرق بصيغة `cone` يعالج مجلد العمل نفسه: تعلن المجلدات التي تخص فريقك فيُبقي `Git` غيرها خارج القرص، فيسرع فهرس المحرر وبحثه وأدوات البناء التي تمسح الشجرة. الصيغة الحديثة مقيدة عمدًا بأنماط مجلدات بسيطة مقابل سرعة هائلة في حساب ما يظهر، بدل أنماط `glob` الحرة القديمة البطيئة. والجمع الأمثل لفريق داخل مستودع أحادي: نسخ جزئي بلا محتويات، وخروج متفرق لمجلدات الفريق، فينهار حجم القرص وزمن الإعداد معًا. وتذكّر أن ما هو خارج الخروج المتفرق ليس محذوفًا ولا مخفيًا أمنيًا؛ هو فقط غير معروض محليًا، وكل من له صلاحية المستودع يراه بتوسيع الخروج.",
          ],
          en: [
            "In a monorepo with ten years of history and millions of files, a full clone is a punishment for every new hire. Partial clone with the blob:none filter fetches history and structure whole—so structural log and blame work immediately—and defers file contents until you actually touch them with a checkout or show, whereupon Git fetches them transparently from the server and stores them locally. The stricter tree:0 filter defers even trees, suiting quick inspection and automation needing only commit heads. The honest price: first touch of an old file needs connectivity and a filter-supporting server (GitHub supports them), and operations scanning all history, like searching every content, will fetch many objects at once and stall.",
            "Cone-mode sparse checkout treats the working tree itself: you declare the folders belonging to your team and Git keeps the rest off disk, speeding editor indexing, search, and build tools that scan the tree. The modern mode is deliberately restricted to simple directory patterns in exchange for enormous speed computing what shows, instead of the old slow free-form glob patterns. The optimal combination for a team inside a monorepo: blobless partial clone plus sparse checkout of the team's folders, collapsing disk size and setup time together. And remember what is outside sparse checkout is neither deleted nor security-hidden; it is merely not shown locally, and anyone with repository permission sees it by widening the checkout.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# استنسخ مستودعًا أحاديًا عملاقًا دون محتوى ملفات، مخروطي متفرق.
git clone --filter=blob:none --sparse https://github.com/acme/monorepo.git
cd monorepo

# اعرض مجلدات فريقنا فقط في شجرة العمل.
git sparse-checkout set apps/web packages/ui
ls            # apps/web وpackages/ui وملفات الجذر فقط تظهر

# السجل حاضر كاملًا؛ المحتويات تصل عند أول لمس.
git log --oneline -5
git show HEAD:apps/web/package.json   # blob جُلب عند الطلب

# وسّع أو عطّل حين تحتاج كل شيء حقًا.
git sparse-checkout add services/api
git sparse-checkout disable`,
          explanation: {
            ar: "المرشح يؤجل محتوى الملفات حتى لمسها، والخروج المتفرق بصيغة `cone` يعرض مجلدات فريقك فقط، فيصغر النسخ والقرص معًا.",
            en: "The filter defers file contents until touched, and cone sparse checkout shows only your team's folders, shrinking clone and disk together.",
          },
          expectedOutput:
            "Clone finishes in a fraction of full-clone time; ls shows only the selected folders; git show fetches the blob transparently.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق وصفة النسخ في `README`",
            en: "Tip: document the clone recipe in the README",
          },
          body: {
            ar: "لا تترك كل موظف جديد يكتشف المرشحات وحده بعد ساعة نسخ كامل. ضع أمر النسخ الجزئي والخروج المتفرق الرسمي لفريقك في `README` المستودع، واجعله الطريق الافتراضي الموثق لا معرفة شفوية.",
            en: "Do not let every new hire discover filters alone after an hour-long full clone. Put your team's official partial-clone and sparse-checkout command in the repository README, making it the documented default path, not oral knowledge.",
          },
        },
      },
      {
        title: {
          ar: "`submodules` مقابل `subtrees` ومفاضلة المستودع الأحادي",
          en: "Submodules vs subtrees and the monorepo trade-off",
        },
        paragraphs: {
          ar: [
            "قرار الدمج يبدأ بسؤال الملكية والتحرير: هل الكود المدمج مشروع مستقل بفريق وصلاحيات وإصدارات خاصة، تعدّله نادرًا وتستهلكه كنسخة مثبتة؟ إذن الوحدات الفرعية (`submodules`) تليق: مرجع ببصمة محددة يضمن قابلية إعادة بناء دقيقة، والابن يحتفظ بتاريخه وحدوده. أما إن كان الكود المدمج جزءًا حيًا من عملك اليومي يحرره فريقك باستمرار ولا تريد خطوات نسخ إضافية ولا حالات رأس منفصل، فالأشجار الفرعية (`subtrees`) أو حتى مجرد مجلد عادي داخل مستودع أحادي أبسط وأصدق. الخطأ الشائع اختيار `submodules` لأنها تبدو احترافية ثم اكتشاف أن كل مطوّر يتعثر في تحديث المؤشر وينسى الدفع المزدوج، فتتحول الاستقلالية النظرية إلى احتكاك يومي.",
            "والمستودع الأحادي تعميم لهذا القرار على الشركة كلها: مكاسبه الحقيقية تغيير ذري واحد يمس مكتبة ومستهلكيها معًا بلا رقص إصدارات، ورؤية وبحث موحدان، وأدوات ومعايير مشتركة تفرض مرة واحدة. وأثمانه الحقيقية: صلاحيات على مستوى المستودع لا المجلد غالبًا، وبناء واختبار يجب أن يكونا انتقائيين وإلا انتظر الجميع كل شيء، وملكية معلنة بـ`CODEOWNERS` ومراجعات إلزامية لكل منطقة، وحجم يفرض طبقات هذا الدرس كلها من `LFS` ونسخ جزئي وخروج متفرق. فريق صغير بمشروعين مترابطين قد يربح من الأحادي فورًا، وشركة بمنتجات مستقلة وصلاحيات صارمة قد تخسر. الجدول التالي يحوّل القرار من انطباع إلى معايير قابلة للنقاش والتوثيق.",
          ],
          en: [
            "The embedding decision starts with ownership and editing: is the embedded code an independent project with its own team, permissions and releases, which you edit rarely and consume as a pinned version? Then submodules fit: a reference at a fixed SHA guarantees exact reproducibility, and the child keeps its history and boundaries. But if the embedded code is a living part of your daily work, edited constantly by your team, and you want no extra clone steps or detached-HEAD states, subtrees—or simply a plain folder inside a monorepo—are simpler and more honest. The common mistake is choosing submodules because they look professional, then discovering every developer stumbles over pointer updates and forgets the double push, turning theoretical independence into daily friction.",
            "The monorepo generalizes this decision to the whole company: its real gains are one atomic change touching a library and its consumers together with no version dance, unified visibility and search, and shared tooling and standards enforced once. Its real prices: permissions usually at repository level not folder level, build and test that must be selective or everyone waits for everything, declared ownership via CODEOWNERS with mandatory reviews per area, and a size imposing all this lesson's layers—LFS, partial clone, sparse checkout. A small team with two coupled projects may win from a monorepo immediately; a company with independent products and strict permissions may lose. The following table turns the decision from impression into discussable, documentable criteria.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# وحدة فرعية: الأب يثبّت التزامًا دقيقًا لابن مستقل.
git submodule add https://github.com/acme/design-tokens.git vendor/tokens
git commit -m "chore: add design-tokens submodule"
git clone --recurse-submodules https://github.com/acme/app.git

# شجرة فرعية: محتوى الابن منسوخ، بلا خطوات استنساخ إضافية.
git subtree add --prefix=vendor/tokens \
  https://github.com/acme/design-tokens.git main --squash

# ملكية مستودع أحادي: أعلن من يجب أن يراجع كل منطقة.
cat >> .github/CODEOWNERS <<'OWNERS'
/apps/web/        @acme/web-team
/packages/ui/     @acme/design-system
/services/api/    @acme/backend
OWNERS`,
          explanation: {
            ar: "الوحدة الفرعية مرجع مثبّت البصمة لمشروع مستقل، والشجرة الفرعية نسخ محتوى داخل الأب، و`CODEOWNERS` يعلن ملكية مناطق المستودع الأحادي ومراجعيها.",
            en: "A submodule is a SHA-pinned reference to an independent project, a subtree copies content into the parent, and CODEOWNERS declares monorepo area ownership and reviewers.",
          },
          expectedOutput:
            "Submodule appears as a pinned gitlink entry; subtree files are ordinary tracked files; CODEOWNERS routes reviews per folder.",
        },
        table: {
          title: {
            ar: "جدول قرار: `submodules` أم `subtrees` أم مستودع أحادي؟",
            en: "Decision table: submodules, subtrees, or monorepo?",
          },
          headers: {
            ar: ["المعيار", "`submodules`", "`subtrees`", "مستودع أحادي"],
            en: ["Criterion", "Submodules", "Subtrees", "Monorepo"],
          },
          rows: [
            {
              cellsAr: [
                "استقلال الابن وصلاحياته",
                "كامل: تاريخ وحدود خاصة",
                "ضعيف: محتوى منسوخ بالأب",
                "لا حدود مجلدات غالبًا",
              ],
              cellsEn: [
                "Child independence and permissions",
                "Full: own history and boundaries",
                "Weak: content copied into parent",
                "Usually no folder boundaries",
              ],
            },
            {
              cellsAr: [
                "تجربة النسخ اليومية",
                "خطوات إضافية وأفخاخ رأس منفصل",
                "شفافة كأي مجلد",
                "تحتاج نسخًا جزئيًا وخروجًا متفرقًا",
              ],
              cellsEn: [
                "Daily clone experience",
                "Extra steps, detached-HEAD traps",
                "Transparent like any folder",
                "Needs partial clone and sparse checkout",
              ],
            },
            {
              cellsAr: [
                "تحرير الكود المدمج",
                "مؤلم: دفع مزدوج وتحديث مؤشر",
                "طبيعي داخل الأب",
                "طبيعي وتغييرات ذرية عبر الحدود",
              ],
              cellsEn: [
                "Editing embedded code",
                "Painful: double push, pointer updates",
                "Natural inside the parent",
                "Natural, atomic cross-boundary changes",
              ],
            },
            {
              cellsAr: [
                "المساهمة عودة للأصل",
                "مباشرة في مستودع الابن",
                "صعبة: فصل تاريخ مختلط",
                "لا أصل خارجي أصلًا",
              ],
              cellsEn: [
                "Contributing back upstream",
                "Direct in the child's repository",
                "Hard: splitting intertwined history",
                "No external upstream at all",
              ],
            },
            {
              cellsAr: [
                "الأنسب حين",
                "تبعية مستقلة نادرًا ما تُحرَّر",
                "كود مدمج حي بلا حدود صارمة",
                "مشاريع مترابطة وفريق واحد الرؤية",
              ],
              cellsEn: [
                "Best when",
                "Independent dependency rarely edited",
                "Living embedded code, no strict boundaries",
                "Coupled projects, one shared vision",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأحادي بلا أدواته ازدحام",
            en: "Note: a monorepo without its tooling is congestion",
          },
          body: {
            ar: "نقل كل المشاريع إلى مستودع واحد دون بناء انتقائي وملكية معلنة ونسخ جزئي يمنحك عيوب الأحادي كلها ومزاياه قليلًا. الأدوات جزء من القرار لا تحسين لاحق اختياري.",
            en: "Moving all projects into one repository without selective builds, declared ownership and partial clone gives you all the monorepo's costs and few of its gains. The tooling is part of the decision, not an optional later improvement.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حذف الملف الكبير وظن أن المستودع صغُر",
          en: "Deleting the large file and thinking the repository shrank",
        },
        body: {
          ar: "الحذف التزام جديد يزيل الملف من الحاضر فقط؛ نسخه القديمة باقية في التاريخ وكل نسخ يجلبها. القياس الصادق لحجم المستودع في `.git` لا في مجلد العمل، والعلاج وقاية بـ`LFS` أو إعادة كتابة تاريخ منسقة.",
          en: "Deletion is a new commit removing the file from the present only; its old copies remain in history and every clone fetches them. The honest size measure is .git, not the working tree, and the cure is LFS prevention or coordinated history rewriting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اعتماد `LFS` دون تثبيت الفريق كله للإضافة",
          en: "Adopting LFS without the whole team installing the extension",
        },
        body: {
          ar: "من لا يملك `git-lfs` يرى ملفات مؤشرات نصية مكان الوسائط، فينهار بناؤه برسائل غامضة وربما يلتزم بالمؤشرات فوق المحتوى. وثّق التثبيت في إعداد المشروع وافحصه في `CI`، ولا تفترض أن الإضافة موجودة.",
          en: "Whoever lacks git-lfs sees text pointer files where media should be, so their build breaks with cryptic messages and they may even commit pointers over content. Document installation in project setup and check it in CI; never assume the extension exists.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "ظن أن الخروج المتفرق يخفي الكود أمنيًا",
          en: "Thinking sparse checkout hides code for security",
        },
        body: {
          ar: "الخروج المتفرق والنسخ الجزئي راحة محلية لا حدود صلاحيات؛ كل من له وصول للمستودع يستطيع توسيع الخروج وجلب كل كائن. الأسرار والكود الحساس يحتاجان مستودعات منفصلة بصلاحيات حقيقية، لا مجلدات غير معروضة.",
          en: "Sparse checkout and partial clone are local convenience, not permission boundaries; anyone with repository access can widen the checkout and fetch every object. Secrets and sensitive code need separate repositories with real permissions, not unshown folders.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مستودع وسائط بـ`LFS` من أول التزام",
          en: "Exercise 1: a media repository with LFS from the first commit",
        },
        prompt: {
          ar: "أنشئ مستودعًا تجريبيًا فيه ملف ثنائي كبير مولّد محليًا، وهيّئ `Git LFS` لنمطه قبل إضافته، ثم أثبت بالأوامر أن التاريخ يحمل مؤشرًا لا محتوى، ووثّق حجم `.git` قبل وبعد.",
          en: "Create a practice repository with a locally generated large binary file, configure Git LFS for its pattern before adding it, then prove with commands that history holds a pointer not content, documenting .git size before and after.",
        },
        requirements: {
          ar: [
            "إعلان النمط والتزام `.gitattributes` قبل إضافة الملف الكبير، لا بعده.",
            "إظهار المؤشر بـ`git show HEAD:<path>` وقائمة `git lfs ls-files` في التوثيق.",
            "تعديل الملف والتزام نسخة ثانية وملاحظة أن التاريخ أضاف مؤشرًا صغيرًا آخر فقط.",
          ],
          en: [
            "Declare the pattern and commit .gitattributes before adding the large file, not after.",
            "Show the pointer via git show HEAD:<path> and the git lfs ls-files list in your documentation.",
            "Modify the file, commit a second version, and observe history added only another small pointer.",
          ],
        },
        hint: {
          ar: "ولّد ملفًا عشوائيًا بأداة نظامك بحجم عشرات الميجا؛ العشوائية تمنع الانضغاط فتظهر فائدة `LFS` بوضوح في حجم `.git`.",
          en: "Generate a random file of tens of megabytes with your system tools; randomness defeats compression so LFS benefit shows clearly in .git size.",
        },
        solution: {
          language: "bash",
          code: `mkdir media-lab && cd media-lab && git init -b main
git lfs install
git lfs track "*.bin"
git add .gitattributes && git commit -m "chore: LFS for binaries"

head -c 30000000 /dev/urandom > asset.bin
git add asset.bin && git commit -m "feat: add 30MB asset"
git show HEAD:asset.bin        # مؤشر ثلاثي الأسطر، لا 30MB
git lfs ls-files               # asset.bin مدرج بـoid
du -sh .git                    # يبقى صغيرًا: المحتوى يعيش في LFS

head -c 30000000 /dev/urandom > asset.bin
git add asset.bin && git commit -m "feat: replace asset"
du -sh .git                    # السجل نما بمؤشر فقط`,
          explanation: {
            ar: "النمط سبق الملف فدخل التاريخ مؤشرًا، وبقي `.git` صغيرًا رغم نسختين من ثلاثين ميجا لأن المحتوى في تخزين `LFS` المنفصل.",
            en: "The pattern preceded the file so history took a pointer, and .git stayed small despite two 30MB versions because content lives in separate LFS storage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: وصفة نسخ فريق داخل مستودع أحادي",
          en: "Exercise 2: a team clone recipe inside a monorepo",
        },
        prompt: {
          ar: "اختر مستودعًا عامًا كبيرًا متعدد المجلدات، واكتب في ملف توثيق وصفة نسخ جزئي وخروج متفرق لفريق افتراضي يملك مجلدين، مع قياس زمن النسخ وحجم القرص مقارنة بالنسخ الكامل إن أمكن، وحدود الوصفة بصدق.",
          en: "Pick a large public multi-folder repository and write in a documentation file a partial-clone plus sparse-checkout recipe for a fictional team owning two folders, measuring clone time and disk size versus a full clone if possible, with the recipe's honest limits.",
        },
        requirements: {
          ar: [
            "الوصفة بأمر واحد قابل للنسخ: مرشح `blob:none` وخروج متفرق بصيغة `cone` لمجلدين محددين.",
            "قياسات موثقة: زمن النسخ وحجم `.git` ومجلد العمل، لا انطباعات.",
            "ذكر حدّين على الأقل: حاجة الاتصال عند أول لمس، وعمليات مسح التاريخ الكامل البطيئة.",
          ],
          en: [
            "The recipe as one copyable command set: blob:none filter and cone sparse checkout for two named folders.",
            "Documented measurements: clone time, .git size and working-tree size, not impressions.",
            "At least two stated limits: connectivity needed at first touch, and slow full-history scans.",
          ],
        },
        hint: {
          ar: "قِس بـ`time` و`du -sh` فور النسخ وقبل فتح أي ملف، ثم بعد لمس ملفات قديمة، لترى كلفة الجلب عند الطلب بعينك.",
          en: "Measure with time and du -sh right after cloning before opening any file, then after touching old files, to see on-demand fetch cost yourself.",
        },
        solution: {
          language: "bash",
          code: `# وصفة فريق (وثّق هذا في README المستودع):
time git clone --filter=blob:none --sparse \
  https://github.com/<org>/<monorepo>.git
cd <monorepo>
git sparse-checkout set apps/web packages/ui
du -sh .git .          # سجّل الرقمين مع التاريخ

# تحقق أن العمل اليومي يبدو طبيعيًا:
git log --oneline -5
ls apps/web packages/ui

# حدود معروفة تُوثَّق بصدق:
# 1) أول لمس لملف قديم يحتاج شبكة (جلب blob).
# 2) بحث محتوى السجل الكامل يجلب blobs كثيرة دفعة.
# 3) الفحص المتفرق لا يخفي شيئًا أمنيًا.`,
          explanation: {
            ar: "وصفة موثقة بقياسات وحدود صريحة تحوّل معرفة النسخ الجزئي من حيلة فردية إلى طريق افتراضي للفريق كله.",
            en: "A recipe documented with measurements and explicit limits turns partial-clone knowledge from an individual trick into the whole team's default path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الملفات الثنائية الكبيرة تتضخم في التاريخ لأن كل نسخة شبه جديدة لا تنضغط، وحذفها لاحقًا لا يصغّر شيئًا.",
      "`Git LFS` يضع مؤشرًا نصيًا في التاريخ والمحتوى في تخزين منفصل؛ يبدأ من أول يوم وبنمط معلن وفريق مثبّت للإضافة.",
      "النسخ الجزئي بمرشحات `blob:none` و`tree:0` يجلب الكائنات عند الحاجة، والخروج المتفرق بصيغة `cone` يعرض مجلدات فريقك فقط.",
      "`submodules` لتبعية مستقلة مثبّتة البصمة، و`subtrees` لكود مدمج حي، والمستودع الأحادي لقرار فريق بأدوات ملكية وبناء انتقائي.",
      "عالج الحجم بطبقات: ما يُخزَّن في التاريخ، وما يُجلَب عند النسخ، وما يُعرَض في مجلد العمل.",
    ],
    takeawaysEn: [
      "Large binary files bloat history because every near-new version resists compression, and deleting them later shrinks nothing.",
      "Git LFS puts a text pointer in history and content in separate storage; it starts day one with a declared pattern and a team that installed the extension.",
      "Partial clone with blob:none and tree:0 filters fetches objects on demand, and cone sparse checkout shows only your team's folders.",
      "Submodules for an independent pinned dependency, subtrees for living embedded code, and a monorepo as a team decision with ownership and selective-build tooling.",
      "Treat size in layers: what is stored in history, what is fetched at clone, and what is shown in the working tree.",
    ],
    glossary: [
      {
        term: "Git LFS",
        definition: {
          ar: "تخزين الملفات الكبيرة: إضافة تستبدل الملف الكبير في التاريخ بمؤشر نصي صغير وتخزّن المحتوى في خدمة كائنات منفصلة.",
          en: "Large File Storage: an extension replacing the large file in history with a small text pointer and storing content in a separate object service.",
        },
      },
      {
        term: "Partial clone",
        definition: {
          ar: "نسخ جزئي: نسخ بمرشح مثل `blob:none` يؤجل جلب محتوى الملفات أو الأشجار حتى أول حاجة فعلية إليها.",
          en: "Partial clone: cloning with a filter such as blob:none that defers fetching file contents or trees until first real need.",
        },
      },
      {
        term: "Sparse checkout",
        definition: {
          ar: "خروج متفرق: إظهار مجلدات مختارة فقط في مجلد العمل، وبصيغة `cone` الحديثة بأنماط مجلدات سريعة الحساب.",
          en: "Sparse checkout: showing only selected folders in the working tree, in modern cone mode with fast-to-compute directory patterns.",
        },
      },
      {
        term: "Submodule",
        definition: {
          ar: "وحدة فرعية: مرجع داخل مستودع أب إلى مستودع ابن مستقل مثبّت عند بصمة التزام محددة، بتاريخ وصلاحيات منفصلة.",
          en: "Submodule: a reference inside a parent repository to an independent child repository pinned at a specific commit SHA, with separate history and permissions.",
        },
      },
      {
        term: "Monorepo",
        definition: {
          ar: "مستودع أحادي: مشاريع متعددة في مستودع واحد بتغييرات ذرية عبر الحدود، مقابل حاجة لأدوات ملكية وبناء انتقائي.",
          en: "Monorepo: multiple projects in one repository with atomic cross-boundary changes, against a need for ownership and selective-build tooling.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-large-repos-monorepos-demo.js
// يحاكي معالجة حجم طبقية: ما يُخزَّن (مؤشرات LFS)،
// ما يُجلب (استنساخ جزئي)، ما يُعرض (فحص متفرق).

const MB = 1024 * 1024;
const files = [
  { path: "apps/web/app.js", size: 40 * 1024, versions: 200, binary: false },
  { path: "apps/web/intro.mp4", size: 48 * MB, versions: 12, binary: true },
  { path: "services/api/server.js", size: 60 * 1024, versions: 300, binary: false },
  { path: "models/ranker.onnx", size: 220 * MB, versions: 6, binary: true },
  { path: "packages/ui/button.css", size: 8 * 1024, versions: 150, binary: false },
];

// طبقة 1: سجل مخزن. فروق النص تنضغط لـ~5% لكل نسخة؛
// الثنائيات تخزن نسخة كاملة تقريبًا كل مرة ما لم مؤشرات LFS.
function historyBytes(useLfs) {
  let total = 0;
  for (const f of files) {
    if (f.binary && useLfs) total += f.versions * 140; // نص مؤشر
    else if (f.binary) total += f.size * f.versions;
    else total += f.size + (f.versions - 1) * f.size * 0.05;
  }
  return total;
}

// طبقة 2+3: بايتات مجلوبة/معروضة لفريق يملك مجلدين.
function teamCheckoutBytes(folders) {
  return files
    .filter((f) => folders.some((d) => f.path.startsWith(d)))
    .reduce((sum, f) => sum + f.size, 0);
}

const fmt = (n) => (n / MB).toFixed(1) + " MB";
console.log("History without LFS:", fmt(historyBytes(false)));
console.log("History with LFS:   ", fmt(historyBytes(true)));
console.log("Full working tree:  ", fmt(teamCheckoutBytes([""])));
console.log("Web team sparse:    ", fmt(teamCheckoutBytes(["apps/web", "packages/ui"])));
console.log("Lesson: treat size in layers - stored, fetched, shown.");`,
    quiz: [
      {
        questionAr:
          "مستودع فيه فيديو 200 ميجا عُدّل عشر مرات ثم حُذف، والنسخ ما زال بطيئًا. ما التفسير والعلاج الجذري؟",
        questionEn:
          "A repository has a 200MB video modified ten times then deleted, and cloning is still slow. What is the explanation and the root cure?",
        optionsAr: [
          "الحذف لم يُدفع إلى الخادم بعد؛ ادفعه فيصغر المستودع",
          "النسخ العشر الكاملة باقية في التاريخ والحذف أزال الحاضر فقط؛ العلاج وقاية بـ`LFS` مستقبلًا وإعادة كتابة تاريخ منسقة للماضي",
          "المشكلة في سرعة الشبكة فقط ولا علاقة لها بالتاريخ",
          "تشغيل `git gc` محليًا يحذف النسخ من الخادم ومن كل النسخ",
        ],
        optionsEn: [
          "The deletion was not pushed yet; push it and the repository shrinks",
          "The ten full copies remain in history and deletion removed only the present; the cure is LFS prevention for the future and coordinated history rewriting for the past",
          "The problem is network speed only, unrelated to history",
          "Running git gc locally deletes the copies from the server and all clones",
        ],
        answer: 1,
        explanationAr:
          "كل نسخة فيديو شبه جديدة لا تنضغط، فتراكمت نسخ كاملة في التزامات سابقة يجلبها كل نسخ. الحذف لا يمس الماضي؛ `LFS` يمنع التكرار وإعادة الكتابة تعالج الموجود بتنسيق فريق.",
        explanationEn:
          "Each video version is near-new and resists compression, so full copies accumulated in past commits that every clone fetches. Deletion does not touch the past; LFS prevents recurrence and rewriting treats the existing, team-coordinated.",
      },
      {
        questionAr:
          "فريق داخل مستودع أحادي عملاق يريد إعداد موظف جديد في دقائق دون فقدان التاريخ. أي تركيبة صحيحة؟",
        questionEn:
          "A team inside a giant monorepo wants new-hire setup in minutes without losing history. Which combination is correct?",
        optionsAr: [
          "نسخ كامل ثم حذف المجلدات غير المهمة يدويًا من القرص",
          "`git clone --depth 1` فقط، فالتاريخ لا يحتاجه أحد أبدًا",
          "نسخ جزئي `--filter=blob:none` مع خروج متفرق بصيغة `cone` لمجلدات الفريق، فالتاريخ حاضر والمحتوى يُجلَب عند اللمس",
          "تحويل المستودع كله إلى `submodules` لكل مجلد",
        ],
        optionsEn: [
          "Full clone then manually delete unimportant folders from disk",
          "git clone --depth 1 only, since nobody ever needs history",
          "Partial clone --filter=blob:none plus cone sparse checkout of the team's folders, so history is present and content fetches on touch",
          "Convert the whole repository to submodules per folder",
        ],
        answer: 2,
        explanationAr:
          "المرشح يؤجل المحتوى دون التاريخ، والخروج المتفرق يعرض مجلدات الفريق فقط. النسخ الضحل يفقد التاريخ فعلًا، والحذف اليدوي لا يصغّر `.git` ولا يصمد أمام أول سحب.",
        explanationEn:
          "The filter defers content without losing history, and sparse checkout shows only team folders. A shallow clone truly loses history, and manual deletion neither shrinks .git nor survives the first pull.",
      },
      {
        questionAr:
          "مكتبة تصميم مستقلة بفريقها وإصداراتها، تستهلكها مثبتة عند نسخة محددة وتحررها نادرًا. أي دمج يليق؟",
        questionEn:
          "An independent design library with its own team and releases, which you consume pinned at a specific version and edit rarely. Which embedding fits?",
        optionsAr: [
          "نسخ ملفاتها يدويًا كل إصدار دون أي مرجع",
          "شجرة فرعية تخلط تاريخها بتاريخ تطبيقك",
          "مستودع أحادي يلغي حدود صلاحيات فريقها",
          "وحدة فرعية (`submodule`) مرجعها مثبّت البصمة ويحفظ استقلالها وتاريخها",
        ],
        optionsEn: [
          "Manually copy its files each release with no reference",
          "A subtree intertwining its history with your app's",
          "A monorepo abolishing its team's permission boundaries",
          "A submodule whose reference is SHA-pinned, preserving its independence and history",
        ],
        answer: 3,
        explanationAr:
          "الاستقلال والصلاحيات والتثبيت الدقيق هي حالة `submodules` النموذجية، وأفخاخها مقبولة حين التحرير نادر. النسخ اليدوي يفقد التتبع، والخلط يلغي الحدود المطلوبة أصلًا.",
        explanationEn:
          "Independence, permissions and exact pinning are the textbook submodule case, and its traps are acceptable when editing is rare. Manual copying loses traceability, and intertwining abolishes the very boundaries required.",
      },
      {
        questionAr:
          "مدير يقترح إخفاء كود الرواتب عن بقية الشركة بوضعه في مجلد خارج الخروج المتفرق الافتراضي. ما الرد المهني؟",
        questionEn:
          "A manager proposes hiding payroll code from the rest of the company by placing it in a folder outside the default sparse checkout. What is the professional reply?",
        optionsAr: [
          "الخروج المتفرق راحة محلية لا حد صلاحيات؛ كل من له وصول للمستودع يوسّع خروجه ويجلبه، فالكود الحساس يحتاج مستودعًا منفصلًا بصلاحيات حقيقية",
          "فكرة ممتازة؛ ما لا يظهر في مجلد العمل لا يمكن الوصول إليه",
          "يكفي أيضًا إضافة المجلد إلى `.gitignore` لمزيد من الحماية",
          "النسخ الجزئي يمنع جلب كائنات المجلدات المخفية نهائيًا",
        ],
        optionsEn: [
          "Sparse checkout is local convenience, not a permission boundary; anyone with repository access widens their checkout and fetches it, so sensitive code needs a separate repository with real permissions",
          "Excellent idea; what does not appear in the working tree cannot be reached",
          "Adding the folder to .gitignore too suffices for extra protection",
          "Partial clone permanently prevents fetching hidden folders' objects",
        ],
        answer: 0,
        explanationAr:
          "صلاحيات `Git` على مستوى المستودع؛ الإخفاء المحلي لا يمنع أي صاحب وصول من جلب الكائنات. الحماية الحقيقية فصل المستودع وتقييد الوصول، و`.gitignore` لا يحمي ملفًا ملتزمًا أصلًا.",
        explanationEn:
          "Git permissions are repository-level; local hiding stops no one with access from fetching objects. Real protection is a separate repository with restricted access, and .gitignore protects nothing already committed.",
      },
    ],
  },
  {
    slug: "git-security-secrets-signing",
    titleAr:
      "أمن `Git`: الاستجابة لتسرب الأسرار بالتدوير أولًا وإعادة كتابة التاريخ بـ`filter-repo`، والمسح الوقائي، والالتزامات والوسوم الموقّعة",
    titleEn:
      "Git security: leaked-secret response with rotation first and filter-repo history rewriting, preventive scanning, and signed commits and tags",
    summaryAr:
      "الدرس الثالث من الوحدة الاحترافية في دورة `Git` و`GitHub` ضمن المسار الموجّه يعالج الحادثة التي ستقع لفريقك عاجلًا أو آجلًا: مفتاح `API` أو كلمة مرور قاعدة بيانات التُزم ودُفع، وربما إلى مستودع عام تلتقطه روبوتات المسح في ثوانٍ. القاعدة التي لا تقبل المساومة وتبنى عليها الاستجابة كلها: **دوِّر السرّ أولًا واعتبره محترقًا، ثم نظّف التاريخ**؛ فإعادة كتابة التاريخ دون تدوير تجميلٌ لسرّ ما زال يعمل في يد من نسخه، والدرس السابق علّمنا أن المحذوف من المراجع يبقى في نسخ الآخرين وكائناتهم المعلّقة. نتعلم خطوات الاستجابة مرتبة: الإبطال والتدوير عند المزوّد، وفحص سجلات الاستخدام بحثًا عن إساءة، ثم إعادة كتابة التاريخ بـ`git filter-repo` وإجبار الدفع بتنسيق فريق وتجميد، وإبطال النسخ القديمة. وقائيًا نفرّق بين `.gitignore` الذي يمنع التتبع ولا يحمي سرًا ملتزمًا، ومسح الأسرار (`secret scanning`) على `GitHub` ودفع الحماية (`push protection`) الذي يرفض الدفع المحتوي سرًا قبل وصوله، وخطافات ما قبل الالتزام المحلية. ونختم بالتوقيع: التزامات ووسوم موقّعة بـ`GPG` أو `SSH` وشارة التحقق (`Verified`) على `GitHub`، ومتى تفرضها حماية الفرع ومتى تكون عبئًا بلا قيمة.",
    summaryEn:
      "Lesson three of the professional unit in the Git & GitHub course within the guided path treats the incident that will happen to your team sooner or later: an API key or database password committed and pushed, perhaps to a public repository that scanning bots harvest within seconds. The non-negotiable rule the whole response rests on: **rotate the secret first and consider it burned, then clean history**; rewriting history without rotation is cosmetics on a secret still working in the hands of whoever copied it, and the previous lesson taught us that what is deleted from references survives in others' clones and dangling objects. We learn the response steps in order: revoke and rotate at the provider, audit usage logs for abuse, then rewrite history with git filter-repo and force-push with team coordination and a freeze, invalidating old clones. Preventively we distinguish .gitignore, which prevents tracking but protects no committed secret, from GitHub secret scanning and push protection that rejects a secret-bearing push before it lands, and local pre-commit hooks. We close with signing: GPG or SSH signed commits and tags, GitHub's Verified badge, and when branch protection should require them versus when they are burden without value.",
    duration: "135 دقيقة",
    source:
      "https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: ثالث دروس الوحدة الثالثة الاحترافية من دورة `Git` و`GitHub`، بعد درسي الإنقاذ بـ`reflog` والمستودعات الكبيرة؛ نفترض الدفع والفروع وحماية الفرع الأساسية من الوحدات السابقة.",
      "فهم درس الإنقاذ أن حذف مرجع لا يحذف الكائنات من نسخ الآخرين، وهو الأساس النظري لقاعدة التدوير أولًا في هذا الدرس.",
      "حساب `GitHub` ومستودع تجريبي خاص للتدرب على المسح والتوقيع دون لمس أسرار حقيقية أبدًا.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: third lesson of unit 3, the professional unit of the Git & GitHub course, after the reflog rescue and large-repository lessons; push, branching and basic branch protection from earlier units are assumed.",
      "Understanding from the rescue lesson that deleting a reference does not delete objects from others' clones—the theoretical basis for this lesson's rotate-first rule.",
      "A GitHub account and a private practice repository for rehearsing scanning and signing without ever touching real secrets.",
    ],
    objectivesAr: [
      "تنفيذ استجابة تسرب مرتبة: إبطال وتدوير عند المزوّد أولًا، ثم فحص إساءة الاستخدام، ثم تنظيف التاريخ.",
      "إعادة كتابة التاريخ بـ`git filter-repo` لإزالة سرّ أو ملف، مع تنسيق إجبار الدفع وإبطال النسخ القديمة.",
      "التمييز بين `.gitignore` ومسح الأسرار ودفع الحماية وخطافات ما قبل الالتزام، وحدود كل طبقة.",
      "تهيئة توقيع الالتزامات والوسوم بـ`SSH` أو `GPG` والحصول على شارة `Verified` على `GitHub`.",
      "الحكم متى تفرض حماية الفرع التوقيع ومسح الأسرار ومتى تتحول إلى احتكاك بلا قيمة أمنية.",
    ],
    objectivesEn: [
      "Execute an ordered leak response: revoke and rotate at the provider first, then audit abuse, then clean history.",
      "Rewrite history with git filter-repo to remove a secret or file, coordinating the force-push and invalidating old clones.",
      "Distinguish .gitignore, secret scanning, push protection and pre-commit hooks, and each layer's limits.",
      "Configure commit and tag signing with SSH or GPG and earn the Verified badge on GitHub.",
      "Judge when branch protection should require signing and secret scanning versus when they become friction without security value.",
    ],
    explanationAr: [
      "لحظة اكتشاف سرّ ملتزم هي لحظة سباق لا لحظة تجميل. إن كان المستودع عامًا، فروبوتات تمسح الدفعات الجديدة بحثًا عن أنماط مفاتيح معروفة وتلتقطها في ثوانٍ إلى دقائق، وبعضها يستغل مفاتيح سحابية فورًا لتعدين أو إنشاء موارد على حسابك. وإن كان خاصًا، فالسرّ ما زال في كل نسخة (`clone`) عند كل مطوّر وكل نظام `CI` وكل نسخة احتياطية. لذلك الترتيب مقدس: **أبطل السرّ ودوّره عند المزوّد أولًا** — احذف المفتاح المسرب وأصدر بديلًا وحدّث الأنظمة الشرعية — لأن هذه الخطوة وحدها تجعل النسخ المسروقة عديمة القيمة أينما كانت. كل دقيقة تقضيها في تنظيف التاريخ قبل التدوير هي دقيقة سرّ عامل في يد غريبة. وبعد التدوير افحص سجلات المزوّد عن استخدام شاذ في نافذة التعرض، ووثّق زمن الالتزام والدفع والاكتشاف والتدوير؛ فهذا التوثيق هو ما سيطلبه أي تدقيق أمني لاحق.",
      "تنظيف التاريخ بعد التدوير هدفه تقليل سطح التعرض المستقبلي لا استرجاع الماضي، وأداته الحديثة `git filter-repo`: يعيد كتابة كل التزام مبدّلًا محتواه وفق قاعدة — حذف ملف من كل التاريخ، أو استبدال نص سرّ بسلسلة إزالة — فينتج بصمات جديدة لكل التزام لاحق لنقطة التعديل. عواقب يجب إدارتها بوعي: كل النسخ القديمة تصبح غير متوافقة ويجب أن تُحذف وتُنسخ من جديد، وإجبار الدفع (`force push`) يحتاج تجميدًا وتنسيقًا وإعلانًا للفريق، وطلبات السحب المفتوحة قد تنكسر، وعلى `GitHub` قد تبقى كائنات قديمة قابلة للوصول ببصمتها عبر واجهات معينة حتى يكنسها الخادم — سبب آخر لأن التدوير وحده هو الحماية الحقيقية. ولا تستخدم `filter-branch` القديم البطيء والخطير؛ `filter-repo` هو المعيار الحالي ويشترط نسخة جديدة نظيفة عمدًا حتى لا تدمر عملًا محليًا.",
      "وقائيًا، الطبقات متكاملة لا بديلة. ملف `.gitignore` يمنع تتبع ملفات لم تُلتزم بعد — ملف `.env` المحلي مثلًا — لكنه لا يحمي سرًا التُزم فعلًا ولا يزيل ملفًا متعقَّبًا أصلًا؛ وهم الحماية به شائع وخطير. مسح الأسرار (`secret scanning`) على `GitHub` يفحص التاريخ والدفعات بحثًا عن أنماط مزوّدين معروفين وينبّه أو يبلّغ المزوّد لإبطال تلقائي أحيانًا. ودفع الحماية (`push protection`) أقوى: يرفض الدفع المحتوي سرًا معروف النمط قبل أن يستقر في المستودع، فيحوّل الحادثة إلى رسالة خطأ تعليمية. وخطافات ما قبل الالتزام (`pre-commit hooks`) بأدوات مسح محلية تلتقط السرّ قبل أن يولد الالتزام أصلًا، لكنها قابلة للتجاوز بـ`--no-verify` فلا تكون حدًا أمنيًا وحيدًا. وفوق كل ذلك تصميم يقلل الأسرار أصلًا: متغيرات بيئة ومديرو أسرار، ومفاتيح قصيرة العمر ومقيدة النطاق، وملف `.env.example` بلا قيم حقيقية يوثّق الشكل لا المحتوى.",
      "التوقيع يعالج سؤالًا مختلفًا: ليس «هل تسرب سرّ؟» بل «هل هذا الالتزام فعلًا من صاحبه المدّعى؟». اسم المؤلف وبريده في `Git` نصوص حرة يكتبها أي شخص، فبلا توقيع يستطيع أي مساهم انتحال هوية زميل في التزام. التوقيع بـ`GPG` أو — وهو الأبسط حديثًا — بمفتاح `SSH` نفسه الذي تدفع به، يربط الالتزام أو الوسم (`tag`) تشفيريًا بمفتاح صاحبه، ويعرض `GitHub` شارة `Verified` حين يطابق المفتاح حسابًا معروفًا. الوسوم الموقّعة خاصة مهمة لإصدارات البرمجيات: وسم إصدار موقّع يثبت أن نقطة الإصدار اعتمدها صاحب المفتاح لا منتحل. فرض التوقيع عبر حماية الفرع قرار نضج: قيّم في مستودعات حساسة وسلاسل إمداد برمجية، وعبء إدارة مفاتيح وتجديدها في فريق صغير منخفض المخاطر قد يفوق قيمته — لكن القرار يجب أن يكون واعيًا موثقًا لا افتراضيًا مهملًا.",
    ],
    explanationEn: [
      "The moment a committed secret is discovered is a race, not a cosmetics session. If the repository is public, bots scan new pushes for known key patterns and harvest them within seconds to minutes, some exploiting cloud keys immediately for mining or creating resources on your account. If it is private, the secret still sits in every clone on every developer machine, every CI system and every backup. Hence the order is sacred: **revoke and rotate the secret at the provider first**—delete the leaked key, issue a replacement, update legitimate systems—because that step alone renders stolen copies worthless wherever they are. Every minute spent cleaning history before rotation is a minute of a working secret in a stranger's hands. After rotation, audit the provider's logs for anomalous use during the exposure window, and document commit, push, discovery and rotation times; that documentation is what any later security audit will ask for.",
      "Cleaning history after rotation aims to reduce future exposure surface, not to retrieve the past, and its modern tool is git filter-repo: it rewrites every commit transforming content by a rule—deleting a file from all history, or replacing a secret string with a removal marker—producing new SHAs for every commit after the edit point. Consequences to manage deliberately: all old clones become incompatible and must be deleted and re-cloned, the force push needs a freeze, coordination and team announcement, open pull requests may break, and on GitHub old objects may remain reachable by SHA through certain interfaces until the server sweeps them—another reason rotation alone is the real protection. Do not use the old slow and dangerous filter-branch; filter-repo is the current standard and deliberately requires a fresh clean clone so you do not destroy local work.",
      "Preventively, the layers complement rather than replace each other. .gitignore prevents tracking files not yet committed—a local .env, say—but protects no already-committed secret and removes no already-tracked file; the illusion of protection from it is common and dangerous. Secret scanning on GitHub examines history and pushes for known provider patterns and alerts, sometimes notifying the provider for automatic revocation. Push protection is stronger: it rejects a push containing a known-pattern secret before it settles in the repository, turning the incident into an educational error message. Pre-commit hooks with local scanning tools catch the secret before the commit is even born, but they are bypassable with --no-verify so they cannot be the sole security boundary. Above all sits design that reduces secrets themselves: environment variables and secret managers, short-lived scoped keys, and a .env.example with no real values documenting shape, not content.",
      "Signing treats a different question: not 'did a secret leak?' but 'is this commit really from its claimed author?'. Author name and email in Git are free text anyone can write, so without signing any contributor can impersonate a teammate in a commit. Signing with GPG or—simpler today—with the same SSH key you push with, cryptographically binds the commit or tag to its owner's key, and GitHub shows a Verified badge when the key matches a known account. Signed tags matter especially for software releases: a signed release tag proves the release point was approved by the key owner, not an impersonator. Requiring signing via branch protection is a maturity decision: valuable in sensitive repositories and software supply chains, while key management and renewal burden in a small low-risk team may exceed its value—but the decision should be deliberate and documented, not a neglected default.",
    ],
    sections: [
      {
        title: {
          ar: "الاستجابة مرتبة: تدوير، فحص إساءة، ثم إعادة كتابة بـ`filter-repo`",
          en: "The ordered response: rotate, audit abuse, then rewrite with filter-repo",
        },
        paragraphs: {
          ar: [
            "اكتب خطة الاستجابة قبل الحادثة لا أثناءها، وعلّقها حيث يجدها المناوب. الخطوات: أبطل السرّ عند المزوّد وأصدر بديلًا وحدّث الأنظمة الشرعية عبر مدير الأسرار لا عبر التزام جديد؛ افحص سجلات استخدام المزوّد من زمن أول دفع حتى التدوير بحثًا عن عناوين أو عمليات شاذة ووثّقها؛ أعلن تجميد دفع قصيرًا للفريق؛ أعد كتابة التاريخ في نسخة جديدة نظيفة بـ`filter-repo`؛ أجبر الدفع للفروع والوسوم المتأثرة؛ واطلب من الجميع حذف نسخهم القديمة والنسخ من جديد، لأن نسخة قديمة واحدة تدفع لاحقًا قد تعيد السرّ إلى التاريخ المنظّف. وأخيرًا راجع كيف دخل السرّ أصلًا وأغلق الباب: دفع حماية، أو خطاف مسح، أو إزالة الحاجة للسرّ الطويل العمر.",
            "أمر `filter-repo` نفسه بسيط؛ إدارته هي الصعبة. خيار `--path` مع `--invert-paths` يحذف ملفًا من كل التاريخ، وخيار `--replace-text` يستبدل سلاسل سرّية محددة في كل المحتويات. الأداة ترفض العمل في نسخة غير جديدة حمايةً لك، وتزيل مرجع الخادم افتراضيًا حتى لا تدفع بالخطأ قبل المراجعة. بعد الكتابة افحص النتيجة بحثًا عن بقايا السرّ في كل الفروع قبل إجبار الدفع، وتذكّر أن بصمات كل الالتزامات اللاحقة تغيرت فستنكسر روابط ومراجع خارجية إليها — ثمن مقبول مقابل إزالة سرّ، لكنه سبب إضافي لأن الوقاية أرخص دائمًا.",
          ],
          en: [
            "Write the response plan before the incident, not during it, and post it where the on-call finds it. The steps: revoke the secret at the provider, issue a replacement, and update legitimate systems via the secret manager, not via a new commit; audit the provider's usage logs from first push until rotation for anomalous addresses or operations and document them; announce a short push freeze to the team; rewrite history in a fresh clean clone with filter-repo; force-push affected branches and tags; and ask everyone to delete old clones and re-clone, because one old clone pushing later can reintroduce the secret into cleaned history. Finally review how the secret entered at all and close that door: push protection, a scanning hook, or removing the need for a long-lived secret.",
            "The filter-repo command itself is simple; managing it is the hard part. --path with --invert-paths deletes a file from all history, and --replace-text replaces specific secret strings in all contents. The tool refuses to run in a non-fresh clone to protect you, and removes the server remote by default so you do not push by mistake before review. After rewriting, scan the result for secret remnants across all branches before force-pushing, and remember every later commit's SHA changed, breaking external links and references to them—an acceptable price for removing a secret, but one more reason prevention is always cheaper.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# خطوة 0 (قبل أي أمر Git): أبطل + دوّر عند المزود،
# حدّث الأنظمة الشرعية عبر مدير الأسرار، دقّق سجلات الاستخدام.

# خطوة 1: استنساخ جديد مخصص لإعادة الكتابة.
git clone https://github.com/acme/app.git app-cleanup
cd app-cleanup

# خطوة 2a: أزل ملفًا مسربًا من كل السجل.
git filter-repo --path config/secrets.env --invert-paths

# خطوة 2b: أو استبدل سلاسل سرية في كل مكان.
# replacements.txt يحتوي أسطرًا مثل: AKIA-EXAMPLE==>***REMOVED***
git filter-repo --replace-text replacements.txt

# خطوة 3: تحقق لا بقايا تنجو في أي فرع.
git log --all -p -S "AKIA-EXAMPLE" --oneline

# خطوة 4: دفع قسري منسق أثناء التجميد المعلن.
git remote add origin https://github.com/acme/app.git
git push --force --all origin
git push --force --tags origin
# خطوة 5: الفريق كله يحذف الاستنساخات القديمة ويعيد الاستنساخ.`,
          explanation: {
            ar: "التدوير قبل أي أمر `Git`، ثم إعادة كتابة في نسخة نظيفة، وتحقق من غياب البقايا، وإجبار دفع منسق، وإبطال النسخ القديمة كلها.",
            en: "Rotation before any Git command, then rewriting in a clean clone, verifying no remnants, a coordinated force-push, and invalidating all old clones.",
          },
          expectedOutput:
            "The secret string no longer appears in git log --all -p search; history SHAs changed; team re-clones the cleaned repository.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: التنظيف دون تدوير تجميل خطير",
            en: "Security: cleanup without rotation is dangerous cosmetics",
          },
          body: {
            ar: "إعادة كتابة التاريخ لا تسترجع نسخًا التُقطت ولا كائنات معلّقة عند الآخرين. إن بقي السرّ عاملًا بعد التنظيف فأنت أخفيت الدليل وتركت الباب مفتوحًا. دوِّر أولًا دائمًا، ونظّف ثانيًا، ووثّق الاثنين.",
            en: "Rewriting history retrieves neither harvested copies nor dangling objects at others. If the secret still works after cleanup, you hid the evidence and left the door open. Always rotate first, clean second, and document both.",
          },
        },
      },
      {
        title: {
          ar: "طبقات الوقاية: `.gitignore` والمسح ودفع الحماية والخطافات",
          en: "Prevention layers: .gitignore, scanning, push protection and hooks",
        },
        paragraphs: {
          ar: [
            "ابدأ بتصميم يقلل الأسرار: لا مفاتيح طويلة العمر في ملفات المشروع، بل متغيرات بيئة محليًا ومدير أسرار في الإنتاج، وملف `.env.example` يوثّق أسماء المتغيرات بقيم وهمية واضحة، و`.gitignore` يغطي `.env` وملفات المفاتيح الخاصة وأنماط بيانات الاعتماد. لكن افهم حدّ `.gitignore` بدقة: هو يمنع تتبع الجديد فقط؛ ملف متعقَّب أصلًا يستمر تتبعه رغم إضافته للتجاهل حتى تزيله من الفهرس، وسرّ التُزم ودُفع لا يعالجه أي سطر تجاهل. كثير من الحوادث تبدأ بزميل أضاف `.env` إلى `.gitignore` بعد التزامه وظن أن الأمر انتهى.",
            "فوق التصميم تأتي شبكات الالتقاط. فعّل مسح الأسرار ودفع الحماية في إعدادات المستودع على `GitHub` حيث يتوافران، فيُرفض الدفع المحتوي نمط سرّ معروفًا برسالة تشرح الموضع وكيفية الإصلاح، ويتحول الخطأ البشري إلى درس فوري بدل حادثة. ومحليًا أضف خطاف ما قبل التزام يمسح المحتوى المجهّز بأنماط أسرار، مع إدراك أنه قابل للتجاوز فهو طبقة تعليم وسرعة لا حد أمني. والدرس السادس من هذه الوحدة يبني الخطافات والأتمتة بعمق؛ هنا يكفي أن تعرف موضع كل طبقة: تصميم يقلل، وتجاهل يمنع التتبع، وخطاف يلتقط مبكرًا، ودفع حماية يرفض عند الباب، ومسح يراقب ما تسلل رغم كل ذلك.",
          ],
          en: [
            "Start with design that reduces secrets: no long-lived keys in project files, but environment variables locally and a secret manager in production, a .env.example documenting variable names with clearly fake values, and .gitignore covering .env, private key files and credential patterns. But understand .gitignore's limit precisely: it prevents tracking the new only; an already-tracked file keeps being tracked despite being added to ignore until you remove it from the index, and a secret committed and pushed is treated by no ignore line. Many incidents begin with a teammate adding .env to .gitignore after committing it and thinking the matter ended.",
            "Above design come the catching nets. Enable secret scanning and push protection in the repository settings on GitHub where available, so a push containing a known secret pattern is rejected with a message explaining the location and fix, turning human error into an instant lesson instead of an incident. Locally add a pre-commit hook scanning staged content for secret patterns, knowing it is bypassable so it is a teaching and speed layer, not a security boundary. Lesson six of this unit builds hooks and automation in depth; here it suffices to know each layer's place: design reduces, ignore prevents tracking, a hook catches early, push protection rejects at the door, and scanning watches whatever slipped through despite all that.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# .gitignore: امنع تتبع ملفات سرية جديدة.
cat >> .gitignore <<'IGNORE'
.env
.env.*
!.env.example
*.pem
*.key
credentials*.json
IGNORE

# .env.example: وثّق الشكل، أبدًا قيمًا حقيقية.
cat > .env.example <<'EXAMPLE'
DATABASE_URL=postgres://user:password@localhost:5432/app
API_KEY=replace-with-your-own-key
EXAMPLE

# إن كان ملف سري متتبعًا أصلًا، التجاهل وحده لا يفعل شيئًا:
git rm --cached .env        # أوقف التتبع، احتفظ بالملف المحلي
git commit -m "chore: stop tracking .env"
# ملاحظة: إن دُفع أبدًا، هذا لا يكفي:
# دوّر السر وأعد كتابة السجل (القسم السابق).`,
          explanation: {
            ar: "التجاهل يمنع تتبع الجديد، والمثال يوثّق الشكل بقيم وهمية، وإزالة التتبع لا تعالج سرًا دُفع فعلًا بل يلزم التدوير وإعادة الكتابة.",
            en: "Ignore prevents tracking the new, the example documents shape with fake values, and untracking does not treat an already-pushed secret—rotation and rewriting are required.",
          },
          expectedOutput:
            ".env no longer appears in git status; .env.example is tracked; the team understands a pushed secret still needs rotation.",
        },
        table: {
          title: {
            ar: "جدول مقارنة: طبقات وقاية الأسرار وحدودها",
            en: "Comparison table: secret-prevention layers and their limits",
          },
          headers: {
            ar: ["الطبقة", "متى تلتقط؟", "قابلة للتجاوز؟", "حدّها الصادق"],
            en: [
              "Layer",
              "When does it catch?",
              "Bypassable?",
              "Its honest limit",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تصميم بلا أسرار طويلة العمر",
                "قبل وجود السرّ أصلًا",
                "لا ينطبق",
                "يحتاج بنية مدير أسرار وانضباطًا",
              ],
              cellsEn: [
                "Design without long-lived secrets",
                "Before the secret exists",
                "Not applicable",
                "Needs secret-manager infrastructure and discipline",
              ],
            },
            {
              cellsAr: [
                "`.gitignore`",
                "قبل تتبع ملف جديد",
                "نعم، بـ`git add -f`",
                "لا يحمي ملتزمًا ولا متعقَّبًا أصلًا",
              ],
              cellsEn: [
                ".gitignore",
                "Before tracking a new file",
                "Yes, with git add -f",
                "Protects neither committed nor already-tracked files",
              ],
            },
            {
              cellsAr: [
                "خطاف ما قبل الالتزام",
                "قبل ولادة الالتزام محليًا",
                "نعم، بـ`--no-verify`",
                "تعليم وسرعة لا حد أمني",
              ],
              cellsEn: [
                "Pre-commit hook",
                "Before the commit is born locally",
                "Yes, with --no-verify",
                "Teaching and speed, not a security boundary",
              ],
            },
            {
              cellsAr: [
                "دفع الحماية على `GitHub`",
                "عند الدفع قبل الاستقرار",
                "باستثناءات مدارة فقط",
                "أنماط معروفة للمزوّدين أساسًا",
              ],
              cellsEn: [
                "GitHub push protection",
                "At push, before settling",
                "Only via managed exceptions",
                "Mainly known provider patterns",
              ],
            },
            {
              cellsAr: [
                "مسح الأسرار على `GitHub`",
                "بعد الوصول، في التاريخ كله",
                "لا، مراقبة مستمرة",
                "تنبيه بعد التعرض لا منع قبله",
              ],
              cellsEn: [
                "GitHub secret scanning",
                "After arrival, across all history",
                "No, continuous monitoring",
                "Alerts after exposure, not prevention before it",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `.gitignore` بعد الالتزام وهم حماية",
            en: "Warning: .gitignore after committing is a protection illusion",
          },
          body: {
            ar: "إضافة ملف سرّي ملتزم إلى `.gitignore` لا تزيله من التاريخ ولا من النسخ ولا توقف تتبعه حتى. إن دُفع السرّ فالاستجابة هي التدوير وإعادة الكتابة، وإن لم يُدفع فإزالة التتبع وفحص التاريخ المحلي قبل أي دفع.",
            en: "Adding a committed secret file to .gitignore removes it neither from history nor clones, nor even stops its tracking. If the secret was pushed, the response is rotation and rewriting; if not pushed, untrack it and inspect local history before any push.",
          },
        },
      },
      {
        title: {
          ar: "الالتزامات والوسوم الموقّعة وشارة `Verified`",
          en: "Signed commits and tags and the Verified badge",
        },
        paragraphs: {
          ar: [
            "التوقيع بمفتاح `SSH` هو الطريق الأبسط اليوم لأن مفتاح الدفع نفسه يصبح مفتاح توقيع: تخبر `Git` أن صيغة التوقيع `ssh` وأين مفتاحك العام، وتفعّل توقيع الالتزامات والوسوم افتراضيًا، ثم تضيف المفتاح العام إلى حساب `GitHub` بوصفه مفتاح توقيع أيضًا، فتظهر شارة `Verified` على التزاماتك. توقيع `GPG` أقدم وأوسع دعمًا خارج `GitHub` لكن إدارة مفاتيحه وانتهائها وتجديدها أثقل. أيهما اخترت، احمِ المفتاح الخاص بعبارة مرور ووكيل مفاتيح، ووثّق لفريقك خطوات الإعداد في دليل المساهمة حتى لا يصبح التوقيع امتياز خبير واحد.",
            "متى تفرضه؟ حماية الفرع على `GitHub` تستطيع اشتراط التزامات موقّعة للدمج في `main`، وهو قرار يليق بمستودعات حساسة ومكتبات واسعة الانتشار وسلاسل إمداد تُبنى عليها ثقة خارجية، خاصة مع وسوم إصدار موقّعة يتحقق منها المستهلكون. أما فرضه فجأة على فريق لم يُعدّ مفاتيحه فيعطّل الدمج ويولّد استثناءات تفرّغ القاعدة من معناها؛ فالتدرج الصحيح إعداد ووثائق ومهلة، ثم فرض. وتذكّر حدّ الشارة بصدق: `Verified` تثبت أن صاحب المفتاح وقّع، لا أن الشيفرة آمنة أو مراجعة؛ فهي طبقة هوية فوق المراجعة والاختبار لا بديل عنهما.",
          ],
          en: [
            "SSH-key signing is the simplest path today because the push key itself becomes the signing key: you tell Git the signature format is ssh and where your public key is, enable signing commits and tags by default, then add the public key to your GitHub account as a signing key too, and the Verified badge appears on your commits. GPG signing is older and more widely supported beyond GitHub, but its key management, expiry and renewal are heavier. Whichever you choose, protect the private key with a passphrase and key agent, and document setup steps for your team in the contribution guide so signing does not become one expert's privilege.",
            "When do you require it? Branch protection on GitHub can require signed commits to merge into main, a decision fitting sensitive repositories, widely distributed libraries and supply chains external trust builds on, especially with signed release tags consumers verify. But suddenly requiring it of a team that has not set up keys blocks merging and breeds exceptions emptying the rule of meaning; the correct ramp is setup, documentation and a grace period, then enforcement. And remember the badge's limit honestly: Verified proves the key owner signed, not that the code is safe or reviewed; it is an identity layer above review and testing, not a substitute for them.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# وقّع بمفتاح SSH الذي تدفع به أصلًا.
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true
git config --global tag.gpgsign true

# أضف نفس المفتاح العام لـGitHub كمفتاح *توقيع*
# (Settings -> SSH and GPG keys -> New SSH key -> Signing Key).

git commit -m "feat: signed by default now"
git log --show-signature -1

# وسم إصدار موقّع: المستهلكون يستطيعون التحقق ممن وافق عليه.
git tag -s v1.4.0 -m "Release 1.4.0"
git tag -v v1.4.0`,
          explanation: {
            ar: "صيغة توقيع `ssh` بالمفتاح العام نفسه، وتوقيع افتراضي للالتزامات والوسوم، وإضافة المفتاح إلى `GitHub` كمفتاح توقيع لإظهار شارة التحقق.",
            en: "SSH signature format with the same public key, default signing for commits and tags, and adding the key to GitHub as a signing key to show the Verified badge.",
          },
          expectedOutput:
            "git log --show-signature reports a good signature; GitHub shows the Verified badge; git tag -v verifies the release tag.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: درّج الفرض ولا تفاجئ الفريق",
            en: "Tip: ramp enforcement, do not surprise the team",
          },
          body: {
            ar: "أعلن التوقيع، ووثّق إعداده، وامنح مهلة، ثم فعّل اشتراطه في حماية الفرع. الفرض المفاجئ يعطّل الدمج ويدفع لاستثناءات دائمة، بينما التدرج يجعل الشارة عادة فريق لا عقبة.",
            en: "Announce signing, document its setup, give a grace period, then enable requiring it in branch protection. Sudden enforcement blocks merging and drives permanent exceptions, while ramping makes the badge a team habit, not an obstacle.",
          },
        },
      },
      {
        title: {
          ar: "أمن مستمر للحساب والمستودع: `Dependabot` وفحص الشيفرة والمصادقة الثنائية",
          en: "Continuous account and repository security: Dependabot, code scanning and two-factor authentication",
        },
        paragraphs: {
          ar: [
            "حماية الأسرار تمنع تسرّب مفاتيحك، لكن ثغرات تبعياتك تدخل من باب آخر: مكتبة تعتمدها تُكتشف فيها ثغرة بعد أن ثبتّها، فتصبح نسختك المثبتة هي الخطر. أداة `GitHub` لهذا هي `Dependabot` بثلاث طبقات متميزة: تنبيهات (`Alerts`) تخبرك أن تبعية مثبتة عندك صارت معروفة الثغرة، وتحديثات أمنية (`Security Updates`) تفتح طلب سحب يرفع التبعية لإصدار مصلّح، وتحديثات إصدارات (`Version Updates`) مجدولة تبقي تبعياتك حديثة قبل أن تتراكم قفزات كبيرة مخيفة. اضبط الأخيرة بملف `.github/dependabot.yml` أسبوعيًا مع تجميع التحديثات الصغيرة في طلب واحد، ومرّر طلباتها عبر فحوصك ومراجعتك كأي طلب — الدمج الآلي الأعمى لتحديث تبعية قد يكسر سلوكًا أو يدخل نسخة مخترقة، فالأتمتة تقترح والفحص والإنسان يقرران. وفرز التنبيهات بشدة الثغرة وقابلية استغلالها في سياقك، لا بعددها الخام.",
            "وطبقتان تكملان الدفاع. فحص الشيفرة (`Code Scanning`) بأداة `CodeQL` يحلل شيفرتك نفسها بحثًا عن أنماط ثغرات معروفة كحقن الاستعلامات وتسريب البيانات، ويعرض النتائج تنبيهات في تبويب الأمان تفرزها وتصلّحها أو ترفضها بتعليل موثق؛ فعّل الإعداد الافتراضي أولًا إن دعمته لغتك. ثم أمن الحساب نفسه، وهو الحلقة التي إن سقطت سقطت كل الحمايات لأن المهاجم يصبح أنت: مصادقة ثنائية (`Two-Factor Authentication`) بتطبيق مصادقة أو مفتاح مرور (`Passkey`) على كل حساب، ورموز استرداد محفوظة خارج الجهاز، واشتراطها على مستوى المنظمة كلها لا تركها لذوق كل عضو. راجع دوريًا الجلسات والمفاتيح والرموز الممنوحة لتطبيقات خارجية، واحذف ما لا تعرفه؛ فحماية فرع لا تنفع إن كان مفتاح الدخول نفسه مسروقًا.",
          ],
          en: [
            "Secret protection stops your keys leaking, but dependency vulnerabilities enter through another door: a library you depend on is found vulnerable after you pinned it, so your pinned version becomes the risk. GitHub's tool for this is Dependabot in three distinct layers: alerts telling you a pinned dependency is now known-vulnerable, security updates opening a pull request raising it to a patched release, and scheduled version updates keeping dependencies current before frightening large jumps accumulate. Configure the last with a .github/dependabot.yml file weekly, grouping small updates into one request, and pass its requests through your checks and review like any request—blind auto-merging a dependency update can break behavior or admit a compromised version, so automation proposes and checks plus humans decide. Triage alerts by vulnerability severity and exploitability in your context, not by raw count.",
            "Two layers complete the defense. Code scanning with CodeQL analyzes your own code for known vulnerability patterns such as query injection and data leakage, presenting results as alerts in the security tab that you triage and fix or dismiss with documented reasoning; enable the default setup first if your language is supported. Then account security itself, the link whose fall drops every protection because the attacker becomes you: two-factor authentication with an authenticator app or passkey on every account, recovery codes stored off-device, and requiring it organization-wide rather than leaving it to each member's taste. Periodically review sessions, keys and tokens granted to external apps and delete what you do not recognize; branch protection is useless if the entry key itself is stolen.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
    open-pull-requests-limit: 5
    groups:
      minor-and-patch:
        update-types: [minor, patch]`,
          explanation: {
            ar: "(1) التعليق يوضح مكان الملف: مجلد `.github` في جذر المستودع، وبدون هذا المكان لا تقرأه الأداة. (2) `version: 2` صيغة إعدادات `Dependabot` الحالية. (3) `updates:` قائمة أنظمة الحزم المراقبة، ولكل نظام مدخل. (4) `package-ecosystem: npm` يراقب تبعيات `npm`؛ أضف مدخلًا لكل نظام آخر في مستودعك كإجراءات `GitHub` نفسها. (5) `directory: /` مكان ملف التبعيات في الجذر، وفي مستودع أحادي كبير تشير لكل مجلد حزمة. (6) `schedule: weekly` يفحص أسبوعيًا، إيقاع يوازن الحداثة وضجيج الطلبات. (7) `open-pull-requests-limit: 5` سقف طلبات مفتوحة معًا حتى لا تغرق المراجعة. (8) `groups` يجمع التحديثات الصغيرة والتصحيحية في طلب واحد يفحص ويراجع مرة، وتبقى القفزات الكبيرة طلبات منفصلة لأنها قد تكسر واجهات.",
            en: "(1) The comment shows the file location: the .github folder at the repository root; anywhere else the tool does not read it. (2) version: 2 is the current Dependabot configuration format. (3) updates: lists the watched package ecosystems, one entry each. (4) package-ecosystem: npm watches npm dependencies; add an entry for every other ecosystem in your repository, including GitHub Actions themselves. (5) directory: / is where the dependency file lives at the root; in a large monorepo you point at each package folder. (6) schedule: weekly checks weekly, a rhythm balancing freshness against request noise. (7) open-pull-requests-limit: 5 caps simultaneously open requests so review is not flooded. (8) groups bundles minor and patch updates into one request checked and reviewed once, while major jumps stay separate requests because they may break interfaces.",
          },
          expectedOutput:
            "Dependabot opens a grouped pull request titled 'Bump the minor-and-patch group' with your CI checks running on it, ready for review like any other request.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: فعّل التنبيهات أولًا ثم حدّث، ولا تدمج تحديثًا أعمى",
            en: "Security: enable alerts first, then update, and never merge an update blind",
          },
          body: {
            ar: "ابدأ بتنبيهات الثغرات وفرزها، ثم التحديثات الأمنية، ثم المجدولة. وكل طلب تحديث يمر بفحوصك وقراءة سجل تغييرات الإصدار، خاصة القفزات الكبيرة؛ فالتبعية المحدثة بسرعة بلا فحص قد تكون الخطر الجديد نفسه.",
            en: "Start with vulnerability alerts and triage, then security updates, then scheduled ones. Every update request passes your checks and a reading of the release changelog, especially major jumps; a dependency updated fast without checking may itself be the new risk.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تنظيف التاريخ قبل تدوير السرّ",
          en: "Cleaning history before rotating the secret",
        },
        body: {
          ar: "أخطر ترتيب ممكن: ساعات إعادة كتابة بينما السرّ عامل في نسخ ملتقطة. الإبطال والتدوير عند المزوّد أول خطوة دائمًا، والتنظيف بعده لتقليل التعرض المستقبلي فقط.",
          en: "The most dangerous possible order: hours of rewriting while the secret works in harvested copies. Revocation and rotation at the provider are always step one; cleanup follows to reduce future exposure only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسخة قديمة واحدة تعيد السرّ بعد التنظيف",
          en: "One old clone reintroduces the secret after cleanup",
        },
        body: {
          ar: "بعد إعادة الكتابة وإجبار الدفع، أي نسخة قديمة تدفع أو تدمج لاحقًا قد تعيد الالتزامات الملوثة إلى التاريخ المنظّف. إبطال النسخ القديمة والنسخ من جديد جزء إلزامي من الاستجابة لا خطوة اختيارية.",
          en: "After rewriting and force-pushing, any old clone pushing or merging later can return the tainted commits to cleaned history. Invalidating old clones and re-cloning is a mandatory part of the response, not an optional step.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اعتبار شارة `Verified` شهادة سلامة شيفرة",
          en: "Treating the Verified badge as a code-safety certificate",
        },
        body: {
          ar: "الشارة تثبت هوية الموقّع تشفيريًا فقط؛ شيفرة موقّعة قد تكون خاطئة أو خبيثة من صاحب مفتاح مخترق. المراجعة والاختبار ومسح الأسرار طبقات مستقلة لا يغني التوقيع عن أي منها.",
          en: "The badge proves the signer's identity cryptographically only; signed code can still be wrong or malicious from a compromised key owner. Review, testing and secret scanning are independent layers signing replaces none of.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محاكاة حادثة تسرب كاملة في مستودع تجريبي",
          en: "Exercise 1: a full leak-incident simulation in a practice repository",
        },
        prompt: {
          ar: "في مستودع تجريبي خاص، التزم بسرّ وهمي واضح الاصطناع وادفعه، ثم نفّذ الاستجابة كاملة بترتيبها الموثق: تدوير وهمي موثق، إعادة كتابة بـ`filter-repo`، إجبار دفع، تحقق من غياب السرّ من كل التاريخ، وخطة إبطال نسخ قديمة.",
          en: "In a private practice repository, commit and push a clearly fake secret, then execute the full response in documented order: documented mock rotation, filter-repo rewrite, force-push, verification the secret is absent from all history, and an old-clone invalidation plan.",
        },
        requirements: {
          ar: [
            "سرّ وهمي صريح لا يشبه أي مفتاح حقيقي، ومستودع خاص لا عام أبدًا.",
            "سجل حادثة بزمن الالتزام والدفع والاكتشاف والتدوير وإعادة الكتابة.",
            "تحقق بحثي في كل الفروع والتاريخ أن السلسلة الوهمية اختفت، مع ذكر حدود هذا التحقق بصدق.",
          ],
          en: [
            "A clearly fake secret resembling no real key, and a private repository, never public.",
            "An incident log with commit, push, discovery, rotation and rewrite times.",
            "Search verification across all branches and history that the fake string vanished, honestly stating this verification's limits.",
          ],
        },
        hint: {
          ar: "عامل المحاكاة كحادثة حقيقية بترتيبها لا بأدواتها فقط؛ قيمة التمرين في العضلة التنظيمية: تدوير أولًا ثم تنظيف ثم إبطال نسخ.",
          en: "Treat the simulation as a real incident in its ordering, not just its tools; the exercise's value is the organizational muscle: rotate first, then clean, then invalidate clones.",
        },
        solution: {
          language: "bash",
          code: `# مستودع تدريب فقط، سر مزيف بوضوح.
echo "API_KEY=FAKE-EXAMPLE-SECRET-12345" > config.env
git add config.env && git commit -m "oops: config"
git push

# سجل حادث: أوقات التزام/دفع/اكتشاف مسجلة.
# تدوير وهمي: مفتاح مزود أُبطل، بديل أُصدر،
# أنظمة شرعية حُدّثت عبر مدير أسرار. ثم تنظيف:

git clone <practice-repo-url> cleanup && cd cleanup
echo "FAKE-EXAMPLE-SECRET-12345==>***REMOVED***" > replacements.txt
git filter-repo --replace-text replacements.txt
git log --all -p -S "FAKE-EXAMPLE-SECRET" --oneline   # يجب أن يكون فارغًا
git remote add origin <practice-repo-url>
git push --force --all origin
# فريق: احذف الاستنساخات القديمة، أعد الاستنساخ. فعّل حماية الدفع.`,
          explanation: {
            ar: "محاكاة مرتبة كالحادثة الحقيقية: تدوير موثق أولًا، ثم إعادة كتابة وتحقق بحثي وإجبار دفع وإبطال نسخ وتفعيل دفع الحماية وقائيًا.",
            en: "A simulation ordered like a real incident: documented rotation first, then rewriting, search verification, force-push, clone invalidation, and enabling push protection preventively.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: توقيع التزاماتك ووسم إصدار بشارة تحقق",
          en: "Exercise 2: sign your commits and a release tag with a Verified badge",
        },
        prompt: {
          ar: "هيّئ توقيع `SSH` في بيئتك، وأضف مفتاحك إلى `GitHub` كمفتاح توقيع، وادفع التزامًا موقّعًا ووسم إصدار موقّعًا إلى مستودع تجريبي، وتحقق من الشارة ومن التوقيع محليًا، ووثّق خطوات الإعداد لفريقك.",
          en: "Configure SSH signing in your environment, add your key to GitHub as a signing key, push a signed commit and signed release tag to a practice repository, verify the badge and the signature locally, and document the setup steps for your team.",
        },
        requirements: {
          ar: [
            "توقيع افتراضي للالتزامات والوسوم لا توقيع يدوي منسي كل مرة.",
            "تحقق محلي بـ`git log --show-signature` و`git tag -v` وتوثيق نتيجتهما.",
            "دليل إعداد قصير بلا أي مفتاح خاص، يصلح لزميل جديد يتبعه وحده.",
          ],
          en: [
            "Default signing for commits and tags, not manual signing forgotten each time.",
            "Local verification via git log --show-signature and git tag -v with documented results.",
            "A short setup guide containing no private key, usable by a new teammate alone.",
          ],
        },
        hint: {
          ar: "المفتاح العام نفسه يضاف إلى `GitHub` مرتين بدورين مختلفين: مصادقة وتوقيع؛ نسيان دور التوقيع هو سبب غياب الشارة الأشهر.",
          en: "The same public key is added to GitHub twice in two roles: authentication and signing; forgetting the signing role is the commonest cause of a missing badge.",
        },
        solution: {
          language: "bash",
          code: `git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true
git config --global tag.gpgsign true
# GitHub: Settings -> SSH and GPG keys -> New SSH key،
# نوع مفتاح: Signing Key، الصق محتويات id_ed25519.pub.

echo "signed work" >> README.md
git add README.md && git commit -m "feat: signed commit"
git tag -s v0.1.0 -m "Practice release"
git push && git push origin v0.1.0

git log --show-signature -1   # توقيع سليم محليًا
git tag -v v0.1.0             # وسم إصدار موثّق
# على GitHub كلاهما يعرض شارة Verified.`,
          explanation: {
            ar: "توقيع افتراضي بمفتاح `SSH` ومفتاح توقيع مسجل على `GitHub` يمنحان شارة تحقق للالتزام والوسم، والتحقق المحلي يثبت السلسلة كاملة.",
            en: "Default SSH signing plus a signing key registered on GitHub grant Verified badges to commit and tag, and local verification proves the whole chain.",
          },
        },
      },
    ],
    takeawaysAr: [
      "دوِّر السرّ المسرب وأبطله عند المزوّد أولًا دائمًا؛ إعادة كتابة التاريخ بعده لتقليل التعرض لا لاسترجاع نسخ ملتقطة.",
      "`git filter-repo` يعيد كتابة التاريخ لحذف ملف أو استبدال سرّ، ويتطلب تجميدًا وإجبار دفع وإبطال كل النسخ القديمة.",
      "`.gitignore` يمنع تتبع الجديد فقط؛ دفع الحماية يرفض السرّ عند الباب، ومسح الأسرار يراقب التاريخ، والخطافات تلتقط مبكرًا قابلة للتجاوز.",
      "التوقيع بـ`SSH` أو `GPG` يربط الالتزام والوسم بهوية صاحبه وتظهر شارة `Verified`، دون أن يثبت سلامة الشيفرة.",
      "أقلل الأسرار بالتصميم: متغيرات بيئة ومدير أسرار ومفاتيح قصيرة مقيدة و`.env.example` بقيم وهمية.",
    ],
    takeawaysEn: [
      "Always revoke and rotate a leaked secret at the provider first; history rewriting follows to reduce exposure, not to retrieve harvested copies.",
      "git filter-repo rewrites history to delete a file or replace a secret, requiring a freeze, force-push, and invalidating all old clones.",
      ".gitignore only prevents tracking the new; push protection rejects secrets at the door, secret scanning watches history, and hooks catch early but are bypassable.",
      "SSH or GPG signing binds commit and tag to their owner's identity with a Verified badge, without proving code safety.",
      "Reduce secrets by design: environment variables, a secret manager, short scoped keys, and a .env.example with fake values.",
    ],
    glossary: [
      {
        term: "Secret rotation",
        definition: {
          ar: "تدوير السرّ: إبطال المفتاح المسرب وإصدار بديل وتحديث الأنظمة الشرعية، وهو الخطوة الأولى في أي استجابة تسرب.",
          en: "Secret rotation: revoking the leaked key, issuing a replacement and updating legitimate systems—the first step in any leak response.",
        },
      },
      {
        term: "git filter-repo",
        definition: {
          ar: "أداة إعادة كتابة تاريخ حديثة لحذف ملفات أو استبدال سلاسل من كل الالتزامات، بديلة عن `filter-branch` القديم.",
          en: "The modern history-rewriting tool for deleting files or replacing strings across all commits, replacing the old filter-branch.",
        },
      },
      {
        term: "Push protection",
        definition: {
          ar: "دفع الحماية: رفض `GitHub` دفعًا يحتوي نمط سرّ معروفًا قبل استقراره في المستودع، فيتحول الخطأ إلى درس فوري.",
          en: "Push protection: GitHub rejecting a push containing a known secret pattern before it settles in the repository, turning error into an instant lesson.",
        },
      },
      {
        term: "Secret scanning",
        definition: {
          ar: "مسح الأسرار: فحص مستمر لتاريخ المستودع ودفعاته بحثًا عن أنماط مفاتيح معروفة مع تنبيه وإبطال محتمل عند المزوّد.",
          en: "Secret scanning: continuous examination of repository history and pushes for known key patterns, with alerts and possible provider revocation.",
        },
      },
      {
        term: "Signed commit",
        definition: {
          ar: "التزام موقّع: التزام مربوط تشفيريًا بمفتاح `SSH` أو `GPG` لصاحبه، يعرض `GitHub` له شارة `Verified` عند مطابقة المفتاح.",
          en: "Signed commit: a commit cryptographically bound to its owner's SSH or GPG key, shown a Verified badge on GitHub when the key matches.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-security-secrets-signing-demo.js
// يحاكي ماسح أسرار: كشف أنماط عبر أسطر مجهزة،
// زائد ترتيب استجابة التدوير أولًا كآلة حالات.

const patterns = [
  { name: "AWS access key", regex: /AKIA[0-9A-Z]{16}/ },
  { name: "Generic API key assignment", regex: /api[_-]?key\\s*=\\s*["'][^"']{12,}["']/i },
  { name: "Private key block", regex: /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/ },
  { name: "Password in URL", regex: /:\\/\\/[^:\\/\\s]+:[^@\\/\\s]{6,}@/ },
];

function scan(lines) {
  const findings = [];
  lines.forEach((line, i) => {
    for (const p of patterns) {
      if (p.regex.test(line)) findings.push({ line: i + 1, kind: p.name });
    }
  });
  return findings;
}

const staged = [
  "const region = 'eu-west-1';",
  "const awsKey = 'AKIAIOSFODNN7EXAMPLE';",
  "const url = 'postgres://app:s3cretpass@db.internal:5432/app';",
  "const label = 'api key rotation policy';",
];

const findings = scan(staged);
console.log("Scanner findings:", findings.length);
findings.forEach((f) => console.log("  line " + f.line + ": " + f.kind));

// ترتيب استجابة: التدوير يجب أن يسبق تنظيف السجل.
const response = ["revoke-and-rotate", "audit-usage-logs", "rewrite-history", "force-push", "invalidate-clones"];
const rotateIdx = response.indexOf("revoke-and-rotate");
const rewriteIdx = response.indexOf("rewrite-history");
console.log("Rotate before rewrite:", rotateIdx < rewriteIdx);
console.log("Lesson: a cleaned history with a live secret is cosmetics.");`,
    quiz: [
      {
        questionAr:
          "اكتشفت مفتاح سحابة ملتزمًا ومدفوعًا إلى مستودع عام قبل ساعة. ما أول إجراء؟",
        questionEn:
          "You discover a cloud key committed and pushed to a public repository an hour ago. What is the first action?",
        optionsAr: [
          "إعادة كتابة التاريخ بـ`filter-repo` فورًا قبل أي شيء",
          "حذف الملف في التزام جديد ودفعه بسرعة",
          "إبطال المفتاح وتدويره عند المزوّد فورًا واعتباره محترقًا، ثم فحص إساءة الاستخدام وتنظيف التاريخ",
          "جعل المستودع خاصًا وانتظار أن ينسى الجميع",
        ],
        optionsEn: [
          "Rewrite history with filter-repo immediately before anything",
          "Delete the file in a new commit and push quickly",
          "Revoke and rotate the key at the provider immediately, consider it burned, then audit abuse and clean history",
          "Make the repository private and wait for everyone to forget",
        ],
        answer: 2,
        explanationAr:
          "روبوتات المسح تلتقط مفاتيح المستودعات العامة في دقائق، والنسخ المسروقة لا تسترجعها إعادة الكتابة. التدوير وحده يجعل السرّ عديم القيمة أينما كان، ثم يأتي التنظيف.",
        explanationEn:
          "Scanning bots harvest public-repository keys within minutes, and rewriting retrieves no stolen copies. Rotation alone renders the secret worthless wherever it is; cleanup follows.",
      },
      {
        questionAr:
          "زميل أضاف `.env` إلى `.gitignore` بعد أن كان ملتزمًا ومدفوعًا، وقال إن المشكلة حُلّت. ما التقييم؟",
        questionEn:
          "A teammate added .env to .gitignore after it was committed and pushed, saying the problem is solved. What is the assessment?",
        optionsAr: [
          "صحيح؛ التجاهل يزيل الملف من التاريخ والنسخ",
          "صحيح جزئيًا؛ يكفي أيضًا حذف الملف محليًا",
          "يحتاج فقط إلى `git rm --cached` وينتهي الأمر",
          "خطأ خطير؛ التجاهل لا يمس ملتزمًا مدفوعًا، والسرّ يجب أن يُدوَّر ويُعاد كتابة التاريخ وتُبطل النسخ القديمة",
        ],
        optionsEn: [
          "Correct; ignore removes the file from history and clones",
          "Partly correct; deleting the file locally too suffices",
          "It only needs git rm --cached and the matter ends",
          "Dangerously wrong; ignore touches no committed pushed file, and the secret must be rotated, history rewritten, and old clones invalidated",
        ],
        answer: 3,
        explanationAr:
          "`.gitignore` يمنع تتبع الجديد فقط. سرّ مدفوع يعيش في التاريخ وكل نسخة، فالاستجابة الكاملة تدوير وإعادة كتابة وإبطال نسخ، لا سطر تجاهل.",
        explanationEn:
          ".gitignore only prevents tracking the new. A pushed secret lives in history and every clone, so the full response is rotation, rewriting and clone invalidation—not an ignore line.",
      },
      {
        questionAr:
          "أي طبقة ترفض دفعًا يحتوي سرًا معروف النمط قبل أن يستقر في المستودع على `GitHub`؟",
        questionEn:
          "Which layer rejects a push containing a known-pattern secret before it settles in the repository on GitHub?",
        optionsAr: [
          "دفع الحماية (`push protection`)",
          "`.gitignore` في جذر المشروع",
          "شارة `Verified` على الالتزامات",
          "الخروج المتفرق لمجلدات الأسرار",
        ],
        optionsEn: [
          "Push protection",
          ".gitignore at the project root",
          "The Verified badge on commits",
          "Sparse checkout of secret folders",
        ],
        answer: 0,
        explanationAr:
          "دفع الحماية يفحص الدفع عند الباب ويرفضه برسالة تعليمية قبل الاستقرار. التجاهل محلي وقابل للتجاوز، والشارة هوية لا مسح، والخروج المتفرق راحة لا أمن.",
        explanationEn:
          "Push protection examines the push at the door and rejects it with an educational message before settling. Ignore is local and bypassable, the badge is identity not scanning, and sparse checkout is convenience not security.",
      },
      {
        questionAr:
          "التزام يحمل شارة `Verified` لكنه يضيف ثغرة أمنية واضحة. ما الذي أثبتته الشارة وما الذي لم تثبته؟",
        questionEn:
          "A commit carries the Verified badge but introduces an obvious security flaw. What did the badge prove and not prove?",
        optionsAr: [
          "أثبتت سلامة الشيفرة ولم تثبت هوية كاتبها",
          "أثبتت أن صاحب المفتاح وقّع الالتزام، ولم تثبت سلامة الشيفرة أو مراجعتها؛ المراجعة والاختبار طبقتان مستقلتان",
          "أثبتت أن `GitHub` راجع الشيفرة ووافق عليها",
          "لم تثبت شيئًا؛ الشارة زخرفة بلا معنى تشفيري",
        ],
        optionsEn: [
          "It proved code safety and not author identity",
          "It proved the key owner signed the commit, and did not prove code safety or review; review and testing are independent layers",
          "It proved GitHub reviewed and approved the code",
          "It proved nothing; the badge is decoration with no cryptographic meaning",
        ],
        answer: 1,
        explanationAr:
          "التوقيع ربط تشفيري بالهوية: صاحب المفتاح وقّع فعلًا. سلامة المحتوى تثبتها المراجعة والاختبارات والمسح، وهي طبقات لا يغني التوقيع عنها.",
        explanationEn:
          "Signing is a cryptographic identity binding: the key owner really signed. Content safety is proven by review, tests and scanning—layers signing does not replace.",
      },
    ],
  },
  {
    slug: "git-workflows-trunkflow",
    titleAr:
      "سير عمل الفروع بوعي: `Gitflow` مقابل `GitHub Flow` مقابل التطوير على الجذع (`Trunk-Based`)، وأعلام الميزات وفروع الإصدار ومسارات الإصلاح العاجل",
    titleEn:
      "Branching workflows deliberately: Gitflow vs GitHub Flow vs trunk-based development, feature flags, release branches and hotfix paths",
    summaryAr:
      "الدرس الرابع من الوحدة الاحترافية في دورة `Git` و`GitHub` ضمن المسار الموجّه يحوّل سؤال «كيف نتفرع؟» من تقليد أعمى إلى قرار هندسي بمعايير: كم مرة نُصدر؟ هل ندعم إصدارات قديمة متوازية؟ هل ننشر إلى ويب فورًا أم عبر متاجر ومراجعات؟ نقارن ثلاثة نماذج بصدق: `Gitflow` بفروعه الطويلة (`develop` و`release` و`hotfix`) المصمم لبرمجيات مُصدَرة بنسخ مدعومة، و`GitHub Flow` البسيط بفرع `main` قابل للنشر دائمًا وفروع ميزات قصيرة وطلبات سحب، والتطوير على الجذع (`trunk-based development`) الذي يدفع الجميع إلى الجذع نفسه بتكامل مستمر صارم وفروع لا تعيش إلا ساعات. ونفهم أن أعلام الميزات (`feature flags`) هي ما يجعل الدمج المبكر آمنًا بفصل النشر عن الإطلاق، وأن فروع الإصدار أداة تثبيت لا مكان تطوير، وأن مسار الإصلاح العاجل (`hotfix`) يجب أن يعود إلى الجذع حتى لا تُبعث العلّة في الإصدار التالي. القاعدة الجامعة: **اختر أبسط سير عمل يطابق إيقاع إصدارك الحقيقي، واجعل عمر الفرع قصيرًا مهما كان النموذج**؛ فالفروع الطويلة دين دمج يتراكم بصمت ثم ينفجر.",
    summaryEn:
      "Lesson four of the professional unit in the Git & GitHub course within the guided path turns 'how do we branch?' from blind imitation into an engineering decision with criteria: how often do we release? Do we support parallel old versions? Do we deploy to the web instantly or through stores and reviews? We compare three models honestly: Gitflow with its long-lived branches (develop, release, hotfix) designed for versioned software with supported releases, simple GitHub Flow with an always-deployable main, short feature branches and pull requests, and trunk-based development where everyone commits to the same trunk with strict continuous integration and branches living only hours. We understand that feature flags make early merging safe by separating deployment from release, that release branches are a stabilization tool not a development place, and that the hotfix path must return to the trunk so the bug is not resurrected in the next release. The unifying rule: **choose the simplest workflow matching your real release rhythm, and keep branch lifetime short whatever the model**; long-lived branches are merge debt accumulating silently then exploding.",
    duration: "140 دقيقة",
    source: "https://docs.github.com/en/get-started/using-github/github-flow",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: رابع دروس الوحدة الثالثة الاحترافية من دورة `Git` و`GitHub`، بعد دروس الإنقاذ والمستودعات الكبيرة والأمن؛ نفترض الفروع والدمج وطلبات السحب وحماية الفرع من الوحدات السابقة معرفةً جاهزة.",
      "تجربة عمل جماعي أو محاكاتها: مراجعة طلب سحب واحد على الأقل ودمجه، لأن سير العمل قرار فريق لا قرار فرد.",
      "لا حاجة لخبرة نشر إنتاجي؛ سنربط كل نموذج بإيقاع إصدار ملموس تستطيع قياس مشروعك عليه.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: fourth lesson of unit 3, the professional unit of the Git & GitHub course, after the rescue, large-repository and security lessons; branching, merging, pull requests and branch protection from earlier units are assumed ready knowledge.",
      "Team-work experience or its simulation: reviewing and merging at least one pull request, because a workflow is a team decision, not an individual one.",
      "No production-deployment experience needed; we tie each model to a concrete release rhythm you can measure your project against.",
    ],
    objectivesAr: [
      "مقارنة `Gitflow` و`GitHub Flow` والتطوير على الجذع بمعايير إيقاع الإصدار ودعم النسخ وحجم الفريق.",
      "شرح كيف تفصل أعلام الميزات النشر عن الإطلاق فتجعل الدمج المبكر والفروع القصيرة آمنة.",
      "إدارة فرع إصدار للتثبيت فقط: تجميد ميزات، إصلاحات منتقاة، ووسم نهائي، دون تطوير جديد عليه.",
      "تنفيذ مسار إصلاح عاجل كامل يصل إلى الإنتاج ويعود إلى الجذع حتى لا تُبعث العلّة.",
      "اختيار سير عمل مكتوب المعايير لمشروعك وتوثيقه في دليل مساهمة يلتزم به الفريق.",
    ],
    objectivesEn: [
      "Compare Gitflow, GitHub Flow and trunk-based development by release rhythm, version support and team size criteria.",
      "Explain how feature flags separate deployment from release, making early merging and short branches safe.",
      "Manage a release branch for stabilization only: feature freeze, selective fixes, final tag, no new development on it.",
      "Execute a complete hotfix path reaching production and returning to the trunk so the bug is not resurrected.",
      "Choose a written-criteria workflow for your project and document it in a contribution guide the team follows.",
    ],
    explanationAr: [
      "سير عمل الفروع ليس طقسًا بل انعكاس لإيقاع إصدارك. اسأل أولًا: كم مرة تصل شيفرتك إلى مستخدم حقيقي؟ تطبيق ويب يُنشر عشر مرات يوميًا لا يحتاج فروع إصدار تعيش أسابيع، وبرنامج سطح مكتب يُصدر كل ربع سنة ويدعم ثلاث نسخ عند عملاء مؤسسات لا يستطيع العيش على فرع واحد بلا تثبيت. واسأل ثانيًا: ما كلفة خطأ يصل إلى الإنتاج وسرعة إصلاحه المطلوبة؟ واسأل ثالثًا: ما نضج اختباراتك الآلية وتكاملك المستمر (`CI`)؟ لأن النماذج السريعة تفترض شبكة أمان آلية، وبلا اختبارات يصبح الدمج المبكر مقامرة لا سرعة. من ينسخ سير عمل شركة عملاقة دون إيقاعها وأدواتها يشتري التعقيد ويفوّت الفائدة.",
      "`Gitflow`، النموذج الكلاسيكي من 2010، يبني فرعين طويلَي العمر: `main` للإصدارات الموسومة فقط، و`develop` لتجميع الميزات القادمة، وفروع ميزات تتفرع من `develop` وتعود إليه، وفروع إصدار (`release/*`) للتثبيت قبل الإطلاق، وفروع إصلاح عاجل (`hotfix/*`) من `main` تعود إلى الفرعين. قوته الحقيقية دعم نسخ مُصدَرة متوازية وتثبيت إصدار بينما يستمر التطوير، وهو ما تحتاجه برمجيات تُسلَّم بنسخ مرقمة لعملاء. وثمنه تعقيد دمج مستمر: فروع طويلة تتباعد، ودمج عودة متكرر بين `main` و`develop`، وسؤال دائم «أين يعيش هذا الإصلاح؟». لفرق الويب الناشرة باستمرار أصبح `Gitflow` غالبًا عبئًا تاريخيًا، حتى إن مؤلفه نفسه نصح لاحقًا بنماذج أبسط لتطبيقات الويب المنشورة باستمرار — درس في أن النموذج يخدم سياقه لا العكس.",
      "`GitHub Flow` يبسّط إلى قاعدة واحدة: فرع `main` قابل للنشر دائمًا ومحمي، وكل عمل على فرع ميزة قصير العمر يُفتح له طلب سحب مبكرًا للنقاش والمراجعة وفحوص `CI`، ويُدمج بعد الموافقة فيُنشر. لا `develop` ولا فروع إصدار؛ الإصدار هو ما على `main` الآن. والتطوير على الجذع (`trunk-based development`) يذهب أبعد: الجميع يدمج إلى الجذع نفسه مرة يوميًا على الأقل، وفروع — إن وجدت — تعيش ساعات لا أيامًا، بافتراض اختبارات آلية قوية وتكامل مستمر سريع وانضباط مراجعة خفيف سريع. ممارسات فرق الأداء العالي تربط الفروع القصيرة والتكامل المتكرر بجودة وسرعة معًا، لأن كل يوم يعيشه فرع بعيدًا عن الجذع هو تباعد سيُدفع ثمنه تعارضات واكتشافات متأخرة. النموذجان يفترضان أن `main` الأخضر المختبر هو الحقيقة، وأن إصلاح الإنتاج يبدأ من الجذع لا من فرع منسي.",
      "ما الذي يجعل الدمج المبكر آمنًا حين الميزة غير مكتملة؟ أعلام الميزات (`feature flags`): شرط إعداد يخفي المسار الجديد عن المستخدمين بينما شيفرته مدموجة ومنشورة ومختبرة في الإنتاج بحركة داخلية أو نسبة صغيرة، ثم يُفتح تدريجيًا ويُغلق فورًا عند علّة دون نشر جديد. بذلك ينفصل النشر (`deploy`، وصول الشيفرة إلى الخادم) عن الإطلاق (`release`، وصول الميزة إلى المستخدم)، وينهار مبرر الفروع الطويلة. لكن الأعلام دين إن تراكمت: كل علم يحتاج مالكًا وتاريخ إزالة وتنظيفًا بعد الإطلاق الكامل، وإلا تحولت الشيفرة إلى متاهة شروط. وفروع الإصدار حيث تلزم — متاجر جوال بمراجعة، أو نسخ مدعومة — مكان تثبيت لا تطوير: تجميد ميزات، وإصلاحات منتقاة بالانتقاء (`cherry-pick`) من الجذع، ووسم نهائي. والإصلاح العاجل مساره الكامل: فرع من وسم الإنتاج، إصلاح أدنى، نشر، ثم عودة الإصلاح إلى الجذع حتمًا — فإصلاح لا يعود يُبعث علّةً في الإصدار التالي، وهي من أشهر كوارث سير العمل صمتًا.",
    ],
    explanationEn: [
      "A branching workflow is not a ritual but a reflection of your release rhythm. Ask first: how often does your code reach a real user? A web app deploying ten times a day needs no release branches living weeks, and desktop software released quarterly supporting three versions at enterprise customers cannot live on one branch without stabilization. Ask second: what is the cost of a bug reaching production and how fast must its fix be? Ask third: how mature are your automated tests and continuous integration (CI)? Because fast models assume an automated safety net, and without tests early merging is gambling, not speed. Whoever copies a giant company's workflow without its rhythm and tooling buys the complexity and misses the benefit.",
      "Gitflow, the classic 2010 model, builds two long-lived branches: main for tagged releases only, develop for gathering upcoming features, feature branches splitting from develop and returning to it, release branches (release/*) for pre-launch stabilization, and hotfix branches (hotfix/*) from main returning to both. Its real strength is supporting parallel released versions and stabilizing a release while development continues—what software delivered as numbered versions to customers needs. Its price is continuous merge complexity: long branches diverge, repeated back-merging between main and develop, and the perpetual question 'where does this fix live?'. For continuously deploying web teams Gitflow has mostly become historical burden; even its author later advised simpler models for continuously deployed web apps—a lesson that the model serves its context, not the reverse.",
      "GitHub Flow simplifies to one rule: main is always deployable and protected, and all work happens on a short-lived feature branch with an early pull request for discussion, review and CI checks, merged after approval and then deployed. No develop, no release branches; the release is whatever is on main now. Trunk-based development goes further: everyone merges to the same trunk at least daily, and branches—if any—live hours not days, assuming strong automated tests, fast CI and light, quick review discipline. High-performing team practices link short branches and frequent integration to quality and speed together, because every day a branch lives away from the trunk is divergence paid for in conflicts and late discoveries. Both models assume a green, tested main is the truth, and that fixing production starts from the trunk, not a forgotten branch.",
      "What makes early merging safe when a feature is incomplete? Feature flags: a configuration switch hiding the new path from users while its code is merged, deployed and tested in production with internal traffic or a small percentage, then opened gradually and closed instantly on a bug without a new deploy. Deployment (code reaching the server) thus separates from release (the feature reaching users), and the justification for long branches collapses. But flags are debt if they accumulate: each flag needs an owner, a removal date and cleanup after full launch, or the code becomes a maze of conditions. Release branches where needed—mobile stores with review, or supported versions—are a stabilization place, not development: feature freeze, selective fixes cherry-picked from the trunk, and a final tag. And the hotfix's complete path: branch from the production tag, minimal fix, deploy, then the fix's mandatory return to the trunk—a fix that does not return is resurrected as a bug in the next release, one of workflow's most famous silent disasters.",
    ],
    sections: [
      {
        title: {
          ar: "النماذج الثلاثة على طاولة واحدة: اختر بإيقاع إصدارك",
          en: "The three models on one table: choose by your release rhythm",
        },
        paragraphs: {
          ar: [
            "ضع مشروعك على ثلاثة محاور قبل اختيار أي اسم نموذج: إيقاع الإصدار (يومي، أسبوعي، ربع سنوي)، ودعم النسخ (نسخة واحدة حية أم نسخ مدعومة متوازية عند عملاء)، ونضج الأتمتة (اختبارات و`CI` سريع موثوق أم فحص يدوي). تطبيق ويب بإصدار يومي ونسخة حية واحدة واختبارات جيدة يناسبه `GitHub Flow` أو الجذع؛ تطبيق جوال بمراجعة متجر وإصدار أسبوعي يحتاج غالبًا فرع إصدار قصيرًا للتثبيت فوق نموذج بسيط؛ برنامج مؤسسات بنسخ مدعومة لسنوات يحتاج بنية أقرب إلى `Gitflow` أو فروع إصدار طويلة مدروسة. الخطأ ليس اختيار نموذج بعينه بل اختيار نموذج لا يطابق محاورك ثم لوم الأداة.",
            "ومهما كان النموذج، قواعد عمر الفرع واحدة: فرع الميزة يعيش أيامًا لا أسابيع، ويُفتح طلب سحبه مبكرًا مسودة للنقاش وفحوص `CI` لا بعد اكتماله، ويُحدَّث من الجذع بانتظام حتى لا يتباعد، ويُحذف بعد الدمج. حماية `main` بمراجعة إلزامية وفحوص خضراء ومنع دفع مباشر هي ما يجعل «قابلًا للنشر دائمًا» حقيقة لا شعارًا. والدرس السابع الختامي يبني مستودع فريق كاملًا بهذه الحمايات معايير قبول قابلة للقياس.",
          ],
          en: [
            "Place your project on three axes before choosing any model name: release rhythm (daily, weekly, quarterly), version support (one live version or parallel supported versions at customers), and automation maturity (tests and fast reliable CI, or manual checking). A web app with daily releases, one live version and good tests fits GitHub Flow or trunk; a mobile app with store review and weekly releases usually needs a short release branch for stabilization atop a simple model; enterprise software with versions supported for years needs a structure closer to Gitflow or deliberate long release branches. The mistake is not choosing a particular model but choosing one mismatching your axes, then blaming the tool.",
            "Whatever the model, branch-lifetime rules are one: a feature branch lives days not weeks, its pull request opens early as a draft for discussion and CI checks not after completion, it is updated from the trunk regularly so it does not diverge, and it is deleted after merging. Protecting main with mandatory review, green checks and no direct pushes is what makes 'always deployable' a truth, not a slogan. The closing seventh lesson builds a complete team repository with these protections as measurable acceptance criteria.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# GitHub Flow بأوامر: فرع قصير، PR مبكر، دمج، حذف.
git switch main && git pull
git switch -c feat/payment-retry
git push -u origin feat/payment-retry
gh pr create --draft --title "feat: payment retry" \
  --body "Early draft: design discussion + CI feedback wanted."

# أبقِ الفرع قريبًا من الجذع أثناء حياته.
git fetch origin
git merge origin/main        # أو rebase، بحسب اتفاق الفريق

# بعد الموافقة وفحوص خضراء: ادمج واحذف الفرع.
gh pr merge --squash --delete-branch
git switch main && git pull`,
          explanation: {
            ar: "فرع قصير وطلب سحب مسودة مبكر وتحديث منتظم من الجذع ودمج بعد موافقة وفحوص خضراء وحذف الفرع: روح `GitHub Flow` في أوامر.",
            en: "A short branch, early draft pull request, regular trunk updates, merging after approval and green checks, and branch deletion: GitHub Flow's spirit in commands.",
          },
          expectedOutput:
            "A draft PR exists within the first hour of work; CI runs on every push; after merge the branch is gone and main stays deployable.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي سير عمل لأي إيقاع إصدار؟",
            en: "Decision table: which workflow for which release rhythm?",
          },
          headers: {
            ar: ["المعيار", "`Gitflow`", "`GitHub Flow`", "التطوير على الجذع"],
            en: ["Criterion", "Gitflow", "GitHub Flow", "Trunk-based"],
          },
          rows: [
            {
              cellsAr: [
                "إيقاع الإصدار الأنسب",
                "مجدول: شهري أو ربع سنوي",
                "مستمر: يومي أو عند الدمج",
                "مستمر جدًا: مرات يوميًا",
              ],
              cellsEn: [
                "Best release rhythm",
                "Scheduled: monthly or quarterly",
                "Continuous: daily or on merge",
                "Very continuous: multiple times daily",
              ],
            },
            {
              cellsAr: [
                "دعم نسخ متوازية",
                "مصمم له: إصدار وإصلاح عاجل",
                "نسخة حية واحدة أساسًا",
                "نسخة حية واحدة، إصلاح للأمام",
              ],
              cellsEn: [
                "Parallel version support",
                "Designed for it: release and hotfix",
                "One live version mainly",
                "One live version, fix forward",
              ],
            },
            {
              cellsAr: [
                "عمر فرع الميزة",
                "أسابيع أحيانًا",
                "أيام",
                "ساعات أو بلا فرع",
              ],
              cellsEn: [
                "Feature branch lifetime",
                "Sometimes weeks",
                "Days",
                "Hours or no branch",
              ],
            },
            {
              cellsAr: [
                "افتراض الأتمتة",
                "معتدل، تثبيت يدوي مقبول",
                "فحوص `CI` على كل طلب سحب",
                "اختبارات قوية و`CI` سريع حتمًا",
              ],
              cellsEn: [
                "Automation assumption",
                "Moderate, manual stabilization accepted",
                "CI checks on every pull request",
                "Strong tests and fast CI mandatory",
              ],
            },
            {
              cellsAr: [
                "الخطر الأشهر",
                "تباعد فروع ودمج عودة منسي",
                "`main` ينكسر بلا حماية وفحوص",
                "دمج مبكر بلا شبكة اختبارات",
              ],
              cellsEn: [
                "Most famous risk",
                "Branch divergence, forgotten back-merge",
                "main breaks without protection and checks",
                "Early merging without a test safety net",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النموذج يخدم السياق لا العكس",
            en: "Note: the model serves the context, not the reverse",
          },
          body: {
            ar: "حتى مؤلف `Gitflow` نصح لاحقًا بنماذج أبسط لتطبيقات الويب المنشورة باستمرار. لا تدافع عن نموذج لأنه مشهور؛ دافع عن مطابقة موثقة بين إيقاع إصدارك ودعم نسخك وأتمتتك وبين بنية فروعك.",
            en: "Even Gitflow's author later advised simpler models for continuously deployed web apps. Do not defend a model because it is famous; defend a documented match between your release rhythm, version support and automation, and your branch structure.",
          },
        },
      },
      {
        title: {
          ar: "أعلام الميزات: افصل النشر عن الإطلاق وادمج مبكرًا بأمان",
          en: "Feature flags: separate deployment from release and merge early safely",
        },
        paragraphs: {
          ar: [
            "علم الميزة شرط إعداد بسيط في ظاهره عميق في أثره: شيفرة المسار الجديد مدموجة في الجذع ومنشورة إلى الإنتاج، لكنها لا تُنفَّذ إلا لمن يفعّله العلم — فريقك أولًا، ثم نسبة صغيرة من المستخدمين، ثم الجميع — وبإغلاقه تعود التجربة القديمة فورًا دون نشر إصلاح. بذلك تختبر الميزة بحركة إنتاج حقيقية وبيانات حقيقية قبل إطلاقها، وتكتشف أعطال الأداء والتكامل مبكرًا وبنطاق ضرر صغير. وهذا ما يحرر الفروع من عبء حمل ميزة نصف مكتملة أسابيع: ادمج صغيرًا ومتكررًا خلف علم، واجعل الجذع دائمًا مصدر الحقيقة الوحيد.",
            "لكن العلم دين مؤجل إن لم يُدار: كل علم يحتاج اسمًا واضحًا ومالكًا وتاريخ إزالة متفقًا عليه عند إنشائه، وتنظيفًا بعد الإطلاق الكامل يزيل الشرط والمسار القديم معًا، وإلا تراكمت أعلام منسية تتشابك شروطها فيستحيل معرفة أي تركيبة يعيشها مستخدم. وحدود الأعلام بصدق: لا تصلح لتغييرات بنية بيانات لا رجعة فيها بلا خطة ترحيل، ولا تعفي من الاختبارات لأن المسارين القديم والجديد يجب أن يعملا، وتحتاج نظام إعداد موثوقًا لا ملفًا يحرره من يشاء في الإنتاج. عامل العلم كسقالة بناء: ضرورية أثناء التشييد، وفضيحة إن بقيت بعد السكن.",
          ],
          en: [
            "A feature flag is a configuration switch simple in appearance, deep in effect: the new path's code is merged into the trunk and deployed to production, but executes only for whom the flag enables—your team first, then a small percentage of users, then everyone—and closing it restores the old experience instantly without deploying a fix. You thus test the feature with real production traffic and data before releasing it, discovering performance and integration faults early with a small blast radius. This frees branches from carrying a half-finished feature for weeks: merge small and often behind a flag, and keep the trunk the single source of truth.",
            "But a flag is deferred debt if unmanaged: each flag needs a clear name, an owner and an agreed removal date at creation, and cleanup after full launch removing the condition and the old path together, or forgotten flags accumulate with intertwining conditions until nobody knows which combination a user lives in. And the flags' honest limits: they do not suit irreversible data-structure changes without a migration plan, they do not exempt from testing because both old and new paths must work, and they need a trustworthy configuration system, not a file anyone edits in production. Treat a flag as building scaffolding: essential during construction, a disgrace if it remains after moving in.",
          ],
        },
        code: {
          language: "js",
          snippet: `// علم ميزة: مدمج ومنشور، يُطلق تدريجيًا.
// مالك: فريق المدفوعات. تاريخ إزالة متفق عليه عند الإنشاء.
const flags = {
  paymentRetryV2: { enabledFor: ["internal"], percent: 5 },
};

function isEnabled(flag, user) {
  const config = flags[flag];
  if (!config) return false;
  if (config.enabledFor.includes(user.group)) return true;
  // توزيع مستقر: نفس المستخدم، نفس التجربة كل زيارة.
  let hash = 0;
  for (const ch of user.id) hash = (hash * 31 + ch.charCodeAt(0)) % 100;
  return hash < config.percent;
}

function checkout(user) {
  if (isEnabled("paymentRetryV2", user)) {
    return "new retry flow (flag on)";
  }
  return "stable checkout flow (flag off)";
}

console.log(checkout({ id: "u-1", group: "internal" }));
console.log(checkout({ id: "u-42", group: "public" }));
// حادث؟ عيّن النسبة 0: تراجع فوري، بلا نشر لازم.`,
          explanation: {
            ar: "علم بمالك وتاريخ إزالة، وتفعيل داخلي ثم نسبة مستقرة التجزئة، وإغلاق فوري عند علّة دون نشر جديد: فصل النشر عن الإطلاق عمليًا.",
            en: "A flag with owner and removal date, internal enablement then stable-bucketed percentage, and instant closure on a bug without a new deploy: separating deployment from release in practice.",
          },
          expectedOutput:
            `new retry flow (flag on)
stable checkout flow (flag off)`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أعلام بلا تاريخ إزالة دين متشابك",
            en: "Warning: flags without removal dates are intertwined debt",
          },
          body: {
            ar: "كل علم يبقى بعد إطلاقه الكامل يضاعف مسارات الشيفرة الممكنة ويعقّد كل تغيير لاحق. أنشئ العلم بمالك وتاريخ إزالة، ونظّفه مع مساره القديم في طلب سحب مخصص بعد استقرار الإطلاق.",
            en: "Every flag remaining after full launch multiplies possible code paths and complicates each later change. Create the flag with an owner and removal date, and clean it with its old path in a dedicated pull request after launch stabilizes.",
          },
        },
      },
      {
        title: {
          ar: "فرع الإصدار ومسار الإصلاح العاجل: تثبيت بلا تطوير وعودة حتمية للجذع",
          en: "Release branch and hotfix path: stabilization without development and mandatory trunk return",
        },
        paragraphs: {
          ar: [
            "حين يفرض سياقك فرع إصدار — مراجعة متجر جوال، أو تثبيت قبل إطلاق مجدول، أو دعم نسخة عند عميل — فعامله كغرفة تثبيت لا ورشة تطوير: يُقطع من الجذع عند نقطة تجميد ميزات معلنة، ولا يدخله إلا إصلاحات منتقاة بعناية، ويفضل أن تُصلح العلّة في الجذع أولًا ثم تُنتقى (`cherry-pick`) إلى فرع الإصدار حتى لا يعيش الإصلاح في مكانين متباعدين. عند الاستقرار يُوسم الإصدار وسمًا نهائيًا موقّعًا كما في درس الأمن، ويُدمج فرع الإصدار عودة إلى الجذع إن حمل إصلاحات لم تمر به، ثم يُحذف. فرع إصدار يستقبل ميزات جديدة ليس فرع إصدار بل جذع ثانٍ مقنّع، وسيتباعد حتى يصبح دمجه مشروعًا مستقلًا.",
            "مسار الإصلاح العاجل يبدأ من وسم ما يعيش في الإنتاج فعلًا لا من رأس الجذع الذي قد يحمل ميزات غير مطلقة: فرع قصير من الوسم، إصلاح أدنى يعالج العلّة فقط بلا تحسينات جانبية، اختبار مركز، نشر، ووسم نسخة إصلاحية. ثم الخطوة التي تُنسى وتكلّف أغلى ثمن: عودة الإصلاح إلى الجذع — بدمج أو انتقاء — والتحقق أن اختبارًا يمنع عودة العلّة دخل الجذع أيضًا. إصلاح عاجل لا يعود يعني أن الإصدار التالي من الجذع سيبعث العلّة إلى الإنتاج من جديد، وستعيد اكتشافها كأنها جديدة. وثّق المسار في دليل فريقك بأوامره، وتمرّن عليه في مستودع تجريبي قبل أن تحتاجه تحت ضغط حادثة حقيقية.",
          ],
          en: [
            "When your context imposes a release branch—mobile store review, stabilization before a scheduled launch, or supporting a customer version—treat it as a stabilization room, not a development workshop: it is cut from the trunk at an announced feature-freeze point, only carefully selected fixes enter it, and preferably the bug is fixed in the trunk first then cherry-picked to the release branch so the fix does not live in two diverging places. At stability the release is tagged with a final signed tag as in the security lesson, the release branch is merged back to the trunk if it carries fixes that did not pass through it, then deleted. A release branch receiving new features is not a release branch but a disguised second trunk, and it will diverge until merging it becomes a project of its own.",
            "The hotfix path starts from the tag actually living in production, not from the trunk head which may carry unreleased features: a short branch from the tag, a minimal fix treating only the bug with no side improvements, focused testing, deployment, and a patch-version tag. Then the step that is forgotten and costs the highest price: the fix's return to the trunk—by merge or cherry-pick—and verifying a regression test entered the trunk too. A hotfix that does not return means the next release from the trunk resurrects the bug into production, and you rediscover it as if new. Document the path in your team guide with its commands, and rehearse it in a practice repository before needing it under real incident pressure.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# فرع إصدار: يُقطع عند التجميد، إصلاحات منتقاة من الجذع.
git switch main && git pull
git switch -c release/1.4
git push -u origin release/1.4
# إصلاح يصل main أولًا، ثم يُختار للإصدار:
git switch release/1.4
git cherry-pick <fix-sha-from-main>
git tag -s v1.4.0 -m "Release 1.4.0"
git push origin release/1.4 v1.4.0

# إصلاح عاجل: فرع من وسم الإنتاج، إصلاح أدنى، اشحن،
# ثم العودة الإلزامية للجذع.
git switch -c hotfix/1.4.1 v1.4.0
# ... إصلاح أدنى + اختبار انحدار ...
git commit -am "fix: stop double charge on retry"
git tag -s v1.4.1 -m "Hotfix 1.4.1"
git push -u origin hotfix/1.4.1 v1.4.1
git switch main
git cherry-pick hotfix/1.4.1   # الإصلاح يعود؛ الخطأ يبقى ميتًا`,
          explanation: {
            ar: "فرع إصدار للتثبيت بإصلاحات منتقاة من الجذع ووسم موقّع، وإصلاح عاجل من وسم الإنتاج يعود حتمًا إلى الجذع حتى لا تُبعث العلّة.",
            en: "A release branch for stabilization with fixes cherry-picked from the trunk and a signed tag, and a hotfix from the production tag returning mandatorily to the trunk so the bug is not resurrected.",
          },
          expectedOutput:
            "v1.4.0 and v1.4.1 signed tags exist; main contains the hotfix commit; the next release cannot resurrect the bug.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تمرّن على الإصلاح العاجل قبل الحادثة",
            en: "Tip: rehearse the hotfix before the incident",
          },
          body: {
            ar: "مسار إصلاح عاجل يُكتشف أثناء حادثة إنتاج يضيف ارتباكًا إلى الألم. وثّقه بأوامره في دليل الفريق وتمرّن عليه ربع سنويًا في مستودع تجريبي، خاصة خطوة العودة إلى الجذع التي تُنسى تحت الضغط.",
            en: "A hotfix path discovered during a production incident adds confusion to pain. Document it with commands in the team guide and rehearse it quarterly in a practice repository, especially the trunk-return step forgotten under pressure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فروع ميزات تعيش أسابيع حتى تنفجر تعارضاتها",
          en: "Feature branches living weeks until their conflicts explode",
        },
        body: {
          ar: "كل يوم بعيد عن الجذع تباعد متراكم واكتشاف متأخر لتكامل مكسور. قسّم الميزة خلف علم، وادمج صغيرًا ومتكررًا، وافتح طلب السحب مسودة مبكرًا؛ الفرع الطويل دين دمج بفائدة مركبة.",
          en: "Every day away from the trunk is accumulating divergence and late discovery of broken integration. Split the feature behind a flag, merge small and often, and open the pull request as an early draft; a long branch is merge debt with compound interest.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إصلاح عاجل لا يعود إلى الجذع فتُبعث العلّة",
          en: "A hotfix that never returns to the trunk, resurrecting the bug",
        },
        body: {
          ar: "إصلاح الإنتاج على فرع جانبي دون دمجه أو انتقائه إلى الجذع يعني أن الإصدار التالي يعيد العلّة إلى المستخدمين. اجعل العودة واختبار منع التكرار جزءًا إلزاميًا من تعريف إتمام أي إصلاح عاجل.",
          en: "Fixing production on a side branch without merging or cherry-picking it to the trunk means the next release returns the bug to users. Make the return and a regression test a mandatory part of any hotfix's definition of done.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فرع إصدار يستقبل ميزات فيتسلل غير المراجع إلى الإطلاق",
          en: "A release branch receiving features, sneaking unreviewed work into launch",
        },
        body: {
          ar: "فرع التثبيت الذي يقبل ميزات متأخرة يلغي معنى التجميد ويدخل شيفرة غير مختبرة كفاية إلى إصدار يفترض استقراره. احمِ فرع الإصدار بمراجعة إلزامية وفحوص خضراء وقاعدة معلنة: إصلاحات منتقاة فقط.",
          en: "A stabilization branch accepting late features abolishes the freeze's meaning and admits insufficiently tested code into a supposedly stable release. Protect the release branch with mandatory review, green checks and a declared rule: selected fixes only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قرار سير عمل مكتوب المعايير لثلاثة مشاريع",
          en: "Exercise 1: a written-criteria workflow decision for three projects",
        },
        prompt: {
          ar: "اكتب وثيقة قرار قصيرة تختار سير عمل لكل من: تطبيق ويب ينشر يوميًا، تطبيق جوال بإصدار أسبوعي ومراجعة متجر، وبرنامج مؤسسات يدعم ثلاث نسخ. لكل مشروع اذكر إيقاع الإصدار ودعم النسخ ونضج الأتمتة والنموذج المختار وقواعد عمر الفرع.",
          en: "Write a short decision document choosing a workflow for each of: a web app deploying daily, a mobile app with weekly releases and store review, and enterprise software supporting three versions. For each, state release rhythm, version support, automation maturity, chosen model, and branch-lifetime rules.",
        },
        requirements: {
          ar: [
            "كل اختيار مربوط بالمحاور الثلاثة صراحة لا باسم النموذج المشهور.",
            "قواعد فرع ملموسة: عمر أقصى، طلب سحب مبكر، حماية `main` وفحوص إلزامية.",
            "مسار إصلاح عاجل موثق لكل مشروع يشمل عودة الإصلاح إلى الجذع.",
          ],
          en: [
            "Each choice explicitly tied to the three axes, not to the famous model name.",
            "Concrete branch rules: maximum lifetime, early pull request, main protection and mandatory checks.",
            "A documented hotfix path per project including the fix's return to the trunk.",
          ],
        },
        hint: {
          ar: "إن وجدت نفسك تختار النموذج نفسه للمشاريع الثلاثة، فغالبًا لم تزن المحاور؛ اختلاف السياق يجب أن يظهر في القرار أو في تبرير عدم اختلافه.",
          en: "If you find yourself choosing the same model for all three projects, you probably did not weigh the axes; differing context should show in the decision or in justifying its sameness.",
        },
        solution: {
          language: "md",
          code: `# قرارات سير عمل

## تطبيق ويب (نشر يومي، نسخة حية واحدة، CI قوي)
Model: GitHub Flow leaning trunk-based. main always deployable,
feature branches live under 2 days, draft PR within first hour,
flags for incomplete features, hotfix = fix on main + deploy.

## تطبيق جوال (إصدار أسبوعي، مراجعة متجر، CI جيد)
Model: GitHub Flow + short release branch. Cut release/x.y at
freeze, cherry-pick fixes from main only, signed tag at submit.
Hotfix branches from production tag, returns to main always.

## برمجيات مؤسسات (ربع سنوي، 3 نسخ مدعومة)
Model: Gitflow-like. develop for next version, release branches
per supported line, hotfix per line with back-merge checklist.
Branch lifetime rules and CODEOWNERS documented per area.`,
          explanation: {
            ar: "ثلاثة سياقات مختلفة أنتجت ثلاثة قرارات مختلفة مربوطة بالإيقاع والدعم والأتمتة، مع قواعد فرع ومسار إصلاح عاجل لكل مشروع.",
            en: "Three different contexts produced three different decisions tied to rhythm, support and automation, with branch rules and a hotfix path per project.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: محاكاة إصلاح عاجل كاملة بعودة للجذع",
          en: "Exercise 2: a complete hotfix simulation with trunk return",
        },
        prompt: {
          ar: "في مستودع تجريبي، وسّم إصدارًا، ثم أضف ميزة غير مطلقة إلى الجذع، واكتشف علّة في الإصدار الموسوم، ونفّذ مسار الإصلاح العاجل كاملًا حتى عودة الإصلاح واختباره إلى الجذع، موثقًا أن الميزة غير المطلقة لم تتسرب إلى الإصلاح.",
          en: "In a practice repository, tag a release, then add an unreleased feature to the trunk, discover a bug in the tagged release, and execute the full hotfix path through the fix and its test returning to the trunk, documenting that the unreleased feature did not leak into the fix.",
        },
        requirements: {
          ar: [
            "فرع الإصلاح من وسم الإنتاج لا من رأس الجذع، وإصلاح أدنى بلا تحسينات جانبية.",
            "وسم نسخة إصلاحية بعد الإصلاح، وعودة الإصلاح إلى الجذع بدمج أو انتقاء.",
            "تحقق موثق أن فرع الإصلاح لا يحتوي الميزة غير المطلقة وأن الجذع يحتوي الإصلاح واختباره.",
          ],
          en: [
            "The hotfix branch from the production tag, not trunk head, with a minimal fix and no side improvements.",
            "A patch-version tag after the fix, and the fix returning to the trunk by merge or cherry-pick.",
            "Documented verification that the hotfix branch lacks the unreleased feature and the trunk contains the fix and its test.",
          ],
        },
        hint: {
          ar: "قارن `git log` بين وسم الإصدار وفرع الإصلاح والجذع بعد العودة؛ الرسم البياني بـ`git log --graph --oneline --all` يحكي القصة كلها في نظرة.",
          en: "Compare git log between the release tag, hotfix branch and trunk after the return; git log --graph --oneline --all tells the whole story at a glance.",
        },
        solution: {
          language: "bash",
          code: `git tag -a v1.0.0 -m "Release 1.0.0"
echo "unreleased feature" >> app.txt
git commit -am "feat: unreleased work on trunk"

git switch -c hotfix/1.0.1 v1.0.0
# إصلاح أدنى فقط؛ app.txt هنا بلا ميزة غير مطلقة
sed -i 's/buggy/fixed/' app.txt
git commit -am "fix: correct calculation"
git tag -a v1.0.1 -m "Hotfix 1.0.1"

git switch main
git cherry-pick hotfix/1.0.1
git log --graph --oneline --all
# main الآن فيه: ميزة غير مطلقة + الإصلاح.
# v1.0.1 فيه: إصدار + إصلاح فقط. الخطأ لا يستطيع القيامة.`,
          explanation: {
            ar: "الإصلاح انطلق من وسم الإنتاج فلم تتسرب الميزة غير المطلقة، وعاد إلى الجذع فلا تُبعث العلّة في الإصدار التالي، والرسم البياني يوثق الاثنين.",
            en: "The fix started from the production tag so the unreleased feature did not leak, and returned to the trunk so the bug cannot resurrect next release; the graph documents both.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سير عمل الفروع انعكاس لإيقاع إصدارك ودعم نسخك ونضج أتمتتك؛ اختر أبسط نموذج يطابق محاورك ووثّق القرار.",
      "`Gitflow` لنسخ مدعومة متوازية، و`GitHub Flow` لجذع قابل للنشر وفروع قصيرة، والتطوير على الجذع لدمج يومي باختبارات قوية.",
      "أعلام الميزات تفصل النشر عن الإطلاق فتجعل الدمج المبكر آمنًا، بشرط مالك وتاريخ إزالة وتنظيف بعد الإطلاق.",
      "فرع الإصدار للتثبيت فقط بإصلاحات منتقاة من الجذع، والإصلاح العاجل من وسم الإنتاج ويعود حتمًا إلى الجذع.",
      "عمر الفرع القصير قاعدة كل نموذج؛ الفروع الطويلة دين دمج يتراكم بصمت ثم ينفجر تعارضات واكتشافات متأخرة.",
    ],
    takeawaysEn: [
      "A branching workflow reflects your release rhythm, version support and automation maturity; choose the simplest model matching your axes and document the decision.",
      "Gitflow for parallel supported versions, GitHub Flow for a deployable trunk with short branches, trunk-based for daily merging with strong tests.",
      "Feature flags separate deployment from release making early merging safe, provided an owner, removal date and post-launch cleanup.",
      "A release branch is for stabilization only with fixes cherry-picked from the trunk, and a hotfix starts from the production tag and returns mandatorily to the trunk.",
      "Short branch lifetime is every model's rule; long branches are merge debt accumulating silently then exploding into conflicts and late discoveries.",
    ],
    glossary: [
      {
        term: "Gitflow",
        definition: {
          ar: "نموذج فروع كلاسيكي بفرعَي `main` و`develop` طويلَي العمر وفروع إصدار وإصلاح عاجل، مصمم لنسخ مُصدَرة مدعومة متوازية.",
          en: "The classic branching model with long-lived main and develop branches plus release and hotfix branches, designed for parallel supported released versions.",
        },
      },
      {
        term: "GitHub Flow",
        definition: {
          ar: "نموذج بسيط: `main` قابل للنشر دائمًا ومحمي، وفروع ميزات قصيرة بطلبات سحب ومراجعة وفحوص، ودمج ثم نشر.",
          en: "A simple model: main always deployable and protected, short feature branches with pull requests, review and checks, then merge and deploy.",
        },
      },
      {
        term: "Trunk-based development",
        definition: {
          ar: "التطوير على الجذع: دمج الجميع إلى جذع واحد مرة يوميًا على الأقل بفروع تعيش ساعات واختبارات آلية قوية.",
          en: "Trunk-based development: everyone merging to one trunk at least daily, with branches living hours and strong automated tests.",
        },
      },
      {
        term: "Feature flag",
        definition: {
          ar: "علم ميزة: شرط إعداد يخفي مسارًا مدموجًا ومنشورًا عن المستخدمين حتى إطلاق تدريجي، فاصلًا النشر عن الإطلاق.",
          en: "Feature flag: a configuration switch hiding a merged, deployed path from users until gradual release, separating deployment from release.",
        },
      },
      {
        term: "Hotfix",
        definition: {
          ar: "إصلاح عاجل: فرع قصير من وسم الإنتاج بإصلاح أدنى ووسم إصلاحي، يعود حتمًا إلى الجذع حتى لا تُبعث العلّة.",
          en: "Hotfix: a short branch from the production tag with a minimal fix and patch tag, returning mandatorily to the trunk so the bug is not resurrected.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-workflows-trunkflow-demo.js
// يحاكي عمر الفرع مقابل دين الدمج، وإطلاق علم ميزة
// يفصل النشر عن الإطلاق.

function mergeDebt(branchDays, filesTouchedPerDay, trunkChangesPerDay) {
  // التباعد ينمو تقريبًا بحاصل ضرب تغيّر الجانبين.
  return Math.round(branchDays * filesTouchedPerDay * trunkChangesPerDay * 0.1);
}

console.log("Merge-debt estimate by branch lifetime:");
for (const days of [1, 3, 7, 21]) {
  console.log("  branch lives " + days + "d -> debt units " + mergeDebt(days, 6, 20));
}

// إطلاق علم ميزة: كود منشور يوم 0، يُطلق تدريجيًا،
// تراجع فوري بإغلاق العلم (بلا نشر جديد).
const rollout = [
  { day: 0, percent: 0, note: "deployed, internal only" },
  { day: 1, percent: 5, note: "small public slice" },
  { day: 3, percent: 50, note: "half of users" },
  { day: 5, percent: 0, note: "bug spotted: flag closed, instant rollback" },
  { day: 6, percent: 100, note: "fixed and fully released" },
];
rollout.forEach((r) =>
  console.log("day " + r.day + ": " + r.percent + "% - " + r.note)
);
console.log("Lesson: short branches + flags beat long branches.");`,
    quiz: [
      {
        questionAr:
          "تطبيق ويب ينشر يوميًا بنسخة حية واحدة واختبارات قوية، وفريقه يستخدم `Gitflow` كاملًا بفروع تعيش أسابيع. ما التشخيص؟",
        questionEn:
          "A web app deploying daily with one live version and strong tests uses full Gitflow with branches living weeks. What is the diagnosis?",
        optionsAr: [
          "اختيار مثالي؛ التعقيد دليل احتراف دائمًا",
          "يحتاج فروعًا أطول حتى يستقر الإصدار أكثر",
          "المشكلة في الاختبارات القوية التي تبطئ الفروع",
          "نموذج لا يطابق إيقاع الإصدار؛ `GitHub Flow` أو الجذع بفروع قصيرة وأعلام ميزات أنسب وأقل دين دمج",
        ],
        optionsEn: [
          "A perfect choice; complexity always signals professionalism",
          "It needs longer branches so releases stabilize more",
          "The problem is the strong tests slowing branches",
          "A model mismatching the release rhythm; GitHub Flow or trunk with short branches and feature flags fits better with less merge debt",
        ],
        answer: 3,
        explanationAr:
          "`Gitflow` مصمم لنسخ مدعومة وإصدار مجدول؛ فرضه على نشر يومي بنسخة واحدة يشتري تباعد فروع ودمج عودة بلا مقابل. النموذج يخدم السياق لا العكس.",
        explanationEn:
          "Gitflow is designed for supported versions and scheduled releases; imposing it on daily deployment with one version buys branch divergence and back-merging with no return. The model serves the context, not the reverse.",
      },
      {
        questionAr:
          "ميزة نصف مكتملة يجب أن تدمج اليوم حتى لا يتباعد فرعها، لكنها لا تصلح للمستخدمين بعد. ما الحل الصحيح؟",
        questionEn:
          "A half-finished feature must merge today so its branch does not diverge, but it is not fit for users yet. What is the correct solution?",
        optionsAr: [
          "دمجها خلف علم ميزة مغلق عن المستخدمين، فينفصل النشر عن الإطلاق وتُفتح تدريجيًا عند الجاهزية",
          "إبقاء الفرع أسابيع حتى تكتمل الميزة تمامًا",
          "دمجها مكشوفة والاعتذار للمستخدمين عن النقص",
          "حذف الفرع وإعادة كتابة الميزة عند اكتمال تصميمها",
        ],
        optionsEn: [
          "Merge it behind a feature flag closed to users, separating deployment from release and opening gradually when ready",
          "Keep the branch for weeks until the feature fully completes",
          "Merge it exposed and apologize to users for the incompleteness",
          "Delete the branch and rewrite the feature when its design completes",
        ],
        answer: 0,
        explanationAr:
          "العلم يجعل الشيفرة مدموجة ومنشورة ومختبرة داخليًا دون إطلاقها، فينهار مبرر الفرع الطويل. بشرط مالك وتاريخ إزالة وتنظيف بعد الإطلاق الكامل.",
        explanationEn:
          "The flag makes the code merged, deployed and internally tested without releasing it, collapsing the long branch's justification—provided an owner, removal date and post-launch cleanup.",
      },
      {
        questionAr:
          "علّة خطيرة في إصدار الإنتاج `v2.3.0` بينما الجذع يحمل ميزات غير مطلقة. ما مسار الإصلاح الصحيح كاملًا؟",
        questionEn:
          "A serious bug in production release v2.3.0 while the trunk carries unreleased features. What is the complete correct fix path?",
        optionsAr: [
          "إصلاحها على الجذع ونشر الجذع كله بما فيه غير المطلق",
          "فرع إصلاح عاجل من وسم `v2.3.0` بإصلاح أدنى ووسم إصلاحي ونشر، ثم عودة الإصلاح واختباره إلى الجذع حتمًا",
          "انتظار الإصدار المجدول التالي مهما طال",
          "إصلاحها على فرع الإصدار القديم وترك الجذع دون إصلاح",
        ],
        optionsEn: [
          "Fix it on the trunk and deploy the whole trunk including unreleased work",
          "A hotfix branch from the v2.3.0 tag with a minimal fix, patch tag and deployment, then the fix and its test returning mandatorily to the trunk",
          "Wait for the next scheduled release however long",
          "Fix it on the old release branch and leave the trunk unfixed",
        ],
        answer: 1,
        explanationAr:
          "الانطلاق من وسم الإنتاج يمنع تسرب غير المطلق، والإصلاح الأدنى يقلل المخاطر، والعودة إلى الجذع تمنع بعث العلّة في الإصدار التالي. نشر الجذع كله يطلق ميزات غير جاهزة تحت ضغط حادثة.",
        explanationEn:
          "Starting from the production tag prevents unreleased leakage, the minimal fix reduces risk, and returning to the trunk prevents resurrecting the bug next release. Deploying the whole trunk launches unready features under incident pressure.",
      },
      {
        questionAr:
          "فرع إصدار للتثبيت بدأ يستقبل ميزات جديدة متأخرة بحجة أنها صغيرة. ما الخطر والقاعدة؟",
        questionEn:
          "A stabilization release branch started receiving late new features on the excuse they are small. What is the danger and the rule?",
        optionsAr: [
          "لا خطر؛ الميزات الصغيرة لا تكسر الاستقرار أبدًا",
          "الخطر بطء الدمج فقط؛ القاعدة تسريع المراجعة",
          "يلغي معنى التجميد ويدخل شيفرة غير مختبرة كفاية إلى إصدار يفترض استقراره؛ القاعدة إصلاحات منتقاة من الجذع فقط بحماية ومراجعة إلزامية",
          "يحول فرع الإصدار إلى `Gitflow` تلقائيًا وهو أمر مرغوب",
        ],
        optionsEn: [
          "No danger; small features never break stability",
          "The danger is only merge slowness; the rule is faster review",
          "It abolishes the freeze's meaning and admits insufficiently tested code into a supposedly stable release; the rule is selected trunk fixes only, with protection and mandatory review",
          "It automatically converts the release branch to Gitflow, which is desirable",
        ],
        answer: 2,
        explanationAr:
          "فرع الإصدار غرفة تثبيت لا ورشة تطوير؛ كل ميزة متأخرة مخاطرة غير مختبرة في لحظة يفترض فيها تقليل المخاطر. الإصلاح يولد في الجذع ويُنتقى، والميزة تنتظر الإصدار التالي أو علمًا.",
        explanationEn:
          "A release branch is a stabilization room, not a development workshop; every late feature is untested risk at the moment risk should shrink. Fixes are born in the trunk and cherry-picked; features wait for the next release or a flag.",
      },
    ],
  },
];
