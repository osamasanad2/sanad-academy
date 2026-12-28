import type { CourseLesson } from "@/data/course-types";

export const gitGithubUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "git-open-source-contribution",
    titleAr:
      "المساهمة في المصادر المفتوحة باحتراف: اختيار القضايا وآداب النسخ وطلب السحب واتفاقيات `CLA` و`DCO` والتواصل مع المشرفين وبناء دليل محفظة",
    titleEn:
      "Contributing to open source professionally: choosing issues, fork and pull-request etiquette, CLA and DCO agreements, maintainer communication, and building portfolio evidence",
    summaryAr:
      "الدرس الخامس من الوحدة الاحترافية في دورة `Git` و`GitHub` ضمن المسار الموجّه ينقلك من مستودع فريقك إلى مستودعات العالم: كيف تساهم في مشروع مفتوح المصدر لا تملكه، بقواعده ومراجعيه وإيقاعه، وتخرج بمهارة ودليل مهني لا بطلب سحب مرفوض محبط. نتعلم اختيار قضية (`issue`) مناسبة لمستواك ووقتك بقراءة وسوم مثل `good first issue` ونشاط المشروع وسرعة رد مشرفيه، وفهم دورة المساهمة كاملة: نسخ (`fork`)، فرع مركز، التزامات نظيفة، طلب سحب صغير قابل للمراجعة يشرح المشكلة والحل والاختبار. ونفكك الجانب القانوني الذي يفاجئ كثيرين: اتفاقية ترخيص المساهم (`CLA`) التي تمنح المشروع حقوقًا أوسع، وشهادة منشأ المطوّر (`DCO`) التي تشهد فيها بسطر توقيع أن لك حق المساهمة بالشيفرة. ونبني آداب التواصل مع المشرفين: نقاش قبل شيفرة كبيرة، صبر على المراجعة، استجابة للملاحظات بلا دفاعية، وعدم إغراق المشروع بطلبات تافهة طلبًا للشارة. ونختم بتحويل المساهمات إلى دليل محفظة (`portfolio evidence`) صادق: روابط طلبات مدمجة، ووصف أثر قابل للتحقق، ومهارات موثقة لا ادعاءات.",
    summaryEn:
      "Lesson five of the professional unit in the Git & GitHub course within the guided path moves you from your team's repository to the world's repositories: how to contribute to an open-source project you do not own, with its rules, reviewers and rhythm, emerging with skill and professional evidence rather than a frustrating rejected pull request. We learn to choose an issue fitting your level and time by reading labels like good first issue, project activity and maintainer response speed, and to understand the full contribution cycle: fork, focused branch, clean commits, and a small reviewable pull request explaining problem, solution and testing. We unpack the legal side surprising many: the Contributor License Agreement (CLA) granting the project broader rights, and the Developer Certificate of Origin (DCO) where a sign-off line certifies your right to contribute the code. We build maintainer-communication etiquette: discussion before large code, patience with review, responding to feedback without defensiveness, and not flooding the project with trivial pull requests chasing a badge. We close by turning contributions into honest portfolio evidence: links to merged pull requests, verifiable impact descriptions, and documented skills, not claims.",
    duration: "135 دقيقة",
    source:
      "https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: خامس دروس الوحدة الثالثة الاحترافية من دورة `Git` و`GitHub`، بعد دروس الإنقاذ والمستودعات الكبيرة والأمن وسير العمل؛ نفترض الفروع وطلبات السحب والمراجعة من الوحدات السابقة معرفةً جاهزة.",
      "حساب `GitHub` وملف شخصي أساسي، وقدرة على تشغيل مشروع بلغة تعرفها محليًا واختباراته.",
      "لا مساهمات سابقة مطلوبة؛ الدرس مصمم لأول مساهمة حقيقية من اختيار القضية حتى الدمج.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: fifth lesson of unit 3, the professional unit of the Git & GitHub course, after the rescue, large-repository, security and workflow lessons; branching, pull requests and review from earlier units are assumed ready knowledge.",
      "A GitHub account with a basic profile, and the ability to run a project in a language you know locally with its tests.",
      "No prior contributions required; the lesson is designed for a first real contribution from choosing the issue to merging.",
    ],
    objectivesAr: [
      "اختيار قضية مناسبة بمعايير نشاط المشروع ووضوح القضية وسرعة رد المشرفين وملاءمة مستواك.",
      "تنفيذ دورة مساهمة كاملة: نسخ وفرع مركز والتزامات نظيفة وطلب سحب صغير موثق الاختبار.",
      "التمييز بين `CLA` و`DCO` وفهم ما توقّع عليه قانونيًا قبل أول مساهمة في مشروع كبير.",
      "التواصل مع المشرفين باحتراف: نقاش مسبق، صبر، استجابة غير دفاعية، ومتابعة مهذبة بلا إزعاج.",
      "تحويل المساهمات المدمجة إلى دليل محفظة صادق قابل للتحقق يخدم توظيفك ومهنتك.",
    ],
    objectivesEn: [
      "Choose a suitable issue by project activity, issue clarity, maintainer response speed and fit to your level.",
      "Execute a full contribution cycle: fork, focused branch, clean commits, and a small test-documented pull request.",
      "Distinguish CLA from DCO and understand what you legally sign before a first contribution to a large project.",
      "Communicate with maintainers professionally: prior discussion, patience, non-defensive responses, and polite follow-up without nagging.",
      "Turn merged contributions into honest, verifiable portfolio evidence serving your employment and career.",
    ],
    explanationAr: [
      "أول مساهمة ناجحة تبدأ باختيار مشروع وقضية لا بكتابة شيفرة. ابحث عن مشروع تستخدمه فعلًا أو تريد تعلم تقنيته، وافحص صحته قبل استثمار وقتك: التزامات حديثة، وطلبات سحب تُراجع وتُدمج بانتظام، وقضايا يرد عليها مشرفون، ودليل مساهمة (`CONTRIBUTING.md`) واضح، ومدونة سلوك (`CODE_OF_CONDUCT.md`) موجودة. مشروع مهجور منذ سنتين لن يراجع طلبك مهما كان ممتازًا، ومشروع عملاق بلا وسوم للمبتدئين قد يبتلع أول تجربة. وسوم مثل `good first issue` و`help wanted` إشارات صريحة أن المشرفين يرحبون بمساهمين جدد في قضايا محددة النطاق، لكن اقرأ القضية كاملة ونقاشها: هل ما زالت مفتوحة بلا عامل عليها؟ هل الحل المتوقع واضح أم ما زال النقاش يقرر الاتجاه؟ علّق معلنًا نيتك العمل عليها وانتظر إشارة قبل استثمار ساعات، فهذا يحميك من ازدواج عمل ويعرّف المشرفين بك.",
      "دورة المساهمة التقنية بسيطة في خطواتها صارمة في آدابها: انسخ المستودع (`fork`) إلى حسابك، وانسخه محليًا، وأضف الأصل مرجعًا بعيدًا (`upstream`) لتحديث فرعك، واعمل على فرع مركز باسم وصفي لقضية واحدة فقط — طلب سحب يعالج ثلاث قضايا دفعة واحدة كابوس مراجعة يُرفض أو يتأخر. التزم باتفاقيات المشروع: أسلوب شيفرة واختبارات ورسائل التزام كما في دليل المساهمة لا كما تفضل أنت، وشغّل الاختبارات والفحوص محليًا قبل الدفع، واكتب طلب سحب يشرح المشكلة والحل وكيف اختبرته ويربط القضية بصيغة إغلاق تلقائي. صغر الطلب فضيلة مراجعة: تغيير مركز في ملفات قليلة يُراجع في دقائق ويُدمج، وتغيير عملاق يعيد هيكلة نصف المشروع يُؤجل حتى يموت. وإن احتاج إصلاحك تغييرًا كبيرًا، ناقش التصميم في القضية أولًا واتفق مع المشرفين قبل كتابة ألف سطر قد تُرفض فكرتها.",
      "الجانب القانوني يفاجئ مساهمين كثيرين عند أول طلب سحب لمشروع كبير: روبوت يطلب توقيع اتفاقية قبل الدمج. اتفاقية ترخيص المساهم (`CLA`) عقد تمنح فيه المشروع أو مؤسسته حقوقًا في مساهمتك — استخدامها وترخيصها وربما إعادة ترخيص المشروع مستقبلًا — وهي شائعة في مشاريع شركات ومؤسسات كبرى، وتوقيعها قرار يجب قراءته لا النقر عليه عمياء، خاصة إن كنت موظفًا فقد تكون حقوق شيفرتك لصاحب عملك أصلًا وتحتاج إذنه. أما شهادة منشأ المطوّر (`DCO`) فأخف: سطر توقيع في رسالة الالتزام (`Signed-off-by`) تشهد فيه أنك كتبت الشيفرة أو لك حق تقديمها بترخيص المشروع، وتضيفه بـ`git commit -s`. الفرق الجوهري: `CLA` يمنح حقوقًا إضافية للمشروع، و`DCO` يشهد على حقك في المساهمة دون نقل ملكية. في الحالتين اقرأ قبل التوقيع، واسأل مشرفي المشروع أو صاحب عملك عند الشك، فالتوقيع القانوني ليس خطوة شكلية.",
      "التواصل مع المشرفين هو نصف المساهمة الذي لا يظهر في الشيفرة. المشرفون غالبًا متطوعون أو فريق صغير مثقل؛ طلب سحب واضح صغير مختبر هو احترام لوقتهم، وتعليق مهذب يشرح سياقك دون إلحاح يومي هو احتراف. حين تأتي ملاحظات مراجعة، عالجها أو ناقشها بأدلة تقنية بلا دفاعية شخصية، واشكر المراجع حتى عند الاختلاف، وتذكّر أن رفض طلبك لاتجاه المشروع لا يعني رفضك أنت. ولا تفتح طلبات تافهة متكررة — إصلاح مسافة أو حرف في توثيق عشر مرات — طلبًا لشارة أو رقم مساهمات؛ المشرفون يميزون صيد الشارات ويغلقونه، وسمعتك في المجتمع رأس مال أطول عمرًا من أي رقم. أما دليل المحفظة الصادق فيبنى مما دُمج فعلًا: رابط طلب السحب، ووصف المشكلة وأثر الحل بلغة قابلة للتحقق، والمهارة الممارسة — مراجعة شيفرة غريبة، اختبارات، تواصل تقني بالإنجليزية غالبًا — دون تضخيم مساهمة صغيرة إلى قيادة مشروع. صاحب عمل يفتح الرابط ويرى مراجعة حقيقية ودمجًا فعليًا يصدّق أكثر من سيرة ذاتية مليئة بادعاءات.",
    ],
    explanationEn: [
      "A first successful contribution begins with choosing a project and issue, not writing code. Look for a project you actually use or whose technology you want to learn, and check its health before investing time: recent commits, pull requests reviewed and merged regularly, issues maintainers answer, a clear contribution guide (CONTRIBUTING.md), and a code of conduct (CODE_OF_CONDUCT.md) present. A project abandoned for two years will not review your pull request however excellent, and a giant project with no beginner labels may swallow a first attempt. Labels like good first issue and help wanted are explicit signals maintainers welcome new contributors on scoped issues, but read the whole issue and its discussion: is it still open with nobody working on it? Is the expected solution clear or is discussion still deciding direction? Comment declaring your intent to work on it and wait for a signal before investing hours; this protects you from duplicated work and introduces you to maintainers.",
      "The technical contribution cycle is simple in steps, strict in etiquette: fork the repository to your account, clone it locally, add the original as an upstream remote to update your branch, and work on a focused descriptively-named branch for one issue only—a pull request treating three issues at once is a review nightmare rejected or delayed. Follow the project's conventions: code style, tests and commit messages as in the contribution guide, not as you prefer; run tests and checks locally before pushing; and write a pull request explaining the problem, solution and how you tested, linking the issue with an auto-close phrase. Smallness is a review virtue: a focused change in few files is reviewed in minutes and merged, while a giant change restructuring half the project is postponed until it dies. If your fix needs a large change, discuss the design in the issue first and agree with maintainers before writing a thousand lines whose idea may be rejected.",
      "The legal side surprises many contributors at a first pull request to a large project: a bot asks to sign an agreement before merging. A Contributor License Agreement (CLA) is a contract granting the project or its foundation rights in your contribution—using it, licensing it, perhaps relicensing the project in future—common in large company and foundation projects, and signing it is a decision to read, not click blindly, especially if you are employed, since rights to your code may belong to your employer originally and need their permission. The Developer Certificate of Origin (DCO) is lighter: a sign-off line in the commit message (Signed-off-by) certifying you wrote the code or have the right to submit it under the project's license, added with git commit -s. The essential difference: a CLA grants the project additional rights, while a DCO certifies your right to contribute without transferring ownership. In both cases read before signing, and ask project maintainers or your employer when in doubt; a legal signature is not a formality.",
      "Communicating with maintainers is the half of contribution invisible in code. Maintainers are often volunteers or a small overloaded team; a clear, small, tested pull request is respect for their time, and a polite comment explaining your context without daily nagging is professionalism. When review feedback arrives, address it or discuss it with technical evidence without personal defensiveness, thank the reviewer even in disagreement, and remember a pull request rejected for project direction does not mean you are rejected. Do not open repeated trivial pull requests—fixing a space or a documentation letter ten times—chasing a badge or contribution count; maintainers recognize badge hunting and close it, and your community reputation is longer-lived capital than any number. Honest portfolio evidence builds from what actually merged: the pull-request link, a verifiable description of problem and solution impact, and the skill practiced—reviewing foreign code, tests, technical communication often in English—without inflating a small contribution into project leadership. An employer opening the link and seeing real review and an actual merge believes more than a CV full of claims.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار القضية والمشروع: صحة قبل حماس",
          en: "Choosing the issue and project: health before enthusiasm",
        },
        paragraphs: {
          ar: [
            "افحص المشروع كمن يقيّم شريكًا: آخر التزام ودمج قريبان؟ قضايا بلا رد منذ سنوات تتراكم؟ دليل مساهمة يشرح الإعداد والاختبار واتفاقيات الالتزام؟ قوالب قضايا وطلبات سحب موجودة؟ هذه علامات مشروع يُدار ويُرحّب، وغيابها تحذير أن جهدك قد يضيع في صمت. ثم اختر قضية بنطاق تستطيع إتمامه في جلسات قليلة واختباره بثقة؛ أول مساهمة هدفها إتمام الدورة كاملة وتعلم إيقاع المشروع، لا إثبات عبقرية بإعادة هيكلة. واقرأ نقاش القضية كاملًا قبل التعليق، فربما حُسم الحل أو ظهرت تعقيدات تجعلها أكبر مما تبدو من عنوانها.",
            "علّق على القضية معلنًا نيتك وخطتك المختصرة واسأل إن كان الاتجاه مقبولًا، خاصة إن لم تكن موسومة للمبتدئين. هذا التعليق القصير يمنع ازدواج العمل، ويمنح المشرفين فرصة توجيهك قبل استثمار ساعات، ويبني أول انطباع احترافي عنك. وإن لم يرد أحد خلال أيام معقولة على مشروع نشط، تابع بتهذيب مرة واحدة أو اختر قضية أخرى دون إلحاح متكرر. وتذكّر أن وقت المشرفين مورد المشروع الأندر؛ كل سؤال تجيب عنه بنفسك من الدليل والشيفرة احترام لذلك المورد.",
          ],
          en: [
            "Examine the project as one evaluating a partner: are the last commit and merge recent? Are unanswered issues piling for years? Does a contribution guide explain setup, testing and commit conventions? Do issue and pull-request templates exist? These are signs of a managed, welcoming project, and their absence warns your effort may vanish in silence. Then choose an issue scoped to complete in a few sessions and test confidently; a first contribution's goal is completing the full cycle and learning the project's rhythm, not proving genius by restructuring. Read the issue discussion completely before commenting; perhaps the solution was settled or complexities appeared making it larger than its title suggests.",
            "Comment on the issue declaring your intent and brief plan, asking whether the direction is acceptable, especially if it is not labeled for beginners. This short comment prevents duplicated work, gives maintainers a chance to steer you before investing hours, and builds your first professional impression. If nobody replies within reasonable days on an active project, follow up politely once or choose another issue without repeated nagging. And remember maintainer time is the project's scarcest resource; every question you answer yourself from the guide and code respects that resource.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# Find beginner-friendly issues in a project you use.
gh search issues --repo <owner>/<project> \
  --label "good first issue" --state open --limit 10

# Check project health before investing hours.
gh repo view <owner>/<project> \
  --json pushedAt,stargazerCount,description
gh pr list --repo <owner>/<project> --state merged --limit 5

# Read the rules before touching code.
gh repo clone <owner>/<project> -- --depth 1
cat CONTRIBUTING.md CODE_OF_CONDUCT.md 2>/dev/null | head -80`,
          explanation: {
            ar: "بحث بوسم المبتدئين، وفحص حداثة النشاط ودمج طلبات السحب، وقراءة دليل المساهمة ومدونة السلوك قبل أي شيفرة.",
            en: "Searching by the beginner label, checking activity recency and pull-request merging, and reading the contribution guide and code of conduct before any code.",
          },
          expectedOutput:
            "A short list of scoped open issues; recent push and merge dates confirm a living project; contribution rules are clear.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أول مساهمة هدفها إتمام الدورة",
            en: "Tip: a first contribution aims to complete the cycle",
          },
          body: {
            ar: "اختر قضية صغيرة واضحة تنهيها وتختبرها وتدمجها، بدل قضية بطولية تتعثر شهرًا. دورة مكتملة واحدة تعلّمك إيقاع المشروع وتبني ثقة المشرفين، وتفتح باب قضايا أكبر لاحقًا.",
            en: "Choose a small clear issue you finish, test and merge, instead of a heroic issue stalling for a month. One completed cycle teaches you the project's rhythm, builds maintainer trust, and opens the door to larger issues later.",
          },
        },
      },
      {
        title: {
          ar: "دورة النسخ وطلب السحب: صغير، مركز، موثق الاختبار",
          en: "The fork and pull-request cycle: small, focused, test-documented",
        },
        paragraphs: {
          ar: [
            "التقنية مرتبة: انسخ المستودع إلى حسابك، وانسخ نسختك محليًا، وأضف الأصل باسم `upstream`، وحدّث فرعك الرئيسي منه قبل بدء كل قضية حتى لا تبني على أساس قديم يتعارض عند الدمج. اعمل على فرع واحد لقضية واحدة باسم وصفي، والتزم برسائل تتبع اتفاقية المشروع، ووقّع بـ`git commit -s` إن اشترط المشروع `DCO`. شغّل الاختبارات والفحوص التي يذكرها دليل المساهمة محليًا كاملة، فطلب سحب أحمر الفحوص من أول دقيقة يستهلك وقت مراجع في ما كان يجب أن تلتقطه أنت.",
            "طلب السحب نفسه وثيقة إقناع: عنوان واضح، ووصف يشرح المشكلة والحل وبدائل رُفضت إن وجدت، وربط بالقضية بصيغة `Fixes #123` للإغلاق التلقائي، وذكر كيف اختبرت بالضبط — أوامر شغّلتها ونتائجها — ولقطات إن كان تغيير واجهة. إن كان عملك غير مكتمل وتحتاج توجيهًا مبكرًا، افتحه مسودة (`draft`) واذكر ما تحتاج رأيًا فيه صراحة. وبعد فتحه، راقب فحوص `CI` وعالج فشلها بنفسك قبل طلب مراجعة، واستجب لملاحظات المراجعين بتعديلات ملتزمة إضافية واضحة لا بإعادة كتابة تاريخ تربك النقاش، إلا إن طلب المشروع دمجًا مضغوطًا (`squash`) عند الدمج فيتولاه هو.",
          ],
          en: [
            "The technique in order: fork the repository to your account, clone your fork locally, add the original as upstream, and update your main branch from it before starting each issue so you do not build on an old base conflicting at merge. Work on one branch for one issue with a descriptive name, commit with messages following the project's convention, and sign off with git commit -s if the project requires DCO. Run the tests and checks the contribution guide names, fully and locally; a pull request red-checking from the first minute consumes reviewer time on what you should have caught yourself.",
            "The pull request itself is a persuasion document: a clear title, a description explaining problem, solution and rejected alternatives if any, linking the issue with Fixes #123 for auto-close, stating exactly how you tested—commands run and their results—and screenshots if it is a UI change. If your work is incomplete and you need early steering, open it as a draft and state explicitly what you need opinions on. After opening, watch CI checks and fix their failures yourself before requesting review, and respond to reviewer feedback with clear additional commits, not history rewriting that confuses discussion—unless the project squash-merges, which it handles itself.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# Fork, clone your fork, wire upstream, stay current.
gh repo fork <owner>/<project> --clone
cd <project>
git remote add upstream https://github.com/<owner>/<project>.git
git fetch upstream && git switch main && git merge upstream/main

# One focused branch for one issue; sign off if DCO is required.
git switch -c fix/empty-search-crash
# ... implement, following CONTRIBUTING.md conventions ...
npm test && npm run lint
git commit -s -am "fix: handle empty search query without crashing"
git push -u origin fix/empty-search-crash

gh pr create --title "fix: handle empty search query" --body \
"Fixes #123. Empty query crashed the parser; now returns no results.
Tested: npm test (all pass), manual empty-search check."`,
          explanation: {
            ar: "نسخ وربط بالأصل وتحديث مستمر، وفرع مركز لقضية واحدة، واختبار محلي كامل، وطلب سحب يربط القضية ويوثق الاختبار.",
            en: "Forking, wiring upstream and staying current, one focused branch per issue, full local testing, and a pull request linking the issue and documenting testing.",
          },
          expectedOutput:
            "A small green-check pull request linked to its issue, with a description a reviewer can approve in minutes.",
        },
        table: {
          title: {
            ar: "جدول مقارنة: `CLA` مقابل `DCO` وما توقّع عليه",
            en: "Comparison table: CLA vs DCO and what you sign",
          },
          headers: {
            ar: ["البعد", "`CLA` اتفاقية ترخيص مساهم", "`DCO` شهادة منشأ مطوّر"],
            en: [
              "Dimension",
              "CLA (Contributor License Agreement)",
              "DCO (Developer Certificate of Origin)",
            ],
          },
          rows: [
            {
              cellsAr: [
                "طبيعتها",
                "عقد يمنح المشروع حقوقًا في مساهمتك",
                "شهادة أن لك حق تقديم الشيفرة بترخيص المشروع",
              ],
              cellsEn: [
                "Nature",
                "A contract granting the project rights in your contribution",
                "A certification you have the right to submit code under the project license",
              ],
            },
            {
              cellsAr: [
                "نقل الملكية",
                "حقوق واسعة وربما إعادة ترخيص مستقبلًا",
                "لا نقل ملكية؛ ترخيص المشروع يحكم المساهمة",
              ],
              cellsEn: [
                "Ownership transfer",
                "Broad rights, possibly future relicensing",
                "No ownership transfer; project license governs the contribution",
              ],
            },
            {
              cellsAr: [
                "آلية التوقيع",
                "نموذج أو روبوت اتفاقية قبل الدمج",
                "سطر `Signed-off-by` عبر `git commit -s`",
              ],
              cellsEn: [
                "Signing mechanism",
                "A form or agreement bot before merging",
                "A Signed-off-by line via git commit -s",
              ],
            },
            {
              cellsAr: [
                "شائعة في",
                "مشاريع شركات ومؤسسات كبرى",
                "مشاريع مجتمعية ومؤسسات مفتوحة كثيرة",
              ],
              cellsEn: [
                "Common in",
                "Large company and foundation projects",
                "Many community projects and open foundations",
              ],
            },
            {
              cellsAr: [
                "قبل التوقيع",
                "اقرأ الحقوق الممنوحة واسأل صاحب عملك",
                "تأكد أن الشيفرة لك أو مأذون بتقديمها",
              ],
              cellsEn: [
                "Before signing",
                "Read the granted rights and ask your employer",
                "Ensure the code is yours or you are authorized to submit it",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا توقّع اتفاقية لم تقرأها",
            en: "Warning: never sign an agreement you have not read",
          },
          body: {
            ar: "روبوت الاتفاقية عند أول طلب سحب ليس خطوة شكلية؛ `CLA` عقد حقوق حقيقي، وإن كنت موظفًا فقد تحتاج إذن صاحب عملك أصلًا. اقرأ، واسأل عند الشك، ولا تنقر موافقة عمياء لإنهاء الإجراء.",
            en: "The agreement bot at a first pull request is not a formality; a CLA is a real rights contract, and if employed you may need your employer's permission originally. Read, ask when in doubt, and do not click blind approval to finish the procedure.",
          },
        },
      },
      {
        title: {
          ar: "التواصل مع المشرفين وبناء دليل محفظة صادق",
          en: "Maintainer communication and building honest portfolio evidence",
        },
        paragraphs: {
          ar: [
            "مراجعة طلب سحبك قد تستغرق أيامًا أو أسابيع في مشروع متطوعين، والصمت لا يعني الرفض. متابعة مهذبة واحدة بعد فترة معقولة — أسبوعين مثلًا في مشروع نشط — تلخّص الطلب وتسأل إن احتاج شيئًا منك، احتراف؛ وإلحاح يومي أو منشن متكرر إزعاج يضر سمعتك. حين تأتي ملاحظات، اشكر المراجع وعالج كل نقطة أو ناقشها بدليل تقني، وعلّم المحادثات محلولة بعد إصلاحها، وحدّث فرعك من الأصل إن طال الانتظار وظهرت تعارضات. وإن رُفض طلبك لاتجاه مشروع، اسأل بأدب عن بديل مقبول أو قضية أنسب، واخرج بسمعة طيبة وباب مفتوح لمساهمة قادمة؛ فالمجتمعات ذاكرتها طويلة للأسلوب.",
            "بعد الدمج يبدأ تحويل الجهد إلى دليل مهني: وثّق في محفظتك رابط طلب السحب المدمج، والمشكلة التي عالجها بلغة أثر — علّة كانت تسقط البحث الفارغ، أو تحسين أداء مقاس، أو توثيق يختصر إعداد مساهمين جدد — والمهارات الممارسة فعلًا من قراءة شيفرة غريبة واختبارات وتواصل مراجعة. لا تضخّم إصلاح حرف إلى قيادة، ولا تعدّ طلبات مغلقة بلا دمج إنجازًا؛ صاحب عمل تقني سيفتح الروابط ويقرأ النقاش، وصدق الوصف جزء من الدليل نفسه. ومساهمات متراكمة في مشروع واحد بعمق متزايد — من قضية مبتدئ إلى مراجعة طلبات الآخرين ومساعدة جدد — تحكي قصة نمو أقوى من مساهمات متناثرة سطحية في عشرين مشروعًا. هكذا تصبح المصادر المفتوحة مدرسة وشهادة معًا.",
          ],
          en: [
            "Review of your pull request may take days or weeks in a volunteer project, and silence does not mean rejection. One polite follow-up after a reasonable period—two weeks in an active project, say—summarizing the request and asking if it needs anything from you, is professionalism; daily nagging or repeated mentions is annoyance harming your reputation. When feedback arrives, thank the reviewer and address each point or discuss it with technical evidence, mark conversations resolved after fixing, and update your branch from upstream if the wait lengthened and conflicts appeared. If your request is rejected for project direction, ask politely about an acceptable alternative or a more suitable issue, and leave with a good reputation and an open door for a next contribution; communities remember style for long.",
            "After merging begins converting effort into professional evidence: document in your portfolio the merged pull-request link, the problem it treated in impact language—a bug crashing empty search, a measured performance improvement, or documentation shortening new-contributor setup—and the skills actually practiced from reading foreign code, tests and review communication. Do not inflate a letter fix into leadership, and do not count closed-unmerged requests as achievement; a technical employer will open the links and read the discussion, and honest description is part of the evidence itself. Accumulated contributions in one project with growing depth—from a beginner issue to reviewing others' requests and helping newcomers—tell a stronger growth story than scattered shallow contributions across twenty projects. Thus open source becomes school and certificate together.",
          ],
        },
        code: {
          language: "md",
          snippet: `# Portfolio evidence entry (honest, verifiable)

## Open-source contribution: <project> (12k stars, TypeScript)
- Merged PR: https://github.com/<owner>/<project>/pull/456
- Problem: empty search query crashed the parser for all users.
- Fix: guard clause + regression test; reviewed by 2 maintainers.
- Skills practiced: reading foreign codebase, test-first fix,
  responding to review feedback, DCO sign-off workflow.
- Follow-up: invited to review a related PR; helped a newcomer
  reproduce an issue. Depth in one project over scattered badges.`,
          explanation: {
            ar: "قيد محفظة برابط قابل للتحقق وأثر موصوف بصدق ومهارات ممارسة فعلًا، دون تضخيم مساهمة صغيرة إلى قيادة مشروع.",
            en: "A portfolio entry with a verifiable link, honestly described impact and actually practiced skills, without inflating a small contribution into project leadership.",
          },
          expectedOutput:
            "An employer opening the link sees real review discussion and a merge, matching the portfolio description exactly.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: صيد الشارات يضر أكثر مما ينفع",
            en: "Note: badge hunting harms more than it helps",
          },
          body: {
            ar: "طلبات تافهة متكررة طلبًا لرقم مساهمات يميزها المشرفون ويغلقونها، وتترك سمعة انتهازية في مجتمع ذاكرته طويلة. مساهمة حقيقية واحدة مدمجة بمراجعة محترمة تساوي مهنيًا أكثر من عشرين طلبًا شكليًا.",
            en: "Repeated trivial pull requests chasing a contribution count are recognized and closed by maintainers, leaving an opportunistic reputation in a long-memory community. One real merged contribution with respectful review is worth more professionally than twenty formalistic requests.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "شيفرة كبيرة قبل نقاش التصميم مع المشرفين",
          en: "Large code before discussing design with maintainers",
        },
        body: {
          ar: "ألف سطر بلا اتفاق مسبق قد تُرفض فكرتها فيضيع جهدك وتتوتر العلاقة. ناقش الاتجاه في القضية، واتفق على النطاق، ثم اكتب؛ النقاش المبكر أرخص من إعادة كتابة كاملة.",
          en: "A thousand lines without prior agreement may have their idea rejected, wasting your effort and straining the relationship. Discuss direction in the issue, agree on scope, then write; early discussion is cheaper than a full rewrite.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "طلب سحب عملاق يعالج قضايا متعددة دفعة واحدة",
          en: "A giant pull request treating multiple issues at once",
        },
        body: {
          ar: "طلب يخلط إصلاحًا وميزة وإعادة هيكلة كابوس مراجعة يُؤجل أو يُرفض. قضية واحدة وفرع واحد وتغيير مركز صغير موثق الاختبار هو ما يُراجع في دقائق ويُدمج.",
          en: "A request mixing a fix, a feature and restructuring is a review nightmare postponed or rejected. One issue, one branch, and a small focused test-documented change is what gets reviewed in minutes and merged.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "توقيع `CLA` أو مساهمة بشيفرة صاحب عمل دون إذن",
          en: "Signing a CLA or contributing employer code without permission",
        },
        body: {
          ar: "حقوق شيفرة الموظف قد تكون لصاحب عمله، وتوقيع اتفاقية منح حقوق دون قراءة أو إذن مخاطرة قانونية حقيقية. اقرأ الاتفاقية، واسأل صاحب عملك ومشرفي المشروع عند الشك، قبل أول توقيع.",
          en: "An employee's code rights may belong to their employer, and signing a rights-granting agreement without reading or permission is a real legal risk. Read the agreement, and ask your employer and project maintainers when in doubt, before a first signature.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أول مساهمة كاملة من القضية إلى الدمج",
          en: "Exercise 1: a first complete contribution from issue to merge",
        },
        prompt: {
          ar: "اختر مشروعًا مفتوحًا نشطًا تستخدمه، واختر قضية موسومة للمبتدئين، وعلّق معلنًا نيتك، ثم نفّذ الدورة كاملة حتى طلب سحب صغير مختبر، ووثّق كل خطوة وردود المشرفين في سجل تعلم.",
          en: "Choose an active open project you use, pick a beginner-labeled issue, comment declaring your intent, then execute the full cycle to a small tested pull request, documenting every step and maintainer responses in a learning log.",
        },
        requirements: {
          ar: [
            "فحص صحة المشروع موثق: نشاط حديث ودمج منتظم ودليل مساهمة واضح.",
            "تعليق نية على القضية قبل كتابة الشيفرة، وفرع واحد مركز لقضية واحدة.",
            "طلب سحب يربط القضية ويوثق الاختبار، وفحوص محلية خضراء قبل الدفع.",
          ],
          en: [
            "Documented project-health check: recent activity, regular merging, clear contribution guide.",
            "An intent comment on the issue before writing code, and one focused branch for one issue.",
            "A pull request linking the issue and documenting testing, with green local checks before pushing.",
          ],
        },
        hint: {
          ar: "إن تأخر رد المشرفين، وثّق الانتظار وتابع بتهذيب مرة واحدة؛ تعلم إيقاع المشروع جزء من التمرين لا عطل فيه.",
          en: "If maintainer response delays, document the wait and follow up politely once; learning the project's rhythm is part of the exercise, not a malfunction in it.",
        },
        solution: {
          language: "bash",
          code: `# 1) Health check + beginner issue (documented in learning log)
gh search issues --repo <owner>/<project> \
  --label "good first issue" --state open
# 2) Comment intent on the issue, wait for a signal.
# 3) Fork, branch, implement per CONTRIBUTING.md, test locally.
gh repo fork <owner>/<project> --clone
git switch -c fix/<issue-slug>
npm test && npm run lint
git commit -s -am "fix: <focused change> (Fixes #<issue>)"
git push -u origin fix/<issue-slug>
gh pr create --title "fix: <focused change>" \
  --body "Fixes #<issue>. Problem, solution, and test evidence..."
# 4) Respond to review, update branch, merge, document evidence.`,
          explanation: {
            ar: "دورة كاملة بفحص صحة وتعليق نية وفرع مركز واختبار محلي وطلب سحب موثق، مع سجل تعلم يحوّل التجربة إلى مهارة قابلة للتكرار.",
            en: "A full cycle with health check, intent comment, focused branch, local testing and a documented pull request, with a learning log turning the experience into repeatable skill.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قيد محفظة صادق ومراجعة طلب مساهم آخر",
          en: "Exercise 2: an honest portfolio entry and reviewing another contributor",
        },
        prompt: {
          ar: "بعد دمج مساهمتك أو أثناء انتظارها، اكتب قيد محفظة برابط وأثر ومهارات بصدق قابل للتحقق، وراجع طلب سحب لمساهم آخر في المشروع نفسه بملاحظة بناءة واحدة على الأقل موثقة.",
          en: "After your contribution merges or while awaiting it, write a portfolio entry with link, impact and skills in verifiable honesty, and review another contributor's pull request in the same project with at least one documented constructive comment.",
        },
        requirements: {
          ar: [
            "قيد المحفظة برابط طلب مدمج ووصف أثر بلا تضخيم، ومهارات ممارسة فعلًا.",
            "مراجعة بناءة: ملاحظة محددة بسطر أو اختبار مقترح، بأسلوب محترم.",
            "تأمل قصير: ما الذي علمتك إياه مراجعة شيفرة غريبة عن شيفرتك أنت؟",
          ],
          en: [
            "The portfolio entry with a merged-request link, impact description without inflation, and actually practiced skills.",
            "A constructive review: a specific comment on a line or a proposed test, in respectful style.",
            "A short reflection: what did reviewing foreign code teach you about your own code?",
          ],
        },
        hint: {
          ar: "راجع كما تحب أن تُراجَع: حدّد الموضع، اشرح السبب، واقترح بديلًا أو اختبارًا، واشكر المساهم على جهده قبل ملاحظتك.",
          en: "Review as you wish to be reviewed: pinpoint the place, explain the reason, propose an alternative or test, and thank the contributor for their effort before your comment.",
        },
        solution: {
          language: "md",
          code: `# Portfolio + community depth

## Contribution: <project>
- Merged PR link, problem, fix, tests, reviewer count.
- Skills: foreign-code reading, review response, DCO workflow.

## Reviewing others
- Reviewed PR #<n>: suggested a regression test for the empty
  input case, with a concrete example; author added it.
- Reflection: reviewing foreign code taught me to write smaller
  functions with clearer names, because I felt their absence.`,
          explanation: {
            ar: "محفظة صادقة برابط وأثر، ومراجعة بناءة لمساهم آخر، وتأمل يحول التجربة إلى تحسين شيفرتك أنت: عمق مجتمعي لا صيد شارات.",
            en: "An honest portfolio with link and impact, a constructive review of another contributor, and reflection turning the experience into improving your own code: community depth, not badge hunting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أول مساهمة ناجحة تبدأ بفحص صحة المشروع واختيار قضية صغيرة واضحة وتعليق نية قبل الشيفرة.",
      "الدورة الاحترافية: نسخ وفرع مركز لقضية واحدة والتزامات باتفاقية المشروع وطلب سحب صغير موثق الاختبار.",
      "`CLA` عقد يمنح المشروع حقوقًا، و`DCO` شهادة حق مساهمة بسطر توقيع؛ اقرأ قبل التوقيع واسأل صاحب عملك عند الشك.",
      "تواصل المشرفين نصف المساهمة: نقاش قبل شيفرة كبيرة، صبر، استجابة غير دفاعية، ولا صيد شارات بطلبات تافهة.",
      "دليل المحفظة الصادق روابط مدمجة وأثر قابل للتحقق ومهارات ممارسة، وعمق في مشروع واحد أقوى من تناثر سطحي.",
    ],
    takeawaysEn: [
      "A first successful contribution starts with checking project health, choosing a small clear issue, and an intent comment before code.",
      "The professional cycle: fork, one focused branch per issue, commits in project convention, and a small test-documented pull request.",
      "A CLA is a contract granting the project rights; a DCO certifies contribution right with a sign-off line; read before signing and ask your employer when in doubt.",
      "Maintainer communication is half the contribution: discussion before large code, patience, non-defensive responses, and no badge hunting with trivial requests.",
      "Honest portfolio evidence is merged links, verifiable impact and practiced skills, with depth in one project stronger than shallow scattering.",
    ],
    glossary: [
      {
        term: "Fork",
        definition: {
          ar: "نسخ مستودع إلى حسابك على `GitHub` لتعمل عليه بحرية ثم تقترح تغييراتك على الأصل بطلب سحب.",
          en: "Copying a repository to your GitHub account to work on it freely, then proposing changes to the original via pull request.",
        },
      },
      {
        term: "Good first issue",
        definition: {
          ar: "وسم قضية صغيرة واضحة النطاق يرحب فيها المشرفون بمساهمين جدد، نقطة بداية مثالية لأول مساهمة.",
          en: "A label for a small clearly-scoped issue where maintainers welcome new contributors, an ideal first-contribution starting point.",
        },
      },
      {
        term: "CLA",
        definition: {
          ar: "اتفاقية ترخيص المساهم: عقد يمنح المشروع أو مؤسسته حقوقًا في مساهمتك قد تشمل إعادة الترخيص مستقبلًا.",
          en: "Contributor License Agreement: a contract granting the project or its foundation rights in your contribution, possibly including future relicensing.",
        },
      },
      {
        term: "DCO",
        definition: {
          ar: "شهادة منشأ المطوّر: سطر `Signed-off-by` في الالتزام يشهد أن لك حق تقديم الشيفرة بترخيص المشروع.",
          en: "Developer Certificate of Origin: a Signed-off-by line in the commit certifying your right to submit the code under the project license.",
        },
      },
      {
        term: "Upstream",
        definition: {
          ar: "المستودع الأصل الذي نسخت منه، تضيفه مرجعًا بعيدًا لتحديث نسختك وفرعك قبل كل مساهمة جديدة.",
          en: "The original repository you forked from, added as a remote to update your fork and branch before each new contribution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-open-source-contribution-demo.js
// Simulates contribution readiness scoring: project health,
// issue fit, and pull-request quality before you invest hours.

function scoreProject(p) {
  let score = 0;
  if (p.daysSinceLastMerge <= 14) score += 30;
  else if (p.daysSinceLastMerge <= 60) score += 15;
  if (p.hasContributingGuide) score += 20;
  if (p.hasCodeOfConduct) score += 10;
  if (p.medianMaintainerReplyDays <= 7) score += 25;
  else if (p.medianMaintainerReplyDays <= 21) score += 10;
  if (p.beginnerIssuesOpen > 0) score += 15;
  return score;
}

function scorePullRequest(pr) {
  let score = 0;
  if (pr.filesChanged <= 5) score += 30;
  else if (pr.filesChanged <= 15) score += 15;
  if (pr.linksIssue) score += 20;
  if (pr.testsPassLocally) score += 30;
  if (pr.documentsTesting) score += 20;
  return score;
}

const healthy = { daysSinceLastMerge: 3, hasContributingGuide: true,
  hasCodeOfConduct: true, medianMaintainerReplyDays: 4, beginnerIssuesOpen: 6 };
const abandoned = { daysSinceLastMerge: 400, hasContributingGuide: false,
  hasCodeOfConduct: false, medianMaintainerReplyDays: 180, beginnerIssuesOpen: 0 };

console.log("Healthy project score:  ", scoreProject(healthy), "/ 100");
console.log("Abandoned project score:", scoreProject(abandoned), "/ 100");
console.log("Focused PR score:       ",
  scorePullRequest({ filesChanged: 3, linksIssue: true,
    testsPassLocally: true, documentsTesting: true }), "/ 100");
console.log("Giant PR score:         ",
  scorePullRequest({ filesChanged: 80, linksIssue: false,
    testsPassLocally: false, documentsTesting: false }), "/ 100");
console.log("Lesson: health first, small focused PR, documented testing.");`,
    quiz: [
      {
        questionAr:
          "مشروع يعجبك لكن آخر دمج فيه قبل سنتين وقضاياه بلا رد. ما الحكم قبل استثمار ساعات في مساهمة؟",
        questionEn:
          "A project you like has its last merge two years ago and unanswered issues. What is the verdict before investing hours in a contribution?",
        optionsAr: [
          "مشروع مهجور غالبًا لن يراجع طلبك مهما كان ممتازًا؛ اختر مشروعًا نشطًا بدليل مساهمة ودمج منتظم",
          "فرصة ذهبية؛ غياب المشرفين يعني دمجًا أسهل",
          "ابدأ بإعادة هيكلة كبيرة لإحياء المشروع بنفسك",
          "افتح طلبات تافهة كثيرة حتى ينتبه المشرفون",
        ],
        optionsEn: [
          "A likely abandoned project will not review your request however excellent; choose an active project with a contribution guide and regular merging",
          "A golden chance; absent maintainers mean easier merging",
          "Start with a large restructuring to revive the project yourself",
          "Open many trivial pull requests until maintainers notice",
        ],
        answer: 0,
        explanationAr:
          "صحة المشروع قبل الحماس: نشاط حديث ودمج منتظم ورد مشرفين علامات مشروع حي يرحب. جهد في مشروع مهجور يضيع في صمت مهما كانت جودته.",
        explanationEn:
          "Project health before enthusiasm: recent activity, regular merging and maintainer replies signal a living welcoming project. Effort in an abandoned project vanishes in silence whatever its quality.",
      },
      {
        questionAr:
          "إصلاحك لقضية يتطلب تغييرًا معماريًا كبيرًا غير متفق عليه. ما الخطوة الصحيحة قبل كتابة الشيفرة؟",
        questionEn:
          "Your issue fix requires a large architectural change not yet agreed. What is the correct step before writing code?",
        optionsAr: [
          "اكتب ألف سطر وافتح طلب سحب عملاقًا يفرض النقاش",
          "ناقش التصميم في القضية واتفق مع المشرفين على الاتجاه والنطاق أولًا، ثم اكتب",
          "انسخ المشروع وطوّر نسختك المنافسة فورًا",
          "تجاهل القضية وافتح قضية جديدة بلا سياق",
        ],
        optionsEn: [
          "Write a thousand lines and open a giant pull request forcing discussion",
          "Discuss the design in the issue and agree with maintainers on direction and scope first, then write",
          "Fork the project and develop your competing version immediately",
          "Ignore the issue and open a new context-free one",
        ],
        answer: 1,
        explanationAr:
          "شيفرة كبيرة بلا اتفاق قد تُرفض فكرتها فيضيع الجهد. النقاش المبكر في القضية أرخص من إعادة كتابة، ويبني ثقة المشرفين قبل استثمار الساعات.",
        explanationEn:
          "Large code without agreement may have its idea rejected, wasting effort. Early discussion in the issue is cheaper than rewriting, and builds maintainer trust before investing hours.",
      },
      {
        questionAr:
          "روبوت عند أول طلب سحب يطلب توقيع `CLA`. ما فهمك الصحيح قبل التوقيع؟",
        questionEn:
          "A bot at your first pull request asks to sign a CLA. What is your correct understanding before signing?",
        optionsAr: [
          "خطوة شكلية بلا أثر قانوني، انقر موافقة فورًا",
          "شهادة أن الشيفرة خالية من الأخطاء",
          "عقد يمنح المشروع حقوقًا في مساهمتك قد تشمل إعادة ترخيص؛ اقرأه واسأل صاحب عملك إن كنت موظفًا قبل التوقيع",
          "اتفاقية تمنحك ملكية المشروع كله مقابل مساهمتك",
        ],
        optionsEn: [
          "A formality with no legal effect; click approve immediately",
          "A certificate that the code is bug-free",
          "A contract granting the project rights in your contribution possibly including relicensing; read it and ask your employer if employed before signing",
          "An agreement granting you ownership of the whole project for your contribution",
        ],
        answer: 2,
        explanationAr:
          "`CLA` عقد حقوق حقيقي لا إجراء شكلي، وحقوق شيفرة الموظف قد تكون لصاحب عمله. القراءة والسؤال قبل التوقيع احتراف قانوني لا تردد.",
        explanationEn:
          "A CLA is a real rights contract, not a formality, and an employee's code rights may belong to their employer. Reading and asking before signing is legal professionalism, not hesitation.",
      },
      {
        questionAr:
          "أي وصف محفظة لمساهمة مفتوحة المصدر هو الصادق الأقوى مهنيًا؟",
        questionEn:
          "Which portfolio description of an open-source contribution is the honest, professionally strongest?",
        optionsAr: [
          "قائد مشروع مفتوح المصدر بخبرة واسعة، دون روابط",
          "عشرون طلب سحب مفتوحًا في مشاريع متعددة هذا الشهر",
          "مساهم رئيسي في مكتبة شهيرة، بناء على إصلاح حرف في توثيقها",
          "رابط طلب سحب مدمج، ومشكلة وأثر موصوفان بصدق، ومهارات ممارسة فعلًا يستطيع صاحب العمل التحقق منها بفتح الرابط",
        ],
        optionsEn: [
          "Open-source project leader with broad experience, no links",
          "Twenty open pull requests across multiple projects this month",
          "Core contributor to a famous library, based on a letter fix in its documentation",
          "A merged pull-request link, honestly described problem and impact, and actually practiced skills an employer can verify by opening the link",
        ],
        answer: 3,
        explanationAr:
          "الدليل القابل للتحقق برابط ومراجعة حقيقية ودمج فعلي يصدّق أكثر من ادعاءات مضخمة أو أرقام طلبات شكلية. صدق الوصف جزء من الدليل نفسه.",
        explanationEn:
          "Verifiable evidence with a link, real review and an actual merge convinces more than inflated claims or formalistic request counts. Honest description is part of the evidence itself.",
      },
    ],
  },
  {
    slug: "git-automation-hooks",
    titleAr:
      "أتمتة `Git`: خطافات العميل (`pre-commit` و`commit-msg`) وفحوص الخادم وأدوات أسلوب `husky` و`commitlint` وأتمتة `GitHub API` و`gh CLI`",
    titleEn:
      "Git automation: client hooks (pre-commit and commit-msg), server-side checks, husky and commitlint-style tooling, and GitHub API and gh CLI automation",
    summaryAr:
      "الدرس السادس من الوحدة الاحترافية في دورة `Git` و`GitHub` ضمن المسار الموجّه يحوّل قواعد الفريق من وثائق تُنسى إلى أتمتة تعمل: خطافات (`hooks`) تلتقط الخطأ لحظة حدوثه، وفحوص خادم لا يمكن تجاوزها، وأدوات واجهة برمجية تدير المستودع كشيفرة. نتعلم خطافات العميل الأساسية: `pre-commit` لفحص المحتوى المجهّز قبل ولادة الالتزام — تنسيق وفحص ساكن ومسح أسرار — و`commit-msg` لفرض رسائل التزام مفهومة باتفاقية مثل `Conventional Commits`، و`pre-push` لاختبارات أثقل قبل مشاركة العمل. ونفهم حدّها الحاسم: خطافات العميل محلية قابلة للتجاوز بـ`--no-verify` ولا تُنسخ مع المستودع تلقائيًا، فهي طبقة سرعة وتعليم لا حد أمني، بينما فحوص الخادم وحماية الفرع وفحوص `CI` المطلوبة على `GitHub` هي الحارس الذي لا يُتجاوز. ونبني بأسلوب أدوات مثل `husky` لمشاركة الخطافات مع الفريق عبر المستودع نفسه و`commitlint` لفرض اتفاقية الرسائل بقواعد معلنة. ونختم بأتمتة `GitHub` عبر `gh CLI` وواجهته البرمجية (`API`): إنشاء قضايا وطلبات سحب ووسوم وإصدارات من سطر الأوامر والبرامج، بصلاحيات مقيدة وسرّية رموز مدروسة. القاعدة: **ما يمكن أتمتته لا تتركه لذاكرة البشر، وما يجب ضمانه لا تتركه لجهاز العميل**.",
    summaryEn:
      "Lesson six of the professional unit in the Git & GitHub course within the guided path turns team rules from forgotten documents into working automation: hooks catching errors at the moment they happen, server checks that cannot be bypassed, and API tooling managing the repository as code. We learn the core client hooks: pre-commit to check staged content before the commit is born—formatting, static checks, secret scanning—commit-msg to enforce understandable commit messages by a convention like Conventional Commits, and pre-push for heavier tests before sharing work. We understand their decisive limit: client hooks are local, bypassable with --no-verify, and not copied with the repository automatically, so they are a speed and teaching layer, not a security boundary, while server checks, branch protection and required CI checks on GitHub are the unbypassable guard. We build in the style of tools like husky for sharing hooks with the team through the repository itself and commitlint for enforcing message convention with declared rules. We close with GitHub automation via the gh CLI and its API: creating issues, pull requests, labels and releases from the command line and programs, with scoped permissions and deliberate token secrecy. The rule: **what can be automated, do not leave to human memory; what must be guaranteed, do not leave to the client machine**.",
    duration: "130 دقيقة",
    source: "https://git-scm.com/docs/githooks",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: سادس دروس الوحدة الثالثة الاحترافية من دورة `Git` و`GitHub`، بعد دروس الإنقاذ والمستودعات الكبيرة والأمن وسير العمل والمصادر المفتوحة؛ نفترض الالتزام والدفع وطلبات السحب وحماية الفرع معرفةً جاهزة.",
      "راحة مع سطر الأوامر وكتابة برامج صدفة (`shell`) قصيرة، لأن الخطاف في جوهره برنامج تنفيذي يستدعيه `Git` في لحظة محددة.",
      "حساب `GitHub` وأداة `gh CLI` مثبّتة أو قابلة للتثبيت للتدرب على الأتمتة في مستودع تجريبي.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: sixth lesson of unit 3, the professional unit of the Git & GitHub course, after the rescue, large-repository, security, workflow and open-source lessons; commit, push, pull requests and branch protection are assumed ready knowledge.",
      "Comfort with the command line and writing short shell scripts, because a hook is at heart an executable program Git invokes at a specific moment.",
      "A GitHub account and the gh CLI installed or installable for rehearsing automation in a practice repository.",
    ],
    objectivesAr: [
      "كتابة خطاف `pre-commit` يفحص المحتوى المجهّز وخطاف `commit-msg` يفرض اتفاقية رسائل واضحة.",
      "شرح لماذا خطافات العميل قابلة للتجاوز وغير منسوخة تلقائيًا، ومتى تكون فحوص الخادم إلزامية.",
      "مشاركة الخطافات مع الفريق بأسلوب `husky` وفرض رسائل `Conventional Commits` بأسلوب `commitlint`.",
      "تهيئة فحوص `CI` مطلوبة وحماية فرع على `GitHub` بوصفها الحارس غير القابل للتجاوز.",
      "أتمتة مهام `GitHub` بـ`gh CLI` وواجهته البرمجية بصلاحيات مقيدة وحماية رموز الوصول.",
    ],
    objectivesEn: [
      "Write a pre-commit hook checking staged content and a commit-msg hook enforcing a clear message convention.",
      "Explain why client hooks are bypassable and not auto-copied, and when server checks are mandatory.",
      "Share hooks with the team husky-style and enforce Conventional Commits messages commitlint-style.",
      "Configure required CI checks and branch protection on GitHub as the unbypassable guard.",
      "Automate GitHub tasks with the gh CLI and its API with scoped permissions and access-token protection.",
    ],
    explanationAr: [
      "الخطاف (`hook`) برنامج تنفيذي يضعه `Git` في نقاط محددة من دورة حياته: قبل الالتزام، وبعد كتابة رسالته، وقبل الدفع، وعند استقبال الخادم دفعًا. إن خرج البرنامج برمز صفر استمرت العملية، وإن خرج بغيره توقفت برسالتك. خطاف `pre-commit` يعمل قبل ولادة الالتزام على المحتوى المجهّز (`staged`)، وهو المكان الطبيعي لفحوص سريعة: تنسيق تلقائي، وفحص ساكن (`lint`)، ومسح أنماط أسرار كما في درس الأمن، ومنع ملفات عملاقة أو علامات تعارض منسية. وخطاف `commit-msg` يستلم ملف الرسالة فيفرض اتفاقيتها: بادئة نوع مثل `feat:` و`fix:` وفق `Conventional Commits`، وطول سطر أول معقول، وذكر قضية عند الحاجة. وخطاف `pre-push` يناسب اختبارات أثقل لا تريدها عند كل التزام صغير لكنك تريدها قبل مشاركة العمل مع الفريق. قاعدة تصميم الخطافات: سريعة وصامتة عند النجاح، وواضحة الرسالة وسبب الرفض وطريقة الإصلاح عند الفشل، وإلا علّمت الفريق تجاوزها بدل إصلاح أخطائها.",
      "حدّ خطافات العميل حاسم ويجب ألا يُنسى: هي ملفات محلية في `.git/hooks` لا تُنسخ مع المستودع عند النسخ (`clone`)، وقابلة للتجاوز بأمر واحد (`git commit --no-verify`)، ومن لا يثبّتها لا يعمل عنده شيء. لذلك هي طبقة سرعة وتعليم وردع مبكر ممتازة — تلتقط الخطأ قبل أن يغادر جهاز صاحبه — لكنها ليست حدًا أمنيًا ولا ضمان جودة لفريق. الضمان الحقيقي على الخادم: حماية فرع تشترط مراجعة وفحوص `CI` خضراء قبل الدمج، ودفع حماية يرفض الأسرار، وفحوص مطلوبة لا يمكن تجاوزها بصلاحيات عادية. صمّم الطبقتين معًا بوعي: محليًا ما هو سريع وتعليمي، وخادميًا ما يجب ضمانه، ولا تكرر فحصًا ثقيلًا في المكانين فيبطئ الاثنين ويُتجاوز الأول ويُلعن الثاني.",
      "مشاركة الخطافات مع الفريق تحل مشكلة عدم النسخ: أدوات بأسلوب `husky` تخزّن الخطافات داخل المستودع نفسه في مجلد متعقَّب مثل `.husky/`، وتوجّه `Git` إليها بإعداد `core.hooksPath` عند تثبيت تبعيات المشروع، فيرث كل مطوّر جديد الخطافات نفسها تلقائيًا مع إعداده المعتاد. وبأسلوب `commitlint` تُعلن قواعد رسائل الالتزام في ملف إعداد متعقَّب — أنواع مسموحة ونطاق وطول — فيفحصها خطاف `commit-msg` وفحص `CI` معًا، فتتحول الاتفاقية من وثيقة إلى قاعدة عاملة تولّد لاحقًا سجل تغييرات (`changelog`) وترقيم إصدارات دلالي من الرسائل نفسها. لكن احذر إفراط الأتمتة المحلية: خطاف يستغرق دقائق عند كل التزام سيُتجاوز أو يُعطَّل، وخطاف يعدّل ملفات بصمت يربك صاحبه. الأتمتة الناجحة خفيفة لا تُحس إلا حين تنقذك.",
      "أتمتة `GitHub` نفسها طبقة ثالثة: أداة `gh CLI` تنقل إدارة القضايا وطلبات السحب والإصدارات والفحوص إلى سطر الأوامر والبرامج النصية، وواجهة `GitHub` البرمجية (`REST API` و`GraphQL API`) تفتح الباب لبرامجك وروبوتاتك: إنشاء قضية من تنبيه مراقبة، ووسم طلبات سحب تلقائيًا حسب الملفات الملموسة، وإصدار نسخة بملاحظات مولّدة عند وسم جديد، وتقارير دورية عن طلبات راكدة. قوتها تقابلها مسؤولية صلاحيات: رموز وصول (`tokens`) مقيدة النطاق والمدة، محفوظة في مدير أسرار لا في شيفرة ولا في سجلات، وروبوتات بحسابات وصلاحيات أدنى ما يكفي، ومراجعة دورية لمن يملك ماذا. أتمتة بصلاحيات واسعة ورمز مسرب هي باب خلفي صنعته بنفسك. والدرس الختامي التالي يجمع الطبقات كلها في مستودع فريق إنتاجي بمعايير قبول مقاسة.",
    ],
    explanationEn: [
      "A hook is an executable program Git places at specific points of its lifecycle: before committing, after writing the message, before pushing, and when the server receives a push. If the program exits zero the operation continues; otherwise it stops with your message. The pre-commit hook runs before the commit is born, on staged content, and is the natural place for fast checks: automatic formatting, static linting, secret-pattern scanning as in the security lesson, and blocking giant files or forgotten conflict markers. The commit-msg hook receives the message file and enforces its convention: a type prefix like feat: and fix: per Conventional Commits, a reasonable first-line length, and an issue reference when needed. The pre-push hook suits heavier tests you do not want at every small commit but want before sharing work with the team. The hook design rule: fast and silent on success, clear in message, rejection reason and fix method on failure—or you teach the team to bypass them instead of fixing their errors.",
      "The client hooks' limit is decisive and must not be forgotten: they are local files in .git/hooks, not copied with the repository at clone, bypassable with one command (git commit --no-verify), and whoever does not install them runs nothing. They are therefore an excellent speed, teaching and early-deterrence layer—catching the error before it leaves its owner's machine—but not a security boundary or team quality guarantee. The real guarantee is server-side: branch protection requiring review and green CI checks before merging, push protection rejecting secrets, and required checks unbypassable with ordinary permissions. Design both layers deliberately: locally what is fast and educational, server-side what must be guaranteed, and do not repeat a heavy check in both places, slowing both, bypassing the first and cursing the second.",
      "Sharing hooks with the team solves the non-copying problem: husky-style tools store hooks inside the repository itself in a tracked folder like .husky/, pointing Git to them via the core.hooksPath setting when project dependencies install, so every new developer inherits the same hooks automatically with their usual setup. Commitlint-style, commit-message rules are declared in a tracked configuration file—allowed types, scope, length—checked by both the commit-msg hook and a CI check, turning the convention from document into working rule that later generates a changelog and semantic versioning from the messages themselves. But beware local automation excess: a hook taking minutes at every commit will be bypassed or disabled, and a hook silently modifying files confuses its owner. Successful automation is light, unfelt except when it rescues you.",
      "Automating GitHub itself is a third layer: the gh CLI moves issue, pull-request, release and check management to the command line and scripts, and GitHub's API (REST and GraphQL) opens the door to your programs and bots: creating an issue from a monitoring alert, labeling pull requests automatically by touched files, releasing a version with generated notes at a new tag, and periodic reports on stale requests. Its power is matched by permission responsibility: access tokens scoped and time-limited, stored in a secret manager not in code or logs, bots with least-sufficient accounts and permissions, and periodic review of who owns what. Automation with broad permissions and a leaked token is a back door you built yourself. The closing next lesson gathers all layers into a production team repository with measured acceptance criteria.",
    ],
    sections: [
      {
        title: {
          ar: "خطافا `pre-commit` و`commit-msg`: التقط الخطأ لحظة ولادته",
          en: "pre-commit and commit-msg hooks: catch the error at its birth",
        },
        paragraphs: {
          ar: [
            "خطاف `pre-commit` الجيد يفحص المجهّز فقط لا المشروع كله، فيبقى سريعًا: أسماء ملفات مجهّزة عبر `git diff --cached --name-only`، وفحص علامات تعارض منسية، وأنماط أسرار واضحة، وملفات تتجاوز حجمًا متفقًا. إن فشل، يطبع سببًا محددًا وطريقة إصلاح ويخرج برمز غير صفر فيتوقف الالتزام قبل ولادته. تجنب أن يعدّل الخطاف ملفاتك بصمت واسع؛ إن نسّق تلقائيًا فليكن ذلك معلنًا ومفهومًا للفريق، وإلا ظهرت تغييرات غامضة في التزام صاحبه لم يكتبها. واختبر خطافك بحالات فشل مقصودة قبل فرضه على فريق، فخطاف يرفض الصحيح أسوأ من غياب خطاف.",
            "خطاف `commit-msg` يستلم مسار ملف الرسالة وسيطًا أول، فيقرأ سطرها الأول ويتحقق من اتفاقية الفريق: بادئة نوع من قائمة معلنة، ووصف لا يقل عن حد أدنى، وطول لا يتجاوز حدًا. رسائل مثل «إصلاح» و«تحديث» و«عمل جديد» عديمة القيمة بعد شهر حين تبحث في التاريخ عن سبب تغيير؛ اتفاقية `Conventional Commits` بصيغة `type(scope): description` تجعل التاريخ قابلًا للمسح والتوليد الآلي لسجل التغييرات. ارفض برسالة تعلّم الصيغة الصحيحة ومثالًا عليها، لا برسالة غامضة تجعل المطوّر يخمّن أو يتجاوز.",
          ],
          en: [
            "A good pre-commit hook checks staged content only, not the whole project, staying fast: staged file names via git diff --cached --name-only, forgotten conflict markers, obvious secret patterns, and files exceeding an agreed size. On failure it prints a specific reason and fix method and exits non-zero, stopping the commit before birth. Avoid the hook silently modifying your files broadly; if it formats automatically, let that be declared and understood by the team, or mysterious changes appear in a commit their owner did not write. Test your hook with deliberate failure cases before imposing it on a team; a hook rejecting the correct is worse than no hook.",
            "The commit-msg hook receives the message file path as first argument, reads its first line, and verifies the team convention: a type prefix from a declared list, a description above a minimum, and length below a limit. Messages like 'fix', 'update' and 'new work' are worthless after a month when you search history for a change's reason; the Conventional Commits convention in type(scope): description form makes history scannable and changelog generation automatic. Reject with a message teaching the correct form with an example, not a cryptic message making the developer guess or bypass.",
          ],
        },
        code: {
          language: "bash",
          snippet: `#!/bin/sh
# .git/hooks/pre-commit -- fast checks on staged content only.
staged=$(git diff --cached --name-only)
[ -z "$staged" ] && exit 0

# Block forgotten conflict markers and obvious secrets.
if git diff --cached | grep -E '^\\+.*(<<<<<<<|=======|>>>>>>>)' >/dev/null; then
  echo "pre-commit: conflict markers in staged changes. Resolve them first."
  exit 1
fi
if git diff --cached | grep -E 'AKIA[0-9A-Z]{16}|-----BEGIN .*PRIVATE KEY-----' >/dev/null; then
  echo "pre-commit: possible secret in staged changes. Remove and rotate if real."
  exit 1
fi
exit 0`,
          explanation: {
            ar: "فحص سريع للمجهّز فقط: علامات تعارض وأنماط أسرار واضحة، ورفض برسالة سبب وإصلاح قبل ولادة الالتزام.",
            en: "A fast staged-only check: conflict markers and obvious secret patterns, rejecting with a reason-and-fix message before the commit is born.",
          },
          expectedOutput:
            "Clean commits pass silently; staging a conflict marker or key pattern blocks the commit with a clear explanation.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خطاف بطيء أو غامض سيُتجاوز",
            en: "Warning: a slow or cryptic hook will be bypassed",
          },
          body: {
            ar: "خطاف يستغرق دقائق أو يرفض برسائل غامضة يعلّم الفريق `--no-verify` عادة يومية، فتفقد الطبقة كلها. اجعل الخطاف سريعًا وصامتًا عند النجاح ومعلّمًا عند الفشل، واختبره بحالات مقصودة قبل فرضه.",
            en: "A hook taking minutes or rejecting with cryptic messages teaches the team --no-verify as a daily habit, losing the whole layer. Make the hook fast, silent on success and teaching on failure, and test it with deliberate cases before imposing it.",
          },
        },
      },
      {
        title: {
          ar: "مشاركة الخطافات وفرض الرسائل: أسلوب `husky` و`commitlint`",
          en: "Sharing hooks and enforcing messages: husky and commitlint style",
        },
        paragraphs: {
          ar: [
            "بأسلوب `husky` تعيش الخطافات في مجلد متعقَّب داخل المستودع، ويُضبط `core.hooksPath` ليشير إليه عند إعداد المشروع، فيرثها كل مطوّر جديد دون نسخ يدوي منسي. كل خطاف ملف صغير يستدعي أداة المشروع المعلنة: فحص مجهّز، أو تنسيق، أو `commitlint` على رسالة الالتزام. وملف إعداد `commitlint` يعلن القواعد — أنواع مسموحة مثل `feat` و`fix` و`docs` و`chore`، وطول سطر، وحالة أحرف — فيصبح تغيير الاتفاقية تعديل إعداد مراجعًا بطلب سحب لا نقاشًا شفويًا متكررًا. واذكر في دليل المساهمة أن الخطافات تُثبّت مع تبعيات المشروع، وكيف يشغّلها المطوّر يدويًا عند الحاجة.",
            "لكن المشاركة لا تلغي حدّ العميل: ما زال التجاوز ممكنًا وما زال من لم يثبّت التبعيات بلا خطافات. لذلك أعد فحص القواعد الجوهرية على الخادم: فحص `CI` يتحقق من رسائل التزامات طلب السحب ويفحص الشيفرة والاختبارات، وحماية فرع تشترط خضرة الفحوص ومراجعة قبل الدمج. الطبقة المحلية للسرعة والتعليم الفوري، والخادمية للضمان؛ واتفاقية رسائل يفرضها الاثنان معًا تصبح تاريخًا نظيفًا يولّد سجل تغييرات وترقيم إصدارات بلا عمل يدوي. هذا هو الانتقال من قواعد مكتوبة إلى قواعد عاملة.",
          ],
          en: [
            "Husky-style, hooks live in a tracked folder inside the repository, and core.hooksPath is set to point at it during project setup, so every new developer inherits them without forgotten manual copying. Each hook is a small file invoking the project's declared tool: staged checking, formatting, or commitlint on the commit message. The commitlint configuration file declares the rules—allowed types like feat, fix, docs and chore, line length, letter case—so changing the convention becomes a reviewed configuration edit via pull request, not repeated oral debate. State in the contribution guide that hooks install with project dependencies, and how a developer runs them manually when needed.",
            "But sharing does not abolish the client limit: bypass remains possible and whoever did not install dependencies has no hooks. So re-check essential rules server-side: a CI check verifying pull-request commit messages and examining code and tests, and branch protection requiring green checks and review before merging. The local layer is for speed and instant teaching, the server layer for guarantee; a message convention enforced by both becomes clean history generating changelogs and versioning with no manual work. This is the transition from written rules to working rules.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# Husky-style: hooks tracked in the repo, inherited on setup.
git config core.hooksPath .husky
mkdir -p .husky
cat > .husky/commit-msg <<'HOOK'
#!/bin/sh
# Enforce Conventional Commits: type(scope): description
msg=$(head -n 1 "$1")
pattern='^(feat|fix|docs|refactor|test|chore)(\\([a-z0-9-]+\\))?: .{10,72}$'
if ! echo "$msg" | grep -Eq "$pattern"; then
  echo "commit-msg: use Conventional Commits, e.g. 'fix(api): handle empty query'"
  echo "Allowed types: feat fix docs refactor test chore"
  exit 1
fi
HOOK
chmod +x .husky/commit-msg
git add .husky/commit-msg
git commit -m "chore: share commit-msg hook with the team"
# The same rule is re-checked in CI: local teaches, server guarantees.`,
          explanation: {
            ar: "خطاف متعقَّب داخل المستودع يرثه الفريق عبر `core.hooksPath`، يفرض رسائل `Conventional Commits` برسالة تعليمية، ويعاد فحصه في `CI`.",
            en: "A tracked in-repository hook inherited via core.hooksPath, enforcing Conventional Commits messages with a teaching message, re-checked in CI.",
          },
          expectedOutput:
            "A vague message like 'update' is rejected with the correct form and example; 'fix(api): handle empty query' passes.",
        },
        table: {
          title: {
            ar: "جدول مقارنة: أتمتة العميل مقابل أتمتة الخادم",
            en: "Comparison table: client automation vs server automation",
          },
          headers: {
            ar: ["البعد", "خطافات العميل", "فحوص الخادم وحماية الفرع"],
            en: [
              "Dimension",
              "Client hooks",
              "Server checks and branch protection",
            ],
          },
          rows: [
            {
              cellsAr: [
                "متى تعمل؟",
                "قبل الالتزام والدفع محليًا",
                "عند الدفع وطلب السحب والدمج",
              ],
              cellsEn: [
                "When do they run?",
                "Before commit and push locally",
                "At push, pull request and merge",
              ],
            },
            {
              cellsAr: [
                "قابلة للتجاوز؟",
                "نعم بـ`--no-verify` أو عدم التثبيت",
                "لا بصلاحيات عادية؛ استثناءات مدارة فقط",
              ],
              cellsEn: [
                "Bypassable?",
                "Yes via --no-verify or non-installation",
                "Not with ordinary permissions; managed exceptions only",
              ],
            },
            {
              cellsAr: [
                "سرعة التغذية الراجعة",
                "فورية على جهاز صاحبه",
                "دقائق في `CI` ومراجعة",
              ],
              cellsEn: [
                "Feedback speed",
                "Instant on the owner's machine",
                "Minutes in CI and review",
              ],
            },
            {
              cellsAr: [
                "الدور الصحيح",
                "سرعة وتعليم وردع مبكر",
                "ضمان جودة وأمن للفريق كله",
              ],
              cellsEn: [
                "Correct role",
                "Speed, teaching, early deterrence",
                "Quality and security guarantee for the whole team",
              ],
            },
            {
              cellsAr: [
                "أمثلة",
                "`pre-commit` تنسيق ومسح، `commit-msg` اتفاقية",
                "فحوص مطلوبة، دفع حماية، مراجعة إلزامية",
              ],
              cellsEn: [
                "Examples",
                "pre-commit formatting and scanning, commit-msg convention",
                "Required checks, push protection, mandatory review",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المحلي يعلّم والخادم يضمن",
            en: "Note: local teaches, server guarantees",
          },
          body: {
            ar: "لا تطلب من خطاف عميل ضمانًا لا يملكه، ولا تنتظر من فحص خادم تعليمًا فوريًا لا يقدمه. صمّم الطبقتين بأدوارهما، وستحصل على سرعة التغذية الراجعة وضمان الجودة معًا.",
            en: "Do not ask a client hook for a guarantee it cannot give, nor expect instant teaching from a server check. Design both layers by their roles, and you get feedback speed and quality guarantee together.",
          },
        },
      },
      {
        title: {
          ar: "أتمتة `GitHub` بـ`gh CLI` والواجهة البرمجية بصلاحيات مقيدة",
          en: "Automating GitHub with the gh CLI and API with scoped permissions",
        },
        paragraphs: {
          ar: [
            "أداة `gh CLI` تجعل عمليات `GitHub` اليومية قابلة للبرمجة: إنشاء قضية من برنامج، وفتح طلب سحب بوصف مولّد، ووسم طلبات حسب ملفاتها، ومتابعة فحوص `CI` من الطرفية، وإصدار نسخة بملاحظات. وواجهة `GitHub` البرمجية توسّع ذلك لروبوتات وخدمات: تنبيه مراقبة يفتح قضية، وجدولة أسبوعية تقرّر طلبات راكدة، وتكامل يربط إصدارًا بنظام تذاكر. ابدأ بأتمتة مؤلمة متكررة واحدة وقس أثرها، ولا تبنِ منصة روبوتات قبل إثبات قيمة أول برنامج نصي صغير. ووثّق كل أتمتة: ماذا تفعل، ومتى تعمل، وبصلاحيات من، وكيف توقفها عند عطل.",
            "صلاحيات الأتمتة مسؤولية أمنية من درس الأسرار نفسه: رموز وصول دقيقة النطاق (`fine-grained tokens`) بأقل صلاحيات ومدة قصيرة، محفوظة في مدير أسرار أو أسرار `CI` لا في شيفرة ولا سجلات، وحسابات روبوتات منفصلة عن حسابات البشر حتى يُعرف فاعل كل إجراء ويُلغى وصول روبوت دون تعطيل إنسان. راجع دوريًا قائمة الرموز والروبوتات وصلاحياتها، واحذف المنسي منها، فكل رمز واسع قديم باب خلفي محتمل. أتمتة ناضجة تُقاس بما توفره من وقت وما لا تفتحه من مخاطر معًا.",
          ],
          en: [
            "The gh CLI makes daily GitHub operations programmable: creating an issue from a script, opening a pull request with a generated description, labeling requests by their files, following CI checks from the terminal, and releasing a version with notes. GitHub's API extends that to bots and services: a monitoring alert opening an issue, a weekly schedule reporting stale requests, and an integration linking a release to a ticketing system. Start with one repeated painful automation and measure its effect; do not build a bot platform before proving a first small script's value. Document every automation: what it does, when it runs, with whose permissions, and how to stop it on failure.",
            "Automation permissions are a security responsibility from the secrets lesson itself: fine-grained access tokens with least permissions and short duration, stored in a secret manager or CI secrets, not in code or logs, and bot accounts separate from human accounts so every action's actor is known and a bot's access can be revoked without disabling a person. Periodically review the list of tokens, bots and their permissions, deleting the forgotten, because every old broad token is a potential back door. Mature automation is measured by the time it saves and the risks it does not open, together.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# gh CLI automation: label PRs by touched area, report stale ones.
gh pr list --state open --json number,title,updatedAt \
  --jq '.[] | select(.updatedAt < "2026-12-01") | "#\\(.number) \\(.title)"'

# Create a release with generated notes from a signed tag.
git tag -s v1.5.0 -m "Release 1.5.0" && git push origin v1.5.0
gh release create v1.5.0 --generate-notes --verify-tag

# API access with a scoped token from the environment, never in code.
# GH_TOKEN is injected by the secret manager / CI secrets.
gh api repos/<owner>/<project>/issues \
  -f title="Automated: nightly check failed" \
  -f body="Created by automation. Run: <link>. Owner: platform team."`,
          explanation: {
            ar: "تقارير طلبات راكدة وإصدار بملاحظات مولّدة من وسم موقّع وقضية آلية عبر الواجهة، برمز مقيد من مدير أسرار لا من الشيفرة.",
            en: "Stale-request reports, a release with generated notes from a signed tag, and an automated issue via the API, with a scoped token from a secret manager, not code.",
          },
          expectedOutput:
            "A stale-PR list prints; the release appears with generated notes; an issue is created by the automation account.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: رمز أتمتة واسع باب خلفي صنعته بنفسك",
            en: "Security: a broad automation token is a back door you built yourself",
          },
          body: {
            ar: "رموز مقيدة النطاق قصيرة المدة في مدير أسرار، وحسابات روبوتات منفصلة بأقل صلاحيات، ومراجعة دورية وحذف للمنسي. أتمتة بلا انضباط صلاحيات تختصر وقتًا اليوم وتفتح حادثة غدًا.",
            en: "Scoped short-lived tokens in a secret manager, separate bot accounts with least permissions, and periodic review deleting the forgotten. Automation without permission discipline saves time today and opens an incident tomorrow.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اعتبار خطافات العميل ضمان جودة أو أمن",
          en: "Treating client hooks as a quality or security guarantee",
        },
        body: {
          ar: "الخطاف المحلي قابل للتجاوز وغير منسوخ تلقائيًا؛ من لم يثبّته أو تجاوزه مرّ بلا فحص. الضمان على الخادم بحماية فرع وفحوص مطلوبة ودفع حماية، والخطاف طبقة سرعة وتعليم فقط.",
          en: "A local hook is bypassable and not auto-copied; whoever did not install or bypassed it passed unchecked. The guarantee is server-side with branch protection, required checks and push protection; the hook is a speed and teaching layer only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطافات بطيئة غامضة تعلّم الفريق التجاوز",
          en: "Slow cryptic hooks teaching the team to bypass",
        },
        body: {
          ar: "فحص مشروع كامل عند كل التزام ورسائل رفض غامضة يحوّلان `--no-verify` إلى عادة. اجعل الخطاف سريعًا على المجهّز فقط، صامتًا عند النجاح، ومعلّمًا بسبب وإصلاح عند الفشل.",
          en: "Checking the whole project at every commit with cryptic rejection messages turns --no-verify into a habit. Make the hook fast on staged content only, silent on success, and teaching with reason and fix on failure.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "رموز أتمتة واسعة الصلاحيات محفوظة في الشيفرة",
          en: "Broad-permission automation tokens stored in code",
        },
        body: {
          ar: "رمز وصول واسع في مستودع أو سجل تنفيذ سرّ مسرب بصلاحيات روبوت. رموز دقيقة النطاق قصيرة المدة في مدير أسرار، وحسابات منفصلة، ومراجعة دورية وحذف للمنسي منها.",
          en: "A broad access token in a repository or execution log is a leaked secret with bot permissions. Fine-grained short-lived tokens in a secret manager, separate accounts, and periodic review deleting the forgotten.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خطافان مشتركان مع الفريق وفحص خادم مقابل",
          en: "Exercise 1: two team-shared hooks with a matching server check",
        },
        prompt: {
          ar: "في مستودع تجريبي، أنشئ مجلد خطافات متعقَّبًا فيه `pre-commit` يفحص المجهّز و`commit-msg` يفرض اتفاقية رسائل، واضبط `core.hooksPath`، واختبر حالات نجاح وفشل مقصودة، ووثّق فحص `CI` المقابل الذي يضمن القاعدة على الخادم.",
          en: "In a practice repository, create a tracked hooks folder with a pre-commit checking staged content and a commit-msg enforcing a message convention, set core.hooksPath, test deliberate success and failure cases, and document the matching CI check guaranteeing the rule server-side.",
        },
        requirements: {
          ar: [
            "خطافات متعقَّبة داخل المستودع يرثها من يعدّ المشروع، لا ملفات محلية منسية.",
            "اختبارات موثقة: رسالة غامضة تُرفض بتعليم، وعلامة تعارض تُرفض، والتزام نظيف يمر صامتًا.",
            "توثيق حدّ التجاوز وفحص الخادم المقابل الذي لا يمكن تجاوزه بصلاحيات عادية.",
          ],
          en: [
            "Tracked in-repository hooks inherited by whoever sets up the project, not forgotten local files.",
            "Documented tests: a vague message rejected with teaching, a conflict marker rejected, a clean commit passing silently.",
            "Documentation of the bypass limit and the matching server check unbypassable with ordinary permissions.",
          ],
        },
        hint: {
          ar: "اختبر الخطاف كشيفرة إنتاج: حالات فشل مقصودة أولًا، فخطاف لم يُختبر رفضه سيرفض الصحيح يومًا أمام الفريق كله.",
          en: "Test the hook as production code: deliberate failure cases first, because a hook whose rejection was never tested will one day reject the correct before the whole team.",
        },
        solution: {
          language: "bash",
          code: `mkdir -p .husky
cat > .husky/pre-commit <<'HOOK'
#!/bin/sh
if git diff --cached | grep -E '^\\+.*(<<<<<<<|>>>>>>>)' >/dev/null; then
  echo "pre-commit: conflict markers staged. Resolve them first."
  exit 1
fi
HOOK
cat > .husky/commit-msg <<'HOOK'
#!/bin/sh
msg=$(head -n 1 "$1")
echo "$msg" | grep -Eq '^(feat|fix|docs|chore): .{10,72}$' || {
  echo "commit-msg: use 'type: description', e.g. 'fix: handle empty query'"
  exit 1
}
HOOK
chmod +x .husky/pre-commit .husky/commit-msg
git config core.hooksPath .husky

git commit --allow-empty -m "update"          # rejected, teaching
git commit --allow-empty -m "chore: verify shared hooks work"  # passes
# Server guarantee: CI re-checks messages + branch protection
# requires green checks before merge. Local teaches, server ensures.`,
          explanation: {
            ar: "خطافان متعقَّبان يرثهما الفريق، مختبران بحالات رفض وقبول مقصودة، وفحص خادم مقابل يحوّل التعليم المحلي إلى ضمان.",
            en: "Two tracked hooks the team inherits, tested with deliberate rejection and acceptance cases, and a matching server check turning local teaching into guarantee.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أتمتة `gh` واحدة مؤلمة بصلاحيات مقيدة",
          en: "Exercise 2: one painful gh automation with scoped permissions",
        },
        prompt: {
          ar: "اختر مهمة `GitHub` متكررة مؤلمة في مستودعك التجريبي — تقرير طلبات راكدة أو وسم تلقائي أو إصدار بملاحظات — وأتمتها ببرنامج نصي يستخدم `gh CLI`، موثقًا ماذا يفعل ومتى يعمل وبصلاحيات من وكيف يوقف، دون أي رمز في الشيفرة.",
          en: "Choose a repeated painful GitHub task in your practice repository—a stale-request report, automatic labeling, or a release with notes—and automate it with a script using the gh CLI, documenting what it does, when it runs, with whose permissions and how to stop it, with no token in code.",
        },
        requirements: {
          ar: [
            "أتمتة واحدة محددة القيمة مقاسة بوقت توفره، لا منصة روبوتات عامة.",
            "توثيق كامل: الغرض والجدولة والصلاحيات وطريقة الإيقاف عند عطل.",
            "لا رموز في الشيفرة أو السجلات؛ صلاحيات مقيدة وحساب منفصل إن أمكن.",
          ],
          en: [
            "One specific automation with value measured in time saved, not a general bot platform.",
            "Full documentation: purpose, schedule, permissions, and how to stop it on failure.",
            "No tokens in code or logs; scoped permissions and a separate account if possible.",
          ],
        },
        hint: {
          ar: "ابدأ بتقرير قراءة فقط لا يكتب شيئًا؛ أتمتة لا تغيّر حالة آمنة للتجربة، وتثبت القيمة قبل منح صلاحيات كتابة.",
          en: "Start with a read-only report writing nothing; automation changing no state is safe to trial, and proves value before granting write permissions.",
        },
        solution: {
          language: "bash",
          code: `#!/bin/sh
# Automation: weekly stale-PR report (read-only).
# Owner: platform team. Schedule: Mondays. Stop: disable workflow.
# Permissions: read-only token from secret manager, never in code.
set -eu
cutoff=$(date -d '14 days ago' +%F 2>/dev/null || date -v-14d +%F)
echo "Pull requests untouched since before $cutoff:"
gh pr list --state open --json number,title,updatedAt,author \
  --jq ".[] | select(.updatedAt < \\"$cutoff\\") |
        \\"#\\(.number) \\(.title) (@\\(.author.login), \\(.updatedAt))\\""
echo "Action: owners comment status or close with explanation."`,
          explanation: {
            ar: "أتمتة قراءة فقط محددة القيمة وموثقة المالك والجدولة والإيقاف والصلاحيات، تثبت الفائدة قبل أي صلاحيات كتابة أو روبوتات أوسع.",
            en: "A read-only automation with specific value and documented owner, schedule, stopping and permissions, proving benefit before any write permissions or broader bots.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخطاف برنامج يستدعيه `Git` في لحظة محددة؛ `pre-commit` يفحص المجهّز و`commit-msg` يفرض اتفاقية الرسائل و`pre-push` للاختبارات الأثقل.",
      "خطافات العميل محلية قابلة للتجاوز وغير منسوخة تلقائيًا: طبقة سرعة وتعليم، والضمان على الخادم بحماية فرع وفحوص مطلوبة.",
      "أسلوب `husky` يشارك الخطافات عبر المستودع نفسه، وأسلوب `commitlint` يعلن قواعد الرسائل إعدادًا متعقَّبًا يفحص محليًا وخادميًا.",
      "أتمتة `gh CLI` وواجهة `GitHub` تدير القضايا والطلبات والإصدارات كشيفرة، برموز مقيدة وحسابات روبوتات منفصلة ومراجعة دورية.",
      "ما يمكن أتمتته لا تتركه لذاكرة البشر، وما يجب ضمانه لا تتركه لجهاز العميل.",
    ],
    takeawaysEn: [
      "A hook is a program Git invokes at a specific moment; pre-commit checks staged content, commit-msg enforces message convention, and pre-push suits heavier tests.",
      "Client hooks are local, bypassable and not auto-copied: a speed and teaching layer, while the guarantee is server-side with branch protection and required checks.",
      "Husky-style shares hooks through the repository itself, and commitlint-style declares message rules as tracked configuration checked locally and server-side.",
      "gh CLI and GitHub API automation manages issues, requests and releases as code, with scoped tokens, separate bot accounts and periodic review.",
      "What can be automated, do not leave to human memory; what must be guaranteed, do not leave to the client machine.",
    ],
    glossary: [
      {
        term: "Hook",
        definition: {
          ar: "خطاف: برنامج تنفيذي يستدعيه `Git` في لحظة محددة من دورته، ورمز خروجه يقرر استمرار العملية أو توقفها.",
          en: "Hook: an executable program Git invokes at a specific lifecycle moment, whose exit code decides whether the operation continues or stops.",
        },
      },
      {
        term: "pre-commit",
        definition: {
          ar: "خطاف يعمل قبل ولادة الالتزام على المحتوى المجهّز، مناسب للتنسيق والفحص الساكن ومسح الأسرار السريع.",
          en: "A hook running before the commit is born, on staged content, suited to formatting, static checks and fast secret scanning.",
        },
      },
      {
        term: "Conventional Commits",
        definition: {
          ar: "اتفاقية رسائل التزام بصيغة نوع ونطاق ووصف، تجعل التاريخ قابلًا للمسح وتوليد سجل تغييرات وترقيم إصدارات آليًا.",
          en: "A commit-message convention in type, scope and description form, making history scannable and changelog and versioning generation automatic.",
        },
      },
      {
        term: "core.hooksPath",
        definition: {
          ar: "إعداد `Git` يوجّه مجلد الخطافات إلى مسار متعقَّب داخل المستودع، فتُشارك الخطافات مع الفريق بأسلوب `husky`.",
          en: "A Git setting pointing the hooks directory to a tracked in-repository path, sharing hooks with the team husky-style.",
        },
      },
      {
        term: "Required checks",
        definition: {
          ar: "فحوص مطلوبة: فحوص `CI` تشترط حماية الفرع خضرتها قبل الدمج، وهي الحارس الخادمي غير القابل للتجاوز بصلاحيات عادية.",
          en: "Required checks: CI checks branch protection requires green before merging, the server guard unbypassable with ordinary permissions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-automation-hooks-demo.js
// Simulates a commit-msg linter and a pre-commit staged scanner:
// local hooks teach instantly; the server re-check guarantees.

const allowedTypes = ["feat", "fix", "docs", "refactor", "test", "chore"];

function lintCommitMessage(msg) {
  const match = msg.match(/^([a-z]+)(\\([a-z0-9-]+\\))?: (.+)$/);
  if (!match) return { ok: false, reason: "use type(scope): description" };
  if (!allowedTypes.includes(match[1]))
    return { ok: false, reason: "type must be one of " + allowedTypes.join(", ") };
  if (match[3].length < 10) return { ok: false, reason: "description too short" };
  if (msg.length > 72) return { ok: false, reason: "first line over 72 chars" };
  return { ok: true, reason: "convention satisfied" };
}

function scanStaged(lines) {
  const problems = [];
  lines.forEach((line, i) => {
    if (/^(<<<<<<<|>>>>>>>)/.test(line)) problems.push("line " + (i + 1) + ": conflict marker");
    if (/AKIA[0-9A-Z]{16}/.test(line)) problems.push("line " + (i + 1) + ": possible secret");
  });
  return problems;
}

for (const msg of ["update", "fix: x", "fix(api): handle empty search query", "wip: stuff and things here"]) {
  const r = lintCommitMessage(msg);
  console.log((r.ok ? "PASS" : "REJECT") + " '" + msg + "' - " + r.reason);
}
console.log("Staged scan:", scanStaged(["const a = 1;", "<<<<<<< HEAD", "const k = 'AKIAIOSFODNN7EXAMPLE';"]));
console.log("Lesson: local hooks teach instantly; server checks guarantee.");`,
    quiz: [
      {
        questionAr:
          "فريق يعتمد على خطاف `pre-commit` وحده لمنع الأسرار، ومطوّر تجاوزه بـ`--no-verify` فدفع مفتاحًا. ما الخلل التصميمي؟",
        questionEn:
          "A team relies on a pre-commit hook alone to block secrets, and a developer bypassed it with --no-verify and pushed a key. What is the design flaw?",
        optionsAr: [
          "الخطاف كان يجب أن يكون أطول وأعقد",
          "خطاف العميل طبقة تعليم قابلة للتجاوز لا حد أمني؛ الضمان دفع حماية وفحوص خادم لا تُتجاوز بصلاحيات عادية، مع تدوير المفتاح المسرب فورًا",
          "المطوّر يحتاج تدريبًا فقط ولا تغيير تصميميًا",
          "إلغاء الخطافات كلها هو الحل لأنها قابلة للتجاوز",
        ],
        optionsEn: [
          "The hook should have been longer and more complex",
          "A client hook is a bypassable teaching layer, not a security boundary; the guarantee is push protection and server checks unbypassable with ordinary permissions, plus immediate rotation of the leaked key",
          "The developer only needs training, no design change",
          "Abolishing all hooks is the solution because they are bypassable",
        ],
        answer: 1,
        explanationAr:
          "المحلي يعلّم ويلتقط مبكرًا لكنه يُتجاوز بأمر واحد؛ ما يجب ضمانه يوضع على الخادم. والمفتاح المدفوع يُدوَّر فورًا وفق درس الأمن قبل أي تنظيف.",
        explanationEn:
          "Local hooks teach and catch early but are bypassed with one command; what must be guaranteed goes server-side. And the pushed key is rotated immediately per the security lesson before any cleanup.",
      },
      {
        questionAr:
          "خطاف فحص كامل يستغرق ثلاث دقائق عند كل التزام، فبدأ الفريق تجاوزه دائمًا. ما الإصلاح الصحيح؟",
        questionEn:
          "A full-check hook takes three minutes at every commit, so the team started always bypassing it. What is the correct fix?",
        optionsAr: [
          "فرض الخطاف بقوة أكبر ومعاقبة المتجاوزين",
          "إلغاء كل الفحوص محليًا وخادميًا",
          "نقل الفحص الثقيل إلى `pre-push` أو `CI` الخادم، وإبقاء `pre-commit` سريعًا على المجهّز فقط صامتًا عند النجاح",
          "تشغيل الفحص الكامل مرتين للتأكد",
        ],
        optionsEn: [
          "Enforce the hook harder and punish bypassers",
          "Abolish all checks locally and server-side",
          "Move the heavy check to pre-push or server CI, keeping pre-commit fast on staged content only and silent on success",
          "Run the full check twice to be sure",
        ],
        answer: 2,
        explanationAr:
          "أتمتة محلية بطيئة تعلّم التجاوز فتفقد الطبقة كلها. الفحوص الثقيلة مكانها قبل الدفع أو خادم `CI`، والمحلي عند الالتزام سريع تعليمي فقط.",
        explanationEn:
          "Slow local automation teaches bypass, losing the whole layer. Heavy checks belong pre-push or in server CI; the commit-time local hook stays fast and educational only.",
      },
      {
        questionAr:
          "كيف تصل الخطافات نفسها إلى كل مطوّر جديد دون نسخ يدوي منسي؟",
        questionEn:
          "How do the same hooks reach every new developer without forgotten manual copying?",
        optionsAr: [
          "إرسالها بالبريد الإلكتروني عند الانضمام",
          "توثيقها في ويكي وانتظار أن ينسخها كل مطوّر",
          "حفظها في `.git/hooks` وافتراض أنها تُنسخ مع المستودع",
          "تخزينها متعقَّبة داخل المستودع بأسلوب `husky` وضبط `core.hooksPath` عند إعداد المشروع فيرثها تلقائيًا",
        ],
        optionsEn: [
          "Emailing them on joining",
          "Documenting them in a wiki and waiting for each developer to copy",
          "Storing them in .git/hooks and assuming they copy with the repository",
          "Storing them tracked inside the repository husky-style and setting core.hooksPath during project setup so they are inherited automatically",
        ],
        answer: 3,
        explanationAr:
          "`.git/hooks` محلي لا يُنسخ مع النسخ أصلًا. الخطافات المتعقَّبة داخل المستودع مع توجيه `core.hooksPath` عند الإعداد تجعل المشاركة تلقائية لا ذاكرة بشرية.",
        explanationEn:
          ".git/hooks is local and never copies with a clone. Tracked in-repository hooks with core.hooksPath set at setup make sharing automatic, not human memory.",
      },
      {
        questionAr:
          "روبوت أتمتة يعمل برمز وصول واسع الصلاحيات محفوظ في شيفرة المستودع. ما الحكم والإصلاح؟",
        questionEn:
          "An automation bot runs with a broad-permission access token stored in repository code. What is the verdict and fix?",
        optionsAr: [
          "باب خلفي صنعته بنفسك؛ رمز دقيق النطاق قصير المدة في مدير أسرار وحساب روبوت منفصل بأقل صلاحيات ومراجعة دورية",
          "ممارسة طبيعية؛ الروبوتات تحتاج صلاحيات واسعة دائمًا",
          "يكفي إخفاء الرمز في ملف باسم غير واضح",
          "تدوير الرمز سنويًا يكفي مهما كانت صلاحياته وحفظه",
        ],
        optionsEn: [
          "A back door you built yourself; a fine-grained short-lived token in a secret manager, a separate bot account with least permissions, and periodic review",
          "Normal practice; bots always need broad permissions",
          "Hiding the token in an obscurely named file suffices",
          "Rotating the token yearly suffices whatever its permissions and storage",
        ],
        answer: 0,
        explanationAr:
          "رمز واسع في شيفرة سرّ مسرب بصلاحيات روبوت. الانضباط: نطاق دقيق ومدة قصيرة ومدير أسرار وحساب منفصل ومراجعة تحذف المنسي، كما في درس الأمن.",
        explanationEn:
          "A broad token in code is a leaked secret with bot permissions. The discipline: fine scope, short duration, secret manager, separate account, and review deleting the forgotten, as in the security lesson.",
      },
    ],
  },
  {
    slug: "git-capstone-team-repository",
    titleAr:
      "مشروع التخرج: مستودع فريق بدرجة إنتاج — فرع رئيسي محمي وتكامل مستمر ومراجعات وإصدارات وتوثيق بمعايير قبول مقاسة وسلّم تقييم من مئة نقطة",
    titleEn:
      "Capstone: a production-grade team repository—protected main, CI, reviews, releases and documentation with measurable acceptance criteria and a 100-point rubric",
    summaryAr:
      "الدرس السابع والأخير من الوحدة الاحترافية في دورة `Git` و`GitHub` ضمن المسار الموجّه هو مشروع تخرج الوحدة والدورة معًا: بناء مستودع فريق بدرجة إنتاج يجمع كل ما سبق في نظام واحد عامل — إنقاذ بـ`reflog` موثق، وحجم مضبوط بـ`LFS` ونسخ جزئي عند الحاجة، وأمن أسرار وتوقيع، وسير عمل فروع مختار بمعايير، وآداب مساهمة، وخطافات وأتمتة — ثم إثبات جودته بأدلة لا بادعاءات. المنتج المطلوب مستودع حقيقي أو محاكاة كاملة الإعدادات: فرع `main` محمي بمراجعة إلزامية وفحوص `CI` مطلوبة خضراء ومنع دفع مباشر وإجبار، وملكية معلنة بـ`CODEOWNERS`، وقوالب قضايا وطلبات سحب، ودليل مساهمة وتوثيق إعداد، ومسح أسرار ودفع حماية، وخطافات مشتركة، وعملية إصدار بوسوم موقّعة وملاحظات مولّدة ومسار إصلاح عاجل موثق ومتمرَّن عليه. ويُقيَّم المشروع بسلّم تقييم موزون من مئة نقطة داخل هذا الدرس: أوزان معلنة لكل محور، ودليل مطلوب لكل نقطة، وخصومات صريحة لأخطاء محددة كسرّ ملتزم أو فرع غير محمي، بحيث يعرف المتعلم قبل البدء بالضبط ما الذي يُبنى وكيف يُحكم عليه. القاعدة الختامية للدورة: **مستودع الفريق الجيد نظام قواعد عاملة بأدلة قابلة للفحص، لا مجلد شيفرة ونيات حسنة**.",
    summaryEn:
      "Lesson seven, the last of the professional unit in the Git & GitHub course within the guided path, is the capstone of the unit and course together: building a production-grade team repository gathering everything before into one working system—documented reflog rescue, size controlled with LFS and partial clone when needed, secret security and signing, a criteria-chosen branching workflow, contribution etiquette, hooks and automation—then proving its quality with evidence, not claims. The required product is a real repository or a full-settings simulation: a protected main branch with mandatory review, required green CI checks, and no direct or force pushes; declared ownership via CODEOWNERS; issue and pull-request templates; a contribution guide and setup documentation; secret scanning and push protection; shared hooks; and a release process with signed tags, generated notes, and a documented, rehearsed hotfix path. The project is assessed by a weighted 100-point rubric inside this lesson: declared weights per axis, evidence required for every point, and explicit deductions for specific faults like a committed secret or an unprotected branch, so the learner knows before starting exactly what is built and how it is judged. The course's closing rule: **a good team repository is a system of working rules with inspectable evidence, not a code folder and good intentions**.",
    duration: "140 دقيقة",
    source:
      "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: مشروع تخرج الوحدة الثالثة الاحترافية ودورة `Git` و`GitHub` كلها، بعد دروس الإنقاذ والمستودعات الكبيرة والأمن وسير العمل والمصادر المفتوحة والأتمتة؛ كلها مفترضة وتُستدعى هنا تطبيقًا لا شرحًا جديدًا.",
      "حساب `GitHub` ومستودع تجريبي تملك صلاحيات إدارته كاملة لتهيئة حماية الفرع والفحوص والإعدادات.",
      "مشروع شيفرة صغير حقيقي أو نموذجي باختبارات قابلة للتشغيل، حتى تكون فحوص `CI` والمراجعات والإصدارات أدلة حقيقية لا إعدادات فارغة.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: capstone of unit 3, the professional unit, and of the whole Git & GitHub course, after the rescue, large-repository, security, workflow, open-source and automation lessons; all are assumed and invoked here as application, not new explanation.",
      "A GitHub account and a practice repository where you hold full admin permissions to configure branch protection, checks and settings.",
      "A small real or sample code project with runnable tests, so CI checks, reviews and releases are real evidence, not empty settings.",
    ],
    objectivesAr: [
      "بناء مستودع فريق بفرع `main` محمي: مراجعة إلزامية وفحوص مطلوبة ومنع دفع مباشر وإجبار وملكية معلنة.",
      "تهيئة تكامل مستمر (`CI`) يفحص البناء والاختبارات والفحص الساكن عند كل طلب سحب ويمنع دمج الأحمر.",
      "إكمال منظومة الأمن والمساهمة: مسح أسرار ودفع حماية وخطافات مشتركة وقوالب ودليل مساهمة وتوثيق إعداد.",
      "تنفيذ عملية إصدار كاملة بوسم موقّع وملاحظات مولّدة ومسار إصلاح عاجل موثق ومتمرَّن عليه بأدلة.",
      "تقييم المستودع ذاتيًا بسلّم المئة نقطة: أوزان ودليل لكل محور وخصومات صريحة، وخطة سد فجوات مرتبة.",
    ],
    objectivesEn: [
      "Build a team repository with a protected main: mandatory review, required checks, no direct or force pushes, and declared ownership.",
      "Configure continuous integration checking build, tests and static analysis on every pull request, blocking red merges.",
      "Complete the security and contribution system: secret scanning, push protection, shared hooks, templates, contribution guide and setup documentation.",
      "Execute a full release process with a signed tag, generated notes, and a documented, rehearsed hotfix path with evidence.",
      "Self-assess the repository with the 100-point rubric: weights, evidence per axis and explicit deductions, plus an ordered gap-closing plan.",
    ],
    explanationAr: [
      "مستودع فريق بدرجة إنتاج ليس شيفرة جيدة في مجلد، بل نظام قواعد عاملة تحمي الشيفرة والفريق معًا حتى في أيام التعب والاستعجال وغياب الخبير. قلبه فرع `main` محمي حماية حقيقية لا شكلية: لا دفع مباشر إليه من أحد بمن فيهم المدير، ولا إجبار دفع يعيد كتابة تاريخه، ودمج فقط بطلب سحب راجعه شخص آخر غير كاتبه ووافقت عليه مراجعة مالكي المنطقة المعلنين في `CODEOWNERS`، وفحوص `CI` مطلوبة خضراء — بناء واختبارات وفحص ساكن — لا يمكن تجاوزها بصلاحيات عادية. هذه القواعد هي ترجمة دروس الوحدة كلها إلى إعدادات: سير العمل يصبح حماية، والأمن يصبح دفع حماية ومسحًا، والأتمتة تصبح فحوصًا مطلوبة، وآداب المساهمة تصبح قوالب ودليلًا. من يهيئها مرة بوعي يشتري سلامة كل دمج لاحق.",
      "حول القلب منظومة إثبات وتوثيق تجعل المستودع قابلًا للانضمام والتدقيق: ملف `README` يشرح المشروع وإعداده وتشغيله واختباره في خطوات مجرّبة على جهاز نظيف، ودليل مساهمة (`CONTRIBUTING.md`) يعلن سير العمل واتفاقية الالتزامات والخطافات ومسار الإصلاح العاجل، وقوالب قضايا وطلبات سحب تطلب السياق والاختبار بدل رسائل فارغة، وملف ملكية (`CODEOWNERS`) يوجه المراجعة لأصحاب كل منطقة، وترخيص واضح إن كان المشروع مفتوحًا، وملف `.gitignore` و`.env.example` بلا أسرار حقيقية. توثيق لا يُجرَّب كذب مؤجل؛ اختبر إعدادك باتباع وثائقك حرفيًا في بيئة نظيفة أو اطلب من زميل اتباعها وسجّل كل تعثر ثم أصلح الوثائق لا الزميل. المستودع الذي ينضم إليه مطوّر جديد وينتج أول طلب سحب مدمج في يومه الأول دون مساعدة شفوية هو المعيار العملي للتوثيق الناجح.",
      "عملية الإصدار هي لحظة تحويل الجذع الأخضر إلى منتج موثوق: ترقيم إصدارات دلالي مفهوم للفريق، ووسم موقّع كما في درس الأمن يثبت من اعتمد نقطة الإصدار، وملاحظات إصدار مولّدة من طلبات سحب مدمجة ورسائل التزام اتفاقية ثم محررة بلمسة بشرية تشرح الأثر لا تعدّ الالتزامات، ومسار إصلاح عاجل موثق بأوامره ومتمرَّن عليه قبل الحادثة يعيد الإصلاح إلى الجذع حتمًا. وأضف تشغيلًا دوريًا صامتًا: تقارير طلبات راكدة، ومراجعة صلاحيات ورموز أتمتة، وتحديث تبعيات بطلبات سحب صغيرة مختبرة، وفحص صحة إعدادات الحماية نفسها حتى لا تنحرف بصمت. المستودع الإنتاجي لا يُبنى مرة ويُنسى؛ يُصان كمنتج له مالك وإيقاع مراجعة.",
      "التقييم بسلّم موزون من مئة نقطة يجعل الجودة قابلة للقياس والمناقشة بدل الانطباع، وأوزانه في هذا المشروع معلنة قبل البدء: حماية الفرع والمراجعات عشرون نقطة، والتكامل المستمر والفحوص المطلوبة عشرون، والأمن والأسرار والتوقيع خمس عشرة، وعملية الإصدار والإصلاح العاجل خمس عشرة، والتوثيق والمساهمة خمس عشرة، وانضباط سير العمل والفروع عشر، والخطافات والأتمتة خمس — المجموع مئة بالضبط. وكل نقطة مشروطة بدليل قابل للفحص: لقطة إعدادات أو رابط طلب سحب أو سجل فحص أو وسم موقّع، لا ادعاء في تقرير. وخصومات صريحة تعلن الأخطاء القاتلة: سرّ ملتزم في التاريخ يخصم محور الأمن كله حتى التدوير وإعادة الكتابة، وفرع رئيسي غير محمي يخصم محور الحماية، وفحوص يمكن تجاوزها تعامل كغير موجودة. قيّم نفسك بصدق، ورتّب سد الفجوات بأثرها، فالسلّم خريطة تحسين لا حكم نهائي على قيمتك.",
    ],
    explanationEn: [
      "A production-grade team repository is not good code in a folder, but a system of working rules protecting code and team together even on tired, rushed days when the expert is absent. Its heart is a main branch protected really, not formally: no direct pushes from anyone including the admin, no force pushes rewriting its history, merging only via a pull request reviewed by someone other than its author and approved by the area owners declared in CODEOWNERS, and required green CI checks—build, tests, static analysis—unbypassable with ordinary permissions. These rules translate all the unit's lessons into settings: workflow becomes protection, security becomes push protection and scanning, automation becomes required checks, and contribution etiquette becomes templates and a guide. Whoever configures them once deliberately buys the safety of every later merge.",
      "Around the heart sits a proof and documentation system making the repository joinable and auditable: a README explaining the project, its setup, running and testing in steps tried on a clean machine; a contribution guide (CONTRIBUTING.md) declaring workflow, commit convention, hooks and the hotfix path; issue and pull-request templates requesting context and testing instead of empty messages; an ownership file (CODEOWNERS) routing review to each area's owners; a clear license if the project is open; and .gitignore plus .env.example with no real secrets. Untried documentation is deferred lying; test your setup by following your documents literally in a clean environment or ask a teammate to follow them, record every stumble, then fix the documents, not the teammate. A repository a new developer joins and produces a first merged pull request on day one without oral help is the practical standard of successful documentation.",
      "The release process is the moment the green trunk becomes a trusted product: semantic versioning understood by the team, a signed tag as in the security lesson proving who approved the release point, release notes generated from merged pull requests and conventional commit messages then edited with a human touch explaining impact, not counting commits, and a hotfix path documented with commands and rehearsed before the incident, returning the fix to the trunk mandatorily. Add silent periodic operation: stale-request reports, permission and automation-token review, dependency updates via small tested pull requests, and health-checking the protection settings themselves so they do not drift silently. A production repository is not built once and forgotten; it is maintained as a product with an owner and a review rhythm.",
      "Assessment by a weighted 100-point rubric makes quality measurable and discussable instead of impressionistic, and its weights in this project are declared before starting: branch protection and reviews twenty points, continuous integration and required checks twenty, security, secrets and signing fifteen, release process and hotfix fifteen, documentation and contribution fifteen, workflow and branch discipline ten, and hooks and automation five—the total exactly one hundred. Every point is conditioned on inspectable evidence: a settings screenshot, a pull-request link, a check log, or a signed tag, not a claim in a report. Explicit deductions declare fatal faults: a secret committed in history deducts the whole security axis until rotation and rewriting, an unprotected main deducts the protection axis, and bypassable checks are treated as nonexistent. Assess yourself honestly and order gap-closing by impact; the rubric is an improvement map, not a final judgment on your worth.",
    ],
    sections: [
      {
        title: {
          ar: "قلب المستودع: حماية `main` وملكية معلنة وفحوص مطلوبة",
          en: "The repository heart: main protection, declared ownership and required checks",
        },
        paragraphs: {
          ar: [
            "هيّئ حماية الفرع على `main` بقواعد كاملة لا رمزية: اشتراط طلب سحب قبل الدمج، وموافقة مراجع واحد على الأقل غير الكاتب، وموافقة مالكي المنطقة من `CODEOWNERS`، وفحوص حالة مطلوبة بأسماء محددة من `CI`، ومنع الدفع المباشر وإجبار الدفع وحذف الفرع، وتطبيق القواعد على المديرين أيضًا حتى لا يكون الاستثناء هو الباب الخلفي الدائم. وفعّل إلغاء الموافقات عند دفع التزامات جديدة حتى لا تُدمج شيفرة لم يرها المراجع، واشتراط تحديث الفرع من الجذع قبل الدمج إن كان إيقاع فريقك يحتمله. كل قاعدة بلا سبب مفهوم للفريق ستُولّد طلبات استثناء؛ وثّق سبب كل قاعدة في دليل المساهمة بجملة واحدة.",
            "ملف `CODEOWNERS` يحوّل الملكية من معرفة شفوية إلى توجيه مراجعة آلي: كل منطقة — واجهة، خادم، بنية، توثيق — بمالكين يطلب `GitHub` مراجعتهم تلقائيًا عند لمس ملفاتهم. ابدأ بمناطق واسعة ومالكين حقيقيين نشطين، فمالك غائب يجمّد الدمج ومالك صوري يفرّغ المراجعة. واختبر الحماية كلها بمحاولات مقصودة: دفع مباشر يجب أن يُرفض، وطلب سحب بفحص أحمر يجب أن يتعذر دمجه، ودمج بلا موافقة مالك يجب أن يتوقف. حماية لم تُختبر بالرفض افتراض لا ضمان، ودليل اختبارها جزء من تسليم المشروع وسلّم تقييمه.",
          ],
          en: [
            "Configure branch protection on main with complete, not symbolic, rules: require a pull request before merging, approval from at least one reviewer other than the author, approval from area owners in CODEOWNERS, required status checks with specific CI names, block direct pushes, force pushes and branch deletion, and apply the rules to admins too so the exception is not the permanent back door. Enable dismissing approvals when new commits are pushed so code the reviewer never saw is not merged, and require branches to be up to date with the trunk before merging if your team's rhythm bears it. Every rule without a reason the team understands breeds exception requests; document each rule's reason in the contribution guide in one sentence.",
            "The CODEOWNERS file turns ownership from oral knowledge into automatic review routing: each area—frontend, backend, infrastructure, documentation—with owners GitHub automatically requests review from when their files are touched. Start with broad areas and real active owners; an absent owner freezes merging and a nominal owner empties review. Test the whole protection with deliberate attempts: a direct push must be rejected, a pull request with a red check must be unmergeable, and merging without owner approval must stop. Protection untested by rejection is an assumption, not a guarantee, and evidence of testing it is part of the project delivery and its rubric.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# Ownership routing: GitHub auto-requests these reviewers.
cat > .github/CODEOWNERS <<'OWNERS'
/apps/web/        @acme/web-team
/services/api/    @acme/backend
/.github/         @acme/platform
/docs/            @acme/web-team @acme/backend
OWNERS

# Branch protection checklist for main (Settings -> Branches):
# [x] Require a pull request before merging
# [x] Require approvals: 1, dismiss stale approvals on new pushes
# [x] Require review from Code Owners
# [x] Require status checks: build, test, lint (strict, up to date)
# [x] Block force pushes and branch deletion
# [x] Apply rules to administrators (no permanent back door)

# Prove it with deliberate attempts (record results as evidence):
git switch main && git commit --allow-empty -m "test: direct push"
git push   # MUST be rejected by protection`,
          explanation: {
            ar: "ملكية معلنة توجه المراجعة آليًا، وقائمة حماية كاملة تشمل المديرين، واختبار رفض مقصود يثبت أن الحماية تعمل لا أنها مكتوبة فقط.",
            en: "Declared ownership routing review automatically, a complete protection checklist including admins, and a deliberate rejection test proving protection works, not merely that it is written.",
          },
          expectedOutput:
            "Direct push to main is rejected; a red-check pull request cannot merge; owner review is auto-requested per touched area.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حماية لا تشمل المديرين باب خلفي دائم",
            en: "Warning: protection excluding admins is a permanent back door",
          },
          body: {
            ar: "استثناء المديرين من حماية الفرع يعني أن أخطر دفعات — المستعجلة تحت ضغط — تمر بلا مراجعة ولا فحوص. طبّق القواعد على الجميع، واجعل الاستثناء الطارئ إجراءً موثقًا نادرًا لا صلاحية صامتة دائمة.",
            en: "Exempting admins from branch protection means the most dangerous pushes—rushed under pressure—pass without review or checks. Apply rules to everyone, and make emergency exception a documented rare procedure, not a silent permanent permission.",
          },
        },
      },
      {
        title: {
          ar: "التكامل المستمر والإصدار: من طلب سحب أخضر إلى وسم موقّع",
          en: "Continuous integration and release: from green pull request to signed tag",
        },
        paragraphs: {
          ar: [
            "فحوص `CI` عند كل طلب سحب هي حارس الجودة الآلي: بناء المشروع، وتشغيل الاختبارات، وفحص ساكن وتنسيق، وربما مسح تبعيات وأسرار. صمّمها سريعة بما يكفي ألا تعلّم الفريق تجاهلها — دقائق لا نصف ساعة — ومتوازية حيث أمكن، ورسائل فشلها واضحة الموضع والسبب. واجعل أسماء فحوصها هي نفسها المطلوبة في حماية الفرع، ففحص يعمل لكنه غير مطلوب للدمج نصيحة لا حارس. وعالج الفحوص المتذبذبة (`flaky`) بجدية: فحص يفشل عشوائيًا يعلّم الفريق إعادة التشغيل العمياء حتى يمر فشل حقيقي، فإما إصلاحه أو عزله موثقًا بمهلة.",
            "الإصدار يبنى على الجذع الأخضر: ترقيم دلالي يفهمه الفريق، ووسم موقّع، وملاحظات مولّدة من طلبات مدمجة محررة بلمسة بشرية، ونشر آلي عند الوسم إن أمكن بصلاحيات مقيدة. ومسار الإصلاح العاجل موثق بأوامره من درس سير العمل ومتمرَّن عليه في محاكاة موثقة: فرع من وسم الإنتاج، إصلاح أدنى، وسم إصلاحي، عودة حتمية إلى الجذع مع اختبار منع تكرار. دليل هذا المحور في السلّم روابط حقيقية: سجل فحص أخضر وأحمر منع دمجًا، وصفحة إصدار بوسم موقّع، وسجل محاكاة إصلاح عاجل بتواريخ ونتائج.",
          ],
          en: [
            "CI checks on every pull request are the automated quality guard: building the project, running tests, static analysis and formatting, perhaps dependency and secret scanning. Design them fast enough not to teach the team to ignore them—minutes, not half an hour—parallel where possible, with failure messages clear in place and reason. Make their names exactly those required in branch protection, because a check that runs but is not required for merging is advice, not a guard. Treat flaky checks seriously: a randomly failing check teaches blind re-running until a real failure passes, so either fix it or quarantine it documented with a deadline.",
            "Release builds on the green trunk: semantic versioning the team understands, a signed tag, notes generated from merged pull requests edited with a human touch, and automated publishing at the tag where possible with scoped permissions. The hotfix path is documented with its commands from the workflow lesson and rehearsed in a documented simulation: branch from the production tag, minimal fix, patch tag, mandatory trunk return with a regression test. This axis's rubric evidence is real links: a green check log and a red one that blocked a merge, a release page with a signed tag, and a hotfix simulation log with dates and results.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# .github/workflows/ci.yml -- required checks on every PR.
name: CI
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm test
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run lint`,
          explanation: {
            ar: "فحوص بناء واختبار وفحص ساكن متوازية عند كل طلب سحب، بأسماء تطابق الفحوص المطلوبة في حماية الفرع فتمنع دمج الأحمر فعلًا.",
            en: "Parallel build, test and lint checks on every pull request, with names matching branch protection's required checks so red merges are truly blocked.",
          },
          expectedOutput:
            "Every pull request shows build, test and lint checks; a failing test blocks the merge button until fixed.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فحص أحمر منع دمجًا دليل أقوى من أخضر",
            en: "Tip: a red check that blocked a merge is stronger evidence than green",
          },
          body: {
            ar: "في تسليمك وثّق حالة فحص أحمر منع دمجًا فعلًا ثم أُصلح ومرّ، لا سجلات خضراء فقط. الحارس يثبت عند الرفض، وسلّم التقييم يطلب دليل عمل لا دليل وجود إعداد.",
            en: "In your delivery document a red check that actually blocked a merge, then was fixed and passed, not only green logs. The guard proves itself at rejection, and the rubric asks for evidence of working, not evidence of a setting existing.",
          },
        },
      },
      {
        title: {
          ar: "سلّم التقييم من مئة نقطة: أوزان ودليل وخصومات صريحة",
          en: "The 100-point rubric: weights, evidence and explicit deductions",
        },
        paragraphs: {
          ar: [
            "قيّم مستودعك بالسلّم التالي قبل التسليم وبعده دوريًا، وامنح النقطة فقط بدليل قابل للفحص يفتحه مقيّم غريب ويراه بنفسه: رابط إعدادات أو طلب سحب أو سجل فحص أو وسم أو وثيقة مجرّبة. الأوزان: حماية الفرع والمراجعات عشرون، والتكامل المستمر والفحوص المطلوبة عشرون، والأمن والأسرار والتوقيع خمس عشرة، والإصدار والإصلاح العاجل خمس عشرة، والتوثيق والمساهمة خمس عشرة، وانضباط سير العمل والفروع عشر، والخطافات والأتمتة خمس؛ المجموع مئة بالضبط. وداخل كل محور وزّع النقاط على بنود معلنة في جدول السلّم، فلا نقطة لمزاج مقيّم ولا صفر لانطباع.",
            "الخصومات الصريحة تعلن الأخطاء التي لا يعوّضها جمال بقية المحاور: سرّ ملتزم في التاريخ لم يُدوَّر ولم تُعد كتابته يخصم محور الأمن كله، وفرع رئيسي يقبل دفعًا مباشرًا يخصم محور الحماية كله، وفحوص حمراء يمكن دمجها تعامل كفحوص غير موجودة فيخصم محور التكامل، وتوثيق إعداد لم يُجرَّب ولا يعمل يخصم نصف محور التوثيق. بعد التقييم رتّب سد الفجوات بأثر النقطة وكلفة الإصلاح: حماية فرع وفحص مطلوب قبل أتمتة تجميلية، وتدوير سرّ قبل كل شيء. وشارك نتيجتك ودليلك مع فريقك؛ سلّم شفاف يحول الجودة من رأي خبير إلى نظام يتحسن كل ربع.",
          ],
          en: [
            "Assess your repository with the following rubric before delivery and periodically after, granting a point only with inspectable evidence a stranger evaluator can open and see: a settings link, pull request, check log, tag, or tried document. The weights: branch protection and reviews twenty, continuous integration and required checks twenty, security, secrets and signing fifteen, release and hotfix fifteen, documentation and contribution fifteen, workflow and branch discipline ten, and hooks and automation five; the total exactly one hundred. Within each axis distribute points over declared items in the rubric table, so no point rests on evaluator mood and no zero on impression.",
            "Explicit deductions declare faults no beauty elsewhere compensates: a secret committed in history, neither rotated nor rewritten, deducts the whole security axis; a main branch accepting direct pushes deducts the whole protection axis; red checks that can still merge are treated as nonexistent checks, deducting the integration axis; and untried setup documentation that does not work deducts half the documentation axis. After assessing, order gap-closing by point impact and fix cost: branch protection and a required check before cosmetic automation, and secret rotation before everything. Share your result and evidence with your team; a transparent rubric turns quality from expert opinion into a system improving every quarter.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# Self-assessment evidence pack: gather links before scoring.
gh api repos/<owner>/<project>/branches/main/protection \
  --jq '{reviews: .required_pull_request_reviews.required_approving_review_count,
         checks: .required_status_checks.contexts,
         admins: .enforce_admins.enabled}'
gh pr list --state merged --limit 5 --json number,title,url
gh run list --limit 5
gh release list --limit 3
git tag -v "$(git describe --tags --abbrev=0)"
# Score each rubric axis ONLY where this evidence opens and proves it.
# Deductions: committed secret = security axis 0 until rotated+rewritten;
# direct push possible = protection axis 0; red mergeable = CI axis 0.`,
          explanation: {
            ar: "حزمة أدلة بأوامر تجمع إعدادات الحماية والطلبات المدمجة وسجلات الفحص والإصدارات والوسم الموقّع قبل منح أي نقطة في السلّم.",
            en: "An evidence pack of commands gathering protection settings, merged requests, check logs, releases and the signed tag before granting any rubric point.",
          },
          expectedOutput:
            "Protection settings, merged PRs, check runs and releases print as verifiable evidence; scoring follows evidence, not claims.",
        },
        table: {
          title: {
            ar: "سلّم تقييم مشروع التخرج: مئة نقطة موزونة بدليل مطلوب وخصومات صريحة",
            en: "Capstone rubric: 100 weighted points with required evidence and explicit deductions",
          },
          headers: {
            ar: [
              "المحور والوزن",
              "بنود النقاط",
              "الدليل المطلوب",
              "خصومات صريحة",
            ],
            en: [
              "Axis and weight",
              "Point items",
              "Required evidence",
              "Explicit deductions",
            ],
          },
          rows: [
            {
              cellsAr: [
                "حماية الفرع والمراجعات — 20",
                "طلب سحب إلزامي 6، مراجعة غير الكاتب ومالك منطقة 6، منع دفع مباشر وإجبار 5، شمول المديرين 3",
                "إعدادات حماية ورفض دفع مباشر موثق وطلب مدمج بمراجعة مالك",
                "دفع مباشر ممكن: المحور صفر",
              ],
              cellsEn: [
                "Branch protection and reviews — 20",
                "Mandatory PR 6, non-author and code-owner review 6, no direct/force push 5, admins included 3",
                "Protection settings, documented direct-push rejection, merged PR with owner review",
                "Direct push possible: axis zero",
              ],
            },
            {
              cellsAr: [
                "التكامل المستمر والفحوص — 20",
                "بناء واختبار وفحص ساكن 9، فحوص مطلوبة تمنع الأحمر 7، سرعة ووضوح فشل 4",
                "سجل فحص أخضر وأحمر منع دمجًا ثم أُصلح",
                "أحمر قابل للدمج: المحور صفر",
              ],
              cellsEn: [
                "CI and required checks — 20",
                "Build, test, lint 9, required checks blocking red 7, speed and failure clarity 4",
                "Green check log and a red one that blocked a merge then was fixed",
                "Red mergeable: axis zero",
              ],
            },
            {
              cellsAr: [
                "الأمن والأسرار والتوقيع — 15",
                "مسح أسرار ودفع حماية 6، لا أسرار في التاريخ و`.env.example` نظيف 5، توقيع التزامات ووسوم 4",
                "إعدادات مسح وشارة تحقق وبحث تاريخ نظيف",
                "سرّ ملتزم بلا تدوير وإعادة كتابة: المحور صفر",
              ],
              cellsEn: [
                "Security, secrets, signing — 15",
                "Secret scanning and push protection 6, no secrets in history and clean .env.example 5, signed commits and tags 4",
                "Scanning settings, Verified badge, clean history search",
                "Committed secret without rotation and rewrite: axis zero",
              ],
            },
            {
              cellsAr: [
                "الإصدار والإصلاح العاجل — 15",
                "ترقيم دلالي ووسم موقّع 5، ملاحظات إصدار محررة 5، مسار إصلاح عاجل موثق ومتمرَّن 5",
                "صفحة إصدار ووسم متحقق وسجل محاكاة إصلاح عاجل",
                "إصلاح عاجل بلا عودة للجذع في المحاكاة: خصم 5",
              ],
              cellsEn: [
                "Release and hotfix — 15",
                "Semantic versioning and signed tag 5, edited release notes 5, documented rehearsed hotfix path 5",
                "Release page, verified tag, hotfix simulation log",
                "Hotfix without trunk return in simulation: deduct 5",
              ],
            },
            {
              cellsAr: [
                "التوثيق والمساهمة — 15",
                "إعداد مجرّب على بيئة نظيفة 6، دليل مساهمة وسير عمل 5، قوالب قضايا وطلبات 4",
                "سجل تجربة إعداد وروابط وثائق وقوالب عاملة",
                "توثيق إعداد لا يعمل: خصم نصف المحور",
              ],
              cellsEn: [
                "Documentation and contribution — 15",
                "Setup tried on clean environment 6, contribution guide and workflow 5, issue and PR templates 4",
                "Setup-trial log and working document and template links",
                "Setup documentation that does not work: deduct half the axis",
              ],
            },
            {
              cellsAr: [
                "انضباط سير العمل والفروع — 10",
                "نموذج مختار بمعايير موثقة 4، فروع قصيرة وحذف بعد دمج 3، رسائل التزام اتفاقية 3",
                "وثيقة قرار وسجل فروع وطلبات مدمجة قصيرة العمر",
                "فروع طويلة متباعدة بلا مبرر موثق: خصم 4",
              ],
              cellsEn: [
                "Workflow and branch discipline — 10",
                "Criteria-chosen documented model 4, short branches deleted after merge 3, conventional commit messages 3",
                "Decision document and short-lived merged branch and PR record",
                "Long diverged branches without documented justification: deduct 4",
              ],
            },
            {
              cellsAr: [
                "الخطافات والأتمتة — 5",
                "خطافات مشتركة مختبرة 3، أتمتة `gh` موثقة بصلاحيات مقيدة 2",
                "خطافات متعقَّبة وحالات رفض موثقة وتوثيق أتمتة",
                "رمز أتمتة واسع في الشيفرة: المحور صفر وخصم أمني",
              ],
              cellsEn: [
                "Hooks and automation — 5",
                "Tested shared hooks 3, documented gh automation with scoped permissions 2",
                "Tracked hooks, documented rejection cases, automation documentation",
                "Broad automation token in code: axis zero plus security deduction",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: السلّم خريطة تحسين لا حكم نهائي",
            en: "Note: the rubric is an improvement map, not a final judgment",
          },
          body: {
            ar: "نتيجة أقل من مئة ليست فشلًا بل قائمة فجوات مرتبة بالأثر والكلفة. أصلح الخصومات القاتلة أولًا — سرّ، حماية، فحوص — ثم ارفع المحاور، وأعد التقييم دوريًا بدليل جديد كل مرة.",
            en: "A score below one hundred is not failure but a gap list ordered by impact and cost. Fix fatal deductions first—secret, protection, checks—then raise axes, and re-assess periodically with fresh evidence each time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إعدادات حماية شكلية لا تُختبر بالرفض",
          en: "Formalistic protection settings never tested by rejection",
        },
        body: {
          ar: "حماية مكتوبة في الإعدادات ولم يُجرَّب دفع مباشر أو دمج أحمر أو بلا موافقة مالك افتراض لا ضمان. اختبر الرفض مقصودًا ووثّق نتائجه دليلًا في تسليم المشروع وسلّمه.",
          en: "Protection written in settings without trying a direct push, red merge, or merge without owner approval is an assumption, not a guarantee. Test rejection deliberately and document results as evidence in the project delivery and rubric.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توثيق إعداد لم يُجرَّب على بيئة نظيفة",
          en: "Setup documentation never tried on a clean environment",
        },
        body: {
          ar: "وثائق كتبها من يعرف النظام تخفي خطوات بديهية عنده غامضة عند الجديد. جرّبها حرفيًا نظيفًا أو بزميل، وأصلح الوثائق عند كل تعثر؛ خصم السلّم صريح لهذا الخطأ.",
          en: "Documents written by who knows the system hide steps obvious to them, obscure to a newcomer. Try them literally clean or via a teammate, fixing documents at every stumble; the rubric deduction is explicit for this fault.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "بناء كل شيء فوق سرّ ملتزم في التاريخ",
          en: "Building everything atop a secret committed in history",
        },
        body: {
          ar: "حماية وفحوص وتوقيع فوق تاريخ فيه سرّ عامل تجميل فوق باب مفتوح. دوِّر السرّ وأعد كتابة التاريخ وأبطل النسخ القديمة أولًا، ثم ابنِ المنظومة؛ السلّم يخصم محور الأمن كله قبل ذلك.",
          en: "Protection, checks and signing atop history holding a working secret is cosmetics over an open door. Rotate the secret, rewrite history and invalidate old clones first, then build the system; the rubric deducts the whole security axis before that.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء المستودع الإنتاجي وتسليم حزمة أدلة",
          en: "Exercise 1: build the production repository and deliver an evidence pack",
        },
        prompt: {
          ar: "ابنِ مستودع فريقك الإنتاجي كاملًا — حماية وملكية وفحوص وأمن وتوثيق وخطافات وإصدار — وسلّم حزمة أدلة روابط وسجلات تثبت كل محور في السلّم، مع اختبارات رفض مقصودة موثقة النتائج.",
          en: "Build your complete production team repository—protection, ownership, checks, security, documentation, hooks and release—and deliver an evidence pack of links and logs proving every rubric axis, with deliberate rejection tests of documented results.",
        },
        requirements: {
          ar: [
            "حماية `main` كاملة تشمل المديرين، وملكية معلنة، وفحوص مطلوبة تمنع دمج الأحمر بدليل رفض.",
            "مسح أسرار ودفع حماية وخطافات مشتركة مختبرة وقوالب ودليل مساهمة وإعداد مجرّب نظيفًا.",
            "إصدار بوسم موقّع وملاحظات محررة ومحاكاة إصلاح عاجل موثقة بعودة للجذع.",
          ],
          en: [
            "Complete main protection including admins, declared ownership, and required checks blocking red merges with rejection evidence.",
            "Secret scanning, push protection, tested shared hooks, templates, contribution guide, and clean-tried setup.",
            "A release with signed tag and edited notes, and a documented hotfix simulation with trunk return.",
          ],
        },
        hint: {
          ar: "ابنِ بترتيب السلّم نفسه: حماية وفحوص أولًا، ثم أمن وإصدار وتوثيق، ثم خطافات وأتمتة؛ واجمع دليل كل محور لحظة إتمامه لا في النهاية من الذاكرة.",
          en: "Build in the rubric's own order: protection and checks first, then security, release and documentation, then hooks and automation; collect each axis's evidence the moment it completes, not from memory at the end.",
        },
        solution: {
          language: "bash",
          code: `# Build order = rubric order. Evidence collected per axis.
# 1) Protection + CODEOWNERS, then deliberate rejection tests.
# 2) CI workflow (build/test/lint) named as required checks.
# 3) Secret scanning + push protection + signed commits/tags.
# 4) Release: signed tag, generated+edited notes, hotfix rehearsal.
# 5) README setup tried clean, CONTRIBUTING, templates.
# 6) Workflow decision doc, short branches, conventional messages.
# 7) Shared hooks tested, one scoped gh automation documented.

gh api repos/<owner>/<project>/branches/main/protection
gh pr list --state merged --limit 5
gh run list --limit 5
gh release list --limit 3
# Evidence pack: links + rejection-test results + rubric score sheet.`,
          explanation: {
            ar: "بناء بترتيب أوزان السلّم مع جمع دليل كل محور لحظة إتمامه واختبارات رفض مقصودة، فيكون التسليم إثبات نظام عامل لا قائمة إعدادات.",
            en: "Building in rubric-weight order, collecting each axis's evidence at completion with deliberate rejection tests, so delivery proves a working system, not a settings list.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقييم ذاتي بالسلّم وخطة سد فجوات مرتبة",
          en: "Exercise 2: rubric self-assessment and an ordered gap-closing plan",
        },
        prompt: {
          ar: "قيّم مستودعك بسلّم المئة نقطة محورًا محورًا بدليل مرفق لكل نقطة وخصومات مطبقة بصدق، ثم اكتب خطة سد فجوات مرتبة بأثر النقطة وكلفة الإصلاح ومواعيد مراجعة دورية.",
          en: "Assess your repository with the 100-point rubric axis by axis, evidence attached per point and deductions honestly applied, then write a gap-closing plan ordered by point impact and fix cost with periodic review dates.",
        },
        requirements: {
          ar: [
            "درجة كل محور مبررة بدليل يفتحه مقيّم غريب، والمجموع حسابه ظاهر وصحيح.",
            "خصومات صريحة مطبقة إن وجدت أسبابها، بلا تجميل أو إخفاء.",
            "خطة فجوات مرتبة: قاتل أولًا ثم أثر مقابل كلفة، بمالك وموعد لكل بند.",
          ],
          en: [
            "Each axis score justified by evidence a stranger evaluator can open, with the total's arithmetic shown and correct.",
            "Explicit deductions applied if their causes exist, without cosmetics or hiding.",
            "A gap plan ordered: fatal first, then impact versus cost, with an owner and date per item.",
          ],
        },
        hint: {
          ar: "قيّم كما يقيّم غريب لا يحبك: نقطة بلا دليل يفتح ويثبت هي صفر مؤجل حتى تجمع دليلها، لا نقطة حسن نية.",
          en: "Assess as a stranger who does not love you: a point without evidence that opens and proves is a deferred zero until you gather its evidence, not a goodwill point.",
        },
        solution: {
          language: "md",
          code: `# Rubric self-assessment (evidence-linked)

| Axis | Weight | Score | Evidence |
|---|---|---|---|
| Protection and reviews | 20 | 17 | settings link, rejection test log |
| CI and required checks | 20 | 20 | green + red-blocked run links |
| Security and signing | 15 | 12 | scanning settings, Verified badge |
| Release and hotfix | 15 | 10 | release page, rehearsal log |
| Documentation | 15 | 9 | clean-setup trial log (2 stumbles) |
| Workflow discipline | 10 | 8 | decision doc, merged PR record |
| Hooks and automation | 5 | 5 | tracked hooks, rejection cases |
| Total | 100 | 81 | deductions: none fatal |

## Gap plan (impact / cost, owner, date)
1. Fix 2 setup-doc stumbles (+4 docs) - owner: me - this week.
2. Rehearse hotfix with second teammate (+5 release) - next week.
3. Quarterly re-assessment with fresh evidence.`,
          explanation: {
            ar: "تقييم بدليل لكل محور ومجموع حسابه ظاهر وخطة فجوات مرتبة بالأثر والكلفة ومالك وموعد، فيتحول السلّم من حكم إلى نظام تحسين دوري.",
            en: "An assessment with evidence per axis, visible total arithmetic, and a gap plan ordered by impact and cost with owner and date, turning the rubric from judgment into a periodic improvement system.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مستودع الفريق الإنتاجي نظام قواعد عاملة: `main` محمي بمراجعة مالك وفحوص مطلوبة ومنع دفع مباشر يشمل المديرين.",
      "التكامل المستمر حارس آلي سريع واضح الفشل، وفحصه المطلوب يمنع دمج الأحمر فعلًا لا ينصح فقط.",
      "الأمن والتوثيق والإصدار منظومة أدلة: مسح ودفع حماية وتوقيع، وإعداد مجرّب نظيفًا، ووسم موقّع وإصلاح عاجل متمرَّن بعودة للجذع.",
      "سلّم المئة نقطة أوزانه معلنة ودليله مطلوب لكل نقطة وخصوماته صريحة للسرّ الملتزم والفرع غير المحمي والأحمر القابل للدمج.",
      "قيّم بصدق كغريب، وسدّ الفجوات القاتلة أولًا ثم بالأثر مقابل الكلفة، وأعد التقييم دوريًا بدليل جديد.",
    ],
    takeawaysEn: [
      "A production team repository is a system of working rules: protected main with owner review, required checks, and no direct pushes including admins.",
      "Continuous integration is a fast automated guard with clear failures, and its required check truly blocks red merges, not merely advises.",
      "Security, documentation and release form an evidence system: scanning, push protection and signing; clean-tried setup; signed tag and rehearsed hotfix with trunk return.",
      "The 100-point rubric declares weights, requires evidence per point, and explicitly deducts for committed secrets, unprotected branches and mergeable red checks.",
      "Assess honestly as a stranger, close fatal gaps first then by impact versus cost, and re-assess periodically with fresh evidence.",
    ],
    glossary: [
      {
        term: "Branch protection",
        definition: {
          ar: "حماية الفرع: قواعد خادمية على فرع مثل `main` تشترط طلب سحب ومراجعة وفحوصًا خضراء وتمنع الدفع المباشر والإجبار.",
          en: "Branch protection: server rules on a branch like main requiring a pull request, review and green checks, blocking direct and force pushes.",
        },
      },
      {
        term: "CODEOWNERS",
        definition: {
          ar: "ملف ملكية يعلن مالكي كل منطقة في المستودع، فيطلب `GitHub` مراجعتهم تلقائيًا عند لمس ملفاتهم.",
          en: "An ownership file declaring each repository area's owners, so GitHub automatically requests their review when their files are touched.",
        },
      },
      {
        term: "Continuous integration (CI)",
        definition: {
          ar: "التكامل المستمر: فحوص آلية بناء واختبار وفحص ساكن عند كل طلب سحب، تصبح حارسًا حين تُشترط خضرتها للدمج.",
          en: "Continuous integration: automated build, test and static checks on every pull request, becoming a guard when their greenness is required to merge.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم موزون ببنود ودليل مطلوب وخصومات صريحة، يجعل الجودة قابلة للقياس والمناقشة والتحسين الدوري.",
          en: "A weighted assessment rubric with items, required evidence and explicit deductions, making quality measurable, discussable and periodically improvable.",
        },
      },
      {
        term: "Acceptance criteria",
        definition: {
          ar: "معايير قبول مقاسة قابلة للفحص بدليل، يعرف بها المتعلم والفريق قبل البدء ما الذي يُبنى وكيف يُحكم عليه.",
          en: "Measurable acceptance criteria inspectable by evidence, by which learner and team know before starting what is built and how it is judged.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-capstone-team-repository-demo.js
// Rubric calculator: weighted axes summing to exactly 100,
// evidence-gated points, and explicit fatal deductions.

const rubric = [
  { axis: "Branch protection and reviews", weight: 20, earned: 17 },
  { axis: "CI and required checks", weight: 20, earned: 20 },
  { axis: "Security, secrets and signing", weight: 15, earned: 12 },
  { axis: "Release process and hotfix", weight: 15, earned: 10 },
  { axis: "Documentation and contribution", weight: 15, earned: 9 },
  { axis: "Workflow and branch discipline", weight: 10, earned: 8 },
  { axis: "Hooks and automation", weight: 5, earned: 5 },
];

const weightSum = rubric.reduce((s, r) => s + r.weight, 0);
console.log("Weights sum to:", weightSum);
if (weightSum !== 100) throw new Error("Rubric weights must sum to 100");

function score(facts) {
  let total = 0;
  for (const r of rubric) {
    let points = Math.min(r.earned, r.weight);
    if (r.axis.startsWith("Security") && facts.committedSecret) points = 0;
    if (r.axis.startsWith("Branch") && facts.directPushPossible) points = 0;
    if (r.axis.startsWith("CI") && facts.redMergeable) points = 0;
    console.log("  " + r.axis + ": " + points + "/" + r.weight);
    total += points;
  }
  return total;
}

console.log("Healthy repository score:", score({}), "/ 100");
console.log("With a committed secret:");
console.log("Score after fatal deduction:",
  score({ committedSecret: true }), "/ 100");
console.log("Lesson: evidence per point, fatal faults deduct whole axes.");`,
    quiz: [
      {
        questionAr:
          "مستودع فريق فيه فحوص `CI` تعمل لكن دمج طلب سحب أحمر الفحوص ممكن بصلاحيات عادية. كيف يعامله السلّم ولماذا؟",
        questionEn:
          "A team repository has CI checks running but merging a red-check pull request is possible with ordinary permissions. How does the rubric treat it and why?",
        optionsAr: [
          "نقاط كاملة؛ وجود الفحوص يكفي",
          "خصم بسيط؛ الأحمر نادر الحدوث",
          "فحوص غير مطلوبة نصيحة لا حارس؛ يعامل محور التكامل كصفر حتى تُشترط خضرتها في حماية الفرع",
          "المشكلة في سرعة الفحوص لا في اشتراطها",
        ],
        optionsEn: [
          "Full points; checks existing suffices",
          "A small deduction; red is rare",
          "Non-required checks are advice, not a guard; the CI axis is treated as zero until greenness is required in branch protection",
          "The problem is check speed, not requiring them",
        ],
        answer: 2,
        explanationAr:
          "حارس يمكن تجاوزه بصلاحيات عادية ليس حارسًا. اشتراط الفحوص في حماية الفرع هو ما يحول `CI` من تقرير إلى ضمان، والسلّم يخصم صراحة لهذا الفرق.",
        explanationEn:
          "A guard bypassable with ordinary permissions is no guard. Requiring checks in branch protection turns CI from a report into a guarantee, and the rubric explicitly deducts for this difference.",
      },
      {
        questionAr:
          "أوزان سلّم المشروع: حماية 20 وتكامل 20 وأمن 15 وإصدار 15 وتوثيق 15 وسير عمل 10 وخطافات 5. ما المجموع وقاعدة منح النقطة؟",
        questionEn:
          "The project rubric weights: protection 20, CI 20, security 15, release 15, documentation 15, workflow 10, hooks 5. What is the total and the point-granting rule?",
        optionsAr: [
          "المجموع 100 بالضبط، والنقطة بدليل قابل للفحص يفتحه مقيّم غريب لا بادعاء في تقرير",
          "المجموع 95، والنقطة بانطباع المقيّم العام",
          "المجموع 110، والنقطة بحسن نية الفريق",
          "المجموع 100، والنقطة بوجود إعداد مكتوب ولو لم يعمل",
        ],
        optionsEn: [
          "The total is exactly 100, and a point requires inspectable evidence a stranger evaluator can open, not a report claim",
          "The total is 95, and points rest on the evaluator's general impression",
          "The total is 110, and points rest on team goodwill",
          "The total is 100, and a point rests on a written setting existing even if it does not work",
        ],
        answer: 0,
        explanationAr:
          "الأوزان مصممة لتجمع مئة بالضبط، وكل نقطة مشروطة بدليل — رابط أو سجل أو وسم أو رفض موثق — حتى يكون التقييم قابلًا للمناقشة والتحسين لا مزاجيًا.",
        explanationEn:
          "The weights are designed to sum to exactly one hundred, and every point is conditioned on evidence—a link, log, tag or documented rejection—so assessment is discussable and improvable, not mood-based.",
      },
      {
        questionAr:
          "مستودع ممتاز الحماية والفحوص لكن في تاريخه سرّ عامل ملتزم لم يُدوَّر. ما أولوية الإصلاح وحكم السلّم؟",
        questionEn:
          "A repository with excellent protection and checks has a working committed secret in its history, unrotated. What is the fix priority and rubric verdict?",
        optionsAr: [
          "لا أولوية؛ الحماية الممتازة تعوّض السرّ",
          "توثيق السرّ في `README` حتى يعرفه الفريق",
          "إضافة خطافات أكثر حول المستودع",
          "تدوير السرّ فورًا ثم إعادة كتابة التاريخ وإبطال النسخ، ومحور الأمن صفر حتى يتم ذلك مهما جملت بقية المحاور",
        ],
        optionsEn: [
          "No priority; excellent protection compensates for the secret",
          "Document the secret in the README so the team knows it",
          "Add more hooks around the repository",
          "Rotate the secret immediately, then rewrite history and invalidate clones; the security axis is zero until then however beautiful the other axes",
        ],
        answer: 3,
        explanationAr:
          "سرّ عامل في التاريخ باب مفتوح لا تعوّضه حماية لاحقة. التدوير أولًا وفق درس الأمن، والخصم الصريح لمحور الأمن كله يجعل الأولوية غير قابلة للتفاوض.",
        explanationEn:
          "A working secret in history is an open door later protection does not compensate. Rotation first per the security lesson, and the explicit whole-axis security deduction makes the priority non-negotiable.",
      },
      {
        questionAr:
          "توثيق إعداد مستودع كتبه خبير المشروع ولم يُجرَّب، ومطوّر جديد تعثر في ثلاث خطوات. ما الحكم والإصلاح؟",
        questionEn:
          "Repository setup documentation written by the project expert was never tried, and a new developer stumbled on three steps. What is the verdict and fix?",
        optionsAr: [
          "المطوّر الجديد ضعيف؛ الوثائق صحيحة لأن خبيرًا كتبها",
          "توثيق لم يُجرَّب كذب مؤجل؛ جرّبه حرفيًا على بيئة نظيفة أو بزميل وأصلح الوثائق عند كل تعثر، والسلّم يخصم نصف محور التوثيق",
          "حذف التوثيق واعتماد المساعدة الشفوية",
          "إضافة صفحات توثيق أكثر دون تجربة أي منها",
        ],
        optionsEn: [
          "The new developer is weak; the documents are correct because an expert wrote them",
          "Untried documentation is deferred lying; try it literally on a clean environment or via a teammate and fix documents at every stumble, with the rubric deducting half the documentation axis",
          "Delete documentation and rely on oral help",
          "Add more documentation pages without trying any of them",
        ],
        answer: 1,
        explanationAr:
          "معيار التوثيق انضمام جديد ينتج أول طلب مدمج دون مساعدة شفوية. التجربة النظيفة تكشف الخطوات المخفية عند الخبير، والإصلاح في الوثائق لا في الزميل.",
        explanationEn:
          "Documentation's standard is a newcomer producing a first merged pull request without oral help. A clean trial reveals steps hidden to the expert, and the fix belongs in the documents, not the teammate.",
      },
    ],
  },
];
