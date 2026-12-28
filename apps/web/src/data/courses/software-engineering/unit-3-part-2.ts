import type { CourseLesson } from "@/data/course-types";

export const softwareEngineeringUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "ci-cd-devops-essentials",
    titleAr:
      "التكامل والنشر المستمران وأساسيات DevOps والموثوقية (CI/CD and DevOps essentials)",
    titleEn:
      "Continuous integration, continuous delivery, and DevOps and reliability essentials",
    summaryAr:
      "نشر يدوي نادر مؤلم يستبدل بخط أنابيب آلي متكرر آمن. ستتعلم تكاملًا مستمرًا ونشرًا مستمرًا، وخط أنابيب بمراحل وفحوص، واستراتيجيات نشر وتراجع، ومراقبة وتنبيهات ومؤشرات موثوقية SLI/SLO، وثقافة DevOps مسؤولية مشتركة لا فريق منفصل يرمي عملًا فوق جدار.",
    summaryEn:
      "Rare painful manual deployment is replaced by a frequent safe automated pipeline. You will learn continuous integration and delivery, a pipeline with stages and checks, deployment and rollback strategies, monitoring, alerts, and reliability indicators SLI/SLO, and DevOps culture as shared responsibility, not a separate team throwing work over a wall.",
    duration: "65 دقيقة",
    source: "https://martinfowler.com/articles/continuousIntegration.html",
    prerequisitesAr: [
      "Git وفروع وطلبات دمج ومراجعة شيفرة.",
      "اختبارات آلية بمستويات هرم اختبارات.",
      "كورسات DevOps متخصصة لاحقة تعمق هذا المدخل.",
    ],
    prerequisitesEn: [
      "Git, branches, pull requests, and code review.",
      "Automated tests by test pyramid levels.",
      "Later specialized DevOps courses deepen this introduction.",
    ],
    objectivesAr: [
      "التمييز بين تكامل مستمر وتسليم مستمر ونشر مستمر.",
      "تصميم خط أنابيب بمراحل بناء وفحص ونشر وتراجع.",
      "اختيار استراتيجية نشر: تدريجي وأزرق أخضر وكناري.",
      "تعريف SLI وSLO وميزانية خطأ وتشغيلها قرارات.",
      "وصف مراقبة وتنبيهات وسجل حوادث بلا لوم.",
    ],
    objectivesEn: [
      "Distinguish continuous integration, continuous delivery, and continuous deployment.",
      "Design a pipeline with build, check, deployment, and rollback stages.",
      "Choose a deployment strategy: rolling, blue-green, canary.",
      "Define SLI, SLO, and error budget and operate them as decisions.",
      "Describe monitoring, alerts, and blameless incident review.",
    ],
    explanationAr: [
      "التكامل المستمر (Continuous Integration - CI) دمج تغييرات صغيرة متكررًا لفرع رئيس وبناء واختبار آلي عند كل دمج، فيكشف كسر تكامل بدقائق لا بعد أسابيع تعارضات. التسليم المستمر (Continuous Delivery) إبقاء شيفرة قابلة نشر دائمًا بخط أنابيب موثوق وقرار إطلاق بشري. النشر المستمر (Continuous Deployment) إطلاق آلي كل تغيير يجتاز فحوصًا لإنتاج.",
      "خط أنابيب (Pipeline) مراحل متسلسلة ببوابات: بناء، تحليل ساكن، اختبارات وحدة وتكامل، فحص أمن تبعيات، بناء حزمة أو صورة حاوية، نشر بيئة تجريبية، اختبارات دخان، ثم نشر إنتاج تدريجي ومراقبة. فشل مرحلة يوقف خطًا ويعلم فريقًا فورًا؛ خط أحمر متجاهل يفقد معناه كإنذار حريق معطل.",
      "استراتيجيات نشر تقلل نطاق انفجار عيب: تدريجي (Rolling) استبدال نسخ تباعًا، أزرق أخضر (Blue-Green) بيئتان كاملتان وتبديل حركة وتراجع فوري، كناري (Canary) نسبة مستخدمين صغيرة أولًا ومراقبة مقاييس قبل تعميم. تراجع (Rollback) مجرّب ونسخ احتياطية وترحيلات قاعدة بيانات متوافقة رجعيًا شروط نشر واثق.",
      "DevOps ثقافة وممارسات مسؤولية مشتركة عن بناء وتشغيل: من يبني يراقب ويستجيب مناوبة، وبنية تحتية ككود (Infrastructure as Code) قابلة مراجعة وتكرار، ومراقبة (Observability) بسجلات ومقاييس وتتبع موزع. موثوقية تقاس SLI مؤشر خدمة وSLO هدف مستوى وميزانية خطأ تسمح سرعة تغيير عند وفرة وتهدئها عند استنفاد.",
    ],
    explanationEn: [
      "Continuous integration (CI) merges small changes frequently to a main branch with automated build and test on every merge, revealing integration breakage in minutes, not after weeks of conflicts. Continuous delivery keeps code always deployable with a reliable pipeline and a human release decision. Continuous deployment automatically releases every change passing checks to production.",
      "A pipeline is sequential stages with gates: build, static analysis, unit and integration tests, dependency security scan, package or container image build, staging deployment, smoke tests, then gradual production deployment and monitoring. A stage failure stops the pipeline and informs the team immediately; an ignored red pipeline loses meaning like a disabled fire alarm.",
      "Deployment strategies shrink a defect's blast radius: rolling replaces instances successively; blue-green uses two complete environments, switching traffic with instant rollback; canary releases to a small user percentage first, monitoring metrics before generalizing. Rehearsed rollback, backups, and backward-compatible database migrations are conditions of confident deployment.",
      "DevOps is culture and practices of shared responsibility for building and operating: who builds monitors and responds on call, infrastructure as code reviewable and repeatable, and observability with logs, metrics, and distributed tracing. Reliability is measured by SLI service indicator, SLO service level objective, and an error budget allowing change speed when plentiful and slowing it when exhausted.",
    ],
    sections: [
      {
        title: {
          ar: "خط أنابيب ببوابات وفحوص (Pipeline with gates)",
          en: "Pipeline with gates and checks",
        },
        paragraphs: {
          ar: [
            "خط سليم سريع تغذية راجعة: بناء واختبارات وحدة بدقائق عند طلب دمج، وتكامل وأمن قبل دمج، ونشر تجريبي واختبار دخان بعد دمج، وكناري إنتاج بمراقبة أخطاء وزمن استجابة. مرحلة بطيئة بلا قيمة تحذف أو توازى؛ خط بطيء يدفع مطورين تجاوزه فتنهار حمايته.",
            "أسرار نشر في مدير أسرار لا شيفرة ولا سجلات، وصلاحيات خط أنابيب أقل امتياز، وتبعيات مفحوصة ثغرات ومثبتة إصدارات. خط أنابيب مخترق ينشر شيفرة مهاجم بثقة فريق؛ أمن سلسلة إمداد جزء جودة لا إضافة لاحقة.",
          ],
          en: [
            "A sound pipeline gives fast feedback: build and unit tests in minutes on a pull request, integration and security before merging, staging deployment and smoke test after merging, and production canary monitoring errors and response time. A slow valueless stage is deleted or parallelized; a slow pipeline pushes developers to bypass it, collapsing its protection.",
            "Deployment secrets live in a secrets manager, not code or logs; pipeline permissions are least-privilege; dependencies are vulnerability-scanned and version-pinned. A compromised pipeline deploys attacker code with team trust; supply-chain security is part of quality, not a later addition.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'pipeline = [\n    ("build", "compile and package"),\n    ("static analysis", "lint and SAST, no new critical"),\n    ("tests", "unit and integration green"),\n    ("security scan", "dependencies and secrets"),\n    ("staging", "deploy and smoke test"),\n    ("canary", "5% users, monitor errors and latency"),\n    ("production", "gradual rollout or rollback"),\n]\nfor stage, gate in pipeline:\n    print(f"{stage:18s} gate: {gate}")',
          explanation: {
            ar: "مراحل خط أنابيب ببوابات فحص قبل إنتاج.",
            en: "Pipeline stages with check gates before production.",
          },
          expectedOutput:
            "build              gate: compile and package\nstatic analysis    gate: lint and SAST, no new critical\ntests              gate: unit and integration green\nsecurity scan      gate: dependencies and secrets\nstaging            gate: deploy and smoke test\ncanary             gate: 5% users, monitor errors and latency\nproduction         gate: gradual rollout or rollback",
        },
        table: {
          title: {
            ar: "قرار: أي استراتيجية نشر؟ (Decision: which deployment strategy?)",
            en: "Decision: which deployment strategy?",
          },
          headers: {
            ar: ["السياق", "الاستراتيجية", "المقايضة"],
            en: ["Context", "Strategy", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "تغيير عالي خطر ومستخدمون كثيرون",
                "كناري نسبة صغيرة ومراقبة",
                "بطء تعميم مقابل نطاق انفجار صغير",
              ],
              cellsEn: [
                "High-risk change, many users",
                "Canary small percentage with monitoring",
                "Slow generalization versus small blast radius",
              ],
            },
            {
              cellsAr: [
                "تراجع فوري حاسم وبنية تسمح ازدواجًا",
                "أزرق أخضر",
                "كلفة بيئتين مقابل تبديل وتراجع فوريين",
              ],
              cellsEn: [
                "Instant rollback critical, infrastructure allows duplication",
                "Blue-green",
                "Two-environment cost versus instant switch and rollback",
              ],
            },
            {
              cellsAr: [
                "تحديثات متكررة منخفضة خطر",
                "تدريجي نسخ تباعًا",
                "بساطة مقابل نسخ مختلطة مؤقتًا",
              ],
              cellsEn: [
                "Frequent low-risk updates",
                "Rolling instance by instance",
                "Simplicity versus temporarily mixed versions",
              ],
            },
            {
              cellsAr: [
                "ترحيل قاعدة بيانات كاسر محتمل",
                "مراحل متوافقة رجعيًا متعددة إصدارات",
                "بطء مقابل تراجع آمن بلا فقد بيانات",
              ],
              cellsEn: [
                "Potentially breaking database migration",
                "Backward-compatible multi-release stages",
                "Slowness versus safe rollback without data loss",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خط أحمر متجاهل إنذار معطل",
            en: "Warning: an ignored red pipeline is a disabled alarm",
          },
          body: {
            ar: "فشل خط يصلح فورًا أو يوقف دمجًا؛ تجاهله يعلم فريقًا أن فحوصًا زخرفة.",
            en: "Pipeline failure is fixed immediately or blocks merging; ignoring it teaches the team checks are decoration.",
          },
        },
      },
      {
        title: {
          ar: "نشر كناري وتراجع مجرّب (Canary and rollback)",
          en: "Canary deployment and rehearsed rollback",
        },
        paragraphs: {
          ar: [
            "كناري 5% مستخدمين بمراقبة معدل أخطاء وزمن استجابة ومقاييس عمل مقارنة بنسخة مستقرة؛ تدهور يعني تراجعًا آليًا أو يدويًا سريعًا قبل تعميم ضرر. أزرق أخضر يبدل حركة كاملة لبيئة جديدة ويبقي قديمة تراجعًا فوريًا بكلفة بنية مضاعفة مؤقتًا.",
            "ترحيل قاعدة بيانات متوافق رجعيًا: أضف عمودًا جديدًا أولًا، انشر شيفرة تقرأ قديمًا وجديدًا، رحّل بيانات، ثم احذف قديمًا بإصدار لاحق. ترحيل كاسر مع نشر واحد يجعل تراجع شيفرة مستحيلًا دون فقد بيانات.",
          ],
          en: [
            "Canary to 5% of users monitoring error rate, response time, and business metrics against the stable version; deterioration means fast automated or manual rollback before generalizing harm. Blue-green switches full traffic to a new environment, keeping the old for instant rollback at temporarily doubled infrastructure cost.",
            "Backward-compatible database migration: add a new column first, deploy code reading old and new, migrate data, then delete old in a later release. A breaking migration in one deployment makes code rollback impossible without data loss.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def canary_decision(error_rate, baseline, latency_p95, baseline_latency):\n    if error_rate > baseline * 2 or latency_p95 > baseline_latency * 1.5:\n        return "ROLLBACK canary"\n    return "promote gradually"\n\nprint(canary_decision(0.004, 0.003, 320, 300))\nprint(canary_decision(0.02, 0.003, 320, 300))\nprint("canary compares metrics, not hopes")',
          explanation: {
            ar: "قرار كناري بمقارنة أخطاء وزمن استجابة بأساس مستقر.",
            en: "Canary decision comparing errors and latency to a stable baseline.",
          },
          expectedOutput:
            "promote gradually\nROLLBACK canary\ncanary compares metrics, not hopes",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جرّب تراجعًا قبل أن تحتاجه",
            en: "Tip: rehearse rollback before you need it",
          },
          body: {
            ar: "تراجع غير مجرب خطة نظرية؛ تمرين دوري يكشف صلاحيات ونسخًا وترحيلات كاسرة.",
            en: "Unrehearsed rollback is a theoretical plan; periodic drills reveal permissions, backups, and breaking migrations.",
          },
        },
      },
      {
        title: {
          ar: "مراقبة وSLI/SLO وميزانية خطأ (Observability and SLO)",
          en: "Observability, SLI/SLO, and error budget",
        },
        paragraphs: {
          ar: [
            "مؤشر مستوى خدمة SLI قياس تجربة مستخدم: نسبة طلبات ناجحة أسرع من 300 ميلي ثانية. هدف SLO التزام داخلي: 99.9% شهريًا. ميزانية خطأ النسبة المسموحة فشلًا 0.1%؛ وفرتها تسمح إطلاق ميزات مخاطرة، واستنفادها يوقف ميزات ويركز موثوقية حتى تستعيد. قرار سرعة ببيانات لا صراع آراء.",
            "تنبيهات على أعراض مستخدم (أخطاء وبطء) لا كل سبب داخلي، بمالك مناوب ودليل تشغيل (Runbook) ومراجعة حادث بلا لوم تصلح نظامًا وعمليات لا تبحث مذنبًا. حادث بلا درس موثق سيتكرر بوجوه جديدة.",
          ],
          en: [
            "A service level indicator (SLI) measures user experience: share of successful requests faster than 300 milliseconds. A service level objective (SLO) is an internal commitment: 99.9% monthly. Error budget is the allowed failure share 0.1%; its abundance allows risky feature launches, its exhaustion stops features and focuses reliability until recovered. Speed decisions by data, not opinion conflict.",
            "Alerts on user symptoms (errors and slowness), not every internal cause, with an on-call owner, a runbook, and blameless incident review fixing systems and processes, not hunting a culprit. An incident without a documented lesson repeats with new faces.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'slo = 99.9\nerror_budget_percent = 100 - slo\nminutes_month = 30 * 24 * 60\nbudget_minutes = minutes_month * error_budget_percent / 100\nprint(f"SLO {slo}% allows error budget {error_budget_percent:.1f}%")\nprint(f"about {budget_minutes:.0f} minutes downtime per 30-day month")\nprint("budget spent = slow features, focus reliability")',
          explanation: {
            ar: "حساب ميزانية خطأ من هدف مستوى خدمة شهري.",
            en: "Computing error budget from a monthly service level objective.",
          },
          expectedOutput:
            "SLO 99.9% allows error budget 0.1%\nabout 43 minutes downtime per 30-day month\nbudget spent = slow features, focus reliability",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: من يبني يراقب ويستجيب",
            en: "Note: who builds monitors and responds",
          },
          body: {
            ar: "مسؤولية مشتركة تربط قرارات بناء بعواقب تشغيل؛ جدار بين تطوير وتشغيل يخفي ألمًا.",
            en: "Shared responsibility ties build decisions to operating consequences; a wall between development and operations hides pain.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر يدوي نادر ضخم يوم جمعة",
          en: "Mistake: rare huge manual Friday deployment",
        },
        body: {
          ar: "تغييرات متراكمة ونشر مؤلم وتراجع غامض؛ انشر صغيرًا متكررًا آليًا بمراقبة.",
          en: "Accumulated changes, painful deployment, obscure rollback; deploy small, frequent, automated, monitored.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في شيفرة أو سجلات خط أنابيب",
          en: "Mistake: secrets in code or pipeline logs",
        },
        body: {
          ar: "سر مسرب يخترق إنتاجًا بثقة فريق؛ مدير أسرار وأقل امتياز وتنظيف سجلات.",
          en: "A leaked secret compromises production with team trust; secrets manager, least privilege, clean logs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيهات كثيرة بلا مالك ودليل تشغيل",
          en: "Mistake: many alerts without owner and runbook",
        },
        body: {
          ar: "ضجيج تنبيه يعلم تجاهلًا؛ تنبيه عرض مستخدم بمالك مناوب وخطوات استجابة.",
          en: "Alert noise teaches ignoring; user-symptom alert with on-call owner and response steps.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم خط أنابيب لمنصة دروس (Exercise: design a pipeline)",
          en: "Exercise: design a pipeline for a lessons platform",
        },
        prompt: {
          ar: "صمم خط أنابيب من طلب دمج لإنتاج: مراحل وبوابات وفحوص أمن وكناري وتراجع ومراقبة، بزمن تغذية راجعة مستهدف لكل مرحلة.",
          en: "Design a pipeline from pull request to production: stages, gates, security checks, canary, rollback, and monitoring, with target feedback time per stage.",
        },
        requirements: {
          ar: [
            "مراحل مرتبة ببوابة فشل توقف خطًا.",
            "كناري بنسبة ومراقبة وشرط تراجع رقمي.",
          ],
          en: [
            "Ordered stages with a failure gate stopping the pipeline.",
            "Canary with percentage, monitoring, and numeric rollback condition.",
          ],
        },
        hint: {
          ar: "فحوص سريعة عند طلب دمج، وبطيئة قبل إنتاج لا العكس.",
          en: "Fast checks on pull request, slow before production, not the reverse.",
        },
        solution: {
          language: "python",
          code: 'pipeline = [\n    ("PR checks <10m", "build, lint, unit tests"),\n    ("merge gates", "integration, SAST, dependency scan"),\n    ("staging", "deploy, smoke and acceptance tests"),\n    ("canary 5% 30m", "error rate and latency vs baseline"),\n    ("rollback trigger", "errors >2x baseline -> automatic rollback"),\n    ("production", "gradual rollout, dashboards and alerts"),\n]\nfor stage, detail in pipeline:\n    print(f"{stage:18s} {detail}")',
          explanation: {
            ar: "خط أنابيب ببوابات وكناري وتراجع رقمي الشرط.",
            en: "Pipeline with gates, canary, and numeric rollback condition.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عرّف SLI وSLO لبحث (Exercise: define SLI and SLO)",
          en: "Exercise: define SLI and SLO for search",
        },
        prompt: {
          ar: "لخدمة بحث دروس عرّف SLI وSLO شهريًا وميزانية خطأ بدقائق، وسياسة عند استنفاد نصفها وكلها.",
          en: "For a lesson search service define an SLI and monthly SLO and error budget in minutes, and policy at half and full exhaustion.",
        },
        requirements: {
          ar: [
            "SLI يقيس تجربة مستخدم لا سببًا داخليًا فقط.",
            "سياسة ميزانية خطأ تربط سرعة ميزات بموثوقية.",
          ],
          en: [
            "SLI measuring user experience, not only an internal cause.",
            "Error budget policy tying feature speed to reliability.",
          ],
        },
        hint: {
          ar: "نسبة بحث ناجح أسرع من حد زمني مؤشر تجربة جيد.",
          en: "Share of successful search faster than a time bound is a good experience indicator.",
        },
        solution: {
          language: "python",
          code: 'sli = "share of search requests succeeding in < 500ms"\nslo = 99.5\nbudget_minutes = 30*24*60*(100-slo)/100\nprint("SLI:", sli)\nprint(f"SLO: {slo}% monthly, error budget ~{budget_minutes:.0f} minutes")\nprint("half spent: extra canary care; fully spent: freeze features, reliability sprint")',
          explanation: {
            ar: "موثوقية مقاسة بتجربة مستخدم وميزانية خطأ تقود قرارات.",
            en: "Reliability measured by user experience with an error budget driving decisions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تكامل مستمر دمج صغير متكرر وفحص آلي يكشف كسرًا بدقائق.",
      "خط أنابيب ببوابات وفحوص أمن وكناري وتراجع مجرب نشر واثق.",
      "استراتيجية نشر تختار بنطاق انفجار عيب وكلفة بنية.",
      "SLI وSLO وميزانية خطأ قرارات سرعة وموثوقية ببيانات.",
      "DevOps مسؤولية مشتركة: من يبني يراقب ويستجيب ويتعلم بلا لوم.",
    ],
    takeawaysEn: [
      "Continuous integration merges small and often with automated checks revealing breakage in minutes.",
      "A pipeline with gates, security checks, canary, and rehearsed rollback is confident deployment.",
      "Deployment strategy is chosen by defect blast radius and infrastructure cost.",
      "SLI, SLO, and error budget make speed and reliability decisions by data.",
      "DevOps is shared responsibility: who builds monitors, responds, and learns without blame.",
    ],
    glossary: [
      {
        term: "تكامل مستمر (Continuous Integration)",
        definition: {
          ar: "تكامل مستمر: دمج صغير متكرر وبناء واختبار آلي عند كل دمج.",
          en: "Frequent small merging with automated build and test on every merge.",
        },
      },
      {
        term: "نشر كناري (Canary Deployment)",
        definition: {
          ar: "نشر كناري: إطلاق نسبة مستخدمين صغيرة ومراقبة قبل تعميم.",
          en: "Releasing to a small user percentage and monitoring before generalizing.",
        },
      },
      {
        term: "تراجع (Rollback)",
        definition: {
          ar: "تراجع: عودة آمنة مجربة لإصدار سابق عند تدهور نشر.",
          en: "Safe rehearsed return to a previous release on deployment deterioration.",
        },
      },
      {
        term: "مؤشر مستوى خدمة (SLI)",
        definition: {
          ar: "مؤشر مستوى خدمة: قياس تجربة مستخدم كنجاح وسرعة طلبات.",
          en: "User-experience measure such as request success and speed.",
        },
      },
      {
        term: "ميزانية خطأ (Error Budget)",
        definition: {
          ar: "ميزانية خطأ: نسبة فشل مسموحة من هدف موثوقية تقود سرعة تغيير.",
          en: "Allowed failure share from a reliability objective driving change speed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — CI/CD demo: small frequent beats rare huge\nfor changes in (1, 10, 100):\n    risk = "low, pinpointed" if changes == 1 else "medium" if changes == 10 else "high, tangled"\n    print(f"release with {changes:3d} changes -> defect risk {risk}")',
    quiz: [
      {
        questionAr: "فرق تسليم مستمر ونشر مستمر؟",
        questionEn:
          "Difference between continuous delivery and continuous deployment?",
        optionsAr: [
          "لا فرق إطلاقًا",
          "تسليم بلا اختبارات ونشر باختبارات",
          "نشر يدوي نادر دائمًا",
          "تسليم قابل نشر دائمًا بقرار إطلاق بشري؛ نشر إطلاق آلي لكل ناجح فحوص",
        ],
        optionsEn: [
          "No difference at all",
          "Delivery without tests, deployment with tests",
          "Deployment is always rare and manual",
          "Delivery always deployable with human release decision; deployment automatically releases every check-passing change",
        ],
        answer: 3,
        explanationAr:
          "كلاهما خط موثوق؛ اختلافهما قرار إطلاق بشري أو آلي كامل.",
        explanationEn:
          "Both have a reliable pipeline; they differ in human versus fully automated release decision.",
      },
      {
        questionAr: "كناري 5% أخطاؤه ضعف أساس مستقر. الإجراء؟",
        questionEn:
          "Canary at 5% has errors double the stable baseline. Action?",
        optionsAr: [
          "تعميم فورًا لتجاوز مشكلة",
          "تجاهل مقاييس كناري",
          "تراجع سريع قبل تعميم وفحص سبب ببيانات كناري",
          "حذف مراقبة أخطاء",
        ],
        optionsEn: [
          "Generalize immediately to pass the problem",
          "Ignore canary metrics",
          "Fast rollback before generalizing and investigate cause with canary data",
          "Delete error monitoring",
        ],
        answer: 2,
        explanationAr: "كناري نطاق انفجار صغير وشرط تراجع رقمي قبل ضرر واسع.",
        explanationEn:
          "Canary is a small blast radius with a numeric rollback condition before wide harm.",
      },
      {
        questionAr: "ميزانية خطأ SLO استُنفدت بالكامل. سياسة سليمة؟",
        questionEn: "SLO error budget fully exhausted. Sound policy?",
        optionsAr: [
          "تجميد ميزات مخاطرة وتركيز موثوقية حتى تستعيد ميزانية",
          "إطلاق ميزات أخطر لتعويض",
          "خفض SLO سرًا بلا نقاش",
          "حذف تنبيهات موثوقية",
        ],
        optionsEn: [
          "Freeze risky features and focus reliability until budget recovers",
          "Launch riskier features to compensate",
          "Secretly lower the SLO without discussion",
          "Delete reliability alerts",
        ],
        answer: 0,
        explanationAr: "ميزانية خطأ تربط سرعة تغيير بموثوقية مقاسة ببيانات.",
        explanationEn:
          "Error budget ties change speed to measured reliability by data.",
      },
      {
        questionAr: "خط أنابيب أحمر يتجاهله فريق أسبوعًا. الخطر الثقافي؟",
        questionEn:
          "A red pipeline ignored by the team for a week. Cultural risk?",
        optionsAr: [
          "جودة تتحسن تلقائيًا",
          "فحوص تصبح زخرفة وإنذارًا معطلًا يخفي كسرًا حقيقيًا",
          "نشر يصبح آمنًا حتمًا",
          "لا أثر إطلاقًا",
        ],
        optionsEn: [
          "Quality improves automatically",
          "Checks become decoration and a disabled alarm hiding real breakage",
          "Deployment certainly becomes safe",
          "No effect at all",
        ],
        answer: 1,
        explanationAr: "بوابة متجاهلة تعلم تجاوز حماية حتى حادث إنتاج.",
        explanationEn:
          "An ignored gate teaches bypassing protection until a production incident.",
      },
    ],
  },
  {
    slug: "maintenance-evolution-legacy",
    titleAr:
      "الصيانة والتطور والأنظمة القديمة والتوثيق (Maintenance, evolution, legacy)",
    titleEn: "Maintenance, evolution, legacy systems, and documentation",
    summaryAr:
      "معظم عمر نظام بعد إطلاقه: إصلاح وتكييف وتحسين ووقاية. ستتعلم أنواع صيانة وقوانين تطور Lehman، والتعامل مع أنظمة قديمة بخنق تدريجي واختبارات توصيف، وتوثيقًا حيًا يفيد قرارات، وتقاعد نظام بأمان وترحيل بيانات وحذف مسؤول.",
    summaryEn:
      "Most of a system's life is after launch: correction, adaptation, improvement, and prevention. You will learn maintenance types and Lehman's evolution laws, handling legacy systems by gradual strangling and characterization tests, living documentation serving decisions, and safe system retirement with data migration and responsible deletion.",
    duration: "60 دقيقة",
    source: "https://martinfowler.com/bliki/StranglerFigApplication.html",
    prerequisitesAr: [
      "دورة حياة كاملة ومرحلة تشغيل وصيانة وتقاعد.",
      "إعادة هيكلة ودين تقني واختبارات توصيف.",
      "معمارية وحدود وحدات واستخراج خدمات تدريجيًا.",
    ],
    prerequisitesEn: [
      "Full lifecycle with operation, maintenance, and retirement phases.",
      "Refactoring, technical debt, and characterization tests.",
      "Architecture, module boundaries, and gradual service extraction.",
    ],
    objectivesAr: [
      "تصنيف صيانة: تصحيحية وتكيفية وتحسينية ووقائية.",
      "شرح قوانين Lehman لتطور أنظمة حية.",
      "وضع خطة نظام قديم بخنق تدريجي واختبارات توصيف.",
      "كتابة توثيق حي: بداية سريعة ومعمارية وقرارات وتشغيل.",
      "تخطيط تقاعد نظام بترحيل بيانات وإشعار وحذف آمن.",
    ],
    objectivesEn: [
      "Classify maintenance: corrective, adaptive, perfective, preventive.",
      "Explain Lehman's laws of living system evolution.",
      "Plan a legacy system approach by gradual strangling and characterization tests.",
      "Write living documentation: quick start, architecture, decisions, operations.",
      "Plan system retirement with data migration, notice, and safe deletion.",
    ],
    explanationAr: [
      "أنواع صيانة: تصحيحية (Corrective) إصلاح عيوب مكتشفة، تكيفية (Adaptive) مواكبة بيئة متغيرة كنظام تشغيل وقانون ومزود، تحسينية (Perfective) ميزات وأداء وقابلية استخدام جديدة، ووقائية (Preventive) إعادة هيكلة وتحديث تبعيات قبل أن تصبح خطرًا. دراسات كلاسيكية تظهر تحسينية وتكيفية غالب كلفة لا إصلاح عيوب فقط.",
      "قوانين Lehman لتطور برمجيات حية: نظام مستخدم يجب أن يتغير باستمرار أو يصبح أقل رضا، وتعقيده يزداد ما لم يعمل على تقليله، ونمو وظائفه يميل انتظامًا بموارد فريق. نظام لا يتطور بيئة حوله تتطور فيتقادم نسبيًا ولو لم يلمس شيفرته أحد.",
      "نظام قديم (Legacy System) نظام ذو قيمة عمل عالية وبنية أو تقنية أو معرفة صعبة تغيير، غالبًا بلا اختبارات وتوثيق ومالكين أصليين رحلوا. إعادة كتابة كاملة مغرية وخطرة: تخسر معرفة ضمنية وحالات حدية سنوات. نمط خنق تدريجي (Strangler Fig) يبني جديدًا حول قديم بواجهة توجيه وينقل وظائف شريحة شريحة حتى يذبل قديم بأمان.",
      "توثيق حي يخدم قرارات وعملًا: بداية سريعة تشغل مشروعًا بدقائق، خريطة معمارية وحدود، سجلات قرار ADR، أدلة تشغيل Runbooks لحوادث، وتوثيق API بعقود وأمثلة. توثيق شامل ميت لا يقرأه أحد عبء؛ وثّق ما يحتاجه قادم جديد ومناوب حادث وصانع قرار، وحدّثه مع شيفرة في طلب دمج نفسه.",
    ],
    explanationEn: [
      "Maintenance types: corrective fixing discovered defects, adaptive keeping up with a changing environment such as operating system, law, and provider, perfective new features, performance, and usability, and preventive refactoring and dependency updates before they become risk. Classic studies show perfective and adaptive dominate cost, not defect fixing only.",
      "Lehman's laws of living software evolution: a used system must continually change or become less satisfactory, its complexity increases unless work is done to reduce it, and its functional growth tends toward regularity with team resources. A system not evolving while its environment evolves becomes relatively obsolete even if nobody touches its code.",
      "A legacy system has high business value with structure, technology, or knowledge hard to change, often without tests or documentation and original owners departed. Full rewrite is tempting and dangerous: it loses implicit knowledge and years of edge cases. The strangler fig pattern builds new around old with a routing facade, moving functions slice by slice until old withers safely.",
      "Living documentation serves decisions and work: a quick start running the project in minutes, architecture map and boundaries, ADR decision records, runbooks for incidents, and API documentation with contracts and examples. Comprehensive dead documentation nobody reads is burden; document what a newcomer, incident on-call, and decision maker need, updating it with code in the same pull request.",
    ],
    sections: [
      {
        title: {
          ar: "أنواع صيانة وتوزيع كلفة واقعي (Maintenance types)",
          en: "Maintenance types and realistic cost distribution",
        },
        paragraphs: {
          ar: [
            "ميزانية صيانة تخطط بأنواعها: عيوب عاجلة لا تبتلع تحسينًا ووقاية دائمًا، وتكيف قانوني ومزود بمواعيد خارجية لا يقبل تأجيلًا. فريق يخصص نسبة قدرة ثابتة لوقاية ودين تقني يحمي سرعة مستقبلية؛ فريق ميزات فقط يستدين من موثوقية حتى حادث يجمع فاتورة.",
            "تحديث تبعيات صيانة وقائية منتظمة صغيرة أرخص من قفزة إصدارات سنوات بثغرات متراكمة وكسر توافق. أتمتة تنبيه ثغرات وطلبات تحديث مجربة باختبارات تحول وقاية عبئًا يدويًا إلى تدفق صغير آمن.",
          ],
          en: [
            "A maintenance budget plans by type: urgent defects do not always swallow improvement and prevention, and legal and provider adaptation has external dates accepting no delay. A team allocating a fixed capacity share to prevention and technical debt protects future speed; a features-only team borrows from reliability until an incident collects the bill.",
            "Regular small dependency updates as preventive maintenance are cheaper than a years-long version jump with accumulated vulnerabilities and compatibility breakage. Automated vulnerability alerts and update requests tested by tests turn prevention from manual burden into a small safe flow.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'maintenance = {\n    "corrective": "fix discovered defects",\n    "adaptive": "OS, law, provider changes",\n    "perfective": "features, performance, usability",\n    "preventive": "refactoring, dependency updates",\n}\nfor kind, example in maintenance.items():\n    print(f"{kind:14s} {example}")\nprint("perfective + adaptive usually dominate lifetime cost")',
          explanation: {
            ar: "أنواع صيانة أربعة بأمثلة عملية لكل نوع.",
            en: "Four maintenance types with practical examples each.",
          },
          expectedOutput:
            "corrective     fix discovered defects\nadaptive       OS, law, provider changes\nperfective     features, performance, usability\npreventive     refactoring, dependency updates\nperfective + adaptive usually dominate lifetime cost",
        },
        table: {
          title: {
            ar: "قرار: كيف أتعامل مع نظام قديم؟ (Decision: how to handle legacy?)",
            en: "Decision: how to handle a legacy system?",
          },
          headers: {
            ar: ["السياق", "النهج", "السبب"],
            en: ["Context", "Approach", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة عالية وتغيير متكرر وخطر متراكم",
                "خنق تدريجي شرائح قيمة",
                "قيمة مبكرة وتراجع آمن ومعرفة ضمنية محفوظة",
              ],
              cellsEn: [
                "High value, frequent change, accumulated risk",
                "Gradual strangling in value slices",
                "Early value, safe rollback, implicit knowledge preserved",
              ],
            },
            {
              cellsAr: [
                "نظام صغير مفهوم ومتطلبات واضحة تمامًا",
                "إعادة كتابة محدودة مختبرة",
                "نطاق صغير وخطر معرفة ضمنية منخفض",
              ],
              cellsEn: [
                "Small understood system, fully clear requirements",
                "Limited tested rewrite",
                "Small scope, low implicit-knowledge risk",
              ],
            },
            {
              cellsAr: [
                "نظام مستقر نادر تغيير وقيمة منخفضة",
                "صيانة حد أدنى ومراقبة",
                "استثمار تجديد بلا عائد مخاطرة صافية",
              ],
              cellsEn: [
                "Stable rarely changing low-value system",
                "Minimal maintenance and monitoring",
                "Renewal investment without return is pure risk",
              ],
            },
            {
              cellsAr: [
                "نظام بلا مستخدمين وبيانات حساسة باقية",
                "تقاعد مخطط وحذف آمن",
                "إزالة ثغرة وكلفة ومسؤولية بيانات",
              ],
              cellsEn: [
                "System with no users and sensitive data remaining",
                "Planned retirement and secure deletion",
                "Removing hole, cost, and data responsibility",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ميزات فقط استدانة من موثوقية",
            en: "Warning: features only borrows from reliability",
          },
          body: {
            ar: "بلا قدرة وقاية ودين مجدولة تتراكم فوائد حتى حادث أو شلل تغيير.",
            en: "Without scheduled prevention and debt capacity, interest accumulates until an incident or change paralysis.",
          },
        },
      },
      {
        title: {
          ar: "خنق تدريجي لنظام قديم باختبارات توصيف (Strangling legacy)",
          en: "Strangling legacy with characterization tests",
        },
        paragraphs: {
          ar: [
            "ابدأ بفهم قيمة وخطر: أي وظائف قديمة حرجة ومتغيرة كثيرًا؟ اكتب اختبارات توصيف (Characterization Tests) توثق سلوكًا حاليًا كما هو حتى لو غريب، ثم واجهة توجيه (Facade) توجه طلبات قديمًا أو جديدًا، وانقل شريحة قيمة صغيرة، وقارن سلوكًا وبيانات، وكرر. كل شريحة قابلة تراجع وقياس.",
            "إعادة كتابة كاملة تخفي خطرًا: متطلبات ضمنية بسلوك قديم لا وثائق لها، وموعد انقطاع قيمة طويل، واكتشاف حالات حدية عند إطلاق ضخم. خنق تدريجي يسلم قيمة مبكرًا ويبقي قديمًا عاملًا حتى يثبت جديد شريحة بعد شريحة.",
          ],
          en: [
            "Start by understanding value and risk: which legacy functions are critical and frequently changing? Write characterization tests documenting current behavior as it is, even if strange, then a routing facade directing requests to old or new, move a small value slice, compare behavior and data, and repeat. Each slice is reversible and measurable.",
            "Full rewrite hides risk: implicit requirements in old behavior without documents, long value interruption, and edge-case discovery at a huge launch. Gradual strangling delivers value early and keeps old working until new proves itself slice by slice.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'slices = ["read-only reports to new service",\n          "user profile to new module",\n          "billing calculation with parallel comparison",\n          "legacy billing retired after parity proven"]\nfor i, slice_ in enumerate(slices, 1):\n    print(f"step {i}: {slice_}")\nprint("facade routes old/new; each slice reversible")',
          explanation: {
            ar: "خنق تدريجي شرائح قيمة بواجهة توجيه وتراجع آمن.",
            en: "Gradual strangling in value slices with routing facade and safe rollback.",
          },
          expectedOutput:
            "step 1: read-only reports to new service\nstep 2: user profile to new module\nstep 3: billing calculation with parallel comparison\nstep 4: legacy billing retired after parity proven\nfacade routes old/new; each slice reversible",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبارات توصيف قبل لمس قديم",
            en: "Tip: characterization tests before touching legacy",
          },
          body: {
            ar: "وثّق سلوكًا حاليًا باختبارات قبل تغييره؛ غرابته قد تكون قاعدة عمل خفية.",
            en: "Document current behavior with tests before changing it; its strangeness may be a hidden business rule.",
          },
        },
      },
      {
        title: {
          ar: "توثيق حي وتقاعد آمن (Living docs and retirement)",
          en: "Living documentation and safe retirement",
        },
        paragraphs: {
          ar: [
            "حزمة توثيق حية: README بداية سريعة بأوامر تشغيل واختبار، خريطة معمارية صفحة واحدة، ADR قرارات، Runbook حوادث شائعة، وعقد API بأمثلة. تحديث توثيق جزء تعريف إنجاز تغيير يمس سلوكًا أو تشغيلًا، لا مهمة لاحقة منسية. وثيقة بلا مالك وتاريخ مراجعة تشيخ بصمت.",
            "تقاعد نظام خطة: إشعار مستخدمين بمواعيد، ترحيل بيانات وتحقق تطابق، فترة قراءة فقط، أرشفة قانونية، حذف آمن بيانات شخصية وأسرار وصلاحيات، وإيقاف بنية ومراقبة. نظام منسي يعمل بلا صيانة ثغرة أمنية وكلفة سحابية وبيانات معرضة بلا مالك.",
          ],
          en: [
            "A living documentation pack: README quick start with run and test commands, one-page architecture map, ADR decisions, runbook for common incidents, and API contract with examples. Documentation update is part of the Definition of Done for a change touching behavior or operations, not a forgotten later task. A document without owner and review date ages silently.",
            "System retirement is a plan: user notice with dates, data migration with parity verification, read-only period, legal archiving, secure deletion of personal data, secrets, and permissions, and shutting down infrastructure and monitoring. A forgotten unmaintained running system is a security hole, cloud cost, and exposed data without an owner.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'retirement = [\n    "notify users with dates and export path",\n    "migrate data and verify parity counts and checksums",\n    "read-only period with support channel",\n    "archive legally required records",\n    "securely delete personal data, secrets, permissions",\n    "shut down infrastructure and monitoring",\n]\nfor i, step in enumerate(retirement, 1):\n    print(f"{i}. {step}")',
          explanation: {
            ar: "خطة تقاعد نظام بترحيل وحذف آمن وإيقاف بنية.",
            en: "System retirement plan with migration, secure deletion, and infrastructure shutdown.",
          },
          expectedOutput:
            "1. notify users with dates and export path\n2. migrate data and verify parity counts and checksums\n3. read-only period with support channel\n4. archive legally required records\n5. securely delete personal data, secrets, permissions\n6. shut down infrastructure and monitoring",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نظام منسي يعمل خطر صامت",
            en: "Note: a forgotten running system is silent risk",
          },
          body: {
            ar: "جرد أنظمة بمالكين وحالة صيانة؛ ما لا مالك له يُقاعد أو يُسند فورًا.",
            en: "Inventory systems with owners and maintenance status; what has no owner is retired or assigned immediately.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة كتابة كاملة لنظام قديم معقد",
          en: "Mistake: full rewrite of a complex legacy system",
        },
        body: {
          ar: "معرفة ضمنية وحالات حدية سنوات تضيع ويطول انقطاع قيمة؛ اخنق تدريجيًا شرائح.",
          en: "Years of implicit knowledge and edge cases are lost and value interruption lengthens; strangle gradually in slices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توثيق شامل ميت لا يُحدّث",
          en: "Mistake: comprehensive dead documentation never updated",
        },
        body: {
          ar: "وثيقة كاذبة بثقة أخطر من غيابها؛ توثيق حي قليل بمالك وتحديث مع شيفرة.",
          en: "A confidently false document is more dangerous than absence; little living documentation with owner, updated with code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إيقاف نظام بلا ترحيل وحذف آمن",
          en: "Mistake: shutting a system without migration and safe deletion",
        },
        body: {
          ar: "بيانات شخصية وأسرار وصلاحيات باقية مسؤولية قانونية وأمنية بعد إيقاف واجهة.",
          en: "Remaining personal data, secrets, and permissions are legal and security responsibility after interface shutdown.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنف أعمال صيانة (Exercise: classify maintenance work)",
          en: "Exercise: classify maintenance work",
        },
        prompt: {
          ar: "صنف: إصلاح عطل دفع، مواكبة قانون ضريبة جديد، إضافة بحث أسرع، تحديث تبعيات مثقوبة، إعادة هيكلة وحدة متشابكة. وبرر كل تصنيف.",
          en: "Classify: fixing a payment outage, adapting to a new tax law, adding faster search, updating vulnerable dependencies, refactoring a tangled module. Justify each classification.",
        },
        requirements: {
          ar: [
            "تصنيف صحيح لخمسة أعمال بأنواع صيانة أربعة.",
            "تبرير بسطر لكل عمل يربطه بنوعه.",
          ],
          en: [
            "Correct classification of five works into four maintenance types.",
            "One-line justification per work tying it to its type.",
          ],
        },
        hint: {
          ar: "عيب مكتشف تصحيحي، بيئة متغيرة تكيفي، قيمة جديدة تحسيني، خطر مستقبلي وقائي.",
          en: "Discovered defect corrective, changing environment adaptive, new value perfective, future risk preventive.",
        },
        solution: {
          language: "python",
          code: 'work = {\n    "fix payment outage": "corrective",\n    "new tax law": "adaptive",\n    "faster search": "perfective",\n    "update vulnerable dependencies": "preventive",\n    "refactor tangled module": "preventive",\n}\nfor item, kind in work.items():\n    print(f"{item:36s} {kind}")',
          explanation: {
            ar: "تصنيف صيانة بأنواع أربعة وتبرير سياقي.",
            en: "Maintenance classification into four types with contextual justification.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة خنق نظام فوترة قديم (Exercise: strangle legacy billing)",
          en: "Exercise: strangling plan for legacy billing",
        },
        prompt: {
          ar: "نظام فوترة قديم بلا اختبارات وقيمة عالية. ضع خطة خنق أربع شرائح: اختبارات توصيف وواجهة توجيه وترتيب شرائح ومعيار تقاعد قديم.",
          en: "A legacy billing system without tests and high value. Make a four-slice strangling plan: characterization tests, routing facade, slice order, and old-retirement criterion.",
        },
        requirements: {
          ar: [
            "اختبارات توصيف قبل نقل أي شريحة.",
            "معيار تقاعد قديم بتطابق بيانات وسلوك مثبت.",
          ],
          en: [
            "Characterization tests before moving any slice.",
            "Old retirement criterion with proven data and behavior parity.",
          ],
        },
        hint: {
          ar: "ابدأ شريحة قراءة فقط منخفضة خطر قبل حساب فوترة حرج.",
          en: "Start with a low-risk read-only slice before critical billing calculation.",
        },
        solution: {
          language: "python",
          code: 'plan = [\n    "characterization tests for current invoice outputs",\n    "facade routes reports to new read-only service",\n    "profile and tax rules move with parallel comparison",\n    "billing calculation moves after parity on real samples",\n    "retire legacy after one full cycle with zero parity diffs",\n]\nfor i, step in enumerate(plan, 1):\n    print(f"{i}. {step}")',
          explanation: {
            ar: "خطة خنق تدريجي باختبارات توصيف ومعيار تقاعد مثبت.",
            en: "Gradual strangling plan with characterization tests and proven retirement criterion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صيانة تصحيحية وتكيفية وتحسينية ووقائية بميزانية وقدرة مجدولة.",
      "نظام حي يتغير أو يتقادم نسبيًا وتعقيده يزداد بلا عمل تقليل.",
      "نظام قديم قيم يُخنق تدريجيًا شرائح لا يعاد كتابته دفعة واحدة.",
      "اختبارات توصيف توثق سلوكًا حاليًا قبل لمسه بأمان.",
      "توثيق حي قليل وتقاعد مخطط بحذف آمن مسؤولية هندسية كاملة.",
    ],
    takeawaysEn: [
      "Corrective, adaptive, perfective, and preventive maintenance with budgeted scheduled capacity.",
      "A living system changes or relatively obsolesces, and complexity grows without reduction work.",
      "A valuable legacy system is strangled gradually in slices, not rewritten at once.",
      "Characterization tests document current behavior before safely touching it.",
      "Little living documentation and planned retirement with secure deletion are full engineering responsibility.",
    ],
    glossary: [
      {
        term: "صيانة وقائية (Preventive Maintenance)",
        definition: {
          ar: "صيانة وقائية: إعادة هيكلة وتحديث قبل تحول خطر لحادث.",
          en: "Refactoring and updating before risk becomes an incident.",
        },
      },
      {
        term: "نظام قديم (Legacy System)",
        definition: {
          ar: "نظام قديم: نظام قيم صعب تغيير بمعرفة وتوثيق ناقصين.",
          en: "Valuable hard-to-change system with incomplete knowledge and documentation.",
        },
      },
      {
        term: "خنق تدريجي (Strangler Fig Pattern)",
        definition: {
          ar: "خنق تدريجي: بناء جديد حول قديم ونقل وظائف شرائح حتى ذبوله.",
          en: "Building new around old and moving functions in slices until it withers.",
        },
      },
      {
        term: "اختبار توصيف (Characterization Test)",
        definition: {
          ar: "اختبار توصيف: اختبار يوثق سلوكًا حاليًا كما هو قبل تغييره.",
          en: "Test documenting current behavior as it is before changing it.",
        },
      },
      {
        term: "دليل تشغيل (Runbook)",
        definition: {
          ar: "دليل تشغيل: خطوات استجابة حادث شائع بمالك وفحوص وتصعيد.",
          en: "Response steps for a common incident with owner, checks, and escalation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — maintenance demo: capacity by type\ncapacity = {"features (perfective)": 50, "adaptive (law/provider)": 20,\n            "corrective (defects)": 15, "preventive (debt/deps)": 15}\nfor kind, share in capacity.items():\n    print(f"{kind:28s} {share}%")\nprint("scheduled prevention protects future speed")',
    quiz: [
      {
        questionAr: "تحديث تبعيات مثقوبة قبل استغلالها نوع صيانة؟",
        questionEn:
          "Updating vulnerable dependencies before exploitation is which maintenance type?",
        optionsAr: [
          "وقائية (Preventive)",
          "تصحيحية فقط",
          "تحسينية ميزات",
          "تكيفية قانونية",
        ],
        optionsEn: [
          "Preventive",
          "Only corrective",
          "Perfective features",
          "Legal adaptive",
        ],
        answer: 0,
        explanationAr: "عمل قبل حادث لتقليل خطر مستقبلي تعريف صيانة وقائية.",
        explanationEn:
          "Work before an incident to reduce future risk defines preventive maintenance.",
      },
      {
        questionAr:
          "نظام فوترة قديم قيم بلا اختبارات ومعرفة ضمنية سنوات. نهج أسلم؟",
        questionEn:
          "Valuable legacy billing system without tests and years of implicit knowledge. Safest approach?",
        optionsAr: [
          "إعادة كتابة كاملة دفعة واحدة",
          "حذف قديم فورًا بلا بديل",
          "خنق تدريجي شرائح باختبارات توصيف وواجهة توجيه",
          "تجاهله حتى ينهار",
        ],
        optionsEn: [
          "Full rewrite at once",
          "Delete old immediately with no replacement",
          "Gradual strangling in slices with characterization tests and routing facade",
          "Ignore it until it collapses",
        ],
        answer: 2,
        explanationAr:
          "شرائح قيمة مبكرة وتراجع آمن وحفظ معرفة ضمنية بسلوك موثق.",
        explanationEn:
          "Early value slices, safe rollback, and preserving implicit knowledge in documented behavior.",
      },
      {
        questionAr: "قانون Lehman تعقيد متزايد يعني؟",
        questionEn: "Lehman's increasing complexity law means?",
        optionsAr: [
          "تعقيد يختفي تلقائيًا بزمن",
          "تعقيد نظام حي يزداد ما لم يعمل على تقليله بوعي",
          "نظام ثابت لا يتقادم أبدًا",
          "ميزات فقط تحل تعقيدًا",
        ],
        optionsEn: [
          "Complexity vanishes automatically with time",
          "A living system's complexity increases unless work is done to consciously reduce it",
          "A fixed system never obsolesces",
          "Features alone solve complexity",
        ],
        answer: 1,
        explanationAr: "وقاية وإعادة هيكلة مجدولة تقاوم تراكم تعقيد طبيعي.",
        explanationEn:
          "Scheduled prevention and refactoring resist natural complexity accumulation.",
      },
      {
        questionAr: "تقاعد نظام آمن يشمل حتمًا؟",
        questionEn: "Safe system retirement necessarily includes?",
        optionsAr: [
          "إطفاء خادم فقط وترك بيانات",
          "حذف توثيق أولًا",
          "إخفاء نظام عن جرد",
          "ترحيل بيانات وتحقق تطابق وحذف آمن بيانات شخصية وأسرار وصلاحيات",
        ],
        optionsEn: [
          "Only turning off a server and leaving data",
          "Deleting documentation first",
          "Hiding the system from inventory",
          "Data migration with parity verification and secure deletion of personal data, secrets, and permissions",
        ],
        answer: 3,
        explanationAr: "مسؤولية بيانات وأمن تستمر بعد إيقاف واجهة نظام.",
        explanationEn:
          "Data and security responsibility continues after shutting a system's interface.",
      },
    ],
  },
  {
    slug: "capstone-software-project",
    titleAr:
      "المشروع الختامي: منتج برمجي كامل من متطلبات إلى تشغيل وصيانة (Capstone software project)",
    titleEn:
      "Capstone project: a complete software product from requirements to operation and maintenance",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله في منتج حقيقي صغير: متطلبات وقصص وتصميم ومعمارية وشيفرة نظيفة واختبارات ونشر ومراقبة وتوثيق وخطة صيانة، بسلّم تقييم 100 نقطة وخارطة طريق مهنية تالية نحو كورسات متخصصة في عائلة هندسة البرمجيات.",
    summaryEn:
      "A capstone joining the whole course in a small real product: requirements, stories, design, architecture, clean code, tests, deployment, monitoring, documentation, and a maintenance plan, with a 100-point rubric and a next career roadmap toward specialized courses in the software engineering family.",
    duration: "180 دقيقة",
    source:
      "https://www.computer.org/education/bodies-of-knowledge/software-engineering",
    prerequisitesAr: [
      "كل دروس الكورس السابقة وبوابات وحداته الثلاث.",
      "لغة برمجة وإطار ويب أو تطبيق تعرفه لبناء منتج صغير.",
      "حساب Git ومنصة نشر تجريبية أو محلية موثقة.",
    ],
    prerequisitesEn: [
      "All previous course lessons and its three unit gates.",
      "A programming language and web or app framework you know to build a small product.",
      "Git account and a staging or documented local deployment platform.",
    ],
    objectivesAr: [
      "تنفيذ دورة حياة كاملة لمنتج صغير بمراحل وبوابات موثقة.",
      "إنتاج متطلبات وقصص ومعايير قبول وتتبع لاختبارات.",
      "تصميم معمارية وشيفرة نظيفة بحدود وحدات وADR.",
      "نشر بخط أنابيب ومراقبة وخطة تراجع وصيانة.",
      "تقييم مشروع بسلّم 100 نقطة وخطة تحسين ومهنة تالية.",
    ],
    objectivesEn: [
      "Execute a full lifecycle for a small product with documented phases and gates.",
      "Produce requirements, stories, acceptance criteria, and traceability to tests.",
      "Design architecture and clean code with module boundaries and an ADR.",
      "Deploy with a pipeline, monitoring, rollback plan, and maintenance plan.",
      "Evaluate the project with a 100-point rubric and an improvement and career plan.",
    ],
    explanationAr: [
      "مشروع ختامي مقترح: منصة حجز مواعيد عيادة أو مكتبة أو دروس صغيرة بنطاق ضيق عميق لا واسع سطحي: تسجيل ودخول، بحث وحجز، دفع تجريبي أو تأكيد، إشعارات، ولوحة إدارة بسيطة. نطاق صغير كامل دورة حياة أفضل تعلمًا من نظام ضخم نصف منتهٍ بلا اختبار ونشر وتوثيق.",
      "سلّم تقييم 100 نقطة: متطلبات وقصص وتتبع 15، تصميم ومعمارية ونمذجة 15، شيفرة نظيفة وتعاون Git ومراجعة 15، اختبارات وجودة وبوابات 20، نشر CI/CD ومراقبة وتراجع 15، توثيق وخطة صيانة وتقاعد 10، عرض وتقييم ذاتي وخطة تحسين 10. درجة بلا دليل روابط وفحوص وتقارير ادعاء؛ كل بند بدليل قابل فتح وفحص.",
      "خطة تنفيذ بدورات أسبوعية: اكتشاف ومتطلبات ونموذج أولي، شريحة عمودية أولى تعمل من واجهة لبيانات، شرائح قيمة متتالية باختبارات ونشر تجريبي، تصليب جودة وأمن وأداء، إطلاق كناري ومراقبة، ثم توثيق وعرض وتقييم. كل دورة زيادة عاملة وتغذية راجعة مستخدم أو زميل، لا بناء صامت طويل ثم مفاجأة.",
      "بعد مشروعك خارطة تعمق بعائلة هندسة البرمجيات: برمجة كائنية التوجه، أنماط تصميم، معمارية برمجيات، تصميم أنظمة، Agile وScrum، واختبار برمجيات وأتمتته، مع Git وGitHub أساس تعاون. اختر تعمقًا بمشروعك القادم وخطرك الأكبر: واجهات معقدة لأنماط، حمل متزايد لتصميم أنظمة، جودة هشة لاختبار متقدم.",
    ],
    explanationEn: [
      "Suggested capstone: a clinic appointment, library, or small lessons booking platform with narrow deep scope, not wide shallow: registration and login, search and booking, test payment or confirmation, notifications, and a simple admin panel. A small complete-lifecycle scope teaches better than a huge half-finished system without tests, deployment, and documentation.",
      "100-point rubric: requirements, stories, and traceability 15; design, architecture, and modeling 15; clean code, Git collaboration, and review 15; tests, quality, and gates 20; CI/CD deployment, monitoring, and rollback 15; documentation, maintenance, and retirement plan 10; presentation, self-evaluation, and improvement plan 10. A score without evidence links, checks, and reports is a claim; every item needs openable checkable evidence.",
      "Execution plan in weekly iterations: discovery, requirements, and prototype; first vertical slice working interface to data; successive value slices with tests and staging deployment; quality, security, and performance hardening; canary launch and monitoring; then documentation, presentation, and evaluation. Each iteration is a working increment with user or peer feedback, not long silent construction then a surprise.",
      "After your project, a deepening roadmap in the software engineering family: object-oriented programming, design patterns, software architecture, system design, Agile and Scrum, and software testing and automation, with Git and GitHub as collaboration foundation. Choose deepening by your next project and biggest risk: complex interfaces to patterns, growing load to system design, fragile quality to advanced testing.",
    ],
    sections: [
      {
        title: {
          ar: "نطاق مشروع وبوابات مراحل (Scope and phase gates)",
          en: "Project scope and phase gates",
        },
        paragraphs: {
          ar: [
            "عرّف نطاقًا داخل وخارج صراحة: حجز وإشعار داخل، دفع حقيقي وتطبيق هاتف خارج بداية. بوابات: متطلبات معتمدة بقصص ومعايير قبول، تصميم مراجع بمخططات وADR، شريحة أولى عاملة مختبرة، نشر تجريبي بمراقبة، وإطلاق كناري بتراجع. بوابة بلا دليل مكتوب شعور جاهزية لا معيار.",
            "سجل مخاطر مشروع من يوم أول: مزود إشعار، وقت فريق، متطلب غامض، نشر وصلاحيات. استجابة مبكرة بنموذج أولي وشريحة عمودية وفحص نشر تجريبي تقتل مخاطر قبل أن تصبح أزمة تسليم.",
          ],
          en: [
            "Define in-scope and out-of-scope explicitly: booking and notification in, real payment and mobile app out initially. Gates: approved requirements with stories and acceptance criteria, reviewed design with diagrams and ADR, first working tested slice, staging deployment with monitoring, and canary launch with rollback. A gate without written evidence is a readiness feeling, not a criterion.",
            "A project risk register from day one: notification provider, team time, vague requirement, deployment and permissions. Early response by prototype, vertical slice, and staging deployment check kills risks before they become a delivery crisis.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'gates = [\n    ("requirements", "stories + acceptance criteria approved"),\n    ("design", "diagrams + ADR reviewed"),\n    ("first slice", "working end-to-end, tests green"),\n    ("staging", "deployed, monitored, rollback rehearsed"),\n    ("canary", "5% users, metrics compared, promote or rollback"),\n]\nfor gate, evidence in gates:\n    print(f"{gate:16s} evidence: {evidence}")',
          explanation: {
            ar: "بوابات مشروع ختامي بأدلة مكتوبة قابلة فحص.",
            en: "Capstone gates with written checkable evidence.",
          },
          expectedOutput:
            "requirements     evidence: stories + acceptance criteria approved\ndesign           evidence: diagrams + ADR reviewed\nfirst slice      evidence: working end-to-end, tests green\nstaging          evidence: deployed, monitored, rollback rehearsed\ncanary           evidence: 5% users, metrics compared, promote or rollback",
        },
        table: {
          title: {
            ar: "قرار: نطاق مشروع ختامي مناسب؟ (Decision: suitable capstone scope?)",
            en: "Decision: suitable capstone scope?",
          },
          headers: {
            ar: ["نطاق مقترح", "الحكم", "السبب"],
            en: ["Proposed scope", "Judgment", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "حجز عيادة: بحث وحجز وإشعار وإدارة بسيطة",
                "مناسب عميق ضيق",
                "دورة حياة كاملة قابلة إنجاز واختبار ونشر",
              ],
              cellsEn: [
                "Clinic booking: search, book, notify, simple admin",
                "Suitable narrow deep",
                "Full lifecycle completable, testable, deployable",
              ],
            },
            {
              cellsAr: [
                "منصة اجتماعية كاملة بفيديو ورسائل وبث",
                "واسع سطحي خطر",
                "نطاق ضخم ينتهي نصف مكسور بلا جودة",
              ],
              cellsEn: [
                "Complete social platform with video, messages, streaming",
                "Wide shallow risk",
                "Huge scope ends half-broken without quality",
              ],
            },
            {
              cellsAr: [
                "صفحة ثابتة بلا بيانات واختبار ونشر",
                "ضيق بلا دورة حياة",
                "لا متطلبات ولا جودة ولا تشغيل يثبت هندسة",
              ],
              cellsEn: [
                "Static page without data, tests, deployment",
                "Narrow without lifecycle",
                "No requirements, quality, or operation proving engineering",
              ],
            },
            {
              cellsAr: [
                "متجر صغير بدفع تجريبي وطلبات وتقارير",
                "مناسب بمخاطر مدروسة",
                "مال وبيانات واختبار ونشر بحدود واضحة",
              ],
              cellsEn: [
                "Small store with test payment, orders, reports",
                "Suitable with studied risks",
                "Money, data, testing, deployment with clear boundaries",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نطاق واسع سطحي مشروع نصف منتهٍ",
            en: "Warning: wide shallow scope is a half-finished project",
          },
          body: {
            ar: "ضيّق نطاقًا وعمّق دورة حياة كاملة؛ اكتمال صغير يهزم ضخامة مكسورة.",
            en: "Narrow scope and deepen a full lifecycle; small completeness beats broken hugeness.",
          },
        },
      },
      {
        title: {
          ar: "سلّم تقييم 100 نقطة بأدلة (100-point rubric with evidence)",
          en: "100-point rubric with evidence",
        },
        paragraphs: {
          ar: [
            "قيّم كل بند بدليل: رابط متطلبات وتتبع، مخططات وADR، تاريخ Git وطلبات مراجعة، تقارير اختبارات وتغطية منطق حرج، خط أنابيب ولوحة مراقبة، توثيق بداية سريعة وخطة صيانة. تقييم ذاتي صادق بنقاط ضعف وخطة تحسين أهم تعلمًا من درجة كاملة مزيفة.",
            "عرض ختامي قصة قرارات لا جولة شاشات فقط: مشكلة ومستخدم، مقايضات معمارية، عيب اكتشف مبكرًا، مقياس جودة تحسن، وخطر تالٍ وخطة. جمهور يفهم لماذا بنيت هكذا يثق بمهندس لا بعارض ميزات فقط.",
          ],
          en: [
            "Evaluate each item with evidence: requirements and traceability link, diagrams and ADR, Git history and review requests, test reports and critical-logic coverage, pipeline and monitoring dashboard, quick-start documentation and maintenance plan. Honest self-evaluation with weaknesses and an improvement plan teaches more than a fake full score.",
            "A final presentation is a decision story, not only a screen tour: problem and user, architectural trade-offs, a defect discovered early, a quality metric improved, and next risk and plan. An audience understanding why you built this way trusts an engineer, not only a feature presenter.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rubric = {\n    "requirements & traceability": 15,\n    "design & architecture": 15,\n    "clean code & Git collaboration": 15,\n    "tests & quality gates": 20,\n    "CI/CD, monitoring, rollback": 15,\n    "documentation & maintenance plan": 10,\n    "presentation & self-evaluation": 10,\n}\nfor item, points in rubric.items():\n    print(f"{points:3d}  {item}")\nprint("total:", sum(rubric.values()), "points, each with evidence")',
          explanation: {
            ar: "سلّم تقييم مشروع ختامي بمجموع 100 نقطة وأدلة لكل بند.",
            en: "Capstone rubric totaling 100 points with evidence per item.",
          },
          expectedOutput:
            " 15  requirements & traceability\n 15  design & architecture\n 15  clean code & Git collaboration\n 20  tests & quality gates\n 15  CI/CD, monitoring, rollback\n 10  documentation & maintenance plan\n 10  presentation & self-evaluation\ntotal: 100 points, each with evidence",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: دليل لكل نقطة لا ادعاء درجة",
            en: "Tip: evidence for every point, not a score claim",
          },
          body: {
            ar: "روابط وفحوص وتقارير تفتح وتفحص؛ درجة بلا دليل رأي لا تقييم.",
            en: "Links, checks, and reports that open and verify; a score without evidence is opinion, not evaluation.",
          },
        },
      },
      {
        title: {
          ar: "خارطة تعمق مهنية بعد مشروع (Career deepening roadmap)",
          en: "Career deepening roadmap after the project",
        },
        paragraphs: {
          ar: [
            "اختر تعمقًا تاليًا بخطر مشروعك القادم: شيفرة كائنية متشابكة لبرمجة كائنية وأنماط تصميم، حمل وتوسع لمعمارية وتصميم أنظمة، فريق وتدفق لAgile متقدم، عيوب هاربة لاختبار وأتمتة. تعلم بلا مشروع يطبقه يتبخر؛ اربط كل كورس تالٍ بتحسين منتجك الختامي أو بناء منتج جديد.",
            "معرض أعمال مهندس برمجيات: منتج عامل، مستودع نظيف بتاريخ قرارات، توثيق بداية سريعة، مقاييس جودة ونشر، وعرض مقايضات بصدق. صاحب عمل يرى دورة حياة كاملة وأدلة جودة يميزك عن قائمة تقنيات محفوظة.",
          ],
          en: [
            "Choose next deepening by your coming project's risk: tangled object code to OOP and design patterns, load and scale to architecture and system design, team and flow to advanced Agile, escaping defects to testing and automation. Learning without a project applying it evaporates; tie each next course to improving your capstone product or building a new one.",
            "A software engineer's portfolio: a working product, clean repository with decision history, quick-start documentation, quality and deployment metrics, and an honest trade-off presentation. An employer seeing a full lifecycle and quality evidence distinguishes you from a memorized technology list.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'roadmap = [\n    ("tangled object code", "OOP + design patterns"),\n    ("growing load", "software architecture + system design"),\n    ("team flow pain", "advanced Agile and Scrum"),\n    ("escaping defects", "software testing + test automation"),\n]\nfor risk, course in roadmap:\n    print(f"{risk:24s} -> {course}")',
          explanation: {
            ar: "خارطة تعمق تالية بحسب خطر مشروع قادم.",
            en: "Next deepening roadmap by coming project risk.",
          },
          expectedOutput:
            "tangled object code      -> OOP + design patterns\ngrowing load             -> software architecture + system design\nteam flow pain           -> advanced Agile and Scrum\nescaping defects         -> software testing + test automation",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مشروع كامل صغير معرض أعمال مهندس",
            en: "Note: a small complete project is an engineer's portfolio",
          },
          body: {
            ar: "دورة حياة كاملة بأدلة جودة وقرارات تثبت هندسة لا مجرد كتابة شيفرة.",
            en: "A full lifecycle with quality and decision evidence proves engineering, not merely coding.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء صامت طويل ثم مفاجأة تسليم",
          en: "Mistake: long silent construction then delivery surprise",
        },
        body: {
          ar: "شرائح عاملة وتغذية راجعة كل دورة تكشف انحرافًا مبكرًا رخيصًا.",
          en: "Working slices and feedback each iteration reveal deviation early and cheaply.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم ذاتي درجة كاملة بلا أدلة",
          en: "Mistake: self-evaluation full score without evidence",
        },
        body: {
          ar: "سلّم بلا روابط وفحوص وتقارير ادعاء؛ صدق نقاط ضعف وخطة تحسين تعلم حقيقي.",
          en: "A rubric without links, checks, and reports is a claim; honest weaknesses and improvement plan are real learning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إهمال توثيق وصيانة لصالح ميزة أخيرة",
          en: "Mistake: neglecting documentation and maintenance for a last feature",
        },
        body: {
          ar: "منتج لا يشغله قادم جديد ولا يصان خطة تنتهي قيمته عند عرض ختامي.",
          en: "A product a newcomer cannot run and without a maintenance plan ends its value at the final presentation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة مشروعك الختامي (Exercise: your capstone plan)",
          en: "Exercise: your capstone plan",
        },
        prompt: {
          ar: "اكتب خطة مشروعك: مشكلة ومستخدم ونطاق داخل وخارج وبوابات خمس وأكبر ثلاثة مخاطر واستجاباتها.",
          en: "Write your project plan: problem, user, in and out scope, five gates, and top three risks with responses.",
        },
        requirements: {
          ar: [
            "نطاق داخل وخارج صريحان بلا غموض.",
            "بوابات بأدلة ومخاطر باستجابات ومالكين.",
          ],
          en: [
            "Explicit in-scope and out-of-scope without ambiguity.",
            "Gates with evidence and risks with responses and owners.",
          ],
        },
        hint: {
          ar: "ضيّق حتى تستطيع إكمال دورة حياة كاملة بجودة في وقتك.",
          en: "Narrow until you can complete a full lifecycle with quality in your time.",
        },
        solution: {
          language: "python",
          code: 'plan = {\n    "problem": "clinic patients wait on phone to book",\n    "user": "patients and receptionists",\n    "in scope": "search slots, book, notify, simple admin",\n    "out of scope": "real payment, mobile app, telemedicine",\n    "gates": "requirements, design, first slice, staging, canary",\n    "top risk": "notification provider -> prototype week 1",\n}\nfor key, value in plan.items():\n    print(f"{key:14s} {value}")',
          explanation: {
            ar: "خطة مشروع ضيقة عميقة ببوابات ومخاطر مدروسة.",
            en: "Narrow deep project plan with gates and studied risks.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قيّم مشروعًا بسلّم 100 (Exercise: score with the rubric)",
          en: "Exercise: score a project with the 100-point rubric",
        },
        prompt: {
          ar: "قيّم مشروعك أو مشروعًا متخيلًا ببنود سلّم السبعة: درجة ودليل ونقطة ضعف وخطة تحسين لكل بند ناقص.",
          en: "Score your project or an imagined one by the seven rubric items: score, evidence, weakness, and improvement plan per incomplete item.",
        },
        requirements: {
          ar: [
            "درجات مجموعها لا يتجاوز 100 وبدليل لكل بند.",
            "خطة تحسين مرتبة بأثرها على جودة منتج.",
          ],
          en: [
            "Scores totaling at most 100 with evidence per item.",
            "Improvement plan ordered by impact on product quality.",
          ],
        },
        hint: {
          ar: "صدق تقييم بنقطة ضعف موثقة أقوى من درجة كاملة مزيفة.",
          en: "Honest evaluation with a documented weakness is stronger than a fake full score.",
        },
        solution: {
          language: "python",
          code: 'scores = {\n    "requirements": (12, "stories linked to tests"),\n    "design": (11, "diagrams and one ADR"),\n    "clean code & Git": (13, "small PRs, reviews"),\n    "tests & quality": (16, "unit and integration, coverage report"),\n    "CI/CD & monitoring": (12, "pipeline, canary, rollback drill"),\n    "docs & maintenance": (8, "quick start, runbook"),\n    "presentation": (9, "decision story, honest weaknesses"),\n}\ntotal = sum(score for score, _ in scores.values())\nfor item, (score, evidence) in scores.items():\n    print(f"{score:3d}  {item:22s} evidence: {evidence}")\nprint("total:", total, "/ 100")',
          explanation: {
            ar: "تقييم بسلّم وأدلة ومجموع محسوب بصدق.",
            en: "Rubric evaluation with evidence and honestly computed total.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي نطاق ضيق عميق بدورة حياة كاملة لا ضخامة نصف منتهية.",
      "سلّم 100 نقطة بأدلة قابلة فتح وفحص لكل بند.",
      "شرائح عاملة وتغذية راجعة كل دورة تكشف انحرافًا مبكرًا.",
      "عرض قرارات ومقايضات ومقاييس يثبت هندسة لا شاشات فقط.",
      "تعمق تالٍ يختار بخطر مشروع قادم ويربط بتطبيق عملي.",
    ],
    takeawaysEn: [
      "A capstone is narrow deep scope with a full lifecycle, not half-finished hugeness.",
      "A 100-point rubric with openable checkable evidence per item.",
      "Working slices and feedback each iteration reveal deviation early.",
      "Presenting decisions, trade-offs, and metrics proves engineering, not only screens.",
      "Next deepening is chosen by coming project risk and tied to practical application.",
    ],
    glossary: [
      {
        term: "مشروع ختامي (Capstone Project)",
        definition: {
          ar: "مشروع ختامي: منتج صغير كامل دورة حياة يجمع مهارات كورس.",
          en: "Small full-lifecycle product joining course skills.",
        },
      },
      {
        term: "سلّم تقييم (Rubric)",
        definition: {
          ar: "سلّم تقييم: بنود درجات بمعايير وأدلة لتقييم عادل.",
          en: "Scored items with criteria and evidence for fair evaluation.",
        },
      },
      {
        term: "شريحة عمودية (Vertical Slice)",
        definition: {
          ar: "شريحة عمودية: ميزة ضيقة تعمل من واجهة لبيانات كاملة.",
          en: "Narrow feature working interface to data completely.",
        },
      },
      {
        term: "معرض أعمال (Portfolio)",
        definition: {
          ar: "معرض أعمال: منتج وأدلة قرارات وجودة تثبت قدرة مهندس.",
          en: "Product and decision and quality evidence proving engineer capability.",
        },
      },
      {
        term: "خارطة طريق مهنية (Career Roadmap)",
        definition: {
          ar: "خارطة طريق مهنية: تعمق تالٍ مرتب بخطر مشروع وهدف مهني.",
          en: "Next deepening ordered by project risk and career goal.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — capstone demo: rubric total with evidence\nrubric = [15, 15, 15, 20, 15, 10, 10]\nprint("rubric items:", rubric)\nprint("total points:", sum(rubric))\nprint("every point needs openable evidence")',
    quiz: [
      {
        questionAr: "نطاق مشروع ختامي أنسب تعلمًا؟",
        questionEn: "Most instructive capstone scope?",
        optionsAr: [
          "واسع ضخم نصف منتهٍ بلا جودة",
          "ضيق عميق بدورة حياة كاملة اختبارًا ونشرًا وتوثيقًا",
          "صفحة ثابتة بلا بيانات وتشغيل",
          "نسخ مشروع جاهز بلا قرارات",
        ],
        optionsEn: [
          "Wide huge half-finished without quality",
          "Narrow deep with full lifecycle of testing, deployment, documentation",
          "Static page without data or operation",
          "Copying a ready project without decisions",
        ],
        answer: 1,
        explanationAr:
          "اكتمال صغير بأدلة هندسة يهزم ضخامة مكسورة بلا دورة حياة.",
        explanationEn:
          "Small completeness with engineering evidence beats broken hugeness without lifecycle.",
      },
      {
        questionAr: "بند اختبارات وجودة في سلّم 100 وزنه؟",
        questionEn:
          "Weight of the tests and quality item in the 100-point rubric?",
        optionsAr: [
          "20 نقطة بأدلة تقارير وفحوص وتغطية منطق حرج",
          "نقطة واحدة شكلية",
          "100 نقطة وحدها",
          "بلا وزن ولا دليل",
        ],
        optionsEn: [
          "20 points with report, check, and critical-logic coverage evidence",
          "One formal point",
          "100 points alone",
          "No weight and no evidence",
        ],
        answer: 0,
        explanationAr: "جودة واختبارات أكبر بند منفرد لأنها تحمي كل قيمة منتج.",
        explanationEn:
          "Quality and testing are the largest single item because they protect all product value.",
      },
      {
        questionAr: "عرض ختامي قوي يركز على؟",
        questionEn: "A strong final presentation focuses on?",
        optionsAr: [
          "جولة شاشات فقط بلا لماذا",
          "ادعاء كمال بلا نقاط ضعف",
          "قائمة تقنيات محفوظة فقط",
          "مشكلة وقرارات ومقايضات ومقاييس جودة وخطر تالٍ وخطة",
        ],
        optionsEn: [
          "Screen tour only without why",
          "Claiming perfection without weaknesses",
          "Only a memorized technology list",
          "Problem, decisions, trade-offs, quality metrics, next risk, and plan",
        ],
        answer: 3,
        explanationAr: "قصة قرارات بأدلة تثبت هندسة وثقة جمهور وصاحب عمل.",
        explanationEn:
          "A decision story with evidence proves engineering and audience and employer trust.",
      },
      {
        questionAr: "بعد مشروع ختامي، اختيار كورس تعمق تالٍ سليم؟",
        questionEn:
          "After the capstone, sound choice of next deepening course?",
        optionsAr: [
          "بموضة تقنية فقط بلا مشروع",
          "تكرار أساسيات معروفة دائمًا",
          "بخطر مشروع قادم الأكبر وربطه بتطبيق عملي",
          "توقف تعلم بعد شهادة",
        ],
        optionsEn: [
          "By technology fashion only without a project",
          "Always repeating known basics",
          "By the coming project's biggest risk, tied to practical application",
          "Stop learning after a certificate",
        ],
        answer: 2,
        explanationAr: "تعمق مرتبط بمشروع يطبقه يبقى؛ تعلم معزول يتبخر سريعًا.",
        explanationEn:
          "Deepening tied to an applying project remains; isolated learning evaporates quickly.",
      },
    ],
  },
];
