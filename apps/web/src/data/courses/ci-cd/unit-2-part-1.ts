import type { CourseLesson } from "@/data/course-types";

export const cicdUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "versioning-releases-changelog",
    titleAr:
      "الإصدارات والنسخ وسجل التغييرات (Versioning, Releases & Changelog): من الالتزام إلى نسخة يثق بها المستخدم",
    titleEn:
      "Versioning, releases, and changelog: from commit to a version users trust",
    summaryAr:
      "أثر بلا هوية لا يُدار. هذا الدرس يمنح كل إصدار رقمًا دلاليًا (Semantic Versioning) ووسمًا (Tag) وملاحظات تغيير (Release Notes) مولّدة من الالتزامات الاتفاقية (Conventional Commits)، ويربط النسخة بالأثر وبصمته، حتى يعرف أي إنسان ما الذي تغير ولماذا وكيف يتراجع.",
    summaryEn:
      "An artifact without identity cannot be managed. This lesson gives every release a semantic version, a tag, and release notes generated from conventional commits, tying the version to the artifact and its digest, so anyone knows what changed, why, and how to roll back.",
    duration: "50 دقيقة",
    source: "https://semver.org/",
    prerequisitesAr: ["أثر واحد مرقّى من درس الآثار.", "وسوم Git أساسية."],
    prerequisitesEn: [
      "One promoted artifact from the artifacts lesson.",
      "Basic Git tags.",
    ],
    objectivesAr: [
      "تطبيق النسخ الدلالي (SemVer) بصدق: كاسر وميزة وإصلاح.",
      "كتابة التزامات اتفاقية (Conventional Commits) تولّد سجل تغييرات مفيدًا.",
      "ربط الوسم والإصدار والأثر والبصمة في سلسلة هوية واحدة.",
      "إدارة نسخ ما قبل الإصدار (Pre-release) وقنوات الاستقرار.",
      "تخطيط إلغاء ميزة (Deprecation) بمهلة وتواصل لا كسر مفاجئ.",
    ],
    objectivesEn: [
      "Apply semantic versioning honestly: breaking, feature, fix.",
      "Write conventional commits that generate a useful changelog.",
      "Tie tag, release, artifact, and digest into one identity chain.",
      "Manage pre-release versions and stability channels.",
      "Plan a feature deprecation with notice and communication, not a surprise break.",
    ],
    explanationAr: [
      "النسخ الدلالي (Semantic Versioning — SemVer) عقد تواصل برقم ثلاثي MAJOR.MINOR.PATCH: زيادة الكبير تعني كسر توافق يجب أن يستعد له المستهلك، والصغير ميزة متوافقة رجعيًا، والرقعة إصلاح متوافق. الرقم ليس زينة تسويقية؛ مكتبة تكسر واجهتها في رقعة تخون عقدها وتكسر بناء مستهلكيها صامتًا. ما قبل 1.0.0 استثناء معلن: الواجهة غير مستقرة والكسر في الصغير متوقع.",
      "الالتزامات الاتفاقية (Conventional Commits) صيغة رسالة: نوع ونطاق ووصف، كـfeat(cart): add coupon أو fix(pay): rounding. منها تولّد أدوات رقم النسخة التالي وسجل التغييرات آليًا: feat ترفع الصغير، fix الرقعة، وBREAKING CHANGE الكبير. لكن الأتمتة لا تعفي من وصف يفهمه إنسان؛ سجل تغييرات مولّد من رسائل غامضة غامضٌ آليًا.",
      "سلسلة الهوية: التزام برقم SHA يبني أثرًا ببصمة Digest يوسم بنسخة v1.5.0 وينشر إصدارًا بملاحظات وروابط أثر. أي سؤال «ما الذي يعمل الآن؟ وما الذي تغير عنه؟» يجاب من هذه السلسلة بلا ذاكرة بشرية. وسم متحرك كـlatest راحة للتجربة لا هوية للإنتاج؛ الإنتاج يثبت نسخة أو بصمة دائمًا.",
      "ملاحظات إصدار جيدة تجيب المستخدم لا المطور: ما الجديد بلغة فائدته، ما الكاسر وكيف يهاجر، ما أُصلح، وما أُلغي وبمهلة كم. إلغاء ميزة (Deprecation) عملية تواصل: إعلان، تحذير في الشيفرة والسجلّات، مهلة نسخ أو زمن، بديل موثق، ثم إزالة في كبير. كسر مفاجئ بلا مهلة يحول مستخدميك لمختبرين غاضبين.",
    ],
    explanationEn: [
      "Semantic versioning (SemVer) is a communication contract in a three-part number MAJOR.MINOR.PATCH: major means breaking compatibility consumers must prepare for, minor a backward-compatible feature, patch a compatible fix. The number is not marketing decoration; a library breaking its interface in a patch betrays its contract and silently breaks consumers' builds. Pre-1.0.0 is a declared exception: the interface is unstable and breaks in minor are expected.",
      "Conventional commits are a message format: type, scope, description, like feat(cart): add coupon or fix(pay): rounding. Tools generate the next version number and changelog from them: feat bumps minor, fix bumps patch, BREAKING CHANGE bumps major. But automation does not excuse human-readable description; a changelog generated from vague messages is automatically vague.",
      "The identity chain: a commit SHA builds an artifact with a digest, tagged v1.5.0, published as a release with notes and artifact links. Any question 'what is running now, and what changed from it?' is answered from this chain without human memory. A moving tag like latest is a convenience for trying, not a production identity; production always pins a version or digest.",
      "Good release notes answer the user, not the developer: what is new in benefit language, what breaks and how to migrate, what was fixed, what is deprecated and with what notice. Deprecation is a communication process: announcement, warnings in code and logs, a version or time notice period, a documented alternative, then removal in a major. A surprise break without notice turns your users into angry testers.",
    ],
    sections: [
      {
        title: {
          ar: "من التزامات اتفاقية إلى نسخة مولّدة",
          en: "From conventional commits to a generated version",
        },
        paragraphs: {
          ar: [
            "سير عمل الإصدار يقرأ الالتزامات منذ آخر وسم، يحسب الرقم التالي، يولّد سجل تغييرات مصنفًا (ميزات وإصلاحات وكاسر)، ينشئ وسمًا وإصدارًا ويرفق الأثر وبصمته. الإنسان يراجع مسودة الإصدار قبل النشر؛ الأتمتة تجهز والحكم البشري يتحقق من الكاسر خاصة.",
            "احمِ الوسوم بقواعد مستودع: لا حذف ولا إعادة توجيه لوسم إصدار منشور، لأن أنظمة كثيرة ثبتته مرجعًا. وسم خاطئ يعالج بنسخة رقعة جديدة لا بتحريك الوسم صامتًا.",
          ],
          en: [
            "The release workflow reads commits since the last tag, computes the next number, generates a categorized changelog (features, fixes, breaking), creates a tag and release, and attaches the artifact and digest. A human reviews the draft release before publishing; automation prepares and human judgment verifies especially the breaking changes.",
            "Protect tags with repository rules: no deleting or moving a published release tag, because many systems pinned it as reference. A wrong tag is handled with a new patch version, not by silently moving the tag.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "on:\n  push: { branches: [main] }\njobs:\n  release-please:\n    runs-on: ubuntu-latest\n    permissions: { contents: write, pull-requests: write }\n    steps:\n      - uses: googleapis/release-please-action@v4\n        with: { release-type: node }\n# feat → minor · fix → patch · BREAKING CHANGE → major",
          explanation: {
            ar: "طلب إصدار متراكم يراجعه إنسان ثم يوسم وينشر عند دمجه.",
            en: "An accumulating release PR a human reviews, then tags and publishes on merge.",
          },
          expectedOutput:
            "release PR: v1.5.0 (3 features, 5 fixes, 0 breaking)",
        },
        table: {
          title: {
            ar: "قرار: أي رقم ترفع؟",
            en: "Decision: which number do you bump?",
          },
          headers: {
            ar: ["التغيير", "الرفع", "مثال", "يستعد المستهلك؟"],
            en: ["Change", "Bump", "Example", "Consumer prepares?"],
          },
          rows: [
            {
              cellsAr: [
                "إزالة حقل API",
                "MAJOR",
                "discount إلى discounts[]",
                "نعم: هجرة مطلوبة",
              ],
              cellsEn: [
                "Removing an API field",
                "MAJOR",
                "discount to discounts[]",
                "Yes: migration required",
              ],
            },
            {
              cellsAr: [
                "ميزة متوافقة",
                "MINOR",
                "كوبونات جديدة اختيارية",
                "لا: ترقية آمنة",
              ],
              cellsEn: [
                "Compatible feature",
                "MINOR",
                "New optional coupons",
                "No: safe upgrade",
              ],
            },
            {
              cellsAr: [
                "إصلاح خطأ",
                "PATCH",
                "تقريب ضريبة خاطئ",
                "لا: رقّ فورًا",
              ],
              cellsEn: [
                "Bug fix",
                "PATCH",
                "Wrong tax rounding",
                "No: upgrade immediately",
              ],
            },
            {
              cellsAr: [
                "تجربة غير مستقرة",
                "pre-release",
                "1.6.0-beta.2",
                "فقط من اختار التجربة",
              ],
              cellsEn: [
                "Unstable trial",
                "pre-release",
                "1.6.0-beta.2",
                "Only opt-in testers",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قنوات وما قبل إصدار: تجربة بلا مخاطرة بالعقد",
          en: "Channels and pre-releases: trying without risking the contract",
        },
        paragraphs: {
          ar: [
            "نسخ ما قبل الإصدار بلاحقة مثل ‎1.6.0-beta.2‎ لا تثبتها الأنظمة المستقرة تلقائيًا، فتصلح لتجربة مبكرة بملاحظات واضحة أنها غير مستقرة. قنوات كـstable وbeta وnightly تفصل جمهور المخاطرة: متحمسون يجربون الجديد ومحافظون يبقون على المستقر، وكل قناة أثر معروف الهوية.",
            "لا تنشر beta فوق stable بنفس الوسم المتحرك دون إعلان؛ من ثبت latest أمس قد يستيقظ على كسر اليوم. القناة عقد جمهور لا مجرد اسم وسم.",
          ],
          en: [
            "Pre-release versions with a suffix like 1.6.0-beta.2 are not auto-pinned by stable systems, suiting early trials with clear instability notes. Channels like stable, beta, and nightly separate risk audiences: enthusiasts try the new, conservatives stay stable, and every channel is an artifact of known identity.",
            "Do not publish beta over stable under the same moving tag unannounced; whoever pinned latest yesterday may wake to a break today. A channel is an audience contract, not merely a tag name.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# هوية كاملة: نسخة ووسم وبصمة أثر\ngit tag -a v1.5.0 -m "Store 1.5.0: coupons" 9f2c1ab\ndocker buildx imagetools inspect ghcr.io/sanad/store:v1.5.0\n# Digest: sha256:7be1...  ← ما يثبته الإنتاج فعلًا',
          explanation: {
            ar: "الوسم يسمي والبصمة تثبت؛ الإنتاج يثبت البصمة.",
            en: "The tag names and the digest pins; production pins the digest.",
          },
          expectedOutput: "v1.5.0 → sha256:7be1c4… (immutable)",
        },
      },
      {
        title: {
          ar: "ملاحظات إصدار يقرأها إنسان",
          en: "Release notes a human reads",
        },
        paragraphs: {
          ar: [
            "هيكل عملي: أبرز الجديد بجمل فائدة، كاسر وخطوات هجرة، إصلاحات، إلغاءات بمهل، وشكر مساهمين. اربط كل بند بطلب دمجه لمن أراد العمق، لكن لا تجعل القارئ يحفر في طلبات ليفهم أثر التغيير عليه.",
            "إصدار أمني يذكر الشدة والمكونات المتأثرة وخطوة الترقية العاجلة دون تفاصيل استغلال تعلّم المهاجم قبل ترقية الجميع. توقيت الإفصاح جزء من مسؤولية الإصدار.",
          ],
          en: [
            "A practical structure: headline new items in benefit sentences, breaking with migration steps, fixes, deprecations with notice periods, and contributor thanks. Link each item to its PR for depth, but never make readers dig through PRs to understand a change's effect on them.",
            "A security release states severity, affected components, and the urgent upgrade step without exploit details teaching attackers before everyone upgrades. Disclosure timing is part of release responsibility.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "## v1.5.0 — كوبونات الخصم\n### جديد\n- كوبونات بنسبة وسقف، تفعيل تدريجي بعلم ميزة.\n### كاسر\n- حقل `discount` صار `discounts[]`؛ هجرة: حدّث قراءة API.\n### إصلاحات\n- تقريب ضريبة عند حدود الكوبون.\n### إلغاء\n- `POST /v1/coupon` يزال في v2.0؛ البديل `/v2/coupons`.",
          explanation: {
            ar: "ملاحظات بفائدة وكاسر وهجرة وإلغاء بمهلة، لا قائمة التزامات خام.",
            en: "Notes with benefit, breaking, migration, and noticed deprecation, not a raw commit list.",
          },
          expectedOutput: "Release v1.5.0 published with artifact + digest",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: latest ليست نسخة",
            en: "Warning: latest is not a version",
          },
          body: {
            ar: "وسم latest يتحرك بلا إعلان؛ تثبيته في إنتاج يعني نشرًا مفاجئًا عند أي إعادة تشغيل. ثبت نسخة أو بصمة وحدّث بقرار مراجع.",
            en: "The latest tag moves unannounced; pinning it in production means a surprise deployment on any restart. Pin a version or digest and update by reviewed decision.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كسر توافق في رقعة",
          en: "Mistake: breaking compatibility in a patch",
        },
        body: {
          ar: "مستهلكون ثبتوا نطاق رقعات آمنًا فكسر بناءهم صامتًا؛ الكاسر كبير مهما صغر حجمه في الشيفرة.",
          en: "Consumers pinned a safe patch range and their builds broke silently; breaking is major however small in code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحريك وسم إصدار منشور",
          en: "Mistake: moving a published release tag",
        },
        body: {
          ar: "أنظمة ثبتت الوسم مرجعًا فتغير محتواه تحتها؛ أصلح بنسخة جديدة واحمِ الوسوم بقواعد.",
          en: "Systems pinned the tag as reference and its content changed beneath them; fix with a new version and protect tags by rules.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ملاحظات أمنية بتفاصيل استغلال مبكرة",
          en: "Mistake: security notes with early exploit details",
        },
        body: {
          ar: "نشر طريقة الاستغلال قبل ترقية المستخدمين يسلّح مهاجمين؛ اذكر الشدة والترقية وأجّل التفاصيل.",
          en: "Publishing the exploitation method before users upgrade arms attackers; state severity and upgrade, defer details.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب النسخة التالية",
          en: "Exercise: compute the next version",
        },
        prompt: {
          ar: "النسخة الحالية 2.3.1 والالتزامات: fix تقريب، feat بحث، fix جلسة، ثم تغيير يزيل حقل API قديمًا. ما النسخة التالية ولماذا؟ ولو غاب الكاسر؟",
          en: "Current version 2.3.1 with commits: rounding fix, search feature, session fix, then a change removing an old API field. What is the next version and why? And without the breaking change?",
        },
        requirements: {
          ar: [
            "تبرير بالعقد لا بحجم الشيفرة.",
            "سطر BREAKING CHANGE في رسالة الالتزام.",
          ],
          en: [
            "Justify by the contract, not code size.",
            "A BREAKING CHANGE line in the commit message.",
          ],
        },
        hint: {
          ar: "أعلى رفع بين الالتزامات يحكم النسخة كلها.",
          en: "The highest bump among commits governs the whole version.",
        },
        solution: {
          language: "text",
          code: "مع الكاسر: 3.0.0 (الكبير يصفر الصغير والرقعة)\nبدونه: 2.4.0 (feat ترفع الصغير وتصفر الرقعة)\nfeat(search): filtered search\nBREAKING CHANGE: removes legacy discount field",
          explanation: {
            ar: "الكاسر واحد يرفع الكبير مهما كثرت الإصلاحات بجانبه.",
            en: "One breaking change bumps major however many fixes accompany it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكتب ملاحظات إصدار أمني",
          en: "Exercise: write security release notes",
        },
        prompt: {
          ar: "ثغرة عالية في تبعية مصادقة أصلحتها رقعة 1.5.1. اكتب ملاحظات من خمسة أسطر: شدة، متأثر، خطوة ترقية، دون تفاصيل استغلال.",
          en: "A high vulnerability in an auth dependency is fixed by patch 1.5.1. Write five-line notes: severity, affected, upgrade step, without exploit details.",
        },
        requirements: {
          ar: ["إلحاح ترقية واضح دون تعليم هجوم.", "ذكر النسخ المتأثرة بدقة."],
          en: [
            "Clear upgrade urgency without teaching attack.",
            "State affected versions precisely.",
          ],
        },
        hint: {
          ar: "المستخدم يحتاج قرار ترقية فوريًا لا درس اختراق.",
          en: "Users need an immediate upgrade decision, not a hacking lesson.",
        },
        solution: {
          language: "markdown",
          code: "## v1.5.1 — إصلاح أمني عاجل\n- شدة عالية في مكوّن المصادقة؛ متأثر: 1.4.0–1.5.0.\n- رقِّ فورًا إلى 1.5.1؛ لا تغيير واجهة ولا هجرة.\n- تفاصيل تقنية تنشر بعد مهلة ترقية معقولة.",
          explanation: {
            ar: "شدة ومتأثر وخطوة واحدة واضحة، والتفاصيل مؤجلة بمسؤولية.",
            en: "Severity, affected, one clear step, details responsibly deferred.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SemVer عقد تواصل: كاسر كبير وميزة صغير وإصلاح رقعة.",
      "التزامات اتفاقية تولّد نسخة وسجلًا، والإنسان يراجع الكاسر.",
      "سلسلة هوية: التزام وأثر وبصمة ووسم وإصدار بملاحظات.",
      "latest قناة متحركة لا هوية إنتاج؛ ثبت نسخة أو بصمة.",
      "إلغاء بمهلة وبديل وتواصل، لا كسر مفاجئ.",
    ],
    takeawaysEn: [
      "SemVer is a communication contract: breaking major, feature minor, fix patch.",
      "Conventional commits generate version and changelog; humans review breaking changes.",
      "Identity chain: commit, artifact, digest, tag, release with notes.",
      "latest is a moving channel, not a production identity; pin version or digest.",
      "Deprecate with notice, alternative, and communication, not surprise breaks.",
    ],
    glossary: [
      {
        term: "Semantic versioning",
        definition: {
          ar: "نسخ دلالي: رقم ثلاثي يعقد التوافق مع المستهلك.",
          en: "Three-part number contracting compatibility with consumers.",
        },
      },
      {
        term: "Conventional commits",
        definition: {
          ar: "التزامات اتفاقية: صيغة رسالة تولّد نسخة وسجل تغييرات.",
          en: "Message format generating version and changelog.",
        },
      },
      {
        term: "Changelog",
        definition: {
          ar: "سجل تغييرات: ما تغير بين نسختين بلغة المستخدم.",
          en: "What changed between versions in user language.",
        },
      },
      {
        term: "Pre-release",
        definition: {
          ar: "ما قبل إصدار: نسخة تجريبية بلاحقة غير مستقرة.",
          en: "Trial version with an unstable suffix.",
        },
      },
      {
        term: "Deprecation",
        definition: {
          ar: "إلغاء تدريجي: إعلان ومهلة وبديل قبل الإزالة.",
          en: "Announcement, notice, and alternative before removal.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Versioning & releases (summary)\n# feat→MINOR · fix→PATCH · BREAKING→MAJOR\n# commit SHA → artifact digest → tag v1.5.0 → release notes\n# production pins a version/digest, never latest",
    quiz: [
      {
        questionAr: "إزالة حقل API في تغيير صغير الشيفرة. أي رفع؟",
        questionEn: "Removing an API field in a small-code change. Which bump?",
        optionsAr: [
          "PATCH لصغر التغيير",
          "MAJOR لأنه كسر توافق مهما صغر",
          "MINOR لأنه تنظيف",
          "لا رفع؛ تغيير داخلي",
        ],
        optionsEn: [
          "PATCH for small change size",
          "MAJOR because it breaks compatibility however small",
          "MINOR because it is cleanup",
          "No bump; internal change",
        ],
        answer: 1,
        explanationAr:
          "العقد مع المستهلك يحكم الرقم لا حجم الأسطر؛ الكاسر كبير دائمًا.",
        explanationEn:
          "The consumer contract governs the number, not line count; breaking is always major.",
      },
      {
        questionAr: "لماذا لا يثبت الإنتاج وسم latest؟",
        questionEn: "Why does production not pin the latest tag?",
        optionsAr: [
          "لأنه أبطأ تنزيلًا",
          "لأن السجل يمنعه",
          "لأنه متحرك بلا إعلان فيعني نشرًا مفاجئًا عند إعادة التشغيل",
          "لأنه لا يحمل بصمة",
        ],
        optionsEn: [
          "It downloads slower",
          "The registry forbids it",
          "It moves unannounced, meaning surprise deployment on restart",
          "It carries no digest",
        ],
        answer: 2,
        explanationAr:
          "الهوية الإنتاجية ثابتة: نسخة أو بصمة تحدث بقرار مراجع لا بحركة وسم.",
        explanationEn:
          "Production identity is fixed: a version or digest updated by reviewed decision, not tag movement.",
      },
      {
        questionAr: "وسم إصدار منشور اكتشفت خطأه. الإصلاح الصحيح؟",
        questionEn: "A published release tag turns out wrong. Correct fix?",
        optionsAr: [
          "تحريك الوسم صامتًا للالتزام الصحيح",
          "حذف الإصدار وإنكار حدوثه",
          "إعادة تسمية المستودع",
          "نسخة رقعة جديدة بملاحظات تصحيح وحماية الوسوم مستقبلًا",
        ],
        optionsEn: [
          "Silently move the tag to the right commit",
          "Delete the release and deny it happened",
          "Rename the repository",
          "A new patch version with correction notes and future tag protection",
        ],
        answer: 3,
        explanationAr:
          "من ثبت الوسم يجب ألا يتغير محتواه تحته؛ التصحيح نسخة جديدة معلنة.",
        explanationEn:
          "Whoever pinned the tag must not have its content change beneath them; correction is a new announced version.",
      },
      {
        questionAr: "ملاحظات إصدار أمني عاجل تتضمن أولًا؟",
        questionEn: "Urgent security release notes include first?",
        optionsAr: [
          "شدة ونسخ متأثرة وخطوة ترقية فورية دون تفاصيل هجوم",
          "خطوات استغلال مفصلة",
          "أسماء من اكتشف الثغرة فقط",
          "اعتذار طويل بلا خطوة عملية",
        ],
        optionsEn: [
          "Severity, affected versions, immediate upgrade step without attack details",
          "Detailed exploitation steps",
          "Only discoverers' names",
          "A long apology with no practical step",
        ],
        answer: 0,
        explanationAr:
          "المستخدم يحتاج قرار ترقية فوريًا؛ تفاصيل الاستغلال تؤجل حتى يرقّي الجميع.",
        explanationEn:
          "Users need an immediate upgrade decision; exploit details wait until everyone upgrades.",
      },
    ],
  },
  {
    slug: "container-images-in-pipeline",
    titleAr:
      "صور الحاويات في خط الأنابيب (Container Images in the Pipeline): بناء ووسم ومسح ودفع إلى سجل (Registry)",
    titleEn:
      "Container images in the pipeline: build, tag, scan, and push to a registry",
    summaryAr:
      "الصورة هي الأثر الأكمل لخدمة ويب: شيفرة وتبعيات ونظام تشغيل في وحدة واحدة تعمل كما اختبرت أينما نشرت. نبني صورة متجرنا في خط الأنابيب ببناء متعدد المراحل (Multi-stage) صغير وآمن، نوسمها برقم الالتزام والنسخة، نمسح ثغراتها، وندفعها إلى سجل بصلاحيات أقل امتياز.",
    summaryEn:
      "The image is the most complete artifact for a web service: code, dependencies, and OS in one unit running as tested wherever deployed. We build our store image in the pipeline with a small secure multi-stage build, tag it by commit and version, scan its vulnerabilities, and push it to a registry with least-privilege permissions.",
    duration: "55 دقيقة",
    source: "https://docs.docker.com/build/building/multi-stage/",
    prerequisitesAr: [
      "فكرة الحاوية والصورة من كورس Docker أو معرفة أساسية.",
      "أثر وترقية وبصمة من الدروس السابقة.",
    ],
    prerequisitesEn: [
      "Container and image concepts from the Docker course or basics.",
      "Artifact, promotion, and digest from previous lessons.",
    ],
    objectivesAr: [
      "كتابة Dockerfile متعدد المراحل صغير بلا أدوات بناء في صورة التشغيل.",
      "وسم الصور برقم التزام ونسخة وبصمة، لا latest وحده.",
      "مسح ثغرات الصورة وبوابة الشدة قبل الدفع أو بعده بوعي.",
      "دفع الصورة لسجل بصلاحيات أقل امتياز ورمز قصير العمر.",
      "تسريع بناء الصورة بذاكرة طبقات (Layer Cache) وترتيب نسخ ذكي.",
    ],
    objectivesEn: [
      "Write a small multi-stage Dockerfile with no build tools in the runtime image.",
      "Tag images by commit, version, and digest, not latest alone.",
      "Scan image vulnerabilities and gate severity before or after push consciously.",
      "Push the image to a registry with least-privilege short-lived credentials.",
      "Speed image builds with layer cache and smart copy ordering.",
    ],
    explanationAr: [
      "البناء متعدد المراحل (Multi-stage Build) يفصل مرحلة بناء فيها مترجمات وأدوات وتبعيات تطوير، عن مرحلة تشغيل نحيفة تنسخ الناتج فقط على صورة أساس صغيرة. النتيجة صورة أصغر تنزيلًا وأسرع نشرًا وسطح هجوم أقل: لا صدفة ولا مدير حزم ولا شيفرة مصدر زائدة في الإنتاج. مستخدم غير جذري (Non-root) داخل الصورة قاعدة لا خيار.",
      "وسم الصورة هويتها: رقم التزام قصير للتعقب الدقيق، نسخة دلالية للإصدار، واسم فرع للتجريبي. البصمة (Digest) هي الهوية الحقيقية غير القابلة للتعديل؛ الوسوم أسماء متحركة تشير إليها. خط الأنابيب يدفع بوسم الالتزام أولًا، وبعد اجتياز البوابات يضيف وسم النسخة، والنشر يثبت البصمة.",
      "مسح الثغرات (Image Scanning) يقارن حزم نظام التشغيل والتبعيات داخل الصورة بقواعد ثغرات معروفة. صورة أساس قديمة تجر ثغرات نظام لا علاقة لها بشيفرتك؛ تحديث الأساس بانتظام وإعادة بناء دورية حتى بلا تغيير شيفرة جزء من الصيانة. بوّب على حرج وعالٍ له إصلاح، ووثق ما لا إصلاح له بمهلة ومتابعة.",
      "ذاكرة طبقات البناء (Layer Cache) تعيد استخدام طبقات لم تتغير مدخلاتها: انسخ ملفات التبعيات وثبّتها قبل نسخ الشيفرة كلها، فيبقى تثبيت التبعيات مخزنًا عند تغيير سطر شيفرة. وملف ‎.dockerignore‎ يمنع دخول أسرار وملفات ضخمة سياق البناء. في CI ذاكرة بعيدة (Registry Cache) تشارك الطبقات بين تشغيلات على مشغّلات نظيفة.",
    ],
    explanationEn: [
      "A multi-stage build separates a build stage with compilers, tools, and dev dependencies from a lean runtime stage copying only the output onto a small base image. The result is a smaller image, faster to pull and deploy, with less attack surface: no shell, package manager, or extra source in production. A non-root user inside the image is a rule, not an option.",
      "Image tagging is its identity: short commit SHA for precise tracing, semantic version for release, branch name for staging. The digest is the true immutable identity; tags are moving names pointing to it. The pipeline pushes the commit tag first, adds the version tag after gates pass, and deployment pins the digest.",
      "Image scanning compares OS packages and dependencies inside the image against known vulnerability databases. An old base image drags OS vulnerabilities unrelated to your code; regularly updating the base and rebuilding periodically even without code changes is maintenance. Gate on critical and high with fixes, document unfixed ones with deadline and tracking.",
      "Build layer cache reuses layers whose inputs did not change: copy dependency files and install before copying all source, so dependency installation stays cached when one code line changes. A .dockerignore file keeps secrets and huge files out of the build context. In CI, registry cache shares layers between runs on clean runners.",
    ],
    sections: [
      {
        title: {
          ar: "Dockerfile متعدد المراحل للمتجر",
          en: "Multi-stage Dockerfile for the store",
        },
        paragraphs: {
          ar: [
            "مرحلة بناء تثبت كل التبعيات وتبني، ومرحلة تشغيل على صورة Node نحيفة تنسخ الناتج وتبعيات الإنتاج فقط وتعمل بمستخدم غير جذري وفحص صحة (Healthcheck). ثبّت صورة الأساس بنسخة وبصمة عند الإمكان، وحدّثها بطلبات مجدولة كأي تبعية.",
            "لا أسرار في طبقات الصورة أبدًا: سر في طبقة يبقى قابلًا للاستخراج حتى لو حذفته طبقة لاحقة. أسرار البناء بآلية BuildKit السرية المؤقتة، وأسرار التشغيل من بيئة النشر لا من الصورة.",
          ],
          en: [
            "A build stage installs all dependencies and builds; a runtime stage on a slim Node image copies only output and production dependencies, runs as non-root, with a healthcheck. Pin the base image by version and digest where possible, and update it via scheduled PRs like any dependency.",
            "No secrets in image layers ever: a secret in a layer remains extractable even if a later layer deletes it. Build secrets via BuildKit temporary secret mounts; runtime secrets from the deployment environment, not the image.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet:
            '# مرحلة بناء\nFROM node:22-bookworm-slim AS build\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build && npm prune --omit=dev\n# مرحلة تشغيل نحيفة\nFROM node:22-bookworm-slim AS runtime\nENV NODE_ENV=production\nWORKDIR /app\nCOPY --from=build /app/dist ./dist\nCOPY --from=build /app/node_modules ./node_modules\nUSER node\nEXPOSE 3000\nHEALTHCHECK CMD node -e "fetch(\'http://localhost:3000/health\').then(r=>process.exit(r.ok?0:1))"\nCMD ["node", "dist/server.js"]',
          explanation: {
            ar: "بناء كامل ثم تشغيل نحيف غير جذري بفحص صحة وبلا أدوات بناء.",
            en: "Full build then lean non-root runtime with healthcheck and no build tools.",
          },
          expectedOutput:
            "image store:9f2c1ab  148 MB (was 912 MB single-stage)",
        },
        table: {
          title: {
            ar: "قرار: أي وسم لأي غرض؟",
            en: "Decision: which tag for which purpose?",
          },
          headers: {
            ar: ["الوسم", "يشير إلى", "يستخدم في", "ثباته"],
            en: ["Tag", "Points to", "Used in", "Stability"],
          },
          rows: [
            {
              cellsAr: [
                "رقم التزام 9f2c1ab",
                "بناء بعينه",
                "تعقب ونشر تجريبي",
                "ثابت عمليًا",
              ],
              cellsEn: [
                "Commit SHA 9f2c1ab",
                "One exact build",
                "Tracing and staging deploy",
                "Practically fixed",
              ],
            },
            {
              cellsAr: [
                "v1.5.0",
                "إصدار رسمي",
                "إنتاج وتراجع",
                "ثابت بسياسة حماية",
              ],
              cellsEn: [
                "v1.5.0",
                "Official release",
                "Production and rollback",
                "Fixed by protection policy",
              ],
            },
            {
              cellsAr: [
                "main",
                "آخر بناء جذع",
                "تجربة داخلية",
                "متحرك بكل دمج",
              ],
              cellsEn: [
                "main",
                "Latest trunk build",
                "Internal trying",
                "Moves every merge",
              ],
            },
            {
              cellsAr: [
                "latest",
                "آخر دفع أيًا كان",
                "تجربة سريعة فقط",
                "متحرك بلا إعلان",
              ],
              cellsEn: [
                "latest",
                "Last push whatever it was",
                "Quick trying only",
                "Moves unannounced",
              ],
            },
            {
              cellsAr: [
                "بصمة sha256:…",
                "محتوى بعينه",
                "تثبيت إنتاج وتدقيق",
                "غير قابلة للتعديل",
              ],
              cellsEn: [
                "Digest sha256:…",
                "Exact content",
                "Production pinning and audit",
                "Immutable",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بناء ومسح ودفع في سير العمل",
          en: "Build, scan, and push in the workflow",
        },
        paragraphs: {
          ar: [
            "سير العمل يبني بوسم الالتزام، يمسح ببوابة شدة، ثم يدفع للسجل بصلاحية حزم محدودة من رمز التشغيل نفسه لا بمفتاح شخصي طويل العمر. مخرج البصمة يمر لوظيفة النشر لتثبته. دفع قبل المسح أم بعده؟ مسح قبل الدفع يمنع وصول صورة ملوثة للسجل، لكن سجلًا خاصًا بحجر (Quarantine) قد يقبل ثم يمنع النشر؛ المهم ألا تصل صورة غير ممسوحة لإنتاج.",
            "بناء متعدد المعماريات (Multi-arch) عند الحاجة لخوادم ARM وx86 معًا يضاعف زمن البناء؛ ابنِ ما تنشر عليه فعلًا لا كل معمارية ممكنة.",
          ],
          en: [
            "The workflow builds with the commit tag, scans with a severity gate, then pushes to the registry with limited package permission from the run token itself, not a long-lived personal key. The digest output passes to the deploy job to pin. Scan before or after push? Scanning before push keeps a tainted image out of the registry, but a private registry with quarantine may accept then block deployment; what matters is no unscanned image reaches production.",
            "Multi-architecture builds for ARM and x86 servers together multiply build time; build what you actually deploy on, not every possible architecture.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'jobs:\n  image:\n    runs-on: ubuntu-latest\n    permissions: { contents: read, packages: write }\n    outputs: { digest: "${{ steps.push.outputs.digest }}" }\n    steps:\n      - uses: actions/checkout@v4\n      - uses: docker/login-action@v3\n        with:\n          registry: ghcr.io\n          username: ${{ github.actor }}\n          password: ${{ secrets.GITHUB_TOKEN }}\n      - id: push\n        uses: docker/build-push-action@v6\n        with:\n          context: .\n          push: true\n          tags: ghcr.io/sanad/store:${{ github.sha }}\n          cache-from: type=gha\n          cache-to: type=gha,mode=max',
          explanation: {
            ar: "دفع بوسم الالتزام وصلاحية حزم فقط وبصمة مخرجة للنشر وذاكرة طبقات.",
            en: "Push by commit tag with packages-only permission, digest output for deployment, layer cache.",
          },
          expectedOutput: "pushed ghcr.io/sanad/store:9f2c1ab @sha256:7be1…",
        },
      },
      {
        title: {
          ar: "مسح ثغرات وبوابة شدة واعية",
          en: "Vulnerability scanning with a conscious severity gate",
        },
        paragraphs: {
          ar: [
            "أدوات مثل Trivy تمسح الصورة وتخرج تقريرًا مصنفًا؛ بوّب على حرج وعالٍ قابل للإصلاح، وارفع التقرير أثرًا وتتبع ما لا إصلاح له بتذكرة ومهلة وإعادة بناء عند توفر إصلاح أساس. تجاهل ثغرة بملف استثناء موثق بمالك وتاريخ، لا بإطفاء المسح كله عند أول ضجيج.",
            "إعادة بناء دورية مجدولة للصورة نفسها تلتقط إصلاحات أساس جديدة حتى بلا تغيير شيفرة؛ صورة عمرها شهران بلا إعادة بناء تحمل ثغرات معروفة معلومة للجميع.",
          ],
          en: [
            "Tools like Trivy scan the image and emit a classified report; gate on fixable critical and high, upload the report as an artifact, and track unfixed ones with a ticket, deadline, and rebuild when a base fix lands. Ignore a vulnerability via a documented exception file with owner and date, not by disabling scanning at first noise.",
            "Scheduled periodic rebuilds of the same image pick up new base fixes even without code changes; a two-month-old image without rebuild carries known vulnerabilities known to everyone.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '      - name: Scan image\n        uses: aquasecurity/trivy-action@0.28.0\n        with:\n          image-ref: ghcr.io/sanad/store:${{ github.sha }}\n          severity: CRITICAL,HIGH\n          ignore-unfixed: true\n          exit-code: "1"   # بوابة: عالٍ قابل للإصلاح يوقف النشر',
          explanation: {
            ar: "مسح ببوابة حرج وعالٍ قابل للإصلاح قبل أن يصل للإنتاج.",
            en: "Scan gated on fixable critical and high before reaching production.",
          },
          expectedOutput: "Trivy: 0 fixable CRITICAL/HIGH · 3 unfixed tracked",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سر في طبقة لا يموت بحذفه لاحقًا",
            en: "Security: a secret in a layer does not die by later deletion",
          },
          body: {
            ar: "طبقات الصورة تاريخ قابل للاستخراج؛ نسخ ملف أسرار ثم حذفه في طبقة تالية يبقيه في الطبقة الأولى. لا يدخل سر سياق البناء أصلًا، و‎.dockerignore‎ خط دفاع أول.",
            en: "Image layers are extractable history; copying a secrets file then deleting it in a later layer keeps it in the first. No secret enters the build context at all, and .dockerignore is the first defense line.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: صورة واحدة عملاقة بأدوات بناء",
          en: "Mistake: one giant image with build tools",
        },
        body: {
          ar: "مترجمات وتبعيات تطوير وصدفة في الإنتاج سطح هجوم وبطء نشر؛ بناء متعدد المراحل وتشغيل نحيف غير جذري.",
          en: "Compilers, dev dependencies, and a shell in production mean attack surface and slow deploys; multi-stage build and lean non-root runtime.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ الشيفرة كلها قبل تثبيت التبعيات",
          en: "Mistake: copying all source before installing dependencies",
        },
        body: {
          ar: "كل تغيير سطر يبطل ذاكرة التثبيت فيطول البناء دقائق؛ انسخ ملفات القفل وثبّت أولًا ثم الشيفرة.",
          en: "Every one-line change busts the install cache, lengthening builds by minutes; copy lockfiles and install first, then source.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: دفع للسجل بمفتاح شخصي واسع",
          en: "Mistake: pushing to the registry with a broad personal key",
        },
        body: {
          ar: "مفتاح طويل العمر بصلاحيات حساب كامل في أسرار الخط كنز مهاجم؛ رمز تشغيل قصير بصلاحية حزم فقط.",
          en: "A long-lived key with full account permissions in pipeline secrets is an attacker treasure; a short run token with packages-only permission.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صغّر صورة منتفخة",
          en: "Exercise: slim a bloated image",
        },
        prompt: {
          ar: "صورة متجر ٩٠٠ ميغا بمرحلة واحدة فيها تبعيات تطوير وشيفرة مصدر ومستخدم جذري. أعد هيكلتها متعددة المراحل واذكر ثلاث مكاسب مقاسة.",
          en: "A 900 MB single-stage store image contains dev dependencies, source, and root user. Restructure it multi-stage and state three measured gains.",
        },
        requirements: {
          ar: [
            "مرحلة تشغيل تنسخ الناتج وتبعيات إنتاج فقط.",
            "مستخدم غير جذري وفحص صحة.",
          ],
          en: [
            "Runtime stage copies output and production dependencies only.",
            "Non-root user and healthcheck.",
          ],
        },
        hint: {
          ar: "اسأل عن كل ملف في صورة التشغيل: هل يحتاجه الخادم أثناء عمله؟",
          en: "Ask of every runtime file: does the server need it while running?",
        },
        solution: {
          language: "dockerfile",
          code: 'FROM node:22-slim AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . . && RUN npm run build && npm prune --omit=dev\nFROM node:22-slim\nWORKDIR /app\nCOPY --from=build /app/dist ./dist\nCOPY --from=build /app/node_modules ./node_modules\nUSER node\nCMD ["node","dist/server.js"]\n# مكاسب: حجم أقل، نشر أسرع، سطح هجوم أصغر بلا أدوات بناء',
          explanation: {
            ar: "الفصل بين البناء والتشغيل يصغر الحجم والسطح معًا.",
            en: "Separating build from runtime shrinks size and surface together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رتّب بناء ومسح ودفع ونشر",
          en: "Exercise: order build, scan, push, deploy",
        },
        prompt: {
          ar: "رتّب وبرر: دفع للسجل، مسح ثغرات، نشر تجريبي بالبصمة، بناء بوسم التزام، وسم نسخة. أين تقف البوابة الأمنية ولماذا؟",
          en: "Order and justify: push to registry, vulnerability scan, staging deploy by digest, build with commit tag, version tag. Where does the security gate stand and why?",
        },
        requirements: {
          ar: [
            "لا نشر قبل مسح ناجح.",
            "وسم النسخة بعد اجتياز البوابات لا قبلها.",
          ],
          en: [
            "No deployment before a passing scan.",
            "Version tag after gates pass, not before.",
          ],
        },
        hint: {
          ar: "الصورة الملوثة لا يجب أن تحمل اسم إصدار رسمي.",
          en: "A tainted image must not carry an official release name.",
        },
        solution: {
          language: "text",
          code: "بناء بوسم التزام → مسح ببوابة شدة → دفع للسجل\n→ نشر تجريبي بالبصمة → فحص صحة → وسم نسخة رسمي\nالبوابة قبل الدفع/النشر حتى لا تصل صورة ملوثة لبيئة أو اسم إصدار.",
          explanation: {
            ar: "المسح بوابة قبل الثقة، ووسم النسخة شهادة اجتياز لا وعد مسبق.",
            en: "Scanning gates before trust; the version tag certifies passing, not a prior promise.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بناء متعدد المراحل: تشغيل نحيف غير جذري بلا أدوات بناء.",
      "وسم التزام للتعقب ونسخة للإصدار وبصمة لتثبيت الإنتاج.",
      "مسح ثغرات ببوابة شدة وإعادة بناء دورية لالتقاط إصلاحات الأساس.",
      "لا سر في طبقة صورة أو سياق بناء أبدًا.",
      "ترتيب نسخ ذكي يبقي ذاكرة التبعيات حية عند تغيير الشيفرة.",
    ],
    takeawaysEn: [
      "Multi-stage build: lean non-root runtime without build tools.",
      "Commit tag for tracing, version for release, digest for production pinning.",
      "Vulnerability scanning with severity gate and periodic rebuilds for base fixes.",
      "No secret in an image layer or build context, ever.",
      "Smart copy order keeps dependency cache alive across code changes.",
    ],
    glossary: [
      {
        term: "Multi-stage build",
        definition: {
          ar: "بناء متعدد المراحل: بناء كامل وتشغيل نحيف منفصلان.",
          en: "Full build and lean runtime separated.",
        },
      },
      {
        term: "Registry",
        definition: {
          ar: "سجل: مخزن صور موسم وبصمات تدفع وتنزّل منه البيئات.",
          en: "Image store with tags and digests environments push and pull.",
        },
      },
      {
        term: "Digest",
        definition: {
          ar: "بصمة: هوية محتوى غير قابلة للتعديل للصورة.",
          en: "Immutable content identity of an image.",
        },
      },
      {
        term: "Layer cache",
        definition: {
          ar: "ذاكرة طبقات: إعادة استخدام طبقات لم تتغير مدخلاتها.",
          en: "Reusing layers whose inputs did not change.",
        },
      },
      {
        term: "Base image",
        definition: {
          ar: "صورة أساس: نقطة بداية نظام وتشغيل تبنى فوقها صورتك.",
          en: "Starting OS/runtime image your image builds upon.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Container images in pipeline (summary)\n# multi-stage: build → lean non-root runtime + healthcheck\n# tag = commit SHA, release = version, production pins digest\n# scan (CRITICAL/HIGH gate) → push (least privilege) → deploy",
    quiz: [
      {
        questionAr: "لماذا بناء متعدد المراحل أأمن لا أصغر فقط؟",
        questionEn: "Why is a multi-stage build safer, not just smaller?",
        optionsAr: [
          "لأنه يخفي الشيفرة عن المطورين",
          "لأنه يمنع المسح",
          "صورة التشغيل بلا مترجمات وصدفة وتبعيات تطوير فتقل أدوات المهاجم",
          "لأنه يلغي الحاجة لوسم",
        ],
        optionsEn: [
          "It hides code from developers",
          "It prevents scanning",
          "Runtime image has no compilers, shell, or dev dependencies, reducing attacker tools",
          "It removes the need for tags",
        ],
        answer: 2,
        explanationAr:
          "كل أداة زائدة في الإنتاج سطح هجوم؛ التشغيل النحيف يحتوي ما يحتاجه الخادم فقط.",
        explanationEn:
          "Every extra tool in production is attack surface; lean runtime holds only what the server needs.",
      },
      {
        questionAr: "نسخت ملف أسرار في طبقة وحذفته في طبقة تالية. الحكم؟",
        questionEn:
          "You copied a secrets file in one layer and deleted it in the next. Verdict?",
        optionsAr: [
          "آمن؛ الحذف يزيله من الصورة",
          "آمن إن كانت الصورة خاصة",
          "يكفي تغيير اسم الملف",
          "السر باقٍ قابل للاستخراج من الطبقة الأولى؛ دوّره وأعد البناء بلا سر",
        ],
        optionsEn: [
          "Safe; deletion removes it from the image",
          "Safe if the image is private",
          "Renaming the file suffices",
          "The secret remains extractable from the first layer; rotate it and rebuild without it",
        ],
        answer: 3,
        explanationAr:
          "الطبقات تاريخ متراكم؛ الحذف اللاحق يخفي ولا يمحو، والسر المكشوف يدور.",
        explanationEn:
          "Layers are accumulated history; later deletion hides but does not erase, and an exposed secret gets rotated.",
      },
      {
        questionAr:
          "بناء صورة بطيء لأن تثبيت التبعيات يعاد كل تغيير سطر. الإصلاح؟",
        questionEn:
          "Image build is slow because dependency install reruns on every one-line change. Fix?",
        optionsAr: [
          "نسخ ملفات التبعيات والتثبيت قبل نسخ الشيفرة كلها لتبقى الطبقة مخزنة",
          "حذف ملف القفل",
          "بناء بلا ذاكرة دائمًا",
          "صورة أساس أكبر",
        ],
        optionsEn: [
          "Copy dependency files and install before copying all source so the layer stays cached",
          "Delete the lockfile",
          "Always build without cache",
          "A bigger base image",
        ],
        answer: 0,
        explanationAr:
          "ترتيب النسخ يحدد إبطال الطبقات؛ التبعيات تتغير نادرًا والشيفرة دائمًا.",
        explanationEn:
          "Copy order determines layer invalidation; dependencies change rarely, source constantly.",
      },
      {
        questionAr: "صورة أساس بثغرة عالية لها إصلاح. بوابة المسح الصحيحة؟",
        questionEn:
          "A base image has a high vulnerability with a fix. Correct scan gate?",
        optionsAr: [
          "تجاهلها لأنها ليست شيفرتنا",
          "فشل البوابة وتحديث الأساس وإعادة البناء قبل النشر",
          "نشر ثم إصلاح لاحقًا بلا تذكرة",
          "إطفاء المسح",
        ],
        optionsEn: [
          "Ignore it since it is not our code",
          "Fail the gate, update the base, and rebuild before deploying",
          "Deploy then fix later without a ticket",
          "Disable scanning",
        ],
        answer: 1,
        explanationAr:
          "ثغرة الأساس تعمل بصلاحيات خدمتك؛ إصلاح متاح يعني بوابة حاجبة وتحديثًا.",
        explanationEn:
          "A base vulnerability runs with your service's privileges; an available fix means a blocking gate and update.",
      },
    ],
  },
  {
    slug: "environments-secrets-oidc",
    titleAr:
      "البيئات والأسرار والهوية (Environments, Secrets & OIDC): نشر بصلاحيات قصيرة العمر وأقل امتياز",
    titleEn:
      "Environments, secrets, and OIDC: deploying with short-lived least-privilege identity",
    summaryAr:
      "النشر يحتاج مفاتيح، والمفاتيح الطويلة العمر في أسرار الخط أخطر ما فيه. هذا الدرس يبني بيئات محمية (Protected Environments) بموافقات وقيود فروع، ويدير أسرارًا بتدوير ونطاق ضيق، ويستبدل بمفاتيح السحابة الدائمة هوية OIDC قصيرة العمر يثبت بها الخط نفسه دون سر مخزن.",
    summaryEn:
      "Deployment needs keys, and long-lived keys in pipeline secrets are its most dangerous part. This lesson builds protected environments with approvals and branch restrictions, manages secrets with rotation and narrow scope, and replaces permanent cloud keys with short-lived OIDC identity the pipeline proves without a stored secret.",
    duration: "55 دقيقة",
    source:
      "https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/about-security-hardening-with-openid-connect",
    prerequisitesAr: [
      "صورة مدفوعة لسجل من الدرس السابق.",
      "مفهوم أقل امتياز من بوابات الجودة.",
    ],
    prerequisitesEn: [
      "An image pushed to a registry from the previous lesson.",
      "Least privilege concept from quality gates.",
    ],
    objectivesAr: [
      "تصميم بيئات تجريبية وإنتاجية محمية بموافقات وقيود نشر.",
      "إدارة أسرار بنطاق ضيق وتدوير مجدول وعدم طباعتها في السجلّات.",
      "استبدال مفاتيح سحابة دائمة بهوية OIDC قصيرة العمر مقيدة بالمستودع والبيئة.",
      "ضبط صلاحيات رمز التشغيل (GITHUB_TOKEN) بأقل امتياز لكل وظيفة.",
      "التحقق من هوية ما نُشر وسجل تدقيق من نشر ماذا ومتى.",
    ],
    objectivesEn: [
      "Design protected staging and production environments with approvals and deployment restrictions.",
      "Manage secrets with narrow scope, scheduled rotation, and never printing them in logs.",
      "Replace permanent cloud keys with short-lived OIDC identity restricted to repository and environment.",
      "Set run token permissions to least privilege per job.",
      "Verify deployed identity and an audit trail of who deployed what and when.",
    ],
    explanationAr: [
      "البيئة (Environment) في GitHub Actions هدف نشر له أسراره ومتغيراته وقواعد حمايته: مراجعون مطلوبون للموافقة، مهلة انتظار، وفروع أو وسوم مسموح لها بالنشر. بيئة إنتاج لا ينشر إليها إلا الجذع أو وسم إصدار وبموافقة إنسان، بينما التجريبية تنشر تلقائيًا من الجذع. فصل الأسرار بحسب البيئة يعني تسرب سر التجريبي لا يفتح الإنتاج.",
      "السر (Secret) قيمة مشفرة لا تظهر في السجلّات مخفية تلقائيًا إن طبعت عرضًا، لكن الإخفاء ليس حماية من كود خبيث يرسلها مشفرة لخارج. إدارة رشيدة: نطاق أضيق ممكن (بيئة لا مستودع كامل)، تدوير مجدول وطارئ عند اشتباه، مالك معروف، ولا سر شخصي لحساب إنسان في خط فريق. ومتغيرات غير سرية في vars علنية بلا تكلفة إخفاء.",
      "OIDC يلغي السر المخزن أصلًا: الخط يطلب رمز هوية قصير العمر (دقائق) من GitHub يثبت المستودع والفرع والبيئة، ومزود السحابة يتحقق منه ويمنح دورًا مؤقتًا مقيدًا بشروط: هذا المستودع فقط، بيئة الإنتاج فقط، صلاحيات نشر فقط. لا مفتاح دائم يتسرب ولا تدوير يدوي ينسى؛ الهوية هي الصلاحية.",
      "صلاحيات رمز التشغيل (GITHUB_TOKEN) تضبط لكل وظيفة: قراءة محتوى افتراضيًا، وكتابة حزم لوظيفة الدفع فقط، وكتابة طلبات لوظيفة التعليق فقط. وظيفة مخترقة بصلاحية قراءة أذاها محدود؛ بصلاحية كتابة شاملة قد تعدل شيفرة ووسومًا وإصدارات. أقل امتياز ليس شعارًا بل تقليل نصف قطر الانفجار عند أسوأ يوم.",
    ],
    explanationEn: [
      "An environment in GitHub Actions is a deployment target with its own secrets, variables, and protection rules: required reviewers for approval, wait timer, and branches or tags allowed to deploy. Production deploys only from trunk or a release tag with human approval, while staging deploys automatically from trunk. Separating secrets by environment means a staging secret leak does not open production.",
      "A secret is an encrypted value masked in logs if accidentally printed, but masking is not protection against malicious code exfiltrating it encoded. Wise management: narrowest scope possible (environment, not whole repository), scheduled and emergency rotation on suspicion, a known owner, and no personal human-account secret in a team pipeline. Non-secret values go in public vars without masking cost.",
      "OIDC eliminates the stored secret entirely: the pipeline requests a short-lived identity token (minutes) from GitHub proving repository, branch, and environment, and the cloud provider verifies it and grants a temporary role restricted by conditions: this repository only, production environment only, deployment permissions only. No permanent key to leak and no manual rotation to forget; identity is the permission.",
      "Run token permissions are set per job: read contents by default, write packages only for the push job, write pull requests only for the comment job. A compromised read-only job does limited harm; with broad write it could modify code, tags, and releases. Least privilege is not a slogan but shrinking the blast radius on the worst day.",
    ],
    sections: [
      {
        title: {
          ar: "بيئتان محميتان: تجريبي تلقائي وإنتاج بموافقة",
          en: "Two protected environments: automatic staging, approved production",
        },
        paragraphs: {
          ar: [
            "نشر التجريبي من الجذع تلقائيًا بعد البوابات بأسرار تجريبية معزولة، ونشر الإنتاج من وسم إصدار فقط وبموافقة مراجع ومهلة انتظار قصيرة للمراجعة الأخيرة. رابط البيئة يعرض في طلب الدمج والتشغيل فيعرف الجميع أين يعمل أي التزام.",
            "موافقة الإنتاج ليست ختمًا أعمى: المراجع يرى ملاحظات الإصدار ونتائج التجريبي وفحوص الصحة، ويوافق أو يرفض بسبب. موافقة بلا معلومات مسرح أمان لا أمان.",
          ],
          en: [
            "Staging deploys automatically from trunk after gates with isolated staging secrets; production deploys only from a release tag with reviewer approval and a short wait timer for final review. The environment URL shows on the PR and run so everyone knows which commit runs where.",
            "Production approval is not a blind stamp: the reviewer sees release notes, staging results, and health checks, and approves or rejects with reason. Approval without information is security theater, not security.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'jobs:\n  deploy-staging:\n    needs: image\n    environment:\n      name: staging\n      url: https://staging.store.example.com\n    runs-on: ubuntu-latest\n    steps:\n      - run: ./scripts/deploy.sh "${{ needs.image.outputs.digest }}"\n  deploy-production:\n    needs: deploy-staging\n    if: startsWith(github.ref, \'refs/tags/v\')\n    environment:\n      name: production   # مراجع مطلوب + وسوم إصدار فقط في الإعدادات\n      url: https://store.example.com\n    runs-on: ubuntu-latest\n    steps:\n      - run: ./scripts/deploy.sh "${{ needs.image.outputs.digest }}"',
          explanation: {
            ar: "تجريبي تلقائي وإنتاج بوسم وموافقة، والأثر نفسه بالبصمة.",
            en: "Automatic staging and tagged approved production, same artifact by digest.",
          },
          expectedOutput: "staging ✓ healthy · production waiting for review",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش هذا الاعتماد؟",
            en: "Decision: where does this credential live?",
          },
          headers: {
            ar: ["الاعتماد", "المكان", "العمر", "النطاق"],
            en: ["Credential", "Home", "Lifetime", "Scope"],
          },
          rows: [
            {
              cellsAr: [
                "هوية نشر سحابة",
                "OIDC بلا تخزين",
                "دقائق",
                "مستودع + بيئة + دور نشر",
              ],
              cellsEn: [
                "Cloud deploy identity",
                "OIDC, no storage",
                "Minutes",
                "Repository + environment + deploy role",
              ],
            },
            {
              cellsAr: [
                "سر تجريبي",
                "أسرار بيئة staging",
                "تدوير مجدول",
                "تجريبي فقط",
              ],
              cellsEn: [
                "Staging secret",
                "staging environment secrets",
                "Scheduled rotation",
                "Staging only",
              ],
            },
            {
              cellsAr: [
                "سر إنتاج",
                "أسرار بيئة production",
                "تدوير مجدول وطارئ",
                "إنتاج وبموافقة",
              ],
              cellsEn: [
                "Production secret",
                "production environment secrets",
                "Scheduled and emergency rotation",
                "Production with approval",
              ],
            },
            {
              cellsAr: [
                "قيمة غير سرية",
                "vars علنية",
                "دائم",
                "الكل بلا إخفاء",
              ],
              cellsEn: [
                "Non-secret value",
                "Public vars",
                "Permanent",
                "Everyone, no masking",
              ],
            },
            {
              cellsAr: [
                "مفتاح شخصي لمطور",
                "لا مكان في الخط",
                "—",
                "ممنوع: حساب إنسان",
              ],
              cellsEn: [
                "Developer's personal key",
                "Nowhere in the pipeline",
                "—",
                "Forbidden: human account",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "OIDC: هوية قصيرة بلا مفتاح مخزن",
          en: "OIDC: short-lived identity with no stored key",
        },
        paragraphs: {
          ar: [
            "إعداد الثقة عند مزود السحابة يشترط مطالبات الرمز (Claims): مستودع sanad/store، بيئة production، وربما وسم إصدار. وظيفة النشر تطلب id-token: write وتتبادل الرمز بدور مؤقت دقائق بصلاحيات نشر محددة. طلب شوكات أو فرع آخر لا يطابق الشروط فيُرفض قبل أي صلاحية.",
            "راجع شروط الثقة كشيفرة أمنية: شرط واسع كأي مستودع في منظمة أو أي فرع يحول OIDC لمفتاح دائم متنكر. الضيق هنا هو الأمان كله.",
          ],
          en: [
            "Trust setup at the cloud provider conditions on token claims: repository sanad/store, environment production, possibly a release tag. The deploy job requests id-token: write and exchanges the token for a minutes-long temporary role with specific deployment permissions. A fork PR or another branch fails conditions and is rejected before any permission.",
            "Review trust conditions as security code: a broad condition like any repository in an organization or any branch turns OIDC into a disguised permanent key. Narrowness here is the entire security.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "jobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment: production\n    permissions:\n      id-token: write   # لطلب رمز هوية OIDC قصير العمر\n      contents: read\n    steps:\n      - uses: aws-actions/configure-aws-credentials@v4\n        with:\n          role-to-assume: arn:aws:iam::123456789012:role/store-deploy\n          aws-region: eu-central-1\n      # لا مفاتيح مخزنة: دور مؤقت مقيد بالمستودع والبيئة",
          explanation: {
            ar: "هوية OIDC بدور مؤقت مقيد، بلا أي مفتاح سحابة مخزن.",
            en: "OIDC identity with a restricted temporary role, no stored cloud key at all.",
          },
          expectedOutput: "assumed role store-deploy (expires in 15m)",
        },
      },
      {
        title: {
          ar: "أسرار بنطاق ضيق وتدوير وسجل تدقيق",
          en: "Narrow-scope secrets, rotation, and audit trail",
        },
        paragraphs: {
          ar: [
            "جرد أسرار دوري: كل سر بمالك وغرض وبيئة وتاريخ تدوير تالٍ. تدوير بلا توقف: أنشئ الجديد، حدّث الخط، تحقق، ألغِ القديم. وسر لا يعرف أحد مالكه أو غرضه يحذف بعد تحقق؛ أسرار يتيمة أبواب منسية.",
            "سجل تدقيق النشر يجيب: من وافق، أي بصمة نشرت، لأي بيئة، ومتى، ومن أي تشغيل. هذا السجل ذهب عند حادث: تعرف آخر تغيير سليم وترجع إليه بدل التخمين تحت الضغط.",
          ],
          en: [
            "A periodic secret inventory: every secret with owner, purpose, environment, and next rotation date. Zero-downtime rotation: create the new, update the pipeline, verify, revoke the old. A secret nobody knows the owner or purpose of gets deleted after verification; orphan secrets are forgotten doors.",
            "A deployment audit trail answers: who approved, which digest deployed, to which environment, when, from which run. This record is gold during an incident: you know the last healthy change and revert to it instead of guessing under pressure.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# جرد أسرار بلا كشف قيم: أسماء ونطاقات فقط\ngh secret list --env production\ngh secret list --env staging\n# تدوير: جديد → تحديث → تحقق نشر → إلغاء قديم",
          explanation: {
            ar: "جرد بالأسماء والنطاقات للتدقيق، والقيم لا تظهر أبدًا.",
            en: "Inventory by names and scopes for audit; values never appear.",
          },
          expectedOutput: "production: DEPLOY_WEBHOOK  (rotated 2026-12-01)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: إخفاء السجلّات ليس حماية",
            en: "Security: log masking is not protection",
          },
          body: {
            ar: "إخفاء قيمة السر عند طباعتها يمنع الفضول العرضي، لكن شيفرة خبيثة داخل وظيفة تستطيع إرسالها مشفرة لخارج. الحماية الحقيقية نطاق ضيق ومراجعة شيفرة الخط وأقل امتياز، لا الإخفاء.",
            en: "Masking a secret value when printed prevents casual exposure, but malicious code inside a job can exfiltrate it encoded. Real protection is narrow scope, pipeline code review, and least privilege, not masking.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار إنتاج على مستوى المستودع كله",
          en: "Mistake: production secrets at whole-repository scope",
        },
        body: {
          ar: "كل وظيفة وطلب يصلها نظريًا؛ انقلها لبيئة إنتاج محمية بموافقة وقيود فرع ووسم.",
          en: "Every job and PR can theoretically reach them; move them to a protected production environment with approval and branch/tag restrictions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شرط ثقة OIDC واسع",
          en: "Mistake: a broad OIDC trust condition",
        },
        body: {
          ar: "أي مستودع أو أي فرع يعني هوية نشر لأي مساهم؛ قيّد بالمستودع والبيئة والوسم بدقة وراجع الشروط كشيفرة.",
          en: "Any repository or branch means deploy identity for any contributor; restrict precisely to repository, environment, and tag, and review conditions as code.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: صلاحيات رمز شاملة لكل وظيفة",
          en: "Mistake: broad token permissions for every job",
        },
        body: {
          ar: "وظيفة فحص بكتابة شاملة مخترقة تعدل شيفرة ووسومًا؛ قراءة افتراضية وكتابة محددة لوظيفة تحتاجها فقط.",
          en: "A compromised check job with broad write modifies code and tags; read by default and specific write only for the job needing it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم حماية بيئة إنتاج",
          en: "Exercise: design production environment protection",
        },
        prompt: {
          ar: "حدد لبيئة إنتاج متجرنا: من يوافق، من أي مرجع ينشر، مهلة انتظار، أسرارها، وصلاحيات وظيفة النشر. وبرر كل قيد بجملة.",
          en: "Specify for our store production environment: who approves, from which ref it deploys, wait timer, its secrets, and deploy job permissions. Justify each restriction in a sentence.",
        },
        requirements: {
          ar: [
            "نشر من وسم إصدار فقط لا من أي فرع.",
            "هوية OIDC بدل مفتاح مخزن إن أمكن.",
          ],
          en: [
            "Deploy only from a release tag, not any branch.",
            "OIDC identity instead of a stored key where possible.",
          ],
        },
        hint: {
          ar: "كل قيد يقلل نصف قطر انفجار خطأ أو اختراق.",
          en: "Each restriction shrinks the blast radius of error or compromise.",
        },
        solution: {
          language: "text",
          code: "موافقة: مراجع مناوب يرى ملاحظات وتجريبيًا سليمًا\nمرجع: وسوم v* فقط · مهلة: 5 دقائق مراجعة أخيرة\nأسرار: بيئة production فقط بتدوير مجدول\nصلاحيات: id-token write + contents read، دور نشر مؤقت OIDC",
          explanation: {
            ar: "قيود متكاملة: إنسان ومرجع وزمن ونطاق وهوية قصيرة.",
            en: "Layered restrictions: human, ref, time, scope, and short identity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: هاجر من مفتاح دائم إلى OIDC",
          en: "Exercise: migrate from a permanent key to OIDC",
        },
        prompt: {
          ar: "خط ينشر بمفتاح سحابة دائم مخزن منذ سنتين. ضع خطوات هجرة بلا توقف: ثقة، دور، اختبار تجريبي، إلغاء قديم، وتحقق.",
          en: "A pipeline deploys with a permanent cloud key stored for two years. Plan zero-downtime migration steps: trust, role, staging test, old-key revocation, verification.",
        },
        requirements: {
          ar: [
            "شروط ثقة ضيقة بالمستودع والبيئة.",
            "إلغاء المفتاح القديم بعد نجاح تجريبي لا قبله.",
          ],
          en: [
            "Trust conditions narrow to repository and environment.",
            "Revoke the old key after staging success, not before.",
          ],
        },
        hint: {
          ar: "ازدواج مؤقت مقصود ثم إلغاء حاسم؛ لا قطع مفاجئ ولا بقاء أبدي.",
          en: "Deliberate temporary overlap then decisive revocation; no sudden cut, no eternal leftover.",
        },
        solution: {
          language: "text",
          code: "1) مزود هوية OIDC ودور نشر بشروط مستودع+بيئة.\n2) وظيفة تجريبي بهوية OIDC ونشر ناجح وفحص صحة.\n3) إنتاج بـOIDC ومراقبة تشغيل كامل.\n4) إلغاء المفتاح الدائم وحذف سره وتوثيق الجرد.",
          explanation: {
            ar: "هجرة متدرجة مختبرة تنتهي بإلغاء لا بتعايش دائم.",
            en: "A gradual tested migration ending in revocation, not permanent coexistence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بيئات محمية: تجريبي تلقائي وإنتاج بموافقة ومرجع مقيد.",
      "أسرار بنطاق بيئة ضيق وتدوير ومالك، ولا مفاتيح شخصية.",
      "OIDC هوية دقائق مقيدة بمستودع وبيئة تلغي السر المخزن.",
      "صلاحيات رمز أقل امتياز لكل وظيفة تقلل نصف قطر الانفجار.",
      "سجل تدقيق نشر يجيب من نشر أي بصمة أين ومتى.",
    ],
    takeawaysEn: [
      "Protected environments: automatic staging, approved production with restricted ref.",
      "Secrets with narrow environment scope, rotation, and owner; no personal keys.",
      "OIDC is minutes-long identity restricted to repository and environment, eliminating stored secrets.",
      "Least-privilege token permissions per job shrink the blast radius.",
      "A deployment audit trail answers who deployed which digest where and when.",
    ],
    glossary: [
      {
        term: "Environment",
        definition: {
          ar: "بيئة: هدف نشر بأسرار وحماية وموافقات خاصة.",
          en: "Deployment target with its own secrets, protection, and approvals.",
        },
      },
      {
        term: "OIDC",
        definition: {
          ar: "هوية اتحادية: رمز قصير يثبت الخط لمزود سحابة بلا سر مخزن.",
          en: "Short token proving the pipeline to a cloud provider without a stored secret.",
        },
      },
      {
        term: "Least privilege",
        definition: {
          ar: "أقل امتياز: صلاحيات بقدر المهمة فقط لكل وظيفة وهوية.",
          en: "Permissions only as much as the task needs, per job and identity.",
        },
      },
      {
        term: "Rotation",
        definition: {
          ar: "تدوير: استبدال سر بجديد وإلغاء القديم بجدولة أو طارئ.",
          en: "Replacing a secret with a new one and revoking the old, scheduled or emergency.",
        },
      },
      {
        term: "Claims",
        definition: {
          ar: "مطالبات: بيانات رمز الهوية كالمستودع والبيئة والمرجع.",
          en: "Identity token data like repository, environment, and ref.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Environments, secrets & OIDC (summary)\n# staging auto · production approval + tag-only + env secrets\n# OIDC short-lived role (repo+environment) > stored cloud key\n# token permissions: read by default, write only where needed",
    quiz: [
      {
        questionAr: "أفضل بديل لمفتاح سحابة دائم في أسرار الخط؟",
        questionEn:
          "Best replacement for a permanent cloud key in pipeline secrets?",
        optionsAr: [
          "مفتاح أطول وأعقد",
          "تشفير المفتاح بكلمة مرور في الشيفرة",
          "مشاركة مفتاح مدير الفريق",
          "هوية OIDC قصيرة العمر مقيدة بالمستودع والبيئة",
        ],
        optionsEn: [
          "A longer, more complex key",
          "Encrypting the key with a password in code",
          "Sharing the team lead's key",
          "Short-lived OIDC identity restricted to repository and environment",
        ],
        answer: 3,
        explanationAr:
          "OIDC يلغي السر المخزن أصلًا؛ هوية دقائق بشروط ضيقة لا تتسرب ولا تنسى تدويرها.",
        explanationEn:
          "OIDC eliminates the stored secret; minutes-long narrowly conditioned identity cannot leak or be forgotten in rotation.",
      },
      {
        questionAr: "أين تعيش أسرار الإنتاج؟",
        questionEn: "Where do production secrets live?",
        optionsAr: [
          "بيئة production محمية بموافقة وقيود مرجع",
          "أسرار مستودع تصلها كل وظيفة",
          "ملف في المستودع مشفرًا باسم غامض",
          "متغيرات vars علنية",
        ],
        optionsEn: [
          "Protected production environment with approval and ref restrictions",
          "Repository secrets every job can reach",
          "A file in the repo encrypted under an obscure name",
          "Public vars",
        ],
        answer: 0,
        explanationAr:
          "نطاق البيئة الضيق مع موافقة ومرجع مقيد يقلل من يصل السر ومتى.",
        explanationEn:
          "Narrow environment scope with approval and restricted ref reduces who reaches the secret and when.",
      },
      {
        questionAr: "شرط ثقة OIDC يقبل أي مستودع في المنظمة. الحكم؟",
        questionEn:
          "An OIDC trust condition accepts any repository in the organization. Verdict?",
        optionsAr: [
          "مريح وآمن بما يكفي",
          "واسع خطير: هوية نشر لأي مساهم؛ قيّد بالمستودع والبيئة",
          "آمن لأن الرمز قصير",
          "مطلوب لعمل OIDC",
        ],
        optionsEn: [
          "Convenient and safe enough",
          "Dangerously broad: deploy identity for any contributor; restrict to repository and environment",
          "Safe because the token is short",
          "Required for OIDC to work",
        ],
        answer: 1,
        explanationAr:
          "قصر العمر لا يعوض اتساع الهوية؛ الضيق في الشروط هو الأمان كله.",
        explanationEn:
          "Short lifetime does not compensate for broad identity; narrow conditions are the whole security.",
      },
      {
        questionAr: "وظيفة فحص أسلوب بصلاحية contents: write. المشكلة؟",
        questionEn: "A lint job with contents: write permission. The problem?",
        optionsAr: [
          "لا مشكلة؛ الصلاحية لا تستخدم",
          "تبطئ الفحص",
          "اختراقها يعدل شيفرة ووسومًا؛ أقل امتياز قراءة فقط لها",
          "تمنع التخزين المؤقت",
        ],
        optionsEn: [
          "No problem; the permission goes unused",
          "It slows the check",
          "Compromising it modifies code and tags; least privilege is read-only for it",
          "It prevents caching",
        ],
        answer: 2,
        explanationAr:
          "الصلاحية غير المستخدمة سطح انفجار مجاني؛ كل وظيفة بقدر مهمتها فقط.",
        explanationEn:
          "Unused permission is free blast radius; every job gets only what its task needs.",
      },
    ],
  },
];
