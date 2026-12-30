import type { CourseLesson } from "@/data/course-types";

export const gitGithubUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "git-github-actions-ci",
    titleAr:
      "`GitHub Actions` والتكامل المستمر (`CI`): سير العمل بـ`YAML` والمشغلات والمهام والتخزين المؤقت والأسرار والفحوص المطلوبة",
    titleEn:
      "GitHub Actions and continuous integration: YAML workflows, triggers, jobs, caching, secrets and required checks",
    summaryAr:
      "الدرس الخامس من الوحدة الثانية في دورة `Git` و`GitHub` ضمن المسار الموجّه، بعد إعادة كتابة التاريخ: صار فرعك نظيفًا وطلبك قابلًا للمراجعة، والآن تبني الحارس الآلي الذي يفحص كل طلب قبل أن يستهلك عين مراجع بشرية. التكامل المستمر (`Continuous Integration`) فكرته بسيطة وعميقة: ادمج بجرعات صغيرة متكررة، وكل دمج مقترح يبنى ويختبر آليًا في بيئة نظيفة، فيظهر الكسر بعد دقائق من سببه لا بعد أسابيع عند الإصدار. `GitHub Actions` منصة أتمتة داخل المستودع: ملفات سير عمل (`Workflows`) بصيغة `YAML` في مجلد `.github/workflows` تعرّف مشغلات (`Triggers`) كالدفع وطلب السحب، ومهام (`Jobs`) تعمل متوازية أو متسلسلة على آلات افتراضية (`Runners`)، وخطوات (`Steps`) تنفذ أوامر أو إجراءات جاهزة (`Actions`). نتعلم كتابة سير عمل بناء واختبار وتنسيق حقيقي، وتسريع التغذية الراجعة بالتخزين المؤقت (`Caching`) والمصفوفات (`Matrix`)، وإدارة الأسرار (`Secrets`) بلا تسريبها في السجلات أو طلبات الـ`Fork`، وربط النجاح بحماية الفرع فحوصًا مطلوبة (`Required Status Checks`) لا يدمج دونها. الهدف أن يصبح الأخضر معنى موثوقًا لا لونًا.",
    summaryEn:
      "The fifth lesson of Unit 2 in the Git and GitHub course within the guided path, after history rewriting: your branch is clean and your request reviewable, and now you build the automatic guard checking every request before it consumes a human reviewer's eye. Continuous integration's idea is simple and deep: merge in small frequent doses, and every proposed merge builds and tests automatically in a clean environment, so breakage appears minutes after its cause, not weeks later at release. GitHub Actions is an automation platform inside the repository: workflow files in YAML under .github/workflows define triggers such as push and pull request, jobs running in parallel or sequence on virtual machines (runners), and steps executing commands or ready-made actions. We learn writing a real build, test and lint workflow, speeding feedback with caching and matrices, managing secrets without leaking them in logs or fork requests, and binding success to branch protection as required status checks without which nothing merges. The goal is green becoming a trusted meaning, not a color.",
    duration: "135 دقيقة",
    source:
      "https://docs.github.com/en/actions/get-started/understand-github-actions",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: خامس دروس الوحدة الثانية، بعد طلبات السحب وحماية الفروع؛ نفترض أنك تفتح طلبًا وتعرف معنى فحص حالة مطلوب دون إعادة شرح.",
      "أساسيات سطر الأوامر وبناء مشروعك محليًا مفترضة: تعرف أوامر التثبيت والبناء والاختبار والتنسيق التي ستنقلها إلى سير العمل.",
      "لا خادم خاص مطلوب؛ آلات `GitHub` المستضافة تكفي للتعلم، وحدود دقائق الخطة المجانية تُراعى بتصميم سير عمل مقتصد.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: the fifth lesson of Unit 2, after pull requests and branch protection; we assume you open a request and know what a required status check means without reteaching.",
      "Command-line basics and building your project locally assumed: you know the install, build, test and lint commands you will move into the workflow.",
      "No private server required; GitHub-hosted runners suffice for learning, and free-plan minute limits are respected by designing an economical workflow.",
    ],
    objectivesAr: [
      "شرح فكرة التكامل المستمر ولماذا تكشف الجرعات الصغيرة والفحص الآلي الكسر مبكرًا أرخص من الإصدار.",
      "كتابة سير عمل `YAML` بمشغلات دفع وطلب سحب ومهام وخطوات وآلات تشغيل، وقراءة سجلات فشله وتشخيصها.",
      "تسريع التغذية الراجعة بالتخزين المؤقت للتبعيات وبمصفوفة إصدارات أو أنظمة، وموازنة السرعة بكلفة الدقائق.",
      "إدارة أسرار `Actions` بصلاحيات أقل وبيئات محمية، وفهم حدود أسرار طلبات الـ`Fork` وحقن الشيفرة في المشغلات الخطرة.",
      "ربط فحوص سير العمل بحماية الفرع فحوصًا مطلوبة، ومعالجة الفحوص المتقلبة (`Flaky`) بدل تجاهل أحمرها.",
    ],
    objectivesEn: [
      "Explain continuous integration's idea and why small doses and automatic checking reveal breakage early cheaper than at release.",
      "Write a YAML workflow with push and pull-request triggers, jobs, steps and runners, and read and diagnose its failure logs.",
      "Speed feedback with dependency caching and a version or OS matrix, balancing speed against minute cost.",
      "Manage Actions secrets with least privilege and protected environments, understanding fork-request secret limits and code injection in dangerous triggers.",
      "Bind workflow checks to branch protection as required checks, and treat flaky checks instead of ignoring their red.",
    ],
    explanationAr: [
      "التكامل المستمر علاج لمرض الدمج الكبير المتأخر: فرق تعمل أسابيع في فروع منعزلة ثم تلتقي في جبل تعارضات وكسور لا يعرف صاحب أيٍّ منها. الفكرة عكس ذلك تمامًا: ادمج إلى الرئيسي بجرعات صغيرة متكررة عبر طلبات صغيرة كما تعلمت، وكل اقتراح دمج يمر ببناء واختبار آليين في بيئة نظيفة لا تعرف شيئًا عن جهازك وملفاتك المنسية وإعداداتك الخاصة. حين يكسر تغييرك شيئًا تعرف بعد دقائق وأنت ما زلت في سياقه، لا بعد شهر حين نسي الجميع السبب. عبارة «يعمل على جهازي» تموت هنا لأن الحكم بيئة محايدة قابلة لإعادة الإنتاج يراها الفريق كله. **الأخضر ليس زينة طلب السحب بل دليل قابل للفحص أن الدمج المقترح يبنى ويختبر كما سيعيش.** وكلما أسرع هذا الدليل وأصدق، صغرت الطلبات وزادت الثقة وتسارع الإصدار في حلقة فاضلة.",
      "تشريح `GitHub Actions` ثلاث طبقات. سير العمل (`Workflow`) ملف `YAML` في `.github/workflows` يعرّف متى يعمل بالمشغلات (`on`): دفع لفرع، طلب سحب، جدول زمني، يدويًا. المهام (`Jobs`) وحدات تعمل كلٌّ منها على آلة افتراضية نظيفة (`Runner`) بنظام تختاره، متوازية افتراضيًا لتسريع التغذية أو متسلسلة باعتماديات (`needs`) حين تبني مهمة على نتيجة أخرى. الخطوات (`Steps`) داخل المهمة تنفذ أوامر shell أو إجراءات جاهزة (`Actions`) من السوق أو من `GitHub` نفسه كاستخراج الشيفرة وإعداد بيئة لغة. انضباط `YAML` مهم: مسافات بادئة دقيقة، وقيم نصية قد تفسر منطقيًا إن لم تقتبس، وأسماء مهام وفحوص ثابتة لأن حماية الفرع سترتبط بها. ابدأ بسير عمل واحد صغير يبني ويختبر وينسق، واقرأ سجل فشله خطوة خطوة؛ السجل هو المعلم الأول، وتخمين الإصلاح دون قراءته إضاعة دورات كاملة.",
      "سرعة التغذية الراجعة قيمة بحد ذاتها: فحص يعود في ثلاث دقائق يغير سلوك الفريق، وفحص يعود في ساعة يُتجاهل ويُتجاوز. التخزين المؤقت (`Caching`) يحفظ تبعياتك بين التشغيلات بمفتاح مشتق من ملف القفل، فيختصر التثبيت المتكرر؛ اضبط مفتاحه بعناية فمفتاح لا يتغير مع التبعيات يخزن ماضيًا فاسدًا، ومفتاح يتغير دائمًا لا يخزن شيئًا. المصفوفة (`Matrix`) تشغل المهمة نفسها على تركيبات إصدارات لغة أو أنظمة تشغيل متوازية، قوية لمكتبات تدعم بيئات متعددة ومكلفة دقائق إن بالغت في التركيبات. وازِن: فحوص سريعة حاسمة على كل طلب، وفحوص ثقيلة شاملة على الرئيسي أو مجدولة ليلًا. وراقب زمن سير عملك كمنتج له مستخدمون هم فريقك؛ كل دقيقة انتظار مضروبة في طلبات اليوم كله ضريبة صامتة على الإنتاجية.",
      "الأسرار والصلاحيات أخطر أبواب الأتمتة. سر تحتاجه مهمة — مفتاح نشر أو رمز خدمة — يعيش في إعدادات أسرار المستودع أو البيئة (`Environments`) لا في ملف سير العمل ولا في الشيفرة، ويحقن متغير بيئة وقت التشغيل ويُحجب من السجلات تلقائيًا، لكن طباعته مقسمًا أو ترميزه قد يهرب من الحجب فلا تطبع الأسرار أبدًا ولو للتنقيح. صلاحية رمز `GITHUB_TOKEN` الافتراضية يجب تضييقها في سير العمل إلى أقل ما تحتاجه المهمة قراءة غالبًا. وطلبات سحب الـ`Fork` لا تصل أسرار مستودعك افتراضيًا حماية من شيفرة غريبة تنفذ عندك، ومشغل `pull_request_target` الذي يعمل بسياق المستودع الأساسي مع شيفرة الطلب الغريبة باب حقن خطير لا تستخدمه إلا بفهم عميق وعدم تنفيذ شيفرة الطلب. القاعدة: سير العمل شيفرة تعمل بصلاحيات، فراجع تغييراته كشيفرة إنتاج واحمِ مجلده بمالكي شيفرة.",
    ],
    explanationEn: [
      "Continuous integration cures the disease of large late merging: teams work weeks in isolated branches then meet in a mountain of conflicts and breakages nobody owns. The idea is the exact opposite: merge to main in small frequent doses via small requests as you learned, and every merge proposal passes automatic build and test in a clean environment knowing nothing of your machine, forgotten files and private settings. When your change breaks something you know minutes later while still in its context, not a month later when everyone forgot the cause. The phrase 'works on my machine' dies here because the judge is a neutral reproducible environment the whole team sees. **Green is not pull-request decoration but inspectable evidence that the proposed merge builds and tests as it will live.** The faster and truer this evidence, the smaller requests, greater confidence and faster release in a virtuous cycle.",
      "GitHub Actions anatomy is three layers. A workflow is a YAML file in .github/workflows defining when it runs via triggers (on): push to a branch, pull request, schedule, manually. Jobs are units each running on a clean virtual machine (runner) with a system you choose, parallel by default to speed feedback or sequential with needs dependencies when a job builds on another's result. Steps inside a job execute shell commands or ready-made actions from the marketplace or GitHub itself, like checking out code and setting up a language environment. YAML discipline matters: precise indentation, string values that may parse as booleans if unquoted, and stable job and check names because branch protection will bind to them. Start with one small workflow that builds, tests and lints, and read its failure log step by step; the log is the first teacher, and guessing fixes without reading it wastes whole cycles.",
      "Feedback speed is a value in itself: a check returning in three minutes changes team behavior, a check returning in an hour gets ignored and bypassed. Caching preserves your dependencies between runs with a key derived from the lockfile, shortening repeated installation; tune its key carefully, for a key not changing with dependencies stores a corrupt past, and a key always changing stores nothing. A matrix runs the same job across combinations of language versions or operating systems in parallel, powerful for libraries supporting multiple environments and costly in minutes if you exaggerate combinations. Balance: fast decisive checks on every request, heavy comprehensive checks on main or scheduled nightly. Watch your workflow time as a product whose users are your team; every waiting minute multiplied by the whole day's requests is a silent productivity tax.",
      "Secrets and permissions are automation's most dangerous doors. A secret a job needs—a deploy key or service token—lives in repository or environment secrets settings, not in the workflow file nor code, injected as an environment variable at runtime and automatically masked from logs, but printing it split or encoded may escape masking, so never print secrets even for debugging. The default GITHUB_TOKEN permission should be narrowed in the workflow to the least the job needs, usually read. Fork pull requests do not reach your repository secrets by default, protecting from foreign code executing at yours, and the pull_request_target trigger running in the base repository context with foreign request code is a dangerous injection door not to use except with deep understanding and never executing request code. The rule: a workflow is code running with permissions, so review its changes as production code and protect its folder with code owners.",
    ],
    sections: [
      {
        title: {
          ar: "سير عمل أول حقيقي: مشغل ومهمة وخطوات وسجل يقرأ",
          en: "A first real workflow: trigger, job, steps and a log to read",
        },
        paragraphs: {
          ar: [
            "اكتب سير عملك الأول صغيرًا وحاسمًا: يعمل عند طلب سحب ودفع للرئيسي، مهمة واحدة على `Ubuntu` تستخرج الشيفرة وتعد بيئة لغتك بإصدار مثبت وتثبت التبعيات من ملف القفل بأمر نظيف قابل لإعادة الإنتاج ثم تنسق وتبني وتختبر. ثبّت إصدارات الإجراءات الجاهزة بوسم رئيسي موثوق على الأقل، وفي بيئات حساسة بمعرف التزام كامل، لأن إجراءً خارجيًا شيفرة تعمل داخل بنائك. واجعل أوامر سير العمل هي أوامر مشروعك المحلية نفسها لا نسخة موازية تنحرف، فما ينجح محليًا يجب أن ينجح آليًا والعكس. عند أول فشل لا تخمن: افتح السجل وحدد الخطوة الحمراء واقرأ أول سطر خطأ حقيقي لا ذيل الضجيج، وقارن بيئة الآلة ببيئتك في الإصدارات والمتغيرات والملفات غير الملتزمة التي اعتمدت عليها دون علم.",
            "أسماء الفحوص عقد مع حماية الفرع: اسم مهمة ثابت واضح سيظهر فحص حالة في طلب السحب وتربطه الحماية مطلوبًا، فتغيير الاسم لاحقًا يكسر الربط ويعلق الدمج بفحص منتظر لا يأتي. وثّق في مستودعك ما يعنيه كل فحص مطلوب وكيف يشغله المطور محليًا قبل الدفع، فالفحص الذي لا يستطيع صاحبه إعادة إنتاجه محليًا يتحول لغزًا يدفع تجريبيًا مرارًا. واستخدم إلغاء التشغيلات القديمة عند دفع جديد لفرع الطلب نفسه (`concurrency`) حتى لا تستهلك دقائق على نسخ ميتة ولا تنتظر نتائج لا تهم. سير عمل صغير سريع واضح الأسماء والسجلات أساس يبنى عليه، وسير عمل عملاق غامض من أول يوم دين يثقل كل طلب.",
          ],
          en: [
            "Write your first workflow small and decisive: it runs on pull request and push to main, one job on Ubuntu checking out code, setting up your language environment at a pinned version, installing dependencies from the lockfile with a clean reproducible command, then linting, building and testing. Pin ready-made action versions to at least a trusted major tag, and in sensitive environments to a full commit identifier, because an external action is code running inside your build. Make workflow commands the same as your local project commands, not a parallel copy that drifts, so what passes locally passes automatically and vice versa. At first failure do not guess: open the log, identify the red step and read the first real error line, not the noise tail, and compare the runner environment with yours in versions, variables and uncommitted files you unknowingly depended on.",
            "Check names are a contract with branch protection: a stable clear job name appears as a status check in the pull request and protection binds it as required, so renaming later breaks the binding and hangs merging on an expected check that never comes. Document in your repository what each required check means and how a developer runs it locally before pushing, for a check its owner cannot reproduce locally becomes a riddle pushed experimentally repeatedly. Use cancelling old runs when a new push lands on the same request branch (concurrency) so you do not consume minutes on dead versions nor wait for results that do not matter. A small fast workflow with clear names and logs is a foundation to build on; a giant opaque workflow from day one is debt burdening every request.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `name: CI
on:
  pull_request:
  push:
    branches: [main]
concurrency:
  group: ci-\${{ github.ref }}
  cancel-in-progress: true
permissions:
  contents: read
jobs:
  build-test:
    name: build and test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - run: npm test`,
          explanation: {
            ar: "سير عمل حاسم صغير: مشغلا طلب ودفع، إلغاء نسخ ميتة، صلاحية قراءة فقط، ومهمة واحدة تثبت نظيفًا وتنسق وتبني وتختبر بأوامر المشروع نفسها.",
            en: "A small decisive workflow: pull-request and push triggers, cancelling dead versions, read-only permission, and one job installing cleanly, linting, building and testing with the project's own commands.",
          },
          expectedOutput:
            "Check 'build and test' appears on the pull request and turns green when lint, build and tests pass.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: شغّل محليًا ما سيشغله سير العمل قبل الدفع",
            en: "Tip: run locally what the workflow will run before pushing",
          },
          body: {
            ar: "أوامر التنسيق والبناء والاختبار نفسها في جهازك قبل الدفع تختصر دورات انتظار وتجريب على الآلة البعيدة. سير العمل حكم نهائي لا مختبر تجارب أول.",
            en: "The same lint, build and test commands on your machine before pushing shorten waiting and experimentation cycles on the remote runner. The workflow is a final judge, not a first experiment lab.",
          },
        },
      },
      {
        title: {
          ar: "التخزين المؤقت والمصفوفة: سرعة بلا كذب وكلفة محسوبة",
          en: "Caching and matrix: speed without lying and calculated cost",
        },
        paragraphs: {
          ar: [
            "التخزين المؤقت الجيد مفتاحه صادق: مشتق من ملف قفل التبعيات وإصدار البيئة، فيصيب عند ثبات التبعيات ويتجدد عند تغيرها، مع مفاتيح استعادة جزئية حذرة لا تعيد ماضيًا مكسورًا. إعدادات بيئات اللغات الجاهزة توفر تخزينًا مدمجًا غالبًا فاستخدمه قبل بناء آليتك. قِس قبل وبعد: إن كان التثبيت عشر ثوانٍ فالتخزين تعقيد بلا عائد، وإن كان خمس دقائق فهو استثمار. واحذر تخزين مخرجات بناء قد تخفي كسرًا يعتمد على نظافة البيئة؛ خزّن تبعيات قابلة للتحقق من قفلها لا نتائج شيفرتك. وذاكرة التخزين محدودة وتطرد القديم، فمفاتيح متكاثرة بلا ضابط تطرد النافع وتملأ الحصة بضجيج.",
            "المصفوفة تشغل مهمتك على تركيبات متوازية: إصدارات لغة مدعومة أو أنظمة تشغيل يعد بها مشروعك. قيمتها كشف كسر بيئة بعينها مبكرًا، وكلفتها دقائق مضروبة في التركيبات وانتظار أبطئها. اختر تركيبات تمثل وعدك الحقيقي للمستخدمين لا كل ممكن نظري، واستخدم استبعاد تركيبات غير مدعومة وإلغاء فشل سريع بحذر حتى لا تخفي نتيجة بيئة مهمة خلف فشل أخرى. واجعل المهام المستقلة متوازية والمتسلسلة باعتماد صريح فقط، فتسلسل بلا حاجة انتظار مجاني. راجع زمن سير عملك شهريًا كميزانية: أين الدقائق، وما الفحص الذي لم يمسك كسرًا قط، وما الانتظار الذي يمكن قصه دون فقدان صدق الأخضر.",
          ],
          en: [
            "Good caching has an honest key: derived from the dependency lockfile and environment version, hitting when dependencies are stable and renewing when they change, with careful partial-restore keys that do not resurrect a broken past. Ready language-environment setups often provide built-in caching, so use it before building your own mechanism. Measure before and after: if installation is ten seconds, caching is complexity without return; if five minutes, it is investment. Beware caching build outputs that may hide breakage depending on environment cleanliness; cache lock-verifiable dependencies, not your code's results. Cache storage is limited and evicts old entries, so uncontrolled multiplying keys evict the useful and fill quota with noise.",
            "A matrix runs your job across parallel combinations: supported language versions or operating systems your project promises. Its value is revealing a specific environment's breakage early, its cost minutes multiplied by combinations and waiting for the slowest. Choose combinations representing your real promise to users, not every theoretical possibility, and use excluding unsupported combinations and fail-fast cancellation carefully so an important environment's result is not hidden behind another's failure. Make independent jobs parallel and sequential only by explicit dependency, for needless sequencing is free waiting. Review workflow time monthly as a budget: where minutes go, which check never caught a break, and what waiting can be cut without losing green's honesty.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `jobs:
  test:
    name: test node \${{ matrix.node }}
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        node: [20, 22]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node }}
          cache: npm
      - run: npm ci
      - run: npm test`,
          explanation: {
            ar: "مصفوفة إصدارين مدعومين متوازيين مع تخزين تبعيات مدمج وفشل غير سريع يظهر نتيجة كل بيئة، بدل تركيبات نظرية مستنزفة للدقائق.",
            en: "A matrix of two supported versions in parallel with built-in dependency caching and non-fail-fast showing each environment's result, instead of theoretical minute-draining combinations.",
          },
          expectedOutput:
            "Two checks run in parallel, one per Node version, each restoring cached dependencies when the lockfile is unchanged.",
        },
        table: {
          title: {
            ar: "جدول قرار: أين يعمل كل فحص ومتى؟",
            en: "Decision table: where and when does each check run?",
          },
          headers: {
            ar: ["الفحص", "التوقيت", "التعليل"],
            en: ["Check", "Timing", "Reasoning"],
          },
          rows: [
            {
              cellsAr: [
                "تنسيق وبناء واختبارات وحدة سريعة",
                "كل طلب سحب مطلوبًا",
                "تغذية حاسمة في دقائق قبل عين المراجع",
              ],
              cellsEn: [
                "Lint, build, fast unit tests",
                "Every pull request, required",
                "Decisive feedback in minutes before reviewer eye",
              ],
            },
            {
              cellsAr: [
                "مصفوفة أنظمة وإصدارات واسعة",
                "طلبات أو رئيسي بحسب الوعد",
                "كلفة دقائق توزن بوعد دعم حقيقي",
              ],
              cellsEn: [
                "Wide OS and version matrix",
                "Requests or main by promise",
                "Minute cost weighed against real support promise",
              ],
            },
            {
              cellsAr: [
                "اختبارات شاملة بطيئة وشاملة",
                "رئيسي وجدولة ليلية",
                "عمق بلا خنق كل طلب صغير",
              ],
              cellsEn: [
                "Slow comprehensive tests",
                "Main and nightly schedule",
                "Depth without suffocating every small request",
              ],
            },
            {
              cellsAr: [
                "فحص أمن تبعيات",
                "طلبات يغير قفلها ومجدول",
                "يمسك ثغرة جديدة ولو لم يتغير كودك",
              ],
              cellsEn: [
                "Dependency security check",
                "Lock-changing requests and scheduled",
                "Catches a new vulnerability even if your code did not change",
              ],
            },
            {
              cellsAr: [
                "نشر إنتاجي",
                "وسم إصدار أو بيئة محمية بموافقة",
                "صلاحية وأسرار لا تعرض لكل طلب",
              ],
              cellsEn: [
                "Production deploy",
                "Release tag or protected environment with approval",
                "Permission and secrets not exposed to every request",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أخضر سريع كاذب أخطر من أحمر صادق",
            en: "Warning: fast false green is more dangerous than honest red",
          },
          body: {
            ar: "تخزين يخفي كسرًا أو اختبارات محذوفة لتسريع سير العمل أو فشل متجاهل بخيار استمرار، كلها تجعل الأخضر لونًا لا دليلًا. السرعة تخدم الصدق ولا تستبدله؛ فحص لا يمسك كسرًا احذفه صراحة لا تفرغه سرًا.",
            en: "Caching hiding breakage, tests deleted to speed the workflow, or failure ignored with continue options all make green a color, not evidence. Speed serves honesty and does not replace it; a check catching no breakage should be deleted explicitly, not secretly hollowed.",
          },
        },
      },
      {
        title: {
          ar: "الأسرار والصلاحيات والفحوص المطلوبة والمتقلبة",
          en: "Secrets, permissions, required checks and flakiness",
        },
        paragraphs: {
          ar: [
            "ضع الأسرار في إعدادات المستودع أو بيئة محمية بموافقة نشر، وحقنها متغيرات بيئة في الخطوة المحتاجة فقط لا في سير العمل كله، ولا تطبعها ولا تمررها وسائط أوامر تظهر في السجلات وقائمة العمليات. ضيّق صلاحيات `GITHUB_TOKEN` إلى قراءة المحتوى افتراضيًا وامنح كتابة محددة لمهمة بعينها تحتاجها كتعليق أو إصدار. وراجع إجراءات السوق الخارجية كتبعيات شيفرة: ناشر موثوق ووسم مثبت وصلاحيات مفهومة، فإجراء مخترق يعمل داخل بنائك بأسراره. وطلبات الـ`Fork` بلا أسرار افتراضيًا نعمة أمنية؛ إن احتاج فحصها سرًا فصمم بديلًا بلا سر أو مراجعة يدوية قبل تشغيل حساس، ولا تفتح باب `pull_request_target` منفذًا شيفرة غريبة بصلاحياتك إلا بتصميم أمني مراجع.",
            "اربط الفحوص الحاسمة بحماية الرئيسي مطلوبة بأسمائها الثابتة، فلا يدمج طلب أحمر أو منتظر، واشترط حداثة الفرع إن كانت كسور التكامل المتأخرة تؤلمكم. ثم احمِ صدق الأحمر من التقلب: فحص متقلب (`Flaky`) يفشل وينجح بلا تغيير شيفرة يدرّب الفريق على إعادة التشغيل العمياء وتجاهل الفشل الحقيقي، وهو سرطان ثقة. عالجه كخلل منتج: اعزل سببه من توقيت وترتيب وشبكة وبيانات مشتركة، وأصلحه أو اعزله مؤقتًا بمتابعة موثقة ومهلة، ولا تجعل إعادة التشغيل طقسًا. قِس معدل فشل فحوصك وزمنها؛ سير عمل موثوق سريع هو ما يجعل حماية الفرع مقبولة بدل عبء يلتف حوله الفريق عند أول ضغط إصدار.",
          ],
          en: [
            "Put secrets in repository settings or an approval-protected environment, inject them as environment variables only in the needing step, not the whole workflow, and never print them or pass them as command arguments appearing in logs and process lists. Narrow GITHUB_TOKEN permissions to content read by default and grant specific write to a particular job needing it, like commenting or releasing. Review external marketplace actions as code dependencies: trusted publisher, pinned tag and understood permissions, for a compromised action runs inside your build with its secrets. Fork requests without secrets by default are a security blessing; if their check needs a secret, design a secretless alternative or manual review before sensitive running, and do not open the pull_request_target door executing foreign code with your permissions except with a reviewed security design.",
            "Bind decisive checks to main protection as required by their stable names, so no red or pending request merges, and require branch freshness if late integration breakages hurt you. Then protect red's honesty from flakiness: a flaky check failing and passing without code change trains the team in blind rerunning and ignoring real failure, a trust cancer. Treat it as a product bug: isolate its cause in timing, ordering, network and shared data, fix it or quarantine it temporarily with documented follow-up and deadline, and do not make rerunning a ritual. Measure your checks' failure rate and time; a reliable fast workflow is what makes branch protection acceptable instead of a burden the team circumvents at first release pressure.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `permissions:
  contents: read
jobs:
  deploy-preview:
    runs-on: ubuntu-latest
    environment: preview
    steps:
      - uses: actions/checkout@v4
      - name: Deploy preview
        env:
          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}
        run: ./scripts/deploy-preview.sh`,
          explanation: {
            ar: "صلاحية قراءة افتراضية وبيئة محمية وسر محقون في خطوته فقط من الإعدادات لا مكتوب في الملف، فلا يظهر في الشيفرة ولا السجلات.",
            en: "Default read permission, a protected environment and a secret injected only into its step from settings, not written in the file, so it appears in neither code nor logs.",
          },
          expectedOutput:
            "The preview job waits for environment approval if configured, and logs show the token masked as ***.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سير العمل شيفرة بصلاحيات فراجع تغييره كإنتاج",
            en: "Security: a workflow is code with permissions, review its change as production",
          },
          body: {
            ar: "تعديل ملف سير عمل قد يسرّب أسرارًا أو ينفذ شيفرة غريبة بصلاحياتك. احمِ مجلد سير العمل بمالكي شيفرة، وراجع كل تغيير فيه بعين أمنية، وثبّت إصدارات الإجراءات الخارجية.",
            en: "Modifying a workflow file can leak secrets or execute foreign code with your permissions. Protect the workflow folder with code owners, review every change there with a security eye, and pin external action versions.",
          },
        },
      },
      {
        title: {
          ar: "بلا مفاتيح طويلة العمر: `OIDC` والمخرجات (`Artifacts`) ومهلة المهمة",
          en: "No long-lived keys: OIDC, artifacts and job timeouts",
        },
        paragraphs: {
          ar: [
            "أخطر سر في سير عمل النشر هو مفتاح سحابي طويل العمر مخزّن في أسرار المستودع: إن تسرّب من سجل أو إجراء مخترق بقي صالحًا حتى تكتشفه وتدوّره يدويًا. البديل الحديث هو الاتحاد عبر `OIDC` (`OpenID Connect`): تمنح مهمة النشر وحدها صلاحية طلب رمز هوية (`id-token: write`)، فيصدر `GitHub` رمزًا موقّعًا قصير العمر يثبت أن هذا التشغيل من مستودعك وفرعك وبيئتك بعينها، وتثق به السحابة عبر سياسة ثقة (`Trust Policy`) مضيّقة على تلك الشروط فتمنح اعتمادًا مؤقتًا ينتهي بانتهاء المهمة. لا مفتاح مخزّنًا أصلًا فلا شيء يتسرّب، والشرط الحاسم تضييق سياسة الثقة: مستودع واحد وبيئة إنتاج واحدة وفرع رئيسي، لا أي مستودع في المنظمة. اجمعه مع حماية البيئة بموافقة نشر، فيصبح النشر الإنتاجي موافقة بشرية واعتمادًا مؤقتًا معًا.",
            "ومفهومان عمليان يكملان الصورة. المخرجات (`Artifacts`) ملفات تنتجها مهمة — بناء جاهز أو تقرير اختبار أو لقطات فشل — تُرفع لتستهلكها مهمة لاحقة أو تنزّلها أنت من صفحة التشغيل، مع مدة احتفاظ (`retention-days`) حتى لا تتكدس؛ وهي غير التخزين المؤقت (`Cache`) الذي يعيد استخدام تبعيات لتسريع التشغيل التالي، فالمخرج نتيجة تريدها والتخزين سرعة تريدها. ومهلة المهمة (`timeout-minutes`) سقف زمني يقتل مهمة علقت في شبكة أو اختبار لا ينتهي، بدل حرق دقائق مدفوعة وانتظار فريق كامل حتى المهلة الافتراضية الطويلة. اضبط المهلة فوق زمن مهمتك الطبيعي بهامش معقول، وراجعها حين ينمو المشروع حتى لا تقتل بناءً شرعيًا بطيئًا.",
          ],
          en: [
            "The most dangerous secret in a deploy workflow is a long-lived cloud key stored in repository secrets: if it leaks from a log or a compromised action it stays valid until you discover and rotate it manually. The modern alternative is federation via OIDC (OpenID Connect): you grant the deploy job alone permission to request an identity token (id-token: write), GitHub issues a short-lived signed token proving this run is from your exact repository, branch and environment, and the cloud trusts it through a trust policy narrowed to those conditions, granting temporary credentials that expire with the job. No stored key exists, so nothing can leak, and the decisive condition is narrowing the trust policy: one repository, one production environment, the main branch—not any repository in the organization. Combine it with environment protection requiring deploy approval, and production deployment becomes human approval plus temporary credentials together.",
            "Two practical concepts complete the picture. Artifacts are files a job produces—a ready build, a test report, failure screenshots—uploaded for a later job to consume or for you to download from the run page, with a retention period (retention-days) so they do not pile up; they differ from cache, which reuses dependencies to speed the next run, for an artifact is a result you want and cache is speed you want. A job timeout (timeout-minutes) is a time ceiling killing a job hung on network or a never-ending test, instead of burning paid minutes and a whole team's waiting until the long default timeout. Set the timeout above your job's normal duration with reasonable margin, and review it as the project grows so it does not kill a legitimate slow build.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `jobs:
  build:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - uses: actions/upload-artifact@v4
        with:
          name: web-build
          path: dist
          retention-days: 7
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: production
    permissions:
      contents: read
      id-token: write
    steps:
      - uses: actions/download-artifact@v4
        with:
          name: web-build
          path: dist
      - name: Exchange the OIDC token for short-lived cloud credentials
        run: ./scripts/cloud-login-oidc.sh
      - run: ./scripts/deploy.sh dist`,
          explanation: {
            ar: "(1) مهمة `build` تبني مرة واحدة فقط، فما يُختبر هو ما يُنشر حرفيًا لا إعادة بناء قد تختلف. (2) `timeout-minutes: 10` يقتل بناءً معلقًا بعد عشر دقائق بدل حرق الدقائق. (3) `upload-artifact` يرفع مجلد `dist` مخرجًا مسمى `web-build` يبقى سبعة أيام ثم يحذف تلقائيًا. (4) `needs: build` يجعل النشر ينتظر نجاح البناء، فلا نشر لبناء فاشل. (5) `environment: production` يربط المهمة ببيئة محمية قد تشترط موافقة بشرية قبل بدئها. (6) `id-token: write` في هذه المهمة وحدها يسمح بطلب رمز هوية `OIDC`، وبقية المهام بلا هذه الصلاحية. (7) `download-artifact` ينزّل البناء نفسه الذي رفعته مهمة البناء. (8) سكربت الدخول يستبدل رمز الهوية باعتماد سحابي مؤقت عبر سياسة ثقة مضيّقة على مستودعك وبيئتك — في مشروع حقيقي يكون هذا عادة إجراء مزود السحابة الرسمي. (9) النشر يستخدم الاعتماد المؤقت الذي ينتهي بانتهاء المهمة، فلا مفتاح طويل العمر في الأسرار أصلًا.",
            en: "(1) The build job builds exactly once, so what is tested is literally what deploys, not a rebuild that might differ. (2) timeout-minutes: 10 kills a hung build after ten minutes instead of burning minutes. (3) upload-artifact uploads the dist folder as a named artifact web-build kept seven days then auto-deleted. (4) needs: build makes deployment wait for build success, so no failed build deploys. (5) environment: production binds the job to a protected environment that may require human approval before it starts. (6) id-token: write on this job alone allows requesting an OIDC identity token; other jobs lack this permission. (7) download-artifact downloads the same build the build job uploaded. (8) The login script exchanges the identity token for temporary cloud credentials via a trust policy narrowed to your repository and environment—in a real project this is usually the cloud provider's official action. (9) Deployment uses the temporary credentials expiring with the job, so no long-lived key sits in secrets at all.",
          },
          expectedOutput:
            "The build job uploads artifact 'web-build'; the deploy job waits for production environment approval, exchanges its OIDC token for temporary credentials, and deploys the downloaded dist folder.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سياسة ثقة واسعة تلغي فائدة `OIDC` كلها",
            en: "Security: a broad trust policy cancels the whole benefit of OIDC",
          },
          body: {
            ar: "إن وثقت السحابة بأي مستودع أو أي فرع، صار رمز الهوية مفتاحًا مفتوحًا لمن يشغّل سير عمل في أي مكان. ضيّق الثقة على المستودع والبيئة والفرع، وراجعها عند كل تغيير في أسماء المستودعات أو المنظمات.",
            en: "If the cloud trusts any repository or any branch, the identity token becomes an open key for whoever runs a workflow anywhere. Narrow trust to repository, environment and branch, and review it whenever repository or organization names change.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فحص متقلب يعاد تشغيله حتى يخضر بلا علاج",
          en: "A flaky check rerun until green with no cure",
        },
        body: {
          ar: "إعادة التشغيل العمياء تدرّب الفريق على تجاهل الأحمر الحقيقي وتخفي خلل توقيت أو ترتيب سيظهر في الإنتاج. عالج السبب أو اعزل بمتابعة ومهلة موثقة، وقِس معدل التقلب كخلل.",
          en: "Blind rerunning trains the team to ignore real red and hides a timing or ordering bug that will appear in production. Cure the cause or quarantine with documented follow-up and deadline, and measure flakiness rate as a bug.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "سر مكتوب في ملف سير العمل أو مطبوع للتنقيح",
          en: "A secret written in the workflow file or printed for debugging",
        },
        body: {
          ar: "الملف في التاريخ والسجل محفوظ ومنسوخ؛ سر يظهر فيهما مكشوف ولو حذفته لاحقًا. الأسرار في الإعدادات والبيئات المحمية فقط، ولا تطبع أبدًا ولو مقسمة أو مرمزة هربًا من الحجب.",
          en: "The file is in history and the log is preserved and copied; a secret appearing in either is exposed even if later deleted. Secrets live only in settings and protected environments, never printed even split or encoded to escape masking.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "سير عمل بطيء شامل على كل طلب صغير",
          en: "A slow comprehensive workflow on every small request",
        },
        body: {
          ar: "ساعة انتظار لكل طلب تدفع الفريق لتجاوز الفحوص أو تضخيم الطلبات هربًا من الانتظار. فحوص حاسمة سريعة على الطلبات وثقيلة شاملة على الرئيسي أو ليلًا، مع تخزين ومصفوفة محسوبة الكلفة.",
          en: "An hour's wait per request pushes the team to bypass checks or bloat requests escaping waiting. Fast decisive checks on requests and heavy comprehensive ones on main or nightly, with caching and cost-calculated matrix.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سير عمل بناء واختبار مطلوب على الرئيسي",
          en: "Exercise 1: a required build-and-test workflow on main",
        },
        prompt: {
          ar: "أضف لمستودع تجريبي سير عمل يعمل على طلبات السحب بتنسيق وبناء واختبار وصلاحية قراءة وإلغاء نسخ ميتة، واربط فحصه بحماية الرئيسي مطلوبًا، وأثبت أن طلبًا كاسرًا لا يدمج.",
          en: "Add to a practice repository a workflow running on pull requests with lint, build and test, read permission and dead-version cancellation, bind its check to main protection as required, and prove a breaking request cannot merge.",
        },
        requirements: {
          ar: [
            "أوامر سير العمل هي أوامر المشروع المحلية نفسها وإصدارات مثبتة.",
            "اسم فحص ثابت موثق وكيفية تشغيله محليًا مكتوبة في المستودع.",
            "طلب كاسر اختبار أظهر أحمر ومنع الدمج فعليًا لا نظريًا.",
          ],
          en: [
            "Workflow commands are the project's own local commands with pinned versions.",
            "A stable check name documented with how to run it locally written in the repository.",
            "A test-breaking request showed red and actually prevented merging, not theoretically.",
          ],
        },
        hint: {
          ar: "ابدأ بمهمة واحدة حاسمة؛ تعدد المهام والمصفوفات تحسين لاحق بعد أن يصبح الأخضر الواحد موثوقًا وسريعًا.",
          en: "Start with one decisive job; multiple jobs and matrices are later refinement after the single green becomes trusted and fast.",
        },
        solution: {
          language: "bash",
          code: `mkdir -p .github/workflows
cat > .github/workflows/ci.yml << 'YAML'
name: CI
on: [pull_request]
permissions:
  contents: read
jobs:
  build-test:
    name: build and test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run build
      - run: npm test
YAML
git switch -c ci/add-workflow
git add .github/workflows/ci.yml
git commit -m "ci: add build and test workflow"
git push -u origin ci/add-workflow
gh pr create --fill
gh pr checks --watch`,
          explanation: {
            ar: "سير عمل صغير بأوامر المشروع وصلاحية قراءة واسم فحص ثابت؛ ربطه بحماية الرئيسي بعد أول نجاح يجعل الأحمر مانع دمج فعليًا لا اقتراحًا.",
            en: "A small workflow with project commands, read permission and stable check name; binding it to main protection after first success makes red an actual merge blocker, not a suggestion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تسريع سير عمل بطيء بقياس قبل وبعد",
          en: "Exercise 2: speeding a slow workflow with before/after measurement",
        },
        prompt: {
          ar: "قس زمن سير عمل قائم وحدد أبطأ خطواته من السجل، ثم طبّق تخزين تبعيات أو توازي مهام أو نقل فحص ثقيل لجدولة، وأعد القياس ووثق العائد والكلفة.",
          en: "Measure an existing workflow's time and identify its slowest steps from the log, then apply dependency caching or job parallelism or move a heavy check to scheduling, remeasure and document return and cost.",
        },
        requirements: {
          ar: [
            "قياس قبل وبعد بأرقام من تشغيلات حقيقية لا انطباع.",
            "مفتاح تخزين صادق مشتق من ملف القفل إن استخدمت التخزين.",
            "لم يفقد الأخضر صدقه: لا حذف اختبارات ولا تجاهل فشل بحجة السرعة.",
          ],
          en: [
            "Before/after measurement with numbers from real runs, not impression.",
            "An honest cache key derived from the lockfile if you used caching.",
            "Green lost no honesty: no deleting tests or ignoring failure for speed.",
          ],
        },
        hint: {
          ar: "أبطأ خطوة أولًا؛ تحسين خطوة سريعة أصلًا تجميل، بينما دقيقة التثبيت المتكررة أو التسلسل بلا حاجة ضريبة يومية حقيقية.",
          en: "Slowest step first; optimizing an already fast step is cosmetics, while repeated installation minutes or needless sequencing is a real daily tax.",
        },
        solution: {
          language: "bash",
          code: `gh run list --workflow CI --limit 5
gh run view RUN-ID --log | head -100
# حدد أبطأ خطوة، ثم فعّل ذاكرة setup-node
# وانقل الحزمة البطيئة لجدول ليلي.
git switch -c ci/speed-up
git add .github/workflows/ci.yml
git commit -m "ci: cache dependencies and schedule slow suite"
git push -u origin ci/speed-up
gh pr create --fill
gh pr checks --watch`,
          explanation: {
            ar: "القياس من سجلات حقيقية وجه التحسين لأبطأ خطوة، والتخزين الصادق والجدولة الثقيلة قصّا الانتظار دون إفراغ الأخضر من معناه.",
            en: "Measurement from real logs directed optimization to the slowest step, and honest caching plus scheduling the heavy suite cut waiting without emptying green of meaning.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التكامل المستمر دمج بجرعات صغيرة وفحص آلي في بيئة نظيفة، فيظهر الكسر بعد دقائق من سببه لا عند الإصدار.",
      "سير العمل `YAML` بمشغلات ومهام على آلات نظيفة وخطوات أوامر مشروعك نفسها، وسجله أول معلم عند الفشل.",
      "السرعة بالتخزين الصادق المفتاح والمصفوفة المحسوبة والتوازي، وفحوص ثقيلة على الرئيسي أو ليلًا لا على كل طلب.",
      "الأسرار في الإعدادات والبيئات المحمية فقط وصلاحيات أقل، وطلبات الـ`Fork` بلا أسرار نعمة لا باب تفتحه بلا تصميم.",
      "فحوص مطلوبة بأسماء ثابتة في حماية الفرع، ومتقلبها يعالج كخلل لا يعاد تشغيله حتى يخضر.",
    ],
    takeawaysEn: [
      "Continuous integration is merging in small doses with automatic checking in a clean environment, so breakage appears minutes after its cause, not at release.",
      "A workflow is YAML with triggers, jobs on clean runners and steps of your project's own commands, and its log is the first teacher on failure.",
      "Speed comes from honest-key caching, calculated matrix and parallelism, with heavy checks on main or nightly, not every request.",
      "Secrets live only in settings and protected environments with least privilege, and fork requests without secrets are a blessing, not a door to open undesigned.",
      "Required checks with stable names in branch protection, and flaky ones treated as bugs, not rerun until green.",
    ],
    glossary: [
      {
        term: "Continuous Integration",
        definition: {
          ar: "تكامل مستمر: دمج متكرر بجرعات صغيرة مع بناء واختبار آليين لكل اقتراح في بيئة نظيفة.",
          en: "Continuous integration: frequent merging in small doses with automatic build and test of every proposal in a clean environment.",
        },
      },
      {
        term: "Workflow",
        definition: {
          ar: "سير عمل: ملف `YAML` في المستودع يعرّف مشغلات الأتمتة ومهامها وخطواتها في `GitHub Actions`.",
          en: "A workflow: a YAML file in the repository defining automation triggers, jobs and steps in GitHub Actions.",
        },
      },
      {
        term: "Runner",
        definition: {
          ar: "آلة تشغيل افتراضية نظيفة تنفذ مهمة سير عمل ثم تختفي، فلا تعتمد على حالة جهاز مطور.",
          en: "A clean virtual machine executing a workflow job then disappearing, so it never depends on a developer machine's state.",
        },
      },
      {
        term: "Required Status Check",
        definition: {
          ar: "فحص حالة مطلوب: فحص آلي تشترط حماية الفرع نجاحه قبل السماح بدمج طلب السحب.",
          en: "A required status check: an automatic check branch protection requires to pass before allowing a pull request merge.",
        },
      },
      {
        term: "Flaky Check",
        definition: {
          ar: "فحص متقلب: يفشل وينجح دون تغيير شيفرة، فيقوض ثقة الفريق بالأحمر والأخضر معًا.",
          en: "A flaky check: failing and passing without code change, undermining team trust in both red and green.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-github-actions-ci-demo.js
// يحاكي رسم وظائف CI: وظائف متوازية، اعتماديات needs،
// إصابات ذاكرة، وبوابة فحص مطلوب للدمج.

const jobs = [
  { name: "lint", needs: [], seconds: 40 },
  { name: "build", needs: [], seconds: 90 },
  { name: "test", needs: ["build"], seconds: 120 },
  { name: "security", needs: [], seconds: 60 },
];

function schedule(jobs) {
  const done = new Map();
  let time = 0;
  const pending = new Set(jobs.map((j) => j.name));
  while (pending.size > 0) {
    const ready = jobs.filter(
      (j) => pending.has(j.name) && j.needs.every((n) => done.has(n))
    );
    if (ready.length === 0) throw new Error("cycle in job graph");
    const batchTime = Math.max(...ready.map((j) => j.seconds));
    for (const j of ready) {
      done.set(j.name, time + j.seconds);
      pending.delete(j.name);
      console.log("t=" + time + "s start " + j.name + " (needs: " + (j.needs.join(",") || "none") + ")");
    }
    time += batchTime;
  }
  return time;
}

const total = schedule(jobs);
const serial = jobs.reduce((s, j) => s + j.seconds, 0);
console.log("Parallel DAG wall time: " + total + "s vs serial " + serial + "s");

// ذاكرة: مفتاح من تجزئة ملف القفل؛ إصابة فقط عند عدم التغير.
function cacheResult(lockHash, storedHash) {
  return lockHash === storedHash ? "cache HIT, install skipped" : "cache MISS, install and store";
}
console.log(cacheResult("lock-abc", "lock-abc"));
console.log(cacheResult("lock-def", "lock-abc"));

// بوابة فحوص مطلوبة.
const checks = { lint: "pass", build: "pass", test: "fail", security: "pass" };
const required = ["lint", "build", "test"];
const blocked = required.filter((name) => checks[name] !== "pass");
console.log(blocked.length ? "Merge BLOCKED by: " + blocked.join(", ") : "Merge allowed: required checks green");
console.log("Lesson: green must be fast, honest and required to mean anything.");`,
    quiz: [
      {
        questionAr:
          "طلب سحب أخضر محليًا عند صاحبه لكن سير العمل أحمر في خطوة البناء. ما الموقف والخطوة الأولى؟",
        questionEn:
          "A pull request is green locally for its author but the workflow is red at the build step. What is the stance and first step?",
        optionsAr: [
          "الأخضر المحلي يكفي؛ ادمج وتجاهل الآلة",
          "أعد تشغيل سير العمل حتى يخضر",
          "احذف خطوة البناء من سير العمل",
          "بيئة الآلة النظيفة هي الحكم؛ اقرأ سجل الخطوة الحمراء وقارن الإصدارات والملفات غير الملتزمة التي اعتمد عليها المحلي دون علم",
        ],
        optionsEn: [
          "Local green suffices; merge and ignore the runner",
          "Rerun the workflow until green",
          "Delete the build step from the workflow",
          "The clean runner environment is the judge; read the red step's log and compare versions and uncommitted files the local setup unknowingly depended on",
        ],
        answer: 3,
        explanationAr:
          "قيمة التكامل المستمر بيئة محايدة قابلة لإعادة الإنتاج؛ اختلافها عن جهازك معلومة تشخيص لا إزعاج يتجاوز.",
        explanationEn:
          "CI's value is a neutral reproducible environment; its difference from your machine is diagnostic information, not an annoyance to bypass.",
      },
      {
        questionAr:
          "فحص يفشل مرة من كل خمس بلا تغيير شيفرة، والفريق يعيد تشغيله حتى يخضر. ما الحكم والعلاج؟",
        questionEn:
          "A check fails once in five with no code change, and the team reruns it until green. What is the judgment and cure?",
        optionsAr: [
          "فحص متقلب يقوض ثقة الأحمر والأخضر؛ عالجه كخلل بعزل سبب التوقيت أو الترتيب أو الشبكة وإصلاحه أو عزله بمتابعة ومهلة",
          "سلوك طبيعي لكل الفحوص؛ استمر في إعادة التشغيل",
          "احذف الفحص فورًا بلا متابعة",
          "اجعله غير مطلوب وانس أمره",
        ],
        optionsEn: [
          "A flaky check undermining trust in red and green; treat it as a bug by isolating timing, ordering or network cause and fixing or quarantining with follow-up and deadline",
          "Normal behavior for all checks; keep rerunning",
          "Delete the check immediately with no follow-up",
          "Make it non-required and forget it",
        ],
        answer: 0,
        explanationAr:
          "التقلب سرطان ثقة يدرّب على تجاهل فشل حقيقي؛ علاجه تشخيص وإصلاح موثق لا طقس إعادة تشغيل.",
        explanationEn:
          "Flakiness is a trust cancer training people to ignore real failure; its cure is diagnosis and documented fixing, not a rerun ritual.",
      },
      {
        questionAr:
          "طلب سحب من `Fork` يحتاج فحصه سر نشر، ويقترح مطور كتابة السر في ملف سير العمل. ما الصواب؟",
        questionEn:
          "A fork pull request's check needs a deploy secret, and a developer proposes writing the secret in the workflow file. What is correct?",
        optionsAr: [
          "اكتبه فالملف داخل المستودع آمن",
          "السر لا يكتب في ملف ولا يصل طلبات الـ`Fork` افتراضيًا حماية من شيفرة غريبة؛ صمم فحصًا بلا سر أو مراجعة يدوية قبل تشغيل حساس ببيئة محمية",
          "اطبع السر في السجل ليتأكد الفريق",
          "امنح الـ`Fork` صلاحية كتابة كاملة",
        ],
        optionsEn: [
          "Write it; a file inside the repository is safe",
          "A secret is never written in a file and fork requests do not reach secrets by default, protecting from foreign code; design a secretless check or manual review before sensitive running in a protected environment",
          "Print the secret in the log so the team can verify",
          "Grant the fork full write permission",
        ],
        answer: 1,
        explanationAr:
          "الأسرار في الإعدادات والبيئات المحمية فقط، وحجبها عن شيفرة غريبة تصميم أمني لا قصور يلتف حوله.",
        explanationEn:
          "Secrets live only in settings and protected environments, and withholding them from foreign code is security design, not a limitation to circumvent.",
      },
      {
        questionAr:
          "سير عمل يستغرق ساعة على كل طلب صغير والفريق بدأ يتجاوز فحوصه. ما إعادة التصميم الأسلم؟",
        questionEn:
          "A workflow takes an hour on every small request and the team started bypassing its checks. What is the soundest redesign?",
        optionsAr: [
          "إلغاء التكامل المستمر كله",
          "جعل كل الفحوص غير مطلوبة",
          "فحوص حاسمة سريعة مطلوبة على الطلبات، وثقيلة شاملة على الرئيسي أو مجدولة، مع تخزين صادق وتوازي ومصفوفة محسوبة، دون إفراغ الأخضر من صدقه",
          "مضاعفة المصفوفة لكل الأنظمة والإصدارات",
        ],
        optionsEn: [
          "Cancel continuous integration entirely",
          "Make all checks non-required",
          "Fast decisive required checks on requests, heavy comprehensive ones on main or scheduled, with honest caching, parallelism and calculated matrix, without emptying green of honesty",
          "Double the matrix across all systems and versions",
        ],
        answer: 2,
        explanationAr:
          "بطء التغذية يقتل الالتزام؛ تقسيم الفحوص بحسب حسمها وكلفتها يحفظ السرعة والصدق معًا بدل تجاوز أو إلغاء.",
        explanationEn:
          "Slow feedback kills adherence; splitting checks by decisiveness and cost preserves speed and honesty together instead of bypassing or cancelling.",
      },
    ],
  },
  {
    slug: "git-issues-projects-releases",
    titleAr:
      "القضايا (`Issues`) والمشاريع (`Projects`) والإصدارات (`Releases`): القوالب والوسوم واللوحات والمعالم والوسوم الدلالية وسجل التغييرات",
    titleEn:
      "Issues, Projects and releases: templates, labels, boards, milestones, semantic versioning and changelogs",
    summaryAr:
      "الدرس السادس من الوحدة الثانية في دورة `Git` و`GitHub` ضمن المسار الموجّه، بعد التكامل المستمر: صار تغييرك يفحص آليًا ويدمج بمراجعة، والآن تنظم العمل حول الشيفرة نفسها — من أين تأتي المهام، وكيف ترى الفريق تقدمها، وكيف تصل للمستخدمين إصدارًا موثقًا. القضايا (`Issues`) وحدة تتبع العمل والخلل والاقتراح، وقوالبها (`Templates`) ووسومها (`Labels`) تحول بلاغات غامضة إلى معلومات قابلة للتنفيذ والفرز. لوحات المشاريع (`Projects`) تنظم القضايا وطلبات السحب في أعمدة وحالات وحقول مخصصة تري الفريق أين يقف العمل وأين يختنق، والمعالم (`Milestones`) تجمع عملًا نحو هدف بتاريخ كإصدار قادم. ثم الإصدارات (`Releases`) بوسوم `Git` (`Tags`) التي تثبت نقطة تاريخ بعينها، والترقيم الدلالي (`Semantic Versioning`) الذي يعد المستخدم بمعنى كل زيادة رقم، وسجل التغييرات (`Changelog`) الذي يترجم التزامات المطورين إلى قيمة يفهمها من يستخدم المنتج. الهدف دورة عمل كاملة: قضية واضحة، لوحة صادقة، إصدار موثق يمكن التراجع إليه والثقة به.",
    summaryEn:
      "The sixth lesson of Unit 2 in the Git and GitHub course within the guided path, after continuous integration: your change is checked automatically and merged with review, and now you organize the work around the code itself—where tasks come from, how the team sees their progress, and how they reach users as a documented release. Issues are the tracking unit for work, bugs and proposals, and their templates and labels turn vague reports into actionable, triageable information. Project boards organize issues and pull requests into columns, statuses and custom fields showing the team where work stands and where it chokes, and milestones gather work toward a dated goal like an upcoming release. Then releases with Git tags pinning a specific history point, semantic versioning promising users the meaning of each number increase, and the changelog translating developer commits into value product users understand. The goal is a complete work cycle: a clear issue, an honest board, a documented release that can be rolled back to and trusted.",
    duration: "135 دقيقة",
    source:
      "https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues",
    prerequisitesAr: [
      "موضع الدرس في المسار الموجّه: سادس دروس الوحدة الثانية، بعد طلبات السحب والتكامل المستمر؛ نفترض أنك تربط طلبًا بقضية وتدمج بفحوص خضراء دون إعادة شرح.",
      "وسوم `Git` الأساسية من الوحدة الأولى أو معرفة أن الوسم اسم ثابت يشير لالتزام بعينه، وسنبني عليها إصدارات موثقة.",
      "لا أدوات إدارة خارجية مطلوبة؛ كل شيء داخل `GitHub` حتى يبقى العمل والشيفرة في مكان واحد قابل للربط.",
    ],
    prerequisitesEn: [
      "Lesson placement in the guided path: the sixth lesson of Unit 2, after pull requests and continuous integration; we assume you link a request to an issue and merge with green checks without reteaching.",
      "Basic Git tags from Unit 1 or knowing a tag is a fixed name pointing at a specific commit, on which we build documented releases.",
      "No external management tools required; everything inside GitHub so work and code stay in one linkable place.",
    ],
    objectivesAr: [
      "كتابة قضية قابلة للتنفيذ: عنوان نتيجة وسياق وخطوات إعادة إنتاج ومتوقع وفعلي وبيئة، بقوالب تفرض ذلك على كل بلاغ.",
      "تصميم وسوم (`Labels`) قليلة واضحة المحاور للفرز والأولوية والنوع، دون تضخم يجعلها ضجيجًا لا نظامًا.",
      "تنظيم لوحة مشاريع (`Projects`) بحالات وحقول تعكس سير عمل فريقك الحقيقي وتكشف الاختناق، وربطها بالقضايا والطلبات آليًا.",
      "استخدام المعالم (`Milestones`) لتجميع عمل إصدار بهدف وتاريخ وتتبع اكتماله دون وعود زائفة.",
      "نشر إصدار بوسم وترقيم دلالي (`SemVer`) وسجل تغييرات يترجم الالتزامات لقيمة مستخدم، مع أصول وملاحظات تراجع.",
    ],
    objectivesEn: [
      "Write an actionable issue: outcome title, context, reproduction steps, expected and actual, and environment, with templates enforcing that on every report.",
      "Design few clear-axis labels for triage, priority and type, without bloat making them noise not a system.",
      "Organize a Projects board with statuses and fields reflecting your team's real workflow and revealing choking, linked automatically to issues and requests.",
      "Use milestones to gather release work with a goal and date and track its completion without false promises.",
      "Publish a release with a tag, semantic versioning and a changelog translating commits into user value, with assets and rollback notes.",
    ],
    explanationAr: [
      "القضية الجيدة وحدة عمل قابلة للتنفيذ لا صرخة في فراغ. عنوانها نتيجة أو خلل محدد لا «مشكلة في الدخول»، وجسمها سياق وخطوات إعادة إنتاج مرقمة يتبعها غريب فيصل للخلل نفسه، ومتوقع مقابل فعلي، وبيئة وإصدار، وأدلة من سجلات أو لقطات منقحة من الأسرار. قوالب القضايا (`Issue Templates`) بصيغة نماذج منظمة تفرض هذه الحقول على كل بلاغ خلل أو اقتراح ميزة، فتقل جولات الأسئلة ويبدأ الفرز من معلومة كاملة. واربط القضية بطلب سحبها بصيغة إغلاق عند الدمج، فيتصل لماذا العمل بماذا تغير وكيف اختبر في سلسلة واحدة يقرأها القادم الجديد. القضية أيضًا مكان قرار: نقاشها يوثق بدائل رفضت وأسبابها، فلا يعاد فتح قرار محسوم كل ربع سنة بلا ذاكرة. **القضية الغامضة تستهلك وقت فريق كامل في التخمين؛ القضية الواضحة تحترم وقت من سيعمل عليها.**",
      "الوسوم (`Labels`) نظام فرز لا زخرفة ملونة. صمم محاور قليلة متعامدة: نوع العمل (خلل، ميزة، توثيق، صيانة)، وحالته أو أولويته (عاجل، يحتاج معلومات، جاهز)، وربما منطقة المنتج (دفع، واجهة، منصة). كل وسم يجب أن يجيب سؤال فرز أو يطلق فعلًا؛ وسم لا يغير قرارًا ضجيج يحذف. احذر تضخم الوسوم حتى تصبح قائمة لا يفهمها إلا منشئها، ووثق معانيها واتفق على من يضع أولوية عاجل حتى لا يصبح كل شيء عاجلًا فلا شيء عاجل. الفرز الدوري (`Triage`) طقس فريق: قضايا جديدة تقرأ وتوسم وتعين أو ترفض بتعليل محترم وتغلق مكرراتها بربط أصلها. مستودع قضاياه مقبرة بلاغات بلا رد يدرّب مستخدميه على الصمت، ومستودع يفرز بانتظام ولو بالرفض المعلل يبني ثقة ومجتمعًا.",
      "لوحات المشاريع (`Projects`) مرآة سير العمل لا لوحة إعلانات. أعمدتها أو حالاتها تعكس مراحل حقيقية يمر بها العمل — قيد الانتظار، جاهز، قيد التنفيذ، قيد المراجعة، منجز — وحقولها المخصصة أولوية وتقدير ومالك وموعد، وكل بطاقة قضية أو طلب سحب حي يتحدث بحالته الفعلية لا نسخة يدوية تتيبس. قيمتها كشف الاختناق: عمود مراجعة ممتلئ دائمًا يقول إن المراجعة عنق زجاجة لا إن الفريق كسول، وعمل قيد تنفيذ كثير لكل شخص يقول إن التبديل يلتهم الإنتاج. حدد عملًا قيد التنفيذ (`WIP Limit`) ضمنيًا أو صريحًا وادفع الموجود للإنجاز قبل سحب جديد. أتمت انتقالات البطاقات عند فتح طلب أو دمجه أو إغلاق قضية، فلوحة تحتاج تحديثًا يدويًا بعد كل خطوة ستصبح كذبة مهذبة خلال أسبوعين. والمعالم (`Milestones`) تجمع قضايا إصدار أو هدف بتاريخ ونسبة اكتمال، مفيدة لتخطيط نطاق إصدار وقطع ما لا يلزم منه، بشرط ألا تتحول وعد تاريخ مقدس يضحي بالجودة؛ المَعلم أداة نطاق وشفافية لا سوط.",
      "الإصدار لحظة تحويل تاريخ شيفرة إلى منتج يثق به مستخدم. وسم `Git` (`Tag`) اسم ثابت يشير لالتزام بعينه — وسم معلّق (`Annotated Tag`) برسالة وبيانات أفضل للإصدارات — فلا يتحرك كما تتحرك الفروع، وبه تعرف بدقة ما شحن وتستطيع التراجع إليه وإعادة بنائه. الترقيم الدلالي (`Semantic Versioning`) عقد معنى: زيادة رئيسي (`MAJOR`) لكسر توافق، وفرعي (`MINOR`) لميزة متوافقة، وتصحيحي (`PATCH`) لإصلاح متوافق، فالمستخدم يقرر الترقية بثقة من الرقم وحده. كسر العقد برقم فرعي يخفي كسرًا يدمر ثقة أسرع من أي خلل. وسجل التغييرات (`Changelog`) ترجمة لا نسخ سجل التزامات: مجموعات مضافة ومغيرة ومصلحة ومهملة ومزالة بلغة قيمة للمستخدم وروابط قضايا وطلبات، وملاحظات ترقية وتراجع عند الحاجة. إصدار موثق بهذا الشكل يجعل الدعم والتحقيق والتراجع ممكنين، وإصدار صامت يجعل كل حادث لغزًا أثريًا.",
    ],
    explanationEn: [
      "A good issue is an actionable work unit, not a scream into void. Its title is a specific outcome or bug, not 'login problem', and its body context, numbered reproduction steps a stranger follows to reach the same bug, expected versus actual, environment and version, and evidence from logs or screenshots scrubbed of secrets. Issue templates as structured forms enforce these fields on every bug report or feature proposal, so question rounds shrink and triage starts from complete information. Link the issue to its pull request with closing-on-merge syntax, connecting why the work exists with what changed and how it was tested in one chain a newcomer reads. An issue is also a decision place: its discussion documents rejected alternatives and their reasons, so a settled decision is not reopened every quarter without memory. **A vague issue consumes a whole team's time in guessing; a clear issue respects the time of whoever will work on it.**",
      "Labels are a triage system, not colored decoration. Design few orthogonal axes: work type (bug, feature, documentation, maintenance), its state or priority (urgent, needs information, ready), and perhaps product area (payments, UI, platform). Every label must answer a triage question or trigger an action; a label changing no decision is noise to delete. Beware label bloat until the list is understood only by its creator, document their meanings and agree who sets urgent priority so not everything becomes urgent and thus nothing is. Periodic triage is a team ritual: new issues read, labeled, assigned or rejected with respectful reasoning, duplicates closed linking their original. A repository whose issues are a graveyard of unanswered reports trains its users into silence; a repository triaging regularly, even with reasoned rejection, builds trust and community.",
      "Project boards are a workflow mirror, not a billboard. Their columns or statuses reflect real stages work passes—backlog, ready, in progress, in review, done—and custom fields priority, estimate, owner and due date, each card a live issue or pull request updating by its actual state, not a manual copy that stiffens. Their value is revealing choking: a perpetually full review column says review is the bottleneck, not that the team is lazy, and much work in progress per person says switching devours production. Set a work-in-progress limit implicitly or explicitly and push existing work to completion before pulling new. Automate card transitions when a request opens or merges or an issue closes, for a board needing manual updating after every step becomes a polite lie within two weeks. Milestones gather release or goal issues with a date and completion percentage, useful for planning release scope and cutting what it does not need, provided they do not become a sacred date promise sacrificing quality; a milestone is a scope and transparency tool, not a whip.",
      "A release is the moment code history becomes a product a user trusts. A Git tag is a fixed name pointing at a specific commit—an annotated tag with message and metadata is better for releases—not moving as branches move, so you know exactly what shipped and can roll back to it and rebuild it. Semantic versioning is a meaning contract: major increase for breaking compatibility, minor for a compatible feature, patch for a compatible fix, so users decide upgrading confidently from the number alone. Breaking the contract with a minor number hiding a break destroys trust faster than any bug. The changelog is translation, not copying the commit log: groups of added, changed, fixed, deprecated and removed in user-value language with issue and request links, and upgrade and rollback notes when needed. A release documented this way makes support, investigation and rollback possible; a silent release makes every incident an archaeological riddle.",
    ],
    sections: [
      {
        title: {
          ar: "قضية قابلة للتنفيذ وقالب يفرض وضوحها",
          en: "An actionable issue and a template enforcing its clarity",
        },
        paragraphs: {
          ar: [
            "اكتب قالب خلل بحقول إلزامية: ماذا حدث، خطوات إعادة إنتاج مرقمة، متوقع وفعلي، إصدار وبيئة، وسجلات منقحة. وقالب ميزة بحقول مشكلة المستخدم قبل الحل المقترح، حتى لا تتحول القضايا طلبات تنفيذ أعمى لحل قد لا يعالج أصل الألم. ضع القوالب في مجلد `.github/ISSUE_TEMPLATE` وروابط موارد دعم توجه أسئلة الاستخدام لمكانها فلا تغرق قضايا العمل. وعلّم فريقك أن قضية بلا إعادة إنتاج ليست مرفوضة بل ناقصة معلومة توسّم بذلك ويطلب استكمالها بلطف ومهلة. العنوان وحده يجب أن يكفي لفرز سريع في قائمة طويلة، فاستثمر فيه جملة نتيجة محددة بدل صرخة عامة.",
            "اربط دورة الحياة كاملة: قضية توسّم وتفرز وتعين، فرع وطلب سحب يذكران رقمها ويغلقانها عند الدمج، ولوحة مشروع تنقل بطاقتها آليًا، ومَعلم يجمعها لإصدار، وسجل تغييرات يذكرها بلغة مستخدم. كل ربط آلي يغني عن تحديث يدوي ينسى. واحذر إغلاق قضية بطلب لم يحل أصلها كاملًا؛ إغلاق جزئي بمتابعة قضية جديدة موثقة أصدق من إغلاق متفائل يعيد فتح البلاغ غاضبًا. ووثق قرارات الرفض والتأجيل بتعليل وشرط إعادة نظر، فالقضية المغلقة باحترام معلومة، والمغلقة بصمت إهانة مجتمع قد يساهم غدًا بإصلاحك الأهم.",
          ],
          en: [
            "Write a bug template with required fields: what happened, numbered reproduction steps, expected and actual, version and environment, and scrubbed logs. And a feature template with the user's problem field before the proposed solution, so issues do not become blind execution orders for a solution that may not treat the pain's root. Put templates in .github/ISSUE_TEMPLATE with support resource links directing usage questions to their place so work issues do not drown. Teach your team that an issue without reproduction is not rejected but missing information, labeled as such with completion politely requested and a deadline. The title alone should suffice for quick triage in a long list, so invest in a specific outcome sentence instead of a general scream.",
            "Link the full life cycle: an issue labeled, triaged and assigned, a branch and pull request mentioning its number and closing it on merge, a project board moving its card automatically, a milestone gathering it for a release, and a changelog mentioning it in user language. Every automatic link spares a manual update that gets forgotten. Beware closing an issue with a request that did not fully solve its root; partial closing with a documented follow-up issue is truer than optimistic closing reopening the report angrily. Document rejection and postponement decisions with reasoning and a reconsideration condition, for an issue closed respectfully is information, and one closed silently is an insult to a community that may contribute your most important fix tomorrow.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `name: Bug report
description: Report a reproducible problem
title: "bug: "
labels: [bug, needs-triage]
body:
  - type: textarea
    id: what
    attributes:
      label: What happened?
    validations:
      required: true
  - type: textarea
    id: steps
    attributes:
      label: Steps to reproduce
      placeholder: "1. ... 2. ... 3. ..."
    validations:
      required: true
  - type: input
    id: version
    attributes:
      label: Version and environment
    validations:
      required: true`,
          explanation: {
            ar: "قالب خلل بحقول إلزامية للحدث وخطوات إعادة الإنتاج والإصدار، ووسم فرز تلقائي، فيبدأ كل بلاغ معلومة قابلة للتنفيذ لا تخمينًا.",
            en: "A bug template with required fields for the event, reproduction steps and version, and automatic triage labeling, so every report starts as actionable information, not guessing.",
          },
          expectedOutput:
            "Opening a new issue offers the Bug report form and blocks submission until required fields are filled.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خطوات إعادة الإنتاج هدية المبلّغ الأثمن",
            en: "Tip: reproduction steps are the reporter's most valuable gift",
          },
          body: {
            ar: "خلل يستطيع غريب إعادة إنتاجه في دقائق نصف محلول، وخلل بلا خطوات مشروع تحقيق مفتوح. اطلب الخطوات بلطف وعلّم مجتمعك صياغتها، واشكر من يقدمها جيدًا علنًا.",
            en: "A bug a stranger can reproduce in minutes is half solved, and a bug without steps is an open investigation project. Request steps politely, teach your community to formulate them, and thank whoever provides them well publicly.",
          },
        },
      },
      {
        title: {
          ar: "لوحة مشاريع صادقة ومعالم بلا وعود زائفة",
          en: "An honest project board and milestones without false promises",
        },
        paragraphs: {
          ar: [
            "ابن لوحتك على سير عملك الفعلي لا على قالب مستورد: حالات قليلة يفهمها كل الفريق، وحقول أولوية ومالك وربما تقدير خشن، وبطاقات قضايا وطلبات حية تتحدث آليًا. راجع اللوحة في اجتماع قصير منتظم بسؤالين: ما المختنق ولماذا، وما الذي سينجز هذا الأسبوع فعلًا؟ عمود مراجعة ممتلئ يوجه طاقة الفريق للمراجعة لا لبدء عمل جديد، وبطاقات عالقة بلا مالك أو معلومة قرار يجب أن يتخذ لا زينة انتظار. حد العمل قيد التنفيذ يحمي الإنجاز من وهم الانشغال: عمل كثير مفتوح قليل منجز أسوأ من عمل قليل مفتوح كثير منجز، واللوحة الصادقة تجعل ذلك مرئيًا لا قابلًا للإنكار.",
            "المعالم تجمع نطاق إصدار: قضايا وطلبات تحت هدف وتاريخ ونسبة اكتمال تراها الإدارة والفريق معًا. استخدمها لقطع نطاق بوعي حين يقترب التاريخ — تأجيل ميزة لإصدار تالٍ قرار تخطيط لا فشل — لا لضغط جودة وفحوص حتى تنكسر. مَعلم بلا قضايا محددة أمنية، وقضايا بلا مَعلم عمل يتيم قد لا يشحن أبدًا؛ اربط ما يهم إصدارًا قادمًا واترك استكشافيًا خارج المعالم بصدق. وبعد الإصدار أغلق المَعلم وراجع ما تأجل ولماذا، فتتحسن تقديراتك القادمة بذاكرة لا بانطباع. التخطيط الجيد شفافية متحركة لا وعد جامد، واللوحة والمَعلم أداتا شفافية إن حدثا آليًا وقرئا بانتظام.",
          ],
          en: [
            "Build your board on your actual workflow, not an imported template: few statuses the whole team understands, priority and owner fields and perhaps rough estimate, and live issue and request cards updating automatically. Review the board in a short regular meeting with two questions: what is choking and why, and what will actually finish this week? A full review column directs team energy to reviewing, not starting new work, and cards stuck without owner or information are a decision to make, not waiting decoration. A work-in-progress limit protects completion from the busyness illusion: much open work little finished is worse than little open much finished, and an honest board makes that visible, not deniable.",
            "Milestones gather release scope: issues and requests under a goal, date and completion percentage management and team see together. Use them to cut scope deliberately as the date approaches—postponing a feature to a next release is a planning decision, not failure—not to pressure quality and checks until they break. A milestone without specific issues is a wish, and issues without a milestone are orphan work that may never ship; link what matters to an upcoming release and leave exploratory work honestly outside milestones. After release close the milestone and review what postponed and why, so future estimates improve by memory, not impression. Good planning is moving transparency, not a rigid promise, and board and milestone are transparency tools if updated automatically and read regularly.",
          ],
        },
        code: {
          language: "bash",
          snippet: `gh issue create --title "bug: login fails after password reset" --label bug --label needs-triage
gh issue list --label needs-triage
gh issue edit 42 --add-label priority-high --milestone "v1.4"
gh pr create --fill --body "Closes #42"`,
          explanation: {
            ar: "إنشاء قضية موسومة وفرز قائمة الانتظار وتعيين أولوية ومَعلم إصدار وربط طلب سحب يغلقها عند الدمج، سلسلة عمل متصلة آليًا.",
            en: "Creating a labeled issue, triaging the waiting list, assigning priority and a release milestone, and linking a pull request closing it on merge—an automatically connected work chain.",
          },
          expectedOutput:
            "Created issue #42\nIssue #42 updated with labels and milestone v1.4",
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة تنظيم لأي سؤال؟",
            en: "Decision table: which organizing tool for which question?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "التعليل"],
            en: ["Question", "Tool", "Reasoning"],
          },
          rows: [
            {
              cellsAr: [
                "ما العمل ولماذا وكيف يعاد إنتاجه؟",
                "قضية بقالب ووسوم",
                "وحدة معلومة وقرار قابلة للفرز والربط",
              ],
              cellsEn: [
                "What is the work, why, how reproduced?",
                "Issue with template and labels",
                "An information and decision unit, triageable and linkable",
              ],
            },
            {
              cellsAr: [
                "أين يقف كل عمل وأين يختنق؟",
                "لوحة مشاريع بحالات حية",
                "مرآة سير عمل تكشف عنق الزجاجة",
              ],
              cellsEn: [
                "Where does each work stand and choke?",
                "Projects board with live statuses",
                "A workflow mirror revealing the bottleneck",
              ],
            },
            {
              cellsAr: [
                "ما نطاق الإصدار القادم واكتماله؟",
                "مَعلم بهدف وتاريخ",
                "تجميع نطاق ونسبة اكتمال شفافة",
              ],
              cellsEn: [
                "What is next release scope and completion?",
                "Milestone with goal and date",
                "Scope gathering and transparent completion percentage",
              ],
            },
            {
              cellsAr: [
                "ما الذي شحن بالضبط للمستخدم؟",
                "إصدار بوسم وسجل تغييرات",
                "نقطة تاريخ ثابتة وترجمة قيمة موثقة",
              ],
              cellsEn: [
                "What exactly shipped to users?",
                "Release with tag and changelog",
                "A fixed history point and documented value translation",
              ],
            },
            {
              cellsAr: [
                "هل الترقية آمنة لي؟",
                "رقم دلالي صادق",
                "عقد معنى كسر وميزة وإصلاح من الرقم",
              ],
              cellsEn: [
                "Is upgrading safe for me?",
                "Honest semantic number",
                "A meaning contract of break, feature and fix from the number",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لوحة لا تحدث آليًا تصبح كذبة مهذبة",
            en: "Warning: a board not updated automatically becomes a polite lie",
          },
          body: {
            ar: "بطاقات تنقل يدويًا بعد كل خطوة تتخلف عن الواقع خلال أيام، فيتخذ الفريق قرارات على صورة ميتة. أتمت الانتقالات من حالات القضايا والطلبات، وراجع اللوحة بانتظام أو احذفها بصدق.",
            en: "Cards moved manually after every step lag reality within days, so the team decides on a dead picture. Automate transitions from issue and request states, and review the board regularly or delete it honestly.",
          },
        },
      },
      {
        title: {
          ar: "إصدار موثق: وسم وترقيم دلالي وسجل تغييرات",
          en: "A documented release: tag, semantic versioning and changelog",
        },
        paragraphs: {
          ar: [
            "قبل الوسم تأكد أن الرئيسي أخضر الفحوص وأن نطاق المَعلم اكتمل أو قطع بوعي، ثم أنشئ وسمًا معلّقًا برقم دلالي صادق وادفعه، وأنشئ إصدار `GitHub` عليه بملاحظات سجل تغييرات مجمعة: مضاف ومغير ومصلح ومهمل ومزال، بلغة قيمة مستخدم وروابط قضايا، وملاحظات ترقية إن تغير إعداد أو بيانات، وأصول بناء مرفقة ببصمات تحقق إن وزعت ملفات. توليد ملاحظات آلي من طلبات مدمجة نقطة بداية جيدة لا منتج نهائي؛ حررها لإنسان يقرر ترقية لا لمطور يقرأ سجلًا. وإن اكتشفت كسرًا بعد النشر فإصدار تصحيحي جديد برقم جديد وسجل صريح، لا إعادة كتابة وسم منشور بصمت يربك من نزّله؛ الوسم المنشور وثيقة كالتاريخ المنشور تمامًا.",
            "الترقيم الدلالي انضباط قرار قبل كل إصدار: هل كسرنا توافق واجهة أو سلوك يعتمد عليه مستخدم؟ رئيسي. أضفنا قدرة متوافقة؟ فرعي. أصلحنا فقط؟ تصحيحي. في مرحلة ما قبل الاستقرار قد يتغير كل شيء بفرعي، فصرح بذلك في توثيقك حتى لا يبني مستخدم على وعد لم تقصده. واجعل سجل تغييراتك ملفًا في المستودع يحدث مع كل طلب مؤثر أو يولد عند الإصدار بمراجعة بشرية، لا ذاكرة مؤلف إصدار متعب ليلة النشر. إصدار موثق بهذا الشكل يخدم الدعم حين يسأل مستخدم عن إصداره، والتحقيق حين يظهر خلل، والتراجع حين يلزم، والتسويق حين تريد إعلان قيمة حقيقية لا ضجيج أرقام.",
          ],
          en: [
            "Before tagging ensure main checks are green and milestone scope completed or deliberately cut, then create an annotated tag with an honest semantic number and push it, creating a GitHub release on it with grouped changelog notes: added, changed, fixed, deprecated and removed, in user-value language with issue links, upgrade notes if configuration or data changed, and attached build assets with verification checksums if you distribute files. Automatically generated notes from merged requests are a good starting point, not a final product; edit them for a human deciding an upgrade, not a developer reading a log. If you discover breakage after publishing, a new patch release with a new number and explicit changelog, not silently rewriting a published tag confusing whoever downloaded it; a published tag is a document exactly like published history.",
            "Semantic versioning is decision discipline before every release: did we break interface or behavior compatibility a user depends on? Major. Added a compatible capability? Minor. Fixed only? Patch. In pre-stability stage everything may change in minor, so declare that in your documentation lest a user build on a promise you did not intend. Make your changelog a repository file updated with every impactful request or generated at release with human review, not the memory of a tired release author on publish night. A release documented this way serves support when a user asks about their version, investigation when a bug appears, rollback when needed, and marketing when you want to announce real value, not number noise.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git switch main
git pull
git tag -a v1.4.0 -m "Release 1.4.0: CSV export and login fixes"
git push origin v1.4.0
gh release create v1.4.0 --title "1.4.0" --notes-file CHANGELOG-1.4.0.md
gh release view v1.4.0`,
          explanation: {
            ar: "وسم معلّق برقم دلالي على رئيسي أخضر ودفعه وإنشاء إصدار بملاحظات سجل تغييرات محررة لإنسان، نقطة شحن ثابتة موثقة قابلة للتراجع.",
            en: "An annotated tag with a semantic number on green main, pushed and a release created with human-edited changelog notes—a fixed documented shipping point that can be rolled back to.",
          },
          expectedOutput:
            "Created release 1.4.0\nhttps://github.com/you/app/releases/tag/v1.4.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الوسم المنشور لا يعاد كتابته بصمت",
            en: "Note: a published tag is not silently rewritten",
          },
          body: {
            ar: "من نزّل إصدارك بنى على وسمه؛ تحريكه لالتزام آخر يجعل رقمًا واحدًا يعني شيئين. أصلح بإصدار تصحيحي جديد وسجل صريح، فالثقة في أرقامك رأس مال لا يصرف في إخفاء خطأ.",
            en: "Whoever downloaded your release built on its tag; moving it to another commit makes one number mean two things. Fix with a new patch release and explicit changelog, for trust in your numbers is capital not spent hiding a mistake.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "قضايا غامضة بلا إعادة إنتاج تتراكم مقبرة بلا فرز",
          en: "Vague issues without reproduction piling into an untriaged graveyard",
        },
        body: {
          ar: "بلاغ «لا يعمل» بلا خطوات ولا إصدار يستهلك تحقيقًا أو يهمل حتى يصمت المبلّغون. قوالب إلزامية الحقول وفرز دوري بوسم ورد محترم ولو بالرفض المعلل يبقيان القضايا نظام عمل حيًا.",
          en: "A 'does not work' report without steps or version consumes investigation or is neglected until reporters fall silent. Required-field templates and periodic triage with labeling and respectful reply, even reasoned rejection, keep issues a living work system.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وسوم متضخمة ولوحة يدوية لا تعكس الواقع",
          en: "Bloated labels and a manual board not reflecting reality",
        },
        body: {
          ar: "مئة وسم لا يفهمها إلا منشئها ولوحة تحدث يدويًا ضجيج تنظيمي يوهم الإدارة ويضلل الفريق. محاور وسوم قليلة موثقة ولوحة حية مؤتمتة تراجع بانتظام، أو حذف صريح لما لا يستخدم.",
          en: "A hundred labels only their creator understands and a manually updated board are organizational noise deluding management and misleading the team. Few documented label axes and a live automated board reviewed regularly, or explicit deletion of the unused.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رقم إصدار يكذب وسجل تغييرات نسخ التزامات",
          en: "A lying version number and a changelog copying commits",
        },
        body: {
          ar: "كسر توافق برقم فرعي وسجل بلغة مطورين يدمران ثقة الترقية ويجعلان كل إصدار مقامرة للمستخدم. ترقيم دلالي صادق وسجل مجمع بلغة قيمة وملاحظات ترقية وتراجع عقد ثقة لا تجميل نشر.",
          en: "Breaking compatibility in a minor number and a changelog in developer language destroy upgrade trust and make every release a gamble for users. Honest semantic versioning and a grouped user-value changelog with upgrade and rollback notes are a trust contract, not publishing cosmetics.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قالب قضية وفرز ولوحة حية في مستودعك",
          en: "Exercise 1: issue template, triage and a live board in your repository",
        },
        prompt: {
          ar: "أضف قالب بلاغ خلل بحقول إلزامية ومحاور وسوم قليلة موثقة، وأنشئ ثلاث قضايا وافرزها، وبنِ لوحة مشاريع بحالات سير عملك وأتمت انتقال بطاقة عند دمج طلب يغلق قضية.",
          en: "Add a bug-report template with required fields and few documented label axes, create three issues and triage them, build a Projects board with your workflow statuses and automate a card transition when a request closing an issue merges.",
        },
        requirements: {
          ar: [
            "القالب يفرض خطوات إعادة إنتاج وإصدارًا وبيئة قبل الإرسال.",
            "كل وسم يجيب سؤال فرز أو يطلق فعلًا، بلا تضخم زخرفي.",
            "بطاقة انتقلت آليًا بحالة قضيتها أو طلبها لا بنقل يدوي.",
          ],
          en: [
            "The template enforces reproduction steps, version and environment before submission.",
            "Every label answers a triage question or triggers an action, with no decorative bloat.",
            "A card moved automatically by its issue or request state, not manual dragging.",
          ],
        },
        hint: {
          ar: "ابدأ بثلاث حالات فقط إن كان سير عملك بسيطًا؛ لوحة تعكس واقعك الصغير أصدق من قالب مؤسسي من عشر مراحل لا تمر بها بطاقة.",
          en: "Start with three statuses if your workflow is simple; a board reflecting your small reality is truer than an enterprise template of ten stages no card passes through.",
        },
        solution: {
          language: "bash",
          code: `mkdir -p .github/ISSUE_TEMPLATE
# أضف قالب bug.yml بحقول إعادة إنتاج مطلوبة
gh label create needs-triage --color FBCA04
gh label create priority-high --color D93F0B
gh issue create --title "bug: export button does nothing on empty list" --label bug --label needs-triage
gh issue list --label needs-triage
gh issue edit 1 --remove-label needs-triage --add-label priority-high
# أنشئ لوحة Projects في واجهة الويب بـ
# Backlog / In progress / In review / Done و
# فعّل الإضافة التلقائية وأتمتة الحالة للقضايا وPRs.`,
          explanation: {
            ar: "قالب يفرض معلومة قابلة للتنفيذ ووسوم محاور قليلة وفرز فعلي ولوحة مؤتمتة؛ التنظيم هنا نظام عمل حي لا زخرفة مستودع.",
            en: "A template enforcing actionable information, few label axes, actual triage and an automated board; organization here is a living work system, not repository decoration.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إصدار دلالي موثق بسجل تغييرات إنساني",
          en: "Exercise 2: a documented semantic release with a human changelog",
        },
        prompt: {
          ar: "اجمع عمل مَعلم إصدار في مستودع تجريبي، وقرر الرقم الدلالي بتعليل كسر أو ميزة أو إصلاح، ووسّم وسمًا معلّقًا وانشر إصدارًا بسجل تغييرات مجمع بلغة مستخدم وملاحظة تراجع.",
          en: "Gather a release milestone's work in a practice repository, decide the semantic number reasoning break, feature or fix, tag annotatedly and publish a release with a grouped user-language changelog and rollback note.",
        },
        requirements: {
          ar: [
            "تعليل الرقم مكتوب بمعيار توافق يعتمد عليه مستخدم لا بحجم العمل.",
            "سجل التغييرات مجمع مضاف ومصلح بلغة قيمة وروابط قضايا.",
            "رئيسي أخضر قبل الوسم وملاحظة تراجع لوسم سابق عند الحاجة.",
          ],
          en: [
            "Number reasoning written by user-depended compatibility criterion, not work size.",
            "Changelog grouped added and fixed in value language with issue links.",
            "Green main before tagging and a rollback note to the previous tag when needed.",
          ],
        },
        hint: {
          ar: "اسأل عن كل تغيير: هل يستطيع مستخدم حالي الترقية دون تعديل شيء عنده؟ جواب لا واحد يجعل الرقم رئيسيًا مهما صغر التغيير.",
          en: "Ask of each change: can a current user upgrade without modifying anything of theirs? One no answer makes the number major however small the change.",
        },
        solution: {
          language: "bash",
          code: `gh issue list --milestone "v1.4" --state all
git switch main
git pull
gh run list --branch main --limit 1
git tag -a v1.4.0 -m "Release 1.4.0"
git push origin v1.4.0
gh release create v1.4.0 --title "1.4.0" --notes-file notes.md
gh release view v1.4.0`,
          explanation: {
            ar: "نطاق مَعلم واضح ورئيسي أخضر ورقم معلل بالتوافق وسجل إنساني؛ الإصدار نقطة ثابتة موثقة يثق بها مستخدم ويستطيع الدعم تتبعها.",
            en: "Clear milestone scope, green main, compatibility-reasoned number and human changelog; the release is a fixed documented point a user trusts and support can trace.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قضية قابلة للتنفيذ بعنوان نتيجة وخطوات إعادة إنتاج ومتوقع وفعلي وبيئة، وقالب يفرضها وفرز دوري يحييها.",
      "وسوم محاور قليلة تجيب أسئلة فرز أو تطلق فعلًا، وتضخمها ضجيج يحذف لا نظام يبنى.",
      "لوحة مشاريع مرآة سير عمل حية مؤتمتة تكشف الاختناق وحد عمل قيد تنفيذ، ومعالم نطاق إصدار بلا وعد تاريخ مقدس.",
      "إصدار بوسم ثابت لا يعاد كتابته، ورقم دلالي عقد معنى كسر وميزة وإصلاح يقرر الترقية بثقة.",
      "سجل تغييرات ترجمة قيمة للمستخدم مجمعة وموثقة ترقية وتراجعًا، لا نسخ سجل التزامات مطورين.",
    ],
    takeawaysEn: [
      "An actionable issue with outcome title, reproduction steps, expected and actual and environment, a template enforcing it and periodic triage keeping it alive.",
      "Few label axes answering triage questions or triggering action; their bloat is noise to delete, not a system to build.",
      "A Projects board is a live automated workflow mirror revealing choking and work-in-progress limits, and milestones are release scope without a sacred date promise.",
      "A release with a fixed tag never rewritten, and a semantic number as a meaning contract of break, feature and fix deciding upgrades confidently.",
      "A changelog translating user value, grouped and documenting upgrade and rollback, not copying a developer commit log.",
    ],
    glossary: [
      {
        term: "Issue",
        definition: {
          ar: "قضية: وحدة تتبع عمل أو خلل أو اقتراح بسياق ونقاش وقرار وربط بطلبات وإصدارات.",
          en: "An issue: a tracking unit for work, bug or proposal with context, discussion, decision and links to requests and releases.",
        },
      },
      {
        term: "Label",
        definition: {
          ar: "وسم: علامة فرز على قضية أو طلب تجيب سؤال نوع أو أولوية أو منطقة وتوجه فعلًا.",
          en: "A label: a triage mark on an issue or request answering a type, priority or area question and directing action.",
        },
      },
      {
        term: "Milestone",
        definition: {
          ar: "مَعلم: تجميع قضايا وطلبات نحو هدف أو إصدار بتاريخ ونسبة اكتمال لشفافية النطاق.",
          en: "A milestone: gathering issues and requests toward a goal or release with a date and completion percentage for scope transparency.",
        },
      },
      {
        term: "Semantic Versioning",
        definition: {
          ar: "ترقيم دلالي: عقد رقم رئيسي لكسر توافق وفرعي لميزة متوافقة وتصحيحي لإصلاح متوافق.",
          en: "Semantic versioning: a number contract of major for breaking compatibility, minor for compatible feature and patch for compatible fix.",
        },
      },
      {
        term: "Changelog",
        definition: {
          ar: "سجل تغييرات: ترجمة إصدار مجمعة بلغة قيمة مستخدم وروابط وملاحظات ترقية وتراجع.",
          en: "A changelog: a grouped release translation in user-value language with links and upgrade and rollback notes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-issues-projects-releases-demo.js
// يحاكي رفع إصدار دلالي من أنواع التغيير و
// توليد سجل تغييرات مجمّع من طلبات مدمجة.

function bump(version, changes) {
  const parts = version.split(".").map(Number);
  let major = parts[0], minor = parts[1], patch = parts[2];
  if (changes.some((c) => c.type === "breaking")) { major += 1; minor = 0; patch = 0; }
  else if (changes.some((c) => c.type === "feature")) { minor += 1; patch = 0; }
  else { patch += 1; }
  return major + "." + minor + "." + patch;
}

const merged = [
  { type: "feature", text: "Export lessons as CSV", issue: 42 },
  { type: "fix", text: "Login no longer fails after password reset", issue: 43 },
  { type: "fix", text: "Empty list export shows a clear message", issue: 44 },
];
console.log("Current version 1.3.2, merged changes: " + merged.length);
console.log("Next version: " + bump("1.3.2", merged) + " (feature, no break -> minor)");
console.log("With a breaking change it would be: " +
  bump("1.3.2", merged.concat([{ type: "breaking", text: "API v1 removed", issue: 45 }])));

const groups = { feature: "Added", fix: "Fixed", breaking: "Changed (breaking)" };
for (const type of Object.keys(groups)) {
  const items = merged.filter((c) => c.type === type);
  if (items.length === 0) continue;
  console.log(groups[type] + ":");
  for (const item of items) console.log("  - " + item.text + " (#" + item.issue + ")");
}

// إكمال مرحلة.
const milestone = { name: "v1.4", total: 8, closed: 6 };
console.log("Milestone " + milestone.name + ": " +
  Math.round((milestone.closed / milestone.total) * 100) + "% complete");
console.log("Lesson: the number is a promise; the changelog is its translation.");`,
    quiz: [
      {
        questionAr:
          "بلاغ خلل يقول «الدخول لا يعمل» بلا خطوات ولا إصدار. ما التصرف المنضبط؟",
        questionEn:
          "A bug report says 'login does not work' with no steps or version. What is the disciplined action?",
        optionsAr: [
          "إغلاقه فورًا بسخرية من المبلّغ",
          "وسمه يحتاج معلومات وطلب خطوات إعادة إنتاج ومتوقع وفعلي وإصدار وبيئة بلطف ومهلة، وقالب مستقبلي يفرضها قبل الإرسال",
          "تعيينه لمطور ليخمن وحده أسبوعًا",
          "تحويله ميزة جديدة",
        ],
        optionsEn: [
          "Close it immediately mocking the reporter",
          "Label it needs-information and politely request reproduction steps, expected and actual, version and environment with a deadline, with a future template enforcing them before submission",
          "Assign it to a developer to guess alone for a week",
          "Convert it into a new feature",
        ],
        answer: 1,
        explanationAr:
          "القضية الناقصة معلومة لا مرفوضة شخصيًا؛ طلب استكمال محدد وقالب إلزامي يحولان البلاغات الغامضة لعمل قابل للتنفيذ.",
        explanationEn:
          "An incomplete issue is missing information, not personally rejected; a specific completion request and required template turn vague reports into actionable work.",
      },
      {
        questionAr:
          "لوحة فريق عمود مراجعتها ممتلئ دائمًا وبطاقاتها تحدث يدويًا متأخرة. ما قراءتها وعلاجها؟",
        questionEn:
          "A team's board review column is perpetually full and its cards update manually late. What is its reading and cure?",
        optionsAr: [
          "الفريق كسول؛ زد اجتماعات لوم",
          "احذف اللوحة واعمل بلا رؤية",
          "المراجعة عنق زجاجة حقيقي يوجه طاقة الفريق إليها وحد عمل قيد تنفيذ، مع أتمتة انتقال البطاقات من حالات القضايا والطلبات حتى تعكس اللوحة واقعًا حيًا",
          "انقل البطاقات يدويًا أسرع كل ساعة",
        ],
        optionsEn: [
          "The team is lazy; add blame meetings",
          "Delete the board and work without visibility",
          "Review is a real bottleneck directing team energy to it and a work-in-progress limit, with card transitions automated from issue and request states so the board reflects live reality",
          "Move cards manually faster every hour",
        ],
        answer: 2,
        explanationAr:
          "اللوحة مرآة اختناق لا أداة لوم؛ أتمتتها تجعل الصورة صادقة وقراءتها توجه الطاقة لعنق الزجاجة بدل بدء عمل جديد.",
        explanationEn:
          "The board is a choking mirror, not a blame tool; automating it makes the picture honest and reading it directs energy to the bottleneck instead of starting new work.",
      },
      {
        questionAr:
          "إصدار أزال واجهة برمجية يعتمد عليها مستخدمون ونشر برقم فرعي وسجل نسخ التزامات. ما الخطأ المركب؟",
        questionEn:
          "A release removed an API users depend on and published with a minor number and a commit-copy changelog. What is the compound error?",
        optionsAr: [
          "لا خطأ إن كان الكود أنظف",
          "الخطأ في توقيت النشر فقط",
          "الخطأ أن الرقم لم يكن تصحيحيًا",
          "كسر توافق يستحق رقمًا رئيسيًا بعقد الترقيم الدلالي، وسجل التغييرات يجب أن يترجم أثر الكسر وملاحظات الترقية بلغة مستخدم لا نسخ التزامات مطورين",
        ],
        optionsEn: [
          "No error if the code is cleaner",
          "The error is only publishing timing",
          "The error is the number was not a patch",
          "Breaking compatibility deserves a major number by the semantic contract, and the changelog must translate break impact and upgrade notes in user language, not copy developer commits",
        ],
        answer: 3,
        explanationAr:
          "الرقم وعد ترقية والسجل ترجمته؛ كذب أحدهما أو غموض الآخر يجعل كل إصدار مقامرة ويدمر ثقة مستخدمين بنوا على عقدك.",
        explanationEn:
          "The number is an upgrade promise and the changelog its translation; one lying or the other obscure makes every release a gamble and destroys trust of users who built on your contract.",
      },
      {
        questionAr:
          "اكتشفت كسرًا بعد نشر إصدار موسوم نزّله مستخدمون. ما الإصلاح الصحيح؟",
        questionEn:
          "You discovered breakage after publishing a tagged release users downloaded. What is the correct fix?",
        optionsAr: [
          "إصدار تصحيحي جديد برقم جديد وسجل صريح وملاحظة تراجع، دون تحريك الوسم المنشور بصمت فيعني الرقم شيئين",
          "تحريك الوسم لالتزام مصلح وإعادة نشر الرقم نفسه",
          "حذف الإصدار وإنكار وجوده",
          "انتظار الإصدار الفرعي القادم شهورًا",
        ],
        optionsEn: [
          "A new patch release with a new number, explicit changelog and rollback note, without silently moving the published tag so the number means two things",
          "Move the tag to a fixed commit and republish the same number",
          "Delete the release and deny its existence",
          "Wait months for the next minor release",
        ],
        answer: 0,
        explanationAr:
          "الوسم المنشور وثيقة بنى عليها ناس؛ إصلاح شفاف برقم جديد يحفظ معنى الأرقام وثقة من نزّل ويدعم التحقيق والتراجع.",
        explanationEn:
          "A published tag is a document people built on; transparent fixing with a new number preserves number meaning and downloader trust and supports investigation and rollback.",
      },
    ],
  },
  {
    slug: "git-unit-2-project",
    titleAr:
      "مشروع الوحدة الثانية: محاكاة تعاون فريق كاملة بمستودع وطلبات سحب ومراجعة وتكامل مستمر وإصدار موثق",
    titleEn:
      "Unit 2 project: a complete team collaboration simulation with repository, pull requests, review, CI and a documented release",
    summaryAr:
      "مشروع ختام الوحدة الثانية من دورة `Git` و`GitHub` في المسار الموجّه، بعد دروس المستودعات البعيدة وطلبات السحب والتعارضات وإعادة الأساس والتكامل المستمر والقضايا والإصدارات: هنا لا تتعلم أداة جديدة بل تثبت أن الأدوات تعمل معًا تحت ضغط محاكاة فريق حقيقي. ستبني مستودع محاكاة تعاون (`Team Collaboration Simulation`) لمنتج صغير مكتمل — تطبيق قائمة مهام أو مكتبة أدوات أو موقع توثيق — وتعمل عليه بأدوار متعددة ولو كنت وحدك: قضايا بقوالب ووسوم ولوحة مشاريع ومَعلم إصدار، وفروع قصيرة وطلبات سحب صغيرة موصوفة ومراجعة بآدابها، وتعارض مقصود يحل بدمج قصدين، وإعادة أساس تنظف تاريخ فرع قبل دمجه، وسير عمل تكامل مستمر بفحوص مطلوبة تحمي الرئيسي، وإصدار دلالي موسوم بسجل تغييرات إنساني. معايير القبول (`Acceptance Criteria`) مكتوبة صراحة في الدرس ببنود قابلة للفحص لا انطباعات، ولكل بند دليل تقدمه من روابط وسجلات وحالات. الهدف محفظة عمل تثبت تعاونًا احترافيًا، وعادات تصمد حين ينضم إليك فريق حقيقي لا مجرد شهادة إكمال دروس.",
    summaryEn:
      "The closing project of Unit 2 in the Git and GitHub course within the guided path, after remotes, pull requests, conflicts, rebase, continuous integration, issues and releases: here you learn no new tool but prove the tools work together under simulated real-team pressure. You will build a team collaboration simulation repository for a small complete product—a task list app, a utilities library or a documentation site—and work on it in multiple roles even if alone: issues with templates and labels, a Projects board and release milestone, short branches and small described pull requests with etiquette-bound review, a deliberate conflict resolved by merging two intents, a rebase cleaning a branch history before merging, a CI workflow with required checks protecting main, and a semantic tagged release with a human changelog. Acceptance criteria are written explicitly in the lesson as checkable items, not impressions, each with evidence you present from links, logs and states. The goal is a work portfolio proving professional collaboration, and habits that hold when a real team joins you, not merely a lesson-completion certificate.",
    duration: "140 دقيقة",
    source: "https://docs.github.com/en/get-started/using-github/github-flow",
    prerequisitesAr: [
      "موضع المشروع في المسار الموجّه: ختام الوحدة الثانية بعد دروسها الستة؛ يفترض إتقان دفع الفروع وطلبات السحب وحل التعارضات وإعادة الأساس وسير عمل التكامل المستمر والقضايا والإصدارات دون إعادة شرح أيٍّ منها.",
      "منتج صغير تختاره بثقة تقنية: تطبيق أو مكتبة أو موقع تستطيع بناءه واختباره محليًا بأوامر واضحة تنقل إلى سير العمل.",
      "شريك مراجعة حقيقي مثالي، وإن عملت وحدك فمحاكاة أدوار بفاصل زمني وحساب ثانٍ أو مراجعة ذاتية موثقة بصرامة كأنها لغيرك.",
    ],
    prerequisitesEn: [
      "Project placement in the guided path: closing Unit 2 after its six lessons; it assumes mastery of pushing branches, pull requests, conflict resolution, rebase, CI workflows, issues and releases without reteaching any of them.",
      "A small product you choose with technical confidence: an app, library or site you can build and test locally with clear commands moved into the workflow.",
      "A real review partner is ideal; if working alone, role simulation with time separation and a second account or rigorously documented self-review as if for another.",
    ],
    objectivesAr: [
      "تأسيس مستودع محاكاة بحماية رئيسي ومالكي شيفرة وقوالب قضايا وطلبات ووسوم ولوحة ومَعلم منذ اليوم الأول.",
      "تنفيذ عمل عبر قضايا وطلبات صغيرة موصوفة ومراجعة مميزة الحاجب من الاقتراح، بلا دفع مباشر للرئيسي أبدًا.",
      "إثبات حل تعارض مقصود بدمج قصدين وإعادة أساس تنظيفية لفرع خاص ودفع آمن بالإيجار المشروط.",
      "تشغيل تكامل مستمر بفحوص مطلوبة سريعة صادقة تحمي الدمج، ومعالجة أحمرها من السجل لا بإعادة تشغيل عمياء.",
      "شحن إصدار دلالي موسوم بسجل تغييرات إنساني وملاحظة تراجع، وتقديم أدلة معايير قبول قابلة للفحص بندًا بندًا.",
    ],
    objectivesEn: [
      "Found a simulation repository with main protection, code owners, issue and request templates, labels, board and milestone from day one.",
      "Execute work through issues and small described requests with review distinguishing blocking from suggestion, never pushing directly to main.",
      "Prove resolving a deliberate conflict by merging two intents and a cleaning rebase of a private branch with lease-safe pushing.",
      "Run CI with fast honest required checks protecting merging, treating its red from the log, not blind rerunning.",
      "Ship a semantic tagged release with a human changelog and rollback note, presenting acceptance-criteria evidence checkable item by item.",
    ],
    explanationAr: [
      "المحاكاة الجادة تصمم قبل أن تبدأ: اختر منتجًا صغيرًا مكتملًا له مستخدم متخيل واضح — قائمة مهام بتصدير، مكتبة تحقق من مدخلات، موقع توثيق لفريق — واكتب نطاق إصدار أول بثلاث إلى خمس قدرات فقط، لأن مشروعًا بلا حدود يتحول مستودع تجارب لا محاكاة فريق. أسس المستودع كما يؤسسه فريق محترف من أول التزام: ملف تعريف يشرح المنتج والتشغيل والمساهمة، وقوالب قضايا وطلبات سحب، ووسوم محاور قليلة، ومالكو شيفرة، وحماية رئيسي بموافقة وفحوص مطلوبة وحظر دفع مباشر وقسري، ولوحة مشاريع بحالات سير عملك، ومَعلم إصدار أول بقضاياه. هذا التأسيس ليس بيروقراطية مشروع مدرسي بل بيئة تجعل كل خطوة لاحقة تمر بالبوابات نفسها التي يمر بها عمل حقيقي، فتتكون العادة تحت حماية لا تحت وعظ.",
      "نفذ العمل بأدوار ولو كنت وحدك: دور مخطط يكتب قضايا بقبول واضح، ودور منفذ يفرع فرعًا قصيرًا ويدفع ويفتح مسودة مبكرة ثم طلبًا موصوفًا صغيرًا، ودور مراجع يقرأ القصد قبل السطور ويميز حاجبًا من اقتراح وذوق ويطلب تغييرًا معللًا واحدًا على الأقل في طلب ما، ودور مسؤول إصدار يتحقق من أخضر الرئيسي ويوسم ويكتب سجل تغييرات. افصل الأدوار زمنيًا إن كنت وحدك — نفذ اليوم وراجع غدًا بعين غريبة — أو ادعُ شريكًا حقيقيًا وتبادلا المراجعة فتتعلم آدابها بصدق لا تمثيلًا. ممنوعات المحاكاة صريحة: لا دفع مباشر للرئيسي، لا دمج أحمر أو بلا موافقة، لا قوة عمياء، لا سر في شيفرة أو سير عمل، لا طلب عملاق متعدد الأغراض. كسر ممنوع واحد يبطل بند قبوله ولو كان المنتج يعمل، لأن المشروع يقيس تعاونًا لا منتجًا فقط.",
      "اصنع الاحتكاكات الحقيقية قصدًا حتى لا تكون المحاكاة مسرحية نظيفة: فرعان يعدلان الثابت أو المنطقة نفسها فيتعارضان عند التحديث، فتحل بدمج قصدين موثق في طلب السحب؛ وفرع بالتزامات تجريبية مبعثرة تنظفه تفاعليًا قبل دمجه وتدفعه بالإيجار الآمن؛ وفحص تكامل مستمر يكسر مرة بخلل حقيقي فتقرأ سجله وتصلح من سببه لا بإعادة تشغيل؛ وقضية غامضة واردة تفرز بطلب معلومات قبل تنفيذها. هذه الاحتكاكات هي المنهج الفعلي، والمنتج الصغير مجرد مسرح لها. وثّق كل احتكاك وحله في قضيته أو طلبه حتى يقرأ مقيّم خارجي قصتك من الروابط وحدها دون شرح شفهي منك. محاكاة بلا تعارض ولا أحمر ولا ملاحظة مراجعة حاجبة لم تختبر شيئًا؛ النظافة المفرطة في مشروع تعاون علامة تمثيل لا إتقان.",
      "الشحن ختام المحاكاة واختبار عقدها: مَعلم مكتمل أو مقطوع النطاق بوعي، رئيسي أخضر، رقم دلالي معلل بالتوافق، وسم معلّق لا يتحرك، إصدار بسجل تغييرات مجمع بلغة مستخدم وملاحظة ترقية وتراجع، ولوحة تعكس منجزًا حقيقيًا وقضايا مغلقة بروابط طلباتها. ثم قدم أدلة القبول بندًا بندًا: روابط المستودع واللوحة والمَعلم، طلبات مدمجة بمراجعاتها، تعارض محلول موثق، سجل فحوص خضراء وحمراء عولجت، وإصدار موسوم. قيّم نفسك بصرامة مقيّم غريب: هل يستطيع فريق جديد الانضمام لهذا المستودع وفهم كيف يعمل ويشحن من ملفاته وقوالبه وتاريخه وحده؟ إن نعم فقد بنيت نظام تعاون لا مجرد منتج، وهي المهارة التي تنتقل لأي فريق وشركة بعد هذه الوحدة.",
    ],
    explanationEn: [
      "Serious simulation is designed before it starts: choose a small complete product with a clear imagined user—a task list with export, an input-validation library, a team documentation site—and write a first-release scope of only three to five capabilities, because an unbounded project becomes an experiment repository, not a team simulation. Found the repository as a professional team founds it from the first commit: a readme explaining product, running and contributing, issue and pull-request templates, few-axis labels, code owners, main protection with approval and required checks and blocked direct and force pushes, a Projects board with your workflow statuses, and a first-release milestone with its issues. This founding is not school-project bureaucracy but an environment making every later step pass the same gates real work passes, so habit forms under protection, not preaching.",
      "Execute work in roles even if alone: a planner role writing issues with clear acceptance, an implementer role branching short, pushing and opening an early draft then a small described request, a reviewer role reading intent before lines and distinguishing blocking from suggestion and taste and requesting at least one reasoned change on some request, and a release-owner role verifying green main, tagging and writing the changelog. Separate roles in time if alone—implement today, review tomorrow with stranger eyes—or invite a real partner and exchange review so you learn its etiquette honestly, not theatrically. Simulation prohibitions are explicit: no direct push to main, no red or unapproved merge, no blind force, no secret in code or workflow, no giant multi-purpose request. Breaking one prohibition voids its acceptance item even if the product works, because the project measures collaboration, not only product.",
      "Manufacture real frictions deliberately so simulation is not a clean play: two branches modifying the same constant or area conflicting on update, resolved by documented intent-merging in the pull request; a branch with scattered experimental commits cleaned interactively before merging and pushed with the safe lease; a CI check breaking once with a real bug, its log read and cause fixed, not rerun; and an incoming vague issue triaged by requesting information before executing it. These frictions are the actual curriculum, and the small product merely their stage. Document each friction and its resolution in its issue or request so an external evaluator reads your story from links alone without oral explanation from you. A simulation with no conflict, no red and no blocking review note tested nothing; excessive cleanliness in a collaboration project is a sign of acting, not mastery.",
      "Shipping is the simulation's close and its contract test: a completed milestone or deliberately cut scope, green main, a compatibility-reasoned semantic number, an annotated tag that does not move, a release with grouped user-language changelog and upgrade and rollback notes, and a board reflecting real done work and issues closed by their request links. Then present acceptance evidence item by item: repository, board and milestone links, merged requests with their reviews, a documented resolved conflict, green and treated-red check logs, and a tagged release. Judge yourself with a stranger evaluator's rigor: can a new team join this repository and understand how it works and ships from its files, templates and history alone? If yes you built a collaboration system, not merely a product, the skill transferring to any team and company after this unit.",
    ],
    sections: [
      {
        title: {
          ar: "التأسيس وخطة الأدوار: بيئة بوابات قبل أول ميزة",
          en: "Founding and role plan: a gate environment before the first feature",
        },
        paragraphs: {
          ar: [
            "ابدأ بملف تعريف يجيب غريبًا في دقائق: ما المنتج ولمن، كيف يشغل ويختبر، كيف يساهم بفرع وطلب وفحوص، وأين القضايا واللوحة والإصدارات. أضف قوالب قضايا خلل وميزة وقالب طلب سحب بأقسام لماذا وماذا وكيف اختبر، ووسوم نوع وأولوية ومنطقة قليلة موثقة، ومالكي شيفرة لمجلدات حساسة وسير العمل. فعّل حماية الرئيسي قبل أول ميزة حتى لا تستثني نفسك مؤسسًا من بوابات تفرضها على غيرك لاحقًا؛ العادة تولد من أول يوم. أنشئ لوحة بحالات انتظار وتنفيذ ومراجعة ومنجز وأتمت انتقالاتها، ومَعلم إصدار أول بقضايا نطاقه الثلاث إلى الخمس مكتوبة بقبول واضح لكلٍّ منها.",
            "اكتب خطة أدوار وجدول محاكاة في قضية تأسيس أو ملف مشروع: من يخطط وينفذ ويراجع ويشحن، ولو كانت الأسماء اسمك مكررًا بفواصل زمنية، وما الاحتكاكات المقصودة ومتى تصنع، وما ممنوعات المحاكاة. هذا التوثيق المسبق يمنع تحويل المشروع ارتجالًا يبرر كل اختصار بعد وقوعه؛ معايير القبول تعلن قبل التنفيذ كما في عمل حقيقي. واختر شريك مراجعة إن أمكن واتفقا على مهلة مراجعة وآداب وسم حاجب واقتراح، فمراجعة حقيقية واحدة تعلم ما لا تعلمه عشر مراجعات ذاتية متساهلة. التأسيس الجيد نصف المشروع، ونصفه الآخر احتكاكات صادقة توثق ولا تخفى.",
          ],
          en: [
            "Start with a readme answering a stranger in minutes: what the product is and for whom, how to run and test, how to contribute by branch, request and checks, and where issues, board and releases live. Add bug and feature issue templates and a pull-request template with why, what and how-tested sections, few documented type, priority and area labels, and code owners for sensitive folders and workflows. Enable main protection before the first feature so you do not exempt yourself as founder from gates you later impose on others; habit is born from day one. Create a board with backlog, in-progress, in-review and done statuses and automate its transitions, and a first-release milestone with its three-to-five scope issues written with clear acceptance each.",
            "Write a role plan and simulation schedule in a founding issue or project file: who plans, implements, reviews and ships, even if the names are yours repeated with time separations, what deliberate frictions and when manufactured, and simulation prohibitions. This prior documentation prevents the project becoming improvisation justifying every shortcut after it happens; acceptance criteria are declared before execution as in real work. Choose a review partner if possible and agree on review deadline and blocking/suggestion tagging etiquette, for one real review teaches what ten lenient self-reviews do not. Good founding is half the project, and its other half is honest frictions documented, not hidden.",
          ],
        },
        code: {
          language: "bash",
          snippet: `gh repo create team-simulation --public --clone
cd team-simulation
mkdir -p .github/ISSUE_TEMPLATE .github/workflows
gh label create needs-triage --color FBCA04
gh label create priority-high --color D93F0B
gh issue create --title "plan: v1.0 scope and role simulation" --label priority-high`,
          explanation: {
            ar: "إنشاء مستودع المحاكاة وهيكل قوالب وسير عمل ووسوم فرز وأولوية وقضية خطة نطاق وأدوار، تأسيس بوابات قبل أول ميزة.",
            en: "Creating the simulation repository, template and workflow structure, triage and priority labels and a scope-and-roles plan issue—gate founding before the first feature.",
          },
          expectedOutput:
            "Created repository team-simulation\nCreated issue #1 plan: v1.0 scope and role simulation",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا تستثن نفسك مؤسسًا من البوابات",
            en: "Note: do not exempt yourself as founder from the gates",
          },
          body: {
            ar: "حماية رئيسي تسمح لك بالدفع المباشر وتمنع غيرك تعلّم الفريق أن القواعد للضعفاء. مر بطلب ومراجعة وفحوص من أول التزام، فالمحاكاة تقيس عادة تحت قاعدة لا خطابة عنها.",
            en: "Main protection letting you push directly while blocking others teaches the team rules are for the weak. Pass through request, review and checks from the first commit; simulation measures habit under a rule, not rhetoric about it.",
          },
        },
      },
      {
        title: {
          ar: "التنفيذ والاحتكاكات المقصودة: تعارض وأحمر ومراجعة حاجبة",
          en: "Execution and deliberate frictions: conflict, red and blocking review",
        },
        paragraphs: {
          ar: [
            "نفذ قدرات النطاق طلبًا صغيرًا لكل قضية: فرع قصير، مسودة مبكرة تشغل الفحوص، وصف لماذا وماذا وكيف اختبر، مراجعة تقرأ قصدًا وتميز حاجبًا، إصلاحات تلتحق أو تضاف، دمج بسياسة معلنة بعد أخضر وموافقة. اصنع تعارضك المقصود بفرعين يلمسان المنطقة نفسها وحدّث أحدهما من الرئيسي بعد دمج الآخر، وحل بدمج قصدين ووثق القرار في الطلب واختبر دلاليًا. ونظف فرعًا مبعثر الالتزامات تفاعليًا قبل دمجه وادفعه بالإيجار الآمن إن كان مدفوعًا. واكسر فحصًا مرة بخلل حقيقي مقصود في مسودة، واقرأ سجله وأصلح سببه، ووثق أن الأحمر منع دمجًا حتى عاد أخضر بصدق لا بإعادة تشغيل.",
            "راجع كمراجع حقيقي لا كصديق مجامل: ملاحظة حاجبة معللة واحدة على الأقل في المشروع كله، واقتراحات موسومة، وسؤال قصد حيث غمض، وثنء صادق حيث أحسن. وافرز قضية غامضة بطلب معلومات قبل تنفيذها حتى تثبت أن البوابة تعمل على المدخلات لا المخرجات فقط. حدّث اللوحة آليًا وراجع اختناق مراجعتها في منتصف المشروع وعدّل طاقتك بناءً عليه، ووثق قرارًا واحدًا على الأقل غيرته اللوحة أو الفحوص أو المراجعة؛ مشروع لم يغير فيه نظام التعاون أي قرار كان نظامًا زخرفيًا. الاحتكاك الموثق دليل تعلم، والاحتكاك المخفي دليل تمثيل، والمقيّم الخارجي يقرأ الفرق من الروابط.",
          ],
          en: [
            "Execute scope capabilities as one small request per issue: short branch, early draft running checks, why/what/how-tested description, review reading intent and distinguishing blocking, fixes folded or added, merging by declared policy after green and approval. Manufacture your deliberate conflict with two branches touching the same area, update one from main after the other merges, resolve by merging two intents, document the decision in the request and test semantically. Clean a scattered-commit branch interactively before merging and push it with the safe lease if pushed. Break a check once with a deliberate real bug in a draft, read its log and fix its cause, documenting that red prevented merging until honestly green again, not by rerunning.",
            "Review as a real reviewer, not a courteous friend: at least one reasoned blocking note in the whole project, tagged suggestions, an intent question where obscure, and honest praise where deserved. Triage a vague issue by requesting information before executing it, proving the gate works on inputs, not only outputs. Update the board automatically, review its review-choking mid-project and adjust your energy accordingly, and document at least one decision the board, checks or review changed; a project where the collaboration system changed no decision had a decorative system. Documented friction is learning evidence, hidden friction is acting evidence, and an external evaluator reads the difference from links.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git switch -c feature/export-csv
git push -u origin feature/export-csv
gh pr create --draft --fill
gh pr checks --watch
git fetch origin
git rebase origin/main
npm test
git push --force-with-lease origin feature/export-csv
gh pr ready`,
          explanation: {
            ar: "فرع قصير ومسودة مبكرة وفحوص وتحديث بإعادة أساس واختبار فوق قاعدة جديدة ودفع آمن بالإيجار ثم إعلان جاهزية مراجعة، دورة تنفيذ منضبطة كاملة.",
            en: "Short branch, early draft, checks, rebase updating, testing on the new base, lease-safe pushing then declaring review readiness—a complete disciplined execution cycle.",
          },
          expectedOutput:
            "All checks were successful\nPull request marked ready for review",
        },
        table: {
          title: {
            ar: "معايير قبول مشروع الوحدة: بند ودليله القابل للفحص",
            en: "Unit project acceptance criteria: item and its checkable evidence",
          },
          headers: {
            ar: ["البند", "الدليل المطلوب", "يفشل إن"],
            en: ["Item", "Required evidence", "Fails if"],
          },
          rows: [
            {
              cellsAr: [
                "تأسيس بوابات",
                "حماية رئيسي وقوالب ووسوم ومالكو شيفرة ولوحة ومَعلم روابط حية",
                "دفع مباشر واحد للرئيسي في التاريخ",
              ],
              cellsEn: [
                "Gate founding",
                "Main protection, templates, labels, code owners, board and milestone live links",
                "One direct push to main in history",
              ],
            },
            {
              cellsAr: [
                "عمل بطلبات صغيرة",
                "ثلاثة طلبات مدمجة على الأقل موصوفة لماذا وماذا وكيف اختبر",
                "طلب عملاق متعدد الأغراض أو وصف فارغ",
              ],
              cellsEn: [
                "Small-request work",
                "At least three merged requests described why, what, how tested",
                "A giant multi-purpose request or empty description",
              ],
            },
            {
              cellsAr: [
                "مراجعة حقيقية",
                "ملاحظة حاجبة معللة واقتراحات موسومة وردود إصلاح موثقة",
                "موافقات ختم مطاطي بلا أي ملاحظة",
              ],
              cellsEn: [
                "Real review",
                "A reasoned blocking note, tagged suggestions and documented fix replies",
                "Rubber-stamp approvals with no notes at all",
              ],
            },
            {
              cellsAr: [
                "تعارض وإعادة أساس",
                "تعارض محلول بدمج قصدين موثق وفرع منظف تفاعليًا مدفوع بإيجار آمن",
                "قوة عمياء أو اختيار طرف بلا فهم قصد",
              ],
              cellsEn: [
                "Conflict and rebase",
                "Conflict resolved by documented intent-merging and an interactively cleaned branch pushed with safe lease",
                "Blind force or side-choosing without intent understanding",
              ],
            },
            {
              cellsAr: [
                "تكامل مستمر مطلوب",
                "فحوص خضراء مطلوبة في الحماية وأحمر واحد عولج من سجله",
                "دمج أحمر أو إعادة تشغيل عمياء حتى أخضر",
              ],
              cellsEn: [
                "Required CI",
                "Green required checks in protection and one red treated from its log",
                "Red merge or blind rerunning until green",
              ],
            },
            {
              cellsAr: [
                "إصدار موثق",
                "وسم معلّق ورقم دلالي معلل وسجل تغييرات إنساني وملاحظة تراجع",
                "تحريك وسم منشور أو رقم يكذب كسرًا",
              ],
              cellsEn: [
                "Documented release",
                "Annotated tag, reasoned semantic number, human changelog and rollback note",
                "Moving a published tag or a number lying about a break",
              ],
            },
            {
              cellsAr: [
                "قضايا ولوحة صادقة",
                "قضايا مغلقة بروابط طلباتها ولوحة تعكس منجزًا ومَعلم مغلق أو مقطوع بوعي",
                "قضايا مقبرة ولوحة يدوية ميتة",
              ],
              cellsEn: [
                "Honest issues and board",
                "Issues closed by request links, board reflecting done work, milestone closed or deliberately cut",
                "Graveyard issues and a dead manual board",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: محاكاة نظيفة بلا احتكاك لم تختبر شيئًا",
            en: "Warning: a clean simulation without friction tested nothing",
          },
          body: {
            ar: "بلا تعارض ولا أحمر ولا ملاحظة حاجبة ولا قضية غامضة، أنت مثلت تعاونًا في طقس مثالي. اصنع الاحتكاكات قصدًا ووثق حلها؛ المقيّم يبحث عن أدلة نظام صمد لا مسرحية مرت.",
            en: "Without conflict, red, blocking note or vague issue, you acted collaboration in perfect weather. Manufacture frictions deliberately and document their resolution; the evaluator seeks evidence of a system that held, not a play that passed.",
          },
        },
      },
      {
        title: {
          ar: "الشحن وتقديم الأدلة: إصدار يثق به وتقييم غريب",
          en: "Shipping and presenting evidence: a trusted release and stranger evaluation",
        },
        paragraphs: {
          ar: [
            "اشحن حين يكتمل مَعلمك أو يقطع نطاقه بوعي موثق: رئيسي أخضر، لوحة منجزة صادقة، رقم دلالي معلل بتوافق، وسم معلّق، إصدار بسجل تغييرات مجمع بلغة مستخدم وروابط قضايا وملاحظة ترقية وتراجع لوسم سابق. أغلق المَعلم وراجع ما تأجل ولماذا في قضية مراجعة قصيرة، فتتحول المحاكاة درس تخطيط لا مجرد تنفيذ. وحدّث ملف تعريف المستودع برقم الإصدار وروابط لوحة وإصدارات وطريقة مساهمة محدثة بما تعلمته فعلًا، فالقادم الجديد يقرأ نظامك الحالي لا نيتك الأولى. الشحن الموثق يثبت أن تعاونك ينتج قيمة قابلة للثقة والتراجع، لا تاريخ شيفرة جميلًا محبوسًا في فروع.",
            "قدم أدلة القبول في ملف أو قضية ختامية مرتبة ببنود الجدول: رابط لكل دليل وجملة ما يثبته، بلا إغراق روابط بلا تعليل. ثم قيّم نفسك بمقياس غريب صارم واكتب ثلاثة عيوب حقيقية وجدتها وخطة إصلاحها في مشروع تالٍ؛ تقييم ذاتي بلا عيوب علامة عمى لا كمال. إن عملت مع شريك فتبادلا تقييمًا مكتوبًا بآداب مراجعة الشيفرة نفسها: نقد نظام لا شخص، وحاجب مميز من اقتراح. محفظتك بعد المشروع مستودع حي يراه صاحب عمل أو فريق مستقبلي فيقرأ قضايا وطلبات ومراجعات وفحوصًا وإصدارًا، وهي أبلغ من سطر مهارة في سيرة ذاتية لأنها دليل قابل للفحص لا ادعاء.",
          ],
          en: [
            "Ship when your milestone completes or its scope is deliberately cut with documentation: green main, honest done board, compatibility-reasoned semantic number, annotated tag, release with grouped user-language changelog, issue links and upgrade and rollback notes to the previous tag. Close the milestone and review what postponed and why in a short retrospective issue, turning simulation into a planning lesson, not merely execution. Update the repository readme with release number, board and release links and contribution method updated by what you actually learned, so a newcomer reads your current system, not your first intention. Documented shipping proves your collaboration produces trustworthy, rollback-able value, not beautiful code history trapped in branches.",
            "Present acceptance evidence in a closing file or issue ordered by the table's items: a link per evidence and a sentence of what it proves, without flooding unreasoned links. Then judge yourself by a strict stranger scale and write three real defects you found and their fix plan in a next project; self-evaluation without defects is a sign of blindness, not perfection. If you worked with a partner, exchange written evaluation with the same code-review etiquette: critique system not person, blocking distinguished from suggestion. Your portfolio after the project is a living repository a future employer or team sees, reading issues, requests, reviews, checks and a release—more eloquent than a skill line on a CV because it is checkable evidence, not a claim.",
          ],
        },
        code: {
          language: "bash",
          snippet: `git switch main
git pull
gh run list --branch main --limit 3
git tag -a v1.0.0 -m "Release 1.0.0: team simulation product"
git push origin v1.0.0
gh release create v1.0.0 --title "1.0.0" --notes-file release-notes.md
gh issue list --milestone "v1.0" --state all`,
          explanation: {
            ar: "تحقق من أخضر الرئيسي ووسم معلّق دلالي ونشر إصدار بملاحظات محررة ومراجعة قضايا المَعلم، شحن موثق قابل للتراجع والتقييم الخارجي.",
            en: "Verifying green main, an annotated semantic tag, publishing a release with edited notes and reviewing milestone issues—documented shipping, rollback-able and externally evaluable.",
          },
          expectedOutput:
            "Created release 1.0.0\nAll milestone issues closed or deliberately postponed with reasons",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب ثلاثة عيوب حقيقية في تقييمك الختامي",
            en: "Tip: write three real defects in your closing evaluation",
          },
          body: {
            ar: "مقيّم خارجي يثق بمن يرى عيوب نظامه ويخطط إصلاحها أكثر ممن يعلن كمالًا. عيوب موثقة بخطة دليل نضج تعاون، وهي أثمن ما تحمله لمشروعك وفريقك التاليين.",
            en: "An external evaluator trusts whoever sees their system's defects and plans fixing them more than whoever declares perfection. Documented defects with a plan are collaboration maturity evidence, the most valuable thing you carry to your next project and team.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "محاكاة مسرحية نظيفة بلا احتكاك ولا بوابات ملزمة",
          en: "A theatrical clean simulation without friction or binding gates",
        },
        body: {
          ar: "دفع مباشر وموافقات مجاملة وبلا تعارض ولا أحمر يعني أنك مثلت أدوات لا نظام تعاون. بوابات ملزمة من أول يوم واحتكاكات مقصودة موثقة هي ما يجعل المشروع دليلًا قابلًا للفحص.",
          en: "Direct pushes, courtesy approvals and no conflict or red mean you acted tools, not a collaboration system. Binding gates from day one and documented deliberate frictions make the project checkable evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نطاق منتج متضخم يبتلع هدف التعاون",
          en: "A bloated product scope swallowing the collaboration goal",
        },
        body: {
          ar: "منتج بعشر قدرات لم تكتمل واحدة يخفي فشل نظام العمل خلف انشغال بناء. ثلاث إلى خمس قدرات مكتملة مشحونة بإصدار موثق تثبت تعاونًا أكثر من مشروع عملاق مهجور في فروع.",
          en: "A product of ten capabilities none completed hides work-system failure behind building busyness. Three to five complete capabilities shipped in a documented release prove more collaboration than a giant project abandoned in branches.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "سر أو قوة عمياء أو دمج أحمر بحجة أنها محاكاة",
          en: "A secret, blind force or red merge excused as simulation",
        },
        body: {
          ar: "الممنوعات في المحاكاة ممنوعات لأن العادة تتكون هنا؛ كسرها بلا ثمن يعلّم كسرها بثمن لاحقًا. عامل مستودع المشروع كإنتاج حقيقي في الأسرار والصلاحيات والبوابات، فهذا جوهر التدريب.",
          en: "Prohibitions in simulation are prohibitions because habit forms here; breaking them costlessly teaches breaking them costly later. Treat the project repository as real production in secrets, permissions and gates; that is the training's essence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خطة محاكاة مكتوبة قبل أول ميزة",
          en: "Exercise 1: a written simulation plan before the first feature",
        },
        prompt: {
          ar: "اكتب في قضية تأسيس منتجك ونطاق إصداره الأول وأدوارك واحتكاكاتك المقصودة وممنوعاتك ومعايير قبولك، قبل كتابة أي ميزة، واربطها بلوحة ومَعلم.",
          en: "Write in a founding issue your product, first-release scope, roles, deliberate frictions, prohibitions and acceptance criteria, before writing any feature, linking it to board and milestone.",
        },
        requirements: {
          ar: [
            "نطاق ثلاث إلى خمس قدرات بقبول واضح لكل قضية قدرة.",
            "احتكاكات مقصودة مسماة: تعارض وأحمر ومراجعة حاجبة وقضية غامضة.",
            "ممنوعات صريحة ومعايير قبول معلنة قبل التنفيذ لا بعده.",
          ],
          en: [
            "Scope of three to five capabilities with clear acceptance per capability issue.",
            "Named deliberate frictions: conflict, red, blocking review and vague issue.",
            "Explicit prohibitions and acceptance criteria declared before execution, not after.",
          ],
        },
        hint: {
          ar: "إن لم تستطع كتابة معيار قبول قابل للفحص لبند ما، فالبند أمنية لا معيار؛ أعد صياغته حتى يصبح له دليل رابط أو سجل أو حالة.",
          en: "If you cannot write a checkable acceptance criterion for an item, it is a wish, not a criterion; rephrase it until it has link, log or state evidence.",
        },
        solution: {
          language: "bash",
          code: `gh issue create --title "plan: v1.0 scope, roles, frictions, acceptance" --body-file plan.md
gh issue create --title "feat: core capability one" --label priority-high
gh issue create --title "feat: core capability two" --label priority-high
gh issue list --state open`,
          explanation: {
            ar: "خطة معلنة قبل التنفيذ بنطاق محدود واحتكاكات مسماة وممنوعات ومعايير قابلة للفحص؛ المحاكاة عقد مع نفسك وفريقك لا ارتجال يبرر اختصاراته.",
            en: "A plan declared before execution with limited scope, named frictions, prohibitions and checkable criteria; simulation is a contract with yourself and team, not improvisation justifying shortcuts.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ملف أدلة قبول وتقييم غريب صارم",
          en: "Exercise 2: an acceptance evidence file and strict stranger evaluation",
        },
        prompt: {
          ar: "بعد الشحن اكتب ملف أدلة مرتبًا ببنود معايير القبول رابطًا وتعليل إثبات لكل بند، وثلاثة عيوب حقيقية في نظامك وخطة إصلاحها، وشاركه شريك مراجعة إن وجد.",
          en: "After shipping, write an evidence file ordered by acceptance-criteria items with a link and proof reasoning per item, and three real defects in your system with their fix plan, sharing it with a review partner if present.",
        },
        requirements: {
          ar: [
            "كل بند قبول له رابط دليل وجملة ما يثبته، بلا إغراق روابط.",
            "ثلاثة عيوب حقيقية محددة لا عبارات تواضع عامة، بخطة إصلاح.",
            "حكم صريح: هل يستطيع فريق جديد فهم العمل والشحن من المستودع وحده؟",
          ],
          en: [
            "Every acceptance item has an evidence link and a sentence of what it proves, without link flooding.",
            "Three specific real defects, not general humility phrases, with a fix plan.",
            "An explicit judgment: can a new team understand working and shipping from the repository alone?",
          ],
        },
        hint: {
          ar: "اقرأ مستودعك كغريب لم يرك تعمل: كل ما تحتاج شرحه شفهيًا فجوة توثيق أو نظام، سجله عيبًا بدل شرحه واعتباره منجزًا.",
          en: "Read your repository as a stranger who never saw you work: everything needing oral explanation is a documentation or system gap; record it as a defect instead of explaining it and counting it done.",
        },
        solution: {
          language: "bash",
          code: `gh pr list --state merged --limit 10
gh release list
gh issue list --state all --limit 20
cat > ACCEPTANCE.md << 'MD'
# دليل قبول
- Gate founding: protection, templates, board links...
- Small requests: merged PR links with descriptions...
- Real review: blocking note link and fix reply...
- Conflict and rebase: documented resolution links...
- Required CI: green checks and treated red log...
- Documented release: tag and changelog link...
- Three defects and fix plan: ...
MD
git switch -c docs/acceptance-evidence
git add ACCEPTANCE.md
git commit -m "docs: acceptance evidence and evaluation"
git push -u origin docs/acceptance-evidence
gh pr create --fill`,
          explanation: {
            ar: "أدلة مرتبة ببنود قبول معلنة وعيوب حقيقية بخطة إصلاح تمر هي نفسها بطلب ومراجعة؛ المشروع يختم بنظام تعاون يقيّم نفسه بصدق.",
            en: "Evidence ordered by declared acceptance items and real defects with a fix plan, itself passing through request and review; the project closes with a collaboration system honestly evaluating itself.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع الوحدة محاكاة نظام تعاون لا منتج فقط: بوابات ملزمة من أول يوم ونطاق صغير مكتمل مشحون.",
      "أدوار مخطط ومنفذ ومراجع ومسؤول إصدار، بشريك حقيقي أو فصل زمني صارم، وممنوعات لا تستثنى بحجة محاكاة.",
      "احتكاكات مقصودة موثقة — تعارض وأحمر ومراجعة حاجبة وقضية غامضة — هي المنهج الفعلي ودليل الصمود.",
      "معايير قبول معلنة قبل التنفيذ ببنود قابلة للفحص وأدلة روابط وسجلات، لا انطباعات إكمال.",
      "إصدار دلالي موثق وتقييم غريب بثلاثة عيوب وخطة إصلاح محفظة تعاون أبلغ من ادعاء مهارة.",
    ],
    takeawaysEn: [
      "The unit project simulates a collaboration system, not only a product: binding gates from day one and a small complete shipped scope.",
      "Planner, implementer, reviewer and release-owner roles, with a real partner or strict time separation, and prohibitions never exempted as simulation.",
      "Documented deliberate frictions—conflict, red, blocking review and vague issue—are the actual curriculum and holding evidence.",
      "Acceptance criteria declared before execution as checkable items with link and log evidence, not completion impressions.",
      "A documented semantic release and stranger evaluation with three defects and a fix plan are a collaboration portfolio more eloquent than a skill claim.",
    ],
    glossary: [
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "معايير قبول: بنود معلنة قبل التنفيذ قابلة للفحص بأدلة روابط وسجلات وحالات لا انطباعات.",
          en: "Acceptance criteria: items declared before execution, checkable by link, log and state evidence, not impressions.",
        },
      },
      {
        term: "GitHub Flow",
        definition: {
          ar: "سير عمل `GitHub`: فرع قصير من الرئيسي وطلب سحب ومراجعة وفحوص ودمج ونشر، دورة تعاون خفيفة متكررة.",
          en: "GitHub Flow: a short branch from main, pull request, review, checks, merge and deploy—a light repeated collaboration cycle.",
        },
      },
      {
        term: "Simulation",
        definition: {
          ar: "محاكاة: بيئة عمل مصممة ببوابات واحتكاكات مقصودة تثبت نظام تعاون تحت ضغط قبل فريق حقيقي.",
          en: "Simulation: a designed work environment with gates and deliberate frictions proving a collaboration system under pressure before a real team.",
        },
      },
      {
        term: "Evidence",
        definition: {
          ar: "دليل قبول: رابط أو سجل أو حالة يفحصها مقيّم خارجي فيتحقق من بند دون شرح شفهي من صاحبه.",
          en: "دليل قبول: a link, log or state an external evaluator inspects to verify an item without its owner's oral explanation.",
        },
      },
      {
        term: "Retrospective",
        definition: {
          ar: "مراجعة ختامية: فحص ما نجح وتأجل وانكسر في عمل منجز بخطة إصلاح، ذاكرة تحسين لا جلسة لوم.",
          en: "A retrospective: examining what succeeded, postponed and broke in finished work with a fix plan—improvement memory, not a blame session.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// git-unit-2-project-demo.js
// يحاكي بوابة القبول: كل معيار يحتاج دليلًا،
// وحظر مكسور واحد يُفشل بنده حتى لو عمل المنتج.

const criteria = [
  { item: "Gate founding", evidence: "protection+templates+board links", pass: true },
  { item: "Small described requests", evidence: "3 merged PRs", pass: true },
  { item: "Real review", evidence: "blocking note + fix reply", pass: true },
  { item: "Conflict merged intents", evidence: "documented resolution", pass: true },
  { item: "Required CI honest", evidence: "green checks + treated red log", pass: true },
  { item: "Documented release", evidence: "annotated tag + changelog", pass: true },
  { item: "No direct push to main", evidence: "history audit", pass: true },
];

let failed = 0;
for (const c of criteria) {
  console.log((c.pass ? "PASS" : "FAIL") + "  " + c.item + "  [" + c.evidence + "]");
  if (!c.pass) failed += 1;
}
console.log("Acceptance: " + (criteria.length - failed) + "/" + criteria.length + " items");

// منتج يعمل بحظر مكسور ما زال يفشل.
const productWorks = true;
const directPushHappened = true;
console.log("Product works: " + productWorks +
  ", but direct push happened: " + directPushHappened +
  " -> gate item FAILS despite working product");
console.log("Lesson: the project measures a collaboration system, not only a product.");`,
    quiz: [
      {
        questionAr:
          "منتج محاكاتك يعمل كاملًا لكنك دفعت مباشرة للرئيسي مرتين ودمجت بلا مراجعة. ما حكم معايير القبول؟",
        questionEn:
          "Your simulation product works fully but you pushed directly to main twice and merged without review. What is the acceptance judgment?",
        optionsAr: [
          "ناجح لأن المنتج يعمل وهو الهدف",
          "ناجح إن كان الدفع سريعًا ومبررًا بضغط وقت",
          "بنود البوابات والمراجعة فاشلة رغم عمل المنتج، لأن المشروع يقيس نظام تعاون تحت قاعدة لا منتجًا فقط، والممنوعات معلنة قبل التنفيذ",
          "يعاد تسمية الدفع المباشر دمجًا سريعًا فينجح",
        ],
        optionsEn: [
          "Passing because the product works and that is the goal",
          "Passing if pushing was fast and justified by time pressure",
          "Gate and review items fail despite the working product, because the project measures a collaboration system under rules, not only a product, and prohibitions were declared before execution",
          "Rename direct pushing as fast merging and it passes",
        ],
        answer: 2,
        explanationAr:
          "معايير معلنة قبل التنفيذ لا يعاد تفسيرها بعد كسرها؛ محفظة التعاون دليل عادة تحت بوابة لا نتيجة منتج وحده.",
        explanationEn:
          "Criteria declared before execution are not reinterpreted after breaking them; a collaboration portfolio evidences habit under a gate, not product result alone.",
      },
      {
        questionAr:
          "محاكاتك مرت بلا تعارض ولا فحص أحمر ولا ملاحظة مراجعة واحدة. ما القراءة الصارمة؟",
        questionEn:
          "Your simulation passed with no conflict, no red check and not one review note. What is the strict reading?",
        optionsAr: [
          "إتقان كامل يستحق أعلى تقييم",
          "الفريق مثالي ولا يحتاج بوابات",
          "المنتج صغير جدًا فقط",
          "نظافة مفرطة علامة تمثيل لم يختبر النظام؛ اصنع احتكاكات مقصودة موثقة وعالجها حتى يثبت صمود البوابات والآداب تحت ضغط",
        ],
        optionsEn: [
          "Complete mastery deserving top evaluation",
          "The team is ideal and needs no gates",
          "Only that the product is very small",
          "Excessive cleanliness is a sign of acting that never tested the system; manufacture documented deliberate frictions and treat them until gates and etiquette prove holding under pressure",
        ],
        answer: 3,
        explanationAr:
          "نظام تعاون يثبت عند الاحتكاك لا في الطقس المثالي؛ أدلة تعارض وأحمر ومراجعة حاجبة هي ما يفحصه مقيّم خارجي.",
        explanationEn:
          "A collaboration system proves itself at friction, not in perfect weather; conflict, red and blocking-review evidence is what an external evaluator inspects.",
      },
      {
        questionAr:
          "تعمل وحدك بلا شريك مراجعة. كيف تجعل المحاكاة صادقة لا تمثيلًا ذاتيًا متساهلًا؟",
        questionEn:
          "You work alone without a review partner. How do you make simulation honest, not lenient self-acting?",
        optionsAr: [
          "فصل أدوار زمنيًا ومراجعة غدًا بعين غريبة بمعايير معلنة مسبقًا وبوابات ملزمة وملاحظة حاجبة موثقة وتقييم ختامي بعيوب حقيقية",
          "الموافقة على طلباتك فورًا لأنك تعرف قصدك",
          "إلغاء حماية الرئيسي لعدم وجود فريق",
          "كتابة مراجعات مدح لنفسك في كل طلب",
        ],
        optionsEn: [
          "Separate roles in time, review tomorrow with stranger eyes under pre-declared criteria and binding gates, with a documented blocking note and closing evaluation of real defects",
          "Approve your requests immediately because you know your intent",
          "Cancel main protection for lack of a team",
          "Write praise reviews of yourself on every request",
        ],
        answer: 0,
        explanationAr:
          "الصدق يأتي من معايير سابقة وبوابات لا تستثنيك وفاصل زمني يصنع غربة، لا من ادعاء أدوار بلا قيود ملزمة.",
        explanationEn:
          "Honesty comes from prior criteria, gates not exempting you and a time gap creating strangeness, not from claiming roles without binding constraints.",
      },
      {
        questionAr:
          "نطاق منتجك تضخم لعشر قدرات ولم يشحن شيء بعد شهر. ما قرار المشروع الأسلم؟",
        questionEn:
          "Your product scope bloated to ten capabilities and nothing shipped after a month. What is the soundest project decision?",
        optionsAr: [
          "الاستمرار حتى تكتمل العشر مهما طال",
          "قطع النطاق بوعي لثلاث إلى خمس قدرات مكتملة وشحن إصدار موثق وتأجيل الباقي بقضايا معللة، فالمشروع يثبت نظام شحن لا طموح نطاق",
          "حذف القضايا الزائدة بصمت وإعلان اكتمال",
          "دمج كل الفروع دفعة واحدة بلا مراجعة",
        ],
        optionsEn: [
          "Continue until all ten complete however long",
          "Cut scope deliberately to three to five complete capabilities, ship a documented release and postpone the rest with reasoned issues, for the project proves a shipping system, not scope ambition",
          "Silently delete extra issues and declare completion",
          "Merge all branches at once without review",
        ],
        answer: 1,
        explanationAr:
          "قطع نطاق موثق قرار تخطيط ناضج ينتج إصدارًا يثق به، بينما تضخم بلا شحن يخفي فشل نظام العمل خلف انشغال بناء.",
        explanationEn:
          "Documented scope cutting is a mature planning decision producing a trusted release, while bloat without shipping hides work-system failure behind building busyness.",
      },
    ],
  },
];
