import type { CourseLesson } from "@/data/course-types";

export const gitGithubUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "git-remotes-github",
    titleAr:
      "المستودعات البعيدة (`Remotes`) و`GitHub`: `clone` و`fetch` و`pull` و`push` والتتبع والمصادقة والـ`Fork`",
    titleEn:
      "Remotes and GitHub: clone, fetch, pull, push, upstream tracking, authentication and forks",
    summaryAr:
      "افتتاح الوحدة الثانية من دورة `Git` و`GitHub` في المسار الموجّه، وموضعها صريح: تأتي بعد الوحدة الأولى التي أتقنتَ فيها المستودع المحلي — التهيئة والالتزامات (`Commits`) والفروع والدمج الأساسي وسجل التاريخ — وبعد أساسيات سطر الأوامر، وقبل أي دورة مشروع جماعي تعتمد على التعاون. حتى الآن كان مستودعك جزيرة: تاريخ كامل على جهازك وحده، يضيع بضياعه ولا يراه أحد. هذا الدرس يصل الجزيرة بالعالم: نفهم أن المستودع البعيد (`Remote`) ليس خادمًا سحريًا بل مستودع `Git` آخر له اسم وعنوان، وأن `origin` مجرد اسم افتراضي لا مكانة خاصة له، وأن فروع التتبع البعيدة (`Remote-Tracking Branches`) مثل `origin/main` صور محلية محفوظة لحالة البعيد آخر مرة سألتَه، لا نوافذ حية عليه. نفكك العمليات الأربع التي تخلط بينها أغلب الأخطاء: `clone` ينسخ ويهيئ، و`fetch` يجلب دون أن يلمس عملك، و`pull` يجلب ثم يدمج أو يعيد الأساس، و`push` ينشر بشرط التقدم المستقيم. ثم نبني المصادقة الحديثة بلا كلمات مرور: مفاتيح `SSH` مقابل رموز `HTTPS` الشخصية (`Personal Access Tokens`) بحدود كلٍّ منهما، ونختم بنموذج الـ`Fork` الذي يجعل المساهمة في مشاريع لا تملكها ممكنة دون صلاحيات عليها.",
    summaryEn:
      "The opening of Unit 2 of the Git and GitHub course in the guided path, with its placement explicit: it comes after Unit 1, where you mastered the local repository—initialization, commits, branches, basic merging and history—and after command-line basics, and before any team-project course that depends on collaboration. Until now your repository was an island: a complete history on your machine alone, lost if the machine is lost and seen by no one. This lesson connects the island to the world: we understand that a remote is not a magic server but another Git repository with a name and an address, that origin is merely a default name with no special status, and that remote-tracking branches such as origin/main are locally stored snapshots of the remote's state the last time you asked, not live windows onto it. We untangle the four operations most errors confuse: clone copies and sets up, fetch downloads without touching your work, pull downloads then merges or rebases, and push publishes under a fast-forward condition. Then we build modern passwordless authentication: SSH keys versus HTTPS personal access tokens with the limits of each, and we close with the fork model that makes contributing to projects you do not own possible without permissions on them.",
    duration: "135 دقيقة",
    source: "https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: أول دروس الوحدة الثانية من دورة `Git` و`GitHub`، بعد وحدة المستودع المحلي كاملة؛ نفترض الالتزامات والفروع والدمج و`git log` و`git status` معرفةً جاهزة لا نعيد شرحها.",
      "أساسيات سطر الأوامر مفترضة: التنقل بين المجلدات، وقراءة مخرجات الأوامر ورسائل الخطأ بهدوء، وتحرير ملف نصي بسيط.",
      "حساب `GitHub` مجاني مطلوب للتطبيق العملي، ولا حاجة لأي خطة مدفوعة أو صلاحيات خاصة في هذا الدرس.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: the first lesson of Unit 2 of the Git and GitHub course, after the complete local-repository unit; commits, branches, merging, git log and git status are assumed ready knowledge we do not reteach.",
      "Command-line basics assumed: moving between folders, reading command output and error messages calmly, and editing a simple text file.",
      "A free GitHub account is required for hands-on practice; no paid plan or special permissions are needed in this lesson.",
    ],
    objectivesAr: [
      "شرح نموذج المستودع البعيد: اسم وعنوان وفروع تتبع محلية، ولماذا `origin` مجرد اتفاق لا قانون.",
      "التمييز الدقيق بين `clone` و`fetch` و`pull` و`push` واختيار العملية الآمنة لكل موقف، خاصة تفضيل `fetch` ثم الفحص قبل الدمج.",
      "إعداد تتبع المنبع (`Upstream Tracking`) وقراءة حالة التقدم والتأخر (`ahead`/`behind`) واتخاذ قرار بناءً عليها.",
      "إعداد مصادقة حديثة بمفتاح `SSH` أو رمز `HTTPS` شخصي محدود الصلاحية والمدة، وفهم متى تختار كلًّا منهما.",
      "وصف نموذج الـ`Fork` وعلاقة `origin` بـ`upstream` عند المساهمة في مشروع لا تملكه.",
    ],
    objectivesEn: [
      "Explain the remote model: a name, an address and local tracking branches, and why origin is a convention, not a law.",
      "Distinguish precisely between clone, fetch, pull and push and choose the safe operation for each situation, especially preferring fetch then inspect before merging.",
      "Set up upstream tracking and read ahead/behind state and decide based on it.",
      "Set up modern authentication with an SSH key or a scoped, expiring HTTPS personal access token, and understand when to choose each.",
      "Describe the fork model and the origin/upstream relationship when contributing to a project you do not own.",
    ],
    explanationAr: [
      "أول تصحيح ذهني: `Git` نظام موزع (`Distributed`)، فلا يوجد مستودع «رئيسي» بطبيعته؛ كل نسخة مستودع كامل بتاريخه كله، والمستودع البعيد (`Remote`) مجرد نسخة أخرى اتفق فريقك على معاملتها مرجعًا مشتركًا. حين تستنسخ من `GitHub` فأنت لا «تنزّل مشروعًا» كما تنزّل ملفًا مضغوطًا، بل تنسخ قاعدة بيانات التاريخ كاملة ثم تستخرج نسخة عمل من فرع واحد. لهذا تستطيع الالتزام والتبديل بين الفروع والبحث في السجل دون شبكة، ولهذا أيضًا لا يصل عملك إلى زملائك بمجرد الالتزام؛ الالتزام حدث محلي، والنشر حدث منفصل اسمه `push`. من يخلط الحدثين يظن عمله محفوظًا عند الفريق وهو لم يغادر جهازه، وهو من أكثر أسباب ضياع العمل شيوعًا عند تعطل الأجهزة. **القاعدة: ما لم يُدفع (`push`) فهو عندك وحدك، مهما كثرت التزاماته.**",
      "ثاني ركيزة هي فروع التتبع البعيدة. حين يجلب `Git` من `origin` فهو لا يحدّث فرعك المحلي `main` مباشرة، بل يحدّث مرجعًا محليًا للقراءة فقط اسمه `origin/main` يمثل آخر حالة معروفة لفرع `main` عند البعيد. المقارنة بين `main` و`origin/main` هي ما يخبرك به `git status` بصيغة «متقدم بالتزامين، متأخر بالتزام»: تقدمك التزامات محلية لم تُنشر، وتأخرك التزامات عند البعيد لم تدمجها بعد. لكن انتبه: هذه الصورة قديمة بقدر آخر `fetch`؛ إن دفع زميلك قبل دقيقة ولم تجلب منذ ساعة، فحالتك المعروضة كاذبة ببراءة. لهذا يبدأ العمل الجماعي المنضبط دائمًا بجلب حديث قبل أي قرار: قبل بدء فرع جديد، وقبل الدفع، وقبل الحكم بأنك «محدّث». الجلب آمن تمامًا لأنه لا يلمس فرعك ولا ملفاتك؛ هو تحديث لخريطتك عن العالم لا للعالم نفسه.",
      "العمليات الأربع إذن ليست مترادفات بل مراحل. `clone` عملية تأسيس: تنسخ التاريخ، وتنشئ بعيدًا اسمه `origin`، وتستخرج الفرع الافتراضي مع تتبع مضبوط. `fetch` تحديث خريطة: يجلب الالتزامات الجديدة ويحرّك فروع التتبع فقط. `pull` عملية مركبة: `fetch` ثم دمج (`merge`) افتراضيًا أو إعادة أساس (`rebase`) إن ضبطتَها، في فرعك الحالي تحديدًا؛ تركيبها مريح وخطير معًا لأنها تدمج قبل أن ترى ما جاء. `push` نشر مشروط: يقبل البعيد دفعك فقط إن كان تحديثًا مستقيمًا (`Fast-Forward`) أي إن فرعه الحالي سلف لالتزاماتك، وإلا رفض حمايةً لعمل غيرك من الكتابة فوقه. رفض الدفع ليس عطلًا بل `Git` يؤدي وظيفته: يقول لك إن العالم تحرك منذ آخر جلب، فاجلب وادمج أو أعد الأساس ثم ادفع. من يفهم الشرط لا يلجأ أبدًا إلى القوة (`--force`) علاجًا أول.",
      "المصادقة الحديثة لا تعرف كلمة مرور حسابك: `GitHub` أوقف قبولها لعمليات `Git` منذ سنوات. أمامك طريقان. مفاتيح `SSH`: تولّد زوجًا، يبقى الخاص على جهازك محميًا بعبارة مرور، ويُرفع العام إلى حسابك؛ بعدها تعمل العمليات بصمت ودون انتهاء، وهو الخيار الأريح لجهازك الشخصي الدائم، بشرط حماية المفتاح الخاص كأنه كلمة مرورك نفسها وعدم نسخه بين الأجهزة بلا تفكير. ورموز الوصول الشخصية (`Personal Access Tokens`) عبر `HTTPS`: رمز محدود الصلاحيات والمدة تولّده من إعدادات الحساب وتستخدمه مكان كلمة المرور، يخزّنه مدير بيانات اعتماد نظامك؛ وهو الأنسب للأجهزة المؤقتة والبيئات المقيدة المنافذ وصلاحيات دقيقة لمستودع بعينه، بثمن إدارة انتهائه وتجديده. القاعدة الأمنية واحدة في الحالتين: أقل صلاحية ممكنة، وأقصر مدة عملية، وإلغاء فوري عند الشك؛ فالمفتاح أو الرمز المسرب صلاحية كاملة باسمك حتى تلغيه.",
    ],
    explanationEn: [
      "The first mental correction: Git is a distributed system, so no repository is 'the main one' by nature; every copy is a complete repository with its full history, and a remote is just another copy your team agreed to treat as the shared reference. When you clone from GitHub you do not 'download a project' like a zip file; you copy the entire history database and then check out a working copy of one branch. That is why you can commit, switch branches and search history without a network, and also why your work does not reach teammates merely by committing; committing is a local event, and publishing is a separate event called push. Confusing the two makes people believe their work is safe with the team while it never left their machine, one of the commonest causes of lost work when devices fail. **The rule: what was not pushed exists only with you, however many commits it has.**",
      "The second pillar is remote-tracking branches. When Git fetches from origin it does not update your local main directly; it updates a read-only local reference named origin/main representing the last known state of main at the remote. Comparing main with origin/main is what git status reports as 'ahead by two, behind by one': your ahead count is unpublished local commits, your behind count is remote commits you have not merged yet. But note: this picture is as old as your last fetch; if a teammate pushed a minute ago and you have not fetched for an hour, your displayed state is innocently false. Disciplined team work therefore always starts with a fresh fetch before any decision: before starting a new branch, before pushing, before judging yourself 'up to date'. Fetching is completely safe because it touches neither your branch nor your files; it updates your map of the world, not the world itself.",
      "The four operations are thus not synonyms but stages. Clone is a founding operation: it copies history, creates a remote named origin, and checks out the default branch with tracking configured. Fetch is a map update: it downloads new commits and moves only the tracking branches. Pull is a composite operation: fetch then merge by default, or rebase if you configured it, into your current branch specifically; its composition is convenient and dangerous together because it merges before you see what arrived. Push is conditional publishing: the remote accepts your push only if it is a fast-forward, meaning its current branch is an ancestor of your commits, otherwise it refuses, protecting others' work from being overwritten. A rejected push is not a malfunction but Git doing its job: it tells you the world moved since your last fetch, so fetch and merge or rebase, then push. Whoever understands the condition never reaches for force as a first remedy.",
      "Modern authentication does not know your account password: GitHub stopped accepting it for Git operations years ago. Two paths face you. SSH keys: you generate a pair, the private key stays on your machine protected by a passphrase, and the public key is uploaded to your account; afterwards operations work silently with no expiry, the most comfortable choice for your permanent personal machine, provided you guard the private key like your password itself and do not copy it between machines thoughtlessly. Personal access tokens over HTTPS: a scoped, expiring token you generate from account settings and use in place of a password, stored by your system's credential manager; best for temporary machines, port-restricted environments and fine-grained per-repository permissions, at the price of managing expiry and renewal. The security rule is one in both cases: least privilege possible, shortest practical lifetime, immediate revocation on suspicion; a leaked key or token is full permission in your name until you revoke it.",
    ],
    sections: [
      {
        title: {
          ar: "الاستنساخ والجلب: خريطة حديثة قبل أي قرار",
          en: "Clone and fetch: a fresh map before any decision",
        },
        paragraphs: {
          ar: [
            "يبدأ العمل على مشروع قائم بالاستنساخ، ولاحظ ما يفعله الأمر خلف الكواليس: ينسخ كل الالتزامات والفروع، ويسجل البعيد باسم `origin`، ويضبط الفرع الافتراضي المحلي ليتتبع نظيره البعيد، ويستخرج ملفاته. بعدها يصبح روتينك اليومي جلبًا متكررًا: `git fetch --all --prune` يجلب من كل البعيدين ويحذف فروع التتبع التي حُذفت فروعها عند البعيد، فلا تتراكم أشباح فروع منتهية في قائمتك. ثم تنظر قبل أن تلمس: `git log --oneline main..origin/main` يعرض ما جاءك ولم تدمجه، و`git diff main...origin/main` يعرض أثره؛ بهذا يتحول الدمج من مفاجأة إلى قرار مرئي. هذا التسلسل — اجلب، انظر، قرر — هو الفرق بين مطور يثق بأداته ومطور يفاجأ بها كل أسبوع.",
            "خيار الاستنساخ الجزئي يستحق معرفة حدوده: `git clone --depth 1` يجلب آخر لقطة فقط، مفيد لفحص مشروع ضخم أو بناء سريع في أنظمة التكامل، لكنه مستودع مبتور التاريخ لا يصلح أساسًا لمساهمة جادة لأن الدمج وإعادة الأساس يحتاجان الأسلاف. ومثله الاستنساخ بفرع واحد (`--single-branch`) يقلل الحجم لكنه يخفي بقية الفروع حتى تعدّل إعداد الجلب. القاعدة: استنسخ كاملًا لعملك اليومي؛ فالتاريخ الكامل هو جوهر `Git` الموزع وسبب قدرتك على العمل دون شبكة، والاختصارات أدوات مواقف خاصة تعرف ثمنها قبل دفعها لا إعدادات افتراضية.",
          ],
          en: [
            "Work on an existing project starts with cloning, and note what the command does behind the scenes: it copies all commits and branches, registers the remote as origin, configures the local default branch to track its remote counterpart, and checks out its files. After that your daily routine is repeated fetching: git fetch --all --prune fetches from all remotes and deletes tracking branches whose remote branches were deleted, so ghosts of finished branches do not pile up in your list. Then you look before touching: git log --oneline main..origin/main shows what arrived that you have not merged, and git diff main...origin/main shows its effect; merging thus turns from a surprise into a visible decision. This sequence—fetch, look, decide—is the difference between a developer who trusts their tool and one surprised by it weekly.",
            "Partial cloning deserves knowing its limits: git clone --depth 1 fetches only the latest snapshot, useful for inspecting a huge project or a fast CI build, but it is a history-amputated repository unfit as a base for serious contribution because merging and rebasing need ancestors. Likewise single-branch cloning reduces size but hides other branches until you adjust fetch configuration. The rule: clone fully for daily work; complete history is the essence of distributed Git and the reason you can work offline, and shortcuts are special-situation tools whose price you know before paying, not defaults.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git clone git@github.com:sanad-academy/example-app.git
cd example-app
git remote -v
git branch -vv
git fetch --all --prune
git log --oneline main..origin/main
git status --branch --short`,
          explanation: {
            ar: "استنساخ عبر `SSH`، ثم عرض البعيدين وفروع التتبع، ثم جلب حديث مع تنظيف الأشباح، ثم النظر فيما جاء قبل أي دمج.",
            en: "Clone over SSH, then show remotes and tracking branches, then a fresh fetch with ghost pruning, then look at what arrived before any merge.",
          },
          expectedOutput:
            "origin  git@github.com:sanad-academy/example-app.git (fetch)\n* main  a1b2c3d [origin/main] latest commit\n## main...origin/main",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اجعل `fetch` عادة افتتاحية",
            en: "Tip: make fetch an opening habit",
          },
          body: {
            ar: "ابدأ كل جلسة عمل وكل فرع جديد بـ`git fetch` ثم انظر إلى حالة التتبع. ثوانٍ قليلة تمنع بناء عملك على أساس قديم ثم اكتشاف تباعد كبير عند الدفع، وهو أغلى وقت لاكتشافه.",
            en: "Start every work session and every new branch with git fetch, then check tracking state. A few seconds prevent building on a stale base and discovering large divergence at push time, the most expensive moment to discover it.",
          },
        },
      },
      {
        title: {
          ar: "`pull` و`push` والتتبع: النشر المشروط وقراءة التقدم والتأخر",
          en: "Pull, push and tracking: conditional publishing and reading ahead/behind",
        },
        paragraphs: {
          ar: [
            "حين تدفع فرعًا جديدًا أول مرة، يحتاج `Git` أن يعرف نظيره البعيد: `git push -u origin feature/login` ينشر الفرع ويسجل علاقة التتبع (`Upstream`)، وبعدها يكفي `git push` و`git pull` عاريين لأن الوجهة محفوظة في الإعدادات. التتبع ليس رفاهية؛ هو ما يجعل `git status` يحسب التقدم والتأخر، وما يجعل أدوات الواجهة ترسم أسهم المزامنة، وغيابه سبب رسالة «لا يوجد فرع تتبع» التي تربك المبتدئين. واضبط سلوك `pull` واعيًا: الافتراضي دمج يصنع التزام دمج عند كل تباعد، وكثير من الفرق تفضل `git config pull.rebase true` ليُعاد أساس التزاماتك المحلية فوق ما جاء، فيبقى التاريخ خطيًا؛ درس إعادة الأساس لاحقًا يفصل القرار، لكن اعلم الآن أن `pull` ليس عملية واحدة بل سياسة قابلة للضبط.",
            "رفض الدفع (`non-fast-forward`) رسالة يجب أن تقرأها كمعلومة لا كإهانة: البعيد عنده التزامات ليست في تاريخك، وقبول دفعك كما هو سيحذفها من الفرع. العلاج المنضبط ثلاث خطوات: اجلب، وادمج أو أعد الأساس محليًا حيث تستطيع حل أي تعارض بهدوء واختبار النتيجة، ثم ادفع من جديد. أما `git push --force` فيتجاوز الشرط ويكتب فوق عمل غيرك، ولا يبرَّر على فرع مشترك إلا باتفاق صريح ووعي كامل، وله بديل أأمن هو `--force-with-lease` سنفصله في درس إعادة كتابة التاريخ. وتذكّر أن الدفع ينشر الالتزامات لا ملفات العمل: تعديلات غير ملتزمة وتعديلات ملتزمة في فرع آخر لا تسافر مع دفعك، فافحص `git status` و`git log` قبل النشر كما تفحص حقيبتك قبل السفر.",
          ],
          en: [
            "When you push a new branch the first time, Git needs to know its remote counterpart: git push -u origin feature/login publishes the branch and records the upstream tracking relationship, after which bare git push and git pull suffice because the destination is saved in configuration. Tracking is not a luxury; it is what lets git status compute ahead/behind and GUI tools draw sync arrows, and its absence causes the 'no tracking branch' message that confuses beginners. Configure pull behavior deliberately: the default merge creates a merge commit at every divergence, and many teams prefer git config pull.rebase true so your local commits are rebased onto what arrived, keeping history linear; the later rebase lesson details the decision, but know now that pull is not one operation but a configurable policy.",
            "A rejected push (non-fast-forward) is a message to read as information, not insult: the remote has commits not in your history, and accepting your push as-is would remove them from the branch. The disciplined remedy is three steps: fetch, merge or rebase locally where you can resolve any conflict calmly and test the result, then push again. git push --force bypasses the condition and overwrites others' work, justified on a shared branch only by explicit agreement and full awareness, and it has a safer alternative, --force-with-lease, detailed in the history-rewriting lesson. Remember push publishes commits, not working files: uncommitted changes and commits on another branch do not travel with your push, so check git status and git log before publishing as you check your bag before travel.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git switch -c feature/login
git push -u origin feature/login
git status --branch --short
git config pull.rebase true
git pull
git push`,
          explanation: {
            ar: "إنشاء فرع ودفعه مع ضبط التتبع مرة واحدة، ثم تصبح المزامنة اليومية أمرين عاريين، مع سياسة إعادة أساس عند السحب.",
            en: "Create a branch and push it with tracking set once; daily sync then becomes two bare commands, with a rebase policy on pull.",
          },
          expectedOutput:
            "branch 'feature/login' set up to track 'origin/feature/login'.\n## feature/login...origin/feature/login",
        },
        table: {
          title: {
            ar: "جدول قرار: أي عملية مزامنة في أي موقف؟",
            en: "Decision table: which sync operation in which situation?",
          },
          headers: {
            ar: ["الموقف", "العملية", "لماذا"],
            en: ["Situation", "Operation", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بدء العمل على مشروع قائم",
                "`clone` كامل",
                "تاريخ كامل وتتبع مضبوط من أول لحظة",
              ],
              cellsEn: [
                "Starting on an existing project",
                "Full clone",
                "Complete history and tracking configured from the first moment",
              ],
            },
            {
              cellsAr: [
                "بدء جلسة أو فرع جديد",
                "`fetch --all --prune` ثم النظر",
                "خريطة حديثة دون لمس عملك",
              ],
              cellsEn: [
                "Starting a session or new branch",
                "fetch --all --prune, then look",
                "A fresh map without touching your work",
              ],
            },
            {
              cellsAr: [
                "متأخر فقط بلا التزامات محلية",
                "`pull` آمن",
                "تقدم مستقيم بلا دمج فعلي",
              ],
              cellsEn: [
                "Behind only, no local commits",
                "pull is safe",
                "Fast-forward with no real merge",
              ],
            },
            {
              cellsAr: [
                "متقدم ومتأخر معًا (تباعد)",
                "`fetch` ثم دمج أو إعادة أساس واعية",
                "ترى ما جاء قبل خلطه بعملك",
              ],
              cellsEn: [
                "Ahead and behind together (diverged)",
                "fetch, then deliberate merge or rebase",
                "You see what arrived before mixing it with your work",
              ],
            },
            {
              cellsAr: [
                "رفض الدفع لعدم الاستقامة",
                "اجلب وادمج محليًا ثم ادفع",
                "الرفض حماية لعمل غيرك لا عطل",
              ],
              cellsEn: [
                "Push rejected as non-fast-forward",
                "Fetch, merge locally, push again",
                "The rejection protects others' work; it is not a malfunction",
              ],
            },
            {
              cellsAr: [
                "فرع جديد أول مرة",
                "`push -u origin`",
                "ينشر ويسجل التتبع دفعة واحدة",
              ],
              cellsEn: [
                "A new branch the first time",
                "push -u origin",
                "Publishes and records tracking in one step",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `pull` الأعمى يدمج ما لم تره",
            en: "Warning: blind pull merges what you have not seen",
          },
          body: {
            ar: "في فرع نشط عليه عمل غير ملتزم أو تباعد كبير، قد يصنع `pull` دمجًا متعجلًا أو تعارضات في أسوأ لحظة. اجلب أولًا وانظر إلى السجل والفرق، ثم ادمج بقرار؛ الفرق ثوانٍ والندم أطول.",
            en: "On an active branch with uncommitted work or large divergence, pull can create a hasty merge or conflicts at the worst moment. Fetch first and inspect log and diff, then merge by decision; the difference is seconds, regret is longer.",
          },
        },
      },
      {
        title: {
          ar: "المصادقة ونموذج الـ`Fork`: هويتك وحدود صلاحيتك",
          en: "Authentication and the fork model: your identity and the limits of your permission",
        },
        paragraphs: {
          ar: [
            "إعداد `SSH` مرة واحدة يحررك من كلمات المرور: تولّد مفتاح `ed25519` حديثًا بعبارة مرور، وتضيف العام إلى حساب `GitHub`، وتختبر الاتصال، ثم تستخدم عناوين بصيغة `git@github.com:` في الاستنساخ والبعيدين. إن كان مستودعك الحالي بعنوان `HTTPS` فحوّله بـ`git remote set-url` دون إعادة استنساخ. أما رمز `HTTPS` فتولّده من إعدادات المطور بصلاحيات دقيقة — مستودعات محددة وصلاحية محتويات فقط مثلًا — ومدة انتهاء قصيرة، وتتركه لمدير بيانات اعتماد نظام التشغيل لا لملف نصي ولا لعنوان البعيد المضمّن فيه الرمز، لأن العنوان يظهر في الإعدادات والسجلات وينسخ بلا انتباه. وفي الحالتين راجع دوريًا قائمة مفاتيحك ورموزك في الحساب واحذف ما لا تعرفه؛ النظافة الدورية جزء من المصادقة لا زينة بعدها.",
            "نموذج الـ`Fork` يحل معضلة المساهمة بلا صلاحية: تنسخ مستودع المشروع إلى حسابك نسخة خادمية كاملة تملكها، تستنسخ نسختك محليًا فيكون `origin` هو نسختك أنت، وتضيف المشروع الأصلي بعيدًا ثانيًا باسم متعارف عليه `upstream` تجلب منه التحديثات ولا تدفع إليه أبدًا. تعمل في فرع بفرعك، تدفع إلى `origin`، ثم تفتح طلب سحب (`Pull Request`) من نسختك إلى الأصل — وهو موضوع الدرس التالي. إبقاء نسختك محدثة يكون بجلب `upstream` ودمج فرعه الرئيسي في فرعك أو إعادة أساس فرع عملك فوقه قبل فتح الطلب، حتى لا تقدم مساهمة مبنية على ماضٍ بعيد. لاحظ جمال النموذج: صلاحياتك كاملة على نسختك وصفر على الأصل، ومع ذلك التعاون كامل؛ الفصل بين الملكية والمساهمة هو ما جعل المصدر المفتوح يتسع لملايين المساهمين.",
          ],
          en: [
            "Setting up SSH once frees you from passwords: generate a modern ed25519 key with a passphrase, add the public key to your GitHub account, test the connection, then use git@github.com: style addresses in clones and remotes. If your current repository uses an HTTPS address, convert it with git remote set-url without re-cloning. An HTTPS token you generate from developer settings with fine-grained permissions—specific repositories and contents permission only, for example—and a short expiry, leaving it to the operating system's credential manager, not a text file nor embedded in the remote address, because the address appears in configuration and logs and gets copied carelessly. In both cases periodically review your account's key and token list and delete what you do not recognize; periodic hygiene is part of authentication, not decoration after it.",
            "The fork model solves contributing without permission: you copy the project's repository into your account as a full server-side copy you own, clone your copy locally so origin is your own copy, and add the original project as a second remote conventionally named upstream, from which you fetch updates and to which you never push. You work on a branch in your copy, push to origin, then open a pull request from your copy to the original—the next lesson's topic. Keeping your copy fresh means fetching upstream and merging its main branch into yours, or rebasing your work branch onto it before opening the request, so you do not submit a contribution built on a distant past. Note the model's beauty: your permissions are complete on your copy and zero on the original, yet collaboration is complete; separating ownership from contribution is what let open source scale to millions of contributors.",
          ],
        },
        code: {
          language: "bash",
          snippet: `ssh-keygen -t ed25519 -C "you@example.com"
cat ~/.ssh/id_ed25519.pub
ssh -T git@github.com
git remote add upstream https://github.com/original/project.git
git fetch upstream
git remote -v`,
          explanation: {
            ar: "توليد مفتاح حديث ورفع العام إلى الحساب واختبار الاتصال، ثم إضافة الأصل بعيدًا ثانيًا باسم `upstream` للجلب فقط في نموذج الـ`Fork`.",
            en: "Generate a modern key, upload the public half to the account and test the connection, then add the original as a second remote named upstream for fetching only in the fork model.",
          },
          expectedOutput:
            "Hi username! You have authenticated, but GitHub does not provide shell access.\norigin    git@github.com:you/project.git (fetch)\nupstream  https://github.com/original/project.git (fetch)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: المفتاح الخاص لا يغادر جهازك أبدًا",
            en: "Security: the private key never leaves your machine",
          },
          body: {
            ar: "الملف بلا امتداد `.pub` هو هويتك الكاملة؛ لا تلصقه في محادثة ولا ترفعه لمستودع ولا ترسله لأحد يطلبه. من يملكه يتصرف باسمك حتى تحذف العام المقابل من حسابك، فعامله ككلمة مرورك واحمِه بعبارة مرور.",
            en: "The file without the .pub extension is your full identity; never paste it in a chat, commit it, or send it to anyone who asks. Whoever holds it acts in your name until you delete the matching public key from your account, so treat it like your password and protect it with a passphrase.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الظن أن الالتزام نشرٌ وأن العمل محفوظ عند الفريق",
          en: "Assuming committing is publishing and work is safe with the team",
        },
        body: {
          ar: "الالتزام محلي بالكامل؛ أسبوع من الالتزامات دون دفع يضيع بقرص واحد معطل. ادفع فروع عملك بانتظام حتى قبل اكتمالها، فالفرع البعيد نسخة احتياطية حية ولو كان مسودة.",
          en: "Committing is entirely local; a week of commits without pushing is lost with one failed disk. Push your work branches regularly even before completion; a remote branch is a living backup even as a draft.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "معالجة رفض الدفع بالقوة بدل الجلب والدمج",
          en: "Treating a rejected push with force instead of fetch and merge",
        },
        body: {
          ar: "`--force` على فرع مشترك يكتب فوق التزامات زملائك وقد يحذفها من الفرع نهائيًا. الرفض معلومة أن العالم تحرك؛ اجلب وادمج أو أعد الأساس محليًا واختبر ثم ادفع، واترك القوة لاتفاقات صريحة نادرة.",
          en: "--force on a shared branch overwrites teammates' commits and may remove them from the branch permanently. The rejection is information that the world moved; fetch, merge or rebase locally, test, then push, and leave force for rare explicit agreements.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تضمين الرمز في عنوان البعيد أو صلاحيات واسعة بلا انتهاء",
          en: "Embedding the token in the remote URL or broad permissions with no expiry",
        },
        body: {
          ar: "العنوان المضمّن فيه رمز يظهر في `git remote -v` وملف الإعدادات ولقطات الشاشة، فيتسرب بلا قصد. استخدم مدير بيانات الاعتماد، وصلاحيات دقيقة لمستودعات محددة، ومدة انتهاء قصيرة، وألغِ فورًا عند أي شك.",
          en: "A URL with an embedded token appears in git remote -v, the config file and screenshots, leaking unintentionally. Use the credential manager, fine-grained permissions for specific repositories, short expiry, and revoke immediately on any suspicion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مزامنة واعية من الاستنساخ إلى الدفع",
          en: "Exercise 1: deliberate sync from clone to push",
        },
        prompt: {
          ar: "استنسخ مستودعًا تجريبيًا تملكه، وأنشئ فرع عمل، وادفعه مع التتبع، ثم اصنع التزامًا ثانيًا من واجهة `GitHub` على الفرع الرئيسي، واجلب وانظر إلى الفرق قبل دمج أي شيء، ووثّق ما رأيته.",
          en: "Clone a practice repository you own, create a work branch, push it with tracking, then make a second commit from the GitHub web interface on the main branch, fetch and inspect the difference before merging anything, and document what you saw.",
        },
        requirements: {
          ar: [
            "اعرض `git remote -v` و`git branch -vv` وفسّر كل سطر فيهما كتابةً.",
            "استخدم `git log --oneline main..origin/main` بعد الجلب وقبل الدمج، واذكر ما يعنيه كل التزام ظاهر.",
            "ادمج بقرار صريح ثم ادفع، وأثبت بحالة التتبع أنك لست متقدمًا ولا متأخرًا.",
          ],
          en: [
            "Show git remote -v and git branch -vv and explain every line in writing.",
            "Use git log --oneline main..origin/main after fetching and before merging, stating what each shown commit means.",
            "Merge by explicit decision then push, and prove with tracking state that you are neither ahead nor behind.",
          ],
        },
        hint: {
          ar: "لاحظ أن `origin/main` تحرك بالجلب وحده بينما بقي `main` المحلي مكانه؛ هذا الفصل بين الخريطة والعمل هو قلب الدرس.",
          en: "Notice origin/main moved by fetching alone while local main stayed put; this separation between map and work is the heart of the lesson.",
        },
        solution: {
          language: "bash",
          code: `git clone git@github.com:you/practice.git
cd practice
git remote -v
git switch -c feature/practice
git push -u origin feature/practice
# الآن عدّل README على واجهة GitHub، التزم لـmain، ثم:
git fetch --all --prune
git log --oneline main..origin/main
git switch main
git merge origin/main
git status --branch --short`,
          explanation: {
            ar: "الاستنساخ أسس `origin` والتتبع، والدفع بـ`-u` سجل تتبع الفرع، والجلب حدّث الخريطة فقط، والنظر قبل الدمج جعل القرار مرئيًا، والحالة الأخيرة نظيفة بلا تقدم ولا تأخر.",
            en: "Cloning founded origin and tracking, pushing with -u recorded branch tracking, fetching updated only the map, looking before merging made the decision visible, and the final state is clean with no ahead or behind.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إعداد مساهمة بـ`Fork` كاملة البعيدين",
          en: "Exercise 2: setting up a fork contribution with both remotes",
        },
        prompt: {
          ar: "اختر مشروعًا مفتوح المصدر صغيرًا، واصنع `Fork` إلى حسابك، واستنسخ نسختك، وأضف الأصل باسم `upstream`، وحدّث نسختك منه، وأنشئ فرع مساهمة دون دفع أي شيء إلى الأصل.",
          en: "Pick a small open-source project, fork it to your account, clone your copy, add the original as upstream, update your copy from it, and create a contribution branch without pushing anything to the original.",
        },
        requirements: {
          ar: [
            "`origin` يشير إلى نسختك أنت و`upstream` إلى المشروع الأصلي، ويثبت ذلك `git remote -v`.",
            "فرعك الرئيسي المحلي محدّث من `upstream` قبل إنشاء فرع المساهمة.",
            "فرع المساهمة مدفوع إلى `origin` فقط مع التتبع، ولا محاولة دفع إلى `upstream`.",
          ],
          en: [
            "origin points to your copy and upstream to the original project, proven by git remote -v.",
            "Your local main branch is updated from upstream before creating the contribution branch.",
            "The contribution branch is pushed to origin only with tracking, with no attempt to push to upstream.",
          ],
        },
        hint: {
          ar: "إن اختلط عليك الاتجاه تذكّر: تدفع حيث تملك (`origin`) وتجلب ممن تتعلم منه (`upstream`)؛ عكس ذلك إما مستحيل الصلاحية أو خطأ ملكية.",
          en: "If directions blur, remember: you push where you own (origin) and fetch from whom you learn (upstream); the reverse is either permission-impossible or an ownership mistake.",
        },
        solution: {
          language: "bash",
          code: `git clone git@github.com:you/project.git
cd project
git remote add upstream https://github.com/original/project.git
git fetch upstream
git switch main
git merge upstream/main
git push origin main
git switch -c fix/readme-typo
git push -u origin fix/readme-typo
git remote -v`,
          explanation: {
            ar: "نسختك هي `origin` القابلة للدفع، والأصل `upstream` للجلب فقط؛ التحديث منه قبل التفرع يضمن مساهمة مبنية على الحاضر لا الماضي، والدفع يبقى داخل ملكيتك.",
            en: "Your copy is the pushable origin and the original is fetch-only upstream; updating from it before branching guarantees a contribution built on the present, and pushing stays within your ownership.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المستودع البعيد نسخة كاملة أخرى لا خادم رئيسي بطبيعته، و`origin` اسم اتفاقي، والالتزام محلي والنشر حدث منفصل اسمه `push`.",
      "فروع التتبع مثل `origin/main` صور محلية لآخر جلب؛ اجلب قبل أي قرار لأن حالتك المعروضة قديمة بقدر آخر `fetch`.",
      "`fetch` يحدّث الخريطة بأمان، و`pull` يجلب ثم يدمج أو يعيد الأساس، و`push` نشر مشروط بالاستقامة ورفضه حماية لا عطل.",
      "المصادقة الحديثة مفاتيح `SSH` لجهازك الدائم أو رموز `HTTPS` دقيقة الصلاحية قصيرة المدة، ولا كلمة مرور حساب أبدًا.",
      "نموذج الـ`Fork` يفصل الملكية عن المساهمة: تدفع إلى نسختك `origin` وتجلب من الأصل `upstream` وتقترح بطلب سحب.",
    ],
    takeawaysEn: [
      "A remote is another complete copy, not a main server by nature, origin is a conventional name, committing is local and publishing is a separate event called push.",
      "Tracking branches like origin/main are local snapshots of the last fetch; fetch before any decision because your displayed state is as old as your last fetch.",
      "Fetch safely updates the map, pull fetches then merges or rebases, and push is fast-forward-conditional publishing whose rejection is protection, not malfunction.",
      "Modern authentication is SSH keys for your permanent machine or fine-grained short-lived HTTPS tokens, never the account password.",
      "The fork model separates ownership from contribution: you push to your copy origin, fetch from the original upstream, and propose with a pull request.",
    ],
    glossary: [
      {
        term: "Remote",
        definition: {
          ar: "مستودع بعيد: نسخة `Git` أخرى مسجلة باسم وعنوان في مستودعك، تتبادل معها الالتزامات جلبًا ودفعًا.",
          en: "A remote: another Git repository registered with a name and address in your repository, with which you exchange commits by fetching and pushing.",
        },
      },
      {
        term: "Remote-Tracking Branch",
        definition: {
          ar: "فرع تتبع بعيد مثل `origin/main`: مرجع محلي للقراءة يمثل آخر حالة معروفة لفرع البعيد عند آخر جلب.",
          en: "A remote-tracking branch such as origin/main: a read-only local reference representing the last known state of the remote branch at the last fetch.",
        },
      },
      {
        term: "Upstream",
        definition: {
          ar: "المنبع: الفرع البعيد الذي يتبعه فرعك المحلي للمزامنة وحساب التقدم والتأخر، ويُضبط عند أول دفع بـ`-u`.",
          en: "Upstream: the remote branch your local branch tracks for sync and ahead/behind computation, set at first push with -u.",
        },
      },
      {
        term: "Fast-Forward",
        definition: {
          ar: "تقدم مستقيم: تحديث فرع إلى سليل مباشر منه دون التزام دمج، وهو شرط قبول الدفع العادي.",
          en: "Fast-forward: updating a branch to a direct descendant without a merge commit, the condition for accepting an ordinary push.",
        },
      },
      {
        term: "Fork",
        definition: {
          ar: "نسخة خادمية من مستودع إلى حسابك تملكها كاملة، تساهم منها إلى الأصل بطلبات سحب دون صلاحية عليه.",
          en: "A server-side copy of a repository into your account that you fully own, from which you contribute to the original via pull requests without permission on it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-remotes-github-demo.js
// يحاكي تباعد محلي/بعيد: fetch يحرك لقطة التتبع
// فقط؛ الدفع يُقبل كتقدم سريع فقط.

function makeRepo(name) {
  return { name: name, commits: [], parent: {} };
}
function commit(repo, id, parentId) {
  repo.commits.push(id);
  repo.parent[id] = parentId || null;
}
function isAncestor(repo, maybeAncestor, id) {
  let cur = id;
  while (cur) {
    if (cur === maybeAncestor) return true;
    cur = repo.parent[cur];
  }
  return false;
}

const remote = makeRepo("origin");
const local = makeRepo("local");
commit(remote, "A", null); commit(remote, "B", "A");
commit(local, "A", null); commit(local, "B", "A");

let originMain = "B"; // لقطة تتبع بعد الاستنساخ
let localMain = "B";

// زميل يدفع C للبعيد؛ خريطتنا قديمة حتى fetch.
commit(remote, "C", "B");
console.log("Before fetch, status thinks: up to date (stale map)");
originMain = "C"; // git fetch: اللقطة فقط تتحرك
console.log("After fetch: local main=" + localMain + " origin/main=" + originMain + " -> behind 1");

// نلتزم D محليًا دون دمج C: تباعد.
commit(local, "D", "B"); localMain = "D";
console.log("After local commit D: ahead 1, behind 1 (diverged)");

function tryPush() {
  const remoteTip = remote.commits[remote.commits.length - 1];
  if (isAncestor(local, remoteTip, localMain) || remoteTip === localMain) {
    console.log("push accepted (fast-forward) -> origin/main=" + localMain);
    originMain = localMain;
    return true;
  }
  console.log("push REJECTED (non-fast-forward): remote has " + remoteTip + " not in our history");
  return false;
}
tryPush();

// ادمج C في السجل المحلي، ثم الدفع ينجح.
commit(local, "M", "D"); local.parent["M2"] = "C"; localMain = "M";
console.log("Merged origin/main locally (merge commit M), now testing push again:");
const remoteTip2 = remote.commits[remote.commits.length - 1];
console.log("Remote tip " + remoteTip2 + " is now incorporated -> push would fast-forward.");
console.log("Lesson: fetch updates the map, push publishes only fast-forwards.");`,
    quiz: [
      {
        questionAr:
          "زميلك دفع التزامًا قبل دقيقة، و`git status` عندك يقول إن فرعك محدّث تمامًا. ما التفسير والخطوة الصحيحة؟",
        questionEn:
          "Your teammate pushed a commit a minute ago, yet git status says your branch is fully up to date. What is the explanation and correct step?",
        optionsAr: [
          "حالتك مبنية على آخر `fetch`؛ `origin/main` صورة قديمة، فاجلب أولًا ثم احكم على التقدم والتأخر",
          "`GitHub` لم ينشر التزامه بعد؛ انتظر ساعة",
          "فرعك لا يتتبع البعيد أصلًا؛ احذفه وأعد إنشاءه",
          "الحالة صحيحة دائمًا لأن `Git` متصل حيًا بالبعيد",
        ],
        optionsEn: [
          "Your state is based on the last fetch; origin/main is a stale snapshot, so fetch first then judge ahead/behind",
          "GitHub has not published his commit yet; wait an hour",
          "Your branch does not track the remote at all; delete and recreate it",
          "The state is always correct because Git is live-connected to the remote",
        ],
        answer: 0,
        explanationAr:
          "فروع التتبع صور محلية لآخر جلب لا نوافذ حية؛ بلا جلب حديث حكمك على التزامن مبني على خريطة قديمة.",
        explanationEn:
          "Tracking branches are local snapshots of the last fetch, not live windows; without a fresh fetch your sync judgment rests on a stale map.",
      },
      {
        questionAr:
          "دفعك رُفض برسالة `non-fast-forward` على فرع مشترك. ما التصرف المنضبط؟",
        questionEn:
          "Your push was rejected as non-fast-forward on a shared branch. What is the disciplined action?",
        optionsAr: [
          "ادفع بـ`--force` فورًا فعملك أحدث",
          "اجلب، وادمج أو أعد الأساس محليًا واختبر، ثم ادفع من جديد؛ الرفض حماية لالتزامات زملائك",
          "احذف الفرع البعيد وأعد دفعه من الصفر",
          "التزم مرة أخرى فوق عملك ثم ادفع",
        ],
        optionsEn: [
          "Push with --force immediately since your work is newer",
          "Fetch, merge or rebase locally and test, then push again; the rejection protects teammates' commits",
          "Delete the remote branch and push it from scratch",
          "Commit once more on top of your work, then push",
        ],
        answer: 1,
        explanationAr:
          "البعيد عنده التزامات ليست في تاريخك؛ القوة تكتب فوقها. الدمج المحلي الهادئ ثم الدفع هو العلاج الذي صمم النظام لأجله.",
        explanationEn:
          "The remote has commits not in your history; force would overwrite them. Calm local merging then pushing is the remedy the system was designed for.",
      },
      {
        questionAr:
          "تساهم في مشروع مفتوح المصدر عبر `Fork`. أي ترتيب بعيدين صحيح وأين تدفع فرعك؟",
        questionEn:
          "You contribute to an open-source project via a fork. Which remote arrangement is correct and where do you push your branch?",
        optionsAr: [
          "`origin` هو الأصل و`upstream` نسختك، وتدفع إلى الأصل",
          "بعيد واحد يكفي لأن النسختين متطابقتان دائمًا",
          "`origin` نسختك التي تملكها وتدفع إليها، و`upstream` الأصل الذي تجلب منه فقط ثم تقترح بطلب سحب",
          "تدفع إلى البعيدين معًا لضمان الوصول",
        ],
        optionsEn: [
          "origin is the original and upstream is your copy, and you push to the original",
          "One remote suffices because the copies are always identical",
          "origin is your owned copy you push to, upstream is the original you only fetch from, then you propose with a pull request",
          "You push to both remotes to guarantee arrival",
        ],
        answer: 2,
        explanationAr:
          "تدفع حيث تملك وتجلب ممن تتعلم منه؛ صلاحيتك كاملة على نسختك وصفر على الأصل، وطلب السحب جسر الاقتراح بينهما.",
        explanationEn:
          "You push where you own and fetch from whom you learn; your permission is complete on your copy and zero on the original, and the pull request is the proposal bridge between them.",
      },
      {
        questionAr:
          "مطور وضع رمز وصول واسع الصلاحية بلا انتهاء داخل عنوان البعيد ليتجنب إدخاله. ما الحكم الأصح؟",
        questionEn:
          "A developer embedded a broad, non-expiring access token in the remote URL to avoid typing it. What is the soundest judgment?",
        optionsAr: [
          "ممارسة ذكية توفر الوقت بلا مخاطرة",
          "مقبولة إن كان المستودع خاصًا",
          "مقبولة إن لم يشارك لقطات شاشة أبدًا",
          "خطأ أمني مركب: العنوان يظهر في الإعدادات والمخرجات فيتسرب، والصلاحية الواسعة بلا انتهاء تعظم الضرر؛ استخدم مدير اعتماد ورمزًا دقيقًا قصير المدة أو مفتاح `SSH`",
        ],
        optionsEn: [
          "A smart practice saving time with no risk",
          "Acceptable if the repository is private",
          "Acceptable if he never shares screenshots",
          "A compound security error: the URL appears in config and output so it leaks, and broad non-expiring permission maximizes damage; use a credential manager with a fine-grained short-lived token or an SSH key",
        ],
        answer: 3,
        explanationAr:
          "الأسرار لا تعيش في العناوين ولا بصلاحيات مفتوحة؛ أقل صلاحية وأقصر مدة وتخزين في مدير اعتماد هي القاعدة في كل مصادقة حديثة.",
        explanationEn:
          "Secrets do not live in URLs nor with open-ended permission; least privilege, shortest lifetime and credential-manager storage are the rule in all modern authentication.",
      },
    ],
  },
  {
    slug: "git-pull-requests-reviews",
    titleAr:
      "طلبات السحب (`Pull Requests`) والمراجعة: التشريح والمسودات وآداب النقد و`CODEOWNERS` وحماية الفروع وقرار الدمج",
    titleEn:
      "Pull requests and reviews: anatomy, drafts, review etiquette, CODEOWNERS, branch protection and the merge decision",
    summaryAr:
      "الدرس الثاني من الوحدة الثانية في دورة `Git` و`GitHub` ضمن المسار الموجّه، بعد درس المستودعات البعيدة مباشرة: تعلمتَ أن تدفع فرعك إلى البعيد، والآن تتعلم كيف يتحول الفرع المدفوع إلى تغيير مقبول في الفرع الرئيسي دون أن يتحول الفريق إلى ساحة معركة أو بوابة مفتوحة بلا حراسة. طلب السحب (`Pull Request`) ليس زر دمج بل وحدة عمل اجتماعية وتقنية معًا: عنوان يشرح القصد، ووصف يجيب لماذا وماذا وكيف اختُبر، وفرق (`Diff`) صغير قابل للمراجعة، وفحوص آلية، ومراجعون مسؤولون، وقرار دمج واعٍ بين الدمج الحافظ للتاريخ (`Merge Commit`) والضغط (`Squash`) وإعادة الأساس (`Rebase Merge`). نفهم طلبات المسودة (`Draft PRs`) بوصفها إشارة مبكرة لا اعترافًا بالنقص، وآداب المراجعة التي تنقد الشيفرة لا صاحبها وتميز الحاجب من الاقتراح، وملف `CODEOWNERS` الذي يوزع ملكية المراجعة تلقائيًا، وحماية الفروع (`Branch Protection`) التي تحول اتفاقات الفريق الشفهية إلى قواعد يفرضها النظام. الهدف أن تفتح طلبًا يُراجَع بسرعة وتراجع طلبًا يُصلَح بلا جروح، وأن تختار استراتيجية الدمج بمعايير لا بعادات موروثة.",
    summaryEn:
      "The second lesson of Unit 2 in the Git and GitHub course within the guided path, immediately after the remotes lesson: you learned to push your branch to the remote, and now you learn how a pushed branch becomes an accepted change in the main branch without the team turning into a battlefield or an unguarded open gate. A pull request is not a merge button but a social and technical unit of work together: a title explaining intent, a description answering why, what and how it was tested, a small reviewable diff, automated checks, responsible reviewers, and a deliberate merge decision among merge commit, squash and rebase merge. We understand draft PRs as an early signal, not a confession of inadequacy, review etiquette that critiques code not its author and distinguishes blocking from suggestion, the CODEOWNERS file that distributes review ownership automatically, and branch protection that turns verbal team agreements into rules the system enforces. The goal is to open a request that gets reviewed quickly and review one that gets fixed without wounds, choosing the merge strategy by criteria, not inherited habits.",
    duration: "135 دقيقة",
    source:
      "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: ثاني دروس الوحدة الثانية، بعد درس المستودعات البعيدة؛ نفترض أنك تدفع فرعًا مع التتبع وتفهم `origin` والـ`Fork` دون إعادة شرح.",
      "فروع والتزامات الوحدة الأولى مفترضة: إنشاء فرع عمل قصير العمر والتزام برسالة واضحة وفحص الفرق قبل الدفع.",
      "لا صلاحيات إدارية مطلوبة للتعلم؛ إعدادات حماية الفروع و`CODEOWNERS` تُشرح بمثال مستودع تملكه للتجربة.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: the second lesson of Unit 2, after the remotes lesson; we assume you push a branch with tracking and understand origin and forks without reteaching.",
      "Unit 1 branches and commits assumed: creating a short-lived work branch, committing with a clear message and inspecting the diff before pushing.",
      "No admin permissions required to learn; branch protection and CODEOWNERS settings are explained with a repository you own for experimentation.",
    ],
    objectivesAr: [
      "تشريح طلب السحب: فرع مصدر وهدف وعنوان ووصف وفرق وفحوص ومراجعون، وكتابة وصف يجيب لماذا وماذا وكيف اختُبر.",
      "استخدام طلبات المسودة (`Draft PRs`) للإشارة المبكرة وطلب رأي مبكر دون إزعاج المراجعين بطلب غير جاهز.",
      "ممارسة آداب مراجعة تنقد الشيفرة لا صاحبها، وتميز الملاحظة الحاجبة من الاقتراح الاختياري وتقترح بديلًا قابلًا للتطبيق.",
      "إعداد `CODEOWNERS` وحماية فرع (`Branch Protection`) بموافقات وفحوص مطلوبة وحظر الدفع المباشر والقسري.",
      "الاختيار الواعي بين `Merge Commit` و`Squash` و`Rebase Merge` بمعايير حجم الفرع وجودة التزاماته وحاجة التاريخ.",
    ],
    objectivesEn: [
      "Dissect a pull request: source and target branches, title, description, diff, checks and reviewers, and write a description answering why, what and how it was tested.",
      "Use draft PRs for early signaling and early opinion without bothering reviewers with an unready request.",
      "Practice review etiquette critiquing code not its author, distinguishing blocking notes from optional suggestions and proposing applicable alternatives.",
      "Set up CODEOWNERS and branch protection with required approvals and checks and blocked direct and force pushes.",
      "Choose deliberately among merge commit, squash and rebase merge by branch size, commit quality and history needs.",
    ],
    explanationAr: [
      "طلب السحب اقتراح مهيكل: فرعي فيه كذا، أريد دمجه في الفرع الرئيسي، وهذا مبرري ودليلي. قوته ليست في زر الدمج بل في أنه يجعل التغيير قابلًا للفحص قبل أن يصبح واقعًا: فرق مرئي سطرًا سطرًا، وتعليقات ملتصقة بمواضعها، وفحوص آلية تعمل على الدمج المقترح نفسه، وسجل نقاش يبقى مرجعًا لمن يسأل بعد سنة لماذا تغير هذا السطر. لهذا حجم الطلب هو أول عامل جودة: فرق من مئة سطر يُراجَع بعمق في دقائق، وفرق من ثلاثة آلاف سطر يُوقَّع بلا قراءة مهما حسنت النيات؛ فالمراجع البشري له سعة انتباه محدودة والطلب العملاق يستنزفها في أول ملف. **القاعدة الذهبية: طلب صغير واحد لغرض واحد**، وإن كبر العمل قسّمه سلسلة طلبات مترابطة كلٌّ منها مفهوم وحده، وستكتشف أن سرعة الدمج ترتفع لا تنخفض لأن المراجعة صارت ممكنة فعلًا.",
      "وصف الطلب هو نصف المراجعة قبل أن تبدأ. العنوان يلخص القصد بصيغة فعل ونتيجة، والوصف يجيب ثلاثة أسئلة: لماذا هذا التغيير (المشكلة أو القصة المرتبطة)، وماذا تغير باختصار لا يعيد سرد الفرق، وكيف اختبرتَه (أوامر شغلتها، حالات جربتها، لقطات إن كانت واجهة). أضف ما لم تفعله عمدًا وحدود المخاطرة وخطوات التراجع إن كان التغيير حساسًا. طلب المسودة (`Draft`) أداة توقيت: تفتحه مبكرًا لتشغيل الفحوص الآلية ورؤية الفرق بعينك وإشارة الفريق أنك تعمل على هذا، دون طلب مراجعة رسمية؛ وحين يجهز تحوله إلى جاهز (`Ready for Review`) فيُستدعى المراجعون. من ينتظر الكمال قبل الفتح يفاجأ بتعارضات وفحوص فاشلة في آخر لحظة، ومن يفتح جاهزًا وهو ناقص يدرّب فريقه على تجاهل طلباته؛ المسودة تحل المعضلتين بإشارة صادقة عن الجاهزية.",
      "المراجعة مهارة اجتماعية بأدوات تقنية. انقد الشيفرة لا صاحبها: «هذا الاستعلام سينفذ مرة لكل صف فيبطئ القائمة» لا «أنت لا تفهم قواعد البيانات». ميّز صراحة بين الحاجب الذي يمنع الدمج (خلل، ثغرة، كسر عقد) والاقتراح الاختياري (تسمية أجمل، تبسيط ممكن) بوسم واضح مثل `blocking:` و`nit:` حتى يعرف المؤلف ما يجب وما يستحسن. اقترح بديلًا قابلًا للتطبيق بدل رفض مجرد، واسأل حين لا تفهم بدل افتراض الخطأ، واثنِ على الحل الجيد بصدق فالثناء معلومة أيضًا. وعلى المؤلف: لا تأخذ النقد شخصيًا، ورد على كل ملاحظة بإصلاح أو تعليل، ولا تحل خيوط النقاش صامتًا دون رد، وادفع إصلاحاتك التزامات إضافية على الفرع نفسه فيتحدث الطلب تلقائيًا. المراجعة الجيدة ترفع جودة الشيفرة ومهارة الفريق معًا؛ المراجعة السامة ترفع الاستقالات.",
      "حين يكبر الفريق لا تكفي النوايا؛ تحتاج قواعد يفرضها النظام. ملف `CODEOWNERS` يربط مسارات بمالكين — فريق دفع لملفات الدفع، فريق واجهة لمكوناتها — فيُطلب رأيهم تلقائيًا عند لمس ملفاتهم، فلا يعتمد توزيع المراجعة على ذاكرة المؤلف. وحماية الفرع الرئيسي (`Branch Protection`) أو قواعد المستودع (`Rulesets`) تفرض: لا دفع مباشر، وموافقة مراجع واحد أو أكثر، وفحوص حالة ناجحة (`Status Checks`) قبل الدمج، وحظر الدفع القسري والحذف، وربما موافقة مالكي الشيفرة وحداثة الفرع مع الهدف. هذه القواعد ليست بيروقراطية بل ذاكرة مؤسسية: اتفاق «لا ندمج دون مراجعة وفحص أخضر» يتحول من وعد يُنسى تحت ضغط إصدار إلى خاصية نظام لا تُنسى. اضبطها متدرجة: ابدأ بموافقة واحدة وفحص بناء، ثم شدد حيث أظهرت الحوادث الحاجة، لأن حماية خانقة تدفع الفريق للالتفاف حولها.",
    ],
    explanationEn: [
      "A pull request is a structured proposal: my branch contains this, I want it merged into main, and here are my justification and evidence. Its power is not the merge button but making change inspectable before it becomes reality: a line-by-line visible diff, comments attached to their locations, automated checks running on the proposed merge itself, and a discussion record that remains a reference for whoever asks a year later why this line changed. That is why request size is the first quality factor: a hundred-line diff is reviewed deeply in minutes, a three-thousand-line diff gets rubber-stamped however good the intentions; a human reviewer has limited attention capacity and a giant request exhausts it in the first file. **The golden rule: one small request for one purpose**, and if the work grows, split it into a chain of related requests each understandable alone, and you will find merge speed rises, not falls, because review became actually possible.",
      "The request description is half the review before it starts. The title summarizes intent as verb and outcome, and the description answers three questions: why this change (the problem or linked story), what changed briefly without re-narrating the diff, and how you tested it (commands run, cases tried, screenshots if UI). Add what you deliberately did not do, the risk boundary and rollback steps if the change is sensitive. A draft request is a timing tool: you open it early to run automated checks, see the diff with your own eyes and signal the team you are working on this, without requesting formal review; when ready you convert it to ready for review and reviewers are summoned. Whoever waits for perfection before opening is surprised by conflicts and failing checks at the last moment, and whoever opens ready while incomplete trains the team to ignore their requests; the draft solves both dilemmas with an honest readiness signal.",
      "Review is a social skill with technical tools. Critique code not its author: 'this query will run once per row and slow the list' not 'you do not understand databases'. Distinguish explicitly between blocking, which prevents merging (a bug, a vulnerability, a broken contract), and optional suggestion (a nicer name, a possible simplification) with clear tags like blocking: and nit: so the author knows what must and what merely should. Propose an applicable alternative instead of bare rejection, ask when you do not understand instead of assuming error, and praise good solutions honestly, for praise is information too. And the author: do not take critique personally, respond to every note with a fix or a justification, do not silently resolve discussion threads without reply, and push your fixes as additional commits on the same branch so the request updates automatically. Good review raises code quality and team skill together; toxic review raises resignations.",
      "When the team grows, intentions do not suffice; you need rules the system enforces. The CODEOWNERS file maps paths to owners—a payments team for payment files, a UI team for its components—so their review is requested automatically when their files are touched, and review distribution does not depend on the author's memory. Protecting the main branch (branch protection or rulesets) enforces: no direct pushes, one or more reviewer approvals, successful status checks before merging, blocked force pushes and deletion, and perhaps code-owner approval and branch freshness with the target. These rules are not bureaucracy but institutional memory: the agreement 'we do not merge without review and green checks' turns from a promise forgotten under release pressure into a system property that cannot be forgotten. Tune them gradually: start with one approval and a build check, then tighten where incidents showed need, because suffocating protection pushes the team to circumvent it.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح طلب يُراجَع بسرعة: صغير، موصوف، مختبر",
          en: "Anatomy of a quickly reviewed request: small, described, tested",
        },
        paragraphs: {
          ar: [
            "قبل فتح الطلب راجع فرقك بنفسك كما سيراه المراجع: `git diff origin/main...HEAD` يعرض ما سيقترحه فرعك بالضبط منذ نقطة تفرعه، وستندهش كم ملف تجريبي وسطر تنقيح يتسلل. نظف، ثم ادفع، ثم افتح بوصف مهيكل: سياق وسبب، ملخص تغيير، خطة اختبار منفذة فعلًا لا وعود، وروابط قصص أو قضايا بصيغة تغلقها عند الدمج مثل `Closes #42` إن كان ذلك مقصودًا. عيّن مراجعين محددين لا بثًا عامًا، فالمسؤولية المسماة تتحرك والمسؤولية الجماعية تنتظر. واستخدم قالب طلب (`Pull Request Template`) في مستودعك يفرض هذه الأقسام على كل طلب، فيصبح الوصف الجيد افتراضيًا لا بطولة فردية؛ درس القضايا والقوالب لاحقًا يعمق ذلك.",
            "أثناء المراجعة يتحرك الطلب بالتزامات إضافية على فرعه: ادفع إصلاحاتك فيتحدث الفرق والفحوص تلقائيًا، ورد على الخيوط بما فعلت، واطلب إعادة مراجعة صراحة بعد الإصلاحات الجوهرية بدل افتراض أن المراجع يراقب. إن طال عمر الفرع وتقدم الرئيسي كثيرًا، حدّث فرعك بدمج الرئيسي فيه أو إعادة أساسه — بوعي لدرس إعادة كتابة التاريخ — حتى تختبر الفحوص دمجًا قريبًا من الواقع لا ماضيًا بعيدًا. وحين تتعارض الفحوص مع رأي المراجع أو يطول النقاش على نقطة ذوق، صعّد لقرار فريق موثق بدل حرب استنزاف في الخيوط؛ الطلب وسيلة قرار لا ساحة إثبات ذات.",
          ],
          en: [
            "Before opening the request, review your own diff as the reviewer will see it: git diff origin/main...HEAD shows exactly what your branch proposes since its branching point, and you will be surprised how many scratch files and debug lines sneak in. Clean, then push, then open with a structured description: context and reason, change summary, a test plan actually executed not promised, and story or issue links in a form that closes them on merge such as Closes #42 if intended. Assign specific reviewers, not a general broadcast, for named responsibility moves and collective responsibility waits. Use a pull request template in your repository enforcing these sections on every request, making good description the default rather than individual heroism; the later issues and templates lesson deepens this.",
            "During review the request moves by additional commits on its branch: push your fixes and the diff and checks update automatically, reply to threads with what you did, and explicitly re-request review after substantial fixes instead of assuming the reviewer is watching. If the branch lives long and main advanced greatly, update your branch by merging main into it or rebasing it—with awareness of the history-rewriting lesson—so checks test a merge close to reality, not a distant past. When checks conflict with reviewer opinion or discussion drags on a taste point, escalate to a documented team decision instead of a war of attrition in threads; the request is a decision vehicle, not an arena for proving oneself.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git fetch origin
git diff --stat origin/main...HEAD
git log --oneline origin/main..HEAD
git push -u origin feature/login-rate-limit
gh pr create --draft --title "Rate-limit login attempts" --body-file pr-body.md
gh pr ready
gh pr checks --watch`,
          explanation: {
            ar: "مراجعة ذاتية للفرق والسجل قبل الدفع، ثم فتح مسودة بوصف مكتوب في ملف، وتحويلها جاهزة عند الاكتمال ومتابعة الفحوص حتى تخضر.",
            en: "Self-review of diff and log before pushing, then opening a draft with a description written in a file, converting to ready when complete and watching checks until green.",
          },
          expectedOutput:
            "Creating pull request for feature/login-rate-limit into main\nhttps://github.com/you/app/pull/128\nAll checks were successful",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب وصف الطلب قبل الشيفرة أحيانًا",
            en: "Tip: sometimes write the request description before the code",
          },
          body: {
            ar: "صياغة لماذا وماذا وكيف سأختبر قبل التنفيذ تكشف تضخم النطاق مبكرًا وتمنحك قائمة إنجاز؛ وإن لم تستطع كتابة الوصف بوضوح فالمشكلة في فهم المهمة لا في الكتابة.",
            en: "Drafting why, what and how I will test before implementing exposes scope bloat early and gives you a checklist; if you cannot write the description clearly, the problem is task understanding, not writing.",
          },
        },
      },
      {
        title: {
          ar: "المراجعة بلا جروح: حاجب مقابل اقتراح وبديل قابل للتطبيق",
          en: "Review without wounds: blocking versus suggestion and an applicable alternative",
        },
        paragraphs: {
          ar: [
            "ابدأ مراجعتك بقراءة الوصف والقضية المرتبطة لتفهم القصد، ثم الفرق كاملًا مرة، ثم التفاصيل ملفًا ملفًا. علّق على السطر المعني لا في نقاش عام بعيد، ووسم خطورة ملاحظتك: `blocking:` لما يمنع الدمج مع تعليل أثره، و`suggestion:` لبديل تفضله، و`nit:` لذوق صغير لا يستحق جولة إصلاح وحده، و`question:` لما لا تفهمه وقد يكون صوابًا. اقترح شيفرة بديلة بصيغة اقتراح (`Suggested Change`) حين يكون الإصلاح واضحًا، فيطبقه المؤلف بنقرة وتبقى النسبة له. ولا تراجع الأسلوب الذي يفرضه منسق آلي؛ كل دقيقة نقاش على مسافات وفواصل هي دقيقة مسروقة من منطق وأمن وأداء، والأتمتة في درس التكامل المستمر ستتولى الذوق الميكانيكي.",
            "زمن الاستجابة جزء من الجودة: طلب ينتظر أسبوعًا يتباعد عن الرئيسي وتتعارض ملفاته ويفقد مؤلفه سياقه، فيصبح دمجه أغلى ومراجعته أصعب في حلقة مفرغة. فرق ناضجة تتفق على مهلة مراجعة أولى — يوم عمل مثلًا — وتعامل المراجعة عملًا حقيقيًا في التخطيط لا نشاطًا بين المهام. وإن كنت مؤلفًا وطال الانتظار، ذكّر بلطف مع ملخص ما تغير منذ آخر جولة، وقسّم الطلب إن كان حجمه هو العائق. واعلم أن الموافقة (`Approve`) تعهد مهني: تعني قرأت وفهمت وأتحمل مع المؤلف نتيجة الدمج، لا مجاملة اجتماعية؛ وطلب التغييرات (`Request Changes`) إشارة واضحة لا إعلان حرب، وبينهما التعليق (`Comment`) لملاحظات لا تحسم.",
          ],
          en: [
            "Start your review by reading the description and linked issue to understand intent, then the whole diff once, then details file by file. Comment on the relevant line, not in a distant general discussion, and tag your note's severity: blocking: for what prevents merging with its impact explained, suggestion: for an alternative you prefer, nit: for small taste not worth a fix round alone, and question: for what you do not understand and may be correct. Propose alternative code as a suggested change when the fix is clear, so the author applies it in one click and attribution stays theirs. Do not review style that an automatic formatter enforces; every minute debating spaces and commas is stolen from logic, security and performance, and automation in the CI lesson will handle mechanical taste.",
            "Response time is part of quality: a request waiting a week diverges from main, its files conflict and its author loses context, making its merge costlier and review harder in a vicious cycle. Mature teams agree on a first-review deadline—a working day, say—and treat review as real work in planning, not an activity between tasks. If you are the author and waiting drags, remind politely with a summary of what changed since the last round, and split the request if its size is the obstacle. Know that Approve is a professional pledge: it means I read, understood and share responsibility for the merge outcome with the author, not a social courtesy; Request Changes is a clear signal, not a declaration of war; and between them Comment is for notes that do not decide.",
          ],
        },
        code: {
          language: "bash",
          snippet: `gh pr view 128 --web
gh pr diff 128
gh pr review 128 --comment --body "question: why is the limit per IP and not per account?"
gh pr review 128 --request-changes --body "blocking: counter resets on restart, needs shared store"
gh pr review 128 --approve --body "Verified locally; rate limit and tests look correct."`,
          explanation: {
            ar: "مراجعة من سطر الأوامر بثلاث إشارات مميزة: سؤال فهم، وطلب تغييرات حاجب معلل، وموافقة تعهدية بعد تحقق فعلي لا مجاملة.",
            en: "Command-line review with three distinct signals: an understanding question, a reasoned blocking change request, and a pledged approval after actual verification, not courtesy.",
          },
          expectedOutput:
            "Reviewed pull request #128\nRequested changes on pull request #128\nApproved pull request #128",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: راجع القصد قبل السطور",
            en: "Note: review intent before lines",
          },
          body: {
            ar: "شيفرة نظيفة تحل المشكلة الخطأ أسوأ من شيفرة خشنة تحل المشكلة الصحيحة. إن لم يقنعك لماذا التغيير أصلًا، فهذا أول تعليق، قبل أي ملاحظة على التسميات والبنية.",
            en: "Clean code solving the wrong problem is worse than rough code solving the right one. If the why of the change does not convince you, that is the first comment, before any note on naming and structure.",
          },
        },
      },
      {
        title: {
          ar: "`CODEOWNERS` وحماية الفروع وقرار الدمج الثلاثي",
          en: "CODEOWNERS, branch protection and the three-way merge decision",
        },
        paragraphs: {
          ar: [
            "ملف `CODEOWNERS` في جذر المستودع أو مجلد `.github` يربط أنماط مسارات بفرق أو أفراد، فيطلب `GitHub` مراجعتهم تلقائيًا ويميز موافقتهم إن اشترطتها الحماية. اكتبه بأنماط دقيقة لا نجمة شاملة تجعل شخصًا واحدًا عنق زجاجة لكل شيء، وراجعه عند تغير الفرق فالمالك المغادر صامتًا يعطل الدمج أو يفرغه من معناه. وحماية الرئيسي تكمل الصورة: موافقة واحدة على الأقل، وفحوص مطلوبة ناجحة، وإلغاء الموافقات عند دفع التزامات جديدة جوهرية، وحظر الدفع المباشر والقسري وحذف الفرع، واشتراط حداثة الفرع إن كانت التعارضات المتأخرة تؤلمكم. ابدأ خفيفًا وشدّد بالحوادث الموثقة، ووثّق سبب كل قاعدة في مستودعك حتى لا تبدو طقوسًا غامضة للمنضمين الجدد.",
            "قرار الدمج ثلاثي ولكل خيار ثمن. التزام الدمج (`Merge Commit`) يحفظ تاريخ الفرع كاملًا ونقطة التقائه، مناسب للفروع الطويلة والمساهمات الخارجية حيث سياق الالتزامات قيم، بثمن تاريخ متشعب أصعب قراءة. الضغط (`Squash`) يطوي فرعك كله في التزام واحد على الرئيسي برسالة الطلب، مناسب لفروع الميزات القصيرة ذات الالتزامات التجريبية المبعثرة، ويجعل التراجع عن ميزة عملية واحدة نظيفة، بثمن فقدان تفاصيل الطريق. إعادة الأساس (`Rebase Merge`) تضع التزاماتك واحدًا واحدًا فوق الرئيسي بلا التزام دمج، تاريخ خطي مع حفظ التقسيم، مناسب حين التزاماتك نظيفة ومنطقية كلٌّ وحده، بثمن إعادة كتابة معرفاتها واشتراط انضباط عالٍ. فرق كثيرة تختار الضغط افتراضيًا لبساطته وتستثني ما يستحق الحفظ؛ المهم أن يكون اختيارًا معلنًا في إعدادات المستودع لا مفاجأة كل مرة.",
          ],
          en: [
            "The CODEOWNERS file at the repository root or .github folder maps path patterns to teams or individuals, so GitHub automatically requests their review and distinguishes their approval if protection requires it. Write it with precise patterns, not a catch-all star making one person the bottleneck for everything, and review it when teams change, for a silently departed owner stalls merging or empties it of meaning. Protecting main completes the picture: at least one approval, required checks passing, dismissing approvals when substantial new commits are pushed, blocking direct and force pushes and branch deletion, and requiring branch freshness if late conflicts hurt you. Start light and tighten by documented incidents, and document each rule's reason in your repository so they do not look like mysterious rituals to newcomers.",
            "The merge decision is three-way and each option has a price. A merge commit preserves the branch's full history and its joining point, suited to long branches and external contributions where commit context is valuable, at the price of a branching history harder to read. Squash folds your whole branch into one commit on main with the request's message, suited to short feature branches with scattered experimental commits, making reverting a feature one clean operation, at the price of losing the journey's details. Rebase merge places your commits one by one onto main with no merge commit, linear history preserving the split, suited when your commits are clean and each logical alone, at the price of rewriting their identifiers and demanding high discipline. Many teams choose squash by default for its simplicity and exempt what deserves preservation; what matters is a declared choice in repository settings, not a surprise every time.",
          ],
        },
        code: {
          language: "text",
          snippet: `# .github/CODEOWNERS
/apps/web/src/payments/   @sanad/payments-team
/apps/web/src/components/ @sanad/ui-team
/.github/workflows/       @sanad/platform-team
*.md                      @sanad/docs-team`,
          explanation: {
            ar: "ملكية مراجعة موزعة بالمسار: الدفع لفريقه والواجهة لفريقها وسير العمل الآلي لفريق المنصة، فيُستدعى المسؤول تلقائيًا عند لمس ملفاته.",
            en: "Review ownership distributed by path: payments to its team, UI to its team and automation workflows to the platform team, so the responsible party is summoned automatically when their files are touched.",
          },
          expectedOutput:
            "Opening a PR touching payments automatically requests review from @sanad/payments-team.",
        },
        table: {
          title: {
            ar: "جدول قرار: استراتيجية دمج طلب السحب",
            en: "Decision table: pull request merge strategy",
          },
          headers: {
            ar: ["الاستراتيجية", "أثرها في التاريخ", "تناسب", "ثمنها"],
            en: ["Strategy", "History effect", "Suits", "Its price"],
          },
          rows: [
            {
              cellsAr: [
                "`Merge Commit`",
                "يحفظ الفرع ونقطة التقائه كاملة",
                "فروع طويلة ومساهمات خارجية",
                "تاريخ متشعب أصعب قراءة",
              ],
              cellsEn: [
                "Merge commit",
                "Preserves branch and joining point fully",
                "Long branches, external contributions",
                "Branching history, harder to read",
              ],
            },
            {
              cellsAr: [
                "`Squash`",
                "التزام واحد على الرئيسي لكل طلب",
                "فروع ميزات قصيرة مبعثرة الالتزامات",
                "فقدان تفاصيل الطريق الداخلية",
              ],
              cellsEn: [
                "Squash",
                "One commit on main per request",
                "Short feature branches with scattered commits",
                "Losing internal journey details",
              ],
            },
            {
              cellsAr: [
                "`Rebase Merge`",
                "التزاماتك خطيًا فوق الرئيسي بلا دمج",
                "التزامات نظيفة منطقية كلٌّ وحده",
                "إعادة كتابة المعرفات وانضباط عالٍ",
              ],
              cellsEn: [
                "Rebase merge",
                "Your commits linearly on main, no merge",
                "Clean commits each logical alone",
                "Rewritten identifiers, high discipline",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: موافقة بلا قراءة أخطر من لا موافقة",
            en: "Warning: approval without reading is worse than no approval",
          },
          body: {
            ar: "الختم المطاطي يمنح وهم أمان ويوزع المسؤولية حتى تختفي. إن لم تستطع مراجعة طلب لضخامته أو خارج تخصصك، قل ذلك صراحة واطلب تقسيمه أو مراجعًا أنسب؛ الصدق هنا حماية للفريق لا ضعف.",
            en: "Rubber-stamping grants an illusion of safety and diffuses responsibility until it vanishes. If you cannot review a request for its size or outside your specialty, say so explicitly and ask to split it or for a better-suited reviewer; honesty here protects the team, not weakness.",
          },
        },
      },
      {
        title: {
          ar: "قائمة الدمج (`Merge Queue`): اختبار نتيجة الدمج نفسها لا الفرع وحده",
          en: "The merge queue: testing the merge result itself, not the branch alone",
        },
        paragraphs: {
          ar: [
            "مشكلة لا تحلها المراجعة وحدها: طلبا سحب كلٌّ منهما أخضر وحده، لكن دمجهما معًا يكسر الرئيسي، لأن أحدهما غيّر واجهة والآخر بنى على صورتها القديمة. اشتراط حداثة الفرع قبل الدمج يحلها لكنه يسرّع الفريق تسلسليًا: كل دمج يجعل بقية الطلبات قديمة فتحتاج تحديثًا وإعادة فحص، وفي فريق نشط يتحول الرئيسي إلى طابور انتظار محبط. قائمة الدمج (`Merge Queue`) هي الحل المؤسسي: حين يوافق المراجعون وتضغط «دمج» يدخل طلبك قائمة، فيبني `GitHub` التزام دمج مؤقتًا يجمع طلبك مع الرئيسي الحالي ومع الطلبات التي قبلك في القائمة، ويشغّل الفحوص المطلوبة على هذه النتيجة المجمعة نفسها. إن نجحت دُمجت فعليًا، وإن فشلت خرج طلبك من القائمة برسالة واضحة وبقي الرئيسي سليمًا لم يُكسر لحظة واحدة.",
            "تفصيلان يقرران نجاحها أو فشلها الصامت. الأول: سير عمل الفحوص يجب أن يعمل عند حدث القائمة (`merge_group`) إضافة إلى طلب السحب، وإلا انتظرت القائمة فحوصًا لن تأتي أبدًا وعلقت الطلبات؛ هذا أكثر أسباب تعليق القوائم شيوعًا. الثاني: القائمة قد تجمّع طلبات عدة في مجموعة واحدة لتوفير دقائق الفحص، فإن فشلت المجموعة فصَلها النظام واختبر أجزاءها لعزل الطلب الكاسر بدل معاقبة الجميع. فعّلها من قواعد حماية الفرع أو قواعد المستودع (`Rulesets`) على الرئيسي حين يكبر الفريق وتتكرر كسور التكامل، وابدأ بفحوص سريعة حاسمة في القائمة حتى لا تصبح القائمة نفسها عنق الزجاجة الذي جاءت تحله.",
          ],
          en: [
            "A problem review alone cannot solve: two pull requests each green alone, but merging both breaks main, because one changed an interface and the other built on its old shape. Requiring branch freshness before merging solves it but serializes the team: every merge makes the remaining requests stale, needing updates and rechecks, and in an active team main becomes a frustrating waiting line. The merge queue is the institutional answer: when reviewers approve and you press merge, your request enters a queue, GitHub builds a temporary merge commit combining your request with current main and the requests ahead of you, and runs the required checks on that combined result itself. If it passes, it truly merges; if it fails, your request leaves the queue with a clear message and main stays intact, never broken for a moment.",
            "Two details decide its success or silent failure. First, the checks workflow must also run on the queue event (merge_group) in addition to pull requests, otherwise the queue waits for checks that never come and requests hang; this is the commonest cause of stuck queues. Second, the queue may batch several requests into one group to save check minutes; if the group fails, the system splits it and tests the parts to isolate the breaking request instead of punishing everyone. Enable it from branch protection or rulesets on main when the team grows and integration breakages repeat, and start with fast decisive checks in the queue so the queue itself does not become the bottleneck it came to solve.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `name: CI
on:
  pull_request:
  merge_group:
permissions:
  contents: read
jobs:
  build-test:
    name: build and test
    runs-on: ubuntu-latest
    timeout-minutes: 15
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run build
      - run: npm test`,
          explanation: {
            ar: "(1) `name: CI` اسم سير العمل الظاهر في الفحوص. (2) `on:` يعرّف المشغلات التي تشغّله. (3) `pull_request:` يشغّل الفحوص على فرع الطلب وحده قبل المراجعة والدمج. (4) `merge_group:` هو السطر الحاسم: يشغّل الفحوص نفسها على التزام الدمج المؤقت الذي تبنيه القائمة، وبدونه تعلق القائمة منتظرة فحصًا لن يأتي. (5) `permissions: contents: read` يضيّق صلاحية الرمز للقراءة فقط. (6) اسم المهمة `build and test` ثابت لأنه الفحص المطلوب المرتبط بحماية الفرع والقائمة معًا، وتغييره يكسر الربطين. (7) `timeout-minutes: 15` يقتل مهمة معلقة بدل حرق دقائق بلا نهاية. (8) الخطوات تثبّت من ملف القفل وتبني وتختبر بأوامر المشروع نفسها في الحالتين، فما يفحص الطلب هو ما يفحص نتيجة دمجه.",
            en: "(1) name: CI is the workflow name shown in checks. (2) on: defines the triggers that run it. (3) pull_request: runs checks on the request branch alone before review and merging. (4) merge_group: is the decisive line: it runs the same checks on the temporary merge commit the queue builds, and without it the queue hangs waiting for a check that never comes. (5) permissions: contents: read narrows the token to read-only. (6) The job name build and test is stable because it is the required check bound to both branch protection and the queue; renaming breaks both bindings. (7) timeout-minutes: 15 kills a hung job instead of burning minutes forever. (8) The steps install from the lockfile, build and test with the project's own commands in both cases, so what checks the request is what checks its merge result.",
          },
          expectedOutput:
            "The approved pull request shows 'Queued to merge', the 'build and test' check runs on the temporary merge commit, and on green the request merges into main automatically.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قائمة بلا مشغل `merge_group` طابور معلق لا حماية",
            en: "Warning: a queue without the merge_group trigger is a hung line, not protection",
          },
          body: {
            ar: "قبل تفعيل القائمة على الرئيسي، تأكد أن كل فحص مطلوب يعمل عند `merge_group` وجرّب بطلب صغير أولًا. وإن علق طلب، اقرأ سبب خروجه من القائمة في صفحة الطلب قبل إعادة إدخاله، فإعادة الإدخال الأعمى تعيد كسر المجموعة كلها.",
            en: "Before enabling the queue on main, confirm every required check runs on merge_group and trial it with a small request first. If a request is ejected, read the ejection reason on its page before re-queueing; blind re-queueing breaks the whole group again.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "طلب عملاق يخلط ميزة وإصلاحًا وإعادة هيكلة",
          en: "A giant request mixing feature, fix and refactor",
        },
        body: {
          ar: "ثلاثة آلاف سطر بثلاثة أغراض لا تُراجَع بل تُوقَّع، وعند كسر شيء لا يُعرف أي غرض كسره ولا يمكن التراجع عن جزء. قسّم لأغراض منفصلة صغيرة، وافصل إعادة الهيكلة عن تغيير السلوك دائمًا.",
          en: "Three thousand lines with three purposes get signed, not reviewed, and when something breaks nobody knows which purpose broke it nor can revert a part. Split into small separate purposes, and always separate refactoring from behavior change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وصف فارغ أو «إصلاحات متنوعة» بلا سبب ولا اختبار",
          en: "An empty description or 'misc fixes' with no reason or testing",
        },
        body: {
          ar: "المراجع بلا سياق إما يؤجل الطلب أو يراجع السطور دون القصد فيفوت الخطأ الأهم. اكتب لماذا وماذا وكيف اختبرت، واربط القضية، فالوصف الجيد يختصر جولات أسئلة كاملة.",
          en: "A reviewer without context either postpones the request or reviews lines without intent, missing the most important error. Write why, what and how you tested, and link the issue; a good description saves whole question rounds.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "دمج دون فحوص أو تجاوز حماية الفرع تحت ضغط الإصدار",
          en: "Merging without checks or bypassing branch protection under release pressure",
        },
        body: {
          ar: "الاستثناء العاجل هو بالضبط لحظة تسرب الخلل والثغرة، وسجل التجاوزات يصبح ثقافة. إن اضطررت لتجاوز موثق فبموافقة ثانية وسبب مكتوب ومتابعة إصلاح، لا بصمت واعتياد.",
          en: "The urgent exception is exactly when bugs and vulnerabilities slip in, and a record of bypasses becomes culture. If a documented bypass is unavoidable, do it with a second approval, a written reason and a follow-up fix, not silently and habitually.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: طلب مسودة يتحول إلى جاهز بوصف مهيكل",
          en: "Exercise 1: a draft request becoming ready with a structured description",
        },
        prompt: {
          ar: "في مستودع تجريبي، أنشئ فرع ميزة صغيرة وافتح طلب مسودة قبل اكتمالها، ثم أكمل واختبر وحوّله جاهزًا بوصف يجيب لماذا وماذا وكيف اختُبر، واطلب مراجعة محددة الاسم.",
          en: "In a practice repository, create a small feature branch and open a draft request before completing it, then finish, test and convert it to ready with a description answering why, what and how tested, requesting a named reviewer.",
        },
        requirements: {
          ar: [
            "الفرق أقل من مئتي سطر ولغرض واحد، وراجعتَه ذاتيًا قبل الفتح.",
            "الوصف فيه سياق وملخص وخطة اختبار منفذة وحدود ما لم يُفعل.",
            "المسودة استُخدمت لتشغيل الفحوص مبكرًا لا مجرد خطوة شكلية.",
          ],
          en: [
            "The diff is under two hundred lines for one purpose, self-reviewed before opening.",
            "The description has context, summary, an executed test plan and boundaries of what was not done.",
            "The draft was used to run checks early, not as a merely formal step.",
          ],
        },
        hint: {
          ar: "اكتب ملف وصف الطلب محليًا وراجعه كأنه رسالة لزميل مشغول؛ كل سؤال سيطرحه يجب أن يجد جوابه قبل أن يطرحه.",
          en: "Write the request description file locally and review it as a message to a busy colleague; every question they would ask should find its answer before they ask it.",
        },
        solution: {
          language: "bash",
          code: `git switch -c feature/export-csv
git push -u origin feature/export-csv
gh pr create --draft --title "Export lessons as CSV" --body-file pr-body.md
# أنهِ التنفيذ، شغّل الاختبارات، ادفع الإصلاحات
npm test
git push
gh pr ready
gh pr edit --add-reviewer teammate-username
gh pr checks --watch`,
          explanation: {
            ar: "المسودة شغّلت الفحوص وأشارت للفريق مبكرًا، والإكمال والاختبار سبقا طلب المراجعة، والمراجع مسمى لا بث عام، فالطلب جاهز فعلًا حين أعلن جاهزيته.",
            en: "The draft ran checks and signaled the team early, completion and testing preceded the review request, and the reviewer is named not broadcast, so the request was truly ready when it declared readiness.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حماية الرئيسي و`CODEOWNERS` في مستودعك",
          en: "Exercise 2: protecting main and CODEOWNERS in your repository",
        },
        prompt: {
          ar: "في مستودع تملكه، أضف ملف `CODEOWNERS` بمسارين على الأقل، وفعّل حماية الفرع الرئيسي بموافقة مراجع وفحص حالة مطلوب وحظر دفع قسري، ثم اختبر أن الدفع المباشر مرفوض.",
          en: "In a repository you own, add a CODEOWNERS file with at least two paths, enable main branch protection with one approval, a required status check and blocked force pushes, then verify direct pushing is rejected.",
        },
        requirements: {
          ar: [
            "الأنماط دقيقة بلا نجمة شاملة تجعل شخصًا عنق زجاجة لكل شيء.",
            "الحماية تشترط موافقة وفحصًا ناجحًا وتحظر القسري والحذف.",
            "اختبرت الرفض فعليًا بمحاولة دفع مباشر ووثقت الرسالة.",
          ],
          en: [
            "Patterns are precise with no catch-all star making one person the bottleneck for everything.",
            "Protection requires an approval and a passing check and blocks force and deletion.",
            "You actually tested the rejection with a direct push attempt and documented the message.",
          ],
        },
        hint: {
          ar: "ابدأ بموافقة واحدة وفحص بناء واحد؛ الحماية المتدرجة الموثقة الأسباب تصمد، والخانقة دفعة واحدة تدفع للالتفاف.",
          en: "Start with one approval and one build check; gradual protection with documented reasons endures, while suffocating protection all at once invites circumvention.",
        },
        solution: {
          language: "bash",
          code: `mkdir -p .github
cat > .github/CODEOWNERS << 'OWNERS'
/src/payments/  @your-username
/src/ui/        @your-username
OWNERS
git switch -c chore/codeowners
git add .github/CODEOWNERS
git commit -m "chore: add CODEOWNERS for payments and ui"
git push -u origin chore/codeowners
gh pr create --fill
# ثم في Settings > Branches: احمِ main بـ
# موافقة مطلوبة واحدة، فحوص حالة مطلوبة،
# احظر الدفع القسري والحذف. اختبر دفعًا مباشرًا:
git switch main
git push origin main`,
          explanation: {
            ar: "الملكية موثقة بالمسار، والحماية حولت اتفاق المراجعة والفحص إلى قاعدة نظام، ومحاولة الدفع المباشر المرفوضة أثبتت أن القاعدة تعمل لا أنها مكتوبة فقط.",
            en: "Ownership is documented by path, protection turned the review-and-check agreement into a system rule, and the rejected direct push attempt proved the rule works, not merely that it is written.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طلب السحب وحدة قرار: صغير لغرض واحد، بعنوان قصد ووصف يجيب لماذا وماذا وكيف اختُبر، وفرق راجعتَه ذاتيًا أولًا.",
      "المسودة إشارة مبكرة تشغّل الفحوص وتنبه الفريق دون طلب مراجعة، والجاهزية إعلان صدق لا زر شكلي.",
      "المراجعة تنقد الشيفرة لا صاحبها، وتميز الحاجب من الاقتراح والذوق، وتقترح بديلًا، وموافقتها تعهد مهني لا مجاملة.",
      "`CODEOWNERS` يوزع ملكية المراجعة بالمسار، وحماية الفرع تحول اتفاقات الفريق إلى قواعد نظام لا تُنسى تحت الضغط.",
      "الدمج قرار ثلاثي: حفظ تاريخ أو ضغط لالتزام واحد أو إعادة أساس خطية، يختار بمعايير معلنة في إعدادات المستودع.",
    ],
    takeawaysEn: [
      "A pull request is a decision unit: small for one purpose, with an intent title and a description answering why, what and how tested, and a diff you self-reviewed first.",
      "A draft is an early signal running checks and alerting the team without requesting review, and readiness is an honesty declaration, not a formal button.",
      "Review critiques code not its author, distinguishes blocking from suggestion and taste, proposes alternatives, and its approval is a professional pledge, not courtesy.",
      "CODEOWNERS distributes review ownership by path, and branch protection turns team agreements into system rules not forgotten under pressure.",
      "Merging is a three-way decision: preserve history, squash to one commit, or linear rebase, chosen by declared criteria in repository settings.",
    ],
    glossary: [
      {
        term: "Pull Request",
        definition: {
          ar: "طلب سحب: اقتراح مهيكل لدمج فرع في آخر مع فرق ونقاش وفحوص ومراجعة وسجل قرار محفوظ.",
          en: "A pull request: a structured proposal to merge one branch into another with diff, discussion, checks, review and a preserved decision record.",
        },
      },
      {
        term: "Draft PR",
        definition: {
          ar: "طلب مسودة: طلب مفتوح للإشارة والفحوص المبكرة دون طلب مراجعة رسمية حتى يعلن مؤلفه جاهزيته.",
          en: "A draft PR: a request opened for signaling and early checks without requesting formal review until its author declares readiness.",
        },
      },
      {
        term: "CODEOWNERS",
        definition: {
          ar: "ملف يربط أنماط مسارات بمالكي مراجعة، فيُطلب رأيهم تلقائيًا عند لمس ملفاتهم في أي طلب.",
          en: "A file mapping path patterns to review owners, so their review is requested automatically when their files are touched in any request.",
        },
      },
      {
        term: "Branch Protection",
        definition: {
          ar: "حماية الفرع: قواعد نظام تشترط موافقات وفحوصًا ناجحة وتحظر الدفع المباشر والقسري قبل الدمج.",
          en: "Branch protection: system rules requiring approvals and passing checks and blocking direct and force pushes before merging.",
        },
      },
      {
        term: "Squash Merge",
        definition: {
          ar: "دمج بالضغط: طي التزامات فرع الطلب كلها في التزام واحد على الفرع الهدف برسالة الطلب.",
          en: "Squash merge: folding all of a request branch's commits into one commit on the target branch with the request's message.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-pull-requests-reviews-demo.js
// يحاكي بوابة PR: قواعد الحماية تقرر قابلية الدمج،
// واستراتيجيات الدمج الثلاث تنتج سجلات مختلفة.

const pr = {
  title: "Rate-limit login attempts",
  commits: ["wip", "fix tests", "address review", "polish"],
  approvals: 1,
  checks: { build: "pass", test: "pass", lint: "pass" },
  codeOwnerApproved: true,
  unresolvedBlocking: 0,
};
const protection = { requiredApprovals: 1, requiredChecks: ["build", "test"], requireCodeOwner: true };

function mergeable(pr, protection) {
  const reasons = [];
  if (pr.approvals < protection.requiredApprovals) reasons.push("needs more approvals");
  for (const name of protection.requiredChecks) {
    if (pr.checks[name] !== "pass") reasons.push("check " + name + " is not green");
  }
  if (protection.requireCodeOwner && !pr.codeOwnerApproved) reasons.push("code owner approval missing");
  if (pr.unresolvedBlocking > 0) reasons.push(pr.unresolvedBlocking + " blocking thread(s) unresolved");
  return reasons;
}

console.log("PR: " + pr.title + " (" + pr.commits.length + " commits)");
let reasons = mergeable(pr, protection);
console.log(reasons.length === 0 ? "Gate: MERGEABLE" : "Gate: BLOCKED - " + reasons.join("; "));

const strategies = {
  "merge commit": pr.commits.length + 1,
  "squash": 1,
  "rebase merge": pr.commits.length,
};
for (const name of Object.keys(strategies)) {
  console.log(name + " -> adds " + strategies[name] + " commit(s) to main");
}

pr.checks.test = "fail";
reasons = mergeable(pr, protection);
console.log("After test turns red: BLOCKED - " + reasons.join("; "));
console.log("Lesson: protection turns team agreements into system rules.");`,
    quiz: [
      {
        questionAr:
          "طلب من 2800 سطر يخلط ميزة وإعادة هيكلة وإصلاحًا، وينتظر مراجعة منذ أسبوع. ما التشخيص والإصلاح الأصح؟",
        questionEn:
          "A 2,800-line request mixes a feature, a refactor and a fix, and has waited a week for review. What is the soundest diagnosis and fix?",
        optionsAr: [
          "المراجعون كسالى؛ صعّد للإدارة فورًا",
          "الحجم والخلط جعلا المراجعة العميقة مستحيلة فتأجلت؛ قسّمه طلبات صغيرة لغرض واحد وافصل إعادة الهيكلة عن السلوك",
          "ادمجه دون مراجعة لأن الانتظار طال",
          "أضف مزيدًا من المراجعين فيتوزع العبء ويُقرأ",
        ],
        optionsEn: [
          "Reviewers are lazy; escalate to management immediately",
          "Size and mixing made deep review impossible so it was postponed; split it into small single-purpose requests and separate refactoring from behavior",
          "Merge it without review because the wait was long",
          "Add more reviewers so the load distributes and it gets read",
        ],
        answer: 1,
        explanationAr:
          "الطلب العملاق يُوقَّع لا يُراجَع، وتأجيله رد فعل عقلاني لسعة انتباه محدودة. التقسيم الصغير يسرّع الدمج لأنه يجعل المراجعة ممكنة فعلًا.",
        explanationEn:
          "A giant request gets signed, not reviewed, and postponing it is a rational response to limited attention. Small splitting speeds merging because it makes review actually possible.",
      },
      {
        questionAr:
          "مراجع كتب: «هذه التسمية قبيحة، غيّرها» على طلب سليم منطقيًا، فتعطل الدمج. ما المشكلة في الملاحظة وكيف تُصاغ؟",
        questionEn:
          "A reviewer wrote 'this naming is ugly, change it' on a logically sound request, stalling the merge. What is wrong with the note and how should it be phrased?",
        optionsAr: [
          "لا مشكلة؛ ذوق المراجع قانون",
          "المشكلة أنها قصيرة؛ أطلها",
          "لم تميز ذوقًا اختياريًا من حاجب ولم تقترح بديلًا؛ تُوسم nit مع اقتراح اسم محدد وسبب، ولا تعطل الدمج وحدها",
          "المشكلة أنها بالعربية؛ اكتبها بالإنجليزية",
        ],
        optionsEn: [
          "No problem; reviewer taste is law",
          "The problem is it is short; lengthen it",
          "It did not distinguish optional taste from blocking nor propose an alternative; tag it nit with a specific suggested name and reason, and it alone should not stall merging",
          "The problem is its language; write it in English",
        ],
        answer: 2,
        explanationAr:
          "وسم الخطورة واقتراح البديل يحولان الذوق إلى معلومة قابلة للتصرف، ويحفظان الحجب للخلل والثغرة وكسر العقد فقط.",
        explanationEn:
          "Severity tagging and proposing an alternative turn taste into actionable information, reserving blocking for bugs, vulnerabilities and broken contracts only.",
      },
      {
        questionAr:
          "فرع ميزة قصير فيه تسعة التزامات تجريبية مبعثرة وتريد تراجعًا نظيفًا عن الميزة إن فشلت. أي دمج أنسب ولماذا؟",
        questionEn:
          "A short feature branch has nine scattered experimental commits and you want clean revert of the feature if it fails. Which merge fits best and why?",
        optionsAr: [
          "التزام دمج يحفظ التجريب كله للأبد",
          "إعادة أساس تنشر الالتزامات التسعة خطيًا كما هي",
          "لا دمج؛ انسخ الملفات يدويًا إلى الرئيسي",
          "الضغط (`Squash`) يطويها التزامًا واحدًا برسالة الطلب فيكون التراجع عملية واحدة، وثمنه فقدان تفاصيل الطريق غير القيمة هنا",
        ],
        optionsEn: [
          "A merge commit preserving all the experimentation forever",
          "Rebase publishing the nine commits linearly as they are",
          "No merge; copy files manually to main",
          "Squash folds them into one commit with the request message so revert is one operation, at the price of journey details that are worthless here",
        ],
        answer: 3,
        explanationAr:
          "حين التزامات الفرع ضجيج لا سياق، الضغط ينظف التاريخ ويجعل الميزة وحدة تراجع واحدة؛ الحفظ الكامل يستحق حين السياق قيم.",
        explanationEn:
          "When branch commits are noise not context, squash cleans history and makes the feature one revert unit; full preservation earns its place when context is valuable.",
      },
      {
        questionAr:
          "تحت ضغط إصدار، يقترح قائد تجاوز حماية الرئيسي ودمج طلب بفحص فاشل وبلا موافقة. ما الموقف الأسلم؟",
        questionEn:
          "Under release pressure, a lead proposes bypassing main protection and merging a request with a failing check and no approval. What is the safest stance?",
        optionsAr: [
          "ارفض التجاوز الصامت؛ إما إصلاح وفحص أخضر وموافقة، أو تجاوز موثق بموافقة ثانية وسبب مكتوب ومتابعة إصلاح فورية",
          "وافق فالإصدار أهم من القواعد دائمًا",
          "ادفع مباشرة إلى الرئيسي متجاوزًا الطلب كله",
          "عطّل الحماية نهائيًا حتى لا تعيق مستقبلًا",
        ],
        optionsEn: [
          "Refuse silent bypass; either fix with green checks and approval, or a documented bypass with second approval, written reason and immediate follow-up fix",
          "Agree, for release always matters more than rules",
          "Push directly to main bypassing the whole request",
          "Disable protection permanently so it never obstructs again",
        ],
        answer: 0,
        explanationAr:
          "لحظة الضغط هي لحظة تسرب الخلل، والتجاوز الصامت يتحول ثقافة. الاستثناء الموثق النادر يحفظ القاعدة ومعناها.",
        explanationEn:
          "The pressure moment is when defects slip in, and silent bypass becomes culture. A rare documented exception preserves the rule and its meaning.",
      },
    ],
  },
  {
    slug: "git-conflicts-resolution",
    titleAr:
      "تعارضات الدمج (`Merge Conflicts`): لماذا تحدث وقراءة العلامات وأدوات الدمج و`rerere` وعادات الوقاية",
    titleEn:
      "Merge conflicts: why they happen, reading markers, merge tools, rerere and prevention habits",
    summaryAr:
      "الدرس الثالث من الوحدة الثانية في دورة `Git` و`GitHub` ضمن المسار الموجّه، بعد طلبي السحب والمراجعة: فتحتَ طلبك وطلب المراجع تحديث فرعك من الرئيسي، فظهرت الكلمة التي ترعب المبتدئين — تعارض (`Conflict`). هذا الدرس ينزع الرعب بالفهم: التعارض ليس كسرًا ولا عقابًا بل سؤال صادق من `Git` حين عُدّل الموضع نفسه بطريقتين لا يستطيع الحسم بينهما آليًا، وهو يفضل سؤالك على تخمين يفسد عمل زميلك صامتًا. نفهم آلية الدمج ثلاثي الاتجاه (`Three-Way Merge`) ونقطة الأساس المشتركة، وأنواع التعارض من محتوى وحذف مقابل تعديل وإعادة تسمية، وقراءة علامات التعارض (`Conflict Markers`) قسمًا قسمًا بما فيها صيغة `diff3` التي تعرض الأصل. ثم نمارس حلًا منضبطًا: فهم قصد الطرفين قبل اختيار أي سطر، وتحرير واختبار ووسم محلولًا، واستخدام أدوات الدمج البصرية (`Merge Tools`) بوعي حدودها، وتفعيل `rerere` الذي يتذكر حلولك فيعيد تطبيقها، ونختم بعادات وقاية تخفض التعارضات أصلًا: فروع قصيرة وتحديث متكرر وتقسيم ملفات واتفاقات تنسيق. الهدف أن تقابل التعارض كمحادثة مع تاريخ فريقك لا كحادث.",
    summaryEn:
      "The third lesson of Unit 2 in the Git and GitHub course within the guided path, after pull requests and reviews: you opened your request, the reviewer asked you to update your branch from main, and the word that terrifies beginners appeared—conflict. This lesson removes the terror with understanding: a conflict is not breakage or punishment but an honest question from Git when the same spot was changed in two ways it cannot decide between automatically, preferring to ask you over guessing in a way that silently corrupts a teammate's work. We understand three-way merge mechanics and the common ancestor, conflict types from content to delete-versus-modify and rename, and reading conflict markers section by section including the diff3 style that shows the original. Then we practice disciplined resolution: understanding both sides' intent before choosing any line, editing, testing and marking resolved, using visual merge tools aware of their limits, enabling rerere which remembers your resolutions and reapplies them, and closing with prevention habits that reduce conflicts in the first place: short branches, frequent updates, file splitting and formatting agreements. The goal is to meet a conflict as a conversation with your team's history, not an accident.",
    duration: "140 دقيقة",
    source:
      "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: ثالث دروس الوحدة الثانية، بعد المستودعات البعيدة وطلبات السحب؛ نفترض أنك تحدّث فرعك من الرئيسي وتدفع وتفتح طلبًا دون إعادة شرح.",
      "دمج الفروع الأساسي من الوحدة الأولى مفترض: معنى التقدم المستقيم والتزام الدمج وقراءة `git status` و`git log`.",
      "محرر نصوص تثق به مطلوب عمليًا؛ أدوات الدمج البصرية اختيارية وستقارن بالتحرير اليدوي الواعي.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: the third lesson of Unit 2, after remotes and pull requests; we assume you update your branch from main, push and open a request without reteaching.",
      "Basic branch merging from Unit 1 assumed: fast-forward meaning, merge commits and reading git status and git log.",
      "A text editor you trust is practically required; visual merge tools are optional and will be compared with deliberate manual editing.",
    ],
    objectivesAr: [
      "شرح لماذا يحدث التعارض بآلية الدمج ثلاثي الاتجاه ونقطة الأساس، والتمييز بين تعارض المحتوى والحذف مقابل التعديل وإعادة التسمية.",
      "قراءة علامات التعارض قسمًا قسمًا في الصيغة العادية وصيغة `diff3`، وتحديد قصد كل طرف قبل أي اختيار.",
      "حل تعارض بانضباط: فهم ودمج قصدين واختبار ووسم محلول وإكمال الدمج، ومعرفة متى تتراجع بـ`--abort` بأمان.",
      "استخدام أداة دمج بصرية (`git mergetool`) بوعي، وتفعيل `rerere` ليتذكر الحلول المتكررة ويعيد تطبيقها.",
      "تطبيق عادات وقاية: فروع قصيرة العمر وتحديث متكرر وتقسيم مسؤوليات الملفات وتنسيق آلي متفق عليه.",
    ],
    objectivesEn: [
      "Explain why conflicts happen via three-way merge mechanics and the common ancestor, distinguishing content, delete-versus-modify and rename conflicts.",
      "Read conflict markers section by section in the normal and diff3 styles, identifying each side's intent before any choice.",
      "Resolve a conflict with discipline: understand, merge two intents, test, mark resolved and complete the merge, knowing when to safely abort.",
      "Use a visual merge tool (git mergetool) deliberately, and enable rerere to remember repeated resolutions and reapply them.",
      "Apply prevention habits: short-lived branches, frequent updates, splitting file responsibilities and agreed automatic formatting.",
    ],
    explanationAr: [
      "يحدث التعارض حين يعدّل فرعان الموضع نفسه من الملف نفسه منذ نقطة تفرعهما، أو يحذف أحدهما ما عدّله الآخر، أو يعيد تسمية ما حرّره غيره. آلية الدمج ثلاثي الاتجاه (`Three-Way Merge`) تقارن ثلاث نسخ: الأساس المشترك (`Merge Base`) وهو آخر سلف مشترك، ونسختك (`Ours`)، ونسختهم (`Theirs`)؛ فما تغير في طرف واحد فقط يُقبل آليًا، وما تغير في الطرفين بالطريقة نفسها يُقبل، وما تغير بطريقتين مختلفتين في الموضع نفسه يتوقف عنده `Git` ويسألك. هذه الوقفة فضيلة لا فشل: البديل تخمين آلي يختار طرفًا ويمحو قصد الآخر صامتًا، وستكتشفه في الإنتاج لا في الدمج. **التعارض سؤال، والسؤال المبكر أرخص من جواب خاطئ صامت.** ولاحظ أن كثرة التعارضات ليست قدرًا بل عرَض: فروع طويلة العمر وملفات عملاقة يلمسها الجميع وتنسيق متقلب، وكلها قابلة للعلاج تنظيميًا قبل أن تكون تقنية.",
      "قراءة العلامات مهارة حرفية يجب إتقانها. عند التعارض يكتب `Git` في الملف أقسامًا محصورة: سطر يبدأ بسبع علامات أصغر (`<<<<<<<`) مع اسم فرعك يفتح قسم نسختك، ثم سطر سبع علامات يساوي (`=======`) يفصل، ثم قسم نسختهم، ثم سطر سبع علامات أكبر (`>>>>>>>`) مع اسم فرعهم يغلق. مهمتك تحرير الملف إلى النتيجة النهائية المقصودة وحذف العلامات كلها؛ لا توجد صيغة سحرية يفهمها `Git` بعدها سوى ملف نظيف. صيغة `diff3` تضيف قسم الأساس الأصلي بين علامتي خط عمودي، فترى ما كان قبل تعديل الطرفين وتفهم قصد كلٍّ منهما بدل المقارنة العمياء بين نتيجتين؛ فعّلها بإعداد `merge.conflictStyle zdiff3` في الإصدارات الحديثة. وأخطر خطأ قراءة هو اختيار طرف كامل دون فهم: كثيرًا ما يكون الحل الصحيح دمج قصدين — حدّك الجديد مع تحققهم الجديد — لا انتصار طرف على آخر.",
      "الحل المنضبط تسلسل لا ارتجال. أولًا `git status` لترى الملفات المتعارضة وحالة الدمج، وإن أدركت أن الدمج نفسه خطأ التوقيت أو الاتجاه فـ`git merge --abort` يعيدك لنقطة ما قبل الدمج بأمان ما دمت لم تكمله. ثانيًا افتح كل ملف وافهم قصد الطرفين من السياق والسجل (`git log` على الفرعين) لا من الأسطر وحدها؛ اسأل صاحب التغيير إن غمض القصد فدقيقة سؤال توفر ساعة تخمين. ثالثًا حرّر إلى نتيجة تدمج القصدين، واحذف العلامات، وابحث في المشروع عن بقايا علامات قبل الوسم. رابعًا شغّل الاختبارات ذات الصلة لأن الدمج النحوي الناجح قد يكون دلاليًا كاسرًا: دالة غيّر توقيعها طرف ونداء قديم أضافه آخر لا يتعارضان نصيًا ويكسران معًا. أخيرًا `git add` للملفات المحلولة ثم إكمال الدمج بالتزام، وادفع وحدّث طلب السحب مع شرح موجز لأي قرار دمج غير بديهي.",
      "الأدوات تخفف ولا تفكر عنك. أداة الدمج البصرية (`git mergetool`) تعرض الأساس ونسختك ونسختهم ونتيجة قابلة للتحرير جنبًا لجنب، مفيدة في الملفات الكبيرة والتعارضات المتعددة، لكنها قد تخفي السياق البعيد وتغري بقبول طرف بنقرة؛ استخدمها عينًا لا حكمًا، وراجع الفرق النهائي كاملًا قبل الالتزام. و`rerere` — اختصار إعادة استخدام الحل المسجل — يتذكر كيف حللت تعارضًا بعينه، فإذا عاد التعارض نفسه عند إعادة أساس أو دمج متكرر طبّق الحل نفسه آليًا؛ فعّله بـ`git config rerere.enabled true` وستشكر نفسك في الفروع الطويلة وسلاسل إعادة الأساس. أما الوقاية فهي العلاج الأصلي: فروع قصيرة تُدمج سريعًا، وتحديث فرعك من الرئيسي بانتظام بجرعات صغيرة، وتقسيم الملفات العملاقة بحسب المسؤولية فلا يتصادم الجميع في ملف واحد، وتنسيق آلي موحد يمنع تعارضات المسافات التافهة، وتواصل مبكر حين تعلم أن زميلًا يحرر المنطقة نفسها.",
    ],
    explanationEn: [
      "A conflict happens when two branches modify the same spot of the same file since their branching point, or one deletes what the other modified, or renames what another edited. Three-way merge mechanics compare three versions: the merge base, the last common ancestor, your version (ours) and their version (theirs); what changed on only one side is accepted automatically, what changed identically on both is accepted, and what changed in two different ways at the same spot stops Git to ask you. This pause is a virtue, not a failure: the alternative is automatic guessing choosing one side and silently erasing the other's intent, discovered in production not in merging. **A conflict is a question, and an early question is cheaper than a silent wrong answer.** Note that frequent conflicts are not fate but a symptom: long-lived branches, giant files everyone touches and volatile formatting, all treatable organizationally before technically.",
      "Reading markers is a literal skill to master. On conflict Git writes fenced sections in the file: a line starting with seven less-than signs (<<<<<<<) with your branch name opens your section, then a line of seven equals signs (=======) separates, then their section, then a line of seven greater-than signs (>>>>>>>) with their branch name closes. Your task is editing the file to the intended final result and deleting all markers; there is no magic format Git understands afterwards except a clean file. The diff3 style adds the original base section between pipe markers, so you see what existed before both sides' edits and understand each intent instead of blindly comparing two results; enable it with merge.conflictStyle zdiff3 on modern versions. The most dangerous reading error is choosing a whole side without understanding: often the correct solution merges two intents—your new limit with their new validation—not one side's victory over the other.",
      "Disciplined resolution is a sequence, not improvisation. First git status to see conflicted files and merge state, and if you realize the merge itself is wrong in timing or direction, git merge --abort safely returns you to before the merge as long as you have not completed it. Second open each file and understand both sides' intent from context and log on both branches, not lines alone; ask the change's author if intent is obscure, for a minute of asking saves an hour of guessing. Third edit to a result merging both intents, delete markers, and search the project for marker remains before marking. Fourth run relevant tests because a syntactically successful merge may be semantically breaking: a function whose signature one side changed and an old call the other added do not conflict textually yet break together. Finally git add the resolved files, complete the merge with a commit, push and update the pull request with a brief explanation of any non-obvious merge decision.",
      "Tools relieve but do not think for you. A visual merge tool (git mergetool) shows base, yours, theirs and an editable result side by side, useful in large files and multiple conflicts, but it may hide distant context and tempt one-click side acceptance; use it as an eye, not a judge, and review the full final diff before committing. Rerere—reuse recorded resolution—remembers how you resolved a specific conflict, so if the same conflict returns during rebasing or repeated merging it reapplies the same resolution automatically; enable it with git config rerere.enabled true and you will thank yourself on long branches and rebase chains. Prevention is the original cure: short branches merged quickly, updating your branch from main regularly in small doses, splitting giant files by responsibility so everyone does not collide in one file, unified automatic formatting preventing trivial whitespace conflicts, and early communication when you know a teammate is editing the same area.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة العلامات بعيون القصد: الأساس ونسختك ونسختهم",
          en: "Reading markers through intent: base, ours and theirs",
        },
        paragraphs: {
          ar: [
            "تأمل تعارضًا نموذجيًا: غيّرتَ حد محاولات الدخول من خمس إلى ثلاث، وغيّره زميلك من خمس إلى عشر مع تعليق يبرر. العلامات تعرض نتيجتين متصادمتين، وصيغة `diff3` تعرض الأصل خمسًا فتفهم أن الخلاف قرار منتج لا خطأ برمجي: أي حد صحيح؟ لا يحسمه `Git` ولا تحسمه الأقدمية، بل صاحب القرار أو اتفاق الفريق. أمثلة أخرى أخفى: أضفتَ دالة تحقق جديدة في موضع أضاف فيه زميلك دالة تسجيل، فتعارضا مكانيًا لا منطقيًا والحل إبقاء الاثنتين بترتيب معقول. وحذفتَ ملفًا قديمًا عدّله زميلك إصلاحًا، فالسؤال هل الحذف مقصود مع علمك بالإصلاح أم كان الإصلاح سبب إبقائه. في كل حالة السؤال الأول ما قصد كل طرف، والسطور مجرد أثر القصد.",
            "فعّل صيغة العلامات الغنية مرة واحدة في إعداداتك العالمية، وتدرب على البحث عن بقايا العلامات قبل أي وسم: بحث نصي عن سبع علامات أصغر في المشروع يجب أن يعود فارغًا، لأن علامة منسية واحدة داخل ملف تعني شيفرة مكسورة قد تمر إن كان الملف غير مغطى باختبار أو بناء. وانتبه لتعارضات لا علامات فيها: حذف مقابل تعديل يبقي الملف بحالة خاصة في `git status` تحتاج قرار إبقاء أو حذف صريحًا بـ`git add` أو `git rm`، وملفات ثنائية متعارضة لا تُدمج نصيًا بل تختار نسخة أو تعيد توليدها من مصدرها. قراءة حالة `git status` كاملة لا أسماء الملفات فقط هي ما يميز من يحل تعارضًا ممن يخفيه.",
          ],
          en: [
            "Consider a typical conflict: you changed the login attempt limit from five to three, and your teammate changed it from five to ten with a justifying comment. Markers show two colliding results, and the diff3 style shows the original five, so you understand the disagreement is a product decision, not a programming error: which limit is correct? Neither Git nor seniority decides it, but the decision owner or team agreement. Other subtler examples: you added a new validation function where your teammate added a logging function, conflicting spatially not logically, and the solution keeps both in a sensible order. You deleted an old file your teammate edited with a fix, so the question is whether deletion was intended knowing the fix or the fix is reason to keep it. In every case the first question is each side's intent, and lines are merely intent's trace.",
            "Enable the rich marker style once in your global configuration, and practice searching for marker remains before any marking: a text search for seven less-than signs in the project must return empty, because one forgotten marker inside a file means broken code that may pass if the file is uncovered by test or build. Watch for conflicts with no markers: delete-versus-modify leaves the file in a special git status state needing an explicit keep-or-delete decision via git add or git rm, and conflicted binary files are not merged textually but you choose a version or regenerate from its source. Reading the full git status state, not just file names, distinguishes who resolves a conflict from who hides it.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git config --global merge.conflictStyle zdiff3
git config --global rerere.enabled true
git fetch origin
git merge origin/main
git status
git diff --name-only --diff-filter=U`,
          explanation: {
            ar: "تفعيل علامات تعرض الأساس الأصلي وذاكرة الحلول مرة واحدة، ثم دمج حديث وعرض حالة التعارض وقائمة ملفاته غير المحلولة بدقة.",
            en: "Enabling markers that show the original base and resolution memory once, then a fresh merge and showing conflict state and its exact unresolved file list.",
          },
          expectedOutput:
            "CONFLICT (content): Merge conflict in src/auth/limits.ts\nAutomatic merge failed; fix conflicts and then commit the result.\nsrc/auth/limits.ts",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن القصد قبل لمس السطر",
            en: "Tip: ask about intent before touching the line",
          },
          body: {
            ar: "إن لم تفهم لماذا غيّر الطرف الآخر، فتعليق قصير لصاحبه أو قراءة التزامه ورسائله أرخص من حل واثق خاطئ. التعارض محادثة مؤجلة بين قصدين؛ أكمل المحادثة بدل تخمينها.",
            en: "If you do not understand why the other side changed, a short comment to its author or reading their commit and messages is cheaper than a confident wrong resolution. A conflict is a postponed conversation between two intents; complete the conversation instead of guessing it.",
          },
        },
      },
      {
        title: {
          ar: "الحل المنضبط والأدوات وذاكرة `rerere`",
          en: "Disciplined resolution, tools and rerere memory",
        },
        paragraphs: {
          ar: [
            "حرّر الملف المتعارض إلى نتيجة تدمج القصدين: في مثال حد المحاولات قد يكون الحل حدًا متفقًا مع تعليق التبرير واختبار يثبته، لا مجرد اختيار رقم. احذف العلامات كلها، ثم شغّل اختبارات المنطقة المتأثرة وبناء المشروع إن كان التعارض في ملفات إعداد أو واجهات، لأن أخطر كسر بعد الدمج دلالي صامت: توقيع دالة تغير ونداء قديم بقي، أو ثابت أعيدت تسميته واستخدام جديد بالاسم القديم أضيف في ملف آخر لم يتعارض أصلًا. بعدها وسّم الملفات محلولة بـ`git add` وأكمل الدمج، وراجع فرق التزام الدمج نفسه قبل الدفع؛ التزام الدمج شيفرة كتبتَها أنت بيدك وتستحق مراجعة كأي شيفرة، وشرح قراراته غير البديهية في رسالته أو في طلب السحب هدية لمن يراجع بعدك.",
            "أداة الدمج البصرية تنفع حين تتعدد المواضع أو يكبر الملف: تعرض ثلاث نسخ ونتيجة، وتتنقل بين التعارضات بلا بحث يدوي. اضبط أداة تثق بها في إعداداتك وشغّل `git mergetool`، لكن راجع النتيجة النهائية فرقًا كاملًا لأن قبول طرف بنقرة متعجلة هو الخطأ نفسه بثوب أجمل، واحذف ملفات النسخ الاحتياطية التي تتركها بعض الأدوات قبل الالتزام. و`rerere` يعمل بصمت خلفك: يسجل بصمة التعارض وحلك، فإذا عاد التعارض نفسه — عند إعادة أساس سلسلة التزامات مثلًا — طبّق الحل ووسّم الملف محلولًا تقريبًا بانتظار مراجعتك. راجع ما طبّقه قبل قبوله؛ الذاكرة تعيد حلًا كان صحيحًا في سياقه، والسياق قد تغير.",
          ],
          en: [
            "Edit the conflicted file to a result merging both intents: in the attempt-limit example the solution may be an agreed limit with the justification comment and a test proving it, not merely choosing a number. Delete all markers, then run tests of the affected area and build the project if the conflict was in configuration or interface files, because the most dangerous post-merge breakage is silent semantic: a function signature changed and an old call remained, or a constant renamed and a new use with the old name added in another file that never conflicted. Then mark files resolved with git add and complete the merge, reviewing the merge commit's own diff before pushing; a merge commit is code you wrote by hand deserving review like any code, and explaining its non-obvious decisions in its message or the pull request is a gift to whoever reviews after you.",
            "A visual merge tool helps when spots multiply or the file is large: it shows three versions and a result, navigating conflicts without manual searching. Configure a tool you trust and run git mergetool, but review the final result as a full diff because hasty one-click side acceptance is the same error in prettier dress, and delete backup files some tools leave before committing. Rerere works silently behind you: it records the conflict fingerprint and your resolution, so if the same conflict returns—rebasing a commit chain, for example—it applies the resolution and marks the file nearly resolved awaiting your review. Review what it applied before accepting; memory reapplies a resolution that was correct in its context, and context may have changed.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git mergetool
grep -rn "<<<<<<<" src/ || echo "no markers left"
npm test
git add src/auth/limits.ts
git status
git commit
git show --stat HEAD`,
          explanation: {
            ar: "حل بصري أو يدوي، ثم إثبات خلو المشروع من العلامات، واختبار قبل الوسم، وإكمال الدمج ومراجعة التزامه قبل الدفع.",
            en: "Visual or manual resolution, then proving the project marker-free, testing before marking, completing the merge and reviewing its commit before pushing.",
          },
          expectedOutput:
            "no markers left\nAll tests passed\n[feature/login abc1234] Merge remote-tracking branch 'origin/main' into feature/login",
        },
        table: {
          title: {
            ar: "جدول قرار: نوع التعارض وحله المنضبط",
            en: "Decision table: conflict type and its disciplined resolution",
          },
          headers: {
            ar: ["النوع", "ما حدث", "الحل المنضبط"],
            en: ["Type", "What happened", "Disciplined resolution"],
          },
          rows: [
            {
              cellsAr: [
                "محتوى في الموضع نفسه",
                "قيمتان مختلفتان لقرار واحد",
                "حسم القرار مع صاحبه ودمج التبرير والاختبار",
              ],
              cellsEn: [
                "Content at same spot",
                "Two values for one decision",
                "Settle the decision with its owner, merge justification and test",
              ],
            },
            {
              cellsAr: [
                "إضافات متجاورة",
                "دالتان جديدتان في الموضع نفسه",
                "إبقاء الاثنتين بترتيب معقول واختبار التفاعل",
              ],
              cellsEn: [
                "Adjacent additions",
                "Two new functions at the same spot",
                "Keep both in sensible order, test interaction",
              ],
            },
            {
              cellsAr: [
                "حذف مقابل تعديل",
                "طرف حذف وآخر أصلح الملف",
                "سؤال القصدين ثم إبقاء صريح أو حذف صريح",
              ],
              cellsEn: [
                "Delete versus modify",
                "One side deleted, other fixed the file",
                "Ask both intents, then explicit keep or delete",
              ],
            },
            {
              cellsAr: [
                "إعادة تسمية مقابل تحرير",
                "نقل ملف وتحريره في فرعين",
                "قبول الاسم الجديد مع محتوى التحرير وفحص الروابط",
              ],
              cellsEn: [
                "Rename versus edit",
                "File moved and edited on two branches",
                "Accept new name with edited content, check references",
              ],
            },
            {
              cellsAr: [
                "ملف ثنائي",
                "نسختان من صورة أو أصل مولّد",
                "اختيار نسخة أو إعادة توليد من المصدر لا تحرير نصي",
              ],
              cellsEn: [
                "Binary file",
                "Two versions of an image or generated asset",
                "Choose a version or regenerate from source, no text editing",
              ],
            },
            {
              cellsAr: [
                "كسر دلالي بلا علامات",
                "توقيع تغير ونداء قديم أضيف",
                "اختبارات وبناء بعد كل دمج ولو بلا تعارض نصي",
              ],
              cellsEn: [
                "Semantic break, no markers",
                "Signature changed, old call added",
                "Tests and build after every merge even without textual conflict",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: اختيار طرف كامل بأوامر `ours` و`theirs` قرار لا اختصار",
            en: "Warning: choosing a whole side with ours/theirs is a decision, not a shortcut",
          },
          body: {
            ar: "أوامر قبول نسختك أو نسختهم كاملة مشروعة حين تعرف أن طرفًا يلغي الآخر قصدًا، كملف مولّد يعاد إنتاجه. استعمالها هربًا من القراءة يمحو عمل زميلك بصمت وسيظهر الكسر متأخرًا بلا أثر واضح.",
            en: "Commands accepting your or their version wholesale are legitimate when you know one side intentionally supersedes the other, like a generated file to be regenerated. Using them to escape reading silently erases a teammate's work and breakage appears late with no clear trace.",
          },
        },
      },
      {
        title: {
          ar: "الوقاية: تعارضات أقل بتصميم عمل لا بمهارة حل فقط",
          en: "Prevention: fewer conflicts by work design, not resolution skill alone",
        },
        paragraphs: {
          ar: [
            "أقوى علاج للتعارض ألا يولد. فرع يعيش يومين ويُدمج يتعارض قليلًا، وفرع يعيش شهرين يتعارض حتمًا وبعمق؛ فاجعل فروعك قصيرة وطلباتك صغيرة كما تعلمت، وحدّث فرعك من الرئيسي بانتظام بجرعات صغيرة تحل تعارضات صغيرة أولًا بأول بدل مواجهة جبل واحد عند النهاية. قسّم الملفات العملاقة التي يلمسها الجميع — ملف إعدادات واحد لكل شيء، ملف ترجمة واحد، ملف أنماط واحد — بحسب المسؤولية أو المجال، فتتوزع مناطق التحرير وتقل التصادمات بنيويًا. ووحّد التنسيق بمنسق آلي وإعدادات محرر مشتركة، لأن نصف تعارضات الفرق التافهة مسافات وفواصل وترتيب استيرادات يبدلها كل محرر على هواه؛ الأتمتة هنا وقاية لا ذوق.",
            "التواصل وقاية بشرية لا تقل قوة: إن علمت أنك ستحرر منطقة يعمل فيها زميل، أخبره واتفقا على ترتيب أو تقسيم حدود، وافتح طلب مسودة مبكرًا يعلن مناطق لمسك فيراها الفريق قبل التصادم. وعند إعادة هيكلة واسعة — نقل ملفات أو إعادة تسمية شاملة — نسّق توقيتها وادمجها سريعًا وحدها دون خلط بميزات، لأنها تعارض مع كل فرع مفتوح تقريبًا. وقِس تعارضات فريقك كعرَض صحي: تكرارها في الملف نفسه إشارة تقسيم، وفي الفروع الطويلة إشارة تقصير، وبعد إعادة الهيكلة إشارة تنسيق. فريق يعالج أسباب التعارض يحتاج مهارة حل أقل، ويبقى الحل المنضبط شبكة أمان لا روتينًا يوميًا مستنزفًا.",
          ],
          en: [
            "The strongest conflict cure is that it never be born. A branch living two days and merging conflicts little, a branch living two months conflicts inevitably and deeply; keep branches short and requests small as you learned, and update your branch from main regularly in small doses resolving small conflicts as they come instead of facing one mountain at the end. Split giant files everyone touches—one config file for everything, one translation file, one styles file—by responsibility or domain, so editing areas distribute and collisions drop structurally. Unify formatting with an automatic formatter and shared editor settings, because half of teams' trivial conflicts are spaces, commas and import ordering each editor rearranges at whim; automation here is prevention, not taste.",
            "Communication is human prevention no less strong: if you know you will edit an area a teammate works in, tell them and agree on order or boundary splitting, and open an early draft request announcing your touched areas so the team sees them before collision. For wide refactoring—moving files or sweeping renames—coordinate its timing and merge it quickly alone without mixing features, because it conflicts with nearly every open branch. Measure your team's conflicts as a health symptom: repetition in the same file signals splitting, in long branches signals shortening, after refactoring signals coordination. A team treating conflict causes needs less resolution skill, and disciplined resolution remains a safety net, not a draining daily routine.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git fetch origin
git merge origin/main
git log --oneline --graph --decorate -8
git diff --stat origin/main...HEAD`,
          explanation: {
            ar: "تحديث دوري بجرعة صغيرة من الرئيسي، ورؤية شكل التاريخ بيانيًا، وفحص حجم ما يقترحه فرعك قبل أن يتضخم ويتعارض بعمق.",
            en: "Periodic small-dose updating from main, seeing history shape graphically, and checking the size of what your branch proposes before it bloats and conflicts deeply.",
          },
          expectedOutput:
            "Already up to date.\n* abc1234 (HEAD -> feature/login) feat: rate limit\n* def5678 (origin/main) fix: session expiry",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التعارض المتكرر في ملف واحد رسالة تصميم",
            en: "Note: repeated conflict in one file is a design message",
          },
          body: {
            ar: "إن تصادم الفريق أسبوعيًا في الملف نفسه فالمشكلة حدود مسؤولية لا مهارة أفراد. قسّم الملف أو انقل الثوابت المشتركة لمكانها الصحيح، وستختفي تعارضات كاملة دون أي بطولة حل.",
            en: "If the team collides weekly in the same file, the problem is responsibility boundaries, not individual skill. Split the file or move shared constants to their right place, and whole conflicts vanish without any resolution heroism.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حل التعارض باختيار طرف دون فهم قصد الآخر",
          en: "Resolving by choosing a side without understanding the other's intent",
        },
        body: {
          ar: "انتصار طرف كامل يمحو قصدًا قد يكون إصلاحًا أمنيًا أو قرار منتج. اقرأ الأساس والسياق وسجل الطرفين واسأل صاحبه عند الغموض، وادمج القصدين حيث أمكن بدل تتويج فائز.",
          en: "A whole side's victory erases intent that may be a security fix or product decision. Read the base, context and both sides' log, ask the author when obscure, and merge both intents where possible instead of crowning a winner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وسم محلولًا بعلامات باقية أو دون اختبار دلالي",
          en: "Marking resolved with markers remaining or without semantic testing",
        },
        body: {
          ar: "علامة منسية شيفرة مكسورة، ودمج نظيف نصيًا قد يكسر دلاليًا بتوقيع تغير ونداء قديم. ابحث عن العلامات في المشروع كله وشغّل اختبارات المنطقة والبناء قبل إكمال الدمج.",
          en: "A forgotten marker is broken code, and a textually clean merge may break semantically with a changed signature and old call. Search markers project-wide and run area tests and build before completing the merge.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فرع طويل العمر يؤجل التحديث حتى جبل تعارضات",
          en: "A long-lived branch postponing updates until a conflict mountain",
        },
        body: {
          ar: "كل أسبوع تباعد يضاعف مواضع التصادم ويفقدك سياق قرارات الفريق. حدّث بجرعات صغيرة متكررة وادمج فرعك سريعًا بطلبات صغيرة، فالتعارض الصغير المبكر أرخص دائمًا.",
          en: "Every week of divergence multiplies collision spots and loses team decision context. Update in frequent small doses and merge your branch quickly in small requests; the small early conflict is always cheaper.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تعارض محتوى مقصود وحله بدمج قصدين",
          en: "Exercise 1: a deliberate content conflict resolved by merging two intents",
        },
        prompt: {
          ar: "في مستودع تجريبي اصنع فرعين يعدلان الثابت نفسه بقيمتين مختلفتين مع تعليق تبرير في أحدهما، وادمجهما، وحل التعارض بدمج القيمة المتفق عليها مع التبرير واختبار يثبتها.",
          en: "In a practice repository create two branches modifying the same constant with two values, one with a justification comment, merge them, and resolve by merging the agreed value with the justification and a test proving it.",
        },
        requirements: {
          ar: [
            "صيغة علامات `diff3` مفعلة وترى الأساس الأصلي في التعارض.",
            "الحل لا يختار طرفًا كاملًا بل يدمج قيمة وتبريرًا واختبارًا.",
            "بحث العلامات فارغ والاختبارات خضراء قبل إكمال الدمج.",
          ],
          en: [
            "The diff3 marker style is enabled and you see the original base in the conflict.",
            "The resolution does not pick a whole side but merges value, justification and test.",
            "Marker search is empty and tests green before completing the merge.",
          ],
        },
        hint: {
          ar: "اكتب قبل الحل جملة قصد كل طرف؛ إن لم تستطع كتابتها فأنت غير جاهز للتحرير بعد، وارجع للسجل والسياق.",
          en: "Before resolving, write one sentence of each side's intent; if you cannot write it you are not ready to edit yet, so return to log and context.",
        },
        solution: {
          language: "bash",
          code: `git config merge.conflictStyle zdiff3
git switch -c branch-a
# عدّل LIMIT من 5 إلى 3، التزم
git switch main
git switch -c branch-b
# عدّل LIMIT من 5 إلى 10 بتعليق تبرير، التزم
git switch branch-a
git merge branch-b
git status
# عدّل الملف: LIMIT متفق عليه مع التبرير محفوظ، علامات مزالة
grep -rn "<<<<<<<" . || echo "no markers left"
npm test
git add .
git commit`,
          explanation: {
            ar: "التعارض صُنع مقصودًا لترى الأساس والقصدين، والحل دمج قيمة وتبريرًا لا تتويج طرف، والبحث والاختبار سبقا إكمال الدمج فكان التزام الدمج شيفرة مراجعة.",
            en: "The conflict was made deliberately to see base and both intents, resolution merged value and justification not crowned a side, and search and testing preceded completing the merge so the merge commit was reviewed code.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حذف مقابل تعديل وقرار صريح موثق",
          en: "Exercise 2: delete versus modify with an explicit documented decision",
        },
        prompt: {
          ar: "اصنع فرعًا يحذف ملفًا قديمًا وفرعًا يصلح خللًا فيه، وادمجهما، ووثق قرار الإبقاء أو الحذف بتعليل قصدي الطرفين، ونفذه صراحة واختبر أثره.",
          en: "Create a branch deleting an old file and a branch fixing a bug in it, merge them, document the keep-or-delete decision reasoning both intents, execute it explicitly and test its effect.",
        },
        requirements: {
          ar: [
            "قرأت حالة `git status` الخاصة بهذا النوع ولم تبحث عن علامات غير موجودة.",
            "القرار معلل بقصدي الحذف والإصلاح لا بتفضيل عشوائي.",
            "نفذت الإبقاء بـ`git add` أو الحذف بـ`git rm` صراحة واختبرت النتيجة.",
          ],
          en: [
            "You read this type's special git status state and did not hunt for nonexistent markers.",
            "The decision is reasoned by both deletion and fix intents, not random preference.",
            "You executed keep via git add or delete via git rm explicitly and tested the result.",
          ],
        },
        hint: {
          ar: "اسأل: هل كان الحذف سيحدث لو عرف صاحبه بالإصلاح؟ وهل الإصلاح مهم لو الملف ميت فعلًا؟ جوابا السؤالين هما القرار.",
          en: "Ask: would deletion have happened had its author known the fix? And does the fix matter if the file is truly dead? The two answers are the decision.",
        },
        solution: {
          language: "bash",
          code: `git switch -c remove-legacy
git rm src/legacy.js
git commit -m "chore: remove legacy module"
git switch main
git switch -c fix-legacy
# أصلح خطأ في src/legacy.js، التزم
git switch remove-legacy
git merge fix-legacy
git status
# قرار موثق: الوحدة مستبدلة، الإصلاح بلا موضوع.
git rm src/legacy.js
npm test
git commit`,
          explanation: {
            ar: "لا علامات في هذا النوع بل حالة خاصة تحتاج قرارًا؛ التعليل وازن قصد الحذف وقصد الإصلاح، والتنفيذ الصريح والاختبار جعلا القرار قابلًا للمراجعة لا حادثًا صامتًا.",
            en: "This type has no markers but a special state needing a decision; reasoning weighed deletion intent against fix intent, and explicit execution with testing made the decision reviewable, not a silent accident.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التعارض سؤال صادق حين يعدل فرعان الموضع نفسه بطريقتين؛ الدمج ثلاثي الاتجاه يقارن الأساس ونسختك ونسختهم ولا يخمن قصدًا.",
      "العلامات أقسام تقرأ بقصد كل طرف، وصيغة `diff3` تعرض الأصل، والحل غالبًا دمج قصدين لا انتصار طرف كامل.",
      "الحل المنضبط: حالة، فهم، تحرير بلا علامات، بحث بقايا، اختبار دلالي، وسم، إكمال، ومراجعة التزام الدمج قبل الدفع.",
      "أدوات الدمج البصرية عين مساعدة لا حكم، و`rerere` ذاكرة حلول تعيد تطبيقها عند عودة التعارض نفسه بمراجعتك.",
      "الوقاية أصل العلاج: فروع قصيرة وتحديث بجرعات صغيرة وتقسيم ملفات عملاقة وتنسيق آلي وتواصل مبكر.",
    ],
    takeawaysEn: [
      "A conflict is an honest question when two branches modify the same spot in two ways; three-way merge compares base, ours and theirs and does not guess intent.",
      "Markers are sections read by each side's intent, the diff3 style shows the original, and resolution usually merges two intents, not one side's total victory.",
      "Disciplined resolution: status, understand, edit marker-free, search remains, semantic test, mark, complete, and review the merge commit before pushing.",
      "Visual merge tools are a helping eye, not a judge, and rerere is resolution memory reapplying when the same conflict returns, under your review.",
      "Prevention is the original cure: short branches, small-dose updates, splitting giant files, automatic formatting and early communication.",
    ],
    glossary: [
      {
        term: "Merge Conflict",
        definition: {
          ar: "تعارض دمج: توقف `Git` عن الدمج الآلي حين تغير الموضع نفسه بطريقتين، طالبًا قرارك الصريح.",
          en: "Merge conflict: Git pausing automatic merging when the same spot changed in two ways, asking your explicit decision.",
        },
      },
      {
        term: "Merge Base",
        definition: {
          ar: "أساس الدمج: آخر سلف مشترك بين الفرعين، تقارن به النسختان لمعرفة ما غيّره كل طرف.",
          en: "Merge base: the last common ancestor of the two branches, against which both versions are compared to know what each side changed.",
        },
      },
      {
        term: "Conflict Markers",
        definition: {
          ar: "علامات التعارض: أسطر الأسهم واليساوي التي تحصر نسختك ونسختهم داخل الملف حتى تحرره نظيفًا.",
          en: "Conflict markers: the arrow and equals lines fencing your and their versions inside the file until you edit it clean.",
        },
      },
      {
        term: "rerere",
        definition: {
          ar: "ذاكرة حلول تسجل كيف حللت تعارضًا وتعيد تطبيق الحل آليًا إذا عاد التعارض نفسه لاحقًا.",
          en: "Resolution memory recording how you resolved a conflict and automatically reapplying it if the same conflict returns later.",
        },
      },
      {
        term: "Semantic Conflict",
        definition: {
          ar: "كسر دلالي: دمج نظيف نصيًا يكسر المعنى، كتوقيع دالة تغير ونداء قديم أضيف في ملف آخر.",
          en: "Semantic conflict: a textually clean merge breaking meaning, like a changed function signature with an old call added in another file.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-conflicts-resolution-demo.js
// يحلّل علامات التعارض ويدمج نيتين بقصد:
// احتفظ بالحد المتفق عليه وتعليق التبرير معًا.

const conflicted = [
  "const LIMIT = 5;",
  "<<<<<<< HEAD",
  "const LIMIT = 3;",
  "||||||| base",
  "const LIMIT = 5;",
  "=======",
  "const LIMIT = 10; // raised after load test",
  ">>>>>>> feature/raise-limit",
  "module.exports = LIMIT;",
].join("\\n");

function parseConflict(text) {
  const lines = text.split("\\n");
  const parts = { ours: [], base: [], theirs: [], clean: [] };
  let mode = "clean";
  for (const line of lines) {
    if (line.startsWith("<<<<<<<")) { mode = "ours"; continue; }
    if (line.startsWith("|||||||")) { mode = "base"; continue; }
    if (line.startsWith("=======")) { mode = "theirs"; continue; }
    if (line.startsWith(">>>>>>>")) { mode = "clean"; continue; }
    parts[mode].push(line);
  }
  return parts;
}

const parts = parseConflict(conflicted);
console.log("Ours:   " + parts.ours.join(" "));
console.log("Base:   " + parts.base.join(" "));
console.log("Theirs: " + parts.theirs.join(" "));
console.log("Intent A: stricter limit. Intent B: load-tested raise with reason.");

// حل يدمج النيات: قيمة 5 متفق عليها محفوظة صراحة،
// تبرير محفوظ، قرار موثق في تعليق.
const resolved = [
  "// متفق عليه في المراجعة: احتفظ بـ5 حتى يُعاد اختبار الحمل.
  "const LIMIT = 5; // raised value pending load-test repeat",
  "module.exports = LIMIT;",
].join("\\n");
console.log("Resolved file:");
console.log(resolved);
console.log("Markers left: " + (resolved.includes("<<<<<<<") ? "YES - BUG" : "none"));
console.log("Lesson: a conflict is a question; answer by merging intents.");`,
    quiz: [
      {
        questionAr:
          "غيّرتَ حدًا من 5 إلى 3 وغيّره زميلك إلى 10 مع تبرير، فتعارض الدمج. ما أول خطوة صحيحة؟",
        questionEn:
          "You changed a limit from 5 to 3 and your teammate to 10 with justification, and the merge conflicted. What is the correct first step?",
        optionsAr: [
          "اقبل نسختك بأمر `ours` لأنك صاحب الفرع",
          "اقبل نسختهم لأن تعليقهم أطول",
          "افهم قصدي الطرفين والأساس الأصلي وحسم قرار القيمة مع صاحبه، ثم ادمج القيمة المتفق عليها مع التبرير والاختبار",
          "احذف الثابت كله فيختفي التعارض",
        ],
        optionsEn: [
          "Accept your version with ours because you own the branch",
          "Accept their version because their comment is longer",
          "Understand both intents and the original base, settle the value decision with its owner, then merge the agreed value with justification and test",
          "Delete the constant entirely so the conflict vanishes",
        ],
        answer: 2,
        explanationAr:
          "الخلاف قرار منتج لا خطأ نصي؛ الحل يدمج قصدين بعد حسم القرار، لا يتوّج طرفًا بأمر اختصار.",
        explanationEn:
          "The disagreement is a product decision, not a textual error; resolution merges two intents after settling the decision, not crowning a side with a shortcut command.",
      },
      {
        questionAr:
          "دمج بلا أي علامات تعارض، لكن الاختبارات كسرت: توقيع دالة تغير في فرع ونداء بالصيغة القديمة أضيف في آخر. ما الدرس؟",
        questionEn:
          "A merge with no conflict markers, yet tests broke: a function signature changed on one branch and an old-form call was added on another. What is the lesson?",
        optionsAr: [
          "الاختبارات مخطئة دائمًا بعد الدمج",
          "`Git` كان يجب أن يتعارض نصيًا حتمًا",
          "احذف الاختبارات الكاسرة وادفع",
          "الكسر الدلالي لا يحتاج علامات؛ اختبر وابنِ بعد كل دمج ولو بدا نظيفًا، فالنص المتوافق قد يعني معنى مكسورًا",
        ],
        optionsEn: [
          "Tests are always wrong after merging",
          "Git should necessarily have conflicted textually",
          "Delete the breaking tests and push",
          "Semantic breakage needs no markers; test and build after every merge even if it looks clean, for compatible text can mean broken meaning",
        ],
        answer: 3,
        explanationAr:
          "`Git` يدمج نصوصًا لا معاني؛ توافق الأسطر لا يضمن توافق العقود، والاختبار بعد الدمج هو كاشف الكسر الدلالي.",
        explanationEn:
          "Git merges texts, not meanings; line compatibility does not guarantee contract compatibility, and post-merge testing is the semantic-break detector.",
      },
      {
        questionAr:
          "فريق يتعارض أسبوعيًا في ملف إعدادات عملاق واحد وفروع تعيش شهرين. ما العلاج الأصلي؟",
        questionEn:
          "A team conflicts weekly in one giant config file with branches living two months. What is the original cure?",
        optionsAr: [
          "تقسيم الملف بحسب المسؤولية وتقصير الفروع والتحديث بجرعات صغيرة، فالتعارض عرَض تصميم عمل لا نقص مهارة حل",
          "تدريب الجميع على أداة دمج أسرع فقط",
          "حظر تحرير الملف إلا لشخص واحد دائمًا",
          "الانتقال لنظام نسخ آخر فورًا",
        ],
        optionsEn: [
          "Split the file by responsibility, shorten branches and update in small doses, for conflict is a work-design symptom, not resolution-skill shortage",
          "Train everyone on a faster merge tool only",
          "Ban editing the file except by one person always",
          "Switch to another version system immediately",
        ],
        answer: 0,
        explanationAr:
          "مناطق تحرير متصادمة وفروع طويلة تولد التعارض بنيويًا؛ علاج الأسباب يلغي تعارضات كاملة قبل مهارة الحل.",
        explanationEn:
          "Colliding editing areas and long branches generate conflict structurally; treating causes eliminates whole conflicts before resolution skill.",
      },
      {
        questionAr:
          "تعيد أساس سلسلة التزامات فيعود التعارض نفسه الذي حللته أمس في كل خطوة. ما الأداة المصممة لهذا؟",
        questionEn:
          "You rebase a commit chain and the same conflict you resolved yesterday returns at every step. What tool is designed for this?",
        optionsAr: [
          "الدفع القسري بعد كل خطوة",
          "`rerere` يتذكر حلك المسجل ويعيد تطبيقه آليًا عند عودة التعارض نفسه، بمراجعتك قبل القبول",
          "حذف الفرع والبدء من الصفر",
          "قبول طرف كامل في كل مرة دون قراءة",
        ],
        optionsEn: [
          "Force pushing after every step",
          "rerere remembers your recorded resolution and reapplies it automatically when the same conflict returns, under your review before acceptance",
          "Deleting the branch and starting from zero",
          "Accepting a whole side every time without reading",
        ],
        answer: 1,
        explanationAr:
          "ذاكرة الحلول صُممت للتعارضات المتكررة في إعادة الأساس والدمج المتكرر؛ تراجع ما طبّقته لأن السياق قد تغير.",
        explanationEn:
          "Resolution memory was designed for repeated conflicts in rebasing and repeated merging; review what it applied because context may have changed.",
      },
    ],
  },
  {
    slug: "git-rebase-history-rewriting",
    titleAr:
      "إعادة الأساس (`Rebase`) وإعادة كتابة التاريخ: القرار مقابل الدمج والتفاعلية و`cherry-pick` والقاعدة الذهبية والدفع الآمن",
    titleEn:
      "Rebase and history rewriting: the decision versus merge, interactive mode, cherry-pick, the golden rule and safe force pushing",
    summaryAr:
      "الدرس الرابع من الوحدة الثانية في دورة `Git` و`GitHub` ضمن المسار الموجّه، بعد تعارضات الدمج: عرفتَ كيف تحل تصادم قصدين، والآن تقرر شكل التاريخ نفسه الذي سيقرأه فريقك لسنوات. إعادة الأساس (`Rebase`) تعيد تشغيل التزامات فرعك واحدًا واحدًا فوق قاعدة جديدة، فيبدو التاريخ خطًا مستقيمًا كأن عملك بدأ من أحدث رئيسي، بثمن إعادة كتابة معرفات الالتزامات (`SHAs`) لأن الأب تغير. نفهم القرار الصادق مقابل الدمج: متى يحفظ التزام الدمج سياقًا قيمًا ومتى يكون ضجيجًا، وكيف تحدّث فرعك بإعادة الأساس قبل طلب السحب فتسهل المراجعة. ثم نمارس إعادة الأساس التفاعلية (`Interactive Rebase`) لتنظيف تاريخ فرعك قبل نشره: ضغط الالتزامات التجريبية ودمج الإصلاحات الصغيرة وإعادة صياغة الرسائل وإعادة الترتيب والحذف، و`cherry-pick` لنقل التزام بعينه بين الفروع بوعي مخاطره. ونرسخ القاعدة الذهبية: لا تعيد كتابة تاريخ منشور يعتمد عليه غيرك، ونختم بالدفع القسري الآمن (`--force-with-lease`) الذي يحمي عمل زملائك حين تعيد كتابة فرعك الخاص المشروع.",
    summaryEn:
      "The fourth lesson of Unit 2 in the Git and GitHub course within the guided path, after merge conflicts: you learned to resolve two intents colliding, and now you decide the shape of history itself that your team will read for years. Rebase replays your branch's commits one by one onto a new base, so history looks like a straight line as if your work started from the latest main, at the price of rewriting commit identifiers (SHAs) because the parent changed. We understand the honest decision versus merge: when a merge commit preserves valuable context and when it is noise, and how to update your branch by rebasing before a pull request to ease review. Then we practice interactive rebase to clean your branch history before publishing: squashing experimental commits, folding small fixes, rewording messages, reordering and dropping, and cherry-pick to move a specific commit between branches aware of its risks. We anchor the golden rule: never rewrite published history others depend on, and close with safe force pushing (--force-with-lease) protecting teammates' work when you legitimately rewrite your own branch.",
    duration: "140 دقيقة",
    source: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: رابع دروس الوحدة الثانية، بعد التعارضات؛ نفترض أنك تحل تعارض دمج وتقرأ العلامات وتختبر بعد الدمج دون إعادة شرح.",
      "نموذج الالتزام من الوحدة الأولى مفترض بعمق: الالتزام لقطة لها أب ومعرف مشتق من محتواها وأبيها، فتغير الأب يغير المعرف.",
      "محرر نصوص تثق به لرسائل الالتزامات وقوائم إعادة الأساس التفاعلية، وفرع تجريبي آمن للخطأ والتراجع.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: the fourth lesson of Unit 2, after conflicts; we assume you resolve a merge conflict, read markers and test after merging without reteaching.",
      "The Unit 1 commit model assumed deeply: a commit is a snapshot with a parent and an identifier derived from its content and parent, so changing the parent changes the identifier.",
      "A text editor you trust for commit messages and interactive rebase lists, and a safe practice branch for mistakes and recovery.",
    ],
    objectivesAr: [
      "شرح آلية إعادة الأساس إعادةَ تشغيل التزامات فوق قاعدة جديدة ولماذا تتغير المعرفات، والقرار الواعي مقابل الدمج بمعايير سياق وخطية.",
      "تحديث فرع عمل من الرئيسي بإعادة الأساس قبل طلب السحب وحل تعارضاته خطوة خطوة مع معرفة التراجع الآمن.",
      "استخدام إعادة الأساس التفاعلية لضغط ودمج وإعادة صياغة وترتيب وحذف التزامات فرعك قبل نشره، مع `fixup` و`autosquash`.",
      "نقل التزام بعينه بـ`cherry-pick` بين الفروع وفهم مخاطره من تكرار وتعارض لاحق وبدائله.",
      "تطبيق القاعدة الذهبية والدفع بـ`--force-with-lease` لحماية عمل غيرك عند إعادة كتابة فرعك الخاص.",
    ],
    objectivesEn: [
      "Explain rebase mechanics as replaying commits onto a new base and why identifiers change, and the deliberate decision versus merge by context and linearity criteria.",
      "Update a work branch from main by rebasing before a pull request and resolve its conflicts step by step knowing safe abort.",
      "Use interactive rebase to squash, fold, reword, reorder and drop your branch commits before publishing, with fixup and autosquash.",
      "Move a specific commit with cherry-pick between branches understanding its duplication and later-conflict risks and alternatives.",
      "Apply the golden rule and push with --force-with-lease to protect others' work when rewriting your own branch.",
    ],
    explanationAr: [
      "إعادة الأساس إعادة تشغيل لا نقل سحري: يأخذ `Git` التزامات فرعك منذ نقطة تفرعه، ويعيد تطبيق فرق كلٍّ منها واحدًا واحدًا فوق قاعدة جديدة هي رأس الرئيسي الحالي، فينشأ التزام جديد بمحتوى مشابه وأب مختلف ومعرف مختلف، وتبقى الالتزامات الأصلية يتيمة حتى ينظفها جامع القمامة بعد مهلة. النتيجة تاريخ خطي يقرأ كقصة واحدة: الرئيسي ثم عملك فوقه، بلا التزامات دمج متكررة تشوش السجل والبحث الثنائي عن الخلل (`bisect`). الثمن مزدوج: المعرفات تتغير فأي مرجع خارجي لالتزام قديم ينكسر، والتعارضات قد تتكرر عند كل التزام معاد تشغيله بدل مرة واحدة في دمج واحد — وهنا تنفع ذاكرة `rerere` من الدرس السابق. فهم الآلية يزيل رهبة الأداة: أنت لا تعدل الماضي المنشور، بل تصنع نسخة أنظف من عملك الخاص قبل أن يعتمد عليه أحد.",
      "القرار مقابل الدمج ليس دينًا بل مقايضة سياق بخطية. الدمج يحفظ حقيقة أن عملين تزامنا والتقيا في نقطة، وهو صادق تاريخيًا ومناسب للفروع الطويلة والمساهمات الخارجية وإصدارات الصيانة حيث سياق التزامن قيم للتحقيق لاحقًا. إعادة الأساس تصنع خطية مريحة للقراءة والمراجعة والتراجع، مناسبة لتحديث فرع ميزة قصير قبل طلب سحبه وتنظيف التزاماته التجريبية. فرق كثيرة تجمع: تعيد أساس فرعك الخاص على الرئيسي أثناء العمل، ثم تدمج طلب السحب بضغط أو التزام دمج بحسب سياستها؛ فالخطية داخل الفرع والحفظ عند نقطة الدخول. المعيار الحاسم سؤال واحد: هل يعتمد أحد على هذه الالتزامات بصيغتها الحالية؟ إن لا، فأعد كتابتها بحرية لتصبح قصة واضحة؛ وإن نعم، فالتاريخ المنشور عقد اجتماعي لا يعدل من طرف واحد. **التاريخ مسودة قبل النشر ووثيقة بعده.**",
      "إعادة الأساس التفاعلية محرر تاريخ فرعك: `git rebase -i` يعرض قائمة التزاماتك من الأقدم إلى الأحدث مع فعل لكلٍّ منها — إبقاء (`pick`) أو إعادة صياغة رسالة (`reword`) أو تحرير (`edit`) أو ضغط في السابق (`squash`/`fixup`) أو حذف (`drop`) — وإعادة ترتيب الأسطر تعيد ترتيب الالتزامات. بها تحول عشرة التزامات تجريبية «محاولة» و«إصلاح كسر» و«نسيت ملفًا» إلى ثلاثة التزامات منطقية برسائل تشرح لماذا، فيراجع زميلك قصة لا يوميات مختبر. تقنية `fixup` مع `autosquash` تجعل الإصلاحات الصغيرة أثناء المراجعة تلتحق تلقائيًا بالتزاماتها الأصلية عند التنظيف. مارسها على فرعك قبل فتح الطلب أو قبل دمجه، واختبر بعد كل إعادة كتابة جوهرية لأن إعادة الترتيب والضغط قد يكسرا اعتمادًا خفيًا بين التزامات، واعلم أن `git reflog` شبكة أمانك لاسترداد ما قبل إعادة الكتابة إن أخطأت.",
      "و`cherry-pick` نقل التزام بعينه: يطبق فرق التزام محدد على فرعك الحالي فينشأ التزام جديد بمعرف مختلف ومحتوى مشابه. ينفع لنقل إصلاح عاجل من الرئيسي إلى فرع إصدار صيانة، أو إنقاذ عمل جيد من فرع مهجور، أو تقسيم فرع متضخم. مخاطره أن الالتزام نفسه يعيش بصيغتين في تاريخين، فعند دمج الفرعين لاحقًا قد يتعارض أو يتكرر أثره، وأن نقله بلا اعتمادياته السابقة قد يكسر البناء صامتًا. استخدمه جراحيًا لالتزام مفهوم الاعتماديات ووثق مصدره، وفكر في البديل: دمج الفرع كله إن كان النقل سيتكرر، أو إعادة أساس إن كان الهدف تحديثًا شاملًا. والقاعدة الذهبية تجمع الدرس كله: لا تعيد كتابة تاريخ منشور يعمل عليه غيرك؛ وإن أعدت كتابة فرعك الخاص المدفوع لطلب سحب، فادفع بـ`--force-with-lease` الذي يرفض إن تحرك البعيد منذ آخر جلب لك، فيحمي دفع زميل لم تره من الكتابة فوقه، بخلاف `--force` الأعمى.",
    ],
    explanationEn: [
      "Rebase is replay, not magic moving: Git takes your branch's commits since its branching point and reapplies each one's diff one by one onto a new base, the current main head, creating a new commit with similar content, different parent and different identifier, while original commits remain orphaned until garbage collection cleans them after a grace period. The result is linear history reading as one story: main then your work on top, without repeated merge commits cluttering the log and bisecting for bugs. The price is double: identifiers change so any external reference to an old commit breaks, and conflicts may repeat at each replayed commit instead of once in a single merge—where rerere memory from the previous lesson helps. Understanding the mechanism removes tool dread: you are not editing published past, but making a cleaner version of your own work before anyone depends on it.",
      "The decision versus merge is not religion but trading context for linearity. Merge preserves the truth that two works were concurrent and met at a point, historically honest and suited to long branches, external contributions and maintenance releases where concurrency context is valuable for later investigation. Rebase makes comfortable linearity for reading, review and reverting, suited to updating a short feature branch before its pull request and cleaning its experimental commits. Many teams combine: rebase your own branch onto main during work, then merge the pull request by squash or merge commit per policy; linearity inside the branch, preservation at the entry point. The decisive criterion is one question: does anyone depend on these commits in their current form? If no, rewrite them freely into a clear story; if yes, published history is a social contract not amended unilaterally. **History is a draft before publishing and a document after it.**",
      "Interactive rebase is your branch history editor: git rebase -i shows your commits oldest to newest with an action each—pick, reword, edit, squash/fixup into the previous, or drop—and reordering lines reorders commits. With it you turn ten experimental commits 'try', 'fix break', 'forgot a file' into three logical commits with messages explaining why, so your teammate reviews a story, not lab diary. The fixup technique with autosquash makes small fixes during review automatically fold into their original commits at cleanup. Practice it on your branch before opening the request or before merging it, test after every substantial rewrite because reordering and squashing may break hidden dependency between commits, and know git reflog is your safety net to recover pre-rewrite state if you err.",
      "Cherry-pick moves a specific commit: it applies a chosen commit's diff onto your current branch creating a new commit with different identifier and similar content. It serves moving an urgent fix from main to a maintenance release branch, rescuing good work from an abandoned branch, or splitting a bloated branch. Its risks are the same commit living in two forms in two histories, so when branches later merge it may conflict or duplicate effect, and moving it without its prior dependencies may silently break the build. Use it surgically for a commit of understood dependencies and document its source, and consider alternatives: merge the whole branch if moving will repeat, or rebase if the goal is wholesale updating. The golden rule gathers the whole lesson: never rewrite published history others work on; and if you rewrite your own pushed pull-request branch, push with --force-with-lease, which refuses if the remote moved since your last fetch, protecting a teammate's push you have not seen from being overwritten, unlike blind --force.",
    ],
    sections: [
      {
        title: {
          ar: "تحديث فرعك بإعادة الأساس: خطوات وتعـارضات متسلسلة وتراجع آمن",
          en: "Updating your branch by rebasing: steps, serial conflicts and safe abort",
        },
        paragraphs: {
          ar: [
            "الروتين اليومي: اجلب، ثم أعد أساس فرعك على `origin/main`، فيعيد `Git` تشغيل التزاماتك فوق أحدث رئيسي. إن مر كل التزام نظيفًا انتهيت بتاريخ خطي جاهز لطلب سحب سهل المراجعة. وإن تعارض التزام، توقف التشغيل عنده وعرض العلامات كما في درس التعارضات؛ تحل وتختبر وتوسم ثم `git rebase --continue` ليتابع للالتزام التالي، وقد يتكرر ذلك بقدر التزاماتك المتصادمة مع الجديد. لا تخف من التوقف المتسلسل فهو ثمن الخطية، و`rerere` يخففه بتذكر حلولك. وإن تشابك الأمر أو أدركت أن التوقيت خطأ، فـ`git rebase --abort` يعيد فرعك لحالته قبل البدء كاملة؛ معرفة مخرج الطوارئ تجعلك تجرب بثقة. وبعد نجاح إعادة الأساس شغّل الاختبارات لأن عملك الآن فوق قاعدة لم يختبر عليها أصلًا.",
            "قارن ذلك بتحديث الدمج: التزام دمج واحد يجمع الرئيسي في فرعك ويحل التعارض مرة واحدة، لكن سجل فرعك يمتلئ بالتزامات «دمج الرئيسي» المتكررة التي لا تحمل قصدًا. إعادة الأساس أنظف لفرع قصير خاص بك، والدمج أصدق لفرع طويل مشترك يعمل عليه عدة أشخاص لأن إعادة كتابته تجبرهم جميعًا على مزامنة مؤلمة. اسأل قبل كل تحديث: فرع من هذا؟ وكم عمره؟ ومن يعتمد عليه؟ فإجاباتها تختار الأداة. واضبط `pull.rebase` إن أردت سحبًا يعيد الأساس افتراضيًا لفرعك المتتبع، مع فهم أنك اخترت سياسة لا سحرًا، وراجع إعدادات فريقك حتى لا تتصارع عادات الأفراد في تاريخ واحد.",
          ],
          en: [
            "The daily routine: fetch, then rebase your branch onto origin/main, and Git replays your commits onto the latest main. If every commit passes cleanly you finish with linear history ready for an easily reviewed pull request. If a commit conflicts, replay pauses there showing markers as in the conflicts lesson; you resolve, test, mark, then git rebase --continue proceeds to the next commit, possibly repeating as many times as your commits colliding with the new. Do not fear serial pausing; it is linearity's price, and rerere softens it by remembering your resolutions. If things tangle or you realize timing is wrong, git rebase --abort returns your branch fully to its pre-start state; knowing the emergency exit lets you experiment confidently. After successful rebase run tests because your work now sits on a base it was never tested on.",
            "Compare merge updating: one merge commit gathers main into your branch resolving conflict once, but your branch log fills with repeated 'merge main' commits carrying no intent. Rebase is cleaner for a short branch of your own, merge more honest for a long shared branch several people work on because rewriting it forces them all into painful resync. Ask before each update: whose branch is this, how old, and who depends on it? The answers choose the tool. Configure pull.rebase if you want pulling to rebase by default for your tracked branch, understanding you chose a policy not magic, and review your team's settings so individual habits do not fight in one history.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git fetch origin
git switch feature/login
git rebase origin/main
git status
git rebase --continue
npm test
git log --oneline --graph -8`,
          explanation: {
            ar: "جلب حديث ثم إعادة تشغيل التزامات فرعك فوق أحدث رئيسي، ومتابعة بعد حل أي تعارض، واختبار فوق القاعدة الجديدة ورؤية الخطية في السجل.",
            en: "A fresh fetch then replaying your branch commits onto the latest main, continuing after resolving any conflict, testing on the new base and seeing linearity in the log.",
          },
          expectedOutput:
            "Successfully rebased and updated refs/heads/feature/login.\nAll tests passed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعد الأساس بجرعات صغيرة متكررة",
            en: "Tip: rebase in frequent small doses",
          },
          body: {
            ar: "إعادة أساس يومية فوق رئيسي تحرك قليلًا تعارضاتها صغيرة أو معدومة، بينما إعادة أساس بعد شهر مواجهة متسلسلة مرهقة. التكرار الصغير يحول الأداة المخيفة إلى روتين ممل، وهذا مدح.",
            en: "Daily rebasing onto a main that moved little has small or no conflicts, while rebasing after a month is an exhausting serial confrontation. Small repetition turns the scary tool into a boring routine, and that is praise.",
          },
        },
      },
      {
        title: {
          ar: "التفاعلية: من يوميات مختبر إلى قصة مراجعة",
          en: "Interactive mode: from lab diary to review story",
        },
        paragraphs: {
          ar: [
            "افتح قائمة التزامات فرعك تفاعليًا فوق قاعدة تفرعه واقرأها كقصة ستعرض على مراجع: كل التزام خطوة منطقية واحدة برسالة تشرح لماذا، أم محاولات وإصلاحات كسر ونسيان؟ أعد صياغة الرسائل الغامضة، واضغط الإصلاحات الصغيرة في التزاماتها الأصلية بـ`fixup` الذي يذيب الرسالة، أو `squash` الذي يتيح تحرير رسالة مدمجة، واحذف التزام تجربة ميتة بـ`drop`، وأعد ترتيب ما يقدم الفهم. أثناء المراجعة لاحقًا، التزم إصلاحاتك بصيغة `git commit --fixup` مشيرة لالتزامها الأصلي، ثم شغّل التفاعلية مع `autosquash` فتلتحق كلٌّ بموضعها آليًا. النتيجة فرع يراجع بسرعة ويُبحث في تاريخه بثقة ويُتراجع عنه بوحدات منطقية، لا أرشيف كل عثرة في الطريق.",
            "حدود التفاعلية يجب أن تحترم: لا تعيد ترتيب التزامات تعتمد على بعضها بلا اختبار بيني، ولا تضغط كل شيء في التزام عملاق واحد يهزم المراجعة بحجة النظافة، فالهدف وحدات منطقية لا وحدة وحيدة. واختبر بعد التنظيف كاملًا، وإن أمكن اختبر كل التزام منطقي وحده حتى يصلح التاريخ للبحث الثنائي عن الخلل لاحقًا. واحفظ نسخة أمان قبل إعادة كتابة كبيرة — فرع احتياطي باسم واضح — حتى تثق بالنتيجة، ثم احذفه؛ و`reflog` يبقى شبكة أخيرة لاسترداد المعرفات القديمة مدة. التنظيف مهارة كتابة: أنت تحرر قصة عملك لقراء مستقبليين أولهم أنت بعد ستة أشهر حين تسأل لماذا هذا السطر هنا.",
          ],
          en: [
            "Open your branch commits interactively above its branching base and read them as a story to present to a reviewer: is each commit one logical step with a message explaining why, or attempts, break fixes and forgetfulness? Reword vague messages, fold small fixes into their original commits with fixup, which melts the message, or squash, which lets you edit a combined message, drop a dead experiment commit, and reorder what aids understanding. During later review, commit your fixes in git commit --fixup form pointing at their original commit, then run interactive with autosquash so each folds into place automatically. The result is a branch reviewed quickly, searched in history confidently and reverted in logical units, not an archive of every stumble on the way.",
            "Interactive limits must be respected: do not reorder interdependent commits without intermediate testing, and do not squash everything into one giant commit defeating review under cleanliness pretext; the goal is logical units, not a single unit. Test fully after cleanup, and if possible test each logical commit alone so history serves later bisecting for bugs. Keep a safety copy before a large rewrite—a clearly named backup branch—until you trust the result, then delete it; reflog remains a last net recovering old identifiers for a while. Cleanup is a writing skill: you edit your work's story for future readers, first of them you in six months asking why this line is here.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git branch backup/login-before-cleanup
git log --oneline origin/main..HEAD
git commit --fixup HEAD
git rebase -i --autosquash origin/main
npm test
git log --oneline origin/main..HEAD`,
          explanation: {
            ar: "نسخة أمان قبل إعادة الكتابة، وقراءة قصة الفرع، وإصلاح ملتحق تلقائيًا بأصله، وتنظيف تفاعلي ثم اختبار ومقارنة القصة قبل وبعد.",
            en: "A safety copy before rewriting, reading the branch story, a fix auto-folding into its original, interactive cleanup then testing and comparing the story before and after.",
          },
          expectedOutput:
            "Successfully rebased and updated refs/heads/feature/login.\nAll tests passed",
        },
        table: {
          title: {
            ar: "جدول قرار: إعادة أساس أم دمج أم `cherry-pick`؟",
            en: "Decision table: rebase, merge or cherry-pick?",
          },
          headers: {
            ar: ["الموقف", "الأداة", "التعليل"],
            en: ["Situation", "Tool", "Reasoning"],
          },
          rows: [
            {
              cellsAr: [
                "تحديث فرع ميزة قصير خاص قبل طلب سحب",
                "`rebase` على الرئيسي",
                "خطية نظيفة ومراجعة سهلة ولا معتمد على التزاماتك بعد",
              ],
              cellsEn: [
                "Updating a short private feature branch before PR",
                "Rebase onto main",
                "Clean linearity, easy review, nobody depends on your commits yet",
              ],
            },
            {
              cellsAr: [
                "فرع طويل مشترك يعمل عليه فريق",
                "`merge` الرئيسي فيه",
                "إعادة كتابته تجبر الجميع على مزامنة مؤلمة",
              ],
              cellsEn: [
                "Long shared branch a team works on",
                "Merge main into it",
                "Rewriting it forces everyone into painful resync",
              ],
            },
            {
              cellsAr: [
                "تنظيف التزامات تجريبية قبل النشر",
                "`rebase -i`",
                "قصة منطقية برسائل لماذا بدل يوميات مختبر",
              ],
              cellsEn: [
                "Cleaning experimental commits before publishing",
                "Interactive rebase",
                "A logical story with why-messages instead of lab diary",
              ],
            },
            {
              cellsAr: [
                "نقل إصلاح عاجل لفرع صيانة إصدار",
                "`cherry-pick`",
                "جراحة التزام واحد مفهوم الاعتماديات دون دمج كل شيء",
              ],
              cellsEn: [
                "Moving an urgent fix to a release maintenance branch",
                "Cherry-pick",
                "Surgery of one commit with understood dependencies, without merging everything",
              ],
            },
            {
              cellsAr: [
                "دمج طلب سحب في الرئيسي",
                "سياسة الفريق المعلنة",
                "ضغط أو التزام دمج أو إعادة أساس بحسب قيمة السياق",
              ],
              cellsEn: [
                "Merging a pull request into main",
                "Declared team policy",
                "Squash, merge commit or rebase by context value",
              ],
            },
            {
              cellsAr: [
                "تاريخ منشور يعتمد عليه غيرك",
                "لا إعادة كتابة",
                "القاعدة الذهبية: المنشور وثيقة لا مسودة",
              ],
              cellsEn: [
                "Published history others depend on",
                "No rewriting",
                "Golden rule: published is a document, not a draft",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نظافة التاريخ لا تبرر التزامًا عملاقًا واحدًا",
            en: "Warning: history cleanliness does not justify one giant commit",
          },
          body: {
            ar: "ضغط فرع كامل في التزام واحد يخفي وحدات منطقية ويصعّب المراجعة والتراجع الجزئي والبحث عن الخلل. الهدف قصة بفصول واضحة، لا صفحة واحدة مضغوطة بلا فواصل.",
            en: "Squashing a whole branch into one commit hides logical units and hinders review, partial revert and bug hunting. The goal is a story with clear chapters, not one compressed page without breaks.",
          },
        },
      },
      {
        title: {
          ar: "القاعدة الذهبية والدفع الآمن و`cherry-pick` الجراحي",
          en: "The golden rule, safe force pushing and surgical cherry-pick",
        },
        paragraphs: {
          ar: [
            "القاعدة الذهبية بصياغة لا تُنسى: لا تعيد كتابة تاريخ منشور يعتمد عليه غيرك. إعادة أساس فرعك الخاص قبل طلب السحب حرية مشروعة، وإعادة أساس الرئيسي المشترك أو فرع زميل نشط كارثة تنسيق: تتغير المعرفات فيتباعد كل من بنى عليها، وتتكرر التزامات بصيغتين، وتضيع مراجع الطلبات والمناقشات. الاستثناءات النادرة — سر مسرب يجب محوه من التاريخ، أو تاريخ مكسور باتفاق الفريق كله — عمليات منسقة معلنة بخطة مزامنة للجميع لا قرار فردي صامت، ودرس الإصدارات والأمن لاحقًا يعالج تسرب الأسرار بجدية. قبل أي إعادة كتابة اسأل: من رأى هذه الالتزامات وبنى عليها؟ فإن كان الجواب غيرك وحدك، توقف وفكر في دمج أو التزام إصلاحي فوق التاريخ بدل محوه.",
            "حين تعيد كتابة فرعك الخاص المدفوع لطلب سحب، يحتاج الدفع قوة لأن التاريخ الجديد لا يتقدم مستقيمًا من القديم. الدفع الأعمى بـ`--force` يكتب فوق البعيد مهما حدث فيه منذ آخر جلب، فقد يمحو دفع زميل ساعدك على فرعك ولم تره. البديل الآمن `--force-with-lease` يشترط أن البعيد ما زال حيث تركته آخر مرة عرفتَه؛ إن تحرك رفض وطلب جلبًا ونظرًا قبل الكتابة فوقه. اجعله عادتك الوحيدة في القوة، وادفع بعد جلب حديث وفحص حالة، وأخبر مراجعي طلبك أنك أعدت الأساس حتى لا يضيع سياق تعليقاتهم على معرفات قديمة. وبالمثل `cherry-pick` جراحة موثقة: انقل التزامًا مفهومًا واذكر مصدره في رسالتك أو طلبك، واختبر اعتمادياته، وتوقع تعارضًا أو تكرارًا عند التقاء التاريخين لاحقًا فلا تفاجأ به.",
          ],
          en: [
            "The golden rule in unforgettable form: never rewrite published history others depend on. Rebasing your own branch before a pull request is legitimate freedom; rebasing shared main or a teammate's active branch is a coordination disaster: identifiers change so everyone who built on them diverges, commits duplicate in two forms, and request and discussion references are lost. Rare exceptions—a leaked secret that must be erased from history, or broken history by whole-team agreement—are coordinated announced operations with a resync plan for everyone, not a silent individual decision, and the later releases and security material treats secret leaks seriously. Before any rewrite ask: who has seen these commits and built on them? If the answer is anyone but you alone, stop and think of a merge or a fix commit on top of history instead of erasing it.",
            "When you rewrite your own pushed pull-request branch, pushing needs force because new history does not fast-forward from old. Blind --force overwrites the remote whatever happened there since your last fetch, possibly erasing a teammate's helping push on your branch that you never saw. The safe alternative --force-with-lease requires the remote still be where you last knew it; if it moved, it refuses and asks for fetch and inspection before overwriting. Make it your only force habit, push after a fresh fetch and state check, and tell your request reviewers you rebased so their comment context on old identifiers is not lost. Likewise cherry-pick is documented surgery: move an understood commit, mention its source in your message or request, test its dependencies, and expect conflict or duplication when the two histories later meet so it does not surprise you.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git fetch origin
git status --branch --short
git push --force-with-lease origin feature/login
git cherry-pick -x abc1234
npm test
git log --oneline -5`,
          explanation: {
            ar: "جلب وفحص قبل أي قوة، ودفع مشروط بثبات البعيد يحمي دفعًا لم تره، ونقل جراحي موثق المصدر بخيار `-x` ثم اختبار.",
            en: "Fetch and check before any force, lease-conditional pushing protecting an unseen push, and source-documented surgical picking with -x then testing.",
          },
          expectedOutput:
            "To github.com:you/app.git\n + def5678...abc1234 feature/login -> feature/login (forced update)\nAll tests passed",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن وتنسيق: إعادة كتابة الرئيسي ليست إصلاحًا سريعًا",
            en: "Security and coordination: rewriting main is not a quick fix",
          },
          body: {
            ar: "حتى لو تسرب سر في التزام، إعادة كتابة التاريخ وحدها لا تلغي السر؛ ألغه ودوّره أولًا لأن النسخ انتشرت، ثم نسّق محو التاريخ مع الفريق كله بخطة معلنة. القوة الصامتة على المشترك تضيف كارثة تنسيق فوق حادث أمن.",
            en: "Even if a secret leaked in a commit, rewriting history alone does not revoke it; revoke and rotate it first because copies spread, then coordinate history erasure with the whole team in an announced plan. Silent force on shared history adds a coordination disaster atop a security incident.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إعادة كتابة تاريخ منشور يعتمد عليه الفريق",
          en: "Rewriting published history the team depends on",
        },
        body: {
          ar: "تغير المعرفات يباعد كل من بنى على التاريخ القديم ويكرر التزامات بصيغتين ويكسر مراجع النقاش. التاريخ مسودة قبل النشر ووثيقة بعده؛ أصلح فوقه بالتزام جديد بدل محوه.",
          en: "Changed identifiers diverge everyone who built on old history, duplicate commits in two forms and break discussion references. History is a draft before publishing and a document after; fix on top with a new commit instead of erasing it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الدفع بـ`--force` الأعمى بعد إعادة أساس فرعك",
          en: "Blind --force pushing after rebasing your branch",
        },
        body: {
          ar: "القوة العمياء تمحو أي دفع حدث على البعيد منذ آخر جلب، ولو كان مساعدة زميل على فرعك. استخدم `--force-with-lease` دائمًا بعد جلب وفحص، وأخبر مراجعيك بإعادة الأساس.",
          en: "Blind force erases any push that happened on the remote since your last fetch, even a teammate's help on your branch. Always use --force-with-lease after fetching and checking, and tell reviewers about the rebase.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "`cherry-pick` متكرر بدل دمج أو إعادة أساس شاملة",
          en: "Repeated cherry-picking instead of merging or wholesale rebasing",
        },
        body: {
          ar: "نقل التزامات فرادى مرارًا يصنع تاريخين متوازيين بصيغ مكررة وتعارضات لاحقة واعتماديات منسية. إن تكرر النقل فالعلاقة بين الفرعين تحتاج دمجًا أو تحديثًا شاملًا لا جراحات متراكمة.",
          en: "Repeatedly moving commits one by one creates two parallel histories with duplicated forms, later conflicts and forgotten dependencies. If moving repeats, the branch relationship needs a merge or wholesale update, not accumulated surgeries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنظيف فرع تجريبي بالتفاعلية قبل طلب سحب",
          en: "Exercise 1: cleaning an experimental branch interactively before a pull request",
        },
        prompt: {
          ar: "اصنع فرعًا بخمسة التزامات مبعثرة الرسائل منها إصلاح كسر ونسيان ملف، ثم نظفه تفاعليًا إلى التزامين منطقيين برسائل لماذا، واختبر وقارن القصة قبل وبعد.",
          en: "Create a branch with five scattered-message commits including a break fix and a forgotten file, then clean it interactively into two logical commits with why-messages, test and compare the story before and after.",
        },
        requirements: {
          ar: [
            "نسخة أمان قبل إعادة الكتابة و`reflog` معروف كمخرج طوارئ.",
            "استخدمت ضغطًا أو `fixup` وإعادة صياغة، لا حذف عمل حقيقي.",
            "اختبارات خضراء بعد التنظيف وكل التزام منطقي مفهوم وحده.",
          ],
          en: [
            "A safety copy before rewriting and reflog known as emergency exit.",
            "You used squash or fixup and rewording, not deleting real work.",
            "Tests green after cleanup and each logical commit understandable alone.",
          ],
        },
        hint: {
          ar: "اقرأ قائمة التزاماتك بصوت مراجع: أي رسالة لا تشرح لماذا تحتاج إعادة صياغة، وأي التزام لا معنى له وحده يحتاج ضغطًا في أصله.",
          en: "Read your commit list in a reviewer's voice: any message not explaining why needs rewording, and any commit meaningless alone needs folding into its origin.",
        },
        solution: {
          language: "bash",
          code: `git switch -c feature/cleanup-practice
# اصنع خمسة التزامات فوضوية: محاولة، إصلاح كسر، ملف منسي، wip، تلميع
git branch backup/cleanup-practice
git log --oneline origin/main..HEAD
git rebase -i origin/main
# في المحرر: اختر الأول، fixup للإصلاحات، أعد صياغة الرسائل
npm test
git log --oneline origin/main..HEAD`,
          explanation: {
            ar: "نسخة الأمان سبقت الجراحة، والتفاعلية حولت يوميات مختبر إلى قصة منطقية، والاختبار بعدها أثبت أن التنظيف لم يكسر اعتمادًا خفيًا بين الالتزامات.",
            en: "The safety copy preceded surgery, interactive mode turned lab diary into a logical story, and testing afterwards proved cleanup broke no hidden dependency between commits.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحديث بإعادة أساس ودفع آمن بالقاعدة الذهبية",
          en: "Exercise 2: updating by rebase and safe pushing under the golden rule",
        },
        prompt: {
          ar: "حدّث فرعك الخاص المدفوع لطلب سحب بإعادة أساسه على أحدث رئيسي، وحل أي تعارض متسلسل، وادفع بـ`--force-with-lease`، ووثق لماذا كان ذلك مشروعًا هنا وممنوعًا على الرئيسي.",
          en: "Update your own pushed pull-request branch by rebasing it onto the latest main, resolve any serial conflict, push with --force-with-lease, and document why that was legitimate here and forbidden on main.",
        },
        requirements: {
          ar: [
            "جلب حديث قبل إعادة الأساس وقبل الدفع وفحص حالة التتبع.",
            "اختبارات خضراء فوق القاعدة الجديدة قبل الدفع القسري الآمن.",
            "تعليل مكتوب بمعيار الاعتماد: فرعك الخاص مقابل تاريخ مشترك منشور.",
          ],
          en: [
            "Fresh fetch before rebasing and before pushing, with tracking state checked.",
            "Tests green on the new base before the safe force push.",
            "Written reasoning by the dependency criterion: your own branch versus published shared history.",
          ],
        },
        hint: {
          ar: "اسأل قبل القوة: من بنى على التزاماتي بصيغتها الحالية؟ إن كان الجواب أنا وحدي ومراجعو طلب يعلمون، فالإيجار الآمن يكفي؛ غير ذلك توقف.",
          en: "Ask before force: who built on my commits in their current form? If the answer is me alone and request reviewers know, the safe lease suffices; otherwise stop.",
        },
        solution: {
          language: "bash",
          code: `git fetch origin
git switch feature/login
git rebase origin/main
# حل التعارضات إن توقف، ثم: git rebase --continue
npm test
git fetch origin
git status --branch --short
git push --force-with-lease origin feature/login`,
          explanation: {
            ar: "إعادة الأساس على فرع خاص مشروع لأن لا معتمد على معرفاته القديمة، والدفع المشروط حمى أي دفع بعيد لم يُر، بينما الرئيسي المنشور وثيقة لا يعاد كتابتها فرديًا.",
            en: "Rebasing a private branch is legitimate because nobody depends on its old identifiers, and lease-conditional pushing protected any unseen remote push, while published main is a document not rewritten individually.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إعادة الأساس إعادة تشغيل التزاماتك فوق قاعدة جديدة بمعرفات جديدة، تصنع خطية مريحة بثمن تعارضات قد تتسلسل.",
      "الدمج يحفظ سياق التزامن والأساس يصنع قصة خطية؛ المعيار هل يعتمد أحد على الالتزامات بصيغتها الحالية.",
      "التفاعلية محرر تاريخ فرعك قبل النشر: ضغط وإصلاح ملتحق وإعادة صياغة وترتيب وحذف نحو وحدات منطقية مختبرة.",
      "`cherry-pick` جراحة التزام واحد مفهوم الاعتماديات موثق المصدر، وتكراره إشارة حاجة لدمج أو تحديث شامل.",
      "القاعدة الذهبية لا إعادة كتابة لمنشور يعتمد عليه غيرك، وقوة فرعك الخاص بـ`--force-with-lease` فقط بعد جلب وفحص.",
    ],
    takeawaysEn: [
      "Rebase replays your commits onto a new base with new identifiers, making comfortable linearity at the price of possibly serial conflicts.",
      "Merge preserves concurrency context and rebase makes a linear story; the criterion is whether anyone depends on commits in their current form.",
      "Interactive mode is your branch history editor before publishing: squash, folding fixes, rewording, reordering and dropping toward tested logical units.",
      "Cherry-pick is surgery of one commit with understood dependencies and documented source, and its repetition signals need for merge or wholesale update.",
      "The golden rule forbids rewriting published history others depend on, and force on your own branch is --force-with-lease only after fetch and check.",
    ],
    glossary: [
      {
        term: "Rebase",
        definition: {
          ar: "إعادة أساس: إعادة تشغيل التزامات فرع واحدًا واحدًا فوق قاعدة جديدة بمعرفات جديدة وتاريخ خطي.",
          en: "Rebase: replaying a branch's commits one by one onto a new base with new identifiers and linear history.",
        },
      },
      {
        term: "Interactive Rebase",
        definition: {
          ar: "إعادة أساس تفاعلية: تحرير قائمة التزامات فرعك ضغطًا وصياغة وترتيبًا وحذفًا قبل نشرها.",
          en: "Interactive rebase: editing your branch commit list by squashing, rewording, reordering and dropping before publishing.",
        },
      },
      {
        term: "Cherry-Pick",
        definition: {
          ar: "نقل التزام بعينه بتطبيق فرقه على فرع آخر فينشأ التزام جديد بمعرف مختلف ومحتوى مشابه.",
          en: "Moving a specific commit by applying its diff onto another branch, creating a new commit with different identifier and similar content.",
        },
      },
      {
        term: "Golden Rule of Rebasing",
        definition: {
          ar: "القاعدة الذهبية: لا تعيد كتابة تاريخ منشور يعتمد عليه غيرك، فالمنشور وثيقة لا مسودة.",
          en: "The golden rule: never rewrite published history others depend on, for published history is a document, not a draft.",
        },
      },
      {
        term: "Force With Lease",
        definition: {
          ar: "دفع قسري مشروط يرفض إن تحرك البعيد منذ آخر جلب لك، فيحمي دفعًا لم تره من الكتابة فوقه.",
          en: "Conditional force pushing that refuses if the remote moved since your last fetch, protecting an unseen push from being overwritten.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-rebase-history-rewriting-demo.js
// يحاكي إعادة تشغيل rebase: الالتزامات تحصل معرّفات جديدة على قاعدة جديدة،
// والقاعدة الذهبية تمنع إعادة كتابة سجل منشور.

function replay(commits, newBase) {
  let parent = newBase;
  const result = [];
  for (const c of commits) {
    const newId = c.id + "'"; // أب جديد -> معرّف جديد
    result.push({ id: newId, parent: parent, message: c.message });
    parent = newId;
  }
  return result;
}

const main = ["A", "B", "C"]; // C وصل بينما عملنا
const feature = [
  { id: "D", message: "feat: login form" },
  { id: "E", message: "fix: typo" },
  { id: "F", message: "feat: rate limit" },
];
console.log("Before: main A-B, feature D-E-F branched from B, main moved to C");
const rebased = replay(feature, "C");
console.log("After rebase onto C:");
for (const c of rebased) console.log("  " + c.id + " parent=" + c.parent + " " + c.message);
console.log("Identifiers changed because parents changed; content preserved.");

// تنظيف تفاعلي: اطوِ إصلاح الخطأ المطبعي في أصله.
const cleaned = rebased.filter((c) => c.message !== "fix: typo");
console.log("After interactive fixup: " + cleaned.map((c) => c.id).join(" -> "));

// فحص القاعدة الذهبية.
function mayRewrite(branch, published, dependents) {
  if (published && dependents > 0) {
    console.log(branch + ": FORBIDDEN to rewrite (published, " + dependents + " dependent(s))");
    return false;
  }
  console.log(branch + ": rewriting allowed (private draft history)");
  return true;
}
mayRewrite("feature/login", false, 0);
mayRewrite("main", true, 12);
console.log("Push rewritten private branch only with --force-with-lease.");`,
    quiz: [
      {
        questionAr:
          "فرع ميزة قصير خاص بك متأخر عن الرئيسي وتريد طلب سحب نظيف المراجعة. ما التحديث الأنسب ولماذا؟",
        questionEn:
          "Your short private feature branch is behind main and you want a cleanly reviewed pull request. What update fits best and why?",
        optionsAr: [
          "دمج الرئيسي فيه مرارًا مهما امتلأ السجل",
          "تجاهل التأخر وفتح الطلب على قاعدة قديمة",
          "حذف الفرع وإعادة كتابة العمل من الصفر",
          "إعادة أساسه على أحدث رئيسي فتتخطى التزاماتك فوقه خطيًا، ولا معتمد على معرفاتها القديمة بعد",
        ],
        optionsEn: [
          "Merge main into it repeatedly however full the log gets",
          "Ignore the lag and open the request on a stale base",
          "Delete the branch and rewrite the work from zero",
          "Rebase it onto the latest main so your commits replay linearly on top, with nobody depending on their old identifiers yet",
        ],
        answer: 3,
        explanationAr:
          "فرع خاص قصير هو حالة إعادة الأساس المثالية: خطية ومراجعة سهلة واختبار فوق القاعدة الحقيقية، بلا كلفة تنسيق على غيرك.",
        explanationEn:
          "A short private branch is rebase's ideal case: linearity, easy review and testing on the real base, with no coordination cost on others.",
      },
      {
        questionAr:
          "أعدت أساس فرع طلب سحبك وتريد دفعه، وزميل قد يكون دفع مساعدة على فرعك لم ترها. أي دفع آمن؟",
        questionEn:
          "You rebased your pull-request branch and want to push it, and a teammate may have pushed help on your branch you have not seen. Which push is safe?",
        optionsAr: [
          "`--force-with-lease` بعد جلب وفحص، فيرفض إن تحرك البعيد منذ آخر معرفتك ويحمي الدفع غير المرئي",
          "`--force` فورًا فالفرع فرعك",
          "حذف الفرع البعيد وإعادة دفعه",
          "الدفع العادي وسيتقدم مستقيمًا حتمًا",
        ],
        optionsEn: [
          "--force-with-lease after fetch and check, refusing if the remote moved since your last knowledge and protecting the unseen push",
          "--force immediately since the branch is yours",
          "Delete the remote branch and push it again",
          "Ordinary push; it will certainly fast-forward",
        ],
        answer: 0,
        explanationAr:
          "الإيجار المشروط يجعل القوة آمنة بفحص ثبات البعيد؛ القوة العمياء تمحو ما لم تره، والدفع العادي سيرفض لأن التاريخ أعيدت كتابته.",
        explanationEn:
          "The conditional lease makes force safe by checking remote stability; blind force erases what you have not seen, and ordinary push will be rejected because history was rewritten.",
      },
      {
        questionAr:
          "قائد يقترح إعادة أساس الرئيسي المشترك لتنظيف تاريخه قبل إصدار. ما الحكم بالقاعدة الذهبية؟",
        questionEn:
          "A lead proposes rebasing shared main to clean its history before a release. What is the golden-rule judgment?",
        optionsAr: [
          "فكرة ممتازة فالخطية دائمًا أفضل",
          "ممنوع كقرار فردي: تاريخ منشور يعتمد عليه الفريق كله، وإعادة كتابته تباعد الجميع وتكرر التزامات؛ التنظيف يكون في الفروع قبل دخولها الرئيسي",
          "مسموح إن فعلها ليلًا دون إخبار",
          "مسموح إن كان الإصدار قريبًا",
        ],
        optionsEn: [
          "An excellent idea since linearity is always better",
          "Forbidden as an individual decision: published history the whole team depends on, and rewriting it diverges everyone and duplicates commits; cleanup happens in branches before entering main",
          "Allowed if done at night without telling",
          "Allowed if the release is near",
        ],
        answer: 1,
        explanationAr:
          "المنشور وثيقة عقد اجتماعي؛ نظافة التاريخ تبنى بضبط ما يدخل الرئيسي لا بمحو ما دخل واعتمد عليه الناس.",
        explanationEn:
          "Published history is a social-contract document; history cleanliness is built by disciplining what enters main, not erasing what entered and people depend on.",
      },
      {
        questionAr:
          "تحتاج إصلاحًا عاجلًا واحدًا من الرئيسي في فرع صيانة إصدار قديم دون بقية الميزات. ما الأداة ومخاطرتها؟",
        questionEn:
          "You need one urgent fix from main in an old release maintenance branch without the other features. What tool and its risk?",
        optionsAr: [
          "دمج الرئيسي كله في فرع الصيانة",
          "إعادة أساس فرع الصيانة على الرئيسي كله",
          "`cherry-pick` للالتزام مفهوم الاعتماديات موثق المصدر، مع خطر تكرار بصيغتين وتعارض لاحق واعتماديات منسية يجب اختبارها",
          "نسخ الملف المعدل يدويًا بلا التزام موثق",
        ],
        optionsEn: [
          "Merge all of main into the maintenance branch",
          "Rebase the maintenance branch onto all of main",
          "Cherry-pick the commit with understood dependencies and documented source, with risk of two-form duplication, later conflict and forgotten dependencies to test",
          "Copy the modified file manually with no documented commit",
        ],
        answer: 2,
        explanationAr:
          "الجراحة لالتزام واحد هي حالة النقل المشروعة، بشرط فهم اعتمادياته وتوثيق مصدره واختباره وتوقع أثره عند التقاء التاريخين.",
        explanationEn:
          "Surgery of one commit is cherry-pick's legitimate case, provided dependencies are understood, source documented, tested, and its effect when histories meet anticipated.",
      },
    ],
  },
];
