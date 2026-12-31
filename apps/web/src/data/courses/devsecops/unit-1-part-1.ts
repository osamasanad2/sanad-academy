import type { CourseLesson } from "@/data/course-types";

export const devsecopsUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "devsecops-shift-left-first-gate",
    titleAr:
      "DevSecOps والإزاحة لليسار (Shift-Left): من الصفر إلى أول بوابة أمنية",
    titleEn: "DevSecOps and Shift-Left: From Zero to Your First Security Gate",
    summaryAr:
      "DevSecOps يعني دمج الأمن (Security) في التطوير (Development) والتشغيل (Operations) بدل إلحاقه في النهاية. في هذا الدرس من الصفر المطلق تفهم دورة حياة تطوير البرمجيات الآمنة، ومعنى الإزاحة لليسار (Shift-Left)، وتبني بيدك أول بوابة أمنية (Security Gate) في أنبوب GitHub Actions توقف الدمج عند وجود مشكلة.",
    summaryEn:
      "DevSecOps merges security into development and operations instead of bolting it on at the end. From absolute zero you learn the secure software development lifecycle, what shift-left means, and build your first security gate in a GitHub Actions pipeline that blocks a merge when something is wrong.",
    duration: "75 دقيقة",
    source: "https://owasp.org/www-project-devsecops-guideline/",
    prerequisitesAr: [
      "لا خلفية سابقة: كل مصطلح واختصار يُشرح عربيًا وإنجليزيًا عند أول ظهوره.",
      "حساب GitHub مجاني ومحرر نصوص وطرفية (Terminal) لتشغيل مثال Python قصير.",
    ],
    prerequisitesEn: [
      "No prior background: every term and abbreviation is explained in Arabic and English at first use.",
      "A free GitHub account, a text editor, and a terminal to run a short Python example.",
    ],
    objectivesAr: [
      "تعريف DevSecOps وتمييزه عن الفحص الأمني المتأخر قبل الإطلاق.",
      "رسم دورة حياة تطوير البرمجيات (SDLC) ونسختها الآمنة (SSDLC) مرحلة مرحلة.",
      "شرح الإزاحة لليسار ولماذا إصلاح الثغرة مبكرًا أرخص وأسرع.",
      "بناء بوابة أمنية في GitHub Actions تفشل عند تجاوز عتبة خطورة.",
      "التمييز بين بوابة مانعة (Blocking) وتنبيه غير مانع ومتى تختار كلًا منهما.",
    ],
    objectivesEn: [
      "Define DevSecOps and distinguish it from late pre-release security testing.",
      "Map the software development lifecycle (SDLC) and its secure version (SSDLC) stage by stage.",
      "Explain shift-left and why fixing a flaw early is cheaper and faster.",
      "Build a GitHub Actions security gate that fails above a severity threshold.",
      "Distinguish a blocking gate from a non-blocking warning and when to choose each.",
    ],
    explanationAr: [
      "تخيل بناء منزل: DevOps (التطوير والتشغيل معًا) جعل البنّاء ومن يسكن المنزل فريقًا واحدًا يسلّم بسرعة. لكن إن لم يفحص أحد الأسلاك الكهربائية إلا يوم الانتقال، فإصلاح خطأ حينها يعني تكسير الجدران. DevSecOps يضيف حرف S أي الأمن (Security) إلى الفريق نفسه: فحص الأسلاك أثناء التركيب، لا بعده. عمليًا: المطور نفسه يشغّل فحوصًا أمنية آلية مع كل تعديل، وفريق الأمن يضع القواعد والأدوات بدل أن يكون «شرطة» تظهر في النهاية وتوقف الإطلاق.",
      "دورة حياة تطوير البرمجيات (Software Development Life Cycle, SDLC) هي مراحل صناعة البرنامج: تخطيط، تصميم، كتابة شيفرة، اختبار، نشر، تشغيل ومراقبة. النسخة الآمنة (Secure SDLC, SSDLC) تزرع نشاطًا أمنيًا في كل مرحلة: نمذجة تهديدات في التصميم، فحص شيفرة أثناء الكتابة، فحص تبعيات قبل الدمج، توقيع القطع عند البناء، ومراقبة أثناء التشغيل. «الإزاحة لليسار» (Shift-Left) تعني نقل هذه الأنشطة نحو بداية الخط الزمني — اليسار — لأن اكتشاف ثغرة أثناء كتابة السطر يكلف دقائق، واكتشافها بعد النشر يكلف إصدارًا طارئًا وثقة مستخدمين.",
      "الأداة المركزية هنا هي الأنبوب (Pipeline): سلسلة خطوات آلية تعمل عند كل دفع (Push) أو طلب سحب (Pull Request, PR) في نظام التكامل والتسليم المستمرين (Continuous Integration/Delivery, CI/CD). البوابة الأمنية (Security Gate) خطوة في الأنبوب لها عتبة واضحة: إن وُجدت ثغرة عالية الخطورة فشل الأنبوب ومُنع الدمج. بوابة بلا عتبة مدروسة تتحول إلى ضجيج يتجاهله الجميع، وبوابة صارمة من اليوم الأول على مشروع قديم توقف الفريق كله؛ لذلك نبدأ بتنبيه، نقيس، ثم نشدّد تدريجيًا — وهذه روح الدرس كله.",
    ],
    explanationEn: [
      "Imagine building a house: DevOps (development and operations together) made the builder and the resident one fast team. But if nobody checks the wiring until moving day, fixing a fault means breaking walls. DevSecOps adds the S — security — to the same team: inspect the wiring while installing it, not after. In practice, developers run automated security checks with every change, and the security team provides rules and tooling instead of appearing at the end as police who stop the launch.",
      "The software development life cycle (SDLC) is how software is made: plan, design, code, test, release, operate and monitor. The secure SDLC (SSDLC) plants a security activity in every stage: threat modeling in design, code scanning while writing, dependency checks before merge, artifact signing at build, and monitoring in production. Shift-left means moving these activities toward the start of the timeline — the left — because finding a flaw while writing the line costs minutes, while finding it after release costs an emergency release and user trust.",
      "The central tool is the pipeline: automated steps that run on every push or pull request (PR) in continuous integration/delivery (CI/CD). A security gate is a pipeline step with a clear threshold: if a high-severity flaw exists, the pipeline fails and the merge is blocked. A gate without a considered threshold becomes noise everyone ignores, and a strict gate on day one in a legacy project stops the whole team; so we start with warnings, measure, then tighten gradually — the spirit of this whole lesson.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية: أول نجاح عملي — بوابة بيدك في Python",
          en: "From zero: first practical success — a gate by hand in Python",
        },
        paragraphs: {
          ar: [
            "قبل أي منصة سحابية، افهم البوابة بمثال صغير يعمل. (1) قائمة نتائج فحص فيها اسم المشكلة وخطورتها. (2) عتبة: نمنع عند «عالية» فأعلى. (3) نعدّ المخالفات. (4) نطبع قرارًا: ناجح أو ممنوع. غيّر خطورة واحدة إلى «متوسطة» وشغّل مجددًا ولاحظ أن القرار ينقلب: هذا بالضبط ما يفعله الأنبوب، لكن على نتائج أدوات حقيقية.",
            "تجهيز الأدوات: ثبّت Python من python.org ومحرر VS Code، وافتح الطرفية واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. لا حسابات مدفوعة في هذا الدرس؛ GitHub Actions مجاني للمستودعات العامة وبحدود سخية للخاصة.",
          ],
          en: [
            "Before any cloud platform, grasp the gate with a small working example. (1) A list of scan findings with name and severity. (2) A threshold: block at high and above. (3) Count violations. (4) Print a verdict: pass or blocked. Change one severity to medium, rerun, and watch the verdict flip: exactly what a pipeline does, but on real tool output.",
            "Tooling: install Python from python.org and VS Code, open a terminal, run python3 --version; a version number means you are ready. No paid accounts here; GitHub Actions is free for public repositories with generous limits for private ones.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أول بوابة أمنية: عتبة خطورة وقرار منع أو سماح\nfindings = [\n    ("hardcoded-password", "critical"),\n    ("weak-random", "medium"),\n    ("sql-injection", "high"),\n]\norder = {"low": 1, "medium": 2, "high": 3, "critical": 4}\nthreshold = order["high"]  # نمنع عند عالية فأعلى\nblocking = [name for name, sev in findings if order[sev] >= threshold]\nprint(f"findings={len(findings)} blocking={len(blocking)}")\nprint("GATE: BLOCKED" if blocking else "GATE: PASSED")\nfor name in blocking:\n    print(" -", name)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ثلاث نتائج فحص تجريبية بأسماء وخطورة. (2) قاموس يحوّل الخطورة النصية إلى رقم قابل للمقارنة. (3) العتبة عند عالية. (4) ترشيح النتائج التي تبلغ العتبة أو تتجاوزها. (5-7) طباعة العدد والقرار وأسماء المانعة. لاحظ أن «متوسطة» لا تمنع لكنها تبقى مرئية في التقرير: المنع للخطر، والرؤية للكل.",
            en: "Line by line: (1) three sample findings with names and severities. (2) a dictionary turning severity text into a comparable number. (3) threshold at high. (4) filter findings at or above it. (5-7) print counts, verdict, and blocking names. Note medium does not block but stays visible in the report: blocking for danger, visibility for all.",
          },
          expectedOutput:
            "findings=3 blocking=2\nGATE: BLOCKED\n - hardcoded-password\n - sql-injection",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ابدأ بتنبيه ثم شدّد (Warn, then tighten)",
            en: "Warn first, then tighten",
          },
          body: {
            ar: "على مشروع قائم، شغّل البوابة أسبوعين بوضع التنبيه فقط، أصلح الأعلى خطورة، ثم اجعلها مانعة. بوابة مانعة من أول يوم على آلاف النتائج القديمة تدفع الفريق لتعطيلها نهائيًا.",
            en: "On an existing project, run the gate in warn-only mode for two weeks, fix the worst, then make it blocking. A blocking gate on day one over thousands of legacy findings pushes the team to disable it forever.",
          },
        },
      },
      {
        title: {
          ar: "البوابة الحقيقية: GitHub Actions عند كل طلب سحب",
          en: "The real gate: GitHub Actions on every pull request",
        },
        paragraphs: {
          ar: [
            "GitHub Actions هو نظام CI/CD المدمج في GitHub: ملف YAML داخل ‎.github/workflows‎ يصف متى يعمل الأنبوب وما خطواته. المثال التالي يشغّل فحص أسرار وفاحص تبعيات عند كل طلب سحب، ويفشل إن وجدت مشكلة مانعة. اقرأه سطرًا سطرًا: الحدث، الصلاحيات الدنيا، الخطوات المثبتة الإصدار، ثم خطوة الفحص التي يقرر رمز خروجها مصير الدمج.",
            "ملاحظة صدق: هذا الملف لم يُشغّل هنا لأن بيئة الدرس بلا حساب GitHub؛ المخرجات المعروضة توضيحية لشكل النتيجة في واجهة Actions. ستشغّله بنفسك في تمرين الدرس على مستودع تجريبي وترى العلامة الحمراء ثم الخضراء.",
          ],
          en: [
            "GitHub Actions is GitHub's built-in CI/CD: a YAML file in .github/workflows describing when the pipeline runs and its steps. The example runs a secrets scan and a dependency check on every pull request and fails on a blocking problem. Read it line by line: the event, least-privilege permissions, pinned steps, then the scan step whose exit code decides the merge.",
            "Honesty note: this file was not run here because the lesson environment has no GitHub account; the output shown is illustrative of the Actions UI result. You will run it yourself in the exercise on a test repository and see the red mark, then the green.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# .github/workflows/security-gate.yml — بوابة أمنية عند كل طلب سحب\nname: security-gate\non: [pull_request]            # يعمل عند فتح أو تحديث طلب سحب\npermissions:                  # أقل صلاحيات ممكنة للرمز المؤقت\n  contents: read\njobs:\n  gate:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4        # جلب الشيفرة\n      - name: فحص الأسرار المسربة\n        uses: gitleaks/gitleaks-action@v2  # يفشل إن وجد سرًا\n        env:\n          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}\n      - name: فحص التبعيات والصور\n        uses: aquasecurity/trivy-action@0.24.0\n        with:\n          scan-type: fs                  # فحص ملفات المشروع\n          severity: HIGH,CRITICAL        # العتبة المانعة\n          exit-code: '1'                 # رمز خروج غير صفري = منع الدمج",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) الاسم والحدث: طلبات السحب فقط. (2) permissions بأقل صلاحية: قراءة المحتوى، فلا يستطيع الأنبوب الكتابة في المستودع. (3) خطوة جلب الشيفرة. (4) gitleaks يبحث عن أسرار مسربة ويفشل عند وجودها. (5) Trivy يفحص التبعيات، والعتبة HIGH فأعلى، وexit-code 1 يجعل الخطوة حمراء فيُمنع الدمج إن فعّلت حماية الفرع.",
            en: "Line by line: (1) name and event: pull requests only. (2) least-privilege permissions: read contents, so the pipeline cannot write to the repo. (3) checkout step. (4) gitleaks hunts leaked secrets and fails if found. (5) Trivy scans dependencies, threshold HIGH and above, exit-code 1 turns the step red and blocks the merge once branch protection is on.",
          },
          expectedOutput:
            "# مخرجات توضيحية من واجهة GitHub Actions (لم تُشغّل هنا):\n# ✗ فحص الأسرار المسربة — leaks found: 1\n# ✓ فحص التبعيات والصور — 0 HIGH/CRITICAL\n# النتيجة: فشل الأنبوب، الدمج ممنوع حتى إزالة السر وتدويره",
        },
        callout: {
          kind: "security",
          title: {
            ar: "البوابة بلا حماية فرع مجرد اقتراح",
            en: "A gate without branch protection is a suggestion",
          },
          body: {
            ar: "فعّل في إعدادات المستودع حماية الفرع الرئيسي (Branch Protection) واجعل فحص security-gate مطلوبًا (Required Status Check)؛ وإلا يستطيع أي شخص الدمج رغم العلامة الحمراء.",
            en: "Enable branch protection on the main branch and make the security-gate check required; otherwise anyone can merge despite the red mark.",
          },
        },
      },
      {
        title: {
          ar: "الثقافة قبل الأدوات: من يملك الأمن؟",
          en: "Culture before tools: who owns security?",
        },
        paragraphs: {
          ar: [
            "أخطر خطأ في DevSecOps شراء أدوات دون تغيير مسؤوليات. النموذج الناجح: فريق الأمن يبني «الطريق المعبد» (Paved Road): قوالب أنابيب جاهزة وقواعد واضحة ودعم سريع، والمطورون يملكون إصلاح ما تجده البوابات في شيفرتهم، وبطل أمن (Security Champion) داخل كل فريق يكون نقطة الاتصال الأولى. الهدف أن يكون الطريق الآمن هو الطريق الأسهل، لا عقبة إضافية.",
            "وقِس ما يهم: زمن إصلاح الثغرات العالية، ونسبة طلبات السحب التي مرت بلا تجاوز للبوابة، وعدد الأسرار المسربة شهريًا. أرقام قليلة صادقة أفضل من لوحة مليئة بمؤشرات لا يقرأها أحد، وسنعود للقياس والحوكمة في الوحدة الثالثة.",
          ],
          en: [
            "The biggest DevSecOps mistake is buying tools without changing ownership. The working model: the security team builds the paved road — ready pipeline templates, clear rules, fast support — developers own fixing what gates find in their code, and a security champion inside each team is the first contact. The goal: the secure path is the easiest path, not an extra obstacle.",
            "Measure what matters: time to fix high-severity flaws, share of pull requests passing without gate overrides, leaked secrets per month. A few honest numbers beat a dashboard nobody reads; we return to metrics and governance in unit three.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "الأمن المشترك لا يعني أمن لا أحد",
            en: "Shared security is not nobody's security",
          },
          body: {
            ar: "«الجميع مسؤول عن الأمن» بلا مالك محدد لكل بوابة وقاعدة تعني عمليًا أن لا أحد يصلح شيئًا. عيّن مالكًا بالاسم لكل فحص.",
            en: "'Everyone owns security' with no named owner per gate and rule means nobody fixes anything. Assign an owner by name to every check.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "أين يقع كل فحص في دورة الحياة؟",
          en: "Where does each check sit in the lifecycle?",
        },
        headers: {
          ar: ["المرحلة", "النشاط الأمني", "الأداة في هذا الكورس"],
          en: ["Stage", "Security activity", "Tool in this course"],
        },
        rows: [
          {
            cellsAr: [
              "التصميم",
              "نمذجة التهديدات (Threat Modeling)",
              "STRIDE ومخططات تدفق البيانات",
            ],
            cellsEn: [
              "Design",
              "Threat modeling",
              "STRIDE and data-flow diagrams",
            ],
          },
          {
            cellsAr: [
              "كتابة الشيفرة",
              "فحص ثابت SAST وأسرار",
              "Semgrep وCodeQL وgitleaks",
            ],
            cellsEn: [
              "Coding",
              "Static analysis (SAST) and secrets",
              "Semgrep, CodeQL, gitleaks",
            ],
          },
          {
            cellsAr: [
              "قبل الدمج",
              "فحص تبعيات SCA وبنية IaC",
              "Trivy وDependabot وCheckov",
            ],
            cellsEn: [
              "Pre-merge",
              "Dependency (SCA) and IaC scanning",
              "Trivy, Dependabot, Checkov",
            ],
          },
          {
            cellsAr: [
              "البناء",
              "SBOM وتوقيع وإثبات منشأ",
              "Syft وCosign وSLSA",
            ],
            cellsEn: [
              "Build",
              "SBOM, signing, provenance",
              "Syft, Cosign, SLSA",
            ],
          },
          {
            cellsAr: ["التشغيل", "قبول ومراقبة وقت التشغيل", "Kyverno وFalco"],
            cellsEn: [
              "Runtime",
              "Admission and runtime monitoring",
              "Kyverno and Falco",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بوابة تصرخ على كل شيء",
          en: "A gate that screams about everything",
        },
        body: {
          ar: "عتبة عند «منخفضة» على مشروع كبير تنتج آلاف التنبيهات فيتجاهلها الفريق كلها بما فيها الحرجة. ابدأ بالعالية والحرجة فقط.",
          en: "A threshold at low on a large project produces thousands of alerts, so the team ignores all of them including criticals. Start with high and critical only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فحص في النهاية فقط",
          en: "Scanning only at the end",
        },
        body: {
          ar: "فحص أمني واحد قبل الإطلاق يعيدنا لنموذج «الشرطة في النهاية»: اكتشاف متأخر وإصلاح مكلف وتأجيل إطلاق. وزّع الفحوص على المراحل.",
          en: "One security scan before release recreates the police-at-the-end model: late discovery, costly fixes, delayed launches. Spread checks across stages.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تجاوزات بلا أثر مكتوب",
          en: "Overrides with no paper trail",
        },
        body: {
          ar: "سماح بتجاوز البوابة دون سبب مكتوب وموعد إصلاح يحوّل الاستثناء إلى قاعدة صامتة. كل تجاوز: سبب ومالك وتاريخ انتهاء.",
          en: "Allowing gate overrides without a written reason and fix date turns the exception into a silent rule. Every override: reason, owner, expiry date.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بوابتك الأولى على GitHub",
          en: "Your first gate on GitHub",
        },
        prompt: {
          ar: "أنشئ مستودعًا تجريبيًا وضع ملف الأنبوب من الدرس، ثم افتح طلب سحب فيه مفتاح تجريبي مزيف بصيغة تشبه مفاتيح AWS وراقب فشل البوابة، ثم أزله وراقب نجاحها.",
          en: "Create a test repository with the lesson pipeline, open a pull request containing a fake AWS-style key, watch the gate fail, remove it, and watch it pass.",
        },
        requirements: {
          ar: [
            "مستودع تجريبي خاص أو عام بحسابك",
            "طلب سحب يفشل بسبب السر المزيف",
            "طلب سحب ثانٍ ناجح بعد الإزالة",
            "لقطة أو رابط لكل حالة",
          ],
          en: [
            "A test repository under your account",
            "A pull request failing on the fake secret",
            "A second pull request passing after removal",
            "A screenshot or link for each state",
          ],
        },
        hint: {
          ar: "استخدم قيمة مزيفة تمامًا مثل AKIAIOSFODNN7EXAMPLE من وثائق AWS الرسمية؛ لا تستخدم أي مفتاح حقيقي أبدًا في التجربة.",
          en: "Use a fully fake value such as AKIAIOSFODNN7EXAMPLE from official AWS docs; never use a real key in the experiment.",
        },
        solution: {
          language: "yaml",
          code: '# داخل طلب السحب التجريبي فقط — قيمة مزيفة من وثائق AWS\naws_access_key_id = "AKIAIOSFODNN7EXAMPLE"  # مثال رسمي غير حقيقي\n# المتوقع: gitleaks يفشل، الأنبوب أحمر، الدمج ممنوع\n# بعد حذف السطر: الأنبوب أخضر والدمج مسموح',
          explanation: {
            ar: "القيمة مثال منشور في وثائق AWS وليست سرًا حقيقيًا، لكن صيغتها تطابق نمط المفاتيح فيلتقطها الفاحص. هكذا تختبر البوابة بأمان دون تعريض أي سر فعلي.",
            en: "The value is a published AWS documentation example, not a real secret, but its shape matches key patterns so the scanner catches it. That tests the gate safely without exposing any real secret.",
          },
        },
      },
      {
        title: {
          ar: "صمم عتبات لفريقين",
          en: "Design thresholds for two teams",
        },
        prompt: {
          ar: "فريق ناشئ بمشروع جديد وفريق بمشروع قديم فيه 400 نتيجة فحص: اكتب خطة عتبات لكل منهما لأول 90 يومًا مع مبرر كل خطوة.",
          en: "A startup team with a new project and a team with a legacy project holding 400 findings: write a 90-day threshold plan for each with justification.",
        },
        requirements: {
          ar: [
            "عتبة بداية لكل فريق",
            "مواعيد تشديد مرحلية",
            "معيار قياس للانتقال بين المراحل",
          ],
          en: [
            "A starting threshold per team",
            "Staged tightening dates",
            "A measurable criterion for each transition",
          ],
        },
        hint: {
          ar: "المشروع الجديد يستطيع البدء صارمًا لأن دينه صفر؛ القديم يحتاج حرقًا تدريجيًا للأعلى خطورة أولًا.",
          en: "The new project can start strict because its debt is zero; the legacy one needs gradual burn-down of the worst first.",
        },
        solution: {
          language: "text",
          code: "# مشروع جديد: مانع عند HIGH من اليوم الأول (الدين صفر)\n# مشروع قديم: أسبوعان تنبيه، ثم مانع عند CRITICAL،\n# ثم HIGH بعد هبوط الحرجة إلى صفر لأسبوعين متتاليين\n# المعيار: عدد النتائج المفتوحة بالخطورة، يُراجع أسبوعيًا",
          explanation: {
            ar: "الفرق الجوهري حجم الدين القائم: الصرامة الفورية رخيصة بلا دين، ومدمرة مع دين كبير. المعيار الرقمي يمنع التشديد العشوائي أو التأجيل الأبدي.",
            en: "The key difference is existing debt: immediate strictness is cheap with zero debt and destructive with large debt. A numeric criterion prevents arbitrary tightening or endless delay.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DevSecOps ثقافة ومسؤوليات قبل أن يكون أدوات: الأمن داخل الفريق لا شرطة في النهاية.",
      "الإزاحة لليسار تنقل اكتشاف الثغرة لأرخص لحظة: أثناء الكتابة لا بعد النشر.",
      "البوابة الأمنية عتبة واضحة في الأنبوب: فوقها يفشل الدمج، وتحتتها يبقى التقرير مرئيًا.",
      "ابدأ بتنبيه على المشاريع القائمة ثم شدّد بمعيار رقمي، وفعّل حماية الفرع دائمًا.",
      "كل مرحلة في SSDLC لها نشاطها: نمذجة، فحص شيفرة، تبعيات، توقيع، مراقبة تشغيل.",
    ],
    takeawaysEn: [
      "DevSecOps is culture and ownership before tools: security inside the team, not police at the end.",
      "Shift-left moves flaw discovery to the cheapest moment: while writing, not after release.",
      "A security gate is a clear pipeline threshold: above it merges fail, below it the report stays visible.",
      "Start warn-only on existing projects, tighten by numeric criteria, and always enable branch protection.",
      "Every SSDLC stage has its activity: modeling, code scanning, dependencies, signing, runtime monitoring.",
    ],
    glossary: [
      {
        term: "DevSecOps",
        termAr: "التطوير والأمن والتشغيل",
        definition: {
          ar: "دمج الأمن في التطوير والتشغيل بفحوص آلية ومسؤولية مشتركة.",
          en: "Merging security into development and operations with automated checks and shared ownership.",
        },
      },
      {
        term: "Shift-Left",
        termAr: "الإزاحة لليسار",
        definition: {
          ar: "نقل الأنشطة الأمنية لبداية دورة الحياة حيث الإصلاح أرخص.",
          en: "Moving security activities to the start of the lifecycle where fixes are cheapest.",
        },
      },
      {
        term: "Security Gate",
        termAr: "البوابة الأمنية",
        definition: {
          ar: "خطوة أنبوب تفشل وتمنع الدمج عند تجاوز عتبة خطورة محددة.",
          en: "A pipeline step that fails and blocks merges above a defined severity threshold.",
        },
      },
      {
        term: "SSDLC",
        termAr: "دورة حياة التطوير الآمنة",
        definition: {
          ar: "دورة حياة البرمجيات مع نشاط أمني مزروع في كل مرحلة.",
          en: "The software lifecycle with a security activity planted in every stage.",
        },
      },
      {
        term: "Pipeline",
        termAr: "الأنبوب",
        definition: {
          ar: "سلسلة خطوات آلية للبناء والفحص والنشر عند كل تغيير.",
          en: "Automated steps for build, checks, and release on every change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# بوابة أمنية مبسّطة: نتائج فحص وعتبة وقرار\nfindings = [("hardcoded-password", "critical"), ("weak-random", "medium"), ("sql-injection", "high")]\norder = {"low": 1, "medium": 2, "high": 3, "critical": 4}\nblocking = [n for n, s in findings if order[s] >= order["high"]]\nprint(f"findings={len(findings)} blocking={len(blocking)}")\nprint("GATE: BLOCKED" if blocking else "GATE: PASSED")\nfor n in blocking:\n    print(" -", n)\n# المخرجات الحرفية عند التشغيل:\n# findings=3 blocking=2\n# GATE: BLOCKED\n#  - hardcoded-password\n#  - sql-injection',
    quiz: [
      {
        questionAr: "ما جوهر DevSecOps؟",
        questionEn: "What is the essence of DevSecOps?",
        optionsAr: [
          "دمج الأمن في التطوير والتشغيل بفحوص آلية ومسؤولية مشتركة",
          "شراء أداة فحص غالية وتشغيلها قبل الإطلاق فقط",
          "نقل فريق الأمن إلى مبنى المطورين نفسه دون تغيير أي عملية",
          "إلغاء الاختبار اليدوي واستبداله كليًا بفحص آلي واحد سنوي",
        ],
        optionsEn: [
          "Merging security into development and operations with automated checks and shared ownership",
          "Buying an expensive scanner and running it only before release",
          "Moving the security team into the developers' building without changing any process",
          "Abolishing manual testing and replacing it with one yearly automated scan",
        ],
        answer: 0,
        explanationAr:
          "الجوهر تغيير المسؤولية والتوقيت: فحوص آلية مبكرة يملكها الفريق، لا أداة متأخرة.",
        explanationEn:
          "The essence is changed ownership and timing: early automated checks the team owns, not a late tool.",
      },
      {
        questionAr: "ماذا تعني الإزاحة لليسار؟",
        questionEn: "What does shift-left mean?",
        optionsAr: [
          "نقل الخوادم إلى منطقة زمنية أبكر",
          "اكتشاف الثغرات مبكرًا في دورة الحياة حيث الإصلاح أرخص",
          "كتابة الشيفرة بمحاذاة يسار الشاشة دائمًا",
          "تأجيل الفحص الأمني إلى ما بعد إطلاق المنتج للمستخدمين",
        ],
        optionsEn: [
          "Moving servers to an earlier time zone",
          "Finding flaws early in the lifecycle where fixes are cheapest",
          "Always writing code aligned to the left of the screen",
          "Postponing security testing until after the product launches",
        ],
        answer: 1,
        explanationAr:
          "اليسار بداية الخط الزمني للمشروع: تصميم وكتابة، حيث التعديل دقائق لا إصدار طارئ.",
        explanationEn:
          "Left is the start of the project timeline: design and coding, where a fix takes minutes, not an emergency release.",
      },
      {
        questionAr: "بوابة أمنية بلا حماية فرع تعني عمليًا:",
        questionEn:
          "A security gate without branch protection practically means:",
        optionsAr: [
          "حماية كاملة لا يمكن تجاوزها أبدًا",
          "أن الأنبوب يعمل أسرع بمرتين",
          "مجرد اقتراح يمكن الدمج رغم فشله",
          "أن الدمج ممنوع تلقائيًا عند أي فشل",
        ],
        optionsEn: [
          "Complete protection that can never be bypassed",
          "That the pipeline runs twice as fast",
          "A mere suggestion; merges can proceed despite failure",
          "That merging is automatically blocked on any failure",
        ],
        answer: 2,
        explanationAr:
          "دون فحص مطلوب في حماية الفرع يستطيع أي شخص الدمج رغم العلامة الحمراء.",
        explanationEn:
          "Without a required check in branch protection anyone can merge despite the red mark.",
      },
      {
        questionAr: "أفضل بداية لبوابة على مشروع قديم مثقل بالنتائج:",
        questionEn:
          "The best gate start on a legacy project heavy with findings:",
        optionsAr: [
          "منع فوري عند أدنى خطورة مهما توقف الفريق، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "إخفاء كل النتائج القديمة نهائيًا دون إصلاح، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "تعطيل الأنبوب حتى إعادة كتابة المشروع كاملًا، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "تنبيه أولًا ثم تشديد مرحلي بمعيار رقمي",
        ],
        optionsEn: [
          "Immediate blocking at the lowest severity whatever it stops in all cases and contexts without any exception",
          "Hiding all legacy findings forever without fixing them whatever the system size or runtime environment",
          "Disabling the pipeline until the project is fully rewritten as an absolute rule allowing no tuning, graduation, or review",
          "Warn first, then tighten in stages by numeric criteria",
        ],
        answer: 3,
        explanationAr:
          "التنبيه ثم التشديد المرحلي يحرق الدين دون دفع الفريق لتعطيل البوابة.",
        explanationEn:
          "Warn-then-tighten burns down debt without pushing the team to disable the gate.",
      },
    ],
  },
  {
    slug: "threat-modeling-stride-sdlc",
    titleAr:
      "نمذجة التهديدات في دورة التطوير (Threat Modeling): STRIDE من الصفر",
    titleEn: "Threat Modeling in the SDLC: STRIDE from Zero",
    summaryAr:
      "قبل كتابة أي سطر، اسأل: ما الذي قد يسوء؟ نمذجة التهديدات (Threat Modeling) طريقة منظمة لاكتشاف الهجمات المحتملة في التصميم. تتعلم رسم مخطط تدفق البيانات (DFD)، وحدود الثقة (Trust Boundaries)، وإطار STRIDE بفئاته الست، وتطبقه على تطبيق صغير من الصفر.",
    summaryEn:
      "Before writing any line, ask: what could go wrong? Threat modeling is a structured way to find likely attacks in the design. You learn data-flow diagrams (DFD), trust boundaries, and the six STRIDE categories, applied to a small application from zero.",
    duration: "80 دقيقة",
    source: "https://owasp.org/www-community/Threat_Modeling",
    prerequisitesAr: [
      "درس الإزاحة لليسار السابق أو فهم عام لمراحل بناء البرمجيات.",
      "ورقة وقلم أو أداة رسم بسيطة؛ لا أدوات مدفوعة.",
    ],
    prerequisitesEn: [
      "The previous shift-left lesson or a general grasp of software stages.",
      "Paper and pen or a simple drawing tool; nothing paid.",
    ],
    objectivesAr: [
      "رسم مخطط تدفق بيانات بعناصره الأربعة وحدود الثقة.",
      "تطبيق فئات STRIDE الست على كل عنصر وتدفق.",
      "صياغة تهديد قابل للاختبار مع تخفيف (Mitigation) محدد.",
      "ترتيب التهديدات بالأثر والاحتمال دون غرق في درجات معقدة.",
      "ربط النموذج بمهام تطوير واختبارات أمنية لاحقة.",
    ],
    objectivesEn: [
      "Draw a data-flow diagram with its four elements and trust boundaries.",
      "Apply the six STRIDE categories to each element and flow.",
      "Write a testable threat with a concrete mitigation.",
      "Rank threats by impact and likelihood without drowning in complex scores.",
      "Link the model to development tasks and later security tests.",
    ],
    explanationAr: [
      "نمذجة التهديدات (Threat Modeling) جلسة منظمة تجيب أربعة أسئلة: ما الذي نبنيه؟ ما الذي قد يسوء؟ ماذا سنفعل حياله؟ وهل أحسنّا العمل؟ قيمتها أنها تجد عيوب تصميم لا تجدها أدوات فحص الشيفرة: مثلًا نظام يثق بأي طلب قادم من الشبكة الداخلية، أو يعيد تعيين كلمات المرور برابط لا ينتهي. هذه قرارات تصميم، وإصلاحها على الورق قبل الكتابة أرخص بمئة مرة من إصلاحها بعد الإطلاق.",
      "الأداة الأولى مخطط تدفق البيانات (Data Flow Diagram, DFD) بأربعة عناصر: كيان خارجي (مستخدم أو نظام آخر)، عملية (شيفرة تعالج)، مخزن بيانات (قاعدة أو ملف)، وتدفق (سهم يحمل بيانات). وفوقها نرسم حدود الثقة (Trust Boundaries): خطوط تعبرها البيانات من منطقة أقل ثقة إلى أكثر ثقة، كعبور طلب من الإنترنت إلى خادمنا. كل عبور لحد ثقة نقطة فحص إلزامية: تحقق من الهوية والصلاحية وسلامة البيانات.",
      "الأداة الثانية إطار STRIDE، ست فئات تهديد لكل عنصر: الانتحال (Spoofing: ادعاء هوية غيرك)، العبث (Tampering: تعديل بيانات)، الإنكار (Repudiation: نفي فعل قمت به)، كشف المعلومات (Information Disclosure)، حجب الخدمة (Denial of Service, DoS)، ورفع الامتياز (Elevation of Privilege: نيل صلاحيات أعلى). تمر على كل عنصر وتسأل عن الفئات المناسبة له، فتتحول «المخاوف العامة» إلى قائمة تهديدات محددة لكل منها تخفيف ومالك واختبار.",
    ],
    explanationEn: [
      "Threat modeling is a structured session answering four questions: what are we building? What can go wrong? What will we do about it? Did we do a good job? Its value is finding design flaws code scanners cannot: a system trusting any request from the internal network, or password-reset links that never expire. These are design decisions, and fixing them on paper before coding is a hundred times cheaper than after launch.",
      "The first tool is the data flow diagram (DFD) with four elements: external entity (user or other system), process (code that handles), data store (database or file), and flow (an arrow carrying data). Over it we draw trust boundaries: lines data crosses from less trusted to more trusted zones, like a request crossing from the internet into our server. Every boundary crossing is a mandatory checkpoint: verify identity, authorization, and data integrity.",
      "The second tool is STRIDE, six threat categories per element: spoofing (claiming another identity), tampering (modifying data), repudiation (denying an action), information disclosure, denial of service (DoS), and elevation of privilege (gaining higher rights). You walk each element asking which categories apply, turning vague worries into a concrete threat list, each with a mitigation, owner, and test.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: ارسم تطبيق ملاحظات صغيرًا",
          en: "From zero: draw a small notes application",
        },
        paragraphs: {
          ar: [
            "تطبيقنا التجريبي: مستخدم يسجل دخوله، يكتب ملاحظات خاصة، وتُحفظ في قاعدة بيانات. العناصر: المستخدم كيان خارجي، واجهة برمجة التطبيقات (Application Programming Interface, API) عملية، قاعدة البيانات مخزن، والأسهم بينها تدفقات تحمل بيانات اعتماد وملاحظات. حد الثقة الأول بين المستخدم والAPI عبر الإنترنت، والثاني بين الAPI وقاعدة البيانات داخل شبكتنا.",
            "الآن اسأل STRIDE عن كل تدفق يعبر حدًا: هل يستطيع مهاجم انتحال مستخدم بسرقة رمز جلسته؟ هل يستطيع العبث بمعرّف ملاحظة لقراءة ملاحظة غيره؟ هذا السؤال الأخير يكشف أشهر ثغرة ويب: مرجع كائن مباشر غير آمن (Insecure Direct Object Reference, IDOR) — وعلاجها فحص الملكية في كل طلب، قرار تصميم قبل أن يكون سطر شيفرة.",
          ],
          en: [
            "Our sample: a user logs in, writes private notes, stored in a database. Elements: user as external entity, the application programming interface (API) as process, database as store, arrows as flows carrying credentials and notes. First trust boundary between user and API over the internet, second between API and database inside our network.",
            "Now ask STRIDE about each boundary-crossing flow: can an attacker spoof a user by stealing a session token? Tamper with a note ID to read someone else's note? That last question exposes the classic web flaw: insecure direct object reference (IDOR) — cured by ownership checks on every request, a design decision before it is a line of code.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "# مخطط تدفق بيانات نصي — تطبيق ملاحظات\n[مستخدم] --(1) بيانات دخول/رمز جلسة--> |حد ثقة: الإنترنت|\n         --> (عملية: API الملاحظات) --(2) استعلامات--> |حد ثقة: الشبكة الداخلية|\n         --> [(مخزن: قاعدة البيانات)]\n# أسئلة STRIDE سريعة:\n# انتحال: سرقة رمز الجلسة؟  عبث: تغيير معرّف الملاحظة (IDOR)؟\n# كشف: ملاحظات في سجلات الخادم؟  حجب: إغراق API بطلبات؟",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) التدفق الأول يعبر حد الإنترنت فيحتاج تشفير نقل (HTTPS) ومصادقة قوية. (2) التدفق الثاني داخل شبكتنا لكنه حد ثقة أيضًا فلا نثق به ضمنيًا. (3) أسئلة STRIDE محولة لتهديدات محددة قابلة للاختبار لا مخاوف عامة.",
            en: "Line by line: (1) the first flow crosses the internet boundary, needing transport encryption (HTTPS) and strong authentication. (2) the second flow is inside our network but still a boundary — no implicit trust. (3) STRIDE questions turned into specific testable threats, not vague worries.",
          },
          expectedOutput:
            "# مخرجات توضيحية لجلسة نمذجة (عمل ورقي، لا تشغيل):\n# تهديدات موثقة: 6 | عالية: 2 (IDOR، سرقة جلسة)\n# لكل تهديد: تخفيف + مالك + اختبار قبول",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نمذج التغيير لا الكون كله",
            en: "Model the change, not the universe",
          },
          body: {
            ar: "في كل ميزة جديدة نمذج ما تغير فقط في 30-45 دقيقة مع مطور ومختبر ومهندس أمن. جلسة سنوية ضخمة تنتج وثيقة تموت في درج.",
            en: "For each new feature, model only what changed in 30-45 minutes with a developer, tester, and security engineer. A huge yearly session produces a document that dies in a drawer.",
          },
        },
      },
      {
        title: {
          ar: "من التهديد إلى مهمة واختبار",
          en: "From threat to task and test",
        },
        paragraphs: {
          ar: [
            "تهديد بلا تخفيف ومالك وموعد مجرد قلق موثق. الصيغة العملية: «مهاجم مسجل يغير معرّف الملاحظة في الرابط فيقرأ ملاحظة غيره» ← التخفيف: فحص ملكية في طبقة الخدمة لكل طلب ← الاختبار: حسابان، الثاني يحاول قراءة ملاحظة الأول فيتلقى 404. لاحظ أن الاختبار الأمني وُلد من النموذج قبل كتابة الميزة نفسها.",
            "وترتيب الأولوية ببساطة: الأثر (كم مستخدمًا وبيانات حساسة؟) في الاحتمال (كم سهولة الهجوم؟). مصفوفة 3×3 تكفي معظم الفرق؛ الدرجات المعقدة تعطي دقة زائفة وتستهلك الجلسة في جدال أرقام بدل إيجاد تهديدات.",
          ],
          en: [
            "A threat without mitigation, owner, and date is documented anxiety. Practical form: 'a logged-in attacker changes the note ID in the URL and reads another user's note' → mitigation: ownership check in the service layer on every request → test: two accounts, the second tries reading the first's note and gets 404. The security test was born from the model before the feature itself.",
            "Prioritize simply: impact (how many users, how sensitive?) times likelihood (how easy is the attack?). A 3x3 matrix suffices for most teams; complex scores give false precision and burn the session arguing numbers instead of finding threats.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ترتيب تهديدات بمصفوفة أثر × احتمال (1-3)\nthreats = [\n    ("IDOR: قراءة ملاحظة الغير", 3, 3),\n    ("سرقة رمز الجلسة", 3, 2),\n    ("حجب خدمة بإغراق API", 2, 2),\n    ("تسرب ملاحظات في السجلات", 2, 1),\n]\nfor name, impact, likelihood in sorted(threats, key=lambda t: -(t[1] * t[2])):\n    score = impact * likelihood\n    level = "عالية" if score >= 6 else "متوسطة" if score >= 3 else "منخفضة"\n    print(f"{score} {level}: {name}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) كل تهديد بدرجة أثر واحتمال من 1 إلى 3. (2) فرز تنازلي بحاصل الضرب. (3) تحويل الدرجة لمستوى لفظي. الهدف ترتيب عمل لا دقة رياضية: العالية أولًا في خطة التطوير.",
            en: "Line by line: (1) each threat with impact and likelihood 1-3. (2) sort descending by product. (3) map score to a verbal level. The goal is work ordering, not mathematical precision: highs first in the development plan.",
          },
          expectedOutput:
            "9 عالية: IDOR: قراءة ملاحظة الغير\n6 عالية: سرقة رمز الجلسة\n4 متوسطة: حجب خدمة بإغراق API\n2 منخفضة: تسرب ملاحظات في السجلات",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "النموذج الذي لا يتحدث يكذب",
            en: "A model that never updates lies",
          },
          body: {
            ar: "حدّث المخطط مع كل تغيير معماري: خدمة جديدة، تكامل خارجي، نوع بيانات جديد. نموذج قديم يعطي ثقة زائفة أخطر من غياب النموذج.",
            en: "Update the diagram with every architectural change: new service, external integration, new data type. A stale model gives false confidence worse than no model.",
          },
        },
      },
      {
        title: {
          ar: "أدوات تساعد دون أن تحل محل التفكير",
          en: "Tools that help without replacing thinking",
        },
        paragraphs: {
          ar: [
            "أدوات مثل OWASP Threat Dragon وMicrosoft Threat Modeling Tool ترسم المخطط وتقترح تهديدات STRIDE تلقائيًا لكل عنصر، وتحفظ النموذج ملفًا في المستودع نفسه فيراجع مع الشيفرة. لكن الأداة لا تعرف سياق عملك: أن الملاحظات قد تحوي بيانات طبية، أو أن التكامل الجديد يثق بعناوين IP. التفكير البشري في الجلسة هو المنتج؛ الأداة مجرد ذاكرة منظمة.",
            "واحتفظ بالنموذج بجانب الشيفرة في المستودع (Threat Model as Code) بصيغة نصية قابلة للمراجعة في طلبات السحب، فيرى المراجع التهديدات والتخفيفات مع التغيير نفسه لا في وثيقة منفصلة منسية.",
          ],
          en: [
            "Tools like OWASP Threat Dragon and Microsoft Threat Modeling Tool draw the diagram, auto-suggest STRIDE threats per element, and store the model as a file in the repository reviewed with the code. But the tool does not know your business context: that notes may hold medical data, or the new integration trusts IP addresses. Human thinking in the session is the product; the tool is organized memory.",
            "Keep the model beside the code in the repository (threat model as code) in a text format reviewable in pull requests, so reviewers see threats and mitigations with the change itself, not in a forgotten separate document.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ابدأ بأبسط نسخة ممكنة",
            en: "Start with the simplest possible version",
          },
          body: {
            ar: "مخطط على سبورة وصورة منه في طلب السحب أفضل من لا شيء. الكمال عدو البداية في نمذجة التهديدات كما في كل DevSecOps.",
            en: "A whiteboard diagram photographed into the pull request beats nothing. Perfection is the enemy of starting in threat modeling as in all DevSecOps.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "فئات STRIDE الست وأمثلتها وتخفيفاتها",
          en: "The six STRIDE categories, examples, and mitigations",
        },
        headers: {
          ar: ["الفئة", "مثال", "تخفيف نموذجي"],
          en: ["Category", "Example", "Typical mitigation"],
        },
        rows: [
          {
            cellsAr: [
              "الانتحال (Spoofing)",
              "سرقة رمز جلسة وادعاء هوية مستخدم",
              "مصادقة قوية ورموز قصيرة العمر",
            ],
            cellsEn: [
              "Spoofing",
              "Stealing a session token to impersonate a user",
              "Strong auth, short-lived tokens",
            ],
          },
          {
            cellsAr: [
              "العبث (Tampering)",
              "تعديل سعر في طلب الشراء",
              "حساب السعر خادميًا وتوقيع البيانات",
            ],
            cellsEn: [
              "Tampering",
              "Modifying a price in a purchase request",
              "Server-side pricing, signed data",
            ],
          },
          {
            cellsAr: [
              "الإنكار (Repudiation)",
              "نفي إجراء تحويل مالي",
              "سجلات تدقيق مختومة زمنيًا لا تُعدل",
            ],
            cellsEn: [
              "Repudiation",
              "Denying a money transfer",
              "Timestamped tamper-evident audit logs",
            ],
          },
          {
            cellsAr: [
              "كشف المعلومات (Disclosure)",
              "تسرب قاعدة بيانات غير مشفرة",
              "تشفير عند الراحة وأقل صلاحية",
            ],
            cellsEn: [
              "Information disclosure",
              "Leaking an unencrypted database",
              "Encryption at rest, least privilege",
            ],
          },
          {
            cellsAr: [
              "حجب الخدمة (DoS)",
              "إغراق API بطلبات",
              "حدود معدل ومهلات وحصص",
            ],
            cellsEn: [
              "Denial of service",
              "Flooding an API with requests",
              "Rate limits, timeouts, quotas",
            ],
          },
          {
            cellsAr: [
              "رفع الامتياز (Elevation)",
              "مستخدم عادي يصبح مديرًا",
              "فحص صلاحية في كل عملية حساسة",
            ],
            cellsEn: [
              "Elevation of privilege",
              "A normal user becomes admin",
              "Authorization check on every sensitive action",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نمذجة بلا مطورين",
          en: "Modeling without developers",
        },
        body: {
          ar: "نموذج يرسمه فريق الأمن وحده يصف نظامًا متخيلًا لا النظام الحقيقي. من بنى الميزة يجب أن يكون في الغرفة.",
          en: "A model drawn by security alone describes an imaginary system, not the real one. Whoever built the feature must be in the room.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الغرق في تهديدات خيالية",
          en: "Drowning in imaginary threats",
        },
        body: {
          ar: "مهاجم بقدرات دولة ضد تطبيق ملاحظات شخصي يسرق وقت تهديدات واقعية كIDOR. حدد نموذج مهاجم واقعيًا لسياقك.",
          en: "A nation-state attacker against a personal notes app steals time from realistic threats like IDOR. Define a realistic attacker model for your context.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تخفيفات بلا اختبارات",
          en: "Mitigations without tests",
        },
        body: {
          ar: "تخفيف لا يتحقق منه اختبار آلي سيُكسر في تعديل لاحق بصمت. كل تهديد عالٍ يحتاج اختبار قبول أمنيًا.",
          en: "A mitigation no automated test verifies will silently break in a later change. Every high threat needs a security acceptance test.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نمذج ميزة إعادة تعيين كلمة المرور",
          en: "Model a password-reset feature",
        },
        prompt: {
          ar: "ارسم مخطط تدفق لميزة «نسيت كلمة المرور» بالبريد، وحدد حدود الثقة، واستخرج أربعة تهديدات STRIDE على الأقل مع تخفيف لكل منها.",
          en: "Draw a data-flow diagram for an email 'forgot password' feature, mark trust boundaries, and extract at least four STRIDE threats with mitigations.",
        },
        requirements: {
          ar: [
            "مخطط بعناصر وتدفقات وحدود ثقة",
            "أربعة تهديدات مصنفة STRIDE",
            "تخفيف واختبار لكل تهديد عالٍ",
          ],
          en: [
            "A diagram with elements, flows, and trust boundaries",
            "Four STRIDE-classified threats",
            "Mitigation and test for each high threat",
          ],
        },
        hint: {
          ar: "فكر في: رابط لا ينتهي، تخمين الرمز، تعداد الحسابات الموجودة من رسالة الرد، وسرقة الرابط من سجلات الخادم.",
          en: "Think: non-expiring link, token guessing, account enumeration from the response message, token theft from server logs.",
        },
        solution: {
          language: "text",
          code: "# تهديدات نموذجية: رابط إعادة تعيين لا ينتهي (انتحال) ← انتهاء 30 دقيقة واستخدام واحد\n# تخمين رمز قصير (انتحال) ← رمز عشوائي طويل وحد محاولات\n# تعداد حسابات (كشف) ← رسالة رد موحدة دائمًا\n# رابط في سجلات (كشف) ← عدم تسجيل الرموز أبدًا",
          explanation: {
            ar: "الأربعة كلها عيوب تصميم تجدها النمذجة قبل سطر شيفرة واحد، ولكل منها اختبار قبول واضح: رابط منتهٍ يُرفض، رسالة موحدة، وهكذا.",
            en: "All four are design flaws modeling finds before one line of code, each with a clear acceptance test: expired link rejected, uniform message, and so on.",
          },
        },
      },
      {
        title: {
          ar: "رتّب تهديدات متجر إلكتروني",
          en: "Rank e-commerce threats",
        },
        prompt: {
          ar: "أعطِ درجات أثر واحتمال لخمسة تهديدات في متجر إلكتروني ورتبها بالمصفوفة، وبرر أعلى تهديدين بجملة لكل منهما.",
          en: "Score impact and likelihood for five e-commerce threats, rank them with the matrix, and justify the top two in one sentence each.",
        },
        requirements: {
          ar: [
            "خمسة تهديدات بدرجات مبررة",
            "ترتيب نهائي بالمصفوفة",
            "تبرير الأعلى تهديدين",
          ],
          en: [
            "Five threats with justified scores",
            "Final matrix ranking",
            "Justification for the top two",
          ],
        },
        hint: {
          ar: "العبث بالسعر وسرقة بيانات الدفع عادة في القمة لأثرهما المالي والقانوني المباشر.",
          en: "Price tampering and payment-data theft usually top the list for direct financial and legal impact.",
        },
        solution: {
          language: "python",
          code: 'threats = [("عبث بالسعر",3,3), ("سرقة بيانات دفع",3,2), ("حجب خدمة",2,2), ("تعداد حسابات",1,3), ("إنكار طلب",1,2)]\nfor name,i,l in sorted(threats, key=lambda t:-(t[1]*t[2])):\n    print(i*l, name)\n# المخرجات: 9 عبث بالسعر / 6 سرقة بيانات دفع / 4 حجب خدمة / 3 تعداد حسابات / 2 إنكار طلب',
          explanation: {
            ar: "الترتيب يوجه جهد الفريق: فحص السعر خادميًا وحماية الدفع قبل تحسين رسائل التعداد، دون إهمال الباقي.",
            en: "Ranking directs effort: server-side price checks and payment protection before enumeration messages, without neglecting the rest.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نمذجة التهديدات تجد عيوب التصميم التي لا تراها فاحصات الشيفرة، وعلى الورق أرخص.",
      "مخطط تدفق البيانات وحدود الثقة خريطة الجلسة: كل عبور حد نقطة فحص.",
      "STRIDE ست عدسات منظمة تحول المخاوف العامة لتهديدات محددة قابلة للاختبار.",
      "كل تهديد عالٍ يحتاج تخفيفًا ومالكًا واختبار قبول، وإلا فهو قلق موثق.",
      "نمذج التغيير في جلسات قصيرة مع المطورين، واحفظ النموذج بجانب الشيفرة.",
    ],
    takeawaysEn: [
      "Threat modeling finds design flaws code scanners cannot see, cheapest on paper.",
      "The DFD and trust boundaries are the session map: every crossing is a checkpoint.",
      "STRIDE's six lenses turn vague worries into specific testable threats.",
      "Every high threat needs a mitigation, owner, and acceptance test, or it is documented anxiety.",
      "Model the change in short sessions with developers; keep the model beside the code.",
    ],
    glossary: [
      {
        term: "Threat Modeling",
        termAr: "نمذجة التهديدات",
        definition: {
          ar: "تحليل منظم لما قد يسوء في التصميم قبل البناء.",
          en: "Structured analysis of what can go wrong in a design before building.",
        },
      },
      {
        term: "STRIDE",
        termAr: "إطار سترايد",
        definition: {
          ar: "ست فئات تهديد: انتحال، عبث، إنكار، كشف، حجب، رفع امتياز.",
          en: "Six threat categories: spoofing, tampering, repudiation, disclosure, DoS, elevation.",
        },
      },
      {
        term: "Data Flow Diagram (DFD)",
        termAr: "مخطط تدفق البيانات",
        definition: {
          ar: "رسم للكيانات والعمليات والمخازن والتدفقات في النظام.",
          en: "A drawing of entities, processes, stores, and flows in a system.",
        },
      },
      {
        term: "Trust Boundary",
        termAr: "حد الثقة",
        definition: {
          ar: "خط تعبره البيانات من منطقة أقل ثقة إلى أكثر ثقة.",
          en: "A line data crosses from a less trusted to a more trusted zone.",
        },
      },
      {
        term: "Mitigation",
        termAr: "التخفيف",
        definition: {
          ar: "إجراء يقلل احتمال التهديد أو أثره.",
          en: "A measure reducing a threat's likelihood or impact.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# ترتيب تهديدات STRIDE بمصفوفة أثر × احتمال\nthreats = [("IDOR note access", 3, 3), ("session token theft", 3, 2), ("API flooding DoS", 2, 2), ("notes in logs", 2, 1)]\nfor name, impact, likelihood in sorted(threats, key=lambda t: -(t[1] * t[2])):\n    print(f"score={impact*likelihood} {name}")\n# المخرجات الحرفية عند التشغيل:\n# score=9 IDOR note access\n# score=6 session token theft\n# score=4 API flooding DoS\n# score=2 notes in logs',
    quiz: [
      {
        questionAr: "ما قيمة نمذجة التهديدات مقارنة بفحص الشيفرة؟",
        questionEn: "What is threat modeling's value versus code scanning?",
        optionsAr: [
          "تجد عيوب تصميم لا تراها الفاحصات، قبل كتابة الشيفرة",
          "تغني نهائيًا عن كل فحوص الشيفرة والتبعيات والحاويات، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "تعمل تلقائيًا دون أي اجتماع أو تفكير بشري إطلاقًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "تضمن غياب أي ثغرة في المنتج النهائي ضمانًا كاملًا، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "It finds design flaws scanners cannot see, before code is written",
          "It permanently replaces all code, dependency, and container scans in all cases and contexts without any exception",
          "It runs automatically with no meeting or human thinking at all whatever the system size or runtime environment",
          "It fully guarantees the final product has no vulnerabilities as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 0,
        explanationAr:
          "عيوب مثل الثقة الضمنية بالشبكة الداخلية قرارات تصميم لا أنماط شيفرة.",
        explanationEn:
          "Flaws like implicit trust in the internal network are design decisions, not code patterns.",
      },
      {
        questionAr:
          "في STRIDE، تغيير معرّف ملاحظة لقراءة ملاحظة الغير يقع أساسًا تحت:",
        questionEn:
          "In STRIDE, changing a note ID to read another's note falls mainly under:",
        optionsAr: [
          "الإنكار (Repudiation)، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "رفع الامتياز وكشف المعلومات",
          "حجب الخدمة (DoS)، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "الانتحال الصوتي للمكالمات، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "Repudiation in all cases and contexts without any exception",
          "Elevation of privilege and information disclosure",
          "Denial of service (DoS) whatever the system size or runtime environment",
          "Voice-call impersonation as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 1,
        explanationAr:
          "المهاجم ينال وصولًا فوق صلاحيته ويكشف بيانات غيره: رفع امتياز وكشف معلومات.",
        explanationEn:
          "The attacker gains access beyond their rights and discloses others' data: elevation and disclosure.",
      },
      {
        questionAr: "حد الثقة في مخطط تدفق البيانات هو:",
        questionEn: "A trust boundary in a data-flow diagram is:",
        optionsAr: [
          "جدار حماية مادي حول غرفة الخوادم، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "الحد الأقصى لعدد المستخدمين في النظام، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "خط تعبره البيانات من ثقة أقل إلى ثقة أعلى",
          "اسم آخر لقاعدة البيانات الرئيسية، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
        ],
        optionsEn: [
          "A physical firewall around the server room in all cases and contexts without any exception",
          "The maximum number of users in the system whatever the system size or runtime environment",
          "A line data crosses from lower to higher trust",
          "Another name for the main database as an absolute rule allowing no tuning, graduation, or review",
        ],
        answer: 2,
        explanationAr: "كل عبور لحد ثقة نقطة فحص هوية وصلاحية وسلامة بيانات.",
        explanationEn:
          "Every boundary crossing is a checkpoint for identity, authorization, and data integrity.",
      },
      {
        questionAr: "أفضل إيقاع لنمذجة التهديدات في فريق نشط:",
        questionEn: "The best threat-modeling cadence for an active team:",
        optionsAr: [
          "جلسة سنوية ضخمة تنتج وثيقة شاملة، وذلك في جميع الحالات والسياقات دون أي استثناء يذكر",
          "عند حدوث اختراق فقط لا قبله أبدًا، مهما اختلف حجم النظام أو طبيعة بيئة تشغيله",
          "قبل إطلاق الشركة مرة واحدة في العمر، كقاعدة مطلقة لا تقبل ضبطًا أو تدرجًا أو مراجعة",
          "جلسات قصيرة عند كل تغيير معماري أو ميزة حساسة",
        ],
        optionsEn: [
          "One huge yearly session producing a comprehensive document in all cases and contexts without any exception",
          "Only after a breach occurs, never before whatever the system size or runtime environment",
          "Once in the company's lifetime before launch as an absolute rule allowing no tuning, graduation, or review",
          "Short sessions at every architectural change or sensitive feature",
        ],
        answer: 3,
        explanationAr:
          "نمذجة التغيير قصيرة ومتكررة تبقي النموذج حيًا ومتصلًا بالعمل الفعلي.",
        explanationEn:
          "Short, frequent change modeling keeps the model alive and tied to real work.",
      },
    ],
  },
];
