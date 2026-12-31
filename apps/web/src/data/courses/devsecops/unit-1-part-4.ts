import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit1Part4Lessons: CourseLesson[] = [
  {
    slug: "unit1-project-secure-sample-repo",
    titleAr: "مشروع الوحدة الأولى: تأمين مستودع نموذجي من الصفر",
    titleEn: "Unit 1 Project: Securing a Sample Repository from Zero",
    summaryAr:
      "مشروع تطبيقي يجمع الوحدة: تأخذ مستودعًا نموذجيًا مكشوفًا — شيفرة بلا فحص، تبعيات قديمة، سر مسرب مزيف، صورة ضخمة جذريّة — وتحوله لمستودع محمي ببوابات SAST وSCA وأسرار وصور، مع نموذج تهديدات موثق وخطة فرز، وتقيس قبل وبعد بالأرقام.",
    summaryEn:
      "An applied project combining the unit: take an exposed sample repository — unscanned code, old dependencies, a fake leaked secret, a bloated root image — and turn it into a protected repo with SAST, SCA, secrets, and image gates, a documented threat model and triage plan, measuring before and after in numbers.",
    duration: "120 دقيقة",
    source: "https://owasp.org/www-project-devsecops-guideline/",
    prerequisitesAr: [
      "دروس الوحدة الأولى الستة السابقة كلها.",
      "حساب GitHub ومستودع تجريبي خاص بك.",
    ],
    prerequisitesEn: [
      "All six previous unit-one lessons.",
      "A GitHub account and your own test repository.",
    ],
    objectivesAr: [
      "جرد حالة مستودع مكشوف وقياس خط الأساس الأمني.",
      "تفعيل بوابات الأسرار وSAST وSCA والصور بعتبات مدروسة.",
      "توثيق نموذج تهديدات مختصر وربطه بالبوابات المختارة.",
      "فرز النتائج وإصلاح الأعلى خطورة وقياس التحسن.",
      "كتابة تقرير مشروع مهني قبل/بعد بالأدلة.",
    ],
    objectivesEn: [
      "Inventory an exposed repository and measure its security baseline.",
      "Enable secrets, SAST, SCA, and image gates with considered thresholds.",
      "Document a concise threat model linked to chosen gates.",
      "Triage findings, fix the highest severity, and measure improvement.",
      "Write a professional before/after project report with evidence.",
    ],
    explanationAr: [
      "المشاريع في هذا الكورس ليست تمارين إضافية بل نقطة تجميع: كل درس أعطاك أداة، والمشروع يجبرك على تركيبها معًا على نظام واحد واتخاذ قرارات عتبات وفرز حقيقية. مستودعك النموذجي متعمد الضعف تعليميًا: تطبيق صغير بتبعية قديمة، مفتاح مزيف بصيغة حقيقية في الشيفرة، Dockerfile جذري بأساس كامل، وبلا أي أنبوب. مهمتك تحويله لمستودع تفخر بعرضه في مقابلة عمل، بأدلة قبل وبعد.",
      "الترتيب المهني للعمل: قِس أولًا (خط أساس بعدد النتائج بكل خطورة)، نمذج التهديدات باختصار لتبرير البوابات، فعّل البوابات بتنبيه ثم منع، أصلح الأعلى خطورة، قِس مجددًا، ووثق. من يبدأ بالإصلاح قبل القياس لا يستطيع إثبات التحسن، ومن يفعّل المنع قبل الفرز يغرق فريقه. هذا التسلسل نفسه مهارة مهنية تتجاوز الأدوات.",
      "معيار النجاح ليس صفر نتائج — هدف خيالي يولد قمعًا كاذبًا — بل: لا أسرار حية، لا ثغرات عالية قابلة للإصلاح مفتوحة بلا موعد، بوابات مانعة تعمل على كل طلب سحب، وتقرير صادق بما بقي ولماذا. أمان قابل للإثبات والاستمرار، لا مسرحية نظافة ليوم التسليم.",
    ],
    explanationEn: [
      "Projects in this course are not extra exercises but assembly points: each lesson gave a tool, the project forces combining them on one system with real threshold and triage decisions. Your sample repo is deliberately weak for learning: a small app with an old dependency, a fake key in real format in code, a root Dockerfile on a full base, and no pipeline. Your mission: turn it into a repository you would proudly show in a job interview, with before/after evidence.",
      "The professional work order: measure first (baseline finding counts by severity), model threats briefly to justify gates, enable gates warn-then-block, fix highest severity, measure again, document. Whoever fixes before measuring cannot prove improvement; whoever enables blocking before triage floods the team. This sequence itself is a professional skill beyond tools.",
      "Success is not zero findings — a fantasy goal breeding false suppression — but: no live secrets, no fixable high vulnerabilities open without dates, blocking gates on every pull request, and an honest report of what remains and why. Provable, sustainable security, not a cleanliness performance for delivery day.",
    ],
    sections: [
      {
        title: {
          ar: "المرحلة 1-2: خط الأساس ونموذج التهديدات",
          en: "Stages 1-2: baseline and threat model",
        },
        paragraphs: {
          ar: [
            "ابنِ المستودع النموذجي الضعيف عمدًا بقيم مزيفة فقط، ثم شغّل الفحوص الأربعة بوضع التقرير وسجل الأعداد: أسرار، SAST، تبعيات، صورة. هذا جدول خط الأساس الذي سيقاس عليه كل تحسن. ثم صفحة نموذج تهديدات واحدة: مخطط تدفق، حدود ثقة، خمسة تهديدات STRIDE، وربط كل تهديد ببوابة أو إصلاح في المشروع.",
            "ملاحظة صدق: المشروع ينفذ على حسابك وأدواتك؛ أرقام الأمثلة هنا توضيحية الشكل لا نتائج مشغّلة في بيئة الدرس.",
          ],
          en: [
            "Build the deliberately weak sample repo with fake values only, then run the four scans in report mode and record counts: secrets, SAST, dependencies, image. This baseline table measures all improvement. Then a one-page threat model: flow diagram, trust boundaries, five STRIDE threats, each linked to a gate or fix in the project.",
            "Honesty note: the project runs on your account and tools; example numbers here are illustrative in shape, not results run in the lesson environment.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# جدول خط الأساس — املأه بأرقام فحوصك الفعلية\n# الفحص        | حرجة | عالية | متوسطة | ملاحظة\n# أسرار        |  1   |   -   |   -    | مفتاح مزيف بصيغة AWS\n# SAST         |  0   |   2   |   3    | حقن محتمل + تجزئة ضعيفة\n# تبعيات SCA   |  1   |   6   |  11    | تبعية قديمة متعمدة\n# صورة حاوية   |  4   |  61   |  90    | أساس كامل قديم جذري",
          explanation: {
            ar: "شرح سطرًا سطرًا: كل صف فحص وعدد نتائجه بخطورتها وملاحظة تفسيرية. الأرقام توضيحية؛ قيمتك في جدولك الحقيقي الذي يجعل التحسن قابلًا للإثبات لا انطباعًا.",
            en: "Line by line: each row a scan, finding counts by severity, and an explanatory note. Numbers are illustrative; your value is your real table making improvement provable, not impressionistic.",
          },
          expectedOutput:
            "# مخرجات توضيحية: خط أساس موثق قبل أي إصلاح\n# وأعلى خطورة محددة كأولوية إصلاح أولى",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "صوّر قبل أن تصلح",
            en: "Photograph before you fix",
          },
          body: {
            ar: "احفظ تقارير خط الأساس ملفات في مجلد reports بالمستودع؛ دليل قبل/بعد أقوى ما في تقريرك المهني لاحقًا.",
            en: "Save baseline reports as files in a reports folder in the repo; before/after evidence is the strongest part of your later professional report.",
          },
        },
      },
      {
        title: {
          ar: "المرحلة 3-4: البوابات والإصلاح بالفرز",
          en: "Stages 3-4: gates and triage-driven fixing",
        },
        paragraphs: {
          ar: [
            "فعّل أنبوبًا واحدًا بأربع خطوات: gitleaks، Semgrep أو CodeQL، Trivy للتبعيات، وبناء وفحص صورة — أولًا بتنبيه، وبعد فرز النتائج وإصلاح الحرجة والعالية القابلة للإصلاح اجعلها مانعة وفعّل حماية الفرع. أصلح بالترتيب: السر المزيف يزال ويوثق كتدريب تدوير، التبعية ترقّى، الأساس ينحّف ويغير لمستخدم غير جذري، ونتيجة SAST الحقيقية تصلح باختبار يثبتها.",
            "كل نتيجة متبقية تصنف وتوثق: كاذبة بسبب، أو بلا إصلاح بعد بموعد مراقبة، أو مخاطرة مقبولة بقرار. صمت التقرير عن المتبقي كذب بالإغفال.",
          ],
          en: [
            "Enable one pipeline with four steps: gitleaks, Semgrep or CodeQL, Trivy for dependencies, image build and scan — first warn-only, and after triaging and fixing fixable criticals and highs make them blocking with branch protection. Fix in order: fake secret removed and documented as rotation drill, dependency upgraded, base slimmed with non-root user, real SAST finding fixed with a proving test.",
            "Every remaining finding is classified and documented: false with reason, unfixed yet with a watch date, or accepted risk by decision. A report silent about remainders lies by omission.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# أنبوب مشروع الوحدة — أربع بوابات في ملف واحد\nname: security\non: [pull_request]\npermissions: { contents: read, security-events: write }\njobs:\n  gates:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: gitleaks/gitleaks-action@v2\n        env: { GITHUB_TOKEN: \"${{ secrets.GITHUB_TOKEN }}\" }\n      - uses: returntocorp/semgrep-action@v1\n        with: { config: p/owasp-top-ten }\n      - uses: aquasecurity/trivy-action@0.24.0\n        with: { scan-type: fs, severity: HIGH,CRITICAL, ignore-unfixed: true, exit-code: '1' }",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) حدث طلبات السحب وأقل صلاحيات. (2) أسرار ثم SAST بقواعد OWASP ثم تبعيات بعتبة عالية. (3) خطوة الصورة تضاف بعد بناء ناجح كما في درس الحاويات. لم يُشغّل هنا؛ ينفذ على مستودعك.",
            en: "Line by line: (1) pull-request event, least privilege. (2) secrets, then SAST with OWASP rules, then dependencies at high threshold. (3) image step added after successful build as in the containers lesson. Not run here; it executes on your repository.",
          },
          expectedOutput:
            "# مخرجات توضيحية: أربع بوابات خضراء على طلب سحب نظيف\n# وطلب سحب تجريبي بسر مزيف يفشل في البوابة الأولى",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "لا تفعّل المنع قبل الفرز",
            en: "Do not enable blocking before triage",
          },
          body: {
            ar: "منع فوري على خط أساس مثقل يوقف عملك أنت في المشروع ويعلمك عادة تعطيل البوابات. تنبيه، فرز، إصلاح، ثم منع.",
            en: "Immediate blocking on a heavy baseline stops your own project work and teaches gate-disabling habits. Warn, triage, fix, then block.",
          },
        },
      },
      {
        title: {
          ar: "المرحلة 5: القياس والتقرير المهني",
          en: "Stage 5: measurement and professional report",
        },
        paragraphs: {
          ar: [
            "أعد الفحوص الأربعة وسجل جدول بعد بجانب قبل: نسب الهبوط بالخطورة، ما بقي مصنفًا، زمن التنفيذ، وقرارات العتبات ومبرراتها. التقرير صفحة إلى صفحتين بلغة مهنية: نطاق، منهج، نتائج، متبقٍّ ومخاطر، خطوات تالية. هذا التقرير بذرة ملف أعمالك في DevSecOps وعينة تفكيرك لا مجرد قائمة أدوات شغّلتها.",
            "واختبر البوابات سلبًا: طلب سحب بسر مزيف يجب أن يفشل، وآخر بتبعية مثقوبة يجب أن يفشل. بوابة لم ترها تمنع شيئًا قط بوابة غير مختبرة.",
          ],
          en: [
            "Rerun the four scans and record an after table beside before: drop percentages by severity, classified remainders, execution time, threshold decisions and justifications. The report is one to two pages in professional language: scope, method, results, remainders and risks, next steps. It seeds your DevSecOps portfolio and samples your thinking, not merely tools you ran.",
            "Test gates negatively: a PR with a fake secret must fail, another with a vulnerable dependency must fail. A gate never seen blocking anything is an untested gate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حساب تحسن قبل/بعد من جدولي خط الأساس والنهاية\nbefore = {"critical": 6, "high": 69, "medium": 104}\nafter = {"critical": 0, "high": 3, "medium": 21}\nfor sev in before:\n    drop = (before[sev] - after[sev]) / before[sev] * 100\n    print(f"{sev}: {before[sev]} -> {after[sev]}  (-{drop:.0f}%)")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أعداد توضيحية قبل وبعد بالخطورة. (2) نسبة الهبوط لكل مستوى. في تقريرك تستبدل أرقام فحوصك الفعلية وترفق التقارير دليلًا.",
            en: "Line by line: (1) illustrative before/after counts by severity. (2) drop percentage per level. In your report you substitute your actual scan numbers and attach reports as evidence.",
          },
          expectedOutput:
            "critical: 6 -> 0  (-100%)\nhigh: 69 -> 3  (-96%)\nmedium: 104 -> 21  (-80%)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "المتبقي الموثق نجاح لا فشل",
            en: "Documented remainders are success, not failure",
          },
          body: {
            ar: "ثلاث نتائج عالية بلا إصلاح بعد موثقة بموعد مراقبة أنضج مهنيًا من صفر مدعى بقمع صامت. الصدق في التقرير هو المنتج.",
            en: "Three unfixed highs documented with a watch date are professionally maturer than a claimed zero by silent suppression. Honesty in the report is the product.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "معايير تقييم مشروع الوحدة الأولى (100 نقطة)",
          en: "Unit 1 project rubric (100 points)",
        },
        headers: {
          ar: ["العنصر", "النقاط", "دليل الإنجاز"],
          en: ["Element", "Points", "Evidence"],
        },
        rows: [
          {
            cellsAr: [
              "خط أساس مقاس قبل الإصلاح",
              "15",
              "تقارير فحوص محفوظة بجدول أعداد",
            ],
            cellsEn: [
              "Measured baseline before fixing",
              "15",
              "Saved scan reports with count table",
            ],
          },
          {
            cellsAr: [
              "نموذج تهديدات مرتبط بالبوابات",
              "15",
              "صفحة مخطط وتهديدات وتخفيفات",
            ],
            cellsEn: [
              "Threat model linked to gates",
              "15",
              "One page: diagram, threats, mitigations",
            ],
          },
          {
            cellsAr: [
              "أربع بوابات مانعة وحماية فرع",
              "25",
              "أنبوب أخضر واختبارا منع سلبيان",
            ],
            cellsEn: [
              "Four blocking gates and branch protection",
              "25",
              "Green pipeline and two negative block tests",
            ],
          },
          {
            cellsAr: [
              "إصلاح وفرز موثق للمتبقي",
              "25",
              "جدول بعد وتصنيف كل متبقٍّ",
            ],
            cellsEn: [
              "Fixes and documented triage of remainders",
              "25",
              "After table and classification of each remainder",
            ],
          },
          {
            cellsAr: [
              "تقرير مهني قبل/بعد",
              "20",
              "صفحة-صفحتان بنطاق ومنهج ونتائج وخطوات تالية",
            ],
            cellsEn: [
              "Professional before/after report",
              "20",
              "One-two pages: scope, method, results, next steps",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إصلاح قبل قياس خط الأساس",
          en: "Fixing before measuring baseline",
        },
        body: {
          ar: "بلا أرقام قبل لا دليل تحسن، ويتحول التقرير لادعاءات. قِس واحفظ التقارير أولًا دائمًا.",
          en: "Without before numbers there is no improvement evidence and the report becomes claims. Measure and save reports first, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مطاردة صفر نتائج بالقمع",
          en: "Chasing zero findings by suppression",
        },
        body: {
          ar: "قمع صامت لبلوغ صفر يخفي مخاطر حقيقية ويعلم عادة مهنية فاسدة. متبقٍّ مصنف موثق أفضل دائمًا.",
          en: "Silent suppression to reach zero hides real risks and teaches a corrupt professional habit. Classified documented remainders always win.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "قيم حقيقية في المستودع النموذجي",
          en: "Real values in the sample repository",
        },
        body: {
          ar: "كل أسرار المشروع مزيفة من وثائق رسمية. مستودع تعليمي بسر حقيقي حادث أمني لا مشروع.",
          en: "All project secrets are fake from official docs. A learning repo with a real secret is a security incident, not a project.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اختبار منع سلبي مزدوج",
          en: "Double negative block test",
        },
        prompt: {
          ar: "افتح طلبي سحب تجريبيين: سر مزيف، وتبعية مثقوبة معروفة. وثق فشل كل منهما في بوابته الصحيحة ثم أغلقهما دون دمج.",
          en: "Open two test PRs: a fake secret and a known-vulnerable dependency. Document each failing in its correct gate, then close without merging.",
        },
        requirements: {
          ar: [
            "فشل موثق لبوابة الأسرار",
            "فشل موثق لبوابة التبعيات",
            "إغلاق الطلبين دون دمج وملاحظة في التقرير",
          ],
          en: [
            "Documented secrets-gate failure",
            "Documented dependency-gate failure",
            "Both PRs closed unmerged, noted in report",
          ],
        },
        hint: {
          ar: "القيم مزيفة والتبعية في فرع تجريبي فقط؛ الهدف إثبات المنع لا نشر الخطر.",
          en: "Fake values and the dependency on a test branch only; the goal is proving blocking, not publishing danger.",
        },
        solution: {
          language: "text",
          code: "# طلب 1: مفتاح AKIAIOSFODNN7EXAMPLE ← gitleaks يفشل، الدمج ممنوع\n# طلب 2: lodash 4.17.20 ← Trivy يفشل عند HIGH، الدمج ممنوع\n# توثيق الحالتين بلقطات في تقرير المشروع ثم إغلاق دون دمج",
          explanation: {
            ar: "الاختبار السلبي يثبت أن البوابات تمنع فعلًا لا أنها خضراء مصادفة، وهو دليل نضج يميز تقريرك.",
            en: "Negative tests prove gates actually block rather than being green by chance — maturity evidence distinguishing your report.",
          },
        },
      },
      {
        title: {
          ar: "صفحة تقرير تنفيذية",
          en: "Executive report page",
        },
        prompt: {
          ar: "اكتب صفحة تقرير لمدير غير تقني: ماذا كان مكشوفًا، ماذا فعلت، أرقام قبل/بعد، ما بقي وخطورته، والخطوة التالية المقترحة بكلفتها.",
          en: "Write a one-page report for a non-technical manager: what was exposed, what you did, before/after numbers, what remains and its risk, and the proposed next step with cost.",
        },
        requirements: {
          ar: [
            "لغة بلا مصطلحات غير مشروحة",
            "أرقام قبل/بعد واضحة",
            "متبقٍّ وخطة تالية بكلفة تقديرية",
          ],
          en: [
            "Language with no unexplained jargon",
            "Clear before/after numbers",
            "Remainders and next step with estimated cost",
          ],
        },
        hint: {
          ar: "ترجم الثغرات لأثر عمل: بيانات عملاء، توقف خدمة، غرامات — المدير يقرر بالأثر لا بأسماء الأدوات.",
          en: "Translate flaws into business impact: customer data, downtime, fines — managers decide by impact, not tool names.",
        },
        solution: {
          language: "text",
          code: "# كان المستودع بلا فحوص وبتبعية مثقوبة وصورة قديمة مكشوفة\n# فعّلنا أربع بوابات مانعة فهبطت النتائج الحرجة من 6 إلى 0\n# بقيت 3 عالية بلا إصلاح بعد، مراقبة أسبوعية، والخطوة التالية توقيع القطع",
          explanation: {
            ar: "الصفحة التنفيذية تربط العمل التقني بقرار إداري: خطر انخفض بالأرقام، ومتبقٍّ معروف، واستثمار تالٍ مقترح بمسوغ.",
            en: "The executive page ties technical work to a management decision: risk reduced in numbers, known remainders, and a justified next investment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قِس خط الأساس قبل الإصلاح حتى يكون التحسن قابلًا للإثبات بالأرقام.",
      "أربع بوابات مانعة — أسرار وSAST وتبعيات وصورة — مع حماية فرع واختبار منع سلبي.",
      "نموذج تهديدات صفحة واحدة يبرر اختيار البوابات ويربطها بمخاطر حقيقية.",
      "المتبقي المصنف الموثق أنضج من صفر مدعى بقمع صامت.",
      "التقرير المهني قبل/بعد بذرة ملف أعمالك وعينة تفكيرك الأمني.",
    ],
    takeawaysEn: [
      "Measure the baseline before fixing so improvement is provable in numbers.",
      "Four blocking gates — secrets, SAST, dependencies, image — with branch protection and negative block tests.",
      "A one-page threat model justifies gate choices and ties them to real risks.",
      "Classified documented remainders are maturer than a claimed zero by silent suppression.",
      "The professional before/after report seeds your portfolio and samples your security thinking.",
    ],
    glossary: [
      {
        term: "Baseline",
        termAr: "خط الأساس",
        definition: {
          ar: "قياس الحالة قبل التغيير لمقارنة التحسن به.",
          en: "Measurement of the state before change to compare improvement against.",
        },
      },
      {
        term: "Triage",
        termAr: "الفرز",
        definition: {
          ar: "تصنيف النتائج حقيقية وكاذبة ومقبولة مع مواعيد إصلاح.",
          en: "Classifying findings true, false, accepted with fix dates.",
        },
      },
      {
        term: "Negative Test",
        termAr: "الاختبار السلبي",
        definition: {
          ar: "إدخال خطر متعمد للتحقق أن البوابة تمنعه فعلًا.",
          en: "Deliberately introducing danger to verify the gate truly blocks it.",
        },
      },
      {
        term: "Branch Protection",
        termAr: "حماية الفرع",
        definition: {
          ar: "قواعد تمنع الدمج دون فحوص ناجحة مطلوبة.",
          en: "Rules preventing merges without required passing checks.",
        },
      },
      {
        term: "Accepted Risk",
        termAr: "المخاطرة المقبولة",
        definition: {
          ar: "قرار مكتوب بتحمل خطر معروف مع تاريخ مراجعة.",
          en: "A written decision to bear a known risk with a review date.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# تحسن قبل/بعد في مشروع تأمين مستودع (أرقام توضيحية)\nbefore = {"critical": 6, "high": 69, "medium": 104}\nafter = {"critical": 0, "high": 3, "medium": 21}\nfor sev in before:\n    drop = (before[sev] - after[sev]) / before[sev] * 100\n    print(f"{sev}: {before[sev]} -> {after[sev]} (-{drop:.0f}%)")\n# المخرجات الحرفية عند التشغيل:\n# critical: 6 -> 0 (-100%)\n# high: 69 -> 3 (-96%)\n# medium: 104 -> 21 (-80%)',
    quiz: [
      {
        questionAr: "أول خطوة مهنية في مشروع تأمين مستودع:",
        questionEn: "The first professional step in a repo-hardening project:",
        optionsAr: [
          "قياس خط الأساس وحفظ تقارير الفحوص",
          "حذف المستودع والبدء من الصفر، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "تفعيل المنع الفوري بكل البوابات، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "كتابة التقرير النهائي قبل أي عمل، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Measuring the baseline and saving scan reports",
          "Deleting the repository and starting over in all cases and contexts without any exception",
          "Enabling immediate blocking on all gates whatever the system size or runtime environment",
          "Writing the final report before any work as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "بلا قياس قبل لا إثبات تحسن، والمنع قبل الفرز يغرق العمل.",
        explanationEn:
          "Without before measurement there is no improvement proof, and blocking before triage floods the work.",
      },
      {
        questionAr: "اختبار المنع السلبي يثبت أن:",
        questionEn: "A negative block test proves that:",
        optionsAr: [
          "الأنبوب سريع بما يكفي، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "البوابة تمنع خطرًا متعمدًا فعلًا لا خضراء مصادفة",
          "الفريق يحب الأدوات الأمنية، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "المستودع كبير الحجم، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "The pipeline is fast enough in all cases and contexts without any exception",
          "The gate truly blocks deliberate danger, not green by chance",
          "The team likes security tools whatever the system size or runtime environment",
          "The repository is large as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr: "بوابة لم تُرَ تمنع شيئًا بوابة غير مختبرة مهما بدت خضراء.",
        explanationEn:
          "A gate never seen blocking is untested however green it looks.",
      },
      {
        questionAr: "معيار نجاح المشروع الأصح:",
        questionEn: "The soundest project success criterion:",
        optionsAr: [
          "صفر نتائج بأي وسيلة ولو بالقمع الصامت، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "أكبر عدد أدوات مثبّتة في الأنبوب، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "لا أسرار حية ولا عالية قابلة للإصلاح بلا موعد وبوابات مانعة موثقة",
          "أسرع زمن تنفيذ بغض النظر عن النتائج، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Zero findings by any means including silent suppression in all cases and contexts without any exception",
          "The largest number of tools installed in the pipeline whatever the system size or runtime environment",
          "No live secrets, no fixable highs without dates, documented blocking gates",
          "Fastest execution time regardless of results as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr:
          "أمان قابل للإثبات والاستمرار، والمتبقي الموثق جزء من النجاح لا نقيضه.",
        explanationEn:
          "Provable sustainable security; documented remainders are part of success, not its opposite.",
      },
      {
        questionAr: "ربط نموذج التهديدات بالبوابات يفيد لأنه:",
        questionEn: "Linking the threat model to gates helps because:",
        optionsAr: [
          "يزيد عدد صفحات التقرير، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "يلغي الحاجة لفرز النتائج، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "يجعل الأنبوب يعمل دون إعداد، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "يبرر اختيار كل بوابة بخطر محدد لا بتقليد الأدوات",
        ],
        optionsEn: [
          "It increases report page count in all cases and contexts without any exception",
          "It eliminates the need to triage findings whatever the system size or runtime environment",
          "It makes the pipeline run without configuration as an absolute rule allowing no tuning, graduation, or review",
          "It justifies each gate by a specific risk, not tool imitation",
        ],
        answer: 3,
        explanationAr:
          "قرارات مبنية على مخاطر نظامك أنت، وهذا جوهر التفكير الأمني المهني.",
        explanationEn:
          "Decisions grounded in your system's risks — the essence of professional security thinking.",
      },
    ],
  },
];
